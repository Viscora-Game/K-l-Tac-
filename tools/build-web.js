// Yayınlanacak siteyi yayin/ klasörüne yazar: node tools/build-web.js   (GitHub'da .github/workflows/yayin.yml koşturur)
// Yalnız oyunun dosyaları kopyalanır; sw.js içindeki sürüm dosyaların içeriğinden çıkar, içerik değişince cihazlar güncellenir.
const fs = require('fs'), path = require('path'), { createHash } = require('crypto'), root = path.join(__dirname, '..'), out = path.join(root, 'yayin');
const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]));
const files = ['index.html', 'manifest.json', 'gizlilik.html', 'assets/simge.png', 'assets/simge-512.png', ...walk('css'), ...walk('js')], hash = createHash('sha256');
fs.rmSync(out, { recursive: true, force: true });
for (const f of files) { const body = fs.readFileSync(path.join(root, f)), to = path.join(out, f); hash.update(f).update(body); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, body); }
const version = hash.digest('hex').slice(0, 12);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
fs.writeFileSync(path.join(out, 'sw.js'), `const CACHE = 'kul-taci-${version}', FILES = ${JSON.stringify(files)};
const fill = () => caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))));
self.addEventListener('install', (e) => e.waitUntil(fill()));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('kul-taci-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'geç') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const page = e.request.mode === 'navigate' && !e.request.url.includes('gizlilik'), hit = caches.open(CACHE).then((c) => c.match(page ? 'index.html' : e.request, { ignoreSearch: true }));
  e.respondWith(hit.then((r) => r || fetch(e.request)));
  if (page) e.waitUntil(hit.then((r) => r || fill()).catch(() => {})); // aynı sitedeki başka bir oyun önbelleği sildiyse yeniden doldurulur
});
`);
console.log(`Sürüm ${version}: ${files.length} dosya yayin/ klasörüne yazıldı`);
