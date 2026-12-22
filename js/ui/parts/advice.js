// "Sırada ne var": güç yetmediğinde ekibi en çabuk güçlendirecek tek işi önerir (dizilim ve yenilgi ekranları).
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;

  // Yenilgi sürüyorsa ekipte ikinci bir koruyucu ya da şifacı en çok işe yarayan değişikliktir: yedekte bekleyen en güçlüsü
  function helper() {
    const s = S.get(), on = Object.keys(s.team).map((id) => s.chars[id].cls); if (Object.keys(s.team).length < D.board.maxTeam) return null;
    for (const cls of ['guardian', 'cleric']) {
      const c = on.filter((x) => x === cls).length < 2 && S.reserves().map((id) => s.chars[id]).filter((x) => x.cls === cls).sort((a, b) => S.power(b) - S.power(a))[0];
      if (c) return { id: 'helper', c, text: cls === 'guardian' ? T`Yedekteki ${c.name} ikinci koruyucu olabilir. Onu ön sıraya, birinin yerine koy.` : T`Yedekteki ${c.name} ikinci şifacı olabilir. Onu arka sıraya, birinin yerine koy.` };
    }
    return null;
  }
  // { id, text, label, go(back) }: back, dönülecek dizilimin bölümü. Yapılacak bir şey yoksa null
  function next() {
    const s = S.get(), team = s.order.filter((id) => s.team[id]).map((id) => s.chars[id]), open = (arg) => (back) => G.app.go('roster', { ...arg, back });
    if (G.gear.pending()) return { id: 'gear', text: T`Çantanda takılandan iyi eşyalar var.`, label: T`Ekibi kuşat`, go: open({}) };
    if (G.forge.ready()) return { id: 'merge', text: T`Birleşmeye hazır eşyaların var.`, label: T`Eşyaları birleştir`, go: open({ tab: 'gear' }) };
    const star = team.find((c) => S.upgrades(c.id).growth);
    if (star) return { id: 'star', text: T`${star.name} yıldız yükseltmeye hazır.`, label: T`Yıldız yükselt`, go: open({ id: star.id, tab: 'growth' }) };
    const low = team.filter((c) => c.level < S.levelCap(c) && s.gold >= S.trainCost(c, 1)).sort((a, b) => a.level - b.level)[0];
    if (low) return { id: 'level', text: T`Altının ${low.name} için seviye almaya yetiyor.`, label: T`Seviye al`, go: open({ id: low.id, tab: 'growth' }) };
    if (s.cleared > 0 && G.shop.ready()) return { id: 'shop', text: T`Günlük sandığın hazır, ücretsiz.`, label: T`Mağazaya git`, go: () => G.app.go('shop') };
    return s.cleared > 0 ? { id: 'waves', text: T`Sonsuz nöbet altın, tecrübe ve eşya biriktirir.`, label: T`Dalgalar ve sandık`, go: () => G.app.go('endless', { chest: true }) } : null;
  }
  // onSuit: "Ekibi kuşat" ekrandan ayrılmadan yapılır
  function button(back, onSuit) {
    const a = next(); if (!a) return '';
    return h('button.advice', { 'data-k': 'advice', 'data-sfx': a.id === 'gear' && onSuit ? 'equip' : null, onclick: () => (a.id === 'gear' && onSuit ? onSuit() : a.go(back)) }, h('small', null, a.text), h('b', null, a.label));
  }
  G.advice = { next, button, helper };
})();
