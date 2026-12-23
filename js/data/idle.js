// Kamp nöbeti: oyun kapalıyken de biriken kazancın sayıları.
(function () {
  const D = globalThis.G.data;
  D.idle = {
    // Depo seviyeleri. hours: sandık bu sürede dolar, shards: ağzına kadar dolunca çıkan parça; stage: geçilmesi gereken bölüm. Saatlik kazanç değişmez
    depot: [
      { hours: 8, shards: 2 },
      { hours: 10, shards: 2, stage: 10, gold: 1000, gems: 10 },
      { hours: 12, shards: 3, stage: 25, gold: 2500, gems: 20 },
      { hours: 14, shards: 3, stage: 50, gold: 6000, gems: 30 },
      { hours: 16, shards: 4, stage: 90, gold: 12000, gems: 40 },
    ],
    goldPerHour: 0.6,          // son geçilen bölümün altınının katı, saatte
    xpPerHour: 0.12,          // son geçilen bölümün tecrübesinin katı, saatte
    guard: 0.1, maxGuards: 5, // yedekte bekleyen her karakter nöbet tutar: +%10
    itemHours: 4, fineChance: 0.3, // her 4 dolu saat bir eşya
    minHours: 1 / 12,        // bundan azı toplanmaz (5 dk)
  };
})();
