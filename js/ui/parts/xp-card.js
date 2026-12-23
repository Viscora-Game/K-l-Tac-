// Bölüm sonunda bir karakterin kartı: tecrübe çubuğu eskiden yeniye dolar, seviye atlarsa kutlanır.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, P = D.progress;
  const LABEL = { hp: T`Can`, atk: T`Saldırı`, def: T`Savunma` };

  // unit: { dealt, healed, alive }, best: ekipteki en yüksek katkı, base: bölümün verdiği tam tecrübe (seviye farkı payı buna göre yazılır)
  G.xpCard = function ({ id, from, to }, xp, unit, best, onLevel, base = xp) {
    const c = S.get().chars[id], level = h('b.lv', null, T`Sv ${from.level}`), fill = h('i'), count = h('span.gain', null, T`+0 TP`), atCap = to.level >= S.levelCap(c), share = Math.round((xp / (base || 1)) * 100), gap = xp > 0 && Math.abs(share - 100) > 3 && h('small.gap' + (share > 100 ? '.more' : ''), null, T`Seviye farkı: TP %${share}`), cap = to.level < P.maxLevel && atCap && h('small.gap', null, T`Seviye sınırı: yıldız yükselt`), extra = h('div.extra', null, gap, cap), stage = h('div.pose', null, G.sprites.portrait(S.lookOf(c), 96));
    const pos = (s) => s.level + (s.level >= P.maxLevel ? 0 : s.xp / P.xpNeed(s.level)), a = pos(from), b = pos(to), ups = to.level - from.level; let shown = from.level, ended = false;
    const work = unit.healed > unit.dealt ? [T`Şifa`, unit.healed] : [T`Hasar`, unit.dealt];
    const el = h('li.xp-card.panel' + (unit.alive ? '' : '.down'), null, stage, h('div.name', null, h('b', null, c.name), level), h('div.bar.xp', { role: 'img', 'aria-label': T`${G.lang.num(xp)} tecrübe kazandı, seviye ${to.level}` }, fill), count, extra,
      h('div.work', null, h('small', null, `${work[0]} ${G.lang.num(work[1])}`), h('span.bar', null, h('i', { style: { width: (best ? (work[1] / best) * 100 : 0) + '%' } }))));
    // q: 0-1 arası ilerleme; seviye birimiyle ilerlediği için çubuk her seviyede baştan dolar
    function set(q) {
      const v = a + (b - a) * q, lv = Math.min(to.level, Math.floor(v + 1e-6)), full = lv >= P.maxLevel || (atCap && lv >= to.level);
      fill.style.width = (full ? 100 : (v - lv) * 100) + '%'; count.textContent = T`+${G.lang.num(Math.round(xp * q))} TP`;
      if (lv > shown) { shown = lv; level.textContent = T`Sv ${lv}`; stage.classList.remove('pop'); void stage.offsetWidth; stage.classList.add('pop'); el.classList.add('up'); onLevel(stage); }
      if (q >= 1 && !ended) { ended = true; finish(); }
    }
    function finish() {
      if (!ups) return;
      const learned = S.learns(c).filter((k) => k.unlock > from.level && k.unlock <= to.level);
      extra.replaceChildren(...[gap, cap].filter(Boolean), h('b', null, ups > 1 ? T`${ups} seviye atladı` : T`Seviye atladı`), h('small', null, Object.keys(LABEL).filter((k) => to[k] > from[k]).map((k) => `${LABEL[k]}\u00a0+${G.lang.num(Math.round(to[k] - from[k]))}`).join(', ')), ...learned.map((k) => h('small.learned', null, k.ult ? T`Büyük yetenek açıldı: ${k.name}` : T`Yeni yetenek: ${k.name}`)));
    }
    set(0);
    return { el, set };
  };
})();
