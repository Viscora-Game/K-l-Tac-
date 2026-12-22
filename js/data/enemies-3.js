// Bölgelere çeşit katan ek düşmanlar: büyücü destekçiler, mızraklılar, yeni ırkların düşen kolları.
(function () {
  const D = globalThis.G.data, { melee, ranged } = D.enemyKit;
  Object.assign(D.enemies, {
    wildFae:     ranged('Haşarı Peri', 'wildFae', 46, 9, 3, 1.4, { range: 4, skills: ['dust'] }),
    sandShaman:  ranged('Kum Falcısı', 'sandShaman', 58, 11, 4, 1.7, { range: 4, targeting: 'cluster', skills: ['warchant'] }),
    frostBrute:  melee('Buzul Devi', 'frostBrute', 104, 10, 11, 1.7),
    capShaman:   ranged('Şapkalı Şaman', 'capShaman', 58, 9, 4, 1.7, { range: 4, skills: ['sporeheal'] }),
    drakeling:   melee('Köz Pullu', 'drakeling', 98, 12, 11, 1.5, { skills: ['firebolt'] }),
    voidLancer:  melee('Yıldız Mızraklısı', 'voidLancer', 80, 13, 8, 1.4, { range: 2 }),
    rosePiper:   ranged('Diken Kavalcısı', 'rosePiper', 56, 12, 4, 1.6, { range: 4, targeting: 'back', skills: ['lull'] }),
    springMage:  ranged('Yağcı Kâhin', 'springMage', 60, 11, 6, 1.7, { range: 4, skills: ['oiling'] }),
    mirrorArcher: ranged('Cam Okçu', 'mirrorArcher', 56, 13, 5, 1.3),
    moonWolf:    melee('Ay Kurdu', 'moonWolf', 90, 14, 6, 1.0, { crit: 0.14 }),
    sunSinger:   ranged('Güneş İlahicisi', 'sunSinger', 58, 11, 5, 1.7, { range: 4, skills: ['warchant'] }),
    usurer:      ranged('Tefeci', 'usurer', 62, 13, 6, 1.6, { range: 4, targeting: 'back', skills: ['darkbolt'] }),
    emberLancer: melee('Kor Mızraklısı', 'emberLancer', 104, 15, 11, 1.4, { range: 2 }),
  });
  Object.assign(D.skills, {
    dust:      { name: 'Peri Tozu',     unlock: 1, cd: 10, first: 5, kind: 'strike', mult: 0.7, stun: 0.8 },
    warchant:  { name: 'Savaş İlahisi', unlock: 1, cd: 13, first: 4, kind: 'buff', stat: 'atk', mult: 1.18, dur: 5 },
    sporeheal: { name: 'Şifalı Spor',   unlock: 1, cd: 11, first: 6, kind: 'healAll', mult: 0.45 },
    oiling:    { name: 'Yağlama',       unlock: 1, cd: 11, first: 6, kind: 'healAll', mult: 0.45 },
  });
})();
