// Gizlilik politikası oyunun içinde, kendi penceresinde okunur. Metin tek yerde durur: gizlilik.html (mağazanın istediği web sayfası da odur).
// Bağlantılar düz yazıya çevrilir, adresi yanında yazar: okuyan oyundan çıkmaz.
(function () {
  const G = globalThis.G, { h } = G.ui;

  function plain(node) {
    return [...node.childNodes].map((n) => {
      if (n.nodeType !== 1) return n.textContent; const to = n.getAttribute('href') || '';
      return n.textContent + (/^(https:|[\w-]+\.html)/.test(to) ? ` (${new URL(to, location.href).href.replace(/^https?:\/\/(www\.)?/, '')})` : '');
    }).join('');
  }
  // Sayfada önce Türkçe metin, çizgiden sonra lang="en" kutusunda İngilizcesi durur
  function read(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html'), en = doc.querySelector('div[lang=en]'), all = [...doc.body.children];
    const list = G.lang.now === 'tr' ? all.slice(all.findIndex((n) => n.tagName === 'H1') + 1, all.findIndex((n) => n.tagName === 'HR')) : [...en.children];
    return list.filter((n) => /^(H2|P)$/.test(n.tagName) && !n.querySelector('.don')).map((n) => h(n.tagName === 'H2' ? 'h3' : 'p', null, plain(n)));
  }

  // host: pencerenin içine ekleneceği öğe
  G.privacy = function (host) {
    const from = document.activeElement, text = h('div.privacy-text', { tabindex: '0' }, h('p', null, T`Yükleniyor…`));
    const shut = () => { veil.remove(); if (from && from.isConnected) from.focus({ preventScroll: true }); };
    const veil = h('div.veil.privacy', null, h('div.panel', { role: 'dialog', 'aria-label': T`Gizlilik politikası` },
      h('header', null, h('h2', null, T`Gizlilik politikası`), h('button.primary', { 'data-esc': true, onclick: shut }, T`Kapat`)), text));
    host.append(veil); veil.querySelector('button').focus({ preventScroll: true });
    fetch('gizlilik.html').then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); }).then((t) => { const list = read(t); if (!list.length) throw new Error('boş'); text.replaceChildren(...list); })
      .catch(() => text.replaceChildren(h('p', null, T`Metin açılamadı. İnternet bağlantını kontrol edip yeniden dene.`)));
  };
})();
