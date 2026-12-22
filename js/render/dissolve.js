// Bir çizimi piksel piksel küle çevirir ya da külden toplar. src: hazır tuval.
// step(q): 0 bütün, 1 tamamen dağılmış. Yeni dağılan piksellerin birkaçını [x, y] (0-1) olarak döndürür ki kıvılcım çıksın.
(function () {
  const G = globalThis.G;
  G.fx.dissolve = function (src) {
    const n = src.width, m = src.height, cv = document.createElement('canvas'); cv.width = n; cv.height = m;
    const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(src, 0, 0);
    const img = g.getImageData(0, 0, n, m), full = img.data.slice(), list = [];
    for (let i = 0; i < n * m; i++) if (full[i * 4 + 3]) list.push([i, (Math.floor(i / n) / m) * 0.55 + (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 0.45]); // yukarıdan aşağı, düzensiz
    list.sort((a, b) => a[1] - b[1]); let at = 0;
    return { cv, step(q) {
      const to = Math.round(Math.max(0, Math.min(1, q)) * list.length), out = []; if (to === at) return out;
      const every = Math.max(1, Math.ceil(Math.abs(to - at) / 5)), back = to < at;
      for (let k = Math.min(at, to); k < Math.max(at, to); k++) { const i = list[k][0]; img.data[i * 4 + 3] = back ? full[i * 4 + 3] : 0; if (k % every === 0) out.push([(i % n) / n, Math.floor(i / n) / m]); }
      // sınırdaki pikseller kor gibi parlar
      for (let k = to; k < Math.min(list.length, to + list.length * 0.06); k++) { const i = list[k][0] * 4; img.data[i] = 255; img.data[i + 1] = 150; img.data[i + 2] = 70; }
      if (back) for (let k = to + Math.ceil(list.length * 0.06); k < Math.min(list.length, at + list.length * 0.08); k++) { const i = list[k][0] * 4; for (let c = 0; c < 3; c++) img.data[i + c] = full[i + c]; }
      if (back && !to) img.data.set(full);
      at = to; g.putImageData(img, 0, 0); return out;
    } };
  };
})();
