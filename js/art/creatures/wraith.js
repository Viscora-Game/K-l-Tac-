// Tayflar: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, GOLD, BONE } = G.pix, flat = { flat: true, line: false }, in_ = { line: false };
  function wraith(pose, [robe, dark, glow], queen) {
    const S = pad(48), { b, st, lean, atk, wind, cast } = phase(pose), X = 21 + lean, y = b * 1.6 - 2 + (queen ? 4 : 0), sway = st + (pose === 'idle1' ? 2 : 0);
    S.put(S.poly([[X - 7, 16 + y], [X + 7, 16 + y], [X + 10, 32 + y], [X + 7 - sway, 42 + y], [X + 4 - sway * 0.6, 37 + y], [X - sway, Math.min(46, 45 + y)], [X - 4 - sway * 0.5, 38 + y], [X - 9 - sway, 44 + y], [X - 11 - sway * 0.3, 32 + y]]), robe);
    S.put(S.poly([[X - 7, 20 + y], [X - 2, 20 + y], [X - 4 - sway * 0.4, 38 + y], [X - 9 - sway, 43 + y], [X - 10, 31 + y]]), dark, in_); for (const [x, h] of [[1, 10], [5, 7]]) S.put(S.seg(X + x, 25 + y, X + x + 1 - sway * 0.3, 25 + h + y, 1.2), dark, flat);
    // kol ve pençe
    const hand = atk ? [X + 19, 24 + y] : wind || cast ? [X + 17, 14 + y] : [X + 14, 29 + y];
    const sleeve = G.pix.blend(robe, '#ffffff', 0.13), elbow = atk ? [X + 12, 25 + y] : wind || cast ? [X + 13, 25 + y] : [X + 10, 29 + y], drop = wind || cast ? [hand[0] - 5, hand[1] + 6] : [hand[0] - 2, hand[1] + 7]; // bol kollu cüppe: omuz, dirsek, sarkan yen
    S.put(S.or(S.seg(X + 5, 22 + y, ...elbow, 6), S.seg(...elbow, hand[0] - 1, hand[1], 4.6), S.poly([elbow, [hand[0] + 1, hand[1] - 2], [hand[0] + 1, hand[1] + 3], drop, [elbow[0] - 2, elbow[1] + 3]])), sleeve); S.put(S.seg(hand[0], hand[1] - 2, hand[0], hand[1] + 2.4, 1.4), dark, flat);
    for (const k of [-2.4, 0, 2.4]) S.put(S.seg(hand[0], hand[1] + k * 0.6, hand[0] + 5, hand[1] + k + (atk ? 0 : -1), 1.5), BONE); if (cast || wind) { S.put(S.el(hand[0] + 4, hand[1] - 5, 3.4, 3.4), glow); S.put(S.el(hand[0] + 4, hand[1] - 5, 1.4, 1.4), '#ffffff', flat); }
    S.put(S.poly([[X - 9, 20 + y], [X - 8, 8 + y], [X - 3, 2 + y], [X + 5, 3 + y], [X + 10, 10 + y], [X + 10, 19 + y], [X + 3, 22 + y], [X - 4, 22 + y]]), robe); S.put(S.el(X + 4, 13 + y, 5, 6), '#120d1e', flat);
    for (const x of [2, 6]) { S.dot(X + x, 11 + y, glow, 2, 3); S.dot(X + x, 11 + y, '#ffffff'); } if (atk) S.dot(X + 2, 17 + y, glow, 5, 1);
    if (queen) { S.put(S.poly([[X - 6, 6 + y], [X - 8, -1 + y], [X - 3, 3 + y], [X + 1, -3 + y], [X + 4, 3 + y], [X + 10, -1 + y], [X + 9, 7 + y]].map(([a, c]) => [a, Math.max(1, c)])), GOLD); S.dot(X + 1, 4 + y, glow, 2, 2); S.put(S.poly([[X - 8, 21 + y], [X, 24 + y], [X + 8, 21 + y], [X + 5, 26 + y], [X, 28 + y], [X - 5, 26 + y]]), GOLD, in_); }
    return S.finish();
  }
  (G.creatures = G.creatures || {}).wraith = wraith;
})();
