// Ses efektleri. G.sfx('hit') yeterli; ses kapalıyken ya da henüz izin yokken hiçbir şey yapmaz.
(function () {
  const G = globalThis.G, S = G.state, A = G.audio, last = {};
  const seq = (notes, step, o) => { const t = A.now(); notes.forEach((f, i) => f && A.tone(f, { ...o, t: t + i * step })); };
  const vary = (k = 0.08) => 1 + (Math.random() - 0.5) * 2 * k; // aynı ses art arda tekdüze olmasın

  const BANK = {
    // Arayüz
    tap: () => A.tone(520 * vary(0.03), { to: 380, d: 0.06, v: 0.1, type: 'triangle' }),
    open: () => { A.hiss({ from: 500, to: 1600, d: 0.14, v: 0.06 }); A.tone(330, { to: 494, d: 0.1, v: 0.07, type: 'triangle' }); },
    toggle: () => seq([440, 660], 0.05, { d: 0.07, v: 0.08, type: 'triangle' }),
    equip: () => { A.hiss({ from: 3200, to: 1400, d: 0.09, v: 0.12 }); A.tone(880, { d: 0.12, v: 0.06, type: 'triangle' }); },
    drop: () => A.tone(150, { to: 80, d: 0.1, v: 0.22, type: 'triangle' }),
    // Savaş
    swing: () => A.hiss({ from: 900 * vary(), to: 2600, d: 0.09, v: 0.07 }),
    shoot: () => { A.tone(620 * vary(), { to: 180, d: 0.07, v: 0.09, type: 'triangle' }); A.hiss({ from: 2600, to: 1200, d: 0.1, v: 0.05 }); },
    magic: () => A.tone(440 * vary(), { to: 1100, d: 0.14, v: 0.06, type: 'sawtooth', cut: 2400 }),
    hit: () => { A.hiss({ from: 1100 * vary(0.2), to: 300, d: 0.08, v: 0.2 }); A.tone(170 * vary(0.15), { to: 70, d: 0.08, v: 0.2, type: 'square', cut: 900 }); },
    crit: () => { A.hiss({ from: 2400, to: 350, d: 0.16, v: 0.3 }); A.tone(240, { to: 55, d: 0.16, v: 0.3, type: 'square', cut: 1200 }); A.tone(1320, { d: 0.1, v: 0.05, type: 'square' }); },
    heal: () => seq([523, 659, 784], 0.06, { d: 0.18, v: 0.07, type: 'sine' }),
    skill: () => seq([330, 494], 0.05, { d: 0.12, v: 0.07, type: 'square', cut: 1600 }),
    shield: () => { A.tone(196, { d: 0.35, v: 0.16, type: 'triangle' }); A.tone(588, { d: 0.3, v: 0.06, type: 'triangle' }); },
    death: () => { A.tone(260 * vary(), { to: 45, d: 0.32, v: 0.16, type: 'sawtooth', cut: 900 }); A.hiss({ from: 700, to: 120, d: 0.3, v: 0.14 }); },
    // Büyük yetenek ve boss
    ready: () => seq([587, 880], 0.07, { d: 0.16, v: 0.08, type: 'triangle' }),
    ult: () => { A.hiss({ from: 300, to: 3600, d: 0.32, v: 0.16, a: 0.2 }); seq([220, 330, 440, 660], 0.05, { d: 0.22, v: 0.1, type: 'sawtooth', cut: 2200 }); },
    boom: () => { A.hiss({ filter: 'lowpass', from: 1600, to: 60, d: 0.6, v: 0.5 }); A.tone(110, { to: 30, d: 0.55, v: 0.4, type: 'triangle' }); },
    charge: () => { A.tone(70, { to: 210, d: 1.5, a: 0.5, v: 0.16, type: 'sawtooth', cut: 700 }); seq([466, 440, 466, 440], 0.16, { d: 0.13, v: 0.07, type: 'square', cut: 1500 }); },
    crack: () => { A.hiss({ from: 5200, to: 900, d: 0.4, v: 0.32 }); seq([1568, 1175, 784], 0.05, { d: 0.2, v: 0.09, type: 'triangle' }); },
    // Ödül ve ilerleme
    coin: () => seq([988, 1319], 0.06, { d: 0.14, v: 0.08, type: 'square', cut: 3200 }),
    loot: () => seq([523, 784], 0.07, { d: 0.16, v: 0.09, type: 'triangle' }),
    rare: () => seq([523, 659, 784, 1047, 1319], 0.07, { d: 0.26, v: 0.09, type: 'triangle' }),
    level: () => seq([392, 523, 659, 784], 0.075, { d: 0.22, v: 0.1, type: 'square', cut: 2600 }),
    stamp: () => { A.tone(120, { to: 45, d: 0.2, v: 0.45, type: 'triangle' }); A.hiss({ from: 900, to: 200, d: 0.16, v: 0.3 }); },
    win: () => { seq([392, 392, 523, 659, 784], 0.12, { d: 0.32, v: 0.11, type: 'square', cut: 2400 }); seq([196, 0, 262, 0, 392], 0.12, { d: 0.4, v: 0.12, type: 'triangle' }); },
    lose: () => seq([330, 311, 262, 196], 0.2, { d: 0.42, v: 0.12, type: 'triangle' }),
    join: () => seq([294, 440, 587, 740, 880], 0.1, { d: 0.4, v: 0.1, type: 'triangle' }),
    thunder: () => A.hiss({ filter: 'lowpass', from: 900, to: 50, d: 1.3, v: 0.5 }),
    talk: () => A.tone(210 * vary(0.12), { d: 0.035, v: 0.035, type: 'triangle' }),
  };
  // Aynı efekt çok sık çalınırsa atlanır (4× hızda vuruş yağmuru kulak yormasın)
  const GAP = { hit: 0.05, swing: 0.07, shoot: 0.07, magic: 0.07, death: 0.08, heal: 0.15, skill: 0.1, crit: 0.09, talk: 0.05, level: 0.12, coin: 0.1 };

  G.sfx = function (name) {
    if (!BANK[name] || !A.on() || !S.opt('sfx') || document.hidden) return; const t = A.now();
    if (t - (last[name] ?? -9) < (GAP[name] || 0.03)) return; last[name] = t; BANK[name]();
  };
  G.sfx.names = Object.keys(BANK);
})();
