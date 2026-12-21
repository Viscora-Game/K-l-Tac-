// Hikâye sahnelerinin devamı: yeni yol arkadaşları ve ikinci yüz bölümün boss girişleri. Olay örgüsü ileride netleşecek, metinler kısa tutuldu.
(function () {
  const D = globalThis.G.data, { say, act, duel } = D.storyKit;
  const meet = (ally, who) => ({ hero: { x: 0.18, on: true }, [ally]: { x: 0.36, on: true }, [who]: { x: 0.78, flip: true, from: 'right' } });
  const intro = (theme, ally, foe, before, after, kind = 'shake') => ({ theme, actors: duel(ally, foe), steps: [say(ally, before), act(kind), act('enter', foe), say(...after)] });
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
    ashIntro: { theme: 'throne', actors: duel('ira', 'ashKing'), steps: [
      say('ira', 'Morvath’tan önce de biri vardı. Adını yaktılar.'), act('flash'), act('enter', 'ashKing'),
      say('ashKing', 'Taç benim külümden dövüldü. Hepsi benim külümden.'), say('hero', 'O hâlde rüzgâr da bizden olsun.')] },
    ashEnding: { theme: 'throne', actors: { hero: { x: 0.2, on: true }, bram: { x: 0.38, on: true }, ira: { x: 0.74, flip: true, on: true } }, steps: [
      act('shake'), act('flash'), say('ira', 'Taht boş. İlk kez kimse oturmak istemiyor.'), say('bram', 'Ben biraz otursam? Ayaklarım için.'),
      say('hero', 'Otur Bram. Sonra yola devam.'), say(null, 'Küller soğudu. Ufukta henüz adı konmamış bir duman var.')] },
  });
})();
