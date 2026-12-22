// Ekip ekranı, mağaza gibi panellere ayrılır. Kadro: Sahada ve Yedek sekmeleri, büyük karakter kartları.
// Karta dokununca karakterin sayfası açılır: Eşya, Gelişim, Yetenek, Özellik.
// arg: { id, tab, back, from } (id ya da tab verilirse doğrudan karakter sayfası; back: dönülecek dizilimin bölümü, from: 'endless' nöbetten gelindi)
(function () {
  const G = globalThis.G, S = G.state, P = G.sprites, { h, fill, slide } = G.ui, { screens, go } = G.app;
  const TABS = { gear: T`Eşya`, growth: T`Gelişim`, skills: T`Yetenek`, traits: T`Özellik` }, ORDER = Object.keys(TABS), GROUPS = ['field', 'bench'];
  const icon = (k, c) => (k === 'gear' ? P.portraitItem({ base: (S.getItem(c.equip.weapon) || {}).base || 'sword' }, 26) : P.ui({ growth: 'power', skills: 'skill-' + G.data.classes[c.cls].ult, traits: 'team' }[k], 24));
  let sel = 'hero', slot = 'weapon', tab = 'gear', uid = null, group = 'field';

  screens.roster = (arg) => {
    const o = arg || {}; if (o.id) sel = o.id; if (o.tab) tab = o.tab; if (!S.get().chars[sel]) sel = 'hero';
    let page = !!(o.id || o.tab), hero = null, live = false; const direct = page; // direct: geri tuşu kadroya değil, gelinen yere döner
    const leave = o.from ? () => go(o.from) : o.back != null ? () => go('prep', o.back) : null;
    const tabs = h('div.tabbar.shop-tabs', { role: 'tablist' }), body = h('div.page', { role: 'tabpanel' }), el = h('section.roster', null, tabs, body);
    const char = () => S.get().chars[sel], focus = (k) => { const n = el.querySelector(`[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); };
    const dot = () => h('i.dot', { role: 'img', 'aria-label': T`Geliştirme hazır` });
    const leaveBtn = () => leave && h('button.leave', { onclick: leave }, o.from ? T`Nöbete dön` : T`Dizilime dön`);

    // Kadro
    function paintTeam(from) {
      const lists = { field: G.squad.field(), bench: S.reserves() }; if (!lists[group].length) group = 'field';
      const names = { field: T`Sahada ${lists.field.length}/${G.data.board.maxTeam}`, bench: T`Yedek ${lists.bench.length}` };
      fill(tabs, GROUPS.map((k) => h('button', { role: 'tab', 'data-k': 't-' + k, disabled: !lists[k].length, 'aria-selected': String(k === group), onclick: () => { if (k === group) return; group = k; paintTeam(k === 'bench' ? 1 : -1); focus('t-' + k); } }, names[k], lists[k].some(S.hasUpgrade) && dot())),
        G.gear.pending() ? h('button.primary.suit', { 'data-sfx': 'equip', title: T`Çantadaki en iyi eşyaları bütün ekibe dağıtır`, onclick: suitUp }, T`Ekibi kuşat`) : null, leaveBtn());
      fill(body, h('ul.members.' + group, null, lists[group].map((id) => h('li', null, G.squad.card(id, () => open(id)))))); if (from) slide(body.firstChild, from);
    }
    function open(id) { sel = id; uid = null; page = true; paintPage(1); focus('kadro'); G.coach.enter('roster'); }
    function close() { page = false; if (hero) hero.stop(); hero = null; group = S.get().team[sel] ? 'field' : 'bench'; G.hud.draw('roster', go); paintTeam(-1); focus('c-' + sel); }

    // Karakter sayfası
    function paintPage(from) {
      const c = char(), ready = S.upgrades(sel); if (hero) hero.stop(); hero = null;
      fill(tabs, h('button.who', { 'data-k': 'kadro', title: T`Kadroya dön`, 'aria-label': T`${c.name}, kadroya dön`, onclick: close }, h('i', { 'aria-hidden': 'true' }, '◀'), P.portrait(S.lookOf(c), 40), h('span', null, h('b', null, c.name), h('small', null, T`Sv ${c.level}`))),
        ORDER.map((k) => h('button', { role: 'tab', 'data-k': 't-' + k, 'aria-selected': String(k === tab), onclick: () => setTab(k) }, icon(k, c), TABS[k], ready[k] && dot())), leaveBtn());
      if (tab === 'skills' || tab === 'traits') fill(body, tab === 'skills' ? G.skillPanel(c) : G.traitsPanel(c));
      else {
        hero = G.heroPanel(c, tab === 'gear' ? slot : null, { onSlot: (k) => { slot = k; tab = 'gear'; uid = null; paintPage(); }, onStep: step,
          field: G.squad.button(sel, () => show(G.squad.chooser(sel, () => { all(); focus('field'); })), () => all()) });
        fill(body, h('div.with-hero', null, hero.el, h('div.panel.body', null, tab === 'gear' ? G.gearPanel(c, slot, uid, { pick: (u) => { uid = u; paintPage(); }, re: (u) => { uid = u || null; all(); }, onMerge: () => { const list = G.forge.mergeAll(); uid = null; all('star'); report(G.mergeReport, list); }, onSell: () => report((list, done) => G.sellReport(list, () => { G.gear.sellSpare(); uid = null; done(); all(); }, done), G.gear.spare()) }) : G.growthPanel(c, all))));
        if (live) hero.start();
      }
      if (from) { body.scrollTop = 0; slide(body.firstChild, from); }
    }
    function setTab(k) { const d = ORDER.indexOf(k) - ORDER.indexOf(tab); if (!d) return; tab = k; paintPage(d); focus('t-' + k); G.coach.enter('roster'); } // her sayfanın kendi öğreticisi var
    function step(d) { const list = G.squad.order(); sel = list[(list.indexOf(sel) + d + list.length) % list.length]; uid = null; paintPage(d); }

    function show(box) { el.append(box); box.querySelector('button').focus({ preventScroll: true }); }
    function report(make, data) { const box = make(data, () => { box.remove(); focus(page ? 't-' + tab : 't-' + group); }); show(box); }
    function suitUp() { const r = G.gear.equipTeam(); uid = null; all(); report(G.gearReport, r); }
    function all(kind) { el.querySelectorAll('.chooser').forEach((n) => n.remove()); G.hud.draw('roster', go); if (page) paintPage(); else paintTeam(); if (kind && hero) hero.glow(kind); }

    if (page) paintPage(); else { group = 'field'; paintTeam(); }
    return { el, back: () => (page && !direct ? close() : leave ? leave() : page ? close() : go('map')), keys: (e) => { const d = page && { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) step(d); return !!d; },
      mount() { live = true; if (hero) hero.start(); }, resize: () => hero && hero.fit(), destroy: () => hero && hero.stop() };
  };
})();
