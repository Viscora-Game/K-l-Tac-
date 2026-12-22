// Yedekler tecrübe almaz ama sahaya sürmeye değer: girince ekibin hemen gerisindeki seviyeye çıkar, yerine geçtiğinin eşyalarını devralır;
// yıldızda da kadrodan geri kalmazlar. Aradaki birkaç seviyeyi oynayarak kapatırlar (D.progress.xpBoost).
(function () {
  const G = globalThis.G, D = G.data;

  // Kadronun ölçüsü: bütün karakterlerin en iyi altısından sonuncusu. Kimin sahada durduğuna bağlı değildir ve buradan yükselen kimse ölçüyü
  // yükseltemez; ortalama alınsaydı tek güçlü karakterin yanına gire çıka herkes bedavaya onun seviyesine yaklaşırdı.
  function pace(s, key, skip) {
    const list = s.order.filter((id) => id !== skip).map((id) => s.chars[id][key]).sort((a, b) => b - a); return list[Math.min(D.board.maxTeam, list.length) - 1] || 1;
  }
  // Yıldızı kadronun ölçüsünün altında kalan herkes o yıldıza çıkar (bedava)
  function lift(s) {
    const star = pace(s, 'stars'), up = [];
    for (const id of s.order) { const c = s.chars[id]; if (c.stars < star) { c.stars = star; up.push(id); } }
    return up;
  }
  // Sahaya girince olacağı seviye: kadronun ölçüsünün joinLag kadar gerisi. Zaten ilerideyse kendi seviyesi, yıldızının tavanını aşmaz
  function levelIn(c, s = G.state.get()) {
    if (s.team[c.id]) return c.level; const lv = pace(s, 'level', c.id), [flat, part] = D.progress.joinLag;
    return Math.max(c.level, Math.min(D.progress.starCap[c.stars - 1], Math.floor(lv - flat - lv * part)));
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
