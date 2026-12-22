// Dalga ekranında kadro değiştirme penceresi. onClose(değişti mi)
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;

  G.squadBox = function ({ onClose, onRoster }) {
    const box = h('div.squad-box.panel', { role: 'dialog', 'aria-label': T`Ekibi değiştir` }), before = JSON.stringify(S.get().team); let sel = null; const done = () => onClose(before !== JSON.stringify(S.get().team));
    const inField = () => S.get().order.filter((id) => S.get().team[id]);
    const card = (id, on, act) => { const c = S.get().chars[id]; return h('button.stand-in', { 'data-k': 's-' + id, 'aria-pressed': String(on), onclick: act }, G.sprites.portrait(S.lookOf(c), 48), h('b', null, c.name), h('small.dim', null, T`Güç ${G.lang.num(S.power(G.bench.preview(c)))}`)); };
    function paint() {
      const field = inField(), rest = S.reserves(), full = field.length >= D.board.maxTeam;
      G.ui.fill(box, h('h2', null, T`Ekibi değiştir`),
        h('p.dim', { 'aria-live': 'polite' }, sel ? T`${S.get().chars[sel].name} kimin yerine girsin?` : rest.length ? T`Sahaya almak için yedeğe, dinlendirmek için sahadakine dokun.` : T`Yedekte kimse yok. Yeni yoldaşlar bölümlerde katılır.`),
        h('h3', null, T`Sahada ${field.length}/${D.board.maxTeam}`), h('div.faces', null, field.map((id) => card(id, false, () => { if (sel) { S.swap(sel, id); sel = null; } else if (field.length > 1 && rest.length) S.unplace(id); paint(); }))),
        rest.length > 0 && h('h3', null, T`Yedek`), rest.length > 0 && h('div.faces', null, rest.map((id) => card(id, id === sel, () => { if (full) sel = sel === id ? null : id; else S.autoPlace(id); paint(); }))),
        h('div.row', null, h('button', { onclick: onRoster }, T`Eşya ve gelişim`), h('button.primary', { 'data-k': 'done', onclick: done }, T`Savaşa dön`)));
    }
    paint(); return { el: box, back: done, stop() {} };
  };
})();
