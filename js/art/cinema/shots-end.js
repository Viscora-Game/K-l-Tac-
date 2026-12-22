// Oyunun sonundaki sinematik: baba ile kızı, bırakış, ilk kar, yeni kapı. Biçim için shots-old.js'e bak.
(function () {
  const G = globalThis.G, { hash, skyFill, ridge, halo, haze, oval, battlement, dead, smoke } = G.shapes, kit = G.shotKit, clamp = (v) => Math.max(0, Math.min(1, v));
  const KING = { race: 'human', cls: 'king', id: 'aldren' }, CHILD = { race: 'human', cls: 'cleric', id: 'maren' }, crown = (k, x, y, R = 6) => { const c = G.crownArt(R); k.g.drawImage(c.cv, Math.round(x - c.cx), Math.round(y - c.base)); };

  Object.assign(G.shots, {
    // Hasta odası: pencere, mum, yatağın başında kral
    cradle: { pan: 0,
      back(r, W, H) {
        const f = Math.round(H * 0.74), cx = Math.round(W / 2); r(0, 0, W, H, '#1c1526'); for (let y = 0; y < f; y += 9) { r(0, y, W, 1, '#140f1c'); for (let x = (y / 9) % 2 ? 0 : 11; x < W; x += 22) { r(x, y, 1, 9, '#140f1c'); if (hash(x, y) > 0.7) r(x + 1, y + 1, 20, 7, '#221a2e'); } }
        r(0, f, W, H - f, '#33222a'); for (let x = 0; x < W; x += 14) r(x, f, 1, H - f, '#241820'); r(0, f, W, 1, '#5a3c3c');
        // pencere: gece ve ay
        const wx = cx - 78, wy = Math.round(H * 0.15); r(wx - 3, wy - 3, 50, 62, '#4a3c50'); for (let y = 0; y < 56; y++) r(wx, wy + y, 44, 1, ['#141c3c', '#1c2850', '#2c3a68', '#48507c'][Math.min(3, y >> 4)]); for (let i = 0; i < 16; i++) r(wx + Math.floor(hash(i, 1) * 44), wy + Math.floor(hash(i, 2) * 40), 1, 1, '#cfd8f4'); oval(r, wx + 31, wy + 14, 6, 6, '#f0ecd8'); r(wx + 21, wy, 2, 56, '#4a3c50'); r(wx, wy + 27, 44, 2, '#4a3c50'); r(wx - 5, wy + 58, 54, 4, '#6a5870');
        halo(r, cx + 66, f - 30, 62, '#c8743c', 0.55);
        // duvar halısı
        const hx = cx + 24; r(hx - 2, wy, 60, 2, '#c89a50'); r(hx, wy + 2, 56, 34, '#6a2434'); r(hx + 3, wy + 5, 50, 28, '#7c3040'); for (let i = 0; i < 9; i++) r(hx + 3 + i * 6, wy + 36, 3, 4, '#c89a50'); oval(r, hx + 28, wy + 19, 8, 8, '#d9a84a'); oval(r, hx + 28, wy + 19, 5, 5, '#7c3040');
        // yatak
        const bx = cx + 2, by = Math.round(H * 0.78); r(bx + 58, by - 44, 6, 44, '#5a3826'); r(bx + 57, by - 46, 8, 3, '#8a5a36'); r(bx - 4, by - 24, 5, 24, '#5a3826'); r(bx, by - 18, 60, 13, '#8a5a36'); r(bx, by - 26, 60, 9, '#e4dcd0'); r(bx, by - 20, 44, 12, '#3f6a7c'); r(bx, by - 20, 44, 2, '#6a98a8'); for (let i = 0; i < 5; i++) r(bx + 4 + i * 9, by - 15, 3, 3, '#d9b070'); r(bx + 40, by - 32, 18, 8, '#f6f0e4'); r(bx + 40, by - 25, 18, 1, '#b8aea4');
        // yastıktaki baş: koyu sarı saç, kapalı gözler
        oval(r, bx + 47, by - 33, 7, 6, '#d8b060'); oval(r, bx + 44, by - 32, 5, 5, '#f0cdb0'); r(bx + 41, by - 33, 2, 1, '#7a5448'); r(bx + 45, by - 33, 2, 1, '#7a5448'); r(bx + 42, by - 30, 3, 1, '#c88a80');
        r(bx + 22, by - 23, 14, 3, '#f0cdb0'); // örtünün üstündeki kol
        r(cx + 76, by - 24, 20, 3, '#6a4630'); r(cx + 78, by - 21, 3, 21, '#4a3022'); r(cx + 91, by - 21, 3, 21, '#4a3022'); r(cx + 84, by - 33, 4, 9, '#efe6cc');
      },
      live(k) {
        const { r, g, W, H, t } = k, cx = Math.round(W / 2), y = Math.round(H * 0.78), f = k.still ? 0 : Math.floor(t * 9) % 3; kit.glow(k, cx + 86, y - 38, 50, '255,170,80', 0.34 + (k.still ? 0 : Math.sin(t * 8) * 0.04)); r(cx + 85, y - 38 - f, 2, 5 + f, '#ffb35c'); r(cx + 85, y - 35, 2, 2, '#fff2cc');
        kit.actor(k, KING, cx - 8, y + 1, 48, { frame: Math.floor(t * 1.1) }); const bob = Math.floor(t * 1.1) % 2; crown(k, cx - 7, y - 32 + bob); r(cx + 4, y - 21 + bob, 20, 3, '#d8c4b8'); r(cx + 4, y - 19 + bob, 18, 1, '#a02f2c');
        if (!k.still) for (let i = 0; i < 12; i++) { const q = (hash(i, 1) + t * 0.03) % 1; g.globalAlpha = 0.35; r(cx - 70 + hash(i, 2) * 180, H * (0.2 + q * 0.5), 1, 1, '#ffe0b0'); g.globalAlpha = 1; }
      } },
    // Tepede el ele iki kişi, şafakta küle değil ışığa dönüşür
    letgo: { pan: 0, warm: () => [() => { pair = null; }],
      back(r, W, H) {
        skyFill(r, W, Math.round(H * 0.76), ['#3a3560', '#6a4c78', '#b06a80', '#f0a07a', '#ffe0a0']); const cx = Math.round(W / 2); halo(r, cx, Math.round(H * 0.6), Math.round(H * 0.6), '#fff2cc', 0.55); oval(r, cx, Math.round(H * 0.6), 24, 24, '#fff8e0');
        ridge(r, W, H, H * 0.74, 16, 0.03, 7, '#a8607a'); haze(r, W, H * 0.62, H * 0.78, '#ffd0a0', 0.4); for (let x = 0; x < W; x++) { const y = Math.round(H * 0.775 + ((x - cx) / W) ** 2 * H * 0.35 + hash(x >> 1) * 1.5); r(x, y, 1, H - y, '#4a2f4a'); r(x, y, 1, 1, '#ffc890'); }
      },
      live(k) {
        const { r, g, W, H, t } = k, y = Math.round(H * 0.785), cx = Math.round(W / 2), q = k.still ? 0 : clamp((t - 3) / 4.2); if (!pair || pair.t > t) pair = { a: G.fx.dissolve(G.sprites.get(KING, 'idle0')), b: G.fx.dissolve(G.sprites.get(CHILD, 'idle0')) }; pair.t = t;
        for (const [d, x, s, flip] of [[pair.a, cx - 13, 48, 1], [pair.b, cx + 13, 40, -1]]) { d.step(q); if (q < 0.5) G.field.shadow(g, x, y, s); g.save(); g.translate(x, y); g.scale(flip, 1); g.imageSmoothingEnabled = false; g.drawImage(d.cv, -s / 2, Math.round(-s * 23 / 24), s, s); g.restore(); }
        if (q < 0.45) r(cx - 4, y - 16, 8, 2, '#e8d4c8'); // tutuşan eller
        if (!k.still) for (let i = 0; i < 150; i++) { const at = 3 + hash(i, 1) * 4, s = (t - at) / 2.6; if (s <= 0 || s >= 1) continue; g.globalAlpha = 1 - s; r(cx + (hash(i, 2) - 0.5) * 44 + Math.sin(s * 5 + i) * 9 * s, y - hash(i, 3) * 40 - s * H * 0.5, i % 4 ? 1 : 2, i % 4 ? 1 : 2, i % 3 ? '#fff2cc' : '#ffb35c'); g.globalAlpha = 1; }
      } },
    // Yıkık krallıklara kar yağar, pencereler tek tek yanar
    snow: { pan: 34,
      back(r, W, H) {
        skyFill(r, W, Math.round(H * 0.72), ['#1c2648', '#2c3c68', '#4a5c8c', '#7c8cb4', '#b8c4dc']); for (let i = 0; i < 40; i++) r(Math.floor(hash(i, 5) * W), Math.floor(hash(i, 6) * H * 0.3), 1, 1, '#aab8e0'); ridge(r, W, H, H * 0.6, 24, 0.03, 17, '#6a7ca4', { peak: true, cap: 7, capColor: '#eef4fc' });
        for (const [i, u] of KEEP.entries()) kit.castle(r, Math.round(W * u), Math.round(H * 0.68), Math.round(H * 0.77), 1, '#4a5274', i + 3, true); ridge(r, W, H, H * 0.71, 8, 0.04, 23, '#c8d4e8'); ridge(r, W, H, H * 0.785, 8, 0.05, 31, '#e8f0fa');
        for (let i = 0; i < 9; i++) { const x = Math.round((i + 0.5) / 9 * W + hash(i, 3) * 12); dead(r, x, Math.round(H * 0.77), 12 + Math.round(hash(i, 4) * 10), '#4a5274'); }
      },
      live(k) {
        const { r, W, H, t } = k; for (const [i, u] of KEEP.entries()) for (let n = 0; n < 4; n++) { const at = 0.8 + i * 0.8 + n * 0.35; if (!k.still && t < at) continue; const x = Math.round((W + k.pan) * u) - k.x + 3 + n * 8, y = Math.round(H * (0.6 + hash(i, n) * 0.05)); r(x, y, 2, 3, '#ffc56a'); kit.glow(k, x + 1, y + 1, 8, '255,190,100', 0.35); }
        kit.ash(k, k.still ? 60 : 130, ['#ffffff', '#e8f0fa', '#c8d4e8'], 15, 4);
      } },
    // Taç altınından dövülmüş kemerli yeni kapı; Bram başında, ekip içinden geçer
    home: { pan: 0,
      back(r, W, H) {
        const f = Math.round(H * 0.74), cx = Math.round(W * 0.6), top = f - 60; skyFill(r, W, f, ['#5a86c0', '#86acd4', '#b8d0e0', '#f4e0b8']); halo(r, Math.round(W * 0.2), Math.round(H * 0.24), 34, '#fff2cc', 0.7); oval(r, Math.round(W * 0.2), Math.round(H * 0.24), 11, 11, '#fffbe8');
        ridge(r, W, H, H * 0.62, 26, 0.03, 4, '#8aa8c0', { peak: true, cap: 6, capColor: '#f4f8fc' }); ridge(r, W, H, H * 0.72, 12, 0.04, 9, '#6a9870'); r(0, f, W, H - f, '#5a7c4c'); for (let i = 0; i < 110; i++) r(Math.floor(hash(i, 1) * W), Math.round(f + 1 + hash(i, 2) * (H - f)), 2, 1, ['#7a9c5c', '#4a6a42', '#f4e0b8', '#e8788a'][i % 4]);
        battlement(r, cx - 76, f - 66, 152, f, '#9a8c94'); for (const x of [cx - 86, cx + 60]) { battlement(r, x, f - 88, 26, f, '#aca0a6'); r(x + 11, f - 70, 4, 8, '#4a4458'); r(x + 13, f - 106, 1, 16, '#6a4630'); r(x + 14, f - 106, 12, 7, '#d8584c'); r(x + 14, f - 103, 12, 1, '#ffd24a'); }
        const wide = (y, m, d) => Math.round(m * Math.min(1, Math.sqrt((y + 1) / d))); for (let y = -8; y < 60; y++) { const o = wide(y + 8, 36, 26); for (let x = -o; x < o; x++) r(cx + x, top + y, 1, 1, x < -o + 2 ? '#ffe9a4' : x > o - 3 ? '#7a4326' : (y + 8) % 11 === 0 ? '#ad6c2c' : '#e0a848'); }
        for (let y = 0; y < 60; y++) { const w = wide(y, 28, 22); r(cx - w, top + y, w * 2, 1, ['#f8e8c0', '#f4d8a0', '#e8c890', '#c8c088', '#9cb07a'][Math.min(4, Math.floor(y / 12))]); } for (const [dx, dy] of [[-32, 24], [-24, 5], [0, -5], [24, 5], [32, 24]]) { oval(r, cx + dx, top + dy, 2, 2, '#b02a38'); r(cx + dx - 1, top + dy - 1, 1, 1, '#ff9a8a'); }
        for (const s of [-1, 1]) for (let i = 0; i < 12; i++) r(cx + s * (28 + i) - (s < 0 ? 1 : 0), top + 14 + i, 1, 46 - i, i % 4 ? '#7a4f33' : '#5a3826'); // açık duran kanatlar
        for (let y = 0; y < 14; y++) r(cx - 26 - y, f + y, 52 + y * 2, 1, y % 4 ? '#c8b088' : '#b09870');
      },
      live(k) {
        const { W, H, t } = k, cx = Math.round(W * 0.6), y = Math.round(H * 0.785), list = kit.party(6).filter((l) => l.id !== 'bram'), go = k.still ? 0.45 : t / 9;
        list.map((look, i) => ({ look, i, x: W * (-0.12 + go * 0.95) - i * 34 })).filter((a) => a.x < cx - 4).reverse().forEach((a) => { const near = clamp((cx - 4 - a.x) / 26); k.g.globalAlpha = near; kit.actor(k, a.look, Math.round(a.x), y - Math.round((1 - near) * 5), 48, { pose: k.still ? 'idle' : 'walk', frame: Math.floor(t * 7 + a.i) }); k.g.globalAlpha = 1; });
        kit.actor(k, { race: 'dwarf', cls: 'guardian', id: 'bram' }, cx + 46, y + 1, 48, { flip: true, frame: Math.floor(t * 1.4), pose: !k.still && t > 4 && t < 5.4 ? 'cast' : 'idle' });
        if (!k.still) for (let i = 0; i < 24; i++) { const q = (hash(i, 1) + t * 0.05) % 1; k.r(q * W, H * (0.2 + hash(i, 2) * 0.55) + Math.sin(t + i) * 5, 2, 1, i % 2 ? '#f8c8d0' : '#fff2cc'); }
      } },
  });
  const KEEP = [0.04, 0.23, 0.43, 0.66, 0.86]; let pair = null;
})();
