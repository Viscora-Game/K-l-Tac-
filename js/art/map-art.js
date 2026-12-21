// Dünya haritası çizimi: arazi parçaları, yol, düğüm yerleri.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, n2, dark, light, oval } = G.shapes;
  const { THEMES } = G.env;
  function pathPoints(nodes) {
    const out = [];
    for (let i = 0; i + 1 < nodes.length; i++) { const a = nodes[i], b = nodes[i + 1], n = Math.max(4, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 2)); for (let k = 0; k < n; k++) { const t = k / n, bend = Math.sin(t * Math.PI) * (hash(i, 4) - 0.5) * 14; out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * (t * t * (3 - 2 * t)) + bend, seg: i }); } }
    return out;
  }
  // Bir biyomun arazisi. themes: tema adları, bi: sıra. Adım adım çizilir (yield): harita kaydırılırken kare atlamasın
  function* chunkSteps(r, W, H, themes, bi, nodes) {
    const x0 = bi * W, t = THEMES[themes[bi]], prev = bi ? THEMES[themes[bi - 1]] : null, next = bi + 1 < themes.length ? THEMES[themes[bi + 1]] : null;
    const pick = (wx, y) => { // sınırlar düz çizgi olmasın diye gürültüyle kıvrılır
      const d = (n2(wx / 13, y / 13, 60) - 0.5) * 34, lx = wx - x0; if (prev && lx + d < 0) return prev; if (next && lx + d > W) return next; return t; };
    const top = (wx) => 7 + n1(wx / 26, 70) * 12 + n1(wx / 7, 71) * 4, bot = (wx) => H - 6 - n1(wx / 24, 73) * 11 - n1(wx / 6, 74) * 3;
    for (let x = 0; x < W; x++) {
      const wx = x0 + x, a = Math.round(top(wx)), b = Math.round(bot(wx));
      for (let y = 0; y < H; y++) {
        const m = pick(wx, y), v = n2(wx / 17, y / 11, 80), k = (wx + y) % 2 === 0;
        if (y < a || y >= b) { const near = Math.min(Math.abs(y - a), Math.abs(y - b)); r(x, y, 1, 1, near < 2 ? light(m.water, 0.35) : near < 4 && k ? light(m.water, 0.2) : (y % 5 === 0 && hash(wx >> 2, y) > 0.86) ? light(m.water, 0.16) : m.water); }
        else if (y >= b - 3) r(x, y, 1, 1, y === b - 3 ? dark(m.land[1], 0.2) : dark(m.land[1], 0.42)); // kıyı uçurumu
        else r(x, y, 1, 1, y === a ? m.land[2] : v < 0.36 || (v < 0.42 && k) ? m.land[1] : v > 0.68 || (v > 0.62 && k) ? m.land[2] : m.land[0]);
      }
      if (x % 5 === 4) yield;
    }
    // süsler: yoldan ve düğümlerden uzak dursun, arkadan öne çizilsin
    const pts = pathPoints(nodes).filter((p) => p.x > x0 - 30 && p.x < x0 + W + 30), items = [];
    for (let i = 0; i < 420 && items.length < 74; i++) {
      const x = 9 + hash(bi + 1, i) * (W - 18), y = 24 + hash(bi + 11, i) * (H - 42), wx = x0 + x;
      if (y < top(wx) + 12 || y > bot(wx) - 5 || pts.some((p) => Math.abs(p.x - wx) < 13 && p.y - y < 11 && y - p.y < 19) || items.some((o) => Math.abs(o.x - x) < 9 && Math.abs(o.y - y) < 6)) continue;
      items.push({ x: Math.round(x), y: Math.round(y), q: hash(bi + 21, i), m: pick(wx, y) });
    }
    for (const o of items.sort((a, b) => a.y - b.y)) { oval(r, o.x + 1, o.y, 5, 1, dark(o.m.land[1], 0.3)); G.biomeArt[Object.keys(THEMES).find((k) => THEMES[k] === o.m)].icon(r, o.x, o.y, o.q, o.m); yield; }
  }
  // Yol: geçilen kısım dolu, kalan kısım silik kesik çizgi
  function mapPath(r, W, bi, nodes, cleared) {
    const x0 = bi * W;
    pathPoints(nodes).forEach((p, i) => { const x = Math.round(p.x - x0), y = Math.round(p.y); if (x < -4 || x > W + 4 || i % 4 > 1) return; const done = p.seg < cleared; r(x - 1, y, 3, 3, done ? '#5a2a28' : '#2a2434'); r(x - 1, y - 1, 3, 2, done ? '#ffd98a' : '#8f8794'); });
  }
  // Bölüm düğümlerinin dünya haritasındaki yerleri
  const MAP = { w: 400, h: 170, per: 10 };
  const nodes = (n, H = MAP.h) => Array.from({ length: n }, (_, i) => { const k = i % MAP.per, b = Math.floor(i / MAP.per); return { x: Math.round(b * MAP.w + 26 + k * 38.6), y: Math.round((H + 10) / 2 + Math.sin(k * 1.15 + b * 1.9) * 27 + (hash(i, 2) - 0.5) * 16) }; });
  // Kilitli biyomun üstünü örten bulutlar; kenarları düzensizdir
  function* fogSteps(r, W, H, seed, last) {
    for (let y = 0; y < H; y++) { if (y % 3 === 2) yield; for (let x = 0; x < W; x++) {
      const edge = Math.min(x, last ? 999 : W - x) / 22 + n2(x / 11, y / 9, seed + 40) * 0.9, k = (x + y) % 2 === 0;
      if (edge < 0.62 || (edge < 0.85 && k)) continue;
      const v = n2(x / 26, y / 13, seed) * 0.65 + n2(x / 9, y / 6, seed + 9) * 0.35;
      r(x, y, 1, 1, v > 0.62 || (v > 0.57 && k) ? '#6a6688' : v > 0.44 || (v > 0.4 && k) ? '#565276' : '#454164');
    } }
  }
  const mapChunk = (...a) => { for (const _ of chunkSteps(...a)); }; // tek seferde
  G.mapArt = { MAP, chunkSteps, fogSteps, nodes, pathPoints, mapChunk, mapPath };
})();
