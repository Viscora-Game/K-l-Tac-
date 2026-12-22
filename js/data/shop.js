// Elmas ve mağaza. Gerçek para yok: ileride eklenecek teklifler D.shop listesine yeni bir cost türü ve tab: 'gems' ile girer, kartları kendiliğinden çizilir.
(function () {
  const D = globalThis.G.data;
  D.gems = { boss: 15, elite: 5 }; // ilk geçişte bölüm türüne göre; dalga rekorları data/endless.js'te
  // tab: mağaza bölümü (chest | gold | gems). tint: karttaki ışığın rengi
  // cost: { gold: katı } son geçilen bölümün altınının katı | { gems: n } | { free: 'day' } günde bir, gece yarısı yenilenir | { ad: n } reklam izleyerek günde n kez, yalnız Android uygulamasında
  // slots: yalnız bu yuvaların eşyaları çıkar (yoksa hepsi)
  // odds: eşya başına nadirlik olasılıkları (toplamı 1). sure: ilk eşyanın en düşük nadirliği. shards: karakter parçası [en az, en çok]. gold: son bölümün altınının katı, sayı ya da [en az, en çok]. gems: elmas
  D.shop = [
    { id: 'daily',  tab: 'chest', name: 'Günlük Sandık',  art: 'daily',  tint: '#4fc7a9', cost: { free: 'day' }, items: 2, odds: { common: 0.58, fine: 0.37, epic: 0.05 }, shards: [1, 2], gold: 0.6, gems: 2, desc: 'Her gün bir tane bedava. Gece yarısı yenilenir.' },
    { id: 'scout',  tab: 'chest', name: 'Gezgin Sandığı', art: 'scout',  tint: '#9ac46a', cost: { ad: 3 },    items: 2, odds: { common: 0.58, fine: 0.37, epic: 0.05 }, gold: 0.6, gems: 2, desc: 'Kısa bir reklam karşılığında, günde üç kez.' },
    { id: 'iron',   tab: 'chest', name: 'Demir Sandık',   art: 'iron',   tint: '#9fb2c8', cost: { gold: 4 },   items: 4, odds: { common: 0.62, fine: 0.35, epic: 0.03 }, desc: 'Birleştirmek için eşya biriktirir.' },
    { id: 'golden', tab: 'chest', name: 'Altın Sandık',   art: 'golden', tint: '#f0b840', cost: { gold: 12 },  items: 5, odds: { common: 0.38, fine: 0.52, epic: 0.1 }, gold: [2, 6], desc: 'Eşyaların yanında altın da çıkar.' },
    { id: 'soul',   tab: 'chest', name: 'Yoldaş Sandığı', art: 'soul',   tint: '#63b7e6', cost: { gems: 30 },  items: 0, shards: [10, 14], desc: 'Yıldız yükseltmek için karakter parçası.' },
    { id: 'arms',   tab: 'chest', name: 'Silah Sandığı',  art: 'arms',   tint: '#e2553d', cost: { gems: 35 },  items: 4, slots: ['weapon'], odds: { fine: 0.76, epic: 0.22, legend: 0.02 }, desc: 'İçinden yalnız silah çıkar.' },
    { id: 'plate',  tab: 'chest', name: 'Zırh Sandığı',   art: 'plate',  tint: '#5b9ad8', cost: { gems: 35 },  items: 4, slots: ['helmet', 'armor'], odds: { fine: 0.76, epic: 0.22, legend: 0.02 }, desc: 'İçinden yalnız miğfer ve zırh çıkar.' },
    { id: 'royal',  tab: 'chest', name: 'Kral Sandığı',   art: 'royal',  tint: '#d58bea', cost: { gems: 50 },  items: 5, odds: { fine: 0.67, epic: 0.3, legend: 0.03 }, sure: 'epic', desc: 'En az bir Destansı eşya çıkar.' },
    { id: 'dragon', tab: 'chest', name: 'Ejder Sandığı',  art: 'dragon', tint: '#ff7a3c', cost: { gems: 140 }, items: 6, odds: { fine: 0.45, epic: 0.5, legend: 0.05 }, sure: 'legend', desc: 'Bir Efsanevi eşya kesin çıkar.' },
    { id: 'purse',  tab: 'gold',  name: 'Altın Kesesi',   art: 'purse',  tint: '#f0b840', cost: { gems: 10 }, items: 0, gold: 5 },
    { id: 'sack',   tab: 'gold',  name: 'Altın Çuvalı',   art: 'sack',   tint: '#f0b840', cost: { gems: 25 }, items: 0, gold: 14 },
    { id: 'hoard',  tab: 'gold',  name: 'Kral Hazinesi',  art: 'hoard',  tint: '#ffd24a', cost: { gems: 55 }, items: 0, gold: 35 },
  ];
})();
