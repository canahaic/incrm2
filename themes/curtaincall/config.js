/* ============================================================================
   CURTAIN CALL — an actor theme for the Apologue engine.
   You perform for the Crowd; they throw roses onto the stage. Gather the roses
   into your Dressing Room trunk to earn Fame. When the rose pile reaches the
   footlights, the house gives a Standing Ovation and you move to a bigger venue.
   ========================================================================== */

window.GAME_CONFIG = {

  game: {
    title: "Curtain Call",
    tagline: "One actor. One audience. Infinite applause.",
    saveKey: "curtain-call-v1",
    characterName: "The Understudy",
    characterImage: "actor-actor.svg",
    winTitle: "Opening night of a lifetime",
    winText: "The curtain rises on your masterpiece. The whole world is in the audience, and for once, nobody checks their phone.",
  },

  words: {
    currency:    { name: "Fame",          icon: "actor-star.svg" },
    fragment:    { name: "Roses" },
    points:      { name: "Confidence",    icon: "actor-mic.svg" },
    essence:     { name: "Lucky Break",   icon: "actor-ticket.svg" },
    target:      { name: "The Crowd",     image: "actor-crowd.svg" },
    reserve:     { name: "Dressing Room", image: "actor-trunk.svg" },
    pile:        "Rose pile",
    compression: "Standing Ovation",
    multiplier:  "Stage Presence",
    momentum:    "Encore",
    level:       "Billing",
    knowledge:   "Nerve",
    talentPoint: { name: "Rave Review", plural: "Rave Reviews", icon: "actor-review.svg" },
    rebirth:     "Reinvent Yourself",
    talentStone: "Scrapbook",
    damage:      "Performance",
    collection:  "Takings",
    range:       "Projection",
    weakspot:    "Big Laugh",
  },

  theme: {
    fonts: {
      googleFontsUrl: "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Work+Sans:wght@400;600;800&display=swap",
      heading: "'Abril Fatface', Georgia, serif",
      body: "'Work Sans', system-ui, sans-serif",
    },
    colors: {
      bg:      "#160a0e",   // darkened house
      panel:   "#2a0f17",   // velvet
      panel2:  "#3b1520",
      line:    "#5e2232",
      ink:     "#fbeede",
      muted:   "#d1a7a0",
      accent:  "#f4c95d",   // gilded proscenium
      accent2: "#ffe9a8",   // spotlight
      good:    "#9be08a",
      bad:     "#ff5a6e",
      ground:  "#4a2c1a",   // stage boards
      groundInk: "#f4c95d",
    },
    sourceColors: {
      click: "#ffffff", strike: "#f4c95d", ranged: "#ff9f43", leap: "#c3b1ff", heavy: "#7fd1ff",
      familiar: "#ff6fae", insight: "#9be08a", barrage: "#ffe066", elixir: "#b5e48c",
      oath: "#ffd700", status: "#ff5a6e", gather: "#ffb3c1", dig: "#ff9ff3", telekinesis: "#a29bfe",
    },
    customCSS: `
      .brand h1 { letter-spacing: .04em; }
      #hud { background: linear-gradient(#3b1520, #2a0f17); border-bottom: 3px solid #f4c95d; }
      #panel { background: #240c13; }
      details.disc > summary b, .sub { letter-spacing: .03em; }
    `,
  },

  /* Ten venues. glyphColor is the colour of the roses thrown there. */
  locations: [
    { name: "Bedroom Mirror",      description: "Your first audience is a hairbrush and your reflection.", sky: ["#3a2a3e", "#1a1020"], glyphColor: "#ff8fa3", image: "" },
    { name: "The School Play",     description: "You're Tree #3. You're the best Tree #3 they've ever seen.", sky: ["#2e3a5c", "#141a2c"], glyphColor: "#ffb3c1", image: "" },
    { name: "Community Theatre",   description: "Folding chairs, a bake sale, and real, live applause.",   sky: ["#4a2a1e", "#1e100a"], glyphColor: "#ff6b6b", image: "" },
    { name: "Fringe Festival",     description: "Forty shows a day. Yours has the line around the block.", sky: ["#2a4a3a", "#0e1e16"], glyphColor: "#ffd166", image: "" },
    { name: "Regional Rep",        description: "A real company. A real dressing room. A real star on the door.", sky: ["#4a1e2e", "#1c0a12"], glyphColor: "#ef476f", image: "" },
    { name: "Touring Company",     description: "A new city every night, the same standing ovation.",     sky: ["#1e2e4a", "#0a1020"], glyphColor: "#c77dff", image: "" },
    { name: "The West End",        description: "The lights of Shaftesbury Avenue spell your name.",       sky: ["#5a1a24", "#200810"], glyphColor: "#ffffff", image: "" },
    { name: "Broadway",            description: "Eight shows a week and the critics can't get enough.",    sky: ["#1a1a40", "#08081a"], glyphColor: "#ffd700", image: "" },
    { name: "Hollywood Soundstage",description: "Lights, camera, and a crowd that never stops cheering.",  sky: ["#3a1a50", "#120620"], glyphColor: "#7fd1ff", image: "" },
    { name: "Awards Night",        description: "The envelope, the gasp, the long walk to the stage.",     sky: ["#4a3a10", "#1a1204"], glyphColor: "rainbow", image: "" },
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
      name: "Dressing Room", icon: "actor-trunk.svg",
      description: "Roses carried back here become Fame. Warm up your voice to build Confidence.",
      upgrades: {
        capacity: { name: "Vocal Warm-Up", description: "+{value} Confidence. Red leather, yellow leather…", icon: "actor-mic.svg",
                    cost: { currency: { offset: 4, base: 8, growth: 1.5 } }, value: 2, repeatable: true },
        extraCapacity: { name: "Mirror Pep Talk", description: "Every 3rd Vocal Warm-Up is free (counts the ones you've done).",
                    cost: { currency: 256000, points: 9, essence: 1 }, requires: [{ upgrade: "reserve.capacity", level: 20 }], every: 3 },
      },
    },

    strike: {
      name: "Monologues", stat: "Voice", icon: "actor-mask.svg",
      description: "Deliver lines straight to the Crowd. Every rank adds another line to the speech.",
      unlock: { cost: { currency: 10, points: 2 } },
      unit: { name: "Big Line", description: "Another line in the speech. {damage} performance, projection {range}.",
              cost: { points: 1 }, damage: 1, range: [0, 5], approachTime: 1.4, returnTime: 2.0, chargeTime: 0.35, meditateTime: 4, comboHitTime: 0.25 },
      upgrades: {
        warmup:     { name: "Deep Breath", description: "Breathe in once more before each line: +{value} performance per breath.", cost: { currency: { base: 15, growth: 1.75 } }, value: 1, max: 10 },
        meditation: { name: "Dramatic Pause", description: "Hold the silence {time}s first; the roses fly +{value} further. Can be toggled.", cost: { currency: 12 }, value: 5, toggle: true },
        comboChance:{ name: "Callback", description: "+{percent}% chance a line lands and you deliver another (max 80%).", cost: { currency: { base: 250, growth: 3 } }, value: 0.2, max: 4, requires: [{ discipline: "leap" }] },
        comboPower: { name: "Running Gag", description: "Every 3rd line in a row gets ×5 performance, projection 2–5 (7–10 after a pause).", cost: { essence: 1 }, requires: [{ upgrade: "strike.comboChance", level: 2 }, { essenceSeen: true }], every: 3, multiplier: 5, range: [2, 5], focusedRange: [7, 10] },
        fireBreath: { name: "Showstopper", description: "On the 7th line in a row, belt the big number for ×30 performance and set the house on fire.", cost: { essence: 1 }, requires: [{ upgrade: "strike.comboChance", level: 2 }, { essenceSeen: true }], onHit: 7, multiplier: 30 },
      },
    },

    gather: {
      name: "Curtain Bows", stat: "Grace", icon: "actor-bow.svg",
      description: "Bow your way down the stage, scooping roses into your arms and carrying them back to the Dressing Room.",
      unlock: { cost: { currency: 10, points: 2 } },
      unit: { name: "Gracious Bow", description: "Sweeps down the stage and carries roses back.", cost: { points: 1 },
              speed: 2.5, capacity: 3, deliverTime: 0.6 },
      upgrades: {
        capacity:  { name: "Bigger Arms", description: "+{value} Fame's worth of roses per trip.", cost: { currency: { offset: 10, base: 21, growth: 1.45 } }, value: 1, repeatable: true },
        speed:     { name: "Quick Change", description: "Bows move faster (×{next}).", cost: { currency: { base: 120, growth: 2.5 } }, value: 1, max: 2, requires: [{ upgrade: "gather.capacity", level: 1 }] },
        geet:      { name: "Toss to the Wings", description: "+{percent}% chance to toss an armful straight offstage to the Dressing Room.", cost: { currency: { base: 1500, growth: 2.5 }, points: 1 }, value: 0.1, max: 10, requires: [{ discipline: "leap" }] },
        breaktime: { name: "Intermission", description: "Toggle a break: bows slow to 20% until the next Standing Ovation, then carry ×2 for the rest of this career.", cost: { currency: 9600 }, requires: [{ discipline: "dig" }], toggle: true },
        deliveryRush: { name: "Fan Mail", description: "After each trip, a bow hurries for {time}s.", cost: { currency: 42300, points: 2 }, requires: [{ upgrade: "gather.speed", level: 1 }], time: 2.5 },
        teleport:  { name: "Trapdoor Exit", description: "Drop through the trapdoor and pop up by the roses ({time}s a trip), carrying +50%. Can be toggled.", cost: { essence: 1 }, requires: [{ essenceSeen: true }], toggle: true, time: 3, capacityBonus: 0.5 },
      },
    },

    hall: {
      name: "Drama School", icon: "actor-school.svg",
      description: "Get some proper training to open the advanced crafts. Grants {housing} Confidence.",
      unlock: { cost: { currency: 100 } }, housing: 4,
    },

    ranged: {
      name: "Juggling", stat: "Timing", icon: "actor-juggle.svg",
      description: "Three juggling hands lob props at the Crowd. The prop master keeps them supplied.",
      unlock: { cost: { currency: 200, points: 4 }, requires: [{ discipline: "hall" }] },
      behavior: { carveTime: 6, stackSize: 5, fireIntervals: [2, 2.25, 3.5], firstWandHaste: 0.05, stickChance: 0.333, stuckLifetime: 60 },
      ammo: {
        basic: { name: "Juggling Balls", description: "{damage} performance, projection {range}. Some land in the front row and stay there.", damage: 3, range: [2, 8] },
        comet: { name: "Party Poppers", description: "{damage} performance, projection {range}. Pop and gone.", damage: 15, range: [0, 5], cost: { points: 2, essence: 1 } },
        ember: { name: "Flaming Torches", description: "{damage} performance, projection {range}, and gets the Crowd fired up.", damage: 12, range: [0, 3], cost: { currency: 650 } },
        frost: { name: "Stage Snow", description: "{damage} performance, projection {range}. Six flurries leave the Crowd in stunned silence.", damage: 7, range: [0, 10], cost: { currency: 1370 } },
        star:  { name: "Spotlight Cue", description: "No performance. Hits the Crowd with a spotlight: the next 5 moments land ×3.", damage: 0, charges: 5, cost: { essence: 2 } },
      },
    },

    leap: {
      name: "Wire Work", stat: "Daring", icon: "actor-wire.svg",
      description: "Fly in from the rafters on a wire. Spectacular, but the roses don't travel far.",
      unlock: { cost: { currency: 300, points: 3 }, requires: [{ discipline: "hall" }] },
      unit: { name: "Flying Entrance", description: "Another swoop from the rafters. {damage} performance, projection {range}.", cost: { points: 1 }, damage: 6, range: [0, 3], riseTime: 4, fallTime: 0.6 },
      upgrades: {
        timeshift:  { name: "Slow-Mo Replay", description: "Each swoop lands one more time.", cost: { essence: 1 }, repeatable: true, max: 6 },
        ultraboost: { name: "Superhero Landing", description: "×{value} swoop performance.", cost: { currency: 150000, points: 5 }, value: 5 },
        concentration: { name: "Hit Your Mark", description: "+{value} performance per swoop you own, but projection shrinks to 0–2.", cost: { currency: 900000, points: 3 }, requires: [{ discipline: "elixir" }], value: 0.2, range: [0, 2] },
        pocketRockets: { name: "Glitter Bursts", description: "Each landing bursts into {value} glitter bombs for {damage} performance each (ignores Stage Presence).", cost: { points: 2, essence: 1 }, requires: [{ discipline: "barrage" }], value: 2, damage: 400, range: [0, 5] },
        weakspots:  { name: "Land the Joke", description: "Swoops can land Big Laughs.", cost: { currency: 5000, points: 1 }, requires: [{ upgrade: "insight.discovery", level: 1 }], chance: 0.15 },
      },
    },

    dig: {
      name: "Choreography", stat: "Rhythm", icon: "actor-dance.svg",
      description: "Dance numbers high-kick the top of the rose pile toward the wings. Grants {housing} Confidence.",
      unlock: { cost: { currency: 600, points: 2 }, requires: [{ discipline: "hall" }] }, housing: 3,
      unit: { name: "Dance Number", description: "Kicks roses off the tallest part of the pile.", cost: { points: 1 }, max: 100, digRate: 1.5, throwDistance: 6, climbTime: 3 },
      upgrades: {
        improved: { name: "Tap Shoes", description: "Dances kick ×2.", cost: { points: { base: 1, add: 1 } }, max: 4, value: 2 },
        width:    { name: "Chorus Line", description: "Dances cover +2 columns (3 → 7).", cost: { currency: { base: 2500, growth: 4 } }, max: 2, value: 2, start: 3 },
        king:     { name: "Prima Ballerina", description: "A dance that reaches the peak takes centre stage and kicks ×2. Bigger every {time}s, up to ×16.", cost: { essence: 1 }, time: 30, maxCrowns: 4 },
      },
    },

    insight: {
      name: "Reading the Room", stat: "Instinct", icon: "actor-eye.svg",
      description: "Watch the Crowd for Big Laughs and catch your Lucky Breaks. Grants {housing} Confidence.",
      unlock: { cost: { currency: 480, points: 1 }, requires: [{ discipline: "hall" }] }, housing: 2,
      upgrades: {
        discovery:  { name: "Spot the Laugh", description: "A Big Laugh builds every {time}s (max {max}). Land it for {damage} performance, projection 0–10.", cost: { currency: 500, points: 2 }, time: 120, max: 5, damage: 300, range: [0, 10] },
        frequency:  { name: "Comic Timing", description: "Laughs every {time}s. Each one fills {value} clicks of Encore.", cost: { currency: 7400, points: 2 }, requires: [{ upgrade: "insight.discovery", level: 1 }], time: 90, value: 5 },
        exploit:    { name: "Milk It", description: "Big Laughs land ×{value}.", cost: { currency: 124000, points: 5 }, requires: [{ upgrade: "insight.discovery", level: 1 }], value: 3 },
        nullify:    { name: "Velvet Rope", description: "Takings stop the Crowd grabbing roses back; extra takings are banked as a buffer.", cost: { currency: 1740000, essence: 1 }, requires: [{ location: 6 }] },
        agitator:   { name: "Hot-Shot Agent", description: "An Ovation within 5 min of the last one brings extra Lucky Breaks (up to +3).", cost: { currency: 2300 }, requires: [{ talent: "agitatedZybe" }], window: 300, max: 3 },
        lantern:    { name: "Paparazzi", description: "A photographer chases down Lucky Breaks for you.", cost: { currency: 100, points: 1 }, requires: [{ essenceSeen: true }], time: 8 },
        sentry:     { name: "Flashbulbs", description: "While idle, the paparazzi pop {damage}-performance flashes (ignore Stage Presence).", cost: { currency: 2250 }, requires: [{ upgrade: "insight.lantern", level: 1 }], damage: 5, range: [0, 10], interval: 1.5 },
      },
    },

    familiar: {
      name: "Superfans", stat: "Fandom", icon: "actor-fan.svg",
      description: "Superfans rush the tallest pile of roses and bring them back — keeping {eat}% as souvenirs.",
      unlock: { cost: { currency: 600, points: 2 }, requires: [{ discipline: "leap" }] },
      unit: { name: "Superfan", description: "Grabs the tallest column. Moves on at the next Standing Ovation and leaves an autograph hunter.",
              cost: { currency: { base: 75, growth: 1.5, perLocation: 4 } }, capacity: 20, eat: 0.6, cycleTime: 10, babyInterval: 3 },
      upgrades: {
        thrusters: { name: "Tour Bus", description: "Superfans get around much faster.", cost: { currency: 102400 }, value: 2 },
        messy:     { name: "Mosh Pit", description: "Superfans knock roses toward the wings when they land.", cost: { essence: 1 }, value: 10 },
        schooling: { name: "Official Fan Club", description: "Autograph hunters cheer more often the longer your callbacks run.", cost: { currency: 21708800 } },
      },
    },

    heavy: {
      name: "Stage Effects", stat: "Spectacle", icon: "actor-effects.svg",
      description: "Stage machinery wows the Crowd. It ignores Stage Presence but doubles in power at every Standing Ovation.",
      unlock: { cost: { currency: 10000, points: 1 }, requires: [{ discipline: "hall" }] },
      units: {
        rifle:   { name: "Confetti Cannon", description: "{damage} performance, projection {range}.", cost: { currency: { base: 2500, growth: 4 }, points: 1 }, damage: 5, range: [0, 10], burst: 6, shotInterval: 0.4, reloadTime: 3 },
        gatling: { name: "Bubble Machine", description: "{damage} performance, projection {range}, very fast.", cost: { points: 4, essence: 1 }, damage: 2, range: [0, 5], burst: 30, shotInterval: 0.08, reloadTime: 4 },
      },
      upgrades: {
        hopper:   { name: "Bubble Barrel", description: "Bubble machines hold ×{value} mix.", cost: { currency: 2300000 }, value: 3 },
        grenades: { name: "Smoke Bombs", description: "Machines puff a smoke bomb while reloading: {damage} performance, projection {range}.", cost: { currency: 10000, points: 1 }, damage: 80, range: [0, 5] },
        steady:   { name: "Gaffer Tape", description: "Everything stays put: reloads take half as long.", cost: { currency: 7800000 }, requires: [{ discipline: "elixir" }], value: 0.5 },
      },
    },

    telekinesis: {
      name: "Method Acting", stat: "Craft", icon: "actor-method.svg",
      description: "You stop acting and simply become. Each rank gathers {share}% as much as your bows do. Grants {housing} Confidence.",
      unlock: { cost: { currency: 64000, points: 1 }, requires: [{ discipline: "hall" }, { essenceSeen: true }] }, housing: 3,
      unit: { name: "Character Study", description: "Gathers roses based on recent bows.", cost: { points: 1, essence: 1 }, share: 0.4, window: 60 },
      upgrades: {
        familiarAttune: { name: "Study the Fans", description: "Also learns from what superfans bring back.", cost: { currency: 115200, points: 1 } },
        earthAttune:    { name: "Study the Dancers", description: "Also learns from what dance numbers kick offstage.", cost: { currency: 115200, points: 1 } },
      },
    },

    elixir: {
      name: "Green Room", stat: "Charm", icon: "actor-greenroom.svg",
      description: "Serve drinks backstage. Choose who gets invited.",
      unlock: { cost: { currency: 500000, points: 1, essence: 1 }, requires: [{ discipline: "hall" }, { essenceSeen: true }] },
      behavior: { brewTime: 20, watcherTime: 20, watcherTimeBurning: 2, acidTime: 12, shockwaveGlyphs: 5000 },
      brews: {
        blue:  { name: "Chamomile for the Critics", description: "A critic takes a front-row seat: +1 projection to everything (max +10)." },
        green: { name: "Cheap Wine for the Hecklers", description: "Hecklers rile the Crowd: ×1.5 performance, but projection ×0.6." },
        red:   { name: "Espresso for the Stagehands", description: "A stagehand drops a sandbag; the thud sends up to 5k roses toward the wings." },
      },
      upgrades: {
        fertile:   { name: "Open Bar", description: "Drinks are served twice as fast.", cost: { essence: 1 } },
        gaze:      { name: "Glowing Reviews", description: "Critics make Big Laughs build faster: +40%, up to +120% with 5.", cost: { currency: 1000000, points: 1 } },
        potent:    { name: "Professional Hecklers", description: "Heckled crowds give ×2 instead of ×1.5.", cost: { currency: 1000000, points: 3 } },
        quake:     { name: "Double Sandbag", description: "Stagehands drop twice; the thud gains 40% of the last minute's performance.", cost: { currency: 1000000, points: 8 } },
      },
    },

    barrage: {
      name: "Pyrotechnics", stat: "Showmanship", icon: "actor-fireworks.svg",
      description: "Roses tossed to the wings pack a firework rack. Every {launch} roses launch a rocket that bursts into {splits} sparks.",
      unlock: { cost: { currency: 201113, points: 5 }, requires: [{ discipline: "hall" }, { upgrade: "gather.geet", level: 1 }] },
      behavior: { launchCost: 3200, splits: 16, damage: 400, range: [0, 5], vulnerableHits: 240, vulnerableBurst: 25000, burstRange: [7, 10] },
      upgrades: {
        xStars: { name: "More Rockets", description: "+1 rocket per launch.", cost: { currency: { base: 3040000, growth: 5 }, points: 1 }, repeatable: true },
        yStars: { name: "Chrysanthemum Shells", description: "+{value} sparks per rocket.", cost: { currency: { base: 1540000, growth: 4 }, points: 1 }, value: 8, repeatable: true },
        veil:   { name: "Bring the House Down", description: "After 240 spark hits, the house comes down.", cost: { essence: 1 } },
      },
    },

    oath: {
      name: "Walk of Fame", stat: "Legacy", icon: "actor-statue.svg",
      description: "Take one legend's vow at a time. Confidence spent on a broken vow is gone.",
      unlock: { cost: { currency: 1000000 }, requires: [{ discipline: "hall" }, { talent: "newBuilding" }] },
      upgrades: {
        chosen:   { name: "Lift the Golden Statue", description: "Raise the legendary statuette over the Crowd and open the vows.", cost: { points: 9 }, damage: 50000 },
        reversal: { name: "Vow of Humility", description: "50% of the roses the Crowd grabs back are thrown onto the stage again.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.5, oath: true },
        fury:     { name: "Vow of the Encore", description: "Each full Encore, the statue earns 3% of the last minute's performance. Encore fills by itself and stays maxed.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.03, oath: true },
        power:    { name: "Vow of the Method", description: "Performance that ignores Stage Presence now gets 13% of it.", cost: { points: 4 }, requires: [{ upgrade: "oath.chosen", level: 1 }], value: 0.13, oath: true },
      },
    },

    finale: {
      name: "Your Masterpiece", icon: "actor-curtain.svg",
      description: "On Awards Night, write the role of a lifetime and raise the curtain on it.",
      unlock: { cost: { currency: 0 }, requires: [{ location: 10 }] },
      upgrades: {
        inscribe: { name: "Write the Role", description: "Every great actor has one part they were born to play.", cost: { currency: 26200000 } },
        cast:     { name: "Raise the Curtain", description: "Needs a full rose pile. Wins the game.", cost: { currency: 262000000, points: 2 }, requires: [{ upgrade: "finale.inscribe", level: 1 }] },
      },
    },
  },

  synergies: {
    gatherToStrike:   { name: "Quick Bows, Quick Lines",  description: "10 bows: monologues cycle twice as fast.",            from: "gather",   count: 10, to: "strike" },
    familiarToStrike: { name: "Fan Chants",               description: "10 superfans: lines get 3 extra deep breaths.",         from: "familiar", count: 10, to: "strike" },
    strikeToDig:      { name: "Big Voice, Big Moves",     description: "25 lines: dances kick 20% faster and further.",         from: "strike",   count: 25, to: "dig" },
    digToGather:      { name: "Dance-Break Pickups",      description: "5 dances: bows carry +10% per dancing number.",         from: "dig",      count: 5,  to: "gather" },
    mindToGather:     { name: "Never Break Character",    description: "1 character study: bows deliver instantly.",            from: "telekinesis", count: 1, to: "gather" },
    gatherToMind:     { name: "Muscle Memory",            description: "20 bows: character studies gather 80% instead of 40%.", from: "gather", count: 20, to: "telekinesis" },
    familiarToMind:   { name: "Know Your Audience",       description: "10 superfans (this venue): fan share doubles.",         from: "familiar", count: 10, to: "telekinesis" },
    digToMind:        { name: "Body Awareness",           description: "15 dances: dancer share doubles.",                      from: "dig",      count: 15, to: "telekinesis" },
    mindToLeap:       { name: "Fearless",                 description: "3 character studies: +2 Slow-Mo Replays.",              from: "telekinesis", count: 3, to: "leap" },
    digToLeap:        { name: "Aerial Ballet",            description: "8 dances: 5% chance glitter bursts also fly from every dancer.", from: "dig", count: 8, to: "leap" },
  },

  talents: {
    motivation:        { group: 0, name: "Break a Leg",          description: "While your bows are past centre stage, lines deal ×2, +5% callback chance, and count as paused." },
    hikingBuddy:       { group: 0, name: "Dance Partner",        description: "Every dance number brings a partner at half strength." },
    runnerBackstop:    { group: 0, name: "Take Another Bow",     description: "If takings are under 50% of performance, bows carry +20." },
    extraHousing:      { group: 0, name: "Lucky Socks",          description: "Every 7th Vocal Warm-Up is free." },
    batheInFire:       { group: 0, name: "Feed Off the Energy",  description: "Wire swoops reset much faster after hitting a fired-up Crowd." },

    strengthInNumbers: { group: 1, name: "Ensemble Cast",        description: "+0.1 Stage Presence per 4 Confidence spent. +1 Confidence every 10 minutes. Warm-ups happen automatically.", free: true },
    popcorn:           { group: 1, name: "Rowdy Gallery",        description: "A fired-up Crowd throws roses far: projection 8–9." },
    bulletBreath:      { group: 1, name: "Bubble Finale",        description: "The Showstopper fills the stage with bubbles instead." },
    superhot:          { group: 1, name: "Electric Atmosphere",  description: "A fired-up Crowd gives ×2.5 and cheers 6× faster." },
    timeshiftDelivery: { group: 1, name: "Rewind",               description: "Each Slow-Mo Replay pushes bows and the prop master 0.5s ahead." },
    explosiveExposition:{group: 1, name: "Smoke and Mirrors",    description: "Smoke bombs bring the next Big Laugh 3s closer. Up to 1000 laughs." },

    inspiration:       { group: 2, name: "Chemistry",            description: "Unlocks Synergies between crafts.", free: true },
    gatlingBalloon:    { group: 2, name: "Rapid Flash",          description: "The paparazzi flash like a bubble machine." },
    theFlow:           { group: 2, name: "In the Moment",        description: "After a Dramatic Pause, every line in a row gets +3 performance." },
    biggerPile:        { group: 2, name: "Thrust Stage",         description: "Start with +5 Confidence. The Crowd grabs back 20% slower. The pile grows twice as tall before an Ovation." },
    higherThePile:     { group: 2, name: "Grand Jeté",           description: "Dances kick twice as far when the pile is 70% full." },
    notes:             { group: 2, name: "Critics' Pick",        description: "While critics are in the front row, +2.0 Stage Presence." },

    prestigeExpedience:{ group: 3, name: "Seasoned Pro",         description: "Start with 1 Confidence per Rave Review used. Clicks ×2, holding ×2 faster, and you can scoop roses anywhere.", free: true },
    futureToTheBack:   { group: 3, name: "Props Department",     description: "Bubbles become juggling balls; confetti cannons fire torches or stage snow." },
    projectConstellation:{group:3, name: "Grand Finale",         description: "Rockets wait and all burst together every 20s, land Big Laughs, projection 3–7." },
    supershatter:      { group: 3, name: "Pin-Drop Silence",     description: "Stunned silence lasts 25s and stores nothing, but breaking it deals 550 pure performance at projection 4–8." },
    returnToSender:    { group: 3, name: "Throw It Back",        description: "Critics toss 1 in 3 stranded juggling balls back to your hands." },
    descentOfTheKing:  { group: 3, name: "Retirement Gala",      description: "When the prima ballerina takes her final bow, +8 Stage Presence for 3 minutes." },

    zybeMastery:       { group: 4, name: "Born Lucky",           description: "Start each career with one Lucky Break floating. Spending one also counts as a Vocal Warm-Up.", free: true },
    rocketGatler:      { group: 4, name: "Firework Bubbles",     description: "Bubbles have a 10% chance to become rocket sparks." },
    frostfire:         { group: 4, name: "Hot and Cold",         description: "The Crowd can be fired up and stunned at once." },
    infiniteReverberation:{group:4,name: "Thunderous Stage",     description: "Sandbag thuds don't weaken as they travel." },
    deals:             { group: 4, name: "Two-Hander",           description: "Every prop is thrown twice. Learning a new prop grants 3 Confidence." },
    reclamationMitigation:{group:4,name:"Front-Row Grabbers",    description: "The Crowd grabs roses from the edge of the stage instead of the peak." },

    newBuilding:       { group: 5, name: "Household Name",       description: "Opens the Walk of Fame.", free: true },
    comboPower:        { group: 5, name: "Building Momentum",    description: "+1% callback chance per deep breath." },
    arrowsLastHurrah:  { group: 5, name: "Encore Toss",          description: "Stranded juggling balls bounce back for 120 performance (projection 7–10). Only 1 in 20 get stranded." },
    dontEatThat:       { group: 5, name: "That's Mine!",         description: "Character studies also learn from what superfans keep." },
    droneTarget:       { group: 5, name: "Fan Map",              description: "Superfans also raid the front and back of the stage." },
    vulnerabilityEmpowerment:{group:5,name:"Stage Invasion",     description: "Bringing the house down doubles performance and returns every rose grabbed in the last 10s." },

    multiplierGrowth:  { group: 6, name: "Slow Burn",            description: "+0.1 Stage Presence every 6 minutes, up to +3.0.", free: true },
    pocketRocketTimeshift:{group:6,name:"Glitter Replay",        description: "Glitter bursts repeat with Slow-Mo Replays; +1 burst per replay." },
    agitatedZybe:      { group: 6, name: "Restless Agent",       description: "Unlocks the Hot-Shot Agent. The paparazzi run twice as fast." },
    gnorpcaliburUnleashed:{group:6,name:"Living Legend",         description: "All vows can be taken at once." },
    modernWarfare:     { group: 6, name: "Smoke Show",           description: "With Smoke Bombs, confetti cannons fire smoke bombs instead." },
    droneCapacity:     { group: 6, name: "Obsessed Fans",        description: "Superfans carry ×2 and leave 2 autograph hunters, but move 50% slower." },
  },

  statuses: {
    burn:       { name: "Fired Up",        icon: "actor-fire.svg",    description: "Cheers over time." },
    freeze:     { name: "Stunned Silence", icon: "actor-hush.svg",    description: "Holds its breath, then erupts for ×2." },
    acid:       { name: "Heckled",         icon: "actor-tomato.svg",  description: "×1.5 performance, projection ×0.6." },
    watchers:   { name: "Critics In",      icon: "actor-critic.svg",  description: "+1 projection per critic." },
    vulnerable: { name: "House Down",      icon: "actor-housedown.svg", description: "+2 projection; roses past 10 fly into the Dressing Room." },
    empower:    { name: "Spotlit",         icon: "actor-spot.svg",    description: "Next moments land ×3." },
  },

  achievements: {
    firstPoint:     { name: "Places, Please",        description: "Spend your first Confidence.",                    when: "firstPoint" },
    firstCollapse:  { name: "On Your Feet!",         description: "Earn your first Standing Ovation.",              when: "firstCompression" },
    firstRebirth:   { name: "Second Act",            description: "Reinvent yourself for the first time.",           when: "firstRebirth" },
    tenEpiphanies:  { name: "Critically Acclaimed",  description: "Reinvent yourself holding 10 Rave Reviews.",       when: "tenTalentPoints" },
    killImp:        { name: "Security!",             description: "Have a superfan escorted out by clicking them.",  when: "killFamiliar" },
    earthTop:       { name: "Triple Threat",         description: "Have dance numbers be your best source of takings.", when: "digTopCollector" },
    burningMeteors: { name: "Flying High",           description: "Have 10 swoops land on a fired-up Crowd at once.", when: "tenBurningMeteors" },
    staff:          { name: "And the Award Goes To…",description: "Lift the Golden Statue.",                         when: "chosen" },
    surge:          { name: "Encore! Encore!",       description: "Reach maximum Encore.",                           when: "maxMomentum" },
    hoarder:        { name: "Waiting for the Right Role", description: "Hold 3 unspent Lucky Breaks.",               when: "threeEssence" },
    speed:          { name: "Overnight Sensation",   description: "Earn an Ovation within 5 minutes of your first click.", when: "fastCompression" },
    finale:         { name: "Curtain Call",          description: "Raise the curtain on your masterpiece.",         when: "win" },
    sneaky:         { name: "Stage Door Johnny",     description: "Collect roses by hand before learning anything.", when: "handCollectEarly" },
    hundredBolts:   { name: "Filibuster",            description: "Have 100 big lines in one speech.",              when: "hundredStrike" },
    retro:          { name: "Practical Effects",     description: "Have a confetti cannon fire flaming smoke bombs.", when: "grenadeCharms" },
    catcher:        { name: "Lucky Streak",          description: "Catch 20 Lucky Breaks in one career.",           when: "twentyEssence" },
    y2k:            { name: "Fan Exodus",            description: "Have 20 superfans move on at once.",             when: "twentyFamiliarsDie" },
    millionaire:    { name: "A-Lister",              description: "Earn 1,000,000 Fame in total.",                  when: { stat: "totalCollected", atLeast: 1e6 } },
  },

  text: {
    hint: "Click {target} to perform and win {fragment}.\nClick the {pile} to carry them to your {reserve}.",
    learn: "Learn", buy: "Buy", owned: "Ranks", level: "Lv", max: "Max", toggleOn: "On", toggleOff: "Off",
    locked: "Locked", requires: "Needs", perSecond: "/s", perMinute: "/min",
    tabs: { disciplines: "Repertoire", character: "Headshot", talents: "Scrapbook", achievements: "Awards", stats: "Box Office", settings: "Settings" },
    holdToRebirth: "Hold to Reinvent Yourself",
    rebirthHint: "Reinvent yourself to keep your {tp} and use them. Everything else starts again from the first audition.",
    pendingTp: "{n} waiting",
    tpProgress: "Next at {rate}/s for a full minute",
    travelled: "Standing ovation! You've been booked at {location}.",
    essenceDropped: "A {essence} flutters onto the stage. Grab it!",
    offlineTitle: "While you were in your trailer",
    offlineBody: "{time} passed. The show earned you {amount} {currency}.",
    loadTheme: "Load theme file", editConfig: "Edit script (config)", resetTheme: "Back to built-in theme",
    themeHelp: "Load a config.js, config.json, or a .zip holding a config plus images. Saved in this browser.",
    importImages: "Import images (folder)",
    importHelp: "Pick a folder of images. Files are matched by name to the image slots below (actor-mask.png replaces actor-mask.svg). Saved in this browser.",
    clearImages: "Forget imported images",
    exportSave: "Copy save", importSave: "Load save", wipe: "Wipe everything", wipeConfirm: "Hold to wipe",
    damageBySource: "Performance by source (last minute)", collectionBySource: "Takings by source (last minute)",
    sourceNames: { click: "Ad-libs", status: "Crowd mood", oath: "Golden Statue" },
    ui: {
      ammoHeading: "Props", loaded: "Juggling", load: "Juggle",
      brewsHeading: "Guest list", silo: "Firework rack", sworn: "Vowed",
      needFullPile: "The rose pile must reach the footlights.",
      autoPrefix: "Auto ",
      base: "Natural talent", crown: "Prima ballerina",
      stats: "Skills", synergies: "Chemistry", active: "Active",
      startingTalents: "Instincts", alwaysOn: "Always on", equip: "Use", nextLife: "Next career ✓", activeLower: "in use",
      nextLifeUses: "next career uses", onRebirth: "when you",
      totals: "Career", compressions: "Standing ovations", clicks: "Ad-libs", thisLife: "This career", totalTime: "Time on stage", worth: "worth",
      essenceDrop: "a {essence}",
    },
  },
};
