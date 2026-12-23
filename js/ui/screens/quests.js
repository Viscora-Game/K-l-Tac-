// Görevler: günlük görevler, başarımlar ve elmasın oyunda nereden geldiği. Yeni bölüm eklemek için TABS'e bir satır yeter.
(function () {
  const G = globalThis.G, D = G.data, Q = D.quests, { h, fill, slide } = G.ui, { screens, go } = G.app, P = G.sprites;

  screens.quests = (arg) => {
    const TABS = { daily: [T`Günlük görevler`, 'quest', daily], feats: [T`Başarımlar`, 'trophy', feats], gems: [T`Elmas kazan`, 'gem', () => G.gemWays(go)] }, ORDER = Object.keys(TABS), READY = { daily: G.quests.ready, feats: G.feats.ready };
    let tab = arg && TABS[arg.tab] ? arg.tab : 'daily', timer = 0, clock = null, left = 0, rows = G.featOrder();
    const tabs = h('div.tabbar.shop-tabs', { role: 'tablist' }), body = h('div', { role: 'tabpanel' }), el = h('section.shop.quests', null, tabs, body);
    const focus = (k) => { const n = el.querySelector(`[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); };

    function daily() {
      const v = G.quests.view(); if (!v) return h('p.quest-lock', null, P.ui('lock', 40), T`Günlük görevler ${Q.from}. bölümü geçince açılır.`);
      left = v.left; clock = h('b', null, G.lang.clock(left)); const take = (id) => () => { if (G.quests.claim(id)) { paint(); focus('t-daily'); } };
      return h('div.quest-page', null, h('p.quest-time', { role: 'timer' }, T`Yeni görevlere kalan`, ' ', clock), h('ul.quest-list', null,
        v.list.map((x) => G.questRow(x, { ...x.q, onGo: () => go(...x.q.go), onClaim: take(x.q.id) })),
        G.questRow(v.all, { id: 'all', icon: 'chest', name: T`Günün ödülü`, note: T`Üç görevi de bitir.`, onClaim: take('all') })));
    }
    function feats() { return G.featList(rows, go, (id) => { if (G.feats.claim(id)) { paint(); focus('q-' + id); } }); }
    function paint(from) {
      clock = null;
      fill(tabs, ORDER.map((k) => h('button', { role: 'tab', 'data-k': 't-' + k, 'aria-selected': String(k === tab), onclick: () => setTab(k) }, P.ui(TABS[k][1], 24), TABS[k][0], READY[k] && READY[k]() && h('i.dot', { role: 'img', 'aria-label': T`Görev ödülün hazır` }))));
      fill(body, TABS[tab][2]()); G.hud.draw('quests', go); if (from) slide(body.firstChild, from);
    }
    function setTab(k) { const d = ORDER.indexOf(k) - ORDER.indexOf(tab); if (!d) return; tab = k; rows = G.featOrder(); paint(d); focus('t-' + k); G.coach.enter('quests'); }
    // Gece yarısı liste kendiliğinden yenilenir
    function second() { if (!clock) return; const v = G.quests.view(); if (v.left > left) return paint(); left = v.left; clock.textContent = G.lang.clock(left); }
    paint();
    return { el, back: () => go('map'), mount() { timer = setInterval(second, 1000); }, destroy() { clearInterval(timer); } };
  };
})();
