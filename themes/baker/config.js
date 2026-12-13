/* ============================================================================
   CRUMB APOLOGUE — a complete baker theme.
   Load it in-game (Settings → Theme → Load theme file) as a .zip with the
   images, or drop it into the repo in place of config.js (with the images
   in /assets).
   Same mechanics and balance as the wizard theme; every word and picture
   is new.
   ========================================================================== */

window.GAME_CONFIG = {

  game: {
    title: "Crumb Apologue",
    tagline: "One baker. One mother dough. Infinite crumbs.",
    saveKey: "crumb-apologue-v1",
    characterName: "The Baker",
    characterImage: "baker-baker.svg",
    winTitle: "The Grand Wedding Cake is served",
    winText: "Ten tiers, a thousand guests, not a single crumb left on the plate. Every bakery in the world now hangs your recipe on the wall.",
  },

  words: {
    currency:    { name: "Dough",          icon: "baker-coin.svg" },     // money, and also bread
    fragment:    { name: "Crumbs" },
    points:      { name: "Energy",         icon: "baker-coffee.svg" },
    essence:     { name: "Golden Yeast",   icon: "baker-yeast.svg" },
    target:      { name: "The Mother Dough", image: "baker-dough.svg" },
    reserve:     { name: "Bread Basket",   image: "baker-basket.svg" },
    pile:        "Crumb pile",
    compression: "Bake-off",
    multiplier:  "Rhythm",
    momentum:    "Rush Hour",
    level:       "Baker Level",
    knowledge:   "Stamina",
    talentPoint: { name: "Secret Recipe", plural: "Secret Recipes", icon: "baker-recipe.svg" },
    rebirth:     "Open a New Bakery",
    talentStone: "Recipe Box",
    damage:      "Effort",
    collection:  "Sales",
    range:       "Spread",
    weakspot:    "Air Bubble",
  },

  theme: {
    fonts: {
      googleFontsUrl: "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;700&family=Nunito:wght@400;600;800&display=swap",
      heading: "'Fredoka', 'Trebuchet MS', sans-serif",
      body: "'Nunito', system-ui, sans-serif",
    },
    colors: {
      bg:      "#fff3e2",   // warm cream
      panel:   "#ffe7c9",
      panel2:  "#fff8ef",
      line:    "#e8c49c",
      ink:     "#3b2414",   // espresso brown text
      muted:   "#8a6447",
      accent:  "#e0662f",   // burnt orange
      accent2: "#c2366b",   // raspberry
      good:    "#3f8f4a",
      bad:     "#c0392b",
      ground:  "#9a6337",   // wooden counter
      groundInk: "#fff3e2", // text drawn on the counter
    },
    sourceColors: {
      click: "#3b2414", strike: "#e0a040", ranged: "#ff7eb6", leap: "#8a5a3c", heavy: "#6b8fd6",
      familiar: "#9a9a9a", insight: "#3fb6a8", barrage: "#c2366b", elixir: "#6b3f2a",
      oath: "#f2c14e", status: "#e0662f", gather: "#c98a4a", dig: "#b07a46", telekinesis: "#7d5ba6",
    },
    customCSS: `
      .buy, .btn { color: #fff8ef; }
      .buy:disabled { color: var(--muted); }
      .buy span.no { color: #ffd9c7; }
      .tog.on { color: #fff8ef; }
      #banner h2 { text-shadow: 0 2px 0 #fff3e2, 0 4px 18px rgba(90,40,10,.35); }
      #banner p, #banner small { text-shadow: 0 1px 0 #fff3e2; }
      .hold::before { opacity: .25; }
    `,
  },

  /* Ten kitchens, each richer than the last. glyphColor = colour of the crumbs there. */
  locations: [
    { name: "Grandma's Kitchen",     description: "One oven, one apron, one very old sourdough starter.",   sky: ["#ffe9cf", "#f6cf9f"], glyphColor: "#e8b46a", image: "" },
    { name: "Village Bakehouse",     description: "The bell over the door never stops ringing.",             sky: ["#ffe0d0", "#f2b99a"], glyphColor: "#d9893c", image: "" },
    { name: "Farmers' Market Stall", description: "Fresh bread, fresh air, fresh gossip.",                   sky: ["#e2f4ff", "#bfe0f2"], glyphColor: "#c96f3b", image: "" },
    { name: "The Old Flour Mill",    description: "Everything is dusted in white, including you.",           sky: ["#f4f1ea", "#dcd3c2"], glyphColor: "#f7f2e6", image: "" },
    { name: "Corner Patisserie",     description: "Butter, butter, and a little more butter.",               sky: ["#ffe1ec", "#f7bcd1"], glyphColor: "#ff8fb8", image: "" },
    { name: "Chocolate Works",       description: "The air is thick enough to slice.",                       sky: ["#f1dccb", "#c99a78"], glyphColor: "#6b3f2a", image: "" },
    { name: "Grand Hotel Kitchen",   description: "Forty cooks, one head chef, and now you.",                sky: ["#fff4d6", "#f2d58c"], glyphColor: "#f2c14e", image: "" },
    { name: "Royal Pastry Court",    description: "The queen takes her tea at four. Don't be late.",         sky: ["#ece4ff", "#c9b8f2"], glyphColor: "#a98be0", image: "" },
    { name: "Cloud Café",            description: "A bakery that floats. The croissants are lighter up here.",sky: ["#e6f7ff", "#a9d9f2"], glyphColor: "#ffffff", image: "" },
    { name: "The Great Oven",        description: "The oven every baker dreams of. It is warm, and it is waiting.", sky: ["#ffe3c2", "#f29a5a"], glyphColor: "rainbow", image: "" },
  ],

  balance: {
    field:   { columns: 40, pileHeight: 400 },
    valueGrowth: 4,
    click:   { damage: 1, range: [0, 4], everyNth: 5, nthDamage: 5, nthRange: [2, 7], holdPerSecond: 6, collectPerClick: 3, collectPush: 8 },
    multiplier: { perPointSpent: 0.01 },
    momentum: { clicksPerFill: 25, perTier: 0.25, maxTiers: 4, decayDelay: 3, decayPerSecond: 2 },
    reclamation: { fromLocation: 2, base: 0.15, steepness: 5 },
    capacity: { pointsPer: 2 },
    startingPoints: 4,
    talentPoints: { a: 5.5, b: 2.286, c: 6, window: 60 },
    talentGroups: [0, 2, 5, 8, 11, 14, 17],
    offline: { maxMinutes: 120, efficiency: 1 },
    statuses: {
      burn:     { tickFraction: 0.1, tickInterval: 0.5, range: [0, 3] },
      freeze:   { hitsToFreeze: 6, duration: 4, shatterMultiplier: 2, immunity: 4, range: [0, 3] },
      acid:     { multiplier: 1.5, rangeFactor: 0.6 },
      watchers: { rangePer: 1, cap: 10 },
      vulnerable:{ rangeBonus: 2, duration: 15 },
      empower:  { multiplier: 3 },
    },
  },

  disciplines: {

    reserve: {
      name: "Bread Basket", icon: "baker-basket.svg",
      description: "Crumbs swept in here turn into Dough. Have a coffee to get more Energy.",
      upgrades: {
        capacity: { name: "Morning Coffee", description: "+{value} Energy.", icon: "baker-coffee.svg",
                    cost: { currency: { offset: 4, base: 8, growth: 1.5 } }, value: 2, repeatable: true },
        extraCapacity: { name: "Free Refills", description: "Every 3rd Morning Coffee is free (counts the ones you've already had).",
                    cost: { currency: 256000, points: 9, essence: 1 }, requires: [{ upgrade: "reserve.capacity", level: 20 }], every: 3 },
      },
    },

    strike: {
      name: "Kneading", stat: "Strength", icon: "baker-knead.svg",
      description: "Punch and fold the Mother Dough. Every rank adds another fist to the rhythm.",
      unlock: { cost: { currency: 10, points: 2 } },
      unit: { name: "Fist of Dough", description: "Another fist in the rhythm. {damage} effort, spread {range}.",
              cost: { points: 1 }, damage: 1, range: [0, 5], approachTime: 1.4, returnTime: 2.0, chargeTime: 0.35, meditateTime: 4, comboHitTime: 0.25 },
      upgrades: {
        warmup:     { name: "Roll Up Your Sleeves", description: "Wind up once more before each punch: +{value} effort per wind-up.", cost: { currency: { base: 15, growth: 1.75 } }, value: 1, max: 10 },
        meditation: { name: "Let It Rest", description: "Let the dough rest {time}s first; crumbs spread +{value} further. Can be toggled.", cost: { currency: 12 }, value: 5, toggle: true },
        comboChance:{ name: "Double Fold", description: "+{percent}% chance to fold and punch again (max 80%).", cost: { currency: { base: 250, growth: 3 } }, value: 0.2, max: 4, requires: [{ discipline: "leap" }] },
        comboPower: { name: "Lamination", description: "Every 3rd fold in a row is ×5 effort, spread 2–5 (7–10 after resting).", cost: { essence: 1 }, requires: [{ upgrade: "strike.comboChance", level: 2 }, { essenceSeen: true }], every: 3, multiplier: 5, range: [2, 5], focusedRange: [7, 10] },
        fireBreath: { name: "Blowtorch Finish", description: "On the 7th fold, caramelise the dough with a blowtorch for ×30 effort.", cost: { essence: 1 }, requires: [{ upgrade: "strike.comboChance", level: 2 }, { essenceSeen: true }], onHit: 7, multiplier: 30 },
      },
    },

    gather: {
      name: "Sweeping", stat: "Tidiness", icon: "baker-scraper.svg",
      description: "Bench scrapers sweep down the counter and push crumbs home into the Bread Basket.",
      unlock: { cost: { currency: 10, points: 2 } },
      unit: { name: "Bench Scraper", description: "Sweeps the counter and carries crumbs home.", cost: { points: 1 },
              speed: 2.5, capacity: 3, deliverTime: 0.6 },
      upgrades: {
        capacity:  { name: "Wider Scraper", description: "+{value} Dough's worth carried per sweep.", cost: { currency: { offset: 10, base: 21, growth: 1.45 } }, value: 1, repeatable: true },
        speed:     { name: "Quick Wrists", description: "Scrapers move faster (×{next}).", cost: { currency: { base: 120, growth: 2.5 } }, value: 1, max: 2, requires: [{ upgrade: "gather.capacity", level: 1 }] },
        geet:      { name: "Flick It In", description: "+{percent}% chance a scraper flicks its crumbs straight into the basket.", cost: { currency: { base: 1500, growth: 2.5 }, points: 1 }, value: 0.1, max: 10, requires: [{ discipline: "leap" }] },
        breaktime: { name: "Coffee Break", description: "Toggle a break: scrapers crawl at 20% until the next Bake-off, then carry ×2 for the rest of this bakery.", cost: { currency: 9600 }, requires: [{ discipline: "dig" }], toggle: true },
        deliveryRush: { name: "Happy Customers", description: "After each delivery a scraper hurries for {time}s.", cost: { currency: 42300, points: 2 }, requires: [{ upgrade: "gather.speed", level: 1 }], time: 2.5 },
        teleport:  { name: "Sleight of Hand", description: "Scrapers whisk crumbs away without crossing the counter ({time}s a trip) and carry +50%. Can be toggled.", cost: { essence: 1 }, requires: [{ essenceSeen: true }], toggle: true, time: 3, capacityBonus: 0.5 },
      },
    },

    hall: {
      name: "Culinary School", icon: "baker-school.svg",
      description: "Enroll to learn the fancy techniques. Grants {housing} Energy.",
      unlock: { cost: { currency: 100 } }, housing: 4,
    },

    ranged: {
      name: "Piping", stat: "Precision", icon: "baker-piping.svg",
      description: "Three piping bags fire dollops at the dough. A bag filler keeps them topped up.",
      unlock: { cost: { currency: 200, points: 4 }, requires: [{ discipline: "hall" }] },
      behavior: { carveTime: 6, stackSize: 5, fireIntervals: [2, 2.25, 3.5], firstWandHaste: 0.05, stickChance: 0.333, stuckLifetime: 60 },
      ammo: {
        basic: { name: "Buttercream Dollops", description: "{damage} effort, spread {range}. Some stick to the dough.", damage: 3, range: [2, 8] },
        comet: { name: "Rock Candy", description: "{damage} effort, spread {range}. Shatters on impact.", damage: 15, range: [0, 5], cost: { points: 2, essence: 1 } },
        ember: { name: "Cinnamon Fireballs", description: "{damage} effort, spread {range}, and starts the dough toasting.", damage: 12, range: [0, 3], cost: { currency: 650 } },
        frost: { name: "Ice Cream Scoops", description: "{damage} effort, spread {range}. Six scoops chill the dough.", damage: 7, range: [0, 10], cost: { currency: 1370 } },
        star:  { name: "Golden Glaze", description: "No effort. Glazes the dough so the next 5 hits deal ×3.", damage: 0, charges: 5, cost: { essence: 2 } },
      },
    },

    leap: {
      name: "Rolling Pins", stat: "Heft", icon: "baker-pin.svg",
      description: "Drop rolling pins from the ceiling rack. Heavy, but the crumbs don't fly far.",
      unlock: { cost: { currency: 300, points: 3 }, requires: [{ discipline: "hall" }] },
      unit: { name: "Falling Pin", description: "Another pin on the rack. {damage} effort, spread {range}.", cost: { points: 1 }, damage: 6, range: [0, 3], riseTime: 4, fallTime: 0.6 },
      upgrades: {
        timeshift:  { name: "Double Bounce", description: "Pins bounce and hit one more time.", cost: { essence: 1 }, repeatable: true, max: 6 },
        ultraboost: { name: "Marble Pins", description: "×{value} pin effort.", cost: { currency: 150000, points: 5 }, value: 5 },
        concentration: { name: "Pinpoint Drop", description: "+{value} effort per pin you own, but spread shrinks to 0–2.", cost: { currency: 900000, points: 3 }, requires: [{ discipline: "elixir" }], value: 0.2, range: [0, 2] },
        pocketRockets: { name: "Sugar Shards", description: "Each landing also scatters {value} sugar shards for {damage} effort each (ignores Rhythm).", cost: { points: 2, essence: 1 }, requires: [{ discipline: "barrage" }], value: 2, damage: 400, range: [0, 5] },
        weakspots:  { name: "Bubble Busters", description: "Pins can pop Air Bubbles.", cost: { currency: 5000, points: 1 }, requires: [{ upgrade: "insight.discovery", level: 1 }], chance: 0.15 },
      },
    },

    dig: {
      name: "Mixing", stat: "Mixing", icon: "baker-spoon.svg",
      description: "Wooden spoons climb the crumb pile, stir its peak and flick crumbs toward the basket. Grants {housing} Energy.",
      unlock: { cost: { currency: 600, points: 2 }, requires: [{ discipline: "hall" }] }, housing: 3,
      unit: { name: "Wooden Spoon", description: "Stirs the tallest part of the crumb pile.", cost: { points: 1 }, max: 100, digRate: 1.5, throwDistance: 6, climbTime: 3 },
      upgrades: {
        improved: { name: "Stiff Peaks", description: "Spoons stir ×2.", cost: { points: { base: 1, add: 1 } }, max: 4, value: 2 },
        width:    { name: "Bigger Bowl", description: "Spoons stir +2 columns wide (3 → 7).", cost: { currency: { base: 2500, growth: 4 } }, max: 2, value: 2, start: 3 },
        king:     { name: "Head Chef's Toque", description: "A spoon that reaches the peak earns the toque and stirs ×2. Promoted every {time}s, up to ×16.", cost: { essence: 1 }, time: 30, maxCrowns: 4 },
      },
    },

    insight: {
      name: "Tasting", stat: "Palate", icon: "baker-taste.svg",
      description: "Taste the dough, find its Air Bubbles, catch Golden Yeast. Grants {housing} Energy.",
      unlock: { cost: { currency: 480, points: 1 }, requires: [{ discipline: "hall" }] }, housing: 2,
      upgrades: {
        discovery:  { name: "Spot Air Bubbles", description: "An Air Bubble rises every {time}s (max {max}). Pop it for {damage} effort, spread 0–10.", cost: { currency: 500, points: 2 }, time: 120, max: 5, damage: 300, range: [0, 10] },
        frequency:  { name: "Sharp Eye", description: "Bubbles every {time}s. Each pop fills {value} clicks of Rush Hour.", cost: { currency: 7400, points: 2 }, requires: [{ upgrade: "insight.discovery", level: 1 }], time: 90, value: 5 },
        exploit:    { name: "Pop With Gusto", description: "Bubbles deal ×{value} effort.", cost: { currency: 124000, points: 5 }, requires: [{ upgrade: "insight.discovery", level: 1 }], value: 3 },
        nullify:    { name: "Cling Film", description: "Sales stop the dough from swallowing crumbs back; extra sales are banked as a buffer.", cost: { currency: 1740000, essence: 1 }, requires: [{ location: 6 }] },
        agitator:   { name: "Yeast Whisperer", description: "A Bake-off within 5 min of the last one drops extra Golden Yeast (up to +3).", cost: { currency: 2300 }, requires: [{ talent: "agitatedZybe" }], window: 300, max: 3 },
        lantern:    { name: "Butterfly Net", description: "A net floats out to catch Golden Yeast for you.", cost: { currency: 100, points: 1 }, requires: [{ essenceSeen: true }], time: 8 },
        sentry:     { name: "Net Flinger", description: "While idle, the net flings {damage}-effort raisins (ignore Rhythm).", cost: { currency: 2250 }, requires: [{ upgrade: "insight.lantern", level: 1 }], damage: 5, range: [0, 10], interval: 1.5 },
      },
    },

    familiar: {
      name: "Kitchen Mice", stat: "Critters", icon: "baker-mouse.svg",
      description: "Hire mice to grab the peak of the crumb pile. They eat {eat}% of what they carry.",
      unlock: { cost: { currency: 600, points: 2 }, requires: [{ discipline: "leap" }] },
      unit: { name: "Mouse", description: "Grabs the tallest column. Retires at the next Bake-off and leaves a mouseling.",
              cost: { currency: { base: 75, growth: 1.5, perLocation: 4 } }, capacity: 20, eat: 0.6, cycleTime: 10, babyInterval: 3 },
      upgrades: {
        thrusters: { name: "Roller Skates", description: "Mice zoom around much faster.", cost: { currency: 102400 }, value: 2 },
        messy:     { name: "Messy Eaters", description: "Mice knock crumbs toward the basket when they land.", cost: { essence: 1 }, value: 10 },
        schooling: { name: "Mouse Academy", description: "Mouselings nibble more often the longer your folds chain.", cost: { currency: 21708800 } },
      },
    },

    heavy: {
      name: "Appliances", stat: "Gadgets", icon: "baker-mixer.svg",
      description: "Kitchen machines blast the dough. They ignore Rhythm but double in power at every Bake-off.",
      unlock: { cost: { currency: 10000, points: 1 }, requires: [{ discipline: "hall" }] },
      units: {
        rifle:   { name: "Doughnut Cannon", description: "{damage} effort, spread {range}.", cost: { currency: { base: 2500, growth: 4 }, points: 1 }, damage: 5, range: [0, 10], burst: 6, shotInterval: 0.4, reloadTime: 3 },
        gatling: { name: "Sprinkle Gatling", description: "{damage} effort, spread {range}, very fast.", cost: { points: 4, essence: 1 }, damage: 2, range: [0, 5], burst: 30, shotInterval: 0.08, reloadTime: 4 },
      },
      upgrades: {
        hopper:   { name: "Bulk Sprinkles", description: "Gatlings hold ×{value} sprinkles.", cost: { currency: 2300000 }, value: 3 },
        grenades: { name: "Pie Bombs", description: "Machines lob a pie when reloading: {damage} effort, spread {range}.", cost: { currency: 10000, points: 1 }, damage: 80, range: [0, 5] },
        steady:   { name: "Non-Slip Feet", description: "Much less wobble: reloads take half as long.", cost: { currency: 7800000 }, requires: [{ discipline: "elixir" }], value: 0.5 },
      },
    },

    telekinesis: {
      name: "Muscle Memory", stat: "Habit", icon: "baker-hands.svg",
      description: "Your hands start tidying on their own. Each rank sweeps {share}% as much as your scrapers do. Grants {housing} Energy.",
      unlock: { cost: { currency: 64000, points: 1 }, requires: [{ discipline: "hall" }, { essenceSeen: true }] }, housing: 3,
      unit: { name: "Practiced Motion", description: "Tidies crumbs home based on recent sweeping.", cost: { points: 1, essence: 1 }, share: 0.4, window: 60 },
      upgrades: {
        familiarAttune: { name: "Learn From the Mice", description: "Also learns from what mice bring home.", cost: { currency: 115200, points: 1 } },
        earthAttune:    { name: "Learn From the Spoons", description: "Also learns from what spoons flick home.", cost: { currency: 115200, points: 1 } },
      },
    },

    elixir: {
      name: "Café Bar", stat: "Barista", icon: "baker-cup.svg",
      description: "Brew drinks for the regulars. Choose which ones are on the menu.",
      unlock: { cost: { currency: 500000, points: 1, essence: 1 }, requires: [{ discipline: "hall" }, { essenceSeen: true }] },
      behavior: { brewTime: 20, watcherTime: 20, watcherTimeBurning: 2, acidTime: 12, shockwaveGlyphs: 5000 },
      brews: {
        blue:  { name: "Espresso",        description: "A regular hops up to taste-test the dough: +1 spread to everything (max +10)." },
        green: { name: "Sour Starter",    description: "The dough starts fermenting: ×1.5 effort, but spread ×0.6." },
        red:   { name: "Energy Smoothie", description: "A regular stomps the counter; the shockwave knocks up to 5k crumbs toward the basket." },
      },
      upgrades: {
        fertile:   { name: "Double Shot", description: "Drinks brew twice as fast.", cost: { essence: 1 } },
        gaze:      { name: "Picky Tasters", description: "Taste testers make Air Bubbles rise faster: +40%, up to +120% with 5.", cost: { currency: 1000000, points: 1 } },
        potent:    { name: "Extra Sour", description: "Fermenting deals ×2 instead of ×1.5.", cost: { currency: 1000000, points: 3 } },
        quake:     { name: "Encore Stomp", description: "Smoothie regulars stomp twice; shockwaves gain 40% of the last minute's effort.", cost: { currency: 1000000, points: 8 } },
      },
    },

    barrage: {
      name: "Sprinkle Cannon", stat: "Spectacle", icon: "baker-cannon.svg",
      description: "Flicked crumbs fill a hopper. Every {launch} crumbs fire a sprinkle bomb that bursts into {splits} sprinkles.",
      unlock: { cost: { currency: 201113, points: 5 }, requires: [{ discipline: "hall" }, { upgrade: "gather.geet", level: 1 }] },
      behavior: { launchCost: 3200, splits: 16, damage: 400, range: [0, 5], vulnerableHits: 240, vulnerableBurst: 25000, burstRange: [7, 10] },
      upgrades: {
        xStars: { name: "More Bombs", description: "+1 sprinkle bomb per launch.", cost: { currency: { base: 3040000, growth: 5 }, points: 1 }, repeatable: true },
        yStars: { name: "Bursting Bombs", description: "+{value} sprinkles per bomb.", cost: { currency: { base: 1540000, growth: 4 }, points: 1 }, value: 8, repeatable: true },
        veil:   { name: "Crack the Crust", description: "After 240 sprinkle hits the crust cracks open.", cost: { essence: 1 } },
      },
    },

    oath: {
      name: "Hall of Famous Chefs", stat: "Fame", icon: "baker-whisk.svg",
      description: "Take one chef's vow at a time. Energy spent on a broken vow is gone.",
      unlock: { cost: { currency: 1000000 }, requires: [{ discipline: "hall" }, { talent: "newBuilding" }] },
      upgrades: {
        chosen:   { name: "Pull the Golden Whisk", description: "Pull the legendary whisk out of the Mother Dough and open the vows.", cost: { points: 9 }, damage: 50000 },
        reversal: { name: "Vow of Leftovers", description: "50% of the crumbs the dough swallows are tossed back onto the pile.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.5, oath: true },
        fury:     { name: "Vow of the Rush", description: "Each full Rush Hour, the whisk deals 3% of the last minute's effort. Rush Hour fills by itself and stays maxed.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.03, oath: true },
        power:    { name: "Vow of Craft", description: "Effort that ignores Rhythm now gets 13% of it.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.13, oath: true },
      },
    },

    finale: {
      name: "The Grand Wedding Cake", icon: "baker-cake.svg",
      description: "In the Great Oven, bake the tiers and serve the cake that ends every bakery's story.",
      unlock: { cost: { currency: 0 }, requires: [{ location: 10 }] },
      upgrades: {
        inscribe: { name: "Bake the Tiers", description: "Ten tiers, each a different recipe.", cost: { currency: 26200000 } },
        cast:     { name: "Serve the Cake", description: "Needs a full crumb pile. Wins the game.", cost: { currency: 262000000, points: 2 }, requires: [{ upgrade: "finale.inscribe", level: 1 }] },
      },
    },
  },

  synergies: {
    gatherToStrike:   { name: "Clean Counter, Fast Hands", description: "10 bench scrapers: kneading cycles twice as fast.",       from: "gather",   count: 10, to: "strike" },
    familiarToStrike: { name: "Mouse Cheer Squad",         description: "10 mice: fists wind up 3 extra times.",                   from: "familiar", count: 10, to: "strike" },
    strikeToDig:      { name: "Strong Arms",               description: "25 fists: spoons stir 20% faster and flick further.",     from: "strike",   count: 25, to: "dig" },
    digToGather:      { name: "Spoon Shortcuts",           description: "5 spoons: scrapers carry +10% per busy spoon.",           from: "dig",      count: 5,  to: "gather" },
    mindToGather:     { name: "No-Look Toss",              description: "1 practiced motion: scrapers drop crumbs in instantly.", from: "telekinesis", count: 1, to: "gather" },
    gatherToMind:     { name: "Habit of Tidiness",         description: "20 scrapers: practiced motions sweep 80% instead of 40%.", from: "gather", count: 20, to: "telekinesis" },
    familiarToMind:   { name: "Copy the Mice",             description: "10 mice (this bakery): the mouse share doubles.",          from: "familiar", count: 10, to: "telekinesis" },
    digToMind:        { name: "Stirring Habit",            description: "15 spoons: the spoon share doubles.",                      from: "dig",      count: 15, to: "telekinesis" },
    mindToLeap:       { name: "Second Nature",             description: "3 practiced motions: +2 Double Bounces.",                  from: "telekinesis", count: 3, to: "leap" },
    digToLeap:        { name: "Spoon Catapults",           description: "8 spoons: 5% chance sugar shards also fly from every spoon.", from: "dig",  count: 8,  to: "leap" },
  },

  talents: {
    motivation:        { group: 0, name: "Pep Talk",           description: "While scrapers are past halfway, kneading deals ×2, +5% fold chance, and counts as rested." },
    hikingBuddy:       { group: 0, name: "Two Spoons",         description: "Every spoon brings a teaspoon that stirs at half strength." },
    runnerBackstop:    { group: 0, name: "Tidy Up",            description: "If Sales are under 50% of Effort, scrapers carry +20." },
    extraHousing:      { group: 0, name: "Bottomless Mug",     description: "Every 7th Morning Coffee is free." },
    batheInFire:       { group: 0, name: "Hot Pins",           description: "Pins swing back up much faster after hitting toasting dough." },

    strengthInNumbers: { group: 1, name: "Busy Kitchen",       description: "+0.1 Rhythm per 4 Energy spent. +1 Energy every 10 minutes. Coffee refills itself.", free: true },
    popcorn:           { group: 1, name: "Popcorn",            description: "Toasting makes crumbs pop far: spread 8–9." },
    bulletBreath:      { group: 1, name: "Sprinkle Torch",     description: "Blowtorch Finish sprays sprinkles instead." },
    superhot:          { group: 1, name: "Broil Setting",      description: "Toasting deals ×2.5 and ticks 6× faster." },
    timeshiftDelivery: { group: 1, name: "Rushed Orders",      description: "Each Double Bounce pushes scrapers and the bag filler 0.5s ahead." },
    explosiveExposition:{group: 1, name: "Pie in the Face",    description: "Pie hits bring the next Air Bubble 3s closer. Up to 1000 bubbles." },

    inspiration:       { group: 2, name: "Teamwork",           description: "Unlocks Synergies between disciplines.", free: true },
    gatlingBalloon:    { group: 2, name: "Raisin Rapid-Fire",  description: "The net flinger fires like a sprinkle gatling." },
    theFlow:           { group: 2, name: "In the Zone",        description: "After resting, every fold in a row gets +3 effort." },
    biggerPile:        { group: 2, name: "Bigger Counter",     description: "Start with +5 Energy. The dough swallows 20% slower. The pile grows twice as tall before a Bake-off." },
    higherThePile:     { group: 2, name: "High-Altitude Stirring", description: "Spoons flick twice as far when the pile is 70% full." },
    notes:             { group: 2, name: "Customer Reviews",   description: "While taste testers are on the dough, +2.0 Rhythm." },

    prestigeExpedience:{ group: 3, name: "Old Habits",         description: "Start with 1 Energy per Secret Recipe used. Clicks ×2, holding ×2 faster, and sweeping by hand works anywhere.", free: true },
    futureToTheBack:   { group: 3, name: "Frosting Ammo",      description: "Gatling sprinkles become buttercream; doughnut cannons fire cinnamon or ice cream." },
    projectConstellation:{group:3, name: "Grand Finale Show",  description: "Sprinkle bombs wait and all burst together every 20s, pop Air Bubbles, spread 3–7." },
    supershatter:      { group: 3, name: "Flash Freeze",       description: "Chilling lasts 25s and stores nothing, but cracking it deals 550 pure effort at spread 4–8." },
    returnToSender:    { group: 3, name: "Lick the Spoon",     description: "Taste testers scrape 1 in 3 stuck dollops back into your piping bags." },
    descentOfTheKing:  { group: 3, name: "Chef's Retirement",  description: "When the head chef spoon steps down, +8 Rhythm for 3 minutes." },

    zybeMastery:       { group: 4, name: "Yeast Whisperer",    description: "Start each bakery with one Golden Yeast floating. Spending yeast also pours a Morning Coffee." , free: true },
    rocketGatler:      { group: 4, name: "Sugar Rush",         description: "Gatling sprinkles have a 10% chance to become sugar shards." },
    frostfire:         { group: 4, name: "Baked Alaska",       description: "Toasting and chilling can happen at once." },
    infiniteReverberation:{group:4,name: "Rattling Shelves",   description: "Stomp shockwaves don't weaken as they travel." },
    deals:             { group: 4, name: "Buy One Get One",    description: "Every dollop fires a twin. Learning a new piping filling grants 3 Energy." },
    reclamationMitigation:{group:4,name:"Edge Nibbles",        description: "The dough swallows crumbs from right next to it instead of the peak." },

    newBuilding:       { group: 5, name: "Famous Name",        description: "Opens the Hall of Famous Chefs.", free: true },
    comboPower:        { group: 5, name: "Power Folds",        description: "+1% fold chance per wind-up." },
    arrowsLastHurrah:  { group: 5, name: "Dollop Drop",        description: "Stuck dollops burst for 120 effort (spread 7–10) when they slide off. Only 1 in 20 stick." },
    dontEatThat:       { group: 5, name: "Don't Eat That!",    description: "Practiced motions also learn from what the mice eat." },
    droneTarget:       { group: 5, name: "Mouse Map",          description: "Mice also raid the near and far ends of the pile." },
    vulnerabilityEmpowerment:{group:5,name:"Soft Center",      description: "Cracked crust doubles effort and spits back every crumb swallowed in the last 10s." },

    multiplierGrowth:  { group: 6, name: "Slow Rise",          description: "+0.1 Rhythm every 6 minutes, up to +3.0.", free: true },
    pocketRocketTimeshift:{group:6,name:"Bouncing Shards",     description: "Sugar shards repeat with Double Bounces; +1 shard per bounce." },
    agitatedZybe:      { group: 6, name: "Restless Yeast",     description: "Unlocks the Yeast Whisperer. The butterfly net moves twice as fast." },
    gnorpcaliburUnleashed:{group:6,name:"Hall of Fame",        description: "All vows can be taken at once." },
    modernWarfare:     { group: 6, name: "Pie Artillery",      description: "With Pie Bombs, doughnut cannons fire pies instead." },
    droneCapacity:     { group: 6, name: "Chubby Mice",        description: "Mice carry ×2 and leave 2 mouselings, but scurry 50% slower." },
  },

  statuses: {
    burn:       { name: "Toasting",      icon: "baker-toast.svg",  description: "Takes effort over time." },
    freeze:     { name: "Chilled",       icon: "baker-chill.svg",  description: "Stores effort and cracks for ×2." },
    acid:       { name: "Fermenting",    icon: "baker-ferment.svg",description: "×1.5 effort, spread ×0.6." },
    watchers:   { name: "Taste Testers", icon: "baker-tester.svg", description: "+1 spread per tester." },
    vulnerable: { name: "Crust Cracked", icon: "baker-crack.svg",  description: "+2 spread; crumbs past 10 land in the basket." },
    empower:    { name: "Glazed",        icon: "baker-yeast.svg",  description: "Next hits deal ×3." },
  },

  achievements: {
    firstPoint:     { name: "First Sip",              description: "Spend your first Energy.",                         when: "firstPoint" },
    firstCollapse:  { name: "It's Rising!",           description: "Win your first Bake-off.",                         when: "firstCompression" },
    firstRebirth:   { name: "Grand Opening",          description: "Open a new bakery for the first time.",            when: "firstRebirth" },
    tenEpiphanies:  { name: "Recipe Collector",       description: "Open a new bakery holding 10 Secret Recipes.",     when: "tenTalentPoints" },
    killImp:        { name: "Shoo!",                  description: "Shoo a mouse away early by clicking it.",          when: "killFamiliar" },
    earthTop:       { name: "Spoon-Fed",              description: "Have spoons be your best source of Sales.",         when: "digTopCollector" },
    burningMeteors: { name: "Toasty Pins",            description: "Have 10 pins hit toasting dough at once.",         when: "tenBurningMeteors" },
    staff:          { name: "The Golden Whisk!",      description: "Pull the Golden Whisk from the Mother Dough.",     when: "chosen" },
    surge:          { name: "Dinner Rush",            description: "Reach maximum Rush Hour.",                         when: "maxMomentum" },
    hoarder:        { name: "Saving It for Later",    description: "Hold 3 unspent Golden Yeast.",                     when: "threeEssence" },
    speed:          { name: "Express Bake",           description: "Win a Bake-off within 5 minutes of your first click.", when: "fastCompression" },
    finale:         { name: "Let Them Eat Cake",      description: "Serve the Grand Wedding Cake.",                    when: "win" },
    sneaky:         { name: "Five-Second Rule",       description: "Sweep crumbs by hand before learning anything.",   when: "handCollectEarly" },
    hundredBolts:   { name: "Knead for Speed",        description: "Have 100 fists of dough.",                          when: "hundredStrike" },
    retro:          { name: "Dessert Warfare",        description: "Have a doughnut cannon fire pies loaded with frosting.", when: "grenadeCharms" },
    catcher:        { name: "Yeast Feast",            description: "Collect 20 Golden Yeast in one bakery.",           when: "twentyEssence" },
    y2k:            { name: "Mass Retirement",        description: "Have 20 mice retire at once.",                    when: "twentyFamiliarsDie" },
    millionaire:    { name: "Rolling in Dough",       description: "Earn 1,000,000 Dough in total.",                   when: { stat: "totalCollected", atLeast: 1e6 } },
  },

  text: {
    hint: "Click {target} to knead off {fragment}.\nClick the {pile} to sweep them into your {reserve}.",
    learn: "Learn", buy: "Buy", owned: "Ranks", level: "Lv", max: "Max", toggleOn: "On", toggleOff: "Off",
    locked: "Locked", requires: "Needs", perSecond: "/s", perMinute: "/min",
    tabs: { disciplines: "Kitchen", character: "Baker", talents: "Recipe Box", achievements: "Ribbons", stats: "Order Book", settings: "Settings" },
    holdToRebirth: "Hold to Open a New Bakery",
    rebirthHint: "Open a new bakery to keep your {tp} and use them. Everything else starts fresh from scratch.",
    pendingTp: "{n} waiting",
    tpProgress: "Next at {rate}/s for a full minute",
    travelled: "The crumb pile bakes solid. You move up to {location}.",
    essenceDropped: "A pinch of {essence} floats free. Catch it!",
    offlineTitle: "While you were out",
    offlineBody: "{time} passed. The bakery earned {amount} {currency}.",
    loadTheme: "Load theme file", editConfig: "Edit recipe (config)", resetTheme: "Back to built-in theme",
    themeHelp: "Load a config.js, config.json, or a .zip holding a config plus images. Saved in this browser.",
    importImages: "Import images (folder)",
    importHelp: "Pick a folder of images. Files are matched by name to the image slots below (baker-knead.png replaces baker-knead.svg). Saved in this browser.",
    clearImages: "Forget imported images",
    exportSave: "Copy save", importSave: "Load save", wipe: "Wipe everything", wipeConfirm: "Hold to wipe",
    damageBySource: "Effort by source (last minute)", collectionBySource: "Sales by source (last minute)",
    sourceNames: { click: "Your hands", status: "Oven effects", oath: "Golden Whisk" },
    ui: {
      ammoHeading: "Fillings", loaded: "In the bag", load: "Fill",
      brewsHeading: "Menu", silo: "Hopper", sworn: "Vowed",
      needFullPile: "The crumb pile must be full.",
      autoPrefix: "Auto-",
      base: "Base", crown: "Head Chef",
      stats: "Skills", synergies: "Synergies", active: "Active",
      startingTalents: "Family recipes", alwaysOn: "Always on", equip: "Use", nextLife: "Next bakery ✓", activeLower: "in use",
      nextLifeUses: "next bakery uses", onRebirth: "when you",
      totals: "All-time", compressions: "Bake-offs", clicks: "Kneads", thisLife: "This bakery", totalTime: "Total time", worth: "worth",
      essenceDrop: "some {essence}",
    },
  },
};
