// Mağaza ve kamp sandıkları (32×32): kapalı ve açık hâlleri. Yeni teklif: buraya iki çizim, js/data/shop.js'e bir satır.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, GOLD, STEEL, blend } = G.pix, flat = { line: false }, COIN = '#f0b840', SHINE = '#fff0b8', GLOWING = '#ffd24a';
  const dark = (c, k = 0.3) => blend(c, '#17121f', k), light = (c, k = 0.2) => blend(c, '#ffffff', k);
  const coins = (S, list) => { for (const [x, y] of list) { S.put(S.el(x, y, 2.6, 2), COIN); S.dot(Math.round(x), Math.round(y) - 1, SHINE, 1, 1); } };
  const GEM = '#4fc4e0', gem = (S, x, y, r, c) => { S.put(S.poly([[x - r, y - r * 0.3], [x - r * 0.5, y - r], [x + r * 0.5, y - r], [x + r, y - r * 0.3], [x, y + r]]), c); S.dot(Math.floor(x - r * 0.4), Math.floor(y - r * 0.6), '#ffffff', 1, 1); };

  const BANDS = [7, 23]; // iki dikey kuşağın yeri
  // Gövde: tahta aralıkları, kuşaklar, perçinler ve ayaklar
  function body(S, wood, band, top) {
    const P = S.put; P(S.or(S.box(4, 27, 4, 3), S.box(24, 27, 4, 3)), dark(wood, 0.5)); P(S.box(3, top, 26, 28 - top), wood);
    for (let y = top + 4; y < 27; y += 4) P(S.box(4, y, 24, 1), dark(wood, 0.32), flat);
    for (const x of BANDS) { P(S.box(x, top, 2, 28 - top), band, flat); P(S.box(x, top, 1, 28 - top), dark(band, 0.35), flat); S.dot(x + 1, top + 4, light(band, 0.6), 1, 1); S.dot(x + 1, 25, light(band, 0.6), 1, 1); }
    P(S.box(3, 26, 26, 2), dark(wood, 0.3), flat);
  }
  function chest(S, { wood, band, stone }) {
    const P = S.put, lid = S.cut(S.el(16, 15, 13.4, 10.4), S.box(0, 15, 32, 17)); body(S, wood, band, 15);
    P(lid, light(wood, 0.14)); P(S.cut(S.el(16, 15, 11, 7), S.or(S.box(0, 15, 32, 17), S.el(16, 15.6, 10.6, 6))), light(wood, 0.3), flat);
    for (const x of BANDS) { const strip = S.cut(S.box(x, 3, 2, 12), S.cut(S.box(0, 0, 32, 16), lid)); P(strip, band, flat); S.dot(x + 1, 11, light(band, 0.6), 1, 1); }
    P(S.box(3, 13.4, 26, 2.6), band); P(S.poly([[12, 11], [20, 11], [20, 18], [16, 21.4], [12, 18]]), band); gem(S, 16, 15.4, 2.8, stone);
  }
  // Kapak arkaya yatar, içi parlar; fill: ağızdan görünenler
  function opened(S, { wood, band, glow }, fill) {
    const P = S.put; P(S.box(3, 1, 26, 12), dark(wood, 0.45)); P(S.box(5, 3, 22, 9), dark(wood, 0.65), flat); P(S.box(3, 0, 26, 2.4), band); for (const x of BANDS) P(S.box(x, 1, 2, 11), dark(band, 0.3), flat);
    P(S.box(5, 11, 22, 6), glow, flat); P(S.box(8, 12, 16, 3), '#ffffff', flat); if (fill) fill(S);
    body(S, wood, band, 16); P(S.box(3, 15, 26, 2.6), band);
  }
  const KINDS = {
    camp:  { wood: '#8a5230', band: GOLD, stone: '#ffd24a', glow: '#ffe08c' },
    iron:  { wood: '#56606f', band: '#b9c6d4', stone: '#d6e4f2', glow: '#e8edf2' },
    royal: { wood: '#75327c', band: GOLD, stone: '#ff5a6a', glow: '#ffc9f0' },
    soul:  { wood: '#2c5f74', band: '#8fdcd0', stone: '#d8fbff', glow: '#c8fbff' },
    scout: { wood: '#557a38', band: '#d8ab72', stone: '#e6ffb0', glow: '#e6ffb0' },
  };
  Object.assign(KINDS, {
    golden: { wood: '#b5812a', band: '#ffe08c', stone: '#ff8a3c', glow: '#fff0b8' },
    arms:   { wood: '#7e2f2e', band: '#b9c6d4', stone: '#ffb35c', glow: '#ffd0b8' },
    plate:  { wood: '#33507e', band: '#b9c6d4', stone: '#9af0f4', glow: '#cfe4ff' },
    dragon: { wood: '#4a1f2a', band: '#e2662a', stone: '#ffe08c', glow: '#ffb35c' },
  });
  const sword = (S, x, y) => { S.put(S.seg(x, y, x + 5, y - 9, 2.4), STEEL); S.put(S.seg(x - 2, y - 3, x + 4, y, 2), GOLD); };
  // Kesedeki altınlar: gövde, ağız ve üstteki yığın
  function bag(S, cloth, big, open) {
    const P = S.put, r = big ? 12.6 : 9.6, y = 29.4 - r * 0.86, neck = y - r * 0.72;
    if (open) { P(S.el(16, neck, r * 0.72, 3.4), dark(cloth, 0.5)); coins(S, [[12, neck - 1], [19.6, neck - 1.4], [16, neck - 2.4], [14, neck + 0.4], [18.4, neck + 0.6]]); }
    else P(S.poly([[16 - r * 0.36, neck + 1], [16 - r * 0.74, neck - 6], [16 - r * 0.24, neck - 3.6], [16, neck - 6.6], [16 + r * 0.3, neck - 3.6], [16 + r * 0.74, neck - 6], [16 + r * 0.36, neck + 1]]), light(cloth, 0.12));
    P(S.or(S.el(16, y, r, r * 0.86), S.box(16 - r * 0.5, neck, r, 5)), cloth); P(S.box(16 - r * 0.56, neck, r * 1.12, 2.6), GOLD); P(S.el(16, y + 1.4, 4.4, 4.4), COIN); P(S.el(16, y + 1.4, 2.6, 2.6), '#dd9a30', flat); S.dot(15, Math.round(y), SHINE, 1, 3);
  }
  // Enerji: camın içinde parlayan sıvı ve şimşek işareti
  const JUICE = '#ffd24a', bolt = (S, x, y, k, c = '#7a3f16') => S.put(S.poly([[x + k * 0.3, y - k], [x - k * 0.7, y + k * 0.2], [x, y + k * 0.2], [x - k * 0.3, y + k], [x + k * 0.7, y - k * 0.25], [x, y - k * 0.25]]), c, flat);
  function flask(S, x, y, r) {
    const P = S.put; P(S.or(S.el(x, y, r, r), S.box(x - r * 0.34, y - r * 1.7, r * 0.68, r)), '#bfe6ee'); P(S.cut(S.el(x, y, r - 1.4, r - 1.4), S.box(0, 0, 32, y - r * 0.4)), JUICE, flat); P(S.box(x - r * 0.46, y - r * 2, r * 0.92, r * 0.44), '#8a5230');
    S.dot(Math.round(x - r * 0.6), Math.round(y - r * 0.3), '#ffffff', 1, 2);
  }
  const BOX = {
    sip(S) { flask(S, 16, 21, 6.4); bolt(S, 16, 22, 3.6); },
    flask(S) { flask(S, 16, 19, 9.6); bolt(S, 16, 20.4, 5.6); },
    jug(S) { const P = S.put, C = '#4b7f96'; P(S.cut(S.el(24, 14, 5.4, 6), S.el(24, 14, 2.8, 3.4)), dark(C, 0.2)); P(S.or(S.el(15, 19, 10.4, 10), S.box(9.6, 5, 10.8, 10)), C); P(S.box(8, 4, 14, 3), GOLD); P(S.box(10, 3, 10, 2), JUICE, flat); P(S.el(15, 19.6, 7, 6.6), JUICE); bolt(S, 15, 19.6, 5); S.dot(8, 14, light(C, 0.5), 1, 4); },
    barrel(S) {
      const P = S.put, C = '#8a5230'; P(S.or(S.box(5, 5, 22, 24), S.el(16, 17, 13.6, 11)), C); for (const x of [9, 14, 19, 24]) P(S.box(x, 6, 1, 22), dark(C, 0.3), flat); P(S.el(16, 5, 11, 3.4), dark(C, 0.45)); P(S.el(16, 5, 9, 2.2), JUICE, flat);
      P(S.box(3.6, 9, 24.8, 2.4), STEEL); P(S.box(3.6, 24, 24.8, 2.4), STEEL); P(S.el(16, 17.6, 6.4, 6), JUICE); bolt(S, 16, 17.6, 4.8);
    },
    daily(S) {
      const P = S.put, R = '#4fc7a9'; P(S.box(5, 14, 22, 15), '#b98a55'); P(S.box(3, 9, 26, 6), '#d8ab72'); P(S.or(S.box(13.4, 9, 5.2, 6), S.box(14, 14, 4, 15)), R); P(S.box(5, 20, 22, 3), R); P(S.box(14, 14, 4, 15), light(R, 0.14), flat);
      P(S.cut(S.el(10.4, 5.6, 5.6, 3.8), S.el(10.4, 5.8, 2.4, 1.4)), R); P(S.cut(S.el(21.6, 5.6, 5.6, 3.8), S.el(21.6, 5.8, 2.4, 1.4)), R); P(S.el(16, 7.4, 2.8, 2.6), light(R, 0.3));
    },
    'daily-open'(S) {
      const P = S.put, R = '#4fc7a9'; P(S.poly([[1, 8], [25, 1], [27, 6], [3, 13]]), '#d8ab72'); P(S.poly([[11, 5], [16, 3.6], [18, 8.6], [13, 10]]), R); P(S.box(6, 12, 20, 6), SHINE, flat); gem(S, 20.6, 13, 3.4, '#4fc4e0'); coins(S, [[10, 14], [14, 13]]);
      P(S.box(5, 16, 22, 13), '#b98a55'); P(S.or(S.box(14, 16, 4, 13), S.box(5, 21, 22, 3)), R);
    },
    scout(S) { S.put(S.seg(25, 1, 25, 12, 1.8), '#8a5a34'); S.put(S.poly([[24, 1], [13, 1.4], [15.4, 4.4], [13, 7.4], [24, 7.4]]), '#e2553d'); chest(S, KINDS.scout); S.put(S.seg(2, 24, 10, 28.4, 4), '#e2cb98'); S.put(S.seg(4.4, 24, 7, 28, 1.6), '#cf3f3a', flat); },
    'scout-open'(S) { opened(S, KINDS.scout, () => { sword(S, 9, 17); coins(S, [[17, 14.4], [21, 14], [19, 12.6]]); }); },
    iron(S) { chest(S, KINDS.iron); for (const x of [4, 11, 19, 26]) S.dot(x, 24, '#dfe8f1', 2, 2); },
    'iron-open'(S) { opened(S, KINDS.iron, () => { sword(S, 9, 17); sword(S, 19, 17); }); },
    royal(S) { chest(S, KINDS.royal); S.put(S.poly([[9, 7], [8, 0.6], [12, 3.6], [16, 0], [20, 3.6], [24, 0.6], [23, 7]]), GOLD); gem(S, 16, 5, 1.6, '#ff5a6a'); for (const x of [11, 21]) S.dot(x, 5, '#9af0f4', 1, 1);  },
    'royal-open'(S) { opened(S, KINDS.royal, () => { sword(S, 8, 17); gem(S, 18, 12.6, 3.2, '#ff5a6a'); gem(S, 23, 14, 2.4, '#ffa640'); }); },
    soul(S) { for (const [x, y, k] of [[4, 13, 7], [28, 13, 7], [10, 7, 5], [22, 7, 5]]) S.put(S.poly([[x - 2.4, y], [x, y - k - 3], [x + 2.4, y], [x, y + 4]]), '#9af0f4'); chest(S, KINDS.soul); S.put(S.or(S.el(10.6, 22, 1.5, 1.7), S.el(21.4, 22, 1.5, 1.7)), '#d8fbff', flat); },
    'soul-open'(S) { opened(S, KINDS.soul, () => { for (const [x, k] of [[10, 9], [16, 13], [22, 9]]) S.put(S.poly([[x - 2.6, 15], [x, 15 - k], [x + 2.6, 15], [x, 18]]), '#9af0f4'); }); },
    golden(S) { chest(S, KINDS.golden); for (const [x, y] of [[12, 7], [18, 9], [26, 20], [5, 22]]) S.put(S.or(S.box(x - 1, y, 3, 1), S.box(x, y - 1, 1, 3)), '#fffbe6', flat); coins(S, [[3, 29.4], [28.4, 29.2]]); },
    'golden-open'(S) { opened(S, KINDS.golden, () => { sword(S, 8, 17); coins(S, [[15, 14.4], [19, 13.6], [23, 14.4], [17, 12.2], [21, 12]]); }); },
    arms(S) { for (const [x, k] of [[8, -1], [24, 1]]) { S.put(S.seg(16, 14, x + k * 4, 2, 2.6), STEEL); S.put(S.seg(x - 1.4, 5.6 + k * -1.6, x + 2.4, 5.6 + k * 1.6, 1.8), GOLD); } chest(S, KINDS.arms); },
    'arms-open'(S) { opened(S, KINDS.arms, () => { sword(S, 7, 17); sword(S, 14, 17); sword(S, 21, 17); }); },
    plate(S) { chest(S, KINDS.plate); S.put(S.poly([[9.6, 9], [16, 7], [22.4, 9], [21.8, 18], [16, 23.6], [10.2, 18]]), STEEL); S.put(S.or(S.box(15, 10, 2, 11), S.box(11.6, 13.4, 8.8, 2)), '#5b9ad8', flat); },
    'plate-open'(S) { opened(S, KINDS.plate, () => { S.put(S.cut(S.el(11, 13, 4.6, 5.4), S.box(8.4, 12.4, 5, 2)), STEEL); S.put(S.poly([[17, 8], [21, 6.6], [25, 8], [24.4, 13], [21, 17], [17.6, 13]]), STEEL); S.put(S.box(20.4, 8.4, 1.4, 6.4), '#5b9ad8', flat); }); },
    dragon(S) { for (const k of [-1, 1]) S.put(S.poly([[16 + k * 8, 9], [16 + k * 14.6, 0.6], [16 + k * 13, 11]]), '#e2cb98'); chest(S, KINDS.dragon); for (const x of [9.6, 22.4]) { S.put(S.el(x, 9.6, 2.4, 1.7), GLOWING); S.put(S.box(x - 0.5, 8.2, 1, 3), '#2a1018', flat); } for (let x = 5; x < 28; x += 4) if (Math.abs(x - 15.5) > 4) S.put(S.poly([[x, 16], [x + 3, 16], [x + 1.5, 20]]), '#fff0d8', flat); },
    'dragon-open'(S) { opened(S, KINDS.dragon, () => { for (const [x, k] of [[8, 7], [13, 11], [19, 10], [24, 7]]) S.put(S.poly([[x - 2.6, 15], [x, 15 - k], [x + 2.6, 15]]), '#ff9a3a'); sword(S, 12, 17); gem(S, 21, 13, 2.8, '#ffe08c'); }); for (let x = 5; x < 28; x += 4) S.put(S.poly([[x, 18], [x + 3, 18], [x + 1.5, 21.6]]), '#fff0d8', flat); },
    camp(S) { chest(S, KINDS.camp); },
    'camp-open'(S) { opened(S, KINDS.camp, () => coins(S, [[9, 14.6], [14, 14], [19, 14.6], [23, 14], [16.4, 12.4], [11.6, 12.8]])); },
    purse(S) { bag(S, '#a8693c', false); },
    'purse-open'(S) { bag(S, '#a8693c', false, true); },
    sack(S) { bag(S, '#8a5a78', true); coins(S, [[4, 28.4], [28, 28.6]]); },
    'sack-open'(S) { bag(S, '#8a5a78', true, true); coins(S, [[4, 28.4], [28, 28.6]]); },
    hoard(S) { opened(S, KINDS.royal, () => { S.put(S.el(16, 15, 11, 7.4), COIN); coins(S, [[8, 14], [12, 11.4], [16.4, 9.4], [20.6, 11.6], [24, 14], [14.4, 14.2], [18.8, 14.4]]); gem(S, 21.4, 9, 2.4, '#4fc4e0'); }); coins(S, [[3, 29.4], [29, 29]]); },
    'hoard-open'(S) { BOX.hoard(S); },
    pouch(S) { bag(S, '#3f6f9c', false); S.put(S.el(16, 22.4, 5, 5), '#3f6f9c', flat); gem(S, 16, 22, 4.6, GEM); gem(S, 4.6, 27.4, 2.6, GEM); },
    casket(S) { opened(S, KINDS.plate, () => { for (const [x, y, r] of [[9, 13, 3], [23, 13, 3], [16, 11.6, 4.4], [12.4, 14.6, 2.6], [20, 14.6, 2.6]]) gem(S, x, y, r, GEM); }); },
    vault(S) { opened(S, KINDS.golden, () => { for (const [x, y, r] of [[7.6, 13, 3], [24.4, 13, 3], [11.6, 9.4, 3.4], [20.6, 9.4, 3.4], [16, 6, 4], [16, 13, 4]]) gem(S, x, y, r, GEM); }); gem(S, 4, 28, 2.8, GEM); gem(S, 28, 28, 2.8, GEM); },
    noads(S) { const P = S.put; P(S.or(S.box(11, 25, 10, 3), S.box(14, 22, 4, 5)), '#56606f'); P(S.box(2, 4, 28, 20), '#8a93a3'); P(S.box(4, 6, 24, 16), '#241c30', flat); P(S.poly([[12, 9], [21, 14], [12, 19]]), '#e8edf2', flat); P(S.seg(5, 26, 27, 2, 3.4), '#e2553d'); },
  };
  (G.uiArt = G.uiArt || {}).box = (name) => { const S = pad(32); BOX[name](S); return S.finish(); };
})();
