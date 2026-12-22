// Yeni bölgelere varış sahneleri: arrive1 … arrive19. Bölgenin ilk bölümünden önce oynar (bağlantısı stages.js'te).
(function () {
  const D = globalThis.G.data, { say, act, arrive, late } = D.storyKit, list = [
    arrive(1, ['ilyra', 'edda'], say('ilyra', 'Burası evimdi. Kuşlar bile göçmüş.'), say('edda', 'Ağaçlar hasta. Kül köklerine kadar inmiş.'), say('hero', 'Külün geldiği yeri bulursak durdururuz.')),
    arrive(2, ['bram', 'naela'], say('bram', 'Müritlerin izi suya giriyor, ama çıkmıyor.'), say('naela', 'Suyun altından yürüyorlar.'), say('bram', 'Nefes almadan mı?'), say('naela', 'Artık almıyorlar.')),
    arrive(3, ['bram', 'gorrak'], say('gorrak', 'Klanım bu basamaklardan indi. Kimse çıkmadı.'), say('bram', 'Kardeşlerim de. Zırhlarını o sabah ben cilalamıştım.'), say('hero', 'O hâlde onları almaya iniyoruz.')),
    arrive(4, ['bram', 'vesper'], say('vesper', 'Azhkar on krala on taç dövdü. Dördünü kırdınız.'), act('emote', 'bram', { is: '...' }), say('bram', 'Altı kaldı. Parmaklarımla saydım.'), say('vesper', 'Hepsi kırılmadan ocağının kapısı açılmaz.')),
    arrive(5, ['zahir', 'edda'], say('edda', 'Kar gri yağıyor. Kül buraya da gelmiş.'), say('zahir', 'Şuna bakın. {hero} yürüdükçe kül kenara çekiliyor.'), say('hero', 'Rüzgârdandır.'), act('emote', 'zahir', { is: '?' }), say('zahir', 'Rüzgâr yok ki.')),
    arrive(6, ['gorrak', 'sigrun'], say('sigrun', 'Buzun altı mantar. Dağın midesi burası.'), say('gorrak', 'Midede ne işimiz var?'), say('sigrun', 'Erimiş taç altını buraya sızmış. Onu yiyen hiçbir şey büyümeyi bırakamamış.')),
    arrive(7, ['gorrak', 'mirel'], say('mirel', 'Hava yanıyor. Şapkam kıvrıldı.'), say('gorrak', 'Klanımın esirlerini bu dağa götürdüler. O günden beri duman kesilmedi.'), say('hero', 'Demek ocak yakın.')),
    arrive(8, ['karduk', 'vesper'], say('karduk', 'Azhkar taç döverken gökten bir şehir düştü. Başını bile kaldırmadı.'), say('vesper', 'Kralı sonu istemedi. Şehri de yere inmeyi unuttu.'), say('hero', 'Yukarı bakmadan yürüyün.')),
    arrive(9, ['ira', 'karduk'], say('ira', 'Demir Kapı. Son gördüğümde kaçıyordum.'), say('karduk', 'İçeride üç şey hiç uyumaz: çekiç, körük ve Azhkar.'), say('hero', 'Bu gece üçü de uyuyacak.')),
    arrive(10, ['bram', 'vesper'], say('vesper', 'İlk Kral’ın adını yakmışlar. Adı olmayanın sonu da olmaz.'), act('emote', 'bram', { is: '?' }), say('bram', 'Kılıçla ad nasıl bulunur?'), say('vesper', 'Unutmak için hatıralarını rehin bırakmış. Dokuz efendi, dokuz hatıra. Hepsi bu denizin ötesinde.')),
    arrive(11, ['torgrim', 'mirel'], say('torgrim', 'Toprak! Sonunda.'), say('mirel', 'Güllerin hepsi aynı yaşta. Hiçbiri solmamış.'), say('torgrim', 'Ne güzel işte.'), say('mirel', 'Solmayan çiçek tohum vermez. Burada üç yüz yıldır hiçbir şey doğmadı.')),
    arrive(12, ['naela', 'bram'], say('naela', 'Bu kapıdan üçüncü kez giriyoruz.'), say('bram', 'İlk kez geldik.'), act('emote', 'naela', { is: 'sweat' }), say('naela', 'Öyleyse yerdeki izler neden bizim?')),
    arrive(13, ['urga', 'selin'], say('selin', 'Saat ilerliyor. Ne güzel, üşümeyi özlemişim.'), say('urga', 'Adaları zincirle bağlamışlar. Zinciri kim tutuyor?'), say('selin', 'Gitmelerini istemeyen biri.')),
    arrive(14, ['sigrun', 'ira'], say('ira', 'Suyun dibinde sokak lambaları yanıyor.'), say('sigrun', 'Halk dua etmiş: ölüm bizi burada bulamasın.'), say('ira', 'Bulamamış. Onlar da çıkamamış.')),
    arrive(15, ['nox', 'vesper'], say('nox', 'Burada üç kişiyim. İkisini tanımıyorum.'), say('vesper', 'Aynaya soru sorma. Cevabı senin sesinle verir.'), say('hero', 'Yansımanıza değil, önünüze bakın.')),
    arrive(16, ['zahir', 'edda'], say('zahir', 'Kapıda bir davetiye var. Hepimizin adı yazılı.'), say('edda', 'Mürekkep hâlâ ıslak. Mürekkepse tabii.'), act('emote', 'zahir', { is: 'sweat' }), say('zahir', 'Ben dışarıda bekleyebilirim.')),
    arrive(17, ['karduk', 'liora'], say('liora', 'Burada gece olmuyor. Üç yüz yıldır kimse uyumamış.'), say('karduk', 'Uykusuz muhafız kolay yenilir.'), say('liora', 'Uykusuz muhafız durmayı bilmez.')),
    arrive(18, ['bram', 'naela'], say('naela', 'Dokuzuncu hatıra bu kapının arkasında.'), say('bram', 'Bu kadar altın dururken kim hatıra saklar?'), say('naela', 'Altını yeten herkes.')),
    arrive(19, ['ira', 'maren'], say('ira', 'Bu salonu üç yüz yıl boyunca rüyamda gördüm.'), act('rise', 'maren'), say('maren', 'Ben burada büyüdüm. Üçüncü basamak gıcırdar.'), say('hero', 'Hazır mısın Maren?'), say('maren', 'Hayır. Ama yürüyelim.')),
  ];
  list[18].actors.maren = late(0.7); // külden doğar, baştan sahnede değildir
  list.forEach((s, i) => { D.scenes['arrive' + (i + 1)] = s; });
})();
