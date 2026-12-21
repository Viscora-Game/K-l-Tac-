// Oyunun tacı: gerçek bir halka gibi çizilir. Arkada koyu iç yüz ve arka dişler, önde bant, taşlar ve öne bakan dişler.
(function () {
  const G = globalThis.G, { oval, dot } = G.shapes, INK = '#170f1a';
  const GOLD = ['#4a2624', '#7a4326', '#ad6c2c', '#d99a3e', '#f6c862', '#ffe9a4']; // koyudan açığa
  const RUBY = ['#5a1428', '#b02a38', '#ff6a4a'], TEAL = ['#14484c', '#2f8f88', '#8ff0d4'];

  // R: halkanın yarıçapı (piksel), tilt: yana yatma (eğim). Dönen tuvalin tabanı: cx, base (ön bandın en alt noktası)
  function paint(R, tilt = 0) {
    const pad = Math.ceil(R * 0.25) + 3, W = R * 2 + pad * 2 + 1, H = Math.ceil(R * 1.56 + Math.abs(tilt) * R * 2) + 7, cx = R + pad, base = H - 3 - Math.ceil(Math.abs(tilt) * R), px = new Array(W * H).fill(null);
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y + (x - cx) * tilt); if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c; };
    const r = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(Math.round(x) + i, Math.round(y) + j, c); };
    const tone = (v, x, y) => { const q = Math.max(0, Math.min(0.999, v)) * (GOLD.length - 1), i = Math.floor(q); return GOLD[dot(x, y, R > 30 ? Math.round((q - i) * 4) / 4 : Math.round(q - i)) ? i + 1 : i]; };
    const lit = (a) => 0.2 + 0.52 * Math.max(0, Math.cos(a + 0.55)); // ışık sol önden gelir
    const k = R * 0.2, band = Math.max(4, Math.round(R * 0.34)), rim = Math.max(1, Math.round(R * 0.05)), rad = Math.PI / 180;
    const front = (u) => base - k + k * Math.sqrt(Math.max(0, 1 - u * u)), back = (u) => base - k - k * Math.sqrt(Math.max(0, 1 - u * u)); // alt kenarın ön ve arka yayı

    // Diş: tabanı halkanın üstünde a±18 derece, ucu dışa açılır; sol yüzü aydınlık, sağ yüzü gölgeli
    function spike(deg, h, rear) {
      const at = (d) => Math.sin(d * rad), y0 = rear ? back : front, xl = R * at(deg - 18), xr = R * at(deg + 18), xm = R * at(deg), tip = R * 1.13 * at(deg), top = y0(at(deg)) - band - h, light = rear ? 0.06 : lit(deg * rad), n = Math.round(h);
      const yl = y0(at(deg - 18)) - band, yr = y0(at(deg + 18)) - band, ym = y0(at(deg)) - band;
      for (let i = 0; i <= n + Math.ceil(k); i++) {
        const y = top + i, t = Math.min(1, i / n), e = t ** 1.22, mid = tip + (xm - tip) * t;
        for (let x = Math.round(tip + (xl - tip) * e); x <= Math.round(tip + (xr - tip) * e); x++) {
          const q = x <= mid ? (mid - x) / Math.max(1, mid - xl) : (x - mid) / Math.max(1, xr - mid), foot = ym + ((x <= mid ? yl : yr) - ym) * q; if (y > foot + 1) continue;
          set(cx + x, y, tone(light + (rear ? 0 : x < mid - 0.5 ? 0.2 : x > mid + 0.5 ? -0.12 : 0.32) - t * 0.06, cx + x, Math.round(y)));
        }
      }
      const s = R * 0.07; if (s >= 1.4) { const q = Math.round(s); oval(r, Math.round(cx + tip), Math.round(top), q, q, rear ? GOLD[1] : GOLD[3]); if (!rear) { r(cx + tip - q + 1, top - q + 1, q, q, GOLD[5]); r(cx + tip, top + q - 1, q, 1, GOLD[1]); } } else set(cx + tip, top, rear ? GOLD[2] : GOLD[5]);
    }

    // iç yüz: arka bandın görünen kısmı
    for (let x = -R; x <= R; x++) { const u = x / R; for (let y = Math.round(back(u) - band); y <= Math.round(front(u) - band); y++) set(cx + x, y, y <= back(u) - band + rim ? GOLD[2] : dot(cx + x, y, 0.35 + u * 0.3) ? '#5a3026' : '#3a1c22'); }
    for (const d of [-54, 54, -18, 18]) spike(d, R * 0.6, true);
    for (const [d, h] of [[-72, 0.8], [72, 0.8], [-36, 0.7], [36, 0.7], [0, 1.05]]) spike(d, R * h, false);

    // ön bant: üstte ve altta kabartma kenar, ortada oyma çizgisi
    for (let x = -R; x <= R; x++) {
      const u = x / R, a = Math.asin(Math.max(-1, Math.min(1, u))), y1 = Math.round(front(u)), y0 = y1 - band, v = lit(a);
      for (let y = y0; y <= y1; y++) { const q = y - y0, w = y1 - y, d = q < rim ? 0.32 : q < rim * 2 ? -0.16 : w < rim ? -0.2 : w < rim * 2 ? 0.2 : 0; set(cx + x, y, tone(v + d, cx + x, y)); }
    }
    // taşlar: ortada büyük yakut, yanlarda turkuaz ve küçük yakut; kenara doğru daralır
    const gems = [];
    for (const [d, size, C] of [[-66, 0.075, RUBY], [66, 0.075, RUBY], [-36, 0.09, TEAL], [36, 0.09, TEAL], [0, 0.13, RUBY]]) {
      const u = Math.sin(d * rad), x = Math.round(cx + u * R), y = Math.round(front(u) - band / 2), s = Math.max(1, Math.round(R * size)), sx = Math.max(1, Math.round(s * Math.cos(d * rad * 0.9)));
      if (R > 30) { oval(r, x, y, sx + 2, s + 2, INK); oval(r, x, y, sx + 1, s + 1, GOLD[4]); }
      oval(r, x, y, sx, s, C[0]); oval(r, x - (s > 2 ? 1 : 0), y - (s > 2 ? 1 : 0), Math.max(0, sx - 1), Math.max(0, s - 1), C[1]); r(x - Math.ceil(sx / 2), y - Math.ceil(s / 2), Math.max(1, Math.round(sx / 2)), Math.max(1, Math.round(s / 2)), C[2]); if (s > 2) set(x - Math.ceil(sx / 2), y - Math.ceil(s / 2), '#ffffff');
      gems.push([x, y]);
    }
    if (R > 30) for (const d of [-51, -24, -15, 15, 24, 51]) { const u = Math.sin(d * rad), x = Math.round(cx + u * R), y = Math.round(front(u) - band / 2); for (const [a, b] of [[0, -2], [-1, 0], [1, 0], [0, 2]]) set(x + a, y + b, GOLD[1]); set(x, y, GOLD[5]); }

    const out = px.slice(), f = (x, y) => x >= 0 && y >= 0 && x < W && y < H && px[y * W + x]; // dış kontur
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!px[y * W + x] && (f(x - 1, y) || f(x + 1, y) || f(x, y - 1) || f(x, y + 1))) out[y * W + x] = INK;
    return { W, H, cx, base, gems, px: out };
  }
  G.crownPaint = paint; // tuvalsiz çizim: tools/export-art.js simgeyi bununla yazar
  // Tarayıcıda hazır tuval; { cv, cx, base, gems }
  G.crownArt = (R, tilt = 0) => G.sprites.memo(`crown:${R}:${tilt}`, () => { const a = paint(R, tilt); return { ...a, cv: G.sprites.make(a.W, a.H, (r) => a.px.forEach((c, i) => c && r(i % a.W, Math.floor(i / a.W), 1, 1, c))) }; });
})();
