// Bölgeler. Yeni bölge eklemek için listeye bir kayıt eklemek yeterli; bölümleri stages.js üretir. Devamı: biomes-2.js
(function () {
  const D = globalThis.G.data;
  // theme: js/art/biomes/ içindeki görünüm. front/back: sıradan düşmanlar. names: 10 bölüm adı (5. zorlu, 10. boss)
  D.biomes = [
    { name: 'Kül Sınırı', theme: 'ash', desc: 'Yanık bozkır ve yıkılmış surlar', front: ['goblin', 'gobBrute', 'crow'], back: ['gobArcher', 'ashBat'], boss: 'ogre',
      names: ['Yıkık Kapı', 'Goblin Pususu', 'Sönmüş Kamp', 'Kırık Köprü', 'Çukur Bekçisi', 'Kül Tarlası', 'Terk Edilmiş Karakol', 'Leş Kargaları', 'Sur Dibi', 'Ogrenin Eşiği'] },
    { name: 'Fısıltı Ormanı', theme: 'forest', desc: 'Güneşin tabana inmediği ağaçlar', front: ['wolf', 'spider', 'boar', 'treant'], back: ['gobArcher', 'wildFae'], boss: 'broodQueen',
      names: ['Orman Ağzı', 'Kurt İzi', 'Eğri Meşe', 'Ay Açıklığı', 'Sürü Başı', 'Sessiz Dere', 'Ağ Perdesi', 'Kök Tüneli', 'Koza Bahçesi', 'Ağ Ananın Yuvası'] },
    { name: 'Boğuk Bataklık', theme: 'swamp', desc: 'Suyun altından bakan ışıklar', front: ['slime', 'bogSnake', 'toxSlime'], back: ['cultist', 'toad', 'gobArcher'], boss: 'bogMother',
      names: ['Çürük İskele', 'Sazlık', 'Batık Kilise', 'Yeşil Işıklar', 'Mürit Kampı', 'Gaz Çukuru', 'Devrik Sandal', 'Boğulmuşlar Yolu', 'Dipsiz Göz', 'Ana Çamur'] },
    { name: 'Kemik Kripta', theme: 'crypt', desc: 'Morvath’ın üç yüz kışlık ordusu', front: ['skeleton', 'boneSpear'], back: ['skelArcher', 'skull', 'cultist', 'wraith'], boss: 'boneKing',
      names: ['İlk Basamak', 'Sessiz Lahitler', 'Mum Koridoru', 'Kül Ayini', 'Mezar Bekçileri', 'Zincirli Mahzen', 'Kafatası Duvarı', 'Unutulan Alay', 'Taht Yolu', 'Kemik Kral'] },
    { name: 'Kızıl Çöl', theme: 'desert', desc: 'Kumun altında uyuyan krallık', front: ['raider', 'scorpion', 'worm'], back: ['sandArcher', 'sandShaman'], boss: 'sandLord',
      names: ['Tuz Kapısı', 'Harami Geçidi', 'Kuru Kuyu', 'Devrik Dikilitaş', 'Akrep Çadırı', 'Kervan Mezarı', 'Rüzgâr Dişleri', 'Serap', 'Gömülü Avlu', 'Hükümdarın Uykusu'] },
    { name: 'Ayaz Doruklar', theme: 'ice', desc: 'Nefesin havada donduğu geçit', front: ['iceWolf', 'mammoth', 'frostBrute'], back: ['frostMage', 'iceSpirit'], boss: 'frostWyrm',
      names: ['Kar Sınırı', 'Donmuş Göl', 'Çığ Yatağı', 'Buz Mağarası', 'Beyaz Sürü', 'Kâhinler Çemberi', 'Kırık Kayak', 'Mavi Yarık', 'Fırtına Sırtı', 'Ejderin Nefesi'] },
    { name: 'Mantar Derinliği', theme: 'fungal', desc: 'Kendi ışığıyla yaşayan mağaralar', front: ['shroom', 'snail', 'beetle', 'spider'], back: ['sporeling', 'capShaman'], boss: 'sporeKing',
      names: ['Yeraltı Ağzı', 'Parlak Sap', 'Spor Yağmuru', 'Yumuşak Zemin', 'Şapka Meclisi', 'Damlataş Salonu', 'Mavi Koro', 'Çürüyen Dev', 'Kök Kalbi', 'Kadim Mantar'] },
    { name: 'Köz Dağı', theme: 'volcano', desc: 'Dağın içinde atan ateş', front: ['lavaGolem', 'tortoise', 'drakeling'], back: ['imp', 'fireSpirit'], boss: 'fireWyrm',
      names: ['Sıcak Taşlar', 'İs Geçidi', 'Lav Dili', 'Obsidyen Merdiven', 'İblis Körüğü', 'Çatlak Zemin', 'Kükürt Gölü', 'Kor Yağmuru', 'Kraterin Kenarı', 'Ejderin Ocağı'] },
    { name: 'Yıldız Harabeleri', theme: 'void', desc: 'Gökyüzüne düşmüş bir şehir', front: ['crystal', 'voidLancer'], back: ['voidEye', 'jelly', 'voidWraith'], boss: 'voidLord',
      names: ['Kopuk Merdiven', 'Asılı Bahçe', 'Ters Kule', 'Kristal Yol', 'Bakışlar Salonu', 'Sönük Takımyıldız', 'Yankı Köprüsü', 'Ağırlıksız Oda', 'Son Pencere', 'Yutan Göz'] },
    { name: 'Taç Ocağı', theme: 'forge', desc: 'Bütün taçların dövüldüğü yer', front: ['crownGuard', 'armor', 'mimic', 'lavaGolem'], back: ['imp', 'voidEye'], boss: 'crownSmith',
      names: ['Demir Kapı', 'Zincir Avlu', 'Eriyik Kanal', 'Çekiç Sesleri', 'Yüzbaşı', 'Kalıp Odası', 'Kırık Taçlar', 'Sessiz Körük', 'Örsün Gölgesi', 'Taç Döven'] },
  ];
})();
