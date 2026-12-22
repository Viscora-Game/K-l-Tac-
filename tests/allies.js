// Yeni sınıfların kuralları: ruh kurdu tektir ve hasarı sahibine yazılır; ozan öfke doldurur; mızrakçı bütün hattı deler; sürü ekibi iyileştirir.
module.exports = (G, assert) => {
  const { data: D, state: S, battle: B } = G, foe = { enemies: [['treant', 0, 1], ['treant', 1, 1], ['treant', 0, 3]], level: 1, biome: 0 };
  const start = (cls) => { S.reset(); S.createHero('T', 'human', cls); Object.values(S.get().chars).forEach((c) => { c.level = 10; }); const b = B.create(foe, 5, false); return { b, me: b.units.find((u) => u.charId === 'hero'), bram: b.units.find((u) => u.charId === 'bram') }; };
  const ult = (b, u) => { u.energy = 100; assert(G.ults.order(b, u.id)); u.stun = 0; B.step(b); };

  { const { b, me } = start('shaman'); for (const u of b.units) { u.hp = u.maxHp *= 40; } let most = 0;
    for (let i = 0; i < 400 && !b.over; i++) { B.step(b); const own = b.units.filter((u) => u.owner === me); most = Math.max(most, own.length); assert(b.units.filter((u) => !u.dead).every((u, k, l) => l.every((o) => o === u || o.x !== u.x || o.lane !== u.lane)), 'aynı karede iki birim'); if (i === 200) own.forEach((u) => { u.hp = 1; }); }
    assert.equal(most, 1, 'aynı anda tek ruh kurdu'); assert.equal(b.units.filter((u) => u.owner).reduce((n, u) => n + u.dealt, 0), 0); assert(me.dealt > 0); }
  { const { b, me, bram } = start('bard'), was = bram.energy; ult(b, me); assert(bram.energy >= was + 30 && me.energy < 20 && bram.buffs.some((f) => f.mult === D.ults.encore.buff)); }
  { const { b, me } = start('lancer'); for (const u of b.units) u.hp = u.maxHp *= 40; ult(b, me); const hit = b.events.filter((e) => e.type === 'ult')[0]; assert.equal(hit.targets.length, 2, 'hattaki iki düşman da vurulur'); }
  { const { b, me, bram } = start('shaman'); for (const u of b.units) u.hp = u.maxHp *= 40; bram.hp = 100; ult(b, me); assert(bram.hp > 100); assert.equal(b.events.find((e) => e.type === 'ult').targets.length, 3); }
  for (const id in D.classes) { const c = D.classes[id]; assert(D.ults[c.ult] && c.skills.every((k) => D.skills[k].desc), id); assert(Object.values(D.items).some((i) => c.weapons.includes(i.type)), id + ' için silah yok'); assert(Object.values(D.races).some((r) => r.classes.includes(id)), id); }
};
