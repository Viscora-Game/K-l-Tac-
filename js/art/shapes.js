// Ortam çizimlerinin ortak şekilleri. Hepsi r(x, y, w, h, renk) ile piksel ızgarasına basar; tarayıcı gerektirmez.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const hash = (x, y = 0) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
  const smooth = (t) => t * t * (3 - 2 * t);
  const n1 = (x, s) => { const i = Math.floor(x), t = smooth(x - i); return hash(i, s) * (1 - t) + hash(i + 1, s) * t; };
  const n2 = (x, y, s) => { const j = Math.floor(y), t = smooth(y - j); return n1(x, s + j * 7.3) * (1 - t) + n1(x, s + (j + 1) * 7.3) * t; };
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mixes = new Map();
  function mix(a, b, t) { const k = a + b + t; if (!mixes.has(k)) { const p = rgb(a), q = rgb(b); mixes.set(k, '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('')); } return mixes.get(k); }
  const dark = (c, t) => mix(c, '#140e20', t), light = (c, t) => mix(c, '#fff2cc', t);

  function disc(r, cx, cy, rad, c, cut) { for (let y = -rad; y <= rad; y++) { const w = Math.floor(Math.sqrt(rad * rad - y * y + rad * 0.6)); if (!cut) r(cx - w, cy + y, w * 2 + 1, 1, c); else for (let x = -w; x <= w; x++) if (!cut(x, y)) r(cx + x, cy + y, 1, 1, c); } }
  function oval(r, cx, cy, rx, ry, c) { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y / (ry + 0.4)) ** 2))); r(cx - w, cy + y, w * 2 + 1, 1, c); } }
  function skyFill(r, W, H, cs) {
    const n = cs.length;
    for (let y = 0; y < H; y++) {
      const t = (y / H) * n, i = Math.min(n - 1, Math.floor(t)), f = t - i;
      r(0, y, W, 1, cs[i]);
      if (i < n - 1 && f > 0.55) { const step = f > 0.8 ? 2 : 4; for (let x = (y * (step / 2 + 1)) % step; x < W; x += step) r(x, y, 1, 1, cs[i + 1]); }
    }
  }
  // Basamaklı sırt; ışık alan yüzü açık tonla vurgular
  function ridge(r, W, H, base, amp, freq, seed, c, o = {}) {
    let prev = null; const step = o.step || 2;
    for (let x = 0; x < W; x += step) {
      const v = o.peak ? 1 - Math.abs(((x * freq * 0.5 + hash(seed)) % 1) * 2 - 1) : n1(x * freq, seed), y = Math.round(base - amp * (v * 0.75 + n1(x * freq * 4, seed + 5) * 0.25));
      r(x, y, step, H - y, c);
      if (o.cap) r(x, y, step, Math.max(1, Math.round(o.cap * (0.6 + hash(x, seed) * 0.8) * Math.max(0, (base - y) / amp - 0.35))), o.capColor);
      if (prev !== null && y < prev) r(x, y, step, Math.min(3, prev - y + 1), o.edge || light(c, 0.12));
      prev = y;
    }
  }
  function tree(r, x, base, h, trunk, leaf) {
    const w = Math.max(2, Math.round(h / 12)); r(x - w, base - h, w * 2, h, trunk); r(x - w, base - h, 1, h, light(trunk, 0.12));
    for (let i = 0; i < 6; i++) { const a = hash(x, i), b = hash(x, i + 9); oval(r, Math.round(x + (a - 0.5) * h * 0.6), Math.round(base - h * (0.82 + b * 0.3)), Math.round(h * 0.2), Math.round(h * 0.11), i % 2 ? leaf : light(leaf, 0.08)); }
  }
  function pine(r, x, base, h, c, snow) {
    r(x, base - 3, 1, 3, dark(c, 0.4));
    for (let y = 0; y < h - 2; y++) { const seg = y % Math.max(4, Math.round(h / 3.4)), w = Math.max(0, Math.round((y / h) * h * 0.26 + seg * 0.45)); r(x - w, base - h + y, w * 2 + 1, 1, c); if (snow && seg < 2) r(x - w, base - h + y, w + 1, 1, snow); }
  }
  function dead(r, x, base, h, c) {
    const s = hash(x) > 0.5 ? 1 : -1; for (let y = 0; y < h; y++) r(Math.round(x + Math.sin(y * 0.11 + x) * 2), base - y, y < h * 0.4 ? 3 : 2, 1, c);
    for (let k = 0; k < 4; k++) { const y0 = base - Math.round(h * (0.45 + k * 0.15)), d = k % 2 ? s : -s, len = Math.round(h * (0.34 - k * 0.05)); for (let i = 0; i < len; i++) r(x + d * i, y0 - Math.round(i * 0.7), 1, 1 + (i < len / 2), c); }
  }
  function pillar(r, x, top, base, w, c, o = {}) {
    r(x, top, w, base - top, c); r(x, top, Math.max(1, Math.round(w / 6)), base - top, light(c, 0.14)); r(x + w - Math.max(1, Math.round(w / 5)), top, Math.max(1, Math.round(w / 5)), base - top, dark(c, 0.3));
    for (let i = 2; i < w - 2; i += 3) r(x + i, top + 3, 1, base - top - 6, dark(c, 0.16));
    if (!o.broken) { r(x - 2, top, w + 4, 3, light(c, 0.1)); r(x - 1, top + 3, w + 2, 2, c); } else for (let i = 0; i < w; i++) r(x + i, top - Math.round(hash(x, i) * 4), 1, 5, c);
    r(x - 2, base - 3, w + 4, 3, dark(c, 0.12));
  }
  function mushroom(r, x, base, h, cap, stem, glow) {
    const w = Math.round(h * 0.42); r(x - Math.max(1, Math.round(h / 12)), base - h, Math.max(2, Math.round(h / 6)), h, stem);
    for (let y = 0; y < h * 0.3; y++) { const k = Math.round(w * Math.sqrt(y / (h * 0.3))); r(x - k, Math.round(base - h - h * 0.14 + y), k * 2, 1, y < 2 ? light(cap, 0.25) : cap); }
    r(x - w, Math.round(base - h + h * 0.16), w * 2, 1, glow); for (let i = 0; i < 4; i++) r(Math.round(x - w * 0.7 + hash(x, i) * w * 1.4), Math.round(base - h + hash(x, i + 4) * h * 0.08), 2, 1, glow);
  }
  function crystal(r, x, base, h, c) { for (let y = 0; y < h; y++) { const w = Math.max(1, Math.round(Math.min(y * 0.5, h * 0.16))); r(x - w, base - h + y, w, 1, light(c, 0.35)); r(x, base - h + y, w, 1, c); } }
  function flame(r, x, y, on, c) { r(x - 1, y, 3, 3, c); r(x, y - 2 - on, 1, 3, c); r(x, y + 1, 1, 2, '#fff0b0'); }
  function glowSpot(r, x, y, rad, c) { for (let j = -rad; j <= rad; j++) for (let i = -rad; i <= rad; i++) if (i * i + j * j < rad * rad && (i + j) % 2 === 0) r(x + i, y + j, 1, 1, c); }
  function battlement(r, x, top, w, H, c) { r(x, top, w, H - top, c); for (let i = 0; i < w - 2; i += 6) r(x + i, top - 3, 3, 3, c); r(x, top, w, 1, light(c, 0.14)); for (let y = top + 5; y < H; y += 6) for (let i = (y % 12 < 6 ? 2 : 6); i < w - 3; i += 9) if (hash(x + i, y) > 0.55) r(x + i, y, 4, 1, dark(c, 0.2)); }
  function peak(r, x, y, w, h, c, cap) { for (let k = 0; k < h; k++) { const q = Math.round((w / 2) * k / h + hash(x, k) * 1.2); r(x - q, y - h + k, q, 1, k < h * 0.4 ? cap : light(c, 0.16)); r(x, y - h + k, q, 1, k < h * 0.28 ? mix(cap, c, 0.4) : c); } }
  G.shapes = { hash, smooth, n1, n2, rgb, mix, dark, light, disc, oval, skyFill, ridge, tree, pine, dead, pillar, mushroom, crystal, flame, glowSpot, battlement, peak };
})();
