// Yaban domuzu: alçak ve kambur gövde, dikenli yele, kıvrık dişler.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend } = G.pix, in_ = { line: false }, INKY = '#1c1322';
  function boar(pose, [fur, dark, mane, eye]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 20 + lean * 0.8, y = b, hx = X + 12 + (atk ? 1 : 0), hy = 31 + y + (atk ? -3 : wind ? 4 : cast ? -3 : 0);
    S.put(S.or(S.seg(X - 14, 28 + y, X - 18, 25 + y - b, 1.8), S.seg(X - 18, 25 + y - b, X - 18, 30 + y, 1.8)), dark); S.put(S.el(X - 18, 31 + y, 1.8, 2.2), mane);
    const leg = (x, o, c) => { S.put(S.or(S.el(x, 35, 4, 5), S.seg(x, 36, x + o * 0.8, 42, 4.6)), c); S.put(S.poly([[x + o * 0.8 - 2.6, 42], [x + o * 0.8 + 2.4, 42], [x + o * 0.8 + 3.4, 46], [x + o * 0.8 - 2.6, 46]]), '#3a2c34'); };
    leg(X - 6, -st, dark); leg(X + 8, st, dark);
    S.put(S.poly([[X - 14, 26 + y], [X - 15, 18 + y], [X - 9, 21 + y], [X - 8, 13 + y], [X - 2, 17 + y], [X + 1, 9 + y], [X + 5, 15 + y], [X + 10, 11 + y], [X + 11, 18 + y], [X + 15, 18 + y], [X + 12, 27 + y]]), mane);
    S.put(S.or(S.el(X - 7, 31 + y, 8.6, 8), S.el(X + 3, 28 + y, 11, 10.6)), fur);
    S.put(S.poly([[X - 14, 27 + y], [X - 8, 22 + y], [X + 2, 17 + y], [X + 10, 19 + y], [X + 8, 23 + y], [X + 5, 22 + y], [X + 3, 26 + y], [X, 23 + y], [X - 3, 27 + y], [X - 6, 25 + y], [X - 9, 29 + y]]), dark, in_);
    for (const [a, c] of [[-9, 33], [-4, 35], [0, 31]]) S.put(S.poly([[X + a, c + y], [X + a + 3, c + y], [X + a, c + 3 + y]]), dark, in_);
    leg(X - 10, st, fur); leg(X + 4, -st, fur);
    // baş: geniş alın, küt burun
    S.put(S.poly([[hx - 5, hy - 5], [hx - 8, hy - 11], [hx - 1, hy - 8]]), dark);
    if (atk || cast) S.put(S.poly([[hx, hy + 3], [hx + 9, hy + 5], [hx + 7, hy + 8], [hx - 1, hy + 7]]), dark);
    S.put(S.or(S.el(hx - 1, hy, 7, 7), S.poly([[hx, hy - 6], [hx + 5, hy - 3], [hx + 12, hy], [hx + 12, hy + 5], [hx + 1, hy + 6]])), blend(fur, '#ffffff', 0.1));
    S.put(S.poly([[hx + 11, hy - 1.6], [hx + 14, hy - 1], [hx + 14, hy + 5], [hx + 11, hy + 5.4]]), '#d08a80'); S.dot(hx + 12, hy + 1, INKY, 1, 2);
    S.put(S.poly([[hx - 1, hy - 5], [hx - 1, hy - 12], [hx + 4, hy - 5]]), fur);
    if (hurt) S.dot(hx + 2, hy - 1, INKY, 3, 1); else { S.dot(hx + 2, hy - 2, INKY, 4, 3); S.dot(hx + 3, hy - 1, eye, 2, 2); } S.dot(hx + 1, hy - 3, dark, 6, 1);
    S.put(S.poly([[hx + 4, hy + 3], [hx + 6.4, hy + 2.6], [hx + 8, hy - 0.6], [hx + 8.4, hy - 5], [hx + 11, hy - 0.4], [hx + 10, hy + 4], [hx + 7, hy + 6.4], [hx + 4, hy + 6]]), '#fff1d2');
    return S.finish();
  }
  (G.creatures = G.creatures || {}).boar = boar;
})();
