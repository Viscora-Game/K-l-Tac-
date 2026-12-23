// Mağazanın Depo sekmesi: seviyeler, sıradaki seviyenin getirdikleri ve tek yükseltme düğmesi.
(function () {
  const G = globalThis.G, D = G.data, { h } = G.ui, P = G.sprites, { num } = G.lang;
  // on: { done(), short(birim) }
  G.depotPanel = function (on) {
    const T0 = G.depot, lv = T0.level(), now = T0.now(), n = T0.next(), rate = G.idle.peek().goldRate, items = (x) => Math.floor(x.hours / D.idle.itemHours);
    const row = (icon, name, a, b) => h('li', null, P.ui(icon, 24), h('span', null, name), h('b', null, a, n && b !== a && h('i', { 'aria-hidden': 'true' }, '→'), n && b !== a && h('em', null, b)));
    const price = (icon, v, lack) => h('span.cost' + (lack ? '.lack' : ''), null, P.ui(icon, 24), num(v)), s = G.state.get();
    const act = !n ? h('p.depot-top', null, T`Depo en üst seviyede.`) : !n.open ? h('button', { 'data-k': 'depot-up', disabled: true }, P.ui('lock', 24), T`${n.stage}. bölümü geçince açılır`)
      : h('button.depot-up' + (n.ok ? '.primary' : ''), { 'data-k': 'depot-up', 'data-sfx': n.ok ? 'level' : null, title: n.lack === 'gold' ? T`Altının yetmiyor` : n.lack ? T`Elmasın yetmiyor` : null, onclick: () => { if (n.lack) on.short(n.lack); else if (T0.upgrade()) on.done(); } }, T`Yükselt`, price('coin', n.gold, s.gold < n.gold), price('gem', n.gems, s.gems < n.gems));
    return h('div.depot.panel', null, h('header', null, P.ui('box-camp', 64), h('div', null, h('h2', null, T`Depo seviyesi ${lv}`), h('p.dim', null, T`Nöbet sandığı daha geç dolar, sen yokken daha çok birikir.`))),
      h('ol.depot-steps', null, T0.levels.map((x, i) => h('li' + (i < lv ? '.on' : ''), { 'aria-current': i === lv - 1 ? 'step' : null }, h('b', null, T`Sv ${i + 1}`), h('small', null, T`${x.hours} sa`)))),
      h('ul.depot-gains', null, row('lock', T`Dolma süresi`, T`${now.hours} sa`, n && T`${n.hours} sa`), row('coin', T`Dolu sandıkta altın`, num(rate * now.hours), n && num(rate * n.hours)), row('chest', T`Dolu sandıkta eşya`, String(items(now)), n && String(items(n))), row('plus', T`Dolu sandıkta parça`, String(now.shards), n && String(n.shards))), act);
  };
})();
