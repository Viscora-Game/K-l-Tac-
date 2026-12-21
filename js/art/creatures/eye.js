// Uçan gözler: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase } = G.pix;
  function eye(pose, [ball, iris, lid], lord) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 24 + lean, y = 20 + b * 2, R = lord ? 13.4 : 10.4;
    for (let i = -2; i <= 2; i++) { const x = X + i * R * 0.42, w = ((i + b) % 2 ? 2 : -2) + st * 0.4; S.put(S.or(S.seg(x, y + R * 0.6, x + w, y + R + 6, 3.2), S.seg(x + w, y + R + 6, x - w, y + R + 11 - Math.abs(i) * 2, 2)), lid); }
    S.put(S.el(X, y, R + 1.6, R + 1.2), lid); S.put(S.el(X + 2, y + 0.6, R - 0.6, R - 1.6), ball);
    const k = wind || cast ? 0.62 : atk ? 0.36 : 0.5; S.put(S.el(X + 5, y + 0.6, R * 0.55, R * 0.6), iris); S.put(S.el(X + 6, y + 0.6, R * k * 0.34, R * 0.42), '#180f22', { flat: true }); S.dot(X + 6, y - 3, '#ffffff', 2, 2);
    if (hurt) S.put(S.cut(S.el(X, y, R + 1.6, R + 1.2), S.box(0, y + 2, 48, 30)), lid);
    else S.put(S.cut(S.el(X, y, R + 1.6, R + 1.2), S.poly([[0, y - R * 0.45], [48, y - R * 0.7], [48, 48], [0, 48]])), lid);
    if (lord) for (const [dx, h] of [[-9, 6], [-3, 9], [4, 9], [10, 6]]) S.put(S.poly([[X + dx - 2.4, y - R * 0.8], [X + dx, y - R - h * 0.7], [X + dx + 2.4, y - R * 0.8]]), iris);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).eye = eye;
})();
