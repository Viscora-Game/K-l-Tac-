// Telefonun geri tuşu (yalnız kurulu uygulamada): oyunu kapatmak yerine bir önceki ekrana döner.
// Ana menüde ilk basış uyarır, ikincisi çıkar. Tarayıcıda geri tuşuna dokunulmaz.
(function () {
  const G = globalThis.G, { h } = G.ui;
  let guarded = false; // geri tuşunu bekliyor muyuz?

  // CloseWatcher art arda basışları da yakalar; olmayan Chrome'da geçmişe eklenen bir kayıt aynı işi dokunuş başına bir kez görür
  function guard() {
    if (guarded) return; guarded = true;
    if (globalThis.CloseWatcher) new CloseWatcher().onclose = pressed; else history.pushState({ oyun: 1 }, '');
  }
  function pressed() {
    guarded = false;
    if (G.keypad.isOpen()) G.keypad.close(); else if (!G.app.back()) { hint(); setTimeout(guard, 2000); return; } // korumasız: iki saniye içindeki basış çıkar
    guard();
  }
  function hint() {
    const old = document.querySelector('.exit-hint'); if (old) old.remove();
    const el = h('div.exit-hint', { role: 'status' }, T`Çıkmak için bir daha geri bas`);
    document.body.append(el); setTimeout(() => el.remove(), 2000);
  }
  // Android paketi geri tuşunda bunu çağırır: 'oyunda' tuşu oyun kullandı, 'cik' uygulama arka plana geçsin
  let warned = 0;
  function native() {
    if (G.keypad.isOpen()) { G.keypad.close(); return 'oyunda'; }
    if (G.app.back()) { warned = 0; return 'oyunda'; }
    if (Date.now() - warned < 2000) { warned = 0; return 'cik'; }
    warned = Date.now(); hint(); return 'oyunda';
  }
  G.backKey = function () {
    if (globalThis.KulApp) { globalThis.geriTusu = native; return; }
    if (!G.screenLock.app()) return;
    guard(); addEventListener('pointerdown', guard, { capture: true, passive: true });
    if (!globalThis.CloseWatcher) addEventListener('popstate', pressed);
  };
})();
