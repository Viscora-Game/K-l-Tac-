// Irk geçimi ve bölge yatkınlığı: çift bir kez sayılır, takım gücü ve savaş aynı katı kullanır.
module.exports = (G, assert) => {
  const { data: D, state: S, battle: B, bonds: N } = G, R = D.bondRules, near = (a, b, m) => assert(Math.abs(a - b) < 1e-9, m || `${a} ≠ ${b}`), c = (race, id = 'hero') => ({ race, id });
  const themes = new Set(D.biomes.map((b) => b.theme));
  for (const r in D.races) assert(D.origins[D.races[r].origin], r); for (const id in D.recruits) assert(N.origin({ ...D.recruits[id], id }), id);
  for (const k in D.origins) { const o = D.origins[k], all = [...o.strong, ...o.weak]; assert(all.every((t) => themes.has(t)) && new Set(all).size === all.length, k); }
  for (const x of [...D.feuds, ...D.friends]) assert(x.why && x.pair.length === 2 && x.pair.every((r) => D.races[r])); assert(!D.feuds.some((x) => D.friends.some((y) => x.pair.every((r) => y.pair.includes(r)))));

  near(N.mood([c('elf'), c('human')]).mult, 1); near(N.mood([c('elf'), c('orc'), c('elf'), c('orc')]).mult, 1 - R.feud, 'aynı çift bir kez sayılır'); near(N.mood([c('elf'), c('fae')]).mult, 1 + R.friend); near(N.mood([c('elf'), c('fae'), c('orc')]).mult, 1 + R.friend - R.feud);
  assert(N.edge({ ...D.recruits.borra, id: 'borra' }, 'ice') > 1 && N.edge({ ...D.recruits.borra, id: 'borra' }, 'volcano') < 1, 'buz kökenli lavda zayıf'); near(N.edge(c('human'), 'volcano'), 1);

  S.reset(); S.createHero('T', 'drake', 'mage'); S.recruit('pipa'); const hero = S.get().chars.hero, raw = S.power(hero) + S.power(S.get().chars.bram) + S.power(S.get().chars.pipa); // ejderkan ile peri geçinemez
  assert.equal(S.teamPower(), Math.round(raw * (1 - R.feud))); assert(S.teamPower('forge') > S.teamPower() && S.teamPower('ice') < S.teamPower());
  const at = (theme) => B.create({ enemies: [['goblin', 0, 0]], level: 1, biome: 0, theme }, 3, true).units.find((u) => u.charId === 'hero'), t = S.charStats(hero), row = D.rows[S.get().team.hero.depth].ranged.atk;
  near(at('volcano').atk, t.atk * (1 - R.feud) * (1 + R.strong) * row); near(at('ice').atk, t.atk * (1 - R.feud) * (1 - R.weak) * row); assert.equal(at('ash').maxHp, Math.round(t.hp * (1 - R.feud)));
};
