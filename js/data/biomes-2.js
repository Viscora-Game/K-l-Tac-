// İkinci yüz bölümün bölgeleri. Her bölgenin savaşı etkileyen olayı events.js'te.
(function () {
  const D = globalThis.G.data;
  D.biomes.push(
    { name: 'Sis Kıyısı', theme: 'coast', desc: 'Haritanın bittiği yerde başlayan deniz', front: ['crabling', 'sailor'], back: ['tideSpirit', 'siren'], boss: 'tideKing',
      names: ['Son İskele', 'Çekilen Sular', 'Batık Filo', 'Sisli Koy', 'Fener Bekçisi', 'Tuzlu Mağara', 'Şarkı Kayalığı', 'Yengeç Yolu', 'Kabaran Deniz', 'Gelgit Tahtı'] },
    { name: 'Dikenli Bahçe', theme: 'garden', desc: 'Bakımsız kalınca büyüyen saray', front: ['thornling', 'bramble'], back: ['petalMage', 'rosePiper'], boss: 'roseQueen',
      names: ['Paslı Kapı', 'Gül Tüneli', 'Kuru Fıskiye', 'Çit Labirenti', 'Baş Bahçıvan', 'Kökler Salonu', 'Kırmızı Çiy', 'Sessiz Kameriye', 'Son Budama', 'Gül Ananın Tahtı'] },
    { name: 'Saat Kulesi', theme: 'clock', desc: 'Hiç durmamış tek saat', front: ['gearGuard', 'brassMite'], back: ['clockArcher', 'springMage'], boss: 'clockLord',
      names: ['Giriş Çarkı', 'Yağ Kanalı', 'Sarkaç Odası', 'Kurma Kolu', 'Vardiya Şefi', 'Çan Merdiveni', 'Ters Dönen Dişli', 'Paslı Ağırlıklar', 'Kadranın Arkası', 'Gece Yarısı'] },
    { name: 'Gök Rıhtımı', theme: 'storm', desc: 'Bulutlara demirleyen adalar', front: ['skyLancer', 'gearGuard'], back: ['stormSpirit', 'stormHawk'], boss: 'stormLord',
      names: ['Halat Köprü', 'Rüzgâr Avlusu', 'Kopuk Ada', 'Şimşek Direği', 'Rıhtım Amiri', 'Bulut Merdiveni', 'Kanat Yuvası', 'Kör Nokta', 'Fırtına Duvarı', 'Gök Gürleten'] },
    { name: 'Batık Şehir', theme: 'sunken', desc: 'Kuyunun dibindeki sokaklar', front: ['drowned', 'leech'], back: ['bogWitch', 'siren'], boss: 'hydra',
      names: ['Kuyu Ağzı', 'Islak Meydan', 'Yosunlu Çarşı', 'Kırık Kemer', 'Kuyu Bekçisi', 'Sarnıç', 'Boğulan Kütüphane', 'Yeşil Işık', 'Üç Tünel', 'Ejderin Kuyusu'] },
    { name: 'Ayna Vadisi', theme: 'mirror', desc: 'Kendi yansımanı takip eden yol', front: ['mirrorKnight', 'glassSpider'], back: ['mirrorMage', 'mirrorArcher'], boss: 'mirrorQueen',
      names: ['İlk Yansıma', 'Cam Bozkır', 'Çift Güneş', 'Köprünün Eşi', 'Aynadaki Sen', 'Kristal Koru', 'Sessiz Cam', 'Tersine Yol', 'Bin Yüz Salonu', 'Kraliçenin Aynası'] },
    { name: 'Kızıl Ay Malikânesi', theme: 'blood', desc: 'Davetiyesi olmayanın çıkamadığı ev', front: ['ghoul', 'moonWolf'], back: ['bloodBat', 'bloodMage'], boss: 'batLord',
      names: ['Demir Parmaklık', 'Solgun Bahçe', 'Uşaklar Katı', 'Balo Salonu', 'Kâhya', 'Kırmızı Koridor', 'Tablolar', 'Mahzen Kapısı', 'Çatı Katı', 'Kontun Yemeği'] },
    { name: 'Güneş Tapınağı', theme: 'sun', desc: 'Gölgenin yasak olduğu basamaklar', front: ['sunGuard', 'sunScorpion'], back: ['sunPriest', 'sunSinger'], boss: 'scorpKing',
      names: ['Alt Basamak', 'Altın Sütunlar', 'Işık Kuyusu', 'Sunak Yolu', 'Başrahip', 'Kum Sayacı', 'Gölgesiz Avlu', 'Yanık Yazıtlar', 'Son Basamak', 'Altın İğne'] },
    { name: 'Altın Mahzen', theme: 'vault', desc: 'Kralların bırakamadığı her şey', front: ['goldMimic', 'coinGolem', 'thief'], back: ['mirrorMage', 'usurer'], boss: 'mimicKing',
      names: ['Kırık Kilit', 'Sikke Tepesi', 'Sahte Kapı', 'Terazi Odası', 'Kasadar', 'Taçlar Rafı', 'Hırsız Tüneli', 'Uyuyan Sandıklar', 'Son Anahtar', 'Doymaz Kasa'] },
    { name: 'Kül Tahtı', theme: 'throne', desc: 'İlk yangının hâlâ yandığı salon', front: ['ashKnight', 'cinderWolf', 'emberLancer'], back: ['ashSeer', 'fireSpirit'], boss: 'ashKing',
      names: ['Kül Kapısı', 'Yanık Sancaklar', 'Sönmeyen Mangal', 'Kurt Avlusu', 'Son Komutan', 'Taçsızlar Yolu', 'Kor Nehri', 'Sessiz Muhafızlar', 'Tahtın Gölgesi', 'İlk Kral'] },
  );
})();
