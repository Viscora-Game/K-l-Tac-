// Savaş üst çubuğu: iki tarafın toplam canı, süre, hız, duraklatma ve sonuca geçme.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;

  G.battleHud = function (index, st, { onPause, onSkip, onQuit }) {
    const boss = st.enemies.map((e) => D.enemies[e[0]]).find((e) => e.boss);
    const side = (cls, name) => { const fill = h('i'), lag = h('i.lag'); return { fill, lag, el: h('div.team.' + cls, null, h('b', null, name), h('div.meter', { role: 'img', 'aria-label': T`${name} toplam canı` }, lag, fill)) }; };
    const ally = side('ally', T`Ekibin`), foe = side('foe', boss ? boss.name : T`Düşmanlar`), time = h('span'), trait = st.rule || D.events[st.theme];
    const speed = h('button', { onclick: () => { const v = { 1: 2, 2: 4, 4: 1 }[S.opt('speed')] || 1; S.setOpt('speed', v); label(); } }), pause = h('button', { onclick: onPause }, T`Durdur`);
    const label = () => { speed.textContent = S.opt('speed') + '×'; speed.setAttribute('aria-label', T`Savaş hızı ${S.opt('speed')} kat`); };
    label(); const skip = st.tower ? { el: null, tick() {} } : G.skipButton(onSkip); // kulede Atla yok, enerji harcanmaz
    const veil = h('div.veil', { role: 'dialog', 'aria-label': T`Duraklatıldı`, hidden: true }, h('b', null, T`Duraklatıldı`), h('button.primary', { onclick: onPause }, T`Devam et`), h('button', { onclick: onQuit }, st.tower ? T`Çekil, yenilgi sayılır` : T`Savaştan çekil`));
    const el = h('header.battle-hud', null, ally.el, h('div.mid', null, h('b', null, st.tower ? T`Kat ${st.tower}` : st.name), h('div.when', null, time, trait && h('span.trait', { title: trait.desc }, trait.name))), foe.el, h('div.tools', null, speed, pause, skip.el));
    return { el, veil,
      update(a, f, left) { skip.tick(); ally.fill.style.width = ally.lag.style.width = a * 100 + '%'; foe.fill.style.width = foe.lag.style.width = f * 100 + '%'; const t = T`${Math.max(0, Math.ceil(left))} sn`; if (time.textContent !== t) time.textContent = t; },
      paused(on) { veil.hidden = !on; if (on) veil.querySelector('button').focus({ preventScroll: true }); pause.textContent = on ? T`Devam` : T`Durdur`; },
      over() { pause.disabled = true; } }; // sonuç belli: artık çekilip kazanılan bölümü yitirmek yok
  };
})();
