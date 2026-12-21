// Uygulama açılışı: küller yerden yükselip tacı ve oyunun adını oluşturur, sonra ana menü gelir. Dokununca geçilir.
(function () {
  const G = globalThis.G, D = G.data, { h, loop } = G.ui, { screens, go } = G.app;
  const FLY = 0.9, SPREAD = 0.8, HOLD = 2.5, END = 3, HOT = ['#ff7a3c', '#ffb04a', '#8a5a4a'];

  // Tuvaldeki dolu pikseller: { x, y, c }
  function dots(cv, ox, oy) {
    const { data } = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height), out = [];
    for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 100) { const n = i / 4; out.push({ x: ox + (n % cv.width), y: oy + Math.floor(n / cv.width), c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})` }); }
    return out;
  }
  screens.opening = () => {
    const canvas = h('canvas', { 'aria-hidden': 'true' }), el = h('section.opening', { 'aria-label': D.title, onclick: () => leave() }, canvas);
    let W = 0, H = 0, g = null, all = [], t = 0, over = false, stop = null;
    const leave = () => { if (!over) { over = true; go('title'); } };
    function fit() {
      const L = G.uiArt.logo(D.title), logo = G.sprites.make(L.W, L.H, L.paint), crown = G.crownArt(22).cv, tall = L.H + crown.height;
      const k = Math.max(1, Math.floor(Math.min((el.clientWidth * 0.62) / L.W, (el.clientHeight * 0.7) / tall)));
      W = canvas.width = Math.ceil(el.clientWidth / k); H = canvas.height = Math.ceil(el.clientHeight / k); g = canvas.getContext('2d'); const top = Math.round((H - tall) / 2);
      all = [...dots(crown, Math.round((W - crown.width) / 2), top), ...dots(logo, Math.round((W - L.W) / 2), top + crown.height)];
      for (const p of all) { p.from = p.x + (Math.random() - 0.5) * W * 0.5; p.wait = Math.random() * SPREAD; p.hot = HOT[Math.floor(Math.random() * HOT.length)]; p.sway = Math.random() * 6; }
    }
    function frame(dt) {
      if (over || !g || G.screenLock.blocked()) return;
      t += dt; g.clearRect(0, 0, W, H); if (t >= END) return leave();
      for (const p of all) {
        const q = Math.min(1, (t - p.wait) / FLY); if (q <= 0) continue;
        const e = 1 - (1 - q) ** 3; g.fillStyle = q < 1 ? p.hot : p.c;
        g.fillRect(Math.round(p.from + (p.x - p.from) * e + Math.sin(q * 6 + p.sway) * 5 * (1 - e)), Math.round(H + (p.y - H) * e), 1, 1);
      }
      const flash = (t - SPREAD - FLY) / 0.35; if (flash > 0 && flash < 1) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(255,240,200,${(1 - flash) * 0.75})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; } // birleşince parlar
      canvas.style.opacity = t > HOLD ? 1 - (t - HOLD) / (END - HOLD) : 1;
    }
    return { bare: true, music: ['title'], el, mount() { fit(); stop = loop(frame); }, resize: fit, destroy() { over = true; if (stop) stop(); }, back: leave, keys: (e) => ([' ', 'Enter'].includes(e.key) ? (leave(), true) : false) };
  };
})();
