// Yol üstündeki ara sahneler: kamp geceleri ve Külden Kız. Büyük sırlar burada açılır: kapıyı kim kırdı, kül neden {hero}'ya yapışmıyor.
(function () {
  const D = globalThis.G.data, { say, act, on, late, beaten, duel } = D.storyKit;
  Object.assign(D.scenes, {
    // 5. bölüm: ilk görünüş
    girlSeen: { theme: 'ash', actors: { hero: on(0.18), bram: on(0.34), ilyra: on(0.48), ashGirl: late(0.8) }, steps: [
      say('bram', 'Çukur temiz. Artık dönüp bakmadan yürüyebiliriz.'),
      act('rise', 'ashGirl'), act('emote', 'bram', { is: '!' }),
      say('bram', 'Orada bir kız var. Çıplak ayakla, külün ortasında.'),
      say('ilyra', 'Bastığı yerde iz kalmıyor.'),
      say('ashGirl', 'Kapıyı ben açtım. Geldin.'),
      act('fall', 'ashGirl', { soft: true }),
      say('hero', 'Kapıyı içeriden kıran oymuş.'),
      say('ilyra', 'Ama hangimizi bekliyordu?')] },
    broodEnd: { theme: 'forest', actors: { ...duel('ilyra', 'broodQueen'), broodQueen: on(0.76, true) }, steps: [
      ...beaten('broodQueen', [say('ilyra', 'Ağın ortasında bir taç. Onu yumurtası sanmış.')]),
      say('hero', 'İçinden kül çıktı. Rüzgâr doğudan esiyor.'),
      say('ilyra', 'Kül ise doğuya gidiyor. Rüzgâra karşı.')] },
    bogEnd: { theme: 'swamp', actors: { ...duel('bram', 'bogMother'), bogMother: on(0.76, true), ashGirl: late(0.8) }, steps: [
      ...beaten('bogMother', [say('bram', 'Çizmemi buldum mu? Hayır. Yine bir taç.')]),
      act('rise', 'ashGirl'),
      say('ashGirl', 'Birini daha kırdın.'),
      say('hero', 'Kırmayalım mı?'),
      say('ashGirl', 'Kır. Ama kaç tane kırdığını unutma.'),
      act('fall', 'ashGirl', { soft: true }),
      act('emote', 'bram', { is: 'sweat' }),
      say('bram', 'Benim çocukluğumda topaç çevirirdik.')] },
    // 45. bölüm: kamp, kahramanın geçmişi
    campStories: { theme: 'desert', music: 'camp', fire: 0.5, actors: { hero: on(0.22), bram: on(0.37), edda: on(0.63, true), vesper: on(0.78, true) }, steps: [
      act('dark', null, { v: 0.5 }),
      say('edda', 'Uyku gelmiyor. Herkes bir şey anlatsın.'),
      say('bram', 'Dört kardeşim vardı. En küçüğü kapıyı hep açık unuturdu. Ben kapatırdım.'),
      say('vesper', 'Ben üç yüz yıl emir dinledim. Anlatacak şeyim yok.'),
      say('edda', 'Ya sen {hero}? Hepimiz griye döndük. Sende tek kül yok.'),
      act('emote', 'hero', { is: '...' }),
      say('hero', 'Beni bir kül tarlasında bulmuşlar. Çevrem bembeyaz külmüş, üstüm tertemiz.'),
      say('vesper', 'Kül boşuna uzak durmaz. Nedenini öğreneceğiz.'),
      say('bram', 'Sabah öğreniriz. Uyuyun, nöbet benim.')] },
    // 75. bölüm: gece ziyareti
    nightVisit: { theme: 'volcano', music: 'camp', fire: 0.52, actors: { hero: on(0.36), ashGirl: late(0.7) }, steps: [
      act('dark', null, { v: 0.55 }),
      say(null, 'Ekip uyuyor. Ateşin öbür yanına biri oturuyor.'),
      act('rise', 'ashGirl'),
      say('ashGirl', 'Taç kırılınca bir ses duyuyorum. Her seferinde biraz daha yakın.'),
      say('hero', 'Kimin sesi?'),
      say('ashGirl', 'Bana masal anlatanın.'),
      say('hero', 'Korkuyor musun?'),
      act('emote', 'ashGirl', { is: '...' }),
      say('ashGirl', 'Özledim. İkisi birbirine benziyor.'),
      act('fall', 'ashGirl', { soft: true })] },
    // 95. bölüm: Azhkar'dan önceki gece
    eveForge: { theme: 'forge', actors: { hero: on(0.14), bram: on(0.3), karduk: on(0.48), edda: on(0.66, true), ira: on(0.83, true) }, steps: [
      say('bram', 'Yarın bitince ne yapacaksınız?'),
      say('karduk', 'Kömür taşımayacağım.'),
      say('edda', 'Bir hafta kimseye sargı sarmayacağım.'),
      say('bram', 'Ben kapıma döneceğim. Önce bir kapı bulmam gerek.'),
      say('ira', 'Ben Azhkar’a bir soru soracağım. Tacı başıma uzattığında içinden biri konuştu.'),
      act('emote', 'hero', { is: '!' }),
      say('hero', 'Ne dedi?'),
      say('ira', '“Kızım nerede?”'),
      act('shake')] },
    // 115. bölüm
    roseGirl: { theme: 'garden', actors: { hero: on(0.2), mirel: on(0.38), ashGirl: late(0.76) }, steps: [
      act('rise', 'ashGirl'),
      say('mirel', 'Yine o kız. Güllerin arasında, hiçbirine dokunmuyor.'),
      say('ashGirl', 'Dokunursam solarlar. Babam solanları benden saklardı.'),
      say('hero', 'Baban kim?'),
      act('emote', 'ashGirl', { is: '...' }),
      act('fall', 'ashGirl', { soft: true }),
      say('mirel', 'Bence cevabı biliyoruz.')] },
    // 135. bölüm: adını söyler, yola katılır
    marenName: { theme: 'storm', actors: { hero: on(0.2), urga: on(0.38), ashGirl: late(0.74) }, steps: [
      act('rise', 'ashGirl'),
      say('urga', 'Bu kez kaçmıyor.'),
      say('ashGirl', 'Kaçmaktan yoruldum. Rüzgâr dağıtıyor, sonra yine toplanıyorum. Üç yüz yıldır.'),
      act('name', 'ashGirl', { as: 'maren' }),
      say('ashGirl', 'Adım Maren.'),
      say('hero', 'Bizimle yürü Maren. Ateşin başında yer var.'),
      say('ashGirl', 'Ateş istemem. Ama yanınızda yürürüm.'),
      act('emote', 'ashGirl', { is: 'heart' })] },
    // 155. bölüm: kimin kızı olduğu
    mirrorGirl: { theme: 'mirror', actors: { hero: on(0.2), vesper: on(0.38), maren: on(0.74, true) }, steps: [
      say('vesper', 'Aynaya bakın. Maren orada külden değil.'),
      act('emote', 'maren', { is: '!' }),
      say('maren', 'Sarı bir elbisem varmış. Unutmuşum.'),
      say('vesper', 'Sen İlk Kral’ın kızısın. Bütün bu ateş senin için yakıldı.'),
      say('maren', 'Ben ateş istemedim. Elimi tutmasını istedim.')] },
    // 175. bölüm: kapı ve kül
    gateWhy: { theme: 'sun', actors: { hero: on(0.2), bram: on(0.4), maren: on(0.74, true) }, steps: [
      say('bram', 'Maren, kapımı neden kırdın? Kızgın değilim. Merak ediyorum.'),
      say('maren', 'Birini arıyordum. Külün yapışmadığı birini.'),
      say('maren', 'Kül, bitmesini istemediğin şeye yapışır. Krallara, ordulara, bana.'),
      say('maren', '{hero} hiçbir şeyi zorla tutmuyordu. Babamın karşısında yalnızca öyle biri durabilir.'),
      act('emote', 'hero', { is: '...' }),
      say('bram', 'Kapı için özür dilersen kabul ederim.'),
      say('maren', 'Özür dilerim Bram.'),
      act('emote', 'bram', { is: 'heart' })] },
    // 195. bölüm: son gece
    lastCamp: { theme: 'throne', music: 'camp', fire: 0.5, actors: { hero: on(0.22), bram: on(0.36), edda: on(0.64, true), maren: on(0.79, true) }, steps: [
      act('dark', null, { v: 0.45 }),
      say('edda', '{hero}, kolunda kül var.'),
      act('emote', 'hero', { is: '!' }),
      say('bram', 'Silkele, gitsin.'),
      say('hero', 'Gitmiyor.'),
      say('maren', 'Demek artık bitmesini istemediğin bir şey var.'),
      say('hero', 'Var. Bu ateşin başındakiler.'),
      say('maren', 'Babam da böyle başladı.'),
      say('maren', 'Yarın ona adını söyleyeceğim. Adını duyunca bitecek. Ben de.'),
      say('edda', 'Başka bir yolu olmalı.'),
      say('maren', 'Üç yüz yıl aradım. Şimdi üzülmeyin, ateş güzel yanıyor.')] },
  });
})();
