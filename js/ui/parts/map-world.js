// Kaydırılabilir piksel dünya haritası: arazi, sis, düğümler, kahraman ve zafer animasyonu.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, M = G.mapArt, MAP = M.MAP, { h, calm, wait, loop } = G.ui;
  const P = G.sprites, themes = D.biomes.map((b) => b.theme), total = D.stages.length;
  const NEAR = 0.6, BUDGET = 4, RUSH = 10; // NEAR: ekranın kaç biyom ötesi hazır tutulur, BUDGET: kare başına çizim süresi (ms), RUSH: ekranda boş yer varken
  const nodeArt = (kind, theme) => P.memo(`node:${kind}:${theme}`, () => P.toCanvas(G.uiArt.node(kind, G.env.THEMES[theme].accent)));
  const nodeLook = (st, state) => { const boss = st.kind === 'boss', art = () => (boss ? G.mapBoss(st) : nodeArt(st.kind, st.theme)); return state === 'next' ? art() : P.memo(`node:${boss ? st.name : st.kind + ':' + st.theme}:${state}`, () => P.tone(art(), state === 'far' ? 0.75 : 0.3, state === 'far' ? 0.6 : 0.72)); };

  // cleared: haritada görünen ilerleme (zafer animasyonu bitene kadar gerçeğin bir gerisinde kalabilir)
  G.mapWorld = function ({ cleared, onPick, onBiome }) {
    const still = calm(), land = h('div.land'), scroller = h('div.scroller', { tabindex: '-1' }, land), sky = h('canvas.sky', { 'aria-hidden': 'true' }), el = h('div.world', null, scroller, sky);
    const heroBox = h('canvas.walker', { 'aria-hidden': 'true' }), look = S.lookOf(S.get().chars.hero);
    let k = 1, H = MAP.h, nodes = [], chunks = [], buttons = [], near = [], jobs = new Map(), viewW = 0, viewH = 0, tick = 0, heroKey = '', hero = { x: 0, y: 0, walk: false, flip: false }, g = null, sg = null, unit = 1, clock = 0, stop = null, biome = -1, selected = -1, dead = false, mover = null, gone = null;
    const locked = (bi) => bi * MAP.per > cleared, seat = (i) => ({ x: nodes[i].x - (D.stages[i].kind === 'boss' ? 15 : 6) - (14 * unit) / k, y: nodes[i].y + 9 });

    function layer(cls, canvas, bi) { canvas.className = cls; Object.assign(canvas.style, { left: bi * MAP.w * k + 'px', width: MAP.w * k + 'px', height: H * k + 'px' }); land.prepend(canvas); return canvas; }
    const range = () => { const l = scroller.scrollLeft / k / MAP.w; return [l, l + viewW / k / MAP.w]; };
    // Bir parçanın tuvali: hazırsa döner, değilse verilen süre kadar çizmeye devam eder
    function art(kind, bi, ms) {
      const key = `${kind}:${bi}:${H}`; if (jobs.get(key) === true) return P.memo(key);
      if (!jobs.has(key)) { const done = P.has(key); jobs.set(key, done || P.bakeSteps(MAP.w, H, kind === 'fog' ? (r) => M.fogSteps(r, MAP.w, H, bi, bi === themes.length - 1) : (r) => M.chunkSteps(r, MAP.w, H, themes, bi, nodes))); if (done) return P.memo(key); }
      const c = jobs.get(key).step(ms); if (c) { P.memo(key, () => c); jobs.set(key, true); } return c;
    }
    // Biyomu ekrana ekler; ms bütçesi yetmezse sonraki karede sürer
    function attach(bi, ms) {
      const end = performance.now() + ms, left = () => Math.max(0.5, end - performance.now()), hidden = locked(bi), ground = art('map', bi, left()); if (!ground) return false;
      const veil = hidden ? art('fog', bi, left()) : null; if (hidden && !veil) return false;
      const c = chunks[bi] = {}; if (veil) c.fog = layer('fog', veil, bi); c.path = layer('path', pathOf(bi), bi); c.ground = layer('chunk', ground, bi); return true;
    }
    function detach(bi) { const c = chunks[bi]; [c.fog, c.path, c.ground].forEach((n) => n && n.remove()); chunks[bi] = null; }
    function show(bi, on) {
      if (!!near[bi] === on) return; near[bi] = on;
      const mine = buttons.slice(bi * MAP.per, (bi + 1) * MAP.per); if (on) { mine.forEach((b, n) => paintNode(bi * MAP.per + n)); land.append(...mine); } else mine.forEach((b) => b.remove());
    }
    // Yalnızca ekrandaki ve komşu biyomlar sayfada durur; önce görünenler çizilir
    function stream(ms) {
      const [from, to] = range(), mid = (from + to) / 2, order = themes.map((_, i) => i).sort((a, b) => Math.abs(a + 0.5 - mid) - Math.abs(b + 0.5 - mid)), end = performance.now() + ms;
      for (const bi of order) {
        const close = bi + 1 > from - NEAR && bi < to + NEAR; show(bi, close);
        if (!close) { if (chunks[bi]) detach(bi); } else if (!chunks[bi] && performance.now() < end) attach(bi, end - performance.now());
      }
      // Boş kalan sürede uzaktakiler sırayla hazırlanır
      for (const bi of order) { const left = end - performance.now(); if (left < 0.5) return; if (!art('map', bi, left)) return; if (locked(bi) && end - performance.now() > 0.5 && !art('fog', bi, end - performance.now())) return; }
    }
    const pathOf = (bi) => P.bake(MAP.w, H, (r) => M.mapPath(r, MAP.w, bi, nodes, cleared));

    function paintNode(i) {
      const st = D.stages[i], b = buttons[i], done = i < cleared, next = i === cleared;
      b.className = 'node ' + st.kind + (done ? ' done' : next ? ' next' : ' far') + (i === selected ? ' sel' : '');
      b.hidden = locked(Math.floor(i / MAP.per));
      b.setAttribute('aria-label', T`Bölüm ${i + 1}, ${st.name}: ${done ? T`geçildi` : next ? T`sıradaki` : T`kilitli`}`);
      if (b.hidden) return; // sisin altındaki durak çizilmez, açılınca yeniden boyanır
      const art = nodeLook(st, done ? 'done' : next ? 'next' : 'far'); b.replaceChildren(P.copy(art, (st.kind === 'boss' ? G.mapBoss.SIZE : art.width) * k, 'px'));
      if (done) b.append(P.copy(P.memo('cross', () => P.toCanvas(G.uiArt.cross())), 22 * k, 'px cross'));
    }
    function build() {
      nodes = M.nodes(total, H); chunks = themes.map(() => null); near = []; jobs.clear(); heroKey = ''; land.replaceChildren(); Object.assign(land.style, { width: themes.length * MAP.w * k + 'px', height: H * k + 'px' });
      buttons = nodes.map((n, i) => h('button.node', { style: { left: n.x * k + 'px', top: n.y * k + 'px' }, onclick: () => onPick(i) }));
      unit = Math.max(1, Math.round(k * 0.62)); g = G.field.canvas(48 * unit, 48 * unit, heroBox, 0, true); land.append(heroBox);
      Object.assign(hero, seat(Math.min(cleared, total - 1)));
    }
    function fit() {
      const vh = viewH = el.clientHeight || viewH || 215, d = devicePixelRatio || 1; viewW = el.clientWidth || viewW || 480; // pencere küçültülmüşken boy sıfır gelir; harita yine kurulur, boy gelince yenilenir
      const mid = land.clientWidth ? (scroller.scrollLeft + scroller.clientWidth / 2) / k : null;
      k = Math.max(vh / 215, Math.floor((vh / 160) * d) / d); H = Math.ceil(vh / k); P.drop((key) => /^(map|fog):/.test(key) && !key.endsWith(':' + H)); build(); // eski boydaki parçalar bellekte kalmaz
      const q = Math.max(1, Math.round(k * 0.7)); sky.width = Math.ceil(viewW / q); sky.height = Math.ceil(vh / q); sg = sky.getContext('2d'); sg.setTransform(1 / q, 0, 0, 1 / q, 0, 0); // parçacıklar küçük tuvale çizilir, CSS büyütür
      if (mid != null) scroller.scrollLeft = mid * k - scroller.clientWidth / 2;
    }
    const scrollTo = (x, smooth) => scroller.scrollTo({ left: x * k - viewW / 2, behavior: smooth && !still ? 'smooth' : 'instant' });
    const snap = (v) => { const d = devicePixelRatio || 1; return Math.round(v * d) / d; }; // tam ekran pikseli: titreme olmaz
    const follow = () => { scroller.scrollLeft = Math.max(scroller.scrollLeft, snap(hero.x * k) + snap((nodes[0].x - seat(0).x) * k - viewW / 2)); }; // kahramanla kayar; önden gitmişse geri sıçramaz, onu bekler
    // Kamerayı yumuşakça x'e götürür (çizim karesinin içinde)
    const pan = (x, time) => new Promise((ok) => { gone = ok; const a = scroller.scrollLeft, b = x * k - viewW / 2; let sec = 0; mover = (dt) => { const q = Math.min(1, (sec += dt) / time); scroller.scrollLeft = snap(a + (b - a) * q * q * (3 - 2 * q)); if (q >= 1) { mover = null; ok(); } }; });
    function select(i) { const old = selected; selected = i; if (old >= 0) paintNode(old); paintNode(i); }

    function frame(dt) {
      if (!sg) return; if (!still) clock += dt;
      const [from, to] = range(); stream(themes.some((_, bi) => bi + 1 > from && bi < to && !chunks[bi]) ? RUSH : BUDGET); tick++;
      if (mover) mover(dt);
      const step = Math.floor(clock * (hero.walk ? 9 : 1.8)), key = `${hero.walk}${step % 4}${hero.flip}`;
      if (key !== heroKey) { heroKey = key; g.clearRect(0, 0, 48 * unit, 48 * unit); G.field.shadow(g, 24 * unit, 45 * unit, 48 * unit); P.draw(g, look, 24 * unit, 45 * unit, 48 * unit, { pose: hero.walk ? 'walk' : 'idle', frame: step, flip: hero.flip }); }
      heroBox.style.transform = `translate(${snap(hero.x * k) - 24 * unit}px, ${snap(hero.y * k) - 45 * unit}px)`;
      const at = Math.max(0, Math.min(themes.length - 1, Math.floor((scroller.scrollLeft + viewW / 2) / k / MAP.w)));
      if (at !== biome) onBiome(biome = at);
      if (tick % 2) return; sg.clearRect(0, 0, viewW, viewH);
      if (!still && !locked(at)) G.fx.ambient(sg, viewW, viewH, Math.max(1, Math.round(k * 0.7)), themes[at], clock);
    }

    // Zafer: çarpı damgası → yol dolar → (yeni biyomsa) sis dağılır → kahraman yürür
    async function celebrate(i) {
      Object.assign(hero, seat(i)); scrollTo(nodes[i].x); stream(RUSH); await wait(still ? 0 : 450); if (dead) return;
      cleared = i + 1; paintNode(i); buttons[i].lastChild.classList.add('stamp'); G.sfx('stamp'); if (!still) land.classList.add('thud');
      await wait(still ? 0 : 650); if (dead) return; land.classList.remove('thud');
      chunks.forEach((c, bi) => { if (c && Math.abs(bi - i / MAP.per) < 1.2) { c.path.replaceWith(c.path = Object.assign(pathOf(bi), { className: 'path ready', style: c.path.style.cssText })); } });
      if (cleared >= total) return;
      const bi = Math.floor(cleared / MAP.per), opened = cleared % MAP.per === 0;
      if (opened) {
        if (!still) { await pan(nodes[cleared].x, 0.7); if (dead) return; }
        const f = chunks[bi] && chunks[bi].fog; if (f) { f.classList.add('lift'); setTimeout(() => f.remove(), still ? 0 : 1400); }
        for (let n = cleared; n < Math.min(total, cleared + MAP.per); n++) paintNode(n);
        if (!still) { await wait(900); if (dead) return; }
      } else paintNode(cleared);
      await walk(i);
    }
    // Yürüyüş çizim karesinin içinde ilerler: karakter ve kamera aynı karede, aynı miktarda kayar
    async function walk(i) {
      const to = seat(i + 1);
      if (!still) {
        const path = G.mapWalk(seat(i), to, M.pathPoints(nodes).filter((p) => p.seg === i || p.seg === i - 1)); let sec = 0; hero.walk = true;
        await new Promise((ok) => { gone = ok; mover = (dt) => { const p = path.at(sec += dt); hero.x = p.x; hero.y = p.y; follow(); if (p.done) { mover = null; ok(); } }; });
        if (dead) return;
      }
      Object.assign(hero, to, { walk: false }); scrollTo(nodes[i + 1].x);
    }

    // Fareyle tutup sürükleme; dokunmatikte tarayıcının kendi kaydırması çalışır
    let grab = null, dragged = false;
    scroller.addEventListener('pointerdown', (e) => { dragged = false; if (e.pointerType === 'mouse' && e.button === 0) grab = { x: e.clientX, left: scroller.scrollLeft }; });
    const move = (e) => { if (!grab) return; if (!e.buttons) return drop(); const d = e.clientX - grab.x; if (Math.abs(d) > 6) { dragged = true; el.classList.add('grabbing'); } if (dragged) scroller.scrollLeft = grab.left - d; };
    const drop = () => { grab = null; el.classList.remove('grabbing'); setTimeout(() => { dragged = false; }, 0); }; // tıklama aynı anda gelir, sonrakiler yutulmaz
    const swallow = (e) => { if (dragged && scroller.contains(e.target)) { e.stopPropagation(); e.preventDefault(); dragged = false; } }; // pencerede dinlenir: düğme sesi de çıkmasın
    scroller.addEventListener('wheel', (e) => { if (!e.deltaX) { e.preventDefault(); scroller.scrollLeft += e.deltaY; } }, { passive: false });

    return {
      el, fit, select, celebrate, node: (i) => buttons[i],
      showStage: (i, smooth) => { scrollTo(nodes[i].x, smooth); if (!smooth) stream(RUSH); }, showBiome: (bi) => scrollTo((bi + 0.5) * MAP.w, true),
      start() { addEventListener('click', swallow, true); addEventListener('pointermove', move); addEventListener('pointerup', drop); addEventListener('pointercancel', drop); addEventListener('blur', drop); stop = loop(frame); },
      stop() { dead = true; mover = null; if (gone) gone(); removeEventListener('click', swallow, true); removeEventListener('pointermove', move); removeEventListener('pointerup', drop); removeEventListener('pointercancel', drop); removeEventListener('blur', drop); if (stop) stop(); },
    };
  };
})();
