// Ara kare: çizimi şekil listesi olarak kaydeder, iki pozun şekillerini birbirine kaydırır ve sonucu yeniden pikselleştirir.
// Böylece ışık, gölge ve dış çizgi her ara karede baştan hesaplanır; döndürülmüş resim gibi bulanmaz.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, weapon } = G.pix;

  function recorder() {
    const ops = [], tree = (t, a) => ({ t, a });
    return {
      el: (cx, cy, rx, ry = rx) => tree('el', [cx, cy, rx, ry]), box: (...a) => tree('box', a), poly: (pts) => tree('poly', pts.flat()), seg: (...a) => tree('seg', a),
      or: (...k) => ({ t: 'or', k }), cut: (...k) => ({ t: 'cut', k }),
      put: (m, hex, o = {}) => { ops.push({ t: 'put', m, hex, o }); }, dot: (x, y, hex, w = 1, h = 1) => { ops.push({ t: 'dot', a: [x, y, w, h], hex }); },
      weapon: (type, hx, hy, deg, o) => { ops.push({ t: 'weapon', type, a: [hx, hy, deg], o }); }, finish: () => ({ ops }),
    };
  }
  // Asıl karenin (48) altına taşan şekiller orada görünmüyordu; geniş karede de görünmesin
  const under = { t: 'box', a: [-40, 48, 130, 60] }, trim = (op) => (op.t === 'put' ? { ...op, m: { t: 'cut', k: [op.m, under] } } : op);
  const record = (look, pose) => pad.record(recorder, () => G.art.character(look, pose)).ops.map(trim);

  const shape = (m) => (m.k ? `${m.t}(${m.k.map(shape)})` : m.t + (m.t === 'poly' ? m.a.length : ''));
  const sign = (op) => op.t + (op.t === 'put' ? op.hex + shape(op.m) + (op.o.flat ? 'f' : '') : op.t === 'dot' ? op.hex : op.type);
  const mixA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), mixM = (a, b, k) => (a.k ? { t: a.t, k: a.k.map((c, i) => mixM(c, b.k[i], k)) } : { t: a.t, a: mixA(a.a, b.a, k) });
  const spinner = (deg, x0, y0, x1, y1) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return (x, y) => [x1 + (x - x0) * c - (y - y0) * s, y1 + (x - x0) * s + (y - y0) * c]; };
  function mixOp(a, b, k) {
    if (a.t === 'put' && a.o.turn) { // silah: iki pozu da tutuş noktasına göre düz konuma getirip karıştır, sonra ara açıyla geri döndür
      const p = a.o.turn, q = b.o.turn, t = mixA(p, q, k), rest = (m, [x, y, deg]) => rigid(m, spinner(-deg, x, y, 0, 0));
      return { ...a, m: { t: 'cut', k: [rigid(mixM(rest(a.m.k[0], p), rest(b.m.k[0], q), k), spinner(t[2], 0, 0, t[0], t[1])), under] }, o: { ...a.o, turn: t } };
    }
    if (a.t === 'put') return { ...a, m: mixM(a.m, b.m, k) };
    if (a.t === 'dot') return { ...a, a: mixA(a.a, b.a, k) };
    const p = a.o.pull || 0, q = b.o.pull || 0; return { ...a, a: mixA(a.a, b.a, k), o: { ...b.o, pull: q < p ? q : p + (q - p) * Math.min(1, k) } }; // kiriş bırakılınca ok hemen gider
  }
  // Eşleşen şekiller kayar; yalnız bir pozda olanlar (açık ağız gibi) yakın pozdan gelir. k > 1: hedefi biraz aşar
  function mix(A, B, k) {
    const n = A.length, m = B.length, a = A.map(sign), b = B.map(sign), L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1)), out = [];
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    for (let i = 0, j = 0; i < n || j < m;) {
      if (i < n && j < m && a[i] === b[j]) out.push(mixOp(A[i++], B[j++], k));
      else if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) { if (k < 0.5) out.push(A[i]); i++; } else { if (k >= 0.5) out.push(B[j]); j++; }
    }
    return out;
  }

  // Şekilleri bir nokta dönüşümünden geçirir. f(x, y) → [x, y], deg: dönüşümün açısı, size: kalınlık çarpanı
  function warpM(m, f, size) {
    if (m.k) return { t: m.t, k: m.k.map((c) => warpM(c, f, size)) };
    const a = m.a, pts = (list) => ({ t: 'poly', a: list.flatMap(([x, y]) => f(x, y)) });
    if (m.t === 'seg') return { t: 'seg', a: [...f(a[0], a[1]), ...f(a[2], a[3]), a[4] * size] };
    if (m.t === 'el') return pts(Array.from({ length: 24 }, (_, i) => [a[0] + Math.cos(i * 0.2618) * a[2], a[1] + Math.sin(i * 0.2618) * a[3]]));
    if (m.t === 'box') return pts([[a[0], a[1]], [a[0] + a[2], a[1]], [a[0] + a[2], a[1] + a[3]], [a[0], a[1] + a[3]]]);
    return pts(a.reduce((l, v, i) => (i % 2 ? l : [...l, [v, a[i + 1]]]), []));
  }
  const rigid = (m, f) => (m.k ? { t: m.t, k: m.k.map((c) => rigid(c, f)) } : m.t === 'el' ? { t: 'el', a: [...f(m.a[0], m.a[1]), m.a[2], m.a[3]] } : warpM(m, f, 1)); // yalnız döndürür: daireler daire kalır
  function warp(op, f, deg = 0, size = 1) {
    if (op.t === 'put') return { ...op, m: warpM(op.m, f, size) };
    if (op.t === 'weapon') return { ...op, a: [...f(op.a[0], op.a[1]), op.a[2] + deg] };
    const [x, y, w, h] = op.a, side = Math.abs(Math.sin(deg * Math.PI / 180)) > 0.7, [cx, cy] = f(x + w / 2, y + h / 2), W = side ? h : w, H = side ? w : h; return { ...op, a: [cx - W / 2, cy - H / 2, W, H] };
  }
  // Şekilleri 72'lik kareye çizer (48'lik kare ortada, her yanda EDGE boşluk). under: karakterin arkasında kalan ek pikseller
  let N0 = 72, EDGE = 12, K = 1; // K: boss tuvalinde 2,5. Kule düşmanlarının kolu uzundur, boşlukları geniştir
  function raster(ops, o = {}) {
    const N = N0 * K, C = pad.canvas(N, K > 1), S = K > 1 ? pad.zoom(C, K) : C, build = (m) => (m.k && m.k[1] === under ? clipped(build(m.k[0])) : m.k ? S[m.t](...m.k.map(build)) : m.t === 'poly' ? S.poly(m.a.reduce((l, v, i) => (i % 2 ? l : [...l, [v + EDGE, m.a[i + 1] + EDGE]]), [])) : m.t === 'seg' ? S.seg(m.a[0] + EDGE, m.a[1] + EDGE, m.a[2] + EDGE, m.a[3] + EDGE, m.a[4]) : S[m.t](m.a[0] + EDGE, m.a[1] + EDGE, m.a[2], m.a[3]));
    const clipped = (m) => (m.b[3] < (48 + EDGE) * K ? m : S.cut(m, S.box(under.a[0] + EDGE, under.a[1] + EDGE, under.a[2], under.a[3])));
    C.free.on = true;
    for (const op of ops) {
      C.free(); if (op.t === 'put') S.put(build(op.m), op.hex, op.o);
      else if (op.t === 'dot') S.dot(op.a[0] + EDGE, op.a[1] + EDGE, op.hex, ...(K > 1 ? [op.a[2], op.a[3]] : [Math.max(1, Math.round(op.a[2])), Math.max(1, Math.round(op.a[3]))]));
      else weapon(S, op.type, op.a[0] + EDGE, op.a[1] + EDGE, op.a[2], op.o);
    }
    C.free(); let { px } = C.finish();
    if (o.ground) { const low = Math.floor(px.reduce((v, c, i) => (c ? i : v), 0) / N), d = Math.round((46 + EDGE) * K) - low; if (d) px = px.map((_, i) => px[i - d * N] || null); } // en alt piksel yere değer
    for (const [x, y, hex] of o.under || []) { const X = Math.round((x + EDGE) * K), Y = Math.round((y + EDGE) * K), w = Math.ceil(K); for (let j = Y; j < Y + w; j++) for (let i = X; i < X + w; i++) if (i >= 0 && i < N && j >= 0 && j < N && !px[j * N + i]) px[j * N + i] = G.pix.rgb(hex); }
    return { n: N, px };
  }
  G.tween = { scale: (k, wide) => { K = k; EDGE = wide || 12; N0 = 48 + EDGE * 2; }, size: () => K, record, mix, warp, raster };
})();
