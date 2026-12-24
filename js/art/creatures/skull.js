// Yanan kafatası: havada süzülür, altında omurga boğumları sallanır.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend } = G.pix, flat = { flat: true, line: false }, in_ = { line: false }, INKY = '#1c1322';
  function skull(pose, [bone, flame, core, eye]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 23 + lean, y = b * 1.6 - 1, w = pose === 'idle1' ? 2 : st, open = atk ? 6 : wind || cast ? 4 : 1, big = wind || cast ? 2 : 0;
    // alev: geriye ve yukarı yalayan diller
    S.put(S.poly([[X + 4, 28 + y], [X - 4, 31 + y], [X - 11, 30 + y], [X - 17 - big, 33 + y - w * 0.5], [X - 15, 27 + y], [X - 19, 23 + y], [X - 22 - big, 15 + y + w * 0.5], [X - 17, 18 + y], [X - 17, 11 + y], [X - 13 - w * 0.4, 3 + y - big * 0.6], [X - 11, 8 + y], [X - 6, 6 + y], [X - 3 - w * 0.5, 0.5 + y], [X + 2, 6 + y], [X + 8, 8 + y], [X + 11, 14 + y]]), flame);
    S.put(S.poly([[X + 2, 27 + y], [X - 5, 28.6 + y], [X - 12, 27 + y], [X - 16, 22 + y], [X - 17 - big * 0.6, 19 + y], [X - 13.4, 20 + y], [X - 14, 13 + y], [X - 12 - w * 0.3, 8 + y], [X - 9, 12 + y], [X - 5, 9 + y], [X - 2 - w * 0.3, 5 + y], [X + 2, 9 + y], [X + 7, 11 + y]]), core, in_);
    // omurga
    [[-3, 33], [-5, 38], [-8, 42]].forEach(([a, c], i) => { const q = X + a - w * 0.4 * i - lean * 0.3 * i; S.put(S.or(S.el(q, c + y, 3.4 - i * 0.6, 2), S.seg(q - 3 + i * 0.6, c - 1 + y, q - 5 + i, c - 2 + y, 1.4)), blend(bone, INKY, 0.16)); });
    // alt çene, sonra kafatası
    S.put(S.poly([[X - 5, 25 + y], [X - 3, 30 + y + open], [X + 3, 33 + y + open], [X + 10, 32 + y + open], [X + 11, 28 + y + open], [X + 3, 28 + y + open], [X, 25 + y]]), blend(bone, INKY, 0.1)); S.put(S.poly([[X, 26 + y], [X + 10, 26 + y], [X + 10, 28 + y + open], [X + 3, 28 + y + open]]), INKY, flat); for (const k of [4, 7, 10]) S.dot(X + k - 1, 27 + y + open, '#fff6dc', 2, 2);
    S.put(S.or(S.el(X, 18 + y, 11, 9.6), S.poly([[X - 1, 20 + y], [X + 11, 20 + y], [X + 11, 27 + y], [X, 27 + y]])), bone);
    for (const k of [2, 5, 8]) S.dot(X + k, 26 + y, INKY, 1, 2);
    S.put(S.el(X + 1, 19 + y, 3.4, 3.4), INKY, flat); S.put(S.el(X + 8.6, 19 + y, 2.4, 3.2), INKY, flat); S.put(S.poly([[X + 5, 25 + y], [X + 6.4, 22 + y], [X + 8, 25 + y]]), INKY, flat);
    if (!hurt) { S.dot(X, 18 + y, eye, 3, 3); S.dot(X + 1, 18 + y, '#ffffff'); S.dot(X + 8, 18 + y, eye, 2, 3); S.dot(X + 8, 18 + y, '#ffffff'); }
    S.put(S.poly([[X - 3, 13 + y], [X + 1, 15.4 + y], [X + 6, 19 + y], [X + 11, 15.4 + y], [X + 11, 13 + y]]), bone, in_); // çatık kaş
    S.put(S.or(S.seg(X - 4, 9.4 + y, X - 2, 13 + y, 1), S.seg(X - 2, 13 + y, X - 5, 16 + y, 1)), blend(bone, INKY, 0.55), flat); S.dot(X - 7, 21 + y, blend(bone, INKY, 0.35), 2, 2);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).skull = skull;
})();
