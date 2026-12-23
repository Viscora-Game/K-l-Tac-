// Akrepler: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, GOLD, BONE } = G.pix, flat = { flat: true, line: false }, in_ = { line: false };
  function scorpion(pose, [shell, dark, glow], king) {
    const S = pad(48), { b, st, lean, atk, wind, cast } = phase(pose), X = 20 + lean * 0.4, y = b, raise = wind || cast ? -3 : 0;
    const sting = atk ? [X + 20, 22] : [X + 3, 9 + y + raise], mid = atk ? [X + 6, 8] : [X - 11, 13 + y + raise], root = [X - 13, 31 + y];
    for (const [i, x] of [-8, -3, 2, 7].entries()) { const o = (i % 2 ? st : -st) * 0.7; S.put(S.or(S.seg(X + x, 36, X + x - 3 + o, 31, 2.2), S.seg(X + x - 3 + o, 31, X + x - 6 + o, 44, 2)), dark); }
    // kuyruk: boğum boğum yükselir, vuruşta öne uzanır
    const P = []; for (let i = 0; i <= 6; i++) { const q = i / 6, k = 1 - q; P.push([k * k * root[0] + 2 * k * q * (mid[0] - 4) + q * q * sting[0], k * k * root[1] + 2 * k * q * (mid[1] - 4) + q * q * sting[1]]); }
    P.forEach(([x, yy], i) => S.put(S.el(x, yy, 4.4 - i * 0.35, 4 - i * 0.3), i % 2 ? dark : shell)); const [sx, sy] = P[6], a = atk ? 62 : 24, W = G.pix.limbs.hinge(S, [sx, sy], a), tip = (u, v) => [sx + Math.cos(a * Math.PI / 180) * u - Math.sin(a * Math.PI / 180) * v, sy + Math.sin(a * Math.PI / 180) * u + Math.cos(a * Math.PI / 180) * v]; S.put(S.el(sx, sy, 3.4, 3.4), glow); W.put(S.poly([tip(1.4, -2.8), tip(9, 0.6), tip(1.4, 2.8)]), BONE);
    for (const [x, r, h] of [[-11, 4.6, 4.2], [-6, 5.4, 5.4], [0, 5.8, 6.2]]) { S.put(S.el(X + x, 35 + y, r, h), shell); S.put(S.el(X + x, 35 + y + h - 1.6, r * 0.6, 1.2), dark, in_); } // üst üste binen kabuk halkaları
    G.pix.limbs.joint(S, [X + 5, 37 + y], [X + 12, 41 + y], [X + 16, 38 + y], 3, dark); S.put(S.cut(S.el(X + 18, 38 + y, 4.4, 3.4), S.poly([[X + 18, 37.6 + y], [X + 25, 35 + y], [X + 25, 40 + y]])), dark); S.put(S.el(X + 8, 34 + y, 6.4, 6), G.pix.blend(shell, '#ffffff', 0.1));
    // kıskaçlar
    const cx = X + (atk ? 19 : wind || cast ? 17 : 17), cy = (wind || cast ? 22 : 29) + y; G.pix.limbs.joint(S, [X + 7, 38 + y], [X + 16, 36 + y], [cx + 1, cy + 3], 3, dark, { ball: 0.9 }); S.put(S.cut(S.el(cx + 3, cy, 6.6, 5), S.poly([[cx + 3, cy - 0.6], [cx + 12, cy - 4], [cx + 12, cy + 2]])), shell); S.dot(cx + 5, cy - 3, BONE, 2, 1); S.dot(cx + 5, cy + 2, BONE, 2, 1);
    for (const x of [7, 11]) { S.dot(X + x, 32 + y, '#1c1322', 2, 3); S.dot(X + x, 32 + y, glow, 2, 1); } S.dot(X + 9, 37 + y, '#1c1322', 4, 1); S.dot(X + 10, 38 + y, BONE, 1, 2); S.dot(X + 12, 38 + y, BONE, 1, 2);
    if (king) { S.put(S.poly([[X + 3, 30 + y], [X + 2, 23 + y], [X + 6, 27 + y], [X + 9, 21 + y], [X + 12, 27 + y], [X + 16, 23 + y], [X + 15, 30 + y]]), GOLD); S.dot(X + 8, 27 + y, '#e0474c', 2, 2); for (const x of [-9, -3]) S.put(S.poly([[X + x - 2, 31 + y], [X + x, 24 + y], [X + x + 3, 30 + y]]), glow); }
    return S.finish();
  }
  (G.creatures = G.creatures || {}).scorpion = scorpion;
})();
