// Bölge ezgileri: kısa bir reçeteden bestelenir. root: kök nota (MIDI), scale: dizi, chords: ölçü başına dizi basamağı,
// bpm, lead/pad: dalga biçimi, drum: vurmalı düzeni (16'lık: k davul, s trampet, h zil, . sus), mood: ezginin sıklığı (0-1), seed: ezgiyi sabitler.
(function () {
  const G = globalThis.G;
  const MINOR = [0, 2, 3, 5, 7, 8, 10], DORIAN = [0, 2, 3, 5, 7, 9, 10], PHRYG = [0, 1, 3, 5, 7, 8, 10], HIJAZ = [0, 1, 4, 5, 7, 8, 10], HARM = [0, 2, 3, 5, 7, 8, 11];
  G.songs = {
    title:   { root: 50, scale: MINOR,  chords: [0, 5, 2, 6], bpm: 72,  lead: 'triangle', drum: '................', mood: 0.42, seed: 11 },
    camp:    { root: 50, scale: DORIAN, chords: [0, 3, 0, 4], bpm: 66,  lead: 'sine',     drum: '................', mood: 0.34, seed: 5 },
    intro:   { root: 45, scale: HARM,   chords: [0, 5, 3, 4], bpm: 60,  lead: 'triangle', drum: 'k.......k.......', mood: 0.28, seed: 23 },
    ash:     { root: 50, scale: MINOR,  chords: [0, 5, 6, 0], bpm: 92,  lead: 'square',   drum: 'k...h...k.k.h...', mood: 0.5,  seed: 3 },
    forest:  { root: 52, scale: DORIAN, chords: [0, 3, 6, 0], bpm: 98,  lead: 'triangle', drum: 'k..h..h.k..h..h.', mood: 0.58, seed: 8 },
    swamp:   { root: 48, scale: PHRYG,  chords: [0, 1, 0, 6], bpm: 80,  lead: 'triangle', drum: 'k.....h...k...h.', mood: 0.4,  seed: 17 },
    crypt:   { root: 47, scale: HARM,   chords: [0, 3, 4, 0], bpm: 76,  lead: 'square',   drum: 'k.......s.......', mood: 0.36, seed: 29 },
    desert:  { root: 50, scale: HIJAZ,  chords: [0, 1, 0, 6], bpm: 102, lead: 'sawtooth', drum: 'k..kh.k.k..kh.h.', mood: 0.6,  seed: 31 },
    ice:     { root: 54, scale: MINOR,  chords: [0, 2, 5, 4], bpm: 84,  lead: 'sine',     drum: 'h.......h...h...', mood: 0.5,  seed: 41 },
    fungal:  { root: 49, scale: DORIAN, chords: [0, 6, 3, 1], bpm: 90,  lead: 'triangle', drum: 'k..h.h..k.h..h..', mood: 0.62, seed: 47 },
    volcano: { root: 45, scale: PHRYG,  chords: [0, 1, 5, 0], bpm: 112, lead: 'sawtooth', drum: 'k.k.s..kk.k.s.h.', mood: 0.5,  seed: 53 },
    void:    { root: 46, scale: HARM,   chords: [0, 5, 1, 4], bpm: 70,  lead: 'sine',     drum: 'k...........k...', mood: 0.3,  seed: 59 },
    forge:   { root: 47, scale: HARM,   chords: [0, 5, 3, 4], bpm: 108, lead: 'square',   drum: 'k..sk.h.k..sk.hh', mood: 0.56, seed: 61 },
    coast:   { root: 49, scale: DORIAN, chords: [0, 3, 5, 4], bpm: 82,  lead: 'sine',     drum: 'k.....h.....h...', mood: 0.46, seed: 67 },
    garden:  { root: 53, scale: HARM,   chords: [0, 3, 4, 5], bpm: 94,  lead: 'triangle', drum: 'k..h..k..h..h...', mood: 0.6,  seed: 71 },
    clock:   { root: 50, scale: MINOR,  chords: [0, 0, 5, 4], bpm: 120, lead: 'square',   drum: 'h.h.k.h.h.h.s.h.', mood: 0.52, seed: 73 },
    storm:   { root: 48, scale: DORIAN, chords: [0, 6, 3, 4], bpm: 116, lead: 'sawtooth', drum: 'k.hkh.s.k.hkh.s.', mood: 0.56, seed: 79 },
    sunken:  { root: 46, scale: MINOR,  chords: [0, 5, 3, 2], bpm: 68,  lead: 'sine',     drum: 'k.........h.....', mood: 0.4,  seed: 83 },
    mirror:  { root: 55, scale: MINOR,  chords: [0, 4, 0, 5], bpm: 78,  lead: 'sine',     drum: 'h.....h.....h...', mood: 0.54, seed: 89 },
    blood:   { root: 45, scale: HARM,   chords: [0, 4, 5, 4], bpm: 88,  lead: 'square',   drum: 'k..h..s..h..k...', mood: 0.44, seed: 97 },
    sun:     { root: 52, scale: HIJAZ,  chords: [0, 3, 1, 0], bpm: 106, lead: 'triangle', drum: 'k.hk..h.k.hk.sh.', mood: 0.62, seed: 101 },
    vault:   { root: 51, scale: HARM,   chords: [0, 3, 0, 4], bpm: 100, lead: 'square',   drum: 'k.h.s.h.k.hks.h.', mood: 0.58, seed: 103 },
    throne:  { root: 43, scale: PHRYG,  chords: [0, 1, 5, 4], bpm: 118, lead: 'sawtooth', drum: 'k.k.s.k.k.k.s.kk', mood: 0.5,  seed: 107 },
  };
})();
