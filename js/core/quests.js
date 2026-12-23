// Günlük görev kuralları: günün listesi, sayaçlar ve ödüller. Kayıtta s.quest = { day, list, n: { iş: sayı }, got: [alınanlar] }.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, Q = D.quests, ALL = Q.groups.flat();
  const day = (t, h = 0) => new Date(t).setHours(h, 0, 0, 0), find = (id) => ALL.find((q) => q.id === id), open = () => S.get().cleared >= Q.from;

  // Seçim güne bağlıdır, zar atılmaz: oyunu kapatıp açmak ya da başka cihaz listeyi değiştirmez
  function pick(at) {
    const s = S.get(), d = new Date(at), n = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    return Q.groups.map((g, i) => { const can = g.filter((q) => !q.open || q.open(s)); return can[(n + i) % can.length].id; });
  }
  // Bugünün görevleri. Saat geri alınırsa eldeki liste bugüne sayılır: ileri geri oynatmak yeni ödül vermez
  function today(now = Date.now()) {
    if (!open()) return null; const s = S.get(), d = day(now), q = s.quest;
    if (!q || q.day < d) return (s.quest = { day: d, list: pick(now), n: {}, got: [] });
    if (q.day > d) q.day = d; return q;
  }
  // Oyundaki işler buraya bildirilir; kaydı çağıran yapar
  function bump(what, n = 1, now) { const q = today(now); if (q && q.list.some((id) => find(id).what === what)) q.n[what] = (q.n[what] || 0) + n; }

  const gain = (r) => ({ gems: r.gems, gold: r.gold ? G.shop.goldOf(r.gold) : 0 });
  // Ekran için: { left (ms), list: [{ q, have, done, got }], all: { done, got } }. Kilitliyse null
  function view(now = Date.now()) {
    const t = today(now); if (!t) return null;
    const list = t.list.map((id) => { const q = find(id), have = Math.min(q.need, t.n[q.what] || 0); return { q, have, need: q.need, done: have >= q.need, got: t.got.includes(id), gain: gain(Q.each) }; });
    return { left: day(now, 24) - now, list, all: { have: list.filter((x) => x.done).length, need: list.length, done: list.every((x) => x.done), got: t.got.includes('all'), gain: gain(Q.all) } };
  }
  // id: görev ya da 'all'. Ödülü verir, olmazsa null
  function claim(id, now = Date.now()) {
    const v = view(now), x = v && (id === 'all' ? v.all : v.list.find((y) => y.q.id === id)); if (!x || !x.done || x.got) return null;
    const s = S.get(); s.quest.got.push(id); s.gems += x.gain.gems; s.gold += x.gain.gold; S.save(); return x.gain;
  }
  const ready = (now) => { const v = view(now); return !!v && [...v.list, v.all].some((x) => x.done && !x.got); };
  // Yedekten gelen değer (backup.js): yalnız bilinen görevler
  function clean(v) {
    if (!v || !Number.isFinite(v.day) || !Array.isArray(v.list) || v.list.length !== Q.groups.length || !v.list.every((id, i) => Q.groups[i].some((q) => q.id === id))) return null;
    const n = {}; for (const q of ALL) { const k = Math.floor((v.n || {})[q.what]); if (k > 0) n[q.what] = Math.min(k, 1e6); }
    return { day: v.day, list: [...v.list], n, got: (Array.isArray(v.got) ? v.got : []).filter((id, i, a) => (id === 'all' || v.list.includes(id)) && a.indexOf(id) === i) };
  }
  G.quests = { view, claim, bump, ready, clean, open };
})();
