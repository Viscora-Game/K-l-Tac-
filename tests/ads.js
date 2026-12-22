// run.js tarafından çağrılır: geçiş reklamının sırası ve reklam sandığının günlük hakkı. Reklam ağının yerine bellekte sahtesi durur.
module.exports = ({ data: D, state: S, ads, shop, idle, backup }, assert) => {
  let has = true, shown = 0; S.reset(); S.createHero('Test', 'human', 'mage');
  assert(!ads.on() && !ads.ready(), 'tarayıcıda reklam yok'); S.get().cleared = 20; ads.played(false); assert(!S.get().adGames);
  globalThis.KulApp = { reklamHazir: () => has, reklamGoster() { shown++; globalThis.bulutCevap('reklamGoster', true, '', ''); }, sakla() {}, saklanan: () => '' };
  // between hazır reklamı hemen ister: sayaç eşzamanlı okunur, cevabın beklenmesi gerekmez (her deneme ayrı turda)
  const game = (first) => { ads.played(first); const was = shown; ads.between(); return shown > was; };

  S.get().cleared = D.ads.freeStages - 1; for (let i = 0; i < 9; i++) assert(!game(false), 'ilk bölümlerde reklam yok');
  S.get().cleared = D.ads.freeStages; assert(!game(true)); assert(!S.get().adGames, '10. bölümü geçiren savaş sayılmaz');
  assert(!game(false) && !game(true)); has = false; assert(!game(false), 'hazır değilse beklenmez'); has = true; assert(game(false), 'sıra sonraki savaşa kalır'); assert.equal(S.get().adGames, 0);

  const t0 = new Date(2026, 0, 5, 10).getTime(), g = S.get().gems, box = D.shop.find((o) => o.cost.ad); S.get().adGames = 2;
  for (let i = 0; i < box.cost.ad; i++) { assert.equal(shop.quote(box.id, t0).more, box.cost.ad - i); assert(shop.buy(box.id, () => 0.5, t0)); }
  assert(!shop.buy(box.id, () => 0.5, t0) && shop.quote(box.id, t0).left === 14 * 3600000 && S.get().gems === g + box.cost.ad * box.gems); assert(shop.quote(box.id, t0 + 14 * 3600000).ok, 'gece yarısı yenilenir');
  const copy = backup.parse(backup.text()); assert(copy.adGames === 2 && copy.adBox[box.id].n === box.cost.ad, 'haklar yedekte de durur');

  const s = S.get(); s.campAt = t0; const now = t0 + 3 * 3600000, p = idle.peek(now), was = s.gold, r = idle.collect(now, () => 0.5, D.ads.campGold); assert(p.gold > 0 && r.gold === p.gold * 2 && s.gold === was + r.gold, 'reklamla altın iki kat');
  // Puanlama penceresi: yalnız belirli bölümler ilk kez geçilince
  const review = globalThis.G.review; assert(!review.due(2, true), 'eski pakette sorulmaz'); let ready = 0; KulApp.degerlendir = () => {}; KulApp.degerlendirHazirla = () => { ready++; };
  assert(review.due(2, true) && ready === 1 && !review.due(2, false) && !review.due(3, true) && ready === 1);
  delete globalThis.KulApp; S.reset();
};
