// Kül Kulesi'nin kesiti: her kat kendi bölümünün odası (biomes/tower-*.js sahnesi), iki yanda taş duvar. Boss katları yüksek ve dışa taşkındır.
// Bir piksel, düşman çiziminin bir pikselidir. Odalar kat kat, görünmeleri yaklaşınca çizilir (ui/screens/tower.js).
(function () {
  const G = globalThis.G = globalThis.G || {}, { hash, mix, dark, light, oval, disc } = G.shapes, P = G.towerProps, I = Math.round;
  const W = 300, ROOM = { x: 40, w: 220 }, TOP = 126, FOOT = 70, SLAB = 6, STONE = '#5f567c';
  const boss = (f) => f % 5 === 0, tall = (f) => (boss(f) ? 134 : 88);
  const topOf = (f, n) => { let y = TOP; for (let k = n; k > f; k--) y += tall(k); return y; }, heightOf = (n) => topOf(1, n) + tall(1) + FOOT;
  const rooms = new Map();
  // Bölümün sahnesi bir kez çizilir; sıradan katlar bunun başka başka yerini gösterir ki alt alta odalar aynı durmasın
  function room(theme, w, h) { const key = theme + w; if (!rooms.has(key)) rooms.set(key, G.sprites.bake(w, h, (r) => { const b = G.biomeArt[theme]; G.env.far(r, w, h, theme); if (b.live) b.live(r, w, h, b.theme, 1.3, 1); if (b.front) b.front(r, w, h, b.theme); })); return rooms.get(key); }

  function wall(r, x0, x1, y, h, f, side) {
    P.bricks(r, x0, y, x1 - x0, h, STONE, f * 7 + side, 13, 7); for (let k = 0; k < 4; k++) r(side < 0 ? x0 + k : x1 - 1 - k, y, 1, h, side < 0 ? light(STONE, 0.28 - k * 0.07) : dark(STONE, 0.55 - k * 0.1)); // solda ay ışığı, sağda gölge
    const X = side < 0 ? x0 + 9 : x1 - 17, c = (x0 + x1) >> 1; if (hash(f, side + 5) > 0.55) { P.arch(r, X - 1, y + 28, 10, 26, dark(STONE, 0.5)); P.arch(r, X + 1, y + 30, 6, 23, '#ffb84a'); r(X + 3, y + 31, 1, 22, '#8a4a2a'); r(X - 2, y + 54, 12, 2, light(STONE, 0.2)); }
    else if (hash(f, side + 9) > 0.5) for (let k = 0; k < 26; k++) { const q = hash(f + side, k); r(c - 9 + I(hash(k, f) * 18), y + I(q * h * 0.7), 3, 2, q > 0.5 ? '#3f6a4a' : '#54875a'); }
  }
  // Bir katın tuvali: iki yan duvar, oda, döşeme. tone: kuralın rengi, boss katında sancak olur
  function floor(r, g, f, wing, tone) {
    const h = tall(f), big = boss(f), x0 = big ? 2 : 12, inner = h - SLAB, th = G.data.towerWings[wing].theme;
    wall(r, x0, ROOM.x - 4, 0, h, f, -1); wall(r, ROOM.x + ROOM.w + 4, W - x0, 0, h, f, 1);
    const src = big ? room(th, ROOM.w, inner) : room(th, 440, inner), sx = big ? 0 : I(hash(f, 77) * 0.999 * (440 - ROOM.w)); g.drawImage(src, sx, 0, ROOM.w, inner, ROOM.x, 0, ROOM.w, inner);
    const beam = G.biomeArt[th].theme.mid; for (const [x, k] of [[ROOM.x - 4, 0.3], [ROOM.x + ROOM.w, 0.1]]) { r(x, 0, 4, h, light(beam, k)); r(x, 0, 1, h, light(beam, k + 0.2)); r(x + 3, 0, 1, h, dark(beam, 0.4)); }
    r(ROOM.x, 0, ROOM.w, 3, '#0d0914', 0.6); r(ROOM.x, 3, ROOM.w, 3, '#0d0914', 0.3);
    // kat döşemesi ve silme
    r(x0 - 2, h - SLAB, W - x0 * 2 + 4, SLAB, '#7d739c'); r(x0 - 2, h - SLAB, W - x0 * 2 + 4, 1, '#b3a9cf'); r(x0 - 2, h - 2, W - x0 * 2 + 4, 2, '#2d2740'); for (let x = x0 + 6; x < W - x0; x += 22) r(x, h - SLAB + 1, 1, SLAB - 3, '#5a5178');
    if (big) { for (let x = 0; x < W; x += 13) if (x < ROOM.x - 8 || x > ROOM.x + ROOM.w + 2) { r(x, 0, 8, 7, STONE); r(x, 0, 8, 1, '#b3a9cf'); r(x + 7, 1, 1, 6, dark(STONE, 0.5)); } for (const x of [11, W - 27]) P.banner(r, x, 34, 16, 62, tone); }
  }
  // Tepe: kale mazgalı, beş sivri kule, ortada yanan taç
  function crown(r) {
    const y = TOP, c = '#6a6088'; wall(r, 2, W - 2, y - 26, 26, 991, -1); r(0, y - 28, W, 3, '#b3a9cf'); r(0, y - 25, W, 1, '#2d2740'); for (let x = 0; x < W; x += 16) { r(x, y - 36, 10, 9, STONE); r(x, y - 36, 10, 1, '#b3a9cf'); r(x + 9, y - 35, 1, 8, dark(STONE, 0.5)); }
    for (const [cx, w, h] of [[34, 13, 46], [266, 13, 46], [88, 17, 62], [212, 17, 62], [150, 25, 80]]) { const b = y - 28, wh = I(h * 0.42); P.bricks(r, cx - w, b - wh, w * 2, wh, c, cx, 11, 6); r(cx - w, b - wh, 2, wh, light(c, 0.3)); r(cx + w - 4, b - wh, 4, wh, dark(c, 0.45)); r(cx - w - 3, b - wh - 3, w * 2 + 6, 4, '#8d83ad'); r(cx - w - 3, b - wh - 3, w * 2 + 6, 1, '#c8bee2');
      for (let k = 0; k < h * 0.58; k++) { const hw = I((w + 2) * (1 - k / (h * 0.58)) ** 1.15); r(cx - hw, b - wh - 4 - k, hw * 2, 1, k % 5 === 4 ? '#5a2438' : '#8a3448'); r(cx - hw, b - wh - 4 - k, Math.max(1, I(hw * 0.4)), 1, '#b8505a'); r(cx + I(hw * 0.5), b - wh - 4 - k, I(hw * 0.5), 1, '#5a2438'); } r(cx - 1, b - h - 8, 2, 8, '#d8b25a'); if (w < 25) { r(cx + 1, b - h - 8, 8, 5, '#c8323c'); r(cx + 9, b - h - 7, 2, 3, '#c8323c'); }
      P.arch(r, cx - 4, b - wh + 6, 8, wh - 8, '#2a2038'); P.arch(r, cx - 3, b - wh + 8, 6, wh - 10, '#ffb84a'); }
    P.fire(r, 150, y - 28 - 88, 6, 1);
  }
  // Etek: kapı, basamak ve kayalar
  function foot(r) {
    wall(r, 4, W - 4, 0, 40, 777, -1); r(0, 0, W, 3, '#8d83ad'); for (let k = 0; k < 40; k++) r(W - 40 + k, 0, 1, 40, '#1c1630', k / 90); P.arch(r, 128, 4, 44, 40, '#2a2038'); P.arch(r, 131, 7, 38, 38, '#6a4632'); for (let i = 0; i < 6; i++) r(131 + i * 7, 12, 1, 32, '#3d281f'); r(131, 20, 38, 3, '#8a90a0'); r(131, 34, 38, 3, '#8a90a0'); r(149, 9, 2, 36, '#2a2038'); r(145, 28, 3, 3, '#ffd98a'); for (const x of [116, 184]) { P.torch(r, x, 18); P.fire(r, x, 15, 5, 1); }
    r(0, 52, W, 18, '#271a30'); for (let i = 0; i < 4; i++) { r(118 - i * 7, 41 + i * 6, 64 + i * 14, 6, i % 2 ? '#6a6088' : '#756a94'); r(118 - i * 7, 41 + i * 6, 64 + i * 14, 1, '#b3a9cf'); }
    for (let i = 0; i < 34; i++) { const x = I(hash(5, i) * W), y = 44 + I(hash(6, i) * 20), s = 5 + I(hash(7, i) * 9); if (x > 88 && x < 212) continue; oval(r, x, y, s, I(s * 0.6), '#231c30'); oval(r, x - 1, y - 1, s - 1, I(s * 0.6) - 1, i % 2 ? '#4a4062' : '#3d3452'); r(x - (s >> 1), y - I(s * 0.6) + 1, s >> 1, 1, '#6f6390'); }
  }
  // Boydan boya gök: altta kül ufku ve sıradağlar, ortada bulutlar, tepede yıldızlar ve ay
  function sky(r, w, h) {
    G.shapes.skyFill(r, w, h, ['#0c0f2c', '#12153a', '#1a1b48', '#262254', '#35295e', '#4a3166', '#653a66', '#864758', '#b05f4a']); P.stars(r, 0, 0, w, h * 0.55, I((w * h) / 1500), 12); P.moon(r, I(w * 0.09), I(h * 0.04) + 14, 13);
    for (let i = 0; i < h / 46; i++) { const x = I(hash(i, 3) * w), y = I(h * 0.2 + hash(i, 4) * h * 0.7), c = mix('#3a3470', '#c0706a', Math.max(0, y / h - 0.3)); for (let k = 0; k < 4; k++) oval(r, x + I((hash(i, k + 9) - 0.5) * 60), y + I(hash(k, i) * 5), 12 + I(hash(i + k, 7) * 18), 3 + (k & 1), k % 2 ? c : light(c, 0.1)); }
    for (const [d, a, c] of [[66, 46, '#5c3550'], [40, 32, '#3f2742'], [20, 18, '#271a30']]) G.shapes.ridge(r, w, h, h - d + a * 0.6, a, 0.02 + a * 0.0004, d, c, { peak: d > 50 });
  }
  G.towerArt = { W, ROOM, TOP, FOOT, SLAB, tall, topOf, heightOf, floor, crown, foot, sky };
})();
