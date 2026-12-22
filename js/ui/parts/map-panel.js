// Haritanın altındaki bölüm kartı: ad, düşmanlar, ödül ve giriş düğmesi.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, P = G.sprites;
  const KIND = { elite: T`Zorlu`, boss: T`Boss` };

  const prize = (icon, text) => h('span.prize', null, icon, text);
  // Eşya: boss bölümünde adıyla ve resmiyle büyük ödül, diğerlerinde nadirliğinin renginde kapalı kese (ne çıktığı sonuç ekranında görülür)
  const named = (base, rarity) => { const p = prize(P.icon({ base, rarity }, 30), D.items[base].name); p.style.color = D.rarities[rarity].color; return p; };
  const sealed = (rarity) => { const icon = P.ui('sack', 30), p = prize(icon, T`${1} eşya`); icon.classList.add('icon'); icon.style.borderColor = D.rarities[rarity].color; p.title = D.rarities[rarity].name; return p; };
  function rewards(st, first) {
    const list = [prize(P.ui('xp', 24), G.lang.num(st.xp)), prize(P.ui('coin', 24), G.lang.num(Math.round(st.gold * (first ? 1 : D.repeatDrop.goldMult))))];
    if (first && D.gems[st.kind]) list.push(prize(P.ui('gem', 24), `${D.gems[st.kind]}`));
    if (first && st.first.item) { const [base, rarity] = st.first.item; list.push(st.kind === 'boss' ? named(base, rarity) : sealed(rarity)); }
    if (first && st.first.shards) list.push(prize(P.ui('plus', 24), T`${st.first.shards} parça`));
    return list;
  }
  G.mapPanel = function (i, onEnter) {
    const st = D.stages[i], cleared = S.get().cleared, open = i <= cleared, first = i === cleared;
    const count = {}; st.enemies.forEach(([id]) => { count[id] = (count[id] || 0) + 1; });
    return h('div.stage-card.panel', null,
      h('div.stage-name', null, h('small', null, KIND[st.kind] && h('span.tag.' + st.kind, null, KIND[st.kind]), T`Bölüm ${i + 1}`, D.events[st.theme] && h('span.tag.event', { title: D.events[st.theme].desc }, D.events[st.theme].name)), h('h2', null, st.name), h('small.need', null, G.odds.need(st), G.odds.tag(st))),
      h('ul.foes', { 'aria-label': T`Düşmanlar` }, Object.keys(count).map((id) => { const met = G.bestiary.met(id), name = met ? D.enemies[id].name : T`Henüz karşılaşmadın`; return h('li', { title: name }, P.portrait(D.enemies[id].look, 48, !met), h('span', { 'aria-label': `${count[id]} ${name}` }, '×' + count[id])); })),
      h('div.prizes', null, h('small.dim', null, first ? T`İlk geçiş ödülü` : T`Ödül`), h('div', null, rewards(st, first || !open))),
      h('button.enter' + (first ? '.primary' : ''), { disabled: !open, onclick: onEnter }, !open && P.ui('lock', 24), !open ? T`Kilitli` : first ? T`Savaşa hazırlan` : T`Tekrar oyna`));
  };
})();
