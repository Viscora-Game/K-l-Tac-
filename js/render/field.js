// 32 karolu savaş alanının geometrisi ve çizimi (yatay, 8×4). Görünümün kendisi env.js içindedir.
(function () {
  const G = globalThis.G, D = G.data, ROWS = D.board.lanes, COLS = D.board.cols;
  let still = { key: null, img: null };

  // Alan tüm kutuyu kaplar: karolar altta, ufuk üstte; artan genişlik karoların devamıyla dolar
  function layout(width, height, bar = 0) { // bar: üstte alanı örten çubuğun boyu; en arka sıradaki baş onun altında kalmasın
    let tw = width / COLS, th = tw * 0.62; const minHead = Math.max(height * 0.2, 46);
    if (th * ROWS > height - minHead - 8) th = (height - minHead - 8) / ROWS;
    if (th < tw * 0.42) tw = th / 0.42;
    th = Math.min(tw * 0.74, Math.max(th, Math.min(tw * 0.74, (height * 0.66) / ROWS)));
    if (bar) th = Math.min(th, Math.max((height - 8 - bar) / 5.1, (height - 8 - bar - tw * 1.12) / 3.2));
    const head = height - 8 - th * ROWS, ox = (width - tw * COLS) / 2, size = Math.min(tw * 1.16, th * 1.95), p = size / 48;
    const cell = (x, lane) => ({ x: ox + x * tw, y: head + lane * th, w: tw, h: th });
    const at = (px, py) => { const x = Math.floor((px - ox) / tw), lane = Math.floor((py - head) / th); return x >= 0 && x < COLS && lane >= 0 && lane < ROWS ? { x, lane } : null; };
    return { width, height, bar, tw, th, head, ox, size, p, cell, at, foot: (x, lane) => ({ x: ox + (x + 0.5) * tw, y: head + (lane + 0.8) * th }) };
  }
  // Dev boss arka sıradayken başı üst çubuğun altında kalmasın diye öne alınır; karosu (kurallar) değişmez
  const stand = (L, p, look, z) => { if (z > L.size * 1.3) p.y = Math.min(L.height - 10, Math.max(p.y, L.bar + 12 * L.p + z * (23 / 24 - G.sprites.headroom(look)))); return p; };
  // Durağan zemin ve arka plan bir kez üretilir, her karede yalnızca basılır
  function ground(L, theme) {
    const key = [theme, L.width, L.height, L.size, L.th].join();
    if (still.key !== key) {
      const p = L.p, W = Math.ceil(L.width / p), H = Math.ceil(L.height / p), q = (v) => Math.round(v / p), h0 = q(L.head), side = Math.ceil(L.ox / L.tw);
      still = { key, img: G.sprites.make(W, H, (r, g) => {
        g.drawImage(G.sprites.bake(W, h0, (b) => G.env.backdrop(b, W, h0, theme)), 0, 0);
        G.env.veil(r, g, W, h0, theme); r(0, h0, W, H - h0, G.env.THEMES[theme].near);
        for (let lane = 0; lane < ROWS; lane++) for (let x = -side; x < COLS + side; x++) {
          const c = L.cell(x, lane), X = q(c.x), Y = q(c.y), out = x < 0 || x >= COLS;
          G.env.tile(r, X, Y, q(c.x + c.w) - X, q(c.y + c.h) - Y, theme, x, lane, out ? null : x < D.board.sideDepth ? 'ally' : x < D.board.sideDepth + D.board.neutral ? 'mid' : 'enemy');
          if (out) { g.globalAlpha = 0.5; r(X, Y, q(c.x + c.w) - X, q(c.y + c.h) - Y, '#17121f'); g.globalAlpha = 1; }
        }
        G.env.settle(r, g, W, H, h0, theme);
      }) };
    }
    return still.img;
  }
  function board(g, L, theme, time) {
    G.fx.backdrop(g, ground(L, theme), L.p, { H: Math.round(L.head / L.p), theme, time: time || 0, ambient: [L.width, L.height] });
  }
  // Karo vurgusu: köşeleri belirgin piksel çerçeve
  function mark(g, L, x, lane, color, alpha = 0.22, pad = 2) {
    const c = L.cell(x, lane), p = L.p, X = c.x + pad * p, Y = c.y + pad * p, W = c.w - pad * 2 * p, H = c.h - pad * 2 * p, k = Math.min(W, H) * 0.3;
    g.fillStyle = color; g.globalAlpha = alpha; g.fillRect(X, Y, W, H); g.globalAlpha = 1;
    for (const [a, b, sx, sy] of [[X, Y, 1, 1], [X + W, Y, -1, 1], [X, Y + H, 1, -1], [X + W, Y + H, -1, -1]]) { g.fillRect(sx > 0 ? a : a - k, sy > 0 ? b : b - p, k, p); g.fillRect(sx > 0 ? a : a - p, sy > 0 ? b : b - k, p, k); }
  }
  function shadow(g, x, y, s, k = 1) { const p = s / 48; g.fillStyle = 'rgba(18,12,28,.42)'; [[9, -2], [13, -1], [14, 0], [13, 1], [9, 2]].forEach(([w, dy]) => g.fillRect(Math.round(x - w * p * k), Math.round(y + dy * p), Math.round(w * 2 * p * k), Math.ceil(p))); }

  // Ayağın altında taraf rengi: kimin kimden olduğu kalabalıkta da belli olur
  function team(g, x, y, s, side) { const p = s / 48; g.fillStyle = side === 'ally' ? '#5fd0bd' : '#e0525c'; for (const [a, dy, w] of [[-14, 0, 2], [12, 0, 2], [-13, 1, 4], [9, 1, 4], [-9, 2, 18]]) g.fillRect(Math.round(x + a * p), Math.round(y + dy * p), Math.round(w * p), Math.ceil(p)); }

  // Yüksek çözünürlüklü ekranlar için tuval kurar
  // Tam ekran tuval çok noktalı ekranda telefonu ve tableti yavaşlatır: BUDGET aşılırsa çözünürlük düşer.
  // p (bir çizim pikselinin boyu) verilirse her çizim pikseline tam sayıda nokta düşer; küçülen tuvalde de pikseller eşit ve keskin kalır. clear: arkası görünen tuval
  const BUDGET = 1.25e6;
  function density(w, h, p) {
    const d = window.devicePixelRatio || 1, top = Math.sqrt(BUDGET / (w * h)); if (d <= top) return d; if (!p) return top;
    return Math.min(d, Math.max(1, Math.floor(top * p)) / p);
  }
  function canvas(w, h, c, p, clear) {
    const d = density(w, h, p); c.style.imageRendering = d < (window.devicePixelRatio || 1) ? 'pixelated' : ''; c.width = Math.round(w * d); c.height = Math.round(h * d); c.style.width = w + 'px'; c.style.height = h + 'px';
    const g = c.getContext('2d', { alpha: !!clear }); g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingEnabled = false; return g;
  }
  G.field = { layout, stand, board, ground, mark, shadow, team, canvas };
})();
