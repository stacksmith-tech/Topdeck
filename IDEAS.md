# Topdeck — Roadmap & High-Leverage Website Ideas

> Grounded in Topdeck's actual zero-build architecture: static HTML/CSS/JS deployed on Vercel, live Scryfall API (25,000+ cards), 5 exact official 100-card Commander precons (led by *Limit Break*), Official Commander Brackets (1–5 with 59 Scryfall Game Changers), `schemaVersion: 2` local/Supabase deck history (`topdeck_decks` & `topdeck_preferences` with RLS), Buy/Local ZIP finder, and iPhone 14+ native-feel bottom sheets.

---

## Tier 1 — Quick Wins (High Delight, Low Effort)

### 1. Pick Your Card Art & Alternate Printings (Scryfall Prints Picker)
- **Why players love it:** Magic players are deeply attached to specific artwork—borderless Final Fantasy VII *Cloud*, Secret Lair *Sol Ring*, retro-frame *Counterspell*, or full-art basics. Legacy builders bury art swapping inside cramped text dropdowns; Topdeck is already card-art-first, making visual art picking an instant delight.
- **How it fits Topdeck's stack:** Add an **`Art / Print`** button in the Card Preview panel and `#mobile-card-sheet`. On click, query Scryfall's `https://api.scryfall.com/cards/search?q=!"<cardName>"&unique=prints&order=released` (cached in `localStorage`) and display a visual thumbnail grid with set code and USD price. Selecting a printing updates `card.scryfallId`, `card.imgPath`, and `card.usd` directly—persisting automatically inside `schemaVersion: 2` snapshots and Supabase `topdeck_decks.payload` with **zero database schema changes**.
- **Estimated effort:** **Small** (~2–3 hours, purely client-side).

### 2. 1-Click Printable Playtest Proxy Sheet (Zero-Dependency `@media print`)
- **Why players love it:** Before spending $150+ at an LGS or TCGplayer on a new brew—or testing 10 upgrades to *Limit Break*—players print exact `63mm × 88mm` proxy sheets to sleeve in front of basic lands. Today they have to export `.txt` and jump to MTGPrint in a separate tab.
- **How it fits Topdeck's stack:** Add a **`Print Proxies`** button inside the `Buy / Local` modal with a quick scope toggle (*"Cards I Need Only"* vs *"Full Deck"* vs *"Considering Only"*). Render an exact 3×3 (`9 cards/page`) grid of Topdeck's existing `cards.scryfall.io/normal/` images sized to `63mm × 88mm` with subtle corner cut marks using native CSS `@page` + `@media print` and `window.print()`. Zero PDF library, zero backend.
- **Estimated effort:** **Small** (~2 hours, pure HTML/CSS print stylesheet).

### 3. Official Precon "10-In / 10-Out" Upgrade Guides (Starting with *Limit Break*!)
- **Why players love it:** The #1 search after buying a Commander precon like Final Fantasy's *Limit Break* or Ixalan's *Veloci-Ramp-Tor* is *"What are the 10 best budget upgrades and what 10 cards do I cut?"* Today brewers scrub through 30-minute videos and manually edit 20 cards one by one.
- **How it fits Topdeck's stack:** Add curated, Scryfall-verified upgrade tracks (`Budget +$25`, `Focused +$75`, `Bracket 3 Power-Up`) inside `starters-data.js` for all 5 official precons (led by **Limit Break** — e.g., swapping high-MV filler for *Sigarda's Aid*, *Forge Anew*, *Open the Armory*, *Fighter Class*, *Sram, Senior Edificer*). Opening a precon surfaces a sleek **`Upgrade Guide`** drawer showing the side-by-side `10 Out / 10 In` visual diff, live **Avg MV / USD / Official Bracket delta**, per-card checkboxes, and a **1-click Apply** (auto-saving a `v1` baseline in History so players can revert cleanly).
- **Estimated effort:** **Small–Medium** (~3–4 hours, curated data + drawer reusing existing History diff & `TopdeckBrackets`).

---

## Tier 2 — Killer Differentiators (Why Brewers Switch to Topdeck)

