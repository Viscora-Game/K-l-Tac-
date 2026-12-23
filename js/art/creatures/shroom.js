// Mantarlar: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { INK, rgb, mix, pad, GOLD, phase } = G.pix;
  function shroom(pose, [cap, spot, stem], o = {}) {
    const S = pad(48), { b, st, lean, atk, wind, hurt } = phase(pose), X = 23 + lean * 0.6, y = 20 + b + (wind ? 3 : atk ? -1 : 0), W = o.small ? 12 : 17;
    for (const [x, d] of [[X + 4, st], [X - 5, -st]]) S.put(S.el(x + d + 1, 43.6, 4.4, 2.8), mix(rgb(stem), INK, 0.25).reduce((a, v) => a + v.toString(16).padStart(2, '0'), '#'));
    S.put(S.poly([[X - 6, y + 2], [X + 7, y + 2], [X + 9, 38], [X + 6, 43], [X - 6, 43], [X - 9, 38]]), stem);
    for (const [a, h0] of [[-6, 9], [-3, 13], [6, 11]]) S.dot(X + a, y + h0, '#8f7d72', 1, 6); S.put(S.or(S.el(X - 5, 41, 4, 2.4), S.el(X + 5, 41.6, 4, 2)), '#6f8a4a', { line: false }); for (const [a, b] of [[-7, 39], [4, 40]]) S.dot(X + a, b, '#a8c06a', 2, 1); // sap lifleri, yosun
    S.put(S.poly([[X - 8, y + 5], [X + 9, y + 5], [X + 11, y + 9], [X + 5, y + 8], [X + 1, y + 10], [X - 4, y + 8], [X - 10, y + 10]]), spot); // etek
    const arm = atk ? [X + 16, 33] : wind ? [X + 15, 31 + b] : [X + 12, 36 + b]; S.put(S.or(S.seg(X + 8, 33 + b, ...arm, 4), S.el(...arm, 3.4, 3.4)), stem); S.put(S.seg(X - 8, 31 + b, X - 12, 36 + b, 3.6), stem);
    S.put(S.or(S.cut(S.el(X, y + 3, W, o.small ? 12 : 16), S.box(0, y + 4, 48, 30)), S.el(X, y + 3.4, W + 0.6, 3)), cap); for (let i = -W + 2; i < W - 1; i += 3) S.dot(X + i, y + 4, '#2a1c28', 1, 2); // solungaçlar
    for (const [dx, dy, r] of [[-8, -3, 2.6], [1, -8, 3], [9, -2, 2.4], [-2, 0, 1.6]]) S.put(S.el(X + dx * (W / 17), y + dy, r, r * 0.86), spot, { line: false });
    const e = Math.round(y + 10); if (hurt) for (const x of [X + 1, X + 6]) S.dot(x, e + 1, '#2a1c28', 3, 1); else for (const x of [X + 1, X + 6]) { S.dot(x, e, '#2a1c28', 2, 4); S.dot(x + 1, e, '#ffffff'); }
    S.dot(X + 3, e + 6, '#2a1c28', 4, atk ? 3 : 1);
    if (o.king) { S.put(S.poly([[X - 6, y - 10], [X - 7, y - 17], [X - 3, y - 14], [X, y - 19], [X + 3, y - 14], [X + 7, y - 17], [X + 6, y - 10]]), GOLD); S.dot(X - 4, e + 8, '#d9cdb0', 13, 2); S.dot(X - 2, e + 10, '#d9cdb0', 9, 3); }
    return S.finish();
  }
  (G.creatures = G.creatures || {}).shroom = shroom;
})();
