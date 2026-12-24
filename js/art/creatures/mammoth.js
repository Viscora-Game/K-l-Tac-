// Mamut: omuzu yüksek, yünü yere sarkan dev; hortumu ve kıvrık dişleriyle süpürür.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend, BONE } = G.pix, in_ = { line: false }, INKY = '#1c1322';
  function mammoth(pose, [wool, dark, ice, eye]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 18 + lean * 0.7, y = b, up = wind || cast, hx = X + 12, hy = 20 + y + (atk ? 3 : up ? -2 : hurt ? 2 : 0);
    S.put(S.seg(X - 13, 24 + y, X - 16, 31 + y - st * 0.3, 2), dark);
    const leg = (x, o, c) => { S.put(S.seg(x, 34, x + o * 0.7, 42, 6.4), c); S.put(S.seg(x + o * 0.7 - 1.6, 44.4, x + o * 0.7 + 2, 44.4, 3), blend(c, '#ffffff', 0.12)); S.dot(x + o * 0.7 + 1, 45, BONE); S.dot(x + o * 0.7 + 3, 45, BONE); };
    leg(X - 5, -st, dark); leg(X + 9, st, dark);
    // gövde: sağrıdan omza yükselen kambur, altı saçaklı yün
    S.put(S.poly([[X - 14, 28 + y], [X - 12, 20 + y], [X - 5, 16 + y], [X, 9 + y], [X + 6, 9 + y], [X + 12, 15 + y], [X + 13, 33 + y], [X + 11, 38 + y], [X + 8, 35 + y], [X + 5, 40 + y], [X + 2, 36 + y], [X - 1, 40 + y], [X - 4, 36 + y], [X - 7, 40 + y], [X - 10, 36 + y], [X - 13, 38 + y]]), wool);
    leg(X - 9, st, blend(wool, dark, 0.35)); leg(X + 5, -st, blend(wool, dark, 0.35));
    S.put(S.poly([[X - 13, 27 + y], [X - 6, 24 + y], [X + 4, 26 + y], [X + 11, 24 + y], [X + 12, 33 + y], [X + 9, 38 + y], [X + 6, 33 + y], [X + 3, 38 + y], [X, 33 + y], [X - 3, 38 + y], [X - 6, 33 + y], [X - 9, 38 + y], [X - 13, 34 + y]]), wool, in_);
    for (const [a, c] of [[-9, 21], [-3, 17], [3, 14], [-6, 28], [1, 23]]) S.put(S.poly([[X + a, c + y], [X + a + 3, c + y], [X + a + 1, c + 4 + y]]), dark, in_);
    for (const [a, c, h] of [[-9, 19, 6], [-4, 16, 8]]) S.put(S.poly([[X + a - 2.4, c + y], [X + a - 1.6, c - h + y], [X + a + 2.6, c - 1 + y]]), ice);
    // uzak diş, hortum
    S.put(S.or(S.seg(hx + 5, hy + 8, hx + 9, hy + 13, 2.6), S.seg(hx + 9, hy + 13, hx + 13, hy + 11, 2)), blend(BONE, INKY, 0.2));
    const t = atk ? [[hx + 5, hy + 3], [hx + 10, hy + 6], [hx + 14, hy + 4], [hx + 16, hy + 1]] : up ? [[hx + 5, hy + 3], [hx + 10, hy + 3], [hx + 12, hy - 4], [hx + 9, hy - 9]] : [[hx + 5, hy + 3], [hx + 8, hy + 10], [hx + 8 - st * 0.3, hy + 17], [hx + 11 - st * 0.3, hy + 20]];
    S.put(S.or(S.seg(...t[0], ...t[1], 6), S.seg(...t[1], ...t[2], 4.6), S.seg(...t[2], ...t[3], 3.4)), blend(wool, '#ffffff', 0.04)); for (const [i, k] of [[0, 0.7], [1, 0.3], [1, 0.8]]) S.dot(t[i][0] + (t[i + 1][0] - t[i][0]) * k - 1, t[i][1] + (t[i + 1][1] - t[i][1]) * k, dark, 3, 1);
    // baş: yün tepeli alın, kulak, göz
    S.put(S.or(S.el(hx, hy, 7.8, 8), S.el(hx - 1, hy - 6, 5.4, 5)), blend(wool, '#ffffff', 0.12)); S.put(S.poly([[hx - 6, hy - 7], [hx - 2, hy - 12], [hx + 3, hy - 10], [hx + 6, hy - 5], [hx + 3, hy - 6], [hx + 2, hy - 3], [hx - 1, hy - 6], [hx - 3, hy - 3]]), dark, in_);
    if (hurt) S.dot(hx + 2, hy, INKY, 3, 1); else { S.dot(hx + 1, hy - 1, INKY, 4, 3); S.dot(hx + 2, hy - 1, eye, 2, 2); }
    S.put(S.poly([[hx - 5, hy - 3], [hx - 1, hy - 2], [hx - 1, hy + 5], [hx - 4, hy + 9], [hx - 8, hy + 5], [hx - 8, hy]]), blend(wool, dark, 0.3));
    S.put(S.or(S.seg(hx + 2, hy + 7, hx + 5, hy + 14, 3.4), S.seg(hx + 5, hy + 14, hx + 11, hy + 15, 2.8), S.seg(hx + 11, hy + 15, hx + 14, hy + 10, 1.8)), '#fff1d2');
    return S.finish();
  }
  (G.creatures = G.creatures || {}).mammoth = mammoth;
})();
