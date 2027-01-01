# Topdeck — Engineering & UX Lessons Learned

Concrete engineering rules extracted from real code reviews and production rough edges. Follow these rules before shipping changes to auth, sync, storage, or core deck-building flows.

---

## Auth & Cloud Sync (from commits `dd6a242` & `b86f094`)

### 1. Complete both ends of every auth callback loop
- **Context / Why:** In `dd6a242`, `handleForgotPassword()` (`auth.js:590–598`) sent a real Supabase recovery email (`resetPasswordForEmail`) redirecting back to Topdeck, but `onAuthStateChange()` (`auth.js:910–940`) never handled `event === 'PASSWORD_RECOVERY'`, rendered no "Set New Password" form, and never called `client.auth.updateUser({ password })`. Worse, `hadAuthHash` matched generic `access_token=` / `code=` params, so returning from a password-reset link falsely showed an `"Email verified!"` toast with no way to change the forgotten password.
- **Rule:** Never ship a password-reset request form (`resetPasswordForEmail`) without completing the return path: explicitly handle `onAuthStateChange('PASSWORD_RECOVERY')`, render a **Set New Password** form calling `updateUser({ password })`, and distinguish `type=recovery` from `type=signup` callback URLs before showing confirmation toasts.

### 2. Never fire-and-forget destructive cloud mutations ahead of a merge sync
- **Context / Why:** In `dd6a242`, `scheduleBackgroundSync()` (`auth.js:343–363`) invoked `deleteDeckFromCloud(detail.deletedDeckId)` without awaiting it, swallowed errors (`catch (_) {}`), and triggered `syncWithSupabase()` 1.2 seconds later. If the delete is slow or fails on a flaky connection, `syncWithSupabase()` fetches `remoteRows`, hits `rem && !loc` (`auth.js:242`), and silently resurrects the deleted deck. Without soft-delete tombstones, deleting a deck on Device A while Device B holds an older local copy also re-uploads the deleted deck via `loc && !rem` (`auth.js:231`).
- **Rule:** Always await or serialize pending `DELETE` mutations before fetching and merging remote rows, never swallow delete failures silently, and track soft-delete tombstones (`deletedAt`) so slow, failed, or cross-device deletes cannot resurrect deleted decks.

### 3. Preserve strict account isolation across sign-out and never use `|| true` on verification flags
- **Context / Why:** In `dd6a242`, `handleSignOut()` (`auth.js:623–625`) left User A's cloud-synced decks in `localStorage` and overwrote them with `stampOwnership(null, 'local')`. If User B later signs in on the same browser, `syncWithSupabase()` (`auth.js:196–242`) exports every local deck and automatically claims and uploads all of User A's decks into User B's Supabase account. Additionally, `auth.js:918` computed `Boolean(session.user.email_confirmed_at || session.user.confirmed_at || true)`—making `verified` unconditionally `true`—and `handleLogIn()` (`auth.js:494–507`) called `syncWithSupabase()` concurrently with `onAuthStateChange('SIGNED_IN')`.
- **Rule:** On sign-out, clear or partition cloud-owned decks from active guest storage (or retain their original `ownerId` and restrict auto-claim sync strictly to `ownerId === null || ownerId === user.id`) so a second user on a shared browser can never inherit another user's decks. Always derive `verified` strictly from `Boolean(user.email_confirmed_at || user.confirmed_at)` (never `|| true`), and funnel post-login sync through a single deduplicated trigger.
