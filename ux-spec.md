# Topdeck — UX & Product Specification (Simplified Card-First Edition)

> **Brand Name:** Topdeck  
> **Concept:** A calm, card-art-first Magic: The Gathering deck builder. Visual card scanning, effortless `104 → 100` trimming, plain-English live mana math, and real-image sample hands—without spreadsheet clutter.  
> **Scope:** Competitive takeaway, product vision & personas, core differentiators, streamlined 3-view architecture, annotated wireframes, Start Your Deck (`0 → 100 / 0 → 60`) flow, My Decks & Starter Decks shelf, Buy & Local Game Stores modal, real card image & hover strategy, responsive notes, and keyboard shortcuts.

---

## 1. Why Existing Deck Builders Still Feel Cluttered

Brewers today split their workflow across Moxfield, Archidekt, EDHREC, Scryfall, and external hypergeometric calculators—and still run into the same everyday friction:

| Tool | Strength | Everyday Friction |
| :--- | :--- | :--- |
| **Moxfield** | Clean list editor, fast goldfishing, active community. | Text-heavy by default; no dedicated `104 → 100` cut workflow; mana stats are raw counts instead of plain-English cast odds. |
| **Archidekt** | Visual card stacks and flexible custom categories. | Stacks and settings panels crowd the screen on 100-card decks; role filtering and mana feedback require extra setup. |
| **EDHREC** | Instant synergy & staple discovery. | Discovery site, not a live deck editor; doesn't show how a card impacts your curve or opening hands. |
| **Scryfall** | Best-in-class card images and instant search. | Lives in a separate tab; copying cards back and forth breaks flow. |
| **MTGGoldfish / TappedOut** | Metagame context and long-standing deck hosting. | Dated, dense layouts with weak visual browsing and slow edit loops. |

### The 4 Friction Points Topdeck Solves Simply
1. **Text Walls Instead of Cards:** Magic players recognize cards by art first. Topdeck makes **real card images** the default surface across Deck, Preview, and Sample Hands.
2. **The 104 → 100 Cut Wall:** Cutting the last 4–8 cards in Commander shouldn't feel like accounting. One-click **Cut Mode** moves cards cleanly to a collapsible **Considering** tray with instant Undo and live count updates.
3. **Intimidating Mana Spreadsheets:** Most brewers don't want a 40-cell matrix—they want three honest, live numbers in plain English (*Will I keep my opening hand? Will I hit 3 lands by Turn 3? Can I cast my Commander on curve?*).
4. **Slow Search & Disconnected Hand Checks:** Pressing `/` adds cards without leaving the deck, and **Sample Hand** shows a real 7-card visual spread one click away.

---

## 2. Product Vision & Personas

### Product Vision
**Topdeck** feels like spreading real Magic cards across a clean dark playmat. Every screen prioritizes breathing room, crisp card artwork, and immediate feedback—giving brewers live hypergeometric math and multi-role filtering *under the hood* while keeping the interface calm and scannable at a glance.

### Target Personas
1. **Maya (Commander Brewer):** Trims 104–110 card lists down to 100, filters by both card type (`Creatures`, `Lands`) and role (`Ramp`, `Removal`, `Draw`), and checks whether her 3-color mana base actually casts her Commander on Turn 3.
2. **Devon (60-Card Player):** Wants quick `/` search-to-add, clean mana curve checks, and fast 7-card London Mulligan draws to test opening-hand consistency.
3. **Sam (Casual / Cube Tinkerer):** Browses decks visually by card art, swaps candidates in and out of the Considering tray, and wants zero UI friction on desktop or tablet.

---

## 3. Core Differentiators

1. **Card-Art-First Visual Grid (Real Scryfall Images):** Every card displays real MTG artwork (`cards.scryfall.io` CDN `normal` / `art_crop` with `loading="lazy"` and a styled offline card-frame fallback), with crisp hover zoom and an optional **Compact List** toggle.
2. **One-Click Cut Mode (`104 → 100`):** Toggling **Cut Mode** surfaces a simple hover `×` button on every card to send it to the collapsible **Considering** tray (with Undo), live-updating deck count and mana probabilities.
3. **Unified Type + Role Filter Pills:** One clean row of filter pills (`All`, `Creatures`, `Spells`, `Lands`, `Ramp`, `Removal`, `Draw`) lets multi-role cards appear under every role they serve without duplicating cards or adding separate screens.
4. **Plain-English Live Hypergeometric Odds:** Real exact hypergeometric math ($N_{\text{lib}} = \text{Mainboard} - 1$ for Commander, $7 + T$ cards seen with multiplayer Turn-1 draw) presented as **3 clear probability cards** instead of dense matrices.
5. **Visual 7-Card Sample Hand & Instant Verdict:** Draws directly from the live decklist into a spacious 7-card visual art spread with **New Hand**, **Mulligan**, and **Draw Card** plus a single-line Keepability verdict.
6. **Toggleable Sketch Notes:** An unobtrusive `Sketch Notes` toggle (off by default) reveals concise UX rationale pins on key controls for design walkthroughs without cluttering everyday use.

---

## 4. Streamlined Information Architecture (Start Screen + 3 Views)

Topdeck opens directly onto a clean, full-page **Start Your Deck** screen (when no active deck is selected yet, or whenever `+ New Deck` is clicked) and flows straight into **one calm top header** and **three focused views**—removing noisy telemetry tickers, sub-bars, and redundant tabs.

