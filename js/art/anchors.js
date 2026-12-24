// Bağlantı noktaları: vuruşun değdiği, merminin çıktığı ve can çubuğunun durduğu yerler (kare boyuna oran, 0-1; karakter sağa bakarken).
// Noktalar çizimin dolu piksellerinden ölçülür. Görsel değişince kendiliğinden uyar, savaş kuralları (js/core) bunları hiç kullanmaz.
// Ölçüm yetmezse (ör. asa ucu) MUZZLE listesine elle nokta yazılır.
(function () {
  const G = globalThis.G = globalThis.G || {}, cache = new Map();
  const MUZZLE = { // sınıf ya da düşman türü → merminin çıktığı nokta
    archer: [0.79, 0.62], mage: [0.87, 0.3], cleric: [0.9, 0.6], bard: [0.84, 0.5], shaman: [0.87, 0.3], wildFae: [0.8, 0.45], sandShaman: [0.87, 0.3], capShaman: [0.83, 0.4], rosePiper: [0.84, 0.5], springMage: [0.87, 0.3], mirrorArcher: [0.79, 0.62], sunSinger: [0.84, 0.5], usurer: [0.87, 0.3], gobArcher: [0.7, 0.74], skelArcher: [0.79, 0.62], sandArcher: [0.79, 0.62],
    cultist: [0.87, 0.3], frostMage: [0.87, 0.3], imp: [0.83, 0.4], voidEye: [0.72, 0.48], ashBat: [0.66, 0.5], stormHawk: [0.66, 0.5], bloodBat: [0.66, 0.5], voidLord: [0.62, 0.45], sporeling: [0.62, 0.62], frostWyrm: [0.85, 0.32], fireWyrm: [0.85, 0.32], hydra: [0.75, 0.25],
    wraith: [0.8, 0.45], iceSpirit: [0.78, 0.4], fireSpirit: [0.78, 0.4], voidWraith: [0.8, 0.45], tideSpirit: [0.78, 0.4], siren: [0.87, 0.3], petalMage: [0.87, 0.3], clockArcher: [0.79, 0.62], stormSpirit: [0.78, 0.4], stormLord: [0.8, 0.2], bogWitch: [0.83, 0.4], mirrorMage: [0.87, 0.3], mirrorQueen: [0.7, 0.12], bloodMage: [0.87, 0.3], sunPriest: [0.87, 0.3], ashSeer: [0.8, 0.45], toad: [0.76, 0.68], skull: [0.7, 0.62], jelly: [0.62, 0.5],
  };
  function anchors(look) {
    const key = G.motion.keyOf(look); if (cache.has(key)) return cache.get(key);
    const { n, px } = G.art.character(look, 'idle0'), rows = [], cols = [];
    px.forEach((p, i) => { if (p) { const y = Math.floor(i / n), x = i % n; rows[y] = (rows[y] || 0) + 1; cols[x] = (cols[x] || 0) + 1; } });
    const wide = (a, k) => a.findIndex((v) => v >= k), last = (a, k) => a.length - 1 - [...a].reverse().findIndex((v) => v >= k);
    const many = n / 8, top = wide(rows, 1), left = wide(cols, many), right = last(cols, many), foot = last(rows, 1);
    const chest = [(left + right + 1) / 2 / n, (top + (foot - top) * 0.58) / n];
    const out = { top: top / n, chest, half: (right - left + 1) / 2 / n, muzzle: MUZZLE[look.kind || look.cls] || [right / n, chest[1]] };
    cache.set(key, out); return out;
  }
  G.art.anchors = anchors;
})();
