// Gelişim sekmesi: iki kutu, seviye ve yıldız. Her kutuda durum, kazanç ve tek iş.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, P = D.progress, { h } = G.ui, { LABEL, fmt } = G.statBar, { stars } = G.heroPanel;
  const price = (n, enough) => h('span.cost' + (enough ? '' : '.short'), null, G.sprites.ui('coin', 24), G.lang.num(n));
  // Bir üst durumun getirdiği artışlar; kaydı değiştirmeden hesaplanır
  const gains = (c, change, extra) => { const now = S.charStats(c), next = S.charStats({ ...c, ...change }); return h('ul.gains', null, Object.keys(LABEL).filter((k) => Math.round(next[k]) > Math.round(now[k])).map((k) => h('li.stat-' + k, null, h('b', null, '+' + fmt(k, next[k] - now[k])), LABEL[k])), extra); };

  function levelBox(c, re) {
    const gold = S.get().gold, need = P.xpNeed(c.level), cap = S.levelCap(c), top = c.level >= P.maxLevel, wait = !top && c.level >= cap, next = S.learns(c).find((k) => !k.known), open = !top && !wait, steps = [1, Math.min(5, cap - c.level)].filter((n, i) => n > i);
    return h('section', null, h('div.head', null, h('h3', null, T`Seviye ${c.level}`), h('small.dim', null, top ? T`En yüksek seviye` : wait ? T`Seviye sınırında` : T`${G.lang.num(c.xp)}/${G.lang.num(need)} TP`)),
      h('div.bar.xp', null, h('i', { style: { width: (open ? (c.xp / need) * 100 : 100) + '%' } })),
      wait && h('p.cap-note', null, G.sprites.ui('lock', 24), T`Devam etmek için yıldızını yükselt.`),
      open && gains(c, { level: c.level + 1 }, next && h('li.cap-up', null, T`${next.unlock}. seviyede: ${next.name}`)),
      open && h('div.pair', null, steps.map((n) => { const sum = S.trainCost(c, n), ok = gold >= sum; return h('button' + (ok && n === 1 ? '.primary' : ''), { 'data-sfx': 'level', 'data-k': 'lv' + n, disabled: !ok, onclick: () => { S.train(c.id, n); re('level'); } }, h('span', null, T`+${n} seviye`), price(sum, ok)); })));
  }
  function starBox(c, re) {
    const gold = S.get().gold, full = c.stars >= P.maxStars; if (full) return h('section', null, h('div.head', null, h('h3', null, T`Yıldız`), stars(c)), h('small.dim', null, T`Bütün yıldızlar açık`));
    const star = P.starCost(c.stars), rich = gold >= star.gold, ok = c.shards >= star.shards && rich;
    return h('section', null, h('div.head', null, h('h3', null, T`Yıldız`), stars(c)),
      h('div.bar.part', null, h('i', { style: { width: Math.min(100, (c.shards / star.shards) * 100) + '%' } }), h('span', null, T`${c.shards}/${star.shards} parça`)),
      gains(c, { stars: c.stars + 1 }, h('li.cap-up', null, T`Seviye sınırı ${S.levelCap(c)} → ${P.starCap[c.stars]}`)),
      h('button' + (ok ? '.primary' : ''), { 'data-sfx': 'rare', 'data-k': 'star', disabled: !ok, onclick: () => { S.starUp(c.id); re('star'); } }, h('span', null, T`Yıldız yükselt`), price(star.gold, rich)));
  }
  G.growthPanel = (c, re) => h('div.growth', null, levelBox(c, re), starBox(c, re));
})();
