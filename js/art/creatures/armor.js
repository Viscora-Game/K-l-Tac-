// Boş zırh: parçalarını ateş bir arada tutar, bacakları yoktur.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend, GOLD, weapon } = G.pix, flat = { flat: true, line: false }, in_ = { line: false }, INKY = '#1c1322';
  function armor(pose, [steel, dark, fire, core]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 20 + lean * 0.8, y = b * 1.4 - 1, w = pose === 'idle1' ? 2 : st, up = wind || cast, lite = blend(steel, '#ffffff', 0.12);
    // gövdenin altındaki ateş
    S.put(S.poly([[X - 7, 31 + y], [X + 8, 31 + y], [X + 7 - w * 0.4, 38 + y], [X + 4 - w, 43 + y], [X + 2 - w * 0.4, 39 + y], [X - 2 - w, 46 + y * 0.5], [X - 4 - w * 0.3, 39 + y], [X - 8 - w, 41 + y]]), fire); S.put(S.poly([[X - 4, 31 + y], [X + 5, 31 + y], [X + 3 - w * 0.4, 37 + y], [X - 1 - w * 0.7, 41 + y], [X - 3 - w * 0.2, 36 + y]]), core, in_);
    // uzak eldiven
    const far = [X - 12 - st * 0.4, 30 + y - (up ? 3 : 0)]; S.put(S.seg(X - 9, 22 + y, ...far, 2.4), fire); S.put(S.or(S.el(...far, 3.6, 3.6), S.seg(far[0] - 1, far[1] - 5, far[0], far[1] - 2, 5.4)), dark);
    // etek plakaları, göğüs
    for (const [a, k] of [[-6, -1], [5, 1]]) S.put(S.poly([[X + a - 4, 29 + y], [X + a + 4, 29 + y], [X + a + 4 + k, 36 + y], [X + a + k, 38 + y], [X + a - 4 + k, 36 + y]]), dark);
    S.put(S.poly([[X - 9, 17 + y], [X + 9, 17 + y], [X + 10, 23 + y], [X + 6, 31 + y], [X - 6, 31 + y], [X - 10, 23 + y]]), steel); S.put(S.seg(X - 7, 30 + y, X + 7, 30 + y, 2.6), GOLD); S.dot(X + 1, 19 + y, blend(steel, '#ffffff', 0.5), 1, 9);
    S.put(S.or(S.seg(X + 5, 20 + y, X + 3, 23 + y, 1.4), S.seg(X + 3, 23 + y, X + 6, 27 + y, 1.4)), core, flat);
    S.put(S.el(X - 9, 20 + y, 4.8, 4), dark);
    // miğfer: gövdeye değmez, arada ateş var
    const hx = X + 2 + (atk ? 1 : 0), hy = 8 + y + (hurt ? 2 : up ? -1 : 0); S.put(S.poly([[hx - 5, hy + 5], [hx + 5, hy + 5], [X + 6, 18 + y], [X - 5, 18 + y]]), fire);
    S.put(S.poly([[hx - 2, hy - 6], [hx - 5, hy - 9], [hx - 11 - w * 0.4, hy - 7], [hx - 9, hy - 4], [hx - 13 - w * 0.6, hy], [hx - 8, hy], [hx - 5, hy - 1]]), fire);
    S.put(S.poly([[hx - 6, hy + 5], [hx - 6.6, hy - 3], [hx - 3, hy - 6.6], [hx + 4, hy - 6.6], [hx + 7.6, hy - 3], [hx + 8, hy + 4], [hx + 6, hy + 6.4], [hx - 4, hy + 6.4]]), lite); S.put(S.poly([[hx, hy - 1], [hx + 9, hy - 2], [hx + 9, hy + 1], [hx, hy + 1.6]]), INKY, flat); S.dot(hx + 2, hy - 1, core, 2, 2); S.dot(hx + 6, hy - 1, core, 2, 2); for (const k of [2, 4, 6]) S.dot(hx + k, hy + 3, INKY, 1, 2); S.put(S.seg(hx - 5, hy - 3.4, hx + 7, hy - 3.6, 1.6), GOLD, in_);
    // yakın kol: omuzluk, ateş kol, eldiven ve büyük kılıç
    const hand = atk ? [X + 17, 26] : up ? [X + 15, 13 + y] : [X + 15, 29 + y], el = atk ? [X + 13, 24] : up ? [X + 15, 21 + y] : [X + 13, 26 + y], deg = atk ? 34 : up ? -100 : -66;
    weapon(S, 'sword', ...hand, deg, { steel: '#8f9ab0', long: atk || up ? 0.8 : 1.05 }); S.put(S.or(S.seg(X + 9, 20 + y, ...el, 3), S.seg(...el, ...hand, 3)), fire); S.put(S.or(S.el(...hand, 3.8, 3.6), S.seg((el[0] + hand[0]) / 2, (el[1] + hand[1]) / 2, ...hand, 5)), steel); S.dot(hand[0] - 1, hand[1], INKY, 3, 1);
    S.put(S.cut(S.el(X + 10, 22 + y, 5.4, 5.4), S.box(0, 24 + y, 48, 20)), lite); S.put(S.seg(X + 6, 24 + y, X + 14, 24 + y, 1.8), GOLD); S.dot(X + 10, 20 + y, GOLD, 2, 2);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).armor = armor;
})();
