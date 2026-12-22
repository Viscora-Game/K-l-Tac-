// run.js tarafından çağrılır: eşya dağıtımı, toplu satış, uyarılar, parça ve önerilen güç kuralları.
module.exports = ({ data: D, state: S, battle: B, gear, forge }, assert) => {
  const party = () => { S.reset(); S.createHero('T', 'human', 'warrior'); ['ilyra', 'edda', 'gorrak', 'vesper', 'zahir'].forEach(S.recruit); };
  party(); const s = S.get(), hero = s.chars.hero, none = { gear: false, growth: false };
  assert.deepEqual(S.upgrades('hero'), none);

  // Takılıdan iyi eşya uyarı verir, daha kötüsü vermez
  const good = S.addItem('axe', 'common', 5); S.equip('hero', good.uid); S.addItem('axe', 'common', 1); assert.deepEqual(S.upgrades('hero'), none);
  S.addItem('axe', 'common', 9); assert(S.upgrades('hero').gear);
  // Birleştirme: 3 aynı eşya bir üst nadirlik olur, en yüksek seviye kalır, takılı eşya takılı kalır ve harcanmaz
  const only = S.addItem('axe', 'fine', 1); assert.equal(forge.merge(only.uid), null, 'tek eşya birleşmez');
  const n0 = s.items.length, up = forge.merge(good.uid); assert(up.rarity === 'fine' && up.lvl === 9 && s.items.length === n0 - 2 && hero.equip.weapon === up.uid);
  S.addItem('axe', 'fine', 3); const all = forge.mergeAll(); assert(all.length === 1 && all[0].uid === good.uid && all[0].rarity === 'epic' && !forge.ready());
  for (let i = 0; i < 9; i++) S.addItem('ring', 'epic', i + 1); const top3 = forge.mergeAll(); assert(top3.length === 3 && top3.every((i) => i.rarity === 'legend') && !forge.ready() && forge.info(top3[0]) === null, 'efsanevi son basamak');
  s.items.filter((i) => !S.wearerOf(i.uid)).forEach((i) => S.sell(i.uid));

  // Bütün ekip: güç artar, kural bozulmaz, aynı eşya iki kişide olmaz, geriye iyileştirme kalmaz
  Object.keys(D.items).forEach((k, i) => { S.addItem(k, 'common', 1 + i); S.addItem(k, 'fine', 4 + i); }); const r = gear.equipTeam();
  assert(r.count > 5 && r.to > r.from); const worn = s.order.flatMap((id) => Object.values(s.chars[id].equip)); assert.equal(new Set(worn).size, worn.length);
  for (const id of s.order) { for (const uid of Object.values(s.chars[id].equip)) assert(S.canEquip(s.chars[id], S.getItem(uid)).ok); assert(!S.upgrades(id).gear, id); }
  assert.equal(gear.equipTeam().count, 0); forge.mergeAll(); gear.equipTeam(); for (const id of s.order) assert(!S.upgrades(id).gear);

  // Yıldızı dolan ya da parçası yeten karaktere parça gitmez; kimseye gerekmiyorsa altın olur
  const give = () => { const res = { gold: 0, shards: [] }; S.giveShards(3, () => 0, res); return res; }, full = S.shardRoom(hero); assert.equal(full, [1, 2, 3, 4].reduce((n, k) => n + D.progress.starCost(k).shards, 0));
  hero.shards = full; assert(give().shards[0].id !== 'hero'); Object.keys(s.team).forEach((id) => { s.chars[id].stars = D.progress.maxStars; }); assert(!s.team[give().shards[0].id], 'sahadakiler doluysa yedeğe');
  s.order.forEach((id) => { s.chars[id].stars = D.progress.maxStars; }); const g = s.gold, res = give(); assert(res.gold > 0 && s.gold === g + res.gold && !res.shards.length);

  // Yıldız seviyeye tavan koyar: para ve tecrübe tavanı geçirmez, tavandaki karakter tecrübe almaz, yıldızdan sonra yeniden alır
  party(); { const c = S.get().chars.hero, cap = S.levelCap(c); S.get().gold = 1e6; c.level = cap - 1; assert(!S.train('hero', 5) && S.train('hero', 1) && !S.train('hero', 1)); S.addXp(c, D.progress.xpNeed(cap) * 2.5); assert(c.level === cap && c.xp === 0 && S.xpFor(c, 500, cap) === 0);
    assert(!S.starUp('hero'), 'parçasız yıldız olmaz'); c.shards = D.progress.starCost(1).shards; assert(S.starUp('hero') && c.stars === 2 && c.level === cap && S.levelCap(c) > cap && S.xpFor(c, 500, cap) > 0); }
  party(); Object.keys(S.get().team).forEach((id) => { S.get().chars[id].level = 60; }); S.recruit('liora'); { const c = S.get().chars.liora; assert(c.level === 53 && c.stars === 4, 'geç katılan biraz geriden, seviyesine yeten yıldızla gelir'); }

  // Önerilen güç her bölümde var; altında kalan ekip zorlanır, üstündeki kazanır
  D.stages.forEach((st) => assert(st.power > 0, st.name)); assert(D.stages[99].power > D.stages[49].power && D.stages[49].power > D.stages[9].power);
  for (const i of [24, 49, 74, 99]) {
    party(); const team = Object.keys(S.get().team), at = (q) => { let lv = 1; do team.forEach((id) => { S.get().chars[id].level = lv; }); while (S.teamPower() < D.stages[i].power * q && lv++ < 400); let w = 0; for (let k = 0; k < 6; k++) w += B.runToEnd(B.create(D.stages[i], k + 1)).win; return w; };
    const low = at(0.7), high = at(1.3); assert(high >= 5 && low <= 2, `bölüm ${i + 1} önerilen güç: az ${low}/6, çok ${high}/6`);
  }
};
