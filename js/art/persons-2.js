// Yeni ırk ve sınıflardan yol arkadaşlarının kişisel görünümü. Alanlar persons.js'teki gibi.
(function () {
  const { GOLD, BONE, LEATHER, PERSONS, deco } = globalThis.G.pix, { cape, fur } = deco, flat = { line: false };
  Object.assign(PERSONS, {
    borra: { build: { w: 8.4, u: -2, arm: 5 }, mood: 'fierce', pal: ['#6f8fb0', '#3a4a68', '#d8e8f4'], skin: '#dfe4ea', hat: false,
      back(m) { cape(m.S, m, '#3a4a68', 40, 12); },
      body(m) { fur(m.S, m, '#f4f7fa', '#a8b8c8'); m.S.dot(m.X, m.sh + 2, '#5fd4ff', 2, 3); },
      head({ S, H, hy, ex, ey }) { S.put(S.seg(H - 7, hy - 4, H + 7, hy - 5, 2.2), LEATHER); S.dot(H + 3, hy - 6, '#5fd4ff', 2, 2); S.dot(ex + 6, ey - 3, '#b0646a', 1, 3); S.dot(ex - 2, ey + 2, '#b0646a', 1, 2); } }, // tek gözünden geçen yara
    pipa: { build: { u: 0 }, mood: 'cheer', pal: ['#d8785a', '#6a3f86', '#ffe08c'], hair: '#6cbf9c', eye: '#7a5ac8', wing: ['#d8743a', '#ffd98a', '#fff6d8'], hat: false,
      back({ S, H, hy, sway }) { S.put(S.or(S.el(H - 7, hy + 2, 4, 5), S.seg(H - 8, hy + 5, H - 10 - sway * 0.6, hy + 11, 3.4)), '#7ac0a0'); },
      head({ S, H, hy }) { S.put(S.or(S.el(H, hy - 6, 9, 3.6), S.el(H - 1, hy - 9, 5, 4)), '#d8584c'); for (const [x, y] of [[-5, -7], [0, -10], [5, -7]]) S.put(S.el(H + x, hy + y, 1.5, 1.2), '#fff0e0', flat); } }, // mantar şapka
    azra: { build: { w: 7.4, u: -1 }, mood: 'calm', pal: ['#3f3a78', '#241e4a', '#c8b0ff'], skin: '#6a62b8', orb: '#e0c8ff', hat: false,
      back(m) { cape(m.S, m, '#241e4a', 44, 13); for (const [x, y] of [[-10, 14], [-13, 8], [-8, 19]]) m.S.dot(m.X + x, m.sh + y, '#fff6d8'); },
      body({ S, X, sh }) { S.put(S.poly([[X - 8, sh + 2], [X - 5, sh - 4], [X + 5, sh - 4], [X + 8, sh + 2], [X, sh + 5]]), '#c8b0ff'); S.dot(X, sh, '#ffffff', 2, 2); },
      head({ S, H, hy, ex, ey }) { S.put(S.seg(H - 6, hy - 5, H + 7, hy - 5.4, 1.8), GOLD); S.dot(H + 3, hy - 7, '#ffffff', 2, 2); for (const [x, y] of [[-6, 0], [-4, 3]]) S.dot(ex + x, ey + y, '#e0d8ff'); } },
    tilya: { build: { u: -1 }, mood: 'smirk', pal: ['#5a9a4a', '#a83f5c', '#ffd0e0'], skin: '#c98f6a', hair: '#a83f5c', eye: '#5a9a3a', wing: ['#b8487a', '#ffc4d8', '#fff0f6'], hat: false,
      back({ S, H, hy, sway }) { S.put(S.or(S.seg(H - 5, hy - 4, H - 10, hy + 2, 4), S.seg(H - 10, hy + 2, H - 11 - sway, hy + 11, 2.8)), '#a83f5c'); },
      head({ S, H, hy }) { S.put(S.seg(H - 7, hy - 4, H + 7, hy - 5, 2), '#5a8a3a'); for (const [x, c] of [[-5, '#ff9ac0'], [0, '#ffe08c'], [5, '#ff9ac0']]) { S.put(S.el(H + x, hy - 6.4, 2.4, 2.2), c); S.dot(H + x, hy - 7, '#fff6d8'); } } },
    korvan: { build: { w: 9.2, arm: 5.4 }, mood: 'fierce', pal: ['#4a5a8a', '#2f3a5e', '#ffe08c'], skin: '#3f7a8a', hat: false,
      back(m) { cape(m.S, m, '#2f3a5e', 43, 13); },
      head({ S, H, hy }) { S.put(S.seg(H - 7, hy - 4, H + 8, hy - 4.8, 2.6), '#c8d0dc'); S.dot(H + 3, hy - 6, '#ffe66a', 2, 3); S.put(S.poly([[H - 2, hy - 7], [H + 1, hy - 12], [H + 4, hy - 7]]), '#ffe66a'); },
      front({ S, X, sh, w, atk }) { for (const x of [X - w - 1, X - w + 3]) S.put(S.poly([[x - 1.6, sh - 3], [x, sh - 7], [x + 1.6, sh - 3]]), '#ffe08c'); if (!atk) S.dot(X - 4, sh + 7, '#ffe66a', 2, 3); } },
    ulfa: { build: { w: 7, u: 1 }, mood: 'calm', pal: ['#7a6a8a', '#4a3a5e', '#ffffff'], skin: '#4f4a5e', orb: '#e6f0ff', hat: false,
      back(m) { cape(m.S, m, '#4a3a5e', 44, 12); },
      body(m) { fur(m.S, m, '#b8b0c8', '#6a6080'); m.S.put(m.S.cut(m.S.el(m.X + 1, m.sh + 3, 3, 3), m.S.el(m.X + 2.6, m.sh + 2, 2.6, 2.6)), '#ffffff'); },
      head({ S, H, hy, ex, ey }) { S.put(S.poly([[H - 7, hy - 3], [H - 4, hy - 8], [H + 5, hy - 8], [H + 8, hy - 4], [H + 2, hy - 5]]), BONE); S.dot(H + 1, hy - 7, '#4a3a5e', 2, 1); } }, // kurt kafatasından alınlık
    cemre: { build: { w: 6.6, u: -1 }, mood: 'sad', pal: ['#d8a84a', '#a8453a', '#fff0b8'], skin: '#a86a44', hair: '#2f1f22', hat: false,
      back(m) { cape(m.S, m, '#a8453a', 42, 12); m.S.put(m.S.or(m.S.seg(m.H - 6, m.hy - 3, m.H - 11, m.hy + 3, 5), m.S.seg(m.H - 11, m.hy + 3, m.H - 13 - m.sway, m.hy + 13, 3.4)), '#2f1f22'); m.S.dot(m.H - 13, m.hy + 4, GOLD, 4, 2); },
      body({ S, X, sh }) { S.put(S.el(X, sh + 1, 2.8, 2.8), '#ffe066'); S.dot(X, sh, '#ffffff'); },
      head({ S, H, hy }) { S.put(S.seg(H - 7, hy - 4, H + 8, hy - 5, 2.2), GOLD); S.put(S.poly([[H + 1, hy - 5], [H + 3.4, hy - 11], [H + 6, hy - 5]]), '#ffe066'); } },
  });
})();
