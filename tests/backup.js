// run.js tarafından çağrılır: kayıt yedeği (gidiş-dönüş, bozuk dosya) ve toplu satış.
module.exports = ({ data: D, state: S, gear, forge, backup }, assert) => {
  S.reset(); S.createHero('Test', 'human', 'mage'); for (let i = 0; i < 30; i++) S.finishStage(i, true, () => ((i * 37) % 100) / 100); gear.equipTeam(); S.setOpt('sfx', 35); S.firstView('g-map');
  const was = JSON.parse(JSON.stringify(S.get())), file = backup.text(), copy = backup.parse(file);
  S.reset(); assert(!S.hasGame()); S.restore(copy); const s = S.get();
  for (const k of ['chars', 'order', 'team', 'items', 'gold', 'gems', 'cleared', 'seen']) assert.deepEqual(s[k], was[k], 'yedek: ' + k); assert.equal(S.opt('sfx'), 35); assert(S.addItem('axe', 'common', 1).uid > Math.max(...was.items.map((i) => i.uid)));

  // Geçersiz dosya hiç yüklenmez; elle bozulmuş değerler ayıklanır
  for (const bad of ['', 'x', 'null', '[]', '{}', '{"game":"kul-taci"}', JSON.stringify({ save: was }), JSON.stringify({ game: 'kul-taci', save: { ...was, chars: {} } }), JSON.stringify({ game: 'kul-taci', save: { ...was, chars: { hero: { race: '__proto__', cls: 'mage' } } } })]) assert.equal(backup.parse(bad), null, bad.slice(0, 40));
  const odd = backup.parse(JSON.stringify({ game: 'kul-taci', save: { ...was, gold: 'çok', cleared: 9999, team: { hero: { depth: 99, lane: 0 } }, items: [null, { uid: 1, base: 'yok', rarity: 'common' }], chars: { ...was.chars, hero: { ...was.chars.hero, level: 1e9, equip: { weapon: 1 } }, yabanci: {} } } }));
  assert(odd.gold === 0 && odd.cleared === D.stages.length && !odd.items.length && odd.chars.hero.level === D.progress.maxLevel && !odd.chars.hero.equip.weapon && !odd.chars.yabanci && odd.team.hero.depth < D.board.sideDepth); S.restore(odd); assert(S.teamPower() > 0);

  // Toplu satış: yalnız işe yaramayan sıradanlar gider
  S.restore(copy); gear.equipTeam(); while (forge.ready()) forge.mergeAll(); gear.equipTeam(); S.addItem('ring', 'epic', 1); S.addItem('axe', 'common', 1);
  const list = gear.spare(), n = S.get().items.length, gold = S.get().gold, power = S.teamPower(); assert(list.length > 0 && list.every((i) => i.rarity === 'common' && !S.wearerOf(i.uid)));
  const r = gear.sellSpare(); assert(r.count === list.length && S.get().items.length === n - r.count && S.get().gold === gold + r.gold && S.teamPower() === power && !gear.spare().length);
  for (let i = 0; i < 3; i++) S.addItem('sword', 'common', 1); assert(!gear.spare().some((i) => i.base === 'sword'), 'birleşecek üçlü satılmaz');

  // Android kopyası: tarayıcı deposu boşsa kayıt oradan gelir, ilerleme silinince kopya da silinir
  let kept = ''; globalThis.KulApp = { sakla: (t) => { kept = t; }, saklanan: () => kept };
  S.restore(copy); const now = JSON.stringify(S.get()); assert.equal(kept, now); localStorage.removeItem('kul-taci.save.v1'); S.init(); assert.equal(JSON.stringify(S.get()), now, 'kopyadan geri geldi'); assert.equal(localStorage.getItem('kul-taci.save.v1'), now);
  localStorage.removeItem('kul-taci.save.v1'); kept = 'bozuk'; S.init(); assert(!S.hasGame()); S.restore(copy); S.reset(); assert.equal(kept, ''); S.init(); assert(!S.hasGame());
  delete globalThis.KulApp; S.restore(copy);
};
