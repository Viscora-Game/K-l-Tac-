// Sahanın sol üstündeki geçim simgeleri: iki ırkın amblemi, aralarında kalp (geçinir) ya da kırık kalp (geçinmez). Dokununca nedeni açılır.
(function () {
  const G = globalThis.G, D = G.data, { h, fill, outside } = G.ui, R = D.bondRules;
  G.ties = function () {
    const el = h('div.bond-badges'), key = (x) => x.pair.join('-'); let known = null, open = null, off = null;
    const show = (id) => { if (off) off(); open = id; off = id && outside(el, () => show(null)); paint(); };
    function paint() {
      const m = G.bonds.mood(), all = [...m.friends.map((x) => ({ ...x, good: true })), ...m.feuds.map((x) => ({ ...x, good: false }))], now = new Set(all.map(key));
      if (open && !now.has(open)) open = null;
      const names = (x) => x.pair.map((r) => D.races[r].name).join('–'), worth = (x) => G.passives.signed(x.good ? R.friend : -R.feud), pic = (n) => G.sprites.ui(n, 40);
      const badge = (x) => h('button.tie.' + (x.good ? 'good' : 'bad') + (known && !known.has(key(x)) ? '.new' : ''), { 'data-k': 'tie-' + key(x), 'aria-expanded': String(open === key(x)), 'aria-label': `${names(x)}: ${x.good ? T`geçiniyor` : T`geçinemiyor`}, ${worth(x)}`,
        onclick: () => show(open === key(x) ? null : key(x)) }, pic('race-' + x.pair[0]), h('span', null, pic(x.good ? 'bond' : 'feud'), h('b', null, worth(x))), pic('race-' + x.pair[1]));
      const x = all.find((t) => key(t) === open);
      fill(el, all.map(badge), x ? h('p.tie-why.panel', { onclick: () => show(null) }, h('b.' + (x.good ? 'up' : 'down'), null, names(x)), ' ', x.why, ' ', T`Bütün takımın gücü ${worth(x)}.`) : '');
      known = now; // yalnız yeni kurulan bağ belirirken zıplar
    }
    return { el, paint };
  };
})();
