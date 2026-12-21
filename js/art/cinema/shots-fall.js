// Açılış hikâyesinin ikinci yarısı: ölü ordu, susan krallıklar, Kül Geçidi. Biçim için shots-old.js'e bak.
(function () {
  const G = globalThis.G, { hash, mix, dot, skyFill, ridge, battlement, dead, smoke, haze, halo, oval } = G.shapes, kit = G.shotKit, RANK = ['skeleton', 'skelArcher', 'skeleton', 'boneSpear', 'skeleton'];

  const king = (p) => G.art.character({ kind: 'boneKing' }, p), STEPS = ['walk0', 'pass', 'walk1'];

  Object.assign(G.shots, {
    army: { pan: 26, warm: () => STEPS.flatMap((p) => [() => kit.bigArt('king', king, p), ...[...new Set(RANK)].flatMap((kind) => [() => G.sprites.get({ kind }, p), () => kit.farArt(kind, p)])]),
      back(r, W, H) {
        skyFill(r, W, Math.round(H * 0.7), ['#170f20', '#2c1426', '#561f2c', '#8c3630', '#c25a34']);
        ridge(r, W, H, H * 0.54, 30, 0.035, 6, '#3a1a28', { peak: true }); haze(r, W, H * 0.42, H * 0.6, '#8c3630', 0.4); ridge(r, W, H, H * 0.62, 9, 0.05, 11, '#241220'); r(0, Math.round(H * 0.66), W, H, '#1a0f19');
        for (let i = 0; i < 7; i++) dead(r, Math.round((i / 7) * W + hash(i) * 20), Math.round(H * 0.63), 26 + Math.round(hash(i, 2) * 16), '#1c101c');
        for (let i = 0; i < 90; i++) r(Math.floor(hash(i, 5) * W), Math.round(H * (0.67 + hash(i, 6) * 0.14)), 3 + (i % 4), 1, i % 3 ? '#2a1824' : '#3f1f28');
      },
      live(k) {
        const { W, H } = k, t = k.still ? 0 : k.t, pose = (i, f) => (k.still ? 'idle0' : kit.WALK[Math.floor(t * f + i) % 4]);
        const row = (gap, v, each) => { const n = Math.ceil(W / gap) + 2; for (let i = 0; i < n; i++) each(RANK[i % RANK.length], Math.round(((i * gap + t * v) % (n * gap)) - gap), i); };
        row(23, 7, (kind, x, i) => kit.far(k, kind, pose(i, 5), x, Math.round(H * 0.68)));
        row(34, 12, (kind, x, i) => { G.field.shadow(k.g, x, Math.round(H * 0.735), 48); G.sprites.draw(k.g, { kind }, x, Math.round(H * 0.735), 48, { pose: k.still ? 'idle' : 'walk', frame: Math.floor(t * 6 + i) }); });
        kit.big(k, 'king', king, pose(0, 4.5), Math.round(W * (0.22 + (k.still ? 0.28 : k.q * 0.42))), Math.round(H * 0.785));
        if (!k.still) kit.ash(k, 40, ['#ff9a4a', '#8c3630', '#5a4a52'], -8, 12);
      } },
    silence: { pan: 34,
      back(r, W, H) {
        skyFill(r, W, Math.round(H * 0.7), ['#22202e', '#343244', '#4c4a5c', '#6a6674', '#8a848c']); const sun = [Math.round(W * 0.3), Math.round(H * 0.3)]; halo(r, ...sun, 34, '#a8a2a8', 0.5); oval(r, ...sun, 9, 9, '#a8a2a8'); // külün arkasında sönük güneş
        ridge(r, W, H, H * 0.6, 22, 0.03, 17, '#55525f');
        for (const [i, u] of [0.02, 0.21, 0.385, 0.66, 0.86].entries()) kit.castle(r, Math.round(W * u), Math.round(H * 0.68), Math.round(H * 0.76), 1, '#403d4b', i + 3, true);
        haze(r, W, H * 0.5, H * 0.7, '#8a848c', 0.35); ridge(r, W, H, H * 0.7, 8, 0.04, 23, '#8f8a90'); ridge(r, W, H, H * 0.805, 7, 0.05, 31, '#aaa4a6');
        const cx = Math.round(W * 0.5), y = Math.round(H * 0.765);
        for (let i = 0; i < 11; i++) { // külün altında kalan mezarlar; tacın çevresi boş kalır
          const x = Math.round(((i + 0.5) / 11) * W + (hash(i, 3) - 0.5) * 14), gy = Math.round(H * (0.735 + hash(i, 4) * 0.035)), h = 8 + Math.round(hash(i, 5) * 6); if (Math.abs(x - cx) < 44) continue;
          r(x, gy - h, 9, h, '#5a5664'); r(x + 1, gy - h - 1, 7, 1, '#5a5664'); r(x, gy - h, 1, h, '#7c7884'); r(x + 8, gy - h, 1, h, '#403d4b'); r(x + 1, gy - h - 2, 7, 2, '#d0cac8'); r(x + 4, gy - h + 2, 1, 5, '#403d4b'); r(x + 3, gy - h + 3, 3, 1, '#403d4b'); r(x - 2, gy - 1, 13, 3, '#b8b2b4');
        }
        // külün üstünde yan yatmış taç; önünü kül örter
        const c = G.crownArt(21, 0.16); for (let i = -40; i <= 40; i++) { const h = Math.round(7 * Math.cos((i / 40) * Math.PI / 2) ** 0.8); r(cx + i, y - h, 1, h + 9, '#9d979b'); r(cx + i, y - h, 1, 1, '#c4bebc'); }
        c.px.forEach((v, i) => { if (v) r(cx - c.cx + (i % c.W), y - 2 - c.base + Math.floor(i / c.W), 1, 1, mix(v, '#8a848c', 0.1)); });
        for (let i = -30; i <= 30; i++) { const h = Math.round(3 + 2 * Math.sin(i * 0.13 + 1) + hash(i, 3) + i * 0.1); r(cx + i, y + 2 - h, 1, h + 8, '#aaa4a6'); r(cx + i, y + 2 - h, 1, 1, '#d8d2d0'); }
      },
      live(k) {
        const cx = Math.round((k.W + k.pan) * 0.5) - k.x; kit.glow(k, cx, Math.round(k.H * 0.72), 26, '255,120,60', k.still ? 0.2 : 0.12 + Math.max(0, Math.sin(k.t * 1.4)) * 0.28); // taşlar hâlâ kor gibi
        kit.ash(k, k.still ? 40 : 90, ['#d8d2d0', '#b0aab0', '#ffffff'], 13, 6);
      } },
    gate: { pan: 20,
      back(r, W, H) {
        const f = Math.round(H * 0.74), cx = Math.round(W * 0.64), top = f - 54; G.env.backdrop(r, W, f, 'ash'); r(0, f, W, H - f, '#1c1520');
        for (let i = 0; i < 70; i++) r(Math.floor(hash(i, 1) * W), Math.round(f + 1 + hash(i, 2) * (H - f)), 6, 1, i % 4 ? '#2a2030' : '#4a3038');
        battlement(r, cx - 62, f - 70, 124, f, '#2b2234'); for (const x of [cx - 72, cx + 46]) { battlement(r, x, f - 92, 26, f, '#352a40'); r(x + 22, f - 92, 4, 92, '#2b2234'); r(x + 11, f - 74, 3, 7, '#ffb35c'); r(x + 10, f - 75, 5, 1, '#1a1322'); }
        // kemer: taş çerçeve, içeride aşağı doğru kızaran ışık
        const wide = (y) => Math.round(25 * Math.min(1, Math.sqrt((y + 1) / 20)));
        for (let y = -5; y < 54; y++) { const o = Math.round(30 * Math.min(1, Math.sqrt((y + 6) / 22))), c = Math.floor((y + 5) / 6) % 2 ? '#4a3c56' : '#54465f'; r(cx - o, top + y, o * 2, 1, c); r(cx - o, top + y, 1, 1, '#6b5a76'); }
        const FIRE = ['#1f1220', '#4a1f2a', '#8a3630', '#d0602e', '#ffa24a']; for (let y = 0; y < 54; y++) { const w = wide(y), q = Math.min(3.99, (y / 54) ** 1.2 * 4), i = Math.floor(q); for (let x = -w; x < w; x++) r(cx + x, top + y, 1, 1, FIRE[dot(cx + x + 400, y, q - i) ? i + 1 : i]); }
        // yukarı çekilmiş parmaklık: çubuklar, iki kuşak, sivri uçlar
        for (let x = -20; x <= 20; x += 8) { const y0 = 54 - 54 + Math.ceil(((Math.abs(x) + 1) / 25) ** 2 * 20), len = 19 + (x === 4 ? -6 : 0); r(cx + x - 1, top + y0, 2, Math.max(2, len - y0), '#17111f'); r(cx + x - 1, top + len, 2, 1, '#6b5a76'); if (len === 19) r(cx + x, top + len + 1, 1, 2, '#17111f'); }
        for (const y of [8, 15]) r(cx - wide(y), top + y, wide(y) * 2, 2, '#17111f');
        for (let y = 0; y < 12; y++) for (let x = -26 - y; x < 26 + y; x++) if (dot(cx + x + 400, y, 0.8 - y / 15)) r(cx + x, f + y, 1, 1, y < 4 ? '#a8502e' : '#6a3428'); // eşiğe düşen ışık
      },
      live(k) {
        const { r, g, W, H, t } = k, f = Math.round(H * 0.74), cx = Math.round((W + k.pan) * 0.64) - k.x, go = k.still ? 1 : Math.min(1, k.q * 1.3), a = (v) => { g.globalAlpha = v; };
        if (!k.still) for (const [i, x] of [cx - 59, cx + 59].entries()) smoke(r, (v) => a(v * 0.7), x, f - 94, 46, 6, t, '#5a4a5c', i + 2); a(1); // kulelerden tüten duman
        kit.glow(k, cx, f - 12, 70, '255,140,60', 0.3 + (k.still ? 0 : Math.sin(t * 5) * 0.05));
        kit.actor(k, { race: 'human', cls: 'rogue' }, Math.round(W * (-0.05 + go * 0.56)), Math.round(H * 0.78), 48, { pose: go < 1 ? 'walk' : 'idle', frame: Math.floor(t * (go < 1 ? 7 : 1.8)) });
        if (!k.still) kit.ash(k, 36, ['#ff9a4a', '#8a7a86', '#5a4a58'], 7, 6);
      } },
  });
})();