```text
Topdeck
├── Default Landing: Start Your Deck (Full-Page — hides redundant `+ New Deck` / `Sketch Notes` header controls)
│   ├── Format Toggle: [Commander (100)*] [60-Card] + Consolidated [↑ Import .txt]
│   ├── Above-the-Fold Quick-Launch Precon Strip: [Limit Break · B2] [Counter Blitz · B3] [Veloci-Ramp-Tor · B2]
│   ├── All Commanders Carousel: Live Scryfall `is:commander` (~3,762) · Playstyle Chips · `‹` / `›` Paging · WUBRGC & Sort
│   ├── Synced Selected Commander Pill + Auto-Populated Deck Name + Primary [Start Building ->] CTA + [Paste a Decklist]
│   └── My Decks & Starter Decks Shelf (Saved Decks + Filterable Real 100-Card Precons & Starters)
└── Active Deck Workspace
    ├── Minimal Top Header
    │   ├── Deck Switcher + `+ New Deck` (Commander Art Thumbnail · Active Deck · Format & Color Pips)
    │   ├── 3 Primary View Tabs:  [1 Deck]  [2 Stats & Mana]  [3 Sample Hand]
    │   └── Right Controls:  [1 / 100 or 104 / 100]  [B2 · Core]  [Cut Mode]  [Sketch Notes]  [Sign In]
    ├── View 1: Deck          — Quick Search/Add (`/` with `✨ Suggested` Synergy + Deck Gaps) · Filter Pills
    │                           (incl. dynamic `Considering (N)`) · Guided Build Checklist (`✨ Quick-Fill`) ·
    │                           Toolbar (`Save Copy`, `History`, `Save .txt`, `Load .txt`, `Saved ✓`, `Buy · $USD`) ·
    │                           Visual Card Grid / List · Considering · Preview
    ├── View 2: Stats & Mana  — Mana Curve Bar Chart · WUBRG Pip vs Source Bars ·
    │                           3 Plain-English Live Hypergeometric Probability Cards ·
    │                           Official Commander Brackets (1–5) Meter (compact zero-count bar + expand toggle)
    ├── View 3: Sample Hand   — Large 7-Card Real-Image Spread · New Hand / Mulligan / Draw Card ·
    │                           Turn 1–4 Goldfish Bar · `Sim 1,000 Hands` Monte Carlo Readout · Keepability Verdict
    └── Overlays: Buy & Local Game Stores · Deck History (`#history-modal`) · Account & Sync (`#auth-modal`)
