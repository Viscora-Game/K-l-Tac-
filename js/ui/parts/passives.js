// Dizilimdeki takım geçimi satırları ve yedeklerin bölge oku. Karakterin kendi pasifleri: traits-panel.js
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, R = D.bondRules;
  const pct = (v) => T`%${Math.round(Math.abs(v) * 100)}`, signed = (v) => (v < 0 ? '−' : '+') + pct(v);

  // Dizilimde: takımın geçimi ve bu bölgede güçlenen ya da zorlanan karakterler. Etki yoksa boş döner
  function forTeam(theme) {
    const m = G.bonds.mood(), chars = Object.keys(S.get().team).map((id) => S.get().chars[id]), who = (f) => chars.filter((c) => G.bonds.fit(c, theme) === f).map((c) => c.name).join(', ');
    const part = (v, text, title) => text && h('span.' + (v > 0 ? 'up' : 'down'), { title }, (v > 0 ? '▲ ' : '▼ ') + text), pair = (x) => x.pair.map((r) => D.races[r].name).join('–');
    const ties = [...m.friends.map((x) => part(1, pair(x), x.why)), ...m.feuds.map((x) => part(-1, pair(x), x.why))], home = [part(1, who(1)), part(-1, who(-1))].filter(Boolean), net = m.mult - 1;
    return ties.length || home.length ? h('ul.team-mood', null, ties.length ? h('li', null, h('b', null, Math.abs(net) < 0.001 ? T`Geçim` : T`Geçim ${signed(net)}`), ties) : null, home.length ? h('li', null, h('b', null, T`Yatkınlık ±${pct(R.strong)}`), home) : null) : '';
  }
  // Yedek düğmesindeki küçük ok: bu bölgede güçlü mü, zayıf mı
  const mark = (c, theme) => { const f = G.bonds.fit(c, theme); return f ? h('i.fit.' + (f > 0 ? 'up' : 'down'), { role: 'img', 'aria-label': f > 0 ? T`Bu bölgede güçlü` : T`Bu bölgede zayıf` }, f > 0 ? '▲' : '▼') : ''; };
  G.passives = { signed, forTeam, mark };
})();
