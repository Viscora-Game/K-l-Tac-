// Zorluk eğrisi: 44 başlangıç ekibi yolu birlikte yürür; her bölümün düşman çarpanı, ekiplerin o anki gücüyle hedefi tutturana dek ikiye bölerek aranır ve js/data/hardness.js yazılır.
// node tools/hardness.js        → bugünkü eğriyi ölçer, dosyaya dokunmaz
// node tools/hardness.js sandiksiz → aynı ölçümü mağazaya hiç uğramayan ekiplerle yapar
// node tools/hardness.js ayarla → yeniden hesaplar (denge değişince; bir iki dakika). Ardından node tools/power.js.
// node tools/hardness.js duvar  → genel zorluğa dokunmaz; yalnız bir ekibin 20'den çok yenildiği ya da kazanırken süre sınırına dayandığı bölümleri %3'er yumuşatır
// node tools/hardness.js hedef 20=40 30=35 → yalnız bu bölümleri, ilk denemede kazanma yüzdesi verilen değer olacak biçimde ayarlar
// Hedef: normal bölümde savaş sonunda kalan can, 5. bölüm ve boss'ta ilk denemede kazanma payı. İlk beş bölüm elle ayarlıdır, değişmez.
const fs = require('fs'), path = require('path'), { fork } = require('child_process'), OUT = path.join(__dirname, '../js/data/hardness.js'), FIXED = 5, WORKERS = 12, WALL = 14;
const goal = (st, i) => { const ramp = i < 10 ? 0.14 : i < 20 ? 0.06 : 0; return st.kind === 'boss' ? 0.67 + ramp : st.kind === 'elite' ? 0.76 + ramp : 0.68 + ramp - 0.012 * (i % 10); }; // bölge içinde can payı yavaşça azalır

// Ortalama iyiyken zayıf ekipler duvara çarpmasın: hiç kazanamayan ekip normal bölümde en çok 1, 5. bölüm ve boss'ta en çok 4 ; hiçbir sınıfın ortalaması da %40'ın altına inmez. İlk 60 bölümde toparlanmak kolay, sınır daha gevşek (7 ve %20)
const fair = (st, r, i) => { const by = {}, [none, low] = i < 60 ? [7, 0.2] : [4, 0.4]; r.forEach((v) => (by[v[2]] = by[v[2]] || []).push(v[0])); return r.filter((v) => !v[0]).length <= (st.kind === 'normal' ? 1 : none) && Object.values(by).every((l) => l.reduce((a, b) => a + b, 0) / l.length >= low); };
function worker() {
  const box = new Map(); globalThis.localStorage = { getItem: (k) => (box.has(k) ? box.get(k) : null), setItem(k, v) { box.set(k, String(v)); }, removeItem(k) { box.delete(k); } }; // ekipler sırayla yüklenir
  const { data: D, state: S, battle: B } = require('./load')('data', 'core'), teams = [], chests = !process.argv.includes('sandiksiz');
  const life = (b) => { const a = b.units.filter((u) => u.charId); return b.win ? a.reduce((x, u) => x + (u.dead ? 0 : u.hp / u.maxHp), 0) / a.length : 0; };
  const spend = require('./player')(globalThis.G, { chests }); // sandık açan oyuncu: eğri onun gücüne göre kurulur
  const each = (f) => teams.map((t) => { S.restore(t.save); const r = f(t); t.save = S.get(); return r; });
  const DO = {
    start: ({ list }) => { S.init(); for (const [race, cls] of list) { S.reset(); S.createHero('T', race, cls); teams.push({ id: race + '/' + cls, n: 0, save: S.get() }); } },
    ready: () => { each(spend); },
    // Dener: [kazanma payı, kalan can, kahramanın sınıfı]
    test: ({ i, hard, seeds }) => { D.stages[i].hard = hard; return each((t) => { const r = Array.from({ length: seeds }, (_, k) => B.runToEnd(B.create(D.stages[i], k * 31 + 7))); return [r.filter((b) => b.win).length / seeds, r.reduce((a, b) => a + life(b), 0) / seeds, t.id.split('/')[1]]; }); },
    undo: () => { teams.forEach((t) => { t.save = JSON.parse(t.old); t.n = t.was; }); }, // son oynanan bölümü geri alır
    // Geçene kadar oynar, yenildikçe bir önceki bölümde güçlenir: [ekip, yenilgi, en uzun savaş, kazanılan savaşın süresi]
    play: ({ i, hard }) => { D.stages[i].hard = hard; return each((t) => { let lost = 0, long = 0, slow = 0; t.old = JSON.stringify(S.get()); t.was = t.n; for (;;) {
      const b = B.runToEnd(B.create(D.stages[i], 100 + t.n++)); S.finishStage(i, b.win, () => ((t.n * 37) % 100) / 100); long = Math.max(long, Math.round(b.time)); if (b.win) slow = Math.round(b.time); if (b.win || lost > 60) return [t.id, lost, long, slow];
      lost++; if (i) { const p = B.runToEnd(B.create(D.stages[i - 1], t.n)); S.finishStage(i - 1, p.win, () => ((t.n * 53) % 100) / 100); } spend(); } }); },
  };
  process.on('message', (m) => process.send(DO[m.do](m) || null));
}

