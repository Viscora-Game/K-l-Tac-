// Taslak çizimleri assets/taslak altına PNG olarak yazar: node tools/export-art.js
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const root = path.join(__dirname, '..'), out = path.join(root, 'assets', 'taslak');
const { art, data, env, mapArt } = require('./load')('data', 'art');

const table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = (b) => { let c = ~0; for (const v of b) c = table[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0; };
function chunk(type, body) { const d = Buffer.concat([Buffer.from(type), body]), r = Buffer.alloc(d.length + 8); r.writeUInt32BE(body.length, 0); d.copy(r, 4); r.writeUInt32BE(crc(d), d.length + 4); return r; }
// images: {n, px} listesi; cols sütunlu tabloya dizer, scale kat büyütür
function sheet(file, images, cols, scale = 1, bg = null) {
  const n = Math.max(...images.map((i) => i.n)), W = n * cols * scale, H = n * Math.ceil(images.length / cols) * scale, raw = Buffer.alloc((W * 4 + 1) * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const px = Math.floor(x / scale), py = Math.floor(y / scale), im = images[Math.floor(py / n) * cols + Math.floor(px / n)], u = (px % n) - ((n - (im ? im.n : n)) >> 1), v = (py % n) - (n - (im ? im.n : n)), c = (im && u >= 0 && v >= 0 && u < im.n && im.px[v * im.n + u]) || bg; // farklı boydaki kareler alta hizalanır
    if (c) raw.set([...c, 255], y * (W * 4 + 1) + 1 + x * 4);
  }
  write(file, W, H, raw);
}
function write(file, W, H, raw) {
  const head = Buffer.alloc(13); head.writeUInt32BE(W, 0); head.writeUInt32BE(H, 4); head.set([8, 6, 0, 0, 0], 8);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
}
// Dikdörtgen komutlarını PNG'ye yazar (env.js çizimleri için)
function scene(file, W, H, scale, paint) {
  const px = new Array(W * H).fill(null), hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  paint((x, y, w, h, c, k = 1) => { x = Math.round(x); y = Math.round(y); const v = hex(c); for (let j = Math.max(0, y); j < Math.min(H, y + Math.round(h)); j++) for (let i = Math.max(0, x); i < Math.min(W, x + Math.round(w)); i++) { const o = px[j * W + i]; px[j * W + i] = k < 1 && o ? o.map((p, q) => Math.round(p + (v[q] - p) * k)) : v; } });
  const raw = Buffer.alloc((W * scale * 4 + 1) * H * scale);
  for (let y = 0; y < H * scale; y++) for (let x = 0; x < W * scale; x++) { const c = px[Math.floor(y / scale) * W + Math.floor(x / scale)]; if (c) raw.set([...c, 255], y * (W * scale * 4 + 1) + 1 + x * 4); }
  write(file, W * scale, H * scale, raw);
}
const bg = [58, 62, 88], races = Object.keys(data.races), looks = [];
for (const race of races) for (const cls of data.races[race].classes) looks.push([`${race}-${cls}`, { race, cls }]);
for (const cls of Object.keys(data.classes)) looks.push([`kahraman-${cls}`, { race: races.find((k) => data.races[k].classes.includes(cls)), cls, alt: true }]);
for (const id in data.recruits) looks.push([`yoldas-${id}`, { race: data.recruits[id].race, cls: data.recruits[id].cls, id }]);
const foes = art.KINDS.map((kind) => [`dusman-${kind}`, { kind }]), items = Object.keys(data.items);
for (const [name, look] of [...looks, ...foes]) sheet(path.join(out, 'karakterler', name + '.png'), art.POSES.map((p) => art.character(look, p)), art.POSES.length);
for (const key of items) sheet(path.join(out, 'esyalar', key + '.png'), [art.item(key)], 1);
sheet(path.join(out, 'onizleme-karakterler.png'), looks.map(([, l]) => art.character(l)), 6, 4, bg);
sheet(path.join(out, 'onizleme-pozlar.png'), Object.keys(data.classes).flatMap((cls) => art.POSES.map((p) => art.character({ race: races.find((k) => data.races[k].classes.includes(cls)), cls, alt: true }, p))), art.POSES.length, 3, bg);
const rows = (list) => list.flatMap(([, l]) => art.POSES.map((p) => art.character(l, p))), giant = ([, l]) => art.unit(l) > 48;
sheet(path.join(out, 'onizleme-dusmanlar.png'), rows(foes.filter((f) => !giant(f))), art.POSES.length, 3, bg);
sheet(path.join(out, 'onizleme-bosslar.png'), rows(foes.filter(giant)), art.POSES.length, 1, bg);
sheet(path.join(out, 'onizleme-esyalar.png'), items.map((k) => art.item(k)), 7, 6, bg);
const themes = data.biomes.map((b) => b.theme);
themes.forEach((t) => scene(path.join(out, 'biyomlar', t + '.png'), 320, 180, 2, (r) => {
  env.backdrop(r, 320, 92, t);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 8; x++) env.tile(r, x * 40, 92 + y * 22, 40, 22, t, x, y, x < 3 ? 'ally' : x > 4 ? 'enemy' : 'mid');
}));
scene(path.join(out, 'ana-menu.png'), 400, 200, 2, (r) => env.backdrop(r, 400, 200, 'title'));
require('../js/art/cinema/crown'); require('./icon-sky');
{ // oyunun simgeleri: ana menünün gecesi önünde, menüdeki tacın aynısı (22, title.js ile aynı ölçü)
  const { crownPaint, iconSky } = globalThis.G, c = crownPaint(22), res = path.join(root, 'android', 'app', 'src', 'main', 'res', 'mipmap-xxxhdpi');
  const crown = (r, n) => c.px.forEach((v, i) => { if (v) r(((n - c.W) >> 1) + (i % c.W), ((n - c.H) >> 1) + Math.floor(i / c.W), 1, 1, v); });
  const soft = (r, n, R) => (x, y, w, h, col) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) { const u = Math.max(R - i - 0.5, i + 0.5 - n + R, 0), v = Math.max(R - j - 0.5, j + 0.5 - n + R, 0); if (u * u + v * v <= R * R) r(i, j, 1, 1, col); } }; // köşeleri yumuşatılmış kare
  scene(path.join(root, 'assets', 'simge.png'), 64, 64, 3, (r) => { const s = soft(r, 64, 14); iconSky(s, 64); crown(s, 64); }); // sekme ve kısayol, 192
  for (const dir of ['assets', 'magaza']) scene(path.join(root, dir, 'simge-512.png'), 64, 64, 8, (r) => { iconSky(r, 64); crown(r, 64); }); // tam kare: köşeyi mağaza ve telefon kendi yuvarlar
  scene(path.join(res, 'simge_arka.png'), 100, 100, 5, (r) => iconSky(r, 100)); // Android uyarlanır simgenin iki katı
  scene(path.join(res, 'simge_on.png'), 100, 100, 5, (r) => crown(r, 100));
}
const nodes = mapArt.nodes(data.stages.length);
themes.forEach((t, i) => scene(path.join(out, 'harita', `${String(i + 1).padStart(2, '0')}-${t}.png`), mapArt.MAP.w, mapArt.MAP.h, 2, (r) => { mapArt.mapChunk(r, mapArt.MAP.w, mapArt.MAP.h, themes, i, nodes); mapArt.mapPath(r, mapArt.MAP.w, i, nodes, 0); }));
console.log(`${looks.length + foes.length} karakter, ${items.length} eşya yazıldı: ${out}`);