### 4. Shareable Live Deck URLs + Tabletop Rule-0 QR Code
- **Why players love it:** At an LGS table or on SpellTable, brewers want to share a link—or flash a phone QR code—so opponents can instantly inspect their visual decklist, Official Bracket (`B2 · Core`), Game Changers, and opening hand odds without needing an account.
- **How it fits Topdeck's stack:** Pair two clean layers:
  1. **Zero-account compact URLs:** Compress `name + qty` lists via the native browser `CompressionStream('deflate-raw')` + base64url into `#share=...` URLs that open anywhere on Vercel.
  2. **Short persistent links (Supabase):** Add `is_public boolean not null default false` and `share_slug text unique` to `public.topdeck_decks` with one read-only RLS policy (`for select to anon, authenticated using (is_public = true)`). Add a tiny zero-dependency inline SVG QR generator inside the **Share / Rule 0** modal so players can literally hold up their phone at Commander night.
- **Estimated effort:** **Medium** (~4–5 hours, tiny additive migration to `supabase/schema.sql` + share view).

### 5. "Cheaper Alternatives" Budget Swapper & Bracket De-Escalator
- **Why players love it:** Two universal pain points no major builder solves in one click: *"I love this list, but $930 is over my $100 budget"* and *"My deck accidentally hit Bracket 4 because of Rhystic Study and Fierce Guardianship—what do I swap in to drop cleanly to Bracket 2 or 3?"*
- **How it fits Topdeck's stack:** On any card priced `>= $8` or flagged by `TopdeckBrackets` (Game Changer, MLD, Extra Turn, Early Combo), show a **`Budget / Lower-Bracket Swap`** button in Card Preview and `#mobile-card-sheet`. Query Scryfall using the card's role (`Ramp`, `Draw`, `Removal`, `Protection`, `Equipment`), the Commander's `id<=...`, and `usd<=3 -is:gamechanger order=edhrec`. Clicking **`Swap In`** replaces the card immediately and shows the live `-$USD` savings and Bracket drop (`B4 → B3 → B2`).
- **Estimated effort:** **Medium** (~4–5 hours, builds directly on `TopdeckBrackets`, role tags, and existing live Scryfall search).

### 6. "Cards I Already Own" Cross-Deck Binder & Precon Overlap Finder
- **Why players love it:** Once a brewer owns 2 precons (e.g., *Limit Break* + *Veloci-Ramp-Tor*) or maintains 4+ decks, they constantly re-buy staples they already own (*Sol Ring*, *Swords to Plowshares*, *Cultivate*, *Command Tower*) or forget which deck currently holds their *Smothering Tithe*.
- **How it fits Topdeck's stack:** Topdeck already persists `topdeck_owned_v1` in `localStorage` and syncs it via `public.topdeck_preferences.owned` in Supabase! Upgrade owned tracking with a **Global Binder Mode** toggle + 1-click **"Mark Precon Owned"** on the 5 official precons. Automatically display subtle **`Owned`** or **`Also in: Limit Break`** badges across the Deck Grid, `+ Add Card` results, and `Buy / Local`, and automatically deduct already-owned cards from `Buy · $USD` totals across every deck.
- **Estimated effort:** **Medium** (~4 hours, extends existing `topdeck_preferences.owned` & `renderBuyModal()`).

---

## Tier 3 — Next-Level Community & Gameplay Features

### 7. 4-Player Commander Pod Fairness & Curve Comparator
- **Why players love it:** Rule 0 breaks down when four friends sit down with mismatched power levels (one accidental Bracket 4 list crushing three Bracket 2 precons). Comparing an entire 4-seat pod visually in 10 seconds turns Rule 0 from guesswork into a fun pre-game ritual.
- **How it fits Topdeck's stack:** Add a lightweight **Pod Check** view where you slot 4 decks from My Saved Decks, the 5 Official Precons, or pasted `.txt` / share URLs. Run Topdeck's existing `TopdeckBrackets` evaluator and client-side `Sim 1,000 Hands` Monte Carlo engine across all 4 decks simultaneously (< 60ms total) to render a **Pod Fairness Card** comparing Brackets, Game Changers, Average MV, Turn-2 Play %, and mismatched-seat warnings.
- **Estimated effort:** **Medium–Large** (~6–8 hours, 100% client-side reusing existing `TopdeckBrackets` & hand simulator).

