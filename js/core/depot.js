// Depo kuralları: nöbet sandığının kaç saatte dolacağını belirleyen seviye. Kayıtta s.depot (yoksa 1); seviyeler data/idle.js'te.
(function () {
  const G = globalThis.G, S = G.state, L = G.data.idle.depot, HOUR = 3600000;
  const level = () => S.get().depot || 1, now = () => L[level() - 1];
  // Sıradaki seviye: { level, hours, shards, stage, gold, gems, open: bölüm şartı tamam, lack: yetmeyen birim, ok }. Son seviyede null
  function next() {
    const n = L[level()], s = S.get(); if (!n) return null; const open = s.cleared >= n.stage, lack = s.gold < n.gold ? 'gold' : s.gems < n.gems ? 'gems' : null;
    return { ...n, level: level() + 1, open, lack, ok: open && !lack };
  }
  function upgrade(at = Date.now()) {
    const n = next(), s = S.get(); if (!n || !n.ok) return false; const p = G.idle.peek(at);
    if (p.full) s.campAt = at - p.hours * HOUR; // dolu sandığın üstünde boşa geçen süre yeni yere sayılmaz
    s.gold -= n.gold; s.gems -= n.gems; s.depot = n.level; S.save(); return true;
  }
  G.depot = { level, now, next, upgrade, levels: L };
})();
