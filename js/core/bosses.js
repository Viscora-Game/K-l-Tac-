// Boss dövüşü kuralları: önceden işaretlenen alan, kaçış emri ve ikinci evre. battle.js her adımda çağırır.
(function () {
  const G = globalThis.G, D = G.data, E = D.bossRules;
  const PLAIN = { every: E.every, mult: 1, stun: 1, ward: 1, rage: 1 }, force = (b) => (b.kind === 'boss' ? E.story : PLAIN);
  const inside = (z, x, lane) => z.cells.some((c) => c.x === x && c.lane === lane);

  function cellsOf(shape, t) {
    const out = [], { cols, lanes } = D.board, near = (x, l) => Math.max(Math.abs(x - t.x), Math.abs(l - t.lane)), second = t.lane < 2 ? t.lane + 2 : t.lane - 2;
    const hit = { row: (x, l) => l === t.lane, twin: (x, l) => l === t.lane || l === second, col: (x) => x === t.x, cross: (x, l) => (x === t.x || l === t.lane) && near(x, l) <= 3, blast: (x, l) => near(x, l) <= 1, ring: (x, l) => near(x, l) === 1 || near(x, l) === 2 }[shape];
    for (let x = 0; x < cols; x++) for (let lane = 0; lane < lanes; lane++) if (hit(x, lane)) out.push({ x, lane });
    return out;
  }
  // Alanın içindeki herkes en yakın güvenli boş karoya çekilir ve patlayana kadar geri dönmez
  function dodge(b) {
    const z = b.zone, R = G.battle.rules; if (!z || z.dodged) return false; z.dodged = true;
    for (const u of b.units) {
      if (u.dead || u.side === z.side || u.stun > 0 || !inside(z, u.x, u.lane)) continue;
      let best = null;
      for (let x = 0; x < D.board.cols; x++) for (let lane = 0; lane < D.board.lanes; lane++) {
        if (inside(z, x, lane) || b.units.some((o) => !o.dead && o.x === x && o.lane === lane)) continue;
        const d = Math.abs(x - u.x) + Math.abs(lane - u.lane); if (d <= 4 && (!best || d < best.d)) best = { x, lane, d };
      }
      if (best) { u.x = best.x; u.lane = best.lane; u.moveLeft = z.left + 0.2; R.emit(b, 'dodge', { id: u.id }); }
    }
    return true;
  }
  function phase(b, u, n) {
    const p = n === 2 ? u.boss.phase : u.boss.last, R = G.battle.rules, F = force(b); u.phase = n; R.emit(b, 'phase', { id: u.id, name: p.name });
    if (p.haste) u.interval *= p.haste ** F.rage;
    if (p.power) u.atk *= p.power ** F.rage;
    if (p.shield) { u.shield = Math.max(u.shield, Math.round(u.maxHp * p.shield * F.ward)); R.emit(b, 'shield', { id: u.id, shield: u.shield }); }
    if (p.heal) R.mend(b, u, u, u.maxHp * p.heal * F.ward);
    if (p.summon) R.summon(b, u, ...p.summon);
  }
  // Boss'un sırası. Alan sayacı boss vururken de işler; büyük hamle hazırlığıyla çakışmaz
  function act(b, u, dt) {
    const part = u.hp / u.maxHp; if (u.phase === 1 && part <= E.phaseAt) phase(b, u, 2); else if (u.phase === 2 && u.boss.last && part <= E.lastAt) phase(b, u, 3);
    if (b.zone || u.charge > 0) return;
    u.zoneLeft -= dt; if (u.zoneLeft > 0) return;
    const R = G.battle.rules, list = R.foes(b, u); if (!list.length) return;
    const t = list[Math.floor(b.rand() * list.length)], z = (u.phase > 1 && u.boss.zone2) || u.boss.zone; u.zoneLeft = force(b).every;
    b.zone = { ...z, side: u.side, src: u, cells: cellsOf(z.shape, t), left: E.time, time: E.time, dodged: false };
    R.emit(b, 'zone', { id: u.id, name: z.name });
  }
  // Alanın geri sayımı ve patlaması; boss ölürse alan söner
  function tick(b, dt) {
    const z = b.zone; if (!z) return; if (z.src.dead) { b.zone = null; return; }
    z.left -= dt; if (b.auto && z.time - z.left >= E.autoDodge) dodge(b);
    if (z.left > 0) return;
    const R = G.battle.rules, hit = R.foes(b, z.src).filter((f) => inside(z, f.x, f.lane)), F = force(b); b.zone = null;
    R.emit(b, 'burst', { id: z.src.id, cells: z.cells, color: z.color });
    for (const f of hit) { R.hurt(b, z.src, f, R.atkOf(z.src) * z.mult * F.mult); if (z.stun && !f.dead) { f.stun = Math.max(f.stun, z.stun * F.stun); R.emit(b, 'stun', { id: f.id }); } }
  }
  G.bosses = { act, tick, dodge, inside };
})();
