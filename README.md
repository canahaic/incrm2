# Arcana Apologue

A visual incremental game built on the mechanics of **(the) Gnorp Apologue**, played as **one character** who grows instead of a swarm. The whole game is themed by **one file: `config.js`**. The default theme is an apprentice wizard; with a new config it can be a warrior, a baker, or anything else.

## Run it

- **Locally:** double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000.
- **GitHub Pages:** push this folder to a repo, then go to Settings → Pages → Deploy from branch → `main` / root. The game will be live at `https://<you>.github.io/<repo>/`.

No build step and no dependencies.

## Re-theme it

Everything the player sees comes from `config.js`:

| Section | What it controls |
|---|---|
| `game` | Title, character name and picture, win text, save slot name |
| `words` | Nouns used everywhere: the currency, the thing you hit, the stash, the pile, multiplier, rebirth… |
| `theme` | Colours, fonts (any Google Font), per-source effect colours, extra CSS |
| `locations` | The 10 places you travel to: names, descriptions, sky colours, glyph colours, optional background images |
| `balance` | Core numbers: pile height, click power, multiplier growth, reclamation, talent-point formula, offline time |
| `disciplines` | The 15 skill schools: names, descriptions, icons, costs, and every number on every upgrade |
| `synergies` / `talents` / `statuses` / `achievements` | Names, descriptions and icons |
| `text` | Every UI label |

**Keep the keys** (`strike`, `gather`, `warmup`…). They are the mechanics. Change everything else. Numbers marked `// EST` are estimates where the Gnorp wiki gives no value.

Change `game.saveKey` when you make a new theme so saves don't mix.

### Re-theme on a phone (or without touching the repo)

Settings → **Theme**:

- **Load theme file** — pick a `config.js`, a `config.json`, or a **`.zip` theme pack** holding a config plus its images (any folders inside the zip are fine). Easiest on a phone: make the zip on a computer, save it to Files / Drive, then pick it.
- **Edit config here** — edit the config text in the game and tap Apply.
- **Back to built-in theme** — undo.

A theme file only needs what it changes; everything it leaves out comes from the built-in `config.js`. For example, this is a complete theme:

```js
window.GAME_CONFIG = {
  game: { title: "Crumb Apologue", characterName: "The Baker", saveKey: "crumb-v1" },
  words: { currency: { name: "Dough" }, fragment: { name: "Crumbs" }, target: { name: "The Loaf", image: "loaf.png" } },
  theme: { colors: { bg: "#2a1a10", accent: "#ffb36b" } },
};
```

Each theme keeps its own save (give it its own `saveKey`).

### Example: a complete second theme

`themes/baker/` is a full baker theme (*Crumb Apologue*): every name, description, location, talent, feat and UI word rewritten, with its own 26 images. To try it, zip `config.js` + `assets/` from that folder and load it in Settings → Theme. To make it the default instead, copy its `config.js` over the root one and its images into `/assets`.

Any leftover UI word can be changed in `text.ui` (see the baker config for the full list).

### Images

Every `image` / `icon` in the config is a file name inside `assets/`. To swap art you can:

1. **Replace the files** in `assets/` (any of svg, png, jpg, gif, webp). The name is what matters: `strike.png` replaces `strike.svg`.
2. **Import in-game:** Settings → *Import images (folder)*. Pick a folder and files are matched to slots by name and saved in that browser. Good for testing a theme before committing it.

A missing image never breaks the game: it is drawn as an auto-generated sigil. Settings lists every image slot and whether it was found. Talents, upgrades and feats also have **optional** slots (`talent-motivation.png`, `strike-warmup.png`, `feat-speed.png`…) that pick up a picture just by having that file name.

## How Gnorp's mechanics map to one character

| Gnorp Apologue | Here |
|---|---|
| Hitting the Rock → physical shards fly a **range 0–10** | Hitting **the Target** throws **fragments** onto the drift; every attack has a reach |
| Shards count only once in the **Stash** | Fragments become currency only once collected into the **Reserve** |
| **Pile**, **reclamation** (exponential in pile height, from tier 2) | Same |
| **Compression** at max pile: shards ×4 value, Zybellium drops, drones die → babies | **Collapse**: travel to the next **Location**, fragments ×4, **Essence** drops, imps → implings |
| Gnorps + Housing (2 each, 4 + 8×1.5ⁿ) | **Focus** + *Expand the Mind*. Focus spent = **Level**, which grows the multiplier |
| Slam Club, Express, House of Shards, Archery, Propulsion Lab, Cocoa Cafe, Robotics, Rock Analysis Lab, Gun V. Rock, Academy, Garden, YX1-AB, Shrine, Railgun | Evocation, Gleaning, Academy, Wandcraft, Meteor Calling, Geomancy, Conjuration, Divination, Artifice, Telekinesis, Alchemy, Starfall Engine, Sanctum of Oaths, Final Spell |
| Overdrive bar, weakspots | Spellsurge, Flaws |
| Fire / Ice / Acid / Directors / Vulnerable / Zybe | Burning / Frozen→Shatter / Corroded / Watchers / Vulnerable / Empowered |
| Inspirations | Synergies |
| Talent points from sustained collection (5.5 × 2.286^tp + 6 /s), 35 talents in groups at 2/5/8/11/14/17 | Same, renamed |

Each rank you buy is another attack in your character's volley, so the screen still fills up the way Gnorp's swarm does.

One deliberate change: the Oath of Fury (Gnorp's Accord: Overdrive) doesn't count its own damage, so it can't grow without limit.

## Files

```
index.html        page shell
config.js         ← the one file you edit
assets/           images named in config.js
engine/           sim.js (all mechanics), render.js (canvas), ui.js (panels),
                  images.js (image lookup + folder import), util.js, main.js, style.css
```
