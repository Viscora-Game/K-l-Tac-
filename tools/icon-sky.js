// Uygulama simgesinin arka planı: ana menünün gecesi (gök, ay, korlar). Yalnız export-art.js kullanır.
(function () {
  const G = globalThis.G, SKY = ['#17122b', '#2a1d44', '#4a2a55', '#7a3b57', '#b4553f', '#e0843a'], BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const MOON = { edge: '#e39a55', body: '#ffd08a', light: '#ffe2a8', spot: '#eeb26e' };
  const EMBERS = [[-26, 22], [-21, 27], [-12, 24], [-5, 28], [8, 25], [15, 28], [22, 23], [27, 18], [-28, 12]], STARS = [[-24, -24], [-14, -28], [25, -22], [17, -29], [-29, -12], [29, -10]];
  // n: tuval, ortadaki 64 piksel her zaman görünen alandır; fazlası telefonun kırpma payı
  G.iconSky = (r, n) => {
    const c = n / 2, R = 25, my = c - 4;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const t = Math.max(0, Math.min(0.999, (y - c + 32) / 64)) * (SKY.length - 1), i = Math.floor(t), up = t - i > (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      let col = SKY[i + (up ? 1 : 0)]; const d = Math.hypot(x + 0.5 - c, y + 0.5 - my);
      if (d < R) col = d > R - 1.3 ? MOON.edge : Math.hypot(x - c + 5, y - my + 6) < R - 7 ? MOON.light : MOON.body;
      r(x, y, 1, 1, col);
    }
    for (const [x, y, k] of [[-13, -13, 3], [11, -16, 2], [15, -9, 3]]) for (let j = -k; j <= k; j++) for (let i = -k; i <= k; i++) if (i * i + j * j <= k * k) r(c + x + i, my + y + j + 2, 1, 1, MOON.spot);
    for (const [x, y] of STARS) r(c + x, c + y, 1, 1, '#ffe9c0');
    EMBERS.forEach(([x, y], i) => { r(c + x, c + y, i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? '#ffd98a' : '#fff0c0'); });
  };
})();
