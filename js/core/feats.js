// Başarım kuralları. Kayıtta s.feats = { hedef: alınan basamak sayısı }.
(function () {
  const G = globalThis.G, D = G.data, S = G.state;
  // Ekran için: sıradaki basamak { f, step, steps, have, need, done, got, gain }; bütün basamaklar alındıysa got
  function view() {
    const s = S.get(), took = s.feats || {};
    return D.feats.map((f) => {
      const n = took[f.id] || 0, got = n >= f.steps.length, [need, gems] = f.steps[Math.min(n, f.steps.length - 1)], have = got ? need : Math.min(need, f.have(s));
      return { f, step: Math.min(n + 1, f.steps.length), steps: f.steps.length, have, need, done: have >= need, got, gain: { gems, gold: 0 } };
    });
  }
  function claim(id) {
    const x = view().find((y) => y.f.id === id); if (!x || !x.done || x.got) return null;
    const s = S.get(); (s.feats = s.feats || {})[id] = x.step; s.gems += x.gain.gems; S.save(); return x.gain;
  }
  const ready = () => view().some((x) => x.done && !x.got);
  // Yedekten gelen değer (backup.js): yalnız bilinen hedefler
  function clean(v) { const out = {}; for (const f of D.feats) { const n = Math.floor(v[f.id]); if (n > 0) out[f.id] = Math.min(n, f.steps.length); } return Object.keys(out).length ? out : null; }
  G.feats = { view, claim, ready, clean };
})();
