// Sonradan eklenen ırkların kendine özgü parçaları. humanoid.js çizim sırasında çağırır:
// back: gövdenin arkası (kuyruk, kanat), legs: kendi bacağı varsa, skirt: eteğin ucu, face: yüzün üstü (burun, çene), top: başlıktan sonra (kulak, boynuz).
(function () {
  const G = globalThis.G = globalThis.G || {};
  const flat = { line: false }, thin = { flat: true, line: false }, soft = { skin: true }, dim = (c, k = 0.3) => G.pix.blend(c, '#241a2c', k), light = (c, k = 0.35) => G.pix.blend(c, '#ffffff', k);
  // Peri kanadı: koyu kenar, açık zar, damarlar ve uçta benekler. root: omuza bağlandığı yer
  function wing(S, root, pts, [edge, film, spot], veins) {
    const near = (k) => pts.map(([x, y]) => [root[0] + (x - root[0]) * k, root[1] + (y - root[1]) * k]);
    S.put(S.poly(pts), edge); S.put(S.poly(near(0.8)), film, flat);
    for (const i of veins) S.put(S.seg(...root, ...near(0.86)[i], 0.8), edge, thin);
    if (spot) for (const i of veins) { const [x, y] = near(0.9)[i]; S.dot(x, y, spot, 1, 1); }
  }
  G.pix.RACES = {
    wolfkin: {
      back({ S, X, hip, sway }, skin) {
        const d = sway * 0.6; S.put(S.or(S.seg(X - 4, hip + 2, X - 10 - d, hip + 4, 4.4), S.el(X - 13 - d, hip + 1, 4.6, 4.8), S.poly([[X - 17.4 - d, hip + 1], [X - 17 - d, hip - 10], [X - 9 - d, hip - 1]])), skin);
        S.put(S.poly([[X - 16.6 - d, hip - 4], [X - 17 - d, hip - 10], [X - 12 - d, hip - 4], [X - 14 - d, hip - 2.6]]), light(skin, 0.6), flat);
      },
      face({ S, H, hy, ex, ey, atk }, skin) {
        S.put(S.poly([[H - 5, hy - 2], [H - 10, hy + 1], [H - 7.6, hy + 3.4], [H - 10, hy + 7], [H - 5.6, hy + 7], [H - 4, hy + 10.6], [H - 0.6, hy + 7.4], [H - 2.6, hy + 2]]), light(skin, 0.3), soft); // yanak tüyü
        S.put(S.poly([[H + 0.6, hy + 3], [H + 7, hy + 2.2], [H + 10.2, hy + 3.4], [H + 9.8, hy + 6.2], [H + 6, hy + 8.4], [H, hy + 8]]), light(skin, 0.5), soft);
        S.dot(ex + 8, ey + 2, '#241a26', 3, 2); S.dot(ex + 4, ey + 6, dim(skin, 0.6), 5, 1); if (atk) { S.dot(ex + 5, ey + 7, '#8a3038', 3, 1); S.dot(ex + 8, ey + 7, '#fff6dc'); }
        S.put(S.poly([[H - 0.6, hy - 8], [H + 4.6, hy - 8], [H + 3.4, hy - 2.4], [H + 1.6, hy - 2.4]]), dim(skin, 0.24), flat); // alın çizgisi
      },
      top({ S, H, hy }, skin) { for (const [pts, inner, c] of [[[[1, -6.4], [5.6, -14], [7.6, -4.4]], [[3.6, -7], [5.4, -11], [6, -6]], dim(skin, 0.24)], [[[-7.6, -3.4], [-6.4, -14.6], [0, -7]], [[-5.6, -6], [-5.4, -11.4], [-2, -7.4]], skin]]) { const at = (l) => S.poly(l.map(([x, y]) => [H + x, hy + y])); S.put(at(pts), c, soft); S.put(at(inner), '#c98a86', thin); } },
    },
    drake: {
      back({ S, X, hip, sway }, skin) {
        const d = sway * 0.5; S.put(S.or(S.seg(X - 4, hip + 2, X - 10, hip + 7.6, 5.6), S.seg(X - 10, hip + 7.6, X - 15 - d, hip + 8.4, 3.8), S.seg(X - 15 - d, hip + 8.4, X - 18.4 - d, hip + 4, 2.2)), skin, soft);
        S.put(S.poly([[X - 17 - d, hip + 5], [X - 21 - d, hip + 3.4], [X - 18.4 - d, hip - 2], [X - 15.6 - d, hip + 3]]), dim(skin, 0.35), soft); // kuyruk ucu
        for (const [x, y] of [[-8, 3], [-11.6, 5]]) S.put(S.poly([[X + x - 2, hip + y + 1], [X + x - 2.6, hip + y - 3], [X + x + 1.4, hip + y]]), dim(skin, 0.4), flat);
      },
      face({ S, H, hy, ex, ey, atk }, skin) {
        S.put(S.poly([[H, hy + 6], [H + 8.4, hy + 6], [H + 7.6, hy + (atk ? 10 : 8.6)], [H + 1, hy + 9]]), dim(skin, 0.18), soft); // alt çene
        S.put(S.poly([[H + 0.6, hy + 3.4], [H + 6, hy + 2], [H + 9.6, hy + 2.4], [H + 10.6, hy + 4.6], [H + 9.4, hy + 6.8], [H + 0.4, hy + 7]]), light(skin, 0.14), soft);
        S.dot(ex + 8, ey + 3, dim(skin, 0.75), 1, 1); S.dot(ex + 3, ey + 6, dim(skin, 0.62), 6, 1); for (const x of atk ? [4, 6, 8] : [7]) S.dot(ex + x, ey + 7, '#fff6dc');
        S.put(S.seg(H - 2.6, hy - 2.2, H + 6.4, hy - 2.8, 1.6), dim(skin, 0.3), flat); for (const [x, y] of [[-5, 1], [-4, 4], [-6, 3]]) S.dot(ex + x, ey + y, dim(skin, 0.25)); // kaş kemiği, pullar
      },
      top({ S, H, hy }, skin) {
        for (const [x, y, c] of [[5, -0.6, '#b9a57c'], [-2, 0, '#ece0b8']]) S.put(S.or(S.seg(H + x - 1, hy - 6 + y, H + x - 5.4, hy - 9.6 + y, 4), S.seg(H + x - 5.4, hy - 9.6 + y, H + x - 8, hy - 14 + y, 2.6), S.seg(H + x - 8, hy - 14 + y, H + x - 7.6, hy - 16.4 + y, 1.4)), c, soft);
        S.put(S.poly([[H - 5, hy - 1.6], [H - 12, hy - 4], [H - 9.4, hy + 0.6], [H - 12, hy + 4], [H - 5, hy + 4]]), dim(skin, 0.24), soft); // yelpaze kulak
      },
    },
    fae: {
      hover: 10, // etek ve ayak yerden bu kadar yukarıda biter
      back({ S, X, sh, bob, atk, sway, o }) {
        const f = bob * 2.4 - (atk ? 2 : 0), d = sway * 0.4, w = o.wing || ['#3f9fb4', '#c2f0ea', '#ffffff'];
        const up = [[X - 3, sh + 2], [X - 4.6, sh - 8], [X - 9, sh - 15 + f], [X - 15 - d, sh - 17.6 + f], [X - 19.4 - d, sh - 14 + f], [X - 19 - d, sh - 7 + f], [X - 14 - d, sh - 1 + f * 0.5]];
        wing(S, [X - 2, sh + 1], [[X - 3, sh + 1], [X - 12, sh + 1 + f * 0.4], [X - 17.4 - d, sh + 5 + f * 0.4], [X - 17 - d, sh + 11], [X - 12 - d, sh + 15.4], [X - 7.6, sh + 11]], w, [2, 4]);
        wing(S, [X - 2, sh], up, w, [2, 4, 5]);
      },
      legs({ S, X, hip, bob, hurt }, pose, skin, shoe) { // havada asılı ince bacaklar, uçları aşağı bakan pabuçlar
        const k = { walk0: -1.4, pass: -1, passB: -1, walk1: -2, windup: 1, attack: -2.6, recover: -1, cast: 0.6, hurt: 2 }[pose] || 0;
        for (const [x, l] of [[2.4, 9.6], [-1.8, 8 + bob * 0.6]]) { const fx = X + x + k * 1.5, fy = hip + l; S.put(S.or(S.seg(X + x, hip, X + x + 0.7 + k * 0.4, hip + l * 0.5, 2.8), S.seg(X + x + 0.7 + k * 0.4, hip + l * 0.5, fx, fy, 2.4)), skin, soft); S.put(S.poly([[fx - 1.8, fy - 1.6], [fx + 1.6, fy - 1.6], [fx + 2.8, fy + 3.2], [fx - 0.6, fy + 1.8]]), shoe, soft); }
      },
      skirt({ S, X, bob, sway }, y, wide, a, c) { for (const [x, l, col] of [[-0.9, 3.4, c], [0.9, 3.4, c], [-0.5, 5, a], [0.5, 5, a], [0, 5.8, a]]) S.put(S.poly([[X + x * wide - 2.8, y - 2.4], [X + x * wide + 2.8, y - 2.4], [X + x * wide + 2, y + l * 0.5], [X + x * (wide + 1.6) - sway * 0.3, y + l - bob * 0.4], [X + x * wide - 2, y + l * 0.5]]), col, soft); },
      face({ S, ex, ey, hurt, o }) { if (!hurt) for (const x of [ex - 1, ex + 4]) { S.dot(x, ey - 1, '#2a1c28', 2, 4); S.dot(x, ey, '#ffffff'); S.dot(x, ey + 2, o.eye || '#3fa08c', 2, 1); } },
      top({ S, H, hy }, skin) { S.put(S.poly([[H - 3.4, hy], [H - 11, hy - 4.6], [H - 8, hy + 1.4], [H - 4.4, hy + 3.4]]), skin, soft); },
    },
  };
})();
