// Görevler ekranının Elmas kazan sekmesi: elmasın oyunda nereden geldiği. Her satır oraya götürür.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, P = G.sprites;

  G.gemWays = function (go) {
    const s = S.get(), E = D.endless, left = (kind) => D.stages.filter((st, i) => i >= s.cleared && st.kind === kind).length;
    const way = (icon, title, note, n, label, act) => h('li.panel', null, P.ui(icon, 40), h('span', null, h('b', null, title), h('small.dim', null, note)), h('span.gem-gain', null, P.ui('gem', 24), '+' + n), h('button', { onclick: act }, label));
    return h('ul.gem-ways', null,
      way('skull', T`Boss’u ilk kez yen`, T`Önünde ${left('boss')} boss var`, D.gems.boss, T`Harita`, () => go('map')),
      way('map', T`Zorlu bölümü ilk kez geç`, T`Önünde ${left('elite')} zorlu bölüm var`, D.gems.elite, T`Harita`, () => go('map')),
      s.cleared > 0 && way('power', T`Sonsuz nöbette rekor kır`, T`Her ${E.gemEvery} dalgada bir, rekorun ${(s.wave || {}).best || 0}`, E.gems, T`Nöbet`, () => go('endless')),
      way('chest', T`Günlük Sandığı aç`, T`Her gün bir kez`, D.shop.find((o) => o.id === 'daily').gems, T`Mağaza`, () => go('shop')));
  };
})();
