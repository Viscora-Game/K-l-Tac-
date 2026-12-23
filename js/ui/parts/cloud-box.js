// Bulut kaydının arayüzü: ayarlardaki hesap satırları ve iki cihazda ayrı ilerleme varsa çıkan seçim.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, C = G.cloud, { h } = G.ui, A = G.app;
  const CALM = ['title', 'map', 'roster', 'quests', 'shop', 'settings']; let later = false, box = null;

  const line = (s) => T`Bölüm ${Math.min(s.cleared + 1, D.stages.length)}, seviye ${s.chars.hero.level}`;
  function choice() {
    if (box) box.remove(); const c = C.clash(); box = null; if (!c || later || !CALM.includes(A.now())) return;
    const shut = () => { box.remove(); box = null; }, pick = (side) => () => { shut(); C.choose(side); };
    const card = (title, s, side) => h('button', { 'data-k': 'c-' + side, onclick: pick(side) }, h('b', null, title), h('span', null, s.chars.hero.name), h('small', null, line(s)));
    G.coach.close(); G.hud.hide(); box = h('div.veil.cloud-ask', null, h('div.panel.ask', { role: 'alertdialog', 'aria-label': T`Hangi kayıtla devam edilsin?` }, h('b', null, T`Hangi kayıtla devam edilsin?`), h('p.dim', null, T`Bu cihazda ve hesabında farklı ilerleme var. Seçmediğin silinir.`),
      h('div.sides', null, card(T`Bu cihaz`, S.get(), 'cihaz'), card(T`Hesabın`, c.save, 'bulut')), h('button.mute', { 'data-esc': true, onclick: () => { later = true; shut(); } }, T`Sonra karar ver`)));
    document.getElementById('main').append(box); box.querySelector('button').focus({ preventScroll: true });
  }

  C.canSwap = () => CALM.includes(A.now());
  C.onChange = (state) => { if (state === 'geldi' && C.canSwap()) { G.coach.close(); if (A.now() === 'settings') A.refresh(); else A.go(A.now()); } /* go: eski kaydın bölümünü gösteren arg taşınmaz */ else if (state === 'cakisma') { later = false; choice(); } else if (A.now() === 'settings' && G.cloudBox.repaint) G.cloudBox.repaint(); };

  const NOTE = { tamam: T`Kaydın hesabında.`, ag: T`Şu an bağlanılamıyor, sonra yeniden denenecek.`, cakisma: T`Hesabında farklı bir kayıt var.` };
  let working = false, armed = false, note = '';
  // Ayarlar satırları. line: ayar satırı kuran fonksiyon, toggle: aç/kapa düğmesi
  function rows(line, toggle) {
    const app = C.app(); if (!app) return [];
    const me = C.who(), paint = () => G.cloudBox.repaint && G.cloudBox.repaint();
    const run = (job, fail) => async () => { if (working) return; working = true; note = ''; paint(); let r = null; try { r = await job(); } finally { working = armed = false; } if (r && !r.ok && r.data !== 'iptal') note = fail; paint(); };
    const button = (k, text, on, cls) => h('button' + (cls || ''), { 'data-k': k, disabled: working, onclick: on }, text);
    const stats = line(T`Oyun istatistikleri`, T`Nerede takıldığını görüp oyunu düzeltmemize yarar. Adın ve hesabın eklenmez.`, toggle(T`Oyun istatistikleri`, app.olcum(), (v) => app.olcumYap(v)));
    const ads = G.ads.consent() && line(T`Reklam izinleri`, T`Reklamlar için verdiğin izni değiştirebilirsin.`, button('ads', T`Değiştir`, () => G.ads.askConsent()));
    if (!me) return [line(T`Hesap`, note || T`Kaydın internette saklanır, girdiğin her cihazda kaldığın yerden sürer.`, button('login', T`Google ile gir`, run(C.signIn, T`Giriş yapılamadı. İnternetini kontrol edip yeniden dene.`), '.primary')), stats, ads];
    const clash = C.clash();
    return [line(T`Hesap`, me.mail + '. ' + (NOTE[C.state()] || ''), h('div.row', null, clash && button('pick', T`Seç`, () => { later = false; choice(); }, '.primary'), button('logout', T`Çıkış yap`, run(C.signOut)))),
      line(T`Hesabı sil`, note || T`Hesabın ve oradaki kayıt silinir. Bu cihazdaki ilerlemen kalır.`, button('drop', armed ? T`Emin misin?` : T`Hesabı sil`, armed ? run(C.remove, T`Hesap silinemedi. İnternetini kontrol edip yeniden dene.`) : () => { armed = true; paint(); }, '.danger')), stats, ads];
  }
  G.cloudBox = { rows, choice, repaint: null, calm: () => { armed = false; note = ''; } };
})();
