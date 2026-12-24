// Savaş simülasyonu. Saf mantık: DOM yok, zaman sabit adımlı, rastgelelik tohumlu.
// Izgara: x 0-2 oyuncu (2 = ön), 3-4 tarafsız, 5-7 rakip (5 = ön); lane 0-3.
(function () {
  const G = globalThis.G, D = G.data;
  const DT = 0.1, MOVE_TIME = 0.4;

  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const homeX = (side, depth) => (side === 'ally' ? D.board.sideDepth - 1 - depth : D.board.sideDepth + D.board.neutral + depth);
  const dist = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.lane - b.lane));
  const key = (x, l) => x * 10 + l;

  function makeUnit(b, side, src, depth, lane) {
    const row = D.rows[depth][src.style];
    const u = {
      id: b.nextId++, side, depth, lane, x: homeX(side, depth), name: src.name, look: src.look, big: src.big || 1, charId: src.charId || null, home: lane, owner: src.owner || null, // owner: çağrılan yoldaşın sahibi, hasarı onun hanesine yazılır
      style: src.style, range: src.range, targeting: src.targeting, interval: src.interval, crit: src.crit, noStun: !!src.noStun,
      maxHp: Math.round(src.hp), hp: Math.round(src.hp), atk: src.atk * row.atk, def: src.def * row.def,
      skills: src.skills.map((id) => ({ id, ...D.skills[id], left: D.skills[id].first })),
      attackLeft: 0.4 + b.rand() * 0.4, moveLeft: 0.3, stun: 0, taunt: 0, shield: 0, buffs: [], dots: [], targetId: null, dead: false, dealt: 0, healed: 0,
      flow: G.events.factor(b, 'energy'), ult: src.ult || null, energy: D.ultRules.start, full: 0, order: false, charge: 0, wrath: src.wrath ? { name: src.wrath, left: D.ultRules.wrath.first } : null, // büyük yetenek: core/ults.js
      trait: src.trait || null, mirror: null, // kule düşmanları: core/foe-skills.js
      boss: src.moves || null, phase: 1, zoneLeft: D.bossRules.first, // işaretli alan ve evre: core/bosses.js
    };
    b.units.push(u); return u;
  }
  function enemySource(id, level, hard = 1, kind) {
    const e = D.enemies[id], R = D.enemyGrowth, m = (k) => 1 + R[k] * (level - 1) + (k === 'def' ? 0 : (k === 'hp' ? R.hpCurve : R.curve) * (level - 1) ** 2), K = D.kindTuning[kind] || { hp: 1, atk: 1 };
    return { ...e, wrath: D.wraths[id], moves: D.bosses[id], hp: e.hp * m('hp') * D.enemyTuning.hp * hard ** D.hardSplit.hp * K.hp, atk: e.atk * m('atk') * D.enemyTuning.atk * hard ** D.hardSplit.atk * K.atk, def: e.def * m('def') };
  }
  function charSource(c, theme, bond) {
    const cls = D.classes[c.cls], t = G.state.charStats(c); for (const k of ['hp', 'atk', 'def']) t[k] *= bond; t.atk *= G.bonds.edge(c, theme);
    return { name: c.name, look: G.state.lookOf(c), charId: c.id, style: cls.style, range: cls.range, targeting: cls.targeting, ult: G.state.ultOf(c).known ? cls.ult : null, ...t,
      skills: G.state.skillsOf(c).filter((k) => k.known).map((k) => k.id) };
  }

  // auto: büyük yetenekleri bilgisayar kullanır
  function create(stage, seed, auto = true) {
    const s = G.state.get();
    const b = { units: [], nextId: 1, time: 0, over: false, win: false, timeout: false, events: [], log: [], rand: rng(seed), zone: null, level: stage.level, hard: stage.hard, kind: stage.kind, limit: (stage.rule && stage.rule.limit) || D.timeLimit, auto, event: G.events.start(stage) };
    const bond = G.bonds.mood().mult; for (const id in s.team) makeUnit(b, 'ally', charSource(s.chars[id], stage.theme, bond), s.team[id].depth, s.team[id].lane);
    for (const [id, depth, lane] of stage.enemies) makeUnit(b, 'enemy', enemySource(id, stage.level, b.hard, b.kind), depth, lane);
    G.events.open(b); say(b, 'Savaş başladı.');
    return b;
  }

  const say = (b, text, side) => b.log.push({ t: b.time, text, side: side || null });
  const emit = (b, type, data) => b.events.push({ type, ...data });
  const foes = (b, u) => b.units.filter((o) => !o.dead && o.side !== u.side);
  const mates = (b, u) => b.units.filter((o) => !o.dead && o.side === u.side);
  const atkOf = (u) => u.buffs.reduce((v, f) => (f.stat === 'atk' ? v * f.mult : v), u.atk);

  // --- Hedef seçimi: sınıfın "targeting" değerine göre puan; düşük puan kazanır ---
  const score = {
    front: (u, f) => f.depth * 10 + Math.abs(f.lane - u.lane) * 2 + dist(u, f) * 0.5,
    back: (u, f) => -f.depth * 10 + f.hp / f.maxHp + Math.abs(f.lane - u.lane) * 0.5,
    weakest: (u, f) => (f.hp / f.maxHp) * 10 + Math.abs(f.lane - u.lane) * 0.5,
    cluster: (u, f, list) => -list.filter((o) => dist(o, f) <= 1).length * 5 + dist(u, f) * 0.5,
  };
  function pick(b, u) {
    let list = foes(b, u);
    const taunting = list.filter((f) => f.taunt > 0);
    if (taunting.length) list = taunting;
    if (!list.length) return null;
    if (u.style === 'ranged') { const near = list.filter((f) => dist(u, f) <= u.range); if (near.length) list = near; }
    const cur = list.find((f) => f.id === u.targetId);
    if (cur && u.style === 'melee') return cur; // yakın dövüşçü hedefine sadık kalır
    const best = list.reduce((a, f) => (score[u.targeting](u, f, list) < score[u.targeting](u, a, list) ? f : a));
    u.targetId = best.id;
    return best;
  }

  // Hedefe menzil mesafesine götüren ilk adım (genişlik öncelikli arama)
  function stepToward(b, u, target) {
    const used = new Set(b.units.filter((o) => !o.dead && o !== u).map((o) => key(o.x, o.lane)));
    const seen = new Set([key(u.x, u.lane)]), queue = [{ x: u.x, lane: u.lane, first: null, d: 0 }];
    const f = u.side === 'ally' ? 1 : -1; let any = null; // önce hedefin önündeki karo aranır, bulunamazsa yanındaki
    while (queue.length) {
      const c = queue.shift();
      if (any && c.d > any.d + 1) return any.first;
      if (c.first && dist(c, target) <= u.range) { if (u.style !== 'melee' || (target.x - c.x) * f > 0) return c.first; any = any || c; }
      for (const [dx, dl] of [[f, 0], [0, 1], [0, -1], [-f, 0]]) {
        const n = { x: c.x + dx, lane: c.lane + dl };
        if (n.x < 0 || n.x >= D.board.cols || n.lane < 0 || n.lane >= D.board.lanes || seen.has(key(n.x, n.lane)) || used.has(key(n.x, n.lane))) continue;
        seen.add(key(n.x, n.lane)); n.first = c.first || { x: n.x, lane: n.lane }; n.d = c.d + 1; queue.push(n);
      }
    }
    return any && any.first;
  }
  // Sıçrayan birim hedefin kendi tarafındaki yüzüne iner: vuruşu her zaman rakibe dönük olur
  function freeNear(b, target) {
    const used = new Set(b.units.filter((o) => !o.dead).map((o) => key(o.x, o.lane)));
    const f = target.side === 'enemy' ? -1 : 1;
    for (const [dx, dl] of [[f, 0], [f, 1], [f, -1], [0, 1], [0, -1], [-f, 0], [-f, 1], [-f, -1]]) {
      const x = target.x + dx, lane = target.lane + dl;
      if (x >= 0 && x < D.board.cols && lane >= 0 && lane < D.board.lanes && !used.has(key(x, lane))) return { x, lane };
    }
    return null;
  }

  function hurt(b, src, t, raw, o = {}) {
    if (t.dead) return;
    const crit = !o.dot && b.rand() < src.crit;
    let n = raw * (o.dot ? 1 : (60 / (60 + t.def * (t.bare || 1))) * (0.9 + b.rand() * 0.2)) * (crit ? 1.6 * G.events.factor(b, 'crit') : 1) * G.events.force(b, src);
    n = Math.max(1, Math.round(n));
    const soak = Math.min(t.shield, n);
    t.shield -= soak;
    const loss = Math.min(t.hp, n - soak);
    t.hp -= loss; (src.owner || src).dealt += loss + soak; G.ults.onHurt(t, loss + soak);
    emit(b, 'hit', { id: t.id, src: src.id, n, crit, dot: !!o.dot, hp: t.hp, shield: t.shield }); if (!o.dot) { G.events.struck(b, src, t, loss + soak); if (t.mirror) G.foeSkills.struck(b, src, t, loss + soak); }
    if (t.hp <= 0 && t.trait && G.foeSkills.rise(b, src, t)) return;
    if (t.hp <= 0) { t.dead = true; emit(b, 'death', { id: t.id, src: src.id, dot: !!o.dot }); say(b, `${t.name} düştü.`, t.side); G.events.fell(b, t); if (t.trait) G.foeSkills.fell(b, t); }
  }
  // src null ise şifa kimsenin hanesine yazılmaz (bölge olayı, dalga arası dinlenme)
  function mend(b, src, t, n) {
    n = Math.min(Math.round(src ? n * G.events.factor(b, 'heal') : n), t.maxHp - t.hp);
    if (n <= 0) return;
    t.hp += n; if (src) src.healed += n; emit(b, 'heal', { id: t.id, n, hp: t.hp });
  }

  // Boş yuvalara yeni birim çağırır, kaç tane geldiğini döndürür
  function summon(b, u, id, count) {
    let made = 0;
    for (let depth = 0; depth < D.board.sideDepth && made < count; depth++) for (let lane = 0; lane < D.board.lanes && made < count; lane++) {
      const x = homeX(u.side, depth);
      if (b.units.some((o) => !o.dead && o.x === x && o.lane === lane)) continue;
      const n = makeUnit(b, u.side, enemySource(id, Math.max(1, b.level - 2), b.hard, b.kind), depth, lane);
      emit(b, 'spawn', { id: n.id }); made++;
    }
    return made;
  }

  // Çağıranın gücüyle ölçeklenen yoldaş. Kimsenin savaş başındaki yerine gelmez (dalga arasında herkes yerine döner)
  function call(b, u, k) {
    if (b.units.some((o) => !o.dead && o.owner === u)) return false;
    const a = k.ally; b.units = b.units.filter((o) => o.owner !== u);
    for (let depth = 0; depth < D.board.sideDepth; depth++) for (const lane of [u.lane, 1, 2, 0, 3]) {
      const x = homeX(u.side, depth); if (b.units.some((o) => !o.dead && ((o.x === x && o.lane === lane) || (o.side === u.side && o.depth === depth && o.home === lane)))) continue;
      const n = makeUnit(b, u.side, { ...a, hp: u.maxHp * a.hp, atk: u.atk * a.atk, def: u.def * a.def, skills: [], owner: u }, depth, lane); emit(b, 'spawn', { id: n.id }); return true;
    }
    return false;
  }

  // Yeteneği kullanır; koşul uygun değilse false döner ve bekler.
  function cast(b, u, k) {
    const target = pick(b, u), inRange = target && dist(u, target) <= u.range;
    const announce = () => { emit(b, 'skill', { id: u.id, skill: k.id, name: k.name, kind: k.kind, target: target ? target.id : null }); say(b, `${u.name}: ${k.name}`, u.side); };
    const affect = (f) => {
      hurt(b, u, f, atkOf(u) * k.mult);
      if (f.dead) return;
      if (k.stun && !f.noStun) { f.stun = Math.max(f.stun, k.stun); emit(b, 'stun', { id: f.id }); }
      if (k.dot) f.dots.push({ src: u, dmg: atkOf(u) * k.dot, left: k.dotDur, tick: 1 });
    };
    switch (k.kind) {
      case 'strike': {
        if (!inRange) return false;
        const list = k.splash ? foes(b, u).filter((f) => dist(f, target) <= k.splash) : [target];
        announce(); emit(b, 'attack', { id: u.id, target: target.id, ranged: u.style === 'ranged', skill: k.id });
        list.forEach(affect); return true;
      }
      case 'lane': {
        if (!inRange) return false;
        const list = foes(b, u).filter((f) => f.lane === target.lane);
        announce(); emit(b, 'attack', { id: u.id, target: target.id, ranged: true, skill: k.id });
        list.forEach(affect); return true;
      }
      case 'leap': {
        if (!target) return false;
        if (!inRange) { const c = freeNear(b, target); if (!c) return false; u.x = c.x; u.lane = c.lane; }
        announce(); emit(b, 'attack', { id: u.id, target: target.id, skill: k.id }); affect(target); return true;
      }
      case 'taunt': announce(); u.taunt = k.dur; u.shield = Math.max(u.shield, Math.round(u.maxHp * k.shield)); return true;
      case 'buff': announce(); mates(b, u).forEach((m) => m.buffs.push({ stat: k.stat, mult: k.mult, left: k.dur })); return true;
      case 'heal': {
        const m = mates(b, u).reduce((a, o) => (o.hp / o.maxHp < a.hp / a.maxHp ? o : a));
        if (m.hp / m.maxHp > 0.85) return false;
        announce(); mend(b, u, m, atkOf(u) * k.mult); return true;
      }
      case 'healAll': {
        const list = mates(b, u).filter((m) => m.hp / m.maxHp < 0.9);
        if (!list.length) return false;
        announce(); list.forEach((m) => mend(b, u, m, atkOf(u) * k.mult)); return true;
      }
      case 'summon': {
        if (!summon(b, u, k.enemy, k.count)) return false;
        announce(); return true;
      }
      case 'call': if (!call(b, u, k)) return false; announce(); return true;
    }
    return G.foeSkills.cast(b, u, k, target);
  }

  function act(b, u) {
    for (const d of u.dots) { d.left -= DT; d.tick -= DT; if (d.tick <= 0.001) { d.tick += 1; hurt(b, d.src, u, d.dmg, { dot: true }); } }
    u.dots = u.dots.filter((d) => d.left > 0.001);
    if (u.dead) return;
    for (const f of u.buffs) f.left -= DT;
    u.buffs = u.buffs.filter((f) => f.left > 0);
    u.taunt = Math.max(0, u.taunt - DT);
    if (u.stun > 0) { u.stun = Math.max(0, u.stun - DT); return; }
    if (u.boss) G.bosses.act(b, u, DT);
    if (G.ults.act(b, u, DT)) return;
    u.attackLeft -= DT * G.events.pace(b, u); u.moveLeft -= DT;
    for (const k of u.skills) k.left -= DT;
    for (const k of u.skills) if (k.left <= 0 && cast(b, u, k)) { k.left = k.cd; u.attackLeft = Math.max(u.attackLeft, 0.5); G.ults.onHit(u); return; }

    let t = pick(b, u);
    if (!t) return;
    if (dist(u, t) > u.range) {
      if (u.moveLeft <= 0) {
        const step = stepToward(b, u, t);
        if (step) { u.x = step.x; u.lane = step.lane; u.moveLeft = MOVE_TIME * G.events.factor(b, 'move'); return; }
      }
      // Yol kapalıysa menzildeki en yakın düşmana vur
      if (u.moveLeft > 0) return;
      t = foes(b, u).find((f) => dist(u, f) <= u.range);
      if (!t) return;
    }
    if (u.attackLeft <= 0) {
      u.attackLeft = u.interval;
      emit(b, 'attack', { id: u.id, target: t.id, ranged: u.style === 'ranged' });
      hurt(b, u, t, atkOf(u)); G.ults.onHit(u);
    }
  }

  function step(b) {
    if (b.over) return;
    b.time += DT;
    for (const u of [...b.units]) if (!u.dead) act(b, u);
    G.bosses.tick(b, DT); if (b.event) G.events.tick(b, DT);
    const ally = b.units.some((u) => !u.dead && u.side === 'ally'), enemy = b.units.some((u) => !u.dead && u.side === 'enemy');
    if (b.endless && ally) { if (!enemy) b.endless(b); return; } // sonsuz dalga: core/endless.js
    if (!ally || !enemy || b.time >= b.limit) {
      b.over = true; b.win = ally && !enemy; b.timeout = ally && enemy;
      say(b, b.win ? 'Zafer!' : b.timeout ? 'Süre doldu, ekip geri çekildi.' : 'Ekip yenildi.');
    }
  }
  // Sonucu atla: kalan kısımda büyük yetenekleri bilgisayar kullanır
  function runToEnd(b) { b.auto = true; while (!b.over) step(b); return b; }
  // Savaş sürerken yeni düşmanlar: aynı takım, yeni dalga
  const addWave = (b, list, level) => { b.level = level; b.units = b.units.filter((u) => !u.dead || u.side === 'ally'); return list.map(([id, depth, lane]) => makeUnit(b, 'enemy', enemySource(id, level, b.hard), depth, lane)); };

  G.battle = { DT, rng, create, step, runToEnd, addWave, homeX, dist, rules: { hurt, mend, foes, mates, emit, say, atkOf, dist, freeNear, summon } };
})();
