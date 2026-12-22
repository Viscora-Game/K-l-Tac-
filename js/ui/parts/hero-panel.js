// Ekip ekranının ortası: canlı karakter, etrafında ekipman yuvaları, altında statlar.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, F = G.field, { h, calm, loop } = G.ui;
  const { LABEL, fmt } = G.statBar;
  // Çubuk, ekibin o alandaki en iyisine göre dolar; açık renkli uç eşyadan gelir
  function statList(c) { const st = S.charStats(c), bare = S.charStats({ ...c, equip: {} }), all = S.get().order.map((id) => S.charStats(S.get().chars[id])); return h('ul.stats-list.two', null, Object.keys(LABEL).map((k) => G.statBar(k, { value: st[k], base: bare[k], max: Math.max(...all.map((o) => o[k])) * 1.05 }))); }
  const stars = (c) => h('span.stars', { role: 'img', 'aria-label': T`${c.stars} yıldız` }, h('b', null, '★'.repeat(c.stars)), '★'.repeat(D.progress.maxStars - c.stars));

  // Boş yuvada, karakterin oraya takabileceği en ağır türün soluk çizimi durur
  const wanted = (c, key) => Object.keys(D.items).filter((base) => D.items[base].slot === key && S.canEquip(c, { base }).ok).sort((a, b) => ((D.weights[D.items[b].weight] || {}).rank || 0) - ((D.weights[D.items[a].weight] || {}).rank || 0))[0];
  function slotButton(c, key, on, better, pick) {
    const it = c.equip[key] && S.getItem(c.equip[key]);
    return h('button.gear', { 'aria-pressed': String(on), 'aria-label': `${D.slots[key]}: ${it ? D.items[it.base].name : T`boş`}${better ? T`, daha iyisi çantada` : ''}`, title: D.slots[key], onclick: () => pick(key), style: it ? `--rarity: ${D.rarities[it.rarity].color}` : null },
      it ? [G.sprites.portraitItem(it, 40), h('small', null, T`Sv ${it.lvl || 1}`)] : [h('span.want', null, G.sprites.portraitItem({ base: wanted(c, key) }, 32)), h('small.none', null, D.slots[key])], better && h('i.better', { 'aria-hidden': 'true' }, '▲'));
  }
  // Biyom sahnesinde karakter: dokununca saldırı pozunu gösterir, kaydırınca komşu karaktere geçilir
  G.heroPanel = function (c, slot, { onSlot, onStep, field }) {
    const look = S.lookOf(c), canvas = h('canvas', { 'aria-hidden': 'true' }), box = h('div.podium', { onpointerdown: (e) => { if (e.button) return; downX = e.clientX; box.setPointerCapture(e.pointerId); }, onpointercancel: () => { downX = null; }, onpointerup: (e) => { if (downX == null) return; const d = e.clientX - downX; downX = null; if (Math.abs(d) > 36) onStep(d < 0 ? 1 : -1); else hit = 0.42; } }, canvas), still = calm();
    const theme = D.stages[Math.min(S.get().cleared, D.stages.length - 1)].theme; let downX = null, g = null, back = null, W = 0, H = 0, p = 1, clock = 0, hit = 0, stop = null;
    const keys = Object.keys(D.slots), list = S.betterItems(c.id), at = (k) => slotButton(c, k, k === slot, list.some((i) => D.items[i.base].slot === k), onSlot);
    const turn = (d, sign, label) => h('button.turn', { 'aria-label': label, 'data-k': 'step' + d, onclick: () => onStep(d) }, sign);
    const el = h('div.hero-panel.panel', null, h('div.title-row', null, turn(-1, '◀', T`Önceki karakter`), h('div', null, h('h2', null, c.name), h('small.dim', null, `${D.races[c.race].name} ${D.classes[c.cls].name}`), stars(c)), turn(1, '▶', T`Sonraki karakter`)),
      h('div.stage-row', null, h('div.gears', null, keys.slice(0, 2).map(at)), box, h('div.gears', null, keys.slice(2).map(at))),
      h('div.acts', null, h('span.power', { title: T`Güç` }, G.sprites.ui('power', 24), h('b', null, G.lang.num(S.power(c)))), field),
      statList(c));
    function fit() {
      W = box.clientWidth; H = box.clientHeight; if (!W || !H) return; p = Math.max(1, Math.floor(Math.min(H / 58, W / 50))); g = F.canvas(W, H, canvas);
      const w = Math.ceil(W / p), hh = Math.ceil(H / p), f = Math.round(hh * 0.74);
      back = G.sprites.make(w, hh, (r, x) => { x.save(); x.beginPath(); x.rect(0, 0, w, f); x.clip(); G.env.backdrop(r, w, f, theme); x.restore(); for (let i = 0; i * 26 < w; i++) G.env.tile(r, i * 26, f, 26, hh - f, theme, i, 0, null); });
    }
    function frame(dt) {
      if (!g) return; if (!still) clock += dt; hit = Math.max(0, hit - dt); g.imageSmoothingEnabled = false; g.drawImage(back, 0, 0, back.width * p, back.height * p); if (!still) G.fx.scenery(g, back.width, Math.round(back.height * 0.74), p, theme, clock);
      const y = H * 0.9; F.shadow(g, W / 2, y, 48 * p); G.sprites.draw(g, look, W / 2, y, 48 * p, { pose: hit > 0.28 ? 'windup' : hit > 0.12 ? 'attack' : hit > 0 ? 'recover' : 'idle', frame: Math.floor(clock * 1.8), at: hit > 0.28 ? (0.42 - hit) / 0.14 : 1 - hit / 0.28 });
    }
    return { el, fit, glow(kind) { box.classList.add('glow-' + kind); }, start() { fit(); stop = loop(frame); }, stop() { if (stop) stop(); } };
  };
  G.heroPanel.LABEL = LABEL; G.heroPanel.fmt = fmt; G.heroPanel.stars = stars;
})();
