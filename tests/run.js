// Çalıştır: node tests/run.js [ırk...]  — kuralları ve ilerleme dengesini arayüzsüz sınar.
const assert = require('assert');
const mem = {};
globalThis.localStorage = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; }, removeItem: (k) => { delete mem[k]; } };
require('../tools/load')('data', 'core');
const { data: D, state: S, battle: B } = globalThis.G;

// Kurallar çizimden bağımsız: bu test hiçbir görsel dosyası yüklemeden savaşları çalıştırır
assert(!globalThis.G.art && !globalThis.G.sprites);

// Veri bütünlüğü
for (const r of Object.values(D.races)) r.classes.forEach((c) => assert(D.classes[c]));
for (const c of [...Object.values(D.classes), ...Object.values(D.enemies)]) c.skills.forEach((k) => assert(D.skills[k]));
for (const r of Object.values(D.recruits)) assert(S.isClassAllowed(r.race, r.cls));
for (const st of D.stages) {
  assert.equal(new Set(st.enemies.map((e) => e[1] + '-' + e[2])).size, st.enemies.length);
  st.enemies.forEach((e) => assert(D.enemies[e[0]]));
  [st.intro, st.outro].filter(Boolean).forEach((id) => assert(D.scenes[id], id));
}
require('./story')(D);
assert.equal((D.board.sideDepth * 2 + D.board.neutral) * D.board.lanes, 32);

// Kurallar
S.init(); S.createHero('Test', 'elf', 'archer');
assert.throws(() => { S.reset(); S.createHero('x', 'dwarf', 'mage'); });
S.reset(); S.createHero('Test', 'elf', 'archer');
const heavy = S.addItem('helmH', 'common'), med = S.addItem('helmM', 'common');
assert(!S.equip('hero', heavy.uid)); 
const hp0 = S.charStats(S.get().chars.hero).hp;
assert(S.equip('hero', med.uid)); assert(!S.sell(med.uid), 'takılı eşya satılmamalı'); const g0 = S.get().gold; assert(S.sell(heavy.uid) && S.get().gold > g0); assert(S.charStats(S.get().chars.hero).hp > hp0);
S.unequip('hero', 'helmet'); assert.equal(S.charStats(S.get().chars.hero).hp, hp0);
['ilyra', 'edda', 'gorrak', 'vesper', 'zahir', 'sigrun'].forEach(S.recruit);
assert.deepEqual(S.reserves(), ['zahir', 'sigrun'], '6 kişiden sonrası yedekte bekler');
assert(S.swap('zahir', 'bram') && S.get().team.zahir && !S.get().team.bram && !S.swap('zahir', 'edda'), 'yedek sahadakinin yerine geçer');
{ const x = S.get().chars.bram.xp, lv = S.get().chars.bram.level; S.finishStage(0, false); assert(S.get().chars.bram.xp > x || S.get().chars.bram.level > lv, 'yedek de tecrübe alır'); }
S.get().chars.extra = { ...S.get().chars.hero, id: 'extra' };
assert.equal(Object.keys(S.get().team).length, 6); 
const free = [0, 1, 2].flatMap((d) => [0, 1, 2, 3].map((l) => [d, l])).find(([d, l]) => !S.at(d, l));
assert(!S.place('extra', ...free), '7. karakter alınmamalı');
// Kayıt geri yükleme
S.save(); const before = JSON.stringify(S.get()); S.init(); assert.equal(JSON.stringify(S.get()), before);

// Konum sonucu değiştiriyor mu?
S.reset(); S.createHero('T', 'human', 'archer'); S.recruit('ilyra');
const res = (d) => { S.place('hero', d, 0); return B.runToEnd(B.create(D.stages[2], 7)); };
const a = res(0), c = res(2);
assert.notEqual(a.time + a.units[0].dealt, c.time + c.units[0].dealt);
assert.equal(JSON.stringify(B.runToEnd(B.create(D.stages[2], 7)).log), JSON.stringify(c.log), 'aynı tohum aynı savaş');

