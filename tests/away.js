// run.js tarafından çağrılır: nöbet ekranı açık değilken ilerleyen dalgalar.
module.exports = ({ data: D, state: S, endless: E, backup }, assert) => {
  const t0 = new Date(2031, 0, 5, 12).getTime(), H = 3600000, run = (a) => { while (!a.run(1000)); return a.res; }, rng = (n) => () => ((n = (n * 16807) % 2147483647) / 2147483647);
  S.reset(); S.createHero('Test', 'human', 'mage'); assert.equal(E.away(t0), null); delete S.get().wave;
  for (let i = 0; i < 20; i++) S.finishStage(i, true, () => 0.5); const s = S.get(); s.gems = 0;
  assert.equal(E.away(t0), null, 'ilk ziyarette geçmiş süre sayılmaz'); assert.equal(E.away(t0 + 30000), null, 'kısa ara sayılmaz'); assert.equal(E.away(t0 - H), null, 'geri alınan saat');
  s.wave = { best: 0, day: 0, count: 0, at: t0 }; const gold = s.gold, xp = JSON.stringify(s.chars), items = s.items.length, r = run(E.away(t0 + 8 * H, rng(7)));
  assert(r.waves > 0 && r.best === s.wave.best && r.best > 0 && r.waves >= r.best); assert(s.gold === gold && JSON.stringify(s.chars) === xp && s.items.length === items, 'altın, tecrübe ve eşya vermez'); assert.equal(s.gems, Math.floor(r.best / D.endless.gemEvery) * D.endless.gems);
  assert.equal(E.away(t0 + 8 * H), null, 'aynı süre iki kez sayılmaz');
  const was = s.wave.best; run(E.away(t0 + 9 * H, rng(9))); assert(s.wave.best >= was, 'rekor düşmez');
  s.wave = { best: 0, day: 0, count: 0, at: t0 }; const few = run(E.away(t0 + 61000, rng(7))); assert(few.waves < r.waves, 'kısa sürede az dalga geçilir');
  assert.equal(backup.parse(backup.text()).wave.at, s.wave.at); delete s.wave;
};
