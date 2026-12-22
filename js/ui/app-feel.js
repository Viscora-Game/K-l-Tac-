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
})();
