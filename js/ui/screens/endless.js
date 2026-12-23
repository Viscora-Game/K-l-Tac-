// Sonsuz nöbet: ekip, kampın önünde bitmeyen dalgalarla savaşır. Kamp sandığı da buradan toplanır.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, B = G.battle, { h, loop } = G.ui, { screens, go } = G.app, num = G.lang.num;

  screens.endless = (arg) => { // arg.chest: sandık penceresi açık gelir
    const canvas = h('canvas', { 'aria-hidden': 'true' }), field = h('div.field', null, canvas), cueBox = h('div.cue-box'), barBox = h('div'), end = h('div.verdict.lose', { role: 'status', hidden: true }), toast = h('div.wave-toast', { role: 'status', hidden: true }), theme = G.endless.info().theme;
    const total = { gold: 0, xp: 0, gems: 0 }; let b = null, view, events, cues, bar, acc = 0, after = 0, shown = 0, over = null, stop = null, missed = null, report = 0; // missed: ekran kapalıyken geçen dalgalar hesaplanıyor

    const side = (cls, name) => { const fill = h('i'), lag = h('i.lag'); return { set: (v) => { fill.style.width = lag.style.width = v * 100 + '%'; }, el: h('div.team.' + cls, null, h('b', null, name), h('div.meter', null, lag, fill)) }; };
    const ally = side('ally', T`Ekibin`), foe = side('foe', T`Dalga`), wave = h('b'), best = h('span'), sum = h('p.wave-sum', { 'aria-label': T`Bu nöbette kazanılan` });
    const speed = h('button', { 'aria-label': T`Savaş hızı`, onclick: () => { S.setOpt('speed', { 1: 2, 2: 4, 4: 1 }[S.opt('speed')] || 1); speed.textContent = S.opt('speed') + '×'; } }, S.opt('speed') + '×'), purse = h('span');
    const head = h('header.battle-hud', null, ally.el, h('div.mid', null, wave, best), foe.el, h('div.tools', null, speed, h('button.primary', { 'data-k': 'take', onclick: openChest }, purse), h('button', { 'data-k': 'squad', onclick: openSquad }, T`Ekip`), h('button', { 'data-k': 'map', onclick: () => go('map') }, T`Harita`)));
    const arena = h('div.arena', null, field, cueBox, head, sum, toast, end), el = h('section.fight.endless', null, arena, barBox);

    // health: kadro değişince savaşanların canı yeni kadroya taşınır; ekip geri çekilince temizlenir
    const health = new Map();
    function regroup() {
      if (b.over) return fallBack(); for (const u of b.units) if (u.charId) health.set(u.charId, u.dead ? 0 : u.hp / u.maxHp);
      if (Object.keys(S.get().team).some((id) => health.get(id) !== 0)) begin(b.wave + (b.gap ? 1 : 0)); else fallBack();
    }
    function fallBack() { G.track('endless_end', { wave: b.wave }); health.clear(); begin(G.endless.retreat(b.wave)); }
    function begin(n) {
      b = G.endless.create(n, (Math.random() * 1e9) | 0, S.autoOpen(), passed, health); acc = after = 0; end.hidden = true;
      const pressed = new Set(); cues = G.battleCues(b); bar = G.ultBar(b, (u) => pressed.add(u.id), true); view = G.battleView(b, theme, canvas); events = G.battleEvents(view, { onUlt: (u) => cues.ult(u, pressed.delete(u.id), S.opt('speed')) });
      cueBox.replaceChildren(...cues.el); barBox.replaceChildren(bar.el); label(); fit();
    }
    function label() {
      const i = G.endless.info(), p = G.idle.peek(); wave.textContent = T`Dalga ${b.wave}`; best.textContent = i.best ? T`Rekor ${i.best}` : T`İlk nöbet`; purse.textContent = p.gold > 0 ? T`Topla ${num(p.gold)}` : T`Sandık`;
      sum.replaceChildren(...[['coin', total.gold, T`altın`], ['xp', total.xp, T`TP`], total.gems && ['gem', total.gems, T`elmas`]].filter(Boolean).map(([k, n, t]) => h('span', { title: t }, G.sprites.ui(k, 20), num(n))));
    }
    function passed(res) {
      total.gold += res.gold; total.xp += res.xp; total.gems += res.gems; if (report > 0) return label(); shown = 1.8; toast.hidden = false; G.sfx(res.gems || res.items.length ? 'rare' : 'coin'); if (res.items.length) shown = 3.2;
      toast.replaceChildren(h('b', null, T`Dalga ${res.wave} geçildi`), h('small', null, T`+${num(res.gold)} altın, +${num(res.xp)} TP` + (res.gems ? T`, +${res.gems} elmas` : '') + (res.items.length ? T`. Dalga sandığı: ${[...res.items.map((i) => D.items[i.base].name), ...res.shards.map((x) => T`${S.get().chars[x.id].name} parçası +${x.n}`)].join(', ')}` : '') + (res.levels.length ? T`. ${res.levels.map((id) => S.get().chars[id].name).join(', ')} seviye atladı` : ''))); label();
    }
    // Oyuncu yokken geçilen dalgalar: kısa rapor, sonra nöbet yeni rekorun gerisinden sürer
    function catchUp() {
      if (!missed.run(12)) return; const r = missed.res; missed = null; health.clear(); begin(G.endless.retreat(r.best)); if (!r.waves) return;
      total.gems += r.gems; label(); shown = report = 6; toast.hidden = false; toast.replaceChildren(h('b', null, T`Sen yokken ${r.waves} dalga geçildi`), h('small', null, (r.best > r.was ? T`Yeni rekor ${r.best}` : T`Rekor kırılamadı, hâlâ ${r.best}`) + (r.gems ? T`, +${r.gems} elmas` : '')));
    }
    function open(make, hold) { shut(); const from = document.activeElement, o = make(); over = { ...o, hold, from, veil: h('div.veil', null, o.el) }; el.append(over.veil); const n = o.el.querySelector('button:not(:disabled)'); if (n) n.focus({ preventScroll: true }); }
    function shut() { if (over) { over.stop(); over.veil.remove(); if (over.from && over.from.isConnected) over.from.focus({ preventScroll: true }); over = null; } }
    function openChest() { open(() => G.campBox(() => { shut(); label(); })); }
    function openSquad() { open(() => G.squadBox({ onClose: (changed) => { shut(); if (changed) regroup(); }, onRoster: () => go('roster', { from: 'endless' }) }), true); }

    function frame(real) {
      missed = missed || G.endless.away(); if (missed) return catchUp(); report -= real;
      const held = (over && over.hold) || G.screenLock.blocked() || G.coach.busy(), dt = held ? 0 : real * cues.update(real) * (b.over ? 1 : S.opt('speed')), was = b.wave;
      acc += dt; while (acc >= B.DT) { acc -= B.DT; if (!b.over) { B.step(b); for (const u of b.units) if (!view.actors.has(u.id)) view.draw(0); events.push(b.events.splice(0)); } }
      if (b.wave !== was) { view.forget(); b.log.length = 0; label(); }
      events.update(dt); view.draw(dt); bar.update(); ally.set(view.total('ally')); foe.set(view.total('enemy')); if (shown > 0 && (shown -= real) <= 0) toast.hidden = true;
      if (b.over && events.idle() && !held) { if (!after) { end.textContent = T`Ekip geri çekildi`; end.hidden = false; G.sfx('lose'); } after += dt; if (after > 1.8) fallBack(); }
      if (!held && !over) G.coach.cue('fight');
    }
    const fit = () => view.fit(field.clientWidth, field.clientHeight, head.offsetHeight);
    return { bare: true, music: [theme, 1], el, resize: fit, keys: (e) => !!b && !over && !b.over && (cues.keys(e) || bar.keys(e)), back: () => { if (over) over.back(); else go('map'); },
      mount() { begin(G.endless.retreat(G.endless.info().best)); stop = loop(frame); if (arg && arg.chest) openChest(); }, destroy() { shut(); if (stop) stop(); S.save(); } };
  };
})();
