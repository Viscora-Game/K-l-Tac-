// Başarımlar: bir kez alınan uzun hedefler. Her hedefin basamakları vardır; biri alınınca sıradaki görünür (kurallar: core/feats.js, metinler: ui/parts/feat-list.js).
(function () {
  const D = globalThis.G.data, chars = (s) => Object.values(s.chars);
  // steps: [gereken sayı, elmas]. have: kayıttan okunur, ayrı sayaç yoktur; başarımlardan önce yapılanlar da sayılır
  D.feats = [
    { id: 'boss', icon: 'skull', steps: [[1, 5], [5, 10], [10, 20], [20, 40]], have: (s) => D.stages.filter((st, i) => i < s.cleared && st.kind === 'boss').length, go: ['map'] },
    { id: 'ally', icon: 'team', steps: [[5, 5], [10, 10], [15, 15], [20, 20]], have: (s) => s.order.length - 1, go: ['map'] }, // kahramanın kendisi sayılmaz
    { id: 'level', icon: 'crown', steps: [[20, 5], [50, 10], [80, 15], [100, 25]], have: (s) => Math.max(0, ...chars(s).map((c) => c.level)), go: ['roster'] },
    { id: 'star', icon: 'xp', steps: [[1, 10], [3, 15], [6, 25]], have: (s) => chars(s).filter((c) => c.stars >= D.progress.maxStars).length, go: ['roster'] },
    { id: 'wave', icon: 'torch', steps: [[10, 5], [30, 10], [60, 15], [100, 25]], have: (s) => (s.wave || {}).best || 0, go: ['endless'] },
    { id: 'legend', icon: 'gear', steps: [[1, 5], [6, 10], [12, 20]], have: (s) => s.items.filter((i) => i.rarity === 'legend').length, go: ['shop'] },
  ];
})();
