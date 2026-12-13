/* ============================================================================
   GAME CONFIG — the only file you need to edit to re-theme the game.
   ----------------------------------------------------------------------------
   Everything the player sees comes from here: names, descriptions, numbers,
   colours, fonts, UI text and every image.

   HOW TO RE-THEME
   1. Change the words. Every `name` and `description` is free text.
      In descriptions you can write {value}, {range}, {cost} etc. — see notes.
   2. Change the images. Each `image`/`icon` is a file name inside /assets.
      Missing images fall back to an auto-generated sigil, so nothing breaks.
      Players can also use Settings → "Import images" to pick a folder; files
      are matched by name (e.g. strike.png replaces strike.svg).
   3. Change the colours and fonts in `theme`.
   4. Change the numbers if you want different balance. Numbers marked
      // EST are estimates: the Gnorp wiki doesn't list them.

   The KEYS (strike, gather, warmup, comboChance, …) are the mechanics the
   engine knows about. Rename freely, but keep the keys.
   Any discipline, upgrade, talent or achievement can be switched off with
   `enabled: false`.

   Costs:   { currency: 100 }                          fixed price
            { currency: { base: 15, growth: 1.7 } }    base × growth^level
            { currency: { offset: 10, base: 21, growth: 1.45 } }  offset + base × growth^level
            { points: 2, essence: 1 }                  points / essence (rare currency)
            { points: { base: 1, add: 1 } }            base + add × level
   Requires: list of conditions, e.g.
            { discipline: "leap" }                     that discipline is learned
            { upgrade: "strike.comboChance", level: 2 }
            { essenceSeen: true }                      an essence has dropped this life
            { location: 6 }                            reached location #6
            { talent: "newBuilding" }                  talent equipped
   ========================================================================== */

