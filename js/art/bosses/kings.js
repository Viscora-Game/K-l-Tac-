// Ölü krallar: zırhlı iskelet hükümdar. Zırh, pelerin, ışık ve silah değişir (kılıç, çekiç, balta).
(function () {
  const G = globalThis.G, { pad, phase, blend, GOLD, BONE } = G.pix, { crown, spin, flat, soft } = G.bossKit, INKY = '#1a1020', STEEL = '#c3cbe0';
  const WEAPON = {
    sword(S, at, glow) {
      S.put(S.seg(...at(-13, 0), ...at(6, 0), 4.4), '#4b3222'); S.put(S.el(...at(-14, 0), 3.4), GOLD); S.put(S.poly([at(8, -6.4), at(50, -5), at(62, 0), at(50, 5), at(8, 6.4)]), STEEL); S.put(S.seg(...at(10, 0), ...at(50, 0), 2.2), glow, flat);
      S.put(S.or(S.seg(...at(7, -11), ...at(7, 11), 4.6), S.seg(...at(7, -11), ...at(12, -14), 3), S.seg(...at(7, 11), ...at(12, 14), 3)), GOLD); S.put(S.el(...at(7, 0), 3.4), glow);
    },
    mace(S, at, glow) {
      S.put(S.seg(...at(-16, 0), ...at(44, 0), 4.8), '#4b3222'); for (const u of [-14, 24]) S.put(S.seg(...at(u, -2.4), ...at(u, 2.4), 4), GOLD); S.put(S.poly([at(33, -17), at(52, -17), at(55, -12), at(55, 12), at(52, 17), at(33, 17), at(30, 12), at(30, -12)]), '#6d6a7c', { tex: 'rock' });
      for (const v of [-11, 11]) S.put(S.seg(...at(31, v), ...at(54, v), 4), GOLD); S.put(S.or(S.seg(...at(37, -5), ...at(48, 5), 2.4), S.seg(...at(48, -5), ...at(37, 5), 2.4)), glow, flat); S.put(S.poly([at(55, -4), at(62, 0), at(55, 4)]), GOLD);
    },
    axe(S, at, glow) {
      for (const d of [-1, 1]) { S.put(S.poly([at(34, d * 3), at(24, d * 17), at(36, d * 22), at(50, d * 22), at(60, d * 15), at(48, d * 3)]), '#59536a'); S.put(S.or(S.seg(...at(25, d * 17), ...at(37, d * 22), 3), S.seg(...at(37, d * 22), ...at(50, d * 22), 3), S.seg(...at(50, d * 22), ...at(59, d * 15), 3)), '#e4e8f4', soft); S.put(S.seg(...at(41, d * 7), ...at(41, d * 16), 2.2), glow, flat); }
      S.put(S.seg(...at(-18, 0), ...at(54, 0), 5), '#3b2a2a'); for (const u of [-16, 18, 33]) S.put(S.seg(...at(u, -2.6), ...at(u, 2.6), 4), GOLD); S.put(S.el(...at(42, 0), 4), glow);
    },
  };
  function king(pose, { armor, trim, cloth, glow, arms, hot }) {
    const S = pad(120), { b, st, lean, atk, wind, cast } = phase(pose), X = (atk ? 40 : 46) + lean, y = b * 1.4, up = wind || cast, dark = blend(armor, '#140c22', 0.38), lite = blend(armor, '#ffffff', 0.16);
    // pelerin: içi koyu, etekleri lime lime
    S.put(S.poly([[X - 20, 46 + y], [X + 16, 46 + y], [X + 22, 104], [X + 12, 111], [X + 2, 105], [X - 8, 112], [X - 17, 105 - st], [X - 28, 113 - st], [X - 34, 104 - b], [X - 42, 108 - st - b], [X - 34, 72 + y]]), cloth);
    for (const [a, c] of [[-24, -32], [-16, -21], [-7, -9]]) S.put(S.seg(X + a, 58 + y, X + c, 103, 1.8), blend(cloth, '#140c22', 0.4), flat); S.put(S.or(S.seg(X - 34, 101 - b, X - 41, 105 - st - b, 2), S.seg(X - 33, 102, X - 28, 110 - st, 2)), trim, flat);
    if (hot) for (const [a, c, r] of [[-30, 40, 2], [-36, 60, 1.6], [30, 24, 1.8], [-24, 20, 1.6]]) S.put(S.el(X + a, c - b * 3, r, r * 1.3), glow, flat);
    // uzak kol
    S.put(S.seg(X - 20, 56 + y, X - 28, 72 + y, 9), dark); S.put(S.seg(X - 28, 72 + y, X - 25 + st, 84 + y, 10), dark); S.put(S.poly([[X - 34, 70 + y], [X - 23, 66 + y], [X - 20 + st, 82 + y], [X - 30 + st, 84 + y]]), armor); S.put(S.el(X - 25 + st, 89 + y, 5.6, 5.4), BONE);
    // bacaklar: dizlikli baldır zırhı, sivri çelik ayak
    for (const [x, o, c] of [[X + 10, st, dark], [X - 9, -st, armor]]) { S.put(S.seg(x, 82, x + o * 0.6, 96, 12), c); S.put(S.poly([[x - 7 + o * 0.7, 94], [x + 7 + o * 0.7, 94], [x + 6 + o, 109], [x - 6 + o, 109]]), c); S.put(S.poly([[x - 8 + o, 107], [x + 5 + o, 106], [x + 17 + o, 113], [x + 16 + o, 114.6], [x - 9 + o, 114.6]]), c); S.put(S.poly([[x - 7 + o * 0.7, 93], [x + o * 0.7, 86], [x + 8 + o * 0.7, 93], [x + o * 0.7, 100]]), trim); }
    // gövde: göğüs zırhı, kaburga boşluğu, etek plakaları
    S.put(S.poly([[X - 13, 74 + y], [X + 14, 74 + y], [X + 20, 92 + y], [X + 11, 98 + y], [X + 1, 93 + y], [X - 9, 98 + y], [X - 19, 91 + y]]), cloth); for (const d of [-1, 1]) S.put(S.poly([[X + 1 + d * 5, 76 + y], [X + 1 + d * 14, 75 + y], [X + 1 + d * 21, 91 + y], [X + 1 + d * 13, 96 + y], [X + 1 + d * 6, 88 + y]]), d < 0 ? armor : lite);
    S.put(S.poly([[X - 21, 48 + y], [X + 22, 48 + y], [X + 20, 64 + y], [X + 13, 78 + y], [X - 12, 78 + y], [X - 19, 64 + y]]), armor); S.put(S.poly([[X - 8, 62 + y], [X + 10, 62 + y], [X + 8, 76 + y], [X - 6, 76 + y]]), INKY, flat); for (const k of [64.4, 68.6, 72.8]) S.put(S.seg(X - 6, k + y, X + 8, k + y, 2), BONE, soft); S.put(S.seg(X + 1, 62 + y, X + 1, 76 + y, 2.2), BONE, soft);
    S.put(S.or(S.seg(X - 19, 50 + y, X + 1, 60 + y, 3), S.seg(X + 1, 60 + y, X + 21, 50 + y, 3)), trim); S.put(S.poly([[X - 4, 54 + y], [X + 1, 49 + y], [X + 6, 54 + y], [X + 1, 62 + y]]), glow); S.put(S.seg(X - 14, 78 + y, X + 15, 78 + y, 5), trim); S.put(S.el(X + 1, 78.4 + y, 4.4), BONE); for (const k of [-0.6, 2.6]) S.put(S.el(X + k, 78 + y, 1.1), INKY, flat);
    // silah başın ardından geçer
    const e = atk ? [X + 34, 60] : up ? [X + 35, 54] : [X + 32, 70 + y], f = atk ? [X + 42, 66] : up ? [X + 39, 38] : [X + 38, 80 + y], a = (atk ? 42 : up ? -122 : arms === 'axe' ? -84 : -72) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), at = (u, v) => [f[0] + u * c - v * s, f[1] + u * s + v * c]; WEAPON[arms](spin(S, f, a), at, glow);
    // kürk yaka, baş
    S.put(S.or(...[-17, -9, 0, 9, 18].map((k) => S.el(X + k, 48 + Math.abs(k) * 0.12 + y, 7, 5.4))), '#d9d2c4'); for (const k of [-14, -5, 5, 14]) S.put(S.el(X + k, 50 + y, 1.4, 2), INKY, flat);
    const H = X + 5, h = 32 + y; S.put(S.or(S.seg(H - 7, h + 10, H + 9, h + 11, 7), S.box(H - 3, h + 8, 13, 8)), blend(BONE, '#6a5a70', 0.18)); S.put(S.or(S.el(H, h - 1, 13.6, 13), S.box(H - 3, h, 16, 10)), BONE); S.put(S.poly([[H - 12, h + 2], [H - 6, h + 6], [H - 6, h + 11], [H - 11, h + 7]]), blend(BONE, '#6a5a70', 0.34), soft);
    for (const [k, w] of [[1, 5], [11, 3.8]]) { S.put(S.poly([[H + k - w, h - 3], [H + k + w - 1, h - 1.6], [H + k + w - 1, h + 3.4], [H + k - w + 1.4, h + 4]]), INKY, flat); S.dot(Math.round(H + k - 1.4), Math.round(h - 0.6), glow, 3, 3); S.dot(Math.round(H + k), Math.round(h - 0.6), '#ffffff'); } S.put(S.poly([[H + 6.4, h + 3], [H + 8.6, h + 7], [H + 4.6, h + 7]]), INKY, flat);
    S.put(S.seg(H - 2, h + 11, H + 12, h + 11, 1.6), INKY, flat); for (const k of [0, 3, 6, 9]) S.put(S.seg(H + k + 0.6, h + 9, H + k + 0.6, h + 13, 1), INKY, flat);
    for (const [d, l] of [[-1, 1], [1, 0.8]]) S.put(S.poly([[H + d * 9, h - 9], [H + d * 18 * l + (d > 0 ? 3 : 0), h - 14], [H + d * 19 * l + (d > 0 ? 3 : 0), h - 25], [H + d * 11, h - 15]]), dark); crown(S, H + 1, h - 9.6, 24, 12, { hex: trim, gem: glow, gem2: '#5fe0b0' });
    // ön kol ve omuzluklar
    S.put(S.seg(X + 20, 56 + y, ...e, 10), dark); S.put(S.seg(...e, ...f, 10.6), armor); S.put(S.el(...e, 6.4), trim); S.put(S.el(...f, 6, 5.6), BONE); for (const k of [-2, 1.6]) S.put(S.seg(f[0] + k, f[1] - 2, f[0] + k + 1, f[1] + 3, 1), INKY, flat);
    for (const [x, d] of [[X - 22, -1], [X + 24, 1]]) { S.put(S.poly([[x - 6 * d, 45 + y], [x + 4 * d, 42 + y], [x + 14 * d, 33 + y], [x + 12 * d, 48 + y], [x + 14 * d, 60 + y], [x, 62 + y], [x - 9 * d, 57 + y]]), lite); S.put(S.or(S.seg(x - 8 * d, 57 + y, x, 61 + y, 3), S.seg(x, 61 + y, x + 13 * d, 59 + y, 3)), trim); S.put(S.poly([[x - 1, 50 + y], [x + 3, 46 + y], [x + 6, 51 + y], [x + 2, 55 + y]]), glow); }
    return S.finish();
  }
  const put = (kind, o) => { G.regalia[kind] = { body: 'bone', draw: (p) => king(p, o) }; };
  put('boneKing', { armor: '#5a5678', trim: GOLD, cloth: '#7a2438', glow: '#7ff0ff', arms: 'sword' });
  put('crownSmith', { armor: '#5a4038', trim: '#e88a3c', cloth: '#8a3424', glow: '#ffb04a', arms: 'mace', hot: true });
  put('ashKing', { armor: '#38323f', trim: '#e0a040', cloth: '#a02a2a', glow: '#ff6a3a', arms: 'axe', hot: true });
})();
