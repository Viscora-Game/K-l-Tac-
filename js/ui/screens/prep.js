// Savaş öncesi dizilim: karakterler sürüklenerek ya da seç-dokun ile yerleştirilir.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, F = G.field, { h, fill, calm, loop } = G.ui, { screens, go } = G.app;
  const homeX = G.battle.homeX, B = D.board;

  screens.prep = (index) => {
    const st = D.stages[index], still = calm(), size = () => Object.keys(S.get().team).length, char = (id) => S.get().chars[id];
    const canvas = h('canvas', { 'aria-hidden': 'true' }), cells = h('div'), field = h('div.field', null, canvas, cells), side = h('aside.side.panel'), ghost = h('div.ghost', { hidden: true });
    const el = h('section.prep', null, field, side, ghost), actors = {}; // actors: ekrandaki konum ve iniş animasyonu
    let L = null, g = null, sel = null, held = null, note = '', clock = 0, stop = null; // held: { id, px, py, cell, inside }
    const dark = new Set(st.enemies.map(([e]) => e).filter((e) => !G.bestiary.met(e))), fx = G.fx.create(() => (L ? L.p : 1)), warm = G.sprites.warmer([...st.enemies.map(([e]) => D.enemies[e].look), ...Object.keys(S.get().team).map((id) => S.lookOf(char(id)))]); // savaşın hareket kareleri oyuncu dizilim yaparken hazırlanır, savaşta takılma olmaz

    const spot = (id) => { const t = S.get().team[id]; return t && L.foot(homeX('ally', t.depth), t.lane); };
    const toCell = (c) => (c && c.x < B.sideDepth ? { depth: B.sideDepth - 1 - c.x, lane: c.lane } : null);
    const land = (id) => { const p = spot(id); if (!p) return; const a = actors[id] = actors[id] || { ...p }; a.land = 0.28; if (!still) fx.dust(p.x, p.y, 9); };
    function put(id, c) {
      const other = S.at(c.depth, c.lane);
      if (!S.place(id, c.depth, c.lane)) { note = T`Takım dolu (${B.maxTeam}). Önce birini yedeğe al.`; return false; }
      land(id); if (other && other !== id) land(other); G.sfx('drop'); return true;
    }
    function bench(id) { if (size() < 2) { note = T`Sahada en az bir karakter kalmalı.`; return; } S.unplace(id); delete actors[id]; }

    function suit() { const r = G.gear.equipTeam(); note = T`Ekip kuşandı: güç ${G.lang.num(r.from)} → ${G.lang.num(r.to)}`; panel(); }

    const drag = G.drag({
      onStart(id, e) { held = { id, touch: e.pointerType !== 'mouse' }; sel = id; note = ''; el.classList.add('dragging'); ghost.replaceChildren(G.sprites.portrait(S.lookOf(char(id)), Math.round(L.size))); panel(); },
      onMove(e) {
        const r = field.getBoundingClientRect(), k = r.width / field.clientWidth || 1, lift = held.touch ? 26 : 0, y = e.clientY - lift; // parmağın altında kalmasın
        held.px = (e.clientX - r.left) / k; held.py = (y - r.top) / k;
        held.inside = e.clientX >= r.left && e.clientX <= r.right && y >= r.top && y <= r.bottom;
        const cell = held.inside ? toCell(L.at(held.px, held.py)) : null, old = held.cell; held.cell = cell;
        ghost.hidden = held.inside; ghost.style.transform = `translate(${e.clientX}px, ${y}px) translate(-50%, -70%)`;
        if ((cell && cell.depth) !== (old && old.depth)) hint();
      },
      onEnd(e, cancelled) {
        const { id, cell, inside, px, py } = held, was = S.get().team[id]; held = null; ghost.hidden = true; el.classList.remove('dragging');
        if (!cancelled) { if (cell) { if (was || size() < B.maxTeam || S.at(cell.depth, cell.lane)) actors[id] = { x: px, y: py + L.size * 0.45 }; put(id, cell); } else if (was && !inside && side.contains(document.elementFromPoint(e.clientX, e.clientY))) bench(id); else if (was) actors[id] = { x: px, y: py + L.size * 0.45 }; }
        sel = null; paint();
      },
    });

    function tap(depth, lane) {
      const who = S.at(depth, lane); note = '';
      if (!sel) sel = who; else if (sel === who) sel = null; else { put(sel, { depth, lane }); sel = null; }
      paint();
    }
    // Karoların üstündeki görünmez düğmeler: dokunma, klavye ve ekran okuyucu için
    function buildCells() {
      const list = [];
      for (let depth = 0; depth < B.sideDepth; depth++) for (let lane = 0; lane < B.lanes; lane++) {
        const c = L.cell(homeX('ally', depth), lane), who = S.at(depth, lane);
        list.push(h('button.cell', { 'data-k': `${depth}-${lane}`, style: { left: c.x + 'px', top: c.y + 'px', width: c.w + 'px', height: c.h + 'px' }, 'aria-label': T`${D.rows[depth].name}, hat ${lane + 1}: ${who ? char(who).name : T`boş`}`,
          onpointerdown: (e) => drag.grab(e, S.at(depth, lane)), onclick: () => tap(depth, lane) }));
      }
      fill(cells, list);
    }
    const hintEl = h('p.hint', { 'aria-live': 'polite' });
    function hint() {
      const row = held && held.cell ? held.cell.depth : sel && S.get().team[sel] ? S.get().team[sel].depth : null;
      hintEl.replaceChildren(note || (sel && row != null ? `${D.rows[row].name}: ${D.rows[row].hint}.` : sel ? T`${char(sel).name} için bir karo seç.` : T`Karakterini tutup istediğin karoya sürükle.`), !note && sel && row != null ? h('span.more', null, ' ' + D.classes[char(sel).cls].desc) : '');
    }
    function panel() {
      const s = S.get(), t = sel && s.team[sel]; hint(); for (const id in s.team) warm.add(S.lookOf(char(id)));
      fill(side, h('div', null, h('small.dim', null, T`Bölüm ${index + 1}`), h('h2', null, st.name)), G.odds.meter(st), G.odds.weak(st) && !sel ? G.advice.button(index, suit) : '', D.events[st.theme] ? h('p.region-event', { title: D.events[st.theme].desc }, h('b', null, D.events[st.theme].name), ' ', D.events[st.theme].desc) : '', G.passives.forTeam(st.theme), hintEl,
        S.reserves().length ? h('h3', null, T`Yedekler`) : '', h('div.bench', null, S.reserves().map((id) => h('button.chip', { 'data-k': 'c-' + id, 'aria-pressed': String(sel === id), onpointerdown: (e) => drag.grab(e, id, side.classList.contains('scrolls')), onclick: () => { note = ''; sel = sel === id ? null : id; paint(); } },
          G.sprites.portrait(S.lookOf(char(id)), 48), h('span', null, h('b', null, char(id).name), h('small', null, T`Sv ${G.bench.preview(char(id)).level}`)), G.passives.mark(char(id), st.theme)))),
        ...(sel && !held ? [h('div.picked', null, h('button', { onclick: () => go('roster', { id: sel, back: index }) }, T`Geliştir`), t && size() > 1 && h('button', { onclick: () => { bench(sel); sel = null; paint(); } }, T`Yedeğe al`))] : []),
        h('div.go', null, h('button', { onclick: () => go('map', { focus: index }) }, T`Harita`), h('button.primary', { disabled: !size(), onclick: () => go('fight', index) }, T`Savaş`)));
      side.classList.toggle('scrolls', side.scrollHeight > side.clientHeight + 1);
    }
    function paint() { if (L) buildCells(); panel(); }

    function frame(dt) {
      if (!L) return; if (!still) clock += dt; if (!held && (clock > 0.3 || still)) warm.step(4); // ekran yerine otururken ve sürüklerken beklenir
      const s = S.get(); F.board(g, L, st.theme, clock);
      if (sel || held) for (let x = 0; x < B.sideDepth; x++) for (let lane = 0; lane < B.lanes; lane++) F.mark(g, L, x, lane, '#5fd0bd', still ? 0.16 : 0.13 + Math.sin(clock * 5) * 0.05, 3);
      if (held && held.cell) F.mark(g, L, homeX('ally', held.cell.depth), held.cell.lane, '#ffd98a', 0.4);
      else if (sel && !held && s.team[sel]) F.mark(g, L, homeX('ally', s.team[sel].depth), s.team[sel].lane, '#ffd98a', 0.32);
      const list = st.enemies.map(([e, depth, lane], i) => { // karşılaşılmamış düşman silüet durur
        const look = D.enemies[e].look, z = L.size * (D.enemies[e].big || 1); return { look, ...F.stand(L, L.foot(homeX('enemy', depth), lane), look, z), z, flip: true, shade: dark.has(e), i: i + 3 }; });
      Object.keys(s.team).forEach((id, i) => {
        if (held && held.id === id) return;
        const to = spot(id), a = actors[id] = actors[id] || { ...to }, q = still ? 1 : Math.min(1, dt * 16); a.x += (to.x - a.x) * q; a.y += (to.y - a.y) * q;
        a.land = Math.max(0, (a.land || 0) - dt); const w = still ? 0 : Math.sin((a.land / 0.28) * Math.PI) * 0.16; // yere inerken hafif basılma
        list.push({ look: S.lookOf(char(id)), x: a.x, y: a.y, z: L.size, sx: 1 + w, sy: 1 - w, i });
      });
      list.sort((a, b) => a.y - b.y).forEach((u) => { F.shadow(g, u.x, u.y, u.z); G.sprites.draw(g, u.look, u.x, u.y, u.z, { flip: u.flip, shade: u.shade, sx: u.sx, sy: u.sy, frame: Math.floor(clock * 1.8 + u.i * 0.37) }); });
      fx.draw(g, dt, L.width);
      if (held && held.inside) { const y = held.py + L.size * 0.45; F.shadow(g, held.px, y + L.p * 5, L.size, 0.8); G.sprites.draw(g, S.lookOf(char(held.id)), held.px, y - L.p * 4, L.size * 1.08, { tilt: still ? 0 : Math.sin(clock * 9) * 0.05 }); }
    }
    function fit() { if (!field.clientWidth) return; L = F.layout(field.clientWidth, field.clientHeight); g = F.canvas(L.width, L.height, canvas, L.p); for (const id in actors) delete actors[id]; paint(); }
    return { bare: true, music: [st.theme, 0], el, back: () => go('map', { focus: index }), resize: fit, mount() { panel(); fit(); stop = loop(frame); }, destroy() { drag.dispose(); if (stop) stop(); } };
  };
})();
