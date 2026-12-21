// Toplu işlemlerin kısa özeti: "Ekibi kuşat" sonrası güç, "Hepsini birleştir" sonrası yeni eşyalar.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, num = G.lang.num;
  const box = (label, done, ...kids) => h('div.chooser.report', { role: 'dialog', 'aria-label': label }, h('h2', null, label), kids, h('button.primary', { 'data-k': 'report', 'data-esc': true, onclick: done }, T`Tamam`));

  G.gearReport = function (r, done) {
    const who = ({ id, from, to }) => { const c = S.get().chars[id], d = to - from; return h('li', { title: c.name }, G.sprites.portrait(S.lookOf(c), 48), h('b.' + (d > 0 ? 'up' : 'down'), null, `${d > 0 ? '+' : '-'}${num(Math.abs(d))}`)); };
    return box(T`Ekip kuşandı`, done, h('p.power', null, G.sprites.ui('power', 24), num(r.from), h('span', null, '→'), h('b', null, num(r.to))), h('ul', null, r.chars.map(who)));
  };
  // Toplu satış önce sorar; Vazgeç ve Esc satmadan kapatır
  G.sellReport = (items, yes, no) => h('div.chooser.report', { role: 'alertdialog', 'aria-label': T`Sıradanları sat` }, h('h2', null, T`Sıradanları sat`),
    h('p.power', null, G.sprites.ui('coin', 24), h('b', null, '+' + num(items.reduce((n, i) => n + D.sellPrice(i), 0)))), h('p', null, T`${items.length} sıradan eşya satılacak. Takılı, işe yarayan ve birleşmeye hazır olanlar kalır.`),
    h('div.row', null, h('button', { 'data-k': 'sell-no', 'data-esc': true, onclick: no }, T`Vazgeç`), h('button.primary', { 'data-k': 'sell-yes', 'data-sfx': 'coin', onclick: yes }, T`Sat`)));
  G.mergeReport = (items, done) => box(T`Yeni eşyalar`, done, h('ul', null, items.map((i) => h('li', { title: D.items[i.base].name }, G.sprites.icon(i, 44), h('b', { style: { color: D.rarities[i.rarity].color } }, D.rarities[i.rarity].name)))));
})();
