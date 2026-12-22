// Bir kez bozulmuş kurallar: aynı hata geri gelmesin
module.exports = (G, assert) => {
  const { data: D, state: S, endless: E } = G;
  S.reset(); S.createHero('T', 'human', 'guardian'); const s = S.get(), c = s.chars.hero;

  // Altınla seviye almak birikmiş tecrübeyi silmez; tavanda çubuk sıfırdan başlar
  s.gold = 1e9; c.xp = 5; assert(S.train('hero')); assert.equal(c.xp, 5); assert(c.xp < D.progress.xpNeed(c.level));
  S.train('hero', S.levelCap(c) - c.level); assert.equal(c.level, S.levelCap(c)); assert.equal(c.xp, 0);

  // Eşyanın değeri güce kattığıyla aynı yönde: önerilen eşya takılınca güç düşmez, gürz Muhafız'a yarar
  const sword = S.addItem('sword', 'common'), mace = S.addItem('mace', 'common'), w = S.worthFor(c), power = (it) => { c.equip = { weapon: it.uid }; return S.power(c); };
  assert(w(mace) > w(sword)); assert(power(mace) >= power(sword)); c.equip = {}; assert.equal(S.betterItems('hero').find((i) => D.items[i.base].slot === 'weapon'), mace);

  // Sonsuz nöbette kadro değişince can taşınır, düşen sahaya dönmez
  S.finishStage(0, true, () => 0.5); S.recruit('ilyra');
  const b = E.create(3, 7, true, null, new Map([['hero', 0.25], ['bram', 0]])), of = (id) => b.units.find((u) => u.charId === id);
  assert.equal(of('hero').hp, Math.round(of('hero').maxHp * 0.25)); assert(!of('bram')); assert.equal(of('ilyra').hp, of('ilyra').maxHp);

  // Yedekler sonsuz nöbette de payını alır; günlük hak yerel gece yarısında yenilenir
  S.unplace('ilyra'); const il = s.chars.ilyra; il.xp = 0; c.xp = 0; const noon = new Date(2026, 0, 5, 12).getTime(); s.wave = undefined; E.reward(1, noon); assert(il.xp > 0 || il.level > 1);
  E.reward(2, new Date(2026, 0, 5, 23, 59).getTime()); assert.equal(s.wave.count, 2); E.reward(3, new Date(2026, 0, 6, 0, 1).getTime()); assert.equal(s.wave.count, 1);

  // İşaretli alan ile boss'un büyük hazırlığı üst üste binmez
  { S.recruit('edda'); const f = G.battle.create(D.stages[9], 5, false); f.units.forEach((u) => { u.hp = u.maxHp *= 60; }); let zones = 0, charges = 0;
    for (let i = 0; i < 6000 && !f.over; i++) { G.battle.step(f); const ch = f.units.some((u) => !u.dead && u.charge > 0); assert(!(ch && f.zone), 'alan ve hazırlık çakıştı'); zones += !!f.zone; charges += ch; } assert(zones && charges); }

  // Bölge olayı: kalkan hasarı emer, şifa kimsenin istatistiğine yazılmaz
  { const st = D.stages.find((x) => D.events[x.theme] && !['heal', 'shield', 'rage', 'stun', 'gild'].includes(D.events[x.theme].kind)), f = G.battle.create(st, 3, false); f.units.forEach((u) => { u.shield = 1e6; }); const hp = f.units.map((u) => u.hp);
    f.event.left = 0; G.events.tick(f, 0.1); assert.deepEqual(f.units.map((u) => u.hp), hp); assert(f.units.some((u) => u.shield < 1e6)); }
  { const st = D.stages.find((x) => D.events[x.theme] && D.events[x.theme].kind === 'heal'), f = G.battle.create(st, 3, false); f.units.forEach((u) => { u.hp = Math.round(u.maxHp / 2); }); const u0 = f.units[0], was = u0.hp;
    f.event.left = 0; G.events.tick(f, 0.1); assert(u0.hp > was); assert.equal(u0.healed, 0); }

  // Kral Sandığı en az Destansı verir ama Efsanevi şansını yemez
  s.gems = 200; assert.equal(G.shop.buy('royal', () => 0.999).items[0].rarity, 'legend'); assert.equal(G.shop.buy('royal', () => 0).items[0].rarity, 'epic');

  // Bozuk kayıt oyunu durdurmaz
  s.chars.hero.equip.weapon = 99999; s.team.yok = { depth: 0, lane: 0 }; s.items.push({ uid: 5e5, base: 'yok', rarity: 'common' }); delete s.gems; S.save(); S.init();
  assert(!S.get().chars.hero.equip.weapon && !S.get().team.yok && !S.getItem(5e5)); assert(S.power(S.get().chars.hero) > 0 && S.get().gems >= 0);

  // Kartların üstünde duran kıvılcım tuvali saydam açılır; opak açılırsa bölüm sonu simsiyah kalır
  assert(/G\.field\.canvas\(W, hh, front, 0, true\)/.test(require('fs').readFileSync(require('path').join(__dirname, '../js/ui/screens/result.js'), 'utf8')), 'kıvılcım tuvali saydam olmalı');
};
