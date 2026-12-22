// Takım gücünü bölümün önerilen gücüyle karşılaştırır: zorluk etiketi ve dizilimdeki güç çubuğu.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, num = G.lang.num;
  const rate = (st) => S.teamPower(st.theme) / st.power, find = (st) => D.odds.find((o) => rate(st) >= o.from);

  G.odds = {
    tag: (st) => { const o = find(st); return h('span.tag.odds.' + o.id, null, o.name); },
    weak: (st) => ['hard', 'deadly'].includes(find(st).id), // önerilen güce yetişmiyor
    need: (st) => T`Önerilen güç ${num(st.power)}`,
    // Çubuktaki çentik önerilen gücü gösterir
    meter(st) {
      const o = find(st), top = 1.5;
      return h('div.power-check.' + o.id, null, h('div.head', null, h('span', null, T`Gücün`, ' ', h('b', null, num(S.teamPower(st.theme)))), G.odds.tag(st)),
        h('div.bar', { 'aria-hidden': 'true' }, h('i', { style: { width: Math.min(100, (rate(st) / top) * 100) + '%' } }), h('u', { style: { left: 100 / top + '%' } })), h('small.dim', null, G.odds.need(st)));
    },
  };
})();
