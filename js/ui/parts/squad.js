// Kadro: karakter kartı, sahaya alma düğmesi ve "kimin yerine" seçimi.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;
  const inField = () => S.get().order.filter((id) => S.get().team[id]), full = () => inField().length >= D.board.maxTeam;
  const face = (c, size) => G.sprites.portrait(S.lookOf(c), size);

  G.squad = {
    order: () => [...inField(), ...S.reserves()],
    field: inField,
    // Kadro kartı: resim, ad, ırk ve sınıf, yıldız, seviye, güç
    card(id, open) {
      const c = S.get().chars[id], p = G.bench.preview(c); // yedek kartı, sahaya girince olacağı seviyeyi ve gücü gösterir
      return h('button.member.panel', { 'data-k': 'c-' + id, onclick: open }, h('span.pose', null, face(c, 96)),
        h('span.about', null, h('b', null, c.name), h('small', null, `${D.races[c.race].name} ${D.classes[c.cls].name}`), G.heroPanel.stars(c), h('span.nums', null, h('span', null, p.level > c.level ? T`Sahada Sv ${p.level}` : T`Sv ${c.level}`), h('span.pow', { title: T`Güç` }, G.sprites.ui('power', 20), G.lang.num(S.power(p))))),
        S.hasUpgrade(id) && h('i.dot', { role: 'img', 'aria-label': T`Geliştirme hazır` }));
    },
    // Sahaya alma ya da yedeğe çekme düğmesi. ask: takım doluyken yer açacak kişi sorulur
    button(id, ask, done) {
      if (S.get().team[id]) return h('button', { 'data-k': 'field', disabled: inField().length < 2, onclick: () => { S.unplace(id); done(); } }, T`Yedeğe al`);
      return h('button.primary', { 'data-k': 'field', onclick: () => { if (full()) ask(); else { S.autoPlace(id); done(); } } }, T`Sahaya al`);
    },
    chooser(id, done) {
      const s = S.get();
      const pick = (o) => h('button.stand-in', { onclick: () => { S.swap(id, o); done(); } }, face(s.chars[o], 48), h('b', null, s.chars[o].name), h('small.dim', null, T`Güç ${G.lang.num(S.power(s.chars[o]))}`));
      return h('div.chooser', { role: 'dialog', 'aria-label': T`Kimin yerine?` }, h('b', null, T`${s.chars[id].name} kimin yerine girsin?`), h('div', null, inField().map(pick)), h('button', { 'data-esc': true, onclick: () => done() }, T`Vazgeç`));
    },
  };
})();
