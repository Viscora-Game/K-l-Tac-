// Müzik çalar: songs.js'teki reçeteyi 8 ölçülük döngüye çevirir ve notaları az önceden sıraya dizer.
// play(tema, yoğunluk): 0 sakin (harita, menü), 1 savaş (vurmalı ve bas), 2 boss (daha hızlı ve kalın).
(function () {
  const G = globalThis.G, S = G.state, A = G.audio, BARS = 8, STEPS = 16;
  let song = null, name = null, heat = 0, timer = 0, step = 0, next = 0, tune = [], deck = null;

  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const pitch = (s, deg, oct = 0) => s.root + s.scale[((deg % 7) + 7) % 7] + 12 * (Math.floor(deg / 7) + oct);
  // Tohumlu ezgi: vuruş başlarında akor sesi, aralarda komşu basamak; ikinci yarı ilkini değiştirerek yineler
  function compose(s) {
    let a = s.seed * 7919; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; }, out = []; let deg = 4;
    for (let i = 0; i < BARS * STEPS; i++) {
      if (i >= 4 * STEPS && i % (4 * STEPS) < 3 * STEPS) { out.push(out[i - 4 * STEPS]); continue; }
      const chord = s.chords[Math.floor(i / STEPS) % 4], beat = i % 4 === 0;
      if (i % 2 || rnd() > s.mood * (beat ? 1.35 : 0.6)) { out.push(null); continue; }
      deg = beat ? chord + [0, 2, 4, 7][Math.floor(rnd() * 4)] : deg + (rnd() < 0.5 ? -1 : 1); if (deg > 10) deg -= 7; if (deg < 0) deg += 7; out.push({ deg, len: beat ? 3 : 1.6 });
    }
    return out;
  }
  function drum(c, t) {
    const o = { t, deck };
    if (c === 'k') A.tone(120, { ...o, to: 40, d: 0.16, v: 0.42, type: 'sine' }); else if (c === 's') A.hiss({ ...o, from: 1800, to: 900, d: 0.12, v: 0.16 }); else if (c === 'h') A.hiss({ ...o, filter: 'highpass', from: 7000, d: 0.04, v: 0.07 });
  }
  function note(i, t, q) {
    const s = song, bar = Math.floor(i / STEPS) % BARS, k = i % STEPS, chord = s.chords[bar % 4];
    // Telefon ve tablet hoparlörü pes sesleri veremez: akor bir oktav yukarıda da çalar, basın süzgeci açıktır
    if (k === 0) for (const d of [0, 2, 4]) for (const up of [0, 1]) A.tone(hz(pitch(s, chord + d, up)), { t, d: q * 16, a: q * 3, v: (heat ? 0.045 : 0.07) * (up ? 0.6 : 1), type: 'triangle', cut: 2000, deck, wet: true });
    if (heat ? k % (heat > 1 ? 2 : 4) === 0 : k === 0 || k === 10) A.tone(hz(pitch(s, chord, -1)), { t, d: q * (heat ? 1.8 : 6), v: 0.2, type: heat > 1 ? 'sawtooth' : 'triangle', cut: heat > 1 ? 900 : 1300, deck });
    if (!heat && k % 4 === 2) A.tone(hz(pitch(s, chord + [0, 4, 2, 7][(k - 2) / 4], 1)), { t, d: q * 3, v: 0.035, type: 'sine', deck, wet: true });
    const n = tune[i]; if (n) A.tone(hz(pitch(s, n.deg, 1)), { t, d: q * n.len * 1.5, a: 0.012, v: (s.lead === 'sine' ? 0.12 : s.lead === 'triangle' ? 0.11 : 0.05), type: s.lead, cut: 2200, deck, wet: true });
    if (heat) drum(s.drum[k], t); if (heat > 1 && (k === 4 || k === 12)) drum('s', t);
  }
  function tick() {
    if (!song || !A.on() || !S.opt('music')) { next = 0; return; }
    if (!deck) { deck = A.deck(); next = 0; }
    const q = 60 / (song.bpm * [0.92, 1, 1.12][heat]) / 4, now = A.now(); if (next < now) next = now + 0.12;
    while (next < now + 0.3) { note(step % (BARS * STEPS), next, q); next += q; step++; }
  }
  // Çalan ezgiyi kısarak susturur; yenisi kendi kanalında başlar
  function hush() { if (deck) deck.fade(0.6); deck = null; next = 0; }
  function play(theme, level = 0) {
    if (theme === name && level === heat) return;
    if (theme !== name) { hush(); song = G.songs[theme] || null; name = theme; step = 0; tune = song ? compose(song) : []; }
    heat = level; if (!timer) timer = setInterval(tick, 90);
  }
  function stop() { hush(); song = null; name = null; clearInterval(timer); timer = 0; }
  G.music = { play, stop, compose, playing: () => ({ name, heat }) };
})();
