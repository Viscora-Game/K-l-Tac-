// Takılma desteği: sıradaki bölümde üst üste yenilenlere ipucu ve bölüm başına bir kez iki kat tecrübe. Geçilmiş bölümler sayılmaz.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, R = D.setback;

  // Savaş sonucunu işler. Dönen: { hint, double }. Sayaç yalnız sıradaki bölümü izler; arada önceki bölümleri tekrar oynamak onu bozmaz
  function note(s, index, win) {
    if (index !== s.cleared) return {};
    if (win) { delete s.setback; return {}; }
    const b = s.setback && s.setback.at === index ? s.setback : (s.setback = { at: index, n: 0 }); b.n = Math.min(b.n + 1, 1e4);
    const hint = index > 0 && b.n >= R.after, st = D.stages[index], double = b.n >= R.after && !b.used && S.teamPower(st.theme) < st.power;
    if (double) b.used = true;
    return { hint, double };
  }
  // Yedekten gelen kayıt: yalnız sıradaki bölümün sayacı geçerli
  function clean(v, cleared) { return v && v.at === cleared && Number.isInteger(v.n) && v.n > 0 ? { at: cleared, n: Math.min(v.n, 1e4), ...(v.used ? { used: true } : {}) } : null; }
  G.setback = { note, clean };
})();
