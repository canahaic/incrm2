/* ============================================================================
   Simulation — every mechanic lives here. Reads numbers/names from config,
   never draws anything. Visual events are pushed to A.fx for the renderer.
   ========================================================================== */
(function () {
  const A = (window.ARC = window.ARC || {});
  let C, B, N, S, M, AG;
  const DISC_ORDER = ["reserve", "strike", "gather", "hall", "ranged", "leap", "dig", "insight", "familiar", "heavy", "telekinesis", "elixir", "barrage", "oath", "finale"];
  A.DISC_ORDER = DISC_ORDER;
  A.fx = [];
  A.fxOn = true;

  /* ------------------------------------------------------------ helpers */
  const D = (k) => (C.disciplines[k] && C.disciplines[k].enabled !== false ? C.disciplines[k] : null);
  const U = (path) => { const [d, u] = path.split("."); const dd = D(d); return dd && dd.upgrades && dd.upgrades[u] && dd.upgrades[u].enabled !== false ? dd.upgrades[u] : null; };
  const lvl = (path) => (U(path) ? S.upg[path] || 0 : 0);
  const has = (path) => lvl(path) > 0;
  const learned = (k) => !!S.disc[k] && !!D(k);
  const units = (k) => S.units[k] || 0;
  const fx = (e) => { if (A.fxOn && A.fx.length < 400) A.fx.push(e); };
  const TAL = (id) => {
    const t = C.talents[id];
    if (!t || t.enabled === false) return false;
    if (S.tp.equipped.includes(id)) return true;
    return !!t.free && S.tp.total >= (B.talentGroups[t.group] || 0);
  };
  A.talentActive = (id) => TAL(id);
  const synergy = (id) => {
    const s = C.synergies[id];
    if (!s || s.enabled === false || !TAL("inspiration")) return false;
    const have = id === "familiarToMind" ? S.famBoughtLoc : units(s.from);
    return have >= s.count && learned(s.to) && learned(s.from);
  };
  A.synergyActive = synergy;
  const value = () => Math.pow(C.balance.valueGrowth || 4, S.loc);
  A.glyphValue = () => value();
  const pileH = () => B.field.pileHeight * (TAL("biggerPile") ? 2 : 1);
  A.pileHeight = pileH;
  const maxCol = () => { let m = 0, mi = 0; for (let i = 0; i < N; i++) if (S.pile[i] > m) { m = S.pile[i]; mi = i; } return [m, mi]; };
  const pileTotal = () => { let t = 0; for (let i = 0; i < N; i++) t += S.pile[i]; return t; };
  A.pileTotal = pileTotal;
  const lastLoc = () => C.locations.length - 1;

  /* ------------------------------------------------------------ state */
  function fresh(keep) {
    const st = {
      v: 1, cur: 0, essence: 0, loc: 0, pile: new Array(B.field.columns).fill(0),
      disc: { reserve: true }, units: {}, upg: {}, toggles: { "strike.meditation": true, "gather.teleport": true, "gather.breaktime": false, barrage: true, autoCapacity: true, blue: true, green: false, red: false },
      ammo: { owned: { basic: true }, active: "basic" },
      pointsSpent: 0, pointsBonus: 0,
      status: { burn: 0, burnT: 0, freezeHits: 0, frozen: 0, stored: 0, immune: 0, acid: 0, watchers: [], vulnerable: 0, empower: 0, rocketHits: 0 },
      weak: { timer: 0, list: [] }, mom: { clicks: 0, tier: 0, idle: 99 },
      loose: [], essenceSeen: false, essenceLife: 0, silo: 0, famBoughtLoc: 0, babies: [], comboAvg: 0,
      king: { crowns: 0, t: 0, idx: -1 }, kingBuff: 0, breakBonus: false,
      life: { time: 0, firstClick: -1, lastCE: -1e9, ceStreak: 0, clicks: 0, damage: 0, collected: 0 },
      sinTimer: 0, clickCount: 0, nullBuffer: 0, reclaimLog: [], won: false,
      tp: keep ? keep.tp : { total: 0, pending: 0, gray: 0, equipped: [], loadout: [] },
      stats: keep ? keep.stats : { totalDamage: 0, totalCollected: 0, clicks: 0, compressions: 0, rebirths: 0, pointsSpent: 0, essenceCollected: 0, playTime: 0 },
      ach: keep ? keep.ach : {},
      hist: [], lastSave: Date.now(),
    };
    return st;
  }

  function rebuildAgents() {
    AG = A.AG = { strike: [], gather: [], leap: [], dig: [], familiar: [], rifle: [], gatling: [], wands: [], carveT: 0, stuck: [], brewT: 0, lanternT: 0, sentryT: 0, constT: 0, constQueue: 0, babyT: 0, rtsT: 0, burningHits: [], chain: [] };
    syncAgents();
    const r = D("ranged");
    if (r) AG.wands = r.behavior.fireIntervals.map(() => ({ arrows: 0, t: 0 }));
  }
  function syncAgents() {
    const mk = {
      strike: () => ({ ph: "approach", t: Math.random() * 1.5, charges: 0, chain: 0, focused: false }),
      gather: () => ({ pos: N - 1, st: "out", load: 0, t: 0, rush: 0 }),
      leap: () => ({ t: Math.random() * 4, ph: "rise" }),
      dig: () => ({ col: N - 1, st: "climb", t: 0, ret: 0 }),
      familiar: () => ({ t: Math.random() * 5, col: -1, x: 0 }),
      rifle: () => ({ ammo: 0, t: 0, rl: Math.random() }),
      gatling: () => ({ ammo: 0, t: 0, rl: Math.random() }),
    };
    for (const k in mk) {
      const want = units(k);
      const arr = AG[k];
      while (arr.length < want) arr.push(mk[k]());
      if (arr.length > want) arr.length = want;
    }
  }

  /* ------------------------------------------------------------ points */
  function capacityPoints() {
    const n = lvl("reserve.capacity");
    let free = 0;
    if (has("reserve.extraCapacity")) free += Math.floor(n / (U("reserve.extraCapacity").every || 3));
    if (TAL("extraHousing")) free += Math.floor(n / 7);
    return (n + free) * B.capacity.pointsPer;
  }
  A.pointsTotal = function () {
    let t = B.startingPoints + capacityPoints() + S.pointsBonus;
    for (const k of ["hall", "dig", "insight", "telekinesis"]) if (learned(k)) t += D(k).housing || 0;
    return t;
  };
  A.pointsFree = () => A.pointsTotal() - S.pointsSpent;

  /* ------------------------------------------------------------ multiplier */
  function computeMult() {
    const m = { level: B.multiplier.perPointSpent * S.pointsSpent };
    m.momentum = S.mom.tier * B.momentum.perTier;
    m.sin = TAL("strengthInNumbers") ? 0.1 * Math.floor(S.pointsSpent / 4) : 0;
    m.notes = TAL("notes") && S.status.watchers.length ? 2 : 0;
    m.king = S.kingBuff > 0 ? 8 : 0;
    m.growth = TAL("multiplierGrowth") ? Math.min(3, 0.1 * Math.floor(S.life.time / 360)) : 0;
    m.total = 1 + m.level + m.momentum + m.sin + m.notes + m.king + m.growth;
    M = A.M = m;
  }

  /* ------------------------------------------------------------ requirements */
  A.reqMet = function (list) {
    if (!list) return true;
    for (const r of list) {
      if (r.discipline && !learned(r.discipline)) return false;
      if (r.upgrade && lvl(r.upgrade) < (r.level || 1)) return false;
      if (r.essenceSeen && !S.essenceSeen) return false;
      if (r.location && S.loc + 1 < r.location) return false;
      if (r.talent && !TAL(r.talent)) return false;
    }
    return true;
  };
  A.reqText = function (list) {
    const out = [];
    for (const r of list || []) {
      if (r.discipline && !learned(r.discipline)) out.push(D(r.discipline) ? D(r.discipline).name : r.discipline);
      if (r.upgrade && lvl(r.upgrade) < (r.level || 1)) { const u = U(r.upgrade); out.push((u ? u.name : r.upgrade) + (r.level > 1 ? " " + C.text.level + " " + r.level : "")); }
      if (r.essenceSeen && !S.essenceSeen) out.push(A.tpl((C.text.ui && C.text.ui.essenceDrop) || "a {essence} drop", { essence: C.words.essence.name }));
      if (r.location && S.loc + 1 < r.location) out.push(C.locations[r.location - 1] ? C.locations[r.location - 1].name : "location " + r.location);
      if (r.talent && !TAL(r.talent)) out.push((C.talents[r.talent] || {}).name || r.talent);
    }
    return out;
  };

  /* ------------------------------------------------------------ economy */
  function canPay(c) { return S.cur >= c.currency - 1e-9 && A.pointsFree() >= c.points && S.essence >= c.essence; }
  function pay(c) {
    S.cur -= c.currency; S.pointsSpent += c.points; S.stats.pointsSpent += c.points; S.essence -= c.essence;
    if (c.essence > 0 && TAL("zybeMastery")) S.pointsBonus += B.capacity.pointsPer * c.essence;
  }
  A.canPay = canPay;

  /* ------------------------------------------------------------ records */
  function bucket() {
    const sec = Math.floor(S.life.time);
    let b = S.hist[S.hist.length - 1];
    if (!b || b.s !== sec) { b = { s: sec, d: {}, c: {}, f: {} }; S.hist.push(b); while (S.hist.length > 61) S.hist.shift(); }
    return b;
  }
  function recDamage(src, amt) {
    const b = bucket(); b.d[src] = (b.d[src] || 0) + amt;
    S.stats.totalDamage += amt; S.life.damage += amt;
  }
  function collect(frags, src) {
    if (frags <= 0) return;
    const amt = frags * value();
    S.cur += amt; S.stats.totalCollected += amt; S.life.collected += amt;
    const b = bucket(); b.c[src] = (b.c[src] || 0) + amt; b.f[src] = (b.f[src] || 0) + frags;
    A._collectedTick += frags;
  }
  A.window = function (kind, secs = 60) {
    const out = {}; const now = Math.floor(S.life.time);
    for (const b of S.hist) if (now - b.s < secs) for (const k in b[kind]) out[k] = (out[k] || 0) + b[kind][k];
    return out;
  };
  const sumObj = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  A.dmgPerSec = () => sumObj(A.window("d")) / 60;
  A.collPerSec = () => sumObj(A.window("c")) / 60;

  /* ------------------------------------------------------------ damage */
  function rangeAdjust(r) {
    let a = r[0], b = r[1];
    if (S.status.acid > 0) { a *= B.statuses.acid.rangeFactor; b *= B.statuses.acid.rangeFactor; }
    const w = Math.min(B.statuses.watchers.cap, S.status.watchers.length * B.statuses.watchers.rangePer);
    a += w; b += w;
    if (S.status.vulnerable > 0) { a += B.statuses.vulnerable.rangeBonus; b += B.statuses.vulnerable.rangeBonus; }
    else { a = Math.min(a, 10); b = Math.min(b, 10); }
    return [a, b];
  }
  function deal(src, amount, range, o = {}) {
    if (!(amount > 0)) return 0;
    let mult = 1;
    if (!o.pure) mult *= M.total;
    else if (has("oath.power")) mult *= 1 + (M.total - 1) * U("oath.power").value;
    if (S.status.acid > 0) mult *= has("elixir.potent") ? 2 : B.statuses.acid.multiplier;
    if (S.status.empower > 0 && !o.noEmpower) { mult *= B.statuses.empower.multiplier; S.status.empower--; }
    if (S.status.vulnerable > 0 && TAL("vulnerabilityEmpowerment")) mult *= 2;
    const dmg = amount * mult;
    if (S.status.frozen > 0 && !o.shatter && !TAL("supershatter")) {
      S.status.stored += dmg;
      fx({ k: "shot", src, n: 1, frozen: true });
      return dmg;
    }
    spray(dmg / value(), rangeAdjust(range), src);
    recDamage(src, dmg);
    fx({ k: "shot", src, n: 1, dmg });
    if (o.rocket) rocketHit(1);
    return dmg;
  }
  A.deal = deal;
  function spray(amount, r, src) { // amount in glyphs
    if (!(amount > 0)) return;
    const k = Math.max(1, Math.min(6, Math.ceil(amount)));
    const part = amount / k;
    for (let i = 0; i < k; i++) {
      const rr = A.rand(r[0], r[1]);
      if (rr > 10) { collect(part, "status"); continue; }
      const col = Math.min(N - 1, Math.max(0, Math.round((rr / 10) * (N - 1))));
      S.pile[col] += part;
      fx({ k: "spray", col, n: Math.min(4, Math.ceil(part)) });
    }
  }
  function addBurn(amount) {
    if (S.status.frozen > 0 && !TAL("frostfire")) { shatter(); }
    S.status.burn += amount;
  }
  function shatter() {
    const st = S.status;
    if (TAL("supershatter")) {
      st.frozen = 0; st.immune = B.statuses.freeze.immunity;
      const fr = TAL("frostfire") && st.burn > 0 ? (TAL("popcorn") ? [8, 9] : B.statuses.burn.range) : [4, 8];
      deal("status", 550, fr, { pure: true, shatter: true, noEmpower: true });
    } else {
      const amt = st.stored * B.statuses.freeze.shatterMultiplier;
      st.frozen = 0; st.stored = 0; st.immune = B.statuses.freeze.immunity;
      const fr = TAL("frostfire") && st.burn > 0 ? (TAL("popcorn") ? [8, 9] : B.statuses.burn.range) : B.statuses.freeze.range;
      if (amt > 0) deal("status", amt, fr, { pure: true, shatter: true, noEmpower: true });
    }
    fx({ k: "shatter" });
  }
  function frostHit() {
    const st = S.status;
    if (st.immune > 0 || (st.frozen > 0 && !TAL("supershatter"))) return;
    if (++st.freezeHits >= B.statuses.freeze.hitsToFreeze) {
      st.freezeHits = 0;
      if (st.burn > 0 && !TAL("frostfire")) st.burn = 0;
      st.frozen = TAL("supershatter") ? 25 : B.statuses.freeze.duration;
      fx({ k: "freeze" });
    }
  }
  function rocketHit(n) {
    if (!has("barrage.veil")) return;
    S.status.rocketHits += n;
    if (S.status.rocketHits >= B_barrage().vulnerableHits && S.status.vulnerable <= 0) {
      S.status.rocketHits = 0;
      S.status.vulnerable = B.statuses.vulnerable.duration;
      deal("barrage", B_barrage().vulnerableBurst, B_barrage().burstRange, { noEmpower: true });
      if (TAL("vulnerabilityEmpowerment")) {
        const back = S.reclaimLog.reduce((a, e) => a + e.n, 0);
        S.reclaimLog = [];
        if (back > 0) spray(back, [0, 10], "status");
      }
      fx({ k: "vulnerable" });
    }
  }
  const B_barrage = () => D("barrage").behavior;

  /* ------------------------------------------------------------ pile helpers */
  function take(col, max) {
    const t = Math.min(S.pile[col], max);
    S.pile[col] -= t;
    return t;
  }
  function takeSpread(amount) { // proportionally from whole pile
    const tot = pileTotal(); if (tot <= 0) return 0;
    const f = Math.min(1, amount / tot); let got = 0;
    for (let i = 0; i < N; i++) { const t = S.pile[i] * f; S.pile[i] -= t; got += t; }
    return got;
  }
  function fling(col, amount, dist, src) {
    const got = take(col, amount);
    if (got <= 0) return 0;
    const to = col + dist;
    if (to >= N) { collect(got, src); fx({ k: "collect", col, n: Math.min(5, Math.ceil(got)) }); }
    else S.pile[Math.floor(to)] += got;
    return got;
  }

  /* ------------------------------------------------------------ player input */
  A.clickTarget = function () {
    const c = B.click;
    S.clickCount++; S.stats.clicks++; S.life.clicks++;
    if (S.life.firstClick < 0) S.life.firstClick = S.life.time;
    const nth = S.clickCount % c.everyNth === 0;
    const x = TAL("prestigeExpedience") ? 2 : 1;
    deal("click", (nth ? c.nthDamage : c.damage) * x, nth ? c.nthRange : c.range);
    addMomentum(1 * x);
    S.mom.idle = 0;
  };
  A.clickField = function (col) {
    const c = B.click; const x = TAL("prestigeExpedience") ? 2 : 1;
    let moved = 0;
    for (let d = -1; d <= 1; d++) {
      const cc = col + d; if (cc < 0 || cc >= N) continue;
      moved += fling(cc, (c.collectPerClick * x) / 3, TAL("prestigeExpedience") ? N : c.collectPush, "click");
    }
    if (moved > 0 && Object.keys(S.disc).length <= 1) unlockAch("handCollectEarly");
    return moved;
  };
  A.clickWeakspot = function (i) { if (S.weak.list[i]) popWeakspot(i, "click"); };
  A.clickEssence = function (i) {
    if (!S.loose[i]) return;
    S.loose.splice(i, 1); S.essence++; S.essenceLife++; S.stats.essenceCollected++;
    fx({ k: "toast", text: "+1 " + C.words.essence.name });
  };
  A.banishFamiliar = function (i) {
    if (!AG.familiar[i]) return;
    AG.familiar.splice(i, 1); S.units.familiar--;
    S.babies.push(Math.pow(4, S.loc));
    unlockAch("killFamiliar");
  };

  function addMomentum(n) {
    if (has("oath.fury")) return; // clicks no longer fill under Oath of Fury
    momentumAdd(n);
  }
  function momentumAdd(n) {
    const m = S.mom, mb = B.momentum;
    m.clicks += n;
    while (m.clicks >= mb.clicksPerFill) {
      m.clicks -= mb.clicksPerFill;
      if (has("oath.fury")) furySword();
      m.tier = Math.min(mb.maxTiers, m.tier + 1);
      if (m.tier === mb.maxTiers) unlockAch("maxMomentum");
    }
  }
  function furySword() {
    const w = A.window("d"); let last = 0;
    for (const k in w) if (k !== "oath") last += w[k]; // staff damage doesn't feed itself (keeps it from running away)
    deal("oath", last * U("oath.fury").value, [0, 10], { pure: true, noEmpower: true });
    fx({ k: "sword" });
  }

  /* ------------------------------------------------------------ buying */
  A.learn = function (k) {
    const d = D(k); if (!d || learned(k) || !A.reqMet(d.unlock && d.unlock.requires)) return false;
    const c = A.costAt(d.unlock && d.unlock.cost, 0);
    if (!canPay(c)) return false;
    pay(c); S.disc[k] = true;
    if (k === "ranged" && !AG.wands.length) AG.wands = d.behavior.fireIntervals.map(() => ({ arrows: 0, t: 0 }));
    computeMult(); return true;
  };
  A.unitCost = function (k, kind) {
    const d = D(k); const u = kind ? d.units[kind] : d.unit;
    const n = k === "familiar" ? S.famBoughtLoc : units(kind || k);
    return A.costAt(u.cost, n, { loc: S.loc });
  };
  A.unitDef = (k, kind) => (kind ? D(k).units[kind] : D(k).unit);
  A.buyUnit = function (k, kind) {
    const key = kind || k;
    if (!learned(k)) return false;
    const u = A.unitDef(k, kind); if (u.max && units(key) >= u.max) return false;
    const c = A.unitCost(k, kind); if (!canPay(c)) return false;
    pay(c); S.units[key] = units(key) + 1;
    if (k === "familiar") S.famBoughtLoc++;
    syncAgents(); computeMult();
    return true;
  };
  A.upgCost = function (path) { return A.costAt(U(path).cost, lvl(path), { loc: S.loc }); };
  A.upgMaxed = function (path) {
    const u = U(path); const l = lvl(path);
    if (u.repeatable) return u.max ? l >= u.max : false;
    return l >= (u.max || 1);
  };
  A.buyUpgrade = function (path) {
    const u = U(path); if (!u) return false;
    const [d] = path.split(".");
    if (!learned(d) || A.upgMaxed(path) || !A.reqMet(u.requires)) return false;
    const c = A.upgCost(path); if (!canPay(c)) return false;
    pay(c); S.upg[path] = lvl(path) + 1;
    if (u.oath && !TAL("gnorpcaliburUnleashed")) {
      for (const k in D("oath").upgrades) if (k !== path.split(".")[1] && D("oath").upgrades[k].oath) S.upg["oath." + k] = 0;
    }
    if (path === "oath.chosen") { deal("oath", u.damage, [0, 10], { noEmpower: true }); unlockAch("chosen"); fx({ k: "sword" }); }
    if (path === "finale.cast") {
      const [m] = maxCol();
      if (m < pileH() * 0.98) { S.upg[path] = 0; S.cur += c.currency; S.pointsSpent -= c.points; return false; }
      S.won = true; unlockAch("win"); fx({ k: "win" });
    }
    computeMult(); return true;
  };
  A.canBuyCast = () => maxCol()[0] >= pileH() * 0.98;
  A.buyAmmo = function (type) {
    const r = D("ranged"); const a = r && r.ammo[type];
    if (!a || S.ammo.owned[type] || !learned("ranged")) return false;
    const c = A.costAt(a.cost, 0); if (!canPay(c)) return false;
    pay(c); S.ammo.owned[type] = true; S.ammo.active = type;
    if (TAL("deals")) S.pointsBonus += 3;
    computeMult(); return true;
  };
  A.setAmmo = (t) => { if (S.ammo.owned[t]) S.ammo.active = t; };
  A.toggle = function (key) {
    S.toggles[key] = !S.toggles[key];
    if (["blue", "green", "red"].includes(key) && !S.toggles.blue && !S.toggles.green && !S.toggles.red) S.toggles[key] = true;
  };

  /* ------------------------------------------------------------ STRIKE */
  function tickStrike(dt) {
    if (!learned("strike") || !AG.strike.length) return;
    const d = D("strike"), u = d.unit;
    const speed = synergy("gatherToStrike") ? 2 : 1;
    const motiv = TAL("motivation") && AG.gather.length && AG.gather.reduce((a, g) => a + g.pos, 0) / AG.gather.length < N / 2;
    const charges = lvl("strike.warmup") + (synergy("familiarToStrike") ? 3 : 0);
    const medOwned = has("strike.meditation") && S.toggles["strike.meditation"];
    const cc = Math.min(0.8, lvl("strike.comboChance") * (U("strike.comboChance") || { value: 0 }).value) + (motiv ? 0.05 : 0);
    for (const a of AG.strike) {
      a.t -= dt;
      if (a.t > 0) continue;
      switch (a.ph) {
        case "approach": a.ph = "charge"; a.charges = 0; a.t = u.chargeTime; a.focused = motiv; break;
        case "charge":
          if (a.charges < charges) { a.charges++; a.t = u.chargeTime; break; }
          if (medOwned && !motiv) { a.ph = "meditate"; a.t = u.meditateTime; a.focused = true; break; }
          a.ph = "hit"; a.chain = 0; a.t = 0; break;
        case "meditate": a.ph = "hit"; a.chain = 0; a.t = 0; break;
        case "hit": {
          a.chain++;
          const perCharge = TAL("theFlow") && a.focused ? 3 : (U("strike.warmup") || { value: 1 }).value;
          let dmg = u.damage + a.charges * perCharge;
          if (motiv) dmg *= 2;
          let range = a.focused ? [u.range[0] + 5, u.range[1] + 5] : u.range;
          if (a.focused && medOwned) range = [u.range[0] + U("strike.meditation").value, u.range[1] + U("strike.meditation").value];
          const cp = U("strike.comboPower");
          if (has("strike.comboPower") && a.chain % cp.every === 0) { dmg *= cp.multiplier; range = a.focused ? cp.focusedRange : cp.range; }
          if (has("strike.fireBreath") && a.chain === U("strike.fireBreath").onHit) {
            if (TAL("bulletBreath")) { const gd = D("heavy") ? D("heavy").units.gatling : { damage: 2, range: [0, 5] }; for (let i = 0; i < 30; i++) deal("strike", gd.damage * Math.pow(2, S.loc), gd.range, { pure: true }); }
            else { deal("strike", dmg * U("strike.fireBreath").multiplier, range); addBurn(dmg * U("strike.fireBreath").multiplier * 0.25 * M.total); }
            endChain(a, u, speed); break;
          }
          deal("strike", dmg, range);
          const chance = cc + (TAL("comboPower") ? 0.01 * a.charges : 0);
          if (Math.random() < chance) a.t = u.comboHitTime;
          else endChain(a, u, speed);
          break;
        }
        case "return": a.ph = "approach"; a.t = u.approachTime / speed; break;
      }
    }
  }
  function endChain(a, u, speed) {
    AG.chain.push(a.chain); if (AG.chain.length > 50) AG.chain.shift();
    S.comboAvg = AG.chain.reduce((x, y) => x + y, 0) / AG.chain.length;
    a.ph = "return"; a.t = (u.returnTime * (TAL("theFlow") && a.focused ? 1.5 : 1)) / speed;
  }

  /* ------------------------------------------------------------ GATHER */
  function gatherCap() {
    const u = D("gather").unit;
    let cap = u.capacity + lvl("gather.capacity") * (U("gather.capacity") || { value: 1 }).value;
    if (S.breakBonus) cap *= 2;
    if (synergy("digToGather")) cap *= 1 + 0.1 * AG.dig.filter((h) => h.st === "dig").length;
    if (TAL("runnerBackstop") && A.collPerSec() < 0.5 * A.dmgPerSec()) cap += 20;
    if (has("gather.teleport") && S.toggles["gather.teleport"]) cap *= 1 + U("gather.teleport").capacityBonus;
    return cap / value(); // carried amount is fixed in Lore, so fewer glyphs at richer locations (Gnorp: runners don't scale)
  }
  A.gatherCap = () => (learned("gather") ? gatherCap() : 0);
  function geetChance() {
    let c = lvl("gather.geet") * (U("gather.geet") || { value: 0 }).value;
    if (learned("elixir")) c += 0.1 * S.status.watchers.length;
    return c;
  }
  function flick(load) {
    if (learned("barrage") && S.toggles.barrage) S.silo += load;
    else collect(load, "gather");
    A._gatherFrags += load;
    fx({ k: "flick", n: Math.min(5, Math.ceil(load)) });
  }
  function stepGatherer(g, dt, cap) {
    const u = D("gather").unit;
    const spLvl = lvl("gather.speed");
    let speed = u.speed * (1 + spLvl);
    if (g.rush > 0) { speed += u.speed; g.rush -= dt; }
    if (S.toggles["gather.breaktime"] && has("gather.breaktime")) speed *= 0.2;
    if (has("gather.teleport") && S.toggles["gather.teleport"]) {
      g.t += dt * (1 + spLvl) * (g.rush > 0 ? 1.5 : 1) * (S.toggles["gather.breaktime"] && has("gather.breaktime") ? 0.2 : 1);
      g.st = "tele";
      if (g.t >= U("gather.teleport").time) {
        g.t = 0;
        // blink to a column, weighted by height
        const tot = pileTotal();
        if (tot > 0) {
          let r = Math.random() * tot, col = 0;
          for (; col < N; col++) { r -= S.pile[col]; if (r <= 0) break; }
          col = Math.min(col, N - 1); g.pos = col;
          let load = 0;
          for (let d = 0; d < N && load < cap; d++) for (const cc of [col - d, col + d]) if (cc >= 0 && cc < N && load < cap) load += take(cc, cap - load);
          if (load > 0) { deliver(g, load); fx({ k: "collect", col, n: Math.min(5, Math.ceil(load)) }); }
        }
      }
      return;
    }
    if (g.st === "tele") { g.st = "back"; }
    if (g.st === "out") {
      const from = g.pos; g.pos = Math.max(0, g.pos - speed * dt);
      for (let c = Math.floor(from); c >= Math.floor(g.pos) && g.load < cap; c--) if (c >= 0 && c < N) g.load += take(c, cap - g.load);
      if (g.load >= cap - 1e-6 || g.pos <= 0) {
        if (g.load > 0 && Math.random() < geetChance()) { flick(g.load); g.load = 0; if (g.pos > 0) return; }
        g.st = "back";
      }
    } else if (g.st === "back") {
      g.pos = Math.min(N - 1, g.pos + speed * dt);
      if (g.pos >= N - 1) { g.st = "deliver"; g.t = synergy("mindToGather") ? 0 : u.deliverTime; }
    } else if (g.st === "deliver") {
      g.t -= dt;
      if (g.t <= 0) { if (g.load > 0) deliver(g, g.load); g.load = 0; g.st = "out"; }
    }
  }
  function deliver(g, load) {
    collect(load, "gather"); A._gatherFrags += load;
    if (has("gather.deliveryRush")) g.rush = U("gather.deliveryRush").time;
  }
  function tickGather(dt) {
    if (!learned("gather") || !AG.gather.length) return;
    const cap = gatherCap();
    for (const g of AG.gather) stepGatherer(g, dt, cap);
  }
  function timeshiftPush() {
    if (!TAL("timeshiftDelivery")) return;
    if (learned("gather")) { const cap = gatherCap(); for (const g of AG.gather) stepGatherer(g, 0.5, cap); }
    AG.carveT += 0.5;
  }

  /* ------------------------------------------------------------ RANGED */
  function shootCharm(type) {
    const r = D("ranged"); const a = r.ammo[type];
    switch (type) {
      case "basic": deal("ranged", a.damage, a.range); stick(); break;
      case "comet": deal("ranged", a.damage, a.range); break;
      case "ember": { const d = deal("ranged", a.damage, a.range); addBurn(d); stick(); break; }
      case "frost": deal("ranged", a.damage, a.range); frostHit(); stick(); break;
      case "star": S.status.empower += a.charges; fx({ k: "shot", src: "ranged", n: 1 }); break;
    }
  }
  function stick() {
    const ch = TAL("arrowsLastHurrah") ? 0.05 : D("ranged").behavior.stickChance;
    if (Math.random() < ch && AG.stuck.length < 300) AG.stuck.push({ t: D("ranged").behavior.stuckLifetime });
  }
  function tickRanged(dt) {
    if (!learned("ranged")) return;
    const b = D("ranged").behavior;
    AG.carveT += dt;
    while (AG.carveT >= b.carveTime) {
      AG.carveT -= b.carveTime;
      let w = AG.wands[0]; for (const x of AG.wands) if (x.arrows < w.arrows) w = x;
      w.arrows += b.stackSize;
    }
    AG.wands.forEach((w, i) => {
      if (w.arrows <= 0) { w.t = 0; return; }
      w.t += dt;
      const iv = b.fireIntervals[i] / (i === 0 ? 1 + b.firstWandHaste * w.arrows : 1);
      while (w.t >= iv && w.arrows > 0) {
        w.t -= iv; w.arrows--;
        shootCharm(S.ammo.active);
        if (TAL("deals")) shootCharm(S.ammo.active);
        fx({ k: "wand", i });
      }
    });
    for (let i = AG.stuck.length - 1; i >= 0; i--) {
      AG.stuck[i].t -= dt;
      if (AG.stuck[i].t <= 0) { AG.stuck.splice(i, 1); if (TAL("arrowsLastHurrah")) deal("ranged", 120, [7, 10]); }
    }
    if (TAL("returnToSender") && S.status.watchers.length && AG.stuck.length) {
      AG.rtsT += dt;
      if (AG.rtsT > 2) { AG.rtsT = 0; AG.stuck.pop(); if (Math.random() < 1 / 3) AG.wands[0].arrows++; }
    }
  }

  /* ------------------------------------------------------------ LEAP */
  function tickLeap(dt) {
    if (!learned("leap") || !AG.leap.length) return;
    const d = D("leap"), u = d.unit;
    let impactsBurning = 0;
    for (const a of AG.leap) {
      a.t -= dt;
      if (a.t > 0) continue;
      if (a.ph === "rise") { a.ph = "fall"; a.t = u.fallTime; continue; }
      // impact
      const burning = S.status.burn > 0;
      if (burning) impactsBurning++;
      const echoes = lvl("leap.timeshift") + (synergy("mindToLeap") ? 2 : 0);
      const hits = 1 + echoes;
      let dmg = u.damage + (has("leap.concentration") ? U("leap.concentration").value * AG.leap.length : 0);
      if (has("leap.ultraboost")) dmg *= U("leap.ultraboost").value;
      const range = has("leap.concentration") ? U("leap.concentration").range : u.range;
      for (let h = 0; h < hits; h++) { deal("leap", dmg, range); if (h > 0) timeshiftPush(); }
      if (has("leap.pocketRockets")) {
        const pr = U("leap.pocketRockets");
        const n = TAL("pocketRocketTimeshift") ? pr.value * hits + echoes : pr.value;
        for (let i = 0; i < n; i++) deal("leap", pr.damage, pr.range, { pure: true, rocket: true });
        if (synergy("digToLeap") && Math.random() < 0.05) for (const h of AG.dig) fling(Math.floor(h.col), 50, 10, "dig");
      }
      if (has("leap.weakspots") && S.weak.list.length && Math.random() < U("leap.weakspots").chance) popWeakspot(0, "leap");
      a.ph = "rise"; a.t = u.riseTime * (TAL("batheInFire") && burning ? 0.35 : 1);
      fx({ k: "meteor" });
    }
    if (impactsBurning) {
      AG.burningHits.push({ t: S.life.time, n: impactsBurning });
      AG.burningHits = AG.burningHits.filter((e) => S.life.time - e.t < 1);
      if (AG.burningHits.reduce((a, e) => a + e.n, 0) >= 10) unlockAch("tenBurningMeteors");
    }
  }

  /* ------------------------------------------------------------ DIG */
  function tickDig(dt) {
    if (!learned("dig") || !AG.dig.length) return;
    const u = D("dig").unit;
    const H = pileH();
    const [peak, peakCol] = maxCol();
    const width = (U("dig.width") ? U("dig.width").start : 3) + lvl("dig.width") * (U("dig.width") ? U("dig.width").value : 2);
    let rate = u.digRate * Math.pow(2, lvl("dig.improved"));
    if (TAL("hikingBuddy")) rate *= 1.5;
    if (synergy("strikeToDig")) rate *= 1.2;
    let dist = u.throwDistance * (synergy("strikeToDig") ? 1.2 : 1);
    if (TAL("higherThePile") && peak >= 0.7 * H) dist *= 2;
    // king
    if (has("dig.king")) {
      const k = S.king;
      if (peak < 0.1 * H) {
        if (k.idx >= 0) { if (TAL("descentOfTheKing")) S.kingBuff = 180; k.idx = -1; k.crowns = 0; }
      } else {
        if (k.idx < 0 || k.idx >= AG.dig.length) {
          const i = AG.dig.findIndex((h) => h.st === "dig" && Math.abs(h.col - peakCol) <= 1);
          if (i >= 0) { k.idx = i; k.crowns = 1; k.t = 0; }
        } else {
          k.t += dt;
          if (k.t >= U("dig.king").time && k.crowns < U("dig.king").maxCrowns && Math.abs(AG.dig[k.idx].col - peakCol) <= 1) { k.crowns++; k.t = 0; }
        }
      }
    }
    AG.dig.forEach((h, i) => {
      if (h.st === "climb") {
        h.t -= dt;
        if (h.t <= 0) { h.st = "dig"; h.ret = 2; h.col = peakCol + (Math.random() * 3 - 1.5); }
        return;
      }
      h.ret -= dt;
      if (h.ret <= 0) { // re-target the peak
        if (Math.abs(h.col - peakCol) > 2) { h.st = "climb"; h.t = (u.climbTime * Math.abs(h.col - peakCol)) / N; }
        h.ret = 2;
      }
      const crown = S.king.idx === i ? Math.pow(2, S.king.crowns) : 1;
      let amt = rate * crown * dt;
      const c0 = Math.round(h.col) - Math.floor(width / 2);
      for (let c = c0; c < c0 + width; c++) {
        if (c < 0 || c >= N) continue;
        const got = fling(c, amt / width, dist, "dig");
        A._digFrags += c + dist >= N ? got : 0;
      }
    });
  }

  /* ------------------------------------------------------------ FAMILIARS */
  function tickFamiliar(dt) {
    if (learned("familiar") && AG.familiar.length) {
      const u = D("familiar").unit;
      const big = TAL("droneCapacity");
      const cycle = (u.cycleTime / (has("familiar.thrusters") ? U("familiar.thrusters").value : 1)) * (big ? 2 : 1);
      const blocked = new Set(AG.dig.map((h) => Math.round(h.col)));
      for (const f of AG.familiar) {
        f.t += dt;
        if (f.t < cycle) continue;
        f.t = 0;
        let col = -1, best = 0;
        const mode = TAL("droneTarget") ? ["tall", "far", "near"][Math.floor(Math.random() * 3)] : "tall";
        if (mode === "tall") { for (let i = 0; i < N; i++) if (!blocked.has(i) && S.pile[i] > best) { best = S.pile[i]; col = i; } }
        else if (mode === "far") { for (let i = 0; i < N; i++) if (!blocked.has(i) && S.pile[i] > 1) { col = i; break; } }
        else { for (let i = N - 1; i >= 0; i--) if (!blocked.has(i) && S.pile[i] > 1) { col = i; break; } }
        if (col < 0) continue;
        f.col = col;
        const got = take(col, u.capacity * (big ? 2 : 1));
        const eaten = got * u.eat;
        const kept = got - eaten;
        collect(kept, "familiar");
        A._famFrags += kept; A._eatFrags += eaten;
        if (has("familiar.messy")) for (const c of [col - 1, col + 1]) if (c >= 0 && c < N) fling(c, U("familiar.messy").value / 2, 6, "familiar");
        fx({ k: "collect", col, n: Math.min(5, Math.ceil(kept)) });
      }
    }
    if (S.babies.length) {
      AG.babyT += dt;
      const iv = learned("familiar") ? D("familiar").unit.babyInterval : 3;
      if (AG.babyT >= iv) {
        AG.babyT = 0;
        const hits = has("familiar.schooling") ? Math.max(2, Math.floor(S.comboAvg / 5 + 2)) : 1;
        for (const b of S.babies) for (let h = 0; h < hits; h++) deal("familiar", b, [0, 5]);
      }
    }
  }

  /* ------------------------------------------------------------ INSIGHT */
  function popWeakspot(i, src) {
    const ds = U("insight.discovery"); if (!ds) return;
    S.weak.list.splice(i, 1);
    deal(src === "click" ? "insight" : src, ds.damage * (has("insight.exploit") ? U("insight.exploit").value : 1), ds.range);
    if (has("insight.frequency")) momentumAdd(U("insight.frequency").value);
    fx({ k: "flaw" });
  }
  function tickInsight(dt) {
    if (!learned("insight")) return;
    if (has("insight.discovery")) {
      const ds = U("insight.discovery");
      let speed = 1;
      const w = S.status.watchers.length;
      if (has("elixir.gaze") && w > 0) speed += 0.4 + 0.2 * (Math.min(w, 5) - 1);
      S.weak.timer += dt * speed;
      const iv = has("insight.frequency") ? U("insight.frequency").time : ds.time;
      const max = TAL("explosiveExposition") ? 1000 : ds.max;
      while (S.weak.timer >= iv) {
        S.weak.timer -= iv;
        if (S.weak.list.length < max) S.weak.list.push({ x: A.rand(-0.32, 0.32), y: A.rand(-0.35, 0.3) });
      }
    }
    if (has("insight.lantern")) {
      if (S.loose.length) {
        AG.lanternT += dt * (TAL("agitatedZybe") ? 2 : 1);
        if (AG.lanternT >= U("insight.lantern").time) { AG.lanternT = 0; A.clickEssence(0); }
      } else if (has("insight.sentry")) {
        const s = U("insight.sentry");
        AG.sentryT += dt;
        const gat = TAL("gatlingBalloon");
        const iv = gat ? s.interval / 5 : s.interval;
        while (AG.sentryT >= iv) { AG.sentryT -= iv; deal("insight", (gat ? 2 : s.damage) * Math.pow(2, S.loc), s.range, { pure: true }); }
      }
    }
  }

  /* ------------------------------------------------------------ HEAVY */
  function tickHeavy(dt) {
    if (!learned("heavy")) return;
    const d = D("heavy");
    const dbl = Math.pow(2, S.loc);
    const gren = has("heavy.grenades") ? U("heavy.grenades") : null;
    const grenade = () => {
      deal("heavy", gren.damage * dbl, gren.range, { pure: true });
      if (TAL("explosiveExposition")) S.weak.timer += 3;
    };
    for (const kind of ["rifle", "gatling"]) {
      const u = d.units[kind];
      for (const g of AG[kind]) {
        if (g.ammo <= 0) {
          g.rl -= dt;
          if (g.rl <= 0) {
            if (gren) grenade();
            g.ammo = u.burst * (kind === "gatling" && has("heavy.hopper") ? U("heavy.hopper").value : 1);
            g.rl = u.reloadTime * (has("heavy.steady") ? U("heavy.steady").value : 1);
          }
          continue;
        }
        g.t += dt;
        while (g.t >= u.shotInterval && g.ammo > 0) {
          g.t -= u.shotInterval; g.ammo--;
          if (kind === "rifle") {
            if (TAL("modernWarfare") && gren) {
              if (TAL("futureToTheBack")) { unlockAch("grenadeCharms"); shootCharm(Math.random() < 0.5 ? "ember" : "frost"); }
              grenade();
            } else if (TAL("futureToTheBack") && D("ranged")) shootCharm(Math.random() < 0.5 ? "ember" : "frost");
            else deal("heavy", u.damage * dbl, u.range, { pure: true });
          } else {
            if (TAL("futureToTheBack") && D("ranged")) shootCharm("basic");
            else deal("heavy", u.damage * dbl, u.range, { pure: true });
            if (TAL("rocketGatler") && Math.random() < 0.1) deal("barrage", B_barrage().damage, B_barrage().range, { pure: true, rocket: true });
          }
        }
      }
    }
  }

  /* ------------------------------------------------------------ TELEKINESIS */
  function tickTelekinesis(dt) {
    if (!learned("telekinesis") || !units("telekinesis")) return;
    const u = D("telekinesis").unit;
    const w = A.window("f", u.window);
    const n = units("telekinesis");
    let rate = n * u.share * (synergy("gatherToMind") ? 2 : 1) * (w.gather || 0);
    if (has("telekinesis.familiarAttune")) rate += n * u.share * (synergy("familiarToMind") ? 2 : 1) * (w.familiar || 0);
    if (has("telekinesis.earthAttune")) rate += n * u.share * (synergy("digToMind") ? 2 : 1) * (w.dig || 0);
    if (TAL("dontEatThat")) rate += n * u.share * (S.eatWindow || 0);
    rate /= u.window;
    const got = takeSpread(rate * dt);
    if (got > 0) { collect(got, "telekinesis"); if (Math.random() < 0.2) fx({ k: "lift" }); }
  }

  /* ------------------------------------------------------------ ELIXIR */
  function tickElixir(dt) {
    if (!learned("elixir")) return;
    const b = D("elixir").behavior;
    AG.brewT += dt * (has("elixir.fertile") ? 2 : 1);
    if (AG.brewT < b.brewTime) return;
    AG.brewT = 0;
    if (S.toggles.blue) { S.status.watchers.push(S.status.burn > 0 ? b.watcherTimeBurning : b.watcherTime); fx({ k: "watcher" }); }
    if (S.toggles.green) { S.status.acid = b.acidTime; fx({ k: "acid" }); }
    if (S.toggles.red) {
      const times = has("elixir.quake") ? 2 : 1;
      for (let t = 0; t < times; t++) {
        let power = b.shockwaveGlyphs * M.total + (has("elixir.quake") ? 0.4 * A.dmgPerSec() * 60 : 0);
        for (let c = 0; c < N && power > 0; c++) {
          const moved = fling(c, power, 10, "elixir");
          if (!TAL("infiniteReverberation")) power -= moved;
          else if (moved <= 0 && c > N / 2) break;
        }
      }
      fx({ k: "shock" });
    }
  }

  /* ------------------------------------------------------------ BARRAGE */
  function tickBarrage(dt) {
    if (!learned("barrage")) return;
    const b = B_barrage();
    while (S.silo >= b.launchCost) {
      S.silo -= b.launchCost;
      const stars = 1 + lvl("barrage.xStars");
      const shards = b.splits + lvl("barrage.yStars") * (U("barrage.yStars") ? U("barrage.yStars").value : 8);
      if (TAL("projectConstellation")) AG.constQueue += stars * shards;
      else { for (let i = 0; i < stars * shards; i++) deal("barrage", b.damage, b.range, { pure: true, rocket: true }); fx({ k: "stars", n: stars }); }
    }
    if (TAL("projectConstellation")) {
      AG.constT += dt;
      if (AG.constT >= 20) {
        AG.constT = 0;
        if (AG.constQueue > 0) {
          for (let i = 0; i < AG.constQueue; i++) deal("barrage", b.damage, [3, 7], { pure: true, rocket: true });
          while (S.weak.list.length) popWeakspot(0, "barrage");
          AG.constQueue = 0; fx({ k: "stars", n: 6 });
        }
      }
    }
  }

  /* ------------------------------------------------------------ STATUSES */
  function tickStatus(dt) {
    const st = S.status, bs = B.statuses;
    if (st.burn > 0) {
      const iv = bs.burn.tickInterval / (TAL("superhot") ? 6 : 1);
      st.burnT += dt;
      while (st.burnT >= iv && st.burn > 0) {
        st.burnT -= iv;
        let tick = Math.max(0.5, st.burn * bs.burn.tickFraction);
        tick = Math.min(tick, st.burn); st.burn -= tick;
        if (st.burn < 0.5) st.burn = 0;
        deal("status", tick * (TAL("superhot") ? 2.5 : 1), TAL("popcorn") ? [8, 9] : bs.burn.range, { pure: true, noEmpower: true });
      }
    }
    if (st.frozen > 0) { st.frozen -= dt; if (st.frozen <= 0) shatter(); }
    if (st.immune > 0) st.immune -= dt;
    if (st.acid > 0) st.acid -= dt;
    if (st.vulnerable > 0) st.vulnerable -= dt;
    for (let i = st.watchers.length - 1; i >= 0; i--) { st.watchers[i] -= dt; if (st.watchers[i] <= 0) st.watchers.splice(i, 1); }
    if (S.kingBuff > 0) S.kingBuff -= dt;
  }

  /* ------------------------------------------------------------ MOMENTUM */
  function tickMomentum(dt) {
    const m = S.mom, mb = B.momentum;
    if (has("oath.fury")) { m.tier = mb.maxTiers; momentumAdd(dt); return; }
    m.idle += dt;
    if (m.idle > mb.decayDelay) {
      m.clicks -= mb.decayPerSecond * dt;
      if (m.clicks < 0) { if (m.tier > 0) { m.tier--; m.clicks += mb.clicksPerFill; } else m.clicks = 0; }
    }
  }

  /* ------------------------------------------------------------ RECLAIM + COLLAPSE */
  function tickReclaim(dt) {
    const H = pileH();
    const [peak] = maxCol();
    if (S.loc + 1 >= B.reclamation.fromLocation && peak > 0) {
      let rate = B.reclamation.base * (Math.exp((B.reclamation.steepness * peak) / H) - 1);
      if (TAL("biggerPile")) rate *= 0.8;
      let amt = rate * dt;
      if (has("insight.nullify")) {
        const avail = A._collectedTick + S.nullBuffer;
        const mit = Math.min(amt, avail);
        S.nullBuffer = Math.min(avail - mit, rate * 60 + 1000);
        amt -= mit;
      }
      if (amt > 0) {
        let left = amt, got = 0;
        for (let guard = 0; guard < 6 && left > 1e-6; guard++) {
          let col = -1;
          if (TAL("reclamationMitigation")) { for (let i = 0; i < N; i++) if (S.pile[i] > 1e-6) { col = i; break; } }
          else col = maxCol()[1];
          if (col < 0) break;
          const t = take(col, left); left -= t; got += t;
        }
        if (got > 0) {
          S.reclaimLog.push({ t: S.life.time, n: got });
          S.reclaimLog = S.reclaimLog.filter((e) => S.life.time - e.t < 10);
          if (has("oath.reversal")) spray(got * U("oath.reversal").value, [0, 10], "status");
          AG.reclaimViz = (AG.reclaimViz || 0) + got;
        }
      }
    }
    const [p2] = maxCol();
    if (p2 >= H) {
      if (S.loc < lastLoc()) compress();
      else for (let i = 0; i < N; i++) S.pile[i] = Math.min(S.pile[i], H);
    }
  }
  function compress() {
    S.pile.fill(0);
    const now = S.life.time;
    let drops = 1;
    if (has("insight.agitator")) {
      if (now - S.life.lastCE <= U("insight.agitator").window) S.life.ceStreak++; else S.life.ceStreak = 0;
      drops += Math.min(U("insight.agitator").max, S.life.ceStreak);
    }
    S.life.lastCE = now;
    for (let i = 0; i < drops; i++) dropEssence();
    if (S.loc === 0 && S.life.firstClick >= 0 && now - S.life.firstClick <= 300) unlockAch("fastCompression");
    S.loc++; S.stats.compressions++;
    unlockAch("firstCompression");
    // imps fade into implings
    const n = AG.familiar.length;
    S.babies = [];
    for (let i = 0; i < n * (TAL("droneCapacity") ? 2 : 1); i++) S.babies.push(Math.pow(4, S.loc));
    if (n >= 20) unlockAch("twentyFamiliarsDie");
    S.units.familiar = 0; S.famBoughtLoc = 0; AG.familiar.length = 0;
    if (S.toggles["gather.breaktime"] && has("gather.breaktime")) { S.breakBonus = true; S.toggles["gather.breaktime"] = false; }
    if (S.king.idx >= 0 && TAL("descentOfTheKing")) S.kingBuff = 180;
    S.king = { crowns: 0, t: 0, idx: -1 };
    fx({ k: "travel", loc: S.loc, text: A.tpl(C.text.travelled, { location: C.locations[S.loc].name }) });
  }
  function dropEssence() {
    S.loose.push({ x: A.rand(0.3, 0.7), y: A.rand(0.15, 0.4), age: 0 });
    S.essenceSeen = true;
    fx({ k: "toast", text: A.tpl(C.text.essenceDropped, { essence: C.words.essence.name }) });
  }

  /* ------------------------------------------------------------ TALENT POINTS */
  A.tpThreshold = (n) => B.talentPoints.a * Math.pow(B.talentPoints.b, n) + B.talentPoints.c;
  A.tpProgress = function () {
    const sum = sumObj(A.window("c", B.talentPoints.window));
    return sum / B.talentPoints.window + S.tp.gray;
  };
  function tickTP() {
    if (S.life.time < B.talentPoints.window) return;
    const p = A.tpProgress();
    while (p >= A.tpThreshold(S.tp.total + S.tp.pending)) S.tp.pending++;
  }
  A.rebirth = function () {
    const keep = { tp: S.tp, stats: S.stats, ach: S.ach };
    keep.tp.gray = sumObj(A.window("c", B.talentPoints.window)) / B.talentPoints.window;
    keep.tp.total += keep.tp.pending; keep.tp.pending = 0;
    // keep only talents that are affordable & unlocked
    const valid = [];
    for (const id of keep.tp.loadout) { const t = C.talents[id]; if (t && !t.free && keep.tp.total >= (B.talentGroups[t.group] || 0) && valid.length < keep.tp.total) valid.push(id); }
    keep.tp.loadout = valid; keep.tp.equipped = valid.slice();
    keep.stats.rebirths++;
    S = A.S = fresh(keep);
    if (TAL("biggerPile")) S.pointsBonus += 5;
    if (TAL("prestigeExpedience")) S.pointsBonus += S.tp.equipped.length;
    if (TAL("zybeMastery")) dropEssence();
    rebuildAgents(); computeMult();
    fx({ k: "travel", loc: 0, text: C.game.tagline });
  };
  A.setLoadout = function (id, on) {
    const t = C.talents[id]; if (!t || t.free) return;
    const L = S.tp.loadout;
    const i = L.indexOf(id);
    if (on && i < 0) { if (L.length < S.tp.total + S.tp.pending && S.tp.total + S.tp.pending >= (B.talentGroups[t.group] || 0)) L.push(id); }
    else if (!on && i >= 0) L.splice(i, 1);
  };

  /* ------------------------------------------------------------ ACHIEVEMENTS */
  function unlockAch(when) {
    for (const id in C.achievements) {
      const a = C.achievements[id];
      if (a.enabled === false || S.ach[id]) continue;
      if (a.when === when) { S.ach[id] = Date.now(); fx({ k: "ach", id }); }
    }
  }
  A.unlockAch = unlockAch;
  function checkAch() {
    if (S.pointsSpent > 0) unlockAch("firstPoint");
    if (S.essence >= 3) unlockAch("threeEssence");
    if (S.essenceLife >= 20) unlockAch("twentyEssence");
    if (units("strike") >= 100) unlockAch("hundredStrike");
    if (S.stats.rebirths > 0) unlockAch("firstRebirth");
    if (S.tp.total >= 10) unlockAch("tenTalentPoints");
    const c = A.window("c");
    let best = null, bv = 0; for (const k in c) if (c[k] > bv) { bv = c[k]; best = k; }
    if (best === "dig" && bv > 0) unlockAch("digTopCollector");
    for (const id in C.achievements) {
      const a = C.achievements[id];
      if (a.enabled === false || S.ach[id] || typeof a.when !== "object") continue;
      if ((S.stats[a.when.stat] || 0) >= a.when.atLeast) { S.ach[id] = Date.now(); fx({ k: "ach", id }); }
    }
  }

  /* ------------------------------------------------------------ MAIN TICK */
  let achT = 0;
  A.tick = function (dt) {
    if (S.won) return;
    A._collectedTick = 0; A._gatherFrags = 0; A._famFrags = 0; A._digFrags = 0; A._eatFrags = 0;
    S.life.time += dt; S.stats.playTime += dt;
    computeMult();
    tickMomentum(dt); tickStatus(dt);
    tickStrike(dt); tickGather(dt); tickRanged(dt); tickLeap(dt); tickDig(dt); tickFamiliar(dt);
    tickInsight(dt); tickHeavy(dt); tickTelekinesis(dt); tickElixir(dt); tickBarrage(dt);
    tickReclaim(dt);
    S.eatWindow = (S.eatWindow || 0) * Math.exp(-dt / 60) + A._eatFrags;
    for (const e of S.loose) e.age += dt;
    if (TAL("strengthInNumbers")) {
      S.sinTimer += dt;
      if (S.sinTimer >= 600) { S.sinTimer = 0; S.pointsBonus++; }
      if (S.toggles.autoCapacity) { const c = A.upgCost("reserve.capacity"); if (c.currency <= S.cur * 0.25) A.buyUpgrade("reserve.capacity"); }
    }
    tickTP();
    achT += dt; if (achT > 1) { achT = 0; checkAch(); }
  };

  /* ------------------------------------------------------------ SAVE */
  A.save = function () {
    S.lastSave = Date.now();
    try { localStorage.setItem(C.game.saveKey, JSON.stringify(S)); } catch (e) {}
  };
  A.exportSave = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  A.importSave = function (str) {
    const obj = JSON.parse(decodeURIComponent(escape(atob(str.trim()))));
    load(obj); A.save();
  };
  function load(obj) {
    const base = fresh();
    S = A.S = Object.assign(base, obj);
    for (const k of ["status", "weak", "mom", "life", "tp", "stats", "toggles", "ammo", "king"]) S[k] = Object.assign(fresh()[k], obj[k] || {});
    if (!Array.isArray(S.pile) || S.pile.length !== N) { const p = new Array(N).fill(0); (S.pile || []).forEach((v, i) => { if (i < N) p[i] = v; }); S.pile = p; }
    rebuildAgents(); computeMult();
  }
  A.wipe = function () { S = A.S = fresh(); rebuildAgents(); computeMult(); A.save(); };

  A.fastForward = function (seconds) {
    const before = S.cur, beforeTotal = S.stats.totalCollected;
    A.fxOn = false;
    const step = 0.25;
    let t = 0;
    while (t < seconds) { A.tick(Math.min(step, seconds - t)); t += step; }
    A.fxOn = true; A.fx.length = 0;
    return { gained: S.stats.totalCollected - beforeTotal, net: S.cur - before };
  };

  A.init = function (cfg) {
    C = A.C = cfg; B = cfg.balance; N = B.field.columns;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(C.game.saveKey) || "null"); } catch (e) {}
    if (saved) load(saved); else { S = A.S = fresh(); rebuildAgents(); computeMult(); }
    let offline = null;
    if (saved && saved.lastSave) {
      const secs = Math.min((Date.now() - saved.lastSave) / 1000, B.offline.maxMinutes * 60) * (B.offline.efficiency ?? 1);
      if (secs > 30) offline = { secs, ...A.fastForward(secs) };
    }
    return offline;
  };
  /* A character stat = ranks in a discipline, or upgrades learned if it has no ranks. */
  A.statValue = function (k) {
    const d = D(k); if (!d || !learned(k)) return 0;
    if (d.units) return Object.keys(d.units).reduce((a, u) => a + units(u), 0);
    if (d.unit) return units(k);
    let n = 0; for (const u in d.upgrades || {}) n += lvl(k + "." + u);
    if (d.ammo) n += Object.keys(S.ammo.owned).length - 1;
    return n;
  };
  A.D = D; A.U = U; A.lvl = lvl; A.has = has; A.learned = learned; A.units = units;
})();
