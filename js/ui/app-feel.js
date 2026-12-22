// Oyun, telefonda tarayıcı sayfası gibi davranmaz: basılı tutunca menü, ipucu yazısı ve büyüteç çıkmaz, sayfa yakınlaşmaz.
// Yakınlaşmanın kendisi index.html (viewport) ve css/base.css (touch-action) içinde kapalıdır.
(function () {
  const typing = (n) => n.closest && n.closest('input, textarea'); // yazı alanında yapıştırma menüsü kalır
  for (const type of ['contextmenu', 'dragstart', 'gesturestart']) document.addEventListener(type, (e) => { if (!typing(e.target)) e.preventDefault(); });
  // title fareyle üstüne gelince yararlı; parmakla basılı tutunca Android onu balon olarak açar
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    for (let n = e.target.closest && e.target.closest('[title]'); n; n = n.closest('[title]')) { if (!n.hasAttribute('aria-label')) n.setAttribute('aria-description', n.title); n.removeAttribute('title'); }
  }, { capture: true, passive: true });

  // Android, yarım saniyeden uzun basılan düğmeye dokunuşu iletmez: parmak düğmeden ayrılmadan kalktıysa dokunuş yine sayılır.
  // 6 piksel, sürüklemenin (drag.js) başladığı 7 pikselin altındadır. sent: bizim gönderdiğimiz dokunuş; tarayıcınınki ardından gelirse yutulur
  let held = null, sent = null; const near = (e) => held && e.pointerId === held.id && Math.hypot(e.clientX - held.x, e.clientY - held.y) < 6, drop = () => { held = null; };
  document.addEventListener('pointerdown', (e) => { const b = e.pointerType !== 'mouse' && e.isPrimary && e.target.closest && e.target.closest('button'); held = b ? { b, id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp } : null; }, true);
  document.addEventListener('pointermove', (e) => { if (held && !near(e)) drop(); }, { capture: true, passive: true });
  for (const type of ['click', 'pointercancel']) document.addEventListener(type, drop, true); // tarayıcı dokunuşu kendisi ilettiyse ikincisi gönderilmez
  document.addEventListener('pointerup', (e) => { const h = held; if (near(e) && e.timeStamp - h.t > 400) setTimeout(() => { if (held !== h) return; drop(); if (h.b.isConnected && !h.b.disabled) { sent = { b: h.b, t: performance.now() }; h.b.click(); } }, 60); }, true);
  addEventListener('click', (e) => { if (e.isTrusted && sent && sent.b.contains(e.target) && performance.now() - sent.t < 200) { sent = null; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
})();
