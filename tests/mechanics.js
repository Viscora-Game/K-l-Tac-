// run.js tarafından çağrılır: büyük yetenek ve kamp nöbeti kuralları.
module.exports = ({ data: D, state: S, battle: B, ults: U, idle: I }, assert) => {
  const near = (a, b, m) => assert(Math.abs(a - b) <= 1.01, `${m}: ${a} / ${b}`);

  // --- Büyük yetenekler ---
  for (const c of Object.values(D.classes)) assert(D.ults[c.ult], c.name);
  for (const st of D.stages.filter((x) => x.kind === 'boss')) assert(st.enemies.some(([id]) => D.wraths[id]), st.name + ' boss hamlesi');
  S.reset(); S.createHero('T', 'human', 'warrior'); ['ilyra', 'edda'].forEach(S.recruit);
  { const c = S.get().chars.hero, open = () => { const u = B.create(D.stages[0], 1).units.find((x) => x.charId === 'hero'); return [u.skills.length, !!u.ult].join(); };
    for (const [lv, want] of [[1, '1,false'], [9, '1,false'], [10, '1,true'], [29, '1,true'], [30, '2,true']]) { c.level = lv; assert.equal(open(), want, lv + '. seviyede açık yetenekler'); }
    assert.deepEqual(S.learns(c).map((k) => k.unlock), [1, 10, 30]); Object.values(S.get().chars).forEach((x) => { x.level = 10; }); }
  const boss = (auto) => { const b = B.create(D.stages[9], 5, auto); b.units.forEach((u) => { u.hp = u.maxHp *= 40; }); return b; };
  const until = (b, f) => { for (let i = 0; i < 9000 && !f(b); i++) B.step(b); assert(f(b)); };
  const hero = (b) => b.units.find((u) => u.charId === 'hero'), big = (b) => b.units.find((u) => u.wrath);
  {
    const b = boss(false); assert(!U.order(b, hero(b).id), 'dolmadan kullanılamaz');
    assert(!U.order(b, big(b).id), 'düşmana emir verilmez');
    until(b, () => big(b).charge > 0 && U.ready(hero(b))); assert(!b.events.some((e) => e.type === 'ult'), 'elle modda kendiliğinden kullanılmaz');
    assert(U.order(b, hero(b).id) && !U.order(b, hero(b).id), 'emir bir kez verilir');
    until(b, () => b.events.some((e) => e.type === 'break')); assert.equal(big(b).charge, 0); assert(big(b).stun > 0, 'kırılan boss sersemler'); assert(hero(b).energy < 100, 'öfke harcanır');
  }
  {
    const b = boss(false); until(b, () => b.events.some((e) => e.type === 'wrath')); const w = b.events.find((e) => e.type === 'wrath');
    assert.equal(w.targets.length, b.units.filter((u) => u.charId).length, 'kırılmayan hamle bütün ekibe vurur');
  }
  { const b = boss(true); until(b, () => b.events.some((e) => e.type === 'ult')); }

  // --- Kamp nöbeti ---
  const H = 3600000, t0 = 1e12, st = D.stages[0];
  S.reset(); S.createHero('T', 'human', 'warrior'); assert.equal(I.peek(t0).gold, 0);
  assert.equal(I.collect(t0 + 5 * H), null, 'ilk bölümden önce kazanç yok');
  S.finishStage(0, true, () => 0.9); S.get().campAt = t0;
  assert.equal(I.collect(t0 + 60000), null, 'en az beş dakika');
  near(I.peek(t0 + 2 * H).gold, st.base.gold * D.idle.goldPerHour * 2, 'saatlik altın'); assert.equal(I.peek(t0 + 2 * H).items, 0);
  assert.equal(I.peek(t0 + 8 * H).gold, I.peek(t0 + 90 * H).gold, 'sandık dolunca artmaz');
  const base = I.peek(t0 + 4 * H).gold; ['ilyra', 'edda', 'gorrak', 'vesper', 'zahir'].forEach(S.recruit); assert.equal(S.reserves().length, 1); near(I.peek(t0 + 4 * H).gold, base * 1.1, 'yedek nöbetçi');
  const gold = S.get().gold, bag = S.get().items.length, r = I.collect(t0 + 8 * H, () => 0.5);
  assert.equal(S.get().gold, gold + r.gold); assert.equal(S.get().items.length, bag + 2); assert.equal(r.shards.length, 1); assert(r.xp > 0 && r.chars.length === 6);
  assert.equal(I.collect(t0 + 8 * H), null, 'iki kez toplanmaz');
  assert.equal(I.peek(t0 + 3 * H).gold, 0, 'saat geri alınırsa kazanç yok'); assert.equal(S.get().campAt, t0 + 3 * H);
};
