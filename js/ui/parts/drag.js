// Sürükle-bırak: fare ve dokunma için ortak. Kısa dokunuş tıklama olarak kalır, 7 pikseli geçince sürükleme başlar.
(function () {
  const G = globalThis.G, LIMIT = 7;
  // onStart(item, e), onMove(e), onEnd(e, cancelled)
  G.drag = function ({ onStart, onMove, onEnd }) {
    let item = null, from = null, last = null, active = false, eat = false;
    const move = (e) => {
      if (!from || e.pointerId !== from.id) return;
      if (e.pointerType === 'mouse' && !e.buttons) return end(e, true); // düğme pencerenin dışında bırakılmış
      last = e;
      if (!active) {
        const dx = Math.abs(e.clientX - from.x), dy = Math.abs(e.clientY - from.y); if (Math.hypot(dx, dy) < LIMIT) return;
        if (from.scrolls && dy > dx) { from = item = null; return; } // dikey hareket listeyi kaydırır
        active = true; onStart(item, e);
      }
      onMove(e);
    };
    const end = (e, cancelled) => {
      if (!from || e.pointerId !== from.id) return;
      const was = active; from = item = null; active = false;
      if (was) { eat = true; setTimeout(() => { eat = false; }, 0); onEnd(e, cancelled); }
    };
    const up = (e) => end(e, false), cancel = (e) => end(e, true), blur = () => { if (from) end(last || { pointerId: from.id }, true); }, click = (e) => { if (eat) { eat = false; e.stopPropagation(); e.preventDefault(); } };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', cancel); addEventListener('blur', blur); addEventListener('click', click, true);
    return {
      // scrolls: öğe kaydırılabilen bir listede, dokunmatikte yalnız yatay hareket sürükler
      grab(e, it, scrolls = false) { if (from || !it || (e.pointerType === 'mouse' && e.button !== 0)) return; last = null; from = { id: e.pointerId, x: e.clientX, y: e.clientY, scrolls: scrolls && e.pointerType !== 'mouse' }; item = it; if (e.target.hasPointerCapture && e.target.hasPointerCapture(e.pointerId)) e.target.releasePointerCapture(e.pointerId); },
      dispose() { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel); removeEventListener('blur', blur); removeEventListener('click', click, true); },
    };
  };
})();
