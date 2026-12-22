// Ayarlar: solda sekmeler ve ana menüye dönen ok, sağda ayar satırları.
(function () {
  const G = globalThis.G, S = G.state, { h, fill } = G.ui, { screens, go } = G.app;
  const TABS = { game: T`Oyun`, more: T`Diğer`, account: T`Hesap` };
  let tab = 'game';

  screens.settings = (arg) => {
    const bare = !!(arg && arg.from === 'title') || !S.hasGame(); let armed = false, taught = false, found = null, note = '';
    const el = h('section.settings');
    const line = (title, desc, control) => h('li', null, h('span', null, h('b', null, title), desc && h('small', null, desc)), control);
    const toggle = (label, on, set, own) => h('button.toggle', { 'data-k': label, role: 'switch', 'aria-checked': String(on), 'aria-label': label, onclick: () => { set(!on); if (!own) paint(); } }, h('i')); // own: ekranı kendi olayı yeniler
    const option = (key, title, desc) => line(title, desc, toggle(title, S.opt(key), (v) => S.setOpt(key, v)));
    // Ses düzeyi: sürüklerken anında duyulur
    const slider = (key, title, desc, probe) => { const out = h('output', null, T`%${S.opt(key)}`); return line(title, desc, h('div.level', null, h('input', { type: 'range', min: 0, max: 100, step: 5, value: S.opt(key), 'aria-label': title, oninput: (e) => { S.setOpt(key, +e.target.value); out.textContent = T`%${e.target.value}`; if (probe) G.sfx(probe); } }), out)); };
    const wipe = () => h('button.danger', { 'data-k': 'wipe', onclick: () => { if (armed) { S.reset(); tab = 'game'; go('title'); } else { armed = true; paint(); } } }, armed ? T`Emin misin? Hepsi silinecek` : T`İlerlemeyi sil`);

    // Yedek dosyası yalnız tarayıcıda: orada hesap yok, kaydı taşımanın tek yolu bu. Dosya seçilince önce içindeki ilerleme gösterilir, onaylanınca bu kaydın yerine geçer
    const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => { const f = file.files[0]; file.value = ''; if (!f) return; found = f.size < 3e6 ? G.backup.parse(await f.text()) : null; note = found ? '' : T`Bu dosya geçerli bir Crown of Ash yedeği değil.`; paint(); } });
    const fileRow = () => (found ? line(T`Bu yedek yüklensin mi?`, T`${found.chars.hero.name}, bölüm ${found.cleared}, ${found.order.length} karakter.` + (S.hasGame() ? ' ' + T`Buradaki ilerlemenin yerine geçer.` : ''), h('div.row', null, h('button', { 'data-k': 'b-no', onclick: () => { found = null; paint(); } }, T`Vazgeç`), h('button.primary', { 'data-k': 'b-yes', onclick: () => { S.restore(found); tab = 'game'; go('map'); } }, T`Yükle`)))
      : line(T`Yedek dosyası`, note || T`Kaydını başka bir cihaza elle taşımak için.`, h('div.row', null, S.hasGame() && h('button', { 'data-k': 'b-save', onclick: G.backup.download }, T`İndir`), h('button', { 'data-k': 'b-pick', onclick: () => file.click() }, T`Dosya seç`))));

    const tongue = () => h('div.segment', { role: 'group', 'aria-label': T`Dil` }, ['auto', ...Object.keys(G.lang.NAMES)].map((k) => h('button', { 'aria-pressed': String(G.lang.choice() === k), onclick: () => { if (G.lang.choice() !== k) G.lang.set(k); } }, G.lang.NAMES[k] || T`Otomatik`)));

    // Savaş hızı ve otomatik yetenekler burada yok: ikisi de savaş ekranındaki düğmelerden seçilir ve hatırlanır
    const effects = () => line(T`Ekran efektleri`, T`Sarsıntı ve havada uçuşan parçacıklar.`, toggle(T`Ekran efektleri`, S.opt('shake') || S.opt('particles'), (v) => { S.setOpt('shake', v); S.setOpt('particles', v); }));
    const pages = { // hesap satırları yalnız Android uygulamasında çıkar
      account: () => G.cloudBox.rows(line, toggle),
      game: () => [line(T`Dil`, null, tongue()), slider('music', T`Müzik`), slider('sfx', T`Efektler`, null, 'hit'), option('numbers', T`Hasar sayıları`), effects(),
        G.screenLock.canFull() && line(T`Tam ekran`, null, toggle(T`Tam ekran`, G.screenLock.isFull(), G.screenLock.fullscreen, true))],
      more: () => [S.hasGame() && line(T`Öğretici`, null, h('button', { disabled: taught, onclick: () => { G.coach.reset(); taught = true; paint(); } }, taught ? T`Açıldı` : T`Yeniden göster`)),
        line(T`Açılış hikâyesi`, null, h('button', { onclick: () => go('cinema', { next: () => go('settings', arg) }) }, T`İzle`)),
        !G.cloud.app() && fileRow(), S.hasGame() && line(T`Baştan başla`, T`Ekip, eşya ve bölümler kalıcı olarak silinir.`, wipe()),
        line(T`Gizlilik politikası`, null, h('button', { 'data-k': 'privacy', onclick: () => { location.href = 'gizlilik.html' + (G.lang.now === 'tr' ? '' : '#en'); } }, T`Oku`))],
    };
    function paint() {
      fill(el, h('div.tabs', { role: 'tablist' }, Object.keys(TABS).filter((k) => k !== 'account' || G.cloud.app()).map((k) => h('button', { role: 'tab', 'data-k': 't-' + k, 'aria-selected': String(k === tab), onclick: () => { tab = k; armed = false; G.cloudBox.calm(); found = null; note = ''; paint(); } }, TABS[k])), h('button.back', { 'data-k': 'home', 'aria-label': T`Ana menüye dön`, title: T`Ana menüye dön`, onclick: () => go('title') }, '◀')),
        h('div.panel', { role: 'tabpanel' }, h('h2', null, TABS[tab]), h('ul.options', null, pages[tab]().filter(Boolean))));
    }
    const onFull = () => paint();
    G.cloudBox.calm(); G.cloudBox.repaint = paint; paint();
    return { bare, el, back: bare ? () => go('title') : null, mount: () => document.addEventListener('fullscreenchange', onFull), destroy: () => { G.cloudBox.repaint = null; document.removeEventListener('fullscreenchange', onFull); } };
  };
})();