require('./mechanics.js')(globalThis.G, assert);
require('./rules.js')(globalThis.G, assert);
require('./gear.js')(globalThis.G, assert);
require('./fixes.js')(globalThis.G, assert);
require('./backup.js')(globalThis.G, assert);
require('./bestiary.js')(globalThis.G, assert);
require('./ads.js')(globalThis.G, assert);
require('./allies.js')(globalThis.G, assert);
require('./bonds.js')(globalThis.G, assert);

// Denge: her ırk/sınıfla rota kaç denemede bitiyor?
function equipAll() {
  const s = S.get(), worth = (it) => { const st = S.itemStats(it); return (st.hp || 0) * 0.35 + (st.atk || 0) * 2.8 + (st.def || 0) * 2.2 + (st.crit || 0) * 100; };
  const squad = Object.keys(s.team); // kaynak yalnızca sahadakilere harcanır
  for (const it of [...s.items].sort((x, y) => worth(y) - worth(x))) if (!S.wearerOf(it.uid)) for (const id of squad) {
    const slot = D.items[it.base].slot, cur = s.chars[id].equip[slot];
    if ((!cur || worth(S.getItem(cur)) < worth(it)) && S.equip(id, it.uid)) break;
  }
  for (const it of [...s.items]) S.sell(it.uid);
  for (let go = true; go;) { go = false; for (const id of squad) S.starUp(id); const open = squad.filter((id) => s.chars[id].level < S.levelCap(s.chars[id])); if (!open.length) break; go = S.train(open.reduce((x, y) => (s.chars[y].level < s.chars[x].level ? y : x))); }
}
const only = process.argv.slice(2).filter((a) => D.races[a]); // ırk adı verilirse denge yalnızca onun için denenir (paralel koşu için)
for (const race of only.length ? only : Object.keys(D.races)) for (const cls of D.races[race].classes) {
  const tries = D.stages.map(() => 0), times = [], starAt = []; let n = 0;
  S.reset(); S.createHero('T', race, cls);
  while (S.get().cleared < D.stages.length && n < 1500) {
    const i = S.get().cleared; equipAll(); { const k = Math.min(...Object.keys(S.get().team).map((id) => S.get().chars[id].stars)); while (starAt.length < k - 1) starAt.push(i + 1); }
    const b = B.runToEnd(B.create(D.stages[i], 100 + n++)); tries[i]++;
    S.finishStage(i, b.win, () => ((n * 37) % 100) / 100);
    if (b.win) times.push(Math.round(b.time)); else if (i) { const p = B.runToEnd(B.create(D.stages[i - 1], n)); S.finishStage(i - 1, p.win, () => ((n * 53) % 100) / 100); }
  }
  assert.equal(S.get().cleared, D.stages.length, `${race}/${cls} rotayı bitiremedi`);
  assert(Math.max(...tries) <= 36, `${race}/${cls}: ${tries.indexOf(Math.max(...tries)) + 1}. bölüm duvar olmuş (${Math.max(...tries) - 1} yenilgi)`); assert(Math.max(...times) <= 225, `${race}/${cls}: en uzun savaş süre sınırına dayandı`);
  const per = D.biomes.map((_, b) => tries.slice(b * 10, b * 10 + 10).reduce((x, y) => x + y, 0) - 10);
  const at = D.biomes.map((_, b) => times[b * 10 + 9]);
  console.log(`${race}/${cls}`.padEnd(16), 'yenilgi/biyom', per.join(' '), ' en kötü bölüm', Math.max(...tries) - 1, ' boss süresi', at.join(' '), ' sv', S.get().chars.hero.level, ' yıldız', Object.keys(S.get().team).map((id) => S.get().chars[id].stars).join(''), ' 2-5. yıldız bölümü', starAt.join('/'));
}
require('./cloud.js')(globalThis.G, assert).then(() => { console.log('Tüm testler geçti.'); process.exit(0); });
