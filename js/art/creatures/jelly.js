// Yıldız denizanası: içinde takımyıldız taşıyan çan, dalgalanan kollar.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend } = G.pix, flat = { flat: true, line: false }, in_ = { line: false }, INKY = '#1c1322';
  function jelly(pose, [bell, dark, star, face]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 22 + lean * 0.8, up = wind || cast, y = b * 1.6 - (up ? 2 : 0), w = pose === 'idle1' ? 2.4 : pose === 'idle0' ? -1 : st, sq = b * 0.8 + (up ? -1.4 : atk ? 1 : 0), my = 24 + y;
    // kollar: vuruşta öne savrulur
    const arm = (x, len, k, c, t) => { const s = w * k, p = atk ? [[x + 1, my + 6], [x + 5, my + 10], [x + 11 + k, my + 7 + len * 0.18]] : up ? [[x - 2, my + 6], [x - 5, my + 11], [x - 3 + k, my + 15]] : [[x + s * 0.5, my + len * 0.35], [x - s * 0.7, my + len * 0.7], [x + s * 0.4, my + len]]; S.put(S.or(S.seg(x, my - 1, ...p[0], t), S.seg(...p[0], ...p[1], t * 0.8), S.seg(...p[1], ...p[2], t * 0.55)), c); S.put(S.el(...p[2], 1.5, 1.5), star); };
    arm(X - 7, 17, 1, dark, 3); arm(X + 1, 20, -1, dark, 3.2); arm(X + 8, 16, 1, dark, 3);
    arm(X - 11, 13, -1, bell, 2.6); arm(X - 3, 16, 1.2, bell, 3.2); arm(X + 5, 14, -1, bell, 3.2);
    // çan
    S.put(S.poly([[X - 14, my - 3], [X - 12, my + 2], [X - 9, my - 1], [X - 6, my + 3], [X - 2, my], [X + 2, my + 3], [X + 6, my], [X + 9, my + 3], [X + 12, my - 1], [X + 15, my - 3]]), dark);
    S.put(S.cut(S.el(X, my - 2, 15 + sq * 0.6, 17 - sq), S.box(0, my - 2, 48, 30)), bell);
    S.put(S.cut(S.el(X - 1, my - 2, 10.6, 12 - sq), S.box(0, my - 3, 48, 30)), blend(bell, '#ffffff', 0.18), in_);
    // takımyıldız
    const P = [[-9, -9], [-5, -14], [1, -12], [6, -15 + sq], [10, -9]]; S.put(S.or(...P.slice(1).map((p, i) => S.seg(X + P[i][0], my + P[i][1], X + p[0], my + p[1], 0.9))), blend(bell, star, 0.6), flat); for (const [a, c] of P) { S.dot(X + a - 1, my + c, star, 3, 1); S.dot(X + a, my + c - 1, star, 1, 3); }
    // yüz
    for (const a of [1, 8]) { if (hurt) S.dot(X + a - 1, my - 5, INKY, 4, 1); else { S.put(S.el(X + a, my - 6, 2.2, 2.8), INKY, flat); S.dot(X + a, my - 7, face, 1, 2); } } S.dot(X + 4, my - 3, INKY, 2, atk || cast ? 2 : 1);
    S.put(S.seg(X - 9, my - 13 + sq, X - 5, my - 16.4 + sq, 1.6), '#ffffff', flat);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).jelly = jelly;
})();
