// Eşya simgeleri.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, STEEL, GOLD, weapon } = G.pix;
  // Eşya ikonları: key = D.items anahtarı
  function item(key) {
    const S = pad(24), P = S.put;
    const diag = { sword: [6, 18], axe: [7.5, 16.5], mace: [6, 18], staff: [7.6, 16.4], dagger: [7.5, 16.5], spear: [8.4, 15.6], lute: [13.4, 10.6] }[key];
    if (diag) weapon(S, key, ...diag, -45, { long: 0.9, tail: 7 });
    if (key === 'bow') weapon(S, 'bow', 13, 11, -45, { size: 0.8 });
    if (key === 'helmL') { P(S.or(S.el(12, 12, 7.6, 7.6), S.poly([[4.4, 12], [19.6, 12], [21, 21], [15, 19], [9, 19], [3, 21]])), '#b79bd8'); P(S.el(13, 14.4, 4.4, 5), '#3b2b52', { flat: true }); P(S.seg(6, 9, 18, 9, 1.8), GOLD); }
    if (key === 'helmM') { P(S.or(S.cut(S.el(12, 12.6, 8.6, 9), S.box(0, 13, 24, 12)), S.box(3.6, 12, 4.4, 8), S.box(16, 12, 4.4, 8)), '#a8693c'); P(S.box(11, 3.6, 2, 9), '#6e4226'); P(S.seg(4, 12.6, 20, 12.6, 2.6), '#7f4d2c'); for (const x of [6, 11, 17]) S.dot(x, 12, '#e9c878'); }
    if (key === 'helmH') { P(S.poly([[10, 5], [7, 1], [17, 1], [15, 5]]), '#c0453f'); P(S.or(S.el(12, 11, 8.2, 8), S.poly([[4, 11], [20, 11], [18, 21], [12, 23], [6, 21]])), STEEL); P(S.box(5, 11, 14, 2.4), '#241c2c', { flat: true }); P(S.box(11.2, 4, 1.8, 18), GOLD); for (const [x, y] of [[8, 17], [8, 19], [15, 17], [15, 19]]) S.dot(x, y, '#4a5568'); }
    if (key.startsWith('armor')) {
      const c = { armorL: '#6a5fc4', armorM: '#a8693c', armorH: STEEL }[key], wide = key === 'armorL' ? 3 : 0;
      P(S.poly([[7, 3], [17, 3], [18, 9], [17, 16], [17 + wide, 22], [7 - wide, 22], [7, 16], [6, 9]]), c); P(S.or(S.poly([[7, 3], [2, 6], [1.6, 12], [6, 12], [7, 8]]), S.poly([[17, 3], [22, 6], [22.4, 12], [18, 12], [17, 8]])), key === 'armorH' ? GOLD : c);
      P(S.poly([[9, 2.6], [15, 2.6], [12, 7]]), '#3a2a34'); P(S.seg(7, 15.6, 17, 15.6, 2), key === 'armorM' ? '#5d3a22' : GOLD);
      if (key === 'armorL') P(S.box(11, 17, 2, 5), GOLD, { line: false });
      if (key === 'armorH') P(S.box(11, 7, 2, 8), '#7788a0', { flat: true, line: false });
      if (key === 'armorM') for (const y of [8, 10, 12]) S.dot(10, y, '#e9c878', 4, 1);
    }
    if (key === 'ring') { P(S.cut(S.el(12, 15, 7, 7), S.el(12, 15, 4.2, 4.2)), GOLD); P(S.poly([[8, 6], [10, 3], [14, 3], [16, 6], [12, 11]]), '#d83f50'); S.dot(12, 4, '#ffc4c0', 2, 1); }
    if (key === 'amulet') { P(S.or(S.seg(5, 2, 11, 12, 1.6), S.seg(19, 2, 13, 12, 1.6)), GOLD); P(S.el(12, 16, 5.8, 5.8), GOLD); P(S.el(12, 16, 3.6, 3.6), '#41b59c'); S.dot(13, 14, '#d7fff0', 1, 2); }
    if (key === 'brooch') { P(S.poly([[8, 14], [16, 14], [18, 23], [14, 20], [12, 23], [10, 20], [6, 23]]), '#a83a48'); P(S.poly([[4, 3], [12, 1], [20, 3], [19, 12], [12, 18], [5, 12]]), GOLD); P(S.poly([[7, 5], [12, 3.6], [17, 5], [16, 11], [12, 14.6], [8, 11]]), '#4f7fc0'); P(S.box(11, 5, 2, 8), STEEL, { flat: true, line: false }); P(S.box(8.6, 7.4, 7, 2), STEEL, { flat: true, line: false }); }
    return S.finish();
  }
  G.art.item = item;
})();
