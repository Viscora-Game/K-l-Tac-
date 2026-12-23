// run.js tarafından çağrılır: günlük görevlerin seçimi, sayaçları, ödülü ve kaydı.
module.exports = ({ data: D, state: S, quests: Q, shop, forge, idle, endless, backup }, assert) => {
  const H = 3600000, at = (d, h = 10) => new Date(2030, 0, d, h).getTime(), what = (id) => D.quests.groups.flat().find((q) => q.id === id);
  const seen = new Set();
  S.reset(); S.createHero('Test', 'human', 'mage'); assert(Q.view(at(1)) === null && !Q.ready(at(1)) && Q.claim('win', at(1)) === null, 'başta kilitli');
  for (let i = 0; i < 12; i++) S.finishStage(i, true, () => 0.5);
  const s = S.get(); delete s.quest;
  for (let d = 1; d <= 14; d++) { const v = Q.view(at(d)); assert.equal(v.list.length, 3); assert(v.list.every((x) => x.need === x.q.need && x.have === 0) && v.all.need === 3); v.list.forEach((x) => { assert(!x.q.open || x.q.open(s), x.q.id + ' yapılabilir'); seen.add(x.q.id); }); }
  assert(seen.size >= 6, 'görevler günden güne değişir');

  // Aynı gün liste sabit, gece yarısı yenilenir; saati geri almak yeni ödül vermez
  delete s.quest; const ids = (t) => Q.view(t).list.map((x) => x.q.id).join(), one = ids(at(20)); assert.equal(ids(at(20, 23)), one); assert.equal(Q.view(at(20, 23)).left, H);
  Q.bump('win', 2, at(20)); assert(!Q.claim('win', at(20)), 'bitmeden alınmaz'); Q.bump('win', 5, at(20));
  const g = s.gems, gold = s.gold, r = Q.claim('win', at(20)); assert(r && s.gems === g + D.quests.each.gems && s.gold === gold + shop.goldOf(D.quests.each.gold)); assert(!Q.claim('win', at(20)) && !Q.claim('all', at(20)) && !Q.claim('yok', at(20)));
  assert.equal(ids(at(19)), one); assert(!Q.claim('win', at(19)), 'geri alınan saat'); assert(!Q.claim('win', at(20)) || s.quest.list.join() !== one);
  delete s.quest; for (const x of Q.view(at(21)).list) Q.bump(x.q.what, x.q.need, at(21)); assert(Q.ready(at(21))); const g2 = s.gems;
  for (const x of Q.view(at(21)).list) assert(Q.claim(x.q.id, at(21))); assert(Q.claim('all', at(21)) && !Q.ready(at(21))); assert.equal(s.gems - g2, 3 * D.quests.each.gems + D.quests.all.gems); assert(s.gems - g2 <= 6, 'görevler sandığın yerini tutmaz');
  assert.notEqual(Q.view(at(22)).list[0].got, true);

  // Oyundaki işler kendi sayacını artırır
  const now = Date.now(), run = (id, act) => { s.quest = { day: new Date(now).setHours(0, 0, 0, 0), list: ['win', what(id).id, 'level'], n: {}, got: [] }; if (id === 'win' || id === 'level') s.quest.list[1] = 'camp'; act(); assert((s.quest.n[what(id).what] || 0) > 0, id + ' sayılır'); };
  run('win', () => { S.finishStage(0, false); assert(!s.quest.n.win, 'yenilgi sayılmaz'); S.finishStage(0, true, () => 0.5); });
  run('big', () => S.finishStage(D.stages.findIndex((st) => D.gems[st.kind]), true, () => 0.5)); run('wave', () => endless.reward(1, now));
  run('chest', () => { s.gold = 1e7; shop.buy('iron', () => 0.5, now); }); run('camp', () => { s.campAt = now - 5 * H; assert(idle.collect(now)); });
  run('merge', () => { for (let i = 0; i < 3; i++) S.addItem('axe', 'common', 1); forge.mergeAll(); });
  run('level', () => { const c = s.chars.hero; c.level = 1; assert(S.train('hero', 1)); });

  // Yedek: geçerli görev durumu taşınır, bozuk olan atılır
  const keep = JSON.parse(JSON.stringify(s.quest)); assert.deepEqual(backup.parse(backup.text()).quest, keep);
  for (const bad of [{ day: 'x' }, { day: 1, list: ['win', 'win', 'win'] }, { day: 1, list: [] }]) { s.quest = bad; assert(!backup.parse(backup.text()).quest); } delete s.quest;
};
