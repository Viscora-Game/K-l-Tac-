// Eşya sekmesi: üstte seçilen eşyanın kartı (fark ve düğmeler), altında yuvaya uyan eşyalar.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, { LABEL } = G.statBar;
  const { low } = G.lang;

  let armed = null, page = ''; // değerli eşya iki dokunuşla satılır: ilki sorar

  // Takılı eşyaya göre artış/azalış
  function diff(it, worn) {
    const a = S.itemStats(it), b = worn && worn !== it ? S.itemStats(worn) : {}, keys = Object.keys(LABEL).filter((k) => a[k] || b[k]);
    return G.statBar.chips(keys.map((k) => ({ k, value: a[k] || 0, delta: worn !== it ? (a[k] || 0) - (b[k] || 0) : 0 })));
  }
  // Karakterin bu yuvaya neler takabildiği: "Kılıç, Balta" ya da "Hafif, Orta"
  function kinds(c, slot) {
    const cls = D.classes[c.cls]; if (slot === 'weapon') return cls.weapons.map((k) => D.weaponTypes[k]).join(', ');
    return cls.maxWeight[slot] ? Object.values(D.weights).filter((w) => w.rank <= D.weights[cls.maxWeight[slot]].rank).map((w) => w.name).join(', ') : '';
  }
  // pick(uid): seçim, re(uid): kayıt değişti, onMerge(): hepsini birleştir, onSell(): fazlalıkları sat
  G.gearPanel = function (c, slot, uid, { pick, re, onMerge, onSell }) {
    if (page !== c.id + slot) { page = c.id + slot; armed = null; } // başka karaktere ya da yuvaya geçince soru unutulur
    const s = S.get(), worth = S.worthFor(c), worn = c.equip[slot] ? S.getItem(c.equip[slot]) : null, now = worn ? worth(worn) : 0;
    const list = s.items.filter((i) => D.items[i.base].slot === slot && (i === worn || S.canEquip(c, i).ok)).sort((a, b) => (b === worn) - (a === worn) || worth(b) - worth(a));
    const free = (i) => { const o = S.wearerOf(i.uid); return !o || (!!s.team[c.id] && !s.team[o.id]); }; // sahadaki, yedektekinin eşyasını da alabilir
    const best = list.find((i) => i !== worn && free(i) && worth(i) > now + 0.01), cur = list.find((i) => i.uid === uid) || best || worn || list[0], spare = G.forge.ready() ? 0 : G.gear.spare().length;
    const bulk = G.forge.ready() ? h('button.primary', { 'data-k': 'merge-all', 'data-sfx': 'rare', title: T`Çantadaki bütün üçlüleri birleştirir`, onclick: onMerge }, T`Hepsini birleştir`) : spare > 0 && h('button', { 'data-k': 'sell-all', title: T`İşe yaramayan sıradan eşyaları toplu satar`, onclick: onSell }, T`Sıradanları sat`);
    const shop = () => s.cleared > 0 && h('button', { 'data-k': 'to-shop', onclick: () => G.app.go('shop') }, T`Mağazaya git`);
    if (!cur) return h('div.bag', null, h('div.none-box', null, h('b', null, D.slots[slot]), h('p', null, T`Bu yuva için eşyan yok.`), kinds(c, slot) && h('small.dim', null, T`Takabildiği: ${kinds(c, slot)}`), h('div.row', null, shop(), bulk)));
    const cell = (i) => { const owner = S.wearerOf(i.uid), up = i !== worn && free(i) && worth(i) > now + 0.01;
      return h('button.gear', { 'data-k': 'i-' + i.uid, 'aria-pressed': String(i === cur), 'aria-label': T`${D.items[i.base].name}, ${D.rarities[i.rarity].name}, seviye ${i.lvl || 1}${up ? T`, takılıdan iyi` : ''}`, onclick: () => { armed = null; pick(i.uid); }, style: `--rarity: ${D.rarities[i.rarity].color}` },
        G.sprites.portraitItem(i, 40), h('small', null, T`Sv ${i.lvl || 1}`), owner && h('i.owner', null, G.sprites.portrait(S.lookOf(owner), 24)), up && h('i.better', { 'aria-hidden': 'true' }, '▲')); };
    const r = D.rarities[cur.rarity], dear = ['epic', 'legend'].includes(cur.rarity), sure = armed === cur.uid, owner = S.wearerOf(cur.uid), mine = cur === worn, m = G.forge.info(cur), can = m && m.have >= m.need;
    // Üstte seçilen eşyanın kartı, altında bu yuvaya uyan bütün eşyalar
    return h('div.bag', null,
      h('div.item-card', { style: `--rarity: ${r.color}` }, h('span.item-art', null, G.sprites.portraitItem(cur, 56)),
        h('div.item-text', null, h('b', null, D.items[cur.base].name), h('small', null, T`${r.name}, seviye ${cur.lvl || 1}`), mine ? h('small.worn', null, T`Takılı`) : owner ? h('small.warn', null, T`Şu an ${owner.name} kullanıyor`) : m && !can && m.have > 1 ? h('small.dim', null, T`Birleşmeye ${m.have}/${m.need}`) : null),
        diff(cur, worn),
        h('div.row', null, mine ? h('button', { 'data-k': 'off', onclick: () => { S.unequip(c.id, slot); re(cur.uid); } }, T`Çıkar`) : h('button.primary', { 'data-k': 'on', 'data-sfx': 'equip', onclick: () => { S.equip(c.id, cur.uid); re(cur.uid); } }, T`Tak`),
          can && h('button.merge', { 'data-k': 'merge', 'data-sfx': 'rare', title: T`Aynı eşyadan ${m.need} tane birleşince ${low(D.rarities[m.to].name)} olur`, onclick: () => { G.forge.merge(cur.uid); re(cur.uid); } }, T`Birleştir`),
          !owner && h('button' + (sure ? '.danger' : ''), { 'data-k': 'sell', 'data-sfx': dear && !sure ? null : 'coin', onclick: () => { if (dear && !sure) { armed = cur.uid; pick(cur.uid); } else { armed = null; S.sell(cur.uid); re(); } } }, sure ? T`Emin misin?` : T`Sat ${G.lang.num(D.sellPrice(cur))}`))),
      h('div.bag-top', null, h('h3', { title: kinds(c, slot) }, D.slots[slot]), bulk),
      list.length > 1 ? h('div.grid', null, list.map(cell)) : h('div.none-box', null, h('p.dim', null, T`Çantanda bu yuvaya uyan başka eşya yok.`), shop()));
  };
})();
