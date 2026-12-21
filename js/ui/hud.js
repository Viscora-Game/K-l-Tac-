// Sol menü ve üst bilgi çubuğu.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;
  const MENU = [['map', T`Harita`, 'map'], ['roster', T`Ekip`, 'team'], ['shop', T`Mağaza`, 'shop'], ['settings', T`Ayarlar`, 'gear']];

  function res(icon, title, text) { return h('span.res', { title }, G.sprites.ui(icon, 24), h('span', { 'aria-label': `${title}: ${text}` }, text)); }
  function draw(screen, go) {
    const s = S.get(), hero = s.chars.hero, need = D.progress.xpNeed(hero.level), capped = hero.level >= S.levelCap(hero); // sınırdaki karakterin çubuğu dolu durur
    document.getElementById('top').replaceChildren(
      h('button.me', { title: T`Karakterini aç`, onclick: () => go('roster', { id: 'hero' }) }, G.sprites.portrait(S.lookOf(hero), 48), h('span', null, h('b', null, hero.name), h('small', null, T`Seviye ${hero.level}`), h('i.bar', null, h('i', { style: { width: (capped ? 100 : Math.min(100, (hero.xp / need) * 100)) + '%' } })))),
      res('skull', T`Geçilen bölüm`, `${s.cleared}/${D.stages.length}`), res('power', T`Takım gücü`, G.lang.num(S.teamPower())), res('coin', T`Altın`, G.lang.num(s.gold)), res('gem', T`Elmas`, G.lang.num(s.gems)));
    const alert = { roster: s.order.some((id) => S.hasUpgrade(id)) && T`Geliştirme hazır`, shop: s.cleared > 0 && G.shop.ready() && T`Ücretsiz sandık hazır` };
    document.getElementById('nav').replaceChildren(...MENU.map(([id, label, icon]) =>
      h('button', { 'data-k': id, onclick: () => go(id), 'aria-current': screen === id ? 'page' : null }, G.sprites.ui(icon, 40), label, alert[id] && h('i.dot', { role: 'img', 'aria-label': alert[id] }))));
  }
  G.hud = { draw };
})();
