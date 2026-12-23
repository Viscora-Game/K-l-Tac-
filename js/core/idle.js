// Kamp nöbeti kuralları. Tek kaynak s.campAt (son toplama anı): oyun açıkken de kapalıyken de aynı hesap geçerlidir.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, HOUR = 3600000;

  // Şu an sandıkta ne var? Hiçbir şeyi harcamaz.
  function peek(now = Date.now()) {
    const s = S.get(), E = D.idle, box = E.depot[(s.depot || 1) - 1], cap = box.hours;
    if (!s.campAt || s.campAt > now) { s.campAt = now; S.save(); } // eski kayıt ya da geri alınmış saat: sayaç şimdi başlar
    const hours = Math.min(cap, (now - s.campAt) / HOUR), guards = Math.min(E.maxGuards, S.reserves().length), boost = 1 + guards * E.guard;
    const st = D.stages[s.cleared - 1], goldRate = st ? st.base.gold * E.goldPerHour * boost : 0, xpRate = st ? st.base.xp * E.xpPerHour * boost : 0, full = hours >= cap;
    return { hours, cap, full, guards, boost, fill: hours / cap, goldRate: Math.round(goldRate), xpRate: Math.round(xpRate), gold: Math.floor(goldRate * hours), xp: Math.floor(xpRate * hours),
      items: st ? Math.floor(hours / E.itemHours) : 0, shards: st && full ? box.shards : 0, ready: !!st && hours >= E.minHours };
  }

  // Sandığı boşaltır; dönen değer bölüm sonu ödül kutularıyla aynı biçimdedir
  // times: altının katı (ödüllü reklam)
  function collect(now = Date.now(), rng = Math.random, times = 1) {
    const p = peek(now); if (!p.ready) return null;
    const s = S.get(), lv = D.stages[s.cleared - 1].level, keys = Object.keys(D.items), res = { gold: p.gold * times, xp: p.xp, items: [], shards: [], chars: [] };
    s.campAt = now; s.gold += res.gold;
    for (let i = 0; i < p.items; i++) res.items.push(S.addItem(keys[Math.floor(rng() * keys.length)], rng() < D.idle.fineChance ? 'fine' : 'common', lv));
    if (p.shards) S.giveShards(p.shards, rng, res);
    for (const id of Object.keys(s.team)) { const c = s.chars[id], from = c.level; S.addXp(c, S.xpFor(c, p.xp, lv)); res.chars.push({ id, from, to: c.level }); }
    G.quests.bump('camp', 1, now); S.save(); return res;
  }
  G.idle = { peek, collect };
})();
