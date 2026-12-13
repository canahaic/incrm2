/* ============================================================================
   Custom themes on any device (phones included).
   A player can load a config.js / config.json / theme-pack .zip, or edit the
   config text in-game. It is stored in this browser and used instead of the
   built-in config.js. A partial config is fine: anything it leaves out falls
   back to the built-in one.
   ========================================================================== */
(function () {
  const A = (window.ARC = window.ARC || {});
  const KEY = "arcana-custom-config";
  const IMG_RE = /\.(svg|png|jpe?g|gif|webp)$/i;

  /* Run a config file's text and return the object it defines. Accepts
     `window.GAME_CONFIG = {...}`, `GAME_CONFIG = {...}`, or plain JSON. */
  A.evalConfig = function (text) {
    const t = String(text).trim();
    if (t.startsWith("{")) { try { return JSON.parse(t); } catch (e) { /* fall through: JS object literal */ } }
    const fakeWin = {};
    const fn = new Function("window", "GAME_CONFIG", t.startsWith("{") ? "return (" + t + ");" : t + "\n;return window.GAME_CONFIG || (typeof GAME_CONFIG !== 'undefined' ? GAME_CONFIG : undefined);");
    const out = fn(fakeWin, undefined);
    const cfg = out || fakeWin.GAME_CONFIG;
    if (!cfg || typeof cfg !== "object") throw new Error("That file doesn't define GAME_CONFIG.");
    return cfg;
  };
  /* Objects merge key by key; arrays and values replace. */
  A.deepMerge = function merge(base, over) {
    if (Array.isArray(over) || typeof over !== "object" || over === null) return over;
    const out = Array.isArray(base) ? {} : Object.assign({}, base);
    for (const k in over) out[k] = base && typeof base[k] === "object" && !Array.isArray(base[k]) ? merge(base[k], over[k]) : over[k];
    return out;
  };

  /* A theme without its own saveKey still gets its own save slot. */
  function merged(over) {
    const c = A.deepMerge(A.builtInConfig, over);
    if (!(over.game && over.game.saveKey)) c.game = Object.assign({}, c.game, { saveKey: A.builtInConfig.game.saveKey + "-custom" });
    return c;
  }
  A.customConfigText = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  /* Returns the config to play with: the stored custom one merged over the built-in, or the built-in. */
  A.resolveConfig = function (builtIn) {
    A.builtInConfig = builtIn;
    const t = A.customConfigText();
    if (!t) return builtIn;
    try { const c = merged(A.evalConfig(t)); c._custom = true; return c; }
    catch (e) { console.warn("Custom config failed, using built-in:", e); A._customError = e.message; return builtIn; }
  };
  A.saveCustomConfig = function (text) {
    const cfg = merged(A.evalConfig(text)); // throws with a message if broken
    localStorage.setItem(KEY, text);
    return cfg;
  };
  A.clearCustomConfig = function () { try { localStorage.removeItem(KEY); } catch (e) {} };

  /* Text to show in the in-game editor: the custom one, else the original config.js file. */
  A.currentConfigText = async function () {
    const t = A.customConfigText(); if (t) return t;
    try { const r = await fetch("config.js"); if (r.ok) return await r.text(); } catch (e) {}
    return "window.GAME_CONFIG = " + JSON.stringify(A.builtInConfig, null, 2) + ";";
  };

  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("Couldn't load the zip reader.")); document.head.appendChild(s); });
  }
  /* Load a picked file: .js / .json (config) or .zip (config + images). */
  A.loadThemeFile = async function (file) {
    if (/\.zip$/i.test(file.name)) {
      if (!window.JSZip) await loadScript("engine/vendor/jszip.min.js");
      const zip = await window.JSZip.loadAsync(file);
      const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir && !/(^|\/)(__MACOSX|\.)/.test(n));
      const cfgName = names.find((n) => /(^|\/)config\.(js|json)$/i.test(n)) || names.find((n) => /\.(js|json)$/i.test(n) && !/engine\//.test(n));
      let cfg = A.C;
      let images = 0;
      if (cfgName) cfg = A.saveCustomConfig(await zip.files[cfgName].async("string"));
      const files = [];
      for (const n of names) if (IMG_RE.test(n)) {
        const blob = await zip.files[n].async("blob");
        const type = /\.svg$/i.test(n) ? "image/svg+xml" : blob.type;
        files.push(new File([blob], n.split("/").pop(), { type }));
      }
      if (files.length) images = await A.importImageFilesFor(cfg.game.saveKey, files);
      if (!cfgName && !files.length) throw new Error("No config or images found in that zip.");
      return { config: !!cfgName, images };
    }
    const text = await file.text();
    A.saveCustomConfig(text);
    return { config: true, images: 0 };
  };
})();
