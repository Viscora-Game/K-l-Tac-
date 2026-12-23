// Golemler: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, GOLD, phase, blend, limbs } = G.pix;
  function golem(pose, [rock, dark, glow], crowned) {
    const S = pad(48), { b, st, lean, atk, wind, cast } = phase(pose), X = 22 + lean * 0.5, y = b;
    const up = wind || cast, elbow = atk ? [X + 18, 26] : up ? [X + 19, 23 + y] : [X + 17, 27 + y], L = 10, back = [X - 14 + st * 0.4, 37 + y];
    limbs.joint(S, [X - 11, 20 + y], [X - 15, 28 + y], back, 6, dark); S.put(S.el(...back, 4.8, 4.6), dark);
    for (const [x, o] of [[X + 5, st], [X - 5, -st]]) S.put(S.poly([[x - 4, 34], [x + 4, 34], [x + 5 + o, 45], [x - 5 + o, 45]]), dark);
    S.put(S.poly([[X - 12, 16 + y], [X - 3, 12 + y], [X + 9, 14 + y], [X + 12, 22 + y], [X + 8, 35 + y], [X - 7, 36 + y], [X - 12, 27 + y]]), rock);
    // taş katmanları: kırık yüzeyler, çatlaklar, omuz levhası
    S.put(S.poly([[X - 12, 16 + y], [X - 3, 12 + y], [X + 1, 15 + y], [X - 4, 20 + y], [X - 11, 21 + y]]), dark); S.put(S.poly([[X + 3, 29 + y], [X + 9, 27 + y], [X + 8, 35 + y], [X + 1, 35 + y]]), dark, { line: false }); S.put(S.poly([[X - 10, 26 + y], [X - 5, 25 + y], [X - 4, 32 + y], [X - 8, 34 + y]]), dark, { line: false });
    for (const [a, b, c] of [[3, 17, 4], [7, 21, 3], [-8, 24, 3], [-2, 33, 4]]) S.dot(X + a, b + y, '#1a1220', c, 1); for (const [a, b] of [[4, 18], [8, 22], [-7, 28]]) S.dot(X + a, b + y, '#f4ead6');
    S.put(S.or(S.seg(X - 4, 18 + y, X, 25 + y, 1.6), S.seg(X, 25 + y, X - 4, 31 + y, 1.6), S.seg(X, 25 + y, X + 7, 28 + y, 1.6)), glow, { flat: true, line: false });
    S.put(S.poly([[X - 2, 6 + y], [X + 7, 5 + y], [X + 11, 9 + y], [X + 10, 16 + y], [X + 1, 17 + y], [X - 4, 12 + y]]), blend(rock, '#ffffff', 0.1)); S.dot(X + 2, 10 + y, '#1a1220', 9, 3); S.put(S.seg(X + 1, 8.6 + y, X + 10, 8.6 + y, 1.6), dark, { flat: true, line: false }); S.dot(X + 4, 14 + y, '#1a1220', 5, 1); S.dot(X + 3, 10 + y, glow, 2, 2); S.dot(X + 8, 10 + y, glow, 2, 2);
    if (crowned) S.put(S.poly([[X - 3, 7 + y], [X - 4, y], [X + 1, 4 + y], [X + 5, -1 + y], [X + 8, 4 + y], [X + 13, y + 1], [X + 12, 7 + y]]), GOLD);
    // ön kol: omuz taşı, dirsek, yumruk
    const { W, at, hand } = limbs.bend(S, [X + 12, 21 + y], elbow, L, atk ? 62 : up ? -80 : 94, 6, rock); S.put(S.poly([[X + 7, 21 + y], [X + 9, 16 + y], [X + 14, 15 + y], [X + 18, 20 + y], [X + 15, 24 + y], [X + 9, 24 + y]]), blend(rock, '#ffffff', 0.08)); S.dot(X + 10, 17 + y, blend(rock, '#ffffff', 0.45), 4, 1);
    W.put(S.el(...hand, 5.2, 5), rock); for (const v of [-2.6, 0, 2.6]) W.put(S.seg(...at(L + 1.6, v), ...at(L + 3.4, v), 0.9), '#1a1220', { flat: true, line: false }); W.put(S.seg(...at(L - 2, -2.4), ...at(L - 1, 2.4), 1.4), glow, { flat: true, line: false });
    for (const [px, h] of [[X - 10, 10], [X - 6, 7]]) S.put(S.poly([[px - 3, 17 + y], [px - 1, 17 - h + y], [px + 3, 16 + y]]), glow === '#ffb04a' ? dark : glow);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).golem = golem;
})();
