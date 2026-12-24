// Kül Kulesi ekranı: solda kaydırılan kule kesiti, sağda seçili katın kuralı, düşmanları ve ödülü. arg.res: az önce biten savaşın sonucu.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, K = G.tower, P = G.sprites, { h, fill, calm, loop } = G.ui, { screens, go } = G.app, A = G.towerArt, ALL = D.tower.floors;

  screens.tower = (arg) => {
    const res = arg && arg.res, v = K.view(), t = K.now(), next = v.floor + 1, plan = K.plan(t.week, t.tier), still = calm(); let sel = next, box = null, scale = 1, stop = null, clock = 0, tick = 0;
    const sky = h('canvas.sky', { 'aria-hidden': 'true' }), roof = h('canvas.tower-cap', { 'aria-hidden': 'true' }), base = h('canvas.tower-cap', { 'aria-hidden': 'true' }), hero = h('div.climber', { 'aria-hidden': 'true' }, P.portrait(S.lookOf(S.get().chars.hero), 48));
    const rooms = plan.rules.map(() => h('canvas', { 'aria-hidden': 'true' })), drawn = new Map(); // drawn: kat → düşmansız odanın tuvali
    const rows = plan.rules.map((rule, i) => { const f = i + 1, chest = D.tower.chests[f]; return h('button.floor' + (f <= v.floor ? '.done' : f === next ? '.now' : '') + (K.isBoss(f) ? '.boss' : ''), { 'data-k': 'f-' + f, 'aria-label': T`Kat ${f}` + ', ' + rule.name, onclick: () => pick(f) }, h('b', null, f), rooms[i], h('span', null, h('small', null, rule.name), chest && P.ui('chest', 24))); });
    const tall = h('div.tower-tall', null, sky, roof, base, rows, hero), view = h('div.tower-view', { onscroll: () => { idle = false; } }, tall), side = h('aside.side.panel'), el = h('section.tower', null, h('div.tower-field', null, view, h('div.tier' + (v.tier ? '' : '.easy'), null, G.tierName(v.tier))), side);
    let idle = false;

    function pick(f) { sel = f; rows.forEach((n, i) => n.setAttribute('aria-pressed', String(i + 1 === f))); panel(); }
    function helpers(st) { const count = {}; st.enemies.forEach(([id]) => { if (!D.enemies[id].note) count[id] = (count[id] || 0) + 1; }); const ids = Object.keys(count); return ids.length > 0 && h('ul.foes', { 'aria-label': T`Yanlarındakiler` }, ids.map((id) => { const met = G.bestiary.met(id); return h('li', { title: met ? D.enemies[id].name : T`Henüz karşılaşmadın` }, P.portrait(D.enemies[id].look, 36, !met), h('span', null, '×' + count[id])); })); }
    function prizes(st) { const c = st.chest || {}, one = (icon, text) => h('span.prize', null, P.ui(icon, 24), text); return h('div.prizes', null, h('div', null, one('coin', G.lang.num(st.gold)), one('xp', G.lang.num(st.xp)), c.item && one('sack', D.rarities[c.item].name), c.shards && one('plus', T`${c.shards * K.shards(t)} parça`))); }
    function panel() {
      const st = K.stage(sel, t), done = sel <= v.floor, out = S.get().order.filter((id) => K.rest(id, t)).sort((a, b) => K.rest(b, t) - K.rest(a, t)), rested = K.fresh().length;
      side.style.setProperty('--rule', st.rule.color);
      fill(side, h('div.side-head', null, h('small.dim', null, T`Kat ${sel}/${ALL}`, ' · ', D.towerWings[st.wing].name), h('h2', null, st.name)),
        h('div.floor-info', null, v.fell && h('p.fell', null, T`Geçen hafta ${D.tower.tier.keep}. kata çıkılamadı, kule bir kademe yumuşadı.`), h('p.rule', null, st.rule.desc), done ? h('p.dim', null, T`Bu katı geçtin.`) : [G.foeNotes(G.foeKinds(st)), helpers(st), prizes(st)],
          out.length > 0 && h('div.hurt', null, h('h3', null, T`Dinlenenler`), h('ul', null, out.map((id) => h('li', { title: S.get().chars[id].name }, P.portrait(S.lookOf(S.get().chars[id]), 36), G.towerRest(id)))), h('small.dim', null, T`Boss katı geçilince ve her yeni gün herkes iyileşir.`))),
        h('small.dim.week', null, T`Yeni kule ${v.days} gün sonra`, v.best > 0 && h('span.best', null, ' · ', v.bestTier ? T`Rekor: kademe ${v.bestTier}, ${v.best}. kat` : T`Rekor ${v.best}. kat`)),
        h('div.go', null, h('button', { 'data-k': 'map', onclick: () => go('map') }, T`Harita`), sel === next ? h('button.primary', { 'data-k': 'climb', disabled: !rested, onclick: () => go('prep', 'kule') }, rested ? T`Hazırlan` : T`Yarın gel`) : h('button', { onclick: () => { pick(next); show(next); } }, T`${next}. kata git`)));
    }

    // --- Kule: odalar görünür olunca, karede bir kat çizilir ---
    const y = (f) => A.topOf(f, ALL) * scale, show = (f, smooth = !still) => view.scrollTo({ top: y(f) + (A.tall(f) * scale - view.clientHeight) / 2, behavior: smooth ? 'smooth' : 'auto' });
    const stand = (f, move) => { hero.classList.toggle('move', !!move); hero.style.transform = `translateY(${y(f) + (A.tall(f) - A.SLAB + 1) * scale - 48 * scale}px)`; };
    // Odadaki yerleri: boss ortada arkada, ötekiler sağa doğru dizilir. Kahraman solda durur
    function crowd(f) {
      const st = K.stage(f, t), ids = G.foeKinds(st), foot = A.tall(f) - A.SLAB - 1, big = st.rule.foe ? st.rule.foe.big : 1, X = A.ROOM.x + 66, wide = A.ROOM.w - 68, rest = ids.filter((id) => !D.enemies[id].boss);
      const list = ids.filter((id) => D.enemies[id].boss).map((id) => ({ look: D.enemies[id].look, x: X + wide * 0.52, y: foot - 5, z: 120 })); rest.forEach((id, i) => list.push({ look: D.enemies[id].look, x: list.length > i ? X + wide * (i ? 0.9 : 0.1) : X + (wide * (i + 0.5)) / rest.length, y: foot, z: 72 * Math.min(1.2, st.rule.count === 0 ? big : 1) })); return list;
    }
    function paint(f, frame = 0) {
      const c = rooms[f - 1], h0 = A.tall(f); if (!drawn.has(f)) { const st = K.stage(f, t); drawn.set(f, { back: P.make(A.W, h0, (r, g) => A.floor(r, g, f, st.wing, st.rule.color)), foes: f > v.floor ? crowd(f) : [] }); }
      const d = drawn.get(f); if (c.width !== A.W || c.height !== h0) { c.width = A.W; c.height = h0; } const g = c.getContext('2d'); g.clearRect(0, 0, A.W, h0); g.drawImage(d.back, 0, 0);
      g.imageSmoothingEnabled = false; d.foes.forEach((e, i) => P.draw(g, e.look, e.x, e.y, e.z, { flip: true, frame: frame + i })); if (f > next) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(15,10,30,.3)'; g.fillRect(0, 0, A.W, h0); g.globalCompositeOperation = 'source-over'; }
    }
    function step(dt) {
      if (!view.clientHeight) return; clock += dt; if (!still && Math.floor(clock * 2) !== tick) { tick = Math.floor(clock * 2); if (drawn.has(next)) paint(next, tick); }
      if (idle) return; const a = view.scrollTop - 200, b = view.scrollTop + view.clientHeight + 200, mid = view.scrollTop + view.clientHeight / 2; let best = 0, far = 1e9;
      for (let f = 1; f <= ALL; f++) { const top = y(f), end = top + A.tall(f) * scale; if (drawn.has(f) || end < a || top > b) continue; const d = Math.abs((top + end) / 2 - mid); if (d < far) { far = d; best = f; } }
      if (best) paint(best); else idle = true;
    }
    function fit() {
      const w = view.clientWidth, hh = view.clientHeight; if (!w) return; scale = hh >= 540 && w >= A.W * 2 + 200 ? 2 : 1; const H = A.heightOf(ALL) * scale, px = (n) => n * scale + 'px';
      tall.style.height = H + 'px'; tall.style.setProperty('--w', px(A.W)); rows.forEach((n, i) => { n.style.top = y(i + 1) + 'px'; n.style.height = px(A.tall(i + 1)); });
      const cap = (c, h0, top, draw) => { const p = P.make(A.W, h0, draw); c.width = A.W; c.height = h0; c.getContext('2d').drawImage(p, 0, 0); c.style.height = px(h0); c.style.top = top + 'px'; }; cap(roof, A.TOP, 0, A.crown); cap(base, A.FOOT, H - A.FOOT * scale, A.foot);
      const q = scale * 2, W0 = Math.ceil(w / q), H0 = Math.ceil(H / q), s = P.bake(W0, H0, (r) => A.sky(r, W0, H0)); sky.width = W0; sky.height = H0; sky.getContext('2d').drawImage(s, 0, 0); sky.style.width = W0 * q + 'px'; sky.style.height = H0 * q + 'px';
      hero.style.left = `calc(50% + ${(A.ROOM.x + 34 - A.W / 2) * scale}px)`; const face = hero.firstChild; face.style.width = face.style.height = 48 * scale + 'px'; hero.style.marginLeft = -24 * scale + 'px';
      stand(climbing ? next - 1 : next); show(next, false); idle = false;
    }
    // Kazanınca kahraman, pencere kapanınca bir kat yukarı çıkar
    let climbing = !!(res && res.win && !res.top);
    function shut() { if (!box) return; box.stop(); box.veil.remove(); box = null; if (climbing) { climbing = false; stand(next, !still); G.sfx('drop'); } const b = side.querySelector('[data-k=climb]'); if (b) b.focus({ preventScroll: true }); }
    function open() { box = G.towerResult(res, { onClose: shut, onRetry: () => go('prep', 'kule') }); box.veil = h('div.veil', null, box.el); el.append(box.veil); box.start(); box.el.querySelector('.primary, button').focus({ preventScroll: true }); }
    return { bare: true, hold: !!res, music: ['void', 0], el, resize: fit, back: () => { if (box) shut(); else go('map'); },
      mount() { pick(next); fit(); stop = loop(step); if (res) { G.sfx(res.win ? 'win' : 'lose'); open(); } }, destroy() { if (box) box.stop(); if (stop) stop(); } };
  };
})();
