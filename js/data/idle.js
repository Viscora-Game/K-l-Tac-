// Kamp nöbeti: oyun kapalıyken de biriken kazancın sayıları.
(function () {
  const D = globalThis.G.data;
  D.idle = {
    capHours: 8,             // sandık bu sürede dolar
    goldPerHour: 0.6,          // son geçilen bölümün altınının katı, saatte
    xpPerHour: 0.12,          // son geçilen bölümün tecrübesinin katı, saatte
    guard: 0.1, maxGuards: 5, // yedekte bekleyen her karakter nöbet tutar: +%10
    itemHours: 4, fineChance: 0.3, // her 4 dolu saat bir eşya
    fullShards: 2,           // sandık ağzına kadar dolunca
    minHours: 1 / 12,        // bundan azı toplanmaz (5 dk)
    greetHours: 0.5,         // oyuna dönünce kamp ekranı bu kadar birikmişse kendiliğinden açılır
  };
})();
