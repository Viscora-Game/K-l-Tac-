// Harita düğümleri ve çarpı damgası.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, GOLD } = G.pix, INK = '#17121f';
  // Harita düğümü: zindan kapısı ya da sancaklı kapı (zorlu). Boss durağında taş yığınının üstünde o geçidin boss'unun silüeti durur (js/ui/parts/map-boss.js)
  function node(kind, accent) {
    const S = pad(24), P = S.put; P(S.el(12, 20, 10, 3), '#4a4058');
    if (kind === 'elite') for (const x of [4, 20]) { P(S.seg(x, 3, x, 20, 1.6), '#8a5a34'); P(S.poly(x < 12 ? [[4, 3], [10, 4.5], [8, 7], [10, 10], [4, 10]] : [[20, 3], [14, 4.5], [16, 7], [14, 10], [20, 10]]), '#c0453f'); }
    P(S.or(S.el(12, 11, 7.4, 7.4), S.box(4.6, 11, 14.8, 9.4)), kind === 'elite' ? '#a08a94' : '#968ea6'); P(S.or(S.el(12, 12.4, 4.4, 4.8), S.box(7.6, 12, 8.8, 8.4)), '#231a30', { flat: true });
    S.dot(10, 14, accent, 1, 2); S.dot(13, 14, accent, 1, 2); S.dot(11, 4, kind === 'elite' ? GOLD : '#c9c2d6', 2, 3); return S.finish();
  }
  // Boss durağının taş yığını; üstüne silüet basılır
  function mound() { const S = pad(38), P = S.put; P(S.el(19, 34, 17, 3.4), '#4a4058'); P(S.poly([[3, 34], [6, 30], [12, 28.4], [26, 28.4], [32, 30], [35, 34]]), '#5d5270'); return S.finish(); }
  function cross() { // fırçayla atılmış gibi kalınlığı değişen kırmızı çarpı
    const S = pad(24), a = [], line = (x0, y0, x1, y1, w0, w1) => { for (let i = 0; i <= 14; i++) { const t = i / 14; a.push(S.el(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * 3) * 1.2, w0 + (w1 - w0) * t, w0 + (w1 - w0) * t)); } };
    line(4, 4, 20, 20, 2.6, 1.7); line(20, 3.4, 4, 20, 1.8, 2.7); S.put(S.or(...a), '#d8323a'); S.dot(2, 21, '#d8323a', 2, 2); S.dot(21, 21, '#a8242e', 1, 1); return S.finish();
  }
  Object.assign(G.uiArt = G.uiArt || {}, { node, mound, cross });
})();
