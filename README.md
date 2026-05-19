# Zyndro's D&D Shop & Economics Manager

A fully standalone, browser-based economics and shop management tool built for Dungeons & Dragons Dungeon Masters. No installation, no server, no database — open the HTML file in any modern browser and it runs. All data saves automatically to your browser's local storage and persists between sessions.

---

## Overview

This tool was built to give DMs complete control over the economic layer of their D&D world. Rather than manually tracking prices, shop inventories, crafting progress, faction standings, and seasonal events across scattered notes or spreadsheets, everything lives in one place with a full UI. Players can browse the shop as customers while the DM operates behind the scenes with a separate DM Mode that unlocks a completely different set of controls.

The app is designed around the idea that every world is different. You add your own kingdoms, regions, factions, seasons, and trade goods. Nothing is pre-filled or locked in. The system adapts to your world rather than forcing your world to fit a template.

---

## File Structure

```
dnd-shop-standalone.html   ← The entire application (single file, ~8800 lines)
plants-data.js             ← Material data: plants and herbs
animals-data.js            ← Material data: animal parts and byproducts
metals-data.js             ← Material data: ores and metals
spell-components-data.js   ← Material data: spell components
wood-data.js               ← Material data: woods and lumber
stone-data.js              ← Material data: stones and minerals
gems-data.js               ← Material data: gemstones
textiles-data.js           ← Material data: fabrics and fibers
magical-materials-data.js  ← Material data: magical reagents and substances
processed-goods-data.js    ← Material data: refined and processed trade goods
```

All files must be in the same folder. Open `dnd-shop-standalone.html` in Chrome, Firefox, or Edge to launch the app.

---

## How to Run

1. Download or clone the repository
2. Keep all files in the same folder — the HTML file loads the data JS files from the same directory
3. Open `dnd-shop-standalone.html` in a modern browser (Chrome recommended)
4. No internet connection required after first load (CDN scripts are loaded once on first open)

> **Note:** If you open the file directly from your file system and see material data missing, this is a browser security restriction on local file access. Use a simple local server (e.g. VS Code Live Server extension, or `python -m http.server` in the folder) to serve the files locally.

---

## Features

### DM Mode / Player Mode
The app runs in two modes. Player Mode is the default — players see the shop, browse goods, view recipes, and manage their purchases. DM Mode is toggled via a button in the top bar and unlocks a completely separate layer of controls. DMs can edit prices, manage inventory, set economic events, view internal data, and access every tool listed below. Players never see DM-only information.

---

### Shop Inventory Management
The core of the app. The DM maintains a full inventory of goods available in the shop. Each item has:

- **Name, category, rarity** (Common through Legendary)
- **Base price** in the D&D copper piece system (cp/sp/ep/gp/pp)
- **Supply level** — Scarce, Low, Normal, Abundant, Surplus — which affects both the price players pay and the rate the shop buys goods back from them
- **Regional availability** — items can be assigned to specific world regions, and players only see items available in the region they are currently browsing
- **Sell-back pricing** — the shop buys goods from players at a percentage of the item's price, scaled by local supply abundance
- **Dynamic pricing** — prices shift automatically based on economy events, active seasons, supply levels, and kingdom relations

---

### Economy Simulation
The world economy runs on an in-game day counter. Each time the DM advances the day, the following happen automatically:

- Supply levels regenerate toward their baseline at rarity-scaled rates
- Active economy events count down and expire
- Scheduled restock events fire on their assigned days
- Crafting queue timers advance and complete when ready
- Haggling results from the previous day reset

The DM can also manually trigger **economy events** — named events with a price modifier for a specific item category, a target region, a duration in days, and a buy/sell modifier. These represent in-world events like wars, famines, trade disruptions, festivals, or supply windfalls. Events are visible in the economy panel and expire automatically.

---

### World Builder — Kingdoms & Regions
The DM builds out the world geographically. Each **Kingdom** has:

