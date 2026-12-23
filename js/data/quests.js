// Günlük görevler. Her gün her gruptan bir görev gelir (kurallar: core/quests.js, ekran: ui/screens/quests.js).
(function () {
  const D = globalThis.G.data;
  // what: sayılan iş, need: kaç tane. go: Git düğmesinin açtığı ekran ve ayarı. open: bugün yapılabilir mi (yapılamayan görev verilmez)
  D.quests = {
    from: 3, // bu kadar bölüm geçilince açılır
    groups: [
      [{ id: 'win', what: 'win', need: 3, icon: 'power', name: 'Üç savaş kazan', note: 'Geçtiğin bölümü tekrarlamak da sayılır.', go: ['map'] }],
      [
        { id: 'wave', what: 'wave', need: 10, icon: 'skull', name: 'Sonsuz nöbette 10 dalga geç', note: 'Dalgaları tek seferde geçmen gerekmez.', go: ['endless'] },
        { id: 'camp', what: 'camp', need: 1, icon: 'chest', name: 'Nöbet sandığını topla', note: 'Sen yokken de dolar.', go: ['endless', { chest: true }] },
        { id: 'big', what: 'big', need: 1, icon: 'skull', name: 'Bir boss ya da zorlu bölüm kazan', note: 'Daha önce geçtiğin de olur.', go: ['map'], open: (s) => D.stages.some((st, i) => i < s.cleared && D.gems[st.kind]) },
      ],
      [
        { id: 'level', what: 'level', need: 3, icon: 'xp', name: 'Altınla üç seviye al', note: 'Ekip ekranında, Gelişim sekmesinde.', go: ['roster'], open: (s) => s.order.some((id) => s.chars[id].level + 3 <= globalThis.G.state.levelCap(s.chars[id])) },
        { id: 'chest', what: 'chest', need: 1, icon: 'chest', name: 'Mağazada bir sandık aç', note: 'Ücretsiz günlük sandık da sayılır.', go: ['shop'] },
        { id: 'merge', what: 'merge', need: 1, icon: 'gear', name: 'Bir eşya birleştir', note: 'Aynı eşyadan üç tane yeter.', go: ['roster', { tab: 'gear' }], open: () => globalThis.G.forge.ready() },
      ],
    ],
    each: { gems: 1, gold: 0.5 }, // görev başına; gold: son geçilen bölümün altınının katı
    all: { gems: 3 },             // üçü de bitince
  };
})();
