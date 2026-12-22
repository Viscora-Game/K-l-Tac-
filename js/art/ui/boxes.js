// Mağaza sandıkları (20×20). Yeni teklif: buraya bir çizim, js/data/shop.js'e bir satır.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, GOLD, STEEL, blend } = G.pix, flat = { line: false };
  // Gövde, kapak, kuşaklar ve kilit: ortak sandık
  function chest(S, wood, band, gem) {
    const P = S.put; P(S.box(2, 9, 16, 9), wood); P(S.cut(S.el(10, 9, 8, 6), S.box(0, 9, 20, 11)), blend(wood, '#ffffff', 0.16)); P(S.box(2, 8.4, 16, 1.6), band, flat);
    for (const x of [4, 14]) P(S.box(x, 4.4, 2, 13), band, flat); P(S.el(10, 10, 2.4, 2.6), gem); S.dot(9, 9, '#ffffff', 1, 1);
  }
  // Açık hâli: kapak arkaya yatar, içi parlar
  function opened(S, wood, band, glow) {
    const P = S.put; P(S.box(2, 1, 16, 7), blend(wood, '#17121f', 0.45)); P(S.box(2, 0.6, 16, 1.6), band, flat); for (const x of [4, 14]) P(S.box(x, 1, 2, 6), band, flat);
    P(S.box(3, 6.4, 14, 4), glow, flat); P(S.box(5, 7, 10, 2), '#ffffff', flat); P(S.box(2, 10, 16, 8), wood); P(S.box(2, 9.4, 16, 1.6), band, flat); for (const x of [4, 14]) P(S.box(x, 10, 2, 7.4), band, flat);
  }
  const BOX = {
    daily(S) { const P = S.put; P(S.box(3, 8, 14, 10), '#b98a55'); P(S.box(2, 6, 16, 3), '#d8ab72'); P(S.box(9, 6, 2, 12), '#4fc7a9', flat); P(S.or(S.el(7, 4, 2.6, 2), S.el(13, 4, 2.6, 2)), '#4fc7a9'); P(S.el(10, 5, 1.4, 1.4), '#9af0d4', flat); },
    'daily-open'(S) { const P = S.put; P(S.poly([[1, 4], [15, 0], [16, 3], [2, 7]]), '#d8ab72'); P(S.poly([[7, 2.2], [9, 1.6], [10, 4.6], [8, 5.2]]), '#4fc7a9', flat); P(S.box(4, 7, 12, 3), '#fff0b8', flat); P(S.box(3, 9, 14, 9), '#b98a55'); P(S.box(9, 9, 2, 9), '#4fc7a9', flat); },
    camp(S) { chest(S, '#8a5a34', GOLD, '#ffd24a'); },
    'camp-open'(S) { opened(S, '#8a5a34', GOLD, '#ffe08c'); },
    'iron-open'(S) { opened(S, '#6f6257', STEEL, '#e8edf2'); },
    'royal-open'(S) { opened(S, '#6a2f6e', GOLD, '#ffc9f0'); },
    'soul-open'(S) { opened(S, '#2f5f68', '#9af0d4', '#d8fbff'); },
    'scout-open'(S) { opened(S, '#4d6b3a', '#d8ab72', '#e6ffb0'); },
    'purse-open'(S) { const P = S.put; P(S.el(10, 12.6, 7.4, 6), '#a8693c'); P(S.el(10, 7.4, 6, 2.6), '#5a3520'); for (const [x, y] of [[7, 6], [12.6, 6], [10, 5]]) P(S.el(x, y, 2.4, 2), '#f0b840'); P(S.box(4.4, 8.6, 11.2, 1.8), GOLD, flat); },
    iron(S) { chest(S, '#6f6257', STEEL, '#e8edf2'); },
    scout(S) { chest(S, '#4d6b3a', '#d8ab72', '#e6ffb0'); const P = S.put; P(S.box(15.4, 0.6, 1, 6), '#8a5a34', flat); P(S.poly([[10, 0.6], [15.6, 0.6], [15.6, 4], [10, 4], [11.4, 2.3]]), '#e2553d', flat); },
    royal(S) { chest(S, '#6a2f6e', GOLD, '#ff5a6a'); S.put(S.poly([[6, 3.4], [6, 0.6], [8.4, 2], [10, 0], [11.6, 2], [14, 0.6], [14, 3.4]]), GOLD); },
    soul(S) { chest(S, '#2f5f68', '#9af0d4', '#d8fbff'); for (const [x, y] of [[3, 3], [16, 2], [10, 1]]) S.dot(x, y, '#9af0d4', 1, 2); },
    purse(S) { const P = S.put; P(S.el(10, 12.6, 7, 6), '#a8693c'); P(S.poly([[6, 7], [4.4, 2.6], [8, 4], [10, 2], [12, 4], [15.6, 2.6], [14, 7]]), '#c98a55'); P(S.box(6, 6.4, 8, 1.8), GOLD, flat); P(S.el(10, 13, 2.8, 2.8), '#f0b840'); S.dot(9, 12, '#fff0b8', 1, 2); },
  };
  (G.uiArt = G.uiArt || {}).box = (name) => { const S = pad(20); BOX[name](S); return S.finish(); };
})();
