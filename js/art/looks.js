// Görünüm kataloğu: düşman türü → çizim ve renkler, poz listesi.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { humanoid, ARM, PERSONS } = G.pix;
  const { ogre, slime, wolf, spider, golem, shroom, eye, wyrm, bat, scorpion, wraith, treant, crab, mimic, serpent, spirit } = G.creatures;
  const tag = (body, f) => Object.assign(f, { body }); // body: gövde tipi, ölüm hareketini seçer (motion/death.js)
  const human = (race, cls, arm, o) => tag(race, (p) => humanoid(race, cls, arm, p, { foe: true, ...o })), of = (f, ...a) => tag(f.name, (p) => f(p === 'passB' ? 'pass' : p, ...a));
  const KINDS = {
    goblin: human('goblin', 'rags', 'dagger'), gobArcher: human('goblin', 'rags', 'bow'),
    wolf: of(wolf, ['#8b8797', '#565268', '#ffd34d']), spider: of(spider, ['#4c4460', '#6b5f80', '#c94f5a', '#ff7a5a']),
    slime: of(slime, ['#48b39c', '#8fd8bd', '#2d7f74', '#c9f6e2']), toxSlime: of(slime, ['#8aa83c', '#d3dd86', '#566d28', '#eef7b8']),
    skeleton: human('bone', 'bare', 'sword', { kind: 'skeleton' }), skelArcher: human('bone', 'bare', 'bow', { kind: 'skelArcher' }), cultist: human('human', 'cult', 'staff'),
    raider: human('human', 'rogue', 'sword', { pal: ['#c98f4e', '#7c4a35', '#a63d38'], skin: '#c98d62' }), sandArcher: human('human', 'archer', 'bow', { pal: ['#d8b06a', '#7c4a35', '#4fa3a0'], skin: '#c98d62' }),
    iceWolf: of(wolf, ['#d5e2ee', '#8fa9c6', '#5fd4ff']), frostMage: human('human', 'cult', 'staff', { pal: ['#4f78a8', '#2f4a78', '#a8ecff'], orb: '#7fdcff' }),
    shroom: of(shroom, ['#a8456e', '#f3cfe0', '#e2d3bd']), sporeling: of(shroom, ['#3f8fa0', '#b8f4e6', '#d2d8c8'], { small: true }),
    imp: human('goblin', 'rags', 'staff', { skin: '#cf4d38', pal: ['#4a2a36', '#33202c', '#ffb04a'], orb: '#ff8a2a' }), lavaGolem: of(golem, ['#5d4a55', '#40323f', '#ffb04a']),
    voidEye: of(eye, ['#e9e2f4', '#a45be0', '#4d3a78']), crystal: of(golem, ['#7a6fc0', '#544a90', '#a8f0ff']),
    crownGuard: human('undead', 'guardian', 'sword', { pal: ['#5a4a5e', '#8e2c40', '#e69a3e'] }),
    ogre: of(ogre), broodQueen: of(spider, ['#5a2f52', '#86486e', '#ffb0c8', '#ffd34d'], true), bogMother: of(slime, ['#5f7f3a', '#cfd890', '#38502a', '#e3f0a8'], true),
    boneKing: human('bone', 'king', 'sword'), sandLord: of(golem, ['#d0a05c', '#99683c', '#5fe0d0'], true), frostWyrm: of(wyrm, ['#6fa8d0', '#dff2fb', '#4b74a8', '#c8f8ff']),
    sporeKing: of(shroom, ['#6d4aa0', '#9af0d8', '#d9c9b4'], { king: true }), fireWyrm: of(wyrm, ['#a83a35', '#f0b05c', '#6d2434', '#ffd34d']), voidLord: of(eye, ['#f0e4f4', '#e0487e', '#3a2a5e'], true),
    crownSmith: human('bone', 'king', 'mace', { pal: ['#3f3440', '#7a2c2a', '#f08a3c'], kind: 'smith' }),
    // İlk on bölgenin ek düşmanları
    gobBrute: human('goblin', 'warrior', 'axe', { pal: ['#6d5a48', '#8e3b34', '#c9a262'] }), ashBat: of(bat, ['#5a4e5e', '#8a4a44', '#ffb04a']), treant: of(treant, ['#7a5a3c', '#50392c', '#4f8a4a', '#ffd34d']),
    bogSnake: of(serpent, ['#5f8a4a', '#d3dd86', '#ffd34d']), wraith: of(wraith, ['#4a5a7c', '#2f3a58', '#8fe0d0']), boneSpear: human('bone', 'warrior', 'spear', { pal: ['#5d5a6c', '#6a2f3a', '#a08a5c'] }),
    scorpion: of(scorpion, ['#c98f4e', '#7c4a35', '#5fe0d0']), iceSpirit: of(spirit, ['#4b74a8', '#8fd0f0', '#ffffff']), beetle: of(crab, ['#4a6a8a', '#2f3f5e', '#9af0d8']),
    fireSpirit: of(spirit, ['#c2402e', '#ff9a3a', '#ffe9a0']), voidWraith: of(wraith, ['#5a3f9a', '#38246a', '#e6a8ff']), mimic: of(mimic, ['#8a5432', '#5a3524', '#ffb04a']),
    // İkinci yüz bölüm
    crabling: of(crab, ['#c9584a', '#7d2f38', '#ffd9a0']), tideSpirit: of(spirit, ['#2f6f9a', '#5fd0d8', '#e6ffff']), siren: human('elf', 'mage', 'staff', { pal: ['#3f8f9a', '#2f5f7c', '#c8f8ff'], skin: '#a8d8d0', hair: '#2f7f8a', orb: '#7fe8ff', hat: false }), tideKing: of(crab, ['#3f7fa0', '#2a4668', '#ffb0a0'], true),
    thornling: of(treant, ['#8a4a5c', '#5a2f44', '#d8587c', '#ffe08c']), petalMage: human('elf', 'cult', 'staff', { pal: ['#a8456e', '#6a2f5a', '#ffd0e0'], orb: '#ff9ac0' }), bramble: of(serpent, ['#a03f5c', '#f3cfe0', '#ffe08c']), roseQueen: of(treant, ['#7a3f54', '#4a2438', '#e8486c', '#ffe9a0'], true),
    gearGuard: of(golem, ['#a8763c', '#6a4630', '#7fe8ff']), clockArcher: human('undead', 'archer', 'bow', { pal: ['#8a6a4a', '#4f5a6c', '#e8b04a'], skin: '#b8c0c8', hat: true }), brassMite: of(crab, ['#c08a44', '#6a4a34', '#7fe8ff']), clockLord: of(golem, ['#c89a50', '#7a5434', '#ffe08c'], true),
    stormHawk: of(bat, ['#4f5a8a', '#8fa0d0', '#ffe66a']), stormSpirit: of(spirit, ['#5a4fb0', '#a8a0ff', '#fff6a0']), skyLancer: human('human', 'warrior', 'spear', { pal: ['#7c8ac0', '#3f4a8a', '#ffe08c'] }), stormLord: of(spirit, ['#3f3a90', '#8f8aff', '#fff27a'], true),
    sailor: human('undead', 'rogue', 'sword', { pal: ['#5a7a8c', '#7a3f3a', '#d8c08a'], skin: '#a8c4b4' }), drowned: human('undead', 'warrior', 'axe', { pal: ['#4a6a6c', '#3a4a58', '#8fb0a0'], skin: '#8fb8a8' }), bogWitch: human('goblin', 'mage', 'staff', { pal: ['#4a5a3a', '#6a4a7a', '#c0e08a'], skin: '#7fa870', orb: '#c0f06a' }), leech: of(serpent, ['#6a3f5a', '#c08aa0', '#ff8a7a']), hydra: of(serpent, ['#3f7a6a', '#cfe8a8', '#ff6a5a'], 3),
    mirrorKnight: human('undead', 'guardian', 'sword', { pal: ['#c8d6e8', '#6a7ab0', '#ffffff'], skin: '#dfe8f4' }), mirrorMage: human('human', 'cult', 'staff', { pal: ['#b8c4e0', '#7a88b8', '#ffffff'], orb: '#ffffff' }), glassSpider: of(spider, ['#8fb0d0', '#dff2fb', '#ffffff', '#ff8ac0']), mirrorQueen: of(wraith, ['#a8b8dc', '#6a78b0', '#ff9ae0'], true),
    ghoul: human('goblin', 'bare', 'dagger', { skin: '#a8a0b0' }), bloodBat: of(bat, ['#4a2434', '#a83a44', '#ffe08c']), bloodMage: human('undead', 'cult', 'staff', { pal: ['#7a1f34', '#40142a', '#ff9a8a'], orb: '#ff4a5a' }), batLord: of(bat, ['#3a1f34', '#8a2438', '#ffd34d'], true),
    sunGuard: human('human', 'guardian', 'mace', { pal: ['#e8c878', '#b8503a', '#fff0b8'], skin: '#b97c50' }), sunPriest: human('human', 'cleric', 'staff', { pal: ['#f4e4b8', '#d8803a', '#ffe08c'], skin: '#b97c50', orb: '#ffe066' }), sunScorpion: of(scorpion, ['#e0a84a', '#a04a34', '#fff0a0']), scorpKing: of(scorpion, ['#d88a3a', '#7a2f34', '#7ff0e0'], true),
    goldMimic: of(mimic, ['#a83a44', '#5f2434', '#ffe066']), coinGolem: of(golem, ['#e0b04a', '#a0702c', '#fff6b8']), thief: human('elf', 'rogue', 'dagger', { pal: ['#4f4a6c', '#2f2a44', '#e0b04a'], hair: '#d0c0a0' }), mimicKing: of(mimic, ['#7a3f9a', '#432460', '#8ff0ff'], true),
    ashKnight: human('undead', 'warrior', 'sword', { pal: ['#4a4450', '#2c2834', '#ff7a3c'], skin: '#6a6470' }), ashSeer: of(wraith, ['#4a4450', '#2c2834', '#ff8a4a']), cinderWolf: of(wolf, ['#5a4a50', '#2c2430', '#ff7a3c']), ashKing: human('bone', 'king', 'axe', { pal: ['#2c2834', '#a02f2c', '#ffb04a'], skin: '#8a8088' }),
  };
  // enemies-3.js: ek düşmanlar ve ruh kurdu
  Object.assign(KINDS, {
    spiritWolf: of(wolf, ['#8fe0e0', '#4a86a8', '#ffffff']),
    wildFae: human('fae', 'rogue', 'dagger', { pal: ['#5a8a4a', '#3a5a34', '#c8d86a'], wing: ['#5a7a34', '#d2e08a', '#fff6c0'] }), sandShaman: human('human', 'shaman', 'staff', { pal: ['#c9975a', '#8a3f36', '#5fe0d0'], skin: '#b97c50', hair: '#3a2a26', orb: '#5fe0d0' }),
    frostBrute: of(golem, ['#a8d0e8', '#6a92b8', '#ffffff']), capShaman: human('goblin', 'shaman', 'staff', { pal: ['#a8456e', '#5a3a5c', '#9af0d8'], skin: '#d2d8c8', orb: '#9af0d8' }),
    drakeling: human('drake', 'guardian', 'mace', { pal: ['#5d4a55', '#7a2f28', '#ffb04a'], skin: '#d0603a' }), voidLancer: human('undead', 'lancer', 'spear', { pal: ['#5a4a90', '#38246a', '#e6a8ff'], skin: '#b8b0d8', hair: '#e9e2f4' }),
    rosePiper: human('fae', 'bard', 'lute', { wing: ['#7a2440', '#e07a94', '#ffd0e0'], eye: '#c03a5c', pal: ['#a03f5c', '#4a2438', '#ffd0e0'], hair: '#ffb0c8' }), springMage: human('human', 'cult', 'staff', { pal: ['#a8763c', '#5a4634', '#7fe8ff'], orb: '#7fe8ff' }),
    mirrorArcher: human('elf', 'archer', 'bow', { pal: ['#b8c4e0', '#6a7ab0', '#ffffff'], skin: '#dfe8f4' }), moonWolf: human('wolfkin', 'warrior', 'axe', { pal: ['#6a2a3c', '#3a1828', '#ffd34d'], skin: '#5f5670', hat: false }),
    sunSinger: human('human', 'bard', 'lute', { pal: ['#e8c878', '#b8503a', '#fff0b8'], skin: '#b97c50' }), usurer: human('dwarf', 'mage', 'staff', { pal: ['#5a3f7a', '#3a2850', '#ffe066'], orb: '#ffe066' }),
    emberLancer: human('drake', 'lancer', 'spear', { pal: ['#4a4450', '#8e2c30', '#ff8a4a'], skin: '#6a5058' }),
  });
  // enemies-4.js: her biri kendi gövdesiyle çizilen düşmanlar
  const { crow, boar, toad, skull, worm, mammoth, snail, tortoise, jelly, armor } = G.creatures;
  Object.assign(KINDS, {
    crow: of(crow, ['#4d4658', '#332d42', '#c4807a', '#ffb04a']), boar: of(boar, ['#7a5648', '#42303a', '#5f9a4c', '#ffd34d']),
    toad: of(toad, ['#7c9a3e', '#e2dc9a', '#c08a4a', '#ffb83a']), skull: of(skull, ['#e2dac0', '#1f8f9a', '#8ff0d0', '#5ff0d8']),
    worm: of(worm, ['#c47a5a', '#8e4a48', '#dcb06a', '#d8687a']), mammoth: of(mammoth, ['#b5835c', '#6b444a', '#a8e6ff', '#7fe0ff']),
    snail: of(snail, ['#c9a8c8', '#6a4a9a', '#b07ad0', '#4fd8c8']), tortoise: of(tortoise, ['#a8604a', '#5a4a58', '#ff7a2c', '#ffe08c']),
    jelly: of(jelly, ['#6a58c8', '#3c2f80', '#ffe9a0', '#ffffff']), armor: of(armor, ['#8f8aa6', '#575069', '#f0702c', '#ffe08c']),
  });
  // Kül Kulesi'nin düşmanları kendi tuvallerinde çizilir (js/art/tower/)
  for (const kind in G.towerFoes) { const { draw, body, size } = G.towerFoes[kind]; KINDS[kind] = Object.assign((p) => G.pix.pad.giant(() => draw(p === 'passB' ? 'pass' : p), { size }), { body, giant: size }); }
  // Boss'lar büyük tuvalde çizilir; js/art/bosses/ içindeki süsler tabana eklenir
  for (const kind in G.regalia) { const f = KINDS[kind], deco = G.regalia[kind]; KINDS[kind] = Object.assign((p) => G.pix.pad.giant(() => (deco.draw ? deco.draw(p === 'passB' ? 'pass' : p) : f(p)), { back: deco.back && ((S) => deco.back(S, p)), front: deco.front && ((S) => deco.front(S, p)) }), { body: deco.body || f.body, giant: 120 }); }
  const POSES = ['idle0', 'idle1', 'walk0', 'pass', 'walk1', 'passB', 'windup', 'attack', 'recover', 'cast', 'hurt'];
  const character = (look, pose = 'idle0') => (look.kind ? KINDS[look.kind](pose) : humanoid(look.race, look.cls, (PERSONS[look.id] || {}).arm || ARM[look.cls], pose, { alt: look.alt, ...PERSONS[look.id] }));
  const unit = (look) => ((look.kind && KINDS[look.kind].giant) || 48); // kare boyu: kule düşmanları 72, bosslar 120
  G.art = { character, unit, POSES, KINDS: Object.keys(KINDS), BODY: Object.fromEntries(Object.entries(KINDS).map(([k, f]) => [k, f.body])), pad: G.pix.pad };
})();
