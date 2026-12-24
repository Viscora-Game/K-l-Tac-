// Arayüz simgeleri (20×20).
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, GOLD, STEEL } = G.pix;
  function icon(name) {
    if (name.startsWith('box-')) return G.uiArt.box(name.slice(4));
    if (name.startsWith('skill-')) return G.uiArt.skill(name.slice(6));
    if (name.startsWith('race-') || name === 'bond' || name === 'feud') return G.uiArt.race(name.replace('race-', ''));
    const S = pad(20), P = S.put, sword = (x0, y0, x1, y1) => { P(S.seg(x0, y0, x1, y1, 2.4), STEEL); const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), a = x0 + dx * 0.2, b = y0 + dy * 0.2; P(S.seg(a - (dy / m) * 3, b + (dx / m) * 3, a + (dy / m) * 3, b - (dx / m) * 3, 2), GOLD); };
    if (name === 'map') { P(S.poly([[2, 5], [7, 3], [12, 5], [18, 3], [18, 15], [12, 17], [7, 15], [2, 17]]), '#e2cb98'); P(S.poly([[7, 3], [12, 5], [12, 17], [7, 15]]), '#c9ab74', { line: false }); P(S.or(S.seg(12, 8, 16, 12, 1.8), S.seg(16, 8, 12, 12, 1.8)), '#cf3f3a', { line: false }); S.dot(4, 12, '#7a4f33', 2, 1); S.dot(7, 11, '#7a4f33', 2, 1); S.dot(10, 9, '#7a4f33', 1, 1); }
    if (name === 'team') { P(S.el(14, 7, 3.2, 3.4), '#c98d62'); P(S.poly([[9, 17], [10, 11], [18, 11], [19, 17]]), '#4b8f58'); P(S.el(7.5, 7.4, 4, 4.2), '#eab58a'); P(S.cut(S.el(7.5, 6.6, 4.8, 4.6), S.box(0, 7, 20, 12)), '#6886b4'); P(S.poly([[1, 18], [2.4, 12], [12.6, 12], [14, 18]]), '#a63f3c'); P(S.seg(7.5, 12.5, 7.5, 17, 1.6), GOLD, { line: false }); }
    if (name === 'gear') { const m = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; m.push(S.seg(10, 10, 10 + Math.cos(a) * 7.6, 10 + Math.sin(a) * 7.6, 3)); } P(S.cut(S.or(S.el(10, 10, 6, 6), ...m), S.el(10, 10, 2.6, 2.6)), STEEL); }
    if (name === 'tower') { P(S.box(5, 7, 10, 11), '#8d84a8'); P(S.or(S.box(3, 3, 3, 5), S.box(8.5, 3, 3, 5), S.box(14, 3, 3, 5), S.box(3, 6, 14, 3)), '#a89fc2'); P(S.box(3.4, 16, 13.2, 2.6), '#6d6488'); P(S.or(S.box(8, 12, 4, 6), S.el(10, 12, 2, 2)), '#ffb35c'); S.dot(9, 13, '#fff0b8', 2, 4); }
    if (name === 'coin') { P(S.el(10, 10, 7.4, 7.4), '#f0b840'); P(S.el(10, 10, 4.8, 4.8), '#dd9a30'); S.dot(9, 7, '#fff0b8', 2, 6); }
    if (name === 'power') { sword(3, 17, 16, 3); sword(17, 17, 4, 3); }
    if (name === 'xp') P(S.poly([[10, 1.6], [12.4, 7.2], [18.4, 7.8], [13.8, 11.8], [15.4, 17.8], [10, 14.4], [4.6, 17.8], [6.2, 11.8], [1.6, 7.8], [7.6, 7.2]]), '#7fd8e8');
    if (name === 'chest') { P(S.box(2, 8, 16, 9), '#9a6236'); P(S.poly([[2, 9], [3, 4], [17, 4], [18, 9]]), '#b87a44'); P(S.or(S.box(2, 8, 16, 1.8), S.box(4, 4, 1.6, 13), S.box(14.4, 4, 1.6, 13)), GOLD); P(S.box(8.6, 7, 3, 4), '#ffe08c'); }
    if (name === 'full') P(S.or(...[[3, 3, 1, 1], [17, 3, -1, 1], [3, 17, 1, -1], [17, 17, -1, -1]].flatMap(([x, y, a, b]) => [S.seg(x, y, x + a * 4.4, y, 2.2), S.seg(x, y, x, y + b * 4.4, 2.2)])), STEEL);
    if (name === 'lock') { P(S.cut(S.el(10, 8, 5, 6), S.or(S.el(10, 8, 2.8, 4), S.box(0, 9, 20, 11))), STEEL); P(S.box(3.6, 8, 12.8, 9.4), GOLD); S.dot(9, 11, '#3a2a1c', 2, 4); }
    if (name === 'skull') { P(S.or(S.el(10, 8.4, 7, 6.4), S.box(6, 12, 8, 5)), '#ded6ba'); S.dot(6, 8, '#2a2030', 3, 3); S.dot(11, 8, '#2a2030', 3, 3); for (const x of [7, 9, 11]) S.dot(x, 14, '#6d6250', 1, 3); }
    if (name === 'sack') { P(S.poly([[7, 7], [5, 2.4], [8.4, 3.6], [10, 2], [11.6, 3.6], [15, 2.4], [13, 7]]), '#a8744a'); P(S.or(S.el(10, 12.6, 7, 5.6), S.box(7, 6.4, 6, 4)), '#b98352'); P(S.box(6.4, 6, 7.2, 1.8), GOLD); S.dot(9, 10, '#3a2a1c', 3, 1); S.dot(11, 11, '#3a2a1c', 1, 1); S.dot(10, 12, '#3a2a1c', 1, 1); S.dot(10, 14, '#3a2a1c', 1, 1); }
    if (name === 'plus') P(S.or(S.box(8, 3, 4, 14), S.box(3, 8, 14, 4)), '#5fd0bd');
    if (name === 'bolt') { P(S.poly([[11, 1], [3.6, 11], [8.6, 11], [6.6, 19], [16.4, 7.6], [10.8, 7.6], [14, 1]]), '#ffd24a'); P(S.poly([[11, 2.4], [6, 9.6], [8.6, 9.6], [12, 2.4]]), '#fff6c8', { line: false }); }
    if (name === 'gem') { P(S.poly([[5, 3], [15, 3], [19, 8], [10, 18], [1, 8]]), '#4fc4e0'); P(S.poly([[6, 8], [14, 8], [10, 17]]), '#9af0f4', { line: false }); P(S.poly([[5, 4], [9, 4], [6, 8], [2, 8]]), '#d8fbff', { line: false }); S.dot(12, 5, '#ffffff', 2, 1); }
    if (name === 'trophy') { P(S.or(S.box(2.4, 3.4, 15.2, 2.2), S.box(2.4, 3.4, 2.2, 6), S.box(15.4, 3.4, 2.2, 6), S.box(3.6, 8, 12.8, 2)), '#c98a2e'); P(S.poly([[5, 2], [15, 2], [14, 10], [11.5, 13], [8.5, 13], [6, 10]]), '#f0b840'); P(S.box(8.6, 12, 2.8, 4), '#c98a2e', { line: false }); P(S.box(5, 15.4, 10, 3), '#7a4f33'); S.dot(7, 4, '#ffe9a8', 1, 5); }
    if (name === 'crown') { P(S.poly([[2, 5], [6, 10], [10, 3], [14, 10], [18, 5], [16.6, 16.6], [3.4, 16.6]]), '#f0b840'); S.dot(5, 14, '#c98a2e', 10, 1); S.dot(9, 11, '#cf3f3a', 2, 2); S.dot(6, 12, '#63b7e6'); S.dot(13, 12, '#63b7e6'); }
    if (name === 'torch') { P(S.poly([[7.6, 10], [12.4, 10], [11, 18.6], [9, 18.6]]), '#7a4f33'); P(S.box(6.4, 9, 7.2, 2.6), '#9aa3b2'); P(S.poly([[10, 0.8], [14, 6], [12.6, 9.6], [7.4, 9.6], [6, 6]]), '#e8632f'); P(S.poly([[10, 4.4], [12, 7.4], [11, 9.4], [9, 9.4], [8, 7.4]]), '#ffd24a', { line: false }); }
    if (name === 'quest') { P(S.box(4, 3, 12, 14), '#e2cb98'); P(S.or(S.box(2.4, 1.6, 15.2, 3), S.box(2.4, 15.6, 15.2, 3)), '#c9ab74'); for (const y of [7, 10]) { S.dot(6, y, '#5fbf6e', 2, 2); S.dot(9, y, '#7a4f33', 5, 1); } S.dot(6, 13, '#cf3f3a', 2, 2); S.dot(9, 13, '#7a4f33', 4, 1); }
    if (name === 'shop') { P(S.box(3, 9, 14, 9), '#8a5a34'); P(S.box(5, 11, 4, 4), '#ffd98a', { line: false }); P(S.box(11, 11, 4, 7), '#4a2f22', { line: false }); for (let i = 0; i < 4; i++) P(S.or(S.box(2 + i * 4, 3, 4, 5), S.el(4 + i * 4, 8, 2, 2)), i % 2 ? '#f4ead6' : '#c0453a'); }
    return S.finish();
  }
  (G.uiArt = G.uiArt || {}).icon = icon;
})();
