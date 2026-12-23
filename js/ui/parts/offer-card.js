// Mağaza kartı: büyük çizim, ad ve fiyat. İçerik ve çıkma oranları karta değil, çizime dokununca açılan "i" penceresine yazılır.
(function () {
  const G = globalThis.G, D = G.data, { h } = G.ui, { num, clock } = G.lang, P = G.sprites;

  const bit = (icon, text) => h('li', null, P.ui(icon, 24), text);
  const inside = (o) => h('ul.inside', null, o.items > 0 && bit('chest', T`${o.items} eşya`), o.shards && bit('plus', T`${o.shards.join('-')} karakter parçası`), o.gold && bit('coin', T`${[].concat(o.gold).map((k) => num(G.shop.goldOf(k))).join('-')} altın`), o.gems && bit('gem', T`${o.gems} elmas`));
  // Oranlar eşya başınadır; kesin çıkan eşya ayrı yazılır
  function odds(o) {
    const keys = Object.keys(o.odds), sure = o.sure && D.rarities[o.sure], pct = (r) => Math.round(o.odds[r] * 100), color = (r) => D.rarities[r].color;
    return h('div.odds-box', null, sure && h('p.sure', { style: { color: sure.color } }, T`İlk eşya en az ${sure.name}`), h('small.dim', null, sure ? T`Diğer ${o.items - 1} eşyanın çıkma oranı` : T`Her eşyanın çıkma oranı`),
      h('div.odds-bar', { 'aria-hidden': 'true' }, keys.map((r) => h('i', { style: { flexGrow: String(pct(r)), background: color(r) } }))), h('ul.odds-row', null, keys.map((r) => h('li', { style: { color: color(r) } }, D.rarities[r].name, ' ', h('b', null, T`%${pct(r)}`)))));
  }
  G.offerInfo = (o, onClose) => h('div.camp-box.panel.offer-info', { role: 'dialog', 'aria-label': o.name }, h('header', null, P.ui('box-' + o.art, 64), h('div', null, h('h2', null, o.name), h('p.dim', null, o.cost.ad && G.ads.free() ? T`Günde üç kez açabilirsin.` : o.desc))), !!(o.items || o.shards || o.gold || o.gems) && inside(o), o.odds && odds(o), h('button.primary', { 'data-k': 'info-ok', onclick: onClose }, T`Tamam`));

  // on: { info(o), buy(o), watch(o), pay(o), short(birim) }. Dönen: { el, tick } (tick yalnız geri sayan kartta)
  G.offerCard = function (o, on) {
    const q = G.shop.quote(o.id), art = P.ui('box-' + o.art, 96); let foot, tick = null;
    if (q.unit === 'real') { const price = G.iap.price(o.cost.real); foot = G.iap.has(o.cost.real) ? h('div.wait', null, h('b', null, T`Sende var`)) : h('button.buy' + (price ? '.primary' : ''), { 'data-k': o.id, disabled: !price || G.iap.busy(), onclick: () => on.pay(o) }, price || T`Fiyat yükleniyor`); }
    else if (q.left) { const time = h('b', null, clock(q.left)); tick = (left) => { time.textContent = clock(left); }; foot = h('div.wait', { role: 'timer' }, h('small', null, q.unit === 'ad' ? T`Yeni haklara kalan` : T`Yeni hediyeye kalan`), time); }
    else if (q.unit === 'ad') { const ready = G.ads.ready(); foot = h('button.buy' + (ready ? '.primary' : ''), { 'data-k': o.id, disabled: !ready, onclick: () => on.watch(o) }, ready ? (G.ads.free() ? (o.energy ? T`Ücretsiz al` : T`Ücretsiz aç`) : T`Reklam izle`) : T`Reklam yükleniyor`, h('small', null, `${q.more}/${o.cost.ad}`)); }
    else if (q.unit === 'free') foot = h('button.buy.primary', { 'data-k': o.id, onclick: () => on.buy(o) }, T`Ücretsiz aç`);
    else foot = h('button.buy' + (q.ok ? '.primary' : '.short'), { 'data-k': o.id, title: q.ok ? null : q.unit === 'gems' ? T`Elmasın yetmiyor` : T`Altının yetmiyor`, onclick: () => (q.ok ? on.buy(o) : on.short(q.unit)) }, P.ui(q.unit === 'gems' ? 'gem' : 'coin', 24), num(q.price)); // yetmeyince nereden bulunacağına götürür
    const face = [art, h('b', null, o.name)], coins = o.tab === 'gold', plain = coins || o.energy || (q.unit === 'real' && o.gems); // altın, enerji ve elmas kartında gizli bilgi yok: miktar doğrudan yazar
    return { o, tick, el: h('li.offer.panel' + (q.unit === 'free' && q.ok ? '.gift' : ''), { style: `--tint: ${o.tint}` },
      plain ? h('div.face', null, face, h('span.amount', null, P.ui(coins ? 'coin' : o.energy ? 'bolt' : 'gem', 24), num(coins ? G.shop.goldOf(o.gold) : o.energy || o.gems))) : h('button.face', { 'data-k': 'i-' + o.id, 'aria-label': T`${o.name}: içinde ne var?`, onclick: () => on.info(o) }, face, h('i.i-mark', { 'aria-hidden': 'true' }, 'i')), foot) };
  };
})();
