// Kül Kulesi: hafta ve gün dönüşü, katların dizilişi, dinlenme, kuleye özel dizilim, ödüller, yedek, düşman yetenekleri ve kat kuralları.
module.exports = (G, assert) => {
  const { data: D, state: S, battle: B, tower: K } = G, T0 = D.tower, clock = Date.now, DAY = 864e5, eq = (a, b, m) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), m);
  let at = new Date(2026, 11, 21, 10).getTime(); Date.now = () => at; // pazartesi sabahı
  const fresh = () => { S.reset(); S.createHero('K', 'human', 'warrior'); ['ilyra', 'edda', 'naela', 'gorrak', 'urga', 'vesper'].forEach(S.recruit); const s = S.get(); s.cleared = 60; for (const id in s.chars) s.chars[id].level = 40; return s; };
  const units = (part = 1) => Object.keys(S.get().team).map((id) => ({ id, part: typeof part === 'object' ? part[id] ?? 1 : part }));
  try {
    let s = fresh(); s.cleared = T0.from - 1; assert(!K.open() && K.now() === null && K.view() === null, 'kule erken açılmaz'); s.cleared = 60;

    // Hafta ve gün
    let t = K.now(); assert.equal(K.view().days, 7); assert(t.tier === 1 && K.view().tier === 1); t.floor = 6; t.best = 6; t.rest = { hero: 1 }; const week = t.week;
    at += DAY; K.now(); assert.equal(t.floor, 6, 'gün dönünce kat kalır'); eq(t.rest, {}, 'gün dönünce herkes dinlenmiştir'); assert.equal(K.view().days, 6);
    t.rest = { hero: 2 }; at -= 3 * DAY; K.now(); assert(t.floor === 6 && t.rest.hero === 2 && t.week === week, 'saati geri almak bir şey vermez'); at += 3 * DAY;
    at += 6 * DAY; K.now(); assert(t.week === week + 1 && t.floor === 0 && t.best === 6, 'pazartesi yeni kule, rekor kalır');

    // Haftanın planı: her onlukta aynı kural bir kez, boss katlarında boss'a uyan kural, her bölümün dört düşmanı da ilk iki katta görünür
    assert.equal(D.towerWings.length, T0.floors / T0.room); const all = D.towerWings.flatMap((w) => [...w.foes, w.boss]); assert.equal(new Set(all).size, 30); for (const id of all) { assert(D.enemies[id].note, id + ' notsuz'); assert(!D.stages.some((st) => st.enemies.some((e) => e[0] === id)), id + ' hikâyede çıkmaz'); }
    for (let w = 2970; w < 3000; w++) { const p = K.plan(w); assert.equal(p.rules.length, T0.floors); assert.equal(p.foes.length, T0.floors); for (let f = 0; f < 30; f += 10) assert.equal(new Set(p.rules.slice(f, f + 10)).size, 10); for (let f = 0; f < 30; f += 5) { assert(p.rules[f + 4].boss); assert.equal(new Set([...p.foes[f], ...p.foes[f + 1]]).size, 4); } }
    for (const from of [40, 73, 120, 200]) { s.cleared = from; t.from = from; for (let f = 1; f <= T0.floors; f++) {
      const st = K.stage(f), w = D.towerWings[st.wing], own = st.enemies.filter(([id]) => w.foes.includes(id)), chief = st.enemies.filter(([id]) => id === w.boss); assert(st.biome <= Math.min(D.biomes.length - 1, Math.floor(from / D.perBiome)), 'ilerideki bölge görünmez');
      assert.equal(new Set(st.enemies.map((e) => e[1] + '-' + e[2])).size, st.enemies.length, 'iki düşman aynı karoda'); st.enemies.forEach(([id]) => assert(D.enemies[id], id)); assert.equal(st.kind === 'boss', f % 5 === 0); assert.equal(chief.length, f % 5 ? 0 : 1); assert.equal(st.theme, w.theme);
      if (st.rule.count === 0) assert.equal(own.length, 1); else assert(own.length >= 2 && own.length <= 3, `kat ${f}: ${own.length} özel düşman`); assert.equal(JSON.stringify(K.stage(f)), JSON.stringify(st), 'kat değişmez'); } }

    // Dinlenme, dizilim ve ödül
    s = fresh(); while (K.plan(K.now().week).rules.slice(0, 6).some((x) => x.team)) at += 7 * DAY; t = K.now(); const home = JSON.stringify(s.team), gems = s.gems, energy = JSON.stringify(s.energy); K.enter(); assert(t.home); K.enter(); assert.equal(JSON.stringify(t.home), home, 'iki kez girmek hikâye ekibini bozmaz');
    const [a, b2] = Object.keys(s.team).filter((k) => k !== 'hero'); K.begin(); assert.equal(K.rest(a), T0.rest.down, 'yarıda kapatmak yenilgidir'); const g0 = s.gold;
    let r = K.finish(true, units({ [a]: 0, [b2]: 0.3 })); assert(r.win && t.floor === 1 && s.gold === g0 + r.gold && r.gold > 0); eq([r.down, r.hurt], [[a], [b2]]); eq(t.rest, { [a]: 2, [b2]: 1 }, 'düşen iki, yaralı bir kat dinlenir'); assert(K.block(), 'dinlenen sahaya çıkamaz');
    K.leave(); K.enter(); assert(!s.team[a] && !s.team[b2] && s.team.hero && !K.block(), 'dinlenenin yeri boş kalır');
    K.begin(); K.finish(true, units()); eq(t.rest, { [a]: 1 }, 'kat geçildikçe dinlenir'); K.leave(); K.enter(); assert(s.team[b2] && !s.team[a], 'iyileşen kendi yerine döner');
    K.begin(); r = K.finish(false); assert(!r.gold && r.down.includes('hero') && t.floor === 2); assert(K.rest('hero') === 2 && K.rest(a) === 1, 'yenilgide sahadakiler düşer, bekleyenin süresi azalmaz');
    at += DAY; K.now(); assert(!K.rest('hero') && !K.rest(a), 'ertesi gün herkes hazır'); t.floor = 4; K.leave(); K.enter(); K.begin(); t.rest.yedek = 2; r = K.finish(true, units(0.1)); assert(r.healed && !Object.keys(t.rest).length && t.floor === 5, 'boss katı herkesi iyileştirir');
    K.leave(); K.enter(); S.unplace(a); K.leave(); eq(Object.keys(s.team).sort(), Object.keys(JSON.parse(home)).sort(), 'hikâye ekibi geri döner'); assert(!t.home); K.enter(); assert(!s.team[a], 'kule dizilimi hatırlanır');
    K.follow('prep', 'kule'); K.follow('roster', { back: 'kule' }); assert(t.home); K.follow('roster', {}); assert(!t.home, 'kuleden çıkınca hikâye ekibi'); K.enter(); S.save(); S.init(); assert(!S.get().tower.home, 'oyun kapanırsa da hikâye ekibi döner');
    s = S.get(); t = K.now(); for (const f of [5, 10, 30]) { t.floor = f - 1; K.enter(); K.begin(); const n = s.items.length; r = K.finish(true, units()); assert.equal(s.items.length - n, r.items.length); assert(r.items.length || r.shards.length, 'ödüllü kat ' + f); assert.equal(r.top, f === 30); } eq([t.tier, t.floor, r.tier, r.floor, t.best, t.bestTier, t.rest], [2, 0, 2, 30, 30, 1, {}], 'zirveden sonra üst kademe açılır');
    assert.equal(s.gems, gems, 'kule elmas vermez'); assert.equal(JSON.stringify(s.energy), energy, 'kule enerji harcamaz');
    K.leave(); const narrow = K.plan(t.week).rules.findIndex((x) => x.team === 4); if (narrow >= 0) { t.floor = narrow; K.enter(); assert(Object.keys(s.team).length <= 4 && !K.block()); K.leave(); }

    // Yedek: bozuk değerler temizlenir
    const c = K.clean({ week: 5, day: 40, from: 9999, floor: 99, best: -3, rest: { hero: 9, yok: 1 }, teams: { 4: { hero: { depth: 0, lane: 1 }, ilyra: { depth: 0, lane: 1 } }, 99: {} } }, s.chars); eq([c.tier, c.from, c.floor, c.best, c.rest, c.teams], [0, D.stages.length, 30, 0, { hero: 2 }, { 4: { hero: { depth: 0, lane: 1 } } }]); assert.equal(K.clean({ week: 'x' }, s.chars), null);

    // Kademe: güç ve ödül artar, yeni hafta kalınan yerden sürer, çıkamayan iner, denemeyen inmez
    s = fresh(); t = K.now(); const at1 = (n, f = 12) => K.stage(f, { ...t, tier: n }), go = (o) => { Object.assign(t, o); at += 7 * DAY; K.now(); return t.tier; };
    for (const n of [1, 2, 3, 12]) { assert(Math.abs(K.rampOf(12, n + 1) / K.rampOf(12, n) - T0.tier.step) < 1e-9); assert(K.shards({ from: 60, tier: n + 1 }) >= K.shards({ from: 60, tier: n })); } assert(K.rampOf(1, 0) < K.rampOf(1, 1) && K.rampOf(30, 0) < K.rampOf(30, 1)); assert(at1(5).gold > at1(1).gold && at1(50).gold <= Math.ceil(at1(1).gold * (1 + T0.tier.most)) + 1);
    assert(JSON.stringify(K.plan(9, 1)) !== JSON.stringify(K.plan(9, 2)), 'üst kademe başka bir kuledir'); assert.equal(go({ tier: 3, tried: 1, floor: 10 }), 3); assert.equal(go({ tried: 1, floor: 9 }), 2); assert(K.view().fell); K.enter(); K.begin(); assert(!K.view().fell && t.tried === 1); K.leave();
    assert.equal(go({ tried: 0, floor: 0 }), 2, 'hiç denemeyen inmez'); assert.equal(go({ tried: 2, floor: 3 }), 2, 'kuleyi bitiren inmez'); assert.equal(go({ tier: 1, tried: 1, floor: 2 }), 0); assert.equal(go({ tried: 1, floor: 2 }), 0, 'ısınmanın altı yok'); assert.equal(go({ tried: 1, floor: 15 }), 1); assert(!K.view().fell);
    Object.assign(t, { tier: 0, floor: 29, best: 0, bestTier: 0 }); K.enter(); K.begin(); K.finish(true, units()); eq([t.tier, t.best, t.bestTier], [1, 30, 0]); K.enter(); K.begin(); K.finish(true, units()); eq([t.floor, t.best, t.bestTier], [1, 1, 1], 'üst kademe rekoru geçer'); K.leave();

    // Kulenin ilk taslağından kalan ya da bozuk kayıt oyunu açılmaz hâle getirmez
    const load = (v) => { s = fresh(); s.tower = v; S.save(); S.init(); s = S.get(); return K.view(); }, today = K.now(), old = { week: today.week, day: today.day, from: 60, floor: 25, best: 25, lost: { hero: 2, ilyra: 2 }, teams: { 6: { urga: { depth: 1, lane: 0 } } } };
    let v0 = load(old); assert(v0.floor === 25 && v0.tier === 0 && v0.best === 25 && v0.fresh === s.order.length && !s.tower.lost, 'eski kayıt kaldığı kattan sürer'); K.enter(); assert(s.team.urga && !K.block()); K.leave();
    v0 = load({ ...old, home: { hero: { depth: 0, lane: 1 } }, cap: 6 }); assert(v0 && !s.tower.home && s.team.hero, 'kulede kalmış eski kayıt da açılır'); for (const bad of [null, 5, {}, { week: 1 }, { ...old, teams: 3, rest: 'x' }]) assert(load(bad), JSON.stringify(bad));

    // Kural alanları hikâyedeki bölge olaylarının alanlarıyla karışmamalı
    const own = ['silent', 'foe', 'ward', 'opening', 'reach', 'thorns', 'leech', 'burst', 'limit', 'team', 'count']; for (const x of Object.values(D.events)) for (const k of own) assert(!(k in x), x.name + ': ' + k);
    // Kurallar savaşa işliyor
    s = fresh(); const rule = (n) => D.towerRules.find((x) => x.id === n), base = (n, foes = ['jailer', 'cageBones']) => B.create(K.build(4, rule(n), 60, 3, foes, 77), 5, true), run = (n) => B.runToEnd(base(n));
    for (const x of D.towerRules) { const b = run(x.id); assert(b.over && b.time <= b.limit + 0.2, x.id); assert(x.name && x.desc && x.color && x.hard > 0, x.id); }
    assert.equal(base('sand').limit, 45); assert(base('skin').units.filter((u) => u.side !== 'ally').every((u) => u.shield > 0)); assert(base('skin').units.filter((u) => u.side === 'ally').every((u) => !u.shield));
    assert(!run('mute').log.some((e) => e.type === 'ult' || e.t === 'ult'), 'Suskun Taş büyük yeteneği kapatır'); assert.equal(base('giant').units.filter((u) => u.side !== 'ally').length, 1); assert(base('swarm').units.length > base('well').units.length, 'Sürü kalabalıktır');

    // Düşman yetenekleri: her biri tek başına sahada, söylediğini yapıyor
    const duel = (id, skill, before) => { const b = base('first', [id]); b.event = null; const u = b.units.find((x) => x.look.kind === id); b.units = b.units.filter((x) => x.side === 'ally' || x === u); if (before) before(b, u); const k = u.skills.find((x) => x.id === skill), pals = b.units.filter((x) => x.side === 'ally'), was = pals.map((x) => ({ ...x }));
      return { b, u, pals, was, ok: G.foeSkills.cast(b, u, k, pals.find((x) => x.x === Math.max(...pals.map((y) => y.x)))) }; };
    let d = duel('jailer', 'chainhook'); assert(d.ok); const pulled = d.pals.findIndex((x, i) => x.x !== d.was[i].x); assert(pulled >= 0 && d.was[pulled].x === Math.min(...d.was.map((x) => x.x)) && B.dist(d.pals[pulled], d.u) <= 1, 'kanca en arkadakini çeker');
    d = duel('tome', 'devour', (b) => { b.units.filter((x) => x.ult).forEach((x, i) => { x.energy = 60 + i; }); }); assert(d.ok && d.pals.filter((x, i) => x.energy < d.was[i].energy - 20).length === 1, 'öfke yutar'); d = duel('tome', 'devour', (b) => b.units.forEach((x) => { x.energy = 10; })); assert(!d.ok, 'yutacak öfke yoksa bekler');
    d = duel('candelabra', 'waxward'); assert(d.ok && d.u.shield > 0); d = duel('bellGhoul', 'bigbell'); assert(d.ok && d.pals.every((x) => x.dead || x.noStun || x.stun > 0), 'çan herkesi sersemletir');
    d = duel('weathercock', 'gust', (b, u) => { u.range = 9; }); assert(d.ok && d.pals.every((x) => x.x >= 0) && new Set(d.pals.map((x) => x.x + '-' + x.lane)).size === d.pals.length, 'savrulanlar üst üste binmez');
    d = duel('mirrorShard', 'reflect'); const hitter = d.pals[0]; hitter.hp = hitter.maxHp; B.rules.hurt(d.b, hitter, d.u, 50); assert(d.ok && hitter.hp < hitter.maxHp, 'ayna hasarı geri yollar'); d.b.time += 9; const kept = hitter.hp; B.rules.hurt(d.b, hitter, d.u, 50); assert.equal(hitter.hp, kept, 'parıltı sönünce yollamaz');
    d = duel('bookworm', 'gnaw', (b, u) => { u.range = 9; }); assert(d.ok && d.pals.some((x) => x.bare < 1)); d = duel('shade', 'lifesip', (b, u) => { u.range = 9; u.hp = 1; }); assert(d.ok && d.u.hp > 1, 'can yudumu');
    d = duel('nightOwl', 'swoop', (b) => { b.units[1].hp = b.units[1].maxHp * 0.4; }); assert(d.ok && d.pals[1].hp < d.was[1].hp, 'yaralıya dalar'); d = duel('nightOwl', 'swoop'); assert(!d.ok);
    d = duel('emberGuard', 'embercut'); B.rules.hurt(d.b, d.pals[0], d.u, 1e6); assert(!d.u.dead && d.u.hp > 0, 'küllerinden kalkar'); B.rules.hurt(d.b, d.pals[0], d.u, 1e6); assert(d.u.dead, 'yalnız bir kez');
    d = duel('boiler', 'steamslam', (b, u) => { b.units[0].x = u.x - 1; b.units[0].lane = u.lane; }); const by = d.pals[0].hp; B.rules.hurt(d.b, d.pals[0], d.u, 1e6); assert(d.u.dead && d.pals[0].hp < by, 'kazan patlar');
  } finally { Date.now = clock; }
};
