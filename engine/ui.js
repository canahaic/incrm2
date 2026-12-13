/* ============================================================================
   UI — header HUD, side panel tabs, toasts and dialogs. All text from config.
   ========================================================================== */
(function () {
  const A = (window.ARC = window.ARC || {});
  let C, tab = "disciplines", sig = "", dyn = [];
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => A.esc(s);
  const T = () => C.text;
  /* Every remaining UI word, overridable in config.text.ui */
  const X = (k, d) => (C.text.ui && C.text.ui[k] !== undefined ? C.text.ui[k] : d);

  /* ----------------------------------------------------------- formatting */
  function costHTML(c, id) {
    const W = C.words; const p = [];
    if (c.currency > 0) p.push(`<span data-k="currency">${A.imgTag(W.currency.icon, "ci")}${A.fmt(c.currency)}</span>`);
    if (c.points > 0) p.push(`<span data-k="points">${A.imgTag(W.points.icon, "ci")}${A.fmt(c.points)}</span>`);
    if (c.essence > 0) p.push(`<span data-k="essence">${A.imgTag(W.essence.icon, "ci")}${A.fmt(c.essence)}</span>`);
    return p.length ? p.join("") : `<span>${esc(X("free", "Free"))}</span>`;
  }
  function markCost(el, c) {
    if (!el) return;
    const S = A.S;
    for (const s of el.querySelectorAll("[data-k]")) {
      const k = s.dataset.k;
      const ok = k === "currency" ? S.cur >= c.currency : k === "points" ? A.pointsFree() >= c.points : S.essence >= c.essence;
      s.classList.toggle("no", !ok);
    }
  }
  const rangeTxt = (r) => (r ? `${r[0]}–${r[1]}` : "");
  function desc(text, o = {}, extra = {}) {
    return A.tpl(text, Object.assign({
      value: o.value, percent: o.value !== undefined ? Math.round(o.value * 100) : undefined, time: o.time, max: o.max,
      damage: o.damage, range: rangeTxt(o.range), housing: o.housing,
    }, extra));
  }

  /* ----------------------------------------------------------- HUD */
  function buildHUD() {
    const W = C.words;
    $("#hud").innerHTML = `
      <div class="brand"><h1>${esc(C.game.title)}</h1><div class="loc" id="h-loc"></div></div>
      <div class="res">
        <div class="r big" title="${esc(W.currency.name)}">${A.imgTag(W.currency.icon, "ri")}<b id="h-cur"></b><small id="h-cps"></small></div>
        <div class="r" title="${esc(W.points.name)} (free / ${esc(W.knowledge)})">${A.imgTag(W.points.icon, "ri")}<b id="h-pts"></b></div>
        <div class="r" title="${esc(W.essence.name)}">${A.imgTag(W.essence.icon, "ri")}<b id="h-ess"></b></div>
      </div>
      <div class="meters">
        <div class="meter"><span>${esc(W.multiplier)} <b id="h-mult"></b></span><i><em id="h-mom"></em></i><small>${esc(W.momentum)}</small></div>
        <div class="meter tp"><span>${A.imgTag(W.talentPoint.icon, "ci")}${esc(W.talentPoint.plural)} <b id="h-tp"></b></span><i><em id="h-tpbar"></em></i><small id="h-tpnext"></small></div>
      </div>
      <button class="hold" data-hold="rebirth" id="h-rebirth"><span>${esc(T().holdToRebirth)}</span></button>`;
  }
  function updateHUD() {
    const S = A.S, W = C.words;
    $("#h-loc").textContent = `${S.loc + 1}/${C.locations.length} · ${C.locations[S.loc].name}`;
    $("#h-cur").textContent = A.fmt(S.cur);
    $("#h-cps").textContent = "+" + A.fmt(A.collPerSec()) + T().perSecond;
    $("#h-pts").textContent = `${A.fmt(A.pointsFree())} / ${A.fmt(A.pointsTotal())}`;
    $("#h-ess").textContent = A.fmt(S.essence);
    $("#h-mult").textContent = "×" + A.M.total.toFixed(2);
    const mb = C.balance.momentum;
    $("#h-mom").style.width = ((S.mom.tier + S.mom.clicks / mb.clicksPerFill) / mb.maxTiers) * 100 + "%";
    $("#h-tp").textContent = S.tp.total + (S.tp.pending ? ` (+${S.tp.pending})` : "");
    const need = A.tpThreshold(S.tp.total + S.tp.pending), have = A.tpProgress();
    $("#h-tpbar").style.width = Math.min(100, (have / need) * 100) + "%";
    $("#h-tpnext").textContent = A.tpl(T().tpProgress, { rate: A.fmt(need) + " " + W.currency.name });
  }

  /* ----------------------------------------------------------- spellbook */
  function upgradeRow(dk, uk, u) {
    const path = dk + "." + uk, S = A.S;
    const l = A.lvl(path), maxed = A.upgMaxed(path);
    const cap = u.repeatable ? (u.max ? `${l}/${u.max}` : `${l}`) : u.max ? `${l}/${u.max}` : "";
    const next = dk === "gather" && uk === "speed" ? 2 + l : undefined;
    const du = A.D(dk).unit || {};
    let d = desc(u.description, u, { next, time: u.time ?? du.meditateTime });
    let right;
    if (u.oath && A.has(path)) right = `<span class="tag on">${esc(X("sworn", "Sworn"))}</span>`;
    else if (maxed && u.toggle) right = `<button class="tog ${S.toggles[path] ? "on" : ""}" data-act="toggle:${path}">${S.toggles[path] ? T().toggleOn : T().toggleOff}</button>`;
    else if (maxed) right = `<span class="tag">✓</span>`;
    else {
      const id = "u-" + path.replace(".", "-");
      right = `<button class="buy" id="${id}" data-act="upg:${path}">${costHTML(A.upgCost(path))}</button>`;
      dyn.push(() => { const b = document.getElementById(id); if (!b) return; const c = A.upgCost(path); b.innerHTML = costHTML(c); markCost(b, c); b.disabled = !A.canPay(c) || (path === "finale.cast" && !A.canBuyCast()); });
    }
    if (path === "finale.cast" && !maxed) d += ` <em class="warn">${A.canBuyCast() ? "" : esc(X("needFullPile", "The " + C.words.pile.toLowerCase() + " must be full."))}</em>`;
    return `<div class="row">${u.icon ? A.imgTag(u.icon, "ui") : A.slotTag(null, dk + "-" + uk)}<div class="rt"><b>${esc(u.name)} ${cap ? `<small>${esc(T().level)} ${cap}</small>` : ""}</b><p>${esc(d)}</p></div>${right}</div>`;
  }
  function unitRow(dk, kind) {
    const d = A.D(dk), u = A.unitDef(dk, kind), key = kind || dk;
    const id = "n-" + key;
    dyn.push(() => {
      const b = document.getElementById(id); if (!b) return;
      const c = A.unitCost(dk, kind); b.innerHTML = costHTML(c); markCost(b, c);
      b.disabled = !A.canPay(c) || (u.max && A.units(key) >= u.max);
      const r = document.getElementById(id + "-c"); if (r) r.textContent = A.units(key);
    });
    return `<div class="row unit">${u.icon ? A.imgTag(u.icon, "ui") : A.slotTag(null, dk + "-" + (kind || "unit"), "ui", d.icon)}<div class="rt"><b>${esc(u.name)} <small>${esc(T().owned)} <span id="${id}-c">${A.units(key)}</span>${u.max ? "/" + u.max : ""}</small></b><p>${esc(desc(u.description, u))}</p></div><button class="buy" id="${id}" data-act="unit:${dk}${kind ? ":" + kind : ""}"></button></div>`;
  }
  function discBody(k) {
    const d = A.D(k), S = A.S;
    let h = "";
    if (k === "reserve") {
      h += upgradeRow(k, "capacity", d.upgrades.capacity);
      if (A.talentActive("strengthInNumbers")) h += `<div class="row"><div class="rt"><b>${esc(X("autoPrefix", "Auto-"))}${esc(d.upgrades.capacity.name)}</b></div><button class="tog ${S.toggles.autoCapacity ? "on" : ""}" data-act="toggle:autoCapacity">${S.toggles.autoCapacity ? T().toggleOn : T().toggleOff}</button></div>`;
      if (d.upgrades.extraCapacity && A.reqMet(d.upgrades.extraCapacity.requires)) h += upgradeRow(k, "extraCapacity", d.upgrades.extraCapacity);
      return h;
    }
    if (d.unit) h += unitRow(k);
    if (d.units) for (const kind in d.units) if (d.units[kind].enabled !== false) h += unitRow(k, kind);
    if (k === "ranged") {
      h += `<div class="sub">${esc(X("ammoHeading", "Ammo"))}</div>`;
      for (const t in d.ammo) {
        const a = d.ammo[t]; if (a.enabled === false) continue;
        let right;
        if (S.ammo.owned[t]) right = `<button class="tog ${S.ammo.active === t ? "on" : ""}" data-act="ammo:${t}">${S.ammo.active === t ? esc(X("loaded", "Loaded")) : esc(X("load", "Load"))}</button>`;
        else { const id = "a-" + t; const c = A.costAt(a.cost, 0); right = `<button class="buy" id="${id}" data-act="ammoBuy:${t}">${costHTML(c)}</button>`; dyn.push(() => { const b = document.getElementById(id); if (b) { markCost(b, c); b.disabled = !A.canPay(c); } }); }
        h += `<div class="row">${A.slotTag(a.icon, "ammo-" + t)}<div class="rt"><b>${esc(a.name)}</b><p>${esc(desc(a.description, a))}</p></div>${right}</div>`;
      }
    }
    if (k === "elixir") {
      h += `<div class="sub">${esc(X("brewsHeading", "Brews"))}</div>`;
      for (const b in d.brews) h += `<div class="row"><div class="rt"><b>${esc(d.brews[b].name)}</b><p>${esc(d.brews[b].description)}</p></div><button class="tog ${S.toggles[b] ? "on" : ""}" data-act="toggle:${b}">${S.toggles[b] ? T().toggleOn : T().toggleOff}</button></div>`;
    }
    if (k === "barrage") {
      h += `<div class="row"><div class="rt"><b>${esc(X("silo", "Silo"))}</b><p id="silo-t"></p></div><button class="tog ${S.toggles.barrage ? "on" : ""}" data-act="toggle:barrage">${S.toggles.barrage ? T().toggleOn : T().toggleOff}</button></div>`;
      dyn.push(() => { const e = document.getElementById("silo-t"); if (e) e.textContent = `${A.fmt(A.S.silo)} / ${A.fmt(d.behavior.launchCost)} ${C.words.fragment.name}`; });
    }
    if (d.upgrades) {
      let lockedShown = 0;
      for (const uk in d.upgrades) {
        const u = d.upgrades[uk]; if (u.enabled === false) continue;
        if (A.reqMet(u.requires)) h += upgradeRow(k, uk, u);
        else if (lockedShown++ < 2) h += `<div class="row locked"><div class="rt"><b>${esc(u.name)}</b><p>${esc(T().requires)}: ${esc(A.reqText(u.requires).join(", "))}</p></div></div>`;
      }
    }
    return h;
  }
  function discDescVars(d) {
    return {
      housing: d.housing, eat: d.unit && d.unit.eat !== undefined ? Math.round(d.unit.eat * 100) : undefined,
      share: d.unit && d.unit.share ? Math.round(d.unit.share * 100) : undefined,
      launch: d.behavior && d.behavior.launchCost ? A.fmt(d.behavior.launchCost) : undefined, splits: d.behavior && d.behavior.splits,
    };
  }
  function renderSpellbook() {
    const S = A.S; let h = "", lockedShown = 0;
    for (const k of A.DISC_ORDER) {
      const d = A.D(k); if (!d) continue;
      const dsc = esc(A.tpl(d.description, discDescVars(d)));
      const ranks = A.statValue(k);
      if (A.learned(k)) {
        h += `<details class="disc" data-k="${k}" ${openState(k) ? "open" : ""}><summary>${A.imgTag(d.icon, "di")}<span><b>${esc(d.name)}</b>${d.stat ? `<small>${esc(d.stat)} ${ranks}</small>` : ""}</span></summary><p class="dd">${dsc}</p>${discBody(k)}</details>`;
      } else if (d.unlock && A.reqMet(d.unlock.requires)) {
        const c = A.costAt(d.unlock.cost, 0), id = "l-" + k;
        dyn.push(() => { const b = document.getElementById(id); if (b) { markCost(b, c); b.disabled = !A.canPay(c); } });
        h += `<div class="disc new">${A.imgTag(d.icon, "di")}<div class="rt"><b>${esc(d.name)}</b><p>${dsc}</p></div><button class="buy" id="${id}" data-act="learn:${k}">${esc(T().learn)} ${costHTML(c)}</button></div>`;
      } else if (d.unlock && lockedShown++ < 3) {
        h += `<div class="disc locked"><img class="di" src="${A.placeholder("locked")}" alt=""><div class="rt"><b>???</b><p>${esc(T().requires)}: ${esc(A.reqText(d.unlock.requires).join(", "))}</p></div></div>`;
      }
    }
    return h;
  }
  const openMap = {};
  const openState = (k) => (openMap[k] === undefined ? true : openMap[k]);

  /* ----------------------------------------------------------- character */
  function renderCharacter() {
    const S = A.S, W = C.words, M = A.M;
    const stats = A.DISC_ORDER.map((k) => A.D(k)).filter((d) => d && d.stat);
    const rows = stats.map((d) => {
      const k = Object.keys(C.disciplines).find((x) => C.disciplines[x] === d);
      const n = A.statValue(k);
      return `<div class="stat"><span>${A.imgTag(d.icon, "ci")}${esc(d.stat)}</span><i><em style="width:${Math.min(100, n)}%"></em></i><b>${A.learned(k) ? n : "—"}</b></div>`;
    }).join("");
    const parts = [[X("base", "Base"), 1], [W.level, M.level], [W.momentum, M.momentum], [C.talents.strengthInNumbers ? C.talents.strengthInNumbers.name : "", M.sin], [C.statuses.watchers.name, M.notes], [X("crown", "Crown"), M.king], [C.talents.multiplierGrowth ? C.talents.multiplierGrowth.name : "", M.growth]].filter((p) => p[1] > 0);
    const syn = TAL("inspiration") ? Object.keys(C.synergies).map((id) => { const s = C.synergies[id]; return `<div class="row ${A.synergyActive(id) ? "" : "dim"}"><div class="rt"><b>${esc(s.name)}</b><p>${esc(s.description)}</p></div><span class="tag ${A.synergyActive(id) ? "on" : ""}">${A.synergyActive(id) ? esc(X("active", "Active")) : "—"}</span></div>`; }).join("") : "";
    return `<div class="char">${A.imgTag(C.game.characterImage, "portrait")}<div><h2>${esc(C.game.characterName)}</h2>
      <p class="big">${esc(W.level)} <b id="c-lvl">${S.pointsSpent}</b></p>
      <p>${esc(W.knowledge)} ${A.pointsTotal()} · ${esc(W.points.name)} ${esc(X("free", "free").toLowerCase())} ${A.pointsFree()}</p>
      <p>${esc(C.locations[S.loc].name)} — <em>${esc(C.locations[S.loc].description)}</em></p></div></div>
      <div class="sub">${esc(X("stats", "Stats"))}</div>${rows}
      <div class="sub">${esc(W.multiplier)} ×${M.total.toFixed(2)}</div>
      ${parts.map((p) => `<div class="stat"><span>${esc(p[0])}</span><b>+${p[1].toFixed(2)}</b></div>`).join("")}
      ${syn ? `<div class="sub">${esc(X("synergies", "Synergies"))}</div>${syn}` : ""}`;
  }
  const TAL = (id) => A.talentActive(id);

  /* ----------------------------------------------------------- talents */
  function renderTalents() {
    const S = A.S, W = C.words, groups = C.balance.talentGroups;
    const avail = S.tp.total + S.tp.pending;
    let h = `<p class="dd">${esc(A.tpl(T().rebirthHint, { tp: W.talentPoint.plural }))}</p>
      <p class="big">${A.imgTag(W.talentPoint.icon, "ci")} ${S.tp.total} ${esc(W.talentPoint.plural)}${S.tp.pending ? ` <span class="good">+${S.tp.pending} ${esc(X("onRebirth", "on"))} ${esc(W.rebirth)}</span>` : ""} · ${esc(X("nextLifeUses", "next life uses"))} ${S.tp.loadout.length}/${avail}</p>`;
    groups.forEach((need, gi) => {
      const ids = Object.keys(C.talents).filter((id) => C.talents[id].group === gi && C.talents[id].enabled !== false);
      if (!ids.length) return;
      const open = avail >= need;
      h += `<div class="sub">${need ? `${need} ${esc(W.talentPoint.plural)}` : esc(X("startingTalents", "Starting talents"))}${open ? "" : " · " + esc(X("lockedLower", "locked"))}</div>`;
      for (const id of ids) {
        const t = C.talents[id];
        const now = TAL(id), inL = S.tp.loadout.includes(id);
        let right;
        if (t.free) right = `<span class="tag ${now ? "on" : ""}">${now ? esc(X("alwaysOn", "Always on")) : esc(X("free", "Free"))}</span>`;
        else right = `<button class="tog ${inL ? "on" : ""}" data-act="talent:${id}" ${!open ? "disabled" : ""}>${inL ? esc(X("nextLife", "Next life ✓")) : esc(X("equip", "Equip"))}</button>`;
        h += `<div class="row ${open ? "" : "dim"}">${A.slotTag(t.icon, "talent-" + id)}<div class="rt"><b>${esc(t.name)} ${now ? `<small class="good">${esc(X("activeLower", "active"))}</small>` : ""}</b><p>${esc(t.description)}</p></div>${right}</div>`;
      }
    });
    h += `<button class="hold wide" data-hold="rebirth"><span>${esc(T().holdToRebirth)}</span></button>`;
    return h;
  }

  /* ----------------------------------------------------------- feats / ledger / settings */
  function renderFeats() {
    const S = A.S;
    return `<div class="feats">${Object.keys(C.achievements).filter((id) => C.achievements[id].enabled !== false).map((id) => {
      const a = C.achievements[id], got = !!S.ach[id];
      return `<div class="feat ${got ? "got" : ""}">${A.slotTag(a.icon, "feat-" + id)}<b>${esc(a.name)}</b><p>${esc(a.description)}</p></div>`;
    }).join("")}</div>`;
  }
  function bars(obj) {
    const sn = T().sourceNames || {};
    const name = (k) => sn[k] || (A.D(k) ? A.D(k).name : k);
    const e = Object.entries(obj).sort((a, b) => b[1] - a[1]);
    const max = e.length ? e[0][1] : 1;
    return e.map(([k, v]) => `<div class="stat"><span>${esc(name(k))}</span><i><em style="width:${(v / max) * 100}%;background:${(C.theme.sourceColors || {})[k] || "var(--accent)"}"></em></i><b>${A.fmt(v / 60)}${T().perSecond}</b></div>`).join("") || `<p class="dd">—</p>`;
  }
  function renderLedger() {
    const S = A.S, st = S.stats, W = C.words;
    return `<div class="sub">${esc(T().damageBySource)}</div><div id="led-d">${bars(A.window("d"))}</div>
      <div class="sub">${esc(T().collectionBySource)}</div><div id="led-c">${bars(A.window("c"))}</div>
      <div class="sub">${esc(X("totals", "Totals"))}</div>
      <div class="stat"><span>${esc(W.damage)}</span><b>${A.fmt(st.totalDamage)}</b></div>
      <div class="stat"><span>${esc(W.currency.name)}</span><b>${A.fmt(st.totalCollected)}</b></div>
      <div class="stat"><span>${esc(X("compressions", W.compression + "s"))}</span><b>${st.compressions}</b></div>
      <div class="stat"><span>${esc(W.rebirth)}</span><b>${st.rebirths}</b></div>
      <div class="stat"><span>${esc(X("clicks", "Clicks"))}</span><b>${A.fmt(st.clicks)}</b></div>
      <div class="stat"><span>${esc(X("thisLife", "This life"))}</span><b>${A.fmtTime(S.life.time)}</b></div>
      <div class="stat"><span>${esc(X("totalTime", "Total time"))}</span><b>${A.fmtTime(st.playTime)}</b></div>
      <div class="stat"><span>${esc(W.fragment.name)} ${esc(X("worth", "worth"))}</span><b>${A.fmt(A.glyphValue())} ${esc(W.currency.name)}</b></div>`;
  }
  function renderSettings() {
    const slots = A.imageSlots(C);
    const rows = Object.keys(slots).sort().map((s) => {
      const st = A.imageStatus(slots[s].file);
      return `<div class="slot">${A.imgTag(slots[s].file, "ui")}<div class="rt"><b>${esc(slots[s].file)}</b><p>${esc(slots[s].uses.slice(0, 2).join(", "))}${slots[s].uses.length > 2 ? "…" : ""}</p></div><span class="tag ${st === "missing" ? "warn" : st === "imported" ? "on" : ""}">${esc(X("img_" + (st === "missing" ? "sigil" : st), st === "missing" ? "sigil" : st))}</span></div>`;
    }).join("");
    const custom = !!A.customConfigText();
    return `<div class="sub">${esc(X("theme", "Theme"))}</div>
      <p class="dd">${esc(X("playing", "Playing:"))} <b>${esc(C.game.title)}</b> ${esc(custom ? X("yourTheme", "(your theme)") : X("builtIn", "(built-in)"))}. ${esc(T().themeHelp || "Load a config.js, config.json or a .zip with a config and images. Saved in this browser.")}</p>
      <label class="btn">${esc(T().loadTheme || "Load theme file")}<input type="file" id="themefile" hidden></label>
      <button class="btn ghost" data-act="editConfig">${esc(T().editConfig || "Edit config here")}</button>
      ${custom ? `<button class="btn ghost" data-act="resetTheme">${esc(T().resetTheme || "Back to built-in theme")}</button>` : ""}
      <div class="sub">${esc(X("images", "Images"))}</div><p class="dd">${esc(T().importHelp)}</p>
      <label class="btn">${esc(T().importImages)}<input type="file" id="imgdir" webkitdirectory directory multiple hidden></label>
      <label class="btn ghost">${esc(X("pickFiles", "Or pick files"))}<input type="file" id="imgfiles" accept="image/*" multiple hidden></label>
      <button class="btn ghost" data-act="clearImages">${esc(T().clearImages)}</button>
      <div class="slots">${rows}</div>
      <details class="opt"><summary>${esc(X("optionalSlots", "Optional slots"))} (${A.optionalSlots(C).length}) — ${esc(X("optionalHelp", "add a file with this name to give it a picture"))}</summary><p class="dd">${A.optionalSlots(C).map((o) => `<code class="${o.imported ? "good" : ""}">${esc(o.key)}</code>`).join(" ")}</p></details>
      <div class="sub">${esc(X("save", "Save"))}</div>
      <textarea id="savebox" rows="3" placeholder="${esc(X("saveCode", "Save code"))}"></textarea>
      <div class="btns"><button class="btn" data-act="exportSave">${esc(T().exportSave)}</button><button class="btn ghost" data-act="importSave">${esc(T().importSave)}</button></div>
      <button class="hold wide danger" data-hold="wipe"><span>${esc(T().wipeConfirm)}: ${esc(T().wipe)}</span></button>`;
  }

  /* ----------------------------------------------------------- panel plumbing */
  const RENDER = { disciplines: renderSpellbook, character: renderCharacter, talents: renderTalents, achievements: renderFeats, stats: renderLedger, settings: renderSettings };
  function structureSig() {
    const S = A.S;
    const base = [tab, S.loc, Object.keys(S.disc).join(), JSON.stringify(S.upg), JSON.stringify(S.toggles), JSON.stringify(S.ammo), S.tp.total, S.tp.pending, S.tp.loadout.join(), S.essenceSeen];
    if (tab === "disciplines") {
      // which locked rows became available
      const avail = [];
      for (const k of A.DISC_ORDER) { const d = A.D(k); if (!d) continue; if (d.unlock) avail.push(A.reqMet(d.unlock.requires) ? 1 : 0); if (d.upgrades) for (const u in d.upgrades) avail.push(A.reqMet(d.upgrades[u].requires) ? 1 : 0); }
      base.push(avail.join(""), TAL("strengthInNumbers"), A.canBuyCast());
    }
    if (tab === "character") base.push(S.pointsSpent, JSON.stringify(S.units), A.M.total.toFixed(2), Object.keys(C.synergies).map(A.synergyActive).join());
    if (tab === "achievements") base.push(Object.keys(S.ach).length);
    if (tab === "stats") base.push(Math.floor(S.life.time / 2));
    if (tab === "settings") base.push(A._imgVersion || 0);
    return base.join("|");
  }
  function renderPanel(force) {
    const s = structureSig();
    if (!force && s === sig) { for (const f of dyn) f(); return; }
    sig = s; dyn = [];
    const body = $("#panel-body");
    const scroll = body.scrollTop;
    body.innerHTML = RENDER[tab]();
    body.scrollTop = scroll;
    for (const f of dyn) f();
    for (const det of body.querySelectorAll("details.disc")) det.addEventListener("toggle", () => (openMap[det.dataset.k] = det.open));
    if (tab === "settings") bindSettings();
  }
  function buildTabs() {
    const tabs = T().tabs;
    $("#tabs").innerHTML = Object.keys(RENDER).map((k) => `<button data-tab="${k}" class="${k === tab ? "on" : ""}">${esc(tabs[k] || k)}</button>`).join("");
  }
  function bindSettings() {
    const go = async (files) => {
      const n = await A.importImageFiles(files);
      A._imgVersion = (A._imgVersion || 0) + 1;
      toast(`${n} ${X("imagesImported", "images imported")}`);
      buildHUD(); renderPanel(true);
    };
    const tf = $("#themefile");
    if (tf) tf.onchange = async () => {
      const file = tf.files[0]; if (!file) return;
      try { const r = await A.loadThemeFile(file); A.save(); toast(X("themeLoaded", "Theme loaded. Restarting…")); setTimeout(() => location.reload(), 900); }
      catch (x) { modal(`<h2>${esc(X("themeFailed", "That theme didn't load"))}</h2><p>${esc(x.message)}</p>`); }
    };
    const d = $("#imgdir"), f = $("#imgfiles");
    if (d) d.onchange = () => go(d.files);
    if (f) f.onchange = () => go(f.files);
  }

  /* ----------------------------------------------------------- events */
  function onClick(e) {
    const t = e.target.closest("[data-tab]");
    if (t) { tab = t.dataset.tab; buildTabs(); renderPanel(true); return; }
    const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
    const [act, a1, a2] = b.dataset.act.split(":");
    switch (act) {
      case "learn": A.learn(a1); break;
      case "unit": A.buyUnit(a1, a2); break;
      case "upg": A.buyUpgrade(a1); break;
      case "ammo": A.setAmmo(a1); break;
      case "ammoBuy": A.buyAmmo(a1); break;
      case "toggle": A.toggle(a1); break;
      case "talent": A.setLoadout(a1, !A.S.tp.loadout.includes(a1)); break;
      case "exportSave": { const box = $("#savebox"); box.value = A.exportSave(); box.select(); try { navigator.clipboard.writeText(box.value).then(() => toast(X("copied", "Copied"))); } catch (x) {} break; }
      case "importSave": try { A.importSave($("#savebox").value); toast(X("saveLoaded", "Loaded")); } catch (x) { toast(X("saveFailed", "That save code didn't work")); } break;
      case "editConfig": openEditor(); return;
      case "resetTheme": A.save(); A.clearCustomConfig(); location.reload(); return;
      case "clearImages": A.clearImportedImages().then(() => { A._imgVersion = (A._imgVersion || 0) + 1; buildHUD(); renderPanel(true); }); break;
    }
    renderPanel(true); updateHUD();
  }
  // hold-to-confirm buttons
  let hold = null;
  function holdStart(e) {
    const b = e.target.closest("[data-hold]"); if (!b) return;
    hold = { b, t: 0, kind: b.dataset.hold }; b.classList.add("holding");
  }
  function holdEnd() { if (hold) { hold.b.classList.remove("holding"); hold.b.style.setProperty("--p", 0); hold = null; } }
  A.uiHold = function (dt) {
    if (!hold) return;
    hold.t += dt; hold.b.style.setProperty("--p", Math.min(1, hold.t / 1.5));
    if (hold.t >= 1.5) {
      const k = hold.kind; holdEnd();
      if (k === "rebirth") A.rebirth();
      if (k === "wipe") A.wipe();
      sig = ""; renderPanel(true);
    }
  };

  /* ----------------------------------------------------------- toasts, banners, modals */
  function toast(text, cls = "") {
    const el = document.createElement("div"); el.className = "toast " + cls; el.textContent = text;
    $("#toasts").appendChild(el); setTimeout(() => el.classList.add("out"), 3200); setTimeout(() => el.remove(), 3800);
  }
  A.toast = toast;
  A.uiEvent = function (e) {
    if (e.k === "toast") toast(e.text);
    if (e.k === "ach") { const a = C.achievements[e.id]; toast("★ " + a.name, "gold"); }
    if (e.k === "travel") {
      const loc = C.locations[e.loc]; const ban = $("#banner");
      ban.innerHTML = `<small>${esc(e.text || "")}</small><h2>${esc(loc.name)}</h2><p>${esc(loc.description)}</p>`;
      ban.classList.remove("show"); void ban.offsetWidth; ban.classList.add("show");
    }
    if (e.k === "win") modal(`<h2>${esc(C.game.winTitle)}</h2><p>${esc(C.game.winText)}</p><p>${esc(C.words.level)} ${A.S.pointsSpent} · ${A.fmtTime(A.S.stats.playTime)}</p>`);
  };
  function modal(html) {
    const m = $("#modal"); m.innerHTML = `<div class="card">${html}<button class="btn" data-close>${esc(X("ok", "OK"))}</button></div>`; m.hidden = false;
    m.querySelector("[data-close]").onclick = () => (m.hidden = true);
  }
  A.modal = modal;
  async function openEditor() {
    const text = await A.currentConfigText();
    const m = $("#modal");
    m.innerHTML = `<div class="card editor"><h2>${esc(T().editConfig || "Edit config")}</h2>
      <p class="dd">${esc(X("editorHelp", "Change any name, number, colour or image file name, then Apply. Anything you delete falls back to the built-in theme."))}</p>
      <textarea id="cfgtext" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea>
      <p id="cfgerr" class="warn"></p>
      <div class="btns"><button class="btn" id="cfgapply">${esc(X("apply", "Apply"))}</button><button class="btn ghost" id="cfgcopy">${esc(X("copy", "Copy"))}</button><button class="btn ghost" id="cfgclose">${esc(X("cancel", "Cancel"))}</button></div></div>`;
    m.hidden = false;
    const ta = $("#cfgtext"); ta.value = text;
    $("#cfgclose").onclick = () => (m.hidden = true);
    $("#cfgcopy").onclick = () => { ta.select(); try { navigator.clipboard.writeText(ta.value).then(() => toast(X("copied", "Copied"))); } catch (x) {} };
    $("#cfgapply").onclick = () => {
      try { A.saveCustomConfig(ta.value); A.save(); location.reload(); }
      catch (x) { $("#cfgerr").textContent = X("error", "Error:") + " " + x.message; }
    };
  }

  A.initUI = function (offline) {
    C = A.C;
    document.title = C.game.title;
    buildHUD(); buildTabs(); renderPanel(true);
    document.addEventListener("click", onClick);
    document.addEventListener("pointerdown", holdStart);
    document.addEventListener("pointerup", holdEnd);
    document.addEventListener("pointercancel", holdEnd);
    if (offline && offline.gained > 0) modal(`<h2>${esc(T().offlineTitle)}</h2><p>${esc(A.tpl(T().offlineBody, { time: A.fmtTime(offline.secs), amount: A.fmt(offline.gained), currency: C.words.currency.name }))}</p>`);
  };
  A.updateUI = function () { updateHUD(); renderPanel(false); };
})();
