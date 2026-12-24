// Piksel tuvali: şekil birleştirme, ışık-gölge, dış çizgi ve ortak malzeme renkleri.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const INK = [22, 17, 32];
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const ramps = new Map();
  // Tek renkten ışık / ana / gölge / iç çizgi tonları üretir (gölgeler mora, ışıklar sarıya kayar)
  function ramp(hex) {
    if (!ramps.has(hex)) { const c = rgb(hex); ramps.set(hex, { hi: mix(c, [255, 244, 208], 0.34), base: c, lo: mix(c, [44, 26, 78], 0.36), deep: mix(c, [38, 22, 66], 0.54), mid: mix(c, [44, 26, 78], 0.16), top: mix(c, [255, 248, 224], 0.56), line: mix(c, [24, 14, 40], 0.68) }); }
    return ramps.get(hex);
  }

  // Ten: gölge griye değil sıcak kızıla döner; yeşil, mavi ve gri tenlerde kendi renginin koyusu
  const tans = new Map();
  function tan(hex) {
    if (!tans.has(hex)) { const c = rgb(hex), deep = c[0] > c[1] && c[1] > c[2] ? [142, 54, 50] : c.map((v) => v * 0.3); tans.set(hex, { hi: mix(c, [255, 244, 208], 0.28), base: c, lo: mix(c, deep, 0.32), mid: mix(c, deep, 0.13) }); }
    return tans.get(hex);
  }

  // Her maske kendi sınır kutusunu (m.b) taşır: yalnız o kutu taranır, boş pikseller gezilmez
  let recorder = null, giant = null; const store = new Map(); // store: boyuta göre boş maskeler
  const GIANT = 120; // boss tuvali: 48'lik ölçüyle çizilen her şey 2,5 kat ayrıntıyla basılır
  function pad(N) {
    if (!giant) return recorder ? recorder() : canvas(N);
    const { back, front, size = GIANT } = giant, base = recorder ? recorder() : canvas(size, true), f = (recorder ? 48 : size) / N, S = f === 1 ? base : zoom(base, f), done = base.finish;
    if (back) back(S); S.finish = () => { if (front) front(S); return done(); }; return S;
  }
  // Ölçüleri f katıyla çarpan tuval: aynı çizim kodu büyük tuvalde de çalışır
  function zoom(S, f) {
    const m = (a) => a.map((v) => v * f);
    return { el: (x, y, rx, ry = rx) => S.el(x * f, y * f, rx * f, ry * f), box: (...a) => S.box(...m(a)), poly: (pts) => S.poly(pts.map(m)), seg: (...a) => S.seg(...m(a)), or: S.or, cut: S.cut, put: S.put,
      dot: (x, y, hex, w = 1, h = 1) => S.dot(...(f > 1 ? m([x, y]).map(Math.round) : m([x, y])), hex, ...(f > 1 ? m([w, h]).map((v) => Math.max(1, Math.round(v))) : m([w, h]))), finish: S.finish };
  }
  // vol: büyük tuval. Gölge kenar kalınlığına göre değil, ışığın geldiği sağ üstten uzaklığa göre kademelenir; tex pul ya da taş dokusu basar
  function canvas(N, vol) {
    const lit = vol && new Uint8Array(N * N), dim = vol && new Uint8Array(N * N);
    const px = new Array(N * N).fill(null), inside = (x, y) => x >= 0 && y >= 0 && x < N && y < N;
    const clip = (x0, y0, x1, y1) => [Math.max(0, Math.floor(x0) - 1), Math.max(0, Math.floor(y0) - 1), Math.min(N - 1, Math.ceil(x1) + 1), Math.min(N - 1, Math.ceil(y1) + 1)];
    // Maskeler yeniden kullanılır: free() çağrılınca hepsi temizlenip depoya döner (yalnız tween.js çağırır, her şekilden sonra)
    const used = [], blank = () => { const m = (free.on && store.get(N) || []).pop() || new Uint8Array(N * N); if (free.on) used.push(m); return m; };
    const free = () => { let s = store.get(N); if (!s) store.set(N, s = []); for (const m of used) { for (let y = m.b[1]; y <= m.b[3]; y++) m.fill(0, y * N + m.b[0], y * N + m.b[2] + 1); s.push(m); } used.length = 0; };
    const el = (cx, cy, rx, ry = rx) => {
      const w = Math.abs(rx), h = Math.abs(ry), m = blank(), [x0, y0, x1, y1] = m.b = clip(cx - w, cy - h, cx + w, cy + h);
      for (let y = y0; y <= y1; y++) { const v = ((y + 0.5 - cy) / ry) ** 2; if (v <= 1) for (let x = x0, i = y * N + x0; x <= x1; x++, i++) if (((x + 0.5 - cx) / rx) ** 2 + v <= 1) m[i] = 1; }
      return m;
    };
    const box = (l, t, w, h) => {
      const m = blank(), [x0, y0, x1, y1] = m.b = clip(l, t, l + w, t + h);
      for (let y = y0; y <= y1; y++) if (y + 0.5 >= t && y + 0.5 < t + h) for (let x = x0, i = y * N + x0; x <= x1; x++, i++) if (x + 0.5 >= l && x + 0.5 < l + w) m[i] = 1;
      return m;
    };
    // Çokgen satır satır doldurulur: her kenarın satırı kestiği noktaya kadar olan pikseller ters çevrilir
    const poly = (pts) => {
      const X = pts.map((p) => p[0]), Y = pts.map((p) => p[1]), n = pts.length, m = blank(), [x0, y0, x1, y1] = m.b = clip(Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y));
      for (let r = y0; r <= y1; r++) { const y = r + 0.5; for (let i = 0, j = n - 1; i < n; j = i++) if (Y[i] > y !== Y[j] > y) { const e = Math.min(x1 + 1, Math.ceil(((X[j] - X[i]) * (y - Y[i])) / (Y[j] - Y[i]) + X[i] - 0.5)); for (let k = r * N + x0, z = r * N + e; k < z; k++) m[k] ^= 1; } }
      return m;
    };
    const seg = (x0, y0, x1, y1, w) => {
      const dx = x1 - x0, dy = y1 - y0, r = w / 2, rr = r * r, q = dx * dx + dy * dy || 1, m = blank(), b = m.b = clip(Math.min(x0, x1) - r, Math.min(y0, y1) - r, Math.max(x0, x1) + r, Math.max(y0, y1) + r);
      for (let y = b[1]; y <= b[3]; y++) for (let x = b[0], i = y * N + x; x <= b[2]; x++, i++) { const X = x + 0.5 - x0, Y = y + 0.5 - y0, t = Math.max(0, Math.min(1, (X * dx + Y * dy) / q)), u = X - dx * t, v = Y - dy * t; if (u * u + v * v <= rr) m[i] = 1; }
      return m;
    };
    const or = (...ms) => { const m = blank(), b = m.b = [N, N, -1, -1]; for (const { b: a } of ms) { b[0] = Math.min(b[0], a[0]); b[1] = Math.min(b[1], a[1]); b[2] = Math.max(b[2], a[2]); b[3] = Math.max(b[3], a[3]); } for (const a of ms) for (let y = a.b[1]; y <= a.b[3]; y++) for (let i = y * N + a.b[0]; i <= y * N + a.b[2]; i++) m[i] |= a[i]; return m; };
    const cut = (a, b) => { const m = blank(); m.b = a.b; for (let y = a.b[1]; y <= a.b[3]; y++) for (let i = y * N + a.b[0]; i <= y * N + a.b[2]; i++) m[i] = a[i] && !b[i] ? 1 : 0; return m; };
    // Parçayı gölgeleyip boyar. o.flat: gölgesiz, o.line=false: altındaki parçaya kenar çizgisi çekmez, o.skin: küçük parça ve ten için tek piksellik yumuşak gölge
    function put(m, hex, o = {}) {
      if (vol && !o.flat) return volume(m, hex, o);
      const c = o.skin ? tan(hex) : ramp(hex), at = (x, y) => inside(x, y) && m[y * N + x], [x0, y0, x1, y1] = m.b;
      if (o.line !== false) for (let y = Math.max(0, y0 - 1); y <= Math.min(N - 1, y1 + 1); y++) for (let x = Math.max(0, x0 - 1); x <= Math.min(N - 1, x1 + 1); x++) if (px[y * N + x] && !at(x, y) && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1))) px[y * N + x] = c.line;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (m[y * N + x]) {
        if (o.flat) { px[y * N + x] = c.base; continue; }
        if (o.skin) { px[y * N + x] = !at(x, y + 1) || !at(x - 1, y) ? c.lo : !at(x, y - 1) && at(x, y + 3) ? c.hi : !at(x - 1, y + 1) || !at(x - 2, y) ? c.mid : c.base; continue; }
        const dark = !at(x - 2, y) || !at(x - 1, y + 1) || !at(x, y + 2), light = (!at(x, y - 1) || !at(x + 1, y - 1)) && at(x - 1, y);
        const wide = at(x - 3, y) && at(x + 3, y), shine = light && !at(x, y - 1) && wide && at(x, y + 4), half = !dark && (!at(x - 4, y) || !at(x - 1, y + 4) || (!at(x - 5, y + 1) && (x + y) % 2 === 0));
        px[y * N + x] = shine ? c.top : light ? c.hi : dark ? c.lo : half ? c.mid : c.base;
      }
    }
    function volume(m, hex, o) {
      const c = ramp(hex), tones = [c.deep, c.lo, c.mid, c.base, c.hi, c.top], [x0, y0, x1, y1] = m.b;
      if (o.line !== false) for (let y = Math.max(0, y0 - 1); y <= Math.min(N - 1, y1 + 1); y++) for (let x = Math.max(0, x0 - 1), i = y * N + x; x <= Math.min(N - 1, x1 + 1); x++, i++) if (!m[i] && px[i] && (m[i - 1] || m[i + 1] || m[i - N] || m[i + N])) px[i] = c.line;
      for (let y = y0; y <= y1; y++) for (let i = y * N + x1; i >= y * N + x0; i--) if (m[i]) { const p = m[i - N] ? lit[i - N] : 0, q = m[i - N + 1] ? lit[i - N + 1] : 0; lit[i] = Math.min(250, 1 + (p < q ? p : q)); } // lit, dim: ışıklı ve karanlık kenara uzaklık
      for (let y = y1; y >= y0; y--) for (let i = y * N + x0; i <= y * N + x1; i++) if (m[i]) { const p = m[i + N] ? dim[i + N] : 0, q = m[i + N - 1] ? dim[i + N - 1] : 0; dim[i] = Math.min(250, 1 + (p < q ? p : q)); }
      for (let y = y0; y <= y1; y++) for (let x = x0, i = y * N + x; x <= x1; x++, i++) if (m[i]) {
        const l = lit[i], d = dim[i], q = l + d, k = l / q + ((x + y) & 1 ? 0.035 : -0.035);
        let v = q < 7 ? (l === 1 ? 4 : d === 1 ? 1 : 3) : l === 1 ? (q > 14 ? 5 : 4) : d <= 1 ? 0 : k < 0.17 ? 4 : k < 0.5 ? 3 : k < 0.72 ? 2 : k < 0.93 ? 1 : 0; if (v > 1 && !m[i - 1]) v--;
        if (o.tex && q > 9 && l > 2) {
          const u = x - x0, w = y1 - y;
          if (o.tex === 'scale') { const a = (u + (Math.floor(w / 4) & 1 ? 3 : 0)) % 6, e = [1, 0, 0, 0, 1, 2][a]; if (w % 4 === e) v = Math.max(0, v - 1); else if (w % 4 === e + 1 && a === 2) v = Math.min(5, v + 1); }
          else { const h = Math.sin(Math.floor(u / 3) * 12.9898 + Math.floor(w / 2) * 78.233) * 43758.5453, z = h - Math.floor(h); if (z < 0.09) v = Math.max(0, v - 1); else if (z > 0.94) v = Math.min(5, v + 1); }
        }
        px[i] = tones[v];
      }
    }
    const dot = (x, y, hex, w = 1, h = 1) => { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (inside(x + i, y + j)) px[(y + j) * N + x + i] = rgb(hex); };
    function finish() { // dış kontur
      const out = px.slice(), f = (x, y) => inside(x, y) && px[y * N + x];
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!px[y * N + x] && (f(x - 1, y) || f(x + 1, y) || f(x, y - 1) || f(x, y + 1))) out[y * N + x] = INK;
      return { n: N, px: out };
    }
    return { el, box, poly, seg, or, cut, put, dot, finish, free };
  }

  pad.canvas = canvas; pad.zoom = zoom; pad.K = GIANT / 48;
  // draw'ı büyük tuvalde çalıştırır. deco.back çizimden önce, deco.front sonra eklenir
  pad.giant = (draw, deco = {}) => { giant = deco; try { return draw(); } finally { giant = null; } };
  // fn çalışırken açılan tuvaller make(N) ile kurulur: tween.js çizimi piksel yerine şekil listesi olarak alır
  pad.record = (make, fn) => { recorder = make; try { return fn(); } finally { recorder = null; } };

  const STEEL = '#b4c2d2', WOOD = '#8a5a34', GOLD = '#dda63c', LEATHER = '#7a4f33', BONE = '#ded6ba';
  // Poz ayrıntısı: b nefes, st adım, lean gövde kayması
  const phase = (p) => ({ b: p.endsWith('1') ? 1 : p.startsWith('pass') ? -1 : 0, st: p === 'walk0' ? 3 : p === 'walk1' ? -3 : p === 'attack' ? 2 : p === 'recover' ? 1 : 0, lean: { windup: -3, attack: 4, recover: 2, cast: 1, hurt: -3 }[p] || 0, atk: p === 'attack', wind: p === 'windup', cast: p === 'cast', hurt: p === 'hurt' });
  const blend = (a, b, t) => '#' + mix(rgb(a), rgb(b), t).map((v) => v.toString(16).padStart(2, '0')).join(''); // iki hex renk arası
  G.pix = { INK, rgb, mix, blend, ramp, pad, STEEL, WOOD, GOLD, LEATHER, BONE, phase };
})();
