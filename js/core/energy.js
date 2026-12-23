// Atla enerjisi kuralları. Kayıtta s.energy = { n, at }: at son dolumun anı, dolum oyun kapalıyken de aynı hesapla sürer. Kayıtta yoksa enerji doludur.
(function () {
  const G = globalThis.G, S = G.state, E = G.data.energy, STEP = E.minutes * 60000;
  const free = () => S.get().cleared < E.freeStages;

  // { n, max, left: sıradaki 1 enerjiye kalan ms (doluysa 0), ok: bir atlamaya yeter }
  function peek(now = Date.now()) {
    const e = S.get().energy; let n = E.max, left = 0;
    if (e) {
      if (e.at > now) e.at = now; // geri alınmış saat: sayaç şimdi başlar
      n = e.n; if (n < E.max) { n = Math.min(E.max, n + Math.floor((now - e.at) / STEP)); if (n < E.max) left = STEP - ((now - e.at) % STEP); }
    }
    return { n, max: E.max, left, ok: free() || n >= E.skip };
  }
  function change(by, now) { const p = peek(now); S.get().energy = { n: p.n + by, at: p.left ? now - (STEP - p.left) : now }; S.save(); } // yarım kalan dolum süresi yanmaz
  function spend(now = Date.now()) { if (free()) return true; if (!peek(now).ok) return false; change(-E.skip, now); return true; }
  const add = (n, now = Date.now()) => change(n, now);
  const clean = (e) => (e && Number.isFinite(e.n) && Number.isFinite(e.at) && e.n >= 0 ? { n: Math.min(1e5, Math.floor(e.n)), at: e.at } : null);
  G.energy = { peek, spend, add, free, clean };
})();
