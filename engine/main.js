/* Boot + main loop. */
(function () {
  const A = (window.ARC = window.ARC || {});
  const STEP = 0.05;

  function applyTheme(cfg) {
    const t = cfg.theme, r = document.documentElement.style;
    for (const k in t.colors) r.setProperty("--" + k, t.colors[k]);
    r.setProperty("--fh", t.fonts.heading); r.setProperty("--fb", t.fonts.body);
    if (t.fonts.googleFontsUrl) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = t.fonts.googleFontsUrl; document.head.appendChild(l); }
    if (t.customCSS) { const s = document.createElement("style"); s.textContent = t.customCSS; document.head.appendChild(s); }
    const fav = document.createElement("link"); fav.rel = "icon"; fav.href = A.imgURL(cfg.game.characterImage); document.head.appendChild(fav);
  }

  A.boot = async function (builtIn) {
    const cfg = A.resolveConfig(builtIn); // a theme loaded in Settings replaces the built-in config
    await A.loadImportedImages(cfg); // before the theme so the favicon can use an imported picture
    applyTheme(cfg);
    const offline = A.init(cfg);
    A.preloadImages(cfg);
    A.initRender(document.getElementById("scene"));
    A.initUI(offline);
    if (A._customError) A.toast("Your custom theme has an error, so the built-in one is showing: " + A._customError);
    let last = performance.now(), acc = 0, uiT = 0, saveT = 0;
    function frame(now) {
      let dt = (now - last) / 1000; last = now;
      if (dt > 2) { // tab was hidden: catch up without visuals
        A.fastForward(Math.min(dt, cfg.balance.offline.maxMinutes * 60));
        dt = 0;
      }
      dt = Math.min(dt, 0.25);
      A.renderHold(dt);
      acc += dt;
      while (acc >= STEP) { A.tick(STEP); acc -= STEP; }
      A.renderFrame(dt);
      A.uiHold(dt);
      uiT += dt; if (uiT > 0.25) { uiT = 0; A.updateUI(); }
      saveT += dt; if (saveT > 10) { saveT = 0; A.save(); }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    const save = () => A.save();
    document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });
    window.addEventListener("pagehide", save);
  };
})();