```

---

## 5. Wireframes & Component Annotations (3 Core Views)

### View 1: Deck (Visual Card Grid & Simple Cut Mode)

```text
+---------------------------------------------------------------------------------------------------+
| [Art] Raffine, Scheming Seer (WUB · EDH)   [1 Deck*] [2 Stats & Mana] [3 Sample Hand]             |
|                                            [104 / 100]  [Cut Mode: ON]  [Sketch Notes: OFF]       |
+---------------------------------------------------------------------------------------------------+
| [ / Search deck or add a card...                       ]   [Visual Grid*] [Compact List]          |
| Filters: [All*] [Creatures] [Spells] [Lands] | [Ramp] [Removal] [Draw] | [Considering (6)]  [Buy · $412] |
+---------------------------------------------------------------------+-----------------------------+
| VISUAL CARD GRID (72% width — Real Scryfall Card Images)            | CARD PREVIEW (28% width)    |
|                                                                     |                             |
|  +-----------+  +-----------+  +-----------+  +-----------+         |  +-----------------------+  |
|  | [x]       |  | [x]       |  | [x]       |  | [x]       |         |  |                       |  |
|  |  [Card    |  |  [Card    |  |  [Card    |  |  [Card    |         |  |   FULL MTG CARD ART   |  |
|  |   Image]  |  |   Image]  |  |   Image]  |  |   Image]  |         |  |   (Scryfall normal)   |  |
|  |           |  |           |  |           |  |           |         |  |                       |  |
|  | Raffine   |  | Esper     |  | Ledger    |  | Psychic   |         |  |   Raffine, Scheming   |  |
|  | (Cmdr)    |  | Sentinel  |  | Shredder  |  | Frog      |         |  |   Seer  {W}{U}{B}     |  |
|  +-----------+  +-----------+  +-----------+  +-----------+         |  +-----------------------+  |
|                                                                     |                             |
|  +-----------+  +-----------+  +-----------+  +-----------+         |  Legendary Creature · MV 3  |
|  | [x]       |  | [x]       |  | [x]       |  | [x]       |         |  Roles:                     |
|  |  [Card    |  |  [Card    |  |  [Card    |  |  [Card    |         |  [Draw] [Synergy] [+ Tag]   |
|  |   Image]  |  |   Image]  |  |   Image]  |  |   Image]  |         |                             |
|  |           |  |           |  |           |  |           |         |  [Cut to Considering (X)]   |
|  | Swords to |  | Counter-  |  | Sol Ring  |  | Arcane    |         |                             |
|  | Plowsh.   |  | spell     |  |           |  | Signet    |         |                             |
|  +-----------+  +-----------+  +-----------+  +-----------+         |                             |
|                                                                     |                             |
|  -----------------------------------------------------------------  |                             |
|  v CONSIDERING TRAY (6 cards)                           [Undo Cut]  |                             |
|    [Consecrated Sphinx +] [Rhystic Study +] [Lotho +] ...           |                             |
+---------------------------------------------------------------------+-----------------------------+
```

**Key UX Decisions:**
- **Visual Card Grid Default:** Cards render as clean MTG card images with subtle hover elevation (`scale(1.03)`). Switching to **Compact List** keeps the same filter and Cut Mode controls in a scannable single-column list.
- **Frictionless Cut Mode (`104 → 100`):** Clicking `Cut Mode` (or pressing `C`) shows a crisp `×` badge on hover for every cuttable card (excluding the Commander). Clicking `×` moves the card into the collapsible **Considering** tray below the grid and updates the `104 / 100` pill immediately; clicking `+` in the tray restores it.
- **Single-Row Unified Filters + First-Class `Considering (N)` & Live `Buy · $USD`:** Combines basic card types (`Creatures`, `Spells`, `Lands`), core roles (`Ramp`, `Removal`, `Draw`), and a dynamic **`Considering (N)`** pill (shown whenever `N > 0`) in one calm row. Selecting `Considering (N)` brings cut/maybeboard cards straight to the top of the grid/list with 1-tap **`+ Add Back`** and **`× Remove`** buttons (plus hover popovers / mobile preview sheet), eliminating long mobile scrolling to the bottom tray. The toolbar's **`Buy · $USD`** button surfaces live estimated deck cost (falling back to `Buy / Local` at `$0`) while keeping `.deck-controls` single-row at `1440×900`.
- **Calm Card Preview Rail:** Displays the selected card's full high-resolution Scryfall image, type/MV line, simple clickable role tags, and a clear Cut/Restore action.
- **Inline Quick Search / Add (`/`):** Focusing the search bar (or pressing `/`) filters the current deck and suggests matching cards from the catalog for one-click add to Mainboard or Considering.

---

### View 2: Stats & Mana (Plain-English Live Odds)

```text
+---------------------------------------------------------------------------------------------------+
| [Art] Raffine, Scheming Seer (WUB · EDH)   [1 Deck] [2 Stats & Mana*] [3 Sample Hand]             |
|                                            [104 / 100]  [Cut Mode]  [Sketch Notes: OFF]           |
+---------------------------------------------------------------------------------------------------+
| LIVE PROBABILITY SNAPSHOT (Updates automatically as you cut or add cards · Library: 103)          |
| +-------------------------------+ +-------------------------------+ +---------------------------+ |
| | OPENING HAND SWEET SPOT       | | HIT 3+ LANDS BY TURN 3        | | CAST COMMANDER ON TURN 3  | |
| |           72.6%               | |           75.0%               | |          68.7%            | |
| | Chance of 2-4 lands in your   | | Chance of drawing at least 3  | | Chance of {W}{U}{B} ready | |
| | opening 7-card hand.          | | lands by Turn 3 (10 seen).    | | on Turn 3 (Raffine).      | |
| +-------------------------------+ +-------------------------------+ +---------------------------+ |
+-------------------------------------------------+-------------------------------------------------+
| MANA CURVE (Avg MV: 2.38 · 36 Lands)            | COLOR BALANCE (Pips vs. Mana Sources)           |
|                                                 |                                                 |
|  24 |      ###                                  |  (W) White                                      |
|  18 | ###  ###                                  |   Pips    [=============-------] 29%            |
|  15 | ###  ###  ###                             |   Sources [==============------] 20 lands/rocks |
|   6 | ###  ###  ###  ###                        |                                                 |
|   3 | ###  ###  ###  ###  ###  ###              |  (U) Blue                                       |
|   0 +--------------------------------           |   Pips    [=================== ] 42%            |
|       MV1  MV2  MV3  MV4  MV5  MV6+             |   Sources [=================---] 24 lands/rocks |
|                                                 |                                                 |
|  Click any bar to jump to those cards in Deck.  |  (B) Black                                      |
|                                                 |   Pips    [=============-------] 29%            |
|                                                 |   Sources [============--------] 18 lands/rocks |
+-------------------------------------------------+-------------------------------------------------+
```

**Key UX Decisions:**
- **3 Plain-English Probability Cards:** Replaces complicated spreadsheets with the three answers brewers care about most, computed live via exact hypergeometric math:
  $$P(X \ge k) = 1 - \sum_{i=0}^{k-1} \frac{\binom{K}{i}\binom{N-K}{n-i}}{\binom{N}{n}}$$
  using active library size $N = \text{Mainboard} - 1$ (Commander starts in the Command Zone) and Commander multiplayer Turn-1 draw ($n = 7 + t$). Cutting from `104 → 100` visibly improves all three percentages in real time.
- **Simple Mana Curve + Color Balance:** Two clean, generous charts side-by-side—a classic MV 1–6+ bar chart and paired WUBRG pip-share vs. source bars—easy to read in 3 seconds.

#### Official Commander Brackets (1–5) Panel (Commander Decks Only)
Accessible via a compact, color-coded clickable pill in the workspace header/toolbar (e.g., **`B2 · Core`**, **`B3 · Upgraded`**, **`B4 · Optimized`**, **`B5 · cEDH`** — hidden on 60-Card decks) that jumps directly to this panel in **Stats & Mana**:

```text
+---------------------------------------------------------------------------------------------------+
| OFFICIAL COMMANDER BRACKET    Intent: [ B1 Exhibition | Auto (B2-B4)* | B5 cEDH ]  [Copy Rule 0]  |
+---------------------------------------------------------------------------------------------------+
| [ 1 Exhibition ] -- [ 2 Core* ] -- [ 3 Upgraded ] -- [ 4 Optimized ] -- [ 5 cEDH ]                |
| Why Bracket 2 (Core): Matches modern Commander precon power — 0 Game Changers, 0 Mass Land        |
| Denial, 0 Extra Turns, 0 2-Card Infinite Combos. (Typical pace: Turn 8-10+)                       |
+---------------------------------------------------------------------------------------------------+
| ✓ 0 Game Changers · 0 MLD · 0 Extra Turns · 0 Combos · 0 Tutors                 [ Show all 5 ▾ ] |
| (Any non-zero criteria stay expanded above with interactive card chips; toggle expands all 5.)    |
+---------------------------------------------------------------------------------------------------+
```

- **Compact Zero-Count Criteria Bar (Above-the-Fold Charts):** Keeps the 5-step Bracket Meter, **"Why Bracket X?"**, Intent toggle, and any **non-zero** criteria rows expanded, while collapsing zero-count criteria into a crisp single-line inline checklist (`✓ 0 Game Changers · 0 MLD · 0 Extra Turns · 0 Combos · 0 Tutors — Show all 5 ▾`) with a 1-click expand toggle so **Mana Curve** and **Color Balance** remain visible above the fold on Desktop `1440×900`.

- **Live Official Calculation:** Evaluates the active Commander deck against the complete **59-card official Scryfall `is:gamechanger` list** plus curated Mass Land Denial, Extra Turns (including repeatable chaining enablers), 2-Card Infinite Combos (`early` vs `late`), and Nonland Tutor detectors. Cutting or adding any flagged card updates both the header pill and panel live, and every detected card renders as an interactive chip (Desktop `#card-hover-popover` / Mobile `#mobile-card-sheet`).
- **Subjective Intent Toggle (`B1 Exhibition` / `Auto (B2–B4)` / `B5 cEDH`):** Reflects Wizards' intent-first rule that **Bracket 1** (theme-first) and **Bracket 5** (cEDH metagame) share card pools with B2 and B4 respectively—allowing players to declare `B1` (when B1 card limits are met) or `B5 cEDH`, while automatically surfacing an advisory cEDH signal when a Bracket 4 list packs 4+ Game Changers alongside cEDH fast mana and early 2-card wincon combos.
- **1-Click `Copy Rule 0 / Bracket Summary`:** Formats the deck's Bracket, Game Changers, combo/tutor/MLD/extra-turn counts, and typical win window for instant pasting into Discord or SpellTable.

