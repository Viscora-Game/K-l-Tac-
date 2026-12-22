// Sinematikler: açılış, 100. bölümün sonu (half) ve oyunun sonu (end).
// shot: js/art/cinema/shots-*.js içindeki çizim, sec: süre (sn), text: altyazı, sfx: çekim başlarken çalan ses.
(function () {
  globalThis.G.data.reels = {
    intro: [
      { shot: 'kingdoms', sec: 7, text: 'Bir zamanlar on krallık vardı. Her birinin bir tacı, her tacın bir sonu.' },
      { shot: 'forge', sfx: 'stamp', sec: 7.5, text: 'Krallar sonu istemedi. Azhkar adında bir demirci onlara bitmeyen taçlar dövdü.' },
      { shot: 'crown', sec: 6.5, text: 'Taç, takana ölümü unutturdu. Ölüm ise kimseyi unutmadı.' },
      { shot: 'army', sfx: 'thunder', sec: 7.5, text: 'Önce Kemik Kral Morvath kalktı. Sonra gömdüğü bütün ordular.' },
      { shot: 'silence', sec: 7, text: 'Krallıklar bir bir sustu. Üstlerine üç yüz kış boyunca kül yağdı.' },
      { shot: 'gate', sfx: 'boom', sec: 8, text: 'Bu gece Kül Geçidi yeniden tütüyor. Ve bir yolcu kapıya varıyor.' },
    ],
    half: [
      { shot: 'locks', sfx: 'crack', sec: 7.5, text: 'On taç kırıldı. On kilit açıldı.' },
      { shot: 'river', sec: 7.5, text: 'Küller rüzgâra karşı yürüdü. Haritanın bittiği denizi aştı.' },
      { shot: 'rise', sfx: 'thunder', sec: 8, text: 'İlk Kral kendi külünden doğruldu. Adı yoktu. Bu yüzden sonu da yoktu.' },
      { shot: 'shore', sec: 8, text: 'Onlar da adını bulmak için denize indi.' },
    ],
    end: [
      { shot: 'cradle', sec: 8, text: 'Bir kral, hasta kızının elini tuttu ve geceye yalvardı: bitme.' },
      { shot: 'letgo', sec: 9, text: 'Gece üç yüz kış sürdü. Sonra biri ona adını söyledi, o da bıraktı.' },
      { shot: 'snow', sec: 8, text: 'Krallıklara ilk kez kar yağdı. Külsüz, sessiz, bembeyaz.' },
      { shot: 'home', sfx: 'join', sec: 10, text: 'On taçtan bir kapı yapıldı. Nöbetçisi Bram. Kapı hiç kilitlenmiyor.' },
    ],
  };
})();
