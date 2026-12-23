// Mağaza: üstte sekmeler, altında kartlar. Teklifler js/data/shop.js'te, kartlar js/ui/parts/offer-card.js'te.
(function () {
  const G = globalThis.G, D = G.data, { h, fill, slide } = G.ui, { screens, go } = G.app, P = G.sprites;
  const TABS = { chest: [T`Sandıklar`, 'chest'], gold: [T`Altın`, 'coin'], gems: [T`Elmas`, 'gem'], depot: [T`Depo`, 'sack'] }, ORDER = Object.keys(TABS).filter((k) => k === 'depot' || D.shop.some((o) => o.tab === k)); // satılacak bir şeyi olmayan sekme çıkmaz: Elmas, satın alma eklenince kendiliğinden gelir

  screens.shop = (arg) => {
    let tab = (arg && ORDER.includes(arg.tab) && arg.tab) || 'chest', timer = 0, box = null, cards = [], loaded = false, gone = false, idle = 0; // loaded: ödüllü reklam hazır mıydı
    const tabs = h('div.tabbar.shop-tabs', { role: 'tablist' }), body = h('div.shelf', { role: 'tabpanel' }), el = h('section.shop', null, tabs, body);
    const list = () => D.shop.filter((o) => o.tab === tab && (!o.cost.ad || G.ads.on())), focus = (k) => { const n = el.querySelector(`[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); };

    function paint(from) {
      const short = (unit) => (ORDER.includes(unit) ? setTab(unit) : go('quests', { tab: 'gems' }));
      loaded = G.ads.ready(); cards = list().map((o) => G.offerCard(o, { info, buy, watch, short }));
      fill(tabs, ORDER.map((k) => h('button', { role: 'tab', 'data-k': 't-' + k, 'aria-selected': String(k === tab), onclick: () => setTab(k) }, P.ui(TABS[k][1], 24), TABS[k][0], k === 'chest' && G.shop.ready() && h('i.dot', { role: 'img', 'aria-label': T`Ücretsiz sandık hazır` }))));
      fill(body, tab === 'depot' ? G.depotPanel({ short, done: () => { paint(); focus('depot-up'); } }) : h('ul.offers.' + tab, { style: `--n: ${tab === 'chest' ? Math.ceil(cards.length / 2) : cards.length}` }, cards.map((c) => c.el)));
      G.hud.draw('shop', go); if (from) slide(body.firstChild, from);
    }
    // Altın yetmeyince de buraya gelinir; elmas yetmeyince Görevler'deki elmas yolları açılır
    function setTab(k) { const d = ORDER.indexOf(k) - ORDER.indexOf(tab); if (!d) return; tab = k; paint(d); focus('t-' + k); }
    // Saniyede bir yalnızca saat yenilenir; süre dolunca düğme kendiliğinden açılır
    function second() {
      if (box) return; if (G.ads.ready() !== loaded) return paint(); if (!loaded && ++idle % 10 === 0) G.ads.poll(); // internet geri geldiyse reklam burada beklerken de yüklenir
      for (const c of cards) if (c.tick) { const q = G.shop.quote(c.o.id); if (!q.left) return paint(); c.tick(q.left); }
    }

    function show(inner, shut, back) { box = h('div.veil', null, inner); box.shut = shut; box.back = back || shut; el.append(box); }
    function info(o) { if (box) return; const shut = () => { box.remove(); box = null; focus('i-' + o.id); }; show(G.offerInfo(o, shut), shut); focus('info-ok'); }
    async function watch(o) { const won = await G.ads.reward(); if (gone) { if (won) G.shop.buy(o.id); return; } if (box) box.shut(); if (won) buy(o); else paint(); } // izlenen reklamın ödülü her durumda verilir
    function buy(o) {
      if (box) return; const res = G.shop.buy(o.id); if (!res) return;
      const shut = () => { chest.stop(); box.remove(); box = null; paint(); focus(o.id); }, chest = G.chestOpen({ art: o.art, name: o.name, title: T`${o.name} açıldı`, res, onClose: shut });
      show(h('div.camp-box.panel.chest-box', { role: 'dialog', 'aria-label': o.name }, chest.el), shut, chest.back); chest.focus(); G.hud.draw('shop', go);
    }
    paint();
    return { el, back: () => (box ? box.back() : go('map')), mount() { timer = setInterval(second, 1000); }, destroy() { gone = true; clearInterval(timer); if (box) box.shut(); } };
  };
})();
