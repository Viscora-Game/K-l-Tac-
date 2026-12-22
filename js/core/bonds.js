// Irk geçimi ve bölge yatkınlığı (data/bonds.js). Aynı çift kaç kişiyle kurulursa kurulsun bir kez sayılır.
(function () {
  const G = globalThis.G, D = G.data, R = D.bondRules;
  const team = () => { const s = G.state.get(); return Object.keys(s.team).map((id) => s.chars[id]); };
  const among = (list, chars) => { const races = new Set(chars.map((c) => c.race)); return list.filter((x) => x.pair.every((r) => races.has(r))); };
  // Sahadaki ekibin geçimi: { feuds, friends, mult }
  function mood(chars = team()) { const feuds = among(D.feuds, chars), friends = among(D.friends, chars); return { feuds, friends, mult: 1 - feuds.length * R.feud + friends.length * R.friend }; }
  const origin = (c) => D.origins[(D.recruits[c.id] || {}).origin || D.races[c.race].origin];
  // Bölgede evinde mi (1), zorlanıyor mu (-1), etkilenmiyor mu (0)
  const fit = (c, theme) => { const o = origin(c); return o.strong.includes(theme) ? 1 : o.weak.includes(theme) ? -1 : 0; };
  const edge = (c, theme) => 1 + { 1: R.strong, 0: 0, [-1]: -R.weak }[fit(c, theme)];
  G.bonds = { mood, origin, fit, edge };
})();
