// Yarasalar: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, phase, GOLD, BONE } = G.pix, flat = { flat: true, line: false }, in_ = { line: false };
  function bat(pose, [body, wing, eye], lord) {
    const S = pad(48), { b, lean, atk, wind, cast, hurt } = phase(pose), X = 23 + lean * 0.8, y = 23 + b * 2 + (atk ? 3 : 0), up = { idle0: -8, idle1: 5, walk0: -8, pass: 0, walk1: 6, windup: -12, attack: 7, recover: 0, cast: -11, hurt: 8 }[pose];
    for (const d of [-1, 1]) { // kanat: üç parmak arasında gerili zar
      const w = d < 0 ? 19 : 17, tip = [X + d * w, y + up], elbow = [X + d * 9, y - 5 + up * 0.55];
      S.put(S.poly([[X + d * 3, y - 2], elbow, tip, [X + d * (w - 2), y + 9 + up * 0.5], [X + d * (w - 6), y + 5 + up * 0.35], [X + d * 9, y + 12 + up * 0.2], [X + d * 6, y + 6], [X + d * 3, y + 9]]), wing);
      for (const q of [tip, [X + d * (w - 5), y + 7 + up * 0.4], [X + d * 9, y + 11 + up * 0.2]]) S.put(S.seg(...elbow, ...q, 1.3), body, in_); S.put(S.seg(X + d * 3, y - 1, ...elbow, 2.6), body); S.dot(tip[0] - (d > 0 ? 1 : 0), tip[1] - 1, BONE, 1, 2);
    }
    S.put(S.or(S.el(X, y + 5, 5.6, 7), S.poly([[X - 3, y + 10], [X - 1, y + 16], [X + 1, y + 11], [X + 3, y + 15], [X + 4, y + 9]])), body); S.put(S.el(X + 1, y + 6, 3, 4.6), wing, in_);
    for (const x of [-4, 4]) S.put(S.poly([[X + x - 3, y - 4], [X + x + (x < 0 ? -2 : 2), y - 14], [X + x + 3, y - 5]]), body); S.put(S.el(X + 1, y - 2, 6.8, 6), body);
    for (const x of [0, 5]) if (hurt) S.dot(X + x - 1, y - 2, '#1c1322', 3, 1); else { S.dot(X + x - 1, y - 4, '#1c1322', 3, 3); S.dot(X + x, y - 4, eye, 2, 2); }
    if (atk || wind || cast) S.dot(X - 1, y + 1, '#1c1322', 7, 3); S.dot(X, y + 1, '#fff6dc', 1, 2); S.dot(X + 4, y + 1, '#fff6dc', 1, 2);
    if (lord) { S.put(S.poly([[X - 5, y - 6], [X - 6, y - 13], [X - 2, y - 9], [X + 1, y - 15], [X + 4, y - 9], [X + 8, y - 13], [X + 7, y - 6]]), GOLD); S.dot(X + 1, y - 9, '#e0474c', 2, 2); S.put(S.poly([[X - 6, y + 4], [X, y + 2], [X + 7, y + 4], [X + 3, y + 8], [X, y + 5], [X - 3, y + 8]]), '#a63f3c'); }
    return S.finish();
  }
  (G.creatures = G.creatures || {}).bat = bat;
})();
