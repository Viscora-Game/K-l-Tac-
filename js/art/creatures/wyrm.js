// Ejderler: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase } = G.pix;
  function wyrm(pose, [scale, belly, wing, eyeC]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 18 + lean * 0.4, y = b, up = wind || cast ? -5 : b * 3;
    S.put(S.or(S.seg(X - 7, 38, X - 14, 42, 5), S.seg(X - 14, 42, X - 16, 35, 3)), scale);
    S.put(S.poly([[X - 1, 26 + y], [X + 5, 10 - up * 0.4], [X + 1, 4 + up], [X - 6, 9 + up], [X - 15, 8 + up], [X - 12, 14 + up], [X - 17, 20 + up], [X - 10, 21 + up], [X - 9, 27 + y]]), wing); for (const q of [[X + 1, 4 + up], [X - 15, 8 + up], [X - 17, 20 + up]]) S.put(S.seg(X, 25 + y, ...q, 1.6), scale, { line: false });
    for (const [x, d, c] of [[X - 4, -st, wing], [X + 7, st, scale]]) { S.put(S.seg(x, 36, x + d * 0.6, 43, 6), c); S.put(S.el(x + d * 0.6 + 2, 44, 4.4, 2.2), c); S.dot(x + d * 0.6 + 5, 44, '#fff3d6', 2, 1); }
    S.put(S.el(X + 1, 33 + y, 11, 8.6), scale); S.put(S.el(X + 5, 35 + y, 6, 6), belly, { line: false });
    const hx = X + 17 + (atk ? 3 : wind ? -4 : 0), hy = (atk ? 21 : wind ? 11 : hurt ? 12 : 15) + y;
    S.put(S.or(S.seg(X + 8, 30 + y, X + 12, 22 + y, 8), S.seg(X + 12, 22 + y, hx - 1, hy, 6.4)), scale); S.put(S.seg(X + 11, 30 + y, X + 14.4, 22 + y, 3), belly, { line: false });
    S.put(S.or(S.seg(hx - 3, hy - 3, hx - 9, hy - 9, 2.2), S.seg(hx, hy - 4, hx - 4, hy - 11, 2.2)), '#efe3c8');
    if (atk || wind || cast) { S.put(S.poly([[hx - 1, hy + 3], [hx + 8, hy + 6], [hx + 7, hy + 9], [hx - 2, hy + 7]]), scale); S.put(S.poly([[hx + 1, hy + 2], [hx + 9, hy + 4], [hx + 1, hy + 6]]), eyeC, { flat: true, line: false }); }
    S.put(S.or(S.el(hx, hy, 5.6, 5), S.poly([[hx, hy - 4], [hx + 9, hy - 1], [hx + 10.5, hy + 2], [hx + 9, hy + 3.6], [hx, hy + 4]])), scale);
    S.dot(hx + 1, hy - 2, '#1c1322', 4, 3); S.dot(hx + 2, hy - 2, eyeC, 2, 2); S.dot(hx + 8, hy, '#1c1322'); S.dot(hx + 5, hy + 3, '#fff3d6', 1, 2); S.dot(hx + 8, hy + 3, '#fff3d6', 1, 2);
    for (const [px, py] of [[X + 7, 22], [X, 24], [X - 6, 27]]) S.put(S.poly([[px - 2, py + 3 + y], [px - 1, py - 3 + y], [px + 3, py + 3 + y]]), belly);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).wyrm = wyrm;
})();
