// Leş kargası: kambur duran, çıplak boyunlu iri kuş.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend, BONE } = G.pix, flat = { flat: true, line: false }, in_ = { line: false }, INKY = '#1c1322';
  function crow(pose, [plume, dark, skin, eye]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 20 + lean * 0.5, y = b, up = wind || cast;
    const hx = X + 13 + (atk ? 1 : wind ? -2 : 0), hy = 15 + y + (atk ? 9 : up ? -4 : hurt ? 2 : 0);
    // uzak kanat ve kuyruk
    S.put(S.poly(up ? [[X + 2, 25 + y], [X + 12, 10], [X + 10, 3], [X + 5, 6], [X + 3, 2], [X - 1, 8], [X - 4, 24 + y]] : [[X + 2, 25 + y], [X + 8, 26 + y], [X + 7, 30 + y], [X + 5, 33 + y], [X + 3, 35 + y], [X, 34 + y], [X - 4, 26 + y]]), dark);
    S.put(S.poly([[X - 8, 30 + y], [X - 17, 37 + y], [X - 20, 42 + y], [X - 15, 41 + y], [X - 13, 43 + y], [X - 9, 39 + y], [X - 3, 37 + y]]), dark);
    for (const [x, o] of [[X + 3, st], [X - 3, -st]]) { S.put(S.el(x, 36, 3.6, 4), dark); S.put(S.or(S.seg(x, 38, x + o, 44, 2), S.seg(x + o - 2, 45, x + o + 4, 45, 1.8)), skin); S.dot(x + o + 5, 45, INKY); }
    S.put(S.or(S.el(X - 3, 31 + y, 9.6, 7.4), S.el(X + 3, 27 + y, 8, 8)), plume);
    for (const [a, c] of [[4, 31], [7, 28], [2, 35], [7, 33]]) S.put(S.poly([[X + a - 2, c + y], [X + a + 2, c + y], [X + a, c + 3 + y]]), dark, in_);
    // çıplak boyun ve tüy yakası
    S.put(S.or(S.seg(X + 6, 23 + y, hx - 4, hy + 4, 5), S.seg(hx - 4, hy + 4, hx - 1, hy + 1, 5)), skin);
    S.put(S.poly([[X - 3, 22 + y], [X, 17 + y], [X + 3, 19 + y], [X + 6, 16 + y], [X + 8, 19 + y], [X + 12, 20 + y], [X + 10, 23 + y], [X + 12, 27 + y], [X + 8, 26 + y], [X + 5, 29 + y], [X + 2, 26 + y], [X - 2, 26 + y]]), blend(plume, '#ffffff', 0.4));
    // baş: ibik tüyleri, çengel gaga
    S.put(S.poly([[hx - 2, hy - 3], [hx - 9, hy - 6], [hx - 6, hy - 2], [hx - 9, hy + 1], [hx - 3, hy + 2]]), plume); S.put(S.el(hx, hy, 4.8, 4.4), skin);
    if (atk || cast) S.put(S.poly([[hx + 2, hy + 2], [hx + 9, hy + 5], [hx + 2, hy + 4.6]]), blend(BONE, INKY, 0.3));
    S.put(S.poly([[hx + 2, hy - 3], [hx + 8, hy - 2], [hx + 12, hy + 1], [hx + 12, hy + 5], [hx + 9, hy + 2], [hx + 2, hy + 2.6]]), BONE); S.dot(hx + 5, hy - 1, INKY);
    if (hurt) S.dot(hx - 1, hy - 1, INKY, 3, 1); else { S.dot(hx - 1, hy - 2, INKY, 3, 3); S.dot(hx, hy - 2, eye, 2, 2); }
    // yakın kanat: katlıyken sırtı örter, hazırlıkta açılır
    const w = up ? [[X + 4, 26 + y], [X - 1, 14], [X - 6, 5], [X - 9, 9], [X - 13, 7], [X - 13, 12], [X - 18, 12], [X - 16, 17], [X - 20, 19], [X - 13, 25 + y], [X - 6, 31 + y]] : atk ? [[X + 4, 24], [X - 3, 18], [X - 11, 13], [X - 11, 17], [X - 17, 15], [X - 15, 20], [X - 20, 21], [X - 16, 25], [X - 18, 28], [X - 10, 31], [X - 2, 33]] : [[X + 4, 24 + y], [X - 2, 21 + y], [X - 9, 24 + y], [X - 13, 29 + y], [X - 18, 36 + y], [X - 14, 35 + y], [X - 13, 39 + y], [X - 9, 36 + y], [X - 7, 39 + y], [X - 3, 35 + y], [X + 3, 33 + y]];
    S.put(S.poly(w), plume); const m = up ? [[-2, 20, -10, 13], [-3, 24, -13, 18]] : atk ? [[-3, 22, -13, 19], [-3, 27, -13, 26]] : [[0, 25, -9, 30], [0, 29, -8, 35]]; for (const [a, c, d, e] of m) S.put(S.seg(X + a, c + y, X + d, e + y, 1.2), dark, flat);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).crow = crow;
})();
