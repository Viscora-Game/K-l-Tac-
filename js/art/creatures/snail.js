// Salyangoz: sarmal kabuğunda parlayan mantarlar biter.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend } = G.pix, flat = { flat: true, line: false }, in_ = { line: false }, INKY = '#1c1322';
  function snail(pose, [flesh, shell, ring, glow]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 21 + lean * 0.5, y = b, up = wind || cast, hx = X + 14 + (atk ? 3 : wind ? -2 : 0), hy = 28 + y + (atk ? 5 : up ? -4 : hurt ? 4 : 0), deep = blend(shell, '#14102a', 0.42), q = st * 0.5;
    // ayak: yere yayılan gövde
    S.put(S.or(S.poly([[X - 20 - q, 45.6], [X - 12, 39], [X + 8, 37], [X + 15, 41], [X + 18 + q, 45.6]]), S.seg(X + 8, 40, hx - 1, hy + 2, 8.4)), flesh);
    for (let i = 0; i < 7; i++) S.dot(X - 15 + i * 4.6 + q, 44, blend(flesh, INKY, 0.3), 2, 1); S.put(S.poly([[hx + 1, hy + 4], [X + 13, 38], [X + 14, 42], [X + 9, 42], [X + 9, 37]]), blend(flesh, '#ffffff', 0.35), in_);
    // göz sapları
    for (const [a, e] of [[-3, -4], [3, 5]]) { const tx = hx + e + (hurt ? -3 : 0) + (atk ? 3 : 0), ty = hy - (hurt ? 7 : 11) + (a > 0 ? 2 : 0) - b; S.put(S.seg(hx + a * 0.6, hy - 2, tx, ty, 2.4), flesh); S.put(S.el(tx + 0.6, ty, 2.8, 2.8), '#f4ead6'); S.dot(tx + 1, ty - 1, INKY, 2, 3); }
    S.put(S.el(hx, hy, 5.8, 5.2), flesh);
    if (atk || cast) { S.put(S.el(hx + 3, hy + 2, 2.8, 2.6), INKY, flat); S.dot(hx + 2, hy, '#fff6dc', 1, 2); S.dot(hx + 4, hy, '#fff6dc', 1, 2); } else S.dot(hx + 1, hy + 2, INKY, 5, 1);
    // kabuk mantarları (arkada)
    const cap = (x, z, r, k) => { S.put(S.seg(x, z, x + k, z - r * 1.6, r * 0.7), '#e8dcc8'); S.put(S.cut(S.el(x + k, z - r * 1.5, r * 1.5, r * 1.3), S.box(0, z - r * 1.3, 48, 20)), glow); S.dot(x + k - 1, z - r * 2.2, '#ffffff', 2, 1); };
    cap(X - 12, 22 + y, 3, -3); cap(X + 1, 15 + y, 2.8, 2);
    // sarmal
    S.put(S.or(S.el(X - 5, 28 + y, 13.4, 13), S.poly([[X - 14, 38 + y], [X + 7, 34 + y], [X + 9, 40 + y], [X - 12, 41 + y]])), shell);
    S.put(S.el(X - 4, 28.6 + y, 10, 9.6), deep, in_); S.put(S.el(X - 4, 28.6 + y, 8.4, 8), ring, in_); S.put(S.el(X - 3, 29.4 + y, 5.8, 5.4), deep, in_); S.put(S.el(X - 3, 29.4 + y, 4.4, 4), shell, in_); S.put(S.el(X - 2.4, 30 + y, 1.8, 1.6), deep, flat);
    for (const [a, c] of [[-15, 26], [-11, 19], [-2, 17], [5, 23]]) S.dot(X + a, c + y, ring, 2, 2);
    cap(X - 6, 17 + y, 4, 0);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).snail = snail;
})();
