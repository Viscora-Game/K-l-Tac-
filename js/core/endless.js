// Sonsuz dalga kuralları: dalganın dizilimi, geçişi, ödülü ve rekoru. Savaşın kendisi battle.js'te.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, B = G.battle;
  const base = () => D.stages[Math.max(0, S.get().cleared - 1)], day = (now) => new Date(now).setHours(0, 0, 0, 0);
  const store = () => { const s = S.get(); return (s.wave = s.wave || { best: 0, day: 0, count: 0 }); };
  const levelOf = (n) => Math.max(1, Math.round(base().level * D.endless.startLevel + (n - 1) * D.endless.levelUp));

  // Dalga dizilimi: son ulaşılan bölgenin düşmanları; boss dalgasında geçilen bölgelerden biri
  function enemiesOf(n, rand) {
    const E = D.endless, home = D.biomes[base().biome], out = [], used = new Set();
    const one = (list) => list[Math.floor(rand() * list.length)];
    const add = (id, row) => { for (let k = 0; k < 24; k++) { const depth = k < 12 ? row : (row + 1) % 3, lane = Math.floor(rand() * 4); if (!used.has(depth + '-' + lane)) { used.add(depth + '-' + lane); out.push([id, depth, lane]); return; } } };
    if (n % E.bossEvery === 0) { add(D.biomes[Math.floor(rand() * (Math.floor(S.get().cleared / D.perBiome) || 1))].boss, 0); add(one(home.front), 0); add(one(home.back), 2); return out; }
    const total = Math.min(E.count[2], Math.floor(E.count[0] + (n - 1) * E.count[1]), Object.keys(S.get().team).length + Math.floor(n / 3)); // küçük ekibe kalabalık dalga gelmez
    for (let i = 0; i < total; i++) if (i % 5 < 3) add(one(home.front), 0); else add(one(home.back), 1 + (i % 2));
    return out;
  }
  // Dalga geçildi: kasaya altın, ekibe tecrübe (yedeklere payı kadar), rekorda elmas
  function reward(n, now = Date.now(), rng = Math.random) {
    const E = D.endless, s = S.get(), w = store(), st = base(); if (w.day !== day(now)) { w.day = day(now); w.count = 0; }
    const part = (w.count < E.daily ? E.share : E.tired) * (n % E.bossEvery === 0 ? E.bossBonus : 1), res = { wave: n, gold: Math.max(1, Math.round(st.gold * part)), xp: Math.max(1, Math.round(st.xp * part)), gems: 0, items: [], shards: [], levels: [] };
    const chest = n % E.bossEvery === 0 && w.count < E.daily; w.count++; s.gold += res.gold;
    if (chest) { const keys = Object.keys(D.items); res.items.push(S.addItem(keys[Math.floor(rng() * keys.length)], rng() < E.chest.fine ? 'fine' : 'common', st.level)); S.giveShards(E.chest.shards(st.biome), rng, res); }
    if (n > w.best) { w.best = n; if (n % E.gemEvery === 0) { res.gems = E.gems; s.gems += E.gems; } }
    for (const id of s.order) { const c = s.chars[id]; if (S.addXp(c, S.xpFor(c, res.xp * (s.team[id] ? 1 : D.progress.benchXp), st.level))) res.levels.push(id); }
    S.save(); return res;
  }
  // onWave(ödül, yeni dalganın birimleri): dalga geçilince çağrılır
  // health: { karakter → can payı }; 0 olan düşmüştür, sahaya dönmez
  function create(n, seed, auto, onWave, health = new Map()) {
    const st = base(), b = B.create({ enemies: [], level: levelOf(n), biome: st.biome, theme: st.theme }, seed, auto);
    b.units = b.units.filter((u) => health.get(u.charId) !== 0); for (const u of b.units) if (health.has(u.charId)) u.hp = Math.max(1, Math.round(u.maxHp * health.get(u.charId)));
    b.wave = n; b.gap = 0; B.addWave(b, enemiesOf(n, b.rand), levelOf(n));
    b.endless = () => {
      if (!b.gap) { b.gap = 1; b.zone = null; const R = B.rules, res = reward(b.wave); for (const u of b.units) if (!u.dead) R.mend(b, null, u, u.maxHp * D.endless.heal); if (onWave) onWave(res); return; }
      b.gap += B.DT; if (b.gap < 2.2) return; // kısa soluk
      b.gap = 0; b.wave++; for (const u of b.units) if (!u.dead) { u.x = B.homeX(u.side, u.depth); u.lane = G.state.get().team[u.charId] ? G.state.get().team[u.charId].lane : u.lane; u.targetId = null; }
      for (const u of B.addWave(b, enemiesOf(b.wave, b.rand), levelOf(b.wave))) B.rules.emit(b, 'spawn', { id: u.id });
    };
    return b;
  }
  const info = (now = Date.now()) => { const w = store(); return { best: w.best, today: w.day === day(now) ? w.count : 0, open: S.get().cleared > 0, theme: base().theme }; };
  const retreat = (n) => Math.max(1, n - D.endless.retreat);
  G.endless = { create, info, retreat, levelOf, enemiesOf, reward };
})();
