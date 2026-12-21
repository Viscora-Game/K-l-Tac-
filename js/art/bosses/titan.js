// Kapı Ogresi: demir omuzluklu, pelerinli dev. Sopası kapı direğinden yontma.
(function () {
  const G = globalThis.G, { pad, phase, blend, BONE } = G.pix, { spin, tube, glare, flat, soft } = G.bossKit, TRIM = '#e0b04a', INKY = '#1a1020';
  function titan(pose) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 48 + lean, y = b * 1.6, up = wind || cast, skin = '#b5885a', shade = blend(skin, '#2c1a4e', 0.26), iron = '#7f8798', fur = '#6d4a34';
    S.put(S.poly([[X - 20, 34 + y], [X + 12, 34 + y], [X + 4, 100], [X - 6, 106], [X - 13, 99], [X - 21, 108 - st], [X - 27, 99], [X - 37, 104 - st - b], [X - 33, 70 + y]]), '#7a2f34'); for (const k of [-28, -19]) S.put(S.seg(X + k + 6, 48 + y, X + k, 98, 1.6), '#4f1f2a', flat);
    // uzak kol, bacaklar
    S.put(S.or(S.seg(X - 26, 48 + y, X - 36, 66 + y, 14), S.seg(X - 36, 66 + y, X - 32 + st, 84 + y, 12)), shade); S.put(S.seg(X - 36, 72 + y, X - 32 + st, 81 + y, 14), iron); S.put(S.el(X - 31 + st, 89 + y, 8, 7.4), shade);
    for (const [x, o, c] of [[X + 13, st, shade], [X - 12, -st, skin]]) {
      S.put(S.poly([[x - 11, 80], [x + 11, 80], [x + 9 + o, 104], [x - 9 + o, 104]]), c); S.put(S.box(x - 10 + o, 95, 20, 10), fur); S.put(S.or(S.el(x + o + 3, 110, 13, 5.4), S.box(x + o - 9, 104, 18, 7)), blend(c, '#2c1a4e', 0.1));
      for (const k of [2, 7, 12]) S.put(S.el(x + o + k, 112, 2, 1.8), '#e9dcc0', soft);
    }
    // gövde ve koca göbek
    S.put(S.or(S.el(X, 68 + y, 31, 25), S.el(X - 2, 48 + y, 30, 18)), skin); S.put(S.el(X + 7, 72 + y, 21, 18), blend(skin, '#ffe6c0', 0.28), soft);
    S.put(S.or(S.seg(X - 6, 56 + y, X + 6, 58 + y, 1.4), S.seg(X + 12, 57 + y, X + 24, 54 + y, 1.4)), shade, flat); S.put(S.el(X + 11, 76 + y, 1.6, 2.2), shade, flat); for (const [a, c] of [[-14, 62], [-10, 66]]) S.put(S.seg(X + a, c + y, X + a + 7, c - 5 + y, 1.4), '#d9a68a', flat);
    // kemer, etek, kafatası toka
    S.put(S.poly([[X - 30, 82 + y], [X + 29, 82 + y], [X + 26, 97], [X + 18, 92], [X + 11, 101], [X + 3, 93], [X - 5, 102], [X - 13, 93], [X - 20, 100], [X - 27, 92]]), fur); S.put(S.seg(X - 29, 83 + y, X + 28, 84 + y, 7), '#4b3222'); for (const k of [-20, -10, 18]) S.put(S.el(X + k, 83.6 + y, 1.8), TRIM, soft);
    S.put(S.or(S.el(X + 5, 84 + y, 7.4, 7), S.box(X + 1, 88 + y, 8, 6)), BONE); for (const k of [2, 8]) S.put(S.el(X + k, 84 + y, 2, 2.4), INKY, flat); for (const k of [3, 6]) S.put(S.seg(X + k, 91 + y, X + k, 94 + y, 1), INKY, flat);
    S.put(S.seg(X - 24, 44 + y, X + 20, 80 + y, 5), '#4b3222'); S.put(S.box(X - 4, 58 + y, 7, 7), TRIM);
    // sopa ve ön kol
    const e = atk ? [X + 38, 58] : up ? [X + 43, 56] : [X + 37, 66 + y], f = atk ? [X + 44, 70] : up ? [X + 48, 42] : [X + 45, 76 + y], a = (atk ? 58 : up ? -128 : -72) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), at = (u, v) => [f[0] + u * c - v * s, f[1] + u * s + v * c];
    const W = spin(S, f, a); W.put(S.poly([at(-14, -3), at(12, -4), at(30, -8.6), at(43, -8), at(46, 0), at(43, 8), at(30, 8.6), at(12, 4), at(-14, 3)]), '#8a5d38'); for (const [u, v] of [[18, 5.4], [36, 8.4]]) W.put(S.seg(...at(u, -v), ...at(u, v), 4.4), iron);
    for (const [u, v, d] of [[27, -8, -1], [27, 8, 1], [41, -8, -1], [41, 8, 1]]) W.put(S.poly([at(u - 3, v), at(u, v + d * 8), at(u + 3, v)]), '#d5dce6');
    const on = (q) => [e[0] + (f[0] - e[0]) * q, e[1] + (f[1] - e[1]) * q]; S.put(S.or(S.seg(X + 25, 48 + y, ...e, 15), S.seg(...e, ...f, 13)), skin); S.put(S.seg(...on(0.35), ...on(0.7), 14.6), iron); S.put(S.el(...f, 8.4, 7.6), skin); for (const k of [-3.4, 0.4, 4]) S.put(S.seg(f[0] + k, f[1] + 1, f[0] + k + 0.8, f[1] + 5.6, 1.2), shade, flat);
    // kürk yakalı demir omuzluklar
    for (const x of [X - 24, X + 27]) {
      S.put(S.poly([[x - 15, 50 + y], [x - 12, 38 + y], [x, 33 + y], [x + 12, 38 + y], [x + 15, 50 + y], [x + 7, 53 + y], [x, 50 + y], [x - 7, 54 + y]]), fur); S.put(S.cut(S.el(x, 44 + y, 13, 11), S.box(0, 47 + y, 120, 40)), iron); S.put(S.seg(x - 12.6, 46.6 + y, x + 12.6, 46.6 + y, 3), TRIM);
      for (const k of [-7, 0, 7]) { const q = Math.abs(k); S.put(S.poly([[x + k - 2.6, 37 + q * 0.3 + y], [x + k * 1.2, 26 + q * 0.5 + y], [x + k + 2.6, 37 + q * 0.3 + y]]), BONE); }
    }
    // baş: boynuzlu miğfer, dişler
    const H = X + 11, h = 27 + y; S.put(S.poly([[H - 12, h - 1], [H - 25, h - 7], [H - 17, h + 7], [H - 10, h + 6]]), skin); S.put(S.el(H - 19, h - 1, 2, 2), TRIM); S.put(S.or(S.el(H, h - 1, 15, 14), S.el(H + 4, h + 9, 16, 10)), skin);
    S.put(S.el(H + 9, h + 2, 5, 4.4), blend(skin, '#d8705c', 0.25)); if (atk || up) S.put(S.el(H + 6, h + 12, 10, 4), '#3a0f20', flat); else S.put(S.seg(H - 4, h + 12, H + 16, h + 12, 1.8), '#4a2f24', flat);
    for (const k of [-1, 12]) S.put(S.poly([[H + k - 2.6, h + 13], [H + k + 0.6, h + 1.6], [H + k + 3, h + 13]]), '#fff3d6');
    for (const k of [1, 13]) if (hurt) S.put(S.seg(H + k - 3, h - 2, H + k + 3, h - 1, 1.6), INKY, flat); else glare(S, H + k, h - 1.6, '#ffd34d', 6.6, 5);
    S.put(S.or(S.seg(H - 6, h - 6, H + 5, h - 4.4, 3), S.seg(H + 9, h - 4.4, H + 17, h - 6.4, 3)), '#5a3a28', soft);
    S.put(S.cut(S.el(H, h - 5, 16.4, 13), S.box(0, h - 7, 120, 40)), iron); S.put(S.seg(H - 16, h - 8, H + 17, h - 8, 4.4), TRIM); for (const k of [-10, 0, 10]) S.put(S.el(H + k, h - 8, 1.6), '#7a2f34', soft);
    S.put(tube(S, [[H - 11, h - 12], [H - 23, h - 15], [H - 25, h - 25]], 8, 1.6, 6), BONE); S.put(tube(S, [[H + 11, h - 13], [H + 20, h - 16], [H + 20, h - 25]], 7, 1.6, 6), BONE); S.put(S.poly([[H - 2, h - 16], [H + 1, h - 25], [H + 4, h - 16]]), iron);
    return S.finish();
  }
  G.regalia.ogre = { body: 'ogre', draw: titan };
})();
