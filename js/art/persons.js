// Yol arkadaşlarının kişisel görünümü: renkler, saç ve üstüne eklenen parçalar.
// back / body / head / front: humanoid.js'in çizim sırasındaki ek noktalar. m: gövde ölçüleri (X gövde, H baş, sh omuz, hy baş merkezi...).
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { GOLD, BONE, LEATHER, STEEL } = G.pix, flat = { line: false };
  const horn = (S, x, y, d, c) => S.put(S.or(S.seg(x, y, x + d * 4, y - 3, 3.4), S.seg(x + d * 4, y - 3, x + d * 5, y - 8, 2.2)), c);
  const cape = (S, m, c, len = 44, wide = 13) => S.put(S.poly([[m.X - 5, m.sh - 3], [m.X + 4, m.sh - 3], [m.X + 1, len], [m.X - wide - m.sway, len - 1], [m.X - m.w - 3, m.sh + 5]]), c);
  const fur = (S, m, c, d) => { S.put(S.or(...[-8, -4.5, -1, 2.5, 6].map((x, i) => S.el(m.X + x, m.sh - 2.4 + (i % 2), 3, 2.7))), c); for (const x of [-8, -3, 2, 6]) S.dot(m.X + x, m.sh - 1, d, 1, 2); };

  G.pix.deco = { cape, fur, horn }; // persons-2.js de kullanır
  G.pix.PERSONS = {
    // Hikâye kişileri (savaşmazlar): külden kız ve İlk Kral'ın insan hâli
    maren: { arm: 'none', pal: ['#b8aeb4', '#8a7a86', '#ff9a4a'], skin: '#cfc4c6', hair: '#6a5c68', hat: false,
      back(m) { m.S.put(m.S.or(m.S.seg(m.H - 5, m.hy - 2, m.H - 9, m.hy + 8, 6), m.S.seg(m.H - 9, m.hy + 8, m.H - 11 - m.sway, m.hy + 17, 4)), '#6a5c68'); },
      body({ S, X, sh, hip }) { S.dot(X - 4, hip + 3, '#ff9a4a', 1, 2); S.dot(X + 5, hip + 6, '#ff9a4a', 1, 1); S.dot(X - 1, sh + 8, '#ffd24a', 1, 1); },
      head({ S, H, hy, ex, ey }) { S.dot(ex + 4, ey, '#ff9a4a', 2, 2); S.put(S.seg(H - 7, hy - 4, H + 6, hy - 5, 1.6), '#8a7a86'); } },
    aldren: { arm: 'none', pal: ['#8a7a86', '#a02f2c', '#d9b070'], skin: '#d8c4b8', hair: '#c8c0c4', beard: '#c8c0c4', hat: false },
    bram: { build: { w: 9.4, arm: 5.4 }, mood: 'cheer', pal: ['#8493a8', '#3f6350', '#dda63c'], hat: false,
      back({ S, X, sh }) { S.put(S.seg(X - 12, sh + 1, X - 12, sh + 8, 7), '#7a4f33'); S.put(S.seg(X - 14, sh - 3, X - 8, sh - 3, 5), '#b9a27c'); },
      head({ S, H, hy, R }) {
        S.put(S.cut(S.el(H - 0.4, hy - 2, R + 1.4, R), S.box(0, hy - 2.6, 48, 30)), '#7c8aa0'); S.put(S.seg(H - 8, hy - 3, H + 8, hy - 3, 2.4), GOLD); S.dot(Math.round(H) + 2, Math.round(hy) - 9, GOLD, 1, 11);
        horn(S, H - 6, hy - 5, -1, BONE); horn(S, H + 6, hy - 6, 1, BONE);
        for (const x of [-1, 5]) { S.put(S.seg(H + x, hy + 9, H + x, hy + 15, 2.8), '#c9582b'); S.dot(H + x - 1, hy + 12, GOLD, 3, 1); }
      } },
    ilyra: { build: { w: 5.6, u: -2 }, mood: 'calm', pal: ['#3f8068', '#6b4a2e', '#e8d28a'], hair: '#f3e3ae', hat: false,
      back(m) { cape(m.S, m, '#2f5f52', 41, 11); m.S.put(m.S.or(m.S.seg(m.H - 6, m.hy - 4, m.H - 12, m.hy + 3 + m.bob, 5), m.S.seg(m.H - 12, m.hy + 3 + m.bob, m.H - 11 - m.sway, m.hy + 13, 3.6)), '#f3e3ae'); },
      body({ S, X, sh }) { S.put(S.poly([[X - 6, sh - 3], [X + 6, sh - 3], [X + 3, sh + 1], [X - 5, sh + 2]]), '#e8d28a'); },
      head({ S, H, hy }) { S.put(S.seg(H - 7, hy - 4, H + 7, hy - 4.6, 1.8), '#3f8068'); for (const [x, y] of [[-3, -8], [0, -10], [3, -8]]) S.put(S.poly([[H + x - 2, hy + y + 4], [H + x, hy + y], [H + x + 2, hy + y + 4]]), '#7cc47a', flat); S.dot(H + 4, hy - 5, '#e8d28a', 2, 2); } },
    edda: { build: { w: 7.6, arm: 4.4 }, mood: 'cheer', pal: ['#efe3cc', '#3f8088', '#dda63c'], hair: '#9c4a2c', hat: false,
      back({ S, H, hy, bob }) { S.put(S.el(H - 8, hy + 4 + bob, 4, 4.6), '#9c4a2c'); },
      body({ S, X, sh, hip }) {
        S.put(S.poly([[X - 9, sh + 3], [X - 6, sh - 4], [X + 6, sh - 4], [X + 9, sh + 2], [X + 1, sh + 5]]), '#3f8088'); S.dot(X, sh + 1, GOLD, 3, 3); S.dot(X + 1, sh + 2, '#fff2cc');
        S.put(S.seg(X - 6, hip + 1, X - 6, hip + 4, 6), LEATHER); S.dot(X - 8, hip, '#c9a262', 4, 1); S.dot(X - 7, hip + 2, '#d6483f', 2, 2);
      },
      head({ S, H, hy }) { S.put(S.seg(H - 7, hy - 4, H + 8, hy - 4.6, 2.6), '#f6efe0'); S.dot(H + 3, hy - 6, '#d6483f', 1, 3); S.dot(H + 2, hy - 5, '#d6483f', 3, 1); } },
    gorrak: { build: { w: 9.8, arm: 6 }, mood: 'fierce', pal: ['#86705c', '#8e3b34', '#e0d2ac'], hat: false,
      back(m) { cape(m.S, m, '#5b4636', 38, 13); },
      body(m) { const { S, X, sh } = m; fur(S, m, '#b09a7c', '#6d5a48'); for (const [x, y] of [[-3, 3], [0, 4], [3, 3]]) S.put(S.poly([[X + x - 1, sh + y - 1], [X + x + 1.4, sh + y - 1], [X + x, sh + y + 3]]), BONE, flat); },
      head({ S, H, hy, ex, ey }) { S.put(S.or(S.seg(H - 3, hy - 7, H - 5, hy - 13, 3.4), S.seg(H - 5, hy - 13, H - 11, hy - 11, 3.4)), '#2c2530'); S.dot(H - 5, hy - 10, '#c0453a', 4, 2); for (const y of [2, 4]) S.dot(ex - 2, ey + y, '#c0453a', 3, 1); S.dot(ex + 5, ey + 2, '#c0453a', 2, 1); S.dot(H - 9, hy + 2, GOLD, 2, 2); } },
    vesper: { build: { w: 5.8, u: -2 }, mood: 'calm', pal: ['#3f4a7c', '#6a3f86', '#8fe0d0'], hair: '#d5dbe6', orb: '#7fe0d0', hat: false,
      back(m) { cape(m.S, m, '#2c2c4e', 45, 13); m.S.put(m.S.seg(m.H - 5, m.hy - 2, m.H - 9 - m.sway * 0.5, m.hy + 14, 5), '#d5dbe6'); },
      body({ S, X, sh }) { S.put(S.poly([[X - 9, sh + 1], [X - 8, sh - 7], [X - 3, sh - 3], [X + 5, sh - 3], [X + 9, sh - 6], [X + 8, sh + 1], [X, sh + 4]]), '#6a3f86'); S.dot(X + 1, sh + 1, '#8fe0d0', 2, 2); for (let i = 0; i < 4; i++) S.dot(X - 5 + i * 3, sh + 8 + (i % 2), '#9aa6ba', 2, 1); },
      head({ S, H, hy }) { S.put(S.poly([[H - 7, hy - 4], [H - 8, hy - 9], [H - 4, hy - 7], [H - 1, hy - 12], [H + 2, hy - 7], [H + 6, hy - 9], [H + 7, hy - 4]]), '#8b93ad'); S.dot(H - 2, hy - 7, '#8fe0d0', 2, 2); } },
    zahir: { build: { w: 6.4 }, mood: 'smirk', pal: ['#d0aa6c', '#8a3f36', '#3fa7a0'], skin: '#b97c50', hat: false,
      back({ S, X, H, hy, sh, sway }) { S.put(S.or(S.seg(H - 5, hy + 6, X - 14 - sway, sh + 2, 4), S.seg(X - 14 - sway, sh + 2, X - 17 - sway * 1.5, sh + 9, 3)), '#3fa7a0'); },
      body({ S, X, sh, hip }) { S.put(S.poly([[X - 6, hip], [X + 7, hip], [X + 5, hip + 6], [X, hip + 4], [X - 5, hip + 6]]), '#8a3f36'); S.dot(X - 2, sh + 4, GOLD, 2, 2); S.dot(X + 1, sh + 6, GOLD, 2, 2); },
      head({ S, H, hy }) { S.put(S.or(S.el(H - 0.5, hy - 6, 9, 5), S.el(H - 5, hy - 2, 4, 5)), '#efe0c0'); S.put(S.seg(H - 8, hy - 5, H + 7, hy - 8, 2), '#8a3f36', flat); S.put(S.seg(H - 7, hy - 2.4, H + 8, hy - 3.6, 1.6), '#c9b48a', flat); S.dot(H + 3, hy - 9, GOLD, 3, 4); S.dot(H + 4, hy - 8, '#e0474c', 1, 2); } },
    sigrun: { build: { w: 8.2 }, mood: 'fierce', pal: ['#6f9cc0', '#e8edf2', '#dff0fa'], skin: '#efc0a0', hair: '#ecd07a', hat: false, beard: false,
      back(m) { cape(m.S, m, '#46698c', 43, 13); m.S.put(m.S.or(m.S.seg(m.H - 7, m.hy, m.H - 11, m.hy + 8, 4), m.S.seg(m.H - 11, m.hy + 8, m.H - 10 - m.sway, m.hy + 15, 3)), '#ecd07a'); m.S.dot(m.H - 13, m.hy + 9, '#5fc4e8', 4, 2); },
      body(m) { fur(m.S, m, '#f2f5f8', '#b8c8d8'); m.S.dot(m.X, m.sh + 1, '#5fd4ff', 3, 3); m.S.dot(m.X, m.sh + 1, '#ffffff'); },
      head({ S, H, hy }) { S.put(S.seg(H - 7, hy - 4, H + 8, hy - 4.4, 2.4), '#c9d6e4'); for (const [x, d] of [[-7, -1], [6, 1]]) S.put(S.poly([[H + x, hy - 3], [H + x + d * 6, hy - 11], [H + x + d * 1, hy - 8]]), '#f2f5f8'); S.dot(H + 3, hy - 5, '#5fd4ff', 2, 2); } },
    mirel: { build: { u: 2 }, mood: 'calm', pal: ['#5d9a80', '#7a4a86', '#d6f0a0'], hair: '#7a4a86', orb: '#b8f46a', hat: false,
      back(m) { cape(m.S, m, '#46305e', 42, 11); },
      body({ S, X, sh }) { S.put(S.poly([[X - 8, sh + 2], [X - 5, sh - 4], [X + 5, sh - 4], [X + 8, sh + 2], [X + 3, sh + 4], [X, sh + 2], [X - 4, sh + 5]]), '#7a4a86'); for (const [x, y] of [[-4, 12], [-7, 16], [6, 13]]) { S.put(S.el(X + x, sh + y, 2.2, 1.5), '#d8587c', flat); S.dot(X + x, sh + y + 1, '#efe3cc', 1, 2); } },
      head({ S, H, hy }) { S.put(S.cut(S.el(H, hy - 4, 13, 10), S.box(0, hy - 4.4, 48, 30)), '#b0446e'); S.put(S.el(H, hy - 4.2, 13, 2), '#efd6c6'); for (const [x, y, r] of [[-7, -8, 2], [0, -11, 2.4], [7, -8, 1.8]]) S.put(S.el(H + x, hy + y, r, r * 0.8), '#f6e2ea', flat); } },
    karduk: { build: { u: 1, w: 9.6, arm: 5.8 }, mood: 'fierce', pal: ['#5a4e5e', '#7a2f28', '#f08a3c'], hat: false,
      body({ S, X, sh, hip }) { S.put(S.or(S.seg(X - 2, sh + 1, X + 2, sh + 4, 1.4), S.seg(X + 2, sh + 4, X - 1, hip - 3, 1.4)), '#ffb04a', { flat: true, line: false }); },
      head({ S, H, hy, R }) { S.put(S.cut(S.el(H - 0.4, hy - 1, R + 1.6, R + 1.2), S.poly([[H - 3, hy - 2.6], [H + 12, hy - 2.6], [H + 12, hy + 12], [H - 3, hy + 12]])), '#5a4e5e'); S.put(S.seg(H - 7, hy - 3, H + 8, hy - 3, 2), '#f08a3c'); horn(S, H - 5, hy - 6, -1, '#2f2734'); horn(S, H + 5, hy - 7, 1, '#2f2734'); S.dot(H + 1, hy - 8, '#ffb04a', 3, 2); },
      front({ S, X, sh, w, atk }) { for (const x of [X - w - 1, X - w + 3]) S.put(S.poly([[x - 1.6, sh - 3], [x, sh - 8], [x + 1.6, sh - 3]]), '#2f2734'); if (!atk) S.dot(X - 4, sh + 7, '#ffe08c', 2, 3); } },
    ira: { build: { u: -2, w: 5.8 }, mood: 'sad', pal: ['#5a5480', '#7a3fa0', '#d3c2f5'], skin: '#c3c4d8', hair: '#2a2240', steel: '#b79be8', hat: false,
      back(m) { cape(m.S, m, '#38245a', 45, 14); m.S.put(m.S.or(m.S.seg(m.H - 5, m.hy - 3, m.H - 10, m.hy + 6, 6), m.S.seg(m.H - 10, m.hy + 6, m.H - 12 - m.sway, m.hy + 15, 4)), '#2a2240'); },
      body({ S, X, sh }) { S.put(S.poly([[X - 2, sh], [X + 2, sh - 1], [X + 4, sh + 3], [X, sh + 7], [X - 3, sh + 3]]), '#c98cff'); S.dot(X, sh + 2, '#ffffff', 1, 2); },
      head({ S, H, hy, ex, ey }) { S.put(S.poly([[H + 1, hy - 3], [H + 9, hy - 3], [H + 7, hy + 3], [H + 3, hy + 2]]), '#e8e2f4'); S.dot(ex + 4, ey, '#c98cff', 2, 2); S.put(S.seg(H - 7, hy - 4, H + 8, hy - 5, 1.8), '#d3c2f5'); S.dot(H - 5, hy - 5, '#c98cff', 2, 2); } },
    // İkinci yüz bölümün yoldaşları
    naela: { build: { w: 6, arm: 3.6 }, mood: 'smirk', pal: ['#2f6f78', '#22405a', '#f2c86a'], skin: '#a87450', hair: '#1f3a48', steel: '#bfe8ec', hat: false,
      back(m) { cape(m.S, m, '#22405a', 40, 11); m.S.put(m.S.or(m.S.seg(m.H - 6, m.hy - 3, m.H - 11, m.hy + 4 + m.bob, 4.4), m.S.seg(m.H - 11, m.hy + 4 + m.bob, m.H - 12 - m.sway, m.hy + 13, 2.8)), '#1f3a48'); m.S.dot(m.H - 13, m.hy + 6, '#f2c86a', 4, 2); },
      body({ S, X, sh, hip }) { S.put(S.seg(X - 6, sh - 1, X + 6, hip - 2, 2.2), '#8a5a3a', flat); S.dot(X, sh + 4, GOLD, 2, 2); S.put(S.poly([[X - 6, sh - 3], [X + 6, sh - 3], [X + 2, sh + 2], [X - 4, sh + 1]]), '#7fd8e0'); },
      head({ S, H, hy, ex, ey }) { S.put(S.seg(H - 7, hy - 4, H + 8, hy - 4.6, 2.6), '#d8584c'); S.put(S.poly([[H - 7, hy - 5], [H - 13, hy - 2], [H - 11, hy + 1], [H - 7, hy - 2]]), '#d8584c'); S.dot(ex - 1, ey + 3, '#7fd8e0', 3, 1); S.dot(H - 8, hy + 3, GOLD, 2, 2); } },
    urga: { build: { w: 7.8, arm: 4.8 }, mood: 'smirk', pal: ['#7a6a48', '#a8482f', '#ece0b8'], hair: '#8a2f2a', hat: false,
      back(m) { cape(m.S, m, '#6a4a30', 37, 12); m.S.put(m.S.or(m.S.seg(m.H - 5, m.hy - 5, m.H - 12, m.hy - 1, 5), m.S.seg(m.H - 12, m.hy - 1, m.H - 14 - m.sway, m.hy + 11, 4)), '#8a2f2a'); m.S.dot(m.H - 15, m.hy + 3, BONE, 5, 2); },
      body(m) { const { S, X, sh } = m; fur(S, m, '#d8c49a', '#8a7450'); S.put(S.seg(X - 5, sh + 3, X + 5, sh + 9, 1.8), LEATHER, flat); },
      head({ S, H, hy, ex, ey }) { S.put(S.or(S.seg(H - 6, hy - 6, H - 8, hy - 13, 2.6), S.seg(H - 2, hy - 7, H - 2, hy - 15, 2.6), S.seg(H + 2, hy - 7, H + 4, hy - 13, 2.6)), '#d8584c'); S.put(S.seg(H - 7, hy - 5, H + 7, hy - 5.4, 2.4), LEATHER); S.dot(H + 2, hy - 6, BONE, 2, 2); S.dot(ex - 3, ey + 2, '#ece0b8', 9, 1); } },
    torgrim: { build: { w: 9.6, arm: 5.8 }, mood: 'fierce', pal: ['#a87838', '#5a3440', '#ffd24a'], hair: '#e8e0d0', beard: '#e8e0d0', hat: false,
      back(m) { cape(m.S, m, '#5a3440', 42, 13); },
      body({ S, X, sh, hip }) { S.put(S.box(X - 7, hip - 2, 14, 3), LEATHER); S.dot(X - 1, hip - 2, GOLD, 3, 3); },
      head({ S, H, hy, R }) { S.put(S.cut(S.el(H - 0.4, hy - 2, R + 1.4, R + 0.4), S.box(0, hy - 2.8, 48, 30)), '#d8a04c'); S.put(S.seg(H - 8, hy - 3, H + 8, hy - 3, 2.2), '#8a5a2a'); S.put(S.or(S.seg(H - 3, hy - 10, H + 4, hy - 10, 3.4), S.seg(H - 6, hy - 9, H - 10, hy - 4, 3)), '#c0453a'); S.dot(H + 3, hy - 6, '#5fd4ff', 2, 2); } },
    selin: { build: { u: 1, w: 6.4 }, mood: 'cheer', pal: ['#c8567a', '#3f3a70', '#ffe08c'], hair: '#5a3424', orb: '#ff9ac0', hat: false,
      back(m) { cape(m.S, m, '#3f3a70', 44, 12); m.S.put(m.S.or(m.S.el(m.H - 6, m.hy + 2, 5, 7), m.S.seg(m.H - 8, m.hy + 5, m.H - 11 - m.sway, m.hy + 15, 5)), '#5a3424'); },
      body({ S, X, sh, hip }) { S.put(S.poly([[X - 8, sh + 2], [X - 5, sh - 4], [X + 5, sh - 4], [X + 8, sh + 2], [X, sh + 5]]), '#f4ead6'); S.dot(X, sh + 1, '#ffe08c', 2, 3); S.put(S.box(X - 6, hip - 4, 12, 2), GOLD, flat); },
      head({ S, H, hy }) { S.put(S.or(S.el(H - 0.5, hy - 5.4, 9, 4.6), S.el(H - 7, hy - 5, 4, 4)), '#3f3a70'); S.put(S.seg(H - 8, hy - 4, H + 8, hy - 4.6, 1.8), GOLD, flat); S.dot(H - 9, hy - 8, '#ffe08c', 2, 2); S.dot(H - 9, hy + 3, '#ffe08c', 1, 3); } },
    nox: { build: { u: -2, w: 5.4 }, mood: 'smirk', pal: ['#3a3448', '#241e30', '#b8f46a'], skin: '#a8b4a4', hair: '#e4e8dc', steel: '#c8d8a8', hat: false,
      back(m) { cape(m.S, m, '#241e30', 46, 14); },
      body({ S, X, sh, hip }) { S.put(S.poly([[X - 9, sh + 2], [X - 6, sh - 5], [X + 6, sh - 5], [X + 9, sh + 1], [X + 2, sh + 4], [X - 3, sh + 6]]), '#241e30'); for (let i = 0; i < 3; i++) S.dot(X - 4 + i * 4, hip - 4, '#b8f46a', 1, 3); S.dot(X + 5, sh + 6, BONE, 2, 2); },
      head({ S, H, hy, R, ex, ey }) { S.put(S.cut(S.or(S.el(H - 1, hy - 1, R + 2, R + 2), S.seg(H - 6, hy - 6, H - 10, hy - 9, 3)), S.poly([[H - 1, hy - 3.6], [H + 13, hy - 5], [H + 13, hy + 12], [H - 1, hy + 9]])), '#3a3448'); S.put(S.poly([[ex - 3, ey + 2], [ex + 5, ey + 2], [ex + 4, ey + 7], [ex - 2, ey + 7]]), '#241e30', flat); S.dot(ex, ey, '#b8f46a', 2, 2); } },
    liora: { build: { w: 6.4 }, mood: 'cheer', pal: ['#f4ead6', '#d8903c', '#ffe066'], skin: '#d8a478', hair: '#f0b04a', hat: false,
      back(m) { cape(m.S, m, '#d8903c', 43, 11); m.S.put(m.S.or(m.S.seg(m.H - 6, m.hy - 3, m.H - 10, m.hy + 6, 5), m.S.seg(m.H - 10, m.hy + 6, m.H - 11 - m.sway, m.hy + 16, 3.6)), '#f0b04a'); const c = '#ffe066'; for (let i = 0; i < 7; i++) { const q = 3.6 + i * 0.45; m.S.put(m.S.seg(m.H + Math.cos(q) * 10, m.hy - 2 + Math.sin(q) * 10, m.H + Math.cos(q) * 13.4, m.hy - 2 + Math.sin(q) * 13.4, 1.6), c, flat); } },
      body({ S, X, sh, hip }) { S.put(S.poly([[X - 9, sh + 2], [X - 6, sh - 4], [X + 6, sh - 4], [X + 9, sh + 1], [X, sh + 6]]), '#d8903c'); S.put(S.el(X, sh + 2, 2.6, 2.6), '#ffe066'); S.dot(X, sh + 1, '#ffffff'); S.put(S.box(X - 1.5, sh + 6, 3, hip - sh - 4), '#ffe066', flat); },
      head({ S, H, hy }) { S.put(S.seg(H - 7, hy - 4, H + 8, hy - 4.6, 2.2), '#ffe066'); S.put(S.el(H + 4, hy - 6, 2.4, 2.4), '#ff9a3a'); S.dot(H + 3, hy - 7, '#fff6c8'); } },
  };
})();
