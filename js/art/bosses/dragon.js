// Ejderler: yay gibi boyun, boynuz tacı, zarlı koca kanatlar, plakalı göğüs.
(function () {
  const G = globalThis.G, { pad, phase, blend } = G.pix, { tube, spikes, plates, claw, glare, flat, soft } = G.bossKit;
  // up: -1 aşağı, 1 yukarı
  function wing(S, root, hex, bone, up, k) {
    const [x, y] = root, e = [x - 13 * k, y - (20 + up * 12) * k], tips = [[x + 4 * k, y - (50 + up * 14) * k], [x - 22 * k, y - (47 + up * 14) * k], [x - 41 * k, y - (30 + up * 16) * k], [x - 46 * k, y - (8 + up * 16) * k], [x - 33 * k, y + (9 - up * 9) * k]];
    const m = [root, e, tips[0]]; for (let i = 1; i < tips.length; i++) { const a = tips[i - 1], b = tips[i]; m.push([(a[0] + b[0]) * 0.36 + e[0] * 0.28, (a[1] + b[1]) * 0.36 + e[1] * 0.28], b); } m.push([x - 14 * k, y + 5 * k]);
    S.put(S.poly(m), hex); for (const t of tips) S.put(S.seg(...e, e[0] + (t[0] - e[0]) * 0.94, e[1] + (t[1] - e[1]) * 0.94, 2.4), bone);
    S.put(S.or(S.seg(...root, ...e, 6 * k), S.seg(...e, e[0] + 3, e[1] - 5, 3)), bone); S.put(S.poly([[e[0] - 2, e[1] - 2], [e[0] + 2, e[1] - 11], [e[0] + 4, e[1] - 1]]), '#efe3c8');
  }
  function dragon(pose, [scale, belly, web, eye], ice) {
    const S = pad(120), { b, st, lean, atk, wind, cast, hurt } = phase(pose), X = (atk ? 40 : 46) + lean, y = b * 1.6, open = atk || wind || cast, up = wind || cast ? 0.8 : atk ? -0.25 : hurt ? -0.5 : b * 0.18;
    const dark = blend(scale, '#1c1230', 0.34), T = { tex: 'scale' }, bone = blend(scale, '#1c1230', 0.18), horn = ice ? '#e4f4ff' : '#efe0bf', spine = ice ? '#c8f0ff' : '#ffb04a';
    wing(S, [X + 13, 64 + y], blend(web, '#160e24', 0.38), dark, up * 0.9 + 0.12, 0.86);
    const tail = [[X - 12, 92 + y], [X - 27, 105], [X - 40, 98 + st * 0.5], [X - 41, 82 + st + b * 2]], te = tail[3];
    S.put(tube(S, tail, 16, 4), scale, T); spikes(S, tail, spine, { w0: 7, w1: 2, h: 6, n: 5, side: -1 }); S.put(S.poly([[te[0] - 5, te[1] + 1], [te[0] - 1, te[1] - 13], [te[0] + 5, te[1] + 1], [te[0], te[1] + 4]]), spine);
    // uzak bacaklar
    S.put(S.or(S.seg(X - 2, 94, X + 2 - st, 107, 9), S.el(X + 5 - st, 111, 8, 3.6)), dark); claw(S, X + 6 - st, 112.6);
    S.put(S.or(S.seg(X + 26, 86 + y, X + 31 - st, 98, 8), S.seg(X + 31 - st, 98, X + 30 - st, 109, 6.4), S.el(X + 33 - st, 111, 7, 3.4)), dark); claw(S, X + 34 - st, 112.6);
    // gövde ve boyun
    const nk = atk ? [[X + 15, 76 + y], [X + 29, 58 + y], [X + 34, 46 + y], [X + 45, 41 + y]] : wind || cast ? [[X + 15, 76 + y], [X + 28, 56 + y], [X + 22, 41 + y], [X + 28, 29 + y]] : [[X + 15, 76 + y], [X + 31, 58 + y], [X + 27, 40 + y], [X + 34, (hurt ? 35 : 31) + y]], [hx, hy] = nk[3];
    S.put(S.or(S.el(X, 82 + y, 23, 17), S.el(X + 16, 79 + y, 17, 18)), scale, T);
    for (let i = 0; i < 5; i++) S.put(S.seg(X + 24 - i * 6, 74 + i * 4.6 + y - (i > 3 ? 3 : 0), X + 31 - i * 6.6, 83 + i * 3.4 + y - (i > 2 ? 3 : 0), 5.4), belly, soft);
    S.put(tube(S, nk, 23, 11.5, 12), scale, T); plates(S, nk, belly, { w0: 11, w1: 6, n: 11, side: 1, h: 4.4 });
    spikes(S, nk, spine, { w0: 10, w1: 5, h: 8, n: 6, side: 1 }); spikes(S, [[X + 6, 66 + y], [X - 10, 67 + y], [X - 20, 78 + y]], spine, { w0: 0, w1: 0, h: 8, n: 4, side: -1 });
    // yakın bacaklar: iri but, pençeli ayak
    S.put(S.el(X - 9, 91 + y * 0.5, 13, 14), scale, T); S.put(S.or(S.seg(X - 9, 99, X - 14 + st, 107, 9), S.el(X - 9 + st, 110.6, 10, 4)), scale); claw(S, X - 8 + st, 112.8, 3, 1, 6);
    S.put(S.or(S.seg(X + 17, 84 + y, X + 23 + st, 98, 11), S.seg(X + 23 + st, 98, X + 20 + st, 108, 8), S.el(X + 24 + st, 110.8, 9, 3.8)), scale); claw(S, X + 24 + st, 112.8, 3, 1, 6); S.put(S.poly([[X + 17 + st, 96], [X + 11 + st, 92], [X + 20 + st, 101]]), horn);
    // baş: boynuzlar, çene, burun köprüsü
    for (const [dx, dy, l, w] of [[-6, 2, 17, 4], [-3, -4, 24, 5]]) S.put(tube(S, [[hx + dx + 3, hy + dy], [hx + dx - l * 0.55, hy + dy - l * 0.32], [hx + dx - l, hy + dy - l * 0.95]], w + 1, 1.2, 6), horn);
    S.put(S.poly([[hx - 7, hy + 4], [hx - 15, hy + 8], [hx - 8, hy + 10], [hx - 10, hy + 16], [hx - 1, hy + 9]]), web);
    const j = open ? 11 : 1.5; S.put(S.poly([[hx - 5, hy + 4], [hx + 8, hy + 5 + j * 0.5], [hx + 24, hy + 5 + j], [hx + 25, hy + 8 + j], [hx + 14, hy + 10 + j], [hx - 3, hy + 11]]), blend(scale, '#1c1230', 0.12));
    if (open) {
      S.put(S.poly([[hx + 2, hy + 4], [hx + 25, hy + 4], [hx + 23, hy + 5 + j], [hx + 6, hy + 5 + j * 0.6]]), '#3a0f20', flat); S.put(S.poly([[hx + 5, hy + 7], [hx + 15, hy + 8], [hx + 22, hy + 11], [hx + 14, hy + 13], [hx + 6, hy + 10]]), eye, flat); S.put(S.el(hx + 9, hy + 8.4, 3.4, 2.4), '#ffffff', flat);
      for (const [k, q] of [[12, 3.6], [17, 4], [22, 3.4]]) { const a = hy + 6.4 + j * (0.45 + k * 0.024); S.put(S.poly([[hx + k - 1.6, a], [hx + k, a - q], [hx + k + 1.6, a]]), '#fff6dc', soft); }
    }
    S.put(S.or(S.el(hx, hy + 1, 9.5, 8.6), S.poly([[hx - 4, hy - 7], [hx + 8, hy - 7.6], [hx + 17, hy - 3], [hx + 25, hy - 2.6], [hx + 28, hy + 1], [hx + 26, hy + 5.4], [hx, hy + 8]])), scale);
    S.put(S.poly([[hx - 3, hy - 6], [hx + 8, hy - 8.6], [hx + 14, hy - 4.6], [hx + 5, hy - 3.6]]), blend(scale, '#ffffff', 0.18)); S.put(S.poly([[hx + 21, hy - 2], [hx + 24, hy - 8], [hx + 27, hy - 0.6]]), horn);
    for (const k of [10, 15, 20, 24]) S.put(S.poly([[hx + k - 1.5, hy + 4.6], [hx + k + 1.5, hy + 4.6], [hx + k + 0.4, hy + (k === 20 ? 9.6 : 7.8)]]), '#fff6dc', soft);
    if (hurt) S.put(S.seg(hx + 3, hy - 2, hx + 9, hy - 0.6, 1.6), '#1a1020', flat); else glare(S, hx + 7, hy - 1.4, eye, 8, 5);
    S.dot(Math.round(hx + 24), Math.round(hy), '#1a1020', 2, 1);
    wing(S, [X + 3, 68 + y], web, bone, up, 1);
    return S.finish();
  }
  G.regalia.frostWyrm = { body: 'wyrm', draw: (p) => dragon(p, ['#5f9ccc', '#e2f3fb', '#3f62a0', '#c8f8ff'], true) };
  G.regalia.fireWyrm = { body: 'wyrm', draw: (p) => dragon(p, ['#a8342e', '#f0b05c', '#6a1f38', '#ffd34d']) };
})();
