// Her bölümün önerilen gücünü savaş denemeleriyle ölçer ve js/data/power.js dosyasını yeniden yazar.
// Çalıştır: node tools/power.js  — düşman, yetenek ya da bölüm dengesi değişince (yaklaşık bir dakika sürer).
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const HEROES = ['human/warrior', 'elf/archer', 'human/mage', 'dwarf/guardian'], OUT = path.join(__dirname, '../js/data/power.js');

// Bir kahramanla: ekibin, otomatik savaşta denemelerin en az %80'ini kazandığı en düşük takım gücü
function measure(race, cls) {
  globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  const { data: D, state: S, battle: B, gear } = require('./load')('data', 'core'), out = [];
  S.init(); S.createHero('T', race, cls);
  D.stages.forEach((st, i) => {
    gear.equipTeam(); const s = S.get(), ids = Object.keys(s.team), lv = ids.map((id) => s.chars[id].level);
    ids.forEach((id) => { while (S.starUp(id)); }); [...s.items].forEach((it) => S.sell(it.uid)); // takılı olan satılmaz
    const wins = (d) => { ids.forEach((id, k) => { s.chars[id].level = Math.max(1, lv[k] + d); }); let w = 0; for (let k = 0; k < 6; k++) w += B.runToEnd(B.create(st, k * 7 + 3)).win; return w / 6; };
    let lo = -100, hi = 60; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (wins(m) >= 0.8) hi = m; else lo = m; }
    wins(hi); out.push(S.teamPower(st.theme)); ids.forEach((id, k) => { s.chars[id].level = lv[k]; });
    S.finishStage(i, true, () => ((i * 37) % 100) / 100);
  });
  return out;
}

if (process.argv[2]) console.log(JSON.stringify(measure(...process.argv[2].split('/'))));
else Promise.all(HEROES.map((h) => new Promise((ok, no) => { let t = ''; const p = spawn(process.execPath, [__filename, h], { stdio: ['ignore', 'pipe', 'inherit'] }); p.stdout.on('data', (d) => { t += d; }); p.on('close', (c) => (c ? no(new Error(h)) : ok(JSON.parse(t)))); }))).then((all) => {
  const mid = all[0].map((_, i) => { const v = all.map((r) => r[i]).sort((a, b) => a - b); return Math.round((v[1] + v[2]) / 20) * 10; }), rows = [];
  for (let i = 0; i < mid.length; i += 10) rows.push('    ' + mid.slice(i, i + 10).join(', ') + ',');
  fs.writeFileSync(OUT, `// Bölümlerin önerilen takım gücü. Elle değiştirme: node tools/power.js savaş denemeleriyle ölçüp yazar.\n(function () {\n  const D = globalThis.G.data;\n  const NEED = [\n${rows.join('\n')}\n  ];\n  D.stages.forEach((st, i) => { st.power = NEED[i]; });\n  // Takım gücü / önerilen güç oranına göre zorluk; ilk uyan satır geçerli\n  D.odds = [{ from: 1.25, id: 'easy', name: 'Kolay' }, { from: 1, id: 'even', name: 'Dengeli' }, { from: 0.85, id: 'hard', name: 'Zor' }, { from: 0, id: 'deadly', name: 'Çok zor' }];\n})();\n`);
  console.log('Yazıldı: js/data/power.js');
});
