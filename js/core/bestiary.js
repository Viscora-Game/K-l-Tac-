// Karşılaşılan düşmanlar: savaşta ya da hikâyede ilk kez görülene kadar harita kartında ve dizilimde silüet dururlar.
// Kayıtta seen listesinde 'm-<kimlik>' olarak tutulur. Geçilmiş bölümlerin düşmanları zaten görülmüştür, listeye yazılmaları gerekmez.
(function () {
  const G = globalThis.G, D = G.data, S = G.state;
  const met = (id) => { const s = S.get(); return (s.seen || []).includes('m-' + id) || D.stages.some((st, i) => i < s.cleared && st.enemies.some((e) => e[0] === id)); };
  function meet(ids) { const s = S.get(), fresh = [...new Set(ids)].filter((id) => !met(id)); if (!fresh.length) return; s.seen = [...(s.seen || []), ...fresh.map((id) => 'm-' + id)]; S.save(); }
  G.bestiary = { met, meet };
})();
