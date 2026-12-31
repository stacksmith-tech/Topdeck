/* ==========================================================================
   Topdeck — Supabase Configuration (Free Tier Auth & Cloud Sync)
   --------------------------------------------------------------------------
   To enable real user accounts, email verification, and cross-device cloud
   deck/history sync, paste your Supabase Project URL and public anon key
   below. See SUPABASE_SETUP.md for the 3-minute setup guide.

   Why is the anon key safe in frontend code?
   Supabase's anon (publishable) key is designed for browsers and is strictly
   protected by PostgreSQL Row Level Security (RLS) in supabase/schema.sql so
   every user can only read or write their own rows (auth.uid() = user_id).

   When left blank, Topdeck runs 100% locally with zero network errors and
   offers a local Demo Account Preview inside the Sign In modal.
   ========================================================================== */
window.TOPDECK_SUPABASE_CONFIG = {
  url: "https://jumsbgjxerzdhznapihu.supabase.co",
  anonKey: "sb_publishable_Wv9boktrl7u4yzZcQDtnSQ_2N03o3sa"
};
