// Irk amblemleri ve geçim işaretleri (20×20): dizilimde sahanın sol üstünde görünür. Adlar: race-<ırk>, bond, feud.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, GOLD, STEEL } = G.pix, flat = { line: false };
  const heart = (S) => S.or(S.el(6.4, 7.4, 4.6, 4.4), S.el(13.6, 7.4, 4.6, 4.4), S.poly([[2.2, 9], [17.8, 9], [10, 18.4]]));
  const DRAW = {
    // İnsan: sur kulesi ve sancak
    human(S) { S.put(S.or(S.box(4, 8, 12, 10), S.box(3, 5, 3.4, 4), S.box(8.3, 5, 3.4, 4), S.box(13.6, 5, 3.4, 4)), '#a9b4c8'); S.put(S.or(S.box(8, 12, 4, 6), S.el(10, 12, 2, 2)), '#4a3428', flat); S.dot(5, 11, '#6f7a92', 2, 1); S.dot(13, 14, '#6f7a92', 2, 1); S.put(S.box(9.4, 0.6, 1.2, 5), '#8a5a34'); S.put(S.poly([[10.6, 0.6], [16, 2], [10.6, 3.8]]), '#3f78c8'); },
    // Cüce: örs ve çekiç
    dwarf(S) { S.put(S.or(S.box(5, 11, 13, 3), S.poly([[5, 11], [1, 11.4], [5, 14]]), S.box(8.6, 13, 6, 3), S.box(6.4, 16, 10.4, 2.4)), '#7d879c'); S.put(S.seg(3, 9.4, 11, 4.6, 2), '#9a6236'); S.put(S.poly([[9.4, 1.8], [13.4, 0.8], [16, 7.6], [12, 8.8]]), GOLD); },
    // Elf: yaprak
    elf(S) { S.put(S.poly([[17.6, 1.6], [18, 9], [13.6, 15], [6.6, 16], [3.6, 12.6], [5, 6.4], [10.4, 2.6]]), '#58b04a'); S.put(S.or(S.seg(2, 18, 14.6, 5, 1.4), S.seg(8, 12, 8, 7.4, 1), S.seg(10, 10, 14.4, 10.4, 1)), '#d8f0a0', flat); },
    // Ork: dişli yeşil yüz
    orc(S) { S.put(S.or(S.poly([[1, 6], [6, 8], [5, 12]]), S.poly([[19, 6], [14, 8], [15, 12]])), '#5f9440'); S.put(S.or(S.el(10, 9.4, 6.6, 7), S.box(4.6, 11, 10.8, 6)), '#74ad4e'); S.put(S.or(S.el(10, 3.4, 2, 2.6), S.box(8.8, 3, 2.4, 3)), '#3a2430'); S.put(S.box(4.6, 7, 10.8, 1.6), '#4a7434', flat); S.dot(6, 9, '#ffd24a', 2, 2); S.dot(12, 9, '#ffd24a', 2, 2); S.put(S.box(6, 14, 8, 1.4), '#3c2630', flat); S.put(S.poly([[5.2, 15.4], [6.4, 10.6], [8, 15.4]]), '#fff4d8'); S.put(S.poly([[12, 15.4], [13.6, 10.6], [14.8, 15.4]]), '#fff4d8'); },
    // Ölümsüz: kafatası
    undead(S) { S.put(S.or(S.el(10, 8, 7.4, 6.6), S.box(6, 12, 8, 6)), '#e2dbc2'); S.dot(5, 7, '#231a30', 4, 4); S.dot(11, 7, '#231a30', 4, 4); S.dot(6, 8, '#a878f0', 2, 2); S.dot(12, 8, '#a878f0', 2, 2); S.dot(9, 12, '#231a30', 2, 1); for (const x of [7, 9, 11]) S.dot(x, 15, '#6d6250', 1, 3); },
    // Kurt soyu: kurt başı
    wolfkin(S) { S.put(S.or(S.poly([[2.4, 1], [9, 6], [3, 11]]), S.poly([[17.6, 1], [11, 6], [17, 11]])), '#6f7f98'); S.put(S.or(S.el(10, 9.6, 7, 5.6), S.poly([[4, 11], [16, 11], [12.4, 18], [7.6, 18]])), '#8d9db6'); S.put(S.poly([[7.6, 11], [12.4, 11], [12, 17.4], [8, 17.4]]), '#e4ebf4', flat); S.dot(5, 8, '#ffd24a', 2, 2); S.dot(13, 8, '#ffd24a', 2, 2); S.dot(9, 13, '#231a30', 2, 2); },
    // Ejder soyu: alev kusan ejder başı, yandan
    drake(S) { S.put(S.or(S.poly([[12, 6], [18.6, 0.8], [16.4, 8]]), S.poly([[9, 5], [13, 0.6], [13, 6]])), '#f0cf86'); S.put(S.or(S.el(12.4, 9.4, 5.4, 5), S.poly([[13, 5], [3, 8.4], [1.6, 11.4], [12, 13]]), S.poly([[11, 11], [18, 9], [18.4, 18.4], [11.4, 18.4]])), '#c8443a'); S.put(S.poly([[3, 13], [11, 12.4], [11, 15.4], [5, 15]]), '#a03230'); S.dot(4, 12, '#fff4d8', 1, 2); S.dot(7, 12, '#fff4d8', 1, 2); S.dot(11, 8, '#ffe06a', 3, 2); S.dot(12, 8, '#231a30', 1, 2); S.dot(3, 9, '#5a1c22', 1, 1); },
    // Peri: kelebek kanadı
    fae(S) { S.put(S.or(S.el(5.4, 6.6, 4.4, 5), S.el(14.6, 6.6, 4.4, 5)), '#e884c8'); S.put(S.or(S.el(6.2, 14, 3.4, 3.6), S.el(13.8, 14, 3.4, 3.6)), '#a87af0'); S.put(S.or(S.el(5, 6.4, 1.8, 2.2), S.el(15, 6.4, 1.8, 2.2)), '#ffe0f4', flat); S.put(S.or(S.el(10, 11, 1.5, 6), S.seg(9.4, 5, 7.4, 1.4, 1), S.seg(10.6, 5, 12.6, 1.4, 1)), GOLD); },
    bond(S) { S.put(heart(S), '#ee5468'); S.dot(5, 5, '#ffd8dc', 3, 2); S.dot(4, 7, '#ffd8dc', 1, 2); },
    // Kırık kalp: iki yarı ayrılır, arada çatlak
    feud(S) { const crack = S.or(S.seg(10.6, 1, 8, 7, 2), S.seg(8, 7, 11.6, 10.4, 2), S.seg(11.6, 10.4, 9.4, 19, 2)); S.put(S.cut(heart(S), crack), '#8c7fa8'); S.dot(5, 5, '#d8d0ea', 2, 1); S.put(S.or(S.seg(16.6, 1, 19, 0.6, 1), S.seg(1, 1, 3.4, 1.4, 1)), STEEL, flat); },
  };
  G.uiArt.race = (name) => { const S = pad(20); DRAW[name](S); return S.finish(); };
})();
