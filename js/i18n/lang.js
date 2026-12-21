// Dil: oyunun kaynak metni Türkçedir, diğer diller Türkçe metni anahtar alan sözlüklerdir (js/i18n/en-*.js).
// Koddaki metin: T`Seviye ${n}` → sözlükteki anahtarı "Seviye {0}". İngilizcede tekil/çoğul: "{0} {0|item|items}".
// Veri tablolarındaki metinler (js/data) apply() ile yüklenirken bir kez çevrilir. Dil değişince sayfa yenilenir.
(function () {
  const G = (globalThis.G = globalThis.G || {}), KEY = 'kul-taci.lang', web = typeof document !== 'undefined';
  const NAMES = { tr: 'Türkçe', en: 'English' }, words = new Map(), missing = new Set();

  // Bölge: cihaz dili Türkçeyse ya da saat dilimi Türkiye ise Türkçe, değilse İngilizce. İnternete bağlanmaz.
  function detect(langs, zone) { return langs.some((l) => /^tr\b/i.test(l)) || /^(Europe\/Istanbul|Asia\/Istanbul|Turkey)$/.test(zone) ? 'tr' : 'en'; }
  function device() { let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* eski tarayıcı */ } return detect(navigator.languages && navigator.languages.length ? [...navigator.languages] : [navigator.language || ''], zone); }
  function choice() { try { const v = localStorage.getItem(KEY); return NAMES[v] ? v : 'auto'; } catch (e) { return 'auto'; } }
  let now = web ? (choice() === 'auto' ? device() : choice()) : 'tr'; // testler ve araçlar Türkçe çalışır

  const look = (key) => { if (now === 'tr') return key; if (!words.has(key)) { missing.add(key); return key; } return words.get(key); };
  function T(parts, ...vals) {
    let key = parts[0]; for (let i = 0; i < vals.length; i++) key += `{${i}}` + parts[i + 1];
    return look(key).replace(/\{(\d)(?:\|([^|}]*)\|([^}]*))?\}/g, (m, i, one, many) => (one === undefined ? vals[i] : Number(vals[i]) === 1 ? one : many));
  }
  // Tablodaki bütün metinleri yerinde çevirir; kimlikler sözlükte olmadığı için değişmez
  function apply(root) {
    if (now === 'tr') return; const seen = new Set();
    (function walk(o) { seen.add(o); for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'string') { if (words.has(v)) o[k] = words.get(v); } else if (v && typeof v === 'object' && !seen.has(v)) walk(v); } })(root);
  }
  function set(v) { try { if (v === 'auto') localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); sessionStorage.setItem(KEY + '.back', '1'); } catch (e) { /* kayıt alanı yok */ } location.reload(); }
  // Dil değiştirip yenilendiysek bir kez true döner: oyun Ayarlar'da açılır
  function returning() { try { const v = sessionStorage.getItem(KEY + '.back'); sessionStorage.removeItem(KEY + '.back'); return !!v; } catch (e) { return false; } }

  const two = (n) => String(n).padStart(2, '0');
  G.lang = {
    NAMES, missing, words, detect, choice, set, returning, apply,
    add: (table) => { for (const k in table) words.set(k, table[k]); if (web && now !== 'tr' && table['Kül Tacı']) document.title = table['Kül Tacı']; }, // sekme adı oyun açılırken Türkçe kalmasın
    get now() { return now; }, use: (v) => { now = v; }, // use: yalnızca testler için
    num: (n) => n.toLocaleString(now), low: (t) => t.toLocaleLowerCase(now), up: (t) => t.toLocaleUpperCase(now),
    clock: (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${two(Math.floor(s / 3600))}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`; },
  };
  globalThis.T = T; // çeviri işaretçisi her dosyada kısa yazılsın
  if (web) document.documentElement.lang = now;
})();
