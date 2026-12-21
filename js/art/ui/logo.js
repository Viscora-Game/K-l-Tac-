// Oyun adının piksel logosu. Harfler buradan gelir; ad değişince logo kendiliğinden yenilenir.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const INK = '#17121f';
  // 5×7 harfler; her karakter bir satırın 5 bitidir (32'lik taban). Oyun adı değişince logo kendiliğinden yenilenir.
  const FONT = { A: 'ehhvhhh', B: 'uhhuhhu', C: 'ehggghe', D: 'uhhhhhu', E: 'vgguggv', F: 'vgguggg', G: 'ehgnhhf', H: 'hhhvhhh', I: 'e44444e', J: '72222ic', K: 'hikokih', L: 'ggggggv', M: 'hrllhhh', N: 'hhpljhh', O: 'ehhhhhe', P: 'uhhuggg', Q: 'ehhhlid', R: 'uhhukih', S: 'fgge11u', T: 'v444444', U: 'hhhhhhe', V: 'hhhhha4', W: 'hhhllla', X: 'hha4ahh', Y: 'hha4444', Z: 'v1248gv' };
  const MARK = { Ü: ['U', 'a'], Ö: ['O', 'a'], İ: ['I', '4'], Ğ: ['G', 'e'], Ç: ['C', null, '4'], Ş: ['S', null, '4'] };
  const CELL = 4;
  function logo(text) {
    const up = G.lang.up(text), on = new Set(); let cx = 0;
    const row = (ch, y) => { const v = parseInt(ch, 32); for (let i = 0; i < 5; i++) if (v & (16 >> i)) on.add(cx + i + ',' + y); };
    for (const ch of up) { if (ch === ' ') { cx += 3; continue; } const [base, top, bottom] = MARK[ch] || [ch]; if (!FONT[base]) continue; [...FONT[base]].forEach((c, y) => row(c, y + 4)); if (top) row(top, 2); if (bottom) row(bottom, 11); cx += 6; }
    const cols = cx - 1, W = cols * CELL + 8, H = 13 * CELL + 4, has = (x, y) => on.has(x + ',' + y);
    return { W, H, paint(r) {
      const cells = [...on].map((k) => k.split(',').map(Number)), O = 4;
      for (const [x, y] of cells) r(O + x * CELL - 2, y * CELL - 2, CELL + 4, CELL + 7, INK);
      for (const [x, y] of cells) r(O + x * CELL, y * CELL + 2, CELL, CELL + 1, '#7a2f28');
      const tone = ['#fff0b8', '#ffe08c', '#ffc95e', '#f9ab45', '#ee8c38', '#dd6f32', '#c9562f'];
      for (const [x, y] of cells) {
        const X = O + x * CELL, Y = y * CELL, t = y < 4 ? 0 : Math.min(6, y - 4); r(X, Y, CELL, CELL, tone[t]);
        if (!has(x, y - 1)) r(X, Y, CELL, 1, '#fffbe6'); if (!has(x - 1, y)) r(X, Y, 1, CELL, tone[Math.max(0, t - 1)]); if (!has(x, y + 1)) r(X, Y + CELL - 1, CELL, 1, '#a8482c'); if (!has(x + 1, y)) r(X + CELL - 1, Y, 1, CELL, tone[Math.min(6, t + 1)]);
        if (G.env.hash(x, y) > 0.86) r(X + 1, Y + 1, 1, 2, '#a8482c');
        for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) if (!has(x + dx, y) && !has(x, y + dy)) r(dx < 0 ? X : X + CELL - 1, dy < 0 ? Y : Y + CELL - 1, 1, 1, INK); // yontulmuş köşe
      }
    } };
  }
  Object.assign(G.uiArt = G.uiArt || {}, { logo });
})();
