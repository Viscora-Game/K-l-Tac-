// run.js tarafından çağrılır: yedekler tecrübe almaz, sahaya çıkınca hemen işe yarar.
module.exports = ({ data: D, state: S, gear, bench }, assert) => {
  S.reset(); S.createHero('T', 'human', 'warrior'); Object.values(S.get().chars).forEach((x) => { x.level = 20; }); S.recruit('ilyra'); assert.equal(S.get().chars.ilyra.level, 17, 'yeni katılan biraz geriden başlar');
  S.reset(); S.createHero('T', 'human', 'warrior'); ['ilyra', 'edda', 'naela', 'gorrak', 'urga'].forEach(S.recruit); const s = S.get(), c = s.chars, max = D.board.maxTeam; assert.equal(Object.keys(s.team).length, max);
  Object.values(c).forEach((x) => { x.level = 20; x.stars = 2; }); S.recruit('zahir'); assert(!s.team.zahir && c.zahir.level === 17 && c.zahir.stars === 2, 'yedeğe katılan da biraz geriden, ekibin yıldızıyla');
  // Yıldız: ortalamanın altında kalan yetişir, öndekiler bedava yıldız almaz
  c.zahir.stars = 1; c.gorrak.stars = 1; c.hero.stars = 3; S.finishStage(0, true, () => 0.9); assert(c.zahir.stars === 2 && c.gorrak.stars === 2 && c.hero.stars === 3 && c.edda.stars === 2);
  // Tecrübe: yedekte seviye durur; sahaya girince ekibin biraz gerisine çıkar, oynayarak arayı kapatır. İlerideki yedek seviye kaybetmez
  Object.values(c).forEach((x) => { x.level = 5; x.xp = 0; x.stars = 3; }); for (let i = 0; i < 40; i++) S.finishStage(i, true, () => 0.9); const mean = () => Object.keys(s.team).reduce((a, id) => a + c[id].level, 0) / max, was = mean();
  assert(c.zahir.level === 5 && was > 12); const seen = bench.preview(c.zahir).level; assert(S.swap('zahir', 'ilyra') && c.zahir.level === seen && was - seen > 0.9 && was - seen < was * 0.1 + 2.5, `giren ${c.zahir.level}, ekip ${was}`);
  let need = 0; while (mean() - c.zahir.level > 1 && need < 40) S.finishStage(39 - (need++ % 3), true, () => 0.9); assert(need <= 12, 'arayı kapatması ' + need + ' savaş');
  c.ilyra.level = 40; assert(S.swap('ilyra', 'zahir') && c.ilyra.level === 40);
  // Tek güçlü karakterle yedekleri sokup çıkarmak bedava seviye ya da yıldız kazandırmaz
  const old = JSON.stringify(s); for (const id of s.order) { c[id].level = id === 'hero' ? 80 : 1; c[id].stars = id === 'hero' ? 5 : 1; } Object.keys(s.team).filter((id) => id !== 'hero').forEach(S.unplace);
  for (let k = 0; k < 3; k++) for (const id of s.order) if (id !== 'hero') { S.autoPlace(id); S.unplace(id); } assert(s.order.every((id) => id === 'hero' || (c[id].level === 1 && c[id].stars === 1)), 'bedava seviye');
  { const was = JSON.parse(old); s.team = was.team; for (const id of s.order) Object.assign(c[id], was.chars[id]); }
  // Eşya: giren devralır; takamadığı çıkanda kalır, hiçbir eşya iki kişide durmaz
  s.items = []; Object.values(c).forEach((x) => { x.equip = {}; }); const helm = S.addItem('helmL', 'epic', 10), ring = S.addItem('ring', 'fine', 10); S.equip('ilyra', helm.uid); S.equip('ilyra', ring.uid);
  assert(S.swap('zahir', 'ilyra')); assert(c.zahir.equip.helmet === helm.uid && c.zahir.equip.accessory === ring.uid && !c.ilyra.equip.helmet && S.wearerOf(ring.uid) === c.zahir);
  // Yer değiştirmeden sahaya alınana, yedektekinin üstündeki eşya da önerilir ve tek dokunuşla geçer
  const plate = S.addItem('armorL', 'epic', 10); S.equip('ilyra', plate.uid); assert(S.betterItems('zahir').includes(plate)); gear.equipTeam(); assert(s.team[S.wearerOf(plate.uid).id]); assert.equal(gear.equipTeam().count, 0, 'dağıtım oturunca değişmez');
};
