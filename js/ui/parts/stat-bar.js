// Stat çubuğu: ad, dolan çubuk ve sayı. Çubuğu karakter oluşturma, kısa hâlini (chips) Ekip ekranı kullanır.
(function () {
  const G = globalThis.G, { h } = G.ui;
  const LABEL = { hp: T`Can`, atk: T`Saldırı`, def: T`Savunma`, crit: T`Kritik` };
  const fmt = (k, v) => (k === 'crit' ? T`%${Math.round(v * 100)}` : G.lang.num(Math.round(v)));
  const pct = (v, max) => Math.max(0, Math.min(100, (v / (max || 1)) * 100)) + '%';

  // base: çubuğun ana parçası, value: toplam (fark açık renkle eklenir), max: dolu çubuk, delta: yanında yazan değişim, was: çentikle gösterilen eski değer
  G.statBar = (k, { value, base = value, max, delta, was }) => h('li.stat.' + k, null, h('span', null, LABEL[k]),
    h('span.bar', { 'aria-hidden': 'true' }, h('i', { style: { width: pct(Math.min(base, value), max) } }), value > base && h('i.plus', { style: { left: pct(base, max), width: pct(value - base, max) } }), was != null && h('u', { style: { left: pct(was, max) } })),
    h('b', null, fmt(k, value)), delta ? h('em.' + (delta > 0 ? 'up' : 'down'), null, (delta > 0 ? '+' : '-') + fmt(k, Math.abs(delta))) : null);
  // Çubuksuz, kısa hâli: ad, sayı ve değişim. rows: [{ k, value, delta }]
  const chips = (rows) => h('ul.stat-chips', null, rows.map(({ k, value, delta }) => h('li.stat.' + k, null, h('span', null, LABEL[k]), h('b', null, fmt(k, value)), delta ? h('em.' + (delta > 0 ? 'up' : 'down'), null, (delta > 0 ? '+' : '-') + fmt(k, Math.abs(delta))) : null)));
  Object.assign(G.statBar, { LABEL, fmt, chips });
})();
