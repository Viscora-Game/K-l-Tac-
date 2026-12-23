// Bataklık, orman ve boşluk: balçık ana, mantar kral, gül kraliçe, boşluğun gözü, sandık kral.
(function () {
  const G = globalThis.G, { pad, phase, blend, GOLD, BONE } = G.pix, { spin, tube, curve, spikes, crown, glare, flat, soft } = G.bossKit, INKY = '#1a1020', ROCK = { tex: 'rock' };
  // Taçlı dev jöle: kolu bacağı yok, bütün gövdesiyle yayılıp uzar
  function bog(pose) {
    const S = pad(120), { atk, hurt, cast, wind } = phase(pose), k = { idle0: 0, idle1: 2.4, walk0: -4, walk1: 4, attack: -4.5, pass: 0, windup: 7, cast: -4, recover: -2, hurt: 7 }[pose], X = 60 + (atk ? 6 : 0), w = 45 + k, top = 37 + k * 1.9, h = 113 - top;
    const hex = '#6a9040', lite = '#cfe890', deep = '#3c5a2c', core = '#54783a', INKED = '#142a24', at = (u, v) => [X + u * w, 113 - v * h]; // u: -1…1 en, v: 0…1 boy
    const dome = Array.from({ length: 41 }, (_, i) => { const a = Math.PI * i / 40, c = Math.cos(a); return [X + Math.sign(c) * Math.abs(c) ** 0.8 * w, 106 - Math.sin(a) ** 0.86 * (106 - top)]; });
    // gövde: kubbe, yere yayılan etek, kopan damla
    S.put(S.or(S.cut(S.poly(dome), S.box(0, 106, 120, 20)), S.el(X, 107, w + 4, 8), S.el(X - w * 0.62, 110, 15, 5.4), S.el(X + w * 0.66, 110, 14, 5.4)), hex); S.put(S.el(X - w - 3, 111.8, 4.6, 3.4), hex);
    // içi görünen katmanlar: koyu çekirdek, dalgalı taban
    S.put(S.el(...at(-0.06, 0.4), w * 0.76, h * 0.34), core, flat); S.put(S.cut(S.el(X, 105, w - 3, 14 + k * 0.3), S.box(0, 110, 120, 20)), deep, flat); for (let i = -3; i <= 3; i++) S.put(S.el(X + i * w * 0.25, 95 + (i & 1) * 2 - k * 0.2, 4.4, 3), deep, flat);
    // yuttuğu eşyalar: para, anahtar, eski bir yüzük
    for (const [u, v, r] of [[-0.62, 0.28, 3.6], [0.55, 0.2, 3.2], [-0.2, 0.17, 2.8]]) { S.put(S.el(...at(u, v), r), blend(GOLD, hex, 0.25)); S.put(S.el(...at(u, v), r * 0.4), blend(GOLD, deep, 0.5), flat); }
    { const [a, c] = at(-0.42, 0.4); S.put(S.or(S.cut(S.el(a, c, 4.2), S.el(a, c, 1.9)), S.seg(a + 3, c + 3, a + 11, c + 9, 2.4), S.seg(a + 9, c + 8, a + 11.4, c + 5, 2)), blend(GOLD, hex, 0.3), soft); }
    // kabarcıklar
    for (const [u, v, r] of [[-0.72, 0.5, 3], [-0.5, 0.64, 4.2], [-0.24, 0.36, 3.2], [0.72, 0.38, 3.4], [0.6, 0.56, 2.2], [-0.32, 0.8, 2.4], [0.3, 0.27, 2.2], [-0.8, 0.3, 2]]) { const [a, c] = at(u, v + (pose === 'idle1' ? 0.02 : 0)); S.put(S.el(a, c, r + 1.2), core, flat); S.put(S.el(a, c, r), lite, soft); S.put(S.el(a + r * 0.3, c - r * 0.3, r * 0.34), '#ffffff', flat); }
    // ıslak parlamalar
    S.put(S.poly([at(-0.86, 0.36), at(-0.8, 0.58), at(-0.64, 0.76), at(-0.6, 0.73), at(-0.73, 0.55), at(-0.79, 0.36)]), lite, flat); S.put(S.el(X + 14, top + 13, 16, 4.4), '#eefab8', flat); S.put(S.el(X + 32 + k * 0.6, top + 21 - k * 0.2, 2.6, 2), '#eefab8', flat);
    // yüz
    const y = at(0, 0.6)[1], e = [X + 5, X + 25];
    if (hurt) for (const x of e) S.put(S.or(S.seg(x - 5, y - 3, x + 3, y + 1, 2.8), S.seg(x + 3, y + 1, x - 5, y + 5, 2.8)), INKED, flat);
    else for (const x of e) { S.put(S.el(x, y, 5, atk || cast ? 7.4 : 6.6), INKED, flat); S.put(S.el(x + 1.8, y - 2.8, 2, 2.2), '#ffffff', flat); S.put(S.el(x - 1.6, y + 3, 1.1), '#7fae5a', flat); }
    if (atk || wind) S.put(S.or(S.seg(e[0] - 6, y - 11, e[0] + 5, y - 8, 2.6), S.seg(e[1] - 4, y - 8, e[1] + 6, y - 11, 2.6)), deep, flat);
    const m = y + 14; if (hurt) S.put(S.or(S.seg(X + 10, m + 3, X + 15, m, 2.4), S.seg(X + 15, m, X + 20, m + 3, 2.4)), INKED, flat); else if (atk || cast) { S.put(S.el(X + 17, m + 2, 9, 6.4), INKED, flat); S.put(S.el(X + 18, m + 5, 5, 2.6), '#c85a6a', flat); } else S.put(S.or(S.seg(X + 10, m - 1, X + 14, m + 1.4, 2.4), S.seg(X + 14, m + 1.4, X + 20, m + 1.4, 2.4), S.seg(X + 20, m + 1.4, X + 24, m - 1, 2.4)), INKED, flat);
    crown(S, X + 1, top + 4, 40, 17, { gem: '#e0474c', gem2: '#5fd4ff' });
    return S.finish();
  }
  function spore(pose) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 52 + lean, y = b * 1.6, up = wind || cast, cap = '#6d42a8', spot = '#8ff0d8', skin = '#cdbba8', moss = '#5a8a4a', dark = blend(skin, '#2c1a4e', 0.42);
    for (const [a, c] of [[-42, 40], [44, 30], [-46, 62], [40, 48]]) S.put(S.el(X + a, c - b * 4, 1.8), spot, flat);
    S.put(tube(S, [[X - 18, 66 + y], [X - 34, 74 + y], [X - 34 + st, 92 + y]], 12, 9, 6), dark); S.put(S.or(...[-5, 0, 5].map((k) => S.seg(X - 34 + st, 92 + y, X - 35 + k + st, 101 + y, 3.6))), dark);
    // kök bacaklar, kalın gövde, yosun etek
    for (const [k, o, c] of [[12, st, dark], [-11, -st, skin]]) { S.put(S.poly([[X + k - 10, 88], [X + k + 10, 88], [X + k + 9 + o, 106], [X + k - 9 + o, 106]]), c, ROCK); for (const r of [-13, -3, 8, 15]) S.put(S.seg(X + k + o, 104, X + k + r + o, 113, 5), c); }
    S.put(S.poly([[X - 20, 48 + y], [X + 22, 48 + y], [X + 25, 74 + y], [X + 27, 95], [X - 25, 95], [X - 23, 74 + y]]), skin, ROCK); S.put(S.poly([[X - 26, 82 + y], [X + 27, 82 + y], [X + 29, 95], [X + 20, 91], [X + 14, 101], [X + 6, 92], [X - 2, 102], [X - 9, 92], [X - 17, 100], [X - 28, 93]]), moss, ROCK); S.put(S.seg(X - 25, 83 + y, X + 27, 83 + y, 4), GOLD); S.put(S.el(X + 2, 83 + y, 4), spot);
    // yüz ve kök sakal
    const h = 62 + y; for (const [k, l] of [[-9, 17], [-3, 23], [3, 27], [9, 22], [15, 16]]) S.put(tube(S, [[X + k, h + 6], [X + k + 1, h + 6 + l * 0.6], [X + k - 2 + b, h + 5 + l]], 5, 1.4, 5), '#efe6d4'); S.put(S.poly([[X + 1, h - 1], [X + 7, h - 1], [X + 9, h + 8], [X + 1, h + 8]]), blend(skin, '#c86a6a', 0.24));
    if (hurt) S.put(S.or(S.seg(X - 12, h, X - 3, h + 1, 2.4), S.seg(X + 9, h + 1, X + 17, h, 2.4)), INKY, flat); else { glare(S, X - 7, h, spot, 11, 8); glare(S, X + 14, h, spot, 9, 7); } if (atk || up) S.put(S.el(X + 5, h + 12, 6, 4), '#2a1428', flat); S.put(S.or(S.seg(X - 14, h - 6, X - 2, h - 4, 3), S.seg(X + 9, h - 4, X + 19, h - 6, 3)), dark, soft);
    // şapka: solungaçlar, dantel, benekler
    const t = 48 + y; S.put(S.el(X + 1, t, 44, 9), blend(cap, '#140c22', 0.45)); for (let i = -6; i <= 6; i++) S.put(S.seg(X + 1 + i * 3, t - 4, X + 1 + i * 6.6, t + 7 - Math.abs(i) * 0.7, 1.4), '#c8a8e8', flat);
    S.put(S.cut(S.or(S.el(X + 1, t - 1, 47, 38), S.el(X - 3, t - 10, 37, 32)), S.box(0, t + 1, 120, 60)), cap); for (let i = 0; i < 11; i++) S.put(S.el(X - 44 + i * 9, t + 1, 5, 4.4), i % 2 ? '#8a5cc8' : cap); for (const [a, c, r, s] of [[-28, -17, 8, 6.4], [-5, -26, 7, 5.4], [20, -21, 8.4, 6.6], [36, -9, 5, 4.4], [-41, -7, 4, 3.6], [4, -9, 5.4, 4.4]]) { S.put(S.el(X + a, t + c, r, s), spot); S.put(S.el(X + a + r * 0.3, t + c - s * 0.3, r * 0.34, s * 0.34), '#ffffff', flat); } crown(S, X + 1, t - 34, 27, 11, { gem: spot, gem2: '#ff8ac0' });
    // asa tutan ön kol
    const f = atk ? [X + 47, 76] : up ? [X + 50, 60] : [X + 46, 78 + y], tail = atk ? 11 : up ? 20 : 30, a = (atk ? 36 : up ? -82 : -84) * Math.PI / 180, at = (u) => [f[0] + Math.cos(a) * u, f[1] + Math.sin(a) * u], n = at(26), W = spin(S, f, a); W.put(S.or(S.seg(...at(-tail), ...at(0), 4.4), S.seg(...at(0), ...at(22), 5)), '#7a5038'); W.put(S.el(...n, 9.4), blend(cap, '#ffffff', 0.12)); W.put(S.el(...n, 5.6), spot, soft); W.put(S.el(n[0] + 1.6, n[1] - 1.6, 2), '#ffffff', flat);
    S.put(tube(S, [[X + 21, 75 + y], [X + 34, 81 + y * 0.5 - (up ? 8 : 0)], f], 12, 9, 6), skin); S.put(S.el(...f, 6.6), skin); S.put(S.el(X + 25, 75 + y, 4, 3), moss, soft);
    return S.finish();
  }
  function rose(pose) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 50 + lean, y = b * 1.6, up = wind || cast, bark = '#7c4454', dark = '#46243a', red = '#e0406a', deep = '#94244e', leaf = '#4a8a50', glow = '#ffe9a0';
    // arkadaki dikenli sarmaşıklar
    for (const p of [[[X - 14, 84], [X - 40, 78], [X - 36, 48 + b * 2], [X - 46, 30 + b * 2]], [[X + 14, 84], [X + 38, 88], [X + 46, 60 - b * 2], [X + 38, 40 - b * 2]]]) { S.put(tube(S, p, 6, 2.4, 10), leaf); spikes(S, p, '#e8d8a8', { w0: 2.4, w1: 1.2, h: 5, n: 5, side: 1 }); const e = p[3]; S.put(S.el(e[0], e[1], 5.4), deep); S.put(S.el(e[0] + 1, e[1] - 1, 3), red, soft); }
    // taç yapraklarından etek: üç kat
    for (const [t, w, l, n, c] of [[74, 25, 40, 5, deep], [70, 19, 32, 4, blend(red, deep, 0.4)], [66, 13, 24, 3, red]]) for (let i = 0; i < n; i++) { const k = (i / (n - 1) - 0.5) * 2, s = st * k * 0.6; S.put(S.poly(curve([[X + k * 5, t + y - 8], [X + k * w * 1.15 - 9, t + l * 0.45], [X + k * w * 1.5 - 9 + s, t + l * 0.86], [X + k * w * 1.55 + s, t + l], [X + k * w * 1.5 + 9 + s, t + l * 0.86], [X + k * w * 1.15 + 9, t + l * 0.45], [X + k * 5, t + y - 8]], 18)), c); S.put(S.seg(X + k * w * 0.8, t + l * 0.3, X + k * w * 1.5 + s, t + l * 0.88, 1.4), blend(c, '#2a0a24', 0.35), flat); }
    // uzak kol, gövde
    S.put(tube(S, [[X - 11, 48 + y], [X - 26, 58 + y], [X - 27 + st, 76 + y]], 8, 5.4, 6), dark); S.put(S.or(...[-5, 0, 5].map((k) => S.seg(X - 27 + st, 76 + y, X - 28 + k + st, 85 + y, 2.6))), dark);
    S.put(S.poly([[X - 14, 43 + y], [X + 15, 43 + y], [X + 11, 56 + y], [X + 8, 66 + y], [X + 11, 72 + y], [X - 10, 72 + y], [X - 7, 66 + y], [X - 10, 56 + y]]), bark, ROCK); S.put(S.or(S.seg(X - 12, 46 + y, X + 8, 66 + y, 2.6), S.seg(X + 13, 46 + y, X - 7, 66 + y, 2.6)), leaf); S.put(S.seg(X - 9, 69 + y, X + 10, 69 + y, 4), GOLD); S.put(S.el(X + 1, 56 + y, 4.4), glow);
    for (const d of [-1, 1]) for (const [a, c] of [[20, -9], [22, 1]]) S.put(S.poly([[X + 1 + d * 9, 45 + y], [X + 1 + d * a, 45 + c + y - 3], [X + 1 + d * (a - 2), 45 + c + y + 5]]), leaf);
    // başın ardında açan dev gül
    const H = X + 2, h = 27 + y; for (const [n, r, s, c, o] of [[8, 17, 9.4, deep, 0], [7, 12, 8.4, blend(red, deep, 0.35), 0.4], [6, 8, 7, red, 0.2]]) for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n + o; S.put(S.el(H + Math.cos(a) * r, h + Math.sin(a) * r * 0.86, s, s * 0.9), c); }
    S.put(S.poly([[H - 9, h - 8], [H + 10, h - 8], [H + 12, h + 2], [H + 6, h + 13], [H + 1, h + 15], [H - 6, h + 11], [H - 10, h + 2]]), blend(bark, '#ffd8c8', 0.34)); S.put(S.poly([[H - 10, h + 3], [H - 11, h - 9], [H + 1, h - 11], [H + 12, h - 9], [H + 12, h - 1], [H + 6, h - 6], [H - 4, h - 5]]), deep);
    if (hurt) S.put(S.or(S.seg(H - 5, h, H + 1, h + 1, 2), S.seg(H + 6, h + 1, H + 11, h, 2)), INKY, flat); else { glare(S, H - 2, h + 0.6, glow, 7.4, 5.4); glare(S, H + 8, h + 0.6, glow, 6, 5); } S.put(atk || up ? S.el(H + 4, h + 9, 3, 2.6) : S.seg(H + 1, h + 9, H + 7, h + 8.6, 2), '#6a1030', flat); crown(S, H + 1, h - 9, 21, 10, { gem: red, gem2: '#8affb0' });
    // ön kol: dikenli kırbaç
    const f = atk ? [X + 35, 56] : up ? [X + 31, 32] : [X + 29, 68 + y], v = atk ? [f, [X + 50, 48], [X + 58, 66], [X + 68, 78]] : up ? [f, [X + 34, 14], [X + 12, 6], [X - 14, 12]] : [f, [X + 42, 74 + y], [X + 38, 94], [X + 52, 104]]; S.put(tube(S, v, 5, 2, 12), leaf); spikes(S, v, '#e8d8a8', { w0: 2, w1: 1, h: 5.4, n: 6, side: 1 }); S.put(S.or(S.seg(X + 13, 48 + y, X + 25, 55 + y - (up ? 8 : 0), 8), S.seg(X + 25, 55 + y - (up ? 8 : 0), ...f, 6.4)), bark); S.put(S.el(...f, 4.6), bark);
    return S.finish();
  }
  function voids(pose) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 58 + lean * 1.4, y = b * 3, up = wind || cast, C = 56 + y, hex = '#43306e', dark = blend(hex, '#0c0618', 0.42), iris = '#e8407e', open = up ? 1.12 : hurt ? 0.5 : 1;
    const legs = [[-24, -40, 98], [-12, -20, 108], [2, 4, 104], [16, 24, 109], [26, 42, 97]]; legs.forEach(([a, e, l], i) => { const s = (i % 2 ? 1 : -1) * (b * 3 + st), r = atk && i > 2 ? 14 : 0, p = [[X + a, C + 22], [X + (a + e) / 2 - s, C + 36], [X + e + s + r, l - 8 + y * 0.5 - r], [X + e + (e < 0 ? -7 : 7) + r * 1.4, l + 1 - r * 1.3]]; S.put(tube(S, p, 11, 2.4, 10), i % 2 ? hex : dark); for (const q of curve(p, 5).slice(1, 4)) S.put(S.el(q[0] + 1.6, q[1], 1.7), '#c88ae0', soft); });
    // göz sapları ve kemik dikenler
    for (const [a, l, t] of [[-26, 40, -10], [-12, 49, -5], [14, 49, 6], [28, 39, 11]]) { const e = [X + a + t + b, C - l]; S.put(tube(S, [[X + a * 0.8, C - 24], [X + a, C - l + 9], e], 6.4, 4, 5), hex); S.put(S.el(...e, 5.6), hex); S.put(S.el(e[0] + 1.2, e[1], 3.8), '#fbe8f4', soft); S.put(S.el(e[0] + 2.4, e[1], 1.7, 2.2), iris, flat); }
    S.put(S.el(X, C, 37, 34), hex, { tex: 'scale' }); for (let i = 0; i < 9; i++) { const a = 2.2 + i * 0.36, c = Math.cos(a), s = Math.sin(a); if (i < 8) S.put(S.poly([[X + c * 35 - s * 4, C + s * 32 + c * 4], [X + c * 46, C + s * 42], [X + c * 35 + s * 4, C + s * 32 - c * 4]]), '#e8d8f0'); }
    // dev göz: damarlar, halkalı iris, yarık bebek
    const E = X + 6; S.put(S.el(E, C - 2, 28, 24 * open), dark); S.put(S.el(E, C - 2, 25, 21 * open), '#f6e8f2', soft); for (const [a, r] of [[2.6, 1], [3.3, 0.9], [2.1, 0.9], [3.9, 0.95], [5.4, 0.9]]) S.put(S.seg(E + Math.cos(a) * 23, C - 2 + Math.sin(a) * 19 * open, E + 5 + Math.cos(a + 0.2) * 14 * r, C - 2 + Math.sin(a + 0.2) * 12 * open, 1.3), '#d86a90', flat);
    const g = E + (atk ? 9 : 5); S.put(S.el(g, C - 2, 14, 14 * Math.min(1, open * 1.05)), iris); S.put(S.el(g, C - 2, 9.4, 9.6 * open), '#ff9ac0', soft); S.put(S.el(g, C - 2, 7, 8.4 * open), '#8a1c56', flat); S.put(S.poly([[g, C - 14 * open], [g + 4, C - 2], [g, C + 10 * open], [g - 4, C - 2]]), INKY, flat); S.put(S.el(g + 6, C - 9 * open, 3, 2.6), '#ffffff', flat);
    S.put(S.cut(S.el(E, C - 2, 30, 27), S.or(S.el(E, C + 5, 32, 24 * open), S.box(0, C, 120, 60))), blend(hex, '#ffffff', 0.12)); for (const k of [-14, -6, 2, 10]) { const o = C + 25; S.put(S.poly([[X + k, o - 2], [X + k + 6, o - 2], [X + k + 3, o + 6]]), '#fff3e4'); } crown(S, X + 1, C - 32, 30, 13, { gem: iris, gem2: '#b08aff' });
    return S.finish();
  }
  function mimic(pose) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 50 + lean, y = b, o = atk ? 26 : wind || cast ? 17 : hurt ? 5 : 11 + b * 2, wood = '#74409a', dark = '#3a2058', gem = '#8ff0ff', T = 74 + y;
    for (const [k, s] of [[-28, -st], [24, st]]) { S.put(S.or(S.seg(X + k, 98, X + k + s, 107, 12), S.el(X + k + 3 + s, 109, 11, 5.6)), GOLD); for (const q of [-4, 2, 8]) S.put(S.poly([[X + k + q + s, 108], [X + k + q + 6 + s, 113], [X + k + q + 7 + s, 114.6], [X + k + q + s, 114.6]]), '#f6ead0'); }
    // kapak arkası, karanlık ağız, içindeki gözler
    const tilt = o * 0.35, L = (u, v) => [X - 40 + u, T - o + v - u * tilt / 78]; S.put(S.poly([[X - 38, T - 4], L(2, -6), L(76, -6), [X + 36, T - 4], [X + 34, T + 12], [X - 36, T + 12]]), '#160a1e'); S.put(S.poly([[X - 37, T + 3], L(3, -4), L(75, -4), [X + 35, T + 3]]), '#160a1e', flat); S.put(S.poly([[X - 33, T + 4], L(8, 0), L(70, 0), [X + 31, T + 4]]), '#3a1034', flat);
    for (const k of [-10, 14]) { S.put(S.el(X + k, T - o * 0.5 - 1, 6, Math.min(5.4, o * 0.34)), gem, flat); S.put(S.el(X + k + 1.6, T - o * 0.5 - 1, 1.7, Math.min(4.6, o * 0.3)), INKY, flat); }
    // altın yığını ve dil
    for (const [a, c] of [[-30, 1], [-23, -2], [-16, 1], [24, 0], [30, 2]]) S.put(S.el(X + a, T + c, 4.4, 3), '#ffd45a');     for (let i = 0; i < 9; i++) { const a = X - 35 + i * 8.2, l = i % 3 === 1 ? 12 : 8; S.put(S.poly([[a, T + 4], [a + 3.4, T + 4 - l], [a + 7, T + 4]]), '#fff6e0'); }
    // sandık gövdesi: altın köşeler, kakma taşlar
    S.put(S.poly([[X - 40, T + 1], [X + 38, T + 1], [X + 35, 104], [X - 37, 104]]), wood); for (const k of [82, 89, 96]) S.put(S.seg(X - 36, k + y, X + 34, k + y, 1.3), dark, flat); for (const [a, c] of [[-39, -36], [34, 32], [-15, -14], [11, 10]]) S.put(S.poly([[X + a - 1, T + 2], [X + a + 6, T + 2], [X + c + 5, 104], [X + c - 1, 104]]), GOLD); S.put(S.seg(X - 40, T + 3, X + 38, T + 3, 5), GOLD); S.put(S.seg(X - 37, 103, X + 35, 103, 5), GOLD);
    S.put(S.poly([[X - 9, T + 3], [X + 8, T + 3], [X + 9, T + 15], [X - 0.5, T + 21], [X - 10, T + 15]]), GOLD); S.put(S.el(X - 0.5, T + 10, 4), INKY, soft); S.put(S.poly([[X - 2, T + 11], [X + 1, T + 11], [X + 2, T + 18], [X - 3, T + 18]]), INKY, flat); for (const k of [-26, 22]) S.put(S.poly([[X + k, T + 10], [X + k + 5, T + 16], [X + k, T + 22], [X + k - 5, T + 16]]), gem);
    const tip = atk ? [X + 62, T + 14] : [X + 26, T + 25 + b * 2]; S.put(tube(S, [[X + 6, T - 1], [X + 16, T - 3], [X + 25, T + 7], tip], 13, 7, 8), '#d8507c'); S.put(tube(S, [[X + 9, T - 1], [X + 17, T - 2], [X + 24, T + 7]], 2, 1.6, 6), '#8a2450', flat);
    // kapak: kubbe, üst dişler, taç
    S.put(S.poly([L(-1, 0), L(1, -18), L(12, -30), L(28, -35), L(50, -35), L(66, -30), L(77, -18), L(79, 0)]), wood); for (const u of [12, 27, 47, 62]) S.put(S.seg(...L(u + (39 - u) * 0.25, -31), ...L(u, -3), 1.3), dark, flat); for (const [u, w] of [[4, 5], [36, 6], [70, 5]]) S.put(S.poly([L(u, 0), L(u + (39 - u) * 0.34, -31), L(u + w + (39 - u) * 0.3, -33), L(u + w, 0)]), GOLD); S.put(S.seg(...L(0, -2), ...L(78, -2), 6), GOLD);
    for (let i = 0; i < 9; i++) { const u = 4 + i * 8, l = i % 3 === 0 ? 11 : 7; S.put(S.poly([L(u, 0), L(u + 3.4, l), L(u + 7, 0)]), '#fff6e0'); } for (const u of [20, 58]) S.put(S.poly([L(u - 4, -17), L(u, -23), L(u + 4, -17), L(u, -11)]), gem); if (!hurt) S.put(S.or(S.seg(...L(16, -8), ...L(28, -6), 2), S.seg(...L(50, -6), ...L(62, -8), 2)), dark, soft); const c = L(39, -35); crown(S, c[0], Math.max(17, c[1]), 31, 13, { gem: '#ff5a9a', gem2: gem });
    return S.finish();
  }
  Object.assign(G.regalia, { bogMother: { body: 'slime', draw: bog }, sporeKing: { body: 'shroom', draw: spore }, roseQueen: { body: 'treant', draw: rose }, voidLord: { body: 'eye', draw: voids }, mimicKing: { body: 'mimic', draw: mimic } });
})();