### 8. Visual Deck-to-Deck Diff & 1-Click Community Forking
- **Why players love it:** Brewers love comparing *their* upgraded *Limit Break* list against the stock Wizards precon—or comparing two friends' *Cloud* lists side-by-side—and forking a friend's deck with clean lineage.
- **How it fits Topdeck's stack:** Extend Topdeck's existing **History Diff Inspector** (`#history-modal`, which already renders `+ Added` / `− Removed` rows with hover popovers and mobile tap-to-preview!) with a **"Compare Against Another Deck"** selector (any saved deck, stock Official Precon, or shared deck URL). Pair with a **`Fork to My Decks`** button on shared Supabase decks that creates a `schemaVersion: 2` copy seeded with a `v1` baseline (`"Forked from ..."`).
- **Estimated effort:** **Medium** (~5–6 hours, reuses existing diff UI & `schemaVersion: 2` history).

### 9. Interactive Synergy & Combo Line Explainer ("How This Deck Wins")
- **Why players love it:** New players opening a 100-card precon—or brewers returning to a list months later—often miss key synergy engines or accidental 2-card combos in their own 99. Most sites dump raw EDHREC synergy percentages without explaining *why* two cards belong together.
- **How it fits Topdeck's stack:** Enrich Topdeck's existing `TopdeckBrackets.data.twoCardCombos` (already 54 verified combos with plain-English `note` fields) and `detectCommanderThemes()` into a **"Key Synergies & Win Lines"** section inside `Stats & Mana`. Group cards into readable play-pattern pairs (e.g., *Free Equip Enablers + High-Impact Equipment*, *Connive Triggers + Graveyard Payoffs*, *2-Card Infinite Loops* with step-by-step callouts), plus a subtle **"Completes a 2-Card Combo!"** heads-up badge inside `+ Add Card` before a player accidentally bumps their Bracket 2 deck into Bracket 4.
- **Estimated effort:** **Medium–Large** (~6–8 hours, pure client-side expansion of `TopdeckBrackets` & `detectCommanderThemes`).

---

## Self-Improvement Upgrades for How We Build Topdeck

Looking across our 19 iterations—and the fact that `app.js` has grown to ~6,440 lines and `styles.css` to ~6,000 lines—these **3 concrete engineering & process rules** would eliminate our highest-frequency bug classes and make every future feature safer to ship (candidates to fold into `LESSONS.md`):

1. **Maintain a Single Zero-Dependency Automated Smoke & Invariant Suite (`scripts/verify.mjs`):**
   - *Why:* Across our commits, we caught boot-time TDZ crashes (`ORACLE_BY_NAME` in #88), double-splice restore bugs (#96), DOM ID mismatches, CSS brace imbalances, corrupted `localStorage` edge cases, and mobile overflow regressions manually.
   - *Rule Candidate:* Keep a fast, repeatable verification script in the repo (run before every commit) that checks JS syntax, DOM ID parity (`index.html` ↔ `app.js`/`auth.js`), CSS brace balance, precon 100-card & `color_identity` legality, Bracket evaluation baselines (*Limit Break* = B2, *Counter Blitz* = B3), and `1440×900` + `390×844` zero-overflow invariants.

2. **Enforce a Single Modal/Sheet Stack Manager & Accessibility Contract:**
   - *Why:* Stacking `#mobile-card-sheet` on top of `#quick-add-modal`, `#history-modal`, `#buy-modal`, and `#auth-modal` repeatedly risked `z-index` clashes, wrong `Escape`-key close order, leaked body scroll locks, and focus loss.
   - *Rule Candidate:* Route all modals and mobile sheets through one LIFO `ModalStack` controller that guarantees top-most-only `Escape` closing, reference-counted body scroll locking, `aria-modal="true"` + focus restoration to the opener on close, and explicit `z-index` layer tokens in CSS custom properties.

3. **Decompose Monolithic Vanilla Files into Native ES Modules (Zero Build Step Required):**
   - *Why:* At 6,400+ lines in a single IIFE (`app.js`), declaration ordering causes silent TDZ hazards and makes pure logic (hypergeometric math, Bracket evaluation, `.txt` parsing, deck diffing) hard to unit-test independently of DOM state.
   - *Rule Candidate:* As new major features land, extract pure, DOM-free modules using native browser `<script type="module">` (e.g., `lib/brackets.js`, `lib/math.js`, `lib/txt-parser.js`, `lib/deck-store.js`) so Topdeck stays 100% zero-build on Vercel while keeping modules under ~800 lines and directly unit-testable in Node.
