// Çanta: seçili karakterin seçili yuvaya takabildiği eşyalar; altta seçilen eşyanın farkı ve düğmeleri.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, { LABEL } = G.statBar;
  const { low } = G.lang;

  let armed = null; // değerli eşya iki dokunuşla satılır: ilki sorar

  // Takılı eşyaya göre artış/azalış
  function diff(it, worn) {
    const a = S.itemStats(it), b = worn && worn !== it ? S.itemStats(worn) : {}, keys = Object.keys(LABEL).filter((k) => a[k] || b[k]);
    return h('ul.stats-list', null, keys.map((k) => { const v = a[k] || 0, o = b[k] || 0, other = worn && worn !== it; return G.statBar(k, { value: v, base: other ? Math.min(v, o) : v, delta: worn !== it ? v - o : 0, was: other ? o : null, max: Math.max(v, o) * 1.15 }); }));
  }
  // Karakterin bu yuvaya neler takabildiği: "Kılıç, Balta" ya da "Hafif, Orta"
  function kinds(c, slot) {
    const cls = D.classes[c.cls]; if (slot === 'weapon') return cls.weapons.map((k) => D.weaponTypes[k]).join(', ');
    return cls.maxWeight[slot] ? Object.values(D.weights).filter((w) => w.rank <= D.weights[cls.maxWeight[slot]].rank).map((w) => w.name).join(', ') : '';
  }
  // pick(uid): seçim, re(uid): kayıt değişti, onMerge(): hepsini birleştir, onSell(): fazlalıkları sat
  G.gearPanel = function (c, slot, uid, { pick, re, onMerge, onSell }) {
    const s = S.get(), worth = S.worthFor(c), worn = c.equip[slot] ? S.getItem(c.equip[slot]) : null, now = worn ? worth(worn) : 0;
    const list = s.items.filter((i) => D.items[i.base].slot === slot && (i === worn || S.canEquip(c, i).ok)).sort((a, b) => (b === worn) - (a === worn) || worth(b) - worth(a));
    const cur = list.find((i) => i.uid === uid) || worn || list[0], spare = G.forge.ready() ? 0 : G.gear.spare().length, top = h('div.bag-top', null, h('h3', null, D.slots[slot], ' ', h('small', null, kinds(c, slot))), G.forge.ready() && h('button.primary', { 'data-k': 'merge-all', 'data-sfx': 'rare', title: T`Çantadaki bütün üçlüleri birleştirir`, onclick: onMerge }, T`Hepsini birleştir`), spare > 0 && h('button', { 'data-k': 'sell-all', title: T`İşe yaramayan sıradan eşyaları toplu satar`, onclick: onSell }, T`Sıradanları sat`));
    if (!cur) return h('div.bag', null, top, h('p.none', null, T`${c.name} için ${low(D.slots[slot])} yok. Bölümleri geçtikçe eşya kazanırsın.`, s.cleared > 0 && h('span.row', null, h('button', { onclick: () => G.app.go('shop') }, T`Mağazaya git`))));
    const cell = (i) => { const owner = S.wearerOf(i.uid), up = !owner && worth(i) > now + 0.01;
      return h('button.gear', { 'data-k': 'i-' + i.uid, 'aria-pressed': String(i === cur), 'aria-label': T`${D.items[i.base].name}, ${D.rarities[i.rarity].name}, seviye ${i.lvl || 1}${up ? T`, takılıdan iyi` : ''}`, onclick: () => { armed = null; pick(i.uid); }, style: `--rarity: ${D.rarities[i.rarity].color}` },
        G.sprites.portraitItem(i, 40), h('small', null, T`Sv ${i.lvl || 1}`), owner && h('i.owner', null, G.sprites.portrait(S.lookOf(owner), 24)), up && h('i.better', { 'aria-hidden': 'true' }, '▲')); };
    const r = D.rarities[cur.rarity], dear = ['epic', 'legend'].includes(cur.rarity), sure = armed === cur.uid, owner = S.wearerOf(cur.uid), mine = cur === worn, m = G.forge.info(cur), can = m && m.have >= m.need;
    return h('div.bag', null, top, h('div.grid', null, list.map(cell)),
      h('div.detail', null, h('div', null, h('b', { style: { color: r.color } }, D.items[cur.base].name), h('small.dim', null, T` ${r.name}, sv ${cur.lvl || 1}`), diff(cur, worn), owner && !mine && h('small.warn', null, T`Şu an ${owner.name} kullanıyor`)),
        h('div.row', null, mine ? h('button', { 'data-k': 'off', onclick: () => { S.unequip(c.id, slot); re(cur.uid); } }, T`Çıkar`) : h('button.primary', { 'data-k': 'on', 'data-sfx': 'equip', onclick: () => { S.equip(c.id, cur.uid); re(cur.uid); } }, T`Tak`),
          m && h('button.merge', { 'data-k': 'merge', 'data-sfx': 'rare', disabled: !can, title: T`Aynı eşyadan ${m.need} tane birleşince ${low(D.rarities[m.to].name)} olur`, onclick: () => { G.forge.merge(cur.uid); re(cur.uid); } }, T`Birleştir ${m.have}/${m.need}`),
          !owner && h('button' + (sure ? '.danger' : ''), { 'data-k': 'sell', 'data-sfx': dear && !sure ? null : 'coin', onclick: () => { if (dear && !sure) { armed = cur.uid; pick(cur.uid); } else { armed = null; S.sell(cur.uid); re(); } } }, sure ? T`Emin misin?` : T`Sat ${G.lang.num(D.sellPrice(cur))}`))));
  };
})();
