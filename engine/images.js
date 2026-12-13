/* ============================================================================
   Images — every picture comes from config file names.
   Lookup order:  1) images the player imported (Settings → Import images)
                  2) assets/<file name>
                  3) an auto-generated sigil, so a missing file never breaks
   Imported files are matched by name without extension, case-insensitive:
   "Strike.PNG" replaces the slot "strike.svg".
   ========================================================================== */
(function () {
  const A = (window.ARC = window.ARC || {});
  const imported = {};          // stem -> object URL
  const cache = {};             // file name -> {img, ok, failed}
  const placeholders = {};
  const IMG_RE = /\.(svg|png|jpe?g|gif|webp)$/i;
  const stem = (n) => String(n).split("/").pop().replace(IMG_RE, "").toLowerCase();
  let DB_NAME = "arcana-images";

  /* -------------------------------------------- IndexedDB (imported images) */
  function db(name) {
    return new Promise((res, rej) => {
      if (!window.indexedDB) return rej(new Error("no indexedDB"));
      const r = indexedDB.open(name || DB_NAME, 1);
      r.onupgradeneeded = () => r.result.createObjectStore("img");
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function dbAll() {
    const d = await db();
    return new Promise((res) => {
      const out = {}; const tx = d.transaction("img", "readonly"); const st = tx.objectStore("img");
      const cur = st.openCursor();
      cur.onsuccess = () => { const c = cur.result; if (c) { out[c.key] = c.value; c.continue(); } else res(out); };
      cur.onerror = () => res(out);
    });
  }
  async function dbPut(entries, name) {
    const d = await db(name);
    return new Promise((res) => { const tx = d.transaction("img", "readwrite"); for (const [k, v] of entries) tx.objectStore("img").put(v, k); tx.oncomplete = res; tx.onerror = res; });
  }
  async function dbClear() {
    const d = await db();
    return new Promise((res) => { const tx = d.transaction("img", "readwrite"); tx.objectStore("img").clear(); tx.oncomplete = res; tx.onerror = res; });
  }

  A.loadImportedImages = async function (cfg) {
    DB_NAME = "arcana-images-" + cfg.game.saveKey;
    try {
      const all = await dbAll();
      for (const k in all) imported[k] = URL.createObjectURL(all[k]);
    } catch (e) { /* storage unavailable: assets only */ }
  };
  A.importImageFiles = async function (fileList) {
    const entries = [];
    for (const f of fileList) {
      if (!IMG_RE.test(f.name)) continue;
      entries.push([stem(f.name), f]);
    }
    for (const [k, f] of entries) { if (imported[k]) URL.revokeObjectURL(imported[k]); imported[k] = URL.createObjectURL(f); }
    try { await dbPut(entries); } catch (e) {}
    for (const k in cache) delete cache[k];
    return entries.length;
  };
  /* Store images for a theme that will be used after reload (theme packs). */
  A.importImageFilesFor = async function (saveKey, fileList) {
    const entries = [];
    for (const f of fileList) if (IMG_RE.test(f.name)) entries.push([stem(f.name), f]);
    try { await dbPut(entries, "arcana-images-" + saveKey); } catch (e) {}
    return entries.length;
  };
  A.clearImportedImages = async function () {
    for (const k in imported) { URL.revokeObjectURL(imported[k]); delete imported[k]; }
    try { await dbClear(); } catch (e) {}
    for (const k in cache) delete cache[k];
  };

  /* -------------------------------------------- placeholder sigils */
  A.placeholder = function (name, label) {
    const key = name + "|" + (label || "");
    if (placeholders[key]) return placeholders[key];
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d");
    const h = A.hash(name || "x");
    const col = A.C ? A.C.theme.colors : { accent: "#ffcc4d", accent2: "#7ae0ff", ink: "#fff", panel2: "#281f4a" };
    const hues = [col.accent, col.accent2, col.good || "#7cf5a5", col.bad || "#ff6b8b"];
    const main = hues[h % hues.length];
    g.translate(64, 64);
    g.fillStyle = col.panel2 || "#281f4a";
    g.beginPath(); g.arc(0, 0, 58, 0, Math.PI * 2); g.fill();
    g.strokeStyle = main; g.lineWidth = 5; g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath(); g.arc(0, 0, 52, 0, Math.PI * 2); g.stroke();
    const sides = 3 + (h % 5), rot = ((h >> 3) % 360) * Math.PI / 180;
    g.beginPath();
    for (let i = 0; i <= sides; i++) { const a = rot + (i * Math.PI * 2) / sides; g.lineTo(Math.cos(a) * 34, Math.sin(a) * 34); }
    g.stroke();
    g.lineWidth = 3;
    for (let i = 0; i < 2 + ((h >> 7) % 3); i++) {
      const a = rot + ((h >> (9 + i)) % 12) * (Math.PI / 6);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 46, Math.sin(a) * 46); g.stroke();
    }
    g.fillStyle = main; g.beginPath(); g.arc(0, 0, 8, 0, Math.PI * 2); g.fill();
    placeholders[key] = c.toDataURL();
    return placeholders[key];
  };

  /* -------------------------------------------- lookup */
  A.imgURL = function (name) {
    if (!name) return A.placeholder("blank");
    const s = stem(name);
    if (imported[s]) return imported[s];
    if (/^(https?:|data:|blob:)/.test(name)) return name;
    return "assets/" + name;
  };
  /* For canvas: returns a ready Image or a placeholder Image. */
  A.img = function (name) {
    const key = name || "blank";
    let e = cache[key];
    if (!e) {
      e = cache[key] = { img: new Image(), ok: false, failed: false };
      e.img.onload = () => (e.ok = true);
      e.img.onerror = () => { e.failed = true; const p = new Image(); p.src = A.placeholder(key); p.onload = () => { e.img = p; e.ok = true; }; };
      e.img.src = name ? A.imgURL(name) : A.placeholder("blank");
    }
    return e.ok ? e.img : null;
  };
  /* For DOM: an <img> tag that swaps to a sigil if the file is missing. */
  A.imgTag = function (name, cls = "ic", alt = "") {
    const ph = A.placeholder(name || "blank");
    return `<img class="${cls}" src="${A.esc(A.imgURL(name))}" alt="${A.esc(alt)}" onerror="this.onerror=null;this.src='${ph}'">`;
  };

  /* Optional slot: a config icon if given, else an imported file named `key`,
     else a sigil. Lets themes add pictures for talents/upgrades by file name alone. */
  A.slotTag = function (icon, key, cls = "ui", fallbackFile) {
    if (icon) return A.imgTag(icon, cls);
    const k = String(key).toLowerCase();
    if (imported[k]) return `<img class="${cls}" src="${imported[k]}" alt="">`;
    if (fallbackFile) return A.imgTag(fallbackFile, cls);
    return `<img class="${cls}" src="${A.placeholder(k)}" alt="">`;
  };
  A.optionalSlots = function (cfg) {
    const out = [];
    for (const dk in cfg.disciplines) {
      const d = cfg.disciplines[dk];
      for (const uk in d.upgrades || {}) if (!d.upgrades[uk].icon) out.push(dk + "-" + uk);
      if (d.unit && !d.unit.icon) out.push(dk + "-unit");
      for (const u in d.units || {}) if (!d.units[u].icon) out.push(dk + "-" + u);
      for (const a in d.ammo || {}) if (!d.ammo[a].icon) out.push("ammo-" + a);
    }
    for (const t in cfg.talents) if (!cfg.talents[t].icon) out.push("talent-" + t.toLowerCase());
    for (const a in cfg.achievements) if (!cfg.achievements[a].icon) out.push("feat-" + a.toLowerCase());
    return out.map((k) => ({ key: k.toLowerCase(), imported: !!imported[k.toLowerCase()] }));
  };
  /* Every image slot named in the config, with where it is used. */
  A.imageSlots = function (cfg) {
    const out = {};
    (function walk(o, path) {
      if (!o || typeof o !== "object") return;
      for (const k in o) {
        const v = o[k];
        if (typeof v === "string" && IMG_RE.test(v) && /image|icon/i.test(k)) {
          const s = stem(v);
          (out[s] = out[s] || { file: v, uses: [] }).uses.push(path.concat(k).join("."));
        } else if (typeof v === "object") walk(v, path.concat(k));
      }
    })(cfg, []);
    return out;
  };
  A.imageStatus = function (file) {
    if (imported[stem(file)]) return "imported";
    const e = cache[file];
    if (e && e.failed) return "missing";
    if (e && e.ok) return "found";
    return "unknown";
  };
  A.preloadImages = function (cfg) { for (const s of Object.values(A.imageSlots(cfg))) A.img(s.file); };
})();
