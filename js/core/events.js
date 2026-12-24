// Bölge olayı ve kule katı kuralları (data/events.js, data/tower.js). Olay hasarını önce kalkan emer; kimseyi öldürmez, en az 1 can bırakır; boss'lar payın çeyreğini alır.
(function () {
  const G = globalThis.G, D = G.data, BOSS = 0.25;
  const start = (stage) => { const e = stage.rule || D.events[stage.theme]; return e ? { ...e, left: e.first || 0, told: false } : null; };
  // Sürekli özelliğin katı; bölgede yoksa 1
  const factor = (b, k) => (b.event && b.event[k]) || 1;
  // Vuruşun gücü: ağaçlar uzaktan vuruşu keser, canı azalan son gücüyle vurur
  function force(b, src) { const l = b.event && b.event.last; return factor(b, src.style === 'ranged' ? 'cover' : 'reach') * (src.struck ? 1 : factor(b, 'opening')) * (l && src.hp / src.maxHp < l[0] ? l[1] : 1); }
  const pace = (b, u) => u.buffs.reduce((v, f) => (f.stat === 'pace' ? v * f.mult : v), factor(b, 'pace'));
  // Kule: savaş kurulurken düşmanın boyu ve kalkanı, susan büyük yetenekler
  function open(b) {
    const e = b.event; if (!e) return;
    for (const u of b.units) { if (e.silent) u.ult = u.wrath = null; if (u.side === 'enemy' && e.foe) { u.maxHp = u.hp = Math.round(u.maxHp * e.foe.hp); u.atk *= e.foe.atk; u.big *= e.foe.big; u.noStun = u.noStun || !!e.foe.noStun; } if (u.side === 'enemy' && e.ward) { u.shield = Math.round(u.maxHp * e.ward); G.battle.rules.emit(b, 'shield', { id: u.id, shield: u.shield }); } }
  }
  // Kimseyi öldürmeyen kural hasarı; önce kalkan emer
  function sting(b, u, n) { const soak = Math.min(u.shield, Math.round(n)), loss = Math.min(u.hp - 1, Math.round(n) - soak); if (soak + loss <= 0) return; u.shield -= soak; u.hp -= loss; G.battle.rules.emit(b, 'hit', { id: u.id, src: null, n: soak + loss, crit: false, dot: true, color: b.event.color, hp: u.hp, shield: u.shield }); }
  // Vuruş indi: diken vuranı yakar, kan taşı iyileştirir
  function struck(b, src, t, n) {
    const e = b.event; src.struck = true; if (!e || src.dead) return;
    if (e.thorns && src.style === 'melee') sting(b, src, n * e.thorns); if (e.leech) G.battle.rules.mend(b, null, src, n * e.leech);
  }
  // Biri düştü: ruhu takımına güç verir. Üst üste binmez, süre yenilenir
  function fell(b, t) {
    const e = b.event, R = G.battle.rules; if (!e || t.owner) return;
    if (e.burst) { const near = b.units.filter((u) => !u.dead && R.dist(u, t) <= 1); tell(b, e, near); for (const u of near) sting(b, u, u.maxHp * e.burst * (u.boss ? BOSS : 1)); }
    if (e.kind !== 'spirit') return; const list = R.mates(b, t); if (!list.length) return;
    for (const u of list) { u.buffs = u.buffs.filter((f) => !f.spirit); u.buffs.push({ stat: 'atk', mult: 1 + e.share, left: e.dur, spirit: true }); } tell(b, e, list);
  }
  const tell = (b, e, list, lane = null) => { G.battle.rules.emit(b, 'event', { name: e.quiet && e.told ? '' : e.name, kind: e.kind, color: e.color, lane, targets: list.map((u) => u.id) }); e.told = true; };
  const extreme = (list, f) => list.reduce((a, u) => (f(u) > f(a) ? u : a));

  function targets(b, e) {
    const live = b.units.filter((u) => !u.dead), sides = ['ally', 'enemy'].map((s) => live.filter((u) => u.side === s)).filter((l) => l.length);
    if (e.kind === 'lane') { const lane = Math.floor(b.rand() * D.board.lanes); return { list: live.filter((u) => u.lane === lane), lane }; }
    if (e.kind === 'strongest') return { list: sides.map((l) => extreme(l, (u) => u.hp)) };
    if (e.kind === 'back') return { list: sides.map((l) => extreme(l, (u) => (u.side === 'ally' ? -u.x : u.x))) };
    if (e.kind === 'shield') return { list: sides.map((l) => extreme(l, (u) => -u.hp / u.maxHp)) };
    if (e.kind === 'gild') return { list: sides.map((l) => l.filter((u) => !u.noStun)).filter((l) => l.length).map((l) => extreme(l, (u) => u.atk)) };
    if (e.kind === 'drown') return { list: live.filter((u) => u.hp < u.maxHp) };
    if (e.kind === 'sleep') return { list: sides.map((l) => l.filter((u) => !u.noStun)).filter((l) => l.length).map((l) => l[Math.floor(b.rand() * l.length)]) };
    return { list: live };
  }
  function tick(b, dt) {
    const e = b.event, R = G.battle.rules;
    if (e.kind === 'passive' || e.kind === 'spirit') { if (!e.told) tell(b, e, []); return; } // adı savaş başında bir kez yazar
    e.left -= dt; if (e.left > 0) return; e.left = e.every;
    const { list, lane = null } = targets(b, e); tell(b, e, list, lane);
    for (const u of list) {
      const n = (e.kind === 'drown' ? u.maxHp - u.hp : u.maxHp) * e.share * (u.boss ? BOSS : 1);
      if (e.kind === 'heal') R.mend(b, null, u, n);
      else if (e.kind === 'shield' || e.kind === 'gild') { u.shield = Math.max(u.shield, Math.round(n)); R.emit(b, 'shield', { id: u.id, shield: u.shield }); if (e.stun) { u.stun = Math.max(u.stun, e.stun); R.emit(b, 'stun', { id: u.id }); } }
      else if (e.kind === 'rage') u.buffs.push({ stat: 'atk', mult: 1 + e.share, left: e.dur });
      else if (e.kind === 'slow') u.buffs.push({ stat: 'pace', mult: 1 - e.share, left: e.dur });
      else if (e.kind === 'stun' || e.kind === 'sleep') { if (!u.noStun) { u.stun = Math.max(u.stun, e.share); R.emit(b, 'stun', { id: u.id }); } }
      else sting(b, u, n);
    }
    if (e.grow) e.share = Math.min(e.max, e.share + e.grow);
  }
  G.events = { start, open, struck, tick, factor, force, pace, fell };
})();
