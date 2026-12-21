// Biyoma özgü havada uçuşan parçacıklar: durum tutmaz, zamandan hesaplanır.
(function () {
  const G = globalThis.G = globalThis.G || {};
  function ambient(g, W, H, p, theme, time) {
    if (G.state && !G.state.opt('particles')) return; // Ayarlar > Görüntü > Parçacıklar
    const { kind, color, n } = G.env.THEMES[theme].fx, h = G.env.hash, count = Math.round(n * Math.min(1.6, W / 800 + 0.4));
    for (let i = 0; i < count; i++) {
      const s = 0.5 + h(i, 4), a = h(i, 1) * W, b = h(i, 2) * H, c = color[i % color.length], m = (v, k) => ((v % k) + k) % k; let x, y, z = 1, al = 0.9;
      if (kind === 'ember') { x = m(a + Math.sin(time * s + i) * 14 + time * 6, W); y = m(b - time * 26 * s, H); al = 0.4 + 0.6 * Math.abs(Math.sin(time * 3 + i)); z = i % 5 ? 1 : 2; }
      else if (kind === 'snow') { x = m(a - time * 22 * s + Math.sin(time + i) * 8, W); y = m(b + time * 34 * s, H); z = i % 4 ? 1 : 2; }
      else if (kind === 'dust') { x = m(a + time * 60 * s, W); y = m(b + Math.sin(time + i) * 6, H); al = 0.45; z = 1 + (i % 2); }
      else if (kind === 'bubble') { x = a + Math.sin(time * 2 + i) * 3; y = H - m(b * 0.4 + time * 12 * s, H * 0.5); al = 0.6; }
      else { x = a + Math.sin(time * 0.5 * s + i) * 22; y = b + Math.cos(time * 0.7 * s + i * 2) * 14; al = Math.max(0, Math.sin(time * 1.6 * s + i * 3)); z = i % 3 ? 1 : 2; }
      g.globalAlpha = al; g.fillStyle = c; g.fillRect(Math.round(x / p) * p, Math.round(y / p) * p, z * p, z * p);
    }
    g.globalAlpha = 1;
  }
  G.fx.ambient = ambient;
})();
