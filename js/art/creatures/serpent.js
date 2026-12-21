// Yılanlar: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, GOLD, BONE } = G.pix, flat = { flat: true, line: false }, in_ = { line: false };
  // heads: 1 ya da 3 (hidra)
  function serpent(pose, [scale, belly, eye], heads = 1) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 18 + lean * 0.3, y = b;
    S.put(S.or(S.seg(X - 8, 41, X - 15, 38, 4), S.seg(X - 15, 38, X - 15 + st * 0.5, 31, 2.4)), scale);
    S.put(S.el(X, 41, 13, 4.6), scale); S.put(S.el(X + 1, 36 + y * 0.5, 10.5, 4.6), scale); for (let i = -3; i <= 3; i++) S.dot(X + i * 3.4, 43, belly, 2, 1); for (let i = -2; i <= 2; i++) S.dot(X + 1 + i * 3.6, 38 + y * 0.5, belly, 2, 1);
    const neck = (dx, top, reach, k) => {
      const hx = X + dx + reach + (atk ? 9 : wind ? -3 : 0), hy = top + y + (atk ? 8 : wind || cast ? -2 : hurt ? 2 : 0) + (k % 2 ? -b : 0), mx = X + dx * 0.4 - 1, my = 27 + y;
      S.put(S.or(S.seg(X + dx * 0.2, 35, mx, my, 7.4), S.seg(mx, my, hx - 4, hy + 3, 6)), scale); S.put(S.seg(mx + 2.4, my + 1, hx - 2, hy + 5, 2.6), belly, in_); for (let i = 1; i < 4; i++) S.dot(X + dx * 0.2 + 2 + (mx - X - dx * 0.2) * i / 4, 35 - 2.4 * i, G.pix.blend(belly, '#101020', 0.35), 3, 1);
      S.put(S.poly([[hx - 8, hy + 6], [hx - 10, hy - 1], [hx - 5, hy - 6], [hx + 1, hy - 4], [hx - 1, hy + 7]]), G.pix.blend(scale, '#101020', 0.3)); // yaka
      if (atk || cast) { S.put(S.poly([[hx - 2, hy + 2], [hx + 8, hy + 6], [hx + 6, hy + 8], [hx - 3, hy + 6]]), scale); S.put(S.poly([[hx, hy + 1], [hx + 8, hy + 4], [hx, hy + 5]]), '#a63f4c', flat); }
      S.put(S.or(S.el(hx, hy, 5.4, 4.4), S.poly([[hx, hy - 4], [hx + 9, hy - 0.6], [hx + 9, hy + 2.6], [hx, hy + 4]])), scale); S.dot(hx + 1, hy - 2, '#1c1322', 4, 3); S.dot(hx + 2, hy - 2, eye, 2, 2); S.dot(hx + 7, hy, '#1c1322');
      S.dot(hx + 6, hy + 3, '#fff6dc', 1, 2); if (!atk && !cast) { S.dot(hx + 10, hy + 2, '#d8485c', 3, 1); S.dot(hx + 13, hy + 1, '#d8485c'); S.dot(hx + 13, hy + 3, '#d8485c'); }
    };
    if (heads === 3) { neck(-6, 11, 2, 1); neck(1, 7, 9, 2); neck(4, 21, 13, 3); } else neck(1, 14, 10, 0);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).serpent = serpent;
})();
