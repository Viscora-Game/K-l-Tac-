// Çalıştır: node tests/lang.js  — her metnin İngilizcesi var mı, dil algılama doğru mu?
const fs = require('fs'), path = require('path'), assert = require('assert'), root = path.join(__dirname, '..');
const G = require('../tools/load')('data'), L = G.lang, T = globalThis.T, bad = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

// Bölge algılama
for (const [langs, zone, want] of [[['tr-TR'], 'Europe/Berlin', 'tr'], [['en-US', 'tr'], 'America/New_York', 'tr'], [['en-US'], 'Europe/Istanbul', 'tr'], [['en-GB'], 'Europe/London', 'en'], [['de-DE'], 'Europe/Berlin', 'en'], [[''], '', 'en']]) assert.equal(L.detect(langs, zone), want, langs + ' ' + zone);
assert.equal(L.clock(3723000), '01:02:03'); assert.equal(L.clock(-5), '00:00:00');

// Koddaki T`…` anahtarları
function keyAt(src, i) { // i: ters tırnaktan sonrası; iç içe şablonları atlar
  let key = '', n = 0; for (; src[i] !== '`'; i++) { if (src[i] === '$' && src[i + 1] === '{') { let d = 1; i += 2; for (; d; i++) { if (src[i] === '`') i = skip(src, i + 1); else if (src[i] === '{') d++; else if (src[i] === '}') d--; } i--; key += `{${n++}}`; } else key += src[i]; } return key;
}
function skip(src, i) { for (; src[i] !== '`'; i++) if (src[i] === '$' && src[i + 1] === '{') { let d = 1; i += 2; for (; d; i++) { if (src[i] === '`') i = skip(src, i + 1); else if (src[i] === '{') d++; else if (src[i] === '}') d--; } i--; } return i; }
let all = ''; const used = new Set();
for (const f of ['ui', 'core', 'art', 'audio', 'render'].flatMap((d) => walk(path.join(root, 'js', d)))) {
  const src = fs.readFileSync(f, 'utf8'); all += src; for (const m of src.matchAll(/\bT`/g)) { const key = keyAt(src, m.index + 2); used.add(key); if (!L.words.has(key)) bad.push(path.basename(f) + ': ' + key); }
}
assert(used.size > 200, 'T metinleri bulunamadı');

// Sözlük düzeni: aynı metin iki farklı çeviri taşımasın, tekil/çoğul kalıbı {0|item|items} biçiminde olsun
const pairs = new Map(); // metin → [çeviri, dosya]
for (const f of fs.readdirSync(path.join(root, 'js/i18n')).filter((n) => n.startsWith('en-'))) for (const m of fs.readFileSync(path.join(root, 'js/i18n', f), 'utf8').matchAll(/'((?:[^'\\]|\\.)*)':\s*'((?:[^'\\]|\\.)*)'/g)) {
  const was = pairs.get(m[1]); if (was && was[0] !== m[2]) bad.push(`iki çeviri: ${m[1]} (${was}, ${f})`); pairs.set(m[1], [m[2], f]);
}
for (const [k, v] of L.words) for (const m of v.matchAll(/\{[^}]*\}?/g)) if (!/^\{(\d|\w+)(\|[^|{}]+\|[^|{}]+)?\}$/.test(m[0])) bad.push('bozuk kalıp: ' + k + ' → ' + m[0]);

// Yer tutucular iki dilde aynı olmalı
const slots = (t) => [...new Set([...t.matchAll(/\{(\w+)/g)].map((m) => m[1]))].sort().join();
for (const [k, v] of L.words) { assert(v, k); if (slots(k) !== slots(v)) bad.push('yer tutucu: ' + k); if (/[çğıöşüÇĞİÖŞÜ]/.test(v)) bad.push('Türkçe kalmış: ' + v); }

// Türkçe harf taşımasa da ekranda görünen kısa adlar: eşya yuvaları, silah türleri, boss öfkeleri
for (const t of ['slots', 'weaponTypes', 'wraths']) { assert(G.data[t], t); for (const v of Object.values(G.data[t])) if (typeof v === 'string' && !L.words.has(v)) bad.push(t + ': ' + v); }
// Kullanılmayan arayüz metni kalmasın
for (const k of [...fs.readFileSync(path.join(root, 'js/i18n/en-ui.js'), 'utf8').matchAll(/'((?:[^'\\]|\\.)*)':\s*'/g)].map((m) => m[1])) if (!used.has(k) && !all.includes(k)) bad.push('kullanılmıyor: ' + k);

// Veri tablolarındaki görünen metinler: adı şu alanlarda duran ya da Türkçe harf taşıyan her şey
const SEEN = new Set(['name', 'desc', 'text', 'hint', 'title', 'note']), done = new Set(), names = new Set(Object.values(G.data.recruits).map((r) => r.name));
(function look(o, at) { done.add(o); for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'string') { if ((SEEN.has(k) || /[çğıöşüÇĞİÖŞÜ]/.test(v)) && !L.words.has(v) && !names.has(v)) bad.push('veri ' + at + '.' + k + ': ' + v); } else if (v && typeof v === 'object' && !done.has(v)) look(v, at + '.' + k); } })(G.data, 'D');
assert.deepEqual(bad, [], 'eksik çeviriler');

// İngilizcede çoğul, yüzde ve veri çevirisi
L.use('en'); assert.equal(T`${1} eşya`, '1 item'); assert.equal(T`${3} eşya`, '3 items'); assert.equal(T`%${70}`, '70%'); assert.equal(T`Her ${4} saatte bir eşya`, 'One item every 4 hours');
const ids = Object.keys(G.data.items).join(); L.apply(G.data); assert.equal(Object.keys(G.data.items).join(), ids); for (const st of G.data.stages) { assert(G.data.biomes[st.biome], st.name); for (const [id] of st.enemies) assert(G.data.enemies[id], id); } // çeviri kimliklere dokunmaz
assert.equal(G.data.title, 'Crown of Ash'); assert.equal(G.data.stages[0].name, 'Broken Gate'); L.use('tr');
console.log(`Dil testi geçti: ${L.words.size} metin, ${used.size} arayüz anahtarı`);
