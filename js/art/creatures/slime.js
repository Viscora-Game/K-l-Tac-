// Balçıklar: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, GOLD } = G.pix;
  function slime(pose, [body, light, deep, shine], queen) {
    const S = pad(48), k = { idle0: 0, idle1: 1.6, walk0: -2.4, walk1: 2.4, attack: -3, pass: 0, windup: 3, cast: -2.6, recover: -1, hurt: 3.4 }[pose], X = 23 + (pose === 'attack' ? 4 : 0), w = 15 + k, top = 22 + k * 1.4;
    S.put(S.or(S.cut(S.el(X, 40, w, 40 - top), S.box(0, 43, 48, 9)), S.el(X, 42, w + 1, 3.6), S.el(X - w - 2, 43.6, 2.6, 2)), body);
    // içi görünen katmanlar: parlak çekirdek, koyu taban, damlalar ve kabarcıklar
    S.put(S.cut(S.el(X, 42, w - 1, 5), S.box(0, 44, 48, 8)), deep, { flat: true, line: false }); for (let i = -3; i <= 3; i++) S.dot(X + i * (w / 3.6), 38 + (i & 1), deep, 2, 1);
    for (const [x, len] of [[-w + 4, 4], [-w + 8, 7]]) S.put(S.seg(X + x, 30 + k, X + x, 30 + len + k, 1.7), light, { line: false });
    for (const [x, y, q] of [[-4, 35, 1.9], [-9, 38, 1.2], [-2, 29 + k, 1.3]]) { S.put(S.el(X + x, y, q + 0.6, q + 0.6), deep, { flat: true, line: false }); S.put(S.el(X + x, y, q, q), light, { flat: true, line: false }); }
    S.put(S.el(X + 3, top + 4.5, 5, 2), shine, { flat: true, line: false });
    const y = Math.round(30 + k); for (const x of [X + 1, X + 8]) { S.dot(x, y, '#173037', 3, 4); S.dot(x + 2, y, '#ffffff'); } S.dot(X + 4, y + 6, '#173037', 5, pose === 'attack' ? 3 : 1);
    for (const [x, yy] of [[X - 9, 29], [X - 2, 25]]) S.dot(x, yy + k, light, 2, 2);
    if (queen) { S.put(S.poly([[X - 6, top + 3], [X - 7, top - 5], [X - 2, top - 1], [X + 2, top - 7], [X + 5, top - 1], [X + 10, top - 5], [X + 9, top + 3]]), GOLD); S.put(S.or(S.seg(X - 12, 30, X - 13, 39, 1.4), S.seg(X + 13, 31, X + 14, 39, 1.4)), deep, { line: false }); }
    return S.finish();
  }
  (G.creatures = G.creatures || {}).slime = slime;
})();
