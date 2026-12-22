// Deneme oyuncusu: ölçüm araçları ve denge testi oyunu bu alışkanlıklarla oynar.
// chests: günlük sandığı alır (her 12 savaşta bir gün geçer), elması Kral Sandığına, altınının bir kısmını sandığa ayırır. false: mağazaya hiç uğramaz.
const DAY = 864e5, START = new Date(2026, 0, 5, 12).getTime(), PER_DAY = 12;
module.exports = ({ state: S, gear, forge, shop }, { chests = true } = {}) => {
  let n = 0; const rng = () => ((++n * 0.6180339887) % 1); // tohumlu: aynı yolculuk hep aynı sonucu verir
  function open() {
    const s = S.get(), fights = (s.fights = (s.fights || 0) + 1), now = START + Math.floor(fights / PER_DAY) * DAY; if (!s.cleared) return;
    n = s.cleared * 97 + s.nextUid * 13; shop.buy('daily', rng, now);
    while (s.gems >= 50) shop.buy('royal', rng, now);
    const mark = Math.floor(fights / 3); if (s.chestAt !== mark) { const id = s.cleared >= 10 && mark % 2 ? 'golden' : 'iron'; if (shop.buy(id, rng, now)) s.chestAt = mark; } // üç savaşta bir sandık; takılınca da sürer
  }
  // Bölümler arasında yapılanlar: sandık, birleştirme, kuşanma, yıldız, eğitim
  return () => {
    if (chests) open();
    const s = S.get(), team = Object.keys(s.team); forge.mergeAll(); gear.equipTeam();
    const top = s.cleared; for (const it of [...s.items]) if (!S.wearerOf(it.uid) && (it.rarity === 'common' || s.items.length > 60)) { if (it.rarity !== 'common' || (it.lvl || 1) < top * 0.3) S.sell(it.uid); }
    team.forEach((id) => { while (S.starUp(id)); });
    for (;;) { const o = team.filter((id) => s.chars[id].level < S.levelCap(s.chars[id])); if (!o.length || !S.train(o.reduce((x, y) => (s.chars[y].level < s.chars[x].level ? y : x)))) break; }
  };
};
