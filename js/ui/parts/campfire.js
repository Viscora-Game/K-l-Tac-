// Ana menüdeki canlı sahne: hazır arka plan üstünde kamp ateşi ve etrafındaki ekip.
(function () {
  const G = globalThis.G, { calm, loop } = G.ui;
  const SEATS = [-0.75, 0.78, -1.45, 1.42, 0]; // ateşe göre yerler, karakter boyu cinsinden; 0 ateşin arkası

  G.campfire = function (canvas, party, at = 0.72) { // at: ateşin yatay yeri
    let back = null, g = null, W = 0, H = 0, p = 1, clock = 0, stop = null;
    const still = calm(), fx = G.fx.create(() => p);
    function fit() {
      W = canvas.parentElement.clientWidth; H = canvas.parentElement.clientHeight; if (!W) return;
      const d = devicePixelRatio || 1; p = Math.max(1, Math.round((H / 190) * d) / d); g = G.field.canvas(W, H, canvas);
      const w = Math.ceil(W / p), hh = Math.ceil(H / p); back = G.sprites.bake(w, hh, (r) => G.env.backdrop(r, w, hh, 'title'));
    }
    function fire(x, y) {
      const beat = Math.floor(clock * 9), box = (dx, dy, w, hh, c) => { g.fillStyle = c; g.fillRect(Math.round(x + dx * p), Math.round(y + dy * p), w * p, hh * p); };
      box(-9, -2, 18, 3, '#3a2622'); box(-7, -4, 14, 2, '#5c3a2a'); box(-10, 0, 3, 2, '#7a7084'); box(8, 0, 3, 2, '#7a7084');
      for (let i = 0; i < 7; i++) {
        const hh = Math.round(Math.max(3, (7 - Math.abs(i - 3) * 2) * 1.6 + ((beat * (i + 3)) % 4))), a = Math.round(hh * 0.65), b = Math.round(hh * 0.32), dx = i * 2 - 7;
        box(dx, -4 - hh, 2, hh, '#e2562a'); box(dx, -4 - a, 2, a, '#ff9a3a'); if (i > 1 && i < 5) box(dx, -4 - b, 2, b, '#ffe08c');
      }
    }
    function glow(x, y, r) { const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, 'rgba(255,150,70,.44)'); c.addColorStop(1, 'rgba(255,120,50,0)'); g.fillStyle = c; g.fillRect(0, 0, W, H); }
    function frame(dt) {
      if (!W) return; if (!still) clock += dt;
      const x = W * at, y = H * 0.955, z = 48 * p;
      g.imageSmoothingEnabled = false; g.drawImage(back, 0, 0, back.width * p, back.height * p); if (!still) G.fx.scenery(g, back.width, back.height, p, 'title', clock); glow(x, y - 8 * p, z * 2.1);
      party.map((look, i) => ({ look, i, x: x + SEATS[i] * z, y: y + (i > 3 ? -15 : i > 1 ? -3 : 2) * p })).sort((a, b) => a.y - b.y)
        .forEach((a) => { G.field.shadow(g, a.x, a.y, z); G.sprites.draw(g, a.look, a.x, a.y, z, { flip: SEATS[a.i] > 0, frame: Math.floor(clock * 1.7 + a.i * 0.6) }); });
      fire(x, y);
      if (still) return;
      if (Math.random() < dt * 14) fx.burst(x, y - 12 * p, { n: 1, up: true, colors: ['#ffb35c'], speed: 46, grav: -20, life: 1.6, size: 1 });
      G.fx.ambient(g, W, H, p, 'ash', clock); fx.draw(g, dt, W);
    }
    return { fit, start() { fit(); stop = loop(frame); }, stop() { if (stop) stop(); } };
  };
})();
