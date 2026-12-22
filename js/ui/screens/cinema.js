// Sinematik: D.reels[reel] çekimlerini sırayla oynatır. Dokununca sonraki çekime geçer, "Geç" doğrudan bitirir.
(function () {
  const G = globalThis.G, D = G.data, { h, calm, loop } = G.ui, { screens } = G.app, FADE = 0.55;

  screens.cinema = ({ next, reel = 'intro' }) => {
    const list = D.reels[reel], still = calm(), canvas = h('canvas', { 'aria-hidden': 'true' }), text = h('p', { 'aria-live': 'polite' }), pips = h('div.pips', { 'aria-hidden': 'true' }, list.map(() => h('i')));
    const el = h('section.cinema', { onclick: () => skip() }, canvas, h('div.caption', null, text), pips, h('button.skip', { onclick: (e) => { e.stopPropagation(); finish(); } }, T`Geç`));
    let i = -1, t = 0, W = 0, H = 0, g = null, r = null, back = null, stop = null, over = false;
    const todo = still ? [] : list.flatMap((d) => (G.shots[d.shot].warm ? G.shots[d.shot].warm() : [])); // sonraki sahnelerin çizimleri

    function finish() { if (!over) { over = true; next(); } }
    function bake() { const s = G.shots[list[i].shot]; back = G.sprites.bake(W + s.pan, H, (p) => s.back(p, W + s.pan, H)); }
    function shot(n) {
      i = n; if (i >= list.length) return finish();
      t = 0; bake(); if (list[i].sfx) G.sfx(list[i].sfx); text.textContent = list[i].text; if (text.getAnimations) text.getAnimations().forEach((a) => { a.cancel(); a.play(); });
      [...pips.children].forEach((p, k) => { p.className = k < i ? 'on' : k === i ? 'now' : ''; });
    }
    // İlk dokunuş çekimi kararma anına atlatır, ikincisi beklemeden geçer
    function skip() { if (over || i < 0) return; const end = list[i].sec - FADE; if (t < end) t = end; else shot(i + 1); }
    const keys = (e) => { if (e.key === 'Escape') finish(); else if ((e.key === ' ' || e.key === 'Enter') && e.target.tagName !== 'BUTTON') skip(); else return false; return true; };
    function frame(dt) {
      if (!g || over || G.screenLock.blocked()) return;
      if (todo.length) todo.shift()();
      t += dt; const now = list[i], s = G.shots[now.shot]; if (t >= now.sec) return shot(i + 1);
      const q = Math.min(1, t / now.sec), x = still ? Math.round(s.pan / 2) : Math.round(s.pan * q); g.drawImage(back, -x, 0);
      s.live({ r, g, W, H, t: still ? 1 : t, q, x, pan: s.pan, still });
      const dim = Math.max(0, 1 - t / FADE, 1 - (now.sec - t) / FADE); if (dim > 0) { g.fillStyle = `rgba(8,6,12,${dim})`; g.fillRect(0, 0, W, H); }
    }
    // Her şey küçük tuvale çizilir, CSS büyütür: bütün pikseller aynı boyda kalır
    function fit() {
      const w = el.clientWidth, hh = el.clientHeight; if (!w) return;
      const d = devicePixelRatio || 1, p = Math.max(1, Math.round((hh / 170) * d)) / d;
      W = canvas.width = Math.ceil(w / p); H = canvas.height = Math.ceil(hh / p); canvas.style.width = W * p + 'px'; canvas.style.height = H * p + 'px';
      g = canvas.getContext('2d'); g.imageSmoothingEnabled = false;
      r = (x, y, a, b, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b)); };
      if (i >= 0) bake();
    }
    return { bare: true, el, keys, resize: fit, mount() { fit(); shot(0); stop = loop(frame); }, destroy() { over = true; if (stop) stop(); } };
  };
})();
