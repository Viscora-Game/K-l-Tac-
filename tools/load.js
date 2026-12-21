// Oyun dosyalarını index.html'deki sırayla Node'a yükler: load('data', 'art'). Dil dosyaları hep yüklenir, araçlar Türkçe çalışır
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
module.exports = (...dirs) => {
  globalThis.G = globalThis.G || {};
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const [, file, dir] of html.matchAll(/src="(js\/(\w+)\/[^"]+)"/g)) if (dir === 'i18n' || dirs.includes(dir)) require(path.join(root, file));
  return globalThis.G;
};
