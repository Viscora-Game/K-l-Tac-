// Atla enerjisi: yalnız savaşı sonuca atlamak harcar, oynamak hiçbir zaman enerji istemez. Satılan enerji js/data/shop.js'te.
globalThis.G.data.energy = {
  max: 24,        // kendiliğinden en çok bu kadar dolar; satın alınan üstüne eklenir
  skip: 3,        // bir atlamanın bedeli
  minutes: 8,     // bu kadar dakikada 1 dolar
  freeStages: 10, // bu kadar bölüm geçilene kadar Atla bedava
};
