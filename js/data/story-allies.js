// Yeni ırk ve sınıflardan yoldaşların katılma sahneleri. Bağlantıları stages.js'te.
(function () {
  const D = globalThis.G.data, { say, act, meet, on, late } = D.storyKit;
  const scene = (theme, ally, who, ...steps) => ({ theme, actors: meet(ally, who), steps: [...steps, act('join', who)] });
  Object.assign(D.scenes, {
    borraJoins: scene('ice', 'gorrak', 'borra',
      say('gorrak', 'Kurt izi. Ama bu kurdun çizmesi var.'), act('enter', 'borra'), say('borra', 'Vurduğunuz sürü benimdi. Kül yiyeli beri beni tanımıyorlardı.'), act('emote', 'gorrak', { is: 'sweat' }),
      say('borra', 'Özür dileme. Yapamadığımı yaptınız.'), say('hero', 'Sürüsüz kurt nereye gider?'), say('borra', 'Yeni bir sürünün önüne. Mızrağım uzundur, arkanızdan da yeter.')),
    pipaJoins: scene('fungal', 'sigrun', 'pipa',
      say('sigrun', 'Durun. Mantarlar uyuyor. Biri onlara ninni söylüyor.'), act('enter', 'pipa'), say('pipa', 'Üç gündür söylüyorum. Sustuğum an uyanıyorlar. Sesim bitti bitecek!'),
      say('hero', 'Bitti. Şapka Meclisi dağıldı.'), act('emote', 'pipa', { is: 'heart' }), say('pipa', 'O hâlde şarkı değiştiriyorum. Yürüyüş marşı bilen var mı?'), say('sigrun', 'Bu yol artık daha uzun sürecek.')),
    azraJoins: scene('void', 'vesper', 'azra',
      say('vesper', 'Bu şehir üç yüz yıldır boş. O hâlde şu feneri kim yaktı?'), act('enter', 'azra'), say('azra', 'Ejderler yıldız sayar. Ben saymayı bitirince şehir düştü.'), act('emote', 'vesper', { is: '?' }),
      say('azra', 'Eksik bir yıldız vardı. Şimdi görüyorum: bir taca hapsedilmiş.'), say('hero', 'Taçları kırıyoruz.'), say('azra', 'Biliyorum. Ruhlarım sizi izliyordu. Bir tanesi önden gelir.')),
    tilyaJoins: scene('garden', 'ilyra', 'tilya',
      say('ilyra', 'Bu ok bana gelmedi. Yanımdaki dikene geldi.'), act('enter', 'tilya'), say('tilya', 'Dikenin sana geliyordu. Bir teşekkür yeter, iki de olur.'), act('emote', 'ilyra', { is: '...' }),
      say('tilya', 'Biz periler çiçek açtırırız. Ama burada hiçbir şey solmuyor, bize iş kalmadı.'), say('hero', 'Gül Ana tahtından inerse bahçe yeniden solar.'), say('tilya', 'Hayatımda duyduğum en güzel kötü haber. Geliyorum!')),
    korvanJoins: scene('storm', 'karduk', 'korvan',
      act('shake'), say('karduk', 'Kalkanıma yıldırım düştü. Düşen yıldırım konuşuyor.'), act('enter', 'korvan'), say('korvan', 'Adaları tutan zincirin bekçisiyim. Yüz yıldır kimse nöbeti devralmadı.'),
      say('karduk', 'Ben de bir kapıda böyle bekledim. Kimse gelmiyor, dostum.'), act('emote', 'korvan', { is: '...' }), say('korvan', 'O hâlde zinciri bırakıp onu bağlayana gideyim. Kalkanım sizin.')),
    ulfaJoins: scene('mirror', 'borra', 'ulfa',
      say('borra', 'Bu ulumayı biliyorum. Annem öğretmişti.'), act('enter', 'ulfa'), say('ulfa', 'Bana da. Aynadaki sürüyü takip ettim, hiçbiri kokmuyordu.'), act('emote', 'borra', { is: '!' }), say('borra', 'Ulfa? Seni kar altında bıraktık sandım.'),
      act('walk', 'ulfa', { x: 0.52 }), say('ulfa', 'Kar altındaydım. Ruhlar kazdı, ben çıktım. Bir de senin inadın çağırdı.'), say('hero', 'Sürü iki kişi oldu.'), say('borra', 'Hayır. Hepimiz olduk.')),
    cemreJoins: scene('sun', 'liora', 'cemre',
      say('liora', 'Mızrağını indir Cemre. Beni tanıyorsun.'), act('enter', 'cemre'), say('cemre', 'Tanıyorum. Kapıyı sana açık bırakan bendim.'), act('emote', 'liora', { is: '!' }),
      say('cemre', 'O geceden beri gözümü kapatmadım. Uykusuzluktan değil. Doğru muydu diye.'), say('liora', 'Doğruydu.'), say('cemre', 'O hâlde son basamağı birlikte çıkarız. Altın İğne benim de kralımdı.')),
  });
  // Varışlarda yeni yoldaşlar da söz alır
  const join = (id, who, x, ...steps) => { const s = D.scenes[id]; s.actors[who] = on(x); s.steps.push(...steps); };
  join('arrive6', 'borra', 0.88, say('borra', 'Burnum hiçbir şey seçemiyor. Her yer aynı kokuyor: tatlı ve çürük.'));
  join('arrive10', 'azra', 0.88, say('azra', 'Dokuz hatıra, dokuz yıldız. Gökte yerleri hâlâ boş.'));
  join('arrive12', 'pipa', 0.88, say('pipa', 'Saat ritmi kaçırdı. Bunu bir tek ben mi duydum?'));
  join('arrive16', 'ulfa', 0.88, say('ulfa', 'Ay kırmızı. Bu gece kurtların sözüne güvenmeyin. Benimkine bile.'));
  join('arrive19', 'korvan', 0.9, say('korvan', 'Son kapı. Bu sefer nöbeti birlikte tutarız.'));
  D.scenes.arrive19.actors.maren = late(0.62);
})();
