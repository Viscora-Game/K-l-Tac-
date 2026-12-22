// Özellik sayfası: Irk, Sınıf, Köken ve Geçim kartları yan yana durur.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, P = G.sprites, { h } = G.ui, R = D.bondRules, { signed } = G.passives;

  const place = (theme) => D.biomes.find((b) => b.theme === theme).name, tone = (v) => (v > 0 ? '.up' : '.down');
  const thumb = (theme, size) => P.copy(P.memo('thumb:' + theme, () => P.bake(64, 48, (r) => G.env.backdrop(r, 64, 48, theme))), size, 'px thumb');
  const facts = (rows) => h('dl.facts', null, rows.map(([k, v, cls = '']) => h('div', null, h('dt', null, k), h('dd' + cls, null, v))));
  const card = (label, name, art, desc, ...more) => h('li.trait-card.panel', null, h('header', null, art, h('div', null, h('small', null, label), h('h3', null, name))), desc && h('p', null, desc), more);

  function race(c) {
    const r = D.races[c.race], rows = Object.keys(r.mult).map((k) => [G.statBar.LABEL[k], r.mult[k] - 1]).filter(([, v]) => Math.abs(v) > 0.001);
    return card(T`Irk`, r.name, P.portrait(S.lookOf(c), 48), r.desc, facts(rows.map(([k, v]) => [k, signed(v), tone(v)])));
  }
  function cls(c) {
    const k = D.classes[c.cls];
    return card(T`Sınıf`, k.name, P.ui('skill-' + k.ult, 40), k.desc, facts([[T`Dövüş`, k.style === 'melee' ? T`Yakın dövüş` : T`Uzaktan`], [T`Menzil`, T`${k.range} karo`], [T`Vuruş aralığı`, T`${G.lang.num(k.interval)} sn`], [T`En iyi yeri`, D.rows[k.prefRow].name]]));
  }
  function origin(c) {
    const o = G.bonds.origin(c), lands = (title, themes, v) => themes.length > 0 && h('section.lands', null, h('h4', null, title, h('b' + tone(v), null, T`Saldırı ${signed(v)}`)), h('ul', null, themes.map((t) => h('li', null, thumb(t, 40), h('span', null, place(t))))));
    return card(T`Köken`, o.name, o.strong.length ? thumb(o.strong[0], 48) : P.ui('map', 40), o.desc, lands(T`Güçlü olduğu yerler`, o.strong, R.strong), lands(T`Zorlandığı yerler`, o.weak, -R.weak));
  }
  function bond(c) {
    const mates = Object.keys(S.get().team).filter((id) => id !== c.id).map((id) => S.get().chars[id]), other = (x) => x.pair.find((k) => k !== c.race), mine = (list) => list.filter((x) => x.pair.includes(c.race));
    const tie = (x, v, word) => { const r = other(x), who = mates.filter((m) => m.race === r).map((m) => m.name);
      return h('li' + (v > 0 ? '.friend' : '.feud'), null, P.portrait({ race: r, cls: D.races[r].classes[0] }, 40), h('div', null, h('b', null, D.races[r].name), h('span' + tone(v), null, word + ' ' + signed(v))), h('p', null, x.why), h('small' + (who.length ? tone(v) : ''), null, who.length ? T`Sahada: ${who.join(', ')}` : T`Şu an sahada yok`)); };
    const ties = [...mine(D.friends).map((x) => tie(x, R.friend, T`Dost`)), ...mine(D.feuds).map((x) => tie(x, -R.feud, T`Geçimsiz`))];
    return card(T`Geçim`, ties.length ? T`Irk ilişkileri` : T`Herkesle anlaşır`, P.ui('team', 40), ties.length > 0 && T`Sahadaysa bütün takımın gücü değişir.`, h('ul.ties', null, ties));
  }
  G.traitsPanel = (c) => h('ul.trait-cards', null, race(c), cls(c), origin(c), bond(c));
})();
