/* ============================================================================
   HEARTH & ALE — an innkeeper theme for the Apologue engine.
   Tap the Great Keg and tankards come sliding down the bar. Collect them into
   the Till for Coin. When the tankard stack gets too high, it's Last Orders:
   you close up and take over a grander inn down the road.
   ========================================================================== */

window.GAME_CONFIG = {

  game: {
    title: "Hearth & Ale",
    tagline: "One innkeeper. One keg. Infinite thirst.",
    saveKey: "hearth-and-ale-v1",
    characterName: "The Innkeeper",
    characterImage: "inn-keeper.svg",
    winTitle: "The Feast of Ages",
    winText: "Kings sit beside farmers, dragons beside dwarves, and every mug is full. Bards will sing about tonight for a thousand years, and they'll all drink at your bar.",
  },

  words: {
    currency:    { name: "Coin",          icon: "inn-coin.svg" },
    fragment:    { name: "Tankards" },
    points:      { name: "Goodwill",      icon: "inn-goodwill.svg" },
    essence:     { name: "Juicy Rumour",  icon: "inn-rumour.svg" },
    target:      { name: "The Great Keg", image: "inn-keg.svg" },
    reserve:     { name: "Till",          image: "inn-till.svg" },
    pile:        "Tankard stack",
    compression: "Last Orders",
    multiplier:  "Cheer",
    momentum:    "Happy Hour",
    level:       "Renown",
    knowledge:   "Reputation",
    talentPoint: { name: "Tall Tale", plural: "Tall Tales", icon: "inn-tale.svg" },
    rebirth:     "Pass On the Inn",
    talentStone: "Storyteller's Chair",
    damage:      "Pouring",
    collection:  "Takings",
    range:       "Slide",
    weakspot:    "Big Order",
  },

  theme: {
    fonts: {
      googleFontsUrl: "https://fonts.googleapis.com/css2?family=Pirata+One&family=Lora:wght@400;600;700&display=swap",
      heading: "'Pirata One', Georgia, serif",
      body: "'Lora', Georgia, serif",
    },
    colors: {
      bg:      "#1b120a",   // smoky beams
      panel:   "#2a1c10",   // dark oak
      panel2:  "#3a2716",
      line:    "#5c3f24",
      ink:     "#f5e6c8",   // parchment
      muted:   "#c4a57c",
      accent:  "#e9a43b",   // amber ale
      accent2: "#8fd0a6",   // bottle glass
      good:    "#9fdc7a",
      bad:     "#e2553f",
      ground:  "#3b2413",   // the bar top
      groundInk: "#e9a43b",
    },
    sourceColors: {
      click: "#f5e6c8", strike: "#e9a43b", ranged: "#d9d9d9", leap: "#a0703c", heavy: "#c9b48a",
      familiar: "#7fb3e0", insight: "#9fdc7a", barrage: "#ff7a45", elixir: "#c07ad6",
      oath: "#ffd36b", status: "#ff7a45", gather: "#e8c98f", dig: "#b98c5a", telekinesis: "#b8e6ff",
    },
    customCSS: `
      .brand h1 { font-size: 26px; letter-spacing: .02em; }
      details.disc > summary b { font-size: 20px; font-weight: 400; }
      .sub { font-size: 16px; font-weight: 400; }
      #hud { border-bottom: 3px double #5c3f24; }
      .disc { border-radius: 6px; }
    `,
  },

  /* Ten inns along the road. glyphColor = the colour of what's in the tankards there. */
  locations: [
    { name: "Roadside Shack",        description: "One barrel, two stools, and a sign you painted yourself.", sky: ["#2b2018", "#120c07"], glyphColor: "#e9b44c", image: "" },
    { name: "The Crooked Lantern",   description: "The floor slopes, the regulars don't mind.",               sky: ["#33241a", "#140d08"], glyphColor: "#d98e2b", image: "" },
    { name: "Market Town Inn",       description: "Farmers by day, card sharps by night.",                    sky: ["#2a2a1c", "#10100a"], glyphColor: "#f2d06b", image: "" },
    { name: "Riverside Tavern",      description: "The barges stop here whether they mean to or not.",        sky: ["#1c2a2e", "#0a1012"], glyphColor: "#a5683a", image: "" },
    { name: "Mountain Lodge",        description: "Snow at the door, a fire that never goes out.",            sky: ["#2a2e38", "#0e1016"], glyphColor: "#5a2e1a", image: "" },
    { name: "Harbour Alehouse",      description: "Sailors, smugglers, and one very loud parrot.",            sky: ["#182838", "#080e16"], glyphColor: "#c8e06b", image: "" },
    { name: "The Royal Coaching Inn",description: "Eight horses out front, nobility in the back room.",       sky: ["#381c2a", "#140810"], glyphColor: "#b02a3a", image: "" },
    { name: "Treetop Elf Hall",      description: "The mead tastes like moonlight. Nobody knows how.",        sky: ["#1c3420", "#08140a"], glyphColor: "#c9f2a0", image: "" },
    { name: "Sky Harbour Hostel",    description: "Airships dock at the windows. Mind the gap.",              sky: ["#24304a", "#0a0e1c"], glyphColor: "#a0d8ff", image: "" },
    { name: "The Last Hearth",       description: "The inn at the end of every road. Everyone ends up here eventually.", sky: ["#3a2410", "#140a04"], glyphColor: "rainbow", image: "" },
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
      name: "Till", icon: "inn-till.svg",
      description: "Tankards that reach the till are paid for in Coin. Spruce up a room to earn Goodwill.",
      upgrades: {
        capacity: { name: "Spruce Up a Room", description: "+{value} Goodwill. Fresh linen, a new candle, a bed that doesn't creak.", icon: "inn-room.svg",
                    cost: { currency: { offset: 4, base: 8, growth: 1.5 } }, value: 2, repeatable: true },
        extraCapacity: { name: "Loyal Regulars", description: "Every 3rd room is spruced up for free (counts the ones you've done).",
                    cost: { currency: 256000, points: 9, essence: 1 }, requires: [{ upgrade: "reserve.capacity", level: 20 }], every: 3 },
      },
    },

    strike: {
      name: "Tapping", stat: "Brawn", icon: "inn-mallet.svg",
      description: "Hammer the tap on the Great Keg. Every rank adds another swing of the mallet.",
      unlock: { cost: { currency: 10, points: 2 } },
      unit: { name: "Mallet Swing", description: "Another swing at the tap. {damage} pouring, slide {range}.",
              cost: { points: 1 }, damage: 1, range: [0, 5], approachTime: 1.4, returnTime: 2.0, chargeTime: 0.35, meditateTime: 4, comboHitTime: 0.25 },
      upgrades: {
        warmup:     { name: "Spit and Grip", description: "Wind up once more before each swing: +{value} pouring per wind-up.", cost: { currency: { base: 15, growth: 1.75 } }, value: 1, max: 10 },
        meditation: { name: "Let the Head Settle", description: "Wait {time}s for the foam to settle; tankards slide +{value} further. Can be toggled.", cost: { currency: 12 }, value: 5, toggle: true },
        comboChance:{ name: "Another Round", description: "+{percent}% chance someone shouts for another round (max 80%).", cost: { currency: { base: 250, growth: 3 } }, value: 0.2, max: 4, requires: [{ discipline: "leap" }] },
        comboPower: { name: "Three-Mug Carry", description: "Every 3rd round in a row pours ×5, slide 2–5 (7–10 after settling).", cost: { essence: 1 }, requires: [{ upgrade: "strike.comboChance", level: 2 }, { essenceSeen: true }], every: 3, multiplier: 5, range: [2, 5], focusedRange: [7, 10] },
        fireBreath: { name: "Flaming Punch", description: "On the 7th round, light the house punch for ×30 pouring and set the keg ablaze.", cost: { essence: 1 }, requires: [{ upgrade: "strike.comboChance", level: 2 }, { essenceSeen: true }], onHit: 7, multiplier: 30 },
      },
    },

    gather: {
      name: "Clearing Tables", stat: "Hustle", icon: "inn-tray.svg",
      description: "Trays work their way down the bar, stacking up tankards and carrying them back to the till.",
      unlock: { cost: { currency: 10, points: 2 } },
      unit: { name: "Serving Tray", description: "Walks the bar and carries tankards back.", cost: { points: 1 },
              speed: 2.5, capacity: 3, deliverTime: 0.6 },
      upgrades: {
        capacity:  { name: "Bigger Tray", description: "+{value} Coin's worth carried per trip.", cost: { currency: { offset: 10, base: 21, growth: 1.45 } }, value: 1, repeatable: true },
        speed:     { name: "Quick Feet", description: "Trays move faster (×{next}).", cost: { currency: { base: 120, growth: 2.5 } }, value: 1, max: 2, requires: [{ upgrade: "gather.capacity", level: 1 }] },
        geet:      { name: "Slide It Down the Bar", description: "+{percent}% chance a tray slides its load straight into the till.", cost: { currency: { base: 1500, growth: 2.5 }, points: 1 }, value: 0.1, max: 10, requires: [{ discipline: "leap" }] },
        breaktime: { name: "Staff Supper", description: "Toggle a break: trays crawl at 20% until Last Orders, then carry ×2 for the rest of this inn.", cost: { currency: 9600 }, requires: [{ discipline: "dig" }], toggle: true },
        deliveryRush: { name: "Generous Tips", description: "After each delivery, a tray hurries for {time}s.", cost: { currency: 42300, points: 2 }, requires: [{ upgrade: "gather.speed", level: 1 }], time: 2.5 },
        teleport:  { name: "Back Passage", description: "Trays cut through the cellar ({time}s a trip) and carry +50%. Can be toggled.", cost: { essence: 1 }, requires: [{ essenceSeen: true }], toggle: true, time: 3, capacityBonus: 0.5 },
      },
    },

    hall: {
      name: "Innkeepers' Guild", icon: "inn-guild.svg",
      description: "Pay your dues and learn the old trade secrets. Grants {housing} Goodwill.",
      unlock: { cost: { currency: 100 } }, housing: 4,
    },

    ranged: {
      name: "Darts", stat: "Aim", icon: "inn-darts.svg",
      description: "Three regulars at the oche throw darts at the keg's bung. The fletcher keeps them stocked.",
      unlock: { cost: { currency: 200, points: 4 }, requires: [{ discipline: "hall" }] },
      behavior: { carveTime: 6, stackSize: 5, fireIntervals: [2, 2.25, 3.5], firstWandHaste: 0.05, stickChance: 0.333, stuckLifetime: 60 },
      ammo: {
        basic: { name: "Brass Darts", description: "{damage} pouring, slide {range}. Some stick in the keg.", damage: 3, range: [2, 8] },
        comet: { name: "Champagne Corks", description: "{damage} pouring, slide {range}. Pop!", damage: 15, range: [0, 5], cost: { points: 2, essence: 1 } },
        ember: { name: "Flaming Darts", description: "{damage} pouring, slide {range}, and sets the keg alight.", damage: 12, range: [0, 3], cost: { currency: 650 } },
        frost: { name: "Snowballs", description: "{damage} pouring, slide {range}. Six frost the keg over.", damage: 7, range: [0, 10], cost: { currency: 1370 } },
        star:  { name: "Lucky Dart", description: "No pouring. Blesses the keg: the next 5 pours count ×3.", damage: 0, charges: 5, cost: { essence: 2 } },
      },
    },

    leap: {
      name: "Barrel Drops", stat: "Heave", icon: "inn-barrel.svg",
      description: "Roll barrels off the loft onto the keg. Heavy, but the tankards don't slide far.",
      unlock: { cost: { currency: 300, points: 3 }, requires: [{ discipline: "hall" }] },
      unit: { name: "Loft Barrel", description: "Another barrel up in the loft. {damage} pouring, slide {range}.", cost: { points: 1 }, damage: 6, range: [0, 3], riseTime: 4, fallTime: 0.6 },
      upgrades: {
        timeshift:  { name: "Bounce", description: "Barrels bounce and land once more.", cost: { essence: 1 }, repeatable: true, max: 6 },
        ultraboost: { name: "Iron Hoops", description: "×{value} barrel pouring.", cost: { currency: 150000, points: 5 }, value: 5 },
        concentration: { name: "Dead Drop", description: "+{value} pouring per barrel you own, but slide shrinks to 0–2.", cost: { currency: 900000, points: 3 }, requires: [{ discipline: "elixir" }], value: 0.2, range: [0, 2] },
        pocketRockets: { name: "Flying Staves", description: "Each landing splinters into {value} staves for {damage} pouring each (ignores Cheer).", cost: { points: 2, essence: 1 }, requires: [{ discipline: "barrage" }], value: 2, damage: 400, range: [0, 5] },
        weakspots:  { name: "Hit the Big Spender", description: "Barrels can land on Big Orders.", cost: { currency: 5000, points: 1 }, requires: [{ upgrade: "insight.discovery", level: 1 }], chance: 0.15 },
      },
    },

    dig: {
      name: "Pot Boys", stat: "Order", icon: "inn-potboy.svg",
      description: "Pot boys clamber up the tankard stack, take from the top, and toss mugs toward the till. Grants {housing} Goodwill.",
      unlock: { cost: { currency: 600, points: 2 }, requires: [{ discipline: "hall" }] }, housing: 3,
      unit: { name: "Pot Boy", description: "Unstacks the tallest pile of tankards.", cost: { points: 1 }, max: 100, digRate: 1.5, throwDistance: 6, climbTime: 3 },
      upgrades: {
        improved: { name: "Both Hands", description: "Pot boys unstack ×2.", cost: { points: { base: 1, add: 1 } }, max: 4, value: 2 },
        width:    { name: "Long Arms", description: "Pot boys reach +2 columns (3 → 7).", cost: { currency: { base: 2500, growth: 4 } }, max: 2, value: 2, start: 3 },
        king:     { name: "Head Pot Boy", description: "A pot boy who reaches the top gets the head's cap and works ×2. Promoted every {time}s, up to ×16.", cost: { essence: 1 }, time: 30, maxCrowns: 4 },
      },
    },

    insight: {
      name: "Gossip", stat: "Ears", icon: "inn-ear.svg",
      description: "Keep an ear on the room: spot Big Orders, pick up Juicy Rumours. Grants {housing} Goodwill.",
      unlock: { cost: { currency: 480, points: 1 }, requires: [{ discipline: "hall" }] }, housing: 2,
      upgrades: {
        discovery:  { name: "Spot a Big Spender", description: "A Big Order comes in every {time}s (max {max}). Fill it for {damage} pouring, slide 0–10.", cost: { currency: 500, points: 2 }, time: 120, max: 5, damage: 300, range: [0, 10] },
        frequency:  { name: "Good Memory", description: "Big Orders every {time}s. Each fills {value} clicks of Happy Hour.", cost: { currency: 7400, points: 2 }, requires: [{ upgrade: "insight.discovery", level: 1 }], time: 90, value: 5 },
        exploit:    { name: "Upsell", description: "Big Orders pour ×{value}.", cost: { currency: 124000, points: 5 }, requires: [{ upgrade: "insight.discovery", level: 1 }], value: 3 },
        nullify:    { name: "The Tab Book", description: "Takings stop the keg drinking its own stock back; extra takings are banked as a buffer.", cost: { currency: 1740000, essence: 1 }, requires: [{ location: 6 }] },
        agitator:   { name: "Rumour Mill", description: "Last Orders within 5 min of the last drops extra Juicy Rumours (up to +3).", cost: { currency: 2300 }, requires: [{ talent: "agitatedZybe" }], window: 300, max: 3 },
        lantern:    { name: "The Tavern Cat", description: "The cat slinks off and brings rumours back to you.", cost: { currency: 100, points: 1 }, requires: [{ essenceSeen: true }], time: 8 },
        sentry:     { name: "Cat Pounce", description: "While idle, the cat pounces on the keg for {damage} pouring (ignores Cheer).", cost: { currency: 2250 }, requires: [{ upgrade: "insight.lantern", level: 1 }], damage: 5, range: [0, 10], interval: 1.5 },
      },
    },

    familiar: {
      name: "Adventurers", stat: "Patronage", icon: "inn-adventurer.svg",
      description: "Thirsty adventurers grab the tallest stack of tankards and bring them back — after drinking {eat}% of them.",
      unlock: { cost: { currency: 600, points: 2 }, requires: [{ discipline: "leap" }] },
      unit: { name: "Thirsty Adventurer", description: "Grabs the tallest column. Leaves on a quest at Last Orders and sends a squire in their place.",
              cost: { currency: { base: 75, growth: 1.5, perLocation: 4 } }, capacity: 20, eat: 0.6, cycleTime: 10, babyInterval: 3 },
      upgrades: {
        thrusters: { name: "Stabled Horses", description: "Adventurers get around much faster.", cost: { currency: 102400 }, value: 2 },
        messy:     { name: "Bar Brawls", description: "Adventurers knock tankards toward the till when they barge in.", cost: { essence: 1 }, value: 10 },
        schooling: { name: "The Quest Board", description: "Squires help more often the longer your rounds go on.", cost: { currency: 21708800 } },
      },
    },

    heavy: {
      name: "Contraptions", stat: "Tinkering", icon: "inn-contraption.svg",
      description: "A dwarf left some contraptions behind. They ignore Cheer but double in power after every Last Orders.",
      unlock: { cost: { currency: 10000, points: 1 }, requires: [{ discipline: "hall" }] },
      units: {
        rifle:   { name: "Ale Cannon", description: "{damage} pouring, slide {range}.", cost: { currency: { base: 2500, growth: 4 }, points: 1 }, damage: 5, range: [0, 10], burst: 6, shotInterval: 0.4, reloadTime: 3 },
        gatling: { name: "Peanut Repeater", description: "{damage} pouring, slide {range}, very fast.", cost: { points: 4, essence: 1 }, damage: 2, range: [0, 5], burst: 30, shotInterval: 0.08, reloadTime: 4 },
      },
      upgrades: {
        hopper:   { name: "Sack of Peanuts", description: "Repeaters hold ×{value} peanuts.", cost: { currency: 2300000 }, value: 3 },
        grenades: { name: "Pickled Egg Lobber", description: "Contraptions lob a pickled egg while reloading: {damage} pouring, slide {range}.", cost: { currency: 10000, points: 1 }, damage: 80, range: [0, 5] },
        steady:   { name: "Bolted to the Floor", description: "No more wobbling: reloads take half as long.", cost: { currency: 7800000 }, requires: [{ discipline: "elixir" }], value: 0.5 },
      },
    },

    telekinesis: {
      name: "Friendly Ghosts", stat: "Haunting", icon: "inn-ghost.svg",
      description: "The inn's old ghosts lend a hand. Each one clears {share}% as much as your trays do. Grants {housing} Goodwill.",
      unlock: { cost: { currency: 64000, points: 1 }, requires: [{ discipline: "hall" }, { essenceSeen: true }] }, housing: 3,
      unit: { name: "Helpful Ghost", description: "Floats tankards back based on recent tray trips.", cost: { points: 1, essence: 1 }, share: 0.4, window: 60 },
      upgrades: {
        familiarAttune: { name: "Haunt the Adventurers", description: "Ghosts also copy what adventurers bring back.", cost: { currency: 115200, points: 1 } },
        earthAttune:    { name: "Haunt the Pot Boys", description: "Ghosts also copy what pot boys toss home.", cost: { currency: 115200, points: 1 } },
      },
    },

    elixir: {
      name: "Brewhouse", stat: "Brewing", icon: "inn-brew.svg",
      description: "Brew specials in the back. Choose which ones are on tap tonight.",
      unlock: { cost: { currency: 500000, points: 1, essence: 1 }, requires: [{ discipline: "hall" }, { essenceSeen: true }] },
      behavior: { brewTime: 20, watcherTime: 20, watcherTimeBurning: 2, acidTime: 12, shockwaveGlyphs: 5000 },
      brews: {
        blue:  { name: "Bilberry Mead",  description: "A bard climbs onto the keg and plays: +1 slide to everything (max +10)." },
        green: { name: "Swamp Ale",      description: "The room gets rowdy: ×1.5 pouring, but slide ×0.6." },
        red:   { name: "Dwarven Stout",  description: "Someone wins an arm-wrestle and slams the table; up to 5k tankards jump toward the till." },
      },
      upgrades: {
        fertile:   { name: "Bigger Copper", description: "Specials brew twice as fast.", cost: { essence: 1 } },
        gaze:      { name: "Rousing Ballads", description: "Bards bring Big Orders in faster: +40%, up to +120% with 5.", cost: { currency: 1000000, points: 1 } },
        potent:    { name: "Extra Swampy", description: "Rowdiness gives ×2 instead of ×1.5.", cost: { currency: 1000000, points: 3 } },
        quake:     { name: "Best of Three", description: "Arm-wrestlers slam twice; the slam gains 40% of the last minute's pouring.", cost: { currency: 1000000, points: 8 } },
      },
    },

    barrage: {
      name: "Yard Catapult", stat: "Engineering", icon: "inn-catapult.svg",
      description: "Slid tankards refill a catapult in the yard. Every {launch} tankards fling a keg that bursts into {splits} bottles.",
      unlock: { cost: { currency: 201113, points: 5 }, requires: [{ discipline: "hall" }, { upgrade: "gather.geet", level: 1 }] },
      behavior: { launchCost: 3200, splits: 16, damage: 400, range: [0, 5], vulnerableHits: 240, vulnerableBurst: 25000, burstRange: [7, 10] },
      upgrades: {
        xStars: { name: "Second Catapult", description: "+1 keg per launch.", cost: { currency: { base: 3040000, growth: 5 }, points: 1 }, repeatable: true },
        yStars: { name: "Bottle Crates", description: "+{value} bottles per keg.", cost: { currency: { base: 1540000, growth: 4 }, points: 1 }, value: 8, repeatable: true },
        veil:   { name: "Bust the Bung", description: "After 240 bottle hits the Great Keg's bung bursts.", cost: { essence: 1 } },
      },
    },

    oath: {
      name: "Hall of Legendary Innkeepers", stat: "Legend", icon: "inn-tap.svg",
      description: "Swear one old innkeepers' vow at a time. Goodwill spent on a broken vow is gone.",
      unlock: { cost: { currency: 1000000 }, requires: [{ discipline: "hall" }, { talent: "newBuilding" }] },
      upgrades: {
        chosen:   { name: "Draw the Golden Tap", description: "Pull the legendary tap from the Great Keg and open the vows.", cost: { points: 9 }, damage: 50000 },
        reversal: { name: "Vow of No Waste", description: "50% of what the keg drinks back goes straight onto the bar again.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.5, oath: true },
        fury:     { name: "Vow of Last Call", description: "Each full Happy Hour, the Golden Tap pours 3% of the last minute's pouring. Happy Hour fills by itself and stays maxed.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.03, oath: true },
        power:    { name: "Vow of the Old Ways", description: "Pouring that ignores Cheer now gets 13% of it.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.13, oath: true },
      },
    },

    finale: {
      name: "The Feast of Ages", icon: "inn-feast.svg",
      description: "At the Last Hearth, lay the greatest table ever set and ring the bell.",
      unlock: { cost: { currency: 0 }, requires: [{ location: 10 }] },
      upgrades: {
        inscribe: { name: "Lay the Long Table", description: "A table long enough for every traveller in the world.", cost: { currency: 26200000 } },
        cast:     { name: "Ring the Dinner Bell", description: "Needs a full tankard stack. Wins the game.", cost: { currency: 262000000, points: 2 }, requires: [{ upgrade: "finale.inscribe", level: 1 }] },
      },
    },
  },

  synergies: {
    gatherToStrike:   { name: "Clean Bar, Fast Tap",   description: "10 trays: tapping cycles twice as fast.",             from: "gather",   count: 10, to: "strike" },
    familiarToStrike: { name: "Drinking Songs",        description: "10 adventurers: swings wind up 3 extra times.",        from: "familiar", count: 10, to: "strike" },
    strikeToDig:      { name: "Shaking Rafters",       description: "25 swings: pot boys work 20% faster and toss further.", from: "strike",  count: 25, to: "dig" },
    digToGather:      { name: "Stacked and Ready",     description: "5 pot boys: trays carry +10% per busy pot boy.",       from: "dig",      count: 5,  to: "gather" },
    mindToGather:     { name: "Ghostly Hands",         description: "1 ghost: trays unload instantly.",                     from: "telekinesis", count: 1, to: "gather" },
    gatherToMind:     { name: "Old Habits Die Hard",   description: "20 trays: ghosts clear 80% instead of 40%.",           from: "gather",   count: 20, to: "telekinesis" },
    familiarToMind:   { name: "Haunted Heroes",        description: "10 adventurers (this inn): adventurer share doubles.", from: "familiar", count: 10, to: "telekinesis" },
    digToMind:        { name: "Clatter in the Night",  description: "15 pot boys: pot-boy share doubles.",                   from: "dig",      count: 15, to: "telekinesis" },
    mindToLeap:       { name: "Poltergeist Push",      description: "3 ghosts: +2 Bounces.",                                from: "telekinesis", count: 3, to: "leap" },
    digToLeap:        { name: "Stave Rain",            description: "8 pot boys: 5% chance flying staves also come off every pot boy.", from: "dig", count: 8, to: "leap" },
  },

  talents: {
    motivation:        { group: 0, name: "Whistle While You Work", description: "While trays are past halfway, tapping pours ×2, +5% round chance, and counts as settled." },
    hikingBuddy:       { group: 0, name: "Kid Brother",          description: "Every pot boy brings a little brother who works at half speed." },
    runnerBackstop:    { group: 0, name: "Clear the Bar",        description: "If takings are under 50% of pouring, trays carry +20." },
    extraHousing:      { group: 0, name: "Spare Blankets",       description: "Every 7th room is spruced up for free." },
    batheInFire:       { group: 0, name: "Hot Hands",            description: "Barrels roll back up much faster after landing on a burning keg." },

    strengthInNumbers: { group: 1, name: "Full House",           description: "+0.1 Cheer per 4 Goodwill spent. +1 Goodwill every 10 minutes. Rooms spruce themselves up.", free: true },
    popcorn:           { group: 1, name: "Fire in the Hole",     description: "A burning keg launches tankards far: slide 8–9." },
    bulletBreath:      { group: 1, name: "Peanut Gallery",       description: "Flaming Punch sprays peanuts instead." },
    superhot:          { group: 1, name: "Dragon's Breath Rum",  description: "Burning pours ×2.5 and ticks 6× faster." },
    timeshiftDelivery: { group: 1, name: "Lost Track of Time",   description: "Each Bounce pushes trays and the fletcher 0.5s ahead." },
    explosiveExposition:{group: 1, name: "Egg on Your Face",     description: "Pickled eggs bring the next Big Order 3s closer. Up to 1000 orders." },

    inspiration:       { group: 2, name: "Good Company",         description: "Unlocks Synergies between staff.", free: true },
    gatlingBalloon:    { group: 2, name: "Feral Cat",            description: "The tavern cat pounces like a peanut repeater." },
    theFlow:           { group: 2, name: "Perfect Pour",         description: "After settling, every round in a row pours +3." },
    biggerPile:        { group: 2, name: "Long Bar",             description: "Start with +5 Goodwill. The keg drinks back 20% slower. The stack grows twice as tall before Last Orders." },
    higherThePile:     { group: 2, name: "Top-Shelf Toss",       description: "Pot boys toss twice as far when the stack is 70% full." },
    notes:             { group: 2, name: "Encore From the Bard", description: "While bards are playing, +2.0 Cheer." },

    prestigeExpedience:{ group: 3, name: "Old Hand",             description: "Start with 1 Goodwill per Tall Tale used. Clicks ×2, holding ×2 faster, and you can clear tankards anywhere.", free: true },
    futureToTheBack:   { group: 3, name: "Dart Ammo",            description: "Peanuts become brass darts; ale cannons fire flaming darts or snowballs." },
    projectConstellation:{group:3, name: "Volley at Dawn",       description: "Catapult kegs wait and all land together every 20s, fill Big Orders, slide 3–7." },
    supershatter:      { group: 3, name: "Deep Freeze",          description: "Frost lasts 25s and stores nothing, but cracking it pours 550 pure at slide 4–8." },
    returnToSender:    { group: 3, name: "Pluck and Return",     description: "Bards pull 1 in 3 stuck darts out and hand them back." },
    descentOfTheKing:  { group: 3, name: "Retirement Party",     description: "When the head pot boy retires, +8 Cheer for 3 minutes." },

    zybeMastery:       { group: 4, name: "Ear to the Ground",    description: "Start each inn with one Juicy Rumour floating. Spending one also spruces up a room.", free: true },
    rocketGatler:      { group: 4, name: "Exploding Peanuts",    description: "Peanuts have a 10% chance to become bottles." },
    frostfire:         { group: 4, name: "Hot Toddy",            description: "The keg can burn and frost over at once." },
    infiniteReverberation:{group:4,name: "Sturdy Tables",        description: "Table slams don't weaken as they travel." },
    deals:             { group: 4, name: "Two for One",          description: "Every dart flies in pairs. Learning a new dart grants 3 Goodwill." },
    reclamationMitigation:{group:4,name:"Drip Tray",             description: "The keg drinks back from right beside it instead of the top of the stack." },

    newBuilding:       { group: 5, name: "Famous Inn",           description: "Opens the Hall of Legendary Innkeepers.", free: true },
    comboPower:        { group: 5, name: "Big Swings",           description: "+1% round chance per wind-up." },
    arrowsLastHurrah:  { group: 5, name: "Darts' Revenge",       description: "Stuck darts burst for 120 pouring (slide 7–10) when they drop out. Only 1 in 20 stick." },
    dontEatThat:       { group: 5, name: "Put It on Their Tab",  description: "Ghosts also copy what adventurers drink." },
    droneTarget:       { group: 5, name: "Treasure Maps",        description: "Adventurers also raid the near and far ends of the bar." },
    vulnerabilityEmpowerment:{group:5,name:"Geyser",             description: "A busted bung pours double and spits back every tankard drunk in the last 10s." },

    multiplierGrowth:  { group: 6, name: "Warming Up the Room",  description: "+0.1 Cheer every 6 minutes, up to +3.0.", free: true },
    pocketRocketTimeshift:{group:6,name:"Splinter Storm",        description: "Flying staves repeat with Bounces; +1 stave per bounce." },
    agitatedZybe:      { group: 6, name: "Loose Lips",           description: "Unlocks the Rumour Mill. The cat runs twice as fast." },
    gnorpcaliburUnleashed:{group:6,name:"Living Legend",         description: "All vows can be sworn at once." },
    modernWarfare:     { group: 6, name: "Egg Artillery",        description: "With the Egg Lobber, ale cannons fire pickled eggs instead." },
    droneCapacity:     { group: 6, name: "Bottomless Adventurers", description: "Adventurers carry ×2 and leave 2 squires, but move 50% slower." },
  },

  statuses: {
    burn:       { name: "Flambéed",     icon: "inn-flame.svg",  description: "Pours over time." },
    freeze:     { name: "Frosted Over", icon: "inn-frost.svg",  description: "Holds the pressure, then bursts for ×2." },
    acid:       { name: "Rowdy",        icon: "inn-rowdy.svg",  description: "×1.5 pouring, slide ×0.6." },
    watchers:   { name: "Bards Playing",icon: "inn-bard.svg",   description: "+1 slide per bard." },
    vulnerable: { name: "Bung Busted",  icon: "inn-bung.svg",   description: "+2 slide; tankards past 10 land in the till." },
    empower:    { name: "Lucky",        icon: "inn-clover.svg", description: "Next pours count ×3." },
  },

  achievements: {
    firstPoint:     { name: "Open for Business",     description: "Spend your first Goodwill.",                        when: "firstPoint" },
    firstCollapse:  { name: "Time, Gentlemen!",      description: "Call your first Last Orders.",                      when: "firstCompression" },
    firstRebirth:   { name: "New Sign Over the Door",description: "Pass on the inn for the first time.",               when: "firstRebirth" },
    tenEpiphanies:  { name: "Spinner of Yarns",      description: "Pass on the inn holding 10 Tall Tales.",            when: "tenTalentPoints" },
    killImp:        { name: "You're Cut Off",        description: "Throw out an adventurer early by clicking them.",   when: "killFamiliar" },
    earthTop:       { name: "Pot Boy of the Month",  description: "Have pot boys be your best source of takings.",     when: "digTopCollector" },
    burningMeteors: { name: "Barrels of Fire",       description: "Have 10 barrels land on a burning keg at once.",    when: "tenBurningMeteors" },
    staff:          { name: "The Golden Tap!",       description: "Draw the Golden Tap from the Great Keg.",          when: "chosen" },
    surge:          { name: "Happiest Hour",         description: "Reach maximum Happy Hour.",                         when: "maxMomentum" },
    hoarder:        { name: "Keeping Secrets",       description: "Hold 3 unspent Juicy Rumours.",                     when: "threeEssence" },
    speed:          { name: "Early Closing",         description: "Call Last Orders within 5 minutes of your first click.", when: "fastCompression" },
    finale:         { name: "The Feast of Ages",     description: "Ring the dinner bell at the Last Hearth.",          when: "win" },
    sneaky:         { name: "Help Yourself",         description: "Clear tankards by hand before learning anything.",  when: "handCollectEarly" },
    hundredBolts:   { name: "Arm Like a Blacksmith", description: "Have 100 mallet swings.",                            when: "hundredStrike" },
    retro:          { name: "Breakfast Is Served",   description: "Have an ale cannon fire flaming pickled eggs.",     when: "grenadeCharms" },
    catcher:        { name: "Town Crier",            description: "Hear 20 Juicy Rumours at one inn.",                 when: "twentyEssence" },
    y2k:            { name: "Grand Quest",           description: "Have 20 adventurers leave on a quest at once.",     when: "twentyFamiliarsDie" },
    millionaire:    { name: "Coin Cellar",           description: "Take 1,000,000 Coin in total.",                     when: { stat: "totalCollected", atLeast: 1e6 } },
  },

  text: {
    hint: "Click {target} to pour {fragment}.\nClick the {pile} to carry them to your {reserve}.",
    learn: "Learn", buy: "Buy", owned: "Ranks", level: "Lv", max: "Max", toggleOn: "On", toggleOff: "Off",
    locked: "Locked", requires: "Needs", perSecond: "/s", perMinute: "/min",
    tabs: { disciplines: "The Inn", character: "Innkeeper", talents: "Storyteller's Chair", achievements: "Trophies", stats: "Ledger", settings: "Settings" },
    holdToRebirth: "Hold to Pass On the Inn",
    rebirthHint: "Pass on the inn to keep your {tp} and use them. Everything else starts again with an empty barrel.",
    pendingTp: "{n} waiting",
    tpProgress: "Next at {rate}/s for a full minute",
    travelled: "Last orders! You lock up and take over {location}.",
    essenceDropped: "A {essence} floats across the room. Catch it!",
    offlineTitle: "While you were asleep upstairs",
    offlineBody: "{time} passed. The night staff took {amount} {currency}.",
    loadTheme: "Load theme file", editConfig: "Edit the house rules (config)", resetTheme: "Back to built-in theme",
    themeHelp: "Load a config.js, config.json, or a .zip holding a config plus images. Saved in this browser.",
    importImages: "Import images (folder)",
    importHelp: "Pick a folder of images. Files are matched by name to the image slots below (inn-keg.png replaces inn-keg.svg). Saved in this browser.",
    clearImages: "Forget imported images",
    exportSave: "Copy save", importSave: "Load save", wipe: "Wipe everything", wipeConfirm: "Hold to wipe",
    damageBySource: "Pouring by source (last minute)", collectionBySource: "Takings by source (last minute)",
    sourceNames: { click: "Your own hands", status: "Keg troubles", oath: "Golden Tap" },
    ui: {
      ammoHeading: "Darts", loaded: "In hand", load: "Use",
      brewsHeading: "On tap tonight", silo: "Catapult", sworn: "Sworn",
      needFullPile: "The tankard stack must be full.",
      autoPrefix: "Auto: ",
      base: "House", crown: "Head pot boy",
      stats: "Skills", synergies: "Good company", active: "Active",
      startingTalents: "House traditions", alwaysOn: "Always on", equip: "Tell it", nextLife: "Next inn ✓", activeLower: "told",
      nextLifeUses: "next inn uses", onRebirth: "when you",
      totals: "Since opening", compressions: "Last Orders called", clicks: "Taps", thisLife: "This inn", totalTime: "Time behind the bar", worth: "worth",
      essenceDrop: "a {essence}",
    },
  },
};
