// Satın almanın arayüzü: sonucu söyleyen pencere ve Elmas sekmesinin altındaki geri yükleme düğmesi. Kurallar: core/iap.js.
(function () {
  const G = globalThis.G, { h } = G.ui, A = G.app, CALM = ['title', 'map', 'roster', 'quests', 'shop', 'settings'];

  function note(title, text, art) {
    const shut = () => { box.remove(); }, box = h('div.veil.pay-note', null, h('div.panel.ask', { role: 'alertdialog', 'aria-label': title }, art && G.sprites.ui('box-' + art, 96), h('b', null, title), text && h('p.dim', null, text), h('button.primary', { 'data-esc': true, onclick: shut }, T`Tamam`)));
    G.coach.close(); document.getElementById('main').append(box); box.querySelector('button').focus({ preventScroll: true });
  }
  G.payNote = (state, o) => {
    if (state === 'tamam') note(o.gems ? T`${o.gems} elmas eklendi` : T`Reklamsız Oyun açıldı`, T`Desteğin için teşekkürler!`, o.art);
    else if (state === 'bekliyor') note(T`Ödeme onay bekliyor`, T`Onaylanınca satın aldığın kendiliğinden gelir.`);
    else if (state === 'hata') note(T`Satın alma tamamlanamadı`, T`Ödeme alındıysa satın aldığın kendiliğinden gelir. Alınmadıysa yeniden deneyebilirsin.`);
  };
  // Geç onaylanan ya da yarıda kalmış ödeme sonradan gelince
  G.iap.onGift = (n) => { if (!CALM.includes(A.now())) return; if (!document.body.classList.contains('bare')) G.hud.draw(A.now(), A.go); note(T`${n} elmas eklendi`, T`Bekleyen ödemen tamamlandı.`, 'pouch'); };

  // Uygulamayı yeniden kuran ya da telefon değiştiren oyuncu için
  G.payRestore = function (done) {
    let busy = false;
    const b = h('button.restore', { 'data-k': 'restore', onclick: async () => {
      if (busy || G.iap.busy()) return; busy = true; b.disabled = true; let got = null; try { got = await G.iap.settle(); G.iap.load(); } finally { busy = false; b.disabled = false; } done();
      if (!got) note(T`Google Play’e ulaşılamadı`, T`İnternetini kontrol edip yeniden dene.`); else if (got.gems) note(T`${got.gems} elmas eklendi`, T`Bekleyen ödemen tamamlandı.`, 'pouch');
      else if (got.wait) G.payNote('bekliyor'); else if (G.iap.has('reklamsiz')) note(T`Reklamsız Oyun açık`, T`Satın alman bu cihazda da geçerli.`, 'noads'); else note(T`Geri yüklenecek satın alma yok`, T`Elmasların kayıtla birlikte durur. Başka cihazdan geliyorsan Ayarlar’dan hesabına gir.`);
    } }, T`Satın almaları geri yükle`);
    return b;
  };
})();
