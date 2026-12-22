// Hikâye sahnesinin canlı kısmı: oyuncular, kamera, taç, ateş, kül. Sahnenin akışı js/ui/screens/scene.js içindedir.
// Konumlar 0-1 (sahne genişliği). Arka plan ekrandan geniştir (WIDE); kamera konuşana doğru kayar.
(function () {
  const G = globalThis.G, F = G.field, WIDE = 1.16, ASH = ['#d8d2d0', '#8a7a86', '#ff9a4a', '#5a4a58'];
  const ease = (q) => q * q * (3 - 2 * q), near = (v, to, k) => v + (to - v) * Math.min(1, k);

  G.stagePlay = function ({ theme, actors, still, fire }) {
    let W = 0, H = 0, p = 1, g = null, back = null, clock = 0, shake = 0, flash = 0, dark = 0, darkTo = 0, cam = 0, camTo = 0, crown = null, stream = 0, talker = null;
    const fx = G.fx.create(() => p), P = G.sprites;
    const floorY = () => Math.round((H * 0.74) / p) * p, foot = () => floorY() + H * 0.13, size = () => 48 * p, extra = () => W * (WIDE - 1);
    const px = (x) => x * W - cam, focus = (x) => Math.max(-0.5, Math.min(0.5, (x - 0.5) * 1.1)) * extra();
    const api = {
      actors, find: (k) => actors.find((a) => a.k === k),
      // Baloncuk için: oyuncunun kamera durduğunda ekrandaki yeri ve başının alttan yüksekliği
      spot: (a) => ({ x: a.tx * W - camTo, head: H - foot() + size() * a.big * (23 / 24 - P.headroom(a.look)) + 18 }),
      size: () => [W, H],
      look(a) { camTo = still || !a ? 0 : focus(a.tx); if (still) cam = camTo; },
      talk(a, on) { talker = on ? a : null; },
      // Konuşan sahnedekilere, dostlar da konuşana döner; karşıda düşman varken herkes ona bakar
      face(a) { const live = actors.filter((o) => o.on && !o.gone); if (live.some((o) => o.foe)) { for (const o of live) o.flip = !!o.foe; return; } const rest = live.filter((o) => o !== a); if (rest.length) a.flip = rest.reduce((s, o) => s + o.tx, 0) / rest.length < a.tx; for (const o of rest) o.flip = a.tx < o.tx; },
      act(kind, a, s) {
        if (kind === 'enter') { a.on = true; if (s.x != null) a.tx = s.x; if (s.from === 'left') a.x = -0.2; api.look(a); return 0.9; }
        if (kind === 'exit') { a.tx = s.to === 'left' ? -0.3 : 1.3; a.leaving = true; a.flip = s.to === 'left'; return 0.9; }
        if (kind === 'walk') { a.tx = s.x; return Math.min(1.4, Math.abs(a.x - s.x) / 0.55 + 0.1); }
        if (kind === 'emote') { a.mark = { name: s.is, t: 0 }; return 0.55; }
        if (kind === 'pose') { a.pose = s.is === 'idle' ? null : s.is; return s.sec || 0.35; }
        if (kind === 'strike') { const b = api.find(s.to); a.hit = { t: 0, b, done: false }; api.look(b); return 0.95; }
        if (kind === 'shake') { shake = still ? 0 : 1; G.sfx('boom'); return 0.6; }
        if (kind === 'flash') { flash = still ? 0.25 : 0.7; G.sfx('thunder'); return 0.4; }
        if (kind === 'fall') { a.pose = 'hurt'; api.look(a); a.fade = { t: 0, sec: s.sec || 1.7, wait: still ? 0 : 0.45 }; if (s.with) { const b = api.find(s.with); b.fade = { t: 0, sec: a.fade.sec, wait: a.fade.wait, soft: true }; } a.fade.soft = !!s.soft; if (s.soft) { a.pose = null; G.sfx('magic'); } else { shake = still ? 0 : 0.7; G.sfx('death'); } return a.fade.sec + 0.5; }
        if (kind === 'rise') { a.on = true; a.gone = false; a.x = a.tx; api.look(a); a.fade = { t: 0, sec: s.sec || 1.3, wait: 0, up: true }; G.sfx('magic'); return a.fade.sec + 0.1; }
        if (kind === 'name') { a.name = G.data.cast[s.as].name; return 0.01; }
        if (kind === 'crown') { crown = { x: s.x, y: still ? 0 : -0.62, v: 0, t: 0, ember: !!s.ember, hop: 0 }; api.look({ tx: s.x }); return 1.1; }
        if (kind === 'crack') { if (crown) { const x = px(crown.x), y = foot() - 6 * p; if (!still) { fx.ring(x, y, size() * 0.9, crown.ember ? '#ffb35c' : '#ffe9a4', 0.6); fx.burst(x, y, { n: 46, colors: crown.ember ? ['#ff9a4a', '#ffe08c', '#d8d2d0'] : ['#f6c862', '#ad6c2c', '#ffe9a4', '#5a4a58'], speed: 130, life: 1.1 }); } stream = 2.6; api.src = crown.x; crown = null; shake = still ? 0 : 0.5; } G.sfx('crack'); return 1.5; }
        if (kind === 'dark') { darkTo = s.v ?? 0.5; return s.sec || 0.6; }
        return 0.1;
      },
      join(a) { if (still) return; const x = px(a.x); fx.ring(x, foot(), size() * 0.8, '#ffd98a', 0.7); fx.burst(x, foot() - size() * 0.4, { n: 34, up: true, colors: ['#ffd98a', '#fff6d8', '#f08a3c'], speed: 110, life: 1.1, spread: size() * 0.2 }); },
      settle() { for (const a of actors) { if (a.on) a.x = a.tx; if (a.fade) a.fade.t = a.fade.sec + a.fade.wait; } if (crown) { crown.y = 0; crown.v = 0; } cam = camTo; dark = darkTo; },
      fit(canvas, w, h) {
        W = w; H = h; const d = devicePixelRatio || 1; p = Math.max(1, Math.round((H / 150) * d) / d); g = F.canvas(W, H, canvas, p);
        const bw = Math.ceil((W * WIDE) / p), hh = Math.ceil(H / p), f = Math.round(floorY() / p), tw = 34, th = Math.ceil((hh - f) / 2);
        back = P.make(bw, hh, (r, c) => { c.drawImage(P.bake(bw, f, (b) => G.env.backdrop(b, bw, f, theme)), 0, 0); for (let y = 0; y < 2; y++) for (let x = 0; x * tw < bw; x++) G.env.tile(r, x * tw, f + y * th, tw, th, theme, x, y, null); G.env.veil(r, c, bw, f, theme); G.env.settle(r, c, bw, hh, f, theme); });
      },
      draw(dt) {
        if (!g) return; clock += dt; const t = still ? 0 : clock;
        shake = Math.max(0, shake - dt * 1.8); flash = Math.max(0, flash - dt * 2); stream = Math.max(0, stream - dt); dark = near(dark, darkTo, dt * 3); cam = near(cam, camTo, dt * 3.2);
        g.save(); if (shake) g.translate(Math.round(Math.sin(clock * 70) * shake * 7), Math.round(Math.cos(clock * 60) * shake * 4));
        const bx = Math.round((-extra() / 2 - cam) / p) * p; g.translate(bx, 0); G.fx.backdrop(g, back, p, { H: Math.round(floorY() / p), theme, time: t, ambient: still ? null : [W * WIDE, H] }); g.translate(-bx, 0);
        if (dark > 0.01) { g.fillStyle = `rgba(10,7,20,${dark})`; g.fillRect(-20, -20, W + 40, H + 40); }
        if (fire != null) { const x = px(fire), y = foot() + 2 * p, c = g.createRadialGradient(x, y - 12 * p, 0, x, y - 12 * p, size() * 2.4); c.addColorStop(0, `rgba(255,150,70,${0.42 + Math.sin(t * 7) * 0.03})`); c.addColorStop(1, 'rgba(255,120,50,0)'); g.fillStyle = c; g.fillRect(x - size() * 2.4, y - size() * 2.6, size() * 4.8, size() * 5.2); }
        for (const a of actors) actor(a, dt, t);
        if (fire != null) { const x = px(fire), y = foot() + 2 * p; G.fx.fire(g, x, y, p, t); if (!still && Math.random() < dt * 14) fx.burst(x, y - 12 * p, { n: 1, up: true, colors: ['#ffb35c'], speed: 46, grav: -20, life: 1.6, size: 1 }); }
        if (crown) drop(dt, t); if (stream && !still) flow(dt);
        fx.draw(g, dt, W); g.restore();
        if (flash) { g.fillStyle = `rgba(255,214,170,${flash})`; g.fillRect(0, 0, W, H); }
      },
    };
    function actor(a, dt, t) {
      const d = (a.on ? a.tx : a.x) - a.x, walking = Math.abs(d) > 0.005; a.x += Math.sign(d) * Math.min(Math.abs(d), dt * 0.55); if (a.leaving && !walking) a.gone = true;
      if (a.gone) return; const z = size() * a.big, y = foot(); let x = px(a.x), pose = walking ? 'walk' : a.pose || 'idle', white = 0; if (x < -z || x > W + z) return;
      if (a.hit) { // atılıp vurur, sonra yerine döner
        const h = a.hit; h.t += dt; const q = Math.min(1, h.t / 0.8), go = q < 0.3 ? 0 : q < 0.5 ? ease((q - 0.3) / 0.2) : 1 - ease((q - 0.5) / 0.5), gap = (h.b.x - a.x) * W; x += (gap - Math.sign(gap) * z * 0.45) * go; pose = q < 0.3 ? 'windup' : q < 0.62 ? 'attack' : 'walk';
        if (q >= 0.48 && !h.done) { h.done = true; h.b.hurt = 0.35; G.sfx('crit'); shake = still ? 0 : 0.5; if (!still) { const bx = px(h.b.x), by = y - size() * h.b.big * 0.42; fx.slash(bx, by, size() * 0.6, gap < 0 ? Math.PI : 0, '#fff2cc', true); fx.burst(bx, by, { n: 22, colors: ['#fff6d8', '#ffb35c', '#e2562a'], speed: 120, life: 0.6 }); } }
        if (q >= 1) a.hit = null;
      }
      if (a.hurt > 0) { a.hurt -= dt; pose = 'hurt'; white = a.hurt > 0.2 ? 0.8 : 0; }
      const talk = talker === a, hop = still ? 0 : walking ? Math.abs(Math.sin(clock * 10)) * 2 * p : talk ? Math.abs(Math.sin(clock * 9)) * 2 * p : 0;
      if (a.fade) { // küle dönüşür ya da külden toplanır
        const f = a.fade; f.t += dt; const q = Math.max(0, Math.min(1, (f.t - f.wait) / f.sec)); if (!f.art) f.art = G.fx.dissolve(P.get(a.look, f.up || f.soft ? 'idle0' : 'hurt'));
        const cv = f.art.cv, w = (z * cv.width) / G.art.unit(a.look), left = -w / 2, top = -z * (23 / 24) - (w - z) / 2, dir = a.flip ? -1 : 1;
        for (const [u, v] of f.art.step(f.up ? 1 - q : q)) if (!still) fx.burst(x + (left + u * w) * dir, y + top + v * w, { n: 1, up: true, colors: [ASH[Math.floor(Math.random() * 4)]], speed: 44, grav: -34, life: 1.5 });
        if (q < 1 || f.up) { if (q < 0.6 !== !!f.up) F.shadow(g, x, y, z); g.save(); g.imageSmoothingEnabled = false; g.translate(Math.round(x), Math.round(y)); g.scale(dir, 1); g.drawImage(cv, left, top, w, w); g.restore(); }
        if (q >= 1) { if (f.up) a.fade = null; else a.gone = true; } return;
      }
      F.shadow(g, x, y, z); P.draw(g, a.look, x, y - hop, z, { flip: a.flip, pose, white, alpha: a.ghost ? 0.82 : 1, frame: Math.floor(t * (walking ? 10 : 1.8)) });
      if (a.ghost && !still && Math.random() < dt * 9) fx.burst(x, y - z * 0.4, { n: 1, up: true, spread: z * 0.35, colors: ['#ff9a4a', '#d8d2d0'], speed: 22, grav: -18, life: 1.3, size: 1 });
      if (a.mark) { const m = a.mark, art = G.emote(m.name); m.t += dt; if (m.t > 1.7) { a.mark = null; return; } const up = still ? 1 : Math.min(1, m.t / 0.14), s = p * 1.5, my = y - z * (23 / 24 - P.headroom(a.look)) - art.height * s - 5 * p + (1 - up) * 8 * p; g.imageSmoothingEnabled = false; g.globalAlpha = m.t > 1.4 ? (1.7 - m.t) / 0.3 : 1; g.drawImage(art, Math.round(x - (art.width * s) / 2), Math.round(my), Math.round(art.width * s), Math.round(art.height * s)); g.globalAlpha = 1; }
    }
    // Düşüp seken taç ya da havada süzülen hatıra koru
    function drop(dt, t) {
      const c = crown, x = px(c.x); c.t += dt; if (c.ember) { c.y = near(c.y, -0.16, dt * 3); const y = foot() + c.y * H + Math.sin(t * 2.2) * 3 * p, e = G.emote('ember'), s = p * 2; glow(x, y, 26, '255,170,90'); g.imageSmoothingEnabled = false; g.drawImage(e, Math.round(x - (e.width * s) / 2), Math.round(y - (e.height * s) / 2), e.width * s, e.height * s); return; }
      if (c.y < 0 || c.v < 0) { c.v += dt * 3.4; c.y += c.v * dt; if (c.y >= 0) { c.y = 0; c.hop++; c.v = c.hop < 3 ? -c.v * 0.38 : 0; G.sfx('stamp'); if (!still) fx.dust(x, foot(), 6); } }
      const art = G.crownArt(9), y = foot() + c.y * H; glow(x, y - 8 * p, 24, '255,120,60'); g.imageSmoothingEnabled = false; g.drawImage(art.cv, Math.round(x - art.cx * p), Math.round(y - art.base * p), art.W * p, art.H * p);
    }
    function glow(x, y, r, c) { const rad = r * p, k = g.createRadialGradient(x, y, 0, x, y, rad); k.addColorStop(0, `rgba(${c},${still ? 0.4 : 0.34 + Math.sin(clock * 3) * 0.12})`); k.addColorStop(1, `rgba(${c},0)`); g.fillStyle = k; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
    // Kırılan taçtan kalkan kül: hep aynı yöne, doğuya gider
    function flow(dt) { const x = px(api.src); for (let n = Math.random() < dt * 60 ? 2 : 1; n > 0; n--) { const y0 = foot() - 4 * p; fx.shot(x + (Math.random() - 0.5) * 14 * p, y0, x + W * (0.55 + Math.random() * 0.3), H * (0.05 + Math.random() * 0.3), { life: 1 + Math.random() * 0.5, arc: -H * 0.12, r: 0, color: ASH[Math.floor(Math.random() * 4)] }); } }
    return api;
  };
})();
