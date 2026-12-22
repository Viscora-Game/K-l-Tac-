// Hikâye sahnelerinde başın üstünde beliren küçük işaretler. Her satır bir piksel sırası; harfler INKS renklerine gider.
(function () {
  const G = globalThis.G, INKS = { k: '#17121f', w: '#fff6d8', r: '#e0474c', y: '#ffd24a', b: '#7fd0ff', o: '#ff9a4a' };
  const ART = {
    '!': ['.kkkk.', 'kyyyyk', 'kyyyyk', 'kyyyyk', '.kyyk.', '.kyyk.', '..kk..', '.kyyk.', '.kyyk.', '..kk..'],
    '?': ['.kkkkk.', 'kwwwwwk', 'kwkkwwk', '.k.kwwk', '..kwwk.', '..kwk..', '...k...', '..kwk..', '..kwk..', '...k...'],
    '...': ['kkkkkkkkkkk', 'kwwwwwwwwwk', 'kwkkwkkwkkw', 'kwwwwwwwwwk', '.kkkkkkkkk.'].map((s) => s.slice(0, 11)),
    heart: ['.kk...kk.', 'krrk.krrk', 'krwrkrrrk', 'krrrrrrrk', '.krrrrrk.', '..krrrk..', '...krk...', '....k....'],
    sweat: ['...k...', '..kbk..', '..kbk..', '.kbwbk.', 'kbwbbbk', 'kbbbbbk', '.kbbbk.', '..kkk..'],
    ember: ['...k...', '..kok..', '..kok..', '.kyook.', 'kyyyook', 'koyyyok', '.koook.', '..kkk..'],
  };
  G.emote = (name) => G.sprites.memo('emote:' + name, () => { const a = ART[name], w = Math.max(...a.map((s) => s.length)); return G.sprites.make(w, a.length, (r) => a.forEach((s, y) => [...s].forEach((c, x) => INKS[c] && r(x, y, 1, 1, INKS[c])))); });
  G.emote.names = Object.keys(ART);
})();
