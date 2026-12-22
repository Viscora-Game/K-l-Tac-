// Yetenek sayfası: karakterin aktif yetenekleri, açılma sırasıyla yan yana kartlarda. Pasifler: traits-panel.js
(function () {
  const G = globalThis.G, S = G.state, { h } = G.ui;
  const HEALS = ['heal', 'healAll', 'dawn'], HURTS = ['strike', 'lane', 'leap'];
  // Yeteneğin bu karakterde kaç vurduğu ya da iyileştirdiği (düşman savunması hariç)
  function now(c, k) {
    if (!k.mult || !(HEALS.includes(k.kind) || HURTS.includes(k.kind) || k.hits)) return null; const n = G.lang.num(Math.round(S.charStats(c).atk * k.mult));
    return h('em', null, HEALS.includes(k.kind) ? T`Şu an yaklaşık ${n} şifa` : T`Şu an yaklaşık ${n} hasar`);
  }
  const card = (c, k) => h('li.big-card.panel' + (k.ult ? '.ultimate' : '') + (k.known ? '' : '.off'), null, h('span.skill-art', null, G.sprites.ui('skill-' + k.id, 72), !k.known && G.sprites.ui('lock', 24)), h('h3', null, k.name), h('small.when', null, !k.known ? T`${k.unlock}. seviyede açılır` : k.ult ? T`Büyük yetenek` : T`Her ${k.cd} sn`), h('p', null, k.desc), k.known && now(c, k));
  G.skillPanel = (c) => h('ul.skill-cards', null, S.learns(c).map((k) => card(c, k)));
})();
