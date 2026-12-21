// Element ruhları: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, GOLD, BONE } = G.pix, flat = { flat: true, line: false }, in_ = { line: false };
  function spirit(pose, [outer, mid, core], lord) {
    const S = pad(48), { b, st, lean, atk, wind, cast } = phase(pose), X = 22 + lean, y = b * 1.5, f = pose === 'idle1' || pose === 'walk1' ? 2 : 0;
    // alt kısım: yere değmeden savrulan kuyruk
    S.put(S.poly([[X - 9, 24 + y], [X + 9, 24 + y], [X + 7, 34 + y], [X + 2 - st, 45], [X, 38 + y], [X - 5 - st, 43 - f], [X - 5, 36 + y], [X - 10 - st, 38 + f]]), outer);
    // omuzlar ve alev saçlı baş
    S.put(S.poly([[X - 11, 22 + y], [X - 9, 13 + y], [X - 11, 7 + y + f], [X - 6, 10 + y], [X - 4, 3 + y - f * 0.5], [X, 8 + y], [X + 3, 2 + y + f], [X + 6, 9 + y], [X + 11, 7 + y - f * 0.5], [X + 9, 14 + y], [X + 12, 23 + y], [X + 6, 31 + y], [X - 6, 31 + y]]), outer);
    S.put(S.poly([[X - 7, 22 + y], [X - 5, 14 + y], [X - 2, 10 + y + f * 0.5], [X + 1, 13 + y], [X + 4, 9 + y], [X + 7, 15 + y], [X + 8, 23 + y], [X + 3, 33 + y], [X, 38 + y], [X - 3, 32 + y]]), mid, in_); S.put(S.el(X + 1, 26 + y, 3.4, 4.4), core, flat); S.dot(X, 25 + y, '#ffffff', 2, 2);
    for (const x of [0, 5]) { S.dot(X + x, 16 + y, '#1c1322', 3, 4); S.dot(X + x + 1, 17 + y, core); } if (atk || cast) S.dot(X + 1, 21 + y, '#1c1322', 6, 2);
    const hand = atk ? [X + 18, 25] : wind || cast ? [X + 19, 12 + y] : [X + 15, 28 + y], rear = [X - 14, 28 + y - f];
    for (const [q, from, e] of [[rear, X - 9, [X - 13, 23 + y]], [hand, X + 9, wind || cast ? [X + 17, 21 + y] : atk ? [X + 14, 24] : [X + 15, 25 + y]]]) { G.pix.limbs.joint(S, [from + (from > X ? 2 : -1), 23 + y], e, q, 3.8, G.pix.blend(outer, mid, 0.35), { ball: 0.85 }); S.put(S.el(...q, 3.6, 3.4), mid); S.put(S.el(...q, 1.6, 1.5), core, flat); }
    for (const [x, c] of [[-13, 14], [13, 4], [-8, 1]]) S.dot(X + x, Math.max(1, c + y - f), mid, 2, 2);
    if (lord) { S.put(S.poly([[X - 7, 12 + y], [X - 8, 4 + y], [X - 3, 8 + y], [X + 1, 2 + y], [X + 5, 8 + y], [X + 10, 4 + y], [X + 9, 12 + y]]), GOLD); S.dot(X + 1, 7 + y, core, 2, 2); for (const x of [-10, 10]) S.put(S.poly([[X + x - 4, 20 + y], [X + x, 13 + y], [X + x + 4, 20 + y], [X + x, 23 + y]]), GOLD); }
    return S.finish();
  }
  (G.creatures = G.creatures || {}).spirit = spirit;
})();