const file = (list) => `// Bölüm başına düşman canı ve saldırısı çarpanı. Elle değiştirme: node tools/hardness.js ayarla  savaş denemeleriyle bulup yazar.
(function () {
  const D = globalThis.G.data;
  const HARD = [
${Array.from({ length: list.length / 10 }, (_, r) => '    ' + list.slice(r * 10, r * 10 + 10).map((v) => v.toFixed(2)).join(', ') + ',').join('\n')}
  ];
  D.stages.forEach((st, i) => { st.hard = HARD[i]; });
})();
`;
async function main(tune, walls, aims) {
  const { data: D } = require('./load')('data'), hard = D.stages.map((st) => st.hard), pairs = Object.keys(D.races).flatMap((r) => D.races[r].classes.map((c) => [r, c])), avg = (l) => l.reduce((a, b) => a + b, 0) / l.length, two = (v) => Math.round(v * 100) / 100;
  const kids = Array.from({ length: WORKERS }, () => fork(__filename, ['isci', ...process.argv.slice(2)])), ask = async (m) => (await Promise.all(kids.map((k, n) => new Promise((ok) => { k.once('message', ok); k.send(m.do === 'start' ? { do: 'start', list: pairs.filter((_, j) => j % WORKERS === n) } : m); })))).flatMap((r) => r || []);
  await ask({ do: 'start' }); const rows = [], bad = [];
  for (let i = 0; i < hard.length; i++) {
    const st = D.stages[i], key = st.kind === 'normal' ? 1 : 0, want = goal(st, i); await ask({ do: 'ready' });
    if (tune && i >= FIXED) {
      let lo = Math.log(0.7), hi = Math.log(7); // 6 adım: yüzde 4 hassasiyet
      for (let k = 0; k < 6; k++) { const m = (lo + hi) / 2, r = await ask({ do: 'test', i, hard: Math.exp(m), seeds: 3 }); if (avg(r.map((v) => v[key])) > want && fair(st, r, i)) lo = m; else hi = m; }
      hard[i] = two(Math.exp((lo + hi) / 2));
    }
    if (aims[i + 1]) {
      let lo = Math.log(hard[i] * 0.6), hi = Math.log(hard[i] * 1.4); for (let k = 0; k < 8; k++) { const m = (lo + hi) / 2, r = await ask({ do: 'test', i, hard: Math.exp(m), seeds: 20 }); if (avg(r.map((v) => v[0])) > aims[i + 1] / 100) lo = m; else hi = m; }
      hard[i] = two(Math.exp((lo + hi) / 2)); const r = await ask({ do: 'test', i, hard: hard[i], seeds: 40 }); console.log(`${i + 1}. bölüm: çarpan ${hard[i]}, kazanma %${(avg(r.map((v) => v[0])) * 100).toFixed(0)}, hiç kazanamayan ekip ${r.filter((v) => !v[0]).length}`);
    }
    const t = await ask({ do: 'test', i, hard: hard[i], seeds: 4 }); let p = await ask({ do: 'play', i, hard: hard[i] });
    for (let k = 0; walls && k < 8 && p.some((v) => v[1] > 20 || v[3] > 215); k++) { await ask({ do: 'undo' }); hard[i] = two(hard[i] * 0.97); p = await ask({ do: 'play', i, hard: hard[i] }); }
    rows.push([avg(t.map((v) => v[0])), avg(t.map((v) => v[1])), avg(p.map((v) => v[1])), Math.max(...p.map((v) => v[2]))]); p.forEach(([id, lost]) => { if (lost > WALL) bad.push(`${id} ${i + 1}: ${lost}`); });
  }
  kids.forEach((k) => k.disconnect());
  const pct = (v) => String(Math.round(v * 100)).padStart(3);
  if (rows.every((r) => !r[0])) throw new Error('ekipler savaşa çıkmadı');
  console.log(`Ekip başına yenilgi ${rows.reduce((a, r) => a + r[2], 0).toFixed(0)}, en uzun savaş ${Math.max(...rows.map((r) => r[3]))} sn, takılan: ${bad.join(', ') || 'yok'}`);
  for (let b = 0; b < rows.length; b += 10) { const nor = [0, 1, 2, 3, 5, 6, 7, 8].map((k) => rows[b + k]); console.log(`${String(b + 1).padStart(3)}: normal kazanma ${pct(avg(nor.map((r) => r[0])))} can ${pct(avg(nor.map((r) => r[1])))} | 5. bölüm ${pct(rows[b + 4][0])} | boss ${pct(rows[b + 9][0])} | yenilgi ${rows.slice(b, b + 10).reduce((a, r) => a + r[2], 0).toFixed(1)}`); }
  if (tune || walls || Object.keys(aims).length) fs.writeFileSync(OUT, file(hard));
}
if (process.argv[2] === 'isci') worker(); else main(process.argv[2] === 'ayarla', process.argv[2] === 'duvar', process.argv[2] === 'hedef' ? Object.fromEntries(process.argv.slice(3).map((a) => a.split('=').map(Number))) : {});
