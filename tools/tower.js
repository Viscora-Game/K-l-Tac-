// Kül Kulesi ölçümü: 11 sınıftan ekipler hikâyeyi oynar, belli yerlerde durup kuleyi dener.
// node tools/tower.js        → haftanın ilk gününde kaçıncı kata çıkıldığını ve kural başına kazanma payını yazar
// node tools/tower.js bak 0  → aynısı 0. (ısınma) kademede; sayı kademedir
// node tools/tower.js bolge  → D.towerPar'ı yazar: önce her bölgede duran ekibin tabanı, sonra kulenin altı bölümü ve boss'ları
// node tools/tower.js kural  → her kural için zorluğu ortalamaya eşitleyen "hard" değerini arar (data/tower.js'e elle yazılır)
const fs = require('fs'), path = require('path'), { fork } = require('child_process'), AT = [40, 70, 110, 150, 195], AIM = 0.6;
const avg = (l) => l.reduce((a, b) => a + b, 0) / (l.length || 1);
function worker() {
  const box = {}; globalThis.localStorage = { getItem: (k) => box[k] ?? null, setItem(k, v) { box[k] = v; }, removeItem(k) { delete box[k]; } };
  const { data: D, state: S, battle: B, tower: K } = require('./load')('data', 'core'), spend = require('./player')(globalThis.G), T = D.tower, [race, cls] = process.argv[3].split('/'), tune = process.argv[4] === 'kural', out = { rules: {}, climb: [] };
  const best = (n, ids = S.get().order) => { const s = S.get(), l = ids.map((id) => s.chars[id]).sort((a, b) => S.power(globalThis.G.bench.preview(b)) - S.power(globalThis.G.bench.preview(a))).slice(0, n), used = new Set(), team = {}; for (const c of l) { const p = D.classes[c.cls].prefRow; for (const depth of [p, 1, 0, 2]) { const lane = [1, 2, 0, 3].find((x) => !used.has(depth + '-' + x)); if (lane != null) { used.add(depth + '-' + lane); team[c.id] = { depth, lane }; break; } } } return team; };
  const ramp = (f) => K.rampOf(f), field = (st, seed) => B.runToEnd(B.create(st, seed));
  const TIER = +(process.argv[5] || 1); S.init(); S.reset(); S.createHero('T', race, cls); let n = 0;
  const reach = (at) => { while (S.get().cleared < at) { spend(); const i = S.get().cleared, b = field(D.stages[i], 100 + n++); S.finishStage(i, b.win || n % 30 === 0, () => ((n * 37) % 100) / 100); if (!b.win && i) S.finishStage(i - 1, true, () => ((n * 53) % 100) / 100); } spend(); };
  if (process.argv[4] === 'bolge') { // ana süreç sorar: { from, list: [[bölüm, boss mu, zorluk]] } → kazanma payları
    const plain = { hard: 1, count: 1, kind: 'passive', name: '' }; process.on('message', ({ from, list }) => { reach(from); process.send(list.map(([wing, boss, m]) => avg([0, 1, 2, 3, 4, 5].map((k) => { const p = K.plan(k * 9 + 3), f = wing * 5 + (boss ? 5 : 1 + (k % 4)), bi = Math.min(D.biomes.length - 1, Math.floor((k / 5) * (from / D.perBiome))), st = K.build(f, plain, from, bi, p.foes[f - 1], k * 77 + 5); return field({ ...st, hard: m }, k * 31 + 7).win ? 1 : 0; })))); }); return;
  }
  for (const at of AT) {
    reach(at); const save = JSON.stringify(S.get()), samples = {};
    for (let week = 1; week < 40; week++) { const p = K.plan(week); p.rules.forEach((r, i) => { const key = K.isBoss(i + 1) ? 'boss' : r.id, l = (samples[key] = samples[key] || []); if (l.length < 4 && (week + i) % 3 === 0) l.push([week, i + 1]); }); }
    const full = S.get().team;
    for (const key in samples) {
      const list = samples[key].map(([week, f]) => { const st = K.stage(f, { week, from: at }); st.hard /= ramp(f) * (key === 'boss' ? 1 : st.rule.hard); return st; });
      const win = (m) => avg(list.map((st) => { S.get().team = st.rule.team ? Object.fromEntries(Object.entries(full).sort((a, b) => S.power(S.get().chars[b[0]]) - S.power(S.get().chars[a[0]])).slice(0, 4)) : full; return avg([1, 2, 3].map((k) => field({ ...st, hard: st.hard * m }, k * 31 + 7).win ? 1 : 0)); }));
      const own = key === 'boss' ? 1 : D.towerRules.find((r) => r.id === key).hard, cell = (out.rules[key] = out.rules[key] || []); cell.push(tune ? [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.25, 1.4, 1.6, 1.8, 2.1, 2.5, 3].map(win) : [win(own)]);
    }
    S.get().team = full;
    if (!tune) for (let week = 50; week < 53; week++) { // bir haftanın ilk günü: dinlenmemiş en güçlü ekiple, savaşacak üç kişi kalmayana kadar dener
      S.restore(JSON.parse(save)); const s = S.get(); s.tower = { week, from: at, floor: 0, tier: TIER, day: week * 7 - 3, rest: {}, best: 0, teams: {} }; const days = [];
      for (let d = 0; d < 7; d++) { const T1 = s.tower; T1.rest = {}; for (let g = 0; g < 60 && T1.floor < T.floors; g++) { const st = K.stage(T1.floor + 1, T1), ids = s.order.filter((id) => !K.rest(id, T1)); if (ids.length < 3) break; s.team = best(Math.min(6, st.rule.team || 6), ids); globalThis.G.gear.equipTeam(); const b = field(st, n++); if (b.win) { T1.floor++; K.heal(T1, T1.floor, b.units.filter((u) => u.charId).map((u) => ({ id: u.charId, part: u.dead ? 0 : u.hp / u.maxHp }))); } else for (const id in s.team) T1.rest[id] = T.rest.down; } days.push(T1.floor); }
      out.climb.push([at, days[0], days[2], days[6]]);
    }
    S.restore(JSON.parse(save));
  }
  process.send(out);
}
async function regions(teams, D) {
  const kids = teams.map((t) => fork(__filename, ['isci', t, 'bolge'])), ask = async (from, list) => { const r = await Promise.all(kids.map((k) => new Promise((ok) => { k.once('message', ok); k.send({ from, list }); }))); return list.map((_, i) => avg(r.map((x) => x[i]))); };
  const solve = async (from, rows) => { const lo = rows.map(() => Math.log(0.7)), hi = rows.map(() => Math.log(12)); for (let s = 0; s < 7; s++) { const mid = rows.map((_, i) => (lo[i] + hi[i]) / 2), w = await ask(from, rows.map(([bi, boss, f], i) => [bi, boss, Math.exp(mid[i]) * f])); w.forEach((v, i) => { if (v > AIM) lo[i] = mid[i]; else hi[i] = mid[i]; }); } return lo.map((v, i) => Math.exp((v + hi[i]) / 2)); };
  const N = D.biomes.length, W = D.towerWings.map((_, i) => i), base = Array(N).fill(0), two = (l) => l.map((v) => v.toFixed(2)).join(', '), wings = [];
  for (let b = 3; b < N; b++) { base[b] = avg(await solve((b + 1) * 10, [0, 1, 2, 3, 4, 5].map((w) => [w, false, D.towerPar.foes[w]]))); if ([3, 8, 13, 19].includes(b)) wings.push(await solve((b + 1) * 10, [...W.map((w) => [w, false, 1]), ...W.map((w) => [w, true, 1])])); } // bölümlerin dengesi dört ayrı ilerlemede ölçülür
  for (let b = 10; b < N; b++) base[b] *= 1 - 0.12 * Math.min(1, (b - 9) / 5); // ilerledikçe yedekler ilk ekibin gerisinde kalır, kule ise yedeklerle çıkılır
  for (let b = 0; b < 3; b++) base[b] = base[3];
  const even = wings.map((l) => l.map((v) => v / avg(l.slice(0, W.length)))), mean = even[0].map((_, i) => Math.exp(avg(even.map((l) => Math.log(l[i]))))), foes = mean.slice(0, W.length), boss = mean.slice(W.length), top = avg(foes); // boss katı biraz daha serttir: geçince herkes iyileşir
  kids.forEach((k) => k.kill()); const file = path.join(__dirname, '../js/data/tower.js'), text = fs.readFileSync(file, 'utf8');
  fs.writeFileSync(file, text.replace(/^    base: .*\n    foes: .*\n    boss: .*\n/m, () => `    base: [${two(base)}],\n    foes: [${two(foes.map((v) => v / top))}],\n    boss: [${two(boss.map((v) => (v / top) * 1.2))}],\n`)); even.forEach((l) => console.log(two(l))); console.log(two(base) + '\n' + two(foes) + '\n' + two(boss));
}
async function main() {
  const { data: D } = require('./load')('data'), races = Object.keys(D.races), teams = Object.keys(D.classes).map((c, i) => { const can = races.filter((r) => D.races[r].classes.includes(c)); return can[i % can.length] + '/' + c; }), tune = process.argv[2] === 'kural'; if (process.argv[2] === 'bolge') return regions(teams, D);
  const res = await Promise.all(teams.map((t) => new Promise((ok) => { const k = fork(__filename, ['isci', t, process.argv[2] || '', process.argv[3] || '']); k.once('message', (m) => { ok(m); k.disconnect(); }); })));
  const steps = [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.25, 1.4, 1.6, 1.8, 2.1, 2.5, 3];
  for (const key in res[0].rules) {
    const at = (a, j) => avg(res.map((r) => r.rules[key][a][j]));
    if (!tune) { console.log(key.padEnd(8), AT.map((_, a) => String(Math.round(at(a, 0) * 100)).padStart(4)).join('')); continue; }
    const all = steps.map((_, j) => avg(AT.map((__, a) => at(a, j)))), j = Math.max(1, all.findIndex((v) => v < AIM)), q = (all[j - 1] - AIM) / (all[j - 1] - all[j] || 1);
    console.log(key.padEnd(8), 'hard', (steps[j - 1] + (steps[j] - steps[j - 1]) * q).toFixed(2), all.map((v) => String(Math.round(v * 100)).padStart(4)).join(''));
  }
  if (!tune) for (const at of AT) { const l = res.flatMap((r) => r.climb.filter((c) => c[0] === at)); console.log(`${at}. bölümde: ilk gün ${avg(l.map((c) => c[1])).toFixed(1)}, üçüncü gün ${avg(l.map((c) => c[2])).toFixed(1)}, hafta sonu ${avg(l.map((c) => c[3])).toFixed(1)} (en az ${Math.min(...l.map((c) => c[3]))}, zirve %${Math.round(avg(l.map((c) => (c[3] >= 30 ? 1 : 0))) * 100)})`); }
}
if (process.argv[2] === 'isci') worker(); else main();
