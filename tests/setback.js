// run.js tarafından çağrılır: üst üste yenilgide ipucu ve bir kerelik iki kat tecrübe.
module.exports = ({ data: D, state: S, backup }, assert) => {
  S.reset(); S.createHero('T', 'human', 'mage'); const s = S.get(), lose = (i) => S.finishStage(i, false), base = (i) => Math.round(D.stages[i].xp * 0.3);
  for (let i = 0; i < 5; i++) S.finishStage(i, true, () => 0.5);
  const real = D.stages[5].power; D.stages[5].power = 1e9; // bölüm ekipten güçlü
  try {
    let r = lose(5); assert(!r.hint && !r.double && r.xp === base(5), 'ilk yenilgi sıradan');
    S.finishStage(4, true, () => 0.5); S.finishStage(4, false); // arada tekrar oynamak sayacı bozmaz, geçilmiş bölüm sayılmaz
    assert.equal(s.setback.n, 1); assert.deepEqual(backup.parse(backup.text()).setback, { at: 5, n: 1 });
    r = lose(5); assert(r.hint && r.double && r.xp === base(5) * 2, 'ikinci yenilgi iki kat tecrübe'); assert(backup.parse(backup.text()).setback.used, 'yedekle hak yenilenmez');
    r = lose(5); assert(r.hint && !r.double && r.xp === base(5), 'hak bölüm başına bir kez');
    for (let k = 0; k < 3; k++) { r = lose(2); assert(!r.hint && !r.double, 'geçilmiş bölümde yok'); }
    S.finishStage(5, true, () => 0.5); assert(!s.setback, 'geçince sayaç silinir');
  } finally { D.stages[5].power = real; }
  const p6 = D.stages[6].power; D.stages[6].power = 1; lose(6); const e = lose(6); D.stages[6].power = p6; assert(e.hint && !e.double, 'güç yetiyorsa iki kat yok, ipucu var');
  for (const bad of [{ at: 99, n: 1 }, { at: 6, n: 'x' }, 7]) { s.setback = bad; assert(!backup.parse(backup.text()).setback); }
};
