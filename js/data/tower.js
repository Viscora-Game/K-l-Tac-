// Kül Kulesi: her hafta değişen 30 kat. Her katın kendi kuralı var; kurallar o katta bölge olayının yerine geçer (core/events.js).
// Kural alanları: heal, pace, energy, cover (uzaktan vuruş), reach (yakın vuruş) sürekli katlar. opening: herkesin ilk vuruşunun katı. thorns, leech, burst: hasar, iyileşme ve patlama payı
// ward: düşmanın başlangıç kalkanı. silent: büyük yetenek yok. team: en çok kişi. limit: savaş süresi (sn). foe: düşmanın can, saldırı ve boy katı. count: sıradan düşman sayısının katı, 0 ise özel düşmanlardan yalnız biri çıkar
// hard: kuralın zorluğu ötekilerle eşitlensin diye düşman çarpanı (node tools/tower.js kural). boss: boss katında da çıkabilir
(function () {
  const D = globalThis.G.data, rule = (id, name, desc, color, o) => ({ id, name, desc, color, kind: 'passive', hard: 1, ...o });
  D.tower = {
    from: 40,            // bu kadar bölüm geçilince açılır
    floors: 30, room: 5, // kat sayısı; bir bölüm kaç kat sürer, son katı boss (data/tower-foes.js)
    rest: { down: 2, hurt: 1, hurtAt: 0.5 }, // düşen ve yaralanan kaç kat dinlenir; canının bu payının altında bitiren yaralıdır
    helpers: [2, 0.05, 3], // özel düşmanların yanındaki sıradan düşman: ilk katta, kat başına artış, en çok
    // Kademe: kule bitince bir üst kademede yeniden kurulur ve yeni hafta oradan başlar. 0 ısınma kademesidir
    ramp: [0.45, 1.3], easy: [0.35, 0.95], // ilk ve son katın zorluk katı; easy: ısınmada
    tier: { step: 1.2, keep: 10, leave: 15, bonus: 0.1, most: 1 }, // step: kademe başına düşman gücü, keep: haftada bu kata çıkılamazsa kademe iner, leave: ısınmada bu kata çıkan 1. kademeye geçer, bonus: kademe başına altın ve parça artışı, most: en çok
    share: 0.2,          // geçilen katın altın ve tecrübesi, hafta başındaki bölümün bu payı
    chests: { 5: { shards: 1 }, 10: { item: 'fine', shards: 1 }, 15: { shards: 2 }, 20: { item: 'fine', shards: 2 }, 25: { shards: 3 }, 30: { item: 'epic', shards: 3 } },
    shards: (biome) => 2 + Math.floor(biome / 4),
  };
  // Düşman çarpanları (node tools/tower.js bolge ile bulunur). base: haftaya başlanan bölgeye göre, foes ve boss: kulenin bölümüne göre
  D.towerPar = {
    base: [3.17, 3.17, 3.17, 3.17, 3.46, 3.81, 4.41, 4.52, 4.45, 4.45, 4.00, 4.13, 4.07, 3.60, 4.35, 4.24, 4.03, 3.85, 4.10, 3.88],
    foes: [1.15, 1.17, 1.00, 0.73, 1.06, 0.89],
    boss: [0.83, 1.00, 0.66, 0.46, 1.06, 0.79],
  };
  D.towerRules = [
    rule('well', 'Kuru Kuyu', 'Bütün şifalar yarıya iner.', '#b6d06a', { hard: 1.00, heal: 0.5, boss: true }),
    rule('stairs', 'Dar Merdiven', 'Sahaya en çok 4 kişi çıkar.', '#d8c8a0', { hard: 0.56, team: 4 }),
    rule('first', 'İlk Darbe', 'Herkesin ilk vuruşu üç kat sert iner.', '#ffd98a', { hard: 0.89, opening: 3, boss: true }),
    rule('mute', 'Suskun Taş', 'Bu katta kimse büyük yeteneğini kullanamaz.', '#a8b0c8', { hard: 0.60, silent: true }),
    rule('haste', 'Hızlı Kum', 'Herkes %40 daha hızlı vurur.', '#ffd24a', { hard: 0.85, pace: 1.4, boss: true }),
    rule('mist', 'Sisli Kat', 'Uzaktan vuruşlar %40 zayıftır.', '#9fc4d8', { hard: 0.90, cover: 0.6 }),
    rule('slick', 'Kaygan Taş', 'Yakından vuruşlar %30 zayıftır.', '#9fe4ff', { hard: 1.12, reach: 0.7 }),
    rule('swarm', 'Sürü', 'Düşman çok daha kalabalık ama güçsüz.', '#e0a070', { hard: 0.86, count: 3, foe: { hp: 0.6, atk: 0.6, big: 0.85 } }),
    rule('giant', 'Dev Bekçi', 'Tek bir düşman var, ama dev gibi. Sersemlemez.', '#ff8b8f', { hard: 1.22, count: 0, foe: { hp: 4, atk: 3, big: 1.4, noStun: true } }),
    rule('thorns', 'Dikenli Taş', 'Yakından vuran, verdiği hasarın %12’sini geri yer.', '#8ee89a', { hard: 0.95, thorns: 0.12 }),
    rule('leech', 'Kan Taşı', 'Herkes verdiği hasarın %15’i kadar iyileşir.', '#ff5a6a', { hard: 0.83, leech: 0.15, boss: true }),
    rule('burst', 'Kor Yürek', 'Düşen patlar: yanındaki herkes canının %15’ini kaybeder.', '#ff8a4a', { hard: 1.06, burst: 0.15 }),
    rule('sand', 'Kum Saati', 'Savaş 45 saniye sürer. Süre dolarsa kat kaybedilir.', '#ffe08c', { hard: 0.83, limit: 45 }),
    rule('skin', 'Taş Deri', 'Düşmanlar canlarının %30’u kadar kalkanla başlar.', '#c8b8e8', { hard: 0.99, ward: 0.3 }),
    rule('zeal', 'Coşku', 'Büyük yetenekler iki kat hızlı dolar.', '#c8a8ff', { hard: 1.08, energy: 2, boss: true }),
  ];
})();
