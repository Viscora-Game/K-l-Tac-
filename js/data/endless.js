// Sonsuz nöbet: kampın önünde bitmeyen düşman dalgaları.
(function () {
  const D = globalThis.G.data;
  D.endless = {
    count: [3, 0.25, 7],     // ilk dalgadaki düşman, dalga başına artış, en çok
    levelUp: 0.48,            // dalga başına düşman seviyesi
    startLevel: 0.85,        // ilk dalga, son geçilen bölüm seviyesinin bu katıyla başlar
    bossEvery: 10,           // bu dalgalarda boss gelir
    heal: 0.3,               // dalga arasında ayaktakilerin iyileşme payı
    away: { min: 60, tries: 3 }, // ekran kapalıyken de sürer: en az bu kadar saniye geçtiyse, geçen süre içinde en çok bu kadar deneme
    retreat: 3,              // ekip düşerse bu kadar dalga geriden yeniden başlar
    share: 0.04,             // dalga başına son bölümün altın ve tecrübesinin payı
    daily: 60, tired: 0.01, // günde bu kadar dalgadan sonra pay düşer
    bossBonus: 4,            // boss dalgasının payı bu katıdır
    chest: { fine: 0.35, shards: (biome) => 1 + Math.floor(biome / 5) }, // boss dalgası sandık bırakır: bir eşya ve parça (günlük dalga hakkı içinde)
    gemEvery: 10, gems: 2,   // rekor her 10 dalgada bir elmas getirir
  };
})();
