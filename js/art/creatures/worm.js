// Kum solucanı: kumdan fışkıran boğumlu gövde, halka halka dişli yuvarlak ağız.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, blend, BONE } = G.pix, flat = { flat: true, line: false }, INKY = '#1c1322';
  function worm(pose, [hide, dark, sand, gum]) {
    const S = pad(48), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = 17, up = wind || cast, y = b + (hurt ? 2 : 0), sx = st * 0.6;
    const P = atk ? [[X - 4, 44], [X - 5, 34], [X - 2, 25], [X + 5, 20], [X + 13, 21]] : up ? [[X - 3, 44], [X - 5, 35], [X - 6, 26], [X - 3, 17], [X + 4, 11]] : [[X - 3, 44], [X - 4, 36 + y * 0.5], [X - 3 + sx * 0.5, 27 + y], [X + 1 + sx, 19 + y], [X + 8 + sx, 14 + y]];
    const deg = atk ? 28 : up ? -34 : 4, c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), H = P[4], at = (u, v) => [H[0] + u * c - v * s, H[1] + u * s + v * c];
    // kuyruk ucu ayrı bir yerden çıkar
    S.put(S.or(S.seg(X + 19, 46, X + 20 + sx * 0.4, 40, 5), S.seg(X + 20 + sx * 0.4, 40, X + 23 + sx, 36 + y, 2.6)), dark);
    S.put(S.el(X - 1, 45, 15, 4), blend(sand, INKY, 0.2));
    for (let i = 0; i < 4; i++) for (const k of [0, 0.5]) { const p = P[i], q = P[i + 1], x = p[0] + (q[0] - p[0]) * k, z = p[1] + (q[1] - p[1]) * k, j = i + k; S.put(S.el(x, z, 8.6 - j * 0.35, 6.2 - j * 0.1), k ? dark : hide); }
    for (let i = 1; i < 4; i++) { const p = P[i]; S.put(S.poly([[p[0] - 6, p[1] + 1], [p[0] - 12, p[1] - 3], [p[0] - 7, p[1] - 4]]), BONE); }
    // baş ve ağız halkaları
    S.put(S.or(S.el(...H, 8.6, 8.6), S.poly([at(0, -8.6), at(6, -10), at(7, 0), at(6, 10), at(0, 8.6)])), hide);
    const ring = (r, k) => S.poly(Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return at(6 + Math.cos(a) * r * 0.5, Math.sin(a) * r * k); }));
    S.put(ring(10, 1), blend(gum, '#ffffff', 0.2)); S.put(ring(7.4, 1), '#4a1626', flat); S.put(ring(3.6, 1), '#170a14', flat);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2, e = (r, t) => at(6 + Math.cos(a + t) * r * 0.5, Math.sin(a + t) * r); S.put(S.poly([e(8.6, -0.24), e(8.6, 0.24), e(4.4, 0)]), '#fff6dc', flat); }
    // kum yığını önde
    S.put(S.poly([[X - 17, 46], [X - 13, 42], [X - 8, 43], [X - 4, 40.6], [X + 2, 42.6], [X + 7, 41], [X + 13, 44], [X + 16, 46]]), sand); S.put(S.poly([[X + 14, 46], [X + 18, 43], [X + 23, 44], [X + 26, 46]]), sand); for (const [a, d] of [[-14, 36 + y], [11, 35 - y], [9, 38 + y]]) S.dot(X + a, d, sand, 2, 2);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).worm = worm;
})();
