// Açılış hikâyesinin ilk yarısı: krallıklar, demirci, taç. (İkinci yarı: shots-fall.js)
// Her çekim: pan (kameranın kaydığı piksel), back(r, W, H) bir kez çizilir, live(k) her karede.
// k: { r, g, W, H, t: geçen süre, q: 0-1 ilerleme, x: kamera kayması, pan, still: hareket azaltılmış }
// warm: sahneden önce, karede bir tane hazırlanacak çizimler (sahne açılırken takılmasın).
// Yere bağlı her şey k.x kadar sola kaymalı. Altyazı şeridi ekranın alt %20'sini örter: ayaklar 0.78H'nin altına inmesin.
(function () {
  const G = globalThis.G, { hash, skyFill, ridge, oval, halo, bird, dot } = G.shapes, kit = G.shotKit;

  // Azhkar'ın ölmeden önceki hâli: sakallı, deri önlüklü bir demirci. Yalnızca burada görünür
  const smith = (pose) => G.pix.humanoid('human', 'warrior', 'hammer', pose, { pal: ['#6b4a3c', '#4a2f2a', '#c98a4a'], skin: '#cf9670', hair: '#5a3428', hat: false,
    body({ S, X, sh, hip }) { S.put(S.poly([[X - 4, sh - 3], [X + 5, sh - 3], [X + 7, hip + 1], [X + 7, hip + 7], [X - 5, hip + 7], [X - 6, hip + 1]]), '#7a4f33'); S.put(S.seg(X - 6, hip - 1, X + 7, hip - 1, 2), '#3a2624'); S.dot(X + 1, hip - 2, '#d99a3e', 2, 2); },
    head({ S, H, hy }) { S.put(S.poly([[H - 5, hy + 2], [H, hy + 4], [H + 8, hy + 3], [H + 7, hy + 9], [H + 3, hy + 12], [H - 2, hy + 9]]), '#5a3428'); S.dot(H + 3, hy + 5, '#2a1c28', 3, 1); S.put(S.seg(H - 7, hy - 3, H + 7, hy - 4, 2), '#8a3f36', { line: false }); } });

  G.shots = {
    kingdoms: { pan: 46,
      back(r, W, H) {
        skyFill(r, W, Math.round(H * 0.72), ['#241a3c', '#3c2850', '#6a3c5c', '#a85a58', '#e08c58', '#f6bc74']);
        for (let i = 0; i < 40; i++) r(Math.floor(hash(i, 5) * W), Math.floor(hash(i, 6) * H * 0.24), 1, 1, i % 4 ? '#6a5c86' : '#d8cbe8');
        const sx = Math.round(W * 0.6), sy = Math.round(H * 0.46); halo(r, sx, sy, 46, '#ffd08a', 0.6); oval(r, sx, sy, 17, 17, '#ffe0a0'); oval(r, sx, sy, 14, 14, '#fff2cc');
        // Kaleler tepelerin arkasından yükselir: önce kale, sonra önündeki sırt
        ridge(r, W, H, H * 0.62, 24, 0.03, 4, '#7a4a62', { peak: true });
        for (const [i, u] of [0.01, 0.2, 0.37, 0.8, 0.965].entries()) kit.castle(r, Math.round(W * u), Math.round(H * 0.61), Math.round(H * 0.72), 0.55, '#62405e', i + 1);
        ridge(r, W, H, H * 0.7, 15, 0.03, 9, '#4a3050');
        for (const [i, u] of [0.09, 0.27, 0.445, 0.68, 0.88].entries()) kit.castle(r, Math.round(W * u), Math.round(H * (0.71 + hash(i, 2) * 0.03)), Math.round(H * 0.82), 0.95, '#33233f', i + 9);
        ridge(r, W, H, H * 0.795, 11, 0.025, 14, '#1f1629');
      },
      live(k) { for (let i = 0; i < 6; i++) bird(k.r, Math.round(((i * 47 + k.t * 9) % (k.W + 20)) - 10), Math.round(k.H * 0.24 + Math.sin(i * 2 + k.t * 0.6) * 7 + i * 3), Math.floor(k.t * 4 + i * 1.7) % 2, '#1a1326'); } },
    forge: { pan: 18, warm: () => [() => G.crownArt(9), ...['idle0', 'windup', 'attack', 'recover'].map((p) => () => kit.bigArt('smith', smith, p))],
      back(r, W, H) {
        const f = Math.round(H * 0.72); G.env.backdrop(r, W, f, 'forge'); r(0, f, W, H - f, '#1d141c');
        for (let i = 0; i < 60; i++) r(Math.floor(hash(i) * W), Math.round(f + 1 + hash(i, 2) * (H - f)), 5, 1, i % 3 ? '#2b1d26' : '#4a2a26');
      },
      live(k) {
        const { r, g, W, H, t } = k, y = Math.round(H * 0.775), f = Math.round(H * 0.72), oven = Math.round((W + k.pan) / 2) - k.x, sx = oven - 58, ax = sx + 38; // sx: demirci, ax: örsün ortası
        const RATE = 0.75, turn = Math.floor(t * RATE), beat = k.still ? 0.4 : (t * RATE) % 1, hot = Math.max(0, 1 - beat * 1.8); // beat 0: çekiç indi
        // ocağın ağzı ve alevler
        const top = Math.round(f * 0.3) + 4, FIRE = ['#7a2a26', '#a83c2a', '#d8602c', '#f08a3c', '#ffb45a'], mouth = (yy) => Math.round(Math.min(29, Math.sqrt((yy - top) * 46)));
        for (let yy = top; yy < f - 3; yy++) { const w = mouth(yy), q = ((yy - top) / (f - top)) * 3.99, n = Math.floor(q); r(oven - w, yy, w * 2, 1, FIRE[n]); for (let x = -w; x < w; x++) if (dot(x + 400, yy, q - n)) r(oven + x, yy, 1, 1, FIRE[n + 1]); }
        for (const [hgt, wide, col] of [[0.44, 9, '#f0843a'], [0.32, 7, '#ffb850'], [0.19, 5, '#fff0b8']]) for (let i = 0; i < 6; i++) { // üst üste sivri diller: dıştan içe açılır
          const h = f * hgt * (0.72 + 0.28 * Math.sin(t * 5 + i * 2.3) * Math.cos(t * 3.1 + i)), x0 = -23 + i * 9.2; for (let j = 0; j < h; j++) { const w = wide * (1 - j / h) ** 0.7, x = x0 + Math.sin(t * 6 + i + j * 0.12) * (j / h) * 4, m = mouth(f - 4 - j), a = Math.max(-m, x - w), b = Math.min(m, x + w); if (b > a) r(oven + a, f - 4 - j, b - a, 1, col); }
        }
        kit.glow(k, ax, y - 24, 90, '255,150,70', 0.22 + hot * 0.25);
        // örs: tabla, boyun, ayak
        G.field.shadow(g, ax, y, 96); const at = y - 20; r(ax - 9, at + 6, 18, 8, '#3c3546'); r(ax - 15, y - 6, 30, 6, '#4a4254'); r(ax - 15, y - 6, 30, 1, '#7a708a'); r(ax - 18, at, 40, 7, '#5f566c'); r(ax + 22, at + 1, 5, 3, '#5f566c'); r(ax - 18, at, 40, 2, '#b8aec6'); r(ax - 18, at + 6, 40, 1, '#332c3c');
        // dövülen taç: vuruştan sonra akkor, sonra soğur
        const c = G.crownArt(9), heat = P(c, hot); g.drawImage(heat, ax - c.cx, at - 1 - c.base + 1);
        kit.big(k, 'smith', smith, k.still ? 'idle0' : beat < 0.14 ? 'attack' : beat < 0.26 ? 'recover' : beat < 0.52 ? 'idle0' : 'windup', sx, y);
        if (!k.still && beat < 0.7) for (let i = 0; i < 18; i++) { const a = -0.25 - hash(i, turn) * 2.6, v = 35 + hash(i, 4) * 60; r(ax + Math.cos(a) * v * beat, at - 9 + Math.sin(a) * v * beat + 70 * beat * beat, i % 3 ? 1 : 2, 1, i % 2 ? '#ffe9a4' : '#ff9a4a'); }
      } },
    crown: { pan: 0,
      back(r, W, H) {
        const cx = Math.round(W / 2), cy = Math.round(H * 0.45); r(0, 0, W, H, '#0f0b17');
        halo(r, cx, cy, Math.round(H * 0.95), '#4a1e30', 0.8); halo(r, cx, cy, Math.round(H * 0.6), '#8a3428', 0.6); halo(r, cx, Math.round(H * 0.6), Math.round(H * 0.32), '#e07a3a', 0.35);
      },
      live(k) {
        const { r, g, W, H, t } = k, c = G.crownArt(Math.round(H * 0.31)), x = Math.round(W / 2) - c.cx, y = Math.round(H * 0.7) - c.base + (k.still ? 0 : Math.round(Math.sin(t * 1.1) * 2)), beat = k.still ? 0.5 : 0.5 + Math.sin(t * 2.4) * 0.5;
        for (let i = 0; i < 26; i++) { const q = (hash(i, 1) + (k.still ? 0 : t * (0.05 + hash(i, 2) * 0.06))) % 1; r(W / 2 + (hash(i, 7) - 0.5) * H * 1.3 + Math.sin(q * 7 + i) * 5, H * (0.85 - q * 0.85), 1 + (i % 4 === 0), 1 + (i % 4 === 0), i % 3 ? '#c8482a' : '#ffa04a'); }
        g.drawImage(c.cv, x, y);
        if (!k.still) g.drawImage(shine(c, ((t * 0.38) % 1.7) * (c.W + c.H * 0.5) - c.H * 0.5), x, y);
        for (const [i, [gx, gy]] of c.gems.entries()) kit.glow(k, x + gx, y + gy, i === 4 ? 22 : 11, i === 2 || i === 3 ? '110,240,210' : '255,90,60', (i === 4 ? 0.5 : 0.35) * beat);
      } },
  };

  // Tacın üstünden geçen eğik parıltı ve dövülürkenki akkor renk; aynı küçük tuval her karede yeniden kullanılır
  const pads = new Map();
  function over(c, name, paint) {
    if (!pads.has(name)) pads.set(name, document.createElement('canvas')); const cv = pads.get(name), g = cv.getContext('2d'); if (cv.width !== c.W || cv.height !== c.H) { cv.width = c.W; cv.height = c.H; } else g.clearRect(0, 0, c.W, c.H);
    g.drawImage(c.cv, 0, 0); g.globalCompositeOperation = 'source-atop'; paint(g, cv); g.globalCompositeOperation = 'source-over'; return cv;
  }
  const P = (c, hot) => over(c, 'heat', (g) => { g.fillStyle = `rgba(255,150,60,${0.15 + hot * 0.65})`; g.fillRect(0, 0, c.W, c.H); });
  function shine(c, at) {
    return over(c, 'shine', (g) => { g.fillStyle = 'rgba(255,246,214,.5)'; for (let y = 0; y < c.H; y++) { const x = Math.round(at + (c.H - y) * 0.5); g.fillRect(x, y, 7, 1); g.fillRect(x + 10, y, 2, 1); } });
  }
})();
