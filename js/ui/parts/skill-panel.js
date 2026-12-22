// Yetenek sekmesi: üstte büyük yetenek, altında kendiliğinden kullanılanlar.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;
  const card = (id, k, tag, cls = '') => h('li.skill-card' + cls, null, h('span.skill-art', null, G.sprites.ui('skill-' + id, 40), cls === '.off' && G.sprites.ui('lock', 24)), h('div', null, h('b', null, k.name), h('p', null, k.desc)), h('small', null, tag));
  G.skillPanel = function (c) {
    const ult = D.classes[c.cls].ult;
    return h('ul.skills', null, card(ult, D.ults[ult], T`Büyük yetenek`, '.big-skill'), S.skillsOf(c).map((k) => card(k.id, k, k.known ? T`Her ${k.cd} sn` : T`Seviye ${k.unlock}`, k.known ? '' : '.off')));
  };
})();
