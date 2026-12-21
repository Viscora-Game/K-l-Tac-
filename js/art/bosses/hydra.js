// Üç Başlı Kuyu Ejderi: kalın kıvrımlar, üç kabarık yelpaze boyun, ortada taçlı baş.
(function () {
  const G = globalThis.G, { pad, phase, blend } = G.pix, { tube, spikes, plates, glare, flat, soft, crown } = G.bossKit;
  function head(S, hx, hy, k, scale, eye, open, hurt, lead) {
    const P = (l) => l.map(([a, b]) => [hx + a * k, hy + b * k]), j = open ? 10 : 1;
    for (const [a, b] of lead ? [[-16, -15], [-20, -6]] : [[-14, -10]]) S.put(tube(S, P([[-3, -4], [a * 0.6, b * 0.55 - 2], [a, b - 3]]), 5 * k, 1.2, 5), '#e8dcc0');
    S.put(S.poly(P([[-4, 4], [9, 4 + j * 0.5], [20, 4 + j], [21, 7 + j], [9, 9 + j * 0.8], [-3, 10]])), blend(scale, '#101828', 0.16));
    if (open) {
      S.put(S.poly(P([[1, 3], [22, 3], [20, 4 + j], [4, 4 + j * 0.6]])), '#4a1024', flat); S.put(S.poly(P([[4, 7], [13, 8], [24, 5], [15, 11], [5, 10]])), '#e0566c', flat);
      for (const a of [10, 16]) { const q = 6 + j * (0.4 + a * 0.028); S.put(S.poly(P([[a - 1.6, q], [a, q - 4.4], [a + 1.6, q]])), '#fff6dc', soft); }
    }
    S.put(S.or(S.el(hx, hy + k, 9 * k, 8 * k), S.poly(P([[-4, -6.6], [8, -7], [17, -2.6], [23, -1], [23.6, 3.6], [0, 8]]))), scale); S.put(S.poly(P([[-3, -5.6], [7, -8], [13, -4], [4, -3]])), blend(scale, '#ffffff', 0.2));
    for (const [a, l] of [[12, 3], [19, 7]]) S.put(S.poly(P([[a - 1.6, 3.4], [a + 1.6, 3.4], [a + 0.6, 3.4 + l]])), '#fff6dc', soft);
    if (!open) S.put(S.or(S.seg(hx + 23 * k, hy + 5 * k, hx + 29 * k, hy + 6 * k, 1.4), S.seg(hx + 29 * k, hy + 6 * k, hx + 32 * k, hy + 4 * k, 1.2), S.seg(hx + 29 * k, hy + 6 * k, hx + 32 * k, hy + 8 * k, 1.2)), '#e0566c', flat);
    if (hurt) S.put(S.seg(hx + 3 * k, hy - k, hx + 9 * k, hy, 1.6), '#1a1020', flat); else glare(S, hx + 7 * k, hy - 1.2 * k, eye, 7.4 * k, 5 * k);
  }
  function hydra(pose, [scale, belly, eye]) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = (atk ? 42 : 46) + lean, y = b * 1.6, open = atk || cast, T = { tex: 'scale' }, web = '#c05a4a', dark = blend(scale, '#101828', 0.32);
    const tail = [[X - 16, 106], [X - 36, 108], [X - 42, 92 + st], [X - 34, 78 + st + b * 2]]; S.put(tube(S, tail, 15, 3), scale, T); spikes(S, tail, web, { w0: 6, w1: 1.6, h: 6, n: 5, side: -1 });
    const back = wind || cast ? -5 : hurt ? -4 : 0, reach = atk ? 10 : 0;
    const necks = [ // [boyun, baş oranı, renk]
      [[[X - 12, 92], [X - 28, 70 + y], [X - 29, 50 - b], [X - 19 + back * 0.6 + reach * 0.6, 38 - b * 2 + (atk ? 5 : 0)]], 0.84, dark],
      [[[X + 2, 88], [X, 62 + y], [X + 7, 38 + y], [X + 20 + back + reach, 23 + y + (atk ? 12 : wind || cast ? -2 : hurt ? 4 : 0)]], 1, scale],
      [[[X + 12, 92], [X + 24, 76 + y], [X + 20, 62 - b], [X + 34 + back + reach * 0.8, 56 - b * 2 + (atk ? 9 : wind || cast ? -4 : 0)]], 0.88, blend(scale, '#ffffff', 0.08)]];
    const belt = (x, yy, n) => { for (let i = 0; i < n; i++) { const q = Math.sin(i / (n - 1) * Math.PI); S.put(S.seg(x + i * 6.4, yy + q * 2.6, x + 1.8 + i * 6.4, yy + 3.4 + q * 1.5, 4.4), belly, soft); } };
    S.put(S.or(S.el(X - 2, 104, 33, 10), S.el(X - 26, 106, 12, 8)), scale, T); belt(X - 26, 108.5, 9);
    necks.forEach(([p, k, c], i) => {
      const [hx, hy] = p[3], m = p[2], f = [[hx - 4 * k, hy - 5 * k], [hx - 17 * k, hy - 9 * k], [hx - 15 * k, hy + k], [hx - 21 * k, hy + 9 * k], [hx - 14 * k, hy + 14 * k], [hx - 15 * k, hy + 24 * k], [(m[0] + hx) / 2 + 1, hy + 17 * k]];
      S.put(S.poly(f), web); for (const q of [f[1], f[3], f[5]]) S.put(S.seg(hx - 3 * k, hy + 2 * k, ...q, 1.5), blend(web, '#ffd9a0', 0.4), soft);
      S.put(tube(S, p, 19 * k, 10 * k, 12), c, T); plates(S, p, belly, { w0: 9.4 * k, w1: 5 * k, n: 11, side: 1, h: 4.2 }); head(S, hx, hy, k, c, eye, open, hurt, i === 1);
      if (i === 1) crown(S, hx - 1, hy - 7, 13, 7, { gem: '#7ff0c8' });
      if (i === 0) S.put(S.el(X + 2, 97, 27, 10), scale, T);
    });
    S.put(S.el(X + 6, 101, 27, 9), scale, T); belt(X - 13, 104, 7);
    return S.finish();
  }
  G.regalia.hydra = { body: 'serpent', draw: (p) => hydra(p, ['#357a6c', '#d6e8a8', '#ffd34d']) };
})();
