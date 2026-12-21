// Bölge olayı kuralları (data/events.js). Olay hasarını önce kalkan emer; kimseyi öldürmez, en az 1 can bırakır; boss'lar payın çeyreğini alır.
(function () {
  const G = globalThis.G, D = G.data, BOSS = 0.25;
  const start = (stage) => { const e = D.events[stage.theme]; return e ? { ...e, left: e.first } : null; };
  const extreme = (list, f) => list.reduce((a, u) => (f(u) > f(a) ? u : a));

  function targets(b, e) {
    const live = b.units.filter((u) => !u.dead), sides = ['ally', 'enemy'].map((s) => live.filter((u) => u.side === s)).filter((l) => l.length);
    if (e.kind === 'lane') { const lane = Math.floor(b.rand() * D.board.lanes); return { list: live.filter((u) => u.lane === lane), lane }; }
    if (e.kind === 'strongest') return { list: sides.map((l) => extreme(l, (u) => u.hp)) };
    if (e.kind === 'back') return { list: sides.map((l) => extreme(l, (u) => (u.side === 'ally' ? -u.x : u.x))) };
    if (e.kind === 'shield') return { list: sides.map((l) => extreme(l, (u) => -u.hp / u.maxHp)) };
    if (e.kind === 'gild') return { list: sides.map((l) => l.filter((u) => !u.noStun)).filter((l) => l.length).map((l) => extreme(l, (u) => u.atk)) };
    if (e.kind === 'drown') return { list: live.filter((u) => u.hp < u.maxHp) };
    return { list: live };
  }
  function tick(b, dt) {
    const e = b.event, R = G.battle.rules; e.left -= dt; if (e.left > 0) return; e.left = e.every;
    const { list, lane = null } = targets(b, e); R.emit(b, 'event', { name: e.name, kind: e.kind, color: e.color, lane, targets: list.map((u) => u.id) });
    for (const u of list) {
      const n = (e.kind === 'drown' ? u.maxHp - u.hp : u.maxHp) * e.share * (u.boss ? BOSS : 1);
      if (e.kind === 'heal') R.mend(b, null, u, n);
      else if (e.kind === 'shield' || e.kind === 'gild') { u.shield = Math.max(u.shield, Math.round(n)); R.emit(b, 'shield', { id: u.id, shield: u.shield }); if (e.stun) { u.stun = Math.max(u.stun, e.stun); R.emit(b, 'stun', { id: u.id }); } }
      else if (e.kind === 'rage') u.buffs.push({ stat: 'atk', mult: 1 + e.share, left: e.dur });
      else if (e.kind === 'stun') { if (!u.noStun) { u.stun = Math.max(u.stun, e.share); R.emit(b, 'stun', { id: u.id }); } }
      else { const soak = Math.min(u.shield, Math.round(n)), loss = Math.min(u.hp - 1, Math.round(n) - soak); if (soak + loss > 0) { u.shield -= soak; u.hp -= loss; R.emit(b, 'hit', { id: u.id, src: null, n: soak + loss, crit: false, dot: true, hp: u.hp, shield: u.shield }); } }
    }
    if (e.grow) e.share = Math.min(e.max, e.share + e.grow);
  }
  G.events = { start, tick };
})();
