// Zindan düşmanları: zincir savuran gardiyan, sıçrayan fare, kapakları açılan demir bakire.
(function () {
  const G = globalThis.G, { foe, INKY, flat, in_ } = G.towerKit, { blend, GOLD } = G.pix, IRON = '#8d95ad';

  // Gardiyan: kancalı zinciri başının arkasından savurup ileri fırlatır
  foe('jailer', 'ogre', (S, { b, st, hurt }, act, fr) => {
    const A = act({ idle: { lean: 4, dx: 0, el: [21, -30], hand: [27, -19], hook: [31, -5], sag: 0 }, wind: { lean: -9, dx: -3, el: [3, -58], hand: [-11, -60], hook: [-27, -43], sag: 3 }, atk: { lean: 15, dx: 4, el: [20, -43], hand: [31, -39], hook: [47, -35], sag: 1.5 }, cast: { lean: -5, el: [19, -52], hand: [21, -64], hook: [35, -58], sag: 4 }, hurt: { lean: -12, dx: -3 } });
    const F = fr(S, 28 + A.dx, 69), B = F.sub(0, -14 + b, A.lean), skin = '#93a878', vest = '#6e2f3c', trouser = '#46405a', hood = '#332a42';
    for (const [x, s, c] of [[7, -st, blend(trouser, INKY, 0.3)], [-7, st, trouser]]) { F.put(F.line(8, [x, -17], [x + s, -4]), c); F.put(F.poly([x - 6 + s, -6], [x + 5 + s, -6], [x + 10 + s, 0], [x - 7 + s, 0]), '#5b3d30'); F.put(F.seg([x - 5 + s, -5], [x + 5 + s, -5], 2), IRON); }
    // uzak kol, anahtar halkası
    B.limb([[-13, -28], [-20, -17], [-18, -6 + st * 0.4]], [8, 7], blend(skin, INKY, 0.25), { cuff: IRON, hand: blend(skin, INKY, 0.2), size: 4 }); B.put(B.cut(B.el(-18, 0, 5), B.el(-18, 0, 3)), GOLD); for (const k of [-3, 1]) { B.put(B.seg([-18 + k, 4], [-18 + k, 10], 1.8), k > 0 ? IRON : GOLD); B.dot(-18 + k, 8, k > 0 ? IRON : GOLD, 3, 1); }
    B.put(B.poly([-15, -30], [-10, -37], [8, -37], [14, -28], [15, -10], [11, 0], [-11, 0], [-16, -12]), vest); B.put(B.poly([4, -36], [13, -30], [14, -12], [10, -4], [3, -8]), skin, in_); B.put(B.seg([4, -14], [12, -15], 1), blend(skin, INKY, 0.3), flat); // açık göğüs
    B.put(B.seg([-16, -6], [15, -6], 5), '#3a2a28'); B.put(B.poly([-1, -10], [7, -10], [7, -2], [-1, -2]), GOLD); B.dot(2, -8, INKY, 2, 4); for (const k of [-12, -7, 11]) B.dot(k, -7, GOLD, 2, 2);
    // kukuleta ve demir maske
    const H = B.sub(6, -38, -A.lean * 0.6 + (hurt ? -8 : 0)); H.put(H.poly([-11, 5], [-12, -6], [-6, -15], [3, -19], [6, -13], [10, -8], [10, 4], [2, 8]), hood); H.put(H.poly([-2, -8], [10, -9], [12, -1], [9, 7], [1, 7]), IRON); H.put(H.seg([-1, -3], [11, -4], 4), INKY, flat); if (!hurt) { H.dot(1, -4, '#ff9a4a', 3, 2); H.dot(7, -5, '#ff9a4a', 3, 2); } for (const k of [2, 5, 8]) H.put(H.seg([k, 2], [k, 5], 1.3), INKY, flat);
    B.put(B.el(8, -28, 8, 7), IRON); B.put(B.poly([5, -34], [8, -42], [12, -33]), '#c8cede'); // omuzluk
    // zincir elden kancaya uzanır, sonra yakın kol
    const n = 8, [hx, hy] = A.hand, [ex, ey] = A.hook; for (let i = 1; i < n; i++) { const t = i / n, x = hx + (ex - hx) * t, y = hy + (ey - hy) * t + Math.sin(t * Math.PI) * A.sag * 2 + b * 0.4; F.put(F.el(x, y, i % 2 ? 2.6 : 1.7, i % 2 ? 1.8 : 2.4), i % 2 ? '#c8cede' : IRON); }
    F.put(F.cut(F.el(ex + 2, ey + 2, 7), F.or(F.el(ex + 1, ey + 1, 3.8), F.poly([ex - 8, ey - 8], [ex + 1, ey - 8], [ex + 1, ey + 1], [ex - 8, ey + 3]))), '#e8ecf6'); F.put(F.poly([ex - 7, ey + 2], [ex - 6, ey - 5], [ex - 2, ey + 1]), '#e8ecf6');
    const [sx, sy] = B.at(9, -28); F.limb([[sx - 28 - A.dx, sy - 69], A.el, A.hand], [9, 8], skin, { cuff: IRON, hand: skin, size: 4.6 });
  });

  // Fare: kambur, tüyleri dik; sinip gerilir, dört ayağı yerden kesilerek atlar
  foe('cellRat', 'wolf', (S, { b, st, w, hurt }, act, fr) => {
    const A = act({ idle: { dx: 0, y: 0, deg: 0, jaw: 4, f1: [16, 0], f2: [21, 0], h1: [-4, 0], h2: [2, 0], t: [[-19, -7], [-25, -3], [-27, -12], [-21, -21], [-25, -31]], head: 0 }, wind: { dx: -6, y: 5, deg: -4, jaw: 2, f1: [19, 0], f2: [25, 0], h1: [-3, 0], h2: [3, 0], t: [[-19, -4], [-26, -4], [-30, -14], [-24, -27], [-30, -38]], head: 8 }, atk: { dx: 9, y: -12, deg: -14, jaw: 34, f1: [32, -16], f2: [33, -25], h1: [-27, -3], h2: [-21, 1], t: [[-19, -10], [-27, -13], [-34, -11], [-40, -16], [-46, -13]], head: 2 }, rec: { dx: 7, y: 2, deg: 5, jaw: 12, f1: [23, 0], f2: [18, 0] }, cast: { y: -2, deg: -10, jaw: 26, head: -16 }, hurt: { dx: -4, y: 1, deg: -6, jaw: 16, head: -14 } });
    const G0 = fr(S, 31 + A.dx, 69), F = G0.sub(0, -8 + A.y + b * 0.7, A.deg), fur = '#8a6f5c', dark = '#5a4650', lite = '#c4a78c', pink = '#f0a08e', loc = (x, y) => { const [X, Y] = F.at(x, y); return [X - 31 - A.dx, Y - 69]; };
    G0.tube(A.t.map(([x, y], i) => [x + (i > 2 ? w * (i - 2) * 0.7 : 0), y]), 5, 2, pink, { n: 16 });
    const foot = (f, s, c) => { G0.put(G0.or(G0.seg([f[0] - 4 + s, f[1] - 1.6], [f[0] + 4 + s, f[1] - 1.6], 3.6)), c); for (const k of [0, 2.4]) G0.dot(f[0] + 4 + s + k * 0.7, f[1] - 2.4 + k * 0.6, '#fff6dc', 2, 1); };
    const back = (f, s, c, p) => { const h = loc(-9, 1), e = [f[0] - 3 + s, f[1] - 2]; G0.put(G0.or(G0.seg(h, e, 7.4)), INKY, flat); G0.put(G0.seg(h, e, 5), c); foot(f, s, p); }, front = (f, s, c, p) => { const h = loc(13, -5), e = [f[0] - 2 + s, f[1] - 2]; G0.limb([h, [(h[0] + e[0]) / 2 - 1.6, (h[1] + e[1]) / 2 + 1], e], [6, 3.6], c); foot(f, s, p); };
    back(A.h2, -st, dark, '#c07a74'); front(A.f2, st, dark, '#c07a74');
    // kambur sırt: tüy uçları gövdeyle aynı renkte, ense daha koyu
    for (const [x, y, d] of [[-20, -11, -62], [-18, -19, -42], [-12, -26, -26], [-4, -29, -12], [4, -27, 4], [10, -21, 16]]) { const T = F.sub(x, y, d + w); T.put(T.poly([-4.4, 4], [-3 + w * 0.2, -4.6], [0, 0], [2 + w * 0.2, -6.4], [4.6, 4]), dark); }
    F.put(F.poly([-20, 3], [-23, -7], [-20, -17], [-13, -25], [-4, -28], [5, -26], [13, -20], [19, -13], [19, -3], [11, 4], [-6, 6]), fur); F.put(F.poly([-6, 6], [11, 4], [19, -3], [18, -8], [9, -2], [-4, 1]), lite, in_);
    for (const [x, y] of [[-6, -20], [1, -16], [7, -19], [-13, -15]]) F.put(F.or(F.seg([x, y], [x - 2.4, y + 3], 1.2), F.seg([x + 2.6, y + 0.6], [x + 0.6, y + 3.6], 1.2)), dark, flat);
    F.put(F.el(-10, -3, 10, 10), INKY, flat); F.put(F.el(-10, -3, 8.8, 9), fur); back(A.h1, st, fur, pink); front(A.f1, -st, fur, pink);
    // baş: sivri burun, dolgun yanak, iri kulak
    const H = F.sub(19, -14, A.head - A.deg * 0.4), J = H.sub(3, 5, A.jaw); H.put(H.el(3, -10, 5.4, 6.4), dark); H.put(H.el(3.4, -9.6, 3, 4), '#c07a74', in_); J.put(J.poly([-4, -2], [11, -2], [8, 2.6], [-1, 5]), lite); J.put(J.seg([1, -1], [8, -1.2], 2), '#d8465e', flat); J.put(J.poly([7, -1], [7.6, -5], [9.6, -1]), '#fffbe8');
    H.put(H.poly([-9, -6], [-1, -9], [7, -6], [16, 0], [17, 3], [9, 6], [0, 9], [-8, 5]), fur); H.put(H.poly([0, 8.6], [-1, 4], [6, 2], [16, 2.6], [9, 6]), lite, in_); H.put(H.el(17, 1, 2.4, 2.2), pink); H.put(H.poly([11, 4], [12, 10], [14.6, 9.6], [14.6, 3.4]), '#fffbe8');
    H.put(H.el(-4, -9, 7, 7.8), fur); H.put(H.el(-3.4, -8.4, 4.4, 5.2), pink, in_); H.put(H.poly([1, -14], [3, -10], [0, -10]), '#1a1122', flat); // yırtık kulak
    if (hurt) H.put(H.line(2, [4, -4], [9, -1]), INKY, flat); else { H.eye(7, -2, '#ffcf3a', 4.4, 3.6); H.put(H.line(2, [3, -5.6], [10, -3.4]), dark, in_); } for (const [x, y] of [[9, 10], [6, 8], [10, -4]]) H.put(H.seg([13, 3], [x + (y < 0 ? 10 : 0), y], 0.9), '#f3e8d8', flat);
  });

  // Kafes: içindeki iskelet parmaklıktan uzanır; kafesi öne devirip iki eliyle kapar
  foe('cageBones', 'golem', (S, { b, st, w, hurt }, act, fr) => {
    const A = act({ idle: { dx: 0, deg: 0, y: 0, el: [19, -30], hand: [27, -22], el2: [-18, -28], hand2: [-21, -17], skull: [1, -23], door: 0 }, wind: { dx: -5, deg: -15, y: 0, el: [22, -40], hand: [14, -50], el2: [-22, -36], hand2: [-14, -46], skull: [-2, -22] }, atk: { dx: 8, deg: 22, y: -3, el: [31, -30], hand: [39, -25], el2: [25, -38], hand2: [35, -37], skull: [6, -23] }, cast: { y: -5, el: [22, -42], hand: [27, -55], el2: [-22, -42], hand2: [-26, -55], skull: [1, -26] }, hurt: { dx: -4, deg: -12, skull: [-4, -20] } });
    const F = fr(S, 31 + A.dx, 69), B = F.sub(0, -13 + A.y + b, A.deg + st * 0.8), iron = '#5d6684', lite = '#99a4c0', bone = '#e8dfc2', bd = '#a89a80', rust = '#b0603a', loc = (x, y) => { const [X, Y] = B.at(x, y); return [X - 31 - A.dx, Y - 69]; };
    for (const [x, s, c] of [[6, -st, bd], [-6, st, bone]]) { F.limb([[x, -13], [x + 4 + s * 0.5, -8], [x + s, -2]], [3.4, 3], c); F.put(F.poly([x - 3 + s, -3], [x + 3 + s, -4], [x + 9 + s, 0], [x - 3 + s, 0]), c); }
    B.put(B.poly([-15, -36], [15, -36], [17, 0], [-17, 0]), '#2a2036', flat); for (const x of [-11, 0, 11]) B.put(B.seg([x, -36], [x * 1.06, 0], 1.6), blend(iron, INKY, 0.35), flat);
    const arm = (sh, e, h, c, d) => { F.limb([sh, e, h], [3.8, 3.2], c, { hand: c, size: 3.4 }); F.put(F.el(...e, 2.8), c); F.claws(h, d, 4, 9, c, 1.3); };
    arm(loc(-6, -20), A.el2, A.hand2, bd, A.deg > 15 ? 5 : A.y < -4 || A.deg < -12 ? -90 : 80);
    B.put(B.seg([0, -16], [0, -3], 3), bd); for (const y of [-14, -10, -6]) { B.put(B.line(2, [-7, y + 2], [-4, y - 1], [4, y - 1], [7, y + 2]), bone); } B.put(B.el(0, -1, 6, 3), bone);
    const H = B.sub(...A.skull, hurt ? -14 : -A.deg * 0.4); H.put(H.el(0, -3, 9.4, 8.6), bone); H.put(H.poly([-3, 3], [8, 3], [7, 8], [-2, 8]), bone); H.put(H.line(1.2, [-1, 3.4], [7, 3.4]), INKY, flat); for (const k of [0, 2.6, 5.2]) H.put(H.seg([k, 4], [k, 7], 1), INKY, flat); for (const k of [-2, 5]) { H.put(H.el(k, -3, 2.9, 3.2), INKY, flat); if (!hurt) H.dot(k - 0.4, -4, '#7dff9a', 2, 2); } H.put(H.poly([1, 0], [3, 0], [2, 2.4]), INKY, flat); H.put(H.line(1.2, [-6, -9], [-3, -6], [-5, -3]), bd, flat);
    // parmaklık: önde dört çubuk, kubbe ve taban
    for (const x of [-16, -6, 6, 16]) { B.put(B.seg([x, -37], [x * 1.07, 0], 3), lite); } B.put(B.seg([-17, -18], [17, -18], 3.4), iron); B.put(B.poly([-18, -4], [18, -4], [20, 3], [-20, 3]), iron); for (const k of [-14, -5, 4, 12]) B.dot(k, -1, GOLD, 2, 2);
    B.put(B.poly([-19, -35], [-13, -42], [-5, -46], [5, -46], [13, -42], [19, -35]), iron); B.put(B.line(1.8, [-10, -36], [-3, -45]), rust, in_); B.put(B.line(1.8, [10, -36], [3, -45]), rust, in_); B.put(B.seg([-19, -35], [19, -35], 4), rust); B.put(B.cut(B.el(0, -50, 5), B.el(0, -50, 2.4)), lite);
    B.put(B.poly([-4, -21], [4, -21], [4, -13], [-4, -13]), GOLD); B.dot(-1, -19, INKY, 2, 4);
    arm(loc(9, -20), A.el, A.hand, bone, A.deg > 15 ? 10 : A.y < -4 || A.deg < -12 ? -80 : 70);
  });

  // Demir bakire: kolu yok; kapaklarını kanat gibi açıp içindeki dikenlerle üstüne kapanır
  foe('ironMaiden', 'armor', (S, { b, st, w, hurt }, act, fr) => {
    const A = act({ idle: { dx: 0, y: 0, deg: 0, open: 0.34 }, wind: { dx: -5, y: 0, deg: -13, open: 0.75 }, atk: { dx: 13, y: -9, deg: 17, open: 1.3 }, rec: { dx: 11, y: 0, deg: 8, open: 0.02 }, cast: { y: -4, open: 1.15 }, hurt: { dx: -3, deg: -10, open: 0.55 } });
    const F = fr(S, 33 + A.dx, 69 + A.y, A.deg + st * 1.3), iron = '#6d7490', dark = '#3f4260', rust = '#b0603a', o = A.open + b * 0.05;
    for (const k of [-9, 9]) F.put(F.poly([k - 4, -6], [k + 4, -6], [k + 6, 0], [k - 5, 0]), dark);
    F.put(F.poly([-15, -42], [15, -42], [17, -22], [12, -4], [-12, -4], [-17, -22]), dark); F.put(F.poly([-12, -40], [12, -40], [14, -22], [10, -7], [-10, -7], [-14, -22]), '#2a1020', flat); F.put(F.el(0, -20, 9, 11), '#5a1428', flat); // kan kırmızısı iç
    for (const [x, y] of [[-6, -34], [5, -34], [-1, -27], [-8, -24], [8, -24], [-4, -16], [5, -16]]) F.put(F.poly([x - 2.4, y - 2], [x + 0.4, y + 5], [x + 2.4, y - 2]), '#c8cede');
    if (!hurt) { F.eye(-4.6, -29, '#ff4a5a', 5, 3); F.eye(5, -29, '#ff4a5a', 5, 3); }
    // iki kapak: menteşeden dışarı açılır, iç yüzünde dikenler
    for (const d of [-1, 1]) { const e = d * (16 - 16 * Math.min(1, o * 1.05) + (o > 0.5 ? (o - 0.5) * -1 : 0)), out = d * 16, tip = out + d * (o * 21 - 16) , sk = o * 6; void e;
      F.put(F.poly([out, -43], [tip, -43 - sk], [tip + d * 1.4, -22 - sk * 0.4], [tip - d * 1.4, -5 + sk], [out - d * 4, -5], [out + d * 1.4, -22]), iron); F.put(F.line(2, [out + (tip - out) * 0.16, -38 - sk * 0.2], [tip - (tip - out) * 0.16, -38 - sk * 0.8]), rust, in_); F.put(F.line(2, [out + (tip - out) * 0.16, -13 + sk * 0.2], [tip - (tip - out) * 0.2, -13 + sk * 0.8]), rust, in_);
      for (const [q, y] of [[0.4, -32], [0.66, -25], [0.4, -19]]) { const x = out + (tip - out) * q; if (o > 0.6) F.put(F.poly([x - 2, y - 2], [x + 5, y + 1], [x - 2, y + 3]), '#dfe4f0'); else F.dot(x - 1, y, dark, 2, 2); } F.put(F.el(out, -36, 2.4), GOLD); F.put(F.el(out - d * 1, -12, 2.4), GOLD); }
    // yüzü: donuk demir maske, başlığı taç gibi
    const H = F.sub(0, -45, -A.deg * 0.35); H.put(H.poly([-14, 5], [-13, -8], [-7, -17], [0, -21], [7, -17], [13, -8], [14, 5]), iron); for (const [k, h] of [[-9, 22], [0, 27], [9, 22]]) H.put(H.poly([k - 3, -14 - (k ? 0 : 3)], [k + w * 0.1, -h], [k + 3, -14 - (k ? 0 : 3)]), rust); H.put(H.el(1, -4, 9.4, 10.4), '#aab0c8'); H.put(H.line(1.4, [1, -8], [1.6, -2], [3, -1]), '#737a98', flat);
    for (const k of [-3, 5.4]) { H.put(H.line(1.8, [k - 2.6, -6], [k + 2.4, -5.4]), INKY, flat); H.put(H.line(1.4, [k, -4], [k + 0.4, 3]), '#d83a4e', flat); } H.put(H.line(1.8, [-1, 3.4], [4, 3]), '#8a2c40', flat); H.put(H.seg([-14, 6], [14, 6], 4), rust); for (const k of [-10, -3, 4, 11]) H.dot(k - 1, 5, GOLD, 2, 2);
  });
})();
