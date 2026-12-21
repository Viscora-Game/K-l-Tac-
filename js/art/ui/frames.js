// Panel ve düğme çerçeveleri (16×16, dokuz parçaya bölünerek esner).
(function () {
  const G = globalThis.G = globalThis.G || {};
  const INK = '#17121f';
  // 16×16 çerçeve: dıştan içe mürekkep, metal kenar, iç gölge, dolgu
  const FRAMES = {
    panel:   ['#2a2338', '#8a6a4a', '#c99a5a', '#4e3a3a', '#1f1a2c'], button: ['#4a4260', '#7a7096', '#a49ac0', '#2f2942', '#5a5074'],
    primary: ['#e8823a', '#ffc36a', '#ffe2a0', '#9c4426', '#f29a4a'], danger: ['#8a3444', '#c25a62', '#e88a86', '#561f30', '#9c4252'],
    chosen:  ['#2f6f68', '#5fd0bd', '#b6f4e4', '#1b4644', '#3a857c'], slot: ['#191424', '#4a4058', '#6a5e7a', '#100c1a', '#191424'],
  };
  function frame(name) {
    const [fill, edge, shine, shade, inner] = FRAMES[name], pressed = name === 'chosen';
    return (r) => {
      r(1, 0, 14, 16, INK); r(0, 1, 16, 14, INK); r(1, 1, 14, 14, edge); r(1, 1, 14, 1, shine); r(1, 1, 1, 12, shine); r(1, 14, 14, 1, shade); r(14, 2, 1, 13, shade);
      r(2, 2, 12, 12, INK); r(3, 3, 10, 10, fill); if (name !== 'panel' && name !== 'slot') { r(3, pressed ? 12 : 3, 10, 1, inner); r(3, pressed ? 3 : 12, 10, 1, shade); }
      if (name === 'panel') { for (const [x, y] of [[1, 1], [12, 1], [1, 12], [12, 12]]) { r(x, y, 3, 3, shine); r(x + 1, y + 1, 1, 1, shade); } r(3, 3, 10, 1, '#362d47'); }
    };
  }
  Object.assign(G.uiArt = G.uiArt || {}, { frame, FRAMES: Object.keys(FRAMES) });
})();
