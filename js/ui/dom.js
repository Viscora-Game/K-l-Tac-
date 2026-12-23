// DOM yardımcıları. h('div.kart', { onclick }, çocuklar...) — metinler her zaman düz metin olarak eklenir.
(function () {
  const G = globalThis.G;
  function h(tag, props, ...kids) {
    const [t, ...cls] = tag.split('.'), el = document.createElement(t || 'div');
    if (cls.length) el.className = cls.join(' ');
    for (const k in props || {}) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(3)) if (c != null && c !== false) el.append(c);
    if (t === 'button') el.type = 'button';
    return el;
  }
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  // Her karede fn(dt) çağırır; dönen fonksiyon döngüyü durdurur
  function loop(fn) {
    let id = 0, last = 0;
    const tick = (ts) => { const dt = Math.min(0.1, (ts - (last || ts)) / 1000); last = ts; id = requestAnimationFrame(tick); fn(dt); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }
  // Kutunun içini yeniler; kaydırma yeri ve klavye odağı (data-k) korunur
  function fill(box, ...kids) {
    const y = box.scrollTop, on = box.contains(document.activeElement) && document.activeElement.dataset.k;
    box.replaceChildren(...kids.flat(3).filter(Boolean)); box.scrollTop = y;
    if (on) { const n = box.querySelector(`[data-k="${on}"]`); if (n) n.focus({ preventScroll: true }); }
  }
  // Yeni içerik geldiği yönden kayar. dir: + sağdan, - soldan, 0 yalnızca belirir
  function slide(el, dir = 0, ms = 180) {
    if (calm() || !el || !el.animate) return;
    el.animate([{ opacity: 0, transform: `translateX(${Math.sign(dir) * 26}px)` }, { opacity: 1, transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.2,.8,.3,1)' });
  }
  // Açılır açıklama: box dışına dokununca close() çalışır; ekran değişince dinleme kendiliğinden biter. Dönen fonksiyon dinlemeyi bırakır
  function outside(box, close) {
    const off = () => document.removeEventListener('click', on, true), on = (e) => { if (!box.isConnected) return off(); if (!box.contains(e.target)) { off(); close(); } };
    document.addEventListener('click', on, true); return off;
  }
  G.ui = { h, calm, wait, loop, fill, slide, outside };
})();
