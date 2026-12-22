// Kol ve bacaklar: eklemli çizim ve pozlara göre yerleri. Bütün insansı karakterler aynı iskeleti kullanır.
(function () {
  const G = globalThis.G = globalThis.G || {};
  // Omuz → dirsek → el. o: { w kalınlık, sleeve kol rengi, skin el rengi, cuff bilek şeridi, hand el yarıçapı }
  function arm(S, a, b, c, o) {
    const at = (t) => [b[0] + (c[0] - b[0]) * t, b[1] + (c[1] - b[1]) * t], fore = o.w * 0.88;
    S.put(S.or(S.seg(...a, ...b, o.w), S.seg(...b, ...at(0.8), fore)), o.sleeve);
    if (o.cuff) S.put(S.seg(...at(0.62), ...at(0.8), fore + 0.5), o.cuff, { line: false });
    S.put(S.el(...c, o.hand), o.skin, { skin: true });
  }
  // Bacakların ayak yeri: { far, near } → [x kayması, yerden yükseklik]. Yürürken ayaklar gerçekten yer değiştirir
  const STANCE = {
    walk0: { far: [6, 0], near: [-6, 1.6] }, pass: { far: [2.6, 0], near: [-2.4, 3] }, walk1: { far: [-5.4, 1.6], near: [6, 0] },
    windup: { far: [4, 0], near: [-6, 0] }, attack: { far: [7.4, 0], near: [-6.4, 0] }, recover: { far: [5.4, 0], near: [-5, 0] }, cast: { far: [4.4, 0], near: [-4.6, 0] }, hurt: { far: [5.2, 0], near: [-3, 0] },
  }, STAND = { far: [3.7, 0], near: [-3.7, 0] };
  function legs(S, X, hip, pose, o) {
    const st = STANCE[pose] || STAND, FOOT = 46;
    for (const side of ['far', 'near']) {
      const [dx, up] = st[side], fx = X + dx, hx = X + (side === 'far' ? 2.8 : -2.8), ankle = FOOT - 4 - up, knee = [(hx + fx) / 2 + (up ? 1.8 : 0.5), (hip + ankle) / 2];
      if (o.cloth) S.put(S.or(S.seg(hx, hip, ...knee, o.w), S.seg(...knee, fx, ankle, o.w * 0.9)), o.cloth);
      if (o.boot) S.put(S.poly([[fx - 2.6, ankle - 1.2], [fx + 2.2, ankle - 1.2], [fx + 2.4, ankle + 0.8], [fx + 5, ankle + 1.8], [fx + 5, FOOT - up], [fx - 2.8, FOOT - up]]), o.boot);
      else S.put(S.seg(fx - 1, FOOT - 1.4 - up, fx + 3, FOOT - 1.4 - up, 2.4), o.cloth);
    }
  }
  // Silahı tutan el: [omuzdan x, omuzdan y, silah açısı]. Hazırlanırken kol başın önüne değil yanına kalkar
  const HOLD = {
    idle: { sword: [4, 6, -63], axe: [4, 7, -63], mace: [4, 6, -63], dagger: [4, 6, -30], staff: [5, 6, -90], hammer: [4, 5, -50], spear: [5, 6, -84], lute: [5, 2, -36] },
    windup: { sword: [5, -7, -104], axe: [5, -7, -100], mace: [5, -7, -100], dagger: [1, 3, -12], staff: [6, 1, -100], hammer: [5, -7, -110], spear: [0, 3, -8], lute: [4, 1, -46] },
    attack: { sword: [7, 3, 34], axe: [7, 4, 40], mace: [7, 4, 34], dagger: [8, 2, 0], staff: [8, 1, -58], hammer: [7, 0, 0], spear: [9, 2, 0], lute: [6, 1, -26] },
    recover: { sword: [3, 6, -46], axe: [3, 6, -52], mace: [3, 6, -46], dagger: [5, 5, -14], staff: [6, 4, -76], hammer: [5, 2, -24], spear: [5, 4, -26], lute: [5, 2, -32] },
    cast: { sword: [6, -4, -90], axe: [6, -4, -90], mace: [6, -4, -90], dagger: [6, -2, -90], staff: [7, -1, -90], hammer: [6, -4, -90], spear: [6, -1, -90], lute: [5, -1, -52] },
    hurt: { sword: [2, 8, -45], axe: [2, 8, -45], mace: [2, 8, -45], dagger: [2, 8, -30], staff: [5, 7, -80], hammer: [2, 8, -45], spear: [4, 7, -70], lute: [4, 4, -22] },
  };
  const hold = (pose, type) => (HOLD[pose] || HOLD.idle)[type];
  // Yaratık kolu: omuz yuvarlağı, dirsekte kırılan üst ve ön kol. Ön kol açık tonda, gövdeden ayrı okunur
  function joint(S, a, b, c, w, color, o = {}) {
    S.put(S.seg(...a, ...b, w), color); S.put(S.seg(...b, ...c, w * (o.taper || 0.9)), G.pix.blend(color, '#ffffff', 0.07)); S.put(S.el(...a, w * (o.ball || 0.72), w * (o.ball || 0.72) * 0.95), o.cap || color);
  }
  G.pix.limbs = { arm, legs, hold, joint };
})();
