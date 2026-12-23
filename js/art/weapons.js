// Eldeki silahların çizimi.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { STEEL, WOOD, GOLD, LEATHER, BONE } = G.pix;
  // Silah: (hx, hy) el konumu, deg yön (−90 yukarı). a = namlu boyunca, p = ona dik
  function weapon(S, type, hx, hy, deg, o = {}) {
    if (S.weapon) return S.weapon(type, hx, hy, deg, o); // kayıt: ara karede bütün hâlinde döner
    const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), P = (a, p) => [hx + a * c - p * s, hy + a * s + p * c];
    const poly = (...pts) => S.poly(pts.map(([a, p]) => P(a, p))), seg = (a, b, w, p = 0) => S.seg(...P(a, p), ...P(b, p), w), ball = (a, p, q) => S.el(...P(a, p), q);
    const steel = o.steel || STEEL, k = o.long || 1;
    if (type === 'sword') {
      S.put(seg(-4, 2, 2), LEATHER); S.put(ball(-4.5, 0, 1.5), GOLD);
      S.put(poly([3, -2 * k], [17 * k, -1.8 * k], [21 * k, 0], [17 * k, 1.8 * k], [3, 2 * k]), steel); S.put(seg(5, 15 * k, 0.9), '#eef4fa', { flat: true, line: false });
      S.put(poly([1.6, -4.5], [3.8, -4.5], [3.8, 4.5], [1.6, 4.5]), GOLD);
    }
    if (type === 'dagger') { S.put(seg(-3, 2, 2), LEATHER); S.put(poly([2, -1.7], [9, -1.5], [12, 0], [9, 1.6], [2, 1.7]), steel); S.put(poly([1, -3], [2.7, -3], [2.7, 3], [1, 3]), GOLD); }
    if (type === 'axe') {
      S.put(seg(-5.4, 17, 2.2), WOOD);
      S.put(poly([8, 1], [6, 6], [6.5, 9], [12, 10], [17.5, 9], [18, 6], [15.5, 1]), steel); S.put(poly([10, -1], [9, -4], [14, -4], [13.5, -1]), steel);
      S.put(seg(8, 15.5, 1.1, 8.6), '#f0f5fa', { flat: true, line: false });
    }
    if (type === 'mace') { S.put(seg(-5, 11, 2.2), WOOD); for (const [a, p] of [[19.4, 0], [14, 5.4], [14, -5.4]]) S.put(ball(a, p, 1.5), steel); S.put(ball(14, 0, 4.6), steel); S.put(seg(9, 10.4, 4), GOLD); }
    if (type === 'hammer') { S.put(seg(-4, 12, 2.2), WOOD); S.put(poly([9, -5], [15, -5], [15, 5], [9, 5]), steel); S.put(poly([9, 3.6], [15, 3.6], [15, 5], [9, 5]), '#e6eef6', { line: false }); }
    if (type === 'club') { S.put(poly([-6, -1.4], [6, -2], [15, -4.5], [20, -4], [21, 0], [20, 4], [15, 4.5], [6, 2], [-6, 1.4]), '#8f6239'); for (const [a, p] of [[13, -3], [17, 2.5], [18, -3], [12, 2]]) S.put(ball(a, p, 1.2), BONE); }
    if (type === 'staff') {
      S.put(seg(-(o.tail || 13), 14, 2.2), WOOD); S.put(S.or(seg(13, 18, 1.6, -3.4), seg(13, 18, 1.6, 3.4)), GOLD);
      S.put(ball(17.5, 0, 3.4), o.orb || '#f0843a'); S.put(ball(18, 0.6, 1.3), '#ffe9ae', { flat: true, line: false });
    }
    if (type === 'spear') { S.put(seg(-14, 13, 2), WOOD); S.put(poly([12, -2.6], [15, -2.8], [22, 0], [15, 2.8], [12, 2.6]), steel); S.put(seg(11, 12.6, 3), GOLD); }
    if (type === 'lute') { S.put(seg(-5, 7, 2.2), WOOD); S.put(poly([6, -1.4], [10.6, -3.6], [11.4, -1.2], [7.6, 1.6]), '#5a3524'); S.put(S.or(ball(-10.4, 0, 5.6), ball(-5.4, 0, 3.8)), o.wood || '#d08a42', { skin: true }); S.put(ball(-7.4, 0, 1.5), '#4a2a20', { flat: true, line: false }); S.put(seg(-13.4, -12.8, 3.4), '#5a3524', { flat: true, line: false }); S.put(seg(-12, 7, 0.6), '#fff0c4', { flat: true, line: false }); } // el sapta, gövdesi karna yaslı
    if (type === 'bow') { // yön: okun gittiği taraf
      const q0 = o.size || 1, pts = []; for (let i = -10; i <= 10; i++) pts.push([3.5 - (i / 10) ** 2 * 7 * q0, i * 1.35 * q0]);
      const pull = o.pull || 0, tx = 3.8 - 7 * q0, tipA = P(tx, -13 * q0), tipB = P(tx, 13 * q0), mid = P(tx - pull, 0);
      const thin = pull ? 1.4 : 1; S.put(S.or(S.seg(...tipA, ...mid, thin), S.seg(...mid, ...tipB, thin)), '#efe8d2', { flat: true, line: false });
      if (o.pull) { S.put(seg(-3 - pull, 9, 1.2), '#d8b483', { flat: true }); S.put(poly([8, -2], [12, 0], [8, 2]), STEEL); }
      S.put(S.or(...pts.slice(1).map((q, i) => S.seg(...P(...pts[i]), ...P(...q), 2.3))), o.wood || '#9a6236'); S.put(seg(2, 5, 4), LEATHER);
    }
  }
  G.pix.weapon = weapon;
})();
