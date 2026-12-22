// Yayınlanacak siteyi yayin/ klasörüne yazar: node tools/build-web.js   (GitHub'da .github/workflows/yayin.yml koşturur)
// Kaynakta küçük dosyalar kalır; burada index.html'deki sırayla tek js ve tek css dosyasında birleşir. Yüzlerce ayrı istekten biri düşünce oyun yarım açılıyordu.
// sw.js içindeki sürüm dosyaların içeriğinden çıkar, içerik değişince cihazlar güncellenir.
const fs = require('fs'), path = require('path'), { createHash } = require('crypto'), root = path.join(__dirname, '..'), out = path.join(root, 'yayin');
const read = (f) => fs.readFileSync(path.join(root, f)), pages = {};
let html = read('index.html').toString();
const pack = (rule, to, tag, sep) => {
  const list = [...html.matchAll(rule)].map((m) => m[1]); if (!list.length) throw new Error(to + ' için dosya bulunamadı');
  pages[to] = list.map((f) => read(f).toString().replace(/^\uFEFF/, '')).join(sep);
  let first = true; html = html.replace(rule, () => (first ? ((first = false), tag) : ''));
  return list.length;
};
const count = pack(/ *<link rel="stylesheet" href="([^"]+)">\r?\n/g, 'css/oyun.css', '  <link rel="stylesheet" href="css/oyun.css">\n', '\n')
  + pack(/ *<script src="([^"]+)"><\/script>\r?\n/g, 'js/oyun.js', '  <script src="js/oyun.js"></script>\n', '\n;\n');
pages['index.html'] = html.replace(/ *<!--[^>]*-->\r?\n/g, '');
for (const f of ['manifest.json', 'gizlilik.html', 'hesap-sil.html', 'assets/simge.png', 'assets/simge-512.png']) pages[f] = read(f);
const files = Object.keys(pages), hash = createHash('sha256');
fs.rmSync(out, { recursive: true, force: true });
for (const f of files) { const to = path.join(out, f); hash.update(f).update(pages[f]); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, pages[f]); }
const version = hash.digest('hex').slice(0, 12);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
fs.writeFileSync(path.join(out, 'sw.js'), `const CACHE = 'kul-taci-${version}', FILES = ${JSON.stringify(files)};
const fill = () => caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))));
self.addEventListener('install', (e) => e.waitUntil(fill()));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('kul-taci-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'geç') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const page = e.request.mode === 'navigate' && !/gizlilik|hesap-sil/.test(e.request.url), hit = caches.open(CACHE).then((c) => c.match(page ? 'index.html' : e.request, { ignoreSearch: true }));
  e.respondWith(hit.then((r) => r || fetch(e.request)));
  if (page) e.waitUntil(hit.then((r) => r || fill()).catch(() => {})); // aynı sitedeki başka bir oyun önbelleği sildiyse yeniden doldurulur
});
`);
console.log(`Sürüm ${version}: ${count} kaynak dosya birleşti, ${files.length} dosya yayin/ klasörüne yazıldı`);
