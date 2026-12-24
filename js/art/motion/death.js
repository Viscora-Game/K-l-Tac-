// Ölüm hareketleri: gövde tipine göre devrilme, dağılma, erime, ters dönme, düşme ya da sönme. Hepsi "darbe" pozunun şekillerinden üretilir.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { warp, raster } = G.tween, FLOOR = 46, rad = Math.PI / 180;
  const STYLE = { bone: 'crumble', golem: 'timber', mimic: 'crumble', slime: 'melt', shroom: 'timber', serpent: 'lie', spider: 'flip', crab: 'flip', scorpion: 'flip', bat: 'drop', eye: 'drop', wyrm: 'slump', spirit: 'fade', wraith: 'fade', wolf: 'lie', treant: 'timber', ogre: 'timber',
    crow: 'lie', boar: 'lie', toad: 'flip', skull: 'crumble', worm: 'melt', mammoth: 'lie', snail: 'lie', tortoise: 'lie', jelly: 'drop', armor: 'crumble' }; // kalanlar: fall
  const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const turn = (cx, cy, deg) => { const c = Math.cos(deg * rad), s = Math.sin(deg * rad); return (x, y) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };
  // Şekli ait olduğu parçayla birlikte gruplar: göz ve süsler altlarındaki parçadan ayrılmaz
  function groups(ops) { const list = []; for (const op of ops) { if (op.t === 'dot' || (op.t === 'put' && (op.o.line === false || op.o.flat))) (list[list.length - 1] || (list[0] = [])).push(op); else list.push([op]); } return list; }
  const points = (m) => (m.k ? points(m.k[0]) : m.t === 'seg' ? [[m.a[0], m.a[1]], [m.a[2], m.a[3]]] : m.t === 'el' ? [[m.a[0], m.a[1]]] : m.t === 'box' ? [[m.a[0] + m.a[2] / 2, m.a[1] + m.a[3] / 2]] : m.a.reduce((l, v, i) => (i % 2 ? l : [...l, [v, m.a[i + 1]]]), []));
  const center = (op) => { const p = op.t === 'put' ? points(op.m) : [[op.a[0], op.a[1]]]; return [0, 1].map((k) => p.reduce((v, q) => v + q[k], 0) / p.length); };

  // Dizler çözülür, gövde geriye devrilir, silah elden düşüp yanına yatar
  function fall(ops, q, timber) {
    const K = timber ? [[1, -6], [1, -16], [1, -34], [1, -62], [1, -92], [1, -84], [1, -90]] : [[0.86, -6], [0.55, -14], [0.4, -32], [0.5, -60], [0.8, -92], [0.92, -84], [1, -90]], [s, deg] = K[q], hip = 34;
    const slide = Math.sin(-deg * rad) * 19, lift = Math.sin(-deg * rad) * 16, rot = turn(21, FLOOR, deg), bend = (x, y) => [x, y > hip ? FLOOR - (FLOOR - y) * s : y + (FLOOR - hip) * (1 - s)], f = (x, y) => { const [a, b] = rot(...bend(x, y)); return [a + slide, b - lift]; };
    const drop = Math.min(1, q / 4) ** 2; let side = null;
    const body = ops.filter((op) => op.t !== 'weapon' || op.type === 'club').map((op) => warp(op, f, deg)), gun = ops.find((op) => op.t === 'weapon' && op.type !== 'club');
    const px = raster(body, { ground: true }); if (!gun) return px;
    const [hx, hy, a] = gun.a, flat = gun.type === 'bow' ? 80 : 4, end = [gun.type === 'staff' || gun.type === 'spear' ? 30 : 33, FLOOR - (gun.type === 'bow' ? 5 : gun.type === 'axe' ? 9 : 3)]; side = raster([{ ...gun, a: [hx + (end[0] - hx) * Math.min(1, q / 4), hy + (end[1] - hy) * drop, a + (flat - a) * Math.min(1, q / 4)] }]); // silah gövdenin önünde
    return { n: px.n, px: px.px.map((c, i) => side.px[i] || c) };
  }
  // Parçalar bağından çözülür, her biri kendi yoluyla yere yığılır
  function crumble(ops, q) {
    const t = (q + 1) / 6, out = [];
    groups(ops.filter((op) => op.hex !== '#3a3040')).forEach((group, i) => { // iskeletin göğüs boşluğu kemikler dağılınca kalmaz
      const [cx, cy] = center(group[0]), high = (FLOOR - cy) / 46, k = Math.max(0, Math.min(1, (t - high * 0.18) / 0.72)), gone = k * k, to = FLOOR - 3 - rnd(i, 1) * 7 * (1 - high * 0.5), dx = (Math.max(9, Math.min(35, cx + (rnd(i, 2) - 0.5) * 34)) - cx) * k, dy = Math.max(0, to - cy) * gone - (k >= 1 ? 0 : Math.sin(k * Math.PI) * 2.5);
      const gun = group[0].t === 'weapon', deg = gun ? (4 - group[0].a[2]) * k : (rnd(i, 3) - 0.5) * 170 * k, r = turn(cx, cy, deg); for (const op of group) out.push(warp(op, (x, y) => { const [a, b] = r(x, y); return [a + dx, b + dy]; }, deg));
    });
    return raster(out, { ground: q > 3 });
  }
  // Tabana doğru çöküp yayılır. low: son yükseklik
  function squash(ops, q, list, wide) { const s = list[q], f = (x, y) => [22 + (x - 22) * (1 + (1 - s) * wide), FLOOR - (FLOOR - y) * s]; return raster(ops.filter((op) => op.t !== 'dot' || s > 0.4).map((op) => warp(op, f, 0, Math.max(0.6, s))), { ground: true }); }
  const lift = ({ n, px }, up) => { const d = Math.round(up * G.tween.size()); return d ? { n, px: px.map((_, i) => px[i + d * n] || null) } : { n, px }; };
  // Zıplayıp sırtüstü düşer, bacaklar havada kalır
  function flip(ops, q) { const [deg, up] = [[-14, 2], [-50, 5], [-105, 5], [-155, 4], [-186, 0], [-176, 1], [-180, 0]][q], f = turn(22, 32, deg), out = raster(ops.map((op) => warp(op, f, deg)), { ground: true }); return lift(out, up); }
  // Uçanlar: kanadı bırakır, yere çakılır
  function drop(ops, q) {
    const [deg, s, up] = [[-10, 1, 1], [-24, 1, 0.8], [-34, 1, 0.45], [-38, 0.9, 0.12], [-30, 0.66, 0], [-26, 0.74, 0], [-26, 0.7, 0]][q], r = turn(23, 26, deg), out = raster(ops.map((op) => warp(op, (x, y) => { const [a, b] = r(x, y); return [23 + (a - 23) * (2 - s) ** 0.5, 26 + (b - 26) * s]; }, deg)), { ground: true });
    return lift(out, 6 * up);
  }
  // Ejder: boyun öne yığılır, baş yere serilir, kanatlar çöker. Parçalar yerlerine göre ayrılır: baş, boyun, kanat, gövde
  function slump(ops, q) {
    const a = [-10, 12, 52, 108, 158, 145, 150][q], s = [1, 0.95, 0.86, 0.78, 0.7, 0.74, 0.72][q], w = [1.06, 1.1, 0.92, 0.62, 0.42, 0.47, 0.45][q], shift = 14 * (1 - s), sink = (y) => FLOOR - (FLOOR - y) * s, legs = ops.reduce((v, op, i) => (center(op)[1] > 35 ? i : v), 0);
    // Boyun (22,32) → (31,14) hattı bir yay gibi bükülür: t boyun boyunca yer, açı t ile artar
    const [bx, by, dx, dy] = [22, 32, 9, -18], arc = (t) => { let x = bx, y = by; for (let i = 0; i < 12; i++) { const [u, v] = turn(0, 0, a * t * (i + 0.5) / 12)(dx * t / 12, dy * t / 12); x += u; y += v; } return [x, y + shift]; };
    const neck = (x, y) => { const t = Math.max(0, Math.min(1, (by - y) / -dy)), [cx, cy] = arc(t), [u, v] = turn(0, 0, a * t)(x - bx - dx * t, y - by - dy * t); return [cx + u, cy + v]; }, [ex, ey] = arc(1), nod = turn(31, 14, a * 0.12);
    return raster(ops.map((op, i) => {
      const [cx, cy] = center(op), head = i > legs && cx > 21.5, up = !head && cx > 21.5 && cy < 32;
      return warp(op, (x, y) => { if (head) { const [u, v] = nod(x, y); return [u + ex - 31, v + ey - 14]; } return up ? neck(x, y) : cy < 29 && cx < 24 ? [x, sink(28 - (28 - y) * w)] : [22 + (x - 22) * (2 - s) ** 0.4, sink(y)]; }, head ? a * 0.12 : 0);
    }), { ground: true });
  }
  // Bedensizler: parçalar büzüşerek yukarı savrulur
  function fade(ops, q) {
    const t = (q + 1) / 7, out = [];
    groups(ops).forEach((group, i) => { const [cx, cy] = center(group[0]), k = Math.max(0, t * 1.35 - rnd(i, 4) * 0.35), s = 1 - k * 0.96, dx = (rnd(i, 5) - 0.5) * 22 * k, dy = -k * k * (6 + rnd(i, 6) * 14); if (s > 0.12) for (const op of group) if (op.t !== 'dot' || s > 0.6) out.push(warp(op, (x, y) => [cx + (x - cx) * s + dx, cy + (y - cy) * s + dy], 0, s)); });
    return raster(out);
  }
  const PLAY = {
    slump, fall: (o, q) => fall(o, q), timber: (o, q) => fall(o, q, true), crumble, flip, drop, fade,
    melt: (o, q) => squash(o, q, [0.9, 1.04, 0.74, 0.5, 0.32, 0.24, 0.2], 0.5), lie: (o, q) => squash(o, q, [0.94, 0.82, 0.64, 0.48, 0.4, 0.44, 0.42], 0.22),
  };
  G.death = { COUNT: 7, style: (body) => STYLE[body] || 'fall', play: (ops, body, q) => PLAY[STYLE[body] || 'fall'](ops, q) };
})();
