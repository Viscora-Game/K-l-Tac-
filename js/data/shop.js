// Elmas ve mağaza. Gerçek para yok: ileride eklenecek teklifler D.shop listesine yeni bir cost türü ve tab: 'gems' ile girer, kartları kendiliğinden çizilir.
(function () {
  const D = globalThis.G.data;
  D.gems = { boss: 10, elite: 3 }; // ilk geçişte bölüm türüne göre; dalga rekorları data/endless.js'te
  // tab: mağaza bölümü (chest | gold | gems). tint: karttaki ışığın rengi
  // cost: { gold: katı } son geçilen bölümün altınının katı | { gems: n } | { free: 'day' } günde bir, gece yarısı yenilenir | { ad: n } reklam izleyerek günde n kez, yalnız Android uygulamasında
  // odds: eşya başına nadirlik olasılıkları (toplamı 1). sure: ilk eşyanın en düşük nadirliği. shards: karakter parçası [en az, en çok]. gold: son bölümün altınının katı. gems: elmas
  D.shop = [
    { id: 'daily',  tab: 'chest', name: 'Günlük Sandık',  art: 'daily',  tint: '#4fc7a9', cost: { free: 'day' }, items: 2, odds: { common: 0.58, fine: 0.37, epic: 0.05 }, shards: [1, 2], gold: 0.6, gems: 2, desc: 'Her gün bir tane bedava. Gece yarısı yenilenir.' },
    { id: 'scout',  tab: 'chest', name: 'Gezgin Sandığı', art: 'scout',  tint: '#9ac46a', cost: { ad: 3 },    items: 2, odds: { common: 0.58, fine: 0.37, epic: 0.05 }, gold: 0.6, gems: 2, desc: 'Kısa bir reklam karşılığında, günde üç kez.' },
    { id: 'iron',   tab: 'chest', name: 'Demir Sandık',   art: 'iron',   tint: '#9fb2c8', cost: { gold: 5 },  items: 4, odds: { common: 0.62, fine: 0.35, epic: 0.03 }, desc: 'Birleştirmek için eşya biriktirir.' },
    { id: 'royal',  tab: 'chest', name: 'Kral Sandığı',   art: 'royal',  tint: '#d58bea', cost: { gems: 40 }, items: 5, odds: { fine: 0.67, epic: 0.3, legend: 0.03 }, sure: 'epic', desc: 'En az bir Destansı eşya çıkar.' },
    { id: 'soul',   tab: 'chest', name: 'Yoldaş Sandığı', art: 'soul',   tint: '#63b7e6', cost: { gems: 25 }, items: 0, shards: [10, 14], desc: 'Yıldız yükseltmek için karakter parçası.' },
    { id: 'purse',  tab: 'gold',  name: 'Altın Kesesi',   art: 'purse',  tint: '#f0b840', cost: { gems: 8 },  items: 0, gold: 5 },
    { id: 'sack',   tab: 'gold',  name: 'Altın Çuvalı',   art: 'sack',   tint: '#f0b840', cost: { gems: 20 }, items: 0, gold: 14 },
    { id: 'hoard',  tab: 'gold',  name: 'Kral Hazinesi',  art: 'hoard',  tint: '#ffd24a', cost: { gems: 45 }, items: 0, gold: 35 },
  ];
})();
