// Büyük yetenekler: her sınıfın bir tane. Öfke 100 olunca oyuncu (ya da otomatik mod) kullanır.
(function () {
  const D = globalThis.G.data;
  D.ultRules = {
    start: 30, perSec: 3, perHit: 4, perHurt: 70, // öfke: savaş başında, saniyede, her vuruşta, canının tamamı kadar hasar alınca
    unlock: 10,                          // karakterin büyük yeteneğinin açıldığı seviye. İlk yetenek 1, ikincisi 30: characters.js
    autoStage: 20,                       // otomatik kullanım, bu bölüm geçilince açılır
    autoDelay: 1.2,                      // otomatik mod dolduktan bu kadar sonra kullanır
    breakStun: 3,                        // hazırlığı kırılan boss'un sersemlik süresi
    wrath: { first: 11, every: 17, time: 3, mult: 2 }, // boss'un büyük hamlesi: ilk an, aralık, hazırlık süresi, hasar çarpanı
  };
  // hits: düşmana vurur mu (boss hazırlığını kırabilenler)
  D.ults = {
    whirl:   { name: 'Kül Fırtınası',     kind: 'whirl',   hits: true, mult: 2.1, splash: 1, desc: 'Hedefin dibine atlar, çevresindeki herkese %210 hasar verir.' },
    bastion: { name: 'Demir Sur',         kind: 'bastion', shield: 0.2, dur: 4, desc: 'Bütün ekibe kendi canının %20’si kadar kalkan verir, 4 sn düşmanları üzerine çeker.' },
    rain:    { name: 'Ok Yağmuru',        kind: 'rain',    hits: true, mult: 1.25, desc: 'Sahadaki bütün düşmanlara %125 hasar verir.' },
    comet:   { name: 'Göktaşı',           kind: 'comet',   hits: true, mult: 1.9, splash: 1, stun: 1.2, desc: 'En kalabalık noktaya düşer: %190 hasar ve 1,2 sn sersemlik.' },
    dawn:    { name: 'Şafak Duası',       kind: 'dawn',    mult: 2.6, desc: 'Bütün ekibi iyileştirir, zehri ve sersemliği siler.' },
    execute: { name: 'Gece Yarısı',       kind: 'execute', hits: true, mult: 3.2, refund: 50, desc: 'Canı en az kalan düşmana %320 hasar. Öldürürse öfkesinin yarısı geri gelir.' },
    dive:    { name: 'Gökten İnen',       kind: 'dive',    hits: true, mult: 2.1, stun: 1, desc: 'Göğe sıçrar, en kalabalık hatta iner: hattaki herkese %210 hasar ve 1 sn sersemlik.' },
    encore:  { name: 'Son Nakarat',       kind: 'encore',  buff: 1.3, dur: 6, energy: 30, desc: 'Ekibin saldırısı 6 sn %30 artar, yoldaşların öfkesi 30 dolar.' },
    pack:    { name: 'Ata Sürüsü',        kind: 'pack',    hits: true, mult: 0.9, heal: 1.2, desc: 'Ruhlar sahayı geçer: bütün düşmanlara %90 hasar verir, ekibi iyileştirir.' },
  };
  const OF = { warrior: 'whirl', guardian: 'bastion', archer: 'rain', mage: 'comet', cleric: 'dawn', rogue: 'execute', lancer: 'dive', bard: 'encore', shaman: 'pack' };
  for (const cls in OF) D.classes[cls].ult = OF[cls];

  // Boss'ların hazırlanarak yaptığı büyük hamlelerin adları
  D.wraths = { ogre: 'Kapı Kıran', broodQueen: 'Ağ Fırtınası', bogMother: 'Yutan Çamur', boneKing: 'Üç Yüz Kış', sandLord: 'Kum Mezarı', frostWyrm: 'Son Nefes', sporeKing: 'Büyük Çürüme', fireWyrm: 'Dağın Öfkesi', voidLord: 'Işığı Yutan', crownSmith: 'Son Çekiç' };
})();
