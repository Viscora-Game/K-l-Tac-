// Elmas ve mağaza. Gerçek para yok: ileride eklenecek teklifler D.shop listesine yeni bir cost türüyle girer.
(function () {
  const D = globalThis.G.data;
  D.gems = { boss: 10, elite: 3 }; // ilk geçişte bölüm türüne göre; dalga rekorları data/endless.js'te
  // cost: { gold: katı } son geçilen bölümün altınının katı | { gems: n } | { free: 'day' } günde bir, gece yarısı yenilenir | { ad: n } reklam izleyerek günde n kez, yalnız Android uygulamasında
  // odds: eşya başına nadirlik olasılıkları (toplamı 1). sure: ilk eşyanın en düşük nadirliği. shards: karakter parçası [en az, en çok]. gold: son bölümün altınının katı. gems: elmas
  D.shop = [
    { id: 'daily',  name: 'Günlük Sandık',  art: 'daily',  cost: { free: 'day' }, items: 1, odds: { common: 0.7, fine: 0.28, epic: 0.02 }, shards: [1, 2], gold: 0.6, gems: 1, desc: 'Her gün bir tane bedava. Gece yarısı yenilenir.' },
    { id: 'scout',  name: 'Gezgin Sandığı', art: 'scout',  cost: { ad: 3 },    items: 1, odds: { common: 0.7, fine: 0.28, epic: 0.02 }, gold: 0.6, gems: 2, desc: 'Kısa bir reklam karşılığında, günde üç kez.' },
    { id: 'iron',   name: 'Demir Sandık',   art: 'iron',   cost: { gold: 3 },  items: 2, odds: { common: 0.72, fine: 0.27, epic: 0.01 }, desc: 'Birleştirmek için eşya biriktirir.' },
    { id: 'royal',  name: 'Kral Sandığı',   art: 'royal',  cost: { gems: 30 }, items: 3, odds: { fine: 0.72, epic: 0.26, legend: 0.02 }, sure: 'epic', desc: 'En az bir Destansı eşya çıkar.' },
    { id: 'soul',   name: 'Yoldaş Sandığı', art: 'soul',   cost: { gems: 25 }, items: 0, shards: [8, 12], desc: 'Yıldız yükseltmek için karakter parçası.' },
    { id: 'purse',  name: 'Altın Kesesi',   art: 'purse',  cost: { gems: 8 },  items: 0, gold: 5, desc: 'Son bölümünün altınının beş katı.' },
  ];
})();
