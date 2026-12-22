// Biyom kataloğu, arka plan ve savaş karosu. Yeni biyom: js/art/biomes/ altına bir dosya eklemek yeterli.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, mix, dark, light, oval } = G.shapes;
  // sky: yukarıdan ufka; far/mid/near: silüet katmanları; floor: [ana, ikinci, derz]; land/water: harita; fx: uçuşan parçacık
  const THEMES = Object.fromEntries(Object.entries(G.biomeArt).map(([k, b]) => [k, b.theme]));
  const art = (theme) => (theme === 'title' ? G.titleArt : G.biomeArt[theme]);
  // Biyom çizimi üç parça: scene (uzak plan), live (hareketli, isteğe bağlı), front (ön silüet, isteğe bağlı)
  function far(r, W, H, theme) { const b = art(theme); G.shapes.skyFill(r, W, H, b.theme.sky); b.scene(r, W, H, b.theme); }
  function backdrop(r, W, H, theme) { const b = art(theme); far(r, W, H, theme); if (b.front) b.front(r, W, H, b.theme); }
  // Baş hizasındaki pus: arka sıradaki karakterler kalabalık ufka karışmaz. g: r'nin çizdiği tuval
  function veil(r, g, W, H, theme) {
    const t = art(theme).theme; if (theme === 'title' || !t.mid) return; const band = Math.round(H * 0.46), c = mix(t.mid, t.sky[Math.min(3, t.sky.length - 1)], 0.35);
    for (let y = 0; y < band; y += 2) { g.globalAlpha = 0.46 * (y / band) ** 1.3; r(0, H - band + y, W, Math.min(2, band - y), c); } g.globalAlpha = 1;
  }

  function tile(r, X, Y, w, h, theme, cx, cy, zone) {
    const t = THEMES[theme], tint = zone === 'ally' ? '#3fae9c' : zone === 'enemy' ? '#c04452' : null, [a, b, grout] = t.floor;
    const base = tint ? mix((cx + cy) % 2 ? a : b, tint, 0.12) : dark((cx + cy) % 2 ? a : b, 0.05), hi = light(base, 0.1), lo = dark(base, 0.14), s = cx * 9 + cy * 31;
    const glow = theme === 'volcano' || theme === 'void'; r(X, Y, w, h, glow ? grout : mix(grout, base, 0.42)); r(X + 1, Y + 1, w - 2, h - 2, base);
    r(X + 1, Y + 1, w - 2, 1, hi); r(X + 1, Y + 1, 1, h - 3, hi); r(X + 1, Y + h - 2, w - 2, 1, lo);
    const P = (n, f) => { for (let i = 0; i < n; i++) f(X + 3 + Math.floor(hash(s, i) * (w - 9)), Y + 3 + Math.floor(hash(s + 5, i) * (h - 9)), hash(s + 9, i)); };
    P(Math.round(w * h / 90), (x, y, q) => r(x, y, 1 + (q > 0.5), 1, q > 0.5 ? lo : hi));
    const d = t.detail;
    if (d === 'rubble') P(2, (x, y, q) => { r(x, y, 4, 2, lo); r(x, y - 1, 3, 2, hi); if (q > 0.6) r(x + 5, y + 1, 2, 1, hi); });
    if (d === 'grass') P(5, (x, y, q) => { r(x, y - 2, 1, 3, lo); r(x + 1, y - 1, 1, 2, hi); r(x + 2, y - 2, 1, 3, lo); if (q > 0.85) r(x + 1, y - 2, 1, 1, '#f6e28a'); });
    if (d === 'puddle' && hash(s) > 0.55) { const x = X + (w >> 1), y = Y + (h >> 1); oval(r, x, y, Math.round(w * 0.26), Math.max(2, Math.round(h * 0.16)), mix(t.water, base, 0.25)); r(x - 4, y - 1, 6, 1, light(t.water, 0.35)); } else if (d === 'puddle') P(3, (x, y) => { r(x, y - 2, 1, 3, lo); r(x + 2, y - 1, 1, 2, lo); });
    if (d === 'slab' || d === 'plate') { if (hash(s) > 0.5) { let x = X + 4 + Math.floor(hash(s, 7) * w * 0.4), y = Y + 2; for (let i = 0; i < h * 0.6; i++) { r(x, y + i, 1, 1, lo); if (hash(s, i + 20) > 0.45) x++; } } else if (d === 'slab' && hash(s) < 0.14) { oval(r, X + (w >> 1), Y + (h >> 1), 3, 2, '#c9c3ac'); r(X + (w >> 1), Y + (h >> 1), 1, 1, grout); } }
    if (d === 'plate') for (const [x, y] of [[3, 3], [w - 5, 3], [3, h - 6], [w - 5, h - 6]]) { r(X + x, Y + y, 2, 2, '#c08a4a'); r(X + x + 1, Y + y + 1, 1, 1, lo); }
    if (d === 'sand') for (let i = 0; i < 3; i++) { const y = Y + 4 + Math.round((i + hash(s, i)) * h / 4); for (let x = 3; x < w - 4; x++) if (hash(s + i, x >> 3) > 0.4) r(X + x, Math.min(Y + h - 5, y + Math.round(Math.sin(x * 0.4 + i))), 1, 1, i % 2 ? hi : lo); }
    if (d === 'ice') P(2, (x, y) => { for (let i = 0; i < 6; i++) r(x + i, y + 4 - i, 2, 1, i < 3 ? '#eefaff' : hi); });
    if (d === 'moss') P(3, (x, y, q) => { r(x, y, 5, 2, '#3f8f86'); r(x + 1, y - 1, 3, 1, '#58b8a4'); if (q > 0.6) { r(x + 2, y - 4, 1, 3, '#d8d0e8'); r(x + 1, y - 5, 3, 1, t.accent); } });
    if (d === 'lava' && hash(s) > 0.45) { let x = X + 3 + Math.floor(hash(s, 7) * w * 0.4), y = Y + 3; for (let i = 0; i < h * 0.7 - 2; i++) { r(x, y + i, 2, 1, '#ff7a2a'); if (i % 3 === 0) r(x, y + i, 1, 1, '#ffd34d'); if (hash(s, i + 20) > 0.4) x += 1; } }
    if (d === 'rune' && hash(s) > 0.6) { const x = X + (w >> 1), y = Y + (h >> 1), c = mix(t.accent, base, 0.45); r(x - 4, y - 3, 8, 1, c); r(x - 4, y + 3, 8, 1, c); r(x - 5, y - 2, 1, 5, c); r(x + 4, y - 2, 1, 5, c); r(x - 1, y - 1, 2, 3, c); }
  }
  // Zemin ile ufku birleştirir: ufuk çizgisinde düzensiz geçiş, arkadan öne koyulaşan ışık
  function settle(r, g, W, H, h0, theme) {
    const t = THEMES[theme], a = (v) => { g.globalAlpha = v; };
    for (let x = 0; x < W; x += 2) { const k = 1 + Math.round(hash(x, 41) * 2.4 + hash(x >> 3, 42) * 3); r(x, h0, 2, k, t.near); if (hash(x, 43) > 0.6) { a(0.5); r(x, h0 + k, 2, 1, t.near); a(1); } }
    const deep = H - h0, haze = t.sky[t.sky.length - 1];
    for (let y = 0; y < deep; y += 3) { const q = y / deep; a(q < 0.4 ? 0.13 * (1 - q / 0.4) : 0.2 * ((q - 0.4) / 0.6)); r(0, h0 + y, W, 3, q < 0.4 ? haze : t.near); }
    const side = Math.round(W * 0.14); for (let x = 0; x < side; x += 3) { a(0.2 * (1 - x / side) ** 1.5); r(x, h0, 3, deep, t.near); r(W - x - 3, h0, 3, deep, t.near); }
    a(1);
  }
  G.env = { settle, veil, THEMES, art, far, backdrop, tile, hash };
})();
