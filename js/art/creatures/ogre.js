// Ogre: poz adına göre çizim.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { pad, BONE, weapon, limbs, blend } = G.pix;
  function ogre(pose) {
    const S = pad(48), skin = '#b58c5c', atk = pose === 'attack', walk = pose.startsWith('walk'), b = pose.endsWith('1') ? 1 : 0, X = 20 - (atk ? 4 : 0), st = walk ? (b ? -3 : 3) : atk ? 3 : 0;
    for (const [x, o] of [[X + 6, st], [X - 6, -st]]) { S.put(S.seg(x, 36, x + o, 42, 8), skin); S.put(S.el(x + o + 1, 43.4, 5.4, 2.6), skin); S.dot(x + o + 4, 44, '#e9dcc0', 2, 1); }
    S.put(S.or(S.el(X, 27 + b, 13, 11.4), S.el(X - 1, 21 + b, 12, 7)), skin); S.put(S.el(X + 3, 29 + b, 8, 7.4), '#cfa877', { line: false });
    S.put(S.poly([[X - 13, 32 + b], [X + 12, 33 + b], [X + 9, 41], [X + 4, 38], [X, 42], [X - 5, 38], [X - 10, 41]]), '#6b4a2e'); S.put(S.seg(X - 12, 32.6 + b, X + 11, 33.4 + b, 2.6), '#4b3222');
    S.put(S.el(X + 5, 33.4 + b, 3), BONE); S.dot(X + 4, 33 + b, '#2a2030'); S.dot(X + 6, 33 + b, '#2a2030'); S.put(S.seg(X - 10, 17 + b, X + 9, 31 + b, 2.4), '#5d3d28');
    const wind = pose === 'windup' || pose === 'cast', hand = atk ? [X + 19, 27] : wind ? [X + 21, 17] : [X + 19, 33 + b], bend = atk ? [X + 15, 23] : wind ? [X + 18, 25] : [X + 16, 29 + b], elbow = [X - 14, 28 + b];
    limbs.joint(S, [X - 11, 20 + b], elbow, [X - 12 + (walk ? st : 0), 34 + b], 6.4, skin); S.put(S.el(X - 12 + (walk ? st : 0), 36 + b, 3.7), skin); S.put(S.el(X - 10, 18.6 + b, 5.6, 4.6), '#7b4a35'); for (const i of [-3, 1]) S.put(S.poly([[X - 11 + i, 15 + b], [X - 11 + i, 10 + b], [X - 8 + i, 15 + b]]), BONE);
    const H = X + 5, hy = 12 + b; S.put(S.poly([[H - 5, hy], [H - 11, hy - 3], [H - 7, hy + 4]]), skin); S.put(S.or(S.el(H, hy - 1, 7, 6.6), S.el(H + 2, hy + 4, 7.4, 4.6)), skin);
    for (const x of [H - 1, H + 5]) { S.dot(x, hy - 1, '#2a1c28', 2, 2); S.dot(x + 1, hy - 1, '#ffd34d'); }
    S.dot(H - 2, hy - 2, '#6e4f33', 9, 1); S.dot(H - 2, hy + 6, '#4a2f24', 9, 1); S.dot(H, hy + 3, '#fff3d6', 2, 3); S.dot(H + 5, hy + 3, '#fff3d6', 2, 3); S.put(S.poly([[H - 3, hy - 7], [H - 6, hy - 12], [H + 1, hy - 9]]), '#3b2a22');
    weapon(S, 'club', ...hand, atk ? 52 : wind ? -100 : -66); limbs.joint(S, [X + 11, 22 + b], bend, hand, 6, skin); S.put(S.el(...hand, 3.6), skin); S.dot(hand[0] - 1, hand[1] + 1, blend(skin, '#2a1c28', 0.5), 3, 1);
    return S.finish();
  }
  (G.creatures = G.creatures || {}).ogre = ogre;
})();
