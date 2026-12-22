// Savaşın büyük anları: yetenek adı şeridi, kısa ağır çekim ve boss hazırlık uyarısı.
(function () {
  const G = globalThis.G, D = G.data, { h, calm } = G.ui;

  G.battleCues = function (b) {
    const flee = h('button.flee', { hidden: true, 'data-sfx': 'none', onclick: () => { if (G.bosses.dodge(b)) G.sfx('drop'); } }, h('b', null, T`Kaç!`), h('small', null, T`İşaretli alandan çık`));
    const still = calm(), strip = h('div.cut-in', { hidden: true, 'aria-hidden': 'true' }), fill = h('i'), name = h('b'), tip = h('small'), warn = h('div.wrath', { hidden: true, role: 'status' }, name, h('div.meter', null, fill), tip);
    let left = 0, slow = 0, shown = null;
    // Ağır çekim yalnızca oyuncu kendi bastığında ve düşük hızda
    function ult(u, own, speed) {
      strip.replaceChildren(G.sprites.portrait(u.look, 96), h('span', null, h('small', null, u.name), h('b', null, D.ults[u.ult].name))); strip.hidden = false; left = 0.95;
      if (!still && strip.animate) strip.animate([{ transform: 'translateX(-40%)', opacity: 0 }, { transform: 'none', opacity: 1, offset: 0.22 }, { transform: 'translateX(2%)', opacity: 1, offset: 0.8 }, { transform: 'translateX(20%)', opacity: 0 }], { duration: 950, easing: 'ease-out' });
      if (own && !still && speed < 4) slow = 0.4;
    }
    // real: geçen gerçek süre; dönen değer savaş zamanının çarpanıdır
    function update(real) {
      left = Math.max(0, left - real); if (!left) strip.hidden = true;
      const boss = G.ults.charging(b);
      if (boss !== shown) { shown = boss; warn.hidden = !boss; if (boss) { name.textContent = boss.wrath.name; tip.textContent = b.units.some((u) => u.side === 'ally' && u.ult && !u.dead) ? T`Vuran bir büyük yetenek hazırlığı bozar` : T`Bütün ekibe vuracak, dayanın`; } }
      if (boss) fill.style.width = (1 - boss.charge / D.ultRules.wrath.time) * 100 + '%';
      flee.hidden = !b.zone || b.zone.dodged || b.auto;
      if (slow > 0) { slow -= real; return 0.3; } return 1;
    }
    return { el: [strip, warn, flee], ult, update, keys: (e) => (e.key === ' ' && !flee.hidden ? (flee.click(), true) : false) };
  };
})();
