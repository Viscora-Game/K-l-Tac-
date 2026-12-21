// Hikâye sahnesi: aktörler, konuşma baloncukları, otomatik ilerleme, dokununca hızlı geçiş.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, F = G.field, { h, calm, loop } = G.ui, { screens } = G.app;
  const TYPE = 0.026; // harf başına saniye

  screens.scene = ({ id, next }) => {
    const sc = D.scenes[id], still = calm(), hero = S.get().chars.hero;
    const info = (k) => (k === 'hero' ? { name: hero.name, look: S.lookOf(hero), big: 1 }
      : D.recruits[k] ? { name: D.recruits[k].name, look: S.lookOf({ ...D.recruits[k], id: k }), big: 1 } : { name: D.enemies[k].name, look: D.enemies[k].look, big: D.enemies[k].big || 1 });
    const actors = Object.entries(sc.actors).map(([k, a]) => ({ k, ...info(k), tx: a.x, x: a.on ? a.x : 1.2, on: !!a.on, flip: !!a.flip }));
    const canvas = h('canvas', { 'aria-hidden': 'true' }), who = h('b'), text = h('p'), bubble = h('div.bubble', { hidden: true }, who, text), banner = h('div.banner.panel', { hidden: true, role: 'status' });
    const skip = h('button.skip', { onclick: (e) => { e.stopPropagation(); finish(); } }, T`Sahneyi geç`);
    const el = h('section.scene', { onclick: tap }, canvas, bubble, banner, h('p.tapnote', null, T`Hızlı geçmek için dokun`), skip);
    let i = -1, t = 0, dur = 0, line = null, W = 0, H = 0, p = 1, g = null, back = null, stop = null, clock = 0, shake = 0, flash = 0, over = false;
    const fx = G.fx.create(() => p), floorY = () => Math.round((H * 0.74) / p) * p, size = () => 48 * p, foot = () => floorY() + H * 0.13;

    function finish() { if (!over) { over = true; next(); } }
    function advance() {
      i++; t = 0; line = null; bubble.hidden = true; banner.hidden = true;
      const s = sc.steps[i]; if (!s) return finish();
      const a = actors.find((o) => o.k === s.who);
      if (s.do === 'say') {
        line = { full: s.text.replaceAll('{hero}', hero.name), a }; dur = 1.3 + line.full.length * 0.062;
        who.textContent = a ? a.name : ''; who.hidden = !a; bubble.hidden = false; bubble.classList.toggle('narrator', !a); place(); text.textContent = '';
      } else if (s.do === 'enter') { a.on = true; dur = 0.9; }
      else if (s.do === 'shake') { shake = still ? 0 : 1; dur = 0.6; G.sfx('boom'); }
      else if (s.do === 'flash') { flash = still ? 0.25 : 0.7; dur = 0.4; G.sfx('thunder'); }
      else if (s.do === 'join') {
        const d = D.recruits[s.who], at = actors.find((o) => o.k === s.who);
        banner.replaceChildren(G.sprites.portrait(S.lookOf({ ...d, id: s.who }), 96), h('span', null, h('b', null, T`${d.name} ekibe katıldı`), h('small', null, `${D.races[d.race].name} ${D.classes[d.cls].name}`)));
        banner.hidden = false; dur = 2.8; G.sfx('join');
        if (at && !still) { fx.ring(at.x * W, foot(), size() * 0.8, '#ffd98a', 0.7); fx.burst(at.x * W, foot() - size() * 0.4, { n: 34, up: true, colors: ['#ffd98a', '#fff6d8', '#f08a3c'], speed: 110, life: 1.1, spread: size() * 0.2 }); }
      }
    }
    // İlk dokunuş yazıyı tamamlar, ikincisi sonraki adıma geçer
    function tap() {
      if (over) return;
      if (line && text.textContent.length < line.full.length) { t = line.full.length * TYPE; text.textContent = line.full; return; }
      for (const a of actors) if (a.on) a.x = a.tx;
      advance();
    }
    const keys = (e) => { if (e.key === 'Escape') finish(); else if ((e.key === ' ' || e.key === 'Enter') && e.target !== skip) tap(); else return false; return true; };
    // Baloncuğu tam metne göre ölçer, konuşanın üstüne koyar, ekrandan taşırmaz
    function place() {
      text.style.width = text.style.height = ''; text.textContent = line.full; bubble.style.left = '0px';
      const r = text.getBoundingClientRect(), k = el.getBoundingClientRect().width / W || 1; text.style.width = Math.ceil(r.width / k) + 1 + 'px'; text.style.height = Math.ceil(r.height / k) + 'px';
      const bw = bubble.offsetWidth, bh = bubble.offsetHeight, x = line.a ? line.a.tx * W : W / 2, left = Math.max(10, Math.min(W - bw - 10, x - bw / 2));
      const head = line.a ? H - foot() + size() * line.a.big * (23 / 24 - G.sprites.headroom(line.a.look)) + 18 : H * 0.42;
      bubble.style.left = left + 'px'; bubble.style.bottom = Math.min(H - bh - 8, head) + 'px';
      bubble.style.setProperty('--tail', Math.max(12, Math.min(bw - 28, x - left - 8)) + 'px');
    }
    function frame(dt) {
      if (!g) return; clock += dt; t += dt;
      if (line) { const n = Math.min(line.full.length, Math.floor(t / TYPE)); if (text.textContent.length < n) { text.textContent = line.full.slice(0, n); if (line.a && n % 3 === 0) G.sfx('talk'); } }
      shake = Math.max(0, shake - dt * 1.8); flash = Math.max(0, flash - dt * 2);
      g.save(); if (shake) g.translate(Math.round(Math.sin(clock * 70) * shake * 7), Math.round(Math.cos(clock * 60) * shake * 4));
      g.imageSmoothingEnabled = false; g.drawImage(back, 0, 0, back.width * p, back.height * p); if (!still) { G.fx.scenery(g, back.width, Math.round(floorY() / p), p, sc.theme, clock); G.fx.ambient(g, W, H, p, sc.theme, clock); }
      for (const a of actors) {
        const d = (a.on ? a.tx : a.x) - a.x, walking = Math.abs(d) > 0.005; a.x += Math.sign(d) * Math.min(Math.abs(d), dt * 0.55);
        const talk = line && line.a === a && text.textContent.length < line.full.length, z = size() * a.big, x = a.x * W, y = foot();
        const hop = still ? 0 : walking ? Math.abs(Math.sin(clock * 10)) * 2 * p : talk ? Math.abs(Math.sin(clock * 9)) * 2 * p : 0;
        F.shadow(g, x, y, z); G.sprites.draw(g, a.look, x, y - hop, z, { flip: a.flip, pose: walking ? 'walk' : 'idle', frame: Math.floor((still ? 0 : clock) * (walking ? 10 : 1.8)) });
      }
      fx.draw(g, dt, W); g.restore();
      if (flash) { g.fillStyle = `rgba(255,214,170,${flash})`; g.fillRect(0, 0, W, H); }
      if (t >= dur && !G.screenLock.blocked()) advance();
    }
    function fit() {
      W = el.clientWidth; H = el.clientHeight; if (!W) return; const d = devicePixelRatio || 1; p = Math.max(1, Math.round((H / 150) * d) / d); g = F.canvas(W, H, canvas);
      const w = Math.ceil(W / p), hh = Math.ceil(H / p), f = Math.round(floorY() / p), tw = 34, th = Math.ceil((hh - f) / 2);
      back = G.sprites.make(w, hh, (r, c) => { c.save(); c.beginPath(); c.rect(0, 0, w, f); c.clip(); G.env.backdrop(r, w, f, sc.theme); c.restore(); for (let y = 0; y < 2; y++) for (let x = 0; x * tw < w; x++) G.env.tile(r, x * tw, f + y * th, tw, th, sc.theme, x, y, null); });
      if (line) { const cur = text.textContent; place(); text.textContent = cur; }
    }
    return { bare: true, music: [sc.theme], el, keys, resize: fit,
      mount() { fit(); advance(); stop = loop(frame); },
      destroy() { over = true; if (stop) stop(); } };
  };
})();
