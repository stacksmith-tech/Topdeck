/* ==========================================================================
   Topdeck — Supabase Configuration (Free Tier Auth & Cloud Sync)
   --------------------------------------------------------------------------
   Production domains (e.g. *.vercel.app) connect live automatically.
   Localhost / 127.0.0.1 / file: origins stay in safe local/demo mode by
   default so development & testing never accidentally mutate production
   Auth or DB rows. Pass ?supabase=live in the URL (or set
   localStorage.topdeck_force_live_supabase = "1") to test live locally.

   See SUPABASE_SETUP.md for the 3-minute setup guide & RLS explanation.
   ========================================================================== */
window.TOPDECK_SUPABASE_CONFIG = {
  url: "https://jumsbgjxerzdhznapihu.supabase.co",
  anonKey: "sb_publishable_Wv9boktrl7u4yzZcQDtnSQ_2N03o3sa",
  allowLocalhostLive: false
};
