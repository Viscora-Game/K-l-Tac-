// Hikâyenin ikinci yarısı (101-200): İlk Kral'ın rehin bıraktığı dokuz hatıra ve Kül Tahtı. Biçim için story-kit.js'e bak.
(function () {
  const D = globalThis.G.data, { say, act, on, meet, intro, memory } = D.storyKit;
  Object.assign(D.scenes, {
    naelaJoins: { theme: 'forest', actors: meet('ilyra', 'naela'), steps: [
      say('hero', 'Sürü başını biz devirmedik. Buraya geldiğimizde yarısı bitmişti.'), act('enter', 'naela'),
      say('naela', 'Öbür yarısı bana ağır geldi. Teşekkür etmeyeceğim, borçlu da kalmayacağım.'),
      say('ilyra', 'Naela. Orman seni öldü biliyor.'), say('naela', 'Orman çok şey biliyor. Ben arkadan yürürüm, alışığım.'), act('join', 'naela')] },
    urgaJoins: { theme: 'crypt', actors: meet('gorrak', 'urga'), steps: [
      act('enter', 'urga'), say('urga', 'Gorrak! Mezarlıkta bile gürültü yapıyorsun.'), say('gorrak', 'Kız kardeşim. Benden iyi atar, benden az konuşur.'),
      say('urga', 'Okum bitmeden sizi bulmam iyi oldu. Hedef gösterin.'), act('join', 'urga')] },
    torgrimJoins: { theme: 'coast', actors: meet('bram', 'torgrim'), steps: [
      act('enter', 'torgrim'), say('torgrim', 'Denizi sevmem. Cüce batar.'), say('bram', 'Torgrim! Baltanı hâlâ bilemiyor musun?'),
      say('torgrim', 'Baltam keskin. Sabrım kör. Şu yengeç kralı nerede?'), act('join', 'torgrim')] },
    selinJoins: { theme: 'clock', actors: meet('vesper', 'selin'), steps: [
      act('enter', 'selin'), say('selin', 'Üç adım sağa. Şimdi eğilin.'), act('shake'), say('selin', 'Bu kulede on bir yıldır aynı saatteyim. Dişlileri ezberledim.'),
      say('vesper', 'On bir yıl aynı saat. Bana tatil gibi geldi.'), say('selin', 'Beni çıkarın, size zamanın nasıl kırıldığını göstereyim.'), act('join', 'selin')] },
    noxJoins: { theme: 'sunken', actors: meet('ira', 'nox'), steps: [
      act('enter', 'nox'), say('nox', 'Kesenizi aldım. İçi boştu, geri koydum.'), say('ira', 'Boğulmuşsun.'), say('nox', 'İki kez. İkincisi daha kolaydı.'),
      say('hero', 'Üçüncüsüne gerek kalmasın. Bizimle gel.'), act('join', 'nox')] },
    lioraJoins: { theme: 'blood', actors: meet('edda', 'liora'), steps: [
      act('enter', 'liora'), say('liora', 'Kapıyı kapatın. Işığı görmesinler.'), say('edda', 'Bu evde bir şifacı ne arıyor?'),
      say('liora', 'Kont beni konukları ayakta tutayım diye çağırdı. Neden ayakta tuttuğunu geç anladım.'), say('hero', 'Bizi de ayakta tut. Bu sefer iyi bir sebeple.'), act('join', 'liora')] },
    tideIntro: intro('coast', 'torgrim', 'tideKing', 'Su çekildi. Bu iyiye işaret değil.', ['hero', 'Tacı kabuğuna yapışmış. Kabuğu kıracağız.']),
    roseIntro: intro('garden', 'mirel', 'roseQueen', 'Çiçekler bize dönük. Güneş ise arkamızda.', ['mirel', 'Koparmayın. O bizi koparmaya geldi.']),
    clockIntro: intro('clock', 'selin', 'clockLord', 'On ikiye bir var. Hep bir var.', ['selin', 'Bu kez vursun. Sonra susacak.']),
    stormIntro: intro('storm', 'urga', 'stormLord', 'Okum yukarı gidiyor, aşağı inmiyor.', ['hero', 'Bir arada durmayın! Yıldırım kalabalığı sever.'], 'flash'),
    hydraIntro: intro('sunken', 'nox', 'hydra', 'Üç ses duyuyorum. Tek nefes.', ['nox', 'Hangisi konuşuyor bilmem. Hepsini keselim.']),
    mirrorIntro: intro('mirror', 'vesper', 'mirrorQueen', 'Aynada ben yokum. Alışkınım. Ama siz de yoksunuz.', ['hero', 'Bakmamızı istiyor. Aynaya değil, ona vurun.'], 'flash'),
    batIntro: intro('blood', 'liora', 'batLord', 'Sofra kurulmuş. Tabaklar bizim sayımız kadar.', ['liora', 'Kont Vargas. Bu gece aç kalacaksın.']),
    sunIntro: intro('sun', 'zahir', 'scorpKing', 'Bu basamakların altında bir şey kıpırdıyor.', ['zahir', 'Kuyruğa bakın! Pençe sizi oyalar.']),
    mimicIntro: intro('vault', 'naela', 'mimicKing', 'Bütün krallıkların altını burada. Bir sandık fazla.', ['naela', 'Demek o fazla olan bizi sayıyormuş.']),

    tideEnd: memory('coast', 'torgrim', 'tideKing', '“Kızım denizi görmek istiyordu. Bir gemi yaptırdım. Rüzgârı bekledik. Hastalık beklemedi.”',
      say('torgrim', 'Bu bir kralın sesi değil. Bir babanın sesi.')),
    roseEnd: memory('garden', 'mirel', 'roseQueen', '“Her sabah başucuna bir gül koydum. Solanları ondan sakladım.”',
      say('mirel', 'Bahçeyi onun için dondurmuş. Güller bitmesin diye.')),
    clockEnd: memory('clock', 'selin', 'clockLord', '“Saatçiye yalvardım: bu gece on ikiyi vurma. Vurmadı.”',
      say('selin', 'O gece hiç bitmedi. Hepimiz hâlâ içindeyiz.')),
    stormEnd: memory('storm', 'urga', 'stormLord', '“Hekimler gitti, rahipler gitti. Göğe bağırdım. Gök bana ateş verdi.”',
      say('urga', 'İlk ateş. Külün başladığı yer.')),
    hydraEnd: memory('sunken', 'nox', 'hydra', '“Kuyuya üç kez seslendim: bitmesin, bitmesin, bitmesin. Üçünde de kendi sesim döndü.”',
      say('nox', 'Kuyular öyle yapar. Dibinde kimse yoktur.')),
    mirrorEnd: memory('mirror', 'vesper', 'mirrorQueen', '“Ateşin başında ben yaşlandım. Kızım ise büyümedi.”',
      say('vesper', 'Ölmemiş. Yaşamamış da.')),
    batEnd: memory('blood', 'liora', 'batLord', '“Ateş sönmesin diye kapıya gelen herkesten bir ömür istedim. Verdiler.”',
      say('liora', 'Vermediler. O aldı.')),
    sunEnd: memory('sun', 'zahir', 'scorpKing', '“Yemin ettim: güneş batmayacak, kimse ölmeyecek. Halkım uyumak için yalvardı.”',
      say('zahir', 'Ve o hiç duymadı.')),
    mimicEnd: memory('vault', 'naela', 'mimicKing', '“Son rehinim adımdı. Kızım onu ateşe attı.”',
      say('naela', 'Kasa boş. Adı burada değil.'), say('hero', 'Yakan biliyordur. Maren’e soralım.')),

    ashIntro: { theme: 'throne', actors: { hero: on(0.14), maren: on(0.31), ashKing: { x: 0.76, flip: true } }, steps: [
      say('maren', 'Baba. Ben geldim.'),
      act('flash'), act('rise', 'ashKing', { sec: 2 }),
      say('ashKing', 'Maren. Üşüyor musun? Ateşi harlayayım.'),
      say('maren', 'Ateş yanıyor baba. Üç yüz yıldır yanıyor.'),
      say('ashKing', '{hero}. Kolundaki külü görüyorum. Sen de birilerini kaybetmek istemiyorsun.'),
      say('ashKing', 'Tacı al. Hiçbiri yaşlanmaz, hiçbiri ölmez. Hepsi hep yanında kalır.'),
      act('emote', 'hero', { is: '...' }),
      say('hero', 'Onları kaybetmek istemiyorum. Bu yüzden onları hapsetmeyeceğim.'),
      act('shake'), say('ashKing', 'O hâlde ateş hepinizi tutsun.')] },
    ashEnding: { theme: 'throne', reel: 'end', music: 'title', actors: { hero: on(0.16), bram: on(0.29), maren: on(0.42), ashKing: on(0.77, true), aldren: { x: 0.72, flip: true } }, steps: [
      act('strike', 'hero', { to: 'ashKing' }), act('pose', 'ashKing', { is: 'hurt' }),
      say('ashKing', 'Ben bitmem. Adı olmayan bitmez.'),
      say('maren', 'Adın var. Onu ben yaktım. Herkes o adla sana yalvarıyordu.'),
      act('walk', 'maren', { x: 0.56 }),
      say('maren', 'Aldren. Baba. Elimi tut.'),
      act('flash'), act('fall', 'ashKing', { sec: 2.2 }), act('rise', 'aldren'),
      say('aldren', 'Elin küçücükmüş. Unutmuşum.'),
      say('maren', 'Ben de sesini unutmuştum.'),
      say('aldren', 'Sana bir masal daha anlatsam?'),
      act('emote', 'maren', { is: 'heart' }),
      say('maren', 'Yolda anlatırsın.'),
      act('fall', 'aldren', { sec: 2.6, with: 'maren', soft: true }),
      say('hero', 'Kolumdaki kül düştü.'),
      say('bram', 'Benim gözüme yine kül kaçtı.')] },
  });
})();
