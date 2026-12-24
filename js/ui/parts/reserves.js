// Dizilimdeki yedek listesi: küçük kartlar, güçlüden zayıfa sıralı; kadro büyüyünce süzgeç çıkar.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h, fill } = G.ui, MANY = 8; // bu sayıdan çok yedek varsa süzgeç görünür
  const style = (c) => D.classes[c.cls].style;
  const FILTERS = (theme) => [
    { id: 'all', name: T`Tümü`, keep: () => true },
    { id: 'melee', name: T`Ön`, title: T`Yakın dövüşçüler`, keep: (c) => style(c) === 'melee' },
    { id: 'ranged', name: T`Arka`, title: T`Menzilliler`, keep: (c) => style(c) === 'ranged' },
    { id: 'fit', name: '▲', title: T`Bu bölgede güçlü`, keep: (c) => G.bonds.fit(c, theme) > 0 },
  ];

  // onGrab(e, id, kayar mı): sürüklemeyi başlatır, onPick(id): dokunuş, kule: dinlenenler işaretli, bölge yatkınlığı yok
  G.reserves = function (theme, { onGrab, onPick, kule }) {
    const list = h('div.bench'), box = h('div.reserves'), filters = FILTERS(theme).filter((f) => !kule || f.id !== 'fit'); let on = 'all', last = null;
    const scrolls = () => list.scrollHeight > list.clientHeight + 1;
    function chip({ c, p }, sel) {
      return h('button.chip' + (kule && G.tower.rest(c.id) ? '.tired' : ''), { 'data-k': 'c-' + c.id, title: c.name, 'aria-label': `${c.name}, ${T`Sv ${p.level}`}`, 'aria-pressed': String(sel === c.id), onpointerdown: (e) => onGrab(e, c.id, scrolls()), onclick: () => onPick(c.id) },
        G.sprites.portrait(S.lookOf(c), 48), h('small', null, T`Sv ${p.level}`), G.passives.mark(c, theme), kule && G.towerRest(c.id));
    }
    function paint(sel) {
      last = sel; const y = list.scrollTop, all = S.reserves().map((id) => { const c = S.get().chars[id], p = G.bench.preview(c); return { c, p, pow: S.power(p, G.bonds.edge(c, theme)) }; }).sort((a, b) => b.pow - a.pow);
      if (all.length <= MANY) on = 'all'; const f = filters.find((x) => x.id === on), shown = all.filter((x) => f.keep(x.c));
      box.hidden = !all.length;
      fill(box, h('h3', null, T`Yedekler`, ' ', all.length), all.length > MANY ? h('div.filters', { role: 'group', 'aria-label': T`Yedekleri süz` }, filters.map((x) => h('button', { 'data-k': 'f-' + x.id, title: x.title, 'aria-label': x.title, 'aria-pressed': String(x.id === on), onclick: () => { on = x.id; list.scrollTop = 0; paint(last); } }, x.name))) : '', list);
      fill(list, shown.length ? shown.map((x) => chip(x, sel)) : h('p.dim', null, T`Burada yedek yok.`));
      list.scrollTop = y; const at = list.querySelector('[aria-pressed=true]'); // seçilenin kartı açılınca liste kısalır: seçilen yüz görünür kalsın
      if (at) { const a = at.getBoundingClientRect(), b = list.getBoundingClientRect(), k = b.height / list.offsetHeight || 1; if (a.bottom > b.bottom) list.scrollTop += (a.bottom - b.bottom) / k; else if (a.top < b.top) list.scrollTop -= (b.top - a.top) / k; }
      list.classList.toggle('scrolls', scrolls());
    }
    return { el: box, paint, count: () => S.reserves().length };
  };
})();
