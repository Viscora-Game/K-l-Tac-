// Gelişim ve yetenek sekmeleri.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, P = D.progress, { h } = G.ui, { LABEL } = G.statBar, { stars } = G.heroPanel;
  const price = (n, enough) => h('span.cost' + (enough ? '' : '.short'), null, G.sprites.ui('coin', 24), G.lang.num(n));
  // Kaydı değiştirmeden bir üst durumun statlarını hesaplar
  // full: çubuğun dolu hâli (o yolun sonundaki statlar)
  const preview = (c, change, full) => { const now = S.charStats(c), next = S.charStats({ ...c, ...change }), end = S.charStats({ ...c, ...full }); return h('ul.stats-list', null, Object.keys(LABEL).filter((k) => next[k] > now[k]).map((k) => G.statBar(k, { value: next[k], base: now[k], delta: next[k] - now[k], max: end[k] }))); };

  G.growthPanel = function (c, re) {
    const gold = S.get().gold, need = P.xpNeed(c.level), star = P.starCost(c.stars), cap = S.levelCap(c), top = c.level >= P.maxLevel, wait = !top && c.level >= cap, steps = [1, Math.min(5, cap - c.level)].filter((n, i) => n > i), full = c.stars >= P.maxStars;
    return h('div.growth', null,
      h('section', null, h('div.head', null, h('h3', null, T`Seviye ${c.level}`), h('small.dim', null, top ? T`En yüksek seviye` : wait ? T`Seviye sınırında` : T`${G.lang.num(c.xp)}/${G.lang.num(need)} TP`)), h('div.bar.xp', null, h('i', { style: { width: (top || wait ? 100 : (c.xp / need) * 100) + '%' } })),
        wait && h('p.cap-note', null, G.sprites.ui('lock', 24), T`Bu yıldızla en çok ${cap}. seviye, artık TP almaz. Yıldızını yükselt ya da yedekten birini oynat.`),
        !top && !wait && h('div.pair', null, steps.map((n) => { const sum = S.trainCost(c, n); return h('button', { 'data-sfx': 'level', 'data-k': 'lv' + n, disabled: gold < sum, onclick: () => { S.train(c.id, n); re('level'); } }, h('span', null, T`+${n} sv`), price(sum, gold >= sum)); })), !top && !wait && preview(c, { level: c.level + 1 }, { level: cap })),
      h('section', null, h('div.head', null, h('h3', null, T`Yıldız`), stars(c)), !full && h('div.bar.part', null, h('i', { style: { width: Math.min(100, (c.shards / star.shards) * 100) + '%' } })),
        h('div.head', null, h('small.dim', null, full ? T`Bütün yıldızlar açık` : T`${c.shards}/${star.shards} karakter parçası`), !full && h('small.cap-up', null, T`Seviye sınırı ${cap} → ${P.starCap[c.stars]}`)),
        !full && h('button', { 'data-sfx': 'rare', 'data-k': 'star', disabled: c.shards < star.shards || gold < star.gold, onclick: () => { S.starUp(c.id); re('star'); } }, T`Yıldız yükselt`, price(star.gold, gold >= star.gold)), !full && preview(c, { stars: c.stars + 1 }, { stars: P.maxStars })));
  };
  G.skillPanel = (c) => h('ul.skills', null, h('li.big-skill', null, h('div', null, h('div.head', null, h('b', null, D.ults[D.classes[c.cls].ult].name), h('small.dim', null, T`Büyük yetenek`)), h('p', null, D.ults[D.classes[c.cls].ult].desc))), S.skillsOf(c).map((k) => h('li' + (k.known ? '' : '.off'), null, !k.known && G.sprites.ui('lock', 24), h('div', null, h('div.head', null, h('b', null, k.name), h('small.dim', null, k.known ? T`${k.cd} sn` : T`Seviye ${k.unlock}`)), h('p', null, k.desc)))));
})();
