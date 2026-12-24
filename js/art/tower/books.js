// Kitaplık düşmanları: ısıran kitap, sırtı kitaplı kurt, örümcek bacaklı şamdan.
(function () {
  const G = globalThis.G, { foe, INKY, flat, in_ } = G.towerKit, { blend, GOLD } = G.pix;

  // Lanetli kitap: sırtından menteşeli iki kapak birer çene, sayfaları kanat
  foe('tome', 'mimic', (S, { b, st, w, hurt }, act, fr) => {
    const A = act({ idle: { dx: 0, y: 0, deg: -4, up: 13, dn: 11, flap: 0, lick: 0 }, wind: { dx: -7, y: -7, deg: -20, up: 26, dn: 18, flap: 11, lick: -5 }, atk: { dx: 13, y: 4, deg: 10, up: 34, dn: 25, flap: -13, lick: 17 }, rec: { dx: 9, y: 2, deg: 4, up: 2, dn: 3, flap: -4, lick: 0 }, cast: { y: -7, deg: -10, up: 40, dn: 22, flap: 12, lick: 3 }, hurt: { dx: -5, deg: -16, up: 20 } });
    const F = fr(S, 21 + A.dx, 39 + A.y + b * 1.6 - Math.abs(st) * 0.5, A.deg), cover = '#7c2f6a', page = '#f2e4bf', edge = '#cdb88a', teeth = '#fffbe8', flap = A.flap + b * 5 + st * 1.4;
    for (const [k, c] of [[7, edge], [0, page]]) F.put(F.poly([3 + k, -6], [-3 + k, -18 - flap * 0.6], [-10 + k, -27 - flap], [-14 + k * 0.6, -22 - flap * 0.9], [-13 + k * 0.7, -14 - flap * 0.6], [-9 + k * 0.7, -10 - flap * 0.4], [-8 + k, -3]), c); F.put(F.line(1, [2, -7], [-9, -23 - flap * 0.9]), edge, flat); // sayfa kanatları
    const D = F.sub(0, 4, A.dn), U = F.sub(0, -4, -A.up);
    D.put(D.poly([0, -4], [42, -4], [43, 6], [0, 6]), page); for (const k of [1, 4]) D.put(D.seg([3, k], [43, k], 1), edge, flat); D.put(D.poly([-3, 5], [47, 5], [47, 10], [-3, 10]), cover); D.put(D.poly([39, 4], [48, 4], [48, 11], [42, 11]), GOLD);
    F.put(F.poly([2, -6], D.at ? [30, -4] : [30, -4], [30, 5], [2, 6]), '#3a0f2a', flat); // boğaz
    const T = D.sub(8, -5, -6); T.put(T.or(T.seg([0, 0], [18 + A.lick * 0.5, -2], 5), T.seg([18 + A.lick * 0.5, -2], [32 + A.lick, 2 + w], 4), T.seg([32 + A.lick, 2 + w], [37 + A.lick, 8 + w * 1.5], 3)), '#e8526e'); T.put(T.seg([2, 0], [28 + A.lick, 0], 1), '#a82a4e', flat);
    for (let i = 0; i < 6; i++) D.put(D.poly([8 + i * 6.4, -3], [11 + i * 6.4, -10 - (i % 2) * 2], [14 + i * 6.4, -3]), teeth);
    U.put(U.poly([0, -6], [44, -6], [44, 4], [0, 4]), page); for (const k of [-4, -1]) U.put(U.seg([3, k], [43, k], 1), edge, flat); for (let i = 0; i < 6; i++) U.put(U.poly([10 + i * 6, 3], [13 + i * 6, 10 + (i % 2) * 3], [16 + i * 6, 3]), teeth);
    U.put(U.poly([-3, -11], [47, -11], [47, -5], [-3, -5]), cover); U.put(U.poly([2, -13], [42, -13], [47, -11], [-3, -11]), blend(cover, '#ffffff', 0.18)); U.put(U.poly([39, -12], [48, -12], [48, -5], [42, -5]), GOLD);
    F.put(F.poly([-6, -12], [2, -13], [3, 13], [-6, 12]), blend(cover, INKY, 0.3)); for (const k of [-7, 0, 7]) F.put(F.seg([-6, k], [3, k], 2.6), GOLD);
    U.put(U.el(21, -14, 9.4, 6), GOLD); U.put(U.el(21, -14, 7.4, 4.4), '#fffbe8', flat); if (hurt) U.put(U.line(2, [15, -15], [21, -13], [27, -15]), INKY, flat); else { U.put(U.el(23, -14, 3.8, 4.2), '#46c8a0', flat); U.put(U.el(23.6, -14, 1.3, 3.8), INKY, flat); U.dot(21, -17, '#ffffff', 2, 1); }
    for (const [x, l] of [[12, 5], [26, 8], [37, 4]]) D.put(D.or(D.seg([x, 10], [x, 10 + l + w], 2.4), D.el(x, 11 + l + w, 2, 2.6)), '#3b2f86');
  });

  // Kitap kurdu: boğum boğum tombul gövde, sırtına kitap saplanmış; şahlanıp kafasıyla ezer
  foe('bookworm', 'worm', (S, { b, st, w, hurt }, act, fr) => {
    const A = act({ idle: { p: [[-19, -8], [-10, -9], [0, -10], [9, -17], [14, -28]], head: [18, -38], deg: 6, jaw: 5 }, wind: { p: [[-24, -8], [-14, -9], [-7, -14], [-5, -26], [-6, -38]], head: [-4, -49], deg: -22, jaw: 18 }, atk: { p: [[-22, -8], [-12, -14], [-1, -21], [12, -23], [22, -19]], head: [31, -13], deg: 42, jaw: 30 }, cast: { p: [[-24, -8], [-13, -9], [-2, -12], [3, -24], [5, -35]], head: [10, -47], deg: -10, jaw: 24 }, hurt: { p: [[-26, -8], [-16, -9], [-6, -10], [0, -19], [2, -29]], head: [4, -40], deg: -20, jaw: 12 } });
    const F = fr(S, 31, 69), light = '#e6dc9c', green = '#86a848', rad = [6.6, 8.6, 9.6, 9.6, 9], p = A.p.map(([x, y], i) => [x + st * (i % 2 ? 0.5 : -0.4), y + (i % 2 ? b : -b * 0.4) - (i % 2 ? Math.abs(st) * 0.6 : 0)]), books = ['#a83a4e', '#3f7aa8', '#c98a34', '#6a4a9a'];
    F.put(F.poly([p[0][0] - 3, p[0][1] - 4], [p[0][0] - 13, p[0][1] - 1 + w * 0.5], [p[0][0] - 3, p[0][1] + 5]), green);
    p.forEach(([x, y], i) => {
      if (i) { const q = p[i - 1], a = Math.atan2(y - q[1], x - q[0]), nx = Math.sin(a), ny = -Math.cos(a), R = rad[i] + 1, B = F.sub(x + nx * R - 3 * Math.cos(a), y + ny * R - 3 * Math.sin(a), a * 57.3 + (i % 2 ? -14 : 10)); B.put(B.poly([-5, 3], [-5, -7], [3, -7], [3, 3]), books[i - 1]); B.put(B.poly([-4, -7], [3, -7], [3, -9], [-4, -9]), '#f2e4bf'); B.put(B.seg([-5, -2], [3, -2], 1.4), GOLD, flat); }
      if (y > -16) for (const k of [-3, 3]) F.put(F.seg([x + k, y + rad[i] - 3], [x + k + (i % 2 ? st : -st) * 0.4, -1], 3.4), '#5f7a34');
      F.put(F.el(x, y, rad[i], rad[i]), i % 2 ? light : green); const next = p[i + 1] || A.head, a = Math.atan2(next[1] - y, next[0] - x), n = [-Math.sin(a), Math.cos(a)]; F.put(F.el(x + n[0] * 4, y + n[1] * 4, rad[i] * 0.55), blend(light, '#ffffff', 0.3), in_);
    });
    const H = F.sub(...A.head, A.deg), J = H.sub(3, 5, A.jaw); J.put(J.poly([-5, -2], [10, -2], [9, 3], [-2, 6]), '#5f7a34'); for (const k of [3, 7]) J.put(J.poly([k - 1.4, -1], [k, -5], [k + 1.6, -1]), '#fffbe8');
    H.put(H.el(0, 0, 12, 10.6), green); H.put(H.poly([4, 3], [14, 3], [12, 8], [4, 8]), '#5a1f3a', flat); for (const k of [5, 9]) H.put(H.poly([k, 3], [k + 1.4, 9], [k + 3.4, 3]), '#fffbe8'); for (const k of [-5, 1]) { H.put(H.line(1.8, [k, -9], [k - 3 + w * 0.4, -17], [k + 1 + w, -20]), '#5f7a34'); H.put(H.el(k + 1 + w, -20, 2.2), '#ffb04a'); }
    for (const [k, r] of [[-1, 6], [10, 5]]) { H.put(H.el(k, -2, r), GOLD); H.put(H.el(k, -2, r - 1.7), hurt ? '#8a7a5a' : '#d8f4ff', flat); if (hurt) H.put(H.line(1.4, [k - 3, -4], [k + 3, 0]), INKY, flat); else { H.put(H.el(k + 1, -1.6, 1.9), INKY, flat); H.dot(k - 2, -5, '#ffffff', 2, 1); } } H.put(H.seg([-7, -2], [-12, -4], 1.8), GOLD);
  });

  // Şamdan: pirinç gövde, altı eklemli bacak; eğilip alevlerini üfler
  foe('candelabra', 'spider', (S, { b, st, w, hurt }, act, fr) => {
    const A = act({ idle: { dx: 0, deg: 0, y: 0, k: 0.8, blow: 0 }, wind: { dx: -4, deg: -20, y: 3, k: 1.15, blow: 0 }, atk: { dx: 5, deg: 36, y: 2, k: 1, blow: 1 }, rec: { dx: 3, deg: 14, k: 0.55, blow: 0 }, cast: { y: -5, k: 1.35 }, hurt: { dx: -3, deg: -14, k: 0.5 } });
    const F = fr(S, 32 + A.dx, 69), hip = -17 + A.y + b, brass = '#c8923a', dark = '#7a4f34', wax = '#f4e6c4', fire = '#ff7a2c', core = '#ffe890';
    const leg = (d, x, k, c) => { const s = st * (k % 2 ? 1 : -1); F.limb([[d * 4, hip], [d * (x * 0.8), hip - 12 + x * 0.1], [d * x + s, -1]], [3.6, 3], c); F.put(F.el(d * x + s, -1.6, 2.2, 1.6), c); };
    leg(-1, 27, 0, dark); leg(1, 27, 1, dark);
    const B = F.sub(0, hip, A.deg), candle = (x, y, h, i) => { B.put(B.poly([x - 5.4, y - 1], [x + 5.4, y - 1], [x + 3, y + 3], [x - 3, y + 3]), brass); B.put(B.poly([x - 3, y - h], [x + 3, y - h], [x + 3, y], [x - 3, y]), wax); B.put(B.seg([x - 2.4, y - h], [x - 2.4, y - h + 5], 2.4), '#fffdf0', in_); const L = B.sub(x, y - h, A.blow ? 52 - i * 6 : -A.deg * 0.7); L.flame(0, 0.6, A.k * (A.blow ? 1.25 : 1), w, fire, core); };
    for (const [x, y] of [[-21, -17], [21, -17]]) B.put(B.line(3.2, [0, -10], [x * 0.55, -7], [x * 0.95, -11], [x, y + 2]), dark); for (const [x, y] of [[-11, -24], [11, -24]]) B.put(B.line(3.2, [0, -15], [x * 0.8, -16], [x, y + 2]), brass);
    candle(-21, -18, 6, 4); candle(21, -18, 6, 0); candle(-11, -25, 7, 3); candle(11, -25, 7, 1); B.put(B.poly([-3, -8], [3, -8], [2.4, -29], [-2.4, -29]), brass); candle(0, -30, 8, 2);
    // yüz: iri pirinç göbek
    B.put(B.el(1, -10, 11, 10.4), brass); B.put(B.poly([-10, -14], [-5, -20], [6, -20], [12, -14]), blend(brass, '#ffffff', 0.2)); if (hurt) for (const k of [-3, 6]) B.put(B.line(2, [k - 2, -12], [k + 2, -9]), INKY, flat); else for (const k of [-3, 6.4]) { B.put(B.poly([k - 3.4, -14], [k + 3.4, -12.6 + (k < 0 ? 1 : -1)], [k + 2.4, -7], [k - 2.4, -7]), INKY, flat); B.put(B.el(k + 0.4, -9.8, 1.7, 2), core, flat); }
    B.put(B.poly([-3, -4.4], [9, -4.4], [6, -0.6], [0, -0.6]), INKY, flat); for (const k of [-1, 3, 6]) B.put(B.poly([k, -4.6], [k + 1, -2], [k + 2.2, -4.6]), wax, flat); B.put(B.el(0, 1, 7, 3.4), dark);
    leg(-1, 16, 1, brass); leg(1, 16, 0, brass);
  });

  // Hokka: içinden taşan mürekkep ahtapotu; bir kolunda kamış kalem, kollarını kırbaç gibi savurur
  foe('inkwell', 'slime', (S, { b, st, w, hurt }, act, fr) => {
    const A = act({ idle: { dx: 0, deg: 0, k: 1, a: [[13, -26], [22, -32], [27, -22], [30, -12]], c: [[-13, -26], [-23, -30], [-26, -18], [-24, -6]], d: [[8, -24], [17, -22], [18, -10], [24, -3]], pen: -58 }, wind: { dx: -4, deg: -10, k: 0.9, a: [[13, -26], [20, -42], [8, -56], [-6, -62]], c: [[-13, -26], [-24, -34], [-26, -48], [-18, -58]], d: [[8, -24], [18, -28], [21, -40], [15, -50]], pen: -130 }, atk: { dx: 4, deg: 14, k: 1.08, a: [[13, -26], [23, -36], [32, -35], [40, -27]], c: [[-13, -26], [-24, -34], [-28, -24], [-30, -12]], d: [[8, -24], [19, -24], [30, -18], [40, -8]], pen: 22 }, cast: { k: 1.14, a: [[13, -26], [24, -34], [27, -46], [22, -58]], c: [[-13, -26], [-24, -34], [-27, -46], [-22, -58]], d: [[8, -24], [18, -20], [22, -8], [28, -2]], pen: -80 }, hurt: { dx: -3, deg: -14, k: 0.82 } });
    const F = fr(S, 33 + A.dx, 69, st * 0.6), ink = '#4a3aa8', dark = '#2f2470', lite = '#7a6ae0', cup = '#ffb8d0', wob = (l, q) => l.map(([x, y], i) => [x + (i > 1 ? w * 0.6 * q : 0), y + (i > 1 ? b * q : 0)]);
    const arm = (l, c, q) => { const p = F.tube(wob(l, q), 8, 3, c, { n: 15 }); for (const i of [4, 6, 8, 10, 12]) F.dot(p[i][0] - 0.5, p[i][1] + 1, cup, i < 9 ? 2 : 1, 1); return p; };
    arm(A.c, dark, -1);
    F.put(F.poly([-16, -21], [16, -21], [23, -12], [22, -2], [17, 0], [-17, 0], [-22, -2], [-23, -12]), '#5c94b8'); F.put(F.poly([-19, -13], [19, -13], [19, -3], [15, -2], [-15, -2], [-19, -3]), dark, in_); F.put(F.poly([-17, -18], [-10, -18], [-15, -4], [-19, -6]), '#c8ecff', flat); F.put(F.poly([12, -17], [15, -17], [18, -8], [16, -6]), '#a8d8f0', flat); // cam hokka
    F.put(F.poly([-7, -15], [8, -15], [8, -5], [-7, -5]), '#f2e4bf'); F.put(F.or(F.el(0.5, -11, 2.6, 2.4), F.poly([-1.4, -9], [2.4, -9], [2, -6.4], [-1, -6.4])), INKY, flat); // etiket
    F.put(F.poly([-15, -26], [15, -26], [17, -20], [-17, -20]), GOLD);
    const B = F.sub(0, -25, A.deg, 2 - A.k, A.k); B.put(B.poly([-12, 2], [-14, -6], [-19, -18], [-15, -30], [-5, -36], [7, -36], [16, -29], [19, -18], [14, -6], [12, 2]), ink); B.put(B.el(-7, -26, 4.6, 6), lite, in_); for (const [x, y, r] of [[10, -31, 2], [15, -24, 1.4], [-14, -15, 1.6]]) B.put(B.el(x, y, r), lite, flat); for (const [x, l] of [[-10, 6], [11, 5]]) B.put(B.or(B.seg([x, 1], [x, 3 + l + w * 0.5], 4), B.el(x, 4 + l + w * 0.5, 2.6)), ink);
    if (hurt) for (const k of [-4, 9]) B.put(B.line(2, [k - 4, -19], [k + 3, -14]), INKY, flat); else { for (const [k, r] of [[-4, 6], [9, 5.4]]) { B.put(B.el(k, -16, r, r + 0.8), '#ffd94a'); B.put(B.el(k + 1.4, -15.6, r * 0.5, r * 0.62), INKY, flat); B.dot(k - 1.6, -20, '#ffffff', 2, 2); } B.put(B.line(3, [-10, -23], [0, -20]), dark, in_); B.put(B.line(3, [6, -20], [14, -23]), dark, in_); } B.put(B.poly([0, -7], [6, -7], [3, -3]), GOLD);
    arm(A.d, ink, 1); const p = arm(A.a, lite, 1), P = F.sub(...p[15], A.pen); P.put(P.poly([-12, -1], [-18, -5], [-30, -5], [-36, 0], [-28, 4], [-16, 3]), '#f4f0ff'); P.put(P.seg([-32, 0], [6, 0], 1.8), '#c8923a'); P.put(P.poly([4, -2.6], [11, -1.4], [17, 0], [11, 1.4], [4, 2.6]), GOLD); for (const k of [-28, -22, -17]) P.put(P.seg([k, -1], [k - 3, -4], 1), '#b0a8d8', flat);
  });
})();
