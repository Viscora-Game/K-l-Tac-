// Ekip ekranı: solda kadro, ortada seçili karakter, sağda eşya / gelişim / yetenek sekmeleri.
// Bir dokunuş yalnızca değişen bölümü yeniler. arg: { id, tab, back, from } (back: dönülecek dizilimin bölümü, from: 'endless' nöbetten gelindi)
(function () {
  const G = globalThis.G, S = G.state, { h, fill, slide } = G.ui, { screens, go } = G.app;
  const TABS = { gear: T`Eşya`, growth: T`Gelişim`, skills: T`Yetenek` }, ORDER = Object.keys(TABS);
  let sel = 'hero', slot = 'weapon', tab = 'gear', uid = null;

  screens.roster = (arg) => {
    const o = arg || {}; if (o.id) sel = o.id; if (o.tab) tab = o.tab; if (!S.get().chars[sel]) sel = 'hero';
    const strip = h('div.strip'), center = h('div.center'), tabs = h('div.tabbar', { role: 'tablist' }), body = h('div.panel.body', { role: 'tabpanel' });
    const back = o.from ? () => go(o.from) : o.back != null ? () => go('prep', o.back) : null, suit = h('button', { 'data-sfx': 'equip', title: T`Çantadaki en iyi eşyaları bütün ekibe dağıtır`, onclick: () => suitUp() }, T`Ekibi kuşat`);
    const el = h('section.roster', null, h('div.left', null, strip, h('div.left-foot', null, suit, back && h('button', { onclick: back }, o.from ? T`Nöbete dön` : T`Dizilime dön`))), center, h('div.right', null, tabs, body));
    let hero = null, live = false;
    const char = () => S.get().chars[sel], focus = (k) => { const n = el.querySelector(`[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); };

    function paintHero(from) {
      if (hero) hero.stop();
      hero = G.heroPanel(char(), tab === 'gear' ? slot : null, {
        onSlot: (k) => { slot = k; tab = 'gear'; uid = null; paintHero(); paintBody(); }, onStep: step,
        field: G.squad.button(sel, () => { const box = G.squad.chooser(sel, () => { all(); focus('field'); }); hero.el.append(box); box.querySelector('button').focus({ preventScroll: true }); }, () => all()),
      });
      fill(center, hero.el); if (live) { hero.start(); if (from) slide(hero.el, from); }
    }
    function setTab(k) { const d = ORDER.indexOf(k) - ORDER.indexOf(tab); if (!d) return; tab = k; paintHero(); paintBody(d); }
    function paintBody(from) {
      const c = char(), ready = S.upgrades(sel);
      fill(tabs, ORDER.map((k) => h('button', { role: 'tab', 'data-k': 't-' + k, 'aria-selected': String(k === tab), onclick: () => setTab(k) }, TABS[k], ready[k] && h('i.dot', { role: 'img', 'aria-label': T`Geliştirme hazır` }))));
      fill(body, tab === 'gear' ? G.gearPanel(c, slot, uid, { pick: (u) => { uid = u; paintBody(); }, re: (u) => { uid = u || null; all(); }, onMerge: () => { const list = G.forge.mergeAll(); uid = null; all('star'); report(G.mergeReport, list); }, onSell: () => report((list, done) => G.sellReport(list, () => { G.gear.sellSpare(); uid = null; done(); all(); }, done), G.gear.spare()) }) : tab === 'growth' ? G.growthPanel(c, all) : G.skillPanel(c));
      if (from) { body.scrollTop = 0; slide(body.firstChild, from); }
    }
    const paintStrip = () => { fill(strip, G.squad.strip(sel, pick)); suit.disabled = !G.gear.pending(); suit.classList.toggle('primary', !suit.disabled); };
    function suitUp() { const r = G.gear.equipTeam(); uid = null; all('level'); report(G.gearReport, r); }
    function report(make, data) { const box = make(data, () => { box.remove(); focus('t-' + tab); }); hero.el.append(box); box.querySelector('button').focus({ preventScroll: true }); }
    function all(kind) { G.hud.draw('roster', go); paintStrip(); paintHero(); paintBody(); if (kind) hero.glow(kind); }
    function pick(id) {
      if (id === sel) return; const list = G.squad.order(), d = list.indexOf(id) - list.indexOf(sel);
      sel = id; uid = null; paintStrip(); paintHero(d); paintBody(d); show();
    }
    const show = () => { const on = strip.querySelector('[aria-pressed=true]'); if (on) on.scrollIntoView({ block: 'nearest' }); };
    function step(d) { const list = G.squad.order(); pick(list[(list.indexOf(sel) + d + list.length) % list.length]); }

    paintStrip(); paintHero(); paintBody();
    return { el, back, keys: (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) step(d); return !!d; }, mount() { live = true; hero.start(); show(); }, resize: () => hero.fit(), destroy: () => hero.stop() };
  };
})();
