// Haritadaki boss durağı: taş yığınının üstünde o geçidin boss'unun koyu silüeti, altın taç ve bölgenin renginde parlayan gözler.
// Boss'un kendisi gösterilmez; silüet onun çiziminden çıkarılır ve harita pikseline indirilir. Kahramana, yani sola bakar.
(function () {
  const G = globalThis.G, D = G.data, P = G.sprites, { mix, rgb } = G.pix, SIZE = 38, FOOT = 33, WIDE = 34, TALL = 30, DARK = '#231a30', GOLD = '#f0b74a', DEEP = '#a8702a'; // hepsi harita pikseli; WIDE, TALL: silüetin sığdığı yer
  // Boss → tacın orta alt noktası, sonra gözler (x, y; istenirse boyu). Yerler sağa bakan çizime göre
  const FACE = {
    ogre: [[18, 6], [19, 10], [23, 10]], broodQueen: [[27, 15], [25, 19], [29, 19]], bogMother: [[19, 10], [19, 17], [26, 17]], boneKing: [[18, 6], [16, 10], [20, 10]], sandLord: [[21, 5], [18, 8], [22, 8]],
    frostWyrm: [[25, 7], [27, 10]], sporeKing: [[20, 6], [18, 18], [22, 18]], fireWyrm: [[25, 7], [27, 10]], voidLord: [[19, 8], [18, 15, 5]], crownSmith: [[18, 6], [16, 10], [20, 10]],
    tideKing: [[19, 10], [20, 13], [25, 13]], roseQueen: [[19, 6], [17, 9], [21, 9]], clockLord: [[21, 5], [18, 8], [22, 8]], stormLord: [[18, 6], [16, 9], [20, 9]], hydra: [[22, 4], [24, 5], [26, 16], [12, 10]],
    mirrorQueen: [[17, 4], [15, 8], [19, 8]], batLord: [[19, 6], [17, 10], [21, 10]], scorpKing: [[22, 16], [24, 20], [28, 20]], mimicKing: [[19, 7], [13, 13], [24, 13]], ashKing: [[17, 6], [15, 10], [19, 10]],
  };
  const CROWN = ['#..#..#', '##.#.##', '#######', '======='];

  G.mapBoss = (st) => P.memo('boss-node:' + st.name, () => {
    const id = st.enemies.map(([e]) => e).find((e) => D.enemies[e].boss), accent = G.env.THEMES[st.theme].accent, rim = `rgb(${mix(rgb(accent), rgb('#8a7f9c'), 0.45)})`, src = P.get(D.enemies[id].look, 'idle0'), n = src.width, d = src.getContext('2d').getImageData(0, 0, n, n).data, solid = (x, y) => d[(y * n + x) * 4 + 3] > 0;
    let l = n, t = n, r = 0, b = 0; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (solid(x, y)) { l = Math.min(l, x); r = Math.max(r, x + 1); t = Math.min(t, y); b = Math.max(b, y + 1); }
    const k = Math.min(WIDE / (r - l), TALL / (b - t)), w = Math.round((r - l) * k), h = Math.round((b - t) * k), x0 = Math.round((SIZE - w) / 2), y0 = FOOT - h, full = new Set(), key = (x, y) => y * 100 + x;
    // Bir harita pikseli, altına düşen çizim piksellerinin yarısı doluysa dolar
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let on = 0, all = 0; for (let j = Math.floor(t + y / k); j < Math.min(b, t + (y + 1) / k); j++) for (let i = Math.floor(l + x / k); i < Math.min(r, l + (x + 1) / k); i++) { all++; if (solid(i, j)) on++; }
      if (on * 2 >= all) full.add(key(x0 + x, y0 + y));
    }
    const c = P.toCanvas(G.uiArt.mound()), g = c.getContext('2d'), dot = (x, y, w1, h1, color) => { g.fillStyle = color; g.fillRect(SIZE - x - w1, y, w1, h1); }; // aynalı basar
    for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) if (full.has(key(x, y))) dot(x, y, 1, 1, DARK); else if (y < FOOT && (full.has(key(x - 1, y)) || full.has(key(x + 1, y)) || full.has(key(x, y + 1)))) dot(x, y, 1, 1, rim);
    const [[cx, cy], ...eyes] = FACE[id];
    CROWN.forEach((row, j) => [...row].forEach((m, i) => { if (m !== '.') dot(cx - 3 + i, cy - 3 + j, 1, 1, m === '#' ? GOLD : DEEP); }));
    for (const [x, y, s = 2] of eyes) { dot(x, y, s, s, accent); if (s > 2) dot(x + s / 2 - 0.5, y + 1, 1, s - 2, DARK); }
    return c;
  });
  G.mapBoss.SIZE = SIZE;
})();
