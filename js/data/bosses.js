// Boss hamleleri: işaretli alan (zone) ve canı yarıya inince değişen dövüş (phase). Kurallar: core/bosses.js
(function () {
  const D = globalThis.G.data;
  D.bossRules = {
    first: 5, every: 12, time: 2.4, // işaretli alan: ilk an, aralık, patlamadan önceki süre
    autoDodge: 0.8,                 // otomatik mod bu kadar sonra kaçar
    story: { every: 10, mult: 1.12, stun: 1.2, ward: 1.3, rage: 1.25 }, // hikâye boss'larında etkiler: alan aralığı, alan hasarı, sersemletme, kalkan ve iyileşme, hız ve güç artışı. Nöbetteki boss'lara uygulanmaz
    phaseAt: 0.5, lastAt: 0.2,      // canı bu oranlara inince ikinci evre ve (varsa) son evre
  };
  // zone.shape: row (hat), col (sütun), cross (artı), blast (3×3), twin (iki hat), ring (hedefin çevresi, ortası güvenli)
  // zone2: ikinci evreden sonraki alan. last: son evre, alanları phase ile aynı
  // phase: shield (canının payı), haste (saldırı aralığı çarpanı), summon [düşman, adet], heal (canının payı), power (saldırı çarpanı)
  D.bosses = {
    ogre:       { zone: { name: 'Yumruk', shape: 'blast', mult: 1.3, color: '#ff8a4a' }, phase: { name: 'Öfkelendi', haste: 0.8 } },
    broodQueen: { zone: { name: 'Yapışkan Ağ', shape: 'cross', mult: 1.1, stun: 1.2, color: '#ffb0c8' }, phase: { name: 'Yumurtalar çatladı', summon: ['spider', 2] } },
    bogMother:  { zone: { name: 'Çamur Çukuru', shape: 'blast', mult: 1.2, stun: 0.8, color: '#a8c06a' }, phase: { name: 'Çamura gömüldü', heal: 0.08, shield: 0.08 } },
    boneKing:   { zone: { name: 'Kemik Mızraklar', shape: 'twin', mult: 1.3, color: '#ded6ba' }, phase: { name: 'Kemik zırh', shield: 0.14 } },
    sandLord:   { zone: { name: 'Kum Hortumu', shape: 'col', mult: 1.4, color: '#f0c878' }, zone2: { name: 'Kum Girdabı', shape: 'ring', mult: 1.4, color: '#f0c878' }, phase: { name: 'Taş deri', shield: 0.12, haste: 0.9 } },
    frostWyrm:  { zone: { name: 'Buz Yağmuru', shape: 'cross', mult: 1.3, stun: 1, color: '#a8ecff' }, zone2: { name: 'Çığ', shape: 'twin', mult: 1.3, stun: 0.6, color: '#a8ecff' }, phase: { name: 'Fırtına çıktı', haste: 0.75 } },
    sporeKing:  { zone: { name: 'Spor Halkası', shape: 'ring', mult: 1.4, color: '#9af0d8' }, phase: { name: 'Filizlendi', summon: ['sporeling', 2], heal: 0.06 } },
    fireWyrm:   { zone: { name: 'Lav Hattı', shape: 'twin', mult: 1.4, color: '#ff7a3c' }, phase: { name: 'Alev aldı', haste: 0.8, power: 1.1 } },
    voidLord:   { zone: { name: 'Karadelik', shape: 'blast', mult: 1.5, stun: 0.8, color: '#c08cff' }, zone2: { name: 'Olay Ufku', shape: 'ring', mult: 1.5, color: '#c08cff' }, phase: { name: 'Gözler açıldı', summon: ['voidEye', 2] } },
    crownSmith: { zone: { name: 'Örs Darbesi', shape: 'cross', mult: 1.5, color: '#ffb04a' }, zone2: { name: 'Eriyik Taşma', shape: 'twin', mult: 1.5, color: '#ff7a3c' }, phase: { name: 'Kızgın çelik', shield: 0.1, haste: 0.85, power: 1.1 }, last: { name: 'Son taç', summon: ['crownGuard', 1] } },
  };
})();
