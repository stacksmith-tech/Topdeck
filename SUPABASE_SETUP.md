# Topdeck — Supabase Setup Guide (3 Minutes, Free Tier)

Topdeck works out of the box locally with zero backend setup (including a built-in **Local Demo Account** preview). Follow these 4 quick steps whenever you're ready to enable **real email-verified accounts and cloud deck/history sync** on Supabase's free tier.

---

## Step 1 — Create a Free Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in (GitHub sign-in works great).
2. Click **New Project**, name it `topdeck`, pick a region near you, set a strong database password, and click **Create new project**.
3. Wait ~60 seconds for the database to finish provisioning.

---

## Step 2 — Run the Database Schema (`supabase/schema.sql`)

1. In your Supabase dashboard, open **SQL Editor** in the left sidebar and click **New query**.
2. Copy the entire contents of [`supabase/schema.sql`](./supabase/schema.sql) and paste it into the editor.
3. Click **Run** (it is idempotent, so re-running it is always safe).

This creates:
- `public.topdeck_decks` — stores each user's `schemaVersion: 2` decks and full snapshot history.
- `public.topdeck_preferences` — stores each user's saved ZIP code and Buy/Local "Owned" card map.
- Automatic `updated_at` triggers and strict **Row Level Security (RLS)** policies (`auth.uid() = user_id`) so every user can only access their own data.

---

## Step 3 — Enable Email Verification & Redirect URLs

1. In Supabase, go to **Authentication → Providers → Email**:
   - Ensure **Enable Email provider** is ON.
   - Ensure **Confirm email** is ON (this sends a real verification email when someone signs up).
2. Go to **Authentication → URL Configuration**:
   - Set **Site URL** to your live deployment URL (for example: `https://topdeck-mtg.vercel.app`).
   - Under **Redirect URLs**, add:
     - `https://topdeck-mtg.vercel.app/**` (replace with your actual Vercel/custom domain)
     - `http://localhost:*/**`
     - `http://127.0.0.1:*/**`
   - Click **Save**.

This ensures email verification and password-reset links redirect users cleanly back into Topdeck and sign them in automatically.

---

## Step 4 — Paste Your Project URL & `anon` Key into `supabase-config.js`

1. In Supabase, open **Project Settings → API** (or **Data API / API Keys**).
2. Copy:
   - **Project URL** (looks like `https://abcdefghijklmno.supabase.co`)
   - **`anon` / `publishable` public key** (starts with `eyJ...` or `sb_publishable_...`)
3. Open [`supabase-config.js`](./supabase-config.js) in this repo and fill in both strings:

```js
window.TOPDECK_SUPABASE_CONFIG = {
  url: "https://YOUR-PROJECT-REF.supabase.co",
  anonKey: "YOUR-SUPABASE-ANON-OR-PUBLISHABLE-KEY",
};
```

4. Commit and push to GitHub — Vercel will automatically redeploy Topdeck with live accounts, email verification, and cross-device cloud sync enabled!

---

## Why Is the `anon` Key Safe in Frontend Code?

Supabase's **`anon` (publishable) key** is specifically designed to live in browser code. It only identifies your project—**Postgres Row Level Security (RLS)** enforces every permission on the server:
- Unauthenticated visitors (`anon`) have **zero** access to `topdeck_decks` or `topdeck_preferences`.
- Authenticated users (`authenticated`) can only `SELECT`, `INSERT`, `UPDATE`, and `DELETE` rows where `auth.uid() = user_id`.
- **Never** paste your `service_role` (secret) key into `supabase-config.js` or any frontend file—keep that key server-only.

---

## Quick Troubleshooting

- **Verification link opens a 404 or wrong domain:** Double-check **Site URL** and **Redirect URLs** in **Authentication → URL Configuration** match your exact Vercel URL.
- **No verification email received:** Check Spam/Promotions. Note that Supabase's built-in email sender is rate-limited on the free tier (~2–4 emails/hour for testing); for high traffic, you can attach a free custom SMTP provider (Resend, Brevo, Postmark) under **Authentication → SMTP Settings**.
- **Testing before connecting Supabase:** Leave `url` and `anonKey` blank in `supabase-config.js` and click **Sign In → Try Local Demo Account** inside Topdeck to test the entire Sign Up → Email Verification → Local Deck Transfer flow offline.
