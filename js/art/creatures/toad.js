// Kurbağa: basık gövde, geniş ağız, tepede duran gözler; dilini fırlatır.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend } = G.pix, flat = { flat: true, line: false }, in_ = { line: false }, INKY = '#1c1322';
  function toad(pose, [skin, belly, wart, eye]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 20 + lean * 0.5, hop = st ? -1 : 0, y = b + hop + (wind ? 2 : 0), dark = blend(skin, '#14102a', 0.36), open = atk ? 5 : cast ? 3 : 0;
    // arka bacak ve ayaklar
    S.put(S.seg(X - 14, 44, X - 5, 44, 3), dark); S.put(S.or(S.el(X + 10 + st * 0.5, 39, 3, 5), S.seg(X + 9 + st * 0.5, 44.4, X + 15 + st * 0.5, 44.4, 2.6)), dark);
    S.put(S.or(S.el(X, 34 + y, 15, 10.6), S.el(X + 5, 28 + y, 11, 7)), skin);
    S.put(S.cut(S.or(S.el(X + 6, 37 + y, 9.6, cast ? 8 : 6.6), S.el(X + 9, 35 + y, 6.4, 4.4)), S.box(0, 0, 48, 33 + y)), belly, in_); for (const [a, c] of [[2, 39], [7, 40], [11, 38]]) S.dot(X + a, c + y, blend(belly, INKY, 0.25), 2, 1);
    // ağız: baştan başa
    S.put(S.poly([[X - 3, 31 + y], [X + 6, 31.6 + y], [X + 16, 30 + y], [X + 16, 31.6 + y + open], [X + 7, 33.2 + y + open * 1.2], [X - 1, 32 + y]]), INKY, flat);
    if (atk) { S.put(S.or(S.seg(X + 8, 34, X + 17, 31, 3), S.seg(X + 17, 31, X + 22, 29, 3)), '#e0607c'); S.put(S.el(X + 22, 29, 3, 3), '#f08a9c'); }
    // siğiller
    for (const [a, c, r] of [[-9, 29, 2.4], [-4, 26, 2], [-12, 35, 1.8], [-5, 32, 1.6]]) S.put(S.el(X + a, c + y, r, r * 0.9), wart);
    // gözler: gövdenin üstünde iki küre
    for (const [a, c] of [[0, 21], [10, 21]]) { S.put(S.el(X + a, c + y, 4.8, 4.8), skin); if (hurt) S.dot(X + a - 2, c + y, INKY, 5, 1); else { S.put(S.el(X + a + 1, c + 0.4 + y, 3.2, 3.2), eye); S.dot(X + a - 1, c + y, INKY, 4, 2); S.dot(X + a + 2, c - 2 + y, '#ffffff'); } }
    // yakın arka bacak katlı, ön ayak perdeli
    S.put(S.el(X - 10, 38 + y * 0.5, 6.4, 6), skin); S.put(S.or(S.seg(X - 12, 44.6, X - 3 - st * 0.4, 44.6, 2.8), S.seg(X - 4 - st * 0.4, 44.6, X - 1 - st * 0.4, 43, 1.8)), skin); S.dot(X - 12, 35 + y, wart, 3, 1); S.dot(X - 10, 38 + y, dark, 3, 1);
    S.put(S.or(S.seg(X + 2, 38 + y, X + 1 - st * 0.5, 43, 4.4), S.seg(X - st * 0.5, 44.6, X + 7 - st * 0.5, 44.6, 2.6)), skin); for (const k of [4, 6]) S.dot(X + k - st * 0.5, 44, dark, 1, 2);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).toad = toad;
})();
