// Görevler ekranının Başarımlar sekmesi. Alınabilir ödüller üstte, bitmiş hedefler altta durur.
(function () {
  const G = globalThis.G, S = G.state, { h } = G.ui;
  const NAME = {
    boss: (n) => T`${n} boss yen`, ally: (n) => T`${n} yoldaş topla`, level: (n) => T`Bir karakteri ${n}. seviyeye çıkar`,
    star: (n) => T`${n} karakteri 5 yıldız yap`, wave: (n) => T`Sonsuz nöbette ${n}. dalgayı geç`, legend: (n) => T`${n} Efsanevi eşyan olsun`,
  };
  // Sıra: ekran açılırken bir kez belirlenir, ödül alırken satırlar yer değiştirmez
  G.featOrder = () => { const rank = (x) => (x.got ? 2 : x.done ? 0 : 1); return G.feats.view().sort((a, b) => rank(a) - rank(b)).map((x) => x.f.id); };
  G.featList = function (order, go, onClaim) {
    const all = G.feats.view();
    return h('ul.quest-list.quest-page.feat-list', null, order.map((id) => {
      const x = all.find((y) => y.f.id === id), can = id !== 'wave' || S.get().cleared > 0; // nöbet ilk bölümden sonra açılır
      return G.questRow(x, { id, icon: x.f.icon, name: NAME[id](x.need), note: x.got ? T`Bütün basamaklar tamam` : T`Basamak ${x.step}/${x.steps}`, onGo: can && (() => go(...x.f.go)), onClaim: () => onClaim(id) });
    }));
  };
})();
