// Kule düşmanlarının çizim takımı. Tuval 72 piksel, ayak çizgisi 69: kollara ve geniş hareketlere yer kalsın diye normal düşmandan (48) büyük.
(function () {
  const G = globalThis.G = globalThis.G || {}, { pad } = G.pix, INKY = '#1a1122', flat = { flat: true, line: false }, in_ = { line: false };
  const lerp = (a, b, k) => (typeof a === 'number' ? a + (b - a) * k : Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], k)) : Object.fromEntries(Object.keys(a).map((n) => [n, lerp(a[n], b[n] ?? a[n], k)])));

  // Poz tablosu: { idle, wind, atk, rec, cast, hurt }. Yazılmayan alan idle'dan, yazılmayan toparlanma vuruşla duruşun arasından gelir
  function act(pose, t) {
    const full = (k) => ({ ...t.idle, ...t[k] }), name = { windup: 'wind', attack: 'atk', recover: 'rec', cast: 'cast', hurt: 'hurt' }[pose];
    return name === 'rec' && !t.rec ? lerp(full('atk'), t.idle, 0.45) : name === 'cast' && !t.cast ? full('wind') : full(name);
  }
  // b nefes, st adım, w kumaş ve alev dalgası
  const beat = (pose) => ({ b: pose === 'idle1' ? 1.4 : pose === 'pass' ? -1.4 : 0, st: pose === 'walk0' ? 4.5 : pose === 'walk1' ? -4.5 : 0, w: { idle1: 2, walk0: 1.5, walk1: -1.5, windup: -2.5, attack: 3, cast: 1 }[pose] || 0, hurt: pose === 'hurt', atk: pose === 'attack', wind: pose === 'windup', cast: pose === 'cast' });

  // Yerel çerçeve: (0,0) noktası (ox,oy)'de, deg kadar öne yatık. İçindeki her şekil birlikte döner ve ezilir
  function frame(S, ox, oy, deg = 0, sx = 1, sy = sx) {
    const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), at = (x, y) => [ox + x * sx * c - y * sy * s, oy + x * sx * s + y * sy * c], k = Math.sqrt(Math.abs(sx * sy)), F = {
      S, at, deg, sub: (x, y, d = 0, kx = 1, ky = kx) => frame(S, ...at(x, y), deg + d, sx * kx, sy * ky),
      el: (x, y, rx, ry = rx) => S.poly(Array.from({ length: 22 }, (_, i) => at(x + Math.cos(i * 0.2856) * rx, y + Math.sin(i * 0.2856) * ry))),
      poly: (...p) => S.poly(p.map((q) => at(...q))), seg: (a, b, w) => S.seg(...at(...a), ...at(...b), w * k), line: (w, ...p) => S.or(...p.slice(1).map((q, i) => S.seg(...at(...p[i]), ...at(...q), w * k))),
      inv: (X, Y) => [((X - ox) * c + (Y - oy) * s) / sx, ((Y - oy) * c - (X - ox) * s) / sy], // tuval noktası → yerel nokta
      put: (m, hex, o) => S.put(m, hex, o), dot: (x, y, hex, w = 1, h = 1) => { const [X, Y] = at(x + w / 2, y + h / 2); S.dot(X - w / 2, Y - h / 2, hex, w, h); },
      cut: S.cut, or: S.or,
      // Kol ve bacak: önce koyu çerçevesi basılır ki gövdenin önünde kaybolmasın. p: omuz, dirsek, el
      limb(p, [w0, w1], hex, o = {}) {
        const [a, b, c2] = p; S.put(S.or(F.seg(a, b, w0 + 2.6), F.seg(b, c2, w1 + 2.6)), INKY, flat); S.put(F.seg(a, b, w0), hex); S.put(F.seg(b, c2, w1), o.fore || hex);
        if (o.cuff) { const k = 0.72, x = b[0] + (c2[0] - b[0]) * k, y = b[1] + (c2[1] - b[1]) * k, l = Math.hypot(c2[0] - b[0], c2[1] - b[1]) || 1, nx = -(c2[1] - b[1]) / l * (w1 / 2 + 0.6), ny = (c2[0] - b[0]) / l * (w1 / 2 + 0.6); S.put(F.seg([x - nx, y - ny], [x + nx, y + ny], 3), o.cuff); }
        if (o.hand) { S.put(F.el(...c2, o.size + 1.3), INKY, flat); S.put(F.el(...c2, o.size), o.hand); }
      },
      // Pençe: elden dir yönüne açılan parmaklar
      claws(p, dir, n, len, hex, base = 2) { for (let i = 0; i < n; i++) { const a = (dir + (i - (n - 1) / 2) * 26) * Math.PI / 180, x = Math.cos(a), y = Math.sin(a); S.put(F.poly([p[0] - y * base, p[1] + x * base], [p[0] + x * len, p[1] + y * len], [p[0] + y * base, p[1] - x * base]), hex); } },
      // Noktalardan geçen, ucu incelen kıvrım: kuyruk, dokunaç. ring: önce koyu çerçevesini basar
      tube(p, w0, w1, hex, { n = 14, ring = true } = {}) {
        const q = Array.from({ length: n + 1 }, (_, i) => { const t = i / n * (p.length - 1), k = Math.min(p.length - 2, Math.floor(t)), u = t - k, [a, b, c2, d] = [p[Math.max(0, k - 1)], p[k], p[k + 1], p[Math.min(p.length - 1, k + 2)]]; return [0, 1].map((j) => 0.5 * (2 * b[j] + (c2[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c2[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c2[j] + d[j]) * u * u * u)); });
        const m = (k) => S.or(...q.slice(1).map((e, i) => F.seg(q[i], e, w0 + (w1 - w0) * (i / n) + k))); if (ring) S.put(m(2.4), INKY, flat); S.put(m(0), hex); return q;
      },
      eye(x, y, hex, w = 4, h = 3) { S.put(F.el(x, y, w / 2 + 1, h / 2 + 1), INKY, flat); S.put(F.el(x, y, w / 2, h / 2), hex, flat); F.dot(x, y - h / 2, '#ffffff'); },
      flame(x, y, k, w, out, core) { S.put(F.poly([x - 3.4 * k, y], [x - 4.4 * k, y - 5 * k], [x - 2 * k - w * 0.3, y - 8 * k], [x - w * 0.8, y - 14 * k], [x + 2 * k - w * 0.2, y - 8 * k], [x + 4.4 * k, y - 5 * k], [x + 3.4 * k, y]), out); S.put(F.poly([x - 1.8 * k, y], [x - 2.2 * k, y - 4 * k], [x - w * 0.4, y - 8.6 * k], [x + 2.2 * k, y - 4 * k], [x + 1.8 * k, y]), core, flat); },
    }; return F;
  }
  // size: düşmanlarda 72, kule boss'larında 120 (ayak çizgisi 114)
  const foe = (name, body, draw, size = 72) => { (G.towerFoes = G.towerFoes || {})[name] = { body, size, draw: (pose) => { const S = pad(size); draw(S, beat(pose), (t) => act(pose, t), frame); return S.finish(); } }; };
  G.towerKit = { foe, INKY, flat, in_ };
})();