---

### View 3: Sample Hand (Visual 7-Card Image Spread)

```text
+---------------------------------------------------------------------------------------------------+
| [Art] Raffine, Scheming Seer (WUB · EDH)   [1 Deck] [2 Stats & Mana] [3 Sample Hand*]             |
|                                            [104 / 100]  [Cut Mode]  [Sketch Notes: OFF]           |
+---------------------------------------------------------------------------------------------------+
| [ New Hand (R) ]  [ Mulligan (M) ]  [ Draw Card (Space) ]  [ Sim 1,000 Hands ]   Mull: 0 · Lib 96 |
| GOLDFISH: Turn 1 · Lands Played: 0/1 · Mana Available: 0  [ Next Turn (+Draw & Untap) ]           |
| SIM 1,000 HANDS: Keepable (2-4 lands): 74.2%  ·  Turn-2 Play: 81.5%  ·  Avg Lands: 2.68           |
+---------------------------------------------------------------------------------------------------+
| VERDICT: [ Keepable Hand ] — 3 lands (W, U, B covered) with Turn 1 and Turn 2 plays ready.        |
+---------------------------------------------------------------------------------------------------+
|                                                                                                   |
|  +------------+  +------------+  +------------+  +------------+  +------------+  +------------+   |
|  |            |  |            |  |            |  |            |  |            |  |            |   |
|  |  [Card     |  |  [Card     |  |  [Card     |  |  [Card     |  |  [Card     |  |  [Card     |   |
|  |   Image]   |  |   Image]   |  |   Image]   |  |   Image]   |  |   Image]   |  |   Image]   |   |
|  |            |  |            |  |            |  |            |  |            |  |            |   |
|  | Flooded    |  | Watery     |  | Plains     |  | Esper      |  | Psychic    |  | Swords to  |   |
|  | Strand     |  | Grave      |  |            |  | Sentinel   |  | Frog       |  | Plowshares |   |
|  +------------+  +------------+  +------------+  +------------+  +------------+  +------------+   |
|  +------------+                                                                                   |
|  |  [Card     |   (+ newly drawn cards appear cleanly alongside with a subtle "Turn 2 Draw" tag)  |
|  |   Image]   |                                                                                   |
|  | Dovin's    |                                                                                   |
|  | Veto       |                                                                                   |
|  +------------+                                                                                   |
+---------------------------------------------------------------------------------------------------+
```

