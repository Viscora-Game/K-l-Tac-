// Dizilim panelindeki kısa bölge etiketleri: bölgenin olayı ve takımın yatkınlığı. Dokununca açıklaması altında açılır.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h, fill, outside } = G.ui;
  G.regionTags = function (theme) {
    const el = h('div.region-tags'), ev = D.events[theme]; let open = null, off = null;
    const show = (id) => { if (off) off(); open = id; off = id && outside(el, () => show(null)); paint(); if (id) el.lastChild.scrollIntoView({ block: 'nearest' }); };
    function paint() {
      const m = G.passives.home(theme), arrows = [m.up.length && h('i.up', null, '▲' + m.up.length), m.down.length && h('i.down', null, '▼' + m.down.length)].filter(Boolean);
      if (open === 'home' && !arrows.length) open = null;
      const tag = (id, ...kids) => h('button.region-tag', { 'data-k': 't-' + id, 'aria-expanded': String(open === id), onclick: () => show(open === id ? null : id) }, ...kids);
      el.hidden = !ev && !arrows.length;
      fill(el, h('div.row', null, ev && tag('event', ev.name), arrows.length ? tag('home', T`Yatkınlık`, ' ', arrows) : ''),
        open === 'event' ? h('p', null, ev.desc) : open === 'home' ? h('p', null, m.up.length ? h('span.up', null, `▲ ${m.up.join(', ')}: ${T`saldırı ${G.passives.signed(D.bondRules.strong)}`}`) : '', m.down.length ? h('span.down', null, `▼ ${m.down.join(', ')}: ${T`saldırı ${G.passives.signed(-D.bondRules.weak)}`}`) : '') : '');
    }
    return { el, paint };
  };
})();
