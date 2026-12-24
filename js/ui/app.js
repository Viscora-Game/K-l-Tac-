// Ekran yönlendirici. Bir ekran { el, bare?, mount?, resize?, destroy?, back?, keys? } döndüren fonksiyondur ve G.app.screens'e eklenir.
(function () {
  const G = globalThis.G, D = G.data, S = G.state;
  const screens = {}, main = () => document.getElementById('main');
  const TABS = ['map', 'roster', 'quests', 'shop', 'settings']; // sol menü sırası: geçiş yönü ve 1-5 kısayolları
  let current = null, name = null, arg = null, waiting = false; // waiting: telefon dik, ekran görünmüyor

  function render() {
    if (current && current.destroy) current.destroy();
    current = screens[name](arg);
    document.body.classList.toggle('bare', !!current.bare);
    if (!current.bare) G.hud.draw(name, go);
    main().replaceChildren(current.el);
    waiting = !main().clientWidth; if (!waiting && current.mount) current.mount(); // ölçüsü olmayan ekran çizilemez: telefon yan çevrilince başlar
    if (G.app.onScreen) G.app.onScreen(name, current); // müzik: audio/wire.js
    G.cloudBox.choice(); G.hud.hide(); if (name === 'title' || TABS.includes(name)) G.ads.poll();
  }
  function go(n, a) {
    const from = TABS.indexOf(name), to = TABS.indexOf(n), d = from >= 0 && to >= 0 ? to - from : 0;
    const was = name; name = n; arg = a; G.tower.follow(n, a); render(); if (was !== n) G.cloud.settle(); main().scrollTop = 0; G.ui.slide(current.el, d, d ? 200 : 260); if (waiting || current.hold) G.coach.close(); else G.coach.enter(n); // hold: ekran öğreticiyi kendi çağırır
  }
  function resize() {
    if (!current || !main().clientWidth) return;
    if (waiting) { waiting = false; if (current.mount) current.mount(); if (!current.hold) G.coach.enter(name); } else if (current.resize) current.resize();
  }
  // Açık pencere: Esc onu kapatır (data-esc düğmesi ya da ekranın back'i), Tab içinde döner, diğer kısayollar bekler
  const dialog = () => [...main().querySelectorAll('[role=dialog], [role=alertdialog]')].filter((n) => n.offsetWidth).pop();
  function cycle(box, e) {
    const list = [...box.querySelectorAll('button:not(:disabled), [tabindex="0"]')].filter((n) => n.offsetWidth), i = list.indexOf(document.activeElement), end = e.shiftKey ? 0 : list.length - 1;
    if (list.length && (i < 0 || i === end)) { e.preventDefault(); list[e.shiftKey ? list.length - 1 : 0].focus(); }
  }
  // Esc: geri, 1-5: menü. Ekranın kendi kısayolları (keys) önceliklidir
  function onKey(e) {
    if (G.keypad.isOpen() && e.key === 'Escape') return G.keypad.close();
    if (G.coach.busy()) return G.screenLock.blocked() ? undefined : G.coach.key(e);
    if (!current || G.screenLock.blocked() || e.ctrlKey || e.metaKey || e.altKey) return;
    const box = dialog(); if (box && e.key === 'Tab') return cycle(box, e);
    if ((e.target.tagName === 'INPUT' && e.target.type !== 'range') || (e.repeat && !e.key.startsWith('Arrow'))) return; // yazı alanı; basılı tutulan tuş ekranları art arda atlatmaz
    if (box) { if (e.key === 'Escape') { const b = box.querySelector('[data-esc]'); if (b) b.click(); else if (current.back) current.back(); } return; }
    if (current.keys && current.keys(e)) { e.preventDefault(); return; }
    if (e.key === 'Escape' && current.back) current.back(); else if (!current.bare && TABS[e.key - 1] && TABS[e.key - 1] !== name) go(TABS[e.key - 1]);
  }
  // Telefonun geri tuşu (back-key.js): false dönerse gidecek yer kalmamıştır, ana menüdeyiz
  function back() {
    if (G.screenLock.blocked() || !current) return true; if (G.coach.busy()) { G.coach.back(); return true; }
    if (dialog() || current.back) { document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return true; }
    if (name === 'title') return false;
    if (TABS.includes(name)) go(name === 'map' ? 'title' : 'map'); // ara sahne ve sonuç ekranında bekler
    return true;
  }
  function refresh() { const y = main().scrollTop; render(); main().scrollTop = y; }

  // Kodla çizilen çerçeve ve duvar dokusunu CSS'e değişken olarak verir
  function skin() {
    const root = document.documentElement.style, P = G.sprites;
    for (const f of G.uiArt.FRAMES) root.setProperty('--f-' + f, `url(${P.make(16, 16, G.uiArt.frame(f)).toDataURL()})`);
    const wall = P.bake(96, 64, (r) => { for (let y = 0; y < 4; y++) for (let x = -1; x < 3; x++) G.env.tile(r, x * 32 + (y % 2) * 16, y * 16, 32, 16, 'crypt', (x + 3) % 3, y); });
    root.setProperty('--wall', `url(${wall.toDataURL()})`);
  }
  // index.html'deki sabit metinler
  function labels() {
    document.title = D.title; if (location.protocol.startsWith('http')) document.head.append(G.ui.h('link', { rel: 'manifest', href: 'manifest.json' })); // çift tıklanan dosyada tarayıcı izin vermez
    document.getElementById('nav').setAttribute('aria-label', T`Ana menü`);
    const r = document.getElementById('rotate'); r.querySelector('b').textContent = T`Telefonunu yan çevir`; r.querySelector('span').textContent = T`Oyun yatay ekranda oynanıyor.`;
  }
  function start() {
    labels(); skin(); S.init(); G.backKey();
    addEventListener('keydown', onKey);
    let queued = 0;
    addEventListener('resize', () => { cancelAnimationFrame(queued); queued = requestAnimationFrame(resize); });
    go(G.lang.returning() ? 'settings' : G.ui.calm() ? 'title' : 'opening'); G.cloud.start().then(G.iap.start, G.iap.start); // önce kayıt eşitlenir, sonra yarım kalmış satın alma işlenir. azaltılmış hareket isteyen açılışı görmez
  }
  G.app = { screens, now: () => name, go, back, refresh, start };
})();
