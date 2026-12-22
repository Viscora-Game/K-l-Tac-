// İsteğe bağlı yerel sunucu: node tools/serve.js  → http://localhost:5173
// Aynı ağdaki telefondan denemek için: node tools/serve.js --lan
const http = require('http'), os = require('os'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), port = Number(process.env.PORT) || 5173, lan = process.argv.includes('--lan'), host = lan ? '0.0.0.0' : '127.0.0.1';
const OPEN = /^((index|gizlilik|hesap-sil)\.html|manifest\.json|(js|css|assets)[\\/].+)$/; // yalnız oyunun dosyaları sunulur
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.json': 'application/json; charset=utf-8' };
http.createServer((req, res) => {
  let file;
  try { file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)); } catch (e) { res.writeHead(400).end(); return; }
  if (file.endsWith(path.sep)) file = path.join(file, 'index.html');
  if (!file.startsWith(root + path.sep) || !OPEN.test(path.relative(root, file))) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('Bulunamadı'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(data);
  });
}).listen(port, host, () => {
  console.log(`Bu bilgisayarda: http://localhost:${port}`);
  if (lan) for (const a of Object.values(os.networkInterfaces()).flat()) if (a.family === 'IPv4' && !a.internal) console.log(`Aynı ağdaki telefonda: http://${a.address}:${port}`);
});
