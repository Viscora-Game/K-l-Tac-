// Devasa golemler. sand: firavun başlıklı kum hükümdarı, clock: göğsünde saat işleyen pirinç dev.
(function () {
  const G = globalThis.G, { pad, phase, blend, GOLD } = G.pix, { spin, crown, flat, soft } = G.bossKit, R = { tex: 'rock' }, RS = { tex: 'rock', line: false };
  // a omuz, e dirsek, deg ön kolun açısı. Ön kol ve yumruk dirsekten döner, boyu hiç değişmez
  function arm(S, a, e, deg, c, dark, glow) {
    const r = deg * Math.PI / 180, L = 26, at = (u, v) => [e[0] + u * Math.cos(r) - v * Math.sin(r), e[1] + u * Math.sin(r) + v * Math.cos(r)], W = spin(S, e, r); S.put(S.seg(...a, ...e, 14), dark);
    W.put(S.poly([at(-7, -7), at(-6, 8), at(L - 5, 10), at(L - 6, -10)]), c, R); W.put(S.seg(...at(-5, -7), ...at(-4, 7), 4), GOLD); W.put(S.poly([at(L - 7, 11), at(L - 9, -9), at(L + 1, -13), at(L + 10, -9), at(L + 10, 8), at(L + 2, 13)]), c, R);
    for (const v of [-5, 0, 5]) W.put(S.seg(...at(L + 3, v), ...at(L + 8, v), 1.3), blend(dark, '#100a18', 0.5), flat); W.put(S.seg(...at(L - 4, -7), ...at(L - 3, 7), 1.8), glow, flat);
  }
  function gear(S, x, y, r, hex, turn) {
    S.put(S.or(S.el(x, y, r), ...Array.from({ length: 8 }, (_, i) => { const a = i * 0.7854 + turn; return S.seg(x, y, x + Math.cos(a) * (r + 2.6), y + Math.sin(a) * (r + 2.6), 4.4); })), hex);
    S.put(S.el(x, y, r * 0.42), '#2a1c28', soft); S.put(S.el(x, y, r * 0.2), GOLD, soft);
  }
  function collar(S, X, y, glow) { // güneş kursu ve geniş altın yakalık
    const half = (rx, ry) => S.cut(S.el(X + 2, 34 + y, rx, ry), S.box(0, 0, 120, 35 + y));
    S.put(half(25, 17), GOLD); S.put(half(20, 13), '#3f7fa0', soft); S.put(half(14, 8), GOLD, soft);
    for (const d of [-1, 1]) S.put(S.poly([[X + 2 + d * 6, 57 + y], [X + 2 + d * 22, 51 + y], [X + 2 + d * 17, 60 + y], [X + 2 + d * 6, 63 + y]]), GOLD); S.put(S.el(X + 2, 60 + y, 7.4), GOLD); S.put(S.el(X + 2, 60 + y, 5), glow, soft); S.put(S.el(X + 2, 60 + y, 2.2), '#ffffff', flat);
  }
  function dial(S, X, y, h) { // saat kadranı: akrep, yelkovan, saat çizgileri
    const cx = X + 2, cy = 53 + y; S.put(S.el(cx, cy, 16), GOLD); S.put(S.el(cx, cy, 13), '#f4ead0', soft);
    for (let i = 0; i < 12; i++) { const a = i * 0.5236, r = i % 3 ? 10.6 : 9; S.put(S.seg(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cx + Math.cos(a) * 12, cy + Math.sin(a) * 12, i % 3 ? 1.1 : 2), '#4a2f2a', flat); }
    S.put(S.or(S.seg(cx, cy, cx + Math.cos(h) * 10, cy + Math.sin(h) * 10, 1.7), S.seg(cx, cy, cx + Math.cos(h * 0.4 + 2.4) * 6.6, cy + Math.sin(h * 0.4 + 2.4) * 6.6, 2.2)), '#2a1c28', flat); S.put(S.el(cx, cy, 2), '#c0402e', soft);
  }
  function colossus(pose, [rock, dark, glow], sand) {
    const S = pad(120), { b, st, lean, atk, wind, cast } = phase(pose), X = 52 + lean, y = b * 1.6, up = wind || cast, lite = blend(rock, '#ffffff', 0.12), far = blend(rock, '#2c1a4e', 0.24), turn = b * 0.39 + st * 0.13;
    if (sand) for (const [dx, h, w] of [[-30, 26, 5], [-18, 34, 6], [24, 32, 5.4]]) S.put(S.poly([[X + dx - w, 46 + y], [X + dx - w * 0.5, 46 - h + y], [X + dx + w * 0.3, 40 - h + y], [X + dx + w, 47 + y]]), glow);
    else { for (const dx of [-29, -18]) { S.put(S.box(X + dx - 4, 14 + y - dx * 0.2, 8, 30), dark); S.put(S.box(X + dx - 5.6, 11 + y - dx * 0.2, 11, 5), GOLD); } gear(S, X + 27, 31 + y, 9, dark, turn); }
    arm(S, [X - 24, 48 + y], [X - 35, 66 + y], 90 - st * 2, far, dark, glow);
    // bacaklar: sütun gibi, altın bilekli
    for (const [x, o, c] of [[X + 12, st, far], [X - 12, -st, rock]]) { S.put(S.poly([[x - 9, 80], [x + 9, 80], [x + 10 + o, 106], [x - 10 + o, 106]]), c, R); S.put(S.poly([[x - 12 + o, 105], [x + 11 + o, 105], [x + 15 + o, 114.6], [x - 13 + o, 114.6]]), dark, R); S.put(S.seg(x - 9 + o, 103, x + 10 + o, 103, 4), GOLD); }
    // gövde: geniş omuz, dar bel, ışıyan çatlaklar
    S.put(S.poly([[X - 31, 40 + y], [X - 16, 30 + y], [X + 18, 30 + y], [X + 31, 40 + y], [X + 26, 62 + y], [X + 17, 86 + y], [X - 17, 86 + y], [X - 26, 62 + y]]), rock, R);
    S.put(S.poly([[X - 24, 62 + y], [X - 8, 68 + y], [X - 9, 86 + y], [X - 17, 86 + y]]), dark, RS); S.put(S.poly([[X + 10, 68 + y], [X + 24, 62 + y], [X + 17, 86 + y], [X + 9, 86 + y]]), dark, RS);
    for (const p of [[[-4, 70], [-6, 77], [-2, 84]], [[6, 72], [4, 80]], [[-22, 44], [-17, 52], [-21, 59]], [[24, 46], [20, 56]]]) for (let i = 1; i < p.length; i++) S.put(S.seg(X + p[i - 1][0], p[i - 1][1] + y, X + p[i][0], p[i][1] + y, 1.8), glow, flat);
    if (sand) collar(S, X, y, glow); else { dial(S, X, y, atk ? 0.6 : up ? -1.57 : b * 0.3 - 0.8); gear(S, X - 12, 77 + y, 6, GOLD, -turn); }
    S.put(S.poly([[X - 18, 83 + y], [X + 18, 83 + y], [X + 20, 90 + y], [X + 7, 91 + y], [X + 3, 101 + y], [X - 5, 101 + y], [X - 8, 91 + y], [X - 20, 90 + y]]), sand ? '#a8402e' : dark); S.put(S.seg(X - 19, 85 + y, X + 19, 85 + y, 5), GOLD); S.put(S.el(X + 1, 86 + y, 4.4), glow);
    // baş
    const H = X + 7, h = 23 + y; if (sand) { S.put(S.poly([[H - 13, h - 10], [H + 8, h - 11], [H + 13, h + 2], [H + 12, h + 18], [H + 4, h + 14], [H - 7, h + 16], [H - 17, h + 19], [H - 17, h + 2]]), '#2f6f9a'); for (let i = 0; i < 5; i++) S.put(S.seg(H - 15.6 + i * 0.3, h - 3 + i * 4.6, H - 8, h - 4 + i * 4.6, 2), GOLD, soft); }
    S.put(S.poly([[H - 8, h - 9], [H + 9, h - 9], [H + 13, h - 1], [H + 12, h + 9], [H + 4, h + 14], [H - 6, h + 11], [H - 10, h + 2]]), lite, R); 
    for (const k of [-0.6, 8.6]) { S.put(S.poly([[H + k - 3.4, h - 2.6], [H + k + 3.2, h - 2.6], [H + k + 2.6, h + 2], [H + k - 2.4, h + 2.4]]), '#1a1020', flat); S.put(S.el(H + k, h - 0.4, 2, 1.6), glow, flat); S.dot(Math.round(H + k), Math.round(h - 1), '#ffffff'); }
    S.put(S.or(S.seg(H - 6, h - 4.6, H + 3, h - 2.8, 2.6), S.seg(H + 6, h - 2.8, H + 13, h - 5, 2.6)), dark, soft); S.put(S.poly([[H + 3, h - 1], [H + 6, h - 1], [H + 7, h + 4], [H + 3, h + 4]]), rock, soft); S.put(S.seg(H, h + 8, H + 9, h + 7.6, 1.8), '#1a1020', flat); if (sand) S.put(S.poly([[H + 2, h + 11], [H + 8, h + 11], [H + 7, h + 21], [H + 4, h + 21]]), GOLD);
    crown(S, H + 1, h - 9.6, 21, 9, { gem: glow });
    // ön kol ve omuz levhaları
    arm(S, [X + 26, 48 + y], ...(atk ? [[X + 40, 60], 60] : up ? [[X + 44, 50 + y], -84] : [[X + 37, 67 + y], 88]), rock, dark, glow);
    for (const x of [X - 27, X + 26]) { S.put(S.poly([[x - 12, 50 + y], [x - 11, 38 + y], [x - 1, 31 + y], [x + 10, 37 + y], [x + 13, 50 + y], [x + 1, 55 + y]]), lite, R); S.put(S.or(S.seg(x - 12, 50 + y, x + 1, 54.6 + y, 3), S.seg(x + 1, 54.6 + y, x + 13, 50 + y, 3)), GOLD); S.put(S.el(x, 43 + y, 3.6), glow); }
    return S.finish();
  }
  G.regalia.sandLord = { body: 'golem', draw: (p) => colossus(p, ['#d0a05c', '#8f5f38', '#5fe0d0'], true) };
  G.regalia.clockLord = { body: 'golem', draw: (p) => colossus(p, ['#b98a4c', '#6f4a34', '#7fe8ff']) };
})();
