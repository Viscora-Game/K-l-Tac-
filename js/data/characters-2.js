// Sonradan eklenen ırklar, sınıflar, yetenekleri ve yoldaşlar. Alanların anlamı characters.js'te.
(function () {
  const D = globalThis.G.data;
  Object.assign(D.races, {
    wolfkin: { name: 'Kurtkan',  desc: 'Sürüsüyle avlanır. Hızlı vurur, zırhı ince tutar.',     classes: ['warrior', 'lancer', 'archer', 'shaman'],          mult: { hp: 1.05, atk: 1.1, def: 0.92 } },
    drake:   { name: 'Ejderkan', desc: 'Pulları zırh gibidir. Ağır ama devrilmez.',             classes: ['guardian', 'lancer', 'warrior', 'mage', 'shaman'], mult: { hp: 1.1, atk: 1.0, def: 1.1 } },
    fae:     { name: 'Peri',       desc: 'Avuç içi kadar beden, dağ kadar inat. Büyüsü güçlüdür.', classes: ['bard', 'mage', 'cleric', 'archer', 'shaman'],     mult: { hp: 0.92, atk: 1.14, def: 0.98 } },
  });
  D.races.human.classes.push('lancer', 'bard', 'shaman'); D.races.elf.classes.push('bard', 'shaman'); D.races.dwarf.classes.push('lancer', 'bard'); D.races.orc.classes.push('lancer', 'shaman'); D.races.undead.classes.push('lancer', 'bard');

  Object.assign(D.classes, {
    lancer: { name: 'Mızrakçı', desc: 'Ön sıranın arkasından uzanır, bütün hattı deler.', style: 'melee', range: 2, targeting: 'front', prefRow: 1, weapons: ['spear'], maxWeight: { helmet: 'heavy', armor: 'medium' },
      base: { hp: 177, atk: 23.5, def: 18 }, grow: { hp: 34.5, atk: 5.17, def: 3.38 }, interval: 1.2, crit: 0.1, skills: ['skewer', 'spearwall'] },
    bard:   { name: 'Ozan', desc: 'Şarkısıyla ekibi coşturur, düşmanı uyutur.', style: 'ranged', range: 4, targeting: 'weakest', prefRow: 2, weapons: ['lute', 'dagger'], maxWeight: { helmet: 'medium', armor: 'light' },
      base: { hp: 98, atk: 14.6, def: 8 }, grow: { hp: 18.5, atk: 3.25, def: 1.55 }, interval: 1.2, crit: 0.06, skills: ['march', 'lullaby'] },
    shaman: { name: 'Ruh Çağıran', desc: 'Yanında ruh kurdu savaşır. Düşmanı köklerle bağlar.', style: 'ranged', range: 4, targeting: 'front', prefRow: 1, weapons: ['staff'], maxWeight: { helmet: 'light', armor: 'medium' },
      base: { hp: 120, atk: 18, def: 10.8 }, grow: { hp: 22.8, atk: 4.02, def: 2.1 }, interval: 1.4, crit: 0.06, skills: ['spiritcall', 'roots'] },
  });

  Object.assign(D.skills, {
    skewer:     { name: 'Şişleme',       unlock: 1, cd: 6,  first: 3, kind: 'lane', mult: 1.35, desc: 'Hedefin hattını baştan sona deler, %135 hasar.' },
    spearwall:  { name: 'Mızrak Duvarı', unlock: 30, cd: 10, first: 5, kind: 'strike', mult: 1.1, splash: 1, stun: 1.6, desc: 'Hedefe ve çevresine %110 hasar, 1,6 sn sersemlik.' },
    march:      { name: 'Yürüyüş Marşı', unlock: 1, cd: 11, first: 2, kind: 'buff', stat: 'atk', mult: 1.2, dur: 6, desc: 'Tüm ekibin saldırısı 6 sn %20 artar.' },
    lullaby:    { name: 'Uyku Ezgisi',   unlock: 30, cd: 12, first: 5, kind: 'strike', mult: 0.8, splash: 1, stun: 1.6, desc: 'Alana %80 hasar, 1,6 sn uyutur.' },
    // call: çağıranın gücüyle ölçeklenen bir yoldaş getirir; aynı anda bir tane
    spiritcall: { name: 'Ruh Kurdu',     unlock: 1, cd: 14, first: 1, kind: 'call', ally: { name: 'Ruh Kurdu', look: { kind: 'spiritWolf' }, style: 'melee', range: 1, targeting: 'front', interval: 1.1, crit: 0.1, hp: 1, atk: 0.6, def: 1.1 }, desc: 'Ekibin yanında savaşan bir ruh kurdu çağırır.' },
    roots:      { name: 'Kök Bağı',      unlock: 30, cd: 9,  first: 4, kind: 'strike', mult: 1.0, stun: 1, dot: 0.35, dotDur: 4, desc: '%100 hasar, 1 sn kökler ve 4 sn zehir.' },
  });

  // Hikâyede katılma yerleri stages.js'te, sahneleri story-allies.js'te, görünümleri art/persons-2.js'te
  Object.assign(D.recruits, {
    borra:  { name: 'Borra',  race: 'wolfkin', cls: 'lancer' },
    pipa:   { name: 'Pipa',   race: 'fae',     cls: 'bard' },
    azra:   { name: 'Azra',   race: 'drake',   cls: 'shaman' },
    tilya:  { name: 'Tilya',  race: 'fae',     cls: 'archer' },
    korvan: { name: 'Korvan', race: 'drake',   cls: 'guardian' },
    ulfa:   { name: 'Ulfa',   race: 'wolfkin', cls: 'shaman' },
    cemre:  { name: 'Cemre',  race: 'human',   cls: 'lancer' },
  });
})();
