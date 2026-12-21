// Örümcekler: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { INK, rgb, mix, pad, GOLD, phase } = G.pix;
  function spider(pose, [body, leg, mark, eye], queen) {
    const S = pad(48), { b, st, lean, atk, wind } = phase(pose), X = 22 + lean * 0.6, y = 30 + b + (wind ? -2 : 0);
    for (const s of [1, 0]) for (let i = 0; i < 4; i++) { const f = [-19, -12, 12, 20][i] + (s ? 2 : 0) + ((i + s) % 2 ? st : -st) * 0.5, up = atk && i === 3 ? 9 : 0, kx = X + f * 0.72, ky = y - 11 + Math.abs(i - 1.5) * 2 - up; S.put(S.or(S.seg(X + 3 + f * 0.15, y, kx, ky, 2), S.seg(kx, ky, X + f, 45 - up * 1.6, 1.7)), s ? mix(rgb(leg), INK, 0.3).reduce((a, v) => a + v.toString(16).padStart(2, '0'), '#') : leg); }
    S.put(S.el(X - 7, y - 3, 10.4, 8.6), body); S.put(S.poly([[X - 9, y - 9], [X - 4, y - 9], [X - 7, y - 4], [X - 3, y + 1], [X - 11, y + 1], [X - 7, y - 4]]), mark, { line: false });
    S.put(S.el(X + 7, y + 1, 6.6, 5.6), body); S.put(S.or(S.seg(X + 11, y + 4, X + 14 + (atk ? 2 : 0), y + 8, 2), S.seg(X + 8, y + 5, X + 10, y + 9, 2)), '#efe3c8');
    for (const [dx, dy, s] of [[7, -2, 2], [11, -2, 2], [6, 1, 1], [9, 1, 1], [12, 1, 1]]) S.dot(X + dx, y + dy, eye, s, s);
    if (queen) S.put(S.poly([[X + 1, y - 4], [X, y - 11], [X + 4, y - 7], [X + 7, y - 13], [X + 9, y - 7], [X + 13, y - 10], [X + 12, y - 3]]), GOLD);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).spider = spider;
})();
