/* ==========================================================================
   Topdeck — Supabase Auth, Email Verification & Cloud Deck/History Sync
   --------------------------------------------------------------------------
   - Lazy-loads pinned @supabase/supabase-js@2.49.4 ONLY when live Supabase
     is enabled (production origin or explicit ?supabase=live / mock).
   - Rule 1: Full PASSWORD_RECOVERY callback + Set New Password flow calling
     client.auth.updateUser({ password }), never mislabeling recovery links.
   - Rule 2: Serialized cloud DELETE queue + persisted tombstones
     (topdeck_deleted_decks_v1) awaited BEFORE selecting remote rows.
   - Rule 3: Strict sign-out account isolation (cloud-owned decks removed
     from active guest storage), truthful verified flag, deduplicated sync.
   - Rule 6: Localhost/dev guard isolates production Auth/DB on localhost.
   ========================================================================== */
(function () {
  'use strict';

  const DEMO_STORAGE_KEY = 'topdeck_demo_auth_v1';
  const DELETED_TOMBSTONES_KEY = 'topdeck_deleted_decks_v1';
  const FORCE_LIVE_STORAGE_KEY = 'topdeck_force_live_supabase';
  const SUPABASE_ESM_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
  const SYNC_DEBOUNCE_MS = 1200;

  const authState = {
    mode: 'guest',        // 'supabase' | 'demo' | 'guest'
    configured: false,
    localhostGuarded: false,
    client: null,
    user: null,           // { id, email, verified: bool, isDemo: bool }
    view: 'login',        // 'login' | 'signup' | 'forgot' | 'verify' | 'recovery' | 'account'
    demoModeActive: false,
    pendingEmail: '',
    pendingPassword: '',
    demoCode: '',
    demoAccounts: {},     // email -> { id, email, password, verified }
    syncStatus: 'idle',   // 'idle' | 'syncing' | 'synced' | 'error'
    lastSyncedAt: null,
    lastError: '',
    notice: '',
    unverifiedLoginEmail: '',
    syncTimer: null,
    syncing: false,
    syncPromise: null,
    lastSignInSyncAt: 0,
    initialized: false
  };

  function makeUuid() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, ch => {
      const r = (Math.random() * 16) | 0;
      const v = ch === 'x' ? r : ((r & 0x3) | 0x8);
      return v.toString(16);
    });
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getConfig() {
    const cfg = (typeof window !== 'undefined' && window.TOPDECK_SUPABASE_CONFIG) || {};
    return {
      url: String(cfg.url || '').trim(),
      anonKey: String(cfg.anonKey || '').trim(),
      allowLocalhostLive: Boolean(cfg.allowLocalhostLive)
    };
  }

  function isLocalDevOrigin() {
    if (typeof window === 'undefined' || !window.location) return false;
    const proto = String(window.location.protocol || '').toLowerCase();
    const host = String(window.location.hostname || '').toLowerCase();
    if (proto === 'file:') return true;
    return host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]';
  }

  function hasLiveOptIn() {
    if (typeof window === 'undefined') return false;
    if (window.supabase && typeof window.supabase.createClient === 'function') return true;
    try {
      const params = new URLSearchParams(window.location.search || '');
      if (params.get('supabase') === 'live') return true;
    } catch (_) {}
    try {
      if (localStorage.getItem(FORCE_LIVE_STORAGE_KEY) === '1') return true;
    } catch (_) {}
    return false;
  }

  function isSupabaseConfigured() {
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) {
      authState.localhostGuarded = false;
      return false;
    }
    if (isLocalDevOrigin() && !cfg.allowLocalhostLive && !hasLiveOptIn()) {
      authState.localhostGuarded = true;
      return false;
    }
    authState.localhostGuarded = false;
    return true;
  }

  function detectAuthCallbackType() {
    try {
      const hashStr = String(window.location.hash || '').replace(/^#/, '');
      const searchStr = String(window.location.search || '').replace(/^\?/, '');
      const hashParams = new URLSearchParams(hashStr);
      const searchParams = new URLSearchParams(searchStr);
      const type = (hashParams.get('type') || searchParams.get('type') || '').toLowerCase();
      if (type === 'recovery') return 'recovery';
      if (type === 'signup' || type === 'email' || type === 'magiclink') return 'signup';
      if (hashParams.has('access_token') || searchParams.has('code')) return 'unknown';
    } catch (_) {}
    return null;
  }

  function cleanAuthCallbackUrl() {
    try {
      if (window.history && typeof window.history.replaceState === 'function') {
        const url = new URL(window.location.href);
        ['code', 'type', 'token_hash', 'error', 'error_description'].forEach(k => url.searchParams.delete(k));
        if (/access_token=|refresh_token=|type=recovery|type=signup/i.test(url.hash)) {
          url.hash = '';
        }
        window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
      }
    } catch (_) {}
  }

  function toast(msg) {
    if (window.TopdeckAccountTransfer && typeof window.TopdeckAccountTransfer.showToast === 'function') {
      window.TopdeckAccountTransfer.showToast(msg);
    }
  }

  // ==================== SOFT-DELETE TOMBSTONES (RULE 2) ====================
  function loadTombstones() {
    try {
      const raw = localStorage.getItem(DELETED_TOMBSTONES_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveTombstones(map) {
    try {
      localStorage.setItem(DELETED_TOMBSTONES_KEY, JSON.stringify(map || {}));
    } catch (_) {}
  }

  function recordDeckTombstone(deckId, ownerId, pendingCloudDelete) {
    if (!deckId) return;
    const map = loadTombstones();
    map[deckId] = {
      deletedAt: new Date().toISOString(),
      ownerId: ownerId || null,
      pendingCloudDelete: Boolean(pendingCloudDelete)
    };
    saveTombstones(map);
  }

  function clearStaleTombstonesForActiveDecks(localDecks) {
    const map = loadTombstones();
    let changed = false;
    (localDecks || []).forEach(d => {
      if (!d || !d.id || !map[d.id]) return;
      const tombMs = Date.parse(map[d.id].deletedAt || '') || 0;
      const deckMs = Date.parse(d.updatedAt || '') || 0;
      if (deckMs > tombMs) {
        delete map[d.id];
        changed = true;
      }
    });
    if (changed) saveTombstones(map);
  }

  // ==================== DEMO STORAGE ====================
  function loadDemoStorage() {
    try {
      const raw = localStorage.getItem(DEMO_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.accounts && typeof parsed.accounts === 'object') {
          authState.demoAccounts = parsed.accounts;
        }
        if (parsed.session && parsed.session.email && parsed.session.id) {
          const acct = authState.demoAccounts[parsed.session.email];
          authState.user = {
            id: parsed.session.id,
            email: parsed.session.email,
            verified: Boolean(acct ? acct.verified : parsed.session.verified),
            isDemo: true
          };
          authState.mode = 'demo';
          authState.syncStatus = 'synced';
          authState.lastSyncedAt = parsed.lastSyncedAt || new Date().toISOString();
        }
      }
    } catch (_) {}
  }

  function saveDemoStorage() {
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify({
        accounts: authState.demoAccounts,
        session: authState.user && authState.user.isDemo
          ? { id: authState.user.id, email: authState.user.email, verified: Boolean(authState.user.verified) }
          : null,
        lastSyncedAt: authState.lastSyncedAt
      }));
    } catch (_) {}
  }

  function generateSixDigitCode() {
    return String(100000 + Math.floor(Math.random() * 900000));
  }

  function getUserInitials(email) {
    const clean = String(email || '').trim();
    if (!clean) return '?';
    const local = clean.split('@')[0] || clean;
    const parts = local.split(/[._-]+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return local.slice(0, 2).toUpperCase();
  }

  function formatSyncTime(iso) {
    if (!iso) return 'Not synced yet';
    const ms = Date.parse(iso);
    if (isNaN(ms)) return 'Just now';
    const sec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
    if (sec < 45) return 'Just now';
    const m = Math.floor(sec / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  }

  function deriveVerifiedFlag(sbUser) {
    if (!sbUser) return false;
    return Boolean(sbUser.email_confirmed_at || sbUser.confirmed_at);
  }

  // ==================== LAZY SUPABASE CLIENT LOADER ====================
  async function ensureSupabaseClient() {
    if (authState.client) return authState.client;
    if (!isSupabaseConfigured()) return null;
    const cfg = getConfig();

    if (typeof window !== 'undefined' && window.supabase && typeof window.supabase.createClient === 'function') {
      authState.client = window.supabase.createClient(cfg.url, cfg.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      return authState.client;
    }

    const mod = await import(SUPABASE_ESM_URL);
    authState.client = mod.createClient(cfg.url, cfg.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    return authState.client;
  }

  // ==================== CLOUD SYNC ENGINE (RULES 2 & 3) ====================
  async function flushPendingCloudDeletes(userId) {
    if (!authState.client || !userId) return { deleted: 0, failed: 0 };
    const tombstones = loadTombstones();
    const pendingEntries = Object.entries(tombstones).filter(([, t]) =>
      t && t.pendingCloudDelete && (!t.ownerId || t.ownerId === userId)
    );
    let deleted = 0;
    let failed = 0;

    for (const [deckId, tomb] of pendingEntries) {
      try {
        const res = await authState.client
          .from('topdeck_decks')
          .delete()
          .eq('user_id', userId)
          .eq('deck_id', deckId);
        if (res && res.error) {
          failed += 1;
        } else {
          tombstones[deckId] = { ...tomb, pendingCloudDelete: false };
          deleted += 1;
        }
      } catch (_) {
        failed += 1;
      }
    }
    if (deleted > 0) saveTombstones(tombstones);
    return { deleted, failed };
  }

  async function syncWithSupabase(options = {}) {
    if (!authState.user) return { ok: false, reason: 'signed_out' };

    if (authState.user.isDemo) {
      authState.syncStatus = 'syncing';
      renderAuthButton();
      renderAuthModal();
      const xfer = window.TopdeckAccountTransfer;
      const count = xfer && typeof xfer.stampOwnership === 'function'
        ? xfer.stampOwnership(authState.user.id, 'synced', { onlyUnownedOrSelf: true })
        : 0;
      authState.syncStatus = 'synced';
      authState.lastSyncedAt = new Date().toISOString();
      saveDemoStorage();
      renderAuthButton();
      renderAuthModal();
      updateHistoryFooterBadge();
      if (!options.quiet) {
        toast(`Demo sync complete — ${count} deck${count === 1 ? '' : 's'} stamped & synced locally.`);
      }
      return { ok: true, mode: 'demo', syncedDecks: count };
    }

    if (!authState.client) return { ok: false, reason: 'no_client' };
    if (authState.syncPromise) return authState.syncPromise;

    const xfer = window.TopdeckAccountTransfer;
    if (!xfer || typeof xfer.exportPayload !== 'function') return { ok: false, reason: 'no_transfer' };

    authState.syncing = true;
    authState.syncStatus = 'syncing';
    renderAuthButton();
    renderAuthModal();

    authState.syncPromise = (async () => {
      try {
        const userId = authState.user.id;
        const localExport = xfer.exportPayload({ includeSamples: false });
        const allLocalDecks = Array.isArray(localExport.decks) ? localExport.decks : [];
        clearStaleTombstonesForActiveDecks(allLocalDecks);

        // Rule 3: Strictly isolate auto-claim to unowned guest decks or decks already owned by this user
        const claimableLocalDecks = allLocalDecks.filter(d => d.ownerId === null || d.ownerId === undefined || d.ownerId === userId);
        const localPrefs = typeof xfer.getPreferences === 'function'
          ? xfer.getPreferences()
          : (localExport.preferences || { zip: '', owned: {} });

        // Rule 2: Await all queued cloud DELETE operations BEFORE fetching remoteRows!
        await flushPendingCloudDeletes(userId);
        const tombstones = loadTombstones();

        // 1. Fetch remote decks from public.topdeck_decks
        const decksRes = await authState.client
          .from('topdeck_decks')
          .select('deck_id, name, format, schema_version, payload, updated_at')
          .eq('user_id', userId);
        if (decksRes.error) throw decksRes.error;
        const remoteRows = Array.isArray(decksRes.data) ? decksRes.data : [];

        // 2. Fetch remote preferences from public.topdeck_preferences
        const prefsRes = await authState.client
          .from('topdeck_preferences')
          .select('zip, owned, updated_at')
          .eq('user_id', userId)
          .maybeSingle();
        if (prefsRes.error) throw prefsRes.error;
        const remotePrefs = prefsRes.data || null;

        // 3. Merge decks: newest updatedAt wins per deck_id; NEVER resurrect tombstoned deletes
        const localById = new Map(claimableLocalDecks.map(d => [d.id, d]));
        const remoteById = new Map(remoteRows.map(r => [r.deck_id, r]));
        const allIds = new Set([...localById.keys(), ...remoteById.keys()]);

        const toUpsert = [];
        const toHydrateLocal = [];

        allIds.forEach(deckId => {
          const loc = localById.get(deckId);
          const rem = remoteById.get(deckId);
          const tomb = tombstones[deckId];

          if (loc && !rem) {
            const stamped = { ...loc, ownerId: userId, syncState: 'synced' };
            toUpsert.push({
              user_id: userId,
              deck_id: stamped.id,
              name: stamped.name,
              format: stamped.format || 'commander',
              schema_version: stamped.schemaVersion || 2,
              payload: stamped,
              updated_at: stamped.updatedAt || new Date().toISOString()
            });
          } else if (rem && !loc) {
            // Rule 2: Skip resurrecting if deleted locally (pending delete or tombstone >= remote updated_at)
            const remMs = Date.parse(rem.updated_at || rem.payload?.updatedAt || '') || 0;
            const tombMs = tomb ? (Date.parse(tomb.deletedAt || '') || 0) : 0;
            if (tomb && (tomb.pendingCloudDelete || remMs <= tombMs)) {
              return;
            }
            const remPayload = rem.payload && typeof rem.payload === 'object' ? { ...rem.payload } : null;
            if (remPayload) {
              remPayload.id = rem.deck_id;
              remPayload.ownerId = userId;
              remPayload.syncState = 'synced';
              remPayload.updatedAt = rem.updated_at || remPayload.updatedAt || new Date().toISOString();
              toHydrateLocal.push(remPayload);
            }
          } else if (loc && rem) {
            const locMs = Date.parse(loc.updatedAt || '') || 0;
            const remMs = Date.parse(rem.updated_at || rem.payload?.updatedAt || '') || 0;
            if (remMs > locMs && rem.payload && typeof rem.payload === 'object') {
              const remPayload = { ...rem.payload };
              remPayload.id = rem.deck_id;
              remPayload.ownerId = userId;
              remPayload.syncState = 'synced';
              remPayload.updatedAt = rem.updated_at || remPayload.updatedAt || new Date().toISOString();
              toHydrateLocal.push(remPayload);
            } else {
              const stamped = { ...loc, ownerId: userId, syncState: 'synced' };
              toUpsert.push({
                user_id: userId,
                deck_id: stamped.id,
                name: stamped.name,
                format: stamped.format || 'commander',
                schema_version: stamped.schemaVersion || 2,
                payload: stamped,
                updated_at: stamped.updatedAt || new Date().toISOString()
              });
            }
          }
        });

        // 4. Upsert local/newer decks into public.topdeck_decks
        if (toUpsert.length) {
          const upRes = await authState.client
            .from('topdeck_decks')
            .upsert(toUpsert, { onConflict: 'user_id,deck_id' });
          if (upRes.error) throw upRes.error;
        }

        // 5. Merge & upsert preferences into public.topdeck_preferences
        const mergedZip = (localPrefs.zip && localPrefs.zip.trim()) || (remotePrefs && remotePrefs.zip) || '';
        const mergedOwned = {};
        const remOwned = (remotePrefs && remotePrefs.owned && typeof remotePrefs.owned === 'object') ? remotePrefs.owned : {};
        const locOwned = (localPrefs.owned && typeof localPrefs.owned === 'object') ? localPrefs.owned : {};
        const ownedDeckIds = new Set([...Object.keys(remOwned), ...Object.keys(locOwned)]);
        ownedDeckIds.forEach(did => {
          const a = Array.isArray(remOwned[did]) ? remOwned[did] : [];
          const b = Array.isArray(locOwned[did]) ? locOwned[did] : [];
          const combined = Array.from(new Set([...a, ...b]));
          if (combined.length) mergedOwned[did] = combined;
        });

        const prefUpRes = await authState.client
          .from('topdeck_preferences')
          .upsert({
            user_id: userId,
            zip: mergedZip || null,
            owned: mergedOwned,
            updated_at: new Date().toISOString()
          }, { onConflict: 'user_id' });
        if (prefUpRes.error) throw prefUpRes.error;

        // 6. Hydrate remote decks & preferences seamlessly into local UI
        if (toHydrateLocal.length) {
          xfer.importPayload({
            schemaVersion: 2,
            decks: toHydrateLocal,
            preferences: { zip: mergedZip, owned: mergedOwned }
          }, { silentSync: true, preserveActiveView: true });
        } else if (typeof xfer.applyPreferences === 'function') {
          xfer.applyPreferences({ zip: mergedZip, owned: mergedOwned }, { silentSync: true });
        }

        if (typeof xfer.stampOwnership === 'function') {
          xfer.stampOwnership(userId, 'synced', { onlyUnownedOrSelf: true });
        }

        authState.syncStatus = 'synced';
        authState.lastSyncedAt = new Date().toISOString();
        authState.lastError = '';
        if (!options.quiet) {
          const total = toUpsert.length + toHydrateLocal.length;
          toast(`Cloud synced ${total || claimableLocalDecks.length} deck${(total || claimableLocalDecks.length) === 1 ? '' : 's'} with Supabase.`);
        }
        return { ok: true, mode: 'supabase', uploaded: toUpsert.length, downloaded: toHydrateLocal.length };
      } catch (err) {
        authState.syncStatus = 'error';
        authState.lastError = err && err.message ? err.message : 'Cloud sync failed.';
        if (!options.quiet) toast(`Sync error: ${authState.lastError}`);
        return { ok: false, error: authState.lastError };
      } finally {
        authState.syncing = false;
        authState.syncPromise = null;
        renderAuthButton();
        renderAuthModal();
        updateHistoryFooterBadge();
      }
    })();

    return authState.syncPromise;
  }

  function scheduleBackgroundSync(detail = {}) {
    if (detail && detail.deletedDeckId) {
      recordDeckTombstone(
        detail.deletedDeckId,
        authState.user ? authState.user.id : null,
        Boolean(authState.user && !authState.user.isDemo)
      );
    }
    if (!authState.user) return;
    clearTimeout(authState.syncTimer);
    authState.syncTimer = setTimeout(() => {
      syncWithSupabase({ quiet: true });
    }, SYNC_DEBOUNCE_MS);
  }

  // ==================== AUTH ACTIONS (REAL SUPABASE + DEMO PREVIEW) ====================
  async function handleSignUp(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPass = String(password || '');
    authState.lastError = '';
    authState.notice = '';
    authState.unverifiedLoginEmail = '';

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      authState.lastError = 'Please enter a valid email address.';
      renderAuthModal();
      return;
    }
    if (cleanPass.length < 6) {
      authState.lastError = 'Password must be at least 6 characters.';
      renderAuthModal();
      return;
    }

    if (!authState.configured) {
      authState.demoModeActive = true;
      authState.pendingEmail = cleanEmail;
      authState.pendingPassword = cleanPass;
      authState.demoCode = generateSixDigitCode();
      authState.demoAccounts[cleanEmail] = {
        id: authState.demoAccounts[cleanEmail]?.id || makeUuid(),
        email: cleanEmail,
        password: cleanPass,
        verified: false
      };
      saveDemoStorage();
      authState.view = 'verify';
      authState.notice = 'Demo Preview: verification email simulated locally.';
      renderAuthModal();
      return;
    }

    try {
      const client = await ensureSupabaseClient();
      const redirectTo = window.location.origin + window.location.pathname;
      const { data, error } = await client.auth.signUp({
        email: cleanEmail,
        password: cleanPass,
        options: { emailRedirectTo: redirectTo }
      });
      if (error) throw error;

      if (data && data.user && !data.session) {
        authState.pendingEmail = cleanEmail;
        authState.view = 'verify';
        authState.notice = `Verification link sent to ${cleanEmail}. Check your inbox (and spam folder).`;
        renderAuthModal();
        toast(`Verification email sent to ${cleanEmail}.`);
      } else if (data && data.session && data.user) {
        authState.user = {
          id: data.user.id,
          email: data.user.email || cleanEmail,
          verified: deriveVerifiedFlag(data.user),
          isDemo: false
        };
        authState.mode = 'supabase';
        authState.view = 'account';
        renderAuthButton();
        renderAuthModal();
        authState.lastSignInSyncAt = Date.now();
        await syncWithSupabase({ quiet: false });
      }
    } catch (err) {
      authState.lastError = err && err.message ? err.message : 'Could not create account.';
      renderAuthModal();
    }
  }

  async function handleLogIn(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPass = String(password || '');
    authState.lastError = '';
    authState.notice = '';
    authState.unverifiedLoginEmail = '';

    if (!cleanEmail || !cleanPass) {
      authState.lastError = 'Enter both your email and password.';
      renderAuthModal();
      return;
    }

    if (!authState.configured) {
      const acct = authState.demoAccounts[cleanEmail];
      if (!acct) {
        authState.lastError = 'No local demo account found for that email. Switch to Create Account to test sign-up & verification!';
        renderAuthModal();
        return;
      }
      if (acct.password !== cleanPass) {
        authState.lastError = 'Incorrect demo password.';
        renderAuthModal();
        return;
      }
      if (!acct.verified) {
        authState.pendingEmail = cleanEmail;
        authState.demoCode = authState.demoCode || generateSixDigitCode();
        authState.unverifiedLoginEmail = cleanEmail;
        authState.lastError = 'This demo email is not verified yet.';
        renderAuthModal();
        return;
      }
      authState.user = { id: acct.id, email: acct.email, verified: Boolean(acct.verified), isDemo: true };
      authState.mode = 'demo';
      authState.view = 'account';
      await syncWithSupabase({ quiet: true });
      toast(`Signed in to Demo Account (${acct.email}).`);
      return;
    }

    try {
      const client = await ensureSupabaseClient();
      const { data, error } = await client.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPass
      });
      if (error) {
        const msg = String(error.message || 'Sign-in failed.');
        authState.lastError = msg;
        if (/not confirmed|verify|unverified/i.test(msg)) {
          authState.unverifiedLoginEmail = cleanEmail;
        }
        renderAuthModal();
        return;
      }
      if (data && data.user) {
        authState.user = {
          id: data.user.id,
          email: data.user.email || cleanEmail,
          verified: deriveVerifiedFlag(data.user),
          isDemo: false
        };
        authState.mode = 'supabase';
        authState.view = 'account';
        renderAuthButton();
        renderAuthModal();
        toast(`Signed in as ${authState.user.email}.`);
        // Deduplicate against onAuthStateChange('SIGNED_IN') firing simultaneously
        if (Date.now() - authState.lastSignInSyncAt > 1500) {
          authState.lastSignInSyncAt = Date.now();
          await syncWithSupabase({ quiet: false });
        }
      }
    } catch (err) {
      authState.lastError = err && err.message ? err.message : 'Sign-in failed.';
      renderAuthModal();
    }
  }

  async function handleResendVerification(email) {
    const target = String(email || authState.pendingEmail || authState.unverifiedLoginEmail || '').trim().toLowerCase();
    if (!target) return;
    authState.lastError = '';

    if (!authState.configured) {
      authState.pendingEmail = target;
      authState.demoCode = generateSixDigitCode();
      authState.view = 'verify';
      authState.notice = `Generated a fresh 6-digit demo verification code for ${target}.`;
      renderAuthModal();
      toast('Generated new demo verification code.');
      return;
    }

    try {
      const client = await ensureSupabaseClient();
      const { error } = await client.auth.resend({
        type: 'signup',
        email: target,
        options: { emailRedirectTo: window.location.origin + window.location.pathname }
      });
      if (error) throw error;
      authState.pendingEmail = target;
      authState.view = 'verify';
      authState.notice = `Verification email re-sent to ${target}.`;
      renderAuthModal();
      toast(`Resent verification email to ${target}.`);
    } catch (err) {
      authState.lastError = err && err.message ? err.message : 'Could not resend verification email.';
      renderAuthModal();
    }
  }

  async function handleVerifyDemoCode(enteredCode) {
    const clean = String(enteredCode || '').replace(/\D/g, '');
    authState.lastError = '';
    if (!clean || clean !== authState.demoCode) {
      authState.lastError = 'That 6-digit code does not match the Demo Preview code shown above.';
      renderAuthModal();
      return;
    }
    const email = authState.pendingEmail;
    const acct = authState.demoAccounts[email] || {
      id: makeUuid(),
      email,
      password: authState.pendingPassword || 'demo1234',
      verified: true
    };
    acct.verified = true;
    authState.demoAccounts[email] = acct;
    authState.user = { id: acct.id, email: acct.email, verified: true, isDemo: true };
    authState.mode = 'demo';
    authState.view = 'account';
    authState.demoCode = '';
    authState.notice = 'Email verified! Your local decks & history have been transferred to this account.';
    await syncWithSupabase({ quiet: true });
    toast(`Email verified! Signed in as ${acct.email}`);
  }

  async function handleForgotPassword(email) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    authState.lastError = '';
    authState.notice = '';
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      authState.lastError = 'Enter your account email to send a password reset link.';
      renderAuthModal();
      return;
    }

    if (!authState.configured) {
      authState.notice = `Demo Preview: in a connected Supabase project, a password reset link would be emailed to ${cleanEmail}.`;
      renderAuthModal();
      return;
    }

    try {
      const client = await ensureSupabaseClient();
      const { error } = await client.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: window.location.origin + window.location.pathname
      });
      if (error) throw error;
      authState.notice = `Password reset email sent to ${cleanEmail}. Click the link in your inbox to set a new password.`;
      renderAuthModal();
      toast(`Password reset link sent to ${cleanEmail}.`);
    } catch (err) {
      authState.lastError = err && err.message ? err.message : 'Could not send reset email.';
      renderAuthModal();
    }
  }

  async function handleUpdatePassword(newPassword, confirmPassword) {
    const p1 = String(newPassword || '');
    const p2 = String(confirmPassword || '');
    authState.lastError = '';
    authState.notice = '';

    if (p1.length < 6) {
      authState.lastError = 'New password must be at least 6 characters.';
      renderAuthModal();
      return;
    }
    if (p1 !== p2) {
      authState.lastError = 'Passwords do not match.';
      renderAuthModal();
      return;
    }

    try {
      if (authState.configured) {
        const client = await ensureSupabaseClient();
        const { error } = await client.auth.updateUser({ password: p1 });
        if (error) throw error;
      } else if (authState.user && authState.user.isDemo && authState.demoAccounts[authState.user.email]) {
        authState.demoAccounts[authState.user.email].password = p1;
        saveDemoStorage();
      }
      cleanAuthCallbackUrl();
      authState.view = 'account';
      authState.notice = 'Your password has been updated!';
      renderAuthModal();
      toast('Password updated successfully!');
      if (authState.user && !authState.user.isDemo) {
        await syncWithSupabase({ quiet: true });
      }
    } catch (err) {
      authState.lastError = err && err.message ? err.message : 'Could not update password.';
      renderAuthModal();
    }
  }

  async function handleSignOut() {
    clearTimeout(authState.syncTimer);
    authState.lastError = '';
    authState.notice = '';
    const prevUserId = authState.user ? authState.user.id : null;

    if (authState.user && !authState.user.isDemo && authState.client) {
      try {
        await authState.client.auth.signOut();
      } catch (_) {}
    }

    authState.user = null;
    authState.mode = 'guest';
    authState.syncStatus = 'idle';
    authState.lastSyncedAt = null;
    authState.view = 'login';
    saveDemoStorage();

    // Rule 3: Strictly isolate signed-out account's cloud-owned decks from active guest storage
    if (prevUserId && window.TopdeckAccountTransfer && typeof window.TopdeckAccountTransfer.isolateAccountOnSignOut === 'function') {
      window.TopdeckAccountTransfer.isolateAccountOnSignOut(prevUserId);
    }

    renderAuthButton();
    renderAuthModal();
    updateHistoryFooterBadge();
    toast('Signed out — cloud decks isolated from guest mode.');
  }

  // ==================== HEADER BUTTON & MODAL RENDERING ====================
  function updateHistoryFooterBadge() {
    const el = document.getElementById('history-account-badge-text');
    if (!el) return;
    if (authState.user) {
      const tag = authState.user.isDemo ? 'Demo Synced' : 'Cloud Synced';
      el.textContent = `${tag} · ${authState.user.email}`;
    } else {
      el.textContent = 'Local · Account-ready v2 schema';
    }
  }

  function renderAuthButton() {
    const btn = document.getElementById('btn-auth');
    if (!btn) return;
    if (authState.user) {
      const initials = getUserInitials(authState.user.email);
      const dotCls = authState.syncStatus === 'syncing'
        ? 'syncing'
        : authState.syncStatus === 'error'
          ? 'error'
          : 'synced';
      btn.className = 'btn-auth signed-in';
      btn.setAttribute('aria-label', `Account (${authState.user.email})`);
      btn.title = `${authState.user.email} (${authState.user.isDemo ? 'Local Demo Account' : 'Supabase Cloud Sync'})`;
      btn.innerHTML = `
        <span class="auth-avatar">${esc(initials)}</span>
        <span class="auth-sync-dot ${dotCls}" aria-hidden="true"></span>
      `;
    } else {
      btn.className = 'btn-auth';
      btn.setAttribute('aria-label', 'Sign In or Create Account');
      btn.title = 'Sign in or create an account to sync decks & history';
      btn.innerHTML = `<span>Sign In</span>`;
    }
  }

  function openAuthModal(initialView = null) {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    authState.lastError = '';
    authState.notice = '';
    if (initialView) {
      authState.view = initialView;
    } else if (authState.user) {
      authState.view = 'account';
    } else if (!authState.configured && !authState.demoModeActive) {
      authState.view = 'signup';
    } else {
      authState.view = 'login';
    }
    modal.hidden = false;
    renderAuthModal();
    if (window.TopdeckModalA11y && typeof window.TopdeckModalA11y.onOpen === 'function') {
      const firstField = modal.querySelector('#auth-email-input, #auth-new-password-input, #auth-demo-code-input, #auth-forgot-email, #btn-start-demo-auth, #auth-close');
      window.TopdeckModalA11y.onOpen(modal, firstField);
    }
  }

  function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) {
      modal.hidden = true;
      if (window.TopdeckModalA11y && typeof window.TopdeckModalA11y.onClose === 'function') {
        window.TopdeckModalA11y.onClose(modal);
      }
    }
  }

  function renderAuthModal() {
    const modal = document.getElementById('auth-modal');
    const body = document.getElementById('auth-modal-body');
    if (!modal || modal.hidden || !body) return;

    const titleEl = document.getElementById('auth-heading');
    const subEl = document.getElementById('auth-modal-sub');
    const userDeckCount = window.TopdeckAccountTransfer && typeof window.TopdeckAccountTransfer.getUserDeckCount === 'function'
      ? window.TopdeckAccountTransfer.getUserDeckCount()
      : 0;

    const unconfiguredBanner = !authState.configured ? `
      <div class="auth-banner warn">
        ${authState.localhostGuarded
          ? `<strong>Local Dev Guard active</strong> — production Supabase is paused on <code>localhost</code> so local tests never touch live accounts. Add <code>?supabase=live</code> to connect live, or preview locally below.`
          : `<strong>Supabase not connected yet</strong> — add your free Project URL &amp; anon key in <code>supabase-config.js</code> (see <code>SUPABASE_SETUP.md</code>) for real email verification &amp; cross-device sync.`}
        ${!authState.user && !authState.demoModeActive ? `
          <div style="margin-top:8px;">
            <button type="button" class="btn btn-sm btn-primary" id="btn-start-demo-auth">Try Local Demo Account</button>
          </div>
        ` : ''}
      </div>
    ` : '';

    const errorHtml = authState.lastError ? `
      <div class="auth-banner error">
        <div>${esc(authState.lastError)}</div>
        ${authState.unverifiedLoginEmail ? `
          <div style="margin-top:8px;">
            <button type="button" class="btn btn-sm btn-ghost" id="btn-inline-resend">Resend Verification Email</button>
          </div>
        ` : ''}
      </div>
    ` : '';

    const noticeHtml = authState.notice ? `
      <div class="auth-banner ok">${esc(authState.notice)}</div>
    ` : '';

    // ---- VIEW: PASSWORD RECOVERY (SET NEW PASSWORD — RULE 1) ----
    if (authState.view === 'recovery') {
      titleEl.textContent = 'Set New Password';
      subEl.textContent = authState.user && authState.user.email
        ? `Choose a new password for ${authState.user.email}`
        : 'Enter a new password for your Topdeck account';

      body.innerHTML = `
        ${errorHtml}
        ${noticeHtml}
        <form class="auth-form" id="auth-recovery-form">
          <label class="auth-field">
            <span>New password (min 6 characters)</span>
            <input type="password" id="auth-new-password-input" class="text-input" placeholder="New password" minlength="6" autocomplete="new-password" required />
          </label>
          <label class="auth-field">
            <span>Confirm new password</span>
            <input type="password" id="auth-confirm-password-input" class="text-input" placeholder="Repeat new password" minlength="6" autocomplete="new-password" required />
          </label>
          <button type="submit" class="btn btn-primary auth-submit-btn" id="btn-auth-recovery-submit">Update Password</button>
        </form>
      `;
      return;
    }

    // ---- VIEW: SIGNED-IN ACCOUNT PANEL ----
    if (authState.user) {
      titleEl.textContent = authState.user.isDemo ? 'Demo Account (Local Preview)' : 'Your Topdeck Account';
      subEl.textContent = authState.user.isDemo
        ? 'Simulating verified Supabase cloud sync locally on this device'
        : 'Connected to Supabase Auth & PostgreSQL Row Level Security';

      const syncLabel = authState.syncStatus === 'syncing'
        ? 'Syncing...'
        : authState.syncStatus === 'error'
          ? 'Sync error'
          : `Synced · ${formatSyncTime(authState.lastSyncedAt)}`;

      body.innerHTML = `
        ${unconfiguredBanner}
        ${errorHtml}
        ${noticeHtml}
        <div class="auth-account-card">
          <div class="auth-account-head">
            <div class="auth-avatar-lg">${esc(getUserInitials(authState.user.email))}</div>
            <div class="auth-account-meta">
              <div class="auth-account-email">${esc(authState.user.email)}</div>
              <div class="auth-account-badges">
                <span class="auth-pill ${authState.user.verified ? 'verified' : 'demo'}">${authState.user.verified ? 'Email Verified ✓' : 'Unverified'}</span>
                <span class="auth-pill ${authState.user.isDemo ? 'demo' : 'cloud'}">${authState.user.isDemo ? 'Local Demo' : 'Supabase Cloud'}</span>
              </div>
            </div>
          </div>

          <div class="auth-stats-row">
            <div class="auth-stat-box">
              <span class="auth-stat-label">Saved Decks</span>
              <strong class="auth-stat-val" id="auth-synced-deck-count">${userDeckCount}</strong>
            </div>
            <div class="auth-stat-box">
              <span class="auth-stat-label">Sync Status</span>
              <strong class="auth-stat-val" id="auth-sync-status-label">${esc(syncLabel)}</strong>
            </div>
            <div class="auth-stat-box">
              <span class="auth-stat-label">Schema</span>
              <strong class="auth-stat-val">v2 · RLS</strong>
            </div>
          </div>

          <div class="auth-account-actions">
            <button type="button" class="btn btn-primary" id="btn-auth-sync-now" ${authState.syncing ? 'disabled' : ''}>${authState.syncing ? 'Syncing...' : 'Sync Now'}</button>
            <button type="button" class="btn btn-ghost" id="btn-auth-signout">Sign Out</button>
          </div>
        </div>
      `;
      return;
    }

    // ---- VIEW: VERIFY YOUR EMAIL ----
    if (authState.view === 'verify') {
      titleEl.textContent = 'Verify Your Email';
      subEl.textContent = authState.configured
        ? 'Click the verification link in your inbox to activate cloud sync'
        : 'Demo Preview — enter the simulated 6-digit verification code below';

      body.innerHTML = `
        ${unconfiguredBanner}
        ${errorHtml}
        ${noticeHtml}
        <div class="auth-verify-card">
          <div class="auth-verify-icon" aria-hidden="true">✉</div>
          <h3 class="auth-verify-title">Check ${esc(authState.pendingEmail)}</h3>
          ${authState.configured ? `
            <p class="auth-verify-copy">We sent a confirmation link to <strong>${esc(authState.pendingEmail)}</strong>. Clicking the link brings you right back to Topdeck and automatically syncs your ${userDeckCount} local deck${userDeckCount === 1 ? '' : 's'} &amp; history.</p>
            <div class="auth-verify-actions">
              <button type="button" class="btn btn-primary" id="btn-resend-verify">Resend Verification Email</button>
              <button type="button" class="btn btn-ghost" data-auth-view="login">Back to Sign In</button>
            </div>
          ` : `
            <div class="auth-demo-code-box">
              <span class="auth-demo-code-label">Demo Preview 6-Digit Code</span>
              <strong class="auth-demo-code-val" id="auth-demo-code-display">${esc(authState.demoCode)}</strong>
            </div>
            <form class="auth-form" id="auth-verify-demo-form">
              <label class="auth-field">
                <span>Enter 6-digit verification code</span>
                <input type="text" id="auth-demo-code-input" class="text-input" inputmode="numeric" maxlength="6" placeholder="6-digit code" autocomplete="one-time-code" required />
              </label>
              <button type="submit" class="btn btn-primary auth-submit-btn" id="btn-verify-demo-submit">Verify Email &amp; Transfer Decks</button>
            </form>
            <div class="auth-verify-links">
              <button type="button" class="link-btn" id="btn-resend-verify">Resend Code</button>
              <span class="dot">·</span>
              <button type="button" class="link-btn" data-auth-view="signup">Use a different email</button>
            </div>
          `}
        </div>
      `;
      return;
    }

    // ---- VIEW: FORGOT PASSWORD ----
    if (authState.view === 'forgot') {
      titleEl.textContent = 'Reset Password';
      subEl.textContent = 'We will email you a link to set a new password';
      body.innerHTML = `
        ${unconfiguredBanner}
        ${errorHtml}
        ${noticeHtml}
        <form class="auth-form" id="auth-forgot-form">
          <label class="auth-field">
            <span>Email address</span>
            <input type="email" id="auth-forgot-email" class="text-input" placeholder="you@example.com" autocomplete="email" required />
          </label>
          <button type="submit" class="btn btn-primary auth-submit-btn">Send Reset Link</button>
        </form>
        <div class="auth-switch-row">
          <button type="button" class="link-btn" data-auth-view="login">← Back to Sign In</button>
        </div>
      `;
      return;
    }

    // ---- VIEW: SIGN IN / CREATE ACCOUNT ----
    const isSignup = authState.view === 'signup';
    titleEl.textContent = isSignup ? 'Create Topdeck Account' : 'Sign In to Topdeck';
    subEl.textContent = authState.configured
      ? 'Free email-verified cloud sync for your decks, snapshots & preferences'
      : (authState.demoModeActive
        ? 'Local Demo Preview — test Sign Up, Email Verification & Deck Transfer locally'
        : 'Sync decks & snapshot history across devices with Supabase (Free Tier)');

    const showForm = authState.configured || authState.demoModeActive;

    body.innerHTML = `
      ${unconfiguredBanner}
      ${errorHtml}
      ${noticeHtml}
      ${showForm ? `
        <div class="auth-tabs" role="tablist">
          <button type="button" class="auth-tab ${!isSignup ? 'active' : ''}" data-auth-view="login">Sign In</button>
          <button type="button" class="auth-tab ${isSignup ? 'active' : ''}" data-auth-view="signup">Create Account</button>
        </div>

        <form class="auth-form" id="${isSignup ? 'auth-signup-form' : 'auth-login-form'}">
          <label class="auth-field">
            <span>Email</span>
            <input type="email" id="auth-email-input" class="text-input" value="${esc(authState.pendingEmail)}" placeholder="you@example.com" autocomplete="email" required />
          </label>
          <label class="auth-field">
            <span>Password ${isSignup ? '(min 6 characters)' : ''}</span>
            <input type="password" id="auth-password-input" class="text-input" placeholder="••••••••" minlength="6" autocomplete="${isSignup ? 'new-password' : 'current-password'}" required />
          </label>
          <button type="submit" class="btn btn-primary auth-submit-btn" id="btn-auth-submit">
            ${isSignup
              ? (authState.configured ? 'Create Account & Send Verification' : 'Create Demo Account')
              : (authState.configured ? 'Sign In' : 'Sign In (Demo)')}
          </button>
        </form>

        <div class="auth-switch-row">
          ${!isSignup ? '<button type="button" class="link-btn" data-auth-view="forgot">Forgot password?</button>' : `<span style="font-size:12px;color:var(--text-3);">${userDeckCount} local deck${userDeckCount === 1 ? '' : 's'} ready to transfer on verification</span>`}
        </div>
      ` : `
        <div class="auth-setup-note">
          <strong>Your decks are already safe locally</strong> (${userDeckCount} saved deck${userDeckCount === 1 ? '' : 's'} on this browser). ${authState.localhostGuarded ? 'On your deployed domain, Supabase connects live automatically.' : 'Connect a free Supabase project anytime via <code>SUPABASE_SETUP.md</code>.'} Click <strong>Try Local Demo Account</strong> above to preview the full sign-up &amp; email verification flow right now.
        </div>
      `}
    `;
  }

  // ==================== INITIALIZATION & EVENT BINDING ====================
  async function initSupabaseSession() {
    authState.configured = isSupabaseConfigured();
    if (!authState.configured) {
      loadDemoStorage();
      renderAuthButton();
      updateHistoryFooterBadge();
      return;
    }

    try {
      const client = await ensureSupabaseClient();
      if (!client) return;

      const callbackType = detectAuthCallbackType();

      client.auth.onAuthStateChange(async (event, session) => {
        // Rule 1: Complete PASSWORD_RECOVERY callback loop cleanly
        if (event === 'PASSWORD_RECOVERY' || (callbackType === 'recovery' && session && session.user && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION'))) {
          if (session && session.user) {
            authState.user = {
              id: session.user.id,
              email: session.user.email || '',
              verified: deriveVerifiedFlag(session.user),
              isDemo: false
            };
            authState.mode = 'supabase';
          }
          renderAuthButton();
          updateHistoryFooterBadge();
          openAuthModal('recovery');
          return;
        }

        if (session && session.user) {
          const wasSignedOut = !authState.user;
          authState.user = {
            id: session.user.id,
            email: session.user.email || '',
            verified: deriveVerifiedFlag(session.user),
            isDemo: false
          };
          authState.mode = 'supabase';

          if (event === 'SIGNED_IN' && (callbackType === 'signup' || authState.view === 'verify')) {
            cleanAuthCallbackUrl();
            toast(`Email verified! Signed in as ${authState.user.email}`);
            authState.view = 'account';
          }
          renderAuthButton();
          renderAuthModal();
          updateHistoryFooterBadge();

          // Rule 3: Deduplicate post-login sync
          if (wasSignedOut || event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
            if (Date.now() - authState.lastSignInSyncAt > 1500) {
              authState.lastSignInSyncAt = Date.now();
              await syncWithSupabase({ quiet: event === 'INITIAL_SESSION' });
            }
          }
        } else if (event === 'SIGNED_OUT') {
          authState.user = null;
          authState.mode = 'guest';
          authState.syncStatus = 'idle';
          renderAuthButton();
          renderAuthModal();
          updateHistoryFooterBadge();
        }
      });

      const { data } = await client.auth.getSession();
      if (data && data.session && data.session.user) {
        authState.user = {
          id: data.session.user.id,
          email: data.session.user.email || '',
          verified: deriveVerifiedFlag(data.session.user),
          isDemo: false
        };
        authState.mode = 'supabase';
        renderAuthButton();
        updateHistoryFooterBadge();
        if (callbackType === 'recovery') {
          openAuthModal('recovery');
        } else if (Date.now() - authState.lastSignInSyncAt > 1500) {
          authState.lastSignInSyncAt = Date.now();
          await syncWithSupabase({ quiet: true });
        }
      }
    } catch (_) {
      renderAuthButton();
      updateHistoryFooterBadge();
    }
  }

  function bindAuthEvents() {
    const btnAuth = document.getElementById('btn-auth');
    if (btnAuth) btnAuth.addEventListener('click', () => openAuthModal());

    const closeBtn = document.getElementById('auth-close');
    if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);

    const backdrop = document.getElementById('auth-modal');
    if (backdrop) {
      backdrop.addEventListener('click', e => {
        if (e.target.id === 'auth-modal') closeAuthModal();
      });
    }

    const body = document.getElementById('auth-modal-body');
    if (body) {
      body.addEventListener('click', e => {
        if (e.target.closest('#btn-start-demo-auth')) {
          authState.demoModeActive = true;
          authState.view = 'signup';
          authState.lastError = '';
          authState.notice = '';
          renderAuthModal();
          return;
        }
        const viewBtn = e.target.closest('[data-auth-view]');
        if (viewBtn) {
          authState.view = viewBtn.dataset.authView;
          authState.lastError = '';
          authState.notice = '';
          authState.unverifiedLoginEmail = '';
          renderAuthModal();
          return;
        }
        if (e.target.closest('#btn-resend-verify')) {
          handleResendVerification(authState.pendingEmail);
          return;
        }
        if (e.target.closest('#btn-inline-resend')) {
          handleResendVerification(authState.unverifiedLoginEmail);
          return;
        }
        if (e.target.closest('#btn-auth-sync-now')) {
          syncWithSupabase({ quiet: false });
          return;
        }
        if (e.target.closest('#btn-auth-signout')) {
          handleSignOut();
          return;
        }
      });

      body.addEventListener('submit', e => {
        if (e.target.id === 'auth-signup-form') {
          e.preventDefault();
          const email = document.getElementById('auth-email-input')?.value || '';
          const pass = document.getElementById('auth-password-input')?.value || '';
          handleSignUp(email, pass);
          return;
        }
        if (e.target.id === 'auth-login-form') {
          e.preventDefault();
          const email = document.getElementById('auth-email-input')?.value || '';
          const pass = document.getElementById('auth-password-input')?.value || '';
          handleLogIn(email, pass);
          return;
        }
        if (e.target.id === 'auth-forgot-form') {
          e.preventDefault();
          const email = document.getElementById('auth-forgot-email')?.value || '';
          handleForgotPassword(email);
          return;
        }
        if (e.target.id === 'auth-recovery-form') {
          e.preventDefault();
          const p1 = document.getElementById('auth-new-password-input')?.value || '';
          const p2 = document.getElementById('auth-confirm-password-input')?.value || '';
          handleUpdatePassword(p1, p2);
          return;
        }
        if (e.target.id === 'auth-verify-demo-form') {
          e.preventDefault();
          const code = document.getElementById('auth-demo-code-input')?.value || '';
          handleVerifyDemoCode(code);
        }
      });
    }

    document.addEventListener('keydown', e => {
      const mobileSheet = document.getElementById('mobile-card-sheet');
      if (mobileSheet && !mobileSheet.hidden) return;
      const m = document.getElementById('auth-modal');
      if (m && !m.hidden && e.key === 'Escape') {
        e.preventDefault();
        closeAuthModal();
      }
    });

    window.addEventListener('topdeck:state-changed', e => {
      scheduleBackgroundSync(e.detail || {});
    });
  }

  async function init() {
    if (!authState.initialized) {
      authState.initialized = true;
      bindAuthEvents();
    } else {
      authState.client = null;
      authState.lastSignInSyncAt = 0;
    }
    renderAuthButton();
    updateHistoryFooterBadge();
    await initSupabaseSession();
  }

  window.TopdeckAuth = {
    init,
    open: openAuthModal,
    close: closeAuthModal,
    syncNow: () => syncWithSupabase({ quiet: false }),
    signUp: handleSignUp,
    signIn: handleLogIn,
    resendVerification: handleResendVerification,
    updatePassword: handleUpdatePassword,
    signOut: handleSignOut,
    getTombstones: loadTombstones,
    getState: () => ({
      mode: authState.mode,
      configured: authState.configured,
      localhostGuarded: authState.localhostGuarded,
      user: authState.user ? { ...authState.user } : null,
      view: authState.view,
      syncStatus: authState.syncStatus,
      lastSyncedAt: authState.lastSyncedAt
    })
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { init(); });
  } else {
    init();
  }
})();