- Name, description, and icon
- A relation status with the party (Allied, Neutral, Hostile, Embargo) — Embargo blocks all trade with that kingdom
- A haggling tolerance setting that controls whether players can haggle in that kingdom's shops
- A list of **Regions** (towns, districts, wilderness areas, ports, etc.)

Each region is a location players can "visit." Switching to a region changes which goods are available, applies regional pricing, and shows region-specific knowledge items. The DM can assign materials to specific regions and the app tracks which players have discovered which materials in which regions.

---

### World Map — Material Distribution
A visual world map panel shows which materials are available in which regions. The distribution system cross-references material tags (climate, terrain, source type) against region tags to determine where materials naturally occur. The DM can override this and manually assign materials to regions. Rarity caps apply — Common materials can appear in many regions, Legendary materials appear in at most one.

The map heat-maps goods count per region when nothing specific is selected, and highlights regions when a specific material or good is clicked.

---

### Player Management
The DM can add named players with color-coded identifiers. Each player has:

- Their own **discovery log** — materials and knowledge items they have personally learned about in specific regions
- Their own **reputation scores** with each faction
- Tracking for individual purchases and transactions

The DM switches the active player context to record purchases and discoveries against the correct player.

---

### Recipe Book & Crafting System (Feature 06 + 09)
A full crafting system split into two parts:

**Recipe Book** — A searchable, filterable library of crafting recipes. Recipes have:
- Output item name, rarity, type, and description
- Ingredient list with quantities (can reference trade goods in inventory or free-text materials)
- Required tool proficiency and crafting DC
- Bookmark and discovery system — players only see recipes the DM has granted them access to

The DM has access to a **generated recipe library** of approximately 550 pre-built recipes across all rarities, auto-generated from the material data files on first load and cached. These cover Potions, Weapons, Armor, Scrolls, Tools, Trinkets, and more.

**Crafting Workshop (Session-Based)** — A separate panel for running actual crafting sessions at the table:
- The DM starts a crafting session for a specific recipe
- Each in-game day the crafter works, the DM rolls a d20 and records it
- The system compares rolls against the recipe's DC and tracks cumulative successes needed (scales by rarity: 1 for Common up to 6 for Legendary)
- Natural 20 = critical success (counts double), Natural 1 = critical fail
- Two critical fails in one session = session failure
- When the required successes are reached, the session completes and the DM can deliver the crafted item directly to the shop inventory

---

### Loot Table Generator (DM Only)
The DM can create named loot tables for encounters, regions, or specific scenarios. Each table has:

- CR range, biome, and encounter type tags for organization
- A list of weighted entries — each entry has an item name, rarity, quantity range (supports dice expressions like `2d6+1`), and a weight value
- A dice roller that selects a random entry based on weighted probability
- Tables are DM-only and never visible to players

---

### Faction & Reputation System
The DM creates factions representing any organization in the world — guilds, kingdoms, religions, criminal organizations, noble houses, merchant companies, anything. Each faction has a name, type, icon, and description.

Reputation is tracked per-player per-faction on a numeric scale with eight named tiers:
- Nemesis → Hostile → Unfriendly → Neutral → Friendly → Honored → Revered → Exalted

The DM grants reputation points to individual players after relevant in-game events. The system displays each player's current tier and exact point value for every faction. Reputation feeds into the Black Market system — players must meet a faction's minimum reputation threshold to access the Black Market.

---

### Black Market
A hidden shop layer accessible only to players who have sufficient reputation with a specific faction. The DM configures:

- Which faction gates access (links to the Faction system)
- The minimum reputation score required
- A separate inventory of black market items with their own pricing

In Player Mode, players who meet the reputation requirement see a Black Market tab. Players who do not meet the threshold see nothing. The DM manages the black market inventory from a separate DM tab.

---

### Seasons & Economic Events
The DM creates custom seasons for their world's calendar. No seasons are pre-defined — the DM builds them from scratch. Each season has:

- A name, icon, start day, and end day (supports wrap-around for year-end seasons)
- **Traditions** — named holidays or recurring events within the season, each with their own day range and price modifier for a specific item category
- **Season Effects** — persistent price modifiers that apply to item categories for the entire season's duration (e.g. food prices rise in winter, magical components drop in a mana-rich spring)

