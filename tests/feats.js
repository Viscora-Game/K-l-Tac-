// run.js tarafından çağrılır: başarımların basamakları, ödülü ve kaydı.
module.exports = ({ data: D, state: S, feats: F, backup }, assert) => {
  for (const f of D.feats) f.steps.forEach(([n, g], i) => assert(g > 0 && (!i || n > f.steps[i - 1][0]), f.id + ' basamakları artar'));
  const of = (id) => F.view().find((x) => x.f.id === id), top = (id) => { const f = D.feats.find((x) => x.id === id); return f.steps[f.steps.length - 1][0]; };
  assert(top('boss') <= D.stages.filter((st) => st.kind === 'boss').length && top('ally') <= Object.keys(D.recruits).length && top('level') <= D.progress.maxLevel, 'hedeflere ulaşılabilir');

  S.reset(); S.createHero('Test', 'human', 'mage'); assert(!F.ready() && D.feats.every((f) => F.claim(f.id) === null) && F.claim('yok') === null, 'yeni oyuncuda hazır ödül yok');
  const s = S.get(); s.cleared = D.perBiome * 5; assert.equal(of('boss').need, 1); assert(F.ready(), 'önceden yenilen bosslar sayılır');
  const g = s.gems; assert.equal(F.claim('boss').gems, 5); assert.equal(of('boss').need, 5); assert(F.claim('boss')); assert(!F.claim('boss'), 'sıradaki basamak bitmedi'); assert.equal(s.gems, g + 15); assert.equal(of('boss').have, 5);

  // Her hedef sonuna kadar alınır, sonra bir daha ödül vermez
  s.cleared = D.stages.length; for (const id of Object.keys(D.recruits)) S.recruit(id); for (const c of Object.values(s.chars)) { c.level = D.progress.maxLevel; c.stars = D.progress.maxStars; } s.wave = { best: 100, day: 0, count: 0 }; for (let i = 0; i < 12; i++) S.addItem('axe', 'legend', 1);
  for (const f of D.feats) { let n = (s.feats[f.id] || 0); while (F.claim(f.id)) n++; assert.equal(n, f.steps.length, f.id); assert(of(f.id).got); } assert(!F.ready());
  s.items = []; assert(of('legend').got && !F.claim('legend'), 'eşya satılsa da alınmış basamak geri gelmez');

  assert.deepEqual(backup.parse(backup.text()).feats, s.feats); s.feats = { boss: 99, yok: 3, ally: 'x', wave: -1 }; assert.deepEqual(backup.parse(backup.text()).feats, { boss: 4 }); delete s.feats; assert(!('feats' in backup.parse(backup.text())), 'eski kayıt');
};
