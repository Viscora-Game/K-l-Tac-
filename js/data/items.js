// Ekipman tabloları. weight yalnızca miğfer ve zırhta, type yalnızca silahta kullanılır.
(function () {
  const D = globalThis.G.data;
  D.slots = { weapon: 'Silah', helmet: 'Miğfer', armor: 'Zırh', accessory: 'Aksesuar' };
  D.weights = { light: { name: 'Hafif', rank: 1 }, medium: { name: 'Orta', rank: 2 }, heavy: { name: 'Ağır', rank: 3 } };
  D.weaponTypes = { sword: 'Kılıç', axe: 'Balta', mace: 'Gürz', bow: 'Yay', staff: 'Asa', dagger: 'Hançer', spear: 'Mızrak', lute: 'Çalgı' };
  D.rarities = {
    common: { name: 'Sıradan', mult: 1,    color: '#aeb6c2' },
    fine:   { name: 'Seçkin',  mult: 1.45,  color: '#63b7e6' },
    epic:   { name: 'Destansı', mult: 2.1, color: '#d58bea' },
    legend: { name: 'Efsanevi', mult: 3, color: '#ffa640' }, // birleştirmeyle ya da çok nadiren Kral Sandığından
  };
  D.mergeCount = 3; // aynı eşyadan kaç tanesi bir üst nadirliğe dönüşür
  D.itemPower = 1.6; // bütün eşyaların can, saldırı ve savunma katı: gücün üçte birinden çoğu kuşanılandan gelir
  D.itemLevelGrowth = 0.176; // eşya seviyesi başına stat artışı
  D.sellPrice = (item) => Math.round((6 + 6 * (item.lvl || 1)) * D.rarities[item.rarity].mult);
  D.items = {
    sword:  { name: 'Nöbetçi Kılıcı',  slot: 'weapon', type: 'sword',  stats: { atk: 6 } },
    axe:    { name: 'Çentikli Balta',  slot: 'weapon', type: 'axe',    stats: { atk: 7 } },
    mace:   { name: 'Demir Gürz',      slot: 'weapon', type: 'mace',   stats: { atk: 4, def: 3 } },
    bow:    { name: 'Avcı Yayı',       slot: 'weapon', type: 'bow',    stats: { atk: 6 } },
    staff:  { name: 'Köz Asası',       slot: 'weapon', type: 'staff',  stats: { atk: 6 } },
    dagger: { name: 'Gece Hançeri',    slot: 'weapon', type: 'dagger', stats: { atk: 5, crit: 0.04 } },
    spear:  { name: 'Sur Mızrağı',     slot: 'weapon', type: 'spear',  stats: { atk: 6, def: 1 } },
    lute:   { name: 'Yolcu Udu',       slot: 'weapon', type: 'lute',   stats: { atk: 5, hp: 12 } },
    helmL:  { name: 'Keten Başlık',    slot: 'helmet', weight: 'light',  stats: { hp: 14, def: 1 } },
    helmM:  { name: 'Deri Miğfer',     slot: 'helmet', weight: 'medium', stats: { hp: 18, def: 3 } },
    helmH:  { name: 'Çelik Miğfer',    slot: 'helmet', weight: 'heavy',  stats: { hp: 22, def: 6 } },
    armorL: { name: 'Büyülü Cübbe',    slot: 'armor',  weight: 'light',  stats: { hp: 24, def: 2 } },
    armorM: { name: 'Deri Zırh',       slot: 'armor',  weight: 'medium', stats: { hp: 30, def: 5 } },
    armorH: { name: 'Plaka Zırh',      slot: 'armor',  weight: 'heavy',  stats: { hp: 38, def: 9 } },
    ring:   { name: 'Kan Taşı Yüzük',  slot: 'accessory', stats: { atk: 3, crit: 0.03 } },
    amulet: { name: 'Muska',           slot: 'accessory', stats: { hp: 30 } },
    brooch: { name: 'Siper Nişanı',    slot: 'accessory', stats: { hp: 6, def: 4 } },
  };
})();
