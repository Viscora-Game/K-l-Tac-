// Kabuklular: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, GOLD, BONE } = G.pix, flat = { flat: true, line: false }, in_ = { line: false };
  function crab(pose, [shell, dark, glow], king) {
    const S = pad(48), { b, st, lean, atk, wind, cast } = phase(pose), X = 21 + lean * 0.5, y = b;
    for (const [i, x] of [-11, -6, 4, 9].entries()) { const o = (i % 2 ? st : -st) * 0.6, d = x < 0 ? -1 : 1, k = Math.abs(x) > 8 ? 5 : 2; S.put(S.or(S.seg(X + x * 0.8, 38 + y, X + x + d * k + o * 0.5, 38 + y, 2.8), S.seg(X + x + d * k + o * 0.5, 38 + y, X + x + d * (k + 2) + o, 45, 2.2)), dark); }
    const back = [X - 15, (wind ? 22 : 28) + y]; S.put(S.seg(X - 9, 33 + y, ...back, 3.4), dark); S.put(S.cut(S.el(back[0], back[1] - 3, 5, 5.4), S.poly([[back[0], back[1] - 3], [back[0] - 3, back[1] - 11], [back[0] + 3, back[1] - 11]])), dark);
    S.put(S.cut(S.el(X, 36 + y, 14, 14), S.box(0, 38 + y, 48, 20)), shell); S.put(S.el(X, 37 + y, 13, 4), dark); S.put(S.poly([[X - 12, 33 + y], [X - 4, 24 + y], [X + 4, 24 + y], [X + 10, 32 + y], [X, 29 + y]]), G.pix.blend(shell, '#ffffff', 0.16), in_);
    for (const [x, c, r] of [[-8, 32, 2], [-3, 28, 2.2]]) S.put(S.poly([[X + x - r, c + y], [X + x, c - 5 + y], [X + x + r, c + y]]), glow);
    for (const x of [3, 9]) { S.put(S.seg(X + x, 25 + y, X + x + 1, 20 + y, 2.4), shell); S.put(S.el(X + x + 1, 18 + y, 2.8, 2.8), '#f4ead6'); S.dot(X + x + 1, 17 + y, '#1c1322', 2, 3); } S.dot(X + 4, 38 + y, '#1c1322', 7, atk || cast ? 2 : 1);
    const c = atk ? [X + 19, 28] : wind || cast ? [X + 17, 19] : [X + 17, 30 + y]; G.pix.limbs.joint(S, [X + 10, 37 + y], wind || cast ? [X + 19, 32 + y] : [X + 16, 41 + y], [c[0], c[1] + 5], 3.8, dark, { ball: 0.8 }); S.put(S.cut(S.el(c[0] + 1, c[1] - 1, 6.6, 6.4), S.poly([[c[0] + 1, c[1] - 1], [c[0] + 10, c[1] - 7], [c[0] + 10, c[1] + 1]])), shell); S.dot(c[0] + 4, c[1] - 5, '#fff6dc', 2, 1); S.dot(c[0] + 4, c[1] + 1, '#fff6dc', 2, 1);
    if (king) { S.put(S.poly([[X - 12, 26 + y], [X - 13, 17 + y], [X - 8, 21 + y], [X - 5, 14 + y], [X - 1, 20 + y], [X + 3, 16 + y], [X + 1, 26 + y]]), GOLD); S.dot(X - 6, 21 + y, '#5fd4ff', 3, 3); }
    return S.finish();
  }
  (G.creatures = G.creatures || {}).crab = crab;
})();
