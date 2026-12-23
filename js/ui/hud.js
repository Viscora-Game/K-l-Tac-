// Sol menü ve üst bilgi çubuğu.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;
  const MENU = [['map', T`Harita`, 'map'], ['roster', T`Ekip`, 'team'], ['quests', T`Görevler`, 'quest'], ['shop', T`Mağaza`, 'shop'], ['settings', T`Ayarlar`, 'gear']];

  // Üstteki sayılar: dokununca ne olduğunu ve nereden geldiğini söyler
  const ABOUT = {
    skull: () => T`Boss’lar bölge sonlarında bekler. Geçtiğin bölümleri tekrar oynayabilirsin.`,
    power: () => T`Sahadaki karakterlerin toplamı. Seviye, yıldız ve eşya artırır.`,
    coin: () => T`Seviye, yıldız ve sandık için harcanır. Savaşlardan ve nöbetten gelir.`,
    gem: () => T`Mağazadaki değerli sandıklar içindir. Boss ve zorlu bölümlerin ilk geçişinden, görev ve başarımlardan, nöbet rekorlarından ve günlük sandıktan gelir.`,
  };
  ABOUT.bolt = () => { const p = G.energy.peek(); return T`Savaşı atlamak ${D.energy.skip} enerji harcar, oynamak harcamaz. ${D.energy.minutes} dakikada 1 dolar.` + (p.left ? ' ' + T`Sıradaki ${G.lang.clock(p.left).slice(3)}` : ''); };
  const MORE = { bolt: [T`Mağazaya git`, 'shop', { tab: 'energy' }], coin: [T`Mağazaya git`, 'shop', { tab: 'gold' }], gem: [T`Elmas kazan`, 'quests', { tab: 'gems' }] }; // bu sayıların daha fazlası nerede
  let tip = null, timer = 0;
  function hide() { clearTimeout(timer); if (!tip) return; tip.box.remove(); tip.at.setAttribute('aria-expanded', 'false'); tip = null; document.removeEventListener('pointerdown', away, true); }
  function away(e) { if (!tip.at.contains(e.target) && !tip.box.contains(e.target)) hide(); }
  function about(at, icon, title, go) {
    const again = tip && tip.at === at; hide(); if (again) return;
    const app = document.getElementById('app'), a = at.getBoundingClientRect(), r = app.getBoundingClientRect();
    const box = h('div.res-tip.panel', { role: 'status', style: { top: a.bottom - r.top + 6 + 'px', right: Math.max(6, Math.min(r.width - 256, r.right - a.right)) + 'px' } }, h('b', null, title), ABOUT[icon](), MORE[icon] && h('button', { onclick: () => go(...MORE[icon].slice(1)) }, MORE[icon][0]));
    app.append(box); at.setAttribute('aria-expanded', 'true'); tip = { box, at }; document.addEventListener('pointerdown', away, true); timer = setTimeout(hide, 6000);
  }
  function res(icon, title, text, go) { const el = h('button.res', { title, 'aria-label': `${title}: ${text}`, 'aria-expanded': 'false', onclick: () => about(el, icon, title, go) }, G.sprites.ui(icon, 24), h('span', null, text)); return el; }
  // Enerji ekran açıkken de dolar: sayı arada bir tazelenir
  let energyAt = null; const energyText = () => { const p = G.energy.peek(); return `${p.n}/${p.max}`; };
  function energy(go) { energyAt = null; if (G.energy.free()) return null; energyAt = res('bolt', T`Enerji`, energyText(), go); energyAt.classList.add('energy'); return energyAt; }
  setInterval(() => { if (!energyAt || !energyAt.isConnected || document.hidden) return; const t = energyText(), n = energyAt.lastChild; if (n.textContent !== t) { n.textContent = t; energyAt.setAttribute('aria-label', `${T`Enerji`}: ${t}`); } }, 2000);
  function draw(screen, go) {
    hide(); const s = S.get(), hero = s.chars.hero, need = D.progress.xpNeed(hero.level), capped = hero.level >= S.levelCap(hero); // sınırdaki karakterin çubuğu dolu durur
    document.getElementById('top').replaceChildren(...[
      h('button.me', { title: T`Karakterini aç`, onclick: () => go('roster', { id: 'hero' }) }, G.sprites.portrait(S.lookOf(hero), 48), h('span', null, h('b', null, hero.name), h('small', null, T`Seviye ${hero.level}`), h('i.bar', null, h('i', { style: { width: (capped ? 100 : Math.min(100, (hero.xp / need) * 100)) + '%' } })))),
      energy(go), res('skull', T`Geçilen bölüm`, `${s.cleared}/${D.stages.length}`), res('power', T`Takım gücü`, G.lang.num(S.teamPower())), res('coin', T`Altın`, G.lang.num(s.gold), go), res('gem', T`Elmas`, G.lang.num(s.gems), go)].filter(Boolean));
    const alert = { roster: s.order.some((id) => S.hasUpgrade(id)) && T`Geliştirme hazır`, quests: (G.quests.ready() || G.feats.ready()) && T`Görev ödülün hazır`, shop: s.cleared > 0 && G.shop.ready() && T`Ücretsiz sandık hazır` };
    document.getElementById('nav').replaceChildren(...MENU.map(([id, label, icon]) =>
      h('button', { 'data-k': id, onclick: () => go(id), 'aria-current': screen === id ? 'page' : null }, G.sprites.ui(icon, 40), label, alert[id] && h('i.dot', { role: 'img', 'aria-label': alert[id] }))));
  }
  G.hud = { draw, hide };
})();
