// Kurtlar: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase } = G.pix;
  function wolf(pose, [fur, dark, eye]) {
    const S = pad(48), { b, st, lean, atk, wind, hurt } = phase(pose), X = 21 + lean * 0.5, y = b, hx = X + 14 + lean * 0.6, hy = 22 + y + (atk ? 3 : wind ? 3 : 0);
    S.put(S.poly([[X - 12, 27 + y], [X - 19, 20 + y - b], [X - 20, 14 + y], [X - 15, 17 + y], [X - 9, 25 + y]]), dark);
    for (const [x, o, c] of [[X - 6, -st, dark], [X + 9, st, dark], [X - 9, st, fur], [X + 6, -st, fur]]) { S.put(S.seg(x, 32, x + o * 0.4 - 1, 39, 4.8), c); S.put(S.seg(x + o * 0.4 - 1, 39, x + o, 44, 3), c); S.put(S.seg(x + o, 44.6, x + o + 2, 44.6, 2.4), c); }
    S.put(S.or(S.el(X - 8, 30 + y, 6.4, 6.4), S.poly([[X - 9, 24 + y], [X + 6, 22 + y], [X + 8, 35 + y], [X - 6, 33.4 + y]]), S.el(X + 7, 29 + y, 7.2, 7.6), S.seg(X + 8, 26 + y, hx - 1, hy + 1, 9)), fur); // sağrı, bel, göğüs ve boyun tek gövde S.put(S.poly([[X - 12, 26 + y], [X - 4, 22 + y], [X + 4, 20 + y], [X + 11, 21 + y], [X + 6, 28 + y], [X - 6, 27 + y]]), dark, { line: false });
    // tüy tutamları, yele, yara izi
    for (const [a, c] of [[-10, 31], [-1, 31]]) S.put(S.poly([[X + a, c + y], [X + a + 4, c - 1 + y], [X + a - 1, c + 4 + y]]), dark, { line: false }); S.put(S.poly([[X, 22 + y], [X + 2, 17 + y], [X + 5, 20 + y], [X + 7, 15 + y], [X + 11, 20 + y], [X + 10, 25 + y], [X + 7, 24 + y], [X + 5, 28 + y], [X + 2, 25 + y]]), dark, { line: false });
    S.put(S.poly([[hx - 6, hy - 4], [hx - 7, hy - 12], [hx - 1, hy - 6]]), dark);
    S.put(S.or(S.el(hx, hy, 6.6, 5.8), S.poly([[hx + 2, hy - 2], [hx + 11, hy + 1], [hx + 11, hy + 3.6], [hx + 2, hy + 4]])), fur); S.put(S.poly([[hx - 2, hy - 4], [hx - 1, hy - 12], [hx + 4, hy - 4]]), fur);
    if (atk || wind) { S.put(S.poly([[hx + 1, hy + 4], [hx + 9, hy + 6], [hx + 8, hy + 9], [hx, hy + 7]]), dark); S.dot(hx + 5, hy + 4, '#fff6dc', 1, 2); S.dot(hx + 8, hy + 4, '#fff6dc', 1, 2); }
    S.dot(hx + 10, hy + 1, '#241a26', 2, 2); if (hurt) S.dot(hx + 2, hy - 1, '#241a26', 3, 1); else { S.dot(hx + 2, hy - 2, '#241a26', 3, 2); S.dot(hx + 3, hy - 2, eye, 2, 1); }
    return S.finish();
  }
  (G.creatures = G.creatures || {}).wolf = wolf;
})();
