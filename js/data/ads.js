// Reklam ve değerlendirme kuralları (yalnız Android uygulamasında). Ödüllü sandığın içeriği ve günlük sayısı js/data/shop.js'te.
(function () {
  globalThis.G.data.ads = {
    freeStages: 10, // bu kadar bölüm geçilene kadar geçiş reklamı hiç çıkmaz
    every: 3,       // sonra bu kadar savaşta bir, sonuç ekranından ayrılırken
    campGold: 2,    // kamp sandığında ödüllü reklamla altının katı
    campHours: 1,   // sandıkta bundan az birikmişse reklam önerilmez
  };
  // Google Play puanlama penceresi bu bölümler ilk kez geçilince sorulur
  globalThis.G.data.reviewStages = [3, 25, 60];
})();
