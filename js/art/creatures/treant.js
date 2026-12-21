// Ağaç adamlar: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, GOLD, BONE, limbs } = G.pix, flat = { flat: true, line: false }, in_ = { line: false };
  function treant(pose, [bark, dark, leaf, eye], king) {
    const S = pad(48), { b, st, lean, atk, wind, cast } = phase(pose), X = 21 + lean * 0.5, y = b;
    const hand = atk ? [X + 19, 31] : wind || cast ? [X + 20, 16] : [X + 16, 34 + y], elbow = atk ? [X + 13, 27] : wind || cast ? [X + 16, 25] : [X + 15, 26 + y], rear = [X - 13 - st * 0.4, 33 + y];
    S.put(S.or(S.seg(X - 6, 20 + y, X - 13, 25 + y, 4), S.seg(X - 13, 25 + y, ...rear, 3.4), S.seg(...rear, rear[0] - 3, rear[1] + 4, 1.6), S.seg(...rear, rear[0] + 2, rear[1] + 5, 1.6)), dark);
    for (const [x, o] of [[X - 5, -st], [X + 5, st]]) S.put(S.or(S.seg(x, 34, x + o, 42, 6), S.seg(x + o, 43, x + o + 4, 45, 2.4), S.seg(x + o, 43, x + o - 4, 45, 2.4)), dark);
    S.put(S.poly([[X - 8, 14 + y], [X + 8, 14 + y], [X + 7, 25 + y], [X + 9, 37 + y], [X - 9, 37 + y], [X - 7, 25 + y]]), bark); for (const [x, a, c] of [[-5, 26, 35], [-2, 29, 36], [6, 28, 36], [-6, 17, 22]]) S.put(S.seg(X + x, a + y, X + x + 0.6, c + y, 1.2), dark, flat);
    S.put(S.el(X - 3, 31 + y, 2, 2.6), dark, in_); S.dot(X - 3, 31 + y, bark);
    // taç yaprakları
    S.put(S.or(S.el(X - 8, 10 + y, 7, 6), S.el(X, 6 + y, 8, 5.4), S.el(X + 8, 10 + y, 7, 5.6), S.el(X, 11 + y, 9, 4)), leaf); for (const [x, c] of [[-10, 8], [-5, 5], [1, 4], [6, 8], [11, 10], [-2, 10]]) S.dot(X + x, c + y, G.pix.blend(leaf, '#ffffff', 0.35), 2, 1); for (const [x, c] of [[-8, 13], [-1, 12], [8, 13]]) S.dot(X + x, c + y, G.pix.blend(leaf, '#101020', 0.4), 3, 1);
    for (const x of [-4, 2]) { S.dot(X + x - 1, 18 + y, '#1c1322', 4, 3); S.dot(X + x, 18 + y, eye, 2, 2); } S.put(S.poly([[X - 5, 23 + y], [X - 2, 22 + y], [X + 3, 23 + y], [X + 2, 25 + y + (atk || cast ? 2 : 0)], [X - 3, 25 + y + (atk || cast ? 2 : 0)]]), '#1c1322', flat); S.dot(X - 2, 23 + y, '#e9dcc0'); S.dot(X + 1, 23 + y, '#e9dcc0');
    limbs.joint(S, [X + 9, 23 + y], elbow, hand, 4.4, bark, { ball: 0.8 }); for (const [dx, dy] of wind || cast ? [[4.6, -3], [1, -5.6], [-3, -4]] : [[5, -2], [6, 1.6], [3.6, 4.6]]) S.put(S.seg(...hand, hand[0] + dx, hand[1] + dy, 1.9), dark); S.put(S.el(elbow[0] + 1, elbow[1] - 2, 2.6, 2), leaf);
    if (king) { S.put(S.or(S.seg(X - 5, 5 + y, X - 9, 1 + y, 2), S.seg(X + 5, 5 + y, X + 10, 1 + y, 2)), BONE); S.put(S.poly([[X - 6, 14 + y], [X - 5, 8 + y], [X - 1, 11 + y], [X + 2, 6 + y], [X + 5, 11 + y], [X + 9, 8 + y], [X + 9, 14 + y]]), GOLD); S.dot(X + 2, 10 + y, eye, 2, 2); }
    return S.finish();
  }
  (G.creatures = G.creatures || {}).treant = treant;
})();
