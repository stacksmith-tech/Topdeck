# Topdeck

**Topdeck** is a calm, card-art-first Magic: The Gathering deck builder built as a zero-build, self-contained HTML/CSS/JS web app. Browse all legal Commanders and cards via live Scryfall search, build from scratch (`0 → 100` / `0 → 60`), trim bloated lists in Cut Mode, inspect oracle text on hover, check plain-English live hypergeometric mana odds, goldfish real-image opening hands, and find local game stores near your ZIP code.

## Key Features

- **Start Your Deck (All ~3,762 Legal Commanders + Playstyle Suggestions):** Opens directly on a visual Commander carousel (`‹` / `›` paging) powered by live Scryfall `is:commander` search, horizontal **Playstyle Suggestion chips** (`✨ Popular`, `⚔️ Equipment`, `🦕 Big Creatures`, `✨ +1/+1 Counters`, `💀 Graveyard`, `👑 Tokens`, `🧙 Spellslinger`, `🐉 Tribal`), W/U/B/R/G/C color filters, sorting (`Popular`, `Name A–Z`, `Mana Value ↑`), `Commander (100)` vs `60-Card` format picker, prominent **`↑ Upload Deck (.txt)`**, and optional Paste Decklist import.
- **Visual Card Grid & `104 → 100` Cut Mode:** Real Scryfall card artwork by default (with hover zoom and `Compact List` toggle), unified single-row Type + Role filter pills (`All`, `Creatures`, `Spells`, `Lands`, `Ramp`, `Removal`, `Draw`), one-click hover `×` Cut Mode into a collapsible Considering Tray with Undo, and a calm right-side Card Preview with editable role tags.
- **Guided Build Checklist (`0 → 100` / `0 → 60`) & `✨ Quick-Fill Starter Core`:** Opt-in 1-click **`✨ Quick-Fill Starter Core`** (for new decks under 15 cards) populates balanced starter lands, ramp, and ~10 live Scryfall theme staples in seconds (with automatic `v1` History safety snapshot for 1-click revert), alongside clickable role targets (`Lands`, `Ramp`, `Draw`, `Removal`, `Core`), `+ Starter Lands`, and `+ Sol Ring & Signet`.
- **Full Live Scryfall Card Search (`+ Add Card` / `/`) & Smart `✨ Suggested` Synergy:** Browses all legal Commander (~25,000+ color-matched options) or 60-Card options immediately on open with `Load More` pagination, sorting (`Popular`, `Mana Value ↑`, `Name A–Z`, `Budget ↑`), role/type chips, and a dynamic **`✨ Suggested`** tab that analyzes your Commander's themes (Equipment, Counters, Tribal, Graveyard, Tokens, Spellslinger, etc.) alongside 1-tap **"Deck Needs:"** checklist gap pills.
- **Floating Card Hover Popups ("What It Does"):** Hover any card across the Start screen, `+ Add Card` modal, Deck Grid/List, Considering Tray, Mana Curve, Sample Hand, or Shopping List to see enlarged card art alongside formatted official Scryfall oracle text (with inline SVG mana/tap symbols, P/T or Loyalty, and both faces for MDFCs).
- **Live Hypergeometric Stats, Mana & Official Commander Brackets (1–5):** Exact live hypergeometric math displayed as 3 plain-English probability cards (Opening 2–4 lands, Turn 3 land drop, Commander cast-on-curve), an **Official Commander Bracket Panel** (`B1 Exhibition` through `B5 cEDH`) powered by the live Scryfall `is:gamechanger` list (59 official Game Changers), Mass Land Denial, Extra Turns, 2-Card Infinite Combos, Nonland Tutors, intent overrides (`B1` / `Auto` / `B5 cEDH`), a live clickable Bracket pill in the header, and 1-click **Copy Rule 0 / Bracket Summary**, plus an interactive Mana Curve bar chart and WUBRG Color Balance bars.
- **Visual 7-Card Sample Hand:** Draws real card-art opening hands from your live edited decklist with London Mulligan (Commander free first mulligan + click-to-bottom), turn-by-turn draws, click-to-play table strip, and a one-line Keepability verdict.
- **My Saved Decks, 5 Real 100-Card Commander Precons, Quick Starters & Universal `.txt` Save / Load:** Automatic `localStorage` persistence with **Open**, **Duplicate**, **Save Copy**, and **Delete**, a filterable shelf (`All | 100-Card Precons | Quick Starters`) featuring real 100-card precons (**Limit Break** — *Cloud, Ex-SOLDIER*, **Counter Blitz** — *Tidus, Yuna's Guardian*, **Veloci-Ramp-Tor** — *Pantlaza*, **Explorers of the Deep** — *Hakbal*, **Blood Rites** — *Clavileño*) alongside *Raffine, Scheming Seer* (104-card Cut Mode showcase) and quick starters (*Krenko*, *Lathril*, *Izzet Tempo*), plus universal **`Save .txt`** export and **`Load .txt`** file upload / drag-and-drop compatible with Moxfield, Archidekt, MTGO, Arena, and ManaBox.
- **Account-Ready Local Deck History & Snapshots (`schemaVersion: 2`):** Every saved deck tracks an automatic `v1` baseline plus up to 25 compact local snapshots (`History` button with live uncommitted diff badge), 2-column Version Timeline & Diff Inspector (`+ Added` / `− Removed` / Considering changes with hover & mobile tap-to-preview), safe append-only 1-click **Restore This Version** (auto-saves unsaved edits before restoring), and **`Backup JSON` / `Import JSON`** (`window.TopdeckAccountTransfer`) for cross-device and future account transfer.
- **Accounts, Email Verification & Cloud Sync (Supabase Free Tier):** Click **`Sign In`** in the header to create an email-verified account backed by Supabase Auth & PostgreSQL Row Level Security (`supabase/schema.sql`). On sign-in, all local `schemaVersion: 2` decks, full snapshot history, owned cards, and ZIP code preferences automatically merge and sync across devices (newest `updatedAt` wins, with debounced background sync and manual `Sync Now`). When `supabase-config.js` is left blank, Topdeck runs 100% locally with zero network requests and includes a built-in **Local Demo Account** preview of the full sign-up & verification flow. See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for the 3-minute free-tier setup guide.
- **Buy Cards & Local Game Stores by ZIP Code:** Enter a 5-digit US ZIP code to locate nearby game & hobby shops (Zippopotam + OpenStreetMap Overpass + official Wizards WPN Store Locator & Google Maps links) alongside a live Scryfall USD price breakdown, persisted **Have / Need** checkboxes, and one-click **Copy LGS Shopping List** & **TCGplayer Mass Entry** export.
- **iPhone 14+ & Mobile Optimized (`390×844` / `430×932`):** iOS safe-area support (`viewport-fit=cover`), `16px` mobile inputs to prevent Safari zoom, collapsible `Filters` drawer + sticky bottom **`Start Building →`** bar on Start Your Deck (bringing Commander art immediately above the fold), thumb-friendly fixed bottom tab bar (`Deck`, `Stats`, `Hand`, `+ Add`), tap-to-inspect **"What It Does"** slide-up Card Detail bottom sheet, 2-column visual card grids, and full-height native-feel sheet modals.

## Quick Local Usage

No build step or package installation is required:

1. **Open directly:** Open `index.html` in any modern browser, **or**
2. **Serve locally:**
   ```bash
   python3 -m http.server 8080
   ```
   Then visit [http://localhost:8080](http://localhost:8080).

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `/` or `Cmd/Ctrl + K` | Open `+ Add Card` live Scryfall search |
| `1`, `2`, `3` | Switch between **Deck**, **Stats & Mana**, and **Sample Hand** |
| `N` | Go to **Start Your Deck** screen |
| `←` / `→` | Page through Commanders on **Start Your Deck** |
| `C` / `V` / `X` / `Z` | Toggle Cut Mode / Toggle Grid vs. List / Cut selected card / Undo |
| `R` / `M` / `Space` | In Sample Hand: New Hand / Mulligan / Draw Card |
| `Shift + A` | Toggle inline UX **Sketch Notes** |

## Documentation

- See [ux-spec.md](ux-spec.md) for the full UX & Product Specification, information architecture, wireframes, and design rationale.
