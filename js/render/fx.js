// Piksel efektleri: kıvılcım, toz, halka, kılıç izi, mermi, uçan yazı. Savaş, dizilim ve menü ortak kullanır.
(function () {
  const G = globalThis.G, rnd = (a, b) => a + Math.random() * (b - a);

  // unit(): bir "piksel"in ekrandaki boyu
  function create(unit) {
    const list = [], add = (o) => { list.push({ t: 0, ...o }); };
    const dot = (g, x, y, s, c) => { const p = unit(); g.fillStyle = c; g.fillRect(Math.round(x / p) * p, Math.round(y / p) * p, s * p, s * p); };
    const api = {
      burst(x, y, o = {}) { const p = unit(); for (let i = 0; i < (o.n || 10); i++) { const a = o.up ? rnd(-2.4, -0.7) : rnd(0, 6.28), v = rnd(0.3, 1) * (o.speed || 60) * p * 0.5; add({ k: 'dot', x: x + rnd(-1, 1) * (o.spread || 0), y: y + rnd(-0.5, 0.5) * (o.spread || 0), vx: Math.cos(a) * v, vy: Math.sin(a) * v, gr: (o.grav ?? 90) * p * 0.5, c: o.colors[i % o.colors.length], s: o.size || (i % 3 ? 1 : 2), life: rnd(0.6, 1) * (o.life || 0.5) }); } },
      dust(x, y, n = 6) { api.burst(x, y, { n, colors: ['#d9cdb8', '#a99c8c'], speed: 34, grav: -14, life: 0.45, spread: unit() * 7, up: true }); },
      ring(x, y, r, c, life = 0.4) { add({ k: 'ring', x, y, r, c, life }); },
      slash(x, y, r, angle, c, big) { add({ k: 'slash', x, y, r, angle, c, big, life: 0.2 }); },
      shot(x0, y0, x1, y1, o) { add({ k: 'shot', x0, y0, x1, y1, ...o }); },
      lane(x0, x1, y, c) { add({ k: 'lane', x0, x1, y, c, life: 0.5 }); },
      text(x, y, text, color, big, crit) { // yeni çıkan yazılarla çakışırsa yukarı kayar
        for (let k = 0; k < 5 && list.some((f) => f.k === 'text' && f.t < 0.35 && Math.abs(f.x - x) < 34 && Math.abs(f.y - y) < 15); k++) y -= 16;
        add({ k: 'text', x, y, text, color, big, crit, life: big ? 1.1 : 0.85 }); },
      busy: () => list.length > 0,
      clear() { list.length = 0; },
      draw(g, dt, W) {
        const p = unit();
        for (const f of list) {
          f.t += dt; const q = Math.min(1, f.t / f.life);
          if (f.k === 'dot') { f.vy += f.gr * dt; f.x += f.vx * dt; f.y += f.vy * dt; g.globalAlpha = q > 0.6 ? (1 - q) / 0.4 : 1; dot(g, f.x, f.y, f.s, f.c); }
          else if (f.k === 'ring') { const r = Math.max(p, f.r * (0.3 + q * 0.7)); g.globalAlpha = 1 - q; for (let a = 0; a < 6.28; a += (p * 1.6) / r) dot(g, f.x + Math.cos(a) * r, f.y + Math.sin(a) * r * 0.42, q < 0.4 ? 2 : 1, f.c); }
          else if (f.k === 'slash') { const ca = Math.cos(f.angle), sa = Math.sin(f.angle), d = ca < 0 ? -1 : 1; for (let i = 0; i < 26; i++) { const u = i / 26, a = -1.5 + u * 2.7; if (u > q * 2.4 || u < q * 1.6 - 0.6) continue; const w = Math.sin(u * 3.14) * (f.big ? 5 : 3.4); for (let k = 0; k < w; k++) { const lx = Math.cos(a) * (f.r - k * p), ly = Math.sin(a) * (f.r - k * p) * 0.9 * d; dot(g, f.x + lx * ca - ly * sa, f.y + lx * sa + ly * ca, 1, k < 1 ? '#ffffff' : f.c); } } }
          else if (f.k === 'shot') {
            if (f.aim) { const to = f.aim(); f.x1 = to.x; f.y1 = to.y; } // hedef yürürse mermi onu izler
            const arc = f.arc ? Math.sin(q * Math.PI) * f.arc : 0, x = f.x0 + (f.x1 - f.x0) * q, y = f.y0 + (f.y1 - f.y0) * q - arc;
            if (f.arrow) { const a = Math.atan2(f.y1 - f.y0 - (f.arc ? Math.cos(q * Math.PI) * f.arc * Math.PI : 0), f.x1 - f.x0); for (let i = 0; i < 9; i++) dot(g, x - Math.cos(a) * i * p, y - Math.sin(a) * i * p, i > 6 ? 2 : 1, i < 2 ? '#eef4fa' : i > 6 ? f.color : '#8a5a34'); }
            else { const r = f.r || 2; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1) dot(g, x + i * p, y + j * p, 1, i * i + j * j < r ? '#fff6d8' : f.color); if (Math.random() < dt * 60) api.burst(x, y, { n: 1, colors: [f.color], speed: 12, grav: 0, life: 0.35 }); }
          } else if (f.k === 'lane') { const n = 9; for (let i = 0; i < n; i++) { const u = i / n, w = Math.max(0, 1 - Math.abs(q * 1.5 - u) * 3.2), x = f.x0 + (f.x1 - f.x0) * (u + 0.05), hh = w * 15; for (let k = 0; k < hh; k++) { const half = Math.max(0.6, (1 - k / 15) * 4); for (let z = -half; z < half; z++) dot(g, x + z * p, f.y - k * p, 1, z < 0 ? '#fff0d0' : f.c); } } }
          else if (f.k === 'text') {
            const pop = f.big ? 1 : q < 0.15 ? 0.7 + q * 4 : 1, size = Math.round((f.big ? 14 : f.crit ? 20 : 16) * pop); g.font = `700 ${size}px "Trebuchet MS", sans-serif`; g.textAlign = 'center'; g.lineJoin = 'round'; g.globalAlpha = q > 0.7 ? (1 - q) / 0.3 : 1;
            const half = g.measureText(f.text).width / 2 + 3, x = Math.min(W - half, Math.max(half, f.x)), y = Math.max(16, f.y - Math.sqrt(q) * 26 - (f.big ? 14 : 0)); g.lineWidth = 4; g.strokeStyle = '#17121f'; g.strokeText(f.text, x, y); g.fillStyle = f.color; g.fillText(f.text, x, y);
          }
          g.globalAlpha = 1;
        }
        for (let i = list.length - 1; i >= 0; i--) if (list[i].t >= list[i].life) list.splice(i, 1);
      },
    };
    return api;
  }

  G.fx = { create };
})();
