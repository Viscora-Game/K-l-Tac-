// Arka planların ortak araçları: yumuşak gökyüzü, ışık halesi, sis, bulut, kuş, duman. shapes.js'i genişletir.
(function () {
  const S = globalThis.G.shapes, { hash, mix } = S;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  // Yoğunluğu k (0-1) olan düzenli noktalama; geçişler bununla yumuşar
  const dot = (x, y, k) => BAYER[(y & 3) * 4 + (x & 3)] < k * 16;

  S.skyFill = function (r, W, H, cs) {
    const c = cs.flatMap((v, i) => (i ? [mix(cs[i - 1], v, 0.5), v] : [v])), n = c.length - 1;
    for (let y = 0; y < H; y++) { const t = (y / H) * n, i = Math.min(n - 1, Math.floor(t)), f = t - i; r(0, y, W, 1, c[i]); for (let x = 0; x < W; x++) if (dot(x, y, f)) r(x, y, 1, 1, c[i + 1]); }
  };
  // Saydamlığı basamaklı ışık: r'nin 6. değeri alfa; basamak araları noktalanır
  const step = (x, y, v) => (Math.floor(v * 7) + (dot(x, y, (v * 7) % 1) ? 1 : 0)) / 7;
  S.halo = function (r, cx, cy, R, c, k = 0.6) { for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.sqrt(x * x + y * y) / R; if (d >= 1) continue; const v = step(cx + x + 400, cy + y + 400, (1 - d) ** 1.6) * k; if (v > 0) r(cx + x, cy + y, 1, 1, c, v); } };
  // y0'dan y1'e koyulaşan sis; katmanların arasına konur
  S.haze = function (r, W, y0, y1, c, k = 0.7) { y0 = Math.round(y0); y1 = Math.round(y1); for (let y = y0; y < y1; y++) { const q = (y - y0) / (y1 - y0); for (let x = 0; x < W; x++) { const v = step(x, y, q) * k; if (v > 0) r(x, y, 1, 1, c, v); } } };
  S.cloud = function (r, x, y, w, seed, c, hi) {
    const n = Math.max(3, Math.round(w / 11)), s = w / n;
    for (let i = 0; i < w; i += 2) { let top = 1; for (let k = 0; k < n; k++) { const d = (i - (k + 0.5) * s) / (s * 1.1), R = Math.sin(((k + 0.5) / n) * Math.PI) * w * 0.17 * (0.55 + hash(seed, k) * 0.7) + 1; if (Math.abs(d) < 1) top = Math.max(top, R * Math.sqrt(1 - d * d)); } top = Math.round(top); r(x + i, y - top, 2, top, c); r(x + i, y - top, 2, 1, hi); }
  };
  S.bird = function (r, x, y, up, c) { const d = up ? -1 : 1; r(x, y, 2, 1, c); r(x - 2, y + d, 2, 1, c); r(x + 2, y + d, 2, 1, c); r(x - 4, y + d * 2, 2, 1, c); r(x + 4, y + d * 2, 2, 1, c); };
  // Yükselip dağılan duman; a(alfa) saydamlığı ayarlar
  S.smoke = function (r, a, x, y, h, w, time, c, seed = 0) { for (let i = 0; i < 9; i++) { const q = ((i + hash(i, seed)) / 9 + time * 0.07) % 1, R = Math.round(1 + q * w); a((1 - q) * 0.55); r(x + Math.sin(q * 5 + seed + i) * w * 0.4 + q * w - R, y - q * h - R, R * 2, R * 2, c); r(x + Math.sin(q * 5 + seed + i) * w * 0.4 + q * w - R + 1, y - q * h - R - 1, R * 2 - 2, 1, c); } a(1); };
  S.stars = function (r, W, H, n) { for (let i = 0; i < n; i++) r(Math.floor(hash(i, 1) * W), Math.floor(hash(i, 2) ** 1.4 * H), 1, 1, hash(i, 3) > 0.72 ? '#ffffff' : '#9a94c4'); };
  S.twinkle = function (r, W, H, n, time, c) { for (let i = 0; i < n; i++) { const v = Math.sin(time * (0.8 + hash(i, 43)) + i * 2.1); if (v < 0.55) continue; const x = Math.floor(hash(i, 41) * W), y = Math.floor(hash(i, 42) * H); r(x, y, 1, 1, c); if (v > 0.88) { r(x - 1, y, 3, 1, c); r(x, y - 1, 1, 3, c); } } };
  // Genişliği dolanan konum: soldan çıkar, sağdan yeniden girer
  S.drift = (time, speed, seed, W, pad = 60) => { const L = W + pad * 2, v = (hash(seed, 77) * L + time * speed) % L; return Math.round((v < 0 ? v + L : v) - pad); };
  S.hang = function (r, x, y, len, sway, c) { for (let i = 0; i < len; i++) r(x + Math.round(sway * (i / len) ** 2), y + i, 1, 1, c); };
  S.fringe = function (r, W, H, seed, h, c, tip) { for (let x = 0; x < W; x++) { const k = 1 + Math.round(S.n1(x / 11, seed) * h * 0.6 + hash(x, seed) * h * 0.5); r(x, H - k, 1, k, c); if (tip && hash(x, seed + 1) > 0.82) r(x, H - k, 1, 1, tip); } };
  S.dot = dot;
})();
