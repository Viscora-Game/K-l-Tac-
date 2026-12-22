// Strateji işe yarıyor mu: takılan ekip seviye kasmadan, yalnız dizilimini ve yedeğini değiştirerek kazanabiliyor mu? node tools/strategy.js
// Her ekip yolu yürür; bir bölümü ilk dizilimiyle çoğu kez kaybediyorsa 24 başka dizilim denenir. En iyisi, seçildiği savaşlardan başka savaşlarda yeniden ölçülür.
const { fork } = require('child_process'), WORKERS = 12;
function worker(n) {
  const box = new Map(); globalThis.localStorage = { getItem: (k) => (box.has(k) ? box.get(k) : null), setItem(k, v) { box.set(k, String(v)); }, removeItem(k) { box.delete(k); } };
  const { data: D, state: S, battle: B } = require('./load')('data', 'core'), spend = require('./player')(globalThis.G), out = [];
  const pairs = Object.keys(D.races).flatMap((r) => D.races[r].classes.map((c) => [r, c])).filter((_, j) => j % WORKERS === n).slice(0, 1); // 12 ekip yeter
  const rate = (i, from, k) => { let w = 0; for (let j = 0; j < k; j++) if (B.runToEnd(B.create(D.stages[i], from + j * 31)).win) w++; return w / k; };
  for (const [race, cls] of pairs) {
    S.init(); S.reset(); S.createHero('T', race, cls); let t = 0, seed = 1; const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < D.stages.length; i++) {
      spend(); const first = i > 9 && i % 3 !== 1 ? rate(i, 7, 8) : 1;
      if (first <= 0.5) {
        const keep = JSON.stringify(S.get()); let best = null;
        for (let v = 0; v < 24; v++) {
          S.restore(JSON.parse(keep)); const res = S.reserves(), team = Object.keys(S.get().team);
          if (res.length && v % 2) S.swap(res[Math.floor(rng() * res.length)], team[Math.floor(rng() * team.length)]);
          for (const id of Object.keys(S.get().team)) S.place(id, Math.floor(rng() * 3), Math.floor(rng() * 4));
          const w = rate(i, 5000, 6); if (!best || w > best.w) best = { w, bench: v % 2, save: JSON.stringify(S.get()) };
        }
        S.restore(JSON.parse(best.save)); out.push([i, first, rate(i, 90000, 12), best.bench]); S.restore(JSON.parse(keep));
      }
      for (let lost = 0; lost < 60; lost++) { const b = B.runToEnd(B.create(D.stages[i], 100 + t++)); S.finishStage(i, b.win, () => ((t * 37) % 100) / 100); if (b.win) break; const p = B.runToEnd(B.create(D.stages[i - 1] || D.stages[0], t)); S.finishStage(Math.max(0, i - 1), p.win, () => ((t * 53) % 100) / 100); spend(); }
    }
  }
  process.send(out, () => process.disconnect());
}
if (process.argv[2] === 'isci') worker(+process.argv[3]);
else Promise.all(Array.from({ length: WORKERS }, (_, n) => new Promise((ok) => fork(__filename, ['isci', n]).once('message', ok)))).then((r) => {
  const all = r.flat(), avg = (l, k) => Math.round((l.reduce((a, b) => a + b[k], 0) / l.length) * 100);
  const line = (name, l) => l.length && console.log(`${name}: ${l.length} takılma, ilk dizilimle %${avg(l, 1)}, en iyi dizilimle %${avg(l, 2)}; yarıdan çok kazanır olan %${Math.round((l.filter((v) => v[2] > 0.5).length / l.length) * 100)}`);
  line('Hepsi', all); line('Hiç kazanamayan', all.filter((v) => !v[1])); line('Boss dışı', all.filter((v) => v[0] % 10 !== 9)); line('Boss', all.filter((v) => v[0] % 10 === 9)); line('Yedekle çözülen', all.filter((v) => v[3]));
  for (let b = 0; b < 200; b += 50) line(`${b + 1}-${b + 50}`, all.filter((v) => v[0] >= b && v[0] < b + 50));
});
