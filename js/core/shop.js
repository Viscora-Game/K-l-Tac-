// Mağaza kuralları: fiyat, bekleme süresi ve sandık içeriği.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, day = (t, h) => new Date(t).setHours(h, 0, 0, 0); // day: o günün başı (0) ya da sonu (24), yerel saat
  const find = (id) => D.shop.find((o) => o.id === id), last = () => D.stages[Math.max(0, S.get().cleared - 1)];
  const goldOf = (k) => Math.round((last().base.gold * k) / 10) * 10;
  const nameOf = (table, r) => { for (const k in table) { r -= table[k]; if (r <= 0) return k; } return Object.keys(table)[0]; };

  // Sandığın kesin eşyası: şans daha iyisini getirdiyse o kalır
  const least = (r, sure) => { const all = Object.keys(D.rarities); return all.indexOf(r) < all.indexOf(sure) ? sure : r; };

  // Reklamla açılan sandıktan bugün kaç tane alındı
  const taken = (id, now) => { const a = (S.get().adBox || {})[id]; return a && a.day === day(now, 0) ? a.n : 0; };

  // Teklifin şu anki durumu: { price, unit, left (ms), ok, more: bugün kalan reklam hakkı }
  function quote(id, now = Date.now()) {
    const s = S.get(), { cost } = find(id);
    if (cost.real) return { unit: 'real', price: 0, left: 0, ok: false }; // gerçek para: core/iap.js satar
    if (cost.free) { // saat ileri alınıp geri çevrildiyse alım bugüne sayılır: sonsuza dek kilitlenmez
      const at = Math.min(now, (s.shopAt || {})[id] || 0), left = at >= day(now, 0) ? day(now, 24) - now : 0; return { unit: 'free', price: 0, left, ok: !left };
    }
    if (cost.ad) { const more = Math.max(0, cost.ad - taken(id, now)); return { unit: 'ad', price: 0, more, left: more ? 0 : day(now, 24) - now, ok: more > 0 }; }
    if (cost.gems) return { unit: 'gems', price: cost.gems, left: 0, ok: s.gems >= cost.gems };
    const price = goldOf(cost.gold); return { unit: 'gold', price, left: 0, ok: s.gold >= price };
  }
  // Satın alır ve açar (reklamlı teklifte reklam izlendikten sonra çağrılır); dönen değer bölüm sonu ödül kutularıyla aynı biçimdedir. Olmazsa null
  function buy(id, rng = Math.random, now = Date.now()) {
    const s = S.get(), o = find(id), q = quote(id, now); if (!q.ok) return null;
    if (q.unit === 'free') (s.shopAt = s.shopAt || {})[id] = now; else if (q.unit === 'ad') (s.adBox = s.adBox || {})[id] = { day: day(now, 0), n: taken(id, now) + 1 }; else s[q.unit] -= q.price;
    const res = { gold: 0, gems: o.gems || 0, items: [], shards: [] }, keys = Object.keys(D.items).filter((k) => !o.slots || o.slots.includes(D.items[k].slot)), lv = last().level;
    for (let i = 0; i < o.items; i++) res.items.push(S.addItem(keys[Math.floor(rng() * keys.length)], least(nameOf(o.odds, rng()), i ? null : o.sure), lv));
    if (o.gold) { const [lo, hi] = [].concat(o.gold, o.gold); res.gold = goldOf(lo + rng() * (hi - lo)); s.gold += res.gold; }
    if (o.shards) S.giveShards(o.shards[0] + Math.floor(rng() * (o.shards[1] - o.shards[0] + 1)), rng, res);
    if (o.energy) G.energy.add(o.energy, now);
    s.gems += res.gems; if (o.tab === 'chest') G.quests.bump('chest', 1, now); S.save(); return res;
  }
  G.shop = { quote, buy, goldOf, ready: () => D.shop.some((o) => o.cost.free && quote(o.id).ok) };
})();
