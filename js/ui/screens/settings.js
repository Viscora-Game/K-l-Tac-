// Ayarlar: soldaki sekmeler, sağda aç-kapa düğmeli satırlar.
(function () {
  const G = globalThis.G, S = G.state, { h, fill } = G.ui, { screens, go } = G.app;
  const TABS = { game: T`Oyun`, sound: T`Ses`, view: T`Görüntü`, save: T`Kayıt` };
  let tab = 'game';

  screens.settings = (arg) => {
    const bare = !!(arg && arg.from === 'title') || !S.hasGame(); let armed = false, taught = false, found = null, note = '';
    const el = h('section.settings');
    const line = (title, desc, control) => h('li', null, h('span', null, h('b', null, title), desc && h('small', null, desc)), control);
    const toggle = (label, on, set, own) => h('button.toggle', { 'data-k': label, role: 'switch', 'aria-checked': String(on), 'aria-label': label, onclick: () => { set(!on); if (!own) paint(); } }, h('i')); // own: ekranı kendi olayı yeniler
    const option = (key, title, desc) => line(title, desc, toggle(title, S.opt(key), (v) => S.setOpt(key, v)));
    const speeds = () => h('div.segment', { role: 'group', 'aria-label': T`Savaş hızı` }, [1, 2, 4].map((n) => h('button', { 'data-k': 'speed' + n, 'aria-pressed': String(S.opt('speed') === n), onclick: () => { S.setOpt('speed', n); paint(); } }, n + '×')));
    // Ses düzeyi: sürüklerken anında duyulur
    const slider = (key, title, desc, probe) => { const out = h('output', null, T`%${S.opt(key)}`); return line(title, desc, h('div.level', null, h('input', { type: 'range', min: 0, max: 100, step: 5, value: S.opt(key), 'aria-label': title, oninput: (e) => { S.setOpt(key, +e.target.value); out.textContent = T`%${e.target.value}`; if (probe) G.sfx(probe); } }), out)); };
    const wipe = () => h('button.danger', { 'data-k': 'wipe', onclick: () => { if (armed) { S.reset(); tab = 'game'; go('title'); } else { armed = true; paint(); } } }, armed ? T`Emin misin? Hepsi silinecek` : T`İlerlemeyi sil`);

    // Yedek: dosya seçilince önce içindeki ilerleme gösterilir, onaylanınca bu kaydın yerine geçer
    const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => { const f = file.files[0]; file.value = ''; if (!f) return; found = f.size < 3e6 ? G.backup.parse(await f.text()) : null; note = found ? '' : T`Bu dosya geçerli bir Crown of Ash yedeği değil.`; paint(); } });
    const loadRow = () => (found ? line(T`Bu yedek yüklensin mi?`, T`${found.chars.hero.name}, bölüm ${found.cleared}, ${found.order.length} karakter.` + (S.hasGame() ? ' ' + T`Buradaki ilerlemenin yerine geçer.` : ''), h('div.row', null, h('button', { 'data-k': 'b-no', onclick: () => { found = null; paint(); } }, T`Vazgeç`), h('button.primary', { 'data-k': 'b-yes', onclick: () => { S.restore(found); tab = 'game'; go('map'); } }, T`Yükle`)))
      : line(T`Yedekten yükle`, note || T`İndirdiğin yedek dosyasını seç.`, h('button', { 'data-k': 'b-pick', onclick: () => file.click() }, T`Dosya seç`)));

    const tongue = () => h('div.segment', { role: 'group', 'aria-label': T`Dil` }, ['auto', ...Object.keys(G.lang.NAMES)].map((k) => h('button', { 'aria-pressed': String(G.lang.choice() === k), onclick: () => { if (G.lang.choice() !== k) G.lang.set(k); } }, G.lang.NAMES[k] || T`Otomatik`)));

    const pages = {
      game: () => [line(T`Dil`, T`Otomatik, cihazının diline ve bölgesine göre seçer.`, tongue()), line(T`Savaş hızı`, T`Savaş sırasında da değiştirebilirsin.`, speeds()), S.autoOpen() ? option('autoUlt', T`Büyük yetenekler otomatik`, T`Kapalıyken öfkesi dolan karaktere dokunarak sen kullanırsın.`) : line(T`Büyük yetenekler otomatik`, T`${G.data.ultRules.autoStage}. bölümü geçince açılır.`, G.sprites.ui('lock', 32)), option('numbers', T`Hasar sayıları`, T`Vuruşların üzerinde hasar ve şifa miktarını gösterir.`),
        line(T`Açılış hikâyesi`, T`Taçların nasıl dövüldüğünü yeniden izle.`, h('button', { onclick: () => go('cinema', { next: () => go('settings', arg) }) }, T`İzle`)),
        S.hasGame() && line(T`Öğretici`, T`İpuçlarını ilgili ekranlara girdikçe yeniden gösterir.`, h('button', { disabled: taught, onclick: () => { G.coach.reset(); taught = true; paint(); } }, taught ? T`Açıldı` : T`Yeniden göster`))],
      sound: () => [slider('music', T`Müzik`, T`Her bölgenin kendi ezgisi var.`), slider('sfx', T`Efektler`, T`Vuruş, ödül ve düğme sesleri.`, 'hit')],
      view: () => [G.screenLock.canFull() && line(T`Tam ekran`, T`Destekleyen telefonlarda yatay yönü de kilitler.`, toggle(T`Tam ekran`, G.screenLock.isFull(), G.screenLock.fullscreen, true)),
        option('shake', T`Ekran sarsıntısı`, T`Ağır vuruşlarda sahne sallanır.`), option('particles', T`Parçacıklar`, T`Havada uçuşan kül, kar ve kıvılcımlar.`)],
      save: () => [line(T`Otomatik kayıt`, T`İlerlemen bu cihazda saklanır.`, h('b.ok', null, T`Açık`)), S.hasGame() && line(T`Yedek indir`, T`Kaydını dosya olarak saklar; başka cihaza da taşıyabilirsin.`, h('button', { 'data-k': 'b-save', onclick: G.backup.download }, T`İndir`)), loadRow(), S.hasGame() && line(T`Baştan başla`, T`Ekip, eşya ve bölümler kalıcı olarak silinir.`, wipe()), line(T`Gizlilik politikası`, T`Oyun kişisel veri toplamaz.`, h('button', { 'data-k': 'privacy', onclick: () => { location.href = 'gizlilik.html' + (G.lang.now === 'tr' ? '' : '#en'); } }, T`Oku`)), line(T`Ana menü`, null, h('button', { onclick: () => go('title') }, T`Ana menüye dön`))],
    };
    function paint() {
      fill(el, h('div.tabs', { role: 'tablist' }, Object.keys(TABS).map((k) => h('button', { role: 'tab', 'data-k': 't-' + k, 'aria-selected': String(k === tab), onclick: () => { tab = k; armed = false; found = null; note = ''; paint(); } }, TABS[k])), bare && h('button.back', { onclick: () => go('title') }, T`Geri`)),
        h('div.panel', { role: 'tabpanel' }, h('h2', null, TABS[tab]), h('ul.options', null, pages[tab]().filter(Boolean))));
    }
    const onFull = () => paint();
    paint();
    return { bare, el, back: bare ? () => go('title') : null, mount: () => document.addEventListener('fullscreenchange', onFull), destroy: () => document.removeEventListener('fullscreenchange', onFull) };
  };
})();
