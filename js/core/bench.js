// Yedekler tecrübe almaz ama sahaya sürmeye değer: girince ekibin hemen gerisindeki seviyeye çıkar, yerine geçtiğinin eşyalarını devralır;
// yıldızda da ekibin ortalamasından geri kalmazlar. Aradaki birkaç seviyeyi oynayarak kapatırlar (D.progress.xpBoost).
(function () {
  const G = globalThis.G, D = G.data;

  // Yıldızı ekibin ortalamasının altında kalan herkes o yıldıza çıkar (bedava). Ortalama aşağı yuvarlandığı için öndekiler buradan yıldız kazanmaz
  function lift(s) {
    const team = Object.keys(s.team).map((id) => s.chars[id].stars), avg = team.length ? Math.floor(team.reduce((a, b) => a + b, 0) / team.length) : 1, up = [];
    for (const id of s.order) { const c = s.chars[id]; if (c.stars < avg) { c.stars = avg; up.push(id); } }
    return up;
  }
  // Sahaya girince olacağı seviye: ekip ortalamasının joinLag kadar gerisi. Zaten ilerideyse kendi seviyesi, yıldızının tavanını aşmaz
  function levelIn(c, s = G.state.get()) {
    const lv = Object.keys(s.team).filter((id) => id !== c.id).map((id) => s.chars[id].level); if (!lv.length || s.team[c.id]) return c.level;
    const mean = lv.reduce((a, b) => a + b, 0) / lv.length, [flat, part] = D.progress.joinLag;
    return Math.max(c.level, Math.min(D.progress.starCap[c.stars - 1], Math.floor(mean - flat - mean * part)));
  }
  const enter = (c, s) => { const to = levelIn(c, s); if (to > c.level) { c.level = to; c.xp = 0; } };
  // Kartlarda: sahaya girince nasıl olacak (seviyesi ve çantadan takacakları; devralacağı eşyalar buna eklenir)
  function preview(c) {
    const S = G.state, p = { ...c, level: levelIn(c) }; if (!S.get().chars[c.id] || S.get().team[c.id]) return p;
    p.equip = { ...c.equip }; for (const it of S.betterItems(c.id)) p.equip[D.items[it.base].slot] = it.uid; return p;
  }
  // Her yuvada giren kişiye daha çok yarayan eşya ona geçer; kendi eskisini, takabiliyorsa çıkana bırakır
  function handOver(into, from) {
    const S = G.state, worth = S.worthFor(into), val = (uid) => (uid ? worth(S.getItem(uid)) : 0);
    for (const slot of Object.keys(D.slots)) {
      const uid = from.equip[slot], old = into.equip[slot]; if (!uid || !S.canEquip(into, S.getItem(uid)).ok || val(uid) <= val(old)) continue;
      into.equip[slot] = uid; delete from.equip[slot]; if (old && S.canEquip(from, S.getItem(old)).ok) from.equip[slot] = old;
    }
  }
  G.bench = { lift, handOver, enter, preview };
})();
