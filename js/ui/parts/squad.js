// Kadro: soldaki karakter şeridi (sahadakiler üstte, yedekler altta) ve "kimin yerine" seçimi.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;
  const inField = () => S.get().order.filter((id) => S.get().team[id]), full = () => inField().length >= D.board.maxTeam;
  const face = (c, size) => G.sprites.portrait(S.lookOf(c), size);

  G.squad = {
    order: () => [...inField(), ...S.reserves()],
    strip(sel, pick) {
      const s = S.get(), rest = S.reserves();
      const card = (id) => {
        const c = s.chars[id];
        return h('button.card', { 'data-k': 'c-' + id, 'aria-pressed': String(id === sel), onclick: () => pick(id) }, face(c, 48),
          h('span', null, h('b', null, c.name), h('small', null, T`Sv ${c.level}`)), S.hasUpgrade(id) && h('i.dot', { role: 'img', 'aria-label': T`Geliştirme hazır` }));
      };
      return [h('h3', null, T`Sahada ${inField().length}/${D.board.maxTeam}`), ...inField().map(card), ...(rest.length ? [h('h3', null, T`Yedek`), ...rest.map(card)] : [])];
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
