// run.js tarafından çağrılır: boss alanı ve evreleri, bölge olayları, tecrübe payı, mağaza ve sonsuz nöbet kuralları.
module.exports = ({ data: D, state: S, battle: B, bosses: Q, shop: M, endless: E, events: V }, assert) => {
  const team = () => { S.reset(); S.createHero('T', 'human', 'warrior'); ['ilyra', 'edda'].forEach(S.recruit); Object.values(S.get().chars).forEach((c) => { c.level = 10; }); }; // 10: büyük yetenekler açık
  const make = (i, auto, times = 40) => { const b = B.create(D.stages[i], 5, auto); b.units.forEach((u) => { u.hp = u.maxHp *= times; }); return b; };
  const until = (b, f) => { for (let i = 0; i < 9000 && !f(b); i++) B.step(b); assert(f(b)); };
  const had = (type) => (b) => b.events.some((e) => e.type === type), big = (b) => b.units.find((u) => u.boss);

  // --- Boss'un işaretli alanı ---
  for (const b of D.biomes) assert(D.bosses[b.boss], b.boss + ' boss hamlesi');
  team();
  { // elle modda kimse kendiliğinden kaçmaz, alan patlar
    const b = make(9, false); until(b, () => b.zone); assert(b.zone.cells.length && b.zone.cells.every((c) => c.x >= 0 && c.x < D.board.cols && c.lane >= 0 && c.lane < D.board.lanes));
    until(b, had('burst')); assert(!had('dodge')(b), 'elle modda kaçış oyuncunun işi'); assert.equal(b.zone, null);
  }
  { // kaçış emri: alanda ayakta kimse kalmaz, ikinci emir geçersiz
    const b = make(9, false); until(b, () => b.zone && b.units.some((u) => u.charId && !u.stun && Q.inside(b.zone, u.x, u.lane)));
    assert(Q.dodge(b)); assert(!b.units.some((u) => u.charId && !u.dead && !u.stun && Q.inside(b.zone, u.x, u.lane)), 'güvenli karo'); assert(!Q.dodge(b));
    const spots = b.units.filter((u) => !u.dead).map((u) => u.x + '-' + u.lane); assert.equal(new Set(spots).size, spots.length, 'aynı karoda iki kişi olmaz');
  }
  { const b = make(9, true); until(b, had('dodge')); } // otomatik mod kendisi kaçar

  // --- Evreler ---
  for (const [i, max] of [[9, 2], [99, 3]]) {
    const b = make(i, true), u = big(b); u.hp = u.maxHp * (D.bossRules.phaseAt - 0.01); until(b, () => u.phase === 2);
    if (max === 3) { u.hp = u.maxHp * (D.bossRules.lastAt - 0.01); until(b, () => u.phase === 3); }
    assert.equal(b.events.filter((e) => e.type === 'phase').length, max - 1, 'her evre bir kez');
  }

  // --- Bölge olayları ---
  assert(D.biomes.every((x) => D.events[x.theme]), 'her bölgenin bir özelliği var');
  for (const id in D.events) {
    const i = D.stages.findIndex((s) => s.theme === id); const b = make(i, true, 400); until(b, had('event'));
    const e = b.events.find((x) => x.type === 'event'); assert.equal(e.name, D.events[id].name); 
    const c = make(i, true), live = c.units; live.forEach((u) => { u.hp = 1; }); c.event.left = 0; V.tick(c, B.DT); assert(live.every((u) => u.hp >= 1 && !u.dead), 'olay kimseyi öldürmez');
  }

  { const on = (id) => { const b = make(D.stages.findIndex((s) => s.theme === id), true), fire = () => { b.event.left = 0; V.tick(b, B.DT); }; return { b, fire, us: b.units.filter((u) => u.side === 'ally') }; };
    { const { b, us } = on('ice'); b.units = [us[0], b.units.find((u) => u.side === 'enemy')]; const u = us[0]; u.style = 'melee'; u.range = 1; u.skills = []; u.x = 0; u.moveLeft = 0; b.units[1].x = 7; b.units[1].stun = 99; const was = u.x; B.step(b); assert(u.x > was && Math.abs(u.moveLeft - 0.8) < 1e-9, 'buzda adım iki kat sürer'); assert(V.pace(b, u) < 1); }
    { const { b, us } = on('forest'), t = b.units.find((u) => u.side === 'enemy'); us[0].style = 'ranged'; assert.equal(V.force(b, us[0]), D.events.forest.cover); us[0].style = 'melee'; assert.equal(V.force(b, us[0]), 1); assert(t); }
    { const { b, us } = on('ash'); assert.equal(V.force(b, us[0]), 1); us[0].hp = 1; assert.equal(V.force(b, us[0]), D.events.ash.last[1], 'canı azalan sert vurur'); }
    { const { b, us } = on('swamp'), u = us[0]; u.maxHp = 1000; u.hp = 1; B.rules.mend(b, u, u, 100); assert.equal(u.hp, 71, 'şifa %30 az'); B.rules.mend(b, null, u, 100); assert.equal(u.hp, 171, 'dinlenme eksilmez'); }
    { const { b } = on('crypt'), f = b.units.filter((u) => u.side === 'enemy'); for (const x of f.slice(0, 2)) { x.hp = 1; B.rules.hurt(b, b.units[0], x, 1e6); } assert(f.slice(2).every((u) => u.buffs.filter((k) => k.spirit).length === 1), 'ruh gücü üst üste binmez'); }
    { const { b, fire } = on('desert'); fire(); assert(b.units.every((u) => Math.abs(V.pace(b, u) - 0.7) < 1e-9)); }
    { const { b, fire } = on('fungal'); fire(); for (const k of ['ally', 'enemy']) assert.equal(b.units.filter((u) => u.side === k && u.stun > 1).length, b.units.some((u) => u.side === k && !u.noStun) ? 1 : 0); }
    { const { b, us } = on('void'), u = us[0]; u.energy = 0; G.ults.gain(u, 10); assert(Math.abs(u.energy - 13) < 1e-9); }
    { const { b, fire } = on('volcano'), u = b.units[0]; fire(); fire(); const e = b.events.filter((x) => x.type === 'event'); assert(e[0].name && !e[1].name, 'adı bir kez yazar'); assert(u.hp < u.maxHp); }
    { const { b, fire, us } = on('sunken'); us[0].hp = Math.round(us[0].maxHp / 2); const was = b.units.map((u) => u.hp); fire(); b.units.forEach((u, i) => assert(i === b.units.indexOf(us[0]) ? u.hp < was[i] : u.hp === was[i], 'yalnız canı eksik olan boğulur')); }
    { const { b, fire, us } = on('vault'); fire(); const top = us.reduce((a, u) => (u.atk > a.atk ? u : a)); assert(top.stun > 1 && top.shield > 0 && us.filter((u) => u.shield).length === 1 && !b.units.some((u) => u.noStun && u.stun), 'en sert vuran altına dönüşür'); }
    { const { b, fire } = on('throne'), e = D.events.throne; for (let i = 0; i < 20; i++) { b.units.forEach((u) => { u.hp = u.maxHp; }); fire(); } assert(Math.abs(b.event.share - e.max) < 1e-9 && e.share === 0.02, 'yağmur üst sınırda durur, veri değişmez'); } }

  // --- Tecrübe payı ---
  { const c = S.get().chars.hero; c.level = 5; const same = S.xpFor(c, 1000, 5); c.level = 25; c.stars = 5; const far = S.xpFor(c, 1000, 5); c.level = c.stars = 1; assert.equal(same, 1000); assert(far < same && far >= 1, 'geride kalan bölüm az verir'); }

  // --- Mağaza ---
  team(); const s = S.get(), t0 = new Date(2026, 0, 5, 10).getTime(); for (let i = 0; i < 9; i++) S.finishStage(i, true, () => 0.5);
  assert(M.ready()); const bag = s.items.length; assert(M.buy('daily', () => 0.5, t0)); assert.equal(s.items.length, bag + D.shop.find((o) => o.id === 'daily').items); assert.equal(M.buy('daily', () => 0.5, t0 + 3600000), null, 'günlük sandık bekler'); assert.equal(M.quote('daily', t0 + 3600000).left, 13 * 3600000, 'sayaç gece yarısına sayar'); assert(M.quote('daily', t0 + 14 * 3600000).ok, 'gece yarısı yenilenir'); assert(!M.quote('daily', t0 - 48 * 3600000).ok && M.quote('daily', t0 - 48 * 3600000).left <= 24 * 3600000, 'geri alınan saat kilitlemez');
  for (const o of D.shop) if (o.odds) assert(Math.abs(Object.values(o.odds).reduce((a, b) => a + b, 0) - 1) < 1e-9, o.id + ' oranları yüzde yüz eder');
  const royal = D.shop.find((o) => o.id === 'royal'), fee = royal.cost.gems; s.gems = fee - 1; assert.equal(M.buy('royal'), null); assert.equal(s.gems, fee - 1, 'yetmeyen elmas harcanmaz'); s.gems = fee; const r = M.buy('royal', () => 0.1); assert.equal(s.gems, 0); assert(r.items.length === royal.items && r.items[0].rarity === 'epic', 'Kral Sandığı bir Destansı verir');
  { const o = D.shop.find((x) => x.id === 'golden'); for (const k of [0, 0.5, 0.999]) { s.gold = M.quote('golden').price; const got = M.buy('golden', () => k); assert(got.items.length === o.items && got.gold >= M.goldOf(o.gold[0]) && got.gold <= M.goldOf(o.gold[1]) && s.gold === got.gold && got.gold < M.quote('golden').price, 'Altın Sandık yazan aralıkta altın verir, kâr ettirmez'); } }
  for (const o of D.shop.filter((x) => x.slots)) { s.gems = o.cost.gems; const got = M.buy(o.id, Math.random).items; assert(got.length === o.items && got.every((i) => o.slots.includes(D.items[i.base].slot)), o.id + ' yalnız kendi yuvalarını verir'); }
  { const o = D.shop.find((x) => x.id === 'dragon'); s.gems = o.cost.gems; assert.equal(M.buy('dragon', () => 0).items[0].rarity, 'legend', 'Ejder Sandığı bir Efsanevi verir'); }
  { const g = s.gems, a = S.finishStage(9, true, () => 0.5); assert.equal(a.gems, D.gems.boss); assert.equal(s.gems, g + D.gems.boss); assert(!S.finishStage(9, true, () => 0.5).gems, 'elmas yalnız ilk geçişte'); }

  // --- Sonsuz nöbet ---
  for (let n = 1; n < 45; n++) {
    const b = E.create(n, n, true), foes = b.units.filter((u) => u.side === 'enemy'); assert(foes.length && foes.length <= D.endless.count[2]);
    assert.equal(new Set(foes.map((u) => u.x + '-' + u.lane)).size, foes.length); if (n % D.endless.bossEvery === 0) assert(foes.some((u) => u.boss), 'onuncu dalga boss');
  }
  team(); S.finishStage(0, true, () => 0.5); for (const id in S.get().team) S.equipBest(id);
  let passed = 0; for (let k = 0; k < 10; k++) { const b = E.create(1, k, true); while (!b.over && b.wave === 1) B.step(b); if (!b.over) passed++; } assert(passed >= 8, 'ilk dalga yeni ekiple geçilir: ' + passed);
  assert.equal(E.retreat(1), 1); assert.equal(E.retreat(20), 20 - D.endless.retreat);
  { const g = S.get().gems; for (let n = 1; n <= 10; n++) E.reward(n + 100, t0); const got = S.get().gems - g; assert.equal(got, D.endless.gems); E.reward(110, t0); assert.equal(S.get().gems - g, got, 'elmas yalnız rekorda'); }
  { const s = S.get(), day2 = t0 + 864e5, n = () => s.items.length, was = n(); assert.equal(E.reward(9, day2, () => 0.5).items.length, 0); const r = E.reward(10, day2, () => 0.5); assert(r.items.length === 1 && r.shards.length === 1 && n() === was + 1, 'boss dalgası sandık bırakır'); s.wave.count = D.endless.daily; assert.equal(E.reward(10, day2, () => 0.5).items.length, 0, 'günlük haktan sonra sandık yok'); }

  // --- Gelişim şart: altın, eşya ve yıldız kullanmayan ekip ilerleyemez ---
  S.reset(); S.createHero('T', 'human', 'warrior');
  for (let n = 0, stuck = 0; stuck < 20; n++) {
    const i = S.get().cleared; assert(i < 30, 'hiç gelişmeyen ekip ' + i + '. bölüme geldi'); const b = B.runToEnd(B.create(D.stages[i], n)); S.finishStage(i, b.win, () => 0.5);
    if (b.win) stuck = 0; else { stuck++; if (i) S.finishStage(i - 1, true, () => 0.5); }
  }
  assert(S.get().cleared >= 9, 'başlangıç bu kadar sert olmamalı: ' + S.get().cleared);
};
