// Ekibin eşya dağıtımı: çantadakileri en çok işe yarayacak kişiye verir.
(function () {
  const G = globalThis.G, D = G.data, S = G.state;

  // Önce sahadakiler, sonra yedekler. Her adımda en büyük artışı veren eşya takılır; çıkan eşya başkasına kalabilir.
  // Sahadakinin üstündeki eşya daha kötüsüyle değişmez; yedeklerinki sahaya da kalanlarına da yeniden dağıtılır. Kaydı değiştirmez: { karakter: { yuva: uid } } döner.
  function plan() {
    const s = S.get(), out = {}, scale = {}, worth = (id, uid) => { const it = uid && S.getItem(uid); return it ? (scale[id] = scale[id] || S.worthFor(s.chars[id]))(it) : 0; }; for (const id of s.order) out[id] = s.team[id] ? { ...s.chars[id].equip } : {};
    const free = new Set(s.items.filter((i) => { const w = S.wearerOf(i.uid); return !w || !s.team[w.id]; }).map((i) => i.uid));
    for (const group of [s.order.filter((id) => s.team[id]), S.reserves()]) for (const slot of Object.keys(D.slots)) for (;;) {
      let best = null;
      for (const uid of free) {
        const it = S.getItem(uid); if (D.items[it.base].slot !== slot) continue;
        for (const id of group) { const gain = worth(id, uid) - worth(id, out[id][slot]); if (gain > (best ? best.gain : 0.01) && S.canEquip(s.chars[id], it).ok) best = { id, uid, gain }; }
      }
      if (!best) break;
      const old = out[best.id][slot]; free.delete(best.uid); if (old) free.add(old); out[best.id][slot] = best.uid;
    }
    return out;
  }
  const changes = (p) => Object.keys(p).reduce((n, id) => n + Object.keys(p[id]).filter((k) => p[id][k] !== S.get().chars[id].equip[k]).length, 0);

  function equipTeam() {
    const s = S.get(), p = plan(), count = changes(p), from = S.teamPower(), was = s.order.map((id) => S.power(s.chars[id]));
    for (const id of s.order) s.chars[id].equip = p[id];
    if (count) S.save();
    return { count, from, to: S.teamPower(), chars: s.order.map((id, i) => ({ id, from: was[i], to: S.power(s.chars[id]) })).filter((c) => c.to !== c.from) };
  }
  // Fazlalıklar: kimsenin takmadığı, kimseyi güçlendirmeyen ve birleşmeye hazır üçlüsü olmayan sıradan eşyalar
  function spare() {
    const s = S.get(), kept = new Set(Object.values(plan()).flatMap((e) => Object.values(e)));
    return s.items.filter((i) => { if (i.rarity !== 'common' || kept.has(i.uid) || S.wearerOf(i.uid)) return false; const m = G.forge.info(i); return !m || m.have < m.need; });
  }
  function sellSpare() { const list = spare(); let gold = 0; for (const i of list) { const p = D.sellPrice(i); if (S.sell(i.uid)) gold += p; } return { count: list.length, gold }; }
  G.gear = { plan, equipTeam, spare, sellSpare, pending: () => S.get().order.some((id) => S.betterItems(id).length) };
})();
