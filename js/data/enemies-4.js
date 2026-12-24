// İlk on bölgenin hayvanları ve hortlakları: her bölgeye kendi silueti olan bir düşman.
(function () {
  const D = globalThis.G.data, { melee, ranged } = D.enemyKit;
  Object.assign(D.enemies, {
    crow:     melee('Leş Kargası', 'crow', 56, 10, 4, 1.05, { crit: 0.14 }),
    boar:     melee('Dikenli Domuz', 'boar', 92, 10, 7, 1.5, { skills: ['gore'] }),
    toad:     ranged('Bataklık Kurbağası', 'toad', 70, 9, 4, 1.6, { range: 3, targeting: 'front', skills: ['tongue'] }),
    skull:    ranged('Yanan Kafatası', 'skull', 54, 11, 4, 1.7, { range: 4, targeting: 'cluster', skills: ['soulfire'] }),
    worm:     melee('Kum Solucanı', 'worm', 100, 11, 7, 1.6, { skills: ['ringbite'] }),
    mammoth:  melee('Ayaz Mamutu', 'mammoth', 118, 10, 10, 1.9, { skills: ['trunk'] }),
    snail:    melee('Mantar Salyangozu', 'snail', 88, 8, 9, 1.7, { skills: ['shellup'] }),
    tortoise: melee('Krater Kaplumbağası', 'tortoise', 122, 11, 13, 1.8, { skills: ['firebolt'] }),
    jelly:    ranged('Yıldız Denizanası', 'jelly', 60, 12, 5, 1.6, { range: 4, skills: ['spark'] }),
    armor:    melee('Boş Zırh', 'armor', 108, 14, 13, 1.5, { skills: ['greatcut'] }),
  });
  Object.assign(D.skills, {
    gore:     { name: 'Diş Savurma',   unlock: 1, cd: 9,  first: 3, kind: 'strike', mult: 1.2, stun: 0.6 },
    tongue:   { name: 'Dil Şaklatma',  unlock: 1, cd: 9,  first: 4, kind: 'strike', mult: 1, stun: 0.8 },
    soulfire: { name: 'Ruh Alevi',     unlock: 1, cd: 9,  first: 5, kind: 'strike', mult: 0.9, splash: 1, dot: 0.2, dotDur: 3 },
    ringbite: { name: 'Halka Isırık',  unlock: 1, cd: 8,  first: 3, kind: 'strike', mult: 1.5 },
    trunk:    { name: 'Hortum Savurma', unlock: 1, cd: 10, first: 4, kind: 'strike', mult: 0.9, splash: 1, stun: 0.5 },
    shellup:  { name: 'Kabuğa Çekilme', unlock: 1, cd: 14, first: 3, kind: 'taunt', dur: 2, shield: 0.1 },
    greatcut: { name: 'Sahipsiz Kılıç', unlock: 1, cd: 9, first: 4, kind: 'strike', mult: 1.1, splash: 1 },
  });
})();
