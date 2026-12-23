// Dizilimde seçilen karakterin kartı: kim olduğu, gücü, durduğu sıranın etkisi ve iki düğme.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;
  // onField: sahaya al / yedeğe al düğmesi (yoksa düğme çıkmaz)
  G.pickCard = function (id, { theme, onGrow, onField }) {
    const c = S.get().chars[id], at = S.get().team[id], p = G.bench.preview(c), row = at && D.rows[at.depth];
    return h('div.pick-card', null, G.sprites.portrait(S.lookOf(c), 48),
      h('div.who', null, h('b', null, c.name), h('small.kind', null, `${D.races[c.race].name} ${D.classes[c.cls].name}`), h('small', null, T`Sv ${p.level}`, ' · ', T`Güç ${G.lang.num(S.power(p, G.bonds.edge(c, theme)))}`)),
      h('small.about', null, row ? `${row.name}: ${row.hint}.` : D.classes[c.cls].desc),
      h('div.pick-acts', null, h('button', { 'data-k': 'grow', onclick: onGrow }, T`Geliştir`), onField && h('button' + (at ? '' : '.primary'), { 'data-k': 'field', onclick: onField }, at ? T`Yedeğe al` : T`Sahaya al`)));
  };
})();