**Key UX Decisions:**
- **Big, Real-Art 7-Card Spread:** Displays actual full-size MTG card images drawn from the live decklist (excluding the Commander), making hands feel immediately readable like paper Magic.
- **3 Simple Actions:** **New Hand (`R`)**, **Mulligan (`M`)** (London Mulligan with Commander's free first mulligan and simple click-to-bottom when required), and **Draw Card (`Space`)** to peek at Turns 1–4 draws.
- **Turn 1–4 Goldfish Bar & `Sim 1,000 Hands` Monte Carlo Check:** Tracks `Turn`, `Lands Played` (1 land drop/turn), and `Available Mana`, with a **`Next Turn (+Draw & Untap)`** button so clicking lands/spells in hand lets you test real Turn 1–4 curve progression. A 1-click **`Sim 1,000 Hands`** button runs a fast client-side Monte Carlo simulation (`< 15ms`) reporting **Keepable % (2–4 lands)**, **Turn-2 Play %**, and **Avg Lands in Opener**.
- **One-Line Keepability Verdict:** Summarizes land count, color access, and early-turn playability in plain English (`Snap Keep`, `Keepable Hand`, `Risky / Color-Light`, `Mulligan`).

---

## 6. Default Landing: Start Your Deck (0 → 100 / 0 → 60)

Opening Topdeck lands directly on a calm, full-page **Start Your Deck** experience—card-art-forward and free of blank-page paralysis—before dropping the brewer straight into their `1 / 100` (or `0 / 60`) guided workspace.

```text
+---------------------------------------------------------------------------------------------------+
| [T] TOPDECK                                                                          [ Sign In ]    |
+---------------------------------------------------------------------------------------------------+
|                                     START YOUR DECK                                               |
|                   Format: [ Commander (100)* ] [ 60-Card ]   [ ↑ Import .txt ]                    |
|   Try an Official 100-Card Precon: [ Limit Break · B2 ] [ Counter Blitz · B3 ] [ Veloci-Ramp-Tor ]|
|                                                                                                   |
|   CHOOSE YOUR COMMANDER                                      Page 1 · Showing 1-6 of 3,762        |
|   Playstyle: [✨ Popular*] [⚔️ Equipment] [🦕 Big Creatures] [+1/+1 Counters] [💀 Graveyard] ...  |
|   Tip: "Equipment / Voltron: Suit up your Commander with swords & buffs — try Limit Break!"       |
|   [ Search Scryfall (is:commander)...          ]  [W][U][B][R][G][C]  [Sort: Popular (EDHREC) v]  |
|                                                                                                   |
|   +---+ +----------+ +----------+ +----------+ +----------+ +----------+ +----------+ +---+       |
|   | < | | [Art]    | | [Art]    | | [Art]    | | [Art]    | | [Art]    | | [Art]    | | > |       |
|   |   | | *#1 Card*| | Card 2   | | Card 3   | | Card 4   | | Card 5   | | Card 6   | |   |       |
|   +---+ +----------+ +----------+ +----------+ +----------+ +----------+ +----------+ +---+       |
|                                                                                                   |
|   [Art] #1 Card  ·  Deck Name: [ Auto-Synced Name             ]   [  Start Building ->  ]         |
|   Secondary:  [Paste a Decklist]                                                                  |
+---------------------------------------------------------------------------------------------------+
                                            |
                                            v  (Opens Deck View at 1 / 100)
+---------------------------------------------------------------------------------------------------+
| [Art] [Deck Switcher v] [+ New Deck]   [1 Deck*] [2 Stats & Mana] [3 Sample Hand]   [1 / 100]     |
+---------------------------------------------------------------------------------------------------+
| GUIDED BUILD CHECKLIST (shown while deck < target — click any chip to launch scoped card search)  |
| [Lands 0/36] [Ramp 0/10] [Draw 0/10] [Removal 0/10] [Core 0/33]                                   |
| [ ✨ Quick-Fill Starter Core (<15 cards) ]   [ + Add Starter Lands ]   [ + Sol Ring & Signet ]    |
+---------------------------------------------------------------------------------------------------+
```

### Key Build-from-Scratch Components
1. **Full-Page Default "Start Your Deck" Screen:**
   - Shown by default on first visit (when no active deck is open) and anytime the user clicks `+ New Deck` in the header.
   - **Format Toggle:** `Commander (100)` (default) or `60-Card`.
   - **Choose Your Commander (All Legal Commanders by Default):** Loads live Scryfall `is:commander f:commander order=edhrec` (~3,762 legal Commanders, with 6 embedded starter Commanders as instant-paint / offline fallback) in a 1-row 6-card shelf flanked by click-left (`‹`) / click-right (`›`) paging arrows, `W/U/B/R/G/C` color filters, and Sort (`Popular`, `Name A–Z`, `Mana Value ↑`), keeping the hero cleanly above the fold at `1440×900`.
   - **Decluttered Start Chrome & Above-the-Fold Precon Strip:** Hides redundant `+ New Deck` and internal `Sketch Notes` toggles in the header while on `#view-start` (`body.mode-start`), consolidates duplicate `.txt` buttons into one clear **`↑ Import .txt`** trigger in the hero, and adds a slim single-row **"Try an Official 100-Card Precon"** quick-launch strip (*Limit Break · B2*, *Counter Blitz · B3*, *Veloci-Ramp-Tor · B2*) right above the fold while keeping all 6 Commander shelf cards above the fold on Desktop `1440×900` and high on iPhone 14.
   - **Synced Default Commander Selection & Secondary Path:** Automatically syncs the default selected Commander and Deck Name to the #1 visible Commander once live Commanders load (unless the user already clicked another Commander), eliminating phantom off-screen pre-selection, alongside a subtle **`Paste a Decklist`** link (`1 Sol Ring` format).
2. **Seamless Deck Switching & `localStorage` Persistence:**
   - Saved user decks, the active workspace, and the pre-built *Raffine, Scheming Seer* sample deck persist across refreshes via `localStorage`, with one-click switching between Start Screen, user decks, and sample deck from the single-row header.
3. **Guided Build Checklist Bar (`1 / 100` → `100 / 100`):**
   - Automatically appears on the Deck view whenever a list is below its target (`< 100` in Commander, `< 60` in 60-Card), displaying clickable role progress pills:
     - **Commander:** `Lands 0/36`, `Ramp 0/10`, `Draw 0/10`, `Removal 0/10`, `Core 0/33`
     - **60-Card:** `Lands 0/24`, `Core 0/24`, `Spells 0/12`
   - Clicking any checklist chip opens `+ Add Card` pre-filled with a working Scryfall search query for that role, automatically scoped to the Commander's color identity.
4. **1-Click "Add Starter Lands" & Opt-In `✨ Quick-Fill Starter Core` (`< 15` cards):**
   - **Add Starter Lands:** Available on empty or low-land decks to populate balanced basic lands in the Commander's color identity (plus *Command Tower* for multicolor Commander, with embedded real `cards.scryfall.io` art for all 5 basics, *Command Tower*, *Sol Ring*, and *Arcane Signet*).
   - **Opt-In `✨ Quick-Fill Starter Core` (`#btn-quick-fill-core`, shown on decks `< 15` cards):** Bridges the `1 / 100` blank-canvas cliff in one click so `Stats & Mana`, Official Brackets, and `Sample Hand` immediately become meaningful. Before filling, it ensures a `v1` baseline / safety snapshot exists in History (so 1-click **History → Restore `v1`** reverts completely) and locks `targetDeckId` across async fetches so deck switches never cross-mutate. For **Commander**, it adds balanced Starter Lands (up to 36 + *Command Tower*), color-legal Starter Ramp (*Sol Ring*, *Arcane Signet*), and ~10 live Scryfall Commander-synergy nonland staples via `detectCommanderThemes(commander)` with `-is:gamechanger` (keeping starter shells cleanly Bracket 2) and strict `color_identity` validation. For **60-Card**, it adds 24 balanced lands + ~12 format staples respecting 4-copy limits (with a 5-color + colorless offline fallback).
5. **Smart Suggestions When Picking (Commanders & Cards):**
   - **Commander Playstyle Suggestions (Start Your Deck):** A clean horizontal-scrollable row of Playstyle chips (`✨ Popular`, `⚔️ Equipment`, `🦕 Big Creatures`, `✨ +1/+1 Counters`, `💀 Graveyard`, `👑 Tokens`, `🧙 Spellslinger`, `🐉 Tribal`) queries live Scryfall (`is:commander f:commander ... order=edhrec`) for theme-matched Commanders—combining cleanly with WUBRGC color filters and search—alongside a concise 1-line playstyle tip.
   - **Dynamic `✨ Suggested` Synergy & Deck-Gap Tab (`+ Add Card /`):** Placed first in the `+ Add Card` filter bar, this engine inspects ANY active Commander's oracle text, type line, and color identity (`detectCommanderThemes`: Equipment/Voltron, Auras, +1/+1 Counters, Tokens, Graveyard/Reanimator, Artifacts, Enchantments, Spellslinger, Landfall, Lifegain, Sacrifice/Aristocrats, Blink/ETB, Discard/Connive, and Tribal subtypes like Dinosaurs, Merfolk, Vampires, Goblins, Elves, Dragons, Zombies, Angels, Wizards) and runs a live color-scoped Scryfall synergy query (`order=edhrec`). It also surfaces 1-tap **"Deck Needs:"** pills from the Build Checklist (e.g. `+ Needs Ramp (4/10)`) directly inside the Suggestions banner, with desktop Hover Popovers and mobile Tap-to-Preview sheets (`← Prev / Next →`) working seamlessly on every suggested card.
6. **Live Scryfall Search in `+ Add Card (/)`:**
   - Queries `https://api.scryfall.com/cards/search` (debounced ~250ms) with a toggleable Commander color-identity scope, displaying real card images and 1-click `+ Add`.
   - Enforces format copy rules automatically (singleton in Commander, up to 4× per non-basic in 60-Card, unlimited basics) and falls back cleanly to the embedded local catalog if offline or rate-limited.
   - **Graceful Partial-Deck States:** `Stats & Mana` safely renders `0%` / `—` states (never `NaN`) on empty/partial lists, and `Sample Hand` displays a friendly prompt when the library has fewer than 7 cards.

---

## 7. My Decks, Real Precons, Buy Local & Account-Ready History

### A. My Decks, Real 100-Card Precons & Starter Decks Shelf
Located cleanly below the Start Your Deck hero (keeping the hero + Commander carousel above the fold at `1440×900`) and mirrored inside the header **Deck Switcher**, with a compact filter bar (`All | Precons | Starters`) and clear format badges (`100-Card Precon`, `Quick Starter`, `60-Card`):

- **My Saved Decks (`localStorage`-persisted):** Visual deck cards with Commander/deck art crop, deck name, format badge, card count (`X / 100` or `X / 60`), color pips, and last-saved indicator—with 1-click **Open**, **Duplicate**, and **Delete** (with confirm/undo). Inside the Deck toolbar, a subtle **`Saved ✓`** status pill and **`Save Copy`** action make multi-deck iteration effortless.
- **Featured Real 100-Card Commander Precons & Quick Starters** (backed by a deduplicated card database with verified real Scryfall CDN art, official oracle text, live USD prices, strict color-identity legality, and zero nonbasic duplicates):
  1. **Limit Break** (*Cloud, Ex-SOLDIER* — Final Fantasy 100-Card Naya `{R}{G}{W}` Equipment / Voltron Precon, featured first).
  2. **Counter Blitz** (*Tidus, Yuna's Guardian* — Final Fantasy 100-Card Bant `{G}{W}{U}` +1/+1 Counters Precon).
  3. **Veloci-Ramp-Tor** (*Pantlaza, Sun-Favored* — Lost Caverns of Ixalan 100-Card Naya `{R}{G}{W}` Dinosaurs / Discover Precon).
  4. **Explorers of the Deep** (*Hakbal of the Surging Soul* — Lost Caverns of Ixalan 100-Card Simic `{G}{U}` Merfolk / Explore Precon).
  5. **Blood Rites** (*Clavileño, First of the Blessed* — Lost Caverns of Ixalan 100-Card Orzhov `{W}{B}` Vampires Precon).
  6. **Raffine, Scheming Seer** — 104-card Esper Connive Cut-Mode showcase.
  7. **Quick Starters:** **Krenko, Mob Boss** (Mono-Red Goblins), **Lathril, Blade of the Elves** (Golgari Elves), and **Izzet Tempo** (60-Card Spellslinger).
- Editing any starter deck automatically saves a personal copy under **My Saved Decks**, leaving the original starter clean.
- **Universal MTG `.txt` Save & Load (Moxfield / Archidekt / MTGO / Arena Compatible):**
  - **`Save .txt` Download:** Available in the Deck toolbar; exports `<deck-name>.txt` using universal MTG plain-text sections (`// Commander`, `// Deck`, and `// Considering`, omitting `// Commander` on 60-Card decks and `// Considering` when empty) so lists import cleanly across major MTG platforms.
  - **`Load .txt` Upload & Drag-and-Drop:** Triggered from **`Load .txt File`** on the Start screen / My Saved Decks shelf, **`Load .txt`** in the Deck toolbar, or by dragging and dropping a `.txt` / `.dec` file directly onto the Start screen. A smart universal parser handles standard `1 Sol Ring` / `4x Lightning Bolt` lines, Moxfield/Arena set & collector metadata (`1 Sol Ring (CMM) 410 *F*`), MTGO `SB:` prefixes, and section headers (`Commander`, `Deck`, `Mainboard`, `Sideboard`, `Considering`, `Maybeboard`); derives the deck name and format; resolves cards in batches of ≤75 via Scryfall `/cards/collection` (with local catalog fallback) for art, oracle text, mana costs, and USD prices; saves into **My Saved Decks**; and opens immediately.

### B. Buy & Local Game Stores Modal (ZIP Lookup + Deck Shopping List)
Opened via the **`Buy / Local`** button in the Deck toolbar (or **`Find Locally / Buy`** in the right-hand Card Preview for single-card lookup) so the 3 primary tabs remain uncluttered:

```text
+---------------------------------------------------------------------------------------------------+
| BUY & LOCAL GAME STORES — Raffine, Scheming Seer (Est. Deck: $412.80 · Need: $84.50)       [ x ]  |
+---------------------------------------------------+-----------------------------------------------+
| FIND LOCAL GAME STORES BY ZIP                     | CARDS I NEED — SHOPPING LIST                  |
| ZIP Code: [ 98101 ] [Find Stores]  (Ex: 98101)    | [x] Only Needed (14 cards · $84.50)           |
| Seattle, WA (98101)                               |                                               |
|                                                   | [x] Psychic Frog            $18.40  [Buy ->]  |
| NEARBY GAME & CARD SHOPS (within ~20 km)          | [x] Ledger Shredder          $9.20  [Buy ->]  |
| +-----------------------------------------------+ | [ ] Sol Ring (Have)          $1.50            |
| | Mox Boarding House — 2.4 mi      [Directions] | | [ ] Arcane Signet (Have)     $0.95            |
| | 5105 Leary Ave NW, Seattle  [Website]         | | ...                                           |
| +-----------------------------------------------+ |                                               |
| | Phoenix Comics & Games — 1.1 mi  [Directions] | | [Copy LGS Shopping List]                      |
| +-----------------------------------------------+ | [Copy for TCGplayer Mass Entry]               |
|                                                   |                                               |
| Direct ZIP Links: [Wizards WPN Store Locator ->]  | Note: Local shops don't publish a unified     |
|                   [Google Maps MTG Shops ->]      | live singles API—bring or send your Shopping  |
|                                                   | List to a nearby WPN store, or order online.  |
+---------------------------------------------------+-----------------------------------------------+
```

- **Real Live ZIP Lookup & Graceful Fallback:** Resolves any 5-digit US ZIP (persisted in `localStorage`) to city/state + coordinates via **Zippopotam** (`api.zippopotam.us/us/<zip>`), queries nearby game/hobby/comic stores via the **OpenStreetMap Overpass API** within ~20 km with computed mile distances and Directions/Website links, and falls back gracefully if Overpass is slow or rate-limited.
- **Always-Available Official Links:** Surfaces 1-click ZIP-scoped links to **Wizards Official WPN Store Locator** and **Google Maps MTG Card Shops**.
- **Honest Singles-Inventory UX:** Explicitly tells players that local shops don't share one live singles inventory API, bridging local discovery directly to a ready-to-share **LGS Shopping List**.
- **Live Scryfall USD Pricing & Have/Need Checklist:** Embeds Scryfall `prices.usd` on starter/catalog cards and preserves live prices from Scryfall search. Persisted per-deck **Have / Need** checkboxes calculate both **Est. Deck Total** and **Missing Cards Total**, with 1-click **Copy LGS Shopping List** (`1 Sol Ring — $1.50`), **Copy for TCGplayer Mass Entry**, and per-card Scryfall/TCGplayer buy links.

### C. Account-Ready Local Deck History & Snapshots (`#history-modal`)
Opened via the **`History`** button in the Deck toolbar (showing a subtle live count badge when uncommitted edits exist since the latest snapshot, while keeping `.deck-controls` single-row at `1440×900` and horizontally scrollable on mobile):

```text
+---------------------------------------------------------------------------------------------------+
| DECK HISTORY — Limit Break (Cloud, Ex-SOLDIER)                                             [ x ]  |
+---------------------------------------------------------------------------------------------------+
| UNCOMMITTED CHANGES: [+2 Added] [-2 Removed]   Note: [ Swapped ramp package ]  [ Save Snapshot ]  |
+----------------------------------------------+----------------------------------------------------+
| VERSION TIMELINE (newest -> baseline)        | DIFF INSPECTOR — v2 vs v1      [Restore Version]   |
| (*) v2 · 5m ago · 100 cards · +2 / -2        | ADDED (+2)                                         |
|     "Swapped ramp package"                   |  + Arcane Signet   (hover/tap to preview card)     |
| (o) v1 · 1h ago · 100 cards · Baseline       |  + Three Visits                                    |
|     "Initial deck snapshot"                  | REMOVED (-2)                                       |
|                                              |  - Decimate                                        |
|                                              |  - Furious Rise                                    |
+----------------------------------------------+----------------------------------------------------+
| Local · Account-ready v2 schema                                    [Backup JSON]  [Import JSON]   |
+---------------------------------------------------------------------------------------------------+
```

- **Account-Ready `schemaVersion: 2` Data Model:** Every saved deck auto-migrates cleanly from legacy storage to include `schemaVersion: 2`, `ownerId: null`, `syncState: "local"`, ISO `createdAt` / `updatedAt`, and an append-only `history[]` array. Each snapshot stores compact card references (`{ id, name, qty, roles }` for mainboard and Considering) that hydrate full art/oracle/USD from the card cache & Scryfall, capped at **25 snapshots per deck** (always retaining `v1` baseline + newest 24).
- **Automatic `v1` Baseline & Live Uncommitted Diff:** A `v1` baseline snapshot is recorded automatically when creating a deck from scratch, cloning/editing a Precon or Starter, importing `.txt`, or migrating an existing saved deck. Any subsequent add/cut/restore surfaces live `+ Added` / `- Removed` counts in the toolbar badge and Save Snapshot bar.
- **Safe Append-Only 1-Click Restore:** Clicking **`Restore This Version`** auto-saves any uncommitted edits first (`"Auto-save before restore"`), restores the chosen version cleanly with full artwork/oracle/USD hydration, and appends a `"Restored from vX"` entry—ensuring zero accidental data loss. Diff rows support `#card-hover-popover` on desktop and `#mobile-card-sheet` on touch devices (`92dvh` full-width bottom sheet on `≤ 640px` with `16px` note input to prevent iOS Safari zoom).
- **Cross-Device & Future Account Transfer:** Exposes `window.TopdeckAccountTransfer` (`exportPayload` / `importPayload`) alongside **`Backup JSON`** / **`Import JSON`** buttons in the History footer so players can move decks + full history across devices today and claim local decks cleanly once user accounts launch.

### D. Accounts, Email Verification & Cloud Sync (Supabase Free Tier)
Adds real optional accounts, built-in email verification, and cross-device cloud deck/history sync powered by **Supabase** (`supabase/schema.sql` + `SUPABASE_SETUP.md`), while preserving full offline/guest usability with zero setup friction:

- **Minimal Header Entry (`#btn-auth`):** A compact **`Sign In`** button in the top header (switching to a sleek user initial/avatar pill + live sync dot when signed in) keeps Desktop `1440×900` strictly single-row and iPhone `390×844` zero-overflow.
- **Account Modal / Mobile Bottom Sheet (`#auth-modal`):** Centered sleek card on desktop and `92dvh` full-width bottom sheet on `≤ 640px` (`16px` inputs to prevent iOS Safari auto-zoom, `≥ 44px` tap targets) supporting:
  - **Create Account (`signUp`) → Verify Your Email:** Enforces min 6-char password, passes `emailRedirectTo`, displays a dedicated **Verify Your Email** panel with **`Resend Verification Email`**, and distinguishes `type=signup` from `type=recovery` callback URLs before showing confirmation toasts.
  - **Log In (`signInWithPassword`), Forgot Password & Complete `PASSWORD_RECOVERY` Flow:** Inline error handling (offering 1-click Resend Verification for unconfirmed emails) plus `resetPasswordForEmail`. Returning from a recovery link triggers `onAuthStateChange('PASSWORD_RECOVERY')` and opens `#auth-modal` directly onto a dedicated **Set New Password** form (`#auth-recovery-form`, `16px` inputs, `≥ 44px` submit) calling `client.auth.updateUser({ password })` with clean URL cleanup.
  - **Signed-In Account Panel & Strict Sign-Out Isolation:** Displays verified status derived strictly from `Boolean(user.email_confirmed_at || user.confirmed_at)`, cloud sync status, manual **`Sync Now`** trigger, and **`Sign Out`** — which clears cloud-owned decks (`ownerId === currentUserId`) from active guest `localStorage` (preserving only true guest decks with `ownerId === null`) so a second user on a shared browser can never claim another account's decks.
- **Hardened Cloud Merge & Serialized Deletes (`topdeck_decks` & `topdeck_preferences`):** On verified sign-in (deduplicated across login + auth listener), exports local `schemaVersion: 2` decks and restricts auto-claim strictly to `ownerId === null || ownerId === user.id`. Persists local `topdeck_deleted_decks_v1` tombstones (`{ [deckId]: deletedAtISO }`) and awaits/serializes pending cloud `DELETE` calls *before* fetching remote rows so slow, failed, or cross-device deletes never resurrect deleted decks.
- **Localhost Dev Guard, Pinned SDK & Demo Account Fallback:** Dynamically loads pinned `@supabase/supabase-js@2.49.4` only when configured AND on a non-local origin (staying in safe local/demo mode on `localhost`, `127.0.0.1`, `::1`, or `file:` unless `?supabase=live`, `localStorage.topdeck_force_live_supabase === '1'`, or a test mock `window.supabase` is present, while production deploys connect live). In demo/unconfigured mode, `#auth-modal` displays a clear setup banner pointing to `SUPABASE_SETUP.md` plus a **`Try Local Demo Account`** flow.

---

## 8. Real Card Images, Hover Popups & Resilience

- **Direct Scryfall CDN URLs:** Card records embed direct `cards.scryfall.io` URLs (`normal` for grid/preview/hand cards, `art_crop` for Commander thumbnails) fetched via Scryfall's `/cards/collection` endpoint so artwork loads quickly without runtime API rate-limiting.
- **Floating Card Hover Popup ("What It Does"):** Hovering any card (mouse/fine-pointer, ~120ms intent delay, `pointer-events: none`, viewport-clamped) opens a dark-slate popover pairing the enlarged card art with full official Scryfall `type_line`, P/T or loyalty, and formatted `oracle_text` (including inline SVG mana/tap symbols and both faces on MDFCs/DFCs).
- **Performance & Offline Grace:** Every `<img>` uses `loading="lazy"` (eager on above-the-fold cards) and an `onerror` fallback that swaps cleanly to a styled dark-slate MTG card frame if offline.

---

## 9. Responsive Notes & Keyboard Shortcuts

### Responsive Behavior
- **Desktop (`≥1280px`):** 4–5 card visual grid alongside the calm right-side Card Preview; 3 probability cards in a single row; spacious 7-card Sample Hand spread.
- **Tablet (`768px – 1279px`):** 3-card grid with Card Preview collapsing into a slide-over drawer; Stats charts stack cleanly into two rows.
- **Mobile (`≤ 640px` / `< 768px`):**
  - **Start Your Deck First-Fold Polish (`≤ 640px`):** Collapses the 6 Color Identity buttons (`W/U/B/R/G/C`) and Sort dropdown inside a collapsible filter drawer toggled by a compact `44px` **`Filters`** pill (`#btn-start-filters`, with an active count badge like `Filters · 2` + `Clear` link) beside Search, keeping horizontal Playstyle chips compact so Commander card art starts high in the first iPhone 14 viewport (`y ≤ 340px`). Pins a glassmorphic **sticky bottom CTA bar** (`#start-sticky-bar`, respecting `env(safe-area-inset-bottom)`) with the selected Commander thumbnail + name (tappable to preview) and primary **`Start Building →`** (`Start 60-Card Deck →` in 60-Card mode) while keeping Desktop (`> 640px`) expanded and unchanged.
  - **Deck & Modals:** 2-column card image grid, compact top header with 3 full-width tabs, tap-to-preview-before-picking bottom sheet (`← Prev` / `Next →` browsing, oracle text, Color Identity, USD price, and `Choose as Commander` / `Start Building →` / `+ Add to Deck` actions), `92dvh` History/Account bottom sheets (`16px` inputs), and horizontally scrollable or 2-up Sample Hand cards.

### Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `1`, `2`, `3` | Switch between **Deck**, **Stats & Mana**, and **Sample Hand** |
| `/` (or `Cmd/Ctrl + K`) | Focus Quick Search / Add bar |
| `C` | Toggle **Cut Mode** (`104 → 100`) |
| `V` | Toggle **Visual Grid** / **Compact List** |
| `X` | Cut selected card to Considering tray |
| `Z` (or `Cmd/Ctrl + Z`) | Undo last cut / restore |
| `R` / `M` / `Space` | In Sample Hand: **New Hand** / **Mulligan** / **Draw Card** |
| `Shift + A` | Toggle **Sketch Notes** |
| `Esc` | Close search dropdown or deselect card |
