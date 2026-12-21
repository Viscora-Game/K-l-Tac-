// Sandık canavarları: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, GOLD, BONE } = G.pix, flat = { flat: true, line: false }, in_ = { line: false };
  function mimic(pose, [wood, dark, glow], king) {
    const S = pad(48), { b, st, lean, atk, wind, cast } = phase(pose), X = 22 + lean * 0.8, y = b + (st ? -1 : 0), open = atk ? 13 : wind || cast ? 9 : pose === 'hurt' ? 2 : 5;
    for (const [x, o] of [[-9, -st], [8, st]]) S.put(S.or(S.seg(X + x, 38, X + x + o, 43, 4), S.el(X + x + o + 1, 44, 4, 2)), dark);
    S.put(S.box(X - 13, 28 + y, 27, 12), wood); for (const x of [-7, -1, 5]) S.dot(X + x, 29 + y, dark, 1, 10); S.put(S.or(S.box(X - 14, 27 + y, 4, 14), S.box(X + 11, 27 + y, 4, 14), S.box(X - 14, 37 + y, 29, 3)), GOLD);
    S.put(S.poly([[X - 12, 28 + y], [X + 13, 28 + y], [X + 12, 28 - open + y], [X - 11, 28 - open * 0.55 + y]]), '#1a0f1c', flat); // ağzın içi
    const ly = 28 - open + y; if (open > 4) { S.put(S.poly([[X - 2, 28 + y], [X + 8, 28 + y], [X + 15 + (atk ? 5 : 0), 31 + y], [X + 17 + (atk ? 5 : 0), 36 + y], [X + 12, 35 + y], [X + 6, 31 + y]]), '#d8587c'); for (const x of [2, 7]) { S.dot(X + x, ly + 2, glow, 3, 2); S.dot(X + x + 1, ly + 2, '#ffffff'); } }
    S.put(S.poly([[X - 13, 28 - open * 0.5 + y], [X - 12, 19 - open * 0.5 + y], [X - 6, 14 - open * 0.8 + y], [X + 7, 13 - open + y], [X + 13, 17 - open + y], [X + 15, ly]]), wood); S.put(S.seg(X - 13, 27.4 - open * 0.5 + y, X + 14, ly - 0.6, 2.8), GOLD); S.put(S.seg(X - 7, 15 - open * 0.7 + y, X - 7, 27 - open * 0.6 + y, 2), GOLD, in_); S.put(S.seg(X + 8, 14 - open + y, X + 9, ly - 1, 2), GOLD, in_);
    for (let i = 0; i < 5; i++) { const x = X - 8 + i * 5; S.put(S.poly([[x - 1.6, 28 + y], [x + 1.6, 28 + y], [x, 24 + y]]), '#fff6dc', in_); S.put(S.poly([[x - 1.6, 28 - open * (0.6 + i * 0.09) + y], [x + 1.6, 28 - open * (0.6 + i * 0.09) + y], [x, 32 - open * (0.6 + i * 0.09) + y]]), '#fff6dc', in_); }
    S.put(S.el(X + 1, 33 + y, 2.6, 3), '#f0b840'); S.dot(X + 1, 32 + y, '#1c1322', 1, 3);
    if (king) S.put(S.poly([[X - 8, 14 - open * 0.8 + y], [X - 8, 5 - open * 0.8 + y], [X - 3, 9 - open * 0.8 + y], [X + 1, 3 - open * 0.8 + y], [X + 5, 9 - open * 0.8 + y], [X + 10, 5 - open * 0.8 + y], [X + 9, 14 - open * 0.8 + y]].map(([a, c]) => [a, Math.max(1, c)])), '#e8d6ff');
    return S.finish();
  }
  (G.creatures = G.creatures || {}).mimic = mimic;
})();