window.GAME_CONFIG = {

  /* ---------------------------------------------------------------- GAME */
  game: {
    title: "Arcana Apologue",
    tagline: "One apprentice. One monolith. Infinite lore.",
    saveKey: "arcana-apologue-v1",     // change this when you make a new theme so saves don't mix
    characterName: "The Apprentice",
    characterImage: "wizard.svg",
    winTitle: "The Final Spell is cast",
    winText: "The Monolith opens like a book, and every page is yours. You have learned everything there is to learn.",
  },

  /* --------------------------------------------------------------- WORDS
     The nouns used all over the UI.                                       */
  words: {
    currency:    { name: "Lore",       icon: "lore.svg" },     // spendable main currency (Gnorp: Shards)
    fragment:    { name: "Glyphs" },                            // raw output on the field (Gnorp: physical shards)
    points:      { name: "Focus",      icon: "focus.svg" },     // spent to learn (Gnorp: Gnorps)
    essence:     { name: "Starlight",  icon: "starlight.svg" }, // rare currency (Gnorp: Zybellium)
    target:      { name: "The Monolith", image: "monolith.svg" },// the thing you hit (Gnorp: the Rock)
    reserve:     { name: "Grimoire",   image: "grimoire.svg" }, // where collected output goes (Gnorp: Stash)
    pile:        "Glyph drift",
    compression: "Collapse",
    multiplier:  "Attunement",
    momentum:    "Spellsurge",
    level:       "Level",
    knowledge:   "Knowledge",          // total focus ever gained
    talentPoint: { name: "Epiphany", plural: "Epiphanies", icon: "epiphany.svg" },
    rebirth:     "Reincarnate",
    talentStone: "Astral Library",
    damage:      "Power",
    collection:  "Study",
    range:       "Reach",
    weakspot:    "Flaw",
  },

  /* --------------------------------------------------------------- THEME */
  theme: {
    fonts: {
      // any Google Fonts stylesheet URL, or "" to use system fonts
      googleFontsUrl: "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Nunito+Sans:wght@400;600;800&display=swap",
      heading: "'Cinzel', Georgia, serif",
      body: "'Nunito Sans', system-ui, sans-serif",
    },
    colors: {
      bg:      "#120d24",   // page background
      panel:   "#1d1638",   // cards and panels
      panel2:  "#281f4a",   // raised cards
      line:    "#3d3170",   // borders
      ink:     "#f1ecff",   // main text
      muted:   "#a99fd0",   // secondary text
      accent:  "#ffcc4d",   // highlights, buy buttons
      accent2: "#7ae0ff",   // secondary highlight
      good:    "#7cf5a5",
      bad:     "#ff6b8b",
      ground:  "#0b0818",   // the field under the drift
      groundInk: "#a99fd0", // text drawn on the ground
    },
    // colours of each damage source in graphs and spell effects (keyed by discipline)
    sourceColors: {
      click: "#ffffff", strike: "#ffcc4d", ranged: "#7ae0ff", leap: "#ff8a5c", heavy: "#c7b3ff",
      familiar: "#ff6bd6", insight: "#7cf5a5", barrage: "#ffe9a8", elixir: "#9cff6b",
      oath: "#ffffff", status: "#ff6b8b", gather: "#7ae0ff", dig: "#c9a36b", telekinesis: "#d79bff",
    },
    customCSS: "",  // extra CSS if you want it
  },

  /* ----------------------------------------------------------- LOCATIONS
     One per Collapse level (Gnorp: compression levels 1–10).
     Glyphs are worth `value` Lore each here (Gnorp: 4^level).
     sky = background gradient; image = optional background picture.      */
  locations: [
    { name: "Apprentice Tower",    description: "A drafty room, a cracked monolith, and a dream.", sky: ["#2a2160", "#120d24"], glyphColor: "#ffffff", image: "" },
    { name: "Whispering Library",  description: "The shelves lean in to listen.",                   sky: ["#3a1f5c", "#140c25"], glyphColor: "#ff9ad5", image: "" },
    { name: "Moonlit Grove",       description: "Glyphs drift down like petals.",                   sky: ["#1b3a63", "#0c1428"], glyphColor: "#7ab8ff", image: "" },
    { name: "Crystal Caverns",     description: "Every echo returns as a spell.",                   sky: ["#123f45", "#08161a"], glyphColor: "#7cf5a5", image: "" },
    { name: "Storm Spire",         description: "Lightning writes in a language older than words.",sky: ["#4a1c2c", "#160a10"], glyphColor: "#ff6b6b", image: "" },
    { name: "Sunken Observatory",  description: "The stars are closer underwater.",                 sky: ["#0f3a52", "#06121c"], glyphColor: "#6bf2ff", image: "" },
    { name: "Ember Sanctum",       description: "Old fire, patient and hungry.",                     sky: ["#5a3410", "#1a0d04"], glyphColor: "#ffe14d", image: "" },
    { name: "Frozen Archive",      description: "Knowledge kept cold so it keeps.",                 sky: ["#2b4f2a", "#0d180c"], glyphColor: "#b6ff6b", image: "" },
    { name: "Astral Bridge",       description: "A road made of other people's wishes.",            sky: ["#4d1460", "#16061c"], glyphColor: "#ff5cf0", image: "" },
    { name: "Heart of Magic",      description: "There is nothing past this. There is only this.",  sky: ["#3b2f6b", "#0a0716"], glyphColor: "rainbow", image: "" },
  ],

  /* -------------------------------------------------------------- BALANCE
     Core numbers. Change carefully.                                       */
  balance: {
    field:   { columns: 40, pileHeight: 400 },          // EST glyphs per column that trigger a Collapse
    valueGrowth: 4,                                      // glyph value ×4 per location (Gnorp wiki)
    click:   { damage: 1, range: [0, 4], everyNth: 5, nthDamage: 5, nthRange: [2, 7], holdPerSecond: 6, // EST
               collectPerClick: 3, collectPush: 8 },    // clicking the drift pushes glyphs toward the Grimoire // EST
    multiplier: { perPointSpent: 0.01 },                 // Level bonus: +1% Attunement per Focus spent // EST
    momentum: { clicksPerFill: 25, perTier: 0.25, maxTiers: 4, decayDelay: 3, decayPerSecond: 2 }, // EST
    reclamation: { fromLocation: 2, base: 0.15, steepness: 5 },  // per second ≈ base × (e^(steepness × height) − 1) // EST
    capacity: { pointsPer: 2 },                          // Focus per "Expand the Mind" (Gnorp: 2 per housing)
    startingPoints: 4,                                   // EST
    talentPoints: { a: 5.5, b: 2.286, c: 6, window: 60 },// next epiphany at a × b^tp + c Lore/sec, held for `window` seconds (Gnorp wiki)
    talentGroups: [0, 2, 5, 8, 11, 14, 17],              // total epiphanies needed to open each talent group (Gnorp wiki)
    offline: { maxMinutes: 120, efficiency: 1 },         // progress simulated while the tab was closed
    statuses: {
      burn:     { tickFraction: 0.1, tickInterval: 0.5, range: [0, 3] },
      freeze:   { hitsToFreeze: 6, duration: 4, shatterMultiplier: 2, immunity: 4, range: [0, 3] },
      acid:     { multiplier: 1.5, rangeFactor: 0.6 },
      watchers: { rangePer: 1, cap: 10 },
      vulnerable:{ rangeBonus: 2, duration: 15 },
      empower:  { multiplier: 3 },
    },
  },

  /* --------------------------------------------------------- DISCIPLINES
     Each discipline mirrors a Gnorp building. `stat` is the character stat
     its ranks raise. `unit` is the repeatable rank you buy.               */
  disciplines: {

    reserve: {   // Gnorp: Shard Stash + Housing
      name: "Grimoire",
      description: "Where gathered glyphs become Lore. Expand your mind here to gain Focus.",
      icon: "grimoire.svg",
      upgrades: {
        capacity: { name: "Expand the Mind", description: "+{value} Focus.", icon: "focus.svg",
                    cost: { currency: { offset: 4, base: 8, growth: 1.5 } }, value: 2, repeatable: true },
        extraCapacity: { name: "Margin Notes", description: "Every 3rd Expand the Mind is free (counts the ones you already have).",
                    cost: { currency: 256000, points: 9, essence: 1 }, requires: [{ upgrade: "reserve.capacity", level: 20 }], every: 3 },
      },
    },

    strike: {    // Gnorp: Slam Club / Slammers
      name: "Evocation", stat: "Power", icon: "strike.svg",
      description: "Hurl force bolts at the Monolith. Each rank adds another bolt to your volley.",
      unlock: { cost: { currency: 10, points: 2 } },
      unit: { name: "Force Bolt", description: "Another bolt in the volley. {damage} power, reach {range}.",
              cost: { points: 1 }, damage: 1, range: [0, 5], approachTime: 1.4, returnTime: 2.0, chargeTime: 0.35, meditateTime: 4, comboHitTime: 0.25 },
      upgrades: {
        warmup:     { name: "Charge Up", description: "Bolts charge once more before release: +{value} power per charge.", cost: { currency: { base: 15, growth: 1.75 } }, value: 1, max: 10 }, // EST cost
        meditation: { name: "Deep Focus", description: "Bolts gather for {time}s first, but fly +{value} reach. Can be toggled.", cost: { currency: 12 }, value: 5, toggle: true },
        comboChance:{ name: "Chain Casting", description: "+{percent}% chance a bolt strikes again before fading (max 80%).", cost: { currency: { base: 250, growth: 3 } }, value: 0.2, max: 4, requires: [{ discipline: "leap" }] }, // EST cost
        comboPower: { name: "Resonant Chain", description: "Every 3rd hit in a chain deals ×5 power at reach 2–5 (7–10 with Deep Focus).", cost: { essence: 1 }, requires: [{ upgrade: "strike.comboChance", level: 2 }, { essenceSeen: true }], every: 3, multiplier: 5, range: [2, 5], focusedRange: [7, 10] },
        fireBreath: { name: "Dragon's Breath", description: "On the 7th chain hit, breathe fire for ×30 power and end the chain.", cost: { essence: 1 }, requires: [{ upgrade: "strike.comboChance", level: 2 }, { essenceSeen: true }], onHit: 7, multiplier: 30 },
      },
    },

    gather: {    // Gnorp: The Express / Runners
      name: "Gleaning", stat: "Diligence", icon: "gather.svg",
      description: "Send gleaning sigils across the drift to carry glyphs home to the Grimoire.",
      unlock: { cost: { currency: 10, points: 2 } },
      unit: { name: "Gleaning Sigil", description: "Walks the drift and carries glyphs home.", cost: { points: 1 },
              speed: 2.5, capacity: 3, deliverTime: 0.6 },  // speed in columns/sec // EST
      upgrades: {
        capacity:  { name: "Wider Grasp", description: "+{value} glyph carried per trip.", cost: { currency: { offset: 10, base: 21, growth: 1.45 } }, value: 1, repeatable: true },
        speed:     { name: "Swift Steps", description: "Sigils move faster (×{next}).", cost: { currency: { base: 120, growth: 2.5 } }, value: 1, max: 2, requires: [{ upgrade: "gather.capacity", level: 1 }] }, // EST cost
        geet:      { name: "Flick of the Wrist", description: "+{percent}% chance a sigil flicks its glyphs straight home from wherever it is.", cost: { currency: { base: 1500, growth: 2.5 }, points: 1 }, value: 0.1, max: 10, requires: [{ discipline: "leap" }] }, // EST cost
        breaktime: { name: "Tea Break", description: "Toggle rest: sigils slow to 20% until the next Collapse, then carry ×2 for the rest of this life.", cost: { currency: 9600 }, requires: [{ discipline: "dig" }], toggle: true },
        deliveryRush: { name: "Eager Hands", description: "After each delivery a sigil runs faster for {time}s.", cost: { currency: 42300, points: 2 }, requires: [{ upgrade: "gather.speed", level: 1 }], time: 2.5 },
        teleport:  { name: "Blink", description: "Sigils blink to the drift and back ({time}s per trip) and carry +50%. Can be toggled.", cost: { essence: 1 }, requires: [{ essenceSeen: true }], toggle: true, time: 3, capacityBonus: 0.5 },
      },
    },

    hall: {      // Gnorp: House of Shards
      name: "Arcane Academy", icon: "hall.svg",
      description: "Enroll to open the advanced schools of magic. Grants {housing} Focus.",
      unlock: { cost: { currency: 100 } }, housing: 4,
    },

    ranged: {    // Gnorp: Archery Range
      name: "Wandcraft", stat: "Precision", icon: "ranged.svg",
      description: "Three wands fire charms. A charm carver keeps them loaded.",
      unlock: { cost: { currency: 200, points: 4 }, requires: [{ discipline: "hall" }] },
      behavior: { carveTime: 6, stackSize: 5, fireIntervals: [2, 2.25, 3.5], firstWandHaste: 0.05, stickChance: 0.333, stuckLifetime: 60 }, // carve/stack EST
      ammo: {
        basic: { name: "Spark Charms", description: "{damage} power, reach {range}. Some stick in the Monolith.", damage: 3, range: [2, 8] },  // EST range
        comet: { name: "Comet Charms", description: "{damage} power, reach {range}. Leave nothing behind.", damage: 15, range: [0, 5], cost: { points: 2, essence: 1 } },
        ember: { name: "Ember Charms", description: "{damage} power, reach {range}, and sets the Monolith burning.", damage: 12, range: [0, 3], cost: { currency: 650 } },
        frost: { name: "Frost Charms", description: "{damage} power, reach {range}. Six hits freeze the Monolith.", damage: 7, range: [0, 10], cost: { currency: 1370 } },
        star:  { name: "Starlight Charms", description: "No power. Empowers the next 5 hits ×3.", damage: 0, charges: 5, cost: { essence: 2 } },
      },
    },

    leap: {      // Gnorp: Gnorp Propulsion Lab / Bombers
      name: "Meteor Calling", stat: "Celestial", icon: "leap.svg",
      description: "Call meteors down on the Monolith. Heavy, but glyphs don't fly far.",
      unlock: { cost: { currency: 300, points: 3 }, requires: [{ discipline: "hall" }] },
      unit: { name: "Meteor", description: "Another meteor in the sky. {damage} power, reach {range}.", cost: { points: 1 }, damage: 6, range: [0, 3], riseTime: 4, fallTime: 0.6 }, // EST damage/timing
      upgrades: {
        timeshift:  { name: "Time Echo", description: "Meteors strike one more time on impact.", cost: { essence: 1 }, repeatable: true, max: 6 },
        ultraboost: { name: "Greater Meteors", description: "×{value} meteor power.", cost: { currency: 150000, points: 5 }, value: 5 },
        concentration: { name: "Focused Impact", description: "+{value} power per meteor you own, but reach shrinks to 0–2.", cost: { currency: 900000, points: 3 }, requires: [{ discipline: "elixir" }], value: 0.2, range: [0, 2] },
        pocketRockets: { name: "Meteor Shards", description: "Each impact also throws {value} shards for {damage} power each (ignores Attunement).", cost: { points: 2, essence: 1 }, requires: [{ discipline: "barrage" }], value: 2, damage: 400, range: [0, 5] },
        weakspots:  { name: "Seeker Meteors", description: "Meteors can strike Flaws.", cost: { currency: 5000, points: 1 }, requires: [{ upgrade: "insight.discovery", level: 1 }], chance: 0.15 }, // EST
      },
    },

    dig: {       // Gnorp: Cocoa Cafe / Mountaineers
      name: "Geomancy", stat: "Earth", icon: "dig.svg",
      description: "Earthen hands climb the drift, dig its peak and fling glyphs toward the Grimoire. Grants {housing} Focus.",
      unlock: { cost: { currency: 600, points: 2 }, requires: [{ discipline: "hall" }] }, housing: 3,
      unit: { name: "Earthen Hand", description: "Digs the tallest part of the drift.", cost: { points: 1 }, max: 100, digRate: 1.5, throwDistance: 6, climbTime: 3 }, // EST
      upgrades: {
        improved: { name: "Deeper Roots", description: "Hands dig ×2.", cost: { points: { base: 1, add: 1 } }, max: 4, value: 2 },
        width:    { name: "Wide Reach", description: "Hands dig +2 columns wide (3 → 7).", cost: { currency: { base: 2500, growth: 4 } }, max: 2, value: 2, start: 3 }, // EST cost
        king:     { name: "Mountain Crown", description: "A hand that reaches the peak is crowned and digs ×2. Re-crowned every {time}s, up to ×16.", cost: { essence: 1 }, time: 30, maxCrowns: 4 },
      },
    },

    insight: {   // Gnorp: Rock Analysis Lab
      name: "Divination", stat: "Insight", icon: "insight.svg",
      description: "Read the Monolith. Reveal its Flaws, catch Starlight. Grants {housing} Focus.",
      unlock: { cost: { currency: 480, points: 1 }, requires: [{ discipline: "hall" }] }, housing: 2,
      upgrades: {
        discovery:  { name: "Reveal Flaws", description: "A Flaw opens every {time}s (max {max}). Click it for {damage} power, reach 0–10.", cost: { currency: 500, points: 2 }, time: 120, max: 5, damage: 300, range: [0, 10] },
        frequency:  { name: "Keen Eye", description: "Flaws open every {time}s. Each Flaw fills {value} clicks of Spellsurge.", cost: { currency: 7400, points: 2 }, requires: [{ upgrade: "insight.discovery", level: 1 }], time: 90, value: 5 },
        exploit:    { name: "Exploit Flaws", description: "Flaws deal ×{value} power.", cost: { currency: 124000, points: 5 }, requires: [{ upgrade: "insight.discovery", level: 1 }], value: 3 },
        nullify:    { name: "Binding Ward", description: "Study cancels reclamation; extra Study is banked as a shield.", cost: { currency: 1740000, essence: 1 }, requires: [{ location: 6 }] },
        agitator:   { name: "Star Agitator", description: "A Collapse within 5 min of the last drops extra Starlight (up to +3).", cost: { currency: 2300 }, requires: [{ talent: "agitatedZybe" }], window: 300, max: 3 },
        lantern:    { name: "Starlight Lantern", description: "A lantern drifts out to catch fallen Starlight for you.", cost: { currency: 100, points: 1 }, requires: [{ essenceSeen: true }], time: 8 },
        sentry:     { name: "Lantern Sentry", description: "While idle, the lantern shoots {damage}-power bolts (ignore Attunement).", cost: { currency: 2250 }, requires: [{ upgrade: "insight.lantern", level: 1 }], damage: 5, range: [0, 10], interval: 1.5 },
      },
    },

    familiar: {  // Gnorp: Robotics / Drones
      name: "Conjuration", stat: "Conjury", icon: "familiar.svg",
      description: "Summon imps that grab the peak of the drift. They eat {eat}% of what they carry.",
      unlock: { cost: { currency: 600, points: 2 }, requires: [{ discipline: "leap" }] },
      unit: { name: "Imp", description: "Grabs the tallest column. Dies at the next Collapse and leaves an impling.",
              cost: { currency: { base: 75, growth: 1.5, perLocation: 4 } }, capacity: 20, eat: 0.6, cycleTime: 10, babyInterval: 3 }, // capacity/cycle EST
      upgrades: {
        thrusters: { name: "Quickwings", description: "Imps fly much faster.", cost: { currency: 102400 }, value: 2 },
        messy:     { name: "Messy Landing", description: "Imps scatter glyphs toward the Grimoire when they land.", cost: { essence: 1 }, value: 10 },
        schooling: { name: "Imp Schooling", description: "Implings strike more often the longer your bolt chains.", cost: { currency: 21708800 } },
      },
    },

    heavy: {     // Gnorp: Gun V. Rock
      name: "Artifice", stat: "Artifice", icon: "heavy.svg",
      description: "Clockwork constructs fire at the Monolith. They ignore Attunement but double in power at every Collapse.",
      unlock: { cost: { currency: 10000, points: 1 }, requires: [{ discipline: "hall" }] },
      units: {
        rifle:   { name: "Arcane Musket", description: "{damage} power, reach {range}.", cost: { currency: { base: 2500, growth: 4 }, points: 1 }, damage: 5, range: [0, 10], burst: 6, shotInterval: 0.4, reloadTime: 3 },
        gatling: { name: "Clockwork Repeater", description: "{damage} power, reach {range}, very fast.", cost: { points: 4, essence: 1 }, damage: 2, range: [0, 5], burst: 30, shotInterval: 0.08, reloadTime: 4 },
      },
      upgrades: {
        hopper:   { name: "Bottomless Hopper", description: "Repeaters hold ×{value} ammo.", cost: { currency: 2300000 }, value: 3 },
        grenades: { name: "Alchemical Grenades", description: "Constructs lob a grenade when reloading: {damage} power, reach {range}.", cost: { currency: 10000, points: 1 }, damage: 80, range: [0, 5] },
        steady:   { name: "Steady Mounts", description: "Much less recoil: reloads take half as long.", cost: { currency: 7800000 }, requires: [{ discipline: "elixir" }], value: 0.5 },
      },
    },

    telekinesis: { // Gnorp: Academy / Zygnorps
      name: "Telekinesis", stat: "Mind", icon: "telekinesis.svg",
      description: "Lift glyphs with your mind. Each rank moves {share}% as much as your Gleaning does. Grants {housing} Focus.",
      unlock: { cost: { currency: 64000, points: 1 }, requires: [{ discipline: "hall" }, { essenceSeen: true }] }, housing: 3,
      unit: { name: "Mind Hand", description: "Moves glyphs home based on recent Gleaning.", cost: { points: 1, essence: 1 }, share: 0.4, window: 60 },
      upgrades: {
        familiarAttune: { name: "Imp Attunement", description: "Also learns from what imps deliver.", cost: { currency: 115200, points: 1 } },
        earthAttune:    { name: "Earth Attunement", description: "Also learns from what Earthen Hands fling home.", cost: { currency: 115200, points: 1 } },
      },
    },

    elixir: {    // Gnorp: The Garden
      name: "Alchemy", stat: "Alchemy", icon: "elixir.svg",
      description: "Brew draughts. Choose which ones bubble.",
      unlock: { cost: { currency: 500000, points: 1, essence: 1 }, requires: [{ discipline: "hall" }, { essenceSeen: true }] },
      behavior: { brewTime: 20, watcherTime: 20, watcherTimeBurning: 2, acidTime: 12, shockwaveGlyphs: 5000 }, // brew/acid time EST
      brews: {
        blue:  { name: "Azure Draught",   description: "Summons a Watcher onto the Monolith: +1 reach to everything (max +10)." },
        green: { name: "Verdant Bile",    description: "Coats the Monolith in Corrosion: ×1.5 power, but reach ×0.6." },
        red:   { name: "Crimson Tonic",   description: "A brute stomps; a shockwave flings up to 5k glyphs toward the Grimoire." },
      },
      upgrades: {
        fertile:   { name: "Fertile Herbs", description: "Brews twice as fast.", cost: { essence: 1 } },
        gaze:      { name: "Watcher's Gaze", description: "Watchers speed up Flaws: +40%, up to +120% with 5 Watchers.", cost: { currency: 1000000, points: 1 } },
        potent:    { name: "Potent Bile", description: "Corrosion deals ×2 instead of ×1.5.", cost: { currency: 1000000, points: 3 } },
        quake:     { name: "Echoing Quake", description: "Brutes stomp twice; shockwaves gain 40% of the last minute's power.", cost: { currency: 1000000, points: 8 } },
      },
    },

    barrage: {   // Gnorp: The YX1-AB
      name: "Starfall Engine", stat: "Starfall", icon: "barrage.svg",
      description: "Flicked glyphs fill a silo. Every {launch} glyphs launch a star that splits into {splits} falling shards.",
      unlock: { cost: { currency: 201113, points: 5 }, requires: [{ discipline: "hall" }, { upgrade: "gather.geet", level: 1 }] },
      behavior: { launchCost: 3200, splits: 16, damage: 400, range: [0, 5], vulnerableHits: 240, vulnerableBurst: 25000, burstRange: [7, 10] },
      upgrades: {
        xStars: { name: "More Stars", description: "+1 star per launch.", cost: { currency: { base: 3040000, growth: 5 }, points: 1 }, repeatable: true },
        yStars: { name: "Splitting Stars", description: "+{value} shards per star.", cost: { currency: { base: 1540000, growth: 4 }, points: 1 }, value: 8, repeatable: true },
        veil:   { name: "Shatter the Veil", description: "After 240 star hits the Monolith becomes Vulnerable.", cost: { essence: 1 } },
      },
    },

    oath: {      // Gnorp: The Shrine
      name: "Sanctum of Oaths", stat: "Devotion", icon: "oath.svg",
      description: "Swear one oath at a time. Focus spent on a broken oath is gone.",
      unlock: { cost: { currency: 1000000 }, requires: [{ discipline: "hall" }, { talent: "newBuilding" }] },
      upgrades: {
        chosen:   { name: "Claim the Archmage's Staff", description: "Pull the staff from the Monolith and open the oaths.", cost: { points: 9 }, damage: 50000 },
        reversal: { name: "Oath of Return", description: "50% of reclaimed glyphs are flung back onto the drift.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.5, oath: true },
        fury:     { name: "Oath of Fury", description: "Each full Spellsurge, the staff deals 3% of the last minute's power. Spellsurge fills by itself and stays maxed.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.03, oath: true },
        power:    { name: "Oath of Power", description: "Power that ignores Attunement now gets 13% of it.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.13, oath: true },
      },
    },

    finale: {    // Gnorp: Railgun
      name: "The Final Spell", icon: "finale.svg",
      description: "At the Heart of Magic, inscribe and cast the spell that ends all study.",
      unlock: { cost: { currency: 0 }, requires: [{ location: 10 }] },
      upgrades: {
        inscribe: { name: "Inscribe the Final Spell", description: "Prepare the vessel.", cost: { currency: 26200000 } },
        cast:     { name: "Cast the Final Spell", description: "Needs a full drift. Wins the game.", cost: { currency: 262000000, points: 2 }, requires: [{ upgrade: "finale.inscribe", level: 1 }] },
      },
    },
  },

  /* ----------------------------------------------------------- SYNERGIES
     Gnorp: Inspirations. Need the "Inspiration" talent. Free once the
     threshold is met.                                                     */
  synergies: {
    gatherToStrike:   { name: "Rhythm of Gleaning",  description: "10 Gleaning sigils: bolts cycle twice as fast.",           from: "gather",   count: 10, to: "strike" },
    familiarToStrike: { name: "Imp Cheerleaders",    description: "10 imps: bolts charge 3 extra times.",                     from: "familiar", count: 10, to: "strike" },
    strikeToDig:      { name: "Thunderous Ground",   description: "25 force bolts: Earthen Hands dig 20% faster and fling further.", from: "strike", count: 25, to: "dig" },
    digToGather:      { name: "Trail Markers",       description: "5 Earthen Hands: sigils carry +10% per active hand.",      from: "dig",      count: 5,  to: "gather" },
    mindToGather:     { name: "Mental Delivery",     description: "1 Mind Hand: sigils deliver instantly.",                   from: "telekinesis", count: 1, to: "gather" },
    gatherToMind:     { name: "Gleaner's Insight",   description: "20 sigils: Mind Hands move 80% instead of 40%.",           from: "gather",   count: 20, to: "telekinesis" },
    familiarToMind:   { name: "Imp Insight",         description: "10 imps (this location): imp share to Mind Hands doubles.", from: "familiar", count: 10, to: "telekinesis" },
    digToMind:        { name: "Earth Insight",       description: "15 Earthen Hands: earth share to Mind Hands doubles.",     from: "dig",      count: 15, to: "telekinesis" },
    mindToLeap:       { name: "Temporal Minds",      description: "3 Mind Hands: +2 Time Echoes.",                            from: "telekinesis", count: 3, to: "leap" },
    digToLeap:        { name: "Star-Gazing Hands",   description: "8 Earthen Hands: 5% chance meteor shards also rain from each hand.", from: "dig", count: 8, to: "leap" },
  },

  /* -------------------------------------------------------------- TALENTS
     Gnorp: talents. Equip at the Astral Library for 1 Epiphany each.
     group = index into balance.talentGroups. free: always on in its group. */
  talents: {
    motivation:        { group: 0, name: "Cheered On",        description: "While sigils are past halfway, bolts deal ×2, +5% chain chance, and act focused without waiting." },
    hikingBuddy:       { group: 0, name: "Helping Hands",     description: "Each Earthen Hand brings a friend that digs at half strength." },
    runnerBackstop:    { group: 0, name: "Catch-Up Gleaning", description: "If Study is under 50% of Power, sigils carry +20." },
    extraHousing:      { group: 0, name: "Spare Room",        description: "Every 7th Expand the Mind is free." },
    batheInFire:       { group: 0, name: "Ride the Flames",   description: "Meteors rise much faster after striking a burning Monolith." },

    strengthInNumbers: { group: 1, name: "Strength in Numbers", description: "+0.1 Attunement per 4 Focus spent. +1 Focus every 10 minutes. Auto-expand your mind.", free: true },
    popcorn:           { group: 1, name: "Popcorn",             description: "Burning flings glyphs far: reach 8–9." },
    bulletBreath:      { group: 1, name: "Bullet Breath",       description: "Dragon's Breath sprays repeater rounds instead." },
    superhot:          { group: 1, name: "Superhot",            description: "Burning deals ×2.5 and ticks 6× faster." },
    timeshiftDelivery: { group: 1, name: "Rushed Errands",      description: "Each Time Echo also pushes sigils and the charm carver 0.5s ahead." },
    explosiveExposition:{group: 1, name: "Explosive Exposition", description: "Grenade hits bring the next Flaw 3s closer. Up to 1000 Flaws." },

    inspiration:       { group: 2, name: "Inspiration",         description: "Unlocks Synergies between disciplines.", free: true },
    gatlingBalloon:    { group: 2, name: "Lantern Barrage",     description: "The lantern sentry fires like a repeater." },
    theFlow:           { group: 2, name: "The Flow",            description: "After Deep Focus, bolts gain +3 power per chain hit." },
    biggerPile:        { group: 2, name: "Bigger Drift",        description: "Start with +5 Focus. Reclamation 20% slower. Drift grows twice as tall before Collapse." },
    higherThePile:     { group: 2, name: "The Higher The Drift", description: "Earthen Hands fling twice as far when the drift is 70% full." },
    notes:             { group: 2, name: "Watcher's Notes",     description: "While Watchers are present, +2.0 Attunement." },

    prestigeExpedience:{ group: 3, name: "Old Habits",          description: "Start with 1 Focus per Epiphany spent. Clicks ×2, holding ×2 faster, and clicking the drift gathers anywhere.", free: true },
    futureToTheBack:   { group: 3, name: "Charm Rounds",        description: "Repeater rounds become spark charms; musket rounds become ember or frost charms." },
    projectConstellation:{group:3, name: "Constellation",       description: "Stars gather and fall together every 20s, strike Flaws, reach 3–7." },
    supershatter:      { group: 3, name: "Supershatter",        description: "Freeze lasts 25s and stores nothing, but shattering deals 550 pure power at reach 4–8." },
    returnToSender:    { group: 3, name: "Return to Sender",    description: "Watchers pull 1 in 3 stuck charms back to your wands." },
    descentOfTheKing:  { group: 3, name: "Descent of the King", description: "When the crowned Hand comes down, +8 Attunement for 3 minutes." },

    zybeMastery:       { group: 4, name: "Starlight Mastery",   description: "Begin with one Starlight drifting. Spending Starlight also expands your mind once.", free: true },
    rocketGatler:      { group: 4, name: "Star Rounds",         description: "Repeater rounds have a 10% chance to become a falling star shard." },
    frostfire:         { group: 4, name: "Frostfire",           description: "Burning and frozen can coexist." },
    infiniteReverberation:{group:4,name: "Endless Echo",        description: "Shockwaves don't weaken as they travel." },
    deals:             { group: 4, name: "Two for One",         description: "Every charm fires a twin. Learning a new charm grants 3 Focus." },
    reclamationMitigation:{group:4,name:"Reclaim the Near",     description: "Reclamation takes from columns near the Monolith instead of the peak." },

    newBuilding:       { group: 5, name: "A New Sanctum",       description: "Opens the Sanctum of Oaths.", free: true },
    comboPower:        { group: 5, name: "Charged Chains",      description: "+1% chain chance per charge." },
    arrowsLastHurrah:  { group: 5, name: "Charms' Last Hurrah", description: "Stuck charms burst for 120 power (reach 7–10) when they fade. Only 1 in 20 stick." },
    dontEatThat:       { group: 5, name: "Don't Eat That!",     description: "Mind Hands also learn from what imps eat." },
    droneTarget:       { group: 5, name: "Imp Directions",      description: "Imps also grab the far and near ends of the drift." },
    vulnerabilityEmpowerment:{group:5,name:"Exposed Core",      description: "Vulnerable doubles power, and returns all glyphs reclaimed in the last 10s." },

    multiplierGrowth:  { group: 6, name: "Slow Attunement",     description: "+0.1 Attunement every 6 minutes, up to +3.0.", free: true },
    pocketRocketTimeshift:{group:6,name:"Echoing Shards",       description: "Meteor shards repeat with Time Echoes; +1 shard per echo." },
    agitatedZybe:      { group: 6, name: "Agitated Starlight",  description: "Unlocks the Star Agitator. The lantern moves twice as fast." },
    gnorpcaliburUnleashed:{group:6,name:"Unbound Oaths",        description: "All oaths can be sworn at once." },
    modernWarfare:     { group: 6, name: "Modern Artifice",     description: "With grenades, muskets fire grenades instead of rounds." },
    droneCapacity:     { group: 6, name: "Big-Bellied Imps",    description: "Imps carry ×2 and leave 2 implings, but fly 50% slower." },
  },

  /* ------------------------------------------------------------- STATUSES */
  statuses: {
    burn:       { name: "Burning",    icon: "burn.svg",   description: "Takes damage over time." },
    freeze:     { name: "Frozen",     icon: "freeze.svg", description: "Stores damage and shatters for ×2." },
    acid:       { name: "Corroded",   icon: "acid.svg",   description: "×1.5 power, reach ×0.6." },
    watchers:   { name: "Watched",    icon: "watch.svg",  description: "+1 reach per Watcher." },
    vulnerable: { name: "Vulnerable", icon: "vuln.svg",   description: "+2 reach; glyphs past 10 land in the Grimoire." },
    empower:    { name: "Empowered",  icon: "starlight.svg", description: "Next hits deal ×3." },
  },

  /* --------------------------------------------------------- ACHIEVEMENTS
     `when` is a built-in condition, or { stat, atLeast } for your own.
     Stats you can use: totalDamage, totalCollected, clicks, compressions,
     rebirths, pointsSpent, essenceCollected.                              */
  achievements: {
    firstPoint:     { name: "A Mind Awakens",        description: "Spend your first Focus.",                       when: "firstPoint" },
    firstCollapse:  { name: "The Ground Trembles",   description: "Cause your first Collapse.",                    when: "firstCompression" },
    firstRebirth:   { name: "New Beginning",         description: "Reincarnate for the first time.",               when: "firstRebirth" },
    tenEpiphanies:  { name: "Getting Somewhere",     description: "Reincarnate holding 10 Epiphanies.",            when: "tenTalentPoints" },
    killImp:        { name: "It Didn't Deserve This",description: "Banish an imp early by clicking it.",           when: "killFamiliar" },
    earthTop:       { name: "Hands Down",            description: "Have Earthen Hands be your best source of Study.", when: "digTopCollector" },
    burningMeteors: { name: "They Burn Bright",      description: "Have 10 meteors strike a burning Monolith at once.", when: "tenBurningMeteors" },
    staff:          { name: "The Staff!",            description: "Claim the Archmage's Staff.",                   when: "chosen" },
    surge:          { name: "MY EYES",               description: "Reach maximum Spellsurge.",                     when: "maxMomentum" },
    hoarder:        { name: "What Do I Choose??",    description: "Hold 3 unspent Starlight.",                     when: "threeEssence" },
    speed:          { name: "Speed",                 description: "Cause a Collapse within 5 minutes of your first click.", when: "fastCompression" },
    finale:         { name: "The Final Spell",       description: "Beat the game.",                                when: "win" },
    sneaky:         { name: "Uh, Is This Allowed?",  description: "Gather glyphs by hand before learning anything.", when: "handCollectEarly" },
    hundredBolts:   { name: "Bolt Storm",            description: "Have 100 force bolts.",                         when: "hundredStrike" },
    retro:          { name: "Retro-Futuristic Artifice", description: "Have a musket fire grenade charms.",       when: "grenadeCharms" },
    catcher:        { name: "Star Catcher",          description: "Collect 20 Starlight in one life.",             when: "twentyEssence" },
    y2k:            { name: "Y2K",                   description: "Have 20 imps fade at once.",                    when: "twentyFamiliarsDie" },
    millionaire:    { name: "Well Read",             description: "Gather 1,000,000 Lore in total.",               when: { stat: "totalCollected", atLeast: 1e6 } },
  },

  /* ------------------------------------------------------------- UI TEXT */
  text: {
    hint: "Click {target} to chip off {fragment}.\nClick the {pile} to carry them to your {reserve}.",
    learn: "Learn", buy: "Buy", owned: "Ranks", level: "Lv", max: "Max", toggleOn: "On", toggleOff: "Off",
    locked: "Locked", requires: "Needs", perSecond: "/s", perMinute: "/min",
    tabs: { disciplines: "Spellbook", character: "Character", talents: "Astral Library", achievements: "Feats", stats: "Ledger", settings: "Settings" },
    holdToRebirth: "Hold to Reincarnate",
    rebirthHint: "Reincarnate to keep your {tp} and spend them on talents. Everything else starts over.",
    pendingTp: "{n} waiting",
    tpProgress: "Next at {rate}/s for a full minute",
    travelled: "The drift collapses. You are drawn to {location}.",
    essenceDropped: "A mote of {essence} drifts loose. Click it!",
    offlineTitle: "While you were away",
    offlineBody: "{time} passed. You gathered {amount} {currency}.",
    loadTheme: "Load theme file", editConfig: "Edit config here", resetTheme: "Back to built-in theme",
    themeHelp: "Load a config.js, config.json, or a .zip holding a config plus images. Saved in this browser.",
    importImages: "Import images (folder)",
    importHelp: "Pick a folder of images. Files are matched by name to the image slots below (strike.png replaces strike.svg). Saved in this browser.",
    clearImages: "Forget imported images",
    exportSave: "Copy save", importSave: "Load save", wipe: "Wipe everything", wipeConfirm: "Hold to wipe",
    damageBySource: "Power by source (last minute)", collectionBySource: "Study by source (last minute)",
    sourceNames: { click: "Your hands", status: "Afflictions", oath: "Staff" },
    ui: { ammoHeading: "Charms" },  // any other UI word can be overridden here too (see README)
  },
};
