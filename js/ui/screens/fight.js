// Savaş ekranı: simülasyonu sabit adımla ilerletir, olayları görüntüye aktarır.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, B = G.battle, { h, loop } = G.ui, { screens, go } = G.app;

  screens.fight = (index) => {
    const kule = index === 'kule', st = G.tower.stageAt(index), b = B.create(st, (Math.random() * 1e9) | 0, S.autoUlt()), canvas = h('canvas', { 'aria-hidden': 'true' }), box = h('div.field', null, canvas), end = h('div.verdict', { role: 'status', hidden: true });
    const cues = G.battleCues(b), pressed = new Set(), bar = G.ultBar(b, (u) => pressed.add(u.id));
    const view = G.battleView(b, st.theme, canvas), events = G.battleEvents(view, { onUlt: (u) => { cues.ult(u, pressed.delete(u.id), S.opt('speed')); } }), hud = G.battleHud(index, st, { onQuit: () => { if (kule) towerEnd(false); else go('prep', index); }, onPause: () => { if (b.over) return; paused = !paused; hud.paused(paused); }, onSkip: skip });
    G.bestiary.meet(st.enemies.map(([e]) => e));
    if (kule) G.tower.begin();
    let ask = null, paused = false, acc = 0, after = 0, done = false, stop = null;

    // Atla: sonucu belli olan savaşta bedava, sürende enerji harcar; yetmezse savaş durur ve enerji penceresi açılır
    function skip() { if (ask || done) return; if (!b.over && !G.energy.spend()) return openAsk(); B.runToEnd(b); finish(); }
    function openAsk() { const p = G.energyBox({ close: closeAsk, bought: closeAsk }); ask = { ...p, veil: h('div.veil', null, p.el) }; el.append(ask.veil); p.el.querySelector('[data-k=go-on]').focus({ preventScroll: true }); }
    function closeAsk() { if (!ask) return; ask.veil.remove(); ask = null; if (!done) hud.el.querySelector('[data-k=skip]').focus({ preventScroll: true }); }
    function towerEnd(win) { done = true; const res = G.tower.finish(win, b.units.filter((u) => u.charId).map((u) => ({ id: u.charId, part: u.dead ? 0 : u.hp / u.maxHp }))); G.track('tower_end', { floor: res.floor, success: win ? 1 : 0, rule: st.rule.id }); go('tower', { res }); }
    function finish() {
      if (done) return; if (kule) return towerEnd(b.win); done = true;
      const units = b.units.filter((u) => u.charId).map((u) => ({ id: u.charId, dealt: Math.round(u.dealt), healed: Math.round(u.healed), alive: !u.dead }));
      G.track('level_end', { level: index + 1, success: b.win ? 1 : 0, first_time: index === S.get().cleared ? 1 : 0, team_power: S.teamPower(st.theme), seconds: Math.round(b.time) });
      go('result', { index, res: S.finishStage(index, b.win), units, time: b.time, timeout: b.timeout });
    }
    function frame(real) {
      if (ask) ask.tick(); const held = paused || !!ask || G.screenLock.blocked() || G.coach.busy(), dt = held ? 0 : real * cues.update(real) * (b.over ? 1 : S.opt('speed'));
      acc += dt;
      while (acc >= B.DT) { acc -= B.DT; if (!b.over) { B.step(b); for (const u of b.units) if (!view.actors.has(u.id)) view.draw(0); events.push(b.events.splice(0)); } }
      events.update(dt); view.draw(dt); bar.update(); hud.update(view.total('ally'), view.total('enemy'), b.limit - b.time);
      if (!held && !b.over) G.coach.cue('fight');
      if (b.over && events.idle() && !held) {
        if (!after) { hud.over(); end.textContent = b.win ? T`Zafer` : b.timeout ? T`Süre doldu` : T`Yenilgi`; end.className = 'verdict ' + (b.win ? 'win' : 'lose'); end.hidden = false; G.sfx(b.win ? 'win' : 'lose'); if (b.win) view.cheer(); }
        after += dt; if (after > 1.5) finish();
      }
    }
    const fit = () => view.fit(box.clientWidth, box.clientHeight, hud.el.offsetHeight), hide = () => { if (document.hidden && !paused && !ask && !b.over) { paused = true; hud.paused(true); } };
    const el = h('section.fight', null, h('div.arena', null, box, cues.el, hud.el, end), bar.el, hud.veil);
    return { bare: true, music: [st.music || st.theme, st.kind === 'boss' ? 2 : 1], el, resize: fit,
      keys: (e) => !paused && !ask && !b.over && (cues.keys(e) || bar.keys(e)), back: () => { if (ask) closeAsk(); else if (!b.over) { paused = !paused; hud.paused(paused); } },
      mount() { fit(); document.addEventListener('visibilitychange', hide); stop = loop(frame); },
      destroy() { done = true; document.removeEventListener('visibilitychange', hide); if (stop) stop(); } };
  };
})();
