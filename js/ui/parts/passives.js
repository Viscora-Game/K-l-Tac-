// Bölge yatkınlığının dizilimdeki görünümü. Geçim simgeleri: ties.js, karakterin kendi pasifleri: traits-panel.js
(function () {
  const G = globalThis.G, S = G.state, { h } = G.ui;
  const pct = (v) => T`%${Math.round(Math.abs(v) * 100)}`, signed = (v) => (v < 0 ? '−' : '+') + pct(v);
  // Sahadakilerden bu bölgede güçlenenlerin ve zorlananların adları
  function home(theme) { const chars = Object.keys(S.get().team).map((id) => S.get().chars[id]), who = (f) => chars.filter((c) => G.bonds.fit(c, theme) === f).map((c) => c.name); return { up: who(1), down: who(-1) }; }
  // Yedek düğmesindeki küçük ok: bu bölgede güçlü mü, zayıf mı
  const mark = (c, theme) => { const f = G.bonds.fit(c, theme); return f ? h('i.fit.' + (f > 0 ? 'up' : 'down'), { role: 'img', 'aria-label': f > 0 ? T`Bu bölgede güçlü` : T`Bu bölgede zayıf` }, f > 0 ? '▲' : '▼') : ''; };
  G.passives = { signed, home, mark };
})();