Season effects stack multiplicatively with economy events and supply-based pricing. The active season and its modifiers are displayed in the economy panel and reflected automatically in all shop prices while the season is active.

---

### Restock Scheduler
The DM configures automatic restocking for individual goods:

- Set a restock interval (every N days) and a restock amount (how much supply is added)
- Enable or disable auto-restocking per item
- Create **calendar restock events** — one-time or recurring named events on specific days that restock specific items, categories, or all goods
- Restock events fire automatically when the DM advances the in-game day

---

### Party Gold Tracker
A panel for tracking the party's total wealth. Each party member can have individual coin purses tracked in the full D&D denomination system (cp/sp/ep/gp/pp). The tracker:

- Sums total party wealth for affordability checks when browsing items
- Records a transaction log of purchases made through the app
- Can be toggled on or off if the DM prefers to track gold elsewhere

---

### Shopping Cart
Players can add items to a cart while browsing, review the total cost, and check out in one transaction. The cart respects regional availability, embargo status, and haggling results.

---

### Haggling System
In kingdoms where the DM has enabled haggling tolerance, players can attempt to haggle on individual items. The haggling mini-game uses the kingdom's tolerance setting (None, Reluctant, Willing, Easy, Desperate) to determine the range of possible outcomes. A successful haggle applies a discount; a failed haggle can lock the price at a penalty for the rest of the day. Haggle results reset when the day advances.

---

### Knowledge Shop
When a player is browsing a specific region, the DM can make region-specific knowledge items available for purchase. These are informational discoveries (material locations, trade secrets, local lore) that players can buy. Once purchased, they are added to that player's discovery log.

---

### DM Workspace
A scratchpad panel where the DM can take notes, track temporary information, or stage items for later action. The workspace persists to local storage.

---

### Import / Export
All shop data can be exported to a JSON file and imported back. This allows:

- Backing up a campaign's full economic state
- Sharing a shop configuration between DMs
- Moving a save between computers

---

## Technical Details

**Stack:**
- React 18 (UMD/CDN build — no npm, no bundler)
- Babel Standalone (in-browser JSX transpilation)
- Vanilla CSS (no framework — custom design system with CSS variables)
- localStorage for all persistence (no backend, no database)

**Architecture:**
- Single `ShopProvider` React context wraps the entire app
- All state and actions are exposed through a `useShop()` hook consumed by child components
- All monetary values stored internally as copper pieces (integer) and converted for display
- `useRef` pattern used throughout for async-safe state access in callbacks
- Material data is loaded from external JS data files and cross-referenced at runtime to build the recipe library and distribution maps

**Data Storage Keys:**
All data is namespaced under `dnd_` prefix in localStorage. The app uses approximately 1–2MB of storage under normal use. The generated recipe library is cached separately and handles graceful trimming if storage quota is approached.

**Browser Compatibility:**
Chrome, Firefox, and Edge (current versions). Safari should work but is not primary. Requires JavaScript enabled.

---

## Integration Notes (For Developers)

This file is designed to be self-contained and portable. If you want to integrate it into an existing website:

- **Easiest:** Host the file and its data JS files on a server and link to it, or embed it in an existing page via `<iframe src="shop.html">`.
- **Full integration:** The React components can be extracted and ported into an existing React codebase. All persistence is centralized through two helper functions (`load` and `save`) which can be swapped for API calls. The `ShopProvider` context and `useShop()` hook are the integration points.
- The `completeCraftSession` function uses a `useRef` pattern intentionally to avoid nested setState — do not simplify this.
- The "add new item and auto-select it" pattern pre-generates IDs before calling the add action — this prevents stale closure bugs and should be preserved in any port.

---

## License

This project is provided as-is for personal and tabletop gaming use. No warranty expressed or implied.

---

*Built for Zyndro's campaign world. Designed for DMs who want their economy to feel as alive as their story.*
