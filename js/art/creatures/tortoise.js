// Yanardağ kaplumbağası: kabuğu lav taşıyan bir krater.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend, BONE } = G.pix, flat = { flat: true, line: false }, in_ = { line: false }, INKY = '#1c1322';
  function tortoise(pose, [skin, rock, lava, core]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 20 + lean * 0.4, y = b, up = wind || cast, dark = blend(rock, '#14102a', 0.4), reach = atk ? 1 : wind ? -4 : hurt ? -5 : 0, hx = X + 17 + reach, hy = 32 + y + (atk ? -1 : cast ? -4 : 0);
    S.put(S.poly([[X - 13, 38 + y], [X - 20, 41 + y], [X - 12, 42 + y]]), skin);
    const leg = (x, o, c) => { S.put(S.seg(x, 38, x + o * 0.7, 43, 6.6), c); for (const k of [-1, 1.4, 3.8]) S.dot(x + o * 0.7 + k, 45, BONE); };
    leg(X - 6, -st, blend(skin, INKY, 0.3)); leg(X + 10, st, blend(skin, INKY, 0.3));
    // kraterden çıkan alev ve duman
    const f = up ? 6 : b * 1.5; S.put(S.poly([[X - 9, 15 + y], [X - 10, 9 + y - f * 0.6], [X - 6, 11 + y - f * 0.5], [X - 4, 5 + y - f], [X, 9 + y - f * 0.6], [X + 3, 6 + y - f * 0.8], [X + 4, 15 + y]]), lava); S.put(S.poly([[X - 6, 15 + y], [X - 5, 11 + y - f * 0.5], [X - 3, 9 + y - f * 0.7], [X + 1, 15 + y]]), core, flat);
    // baş ve boyun
    S.put(S.seg(X + 8, 36 + y, hx - 2, hy + 2, 7.4), skin); if (atk || cast) S.put(S.poly([[hx - 2, hy + 2], [hx + 6, hy + 5], [hx + 4, hy + 8], [hx - 3, hy + 6]]), blend(skin, INKY, 0.2));
    S.put(S.or(S.el(hx, hy, 6, 5.4), S.poly([[hx + 1, hy - 4], [hx + 7, hy - 1], [hx + 7.4, hy + 5], [hx + 4.6, hy + 2.6], [hx, hy + 4]])), skin); S.put(S.poly([[hx - 5, hy - 3], [hx - 2, hy - 6], [hx + 4, hy - 4], [hx + 2, hy - 2]]), rock, in_);
    if (hurt) S.dot(hx + 1, hy, INKY, 3, 1); else { S.dot(hx + 1, hy - 1, INKY, 4, 3); S.dot(hx + 2, hy - 1, core, 2, 2); } S.dot(hx - 3, hy + 3, blend(skin, INKY, 0.4), 2, 1);
    // kabuk: taş dağ, plaka çatlakları lav
    S.put(S.poly([[X - 18, 37 + y], [X - 17, 30 + y], [X - 13, 23 + y], [X - 8, 18.6 + y], [X - 9, 14 + y], [X - 5, 16 + y], [X + 1, 15 + y], [X + 4, 14 + y], [X + 4, 18.6 + y], [X + 10, 23 + y], [X + 14, 30 + y], [X + 15, 37 + y]]), rock);
    S.put(S.poly([[X - 15, 28.6 + y], [X - 12, 23.6 + y], [X - 7, 20 + y], [X - 4, 22 + y], [X - 6, 28 + y]]), blend(rock, '#ffffff', 0.12), in_); S.put(S.poly([[X - 2, 22 + y], [X + 3, 20 + y], [X + 9, 23.6 + y], [X + 12, 27.4 + y], [X + 1, 28 + y]]), blend(rock, '#ffffff', 0.12), in_);
    S.put(S.or(S.seg(X - 3, 15 + y, X - 3, 22 + y, 1.8), S.seg(X - 3, 22 + y, X - 6, 29 + y, 1.6), S.seg(X - 3, 22 + y, X + 1, 28 + y, 1.6), S.seg(X - 6, 29 + y, X - 16, 30 + y, 1.4), S.seg(X + 1, 28 + y, X + 13, 28.4 + y, 1.4), S.seg(X + 1, 28 + y, X + 3, 34 + y, 1.4), S.seg(X - 6, 29 + y, X - 8, 34 + y, 1.4)), lava, flat); S.dot(X - 4, 16 + y, core, 2, 5); S.dot(X - 4, 22 + y, core, 2, 1);
    S.put(S.poly([[X - 18, 35 + y], [X + 15, 35 + y], [X + 13, 40 + y], [X - 15, 40 + y]]), dark); for (const k of [-12, -5, 2, 9]) S.dot(X + k, 37 + y, lava, 3, 1);
    leg(X - 11, st, skin); leg(X + 6, -st, skin);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).tortoise = tortoise;
})();
