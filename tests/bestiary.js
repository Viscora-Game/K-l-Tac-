// run.js tarafından çağrılır: karşılaşılan düşmanların kaydı.
module.exports = ({ data: D, state: S, bestiary: M, backup }, assert) => {
  S.reset(); S.createHero('Test', 'human', 'mage'); const foe = D.stages[0].enemies[0][0], boss = D.stages[9].enemies.map((e) => e[0]).find((id) => D.enemies[id].boss);
  assert(!M.met(foe) && !M.met(boss), 'yeni oyunda kimse tanınmaz');
  M.meet([boss, boss]); M.meet([boss]); assert(M.met(boss) && S.get().seen.filter((k) => k === 'm-' + boss).length === 1, 'bir kez yazılır');
  const copy = backup.parse(backup.text()); S.reset(); S.restore(copy); assert(M.met(boss) && !M.met(foe), 'yedekle taşınır');
  S.finishStage(0, true, () => 0.5); assert(D.stages[0].enemies.every(([id]) => M.met(id)), 'geçilmiş bölümün düşmanı tanınır');
};
