// Bölümler: dizilim, seviye ve ödül D.biomes listesinden üretilir, STORY ile tek tek ezilebilir.
(function () {
  const G = globalThis.G, D = G.data;
  D.perBiome = 10;
  D.xpRate = 0.85; // bütün tecrübe kazançlarının katı: nöbet ve kamp da bölümün tecrübesinden pay alır

  // Belirli bölümlere bağlı hikâye ve elle verilmiş ayarlar (0'dan başlayan bölüm numarası)
  const STORY = {
    0:  { enemies: [['goblin', 0, 1], ['goblin', 0, 2]], first: { item: ['sword', 'common'], shards: 3 } },
    1:  { enemies: [['goblin', 0, 1], ['gobArcher', 2, 2]], first: { item: ['bow', 'common'], shards: 3 }, outro: 'ilyraJoins', recruit: 'ilyra' },
    4:  { outro: 'girlSeen' }, 44: { outro: 'campStories' }, 74: { outro: 'nightVisit' }, 94: { outro: 'eveForge' }, 114: { outro: 'roseGirl' }, 134: { outro: 'marenName' }, 154: { outro: 'mirrorGirl' }, 174: { outro: 'gateWhy' }, 194: { outro: 'lastCamp' },
    7:  { enemies: [['crow', 0, 1], ['crow', 0, 2], ['ashBat', 1, 3], ['gobArcher', 2, 0]] }, // Leş Kargaları
    9:  { intro: 'ogreIntro', outro: 'eddaJoins', recruit: 'edda' },
    19: { intro: 'broodIntro', outro: 'broodEnd' },
    171: { enemies: [['sunScorpion', 0, 0], ['sunGuard', 0, 1], ['sunScorpion', 0, 2], ['sunGuard', 0, 3], ['sunPriest', 1, 2], ['sunPriest', 2, 0]] },
    14: { outro: 'naelaJoins', recruit: 'naela' },
    24: { outro: 'gorrakJoins', recruit: 'gorrak' },
    29: { intro: 'bogIntro', outro: 'bogEnd' },
    34: { outro: 'urgaJoins', recruit: 'urga' },
    39: { intro: 'bossIntro', outro: 'vesperJoins', recruit: 'vesper' },
    49: { intro: 'sandIntro', outro: 'zahirJoins', recruit: 'zahir' }, 59: { intro: 'frostIntro', outro: 'sigrunJoins', recruit: 'sigrun' },
    69: { intro: 'sporeIntro', outro: 'mirelJoins', recruit: 'mirel' }, 79: { intro: 'fireIntro', outro: 'kardukJoins', recruit: 'karduk' }, 89: { intro: 'voidIntro', outro: 'iraJoins', recruit: 'ira' },
    99: { intro: 'smithIntro', outro: 'ending' },
    108: { outro: 'torgrimJoins', recruit: 'torgrim' }, 128: { outro: 'selinJoins', recruit: 'selin' }, 148: { outro: 'noxJoins', recruit: 'nox' }, 168: { outro: 'lioraJoins', recruit: 'liora' },
    54: { outro: 'borraJoins', recruit: 'borra' }, 64: { outro: 'pipaJoins', recruit: 'pipa' }, 84: { outro: 'azraJoins', recruit: 'azra' }, 118: { outro: 'tilyaJoins', recruit: 'tilya' },
    138: { outro: 'korvanJoins', recruit: 'korvan' }, 158: { outro: 'ulfaJoins', recruit: 'ulfa' }, 178: { outro: 'cemreJoins', recruit: 'cemre' },
    109: { intro: 'tideIntro', outro: 'tideEnd' }, 119: { intro: 'roseIntro', outro: 'roseEnd' }, 129: { intro: 'clockIntro', outro: 'clockEnd' }, 139: { intro: 'stormIntro', outro: 'stormEnd' }, 149: { intro: 'hydraIntro', outro: 'hydraEnd' },
    159: { intro: 'mirrorIntro', outro: 'mirrorEnd' }, 169: { intro: 'batIntro', outro: 'batEnd' }, 179: { intro: 'sunIntro', outro: 'sunEnd' }, 189: { intro: 'mimicIntro', outro: 'mimicEnd' }, 199: { intro: 'ashIntro', outro: 'ashEnding' },
  };

  // Tohumlu üretim: aynı bölüm her zaman aynı düşmanları ve ödülü verir
  const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const choose = (list, i, k) => list[Math.floor(rnd(i, k) * list.length)];
  const LANES = [[1], [1, 2], [0, 1, 3], [0, 1, 2, 3]];
  function formation(b, i, kind) {
    const k = i % D.perBiome, out = [], used = new Set();
    const add = (id, depth, lane) => { if (!used.has(depth + '-' + lane)) { used.add(depth + '-' + lane); out.push([id, depth, lane]); } };
    const total = Math.min(7, 3 + Math.floor(i / 14) + Math.floor(k / 4));
    if (kind === 'boss') { add(b.boss, 0, 1); add(b.front[0], 0, 3); add(b.back[0], 2, 2); if (i > 25) add(b.back[b.back.length - 1], 2, 0); return out; }
    const backs = Math.max(1, Math.round(total * 0.4)), fronts = total - backs;
    LANES[Math.min(3, fronts - 1)].forEach((lane, n) => add(b.front[Math.floor(n + rnd(i, 3) * 2) % b.front.length], 0, lane));
    const first = Math.floor(rnd(i, 9) * 4);
    for (let n = 0; n < backs; n++) add(choose(b.back, i, 20 + n), 1 + (n % 2), (first + n * 2 + (n > 1 ? 1 : 0)) % 4);
    return out;
  }
  const LOOT = ['helmM', 'axe', 'armorH', 'mace', 'spear', 'helmH', 'amulet', 'staff', 'lute', 'armorM', 'dagger', 'ring', 'bow', 'helmL', 'sword', 'armorL'];
  const lootOf = (i) => { const base = LOOT[i % LOOT.length]; return base === 'amulet' && Math.floor(i / LOOT.length) % 2 ? 'brooch' : base; }; // muska ile nişan sırayla gelir
  function makeStage(b, bi, k) {
    const i = bi * D.perBiome + k, kind = k === D.perBiome - 1 ? 'boss' : k === 4 ? 'elite' : 'normal', own = D.stageLevel(i), level = own + (kind === 'elite' ? 1 : 0), gold = (l) => 47 + l * 23.5, xp = (l) => (32 + 34 * (l - 1)) * D.xpRate;
    const rarity = kind === 'boss' ? 'epic' : kind === 'elite' || rnd(i, 5) < 0.3 ? 'fine' : 'common', bonus = kind === 'boss' ? 2.2 : kind === 'elite' ? 1.5 : 1;
    return { name: b.names[k], kind, biome: bi, theme: b.theme, level, gold: Math.round(gold(level) * bonus), xp: Math.round(xp(level) * bonus), base: { gold: Math.round(gold(own)), xp: Math.round(xp(own)) }, // base: boss ve zorlu bölüm katı olmadan; mağaza, kamp ve nöbet buna bakar
      enemies: formation(b, i, kind), first: { item: [lootOf(i), rarity], shards: Math.round((kind === 'boss' ? 12 : kind === 'elite' ? 5 : 3) * (bi < 4 ? 1 : 1.6)) }, ...(bi && !k ? { intro: 'arrive' + bi } : {}), ...STORY[i] };
  }
  D.stages = D.biomes.flatMap((b, bi) => b.names.map((_, k) => makeStage(b, bi, k)));

  // shards: beş bölgede bir artar (1-4)
  D.repeatDrop = { itemChance: 0.35, shardChance: 0.35, shards: (biome) => 1 + Math.floor(biome / 5), goldMult: 0.6 };
  D.setback = { after: 2, xp: 2 }; // sıradaki bölümde bu kadar yenilgiden sonra ipucu çıkar, bölüm güçlüyse bir kez tecrübe bu katla gelir
  D.timeLimit = 240; // sn; süre dolarsa yenilgi sayılır
})();
