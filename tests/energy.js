// run.js tarafından çağrılır: atla enerjisinin harcanması, dolması, satışı ve yedeği.
module.exports = ({ data: D, state: S, energy: A, shop, backup }, assert) => {
  const M = 60000, E = D.energy, t = new Date(2031, 0, 6, 12).getTime(), step = E.minutes * M;
  S.reset(); S.createHero('Test', 'human', 'mage'); const s = S.get(); s.cleared = E.freeStages - 1; for (let i = 0; i < 50; i++) assert(A.spend(t)); assert(!s.energy, 'ilk bölümlerde bedava');
  s.cleared = E.freeStages; const times = E.max / E.skip; for (let i = 0; i < times; i++) assert(A.spend(t)); assert(!A.spend(t) && A.peek(t).n === 0, 'dolu enerji 8 atlama');
  assert.equal(A.peek(t + step - 1).n, 0); assert.equal(A.peek(t + step).n, 1); assert.equal(A.peek(t + step + M).left, step - M); assert(!A.spend(t + 3 * step - 1) && A.spend(t + 3 * step)); assert.equal(A.peek(t + 99 * step).n, E.max, 'sınırda durur');
  // Harcayınca yarım kalan dolum yanmaz; geri alınan saat kilitlemez
  s.energy = { n: 5, at: t }; assert(A.spend(t + 6 * M)); assert.equal(A.peek(t + step).n, 3); s.energy = { n: 0, at: t + 1e9 }; assert.equal(A.peek(t).left, step); assert.equal(A.peek(t + step).n, 1);
  // Satın alınan sınırın üstüne eklenir ve silinmez, üstündeyken dolmaz
  const packs = D.shop.filter((o) => o.energy && o.cost.gems); assert.deepEqual(packs.map((o) => [o.cost.gems, o.energy]), [[50, 24], [100, 50], [200, 124]]);
  for (const o of packs) { s.energy = { n: 20, at: t }; s.gems = o.cost.gems - 1; assert(!shop.buy(o.id, Math.random, t) && s.energy.n === 20); s.gems++; assert(shop.buy(o.id, Math.random, t)); assert(s.gems === 0 && A.peek(t + 9 * step).n === 20 + o.energy, o.id); }
  const sip = D.shop.find((o) => o.energy && o.cost.ad); s.energy = { n: 0, at: t }; for (let i = 0; i < sip.cost.ad; i++) assert(shop.buy(sip.id, Math.random, t)); assert(!shop.buy(sip.id, Math.random, t) && s.energy.n === sip.energy * sip.cost.ad);
  const read = (e) => { s.energy = e; return backup.parse(JSON.stringify({ game: 'kul-taci', save: s })).energy; }; assert.deepEqual(read({ n: 130, at: t }), { n: 130, at: t }); for (const bad of [null, 'x', { n: -4, at: t }, { n: 3 }]) assert.equal(read(bad), undefined);
  S.reset();
};
