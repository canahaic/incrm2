/* ============================================================================
   Renderer — draws the scene on a canvas and handles clicks on it.
   Layout: the Target on the left, the drift (field) across the ground,
   the Reserve on the right, the character levitating above the drift.
   ========================================================================== */
(function () {
  const A = (window.ARC = window.ARC || {});
  let cv, g, W = 0, H = 0, dpr = 1, L = {};
  const parts = [], shots = [], texts = [], rings = [];
  let shake = 0, flash = 0, time = 0, dmgAcc = 0, dmgAccT = 0;
  const SRC_ORIGIN = { strike: "char", click: "char", ranged: "wand", leap: "sky", heavy: "heavy", familiar: "baby", insight: "lantern", barrage: "sky", oath: "sky", status: null, elixir: null };

  A.initRender = function (canvas) {
    cv = canvas; g = cv.getContext("2d");
    const ro = new ResizeObserver(resize); ro.observe(cv.parentElement); resize();
    bindInput();
  };
  function resize() {
    const r = cv.parentElement.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(300, r.width); H = Math.max(240, r.height);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
    const gy = H * 0.84;
    const ts = Math.min(H * 0.56, W * 0.26);
    const rs = Math.min(W * 0.12, H * 0.2);
    L = {
      gy, ts, rs,
      tx: W * 0.025 + ts * 0.45, ty: gy - ts * 0.5,
      fx0: W * 0.025 + ts * 0.82, fx1: W - rs * 1.15,
      rx: W - rs * 0.6, ry: gy - rs * 0.48,
      cx: W * 0.74, cy: gy - H * 0.47, cs: Math.min(H * 0.27, W * 0.17),
      top: H * 0.16,
    };
    L.colW = (L.fx1 - L.fx0) / A.C.balance.field.columns;
    L.maxPileH = L.gy - L.top - H * 0.08;
  }
  const colX = (c) => L.fx0 + (c + 0.5) * L.colW;
  const pileY = (c) => L.gy - Math.min(1, A.S.pile[c] / A.pileHeight()) * L.maxPileH;
  function glyphColor(c) {
    const lc = A.C.locations[A.S.loc].glyphColor;
    if (lc === "rainbow") return `hsl(${(c * 23 + time * 40) % 360} 90% 65%)`;
    return lc || "#fff";
  }
  const srcColor = (s) => (A.C.theme.sourceColors && A.C.theme.sourceColors[s]) || "#fff";

  /* ----------------------------------------------------------- fx intake */
  function origin(kind, i) {
    switch (kind) {
      case "char": { const a = Math.random() * Math.PI * 2; return [L.cx + Math.cos(a) * L.cs * 0.4, L.cy + Math.sin(a) * L.cs * 0.25]; }
      case "wand": { const k = i ?? Math.floor(Math.random() * 3); return [L.cx - L.cs * 0.45 + k * L.cs * 0.12, L.cy - L.cs * 0.55 + k * 12]; }
      case "sky": return [L.tx + A.rand(-L.ts * 0.6, L.ts * 0.9), -20];
      case "heavy": return [L.fx0 + (L.fx1 - L.fx0) * A.rand(0.15, 0.35), L.top + A.rand(0, 30)];
      case "baby": return [L.tx + A.rand(-L.ts * 0.5, L.ts * 0.5), L.ty + L.ts * 0.55];
      case "lantern": return lanternPos();
    }
    return null;
  }
  function lanternPos() { return [L.fx0 + (L.fx1 - L.fx0) * (0.5 + 0.3 * Math.sin(time * 0.4)), L.top + 10 + 8 * Math.sin(time * 1.3)]; }
  function intake() {
    const fx = A.fx;
    let shotBudget = 40;
    for (const e of fx) {
      switch (e.k) {
        case "shot": {
          if (e.dmg) { dmgAcc += e.dmg; }
          if (shotBudget-- <= 0) break;
          const o = origin(SRC_ORIGIN[e.src]);
          if (o) shots.push({ x: o[0], y: o[1], tx: L.tx + A.rand(-L.ts * 0.25, L.ts * 0.25), ty: L.ty + A.rand(-L.ts * 0.3, L.ts * 0.3), t: 0, d: e.src === "leap" || e.src === "barrage" ? 0.5 : 0.32, c: srcColor(e.src), src: e.src, frozen: e.frozen });
          break;
        }
        case "spray":
          for (let i = 0; i < e.n && parts.length < 700; i++) {
            const x0 = L.tx + L.ts * 0.25, y0 = L.ty + A.rand(-L.ts * 0.3, L.ts * 0.2);
            parts.push({ x: x0, y: y0, x1: colX(e.col) + A.rand(-L.colW / 2, L.colW / 2), y1: pileY(e.col), t: 0, d: A.rand(0.5, 0.9), h: A.rand(40, 140), c: glyphColor(e.col), s: A.rand(2, 4) });
          }
          break;
        case "collect":
          for (let i = 0; i < e.n && parts.length < 700; i++) parts.push({ x: colX(e.col), y: pileY(e.col), x1: L.rx, y1: L.ry, t: 0, d: A.rand(0.5, 0.9), h: A.rand(30, 90), c: glyphColor(e.col), s: 3 });
          break;
        case "flick":
          for (let i = 0; i < e.n && parts.length < 700; i++) { const c = Math.floor(Math.random() * 30); parts.push({ x: colX(c), y: L.gy - 10, x1: L.rx, y1: L.ry, t: 0, d: 0.6, h: 120, c: srcColor("gather"), s: 3 }); }
          break;
        case "shatter": rings.push({ x: L.tx, y: L.ty, r: 10, t: 0, d: 0.6, c: "#bfefff" }); shake = 8; break;
        case "freeze": flash = 0.3; break;
        case "shock": rings.push({ x: L.tx + L.ts * 0.4, y: L.gy, r: 10, t: 0, d: 0.8, c: "#ff6b6b", ground: true }); shake = 6; break;
        case "sword": rings.push({ x: L.tx, y: L.ty, r: 20, t: 0, d: 0.7, c: "#ffffff" }); shake = 10; flash = 0.4; break;
        case "stars": for (let i = 0; i < 6 * (e.n || 1); i++) shots.push({ x: L.tx + A.rand(-L.ts, L.ts), y: -20 - A.rand(0, 120), tx: L.tx + A.rand(-L.ts * 0.3, L.ts * 0.3), ty: L.ty, t: 0, d: 0.7, c: srcColor("barrage"), src: "barrage" }); break;
        case "flaw": rings.push({ x: L.tx, y: L.ty, r: 6, t: 0, d: 0.4, c: srcColor("insight") }); break;
        case "travel": flash = 1; shake = 14; break;
        case "vulnerable": flash = 0.6; rings.push({ x: L.tx, y: L.ty, r: 20, t: 0, d: 1, c: "#ff6b8b" }); break;
        case "toast": case "ach": case "win": A.uiEvent && A.uiEvent(e); break;
      }
      if (e.k === "travel" && A.uiEvent) A.uiEvent(e);
    }
    fx.length = 0;
  }

  /* ----------------------------------------------------------- drawing */
  function drawImg(name, x, y, w, h, alpha = 1, rot = 0) {
    const im = A.img(name); if (!im) return;
    g.save(); g.globalAlpha = alpha; g.translate(x, y); if (rot) g.rotate(rot);
    g.drawImage(im, -w / 2, -h / 2, w, h); g.restore();
  }
  function dot(x, y, r, c, a = 1) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }

  A.renderFrame = function (dt) {
    if (!g) return;
    time += dt;
    intake();
    const C = A.C, S = A.S, AG = A.AG, col = C.theme.colors;
    const loc = C.locations[S.loc];
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (shake > 0) { g.translate(A.rand(-shake, shake), A.rand(-shake, shake)); shake = Math.max(0, shake - dt * 30); }
    // sky
    const grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, loc.sky ? loc.sky[0] : col.bg); grd.addColorStop(1, loc.sky ? loc.sky[1] : col.bg);
    g.fillStyle = grd; g.fillRect(-20, -20, W + 40, H + 40);
    if (loc.image) { const im = A.img(loc.image); if (im) { const s = Math.max(W / im.width, H / im.height); g.globalAlpha = 0.9; g.drawImage(im, (W - im.width * s) / 2, (H - im.height * s) / 2, im.width * s, im.height * s); g.globalAlpha = 1; } }
    // stars
    for (let i = 0; i < 60; i++) { const h = A.hash("s" + i + S.loc); dot((h % 1000) / 1000 * W, ((h >> 10) % 1000) / 1000 * L.gy * 0.8, 0.6 + (h % 3) * 0.4, "#fff", 0.25 + 0.25 * Math.sin(time + i)); }
    // ground
    g.fillStyle = col.ground; g.fillRect(-20, L.gy, W + 40, H - L.gy + 20);
    // drift columns
    const N = C.balance.field.columns, PH = A.pileHeight();
    for (let c = 0; c < N; c++) {
      const v = S.pile[c]; if (v <= 0.01) continue;
      const hgt = Math.min(1, v / PH) * L.maxPileH;
      const x = L.fx0 + c * L.colW;
      g.fillStyle = glyphColor(c); g.globalAlpha = 0.85;
      g.fillRect(x + 1, L.gy - hgt, L.colW - 2, hgt);
      g.globalAlpha = 0.35; g.fillStyle = "#000";
      for (let y = L.gy - 6; y > L.gy - hgt; y -= 9) g.fillRect(x + 1, y, L.colW - 2, 1.5);
      g.globalAlpha = 1;
    }
    // collapse line + bar
    const lineY = L.gy - L.maxPileH;
    g.setLineDash([4, 6]); g.strokeStyle = col.bad; g.globalAlpha = 0.5; g.beginPath(); g.moveTo(L.fx0, lineY); g.lineTo(L.fx1, lineY); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    let peak = 0; for (let c = 0; c < N; c++) peak = Math.max(peak, S.pile[c]);
    const bw = L.fx1 - L.fx0, by = L.gy + (H - L.gy) * 0.45;
    g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(L.fx0, by, bw, 8);
    g.fillStyle = col.bad; g.fillRect(L.fx0, by, bw * Math.min(1, peak / PH), 8);
    g.fillStyle = col.groundInk || col.muted; g.font = `600 12px ${C.theme.fonts.body}`; g.textAlign = "left"; g.textBaseline = "top";
    g.fillText(`${C.words.pile} ${Math.round(Math.min(100, (peak / PH) * 100))}% → ${C.words.compression}`, L.fx0, by + 12);
    // target
    const st = S.status;
    const tPulse = 1 + 0.02 * Math.sin(time * 3);
    drawImg(C.words.target.image, L.tx, L.ty, L.ts * tPulse, L.ts * tPulse);
    if (st.frozen > 0) { g.fillStyle = "rgba(160,220,255,0.35)"; g.beginPath(); g.ellipse(L.tx, L.ty, L.ts * 0.42, L.ts * 0.5, 0, 0, Math.PI * 2); g.fill(); }
    if (st.burn > 0) for (let i = 0; i < 6; i++) dot(L.tx + A.rand(-L.ts * 0.3, L.ts * 0.3), L.ty - L.ts * 0.3 - Math.random() * 30, A.rand(2, 6), i % 2 ? "#ff8a3c" : "#ffd24d", 0.7);
    if (st.acid > 0) for (let i = 0; i < 4; i++) dot(L.tx + A.rand(-L.ts * 0.3, L.ts * 0.3), L.ty + A.rand(-L.ts * 0.4, L.ts * 0.4), 3, "#9cff6b", 0.6);
    if (st.vulnerable > 0) { g.strokeStyle = col.bad; g.lineWidth = 3; g.beginPath(); g.moveTo(L.tx - 10, L.ty - L.ts * 0.4); g.lineTo(L.tx + 8, L.ty); g.lineTo(L.tx - 4, L.ty + L.ts * 0.35); g.stroke(); }
    // watchers sitting on top
    const wn = Math.min(st.watchers.length, 10);
    for (let i = 0; i < wn; i++) drawImg(C.statuses.watchers.icon, L.tx - L.ts * 0.3 + (i * L.ts * 0.6) / Math.max(1, wn - 1 || 1), L.ty - L.ts * 0.5, 22, 22);
    // flaws
    for (const w of S.weak.list.slice(0, 40)) {
      const x = L.tx + w.x * L.ts, y = L.ty + w.y * L.ts;
      dot(x, y, 11 + 2 * Math.sin(time * 6), srcColor("insight"), 0.35); dot(x, y, 5, "#fff", 0.9);
    }
    // status icons
    const sIcons = [];
    if (st.burn > 0) sIcons.push("burn"); if (st.frozen > 0) sIcons.push("freeze"); if (st.acid > 0) sIcons.push("acid");
    if (st.watchers.length) sIcons.push("watchers"); if (st.vulnerable > 0) sIcons.push("vulnerable"); if (st.empower > 0) sIcons.push("empower");
    sIcons.forEach((k, i) => drawImg(C.statuses[k].icon, L.tx - L.ts * 0.4 + i * 26, L.ty + L.ts * 0.56, 22, 22));
    // reserve
    drawImg(C.words.reserve.image, L.rx, L.ry, L.rs, L.rs);
    if (A.learned("barrage")) {
      const f = Math.min(1, S.silo / A.D("barrage").behavior.launchCost);
      drawImg(A.D("barrage").icon, L.rx, L.ry - L.rs * 0.85, L.rs * 0.5, L.rs * 0.5, 0.9);
      g.fillStyle = "rgba(255,255,255,0.15)"; g.fillRect(L.rx - L.rs * 0.3, L.ry - L.rs * 0.55, L.rs * 0.6, 4);
      g.fillStyle = srcColor("barrage"); g.fillRect(L.rx - L.rs * 0.3, L.ry - L.rs * 0.55, L.rs * 0.6 * f, 4);
    }
    // heavy constructs on a ledge
    const hv = (AG.rifle ? AG.rifle.length : 0) + (AG.gatling ? AG.gatling.length : 0);
    if (A.learned("heavy") && hv) {
      const n = Math.min(hv, 10);
      for (let i = 0; i < n; i++) drawImg(A.D("heavy").icon, L.fx0 + (L.fx1 - L.fx0) * (0.12 + i * 0.03), L.top + 18 + (i % 2) * 6, 26, 26, 0.95);
    }
    // gleaning sigils
    if (AG.gather) for (const gg of AG.gather) {
      const x = L.fx0 + (gg.pos + 0.5) * L.colW;
      if (gg.st === "tele") { dot(x, L.gy - 14, 6 + 3 * Math.sin(time * 10), srcColor("gather"), 0.4); continue; }
      drawImg(A.D("gather").icon, x, L.gy - 12, 20, 20, 0.95);
      if (gg.load > 0) dot(x, L.gy - 26, 3 + Math.min(4, gg.load), glyphColor(Math.round(gg.pos)), 0.9);
    }
    // earthen hands on the drift
    if (AG.dig) AG.dig.forEach((h, i) => {
      const c = Math.max(0, Math.min(N - 1, Math.round(h.col)));
      const y = h.st === "climb" ? L.gy - 12 : pileY(c) - 10;
      drawImg(A.D("dig").icon, colX(c) + ((i % 5) - 2) * 4, y + Math.sin(time * 8 + i) * 2, 22, 22);
      if (S.king.idx === i) { g.fillStyle = col.accent; g.font = `800 ${12 + 2 * S.king.crowns}px ${C.theme.fonts.heading}`; g.textAlign = "center"; g.fillText("♛".repeat(Math.max(1, S.king.crowns)), colX(c), y - 30); }
    });
    // imps hovering
    A._impHit = [];
    if (AG.familiar) AG.familiar.forEach((f, i) => {
      const c = f.col >= 0 ? f.col : (i * 7) % N;
      const x = colX(c) + Math.sin(time * 2 + i) * 14, y = L.top + 40 + ((i * 37) % 80) + Math.sin(time * 3 + i) * 6;
      drawImg(A.D("familiar").icon, x, y, 24, 24);
      A._impHit.push([x, y, i]);
    });
    // implings near target
    for (let i = 0; i < Math.min(S.babies.length, 20); i++) drawImg(A.D("familiar") ? A.D("familiar").icon : "", L.tx + L.ts * 0.45 + (i % 5) * 9, L.gy - 10 - Math.floor(i / 5) * 10, 12, 12, 0.8);
    // meteors falling
    if (AG.leap) for (const m of AG.leap) if (m.ph === "fall") {
      const p = 1 - m.t / A.D("leap").unit.fallTime;
      const x = L.tx + L.ts * 0.6 - p * L.ts * 0.6, y = -30 + p * (L.ty + 30);
      g.strokeStyle = srcColor("leap"); g.lineWidth = 3; g.globalAlpha = 0.6; g.beginPath(); g.moveTo(x + 40, y - 60); g.lineTo(x, y); g.stroke(); g.globalAlpha = 1;
      drawImg(A.D("leap").icon, x, y, 28, 28);
    }
    // lantern
    if (A.has("insight.lantern")) { const [lx, ly] = lanternPos(); drawImg(C.words.essence.icon, lx, ly, 26, 26, 0.85); }
    // loose starlight
    A._essHit = [];
    S.loose.forEach((e, i) => {
      const x = L.fx0 + (L.fx1 - L.fx0) * e.x, y = L.top + (L.gy - L.top) * e.y + Math.sin(time * 2 + i) * 8;
      dot(x, y, 22 + 4 * Math.sin(time * 4), "#fff", 0.15);
      drawImg(C.words.essence.icon, x, y, 34, 34);
      A._essHit.push([x, y, i]);
    });
    // character + orbiting spell swarm
    const bob = Math.sin(time * 1.6) * 6;
    g.globalAlpha = 0.25; g.fillStyle = "#000"; g.beginPath(); g.ellipse(L.cx, L.gy - 4, L.cs * 0.3, 6, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    drawImg(C.game.characterImage, L.cx, L.cy + bob, L.cs, L.cs);
    if (AG.strike) {
      const ready = AG.strike.filter((a) => a.ph !== "hit" && a.ph !== "return");
      const n = Math.min(ready.length, 60);
      for (let i = 0; i < n; i++) {
        const a = ready[i], ang = time * (1.2 + (i % 3) * 0.3) + (i * Math.PI * 2) / n;
        const rr = L.cs * (0.5 + (i % 4) * 0.08);
        const glow = a.ph === "meditate" ? 1 : a.ph === "charge" ? 0.8 : 0.55;
        dot(L.cx + Math.cos(ang) * rr, L.cy + bob + Math.sin(ang) * rr * 0.45, 3 + (a.charges || 0) * 0.35, srcColor("strike"), glow);
      }
    }
    // wands' ammo
    if (A.learned("ranged") && AG.wands) AG.wands.forEach((w, i) => { const [x, y] = origin("wand", i); dot(x, y, 4, srcColor("ranged"), 0.9); g.fillStyle = col.ink; g.font = `600 10px ${C.theme.fonts.body}`; g.textAlign = "center"; if (w.arrows) g.fillText(w.arrows, x, y - 14); });
    // shots
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i]; s.t += dt;
      const p = Math.min(1, s.t / s.d);
      const x = s.x + (s.tx - s.x) * p, y = s.y + (s.ty - s.y) * p - Math.sin(p * Math.PI) * (s.src === "strike" ? 40 : 10);
      dot(x, y, s.src === "barrage" ? 3 : 4, s.frozen ? "#bfefff" : s.c, 0.95);
      if (p >= 1) { shots.splice(i, 1); for (let k = 0; k < 2; k++) parts.push({ x: s.tx, y: s.ty, x1: s.tx + A.rand(-30, 30), y1: s.ty + A.rand(-30, 30), t: 0, d: 0.25, h: 0, c: s.c, s: 2 }); }
    }
    if (shots.length > 250) shots.splice(0, shots.length - 250);
    // particles
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.t += dt;
      const k = Math.min(1, p.t / p.d);
      const x = p.x + (p.x1 - p.x) * k, y = p.y + (p.y1 - p.y) * k - Math.sin(k * Math.PI) * p.h;
      g.fillStyle = p.c; g.globalAlpha = 1 - k * 0.3; g.fillRect(x - p.s / 2, y - p.s / 2, p.s, p.s);
      if (k >= 1) parts.splice(i, 1);
    }
    g.globalAlpha = 1;
    // rings
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.t += dt; const k = r.t / r.d;
      g.strokeStyle = r.c; g.globalAlpha = 1 - k; g.lineWidth = 3;
      g.beginPath(); if (r.ground) g.ellipse(r.x + k * (L.fx1 - L.fx0) * 0.5, r.y, 20 + k * 60, 8 + k * 10, 0, 0, Math.PI * 2); else g.arc(r.x, r.y, r.r + k * L.ts * 0.6, 0, Math.PI * 2); g.stroke();
      if (k >= 1) rings.splice(i, 1);
    }
    g.globalAlpha = 1;
    // damage numbers
    dmgAccT += dt;
    if (dmgAccT > 0.35 && dmgAcc > 0) { texts.push({ x: L.tx + A.rand(-L.ts * 0.2, L.ts * 0.2), y: L.ty - L.ts * 0.35, v: dmgAcc, t: 0 }); dmgAcc = 0; dmgAccT = 0; }
    g.textAlign = "center"; g.textBaseline = "middle";
    for (let i = texts.length - 1; i >= 0; i--) {
      const t = texts[i]; t.t += dt;
      g.globalAlpha = Math.max(0, 1 - t.t / 1.2); g.fillStyle = col.ink;
      g.font = `800 ${16 + Math.min(14, Math.log10(t.v + 1) * 3)}px ${C.theme.fonts.heading}`;
      g.fillText(A.fmt(t.v), t.x, t.y - t.t * 40);
      if (t.t > 1.2) texts.splice(i, 1);
    }
    g.globalAlpha = 1;
    // first-time hint
    if (S.stats.totalCollected < 30 && S.stats.rebirths === 0 && C.text.hint) {
      g.textAlign = "center"; g.textBaseline = "top"; g.fillStyle = col.ink; g.globalAlpha = 0.85 + 0.15 * Math.sin(time * 3);
      g.font = `700 ${Math.max(13, Math.min(17, W / 60))}px ${C.theme.fonts.body}`;
      const lines = A.tpl(C.text.hint, { target: C.words.target.name, pile: C.words.pile.toLowerCase(), reserve: C.words.reserve.name, fragment: C.words.fragment.name.toLowerCase() }).split("\n");
      lines.forEach((ln, i) => g.fillText(ln, (L.fx0 + L.fx1) / 2, L.top - 30 + i * 22));
      g.globalAlpha = 1;
    }
    if (flash > 0) { g.fillStyle = "#fff"; g.globalAlpha = Math.min(0.6, flash); g.fillRect(-20, -20, W + 40, H + 40); g.globalAlpha = 1; flash -= dt * 1.5; }
  };

  /* ----------------------------------------------------------- input */
  let holding = null, holdT = 0;
  function hitTest(x, y) {
    for (const [ex, ey, i] of A._essHit || []) if (Math.hypot(x - ex, y - ey) < 30) return { k: "ess", i };
    for (let i = 0; i < A.S.weak.list.length; i++) { const w = A.S.weak.list[i]; if (Math.hypot(x - (L.tx + w.x * L.ts), y - (L.ty + w.y * L.ts)) < 18) return { k: "flaw", i }; }
    for (const [ix, iy, i] of A._impHit || []) if (Math.hypot(x - ix, y - iy) < 16) return { k: "imp", i };
    if (Math.abs(x - L.tx) < L.ts * 0.42 && Math.abs(y - L.ty) < L.ts * 0.5) return { k: "target" };
    if (x >= L.fx0 && x <= L.fx1 && y > L.top && y < L.gy + 20) return { k: "field", col: Math.floor((x - L.fx0) / L.colW) };
    return null;
  }
  function act(h) {
    if (!h) return;
    if (h.k === "ess") A.clickEssence(h.i);
    else if (h.k === "flaw") A.clickWeakspot(h.i);
    else if (h.k === "imp") A.banishFamiliar(h.i);
    else if (h.k === "target") A.clickTarget();
    else if (h.k === "field") { const n = A.clickField(h.col); if (n > 0) A.fx.push({ k: "collect", col: h.col, n: 3 }); }
  }
  function pos(e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function bindInput() {
    cv.addEventListener("pointerdown", (e) => {
      const [x, y] = pos(e); const h = hitTest(x, y); act(h);
      if (h && (h.k === "target" || h.k === "field")) { holding = { x, y }; holdT = 0; cv.setPointerCapture(e.pointerId); }
    });
    cv.addEventListener("pointermove", (e) => { if (holding) { const [x, y] = pos(e); holding.x = x; holding.y = y; } cv.style.cursor = hitTest(...pos(e)) ? "pointer" : "default"; });
    const up = () => (holding = null);
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up); cv.addEventListener("pointerleave", up);
  }
  A.renderHold = function (dt) {
    if (!holding) return;
    holdT += dt;
    const rate = A.C.balance.click.holdPerSecond * (A.talentActive("prestigeExpedience") ? 2 : 1);
    while (holdT >= 1 / rate) { holdT -= 1 / rate; const h = hitTest(holding.x, holding.y); if (h && (h.k === "target" || h.k === "field")) act(h); }
  };
})();
