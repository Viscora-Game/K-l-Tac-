// Mağaza: elmas ve altınla açılan sandıklar, günlük bedava hediye. Teklifler js/data/shop.js'te.
(function () {
  const G = globalThis.G, D = G.data, { h, fill } = G.ui, { screens, go } = G.app, { num, clock } = G.lang, P = G.sprites;

  screens.shop = () => {
    const grid = h('ul.offers'), el = h('section.shop', null, h('header', null, h('h2', null, T`Mağaza`), h('p.dim', null, T`Elmas nadirdir: boss’lar ilk yenilişte ${D.gems.boss}, zorlu bölümler ${D.gems.elite} verir. Sonsuz nöbette yeni rekorlar da elmas getirir.`)), grid);
    let timer = 0, box = null, waits = [], loaded = false, idle = 0; // waits: geri sayan tekliflerin saat ve çubukları; loaded: ödüllü reklam hazır mıydı

    const bit = (icon, text) => h('li', null, P.ui(icon, 24), text);
    const inside = (o) => h('ul.inside', null, o.items > 0 && bit('chest', T`${o.items} eşya`), o.shards && bit('plus', T`${o.shards.join('-')} karakter parçası`), o.gold && bit('coin', T`${num(G.shop.goldOf(o.gold))} altın`), o.gems && bit('gem', T`${o.gems} elmas`));
    // Oranlar eşya başınadır; kesin çıkan eşya ayrı yazılır
    function odds(o) {
      const keys = Object.keys(o.odds), sure = o.sure && D.rarities[o.sure], pct = (r) => Math.round(o.odds[r] * 100), color = (r) => D.rarities[r].color;
      return h('div.odds-box', null, sure && h('small.sure', { style: { color: sure.color } }, T`İlk eşya en az ${sure.name}`), h('small.dim', null, sure ? T`Diğer ${o.items - 1} eşyanın çıkma oranı` : o.items > 1 ? T`Her eşyanın çıkma oranı` : T`Çıkma oranı`),
        h('div.odds-bar', { 'aria-hidden': 'true' }, keys.map((r) => h('i', { style: { flexGrow: String(pct(r)), background: color(r) } }))), h('ul.odds-row', null, keys.map((r) => h('li', { style: { color: color(r) } }, D.rarities[r].name, ' ', h('b', null, T`%${pct(r)}`)))));
    }
    function price(o, q) {
      if (q.left) { const time = h('b', null, clock(q.left)), bar = h('i'), w = { o, time, bar }; waits.push(w); tick(w, q); return h('div.wait', { role: 'timer' }, h('small', null, q.unit === 'ad' ? T`Yeni haklara kalan` : T`Yeni hediyeye kalan`), time, h('span.bar', { 'aria-hidden': 'true' }, bar)); }
      if (q.unit === 'ad') return h('button.buy' + (G.ads.ready() ? '.primary' : ''), { 'data-k': o.id, disabled: !G.ads.ready(), onclick: () => watch(o) }, G.ads.ready() ? T`Reklam izle` : T`Reklam yükleniyor`, h('small', null, `${q.more}/${o.cost.ad}`));
      return h('button.buy' + (q.ok ? '.primary' : ''), { 'data-k': o.id, disabled: !q.ok, onclick: () => buy(o) }, q.unit === 'free' ? T`Ücretsiz aç` : [P.ui(q.unit === 'gems' ? 'gem' : 'coin', 24), num(q.price)]);
    }
    const offer = (o) => { const q = G.shop.quote(o.id); return h('li.offer.panel' + (q.unit === 'free' && q.ok ? '.gift' : ''), null, P.ui('box-' + o.art, 80), h('div.about', null, h('b', null, o.name), h('small.dim', null, o.desc), inside(o)), o.odds && odds(o), price(o, q)); };
    const paint = () => { waits = []; loaded = G.ads.ready(); fill(grid, D.shop.filter((o) => !o.cost.ad || G.ads.on()).map(offer)); G.hud.draw('shop', go); };
    function tick(w, q) { w.time.textContent = clock(q.left); w.bar.style.width = Math.max(0, 1 - q.left / 86400000) * 100 + '%'; }
    // Saniyede bir yalnızca saat yenilenir; süre dolunca düğme kendiliğinden açılır
    function second() { if (box) return; if (G.ads.ready() !== loaded) return paint(); if (!loaded && ++idle % 10 === 0) G.ads.poll(); // internet geri geldiyse reklam burada beklerken de yüklenir
      for (const w of waits) { const q = G.shop.quote(w.o.id); if (!q.left) return paint(); tick(w, q); } }

    async function watch(o) { if (await G.ads.reward()) buy(o); else paint(); }
    function buy(o) {
      if (box) return; const res = G.shop.buy(o.id); if (!res) return;
      const shut = () => { chest.stop(); box.remove(); box = null; paint(); const n = grid.querySelector(`[data-k="${o.id}"]`); if (n) n.focus({ preventScroll: true }); }, chest = G.chestOpen({ art: o.art, name: o.name, title: T`${o.name} açıldı`, res, onClose: shut });
      box = h('div.veil', null, h('div.camp-box.panel', { role: 'dialog', 'aria-label': o.name }, chest.el)); box.back = chest.back; box.shut = shut; el.append(box); chest.focus(); G.hud.draw('shop', go);
    }
    paint();
    return { el, back: () => (box ? box.back() : go('map')), mount() { timer = setInterval(second, 1000); }, destroy() { clearInterval(timer); if (box) box.shut(); } };
  };
})();
