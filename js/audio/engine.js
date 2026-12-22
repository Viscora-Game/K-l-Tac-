// Ses motoru: tek AudioContext, müzik ve efekt için ayrı ses düğmeleri. Hiç ses dosyası yok, her şey kodla üretilir.
// Tarayıcı ilk dokunuşa kadar ses çalmaya izin vermez; o ana kadar istenenler sessizce atlanır.
(function () {
  const G = globalThis.G, S = G.state, AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  let ctx = null, buses = null, noise = null, echo = null;

  function build() {
    ctx = new AC(); const out = ctx.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 5; out.connect(ctx.destination);
    buses = { music: ctx.createGain(), sfx: ctx.createGain() }; for (const k in buses) { buses[k].gain.value = 0; buses[k].connect(out); }
    const n = ctx.sampleRate; noise = ctx.createBuffer(1, n, n); const d = noise.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    // Müzik için hafif yankı: mağara ve sur duygusu
    echo = ctx.createDelay(1); echo.delayTime.value = 0.34; const back = ctx.createGain(), wet = ctx.createGain(), soft = ctx.createBiquadFilter(); back.gain.value = 0.36; wet.gain.value = 0.3; soft.frequency.value = 1800;
    echo.connect(soft); soft.connect(back); back.connect(echo); soft.connect(wet); wet.connect(buses.music);
  }
  const level = (k) => Math.pow(S.opt(k) / 100, 1.6); // kulağa düzgün gelen eğri
  function volume() { if (ctx) { buses.music.gain.setTargetAtTime(level('music') * 3.4, ctx.currentTime, 0.08); buses.sfx.gain.setTargetAtTime(level('sfx') * 2.1, ctx.currentTime, 0.03); } }
  function unlock() {
    if (!AC) return;
    try { if (!ctx) { build(); volume(); } if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {}); } catch (e) { ctx = null; } // ses açılamazsa oyun sessiz sürer
  }
  const on = () => !!ctx && ctx.state === 'running';

  // Tek nota/ton. o: { t: başlangıç, d: süre, to: kaydığı frekans, type, v: ses, a: yükselme, cut: süzgeç, deck: ezginin kanalı, wet: yankılı }
  function tone(f, o = {}) {
    const t = o.t || ctx.currentTime, d = o.d || 0.15, osc = ctx.createOscillator(), g = ctx.createGain(); osc.type = o.type || 'square'; osc.frequency.setValueAtTime(f, t); if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t + d);
    shape(g, t, d, o); let last = osc; if (o.cut) { const q = ctx.createBiquadFilter(); q.frequency.value = o.cut; osc.connect(q); last = q; }
    last.connect(g); send(g, o); osc.start(t); osc.stop(t + d + 0.05);
  }
  // Gürültü patlaması: vuruş, rüzgâr, patlama. from/to: süzgecin kaydığı frekans
  function hiss(o = {}) {
    const t = o.t || ctx.currentTime, d = o.d || 0.12, src = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); src.buffer = noise; src.loop = true; q.type = o.filter || 'bandpass'; q.Q.value = o.q || 0.8;
    q.frequency.setValueAtTime(o.from || 1200, t); q.frequency.exponentialRampToValueAtTime(o.to || o.from || 1200, t + d); shape(g, t, d, o); src.connect(q); q.connect(g); send(g, o); src.start(t, Math.random() * 0.8); src.stop(t + d + 0.05);
  }
  function shape(g, t, d, o) { const v = Math.max(0.0002, o.v ?? 0.2), a = Math.min(o.a || 0.004, d * 0.6); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d); }
  function send(g, o) { g.connect(o.deck ? o.deck.dry : buses.sfx); if (o.wet) g.connect(o.deck ? o.deck.wet : echo); }
  // Bir ezginin kendi kanalı: ezgi değişince eskisinin sıradaki notaları da birlikte kısılıp susar
  function deck() {
    const dry = ctx.createGain(), wet = ctx.createGain(), both = [dry, wet]; dry.connect(buses.music); wet.connect(echo);
    return { dry, wet, fade(sec) { both.forEach((n) => n.gain.setTargetAtTime(0, ctx.currentTime, sec / 4)); setTimeout(() => both.forEach((n) => n.disconnect()), sec * 1000 + 300); } };
  }

  G.audio = { unlock, on, volume, tone, hiss, deck, now: () => ctx.currentTime, context: () => ctx };
})();
