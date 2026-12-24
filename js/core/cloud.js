// Bulut kaydı (yalnız Android uygulamasında): giriş yapan oyuncunun kaydı hesabına yüklenir, başka cihazda oradan gelir.
// Google girişi ve ağ işleri uygulamanın yerel tarafında (KulApp, android/…/Hesap.java); burada yalnız hangi kaydın geçerli olduğuna karar verilir.
(function () {
  const G = globalThis.G, S = G.state, ask = G.ask, KEY = 'kul-taci.bulut', EVERY = 5 * 60000;
  const app = () => (globalThis.KulApp && globalThis.KulApp.hesapVar && globalThis.KulApp.hesapVar() ? globalThis.KulApp : null);

  // Cihazın buluttan bildiği: id hesap, version en son eşitlenen bulut kaydı, dirty o günden beri oynandı, wipe ilerleme silindi
  let meta = null, busy = false, sent = 0, changes = 0, timer = 0, clash = null, late = false, state = ''; // late: karar, savaş bitince verilecek
  try { meta = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* ilk giriş */ }
  const keep = () => { try { if (meta) localStorage.setItem(KEY, JSON.stringify(meta)); else localStorage.removeItem(KEY); } catch (e) { /* kayıt alanı yok */ } };
  const who = () => { try { return (app() && JSON.parse(app().hesap() || 'null')) || null; } catch (e) { return null; } };
  const tell = (s) => { state = s; if (G.cloud.onChange) G.cloud.onChange(s); };
  const safe = () => !(G.ads && G.ads.busy()) && !(G.iap && G.iap.busy()) && (!G.cloud.canSwap || G.cloud.canSwap()); // savaşın, reklamın ya da ödemenin ortasında kayıt değiştirilmez
  const plain = (v) => JSON.stringify({ ...v, settings: 0, campAt: 0, quest: 0, tower: 0, wave: { ...v.wave, at: 0 } });

  S.onSave = () => {
    if (!meta) return; changes++; if (!meta.dirty) { meta.dirty = true; keep(); }
    if (!timer) timer = setTimeout(() => { timer = 0; flush(); }, Math.max(3000, sent + EVERY - Date.now()));
  };
  S.onReset = () => { if (!meta) return; clash = null; meta.wipe = !!meta.version; meta.dirty = false; keep(); sync(); };

  function take(save, version) { S.restore(save); clash = null; meta.version = version; meta.dirty = false; keep(); tell('geldi'); }
  async function upload() {
    const n = changes; sent = Date.now(); const r = await ask('bulutYaz', G.backup.text(), meta.version || '');
    if (!meta) return false; if (r.ok) { meta.version = r.version; if (changes === n) meta.dirty = false; keep(); tell('tamam'); return true; }
    tell(r.data === 'cakisma' ? '' : 'ag'); return r.data === 'cakisma' ? null : false;
  }
  // Bulutu okur ve karar verir: yalnız bir taraf değiştiyse o geçerlidir, ikisi de değiştiyse oyuncuya sorulur
  async function sync() {
    const me = who(); if (!me || busy || clash) return; if (!safe()) { late = true; return; } busy = true; late = false;
    if (!meta || meta.id !== me.id) { meta = { id: me.id, version: '', dirty: S.hasGame() }; keep(); }
    try {
      if (meta.wipe) { const d = await ask('bulutSil', meta.version); if (!meta) return; if (!d.ok && d.data !== 'cakisma') return tell('ag'); meta.wipe = false; meta.version = ''; keep(); }
      const r = await ask('bulutOku'); if (!meta || meta.wipe) return;
      if (!r.ok && r.data !== 'yok') return tell('ag');
      if (!r.ok) { meta.version = ''; keep(); if (S.hasGame()) await upload(); else tell('tamam'); return; }
      if (r.version === meta.version) { if (meta.dirty && S.hasGame()) await upload(); else tell('tamam'); return; }
      const other = G.backup.parse(r.data); if (!other) return tell('ag'); // daha yeni bir sürümün kaydı olabilir: üstüne yazılmaz
      if (S.hasGame() && plain(other) === plain(G.backup.parse(G.backup.text()))) { meta.version = r.version; meta.dirty = false; keep(); return tell('tamam'); }
      if (!safe()) { late = true; return; } if (!S.hasGame() || !meta.dirty) return take(other, r.version);
      clash = { save: other, version: r.version }; tell('cakisma');
    } finally { busy = false; }
  }
  // Oynarken: bulutta başka cihazın kaydı varsa yazma reddedilir, karar sıradaki uygun ekrana kalır
  async function flush() {
    if (meta && meta.wipe) return sync();
    if (!meta || !meta.dirty || busy || clash || !S.hasGame() || !who()) return;
    busy = true; let r; try { r = await upload(); } finally { busy = false; } if (r === null) sync();
  }

  G.cloud = {
    app, who, sync, flush, settle: () => { if (late) sync(); }, clash: () => clash, state: () => state, onChange: null, canSwap: null,
    // Çakışmada seçim: 'bulut' oradaki kaydı alır, 'cihaz' buradakini onun yerine yükler
    async choose(side) {
      const c = clash; if (!c) return; if (side === 'bulut') { const more = G.iap.carry(S.get(), c.save); take(c.save, c.version); if (more) S.save(); G.iap.settle(); return; }
      clash = null; meta.version = c.version; meta.dirty = true; keep(); if (G.iap.carry(c.save, S.get())) S.save(); await flush(); G.iap.settle();
    },
    async signIn() { const r = await ask('girisYap'); if (r.ok) await sync(); return r; },
    async signOut() { await flush(); await ask('cikisYap'); meta = clash = null; keep(); },
    // Silme sürerken araya kayıt giremez: yoksa silinen kayıt yeniden oluşurdu
    async remove() {
      while (busy) await new Promise((ok) => setTimeout(ok, 50)); busy = true;
      try { const r = await ask('hesapSil'); if (r.ok) { meta = clash = null; keep(); } return r; } finally { busy = false; }
    },
    async start() { if (!app()) return; document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); else sync(); }); await sync(); },
  };
  // Oyun ölçümü: hangi bölümde takılındığı gibi adsız sayılar. Uygulama dışında ve kapatılınca hiçbir şey göndermez
  G.track = (name, data) => { const a = globalThis.KulApp; if (a && a.olay) a.olay(name, JSON.stringify(data || {})); };
})();
