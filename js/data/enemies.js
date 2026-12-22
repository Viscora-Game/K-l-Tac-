// Düşmanlar ve yetenekleri. Sonraki bölgelerin düşmanları: enemies-2.js
(function () {
  const G = globalThis.G, D = G.data;
  const melee = (name, kind, hp, atk, def, interval, o) => ({ name, style: 'melee', range: 1, targeting: 'front', hp, atk, def, interval, crit: 0.06, skills: [], look: { kind }, ...o });
  const ranged = (name, kind, hp, atk, def, interval, o) => ({ name, style: 'ranged', range: 5, targeting: 'weakest', hp, atk, def, interval, crit: 0.08, skills: [], look: { kind }, ...o });
  const boss = (o) => ({ boss: true, noStun: true, big: 2.5, crit: 0.08, ...o });
  D.enemyKit = { melee, ranged, boss };

  // Statlar 1. seviye içindir; bölüm seviyesiyle büyür.
  D.enemies = {
    goblin:     melee('Goblin', 'goblin', 62, 10, 5, 1.2),
    gobArcher:  ranged('Goblin Okçu', 'gobArcher', 46, 10, 3, 1.5),
    wolf:       melee('Orman Kurdu', 'wolf', 60, 10, 4, 0.95, { crit: 0.12 }),
    spider:     melee('Ağ Örücü', 'spider', 64, 9, 4, 1.2, { skills: ['fang'] }),
    slime:      melee('Balçık', 'slime', 95, 8, 2, 1.5, { crit: 0 }),
    toxSlime:   melee('Zehir Balçığı', 'toxSlime', 92, 8, 3, 1.5, { skills: ['fang'] }),
    skeleton:   melee('İskelet', 'skeleton', 78, 12, 8, 1.3),
    skelArcher: ranged('İskelet Okçu', 'skelArcher', 52, 11, 4, 1.5),
    cultist:    ranged('Kül Müridi', 'cultist', 60, 12, 4, 1.8, { range: 4, targeting: 'cluster', skills: ['darkbolt'] }),
    raider:     melee('Çöl Haramisi', 'raider', 70, 12, 6, 1.05, { crit: 0.14 }),
    sandArcher: ranged('Kum Okçusu', 'sandArcher', 52, 12, 4, 1.4),
    iceWolf:    melee('Ayaz Kurdu', 'iceWolf', 70, 12, 5, 0.95, { crit: 0.12 }),
    frostMage:  ranged('Buz Kâhini', 'frostMage', 58, 11, 4, 1.8, { range: 4, targeting: 'cluster', skills: ['icebolt'] }),
    shroom:     melee('Mantar Adam', 'shroom', 100, 9, 7, 1.5),
    sporeling:  ranged('Spor Tüküren', 'sporeling', 60, 10, 4, 1.6, { skills: ['fang'] }),
    imp:        ranged('Kor İblisi', 'imp', 54, 12, 4, 1.5, { range: 4, targeting: 'cluster', skills: ['firebolt'] }),
    lavaGolem:  melee('Magma Golemi', 'lavaGolem', 130, 12, 13, 1.8),
    voidEye:    ranged('Boşluk Gözcüsü', 'voidEye', 62, 13, 5, 1.7, { range: 4, skills: ['darkbolt'] }),
    crystal:    melee('Kristal Golem', 'crystal', 125, 11, 15, 1.7),
    crownGuard: melee('Taç Muhafızı', 'crownGuard', 105, 13, 13, 1.4),
    gobBrute:   melee('Goblin Kırıcı', 'gobBrute', 84, 12, 6, 1.6),
    ashBat:     ranged('Kül Yarasası', 'ashBat', 44, 9, 3, 1.1, { range: 2, targeting: 'back', crit: 0.14 }),
    treant:     melee('Ağaç Bekçi', 'treant', 118, 9, 9, 1.8),
    bogSnake:   melee('Bataklık Yılanı', 'bogSnake', 74, 10, 4, 1.1, { skills: ['fang'] }),
    boneSpear:  melee('Kemik Mızraklı', 'boneSpear', 66, 13, 6, 1.4, { range: 2 }),
    wraith:     ranged('Mezar Tayfı', 'wraith', 54, 12, 3, 1.6, { range: 4, targeting: 'back', skills: ['darkbolt'] }),
    scorpion:   melee('Kum Akrebi', 'scorpion', 82, 11, 9, 1.4, { skills: ['fang'] }),
    iceSpirit:  ranged('Ayaz Ruhu', 'iceSpirit', 56, 12, 4, 1.6, { range: 4, targeting: 'weakest' }),
    beetle:     melee('Kristal Kabuklu', 'beetle', 96, 9, 13, 1.6),
    fireSpirit: ranged('Alev Ruhu', 'fireSpirit', 58, 13, 4, 1.7, { range: 4, targeting: 'cluster', skills: ['firebolt'] }),
    voidWraith: ranged('Boşluk Tayfı', 'voidWraith', 58, 13, 5, 1.6, { range: 4, targeting: 'back', skills: ['darkbolt'] }),
    mimic:      melee('Sandık Canavarı', 'mimic', 112, 14, 10, 1.6, { crit: 0.18 }),
    // Biyom boss'ları
    ogre:       melee('Kapı Ogresi', 'ogre', 330, 19, 12, 1.7, boss({ skills: ['slam'] })),
    broodQueen: melee('Ağ Ana', 'broodQueen', 420, 18, 10, 1.3, boss({ skills: ['fang', 'brood'] })),
    bogMother:  melee('Bataklık Anası', 'bogMother', 560, 17, 8, 1.6, boss({ skills: ['slam', 'bogcall'] })),
    boneKing:   melee('Kemik Kral Morvath', 'boneKing', 520, 20, 15, 1.5, boss({ skills: ['bonewave', 'raise'] })),
    sandLord:   melee('Kum Hükümdarı', 'sandLord', 580, 22, 17, 1.7, boss({ skills: ['slam', 'sandwave'] })),
    frostWyrm:  melee('Ayaz Ejderi', 'frostWyrm', 532, 19.8, 13, 1.5, boss({ skills: ['frostbreath', 'slam'] })),
    sporeKing:  melee('Kadim Mantar', 'sporeKing', 570, 13.2, 14, 1.6, boss({ skills: ['fang', 'sporecall'] })),
    fireWyrm:   melee('Köz Ejderi', 'fireWyrm', 515, 16.6, 14, 1.5, boss({ skills: ['firebreath', 'slam'] })),
    voidLord:   ranged('Yutan Göz', 'voidLord', 600, 23, 12, 1.6, boss({ range: 5, targeting: 'cluster', skills: ['darkbolt', 'eyecall'] })),
    crownSmith: melee('Azhkar, Taç Döven', 'crownSmith', 525, 23, 15, 1.5, boss({ skills: ['firewave', 'guardcall', 'slam'] })),
  };
  Object.assign(D.skills, {
    fang:        { name: 'Zehirli Isırık', unlock: 1, cd: 8, first: 3, kind: 'strike', mult: 0.9, dot: 0.3, dotDur: 4 },
    icebolt:     { name: 'Buz Kıymığı', unlock: 1, cd: 9, first: 5, kind: 'strike', mult: 1.1, splash: 1, stun: 0.6 },
    firebolt:    { name: 'Kor Topu', unlock: 1, cd: 8, first: 4, kind: 'strike', mult: 1.3, splash: 1 },
    sandwave:    { name: 'Kum Dalgası', unlock: 1, cd: 9, first: 4, kind: 'lane', mult: 1.5 },
    firewave:    { name: 'Örs Dalgası', unlock: 1, cd: 9, first: 4, kind: 'lane', mult: 1.5 },
    frostbreath: { name: 'Ayaz Nefesi', unlock: 1, cd: 9, first: 4, kind: 'lane', mult: 1.3, stun: 0.8 },
    firebreath:  { name: 'Köz Nefesi', unlock: 1, cd: 9, first: 4, kind: 'lane', mult: 1.2, dot: 0.3, dotDur: 4 },
    brood:       { name: 'Yavrular', unlock: 1, cd: 14, first: 6, kind: 'summon', enemy: 'spider', count: 2 },
    bogcall:     { name: 'Çamurdan Doğan', unlock: 1, cd: 15, first: 7, kind: 'summon', enemy: 'toxSlime', count: 1 },
    sporecall:   { name: 'Spor Bulutu', unlock: 1, cd: 14, first: 6, kind: 'summon', enemy: 'sporeling', count: 1 },
    eyecall:     { name: 'Göz Kırpması', unlock: 1, cd: 14, first: 6, kind: 'summon', enemy: 'voidEye', count: 1 },
    guardcall:   { name: 'Muhafızlar!', unlock: 1, cd: 15, first: 7, kind: 'summon', enemy: 'crownGuard', count: 1 },
  });

  D.enemyGrowth = { hp: 0.25, atk: 0.485, def: 0.176, curve: 0.00649, hpCurve: 0.0014 }; // seviye başına artış; curve (saldırı) ve hpCurve (can) ileri bölümleri sertleştirir
  D.enemyTuning = { hp: 2.1, atk: 1.67 };   // genel zorluk
  D.waveHard = [1.03, 1.59, 1.93, 1.83, 2.1, 2.7, 2.37, 2.42, 3.12, 2.56,
    3.18, 2.06, 2.84, 2.86, 1.75, 3.24, 3.16, 1.93, 2.66, 2.87]; // nöbette bölge başına düşman canı ve saldırısı çarpanı; bölümlerinki js/data/hardness.js'te
  D.kindTuning = { normal: { hp: 1.03, atk: 1.02 }, elite: { hp: 1.04, atk: 1.03 } }; // bölüm türünün payı; boss bölümünde bunun yerine boss'un etkileri güçlüdür (bossRules.story)
  D.hardSplit = { hp: 0.62, atk: 1.15 }; // zorluk canı daha az, saldırıyı daha çok artırır: dövüş uzamaz, tehlikesi büyür
  D.stageLevel = (i) => 1 + Math.floor(i * 0.442); // bölüm numarasından düşman seviyesi
})();
