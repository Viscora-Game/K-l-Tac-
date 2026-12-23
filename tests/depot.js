// run.js tarafından çağrılır: depo seviyeleri, bedeli ve sandığa etkisi.
module.exports = ({ data: D, state: S, depot: P, idle, backup }, assert) => {
  const H = 3600000, t = new Date(2031, 0, 6, 12).getTime(), L = D.idle.depot;
  L.forEach((x, i) => assert(!i || (x.hours > L[i - 1].hours && x.shards >= L[i - 1].shards && x.gold > (L[i - 1].gold || 0) && x.gems > (L[i - 1].gems || 0) && x.stage > (L[i - 1].stage || 0)), 'seviyeler artar'));
  S.reset(); S.createHero('Test', 'human', 'mage'); const s = S.get(); s.gold = 1e6; s.gems = 1000; assert.equal(P.level(), 1); assert(!P.upgrade(t), 'bölüm şartı');
  s.cleared = L[1].stage; s.gold = L[1].gold - 1; assert(P.next().lack === 'gold' && !P.upgrade(t)); s.gold = L[1].gold; s.gems = L[1].gems - 1; assert(P.next().lack === 'gems' && !P.upgrade(t)); assert.equal(s.gold, L[1].gold, 'yetmeyince harcanmaz');

  // Dolu sandıkta yükseltme: yeni yer boş başlar, saatlik kazanç aynı kalır
  s.gems = L[1].gems; s.campAt = t - 50 * H; const was = idle.peek(t); assert(was.full && was.hours === 8); assert(P.upgrade(t) && s.gold === 0 && s.gems === 0 && P.level() === 2);
  const p = idle.peek(t); assert(!p.full && Math.abs(p.hours - 8) < 1e-6 && p.goldRate === was.goldRate && p.cap === 10); assert.equal(idle.peek(t + 9 * H).hours, 10);
  s.cleared = D.stages.length; s.gold = 1e6; s.gems = 1000; while (P.upgrade(t)); assert(P.level() === L.length && P.next() === null); s.campAt = t - 99 * H; const top = idle.collect(t, () => 0.5); assert.equal(top.items.length, Math.floor(16 / D.idle.itemHours));

  assert.equal(backup.parse(backup.text()).depot, L.length); for (const [bad, good] of [[99, L.length], ['x', undefined], [0, undefined], [2.7, 2]]) { s.depot = bad; assert.equal(backup.parse(JSON.stringify({ game: 'kul-taci', save: s })).depot, good); } delete s.depot;
};
