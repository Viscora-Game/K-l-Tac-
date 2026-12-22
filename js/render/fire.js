// Kamp ateşi: ana menü ve hikâye sahneleri ortak kullanır. x, y: ateşin zemindeki ortası, p: bir çizim pikselinin boyu.
(function () {
  const G = globalThis.G;
  G.fx.fire = function (g, x, y, p, clock) {
    const beat = Math.floor(clock * 9), box = (dx, dy, w, hh, c) => { g.fillStyle = c; g.fillRect(Math.round(x + dx * p), Math.round(y + dy * p), w * p, hh * p); };
    box(-9, -2, 18, 3, '#3a2622'); box(-7, -4, 14, 2, '#5c3a2a'); box(-10, 0, 3, 2, '#7a7084'); box(8, 0, 3, 2, '#7a7084');
    for (let i = 0; i < 7; i++) {
      const hh = Math.round(Math.max(3, (7 - Math.abs(i - 3) * 2) * 1.6 + ((beat * (i + 3)) % 4))), a = Math.round(hh * 0.65), b = Math.round(hh * 0.32), dx = i * 2 - 7;
      box(dx, -4 - hh, 2, hh, '#e2562a'); box(dx, -4 - a, 2, a, '#ff9a3a'); if (i > 1 && i < 5) box(dx, -4 - b, 2, b, '#ffe08c');
    }
  };
})();
