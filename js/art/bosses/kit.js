// Boss çizimlerinin ortak parçaları. Bütün ölçüler 120'lik boss tuvaline göredir, ayak çizgisi 114.
(function () {
  const G = globalThis.G = globalThis.G || {}, { GOLD } = G.pix;
  const flat = { flat: true, line: false }, soft = { line: false };
  // Noktalardan geçen yumuşak eğri
  function curve(pts, n = 8) {
    const out = [], at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
    for (let j = 0; j <= n; j++) {
      const u = (j / n) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(u)), t = u - i, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)));
    }
    return out;
  }
  // Uçlara doğru incelen boru: boyun, kuyruk, kol. w0 → w1 kalınlık
  function tube(S, pts, w0, w1, n = 10) { const c = curve(pts, n); return S.or(...c.slice(1).map((q, i) => S.seg(...c[i], ...q, w0 + (w1 - w0) * (i + 0.5) / n))); }
  // Boru sırtındaki dikenler. side: 1 sağ, -1 sol
  function spikes(S, pts, hex, o = {}) {
    const n = o.n || 6, c = curve(pts, n * 2);
    for (let i = 1; i < n * 2; i += 2) {
      const [x0, y0] = c[i - 1], [x1, y1] = c[i + 1], l = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / l, uy = (y1 - y0) / l, nx = uy * (o.side || 1), ny = -ux * (o.side || 1), q = i / (n * 2);
      const w = o.w0 + (o.w1 - o.w0) * q, h = (o.h || 6) * (1 - q * 0.45), [x, y] = c[i], r = h * 0.42;
      S.put(S.poly([[x + nx * w - ux * r, y + ny * w - uy * r], [x + nx * (w + h) - ux * h * 0.35, y + ny * (w + h) - uy * h * 0.35], [x + nx * w + ux * r, y + ny * w + uy * r]]), hex);
    }
  }
  // Karın plakaları: borunun ön yüzünde enine bantlar
  function plates(S, pts, hex, o) {
    const n = o.n || 9, c = curve(pts, n), s = o.side || 1;
    for (let i = 1; i < n; i++) { const [x0, y0] = c[i - 1], [x1, y1] = c[i + 1] || c[i], l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, w = o.w0 + (o.w1 - o.w0) * i / n, [x, y] = c[i]; S.put(S.seg(x + nx * w * 0.25 * s, y + ny * w * 0.25 * s, x + nx * w * 0.86 * s, y + ny * w * 0.86 * s, o.h || 4.6), hex, soft); }
  }
  function crown(S, x, y, w, h, o = {}) {
    const n = o.n || 5, pts = [[x - w / 2, y]];
    for (let i = 0; i < n; i++) { const a = x - w / 2 + (w * i) / (n - 1), up = h * (i === (n - 1) / 2 ? 1.25 : i % 2 ? 0.8 : 1); pts.push([a + (i - (n - 1) / 2) * 0.9, y - up]); if (i < n - 1) pts.push([a + w / (n - 1) / 2, y - h * 0.42]); }
    pts.push([x + w / 2, y]); S.put(S.poly(pts), o.hex || GOLD); S.put(S.seg(x - w / 2, y, x + w / 2, y, 3.4), o.hex || GOLD);
    for (let i = 0; i < 3; i++) S.put(S.el(x + (i - 1) * w * 0.32, y - 0.4, 1.5, 1.7), i === 1 ? o.gem || '#e0474c' : o.gem2 || '#5fd4ff', soft);
    for (let i = 0; i < n; i++) { const [a, b] = pts[1 + i * 2]; S.put(S.el(a, b, 1.5), o.gem || '#e0474c'); }
  }
  const claw = (S, x, y, n = 3, d = 1, len = 5) => { for (let i = 0; i < n; i++) S.put(S.poly([[x + d * i * 4.4 - 1.8, y - 2.6], [x + d * (i * 4.4 + len * 0.7), y + 1.4], [x + d * i * 4.4 - 1.8, y + 1.4]]), '#f3e8cf'); };
  // Parlayan göz: karanlık çukur, renkli bebek, beyaz kıvılcım
  function glare(S, x, y, hex, w = 6, h = 4) {
    S.put(S.poly([[x - w * 0.6, y - h * 0.1], [x + w * 0.5, y - h * 0.65], [x + w * 0.6, y + h * 0.45], [x - w * 0.2, y + h * 0.6]]), '#1a1020', flat);
    S.dot(Math.round(x - w * 0.1), Math.round(y - 1), hex, Math.max(2, Math.round(w * 0.45)), 2); S.dot(Math.round(x + w * 0.15), Math.round(y - 1), '#ffffff');
  }
  // Eldeki silah: parçaları tutuş noktası (f) ve açıyla (a) işaretler; ara karede uçları düz çizgide kaymaz, silah boyunu koruyarak döner
  const spin = (S, f, a) => ({ ...S, put: (m, hex, o) => S.put(m, hex, { ...o, turn: [f[0] / G.pix.pad.K, f[1] / G.pix.pad.K, a * 180 / Math.PI] }) });
  G.bossKit = { spin, curve, tube, spikes, plates, crown, claw, glare, flat, soft }; G.regalia = {};
})();
