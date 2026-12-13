/* Small helpers shared by every engine file. */
(function () {
  const A = (window.ARC = window.ARC || {});

  const SUF = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
  A.fmt = function (n, dec = 1) {
    if (n === undefined || n === null || isNaN(n)) return "0";
    if (!isFinite(n)) return "∞";
    if (n < 0) return "-" + A.fmt(-n, dec);
    if (n < 10 && n % 1) return n.toFixed(1).replace(/\.0$/, "");
    if (n < 1000) return Math.floor(n).toString();
    const i = Math.floor(Math.log10(n) / 3);
    if (i < SUF.length) {
      const v = n / Math.pow(10, i * 3);
      return (v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2)).replace(/\.?0+$/, "") + SUF[i];
    }
    return n.toExponential(2).replace("e+", "e");
  };
  A.fmtTime = function (s) {
    s = Math.max(0, Math.floor(s));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    if (h) return h + "h " + m + "m";
    if (m) return m + "m " + x + "s";
    return x + "s";
  };
  A.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  A.tpl = function (str, vars) {
    return String(str || "").replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] !== undefined ? vars[k] : m));
  };
  A.rand = (a, b) => a + Math.random() * (b - a);
  A.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  A.hash = function (s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };

  /* Price of one component at a given level. */
  A.priceAt = function (spec, level, extra) {
    if (spec === undefined || spec === null) return 0;
    if (typeof spec === "number") return spec;
    let v;
    if (spec.add !== undefined) v = (spec.base || 0) + spec.add * level;
    else v = (spec.offset || 0) + (spec.base || 0) * Math.pow(spec.growth || 1, level);
    if (spec.perLocation && extra && extra.loc !== undefined) v *= Math.pow(spec.perLocation, extra.loc);
    return Math.round(v * 100) / 100;
  };
  /* Full cost object {currency, points, essence} at a level. */
  A.costAt = function (cost, level, extra) {
    cost = cost || {};
    return {
      currency: A.priceAt(cost.currency, level, extra),
      points: A.priceAt(cost.points, level, extra),
      essence: A.priceAt(cost.essence, level, extra),
    };
  };
})();
