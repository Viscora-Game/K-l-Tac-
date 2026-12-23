// Çizimleri ekrana basar. Şu an kaynak js/art/ altındaki taslaklar;
// gerçek paketler gelince get() içinde look + poz için sprite sheet karesi döndürmek yeterli, diğer dosyalar değişmez.
(function () {
  const G = globalThis.G, D = G.data, cache = new Map();
  const WALK = ['walk0', 'pass', 'walk1', 'passB'];

  // r(x, y, w, h, renk) komutlarıyla küçük bir piksel tuvali üretir
  function make(W, H, paint) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    let last = null;
    paint((x, y, w, h, color, alpha) => { if (color !== last) g.fillStyle = last = color; if (alpha !== undefined) g.globalAlpha = alpha; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); if (alpha !== undefined) g.globalAlpha = 1; }, g);
    return c;
  }
  const blend = (a, b, k) => { let o = 0xff000000; for (const s of [0, 8, 16]) { const p = (a >>> s) & 255; o |= Math.round(p + (((b >>> s) & 255) - p) * k) << s; } return o >>> 0; };
  // make'in hızlı hali: harita ve ufuk gibi tek tek piksel basılan, zemini dolu alanlar için
  function raster(W, H) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), img = g.createImageData(W, H), d = new Uint32Array(img.data.buffer), colors = new Map();
    const r = (x, y, w, h, color, alpha) => {
      let v = colors.get(color);
      if (v === undefined) { const n = parseInt(color.slice(1), 16); v = (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0; colors.set(color, v); }
      x = Math.round(x); y = Math.round(y);
      const x1 = Math.min(W, x + Math.round(w)), y1 = Math.min(H, y + Math.round(h));
      for (let j = Math.max(0, y); j < y1; j++) for (let i = Math.max(0, x); i < x1; i++) d[j * W + i] = alpha === undefined ? v : blend(d[j * W + i], v, alpha);
    };
    return { r, done() { g.putImageData(img, 0, 0); return c; } };
  }
  function bake(W, H, paint) { const b = raster(W, H); paint(b.r); return b.done(); }
  // Çizimi karelere böler: step(ms) süre dolana kadar ilerler, bitince tuvali döndürür
  function bakeSteps(W, H, gen) {
    const b = raster(W, H), it = gen(b.r); let out = null;
    return { step(ms) { const end = performance.now() + ms; while (!out && performance.now() < end) if (it.next().done) out = b.done(); return out; } };
  }
  // Hazır tuvalin soluk kopyası (gri: 0-1, ışık: 0-1). CSS filtresi yerine kullanılır, çünkü çok sayıda filtre telefonu yorar
  function tone(src, gray, bright) {
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d'); g.drawImage(src, 0, 0);
    const img = g.getImageData(0, 0, c.width, c.height), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; for (let k = 0; k < 3; k++) d[i + k] = (d[i + k] + (l - d[i + k]) * gray) * bright; }
    g.putImageData(img, 0, 0); return c;
  }
  function toCanvas({ n, px }, white) {
    const c = document.createElement('canvas'); c.width = c.height = n;
    const g = c.getContext('2d'), img = g.createImageData(n, n);
    px.forEach((p, i) => { if (p) img.data.set(white ? [255, 255, 255, 255] : [...p, 255], i * 4); });
    g.putImageData(img, 0, 0); return c;
  }
  const drop = (test) => { for (const k of cache.keys()) if (test(k)) cache.delete(k); };
  const has = (k) => cache.has(k);
  const memo = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
  const get = (look, pose, white) => memo(G.motion.keyOf(look) + pose + (white ? 'w' : ''), () => toCanvas(G.art.character(look, pose), white));

  // Koyu silüet: henüz karşılaşılmamış düşman. Koyu zeminde de seçilsin diye kenarı açık renk
  const shade = (look, pose) => memo(G.motion.keyOf(look) + pose + 'shade', () => {
    const src = get(look, pose), tint = (color) => { const c = document.createElement('canvas'); c.width = c.height = src.width; const g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); return c; };
    const rim = tint('#9a8fb0'), dark = tint('#1c1428'), out = document.createElement('canvas'), g = out.getContext('2d'); out.width = out.height = src.width;
    for (const [x, y] of [[1, 0], [-1, 0], [0, -1], [0, 1]]) g.drawImage(rim, x, y); g.drawImage(dark, 0, 0); return out;
  });

  // Hareket kareleri (js/art/motion). Beyaz parlama hazır kareden boyanır. warm: kareleri savaş sürerken azar azar hazırlar
  const keyOf = G.motion.keyOf, moves = new Map(), pick = (key, f) => { let c = moves.get(key); if (!c) moves.set(key, c = f()); return c; };
  function moved(look, name, white) {
    const key = keyOf(look) + '~' + name, img = pick(key, () => toCanvas(G.motion.render(look, name)));
    return !white ? img : pick(key + 'w', () => { const c = document.createElement('canvas'); c.width = c.height = img.width; const g = c.getContext('2d'); g.drawImage(img, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); return c; });
  }
  function warmer(looks) {
    const names = [...G.motion.NAMES].sort((a, b) => a.startsWith('death') - b.startsWith('death') || a.startsWith('cast') - b.startsWith('cast')), queue = [], known = new Set();
    const add = (look) => { const k = keyOf(look); if (!known.has(k)) { known.add(k); names.forEach((n, i) => queue.push([i, look, n])); queue.sort((a, b) => a[0] - b[0]); } };
    looks.forEach(add); for (const key of moves.keys()) if (!known.has(key.split('~')[0])) moves.delete(key); // önceki savaşın düşmanları bellekte kalmaz
    return { add, step(ms) { const end = performance.now() + ms; while (queue.length && performance.now() < end) { const [, look, name] = queue.shift(); moved(look, name); } } };
  }

  // Ayak noktası (cx, footY) olacak şekilde çizer; size = karenin ekrandaki boyu.
  // o.shade: silüet. o.pose: idle | walk | windup | attack | recover | cast | hurt | death, o.frame: idle/walk karesi, o.at: hareketin ilerleyişi (0-1; js/art/motion), o.sx/o.sy: esneme
  function draw(g, look, cx, footY, size, o = {}) {
    const pose = !o.pose || o.pose === 'idle' ? 'idle' + ((o.frame || 0) % 2) : o.pose === 'walk' ? WALK[(o.frame || 0) % 4] : o.pose === 'death' ? 'hurt' : o.pose, name = G.motion.frame(o.pose, o.at), pic = (white) => (o.shade ? shade(look, pose) : name ? moved(look, name, white) : get(look, pose, white)), img = pic(false), w = size * img.width / G.art.unit(look), left = -w / 2, top = -size * (23 / 24) - (w - size) / 2; // hareket kareleri daha geniş
    g.save(); g.imageSmoothingEnabled = false; g.globalAlpha *= o.alpha ?? 1;
    g.translate(Math.round(cx), Math.round(footY)); if (o.tilt) g.rotate(o.tilt); g.scale((o.flip ? -1 : 1) * (o.sx || 1), o.sy || 1); // tilt ekrana göre: artı değer sağa yatırır
    g.drawImage(img, left, top, w, w);
    if (o.white) { g.globalAlpha *= o.white; g.drawImage(pic(true), left, top, w, w); }
    g.restore();
  }
  // Başın üstündeki boşluk (kare boyuna oranı): can çubuğu ve baloncuk her boyda doğru yere otursun
  const headroom = (look) => G.art.anchors(look).top;
  // Bir bağlantı noktasının ekrandaki yeri. at: [x, y] oranı (anchors.js), dir: 1 sağa, -1 sola bakıyor
  const point = (at, cx, footY, size, dir) => ({ x: cx + (at[0] - 0.5) * size * dir, y: footY - (23 / 24 - at[1]) * size });
  function copy(src, size, cls) {
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; c.className = cls; c.style.width = size + 'px'; c.style.height = Math.round(size * src.height / src.width) + 'px';
    c.getContext('2d').drawImage(src, 0, 0); return c;
  }
  const portrait = (look, size = 48, dark) => { const c = copy((dark ? shade : get)(look, 'idle0'), size, 'px'); if (c.width > size) c.style.imageRendering = 'auto'; return c; }; // boss çizimi küçültülürken yumuşatılır
  function icon(item, size = 40) { const c = copy(memo('item:' + item.base, () => toCanvas(G.art.item(item.base))), size, 'px icon'); c.style.borderColor = D.rarities[item.rarity].color; return c; }
  const portraitItem = (item, size) => copy(memo('item:' + item.base, () => toCanvas(G.art.item(item.base))), size, 'px'); // çerçevesiz eşya
  const ui = (name, size = 24) => copy(memo('ui:' + name, () => toCanvas(G.uiArt.icon(name))), size, 'px');
  G.sprites = { draw, get, warmer, headroom, point, portrait, portraitItem, icon, ui, make, bake, bakeSteps, tone, has, memo, drop, copy, toCanvas };
})();
