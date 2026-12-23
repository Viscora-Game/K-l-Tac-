// Hayvan hükümdarlar: örümcek ana, gelgit kralı, akrep kral, yarasa efendi.
(function () {
  const G = globalThis.G, { pad, phase, blend, GOLD } = G.pix, { tube, curve, spikes, crown, glare, flat, soft } = G.bossKit, INKY = '#1a1020', SHELL = { tex: 'rock' };
  // Kıskaç: k boy, d yön, gap ağız açıklığı
  function pincer(S, x, y, k, hex, gap, a) {
    const c = Math.cos(a), s = Math.sin(a), P = (l) => l.map(([u, v]) => [x + (u * c - v * s) * k, y + (u * s + v * c) * k]);
    S.put(S.poly(P([[4, 3], [16, 7 + gap], [27, 4 + gap], [33, -1 + gap * 0.6], [22, 1 + gap * 0.5], [12, 0]])), blend(hex, '#140c22', 0.2)); S.put(S.poly(P([[-9, 0], [-6, -9], [6, -14], [19, -13 - gap * 0.4], [31, -6 - gap * 0.5], [35, 0 - gap * 0.4], [24, -4 - gap * 0.3], [13, -1], [8, 8], [-4, 8]])), hex, SHELL);
    for (const u of [16, 21, 26]) S.put(S.poly(P([[u - 1.8, -3.6 - gap * 0.3], [u, 0.4 - gap * 0.3], [u + 1.8, -4 - gap * 0.3]])), '#fff3dc', soft);
  }
  function brood(pose) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = (atk ? 48 : 52) + lean, y = b * 1.6, up = wind || cast, hex = '#5c3058', dark = blend(hex, '#140c22', 0.4), band = '#d889a8', glow = '#ffd34d';
    const leg = (a, k, f, c) => { S.put(S.or(tube(S, [a, [(a[0] + k[0]) / 2, (a[1] + k[1]) / 2 - 2], k], 8, 5.4, 4), S.seg(...k, (k[0] + f[0]) / 2, (k[1] + f[1]) / 2, 5), S.seg((k[0] + f[0]) / 2, (k[1] + f[1]) / 2, ...f, 3)), c); S.put(S.el(...k, 3.6), band); S.put(S.seg(k[0] + (f[0] - k[0]) * 0.4, k[1] + (f[1] - k[1]) * 0.4, k[0] + (f[0] - k[0]) * 0.52, k[1] + (f[1] - k[1]) * 0.52, 5), band, soft); };
    for (const [kx, ky, fx] of [[-30, 52, -38], [-6, 44, -16], [26, 42, 34], [42, 50, 54]]) leg([X + 14, 76 + y], [X + kx, ky + y], [X + fx - st, 112], dark);
    // karın: kum saati mühür, mücevherli sırt
    S.put(S.or(S.el(X - 20, 62 + y, 27, 25), S.el(X - 38, 70 + y, 10, 11)), hex, { tex: 'scale' }); spikes(S, [[X - 42, 54 + y], [X - 24, 37 + y], [X, 44 + y]], band, { w0: 0, w1: 0, h: 9, n: 5, side: 1 });
    S.put(S.poly([[X - 30, 46 + y], [X - 9, 46 + y], [X - 17, 61 + y], [X - 9, 77 + y], [X - 31, 77 + y], [X - 23, 61 + y]]), '#ff8fb8'); S.put(S.poly([[X - 26, 49 + y], [X - 13, 49 + y], [X - 20, 60 + y]]), '#ffd0e0', flat); S.put(S.el(X - 20, 61 + y, 3.4), glow);
    for (const [a, c] of [[-41, 62], [-39, 75], [-3, 57], [-2, 70]]) S.put(S.el(X + a, c + y, 2.6, 3.4), band, soft);
    S.put(S.or(S.el(X + 14, 76 + y, 17, 13), S.el(X + 3, 72 + y, 9, 10)), blend(hex, '#ffffff', 0.06), { tex: 'scale' }); for (const k of [6, 12, 18]) S.put(S.poly([[X + k - 2.4, 66 + y], [X + k - 3, 58 + y], [X + k + 2.4, 65 + y]]), band);
    for (const [kx, ky, fx] of [[-20, 58, -30], [2, 50, -4]]) leg([X + 8, 82 + y], [X + kx, ky + y], [X + fx + st, 114], hex);
    if (atk) { leg([X + 18, 84 + y], [X + 38, 44], [X + 66, 84], hex); leg([X + 16, 84], [X + 24, 66], [X + 30, 114], hex); } else if (up) { leg([X + 18, 82 + y], [X + 44, 58], [X + 52, 22], hex); leg([X + 16, 84 + y], [X + 24, 66 + y], [X + 28, 114], hex); } else { leg([X + 20, 84 + y], [X + 46, 58 + y], [X + 58 + st, 114], hex); leg([X + 16, 84 + y], [X + 24, 64 + y], [X + 27 - st, 114], hex); }
    // baş: dişler, sekiz göz, taç
    const H = X + 32, h = 76 + y; for (const k of [2, 10]) S.put(tube(S, [[H + k - 2, h + 6], [H + k + 4, h + 14], [H + k + (atk ? 7 : 2), h + 24]], 7, 1.6, 6), '#f3e4c8'); S.put(S.or(S.el(H, h, 13, 12), S.el(H + 7, h + 5, 8, 7)), hex);
    for (const [a, c, r] of [[1, -3, 3.4], [10, -2, 3], [-6, -1, 2], [5, 4, 2], [12, 4, 1.7], [-3, 4, 1.6]]) { S.put(S.el(H + a, h + c, r + 1), INKY, flat); S.put(S.el(H + a, h + c, r * (hurt ? 0.4 : 0.8)), glow, flat); } crown(S, H - 1, h - 10, 21, 11, { gem: '#ff6a9a' });
    return S.finish();
  }
  function tide(pose) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = (atk ? 47 : 51) + lean, y = b * 1.6, up = wind || cast, hex = '#3a78a0', dark = blend(hex, '#140c22', 0.36), coral = '#ff8a7a', belly = '#d8e4d0';
    for (const [kx, fx, ky] of [[-34, -42, 84], [-22, -26, 90], [30, 34, 88], [40, 48, 84]]) S.put(S.or(S.seg(X + kx * 0.6, 88 + y, X + kx, ky + y, 7), S.seg(X + kx, ky + y, X + fx - st, 113, 5)), dark);
    // uzak kıskaç
    S.put(tube(S, [[X - 26, 78 + y], [X - 41, 68 + y], [X - 36, 50 + y - (up ? 6 : 0)]], 11, 9, 5), dark); pincer(S, X - 31, 40 + y - (up ? 8 : 0), 0.72, dark, up ? 5 : 2, -1.2);
    // kabuk: inci yatağı, mercan, dikenler
    S.put(S.el(X, 92 + y, 34, 13), belly); for (const k of [-20, -10, 0, 10, 20]) S.put(S.seg(X + k, 95 + y, X + k * 0.9, 103 + y, 1.2), '#8fa8a4', flat); S.put(S.cut(S.or(S.el(X, 78 + y, 41, 31), S.el(X - 4, 66 + y, 28, 24)), S.box(0, 91 + y, 120, 40)), hex, SHELL);
    for (let i = 0; i < 9; i++) { const a = X - 38 + i * 9.6; S.put(S.poly([[a - 5, 88 + y], [a + 5, 88 + y], [a + 1, 97 + y]]), i % 2 ? blend(hex, '#ffffff', 0.2) : hex); } S.put(S.seg(X - 40, 88 + y, X + 41, 88 + y, 3.4), GOLD);
    spikes(S, [[X - 38, 66 + y], [X - 28, 50 + y], [X - 6, 42 + y], [X + 18, 46 + y], [X + 34, 62 + y]], coral, { w0: -1, w1: -1, h: 13, n: 7, side: 1 });
    for (const [a, c, r] of [[-22, 66, 5], [-8, 56, 4], [-28, 78, 4], [2, 70, 3.4]]) { S.put(S.el(X + a, c + y, r + 1.4), blend(hex, '#ffffff', 0.3)); S.put(S.el(X + a, c + y, r - 0.6), '#f4f0ff', soft); }
    S.put(S.or(S.seg(X - 14, 48 + y, X - 20, 30 + y, 4.4), S.seg(X - 18, 38 + y, X - 28, 30 + y, 3.6), S.seg(X - 17, 36 + y, X - 11, 27 + y, 3.6)), coral);
    // yüz: saplı gözler, ağız kancaları, taç
    for (const [k, l] of [[10, 0], [25, 1]]) { S.put(S.seg(X + k + 2, 59 + y, X + k + 2, 54 + y + l, 5), hex); S.put(S.el(X + k + 3, 50 + y + l, 7, 7), '#f6f2e4'); if (hurt) S.put(S.seg(X + k - 1, 50 + y + l, X + k + 8, 51 + y + l, 2), INKY, flat); else { S.put(S.el(X + k + 5, 50.6 + y + l, 3.6, 4), '#ffb04a', flat); S.put(S.el(X + k + 5.6, 50.8 + y + l, 1.6, 3), INKY, flat); } S.put(S.seg(X + k - 4, 44 + y + l, X + k + 9, 46.6 + y + l, 3), dark, soft); }
    S.put(S.poly([[X + 6, 76 + y], [X + 34, 74 + y], [X + 30, 87 + y], [X + 11, 88 + y]]), INKY, flat); for (const k of [10, 16, 22, 28]) S.put(S.poly([[X + k - 2.2, 75.6 + y], [X + k + 2.4, 75.4 + y], [X + k + 0.4, 82 + y]]), '#fff3dc', soft); if (atk || cast) S.put(S.el(X + 20, 84 + y, 6, 2.6), coral, flat); crown(S, X + 8, 41 + y, 26, 13, { gem: '#6fe0ff', gem2: '#ffffff' });
    // yakın bacaklar ve dev kıskaç
    for (const [kx, fx] of [[-28, -34], [-12, -16], [18, 18]]) S.put(S.or(S.seg(X + kx * 0.7, 92 + y, X + kx - 3, 93 + y, 8), S.seg(X + kx - 3, 93 + y, X + fx + st, 114, 5.4)), hex);
    const p = atk ? [X + 44, 84] : up ? [X + 42, 44] : [X + 42, 78 + y]; S.put(tube(S, [[X + 28, 86 + y], [X + 38, 94 + y * 0.5 - (up ? 18 : 0)], p], 13, 11, 5), hex); pincer(S, p[0] + 2, p[1] - 4, 0.92, blend(hex, '#ffffff', 0.08), atk ? 1 : up ? 9 : 5, atk ? 0.15 : up ? -1.1 : -0.55);
    return S.finish();
  }
  function scorp(pose) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = (atk ? 43 : 49) + lean, y = b * 1.6, up = wind || cast, hex = '#c8702e', dark = '#74283a', gem = '#7ff0e0';
    const t = atk ? [[X - 32, 84], [X - 34, 52], [X - 12, 23], [X + 22, 24], [X + 42, 46]] : up ? [[X - 32, 84 + y], [X - 37, 60], [X - 32, 31], [X - 10, 18], [X + 2, 27]] : [[X - 32, 84 + y], [X - 37, 58 + y], [X - 29, 31 + y], [X - 6, 19 + y], [X + 13, 28 + y]];
    for (const [k, f] of [[-20, -30], [-4, -10], [14, 14], [26, 32]]) S.put(S.or(S.seg(X + k, 92 + y, X + k + (f < 0 ? -8 : 8), 82 + y, 6), S.seg(X + k + (f < 0 ? -8 : 8), 82 + y, X + f - st + (f < 0 ? -6 : 6), 112, 4.4)), blend(dark, '#140c22', 0.3));
    pincer(S, X + 40, 68 + y - (up ? 10 : 0), 0.66, dark, up ? 7 : 3, -0.5); S.put(S.seg(X + 22, 84 + y, X + 37, 74 + y - (up ? 8 : 0), 8), dark);
    // kuyruk: halka halka, mücevherli iğne
    const c = curve(t, 9); for (let i = 0; i < 9; i++) { const [a, d] = [c[i], c[i + 1]], w = 9.4 - i * 0.42; S.put(S.or(S.el((a[0] + d[0]) / 2, (a[1] + d[1]) / 2, w), S.seg(...a, ...d, w * 1.5)), i % 2 ? dark : hex, SHELL); if (i % 2 === 0) S.put(S.el((a[0] + d[0]) / 2, (a[1] + d[1]) / 2, 2.4), gem, soft); }
    const [q0, q1] = [c[8], c[9]], L = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) || 1, ux = (q1[0] - q0[0]) / L, uy = (q1[1] - q0[1]) / L, bx = q1[0] + ux * 5, by = q1[1] + uy * 5; S.put(S.el(bx, by, 8.4), gem); S.put(S.el(bx + 2, by - 2, 2.6), '#ffffff', flat); S.put(S.poly([[bx - uy * 5 + ux * 4, by + ux * 5 + uy * 4], [bx + ux * 21 - uy * 5, by + uy * 21 + ux * 5], [bx + uy * 5 + ux * 5, by - ux * 5 + uy * 5]]), '#fff0d0');
    // gövde plakaları
    for (let i = 0; i < 5; i++) { const a = X - 30 + i * 11.5, r = 15 + Math.sin(i / 4 * Math.PI) * 5; S.put(S.el(a, 90 + y - r * 0.18, 12, r), i % 2 ? blend(hex, dark, 0.3) : hex, SHELL); S.put(S.poly([[a - 4, 90 + y - r * 1.1], [a - 5, 78 + y - r * 1.2], [a + 4, 90 + y - r * 1.1]]), GOLD); } S.put(S.seg(X - 38, 100 + y, X + 22, 102 + y, 5), dark);
    for (const [k, f] of [[-24, -34], [-8, -14], [10, 6]]) S.put(S.or(S.seg(X + k, 96 + y, X + k - 9, 88 + y, 7), S.seg(X + k - 9, 88 + y, X + f + st - 4, 114, 5)), dark);
    const p = atk ? [X + 46, 92] : up ? [X + 46, 78] : [X + 44, 100 + y]; S.put(S.or(S.seg(X + 16, 96 + y, X + 30, 104, 9), S.seg(X + 30, 104, ...p, 9)), hex); pincer(S, p[0] + 2, p[1] - 2, 0.78, hex, up ? 9 : atk ? 2 : 5, up ? -0.7 : -0.2);
    // baş
    const H = X + 28, h = 86 + y; S.put(S.or(S.el(H, h, 16, 14), S.el(H + 9, h + 4, 10, 9)), hex, SHELL); S.put(S.poly([[H - 8, h - 6], [H + 14, h - 7], [H + 19, h], [H + 4, h - 1]]), dark, soft); if (hurt) S.put(S.seg(H + 2, h + 1, H + 14, h + 1, 2), INKY, flat); else { glare(S, H + 4, h + 1.6, gem, 8, 6); glare(S, H + 14, h + 1.6, gem, 6, 5); } for (const k of [6, 14]) S.put(tube(S, [[H + k, h + 9], [H + k + 5, h + 14], [H + k + 1, h + 20]], 5, 1.6, 4), '#fff0d0'); crown(S, H - 1, h - 12, 23, 12, { gem: '#ff5a6a', gem2: gem });
    return S.finish();
  }
  function bat(pose) {
    const S = pad(120), { b, lean, atk, wind, cast, hurt } = phase(pose), X = 58 + lean, y = b * 3 + (atk ? 5 : wind || cast ? -4 : 0), flap = wind || cast ? 1 : atk ? -0.55 : hurt ? -0.2 : b ? 0.15 : 0.6, hex = '#4a2a44', dark = blend(hex, '#140c22', 0.4), web = '#94283e', fur = '#6e4258';
    for (const d of [-1, 1]) {
      const r = [X + d * 13, 50 + y], e = [X + d * 27, 38 + y - flap * 17], tips = [[X + d * 38, 22 + y - flap * 14], [X + d * 54, 46 + y - flap * 24], [X + d * 50, 70 + y - flap * 20], [X + d * 36, 86 + y - flap * 12], [X + d * 20, 88 + y]], m = [r, e, tips[0]];
      for (let i = 1; i < 5; i++) { const [a, c] = [tips[i - 1], tips[i]]; m.push([(a[0] + c[0]) * 0.38 + e[0] * 0.24, (a[1] + c[1]) * 0.38 + e[1] * 0.24], c); } m.push([X + d * 12, 72 + y]); S.put(S.poly(m), d < 0 ? blend(web, '#140c22', 0.24) : web); for (const q of tips) S.put(S.seg(...e, e[0] + (q[0] - e[0]) * 0.95, e[1] + (q[1] - e[1]) * 0.95, 2.4), hex); S.put(S.seg(...r, ...e, 6.4), hex); S.put(S.poly([[e[0] - 3, e[1]], [e[0] + d * 2, e[1] - 11], [e[0] + 3, e[1]]]), '#f0dfc0');
    }
    for (const k of [-7, 7]) { S.put(S.seg(X + k, 88 + y, X + k * 1.2, 101 + y, 6), dark); for (const q of [-3, 0, 3]) S.put(S.poly([[X + k * 1.2 + q - 1.6, 101 + y], [X + k * 1.2 + q + 1.6, 101 + y], [X + k * 1.2 + q + 1, 108 + y]]), '#f0dfc0'); }
    S.put(S.poly([[X - 15, 48 + y], [X + 15, 48 + y], [X + 18, 66 + y], [X + 11, 86 + y], [X + 4, 95 + y], [X - 4, 95 + y], [X - 11, 86 + y], [X - 18, 66 + y]]), hex); S.put(S.poly([[X - 10, 52 + y], [X + 11, 52 + y], [X + 13, 64 + y], [X + 7, 72 + y], [X + 5, 82 + y], [X + 1, 75 + y], [X - 3, 84 + y], [X - 6, 72 + y], [X - 12, 65 + y]]), fur, SHELL);
    S.put(S.poly([[X - 14, 80 + y], [X + 14, 80 + y], [X + 8, 92 + y], [X, 101 + y], [X - 8, 92 + y]]), '#7a1f34'); S.put(S.seg(X - 13, 80 + y, X + 14, 80 + y, 4), GOLD);
    // kalkık yaka, kulaklar, yüz
    S.put(S.poly([[X - 5, 58 + y], [X - 23, 46 + y], [X - 21, 22 + y], [X - 10, 34 + y], [X + 12, 34 + y], [X + 23, 22 + y], [X + 24, 46 + y], [X + 7, 58 + y]]), '#b02c44'); S.put(S.or(S.seg(X - 21, 24 + y, X - 22, 46 + y, 2), S.seg(X + 23, 24 + y, X + 23, 46 + y, 2)), GOLD, soft);
    const H = X + 2, h = 34 + y; for (const d of [-1, 1]) { S.put(S.poly([[H + d * 5, h - 8], [H + d * 19, h - 27], [H + d * 15, h - 1]]), hex); S.put(S.poly([[H + d * 8, h - 8], [H + d * 16.6, h - 21], [H + d * 13, h - 4]]), '#c8607a', soft); } S.put(S.or(S.el(H, h, 14, 13), S.el(H + 3, h + 7, 10, 8)), hex);
    S.put(S.poly([[H + 3, h + 1], [H + 8, h - 2], [H + 11, h + 4], [H + 6, h + 6]]), '#c8607a'); if (hurt) S.put(S.or(S.seg(H - 7, h - 1, H, h, 2), S.seg(H + 9, h, H + 14, h - 1, 2)), INKY, flat); else { glare(S, H - 2, h - 1.6, '#ffd34d', 8, 6); glare(S, H + 11, h - 1.6, '#ffd34d', 6, 5); }
    S.put(atk || cast || wind ? S.el(H + 5, h + 10, 7, 5) : S.seg(H - 3, h + 9, H + 12, h + 8, 2), '#2a0a18', flat); for (const k of [0, 9]) S.put(S.poly([[H + k - 1.8, h + 7.6], [H + k + 1.8, h + 7.6], [H + k + 0.4, h + 14]]), '#fff6dc', soft); crown(S, H, h - 11, 21, 10, { gem: '#ff4a5a' }); S.put(S.el(X + 1, 57 + y, 4.6), GOLD); S.put(S.el(X + 1, 57 + y, 2.8), '#ff4a5a', soft);
    return S.finish();
  }
  Object.assign(G.regalia, { broodQueen: { body: 'spider', draw: brood }, tideKing: { body: 'crab', draw: tide }, scorpKing: { body: 'scorpion', draw: scorp }, batLord: { body: 'bat', draw: bat } });
})();
