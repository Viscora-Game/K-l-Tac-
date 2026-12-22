// Yetenek simgeleri (20×20). Adları js/data/characters.js ve js/data/ults.js'teki yetenek adlarıdır.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, GOLD, STEEL } = G.pix, flat = { line: false }, FIRE = '#e2562a', GLOW = '#ffd24a', ICE = '#9af0f4', TOXIC = '#7fd05a', NIGHT = '#8a5ac0';
  const sword = (S, x0, y0, x1, y1, c = STEEL) => { const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), a = x0 + dx * 0.24, b = y0 + dy * 0.24; S.put(S.seg(x0, y0, x1, y1, 2.6), c); S.put(S.seg(a - (dy / m) * 3.2, b + (dx / m) * 3.2, a + (dy / m) * 3.2, b - (dx / m) * 3.2, 2), GOLD); };
  const arrow = (S, x0, y0, x1, y1, tip = STEEL) => { const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), u = dx / m, v = dy / m; S.put(S.seg(x0, y0, x1, y1, 1.8), '#b98a55'); S.put(S.poly([[x1 + u * 2.4, y1 + v * 2.4], [x1 - u * 2.6 - v * 3, y1 - v * 2.6 + u * 3], [x1 - u * 2.6 + v * 3, y1 - v * 2.6 - u * 3]]), tip); S.put(S.or(S.seg(x0, y0, x0 - u - v * 2, y0 - v + u * 2, 1.4), S.seg(x0, y0, x0 - u + v * 2, y0 - v - u * 2, 1.4)), '#e2553d', flat); };
  const shield = (S, x, y, k, c) => S.put(S.poly([[x - 6 * k, y - 6 * k], [x, y - 8 * k], [x + 6 * k, y - 6 * k], [x + 5.4 * k, y + 2 * k], [x, y + 8 * k], [x - 5.4 * k, y + 2 * k]]), c);
  const arc = (S, x, y, r, c, dx, dy) => S.put(S.cut(S.el(x, y, r, r), S.el(x + dx, y + dy, r, r)), c);
  const drop = (S, x, y, k, c) => S.put(S.or(S.el(x, y, 2.6 * k, 2.6 * k), S.poly([[x - 2.4 * k, y - k], [x, y - 5 * k], [x + 2.4 * k, y - k]])), c);
  const rays = (S, x, y, a, b, n, c, from = 0, span = Math.PI * 2) => { for (let i = 0; i < n; i++) { const t = from + (span * i) / n; S.put(S.seg(x + Math.cos(t) * a, y + Math.sin(t) * a, x + Math.cos(t) * b, y + Math.sin(t) * b, 1.8), c); } };
  const cross = (S, x, y, k, c) => S.put(S.or(S.box(x - k, y - k * 3, k * 2, k * 6), S.box(x - k * 3, y - k, k * 6, k * 2)), c);
  const note = (S, x, y, k, c) => S.put(S.or(S.el(x, y, 2.4 * k, 1.9 * k), S.box(x + 1.2 * k, y - 8 * k, 1.5 * k, 8 * k), S.poly([[x + 1.2 * k, y - 8 * k], [x + 5.4 * k, y - 5.6 * k], [x + 5 * k, y - 3 * k], [x + 2.4 * k, y - 5 * k]])), c);
  const spear = (S, x0, y0, x1, y1) => { const m = Math.hypot(x1 - x0, y1 - y0), u = (x1 - x0) / m, v = (y1 - y0) / m; S.put(S.seg(x0, y0, x1, y1, 1.8), '#b98a55'); S.put(S.poly([[x1 + u * 4, y1 + v * 4], [x1 - v * 2.6, y1 + u * 2.6], [x1 - u * 2.4, y1 - v * 2.4], [x1 + v * 2.6, y1 - u * 2.6]]), STEEL); };
  const paw = (S, x, y, k, c) => { S.put(S.el(x, y + 2 * k, 3.6 * k, 3 * k), c); for (const [a, b] of [[-4, -1.6], [-1.5, -4], [1.7, -4], [4.2, -1.6]]) S.put(S.el(x + a * k, y + b * k, 1.4 * k, 1.7 * k), c); };
  const DRAW = {
    skewer(S) { spear(S, 2, 18, 15, 5); S.put(S.or(S.seg(3, 10, 8, 5, 1.4), S.seg(10, 17, 15, 12, 1.4)), GLOW, flat); },
    spearwall(S) { for (const x of [4, 10, 16]) spear(S, x, 18, x, 6); S.put(S.box(1, 12, 18, 2.6), '#8a5a34'); },
    march(S) { S.put(S.el(10, 13, 7.4, 5), '#c0453a'); S.put(S.el(10, 9.6, 7.4, 3), '#f4ead6'); S.put(S.or(S.seg(3, 2, 9, 9, 1.6), S.seg(17, 2, 11, 9, 1.6)), '#b98a55'); },
    lullaby(S) { arc(S, 8, 11, 7, GLOW, 3.6, -2.4); note(S, 13, 15, 0.9, '#c8a8ff'); },
    spiritcall(S) { rays(S, 10, 10, 7, 9.4, 8, '#4a86a8'); paw(S, 10, 10, 1.25, '#8fe0e0'); },
    roots(S) { S.put(S.or(S.seg(3, 18, 7, 11, 2.6), S.seg(7, 11, 4, 4, 2), S.seg(10, 18, 10, 8, 2.6), S.seg(10, 8, 13, 3, 2), S.seg(17, 18, 14, 12, 2.6), S.seg(14, 12, 17, 7, 2)), '#7a5a3c'); for (const [x, y] of [[5, 7], [12, 6], [16, 10]]) S.put(S.el(x, y, 1.8, 1.4), TOXIC, flat); },
    dive(S) { spear(S, 13, 2, 9, 12); S.put(S.poly([[1, 18], [5, 13], [8, 16], [10, 14], [13, 16], [16, 12], [19, 18]]), FIRE); S.put(S.or(S.seg(5, 2, 4, 9, 1.4), S.seg(17, 5, 16, 10, 1.4)), GLOW, flat); },
    encore(S) { rays(S, 10, 10, 6, 9.4, 8, GLOW); note(S, 7, 14, 1.15, '#ff9ac0'); },
    pack(S) { paw(S, 7, 7, 0.95, '#8fe0e0'); paw(S, 13.4, 13.6, 0.95, '#d8fff8'); },
    cleave(S) { arc(S, 11, 9, 8, '#e8edf2', -4, 3.4); sword(S, 3, 17, 13, 6); },
    warcry(S) { S.put(S.poly([[2, 8], [6, 7.4], [13, 3], [13, 17], [6, 12.6], [2, 12]]), GOLD); S.put(S.el(13, 10, 2, 7), '#8a5a34'); for (const y of [5, 10, 15]) S.put(S.seg(16.4, y, 19, y + (y - 10) * 0.3, 1.6), FIRE, flat); },
    taunt(S) { shield(S, 10, 10, 1.05, '#c0453a'); S.put(S.box(8.8, 5, 2.6, 6), '#fff0b8', flat); S.put(S.box(8.8, 12.4, 2.6, 2.4), '#fff0b8', flat); },
    bash(S) { shield(S, 8, 11, 0.95, '#5b7fb0'); rays(S, 15, 5, 0.6, 4, 8, GLOW); },
    pierce(S) { arrow(S, 3, 17, 15, 5); S.put(S.or(S.seg(2, 9, 6, 5, 1.4), S.seg(11, 18, 15, 14, 1.4)), ICE, flat); },
    poison(S) { arrow(S, 3, 15, 13, 5, TOXIC); drop(S, 14.6, 15, 1, TOXIC); },
    fireball(S) { S.put(S.poly([[2, 2], [9, 5], [5, 10]]), FIRE); S.put(S.poly([[7, 1.6], [14, 7], [6, 14], [1.6, 7]]), FIRE); S.put(S.el(12, 12, 6.4, 6.4), FIRE); S.put(S.el(12.6, 12.6, 3.8, 3.8), GLOW, flat); S.put(S.el(13, 13, 1.7, 1.7), '#fff6d8', flat); },
    frost(S) { rays(S, 10, 10, 0, 8, 6, ICE, Math.PI / 6); for (let i = 0; i < 6; i++) { const t = Math.PI / 6 + (i * Math.PI) / 3; S.put(S.el(10 + Math.cos(t) * 5, 10 + Math.sin(t) * 5, 1.6, 1.6), '#ffffff', flat); } S.put(S.el(10, 10, 2, 2), '#ffffff', flat); },
    heal(S) { S.put(S.el(10, 10, 8, 8), '#3f8f58'); cross(S, 10, 10, 1.7, '#e6ffe0'); },
    blessing(S) { rays(S, 10, 10, 6, 9, 8, GLOW); S.put(S.el(10, 10, 5.4, 5.4), GOLD); cross(S, 10, 10, 1.1, '#fff6d8'); },
    shadowstep(S) { arc(S, 8, 11, 7.6, NIGHT, 4, -2.4); sword(S, 5, 16, 16, 4); },
    venom(S) { sword(S, 3, 17, 13, 5, TOXIC); drop(S, 15.4, 14.6, 0.95, TOXIC); },
    whirl(S) { arc(S, 10, 10, 8.4, FIRE, 4, 3); arc(S, 10, 10, 8.4, GLOW, -4, -3); sword(S, 5, 15, 14, 6); },
    bastion(S) { S.put(S.or(S.box(2, 7, 16, 11), S.box(2, 3, 4, 5), S.box(8, 3, 4, 5), S.box(14, 3, 4, 5)), '#8791a3'); S.put(S.or(S.box(2, 11, 16, 1), S.box(9, 7, 1, 4), S.box(5, 12, 1, 6), S.box(14, 12, 1, 6)), '#555f70', flat); shield(S, 10, 12, 0.62, GOLD); },
    rain(S) { arrow(S, 4, 2, 4, 11); arrow(S, 10, 5, 10, 15); arrow(S, 16, 2, 16, 11); },
    comet(S) { S.put(S.poly([[19, 1], [15, 11], [9, 5]]), FIRE); S.put(S.poly([[18, 2], [13.6, 9], [11, 6.4]]), GLOW, flat); S.put(S.el(8, 12, 6.2, 6.2), '#7a4a3c'); S.put(S.el(6.4, 13, 1.6, 1.6), '#4a2a26', flat); S.put(S.el(10, 10, 1.4, 1.4), '#ff9a3a', flat); },
    dawn(S) { rays(S, 10, 14, 6.6, 10.6, 5, GLOW, Math.PI * 1.06, Math.PI * 1.1); S.put(S.cut(S.el(10, 14, 5.6, 5.6), S.box(0, 14, 20, 8)), GOLD); S.put(S.box(1, 14, 18, 2.6), '#5fbf6e'); },
    execute(S) { arc(S, 11, 9, 8, NIGHT, 3.6, -2.6); S.put(S.or(S.el(10, 9.4, 4.8, 4.4), S.box(7.4, 12, 5.2, 3.6)), '#ded6ba'); S.dot(7, 9, '#c0453a', 2, 2); S.dot(11, 9, '#c0453a', 2, 2); S.dot(8, 14, '#6d6250', 1, 2); S.dot(11, 14, '#6d6250', 1, 2); },
  };
  G.uiArt.skill = (name) => { const S = pad(20); (DRAW[name] || DRAW.cleave)(S); return S.finish(); };
})();
