// 100. bölümün sonundaki sinematik: kırılan kilitler, külün yolculuğu, İlk Kral'ın doğuşu, deniz kıyısı. Biçim için shots-old.js'e bak.
(function () {
  const G = globalThis.G, { hash, skyFill, ridge, halo, haze, oval, dead } = G.shapes, kit = G.shotKit, P = G.sprites, ASH = ['#d8d2d0', '#8a7a86', '#ff9a4a', '#5a4a58'];
  const boss = (kind) => (pose) => G.art.character({ kind }, pose), clamp = (v) => Math.max(0, Math.min(1, v)), ease = (q) => q * q * (3 - 2 * q);
  // Oyuncunun kendi kahramanı ve yanındakiler; kayıt yoksa (ayarlardan izlenirse) varsayılan yolcu
  kit.party = (n) => { const S = G.state, s = S.get(), D = G.data, hero = s && s.chars.hero, out = [hero ? S.lookOf(hero) : { race: 'human', cls: 'rogue', alt: true, id: 'hero' }]; for (const id of ['bram', 'ilyra', 'vesper', 'edda', 'gorrak', 'ira'].slice(0, n - 1)) out.push(S.lookOf({ ...D.recruits[id], id })); return out; };
  const sea = (r, W, y0, y1, a, b, c) => { for (let y = y0; y < y1; y++) r(0, y, W, 1, (y - y0) % 5 === 0 ? b : a); for (let i = 0; i < W / 3; i++) r(Math.floor(hash(i, 21) * W), Math.round(y0 + 2 + hash(i, 22) * (y1 - y0 - 3)), 3 + (i % 6), 1, i % 3 ? b : c); };

  Object.assign(G.shots, {
    // On taç halka hâlinde asılı durur, sırayla kırılıp küle döner
    locks: { pan: 0, warm: () => [() => G.crownArt(12)],
      back(r, W, H) { const cx = Math.round(W / 2), cy = Math.round(H * 0.42); r(0, 0, W, H, '#0f0b17'); halo(r, cx, cy, Math.round(H * 0.95), '#3a1a2c', 0.8); halo(r, cx, cy, Math.round(H * 0.5), '#7a3028', 0.5); },
      live(k) {
        const { r, g, W, H, t } = k, c = G.crownArt(12), cx = W / 2, cy = H * 0.43;
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i / 10) * Math.PI * 2, x = cx + Math.cos(a) * Math.min(W * 0.36, H * 0.78), y = cy + Math.sin(a) * H * 0.27, at = 0.9 + i * 0.42, q = k.still ? (i % 2 ? 0 : 1) : clamp((t - at) / 1.5);
          if (!q) { kit.glow(k, x, y, 16, '255,120,60', 0.3 + Math.sin(t * 3 + i) * 0.12); g.drawImage(c.cv, Math.round(x - c.cx), Math.round(y - c.base + 5)); continue; }
          if (q < 0.18) { r(x - 11, y - 9, 22, 15, '#fff2cc'); continue; }
          for (let n = 0; n < 34; n++) { const s = hash(n, i), d = q * (26 + s * 60); g.globalAlpha = 1 - q; r(x + (hash(n, i + 40) - 0.5) * 20 + d * 0.9, y - (hash(n, i + 80) * 12 + d * (0.3 + s * 0.5)), n % 4 ? 1 : 2, n % 4 ? 1 : 2, n % 3 ? ASH[n % 4] : '#f6c862'); } g.globalAlpha = 1;
        }
      } },
    // Gökte doğuya akan kül ırmağı
    river: { pan: 60,
      back(r, W, H) {
        skyFill(r, W, Math.round(H * 0.62), ['#141328', '#232448', '#3d3a64', '#6a5078', '#a8707a']); for (let i = 0; i < 70; i++) r(Math.floor(hash(i, 5) * W), Math.floor(hash(i, 6) * H * 0.4), 1, 1, i % 4 ? '#5a5c86' : '#d8dcf4');
        const mx = Math.round(W * 0.78); halo(r, mx, Math.round(H * 0.2), 30, '#8a86b8', 0.5); oval(r, mx, Math.round(H * 0.2), 10, 10, '#e8e4f4');
        sea(r, W, Math.round(H * 0.6), H, '#26365e', '#2f4470', '#6a78a8'); haze(r, W, H * 0.54, H * 0.64, '#a8707a', 0.35);
        const land = (x) => H * (0.62 + Math.max(0, (x / W - 0.42) * 1.4)); for (let x = 0; x < W * 0.7; x++) { const y = Math.round(land(x) - Math.sin(x * 0.09) * 2 - hash(x >> 2) * 3); r(x, y, 1, H - y, '#1c1730'); r(x, y, 1, 1, '#4a3c5c'); }
        for (let i = 0; i < 6; i++) dead(r, Math.round(W * (0.04 + i * 0.07)), Math.round(H * 0.62), 20 + Math.round(hash(i, 2) * 14), '#14101f');
      },
      live(k) {
        const { r, W, H, t } = k; for (let i = 0; i < 420; i++) { const v = 0.05 + hash(i, 2) * 0.07, q = (hash(i, 1) + t * v) % 1, x = q * (W + 40) - 20, mid = H * (0.3 - q * 0.1) + Math.sin(q * 7 + t * 0.4) * H * 0.05, w = (hash(i, 3) - 0.5) * H * 0.18 * (0.5 + Math.sin(q * 3.1) * 0.7); r(x, mid + w, i % 5 ? 2 : 3, 1, i % 9 === 0 ? '#ffb35c' : ASH[i % 2]); }
      } },
    // Boş tahtın önünde kül toplanır, İlk Kral ayağa kalkar
    rise: { pan: 0, warm: () => [() => kit.bigArt('ash', boss('ashKing'), 'idle0'), () => kit.bigArt('ash', boss('ashKing'), 'idle1'), () => { rising = null; }],
      back(r, W, H) { const f = Math.round(H * 0.72); G.env.backdrop(r, W, f, 'throne'); r(0, f, W, H - f, '#1a1218'); for (let i = 0; i < 60; i++) r(Math.floor(hash(i) * W), Math.round(f + 1 + hash(i, 2) * (H - f)), 6, 1, i % 3 ? '#2a1c22' : '#4a2a26'); },
      live(k) {
        const { r, g, W, H, t } = k, x = Math.round(W / 2), y = Math.round(H * 0.78), q = k.still ? 1 : clamp((t - 0.6) / 4.2); if (!rising || rising.t > t) rising = { d: G.fx.dissolve(kit.bigArt('ash', boss('ashKing'), 'idle0')) }; rising.t = t;
        kit.glow(k, x, y - 40, 80, '255,120,50', 0.15 + q * 0.3);
        if (q < 1) { if (!k.still) for (let i = 0; i < 150; i++) { const s = (hash(i, 1) + t * (0.25 + hash(i, 2) * 0.25)) % 1, a = hash(i, 3) * 6.28 + s * 3, d = (1 - s) * W * 0.5; g.globalAlpha = s * (1 - q * 0.6); r(x + Math.cos(a) * d, y - 38 + Math.sin(a) * d * 0.45, i % 4 ? 1 : 2, 1, ASH[i % 4]); } g.globalAlpha = 1; rising.d.step(1 - q); G.field.shadow(g, x, y, 110 * q); const cv = rising.d.cv; g.drawImage(cv, Math.round(x - cv.width / 2), Math.round(y - cv.height * (23 / 24))); }
        else { kit.big(k, 'ash', boss('ashKing'), 'idle' + (Math.floor(t * 1.6) % 2), x, y); if (!k.still && t < 5.1) { g.fillStyle = `rgba(255,170,90,${(5.1 - t) * 1.2})`; g.fillRect(0, 0, W, H); } }
        if (!k.still) kit.ash(k, 30, ['#ff9a4a', '#8c3630', '#5a4a52'], -9, 5);
      } },
    // Ekip kıyıda yürür, ufukta uzak bir ışık
    shore: { pan: 30,
      back(r, W, H) {
        skyFill(r, W, Math.round(H * 0.56), ['#2a2348', '#4c3560', '#8a5070', '#d88868', '#f8c888']); const sx = Math.round(W * 0.7), sy = Math.round(H * 0.5); halo(r, sx, sy, 44, '#ffd08a', 0.6); oval(r, sx, sy, 13, 13, '#fff2cc');
        sea(r, W, Math.round(H * 0.55), Math.round(H * 0.74), '#5a4a78', '#7a5c84', '#f0b080'); for (let i = 0; i < 26; i++) r(Math.round(sx - 14 + hash(i, 9) * 28), Math.round(H * 0.56 + i * H * 0.006), 4 + (i % 7), 1, '#ffd8a0');
        ridge(r, W, H, H * 0.725, 4, 0.05, 6, '#8a6a6c'); r(0, Math.round(H * 0.74), W, H, '#6a5058'); for (let i = 0; i < 80; i++) r(Math.floor(hash(i, 1) * W), Math.round(H * (0.75 + hash(i, 2) * 0.2)), 4, 1, i % 3 ? '#5a434e' : '#a07c74');
      },
      live(k) {
        const { r, W, H, t } = k, list = kit.party(5), go = k.still ? 0.7 : ease(clamp(t / 6.5));
        for (let i = 0; i < 9; i++) { const w = Math.sin(t * 1.3 + i) * 5; r(i * (W / 8) + w - 10, H * 0.728 + Math.sin(t * 1.1 + i * 2) * 1.5, W / 11, 1, '#fff2e0'); }
        list.map((look, i) => ({ look, x: W * (-0.1 + go * 0.76) - i * 30, i })).reverse().forEach((a) => kit.actor(k, a.look, Math.round(a.x), Math.round(H * (0.785 - (a.i % 2) * 0.012)), 48, { pose: go < 1 && !k.still ? 'walk' : 'idle', frame: Math.floor(t * (go < 1 ? 7 : 1.8) + a.i) }));
        if (!k.still) kit.ash(k, 26, ['#d8d2d0', '#8a7a86'], 2, -16);
      } },
  });
  let rising = null;
})();
