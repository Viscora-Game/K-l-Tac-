// Birleştirme: aynı türden ve aynı nadirlikte 3 eşya, bir üst nadirlikte tek eşya olur. En yüksek seviye korunur.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, ORDER = Object.keys(D.rarities), NEED = D.mergeCount;
  const next = (it) => ORDER[ORDER.indexOf(it.rarity) + 1] || null, same = (a, b) => a.base === b.base && a.rarity === b.rarity;

  // Harcanacak eşyalar: takılı olanlara dokunulmaz, düşük seviyeliler önce gider
  const fodder = (it) => S.get().items.filter((i) => i !== it && same(i, it) && !S.wearerOf(i.uid)).sort((a, b) => (a.lvl || 1) - (b.lvl || 1));
  // { have, need, to }: elde kaç tane var, ne olacak. En üst nadirlikte null
  const info = (it) => (next(it) ? { have: Math.min(NEED, 1 + fodder(it).length), need: NEED, to: next(it) } : null);

  function fuse(it) {
    const s = S.get(), use = next(it) ? fodder(it).slice(0, NEED - 1) : []; if (use.length < NEED - 1) return null;
    it.lvl = Math.max(it.lvl || 1, ...use.map((i) => i.lvl || 1)); it.rarity = next(it); // uid değişmez: takılıysa takılı kalır
    s.items = s.items.filter((i) => !use.includes(i)); G.quests.bump('merge'); return it;
  }
  function merge(uid) { const it = S.getItem(uid), out = it && fuse(it); if (out) S.save(); return out; }
  // Birleşecek bir şey kalmayana kadar sürer; önce takılı, sonra yüksek seviyeli eşya büyür
  function pick() { return S.get().items.filter((i) => { const n = info(i); return n && n.have >= n.need; }).sort((a, b) => !!S.wearerOf(b.uid) - !!S.wearerOf(a.uid) || (b.lvl || 1) - (a.lvl || 1))[0]; }
  function mergeAll() { const out = new Set(); for (let it = pick(); it; it = pick()) out.add(fuse(it)); if (out.size) S.save(); return [...out].filter((i) => S.getItem(i.uid)); }
  G.forge = { info, merge, mergeAll, ready: () => !!pick() };
})();
