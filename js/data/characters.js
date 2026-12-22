// Irklar, sınıflar, yetenekler ve sıra bonusları. Dengeleme için yalnızca bu dosyayı değiştirmek yeterli.
(function () {
  const G = (globalThis.G = globalThis.G || {});
  const D = (G.data = G.data || {});

  // classes: bu ırkın seçebileceği sınıflar. mult: temel stat çarpanları.
  D.races = {
    human:  { name: 'İnsan',   desc: 'Her yola uyum sağlar. Dengeli statlar.',             classes: ['warrior', 'guardian', 'archer', 'mage', 'cleric', 'rogue'], mult: { hp: 1.03, atk: 1.03, def: 1.03 } },
    elf:    { name: 'Elf',     desc: 'Keskin gözlü ve çevik. Saldırısı yüksek, bedeni narin.', classes: ['archer', 'mage', 'cleric', 'rogue'],                    mult: { hp: 0.94, atk: 1.13, def: 0.97 } },
    dwarf:  { name: 'Cüce',    desc: 'Taş kadar inatçı. Savunması çok yüksek.',              classes: ['warrior', 'guardian', 'cleric'],                          mult: { hp: 1.08, atk: 0.95, def: 1.2 } },
    orc:    { name: 'Ork',     desc: 'Güçlü ve dayanıklı, savunmaya pek aldırmaz.',          classes: ['warrior', 'guardian', 'archer'],                          mult: { hp: 1.15, atk: 1.08, def: 0.88 } },
    undead: { name: 'Ölümsüz', desc: 'Acı duymaz, merhamet beklemez. Vuruşları ağırdır.',    classes: ['warrior', 'mage', 'rogue'],                               mult: { hp: 0.96, atk: 1.1, def: 1.0 } },
  };

  // targeting: front = karşı ön sıra, weakest = menzildeki en zayıf, cluster = en kalabalık nokta, back = arka sıra
  // weapons / maxWeight: ekipman uygunluğu. prefRow: otomatik yerleşimde tercih edilen sıra (0 ön, 1 orta, 2 arka)
  D.classes = {
    warrior:  { name: 'Savaşçı', desc: 'Ön safta kılıç sallar, karşısındaki ön sırayı biçer.', style: 'melee',  range: 1, targeting: 'front',   prefRow: 0, weapons: ['sword', 'axe'],    maxWeight: { helmet: 'heavy',  armor: 'heavy' },
      base: { hp: 146, atk: 17.1, def: 15.7 }, grow: { hp: 26.3, atk: 3.78, def: 2.63 }, interval: 1.3, crit: 0.08, skills: ['cleave', 'warcry'] },
    guardian: { name: 'Muhafız', desc: 'Düşmanı üzerine çeker, kalkanıyla ekibi korur.',        style: 'melee',  range: 1, targeting: 'front',   prefRow: 0, weapons: ['sword', 'mace'],   maxWeight: { helmet: 'heavy',  armor: 'heavy' },
      base: { hp: 170, atk: 8.8, def: 22 }, grow: { hp: 32.4, atk: 1.77, def: 3.53 }, interval: 1.5, crit: 0.04, skills: ['taunt', 'bash'] },
    archer:   { name: 'Okçu',    desc: 'Arkadan, müttefiklerinin üzerinden atar. En zayıfı seçer.', style: 'ranged', range: 5, targeting: 'weakest', prefRow: 2, weapons: ['bow'],              maxWeight: { helmet: 'medium', armor: 'medium' },
      base: { hp: 104, atk: 18.7, def: 8.3 },   grow: { hp: 19.4, atk: 4.2, def: 1.68 }, interval: 1.2, crit: 0.15, skills: ['pierce', 'poison'] },
    mage:     { name: 'Büyücü',  desc: 'En kalabalık noktayı hedefler, alan hasarı verir.',     style: 'ranged', range: 4, targeting: 'cluster', prefRow: 1, weapons: ['staff'],            maxWeight: { helmet: 'light',  armor: 'light' },
      base: { hp: 124, atk: 24.3, def: 10.8 },   grow: { hp: 29, atk: 6.03, def: 2.63 }, interval: 1.4, crit: 0.05, skills: ['fireball', 'frost'] },
    cleric:   { name: 'Şifacı',  desc: 'Yaralıyı iyileştirir, ekibi kutsar.',                   style: 'ranged', range: 4, targeting: 'weakest', prefRow: 2, weapons: ['staff', 'mace'],   maxWeight: { helmet: 'medium', armor: 'medium' },
      base: { hp: 95, atk: 10.4, def: 9 },   grow: { hp: 16.2, atk: 2.31, def: 1.47 }, interval: 1.5, crit: 0.05, skills: ['heal', 'blessing'] },
    rogue:    { name: 'Haydut',  desc: 'Savaş başında arka sıraya sızar, savunmasızı avlar.',   style: 'melee',  range: 1, targeting: 'back',    prefRow: 1, weapons: ['dagger'],           maxWeight: { helmet: 'medium', armor: 'light' },
      base: { hp: 115, atk: 17.6, def: 9.6 },   grow: { hp: 21.4, atk: 3.72, def: 1.86 }, interval: 1.0, crit: 0.2,  skills: ['shadowstep', 'venom'] },
  };

  // cd: tekrar aralığı (sn), first: ilk kullanım anı (sn), unlock: öğrenildiği seviye
  D.skills = {
    cleave:     { name: 'Biçme',          unlock: 1, cd: 6,  first: 3, kind: 'strike', mult: 1.3, splash: 1, desc: 'Hedefe ve bitişiğindekilere %130 hasar.' },
    warcry:     { name: 'Savaş Narası',   unlock: 30, cd: 12, first: 4, kind: 'buff', stat: 'atk', mult: 1.25, dur: 5, desc: 'Tüm ekibin saldırısı 5 sn %25 artar.' },
    taunt:      { name: 'Meydan Okuma',   unlock: 1, cd: 9,  first: 1, kind: 'taunt', dur: 4, shield: 0.18, desc: '4 sn düşmanları üzerine çeker, kalkan kazanır.' },
    bash:       { name: 'Kalkan Darbesi', unlock: 30, cd: 8,  first: 5, kind: 'strike', mult: 1.4, stun: 1.5, desc: '%140 hasar verir, 1,5 sn sersemletir.' },
    pierce:     { name: 'Delici Ok',      unlock: 1, cd: 7,  first: 3, kind: 'lane', mult: 1.4, desc: 'Hedefin hattındaki tüm düşmanlara %140 hasar.' },
    poison:     { name: 'Zehirli Ok',     unlock: 30, cd: 9,  first: 5, kind: 'strike', mult: 1.0, dot: 0.35, dotDur: 5, desc: '%100 hasar ve 5 sn zehir.' },
    fireball:   { name: 'Ateş Topu',      unlock: 1, cd: 7,  first: 3, kind: 'strike', mult: 1.5, splash: 1, desc: 'Hedefe ve çevresine %150 hasar.' },
    frost:      { name: 'Ayaz Dalgası',   unlock: 30, cd: 10, first: 6, kind: 'strike', mult: 0.8, splash: 1, stun: 2, desc: 'Alana %80 hasar, 2 sn dondurur.' },
    heal:       { name: 'Şifa Işığı',     unlock: 1, cd: 5,  first: 2, kind: 'heal', mult: 2.6, desc: 'En yaralı müttefiki iyileştirir.' },
    blessing:   { name: 'Kutsama',        unlock: 30, cd: 12, first: 6, kind: 'healAll', mult: 1.3, desc: 'Tüm ekibi iyileştirir.' },
    shadowstep: { name: 'Gölge Adımı',    unlock: 1, cd: 9,  first: 0.8, kind: 'leap', mult: 1.6, desc: 'Arka sıradaki hedefin yanına sıçrar, %160 hasar.' },
    venom:      { name: 'Zehirli Hançer', unlock: 30, cd: 8,  first: 4, kind: 'strike', mult: 1.1, dot: 0.4, dotDur: 4, desc: '%110 hasar ve 4 sn zehir.' },
    // Düşman yetenekleri
    slam:       { name: 'Yer Sarsan',     unlock: 1, cd: 8,  first: 5, kind: 'strike', mult: 1.3, splash: 1, stun: 0.8 },
    darkbolt:   { name: 'Kara Kıvılcım',  unlock: 1, cd: 8,  first: 4, kind: 'strike', mult: 1.4, splash: 1 },
    raise:      { name: 'Ölüleri Uyandır', unlock: 1, cd: 14, first: 6, kind: 'summon', enemy: 'skeleton', count: 2 },
    bonewave:   { name: 'Kemik Dalgası',  unlock: 1, cd: 9,  first: 4, kind: 'lane', mult: 1.5 },
  };

  // Başlangıç sırasının verdiği bonuslar (iki taraf için de geçerli)
  D.rows = [
    { name: 'Ön sıra',   melee: { def: 1.2, atk: 1 },    ranged: { def: 1, atk: 0.85 }, hint: 'Yakın dövüşçü savunması +%20, menzilli saldırısı −%15' },
    { name: 'Orta sıra', melee: { def: 1, atk: 1 },      ranged: { def: 1, atk: 1 },    hint: 'Bonus yok' },
    { name: 'Arka sıra', melee: { def: 1, atk: 0.9 },    ranged: { def: 1, atk: 1.15 }, hint: 'Menzilli saldırısı +%15, yakın dövüşçü saldırısı −%10' },
  ];

  D.board = { lanes: 4, sideDepth: 3, neutral: 2, cols: 8, maxTeam: 6 }; // 3×4 + 2×4 + 3×4 = 32 karo

  // Hikâyede katılan karakterler
  D.recruits = {
    bram:   { name: 'Bram',   race: 'dwarf',  cls: 'guardian' },
    ilyra:  { name: 'Ilyra',  race: 'elf',    cls: 'archer' },
    edda:   { name: 'Edda',   race: 'human',  cls: 'cleric' },
    gorrak: { name: 'Gorrak', race: 'orc',    cls: 'warrior' },
    vesper: { name: 'Vesper', race: 'undead', cls: 'mage' },
    zahir:  { name: 'Zahir',  race: 'human',  cls: 'rogue' },
    sigrun: { name: 'Sigrun', race: 'dwarf',  cls: 'cleric' },
    mirel:  { name: 'Mirel',  race: 'elf',    cls: 'mage' },
    karduk: { name: 'Karduk', race: 'orc',    cls: 'guardian' },
    ira:    { name: 'Ira',    race: 'undead', cls: 'warrior' },
    naela:  { name: 'Naela',  race: 'elf',    cls: 'rogue' },
    urga:   { name: 'Urga',   race: 'orc',    cls: 'archer' },
    torgrim: { name: 'Torgrim', race: 'dwarf', cls: 'warrior' },
    selin:  { name: 'Selin',  race: 'human',  cls: 'mage' },
    nox:    { name: 'Nox',    race: 'undead', cls: 'rogue' },
    liora:  { name: 'Liora',  race: 'elf',    cls: 'cleric' },
  };

  D.progress = {
    // Tecrübe dengesi: bölüm seviyesini geride bırakan yavaşlar, geride kalan hızlanır
    xpGrace: [0.5, 0.03],  // karakter bölüm seviyesini 0,5 + %3 aşana kadar tam tecrübe alır
    xpSlow: 0.2, xpFloor: 0.05, // sonraki her seviye için kayıp ve en az pay
    xpBoost: 0.2, xpTop: 3,   // geride kalana seviye başına ek ve en çok pay
    joinLag: [1, 0.1], // sahaya yeni çıkan, kadronun ölçüsünün (js/core/bench.js) 1 + %10 seviye gerisinden başlar
    maxLevel: 100, maxStars: 5, starBonus: 0.2,
    xpNeed: (lvl) => 59 + 65 * (lvl - 1),
    trainCost: (lvl) => 28 + 88 * lvl,          // altınla bir seviye atlatma
    shardGold: 25, // bütün yıldızlara parça yettiyse artan parçanın altın karşılığı
    starCap: [15, 30, 50, 80, 100], // yıldız sayısına göre çıkılabilecek en yüksek seviye
    starCost: (stars) => ({ shards: [10, 20, 36, 90][stars - 1], gold: [250, 700, 1500, 3000][stars - 1] }), // stars: şu anki yıldız
  };
})();
