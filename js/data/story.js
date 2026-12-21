// Hikâye sahneleri. Adımlar: say(kim, söz) | enter | exit | shake | flash | emote | join
// Aktörler: hero = oyuncunun karakteri, diğerleri D.recruits ya da D.enemies anahtarı. {hero} isimle değişir.
(function () {
  const D = globalThis.G.data;
  D.title = 'Crown of Ash'; // oyunun adı: logo, sekme başlığı ve menüler buradan okur
  const say = (who, text) => ({ do: 'say', who, text });
  const act = (kind, who, extra) => ({ do: kind, who, ...extra });
  const duel = (ally, foe) => ({ hero: { x: 0.16, on: true }, [ally]: { x: 0.33, on: true }, [foe]: { x: 0.76, flip: true, from: 'right', on: foe === 'crownSmith' } });
  D.storyKit = { say, act, duel };
  D.scenes = {
    prologue: { theme: 'ash', actors: { hero: { x: 0.24, on: true }, bram: { x: 0.74, flip: true, from: 'right' } }, steps: [
      say(null, 'Kemik Kral Morvath üç yüz kıştır tahtında uyuyordu. Bu gece Kül Geçidi’nden yine duman yükseliyor.'),
      say('hero', 'Kapı kırılmış. İçeriden kırılmış.'),
      act('enter', 'bram'),
      say('bram', 'Dur bakalım yolcu! Bu kapının nöbetçisi benim.'),
      say('hero', 'Kapı yok ki.'),
      say('bram', '...Nöbetim biraz zorlaştı, doğru.'),
      say('bram', 'Kardeşlerim aşağıda kaldı. Sen {hero} isen adını duydum. Kalkanım önde, sen yanımda. Olur mu?'),
      say('hero', 'Yol uzun. O hâlde şimdiden yürüyelim.'),
      act('join', 'bram'),
    ] },
    ilyraJoins: { theme: 'ash', actors: { hero: { x: 0.18, on: true }, bram: { x: 0.36, on: true }, ilyra: { x: 0.78, flip: true, from: 'right' } }, steps: [
      say('bram', 'Son goblini kim vurdu? Sırtında ok var.'),
      act('enter', 'ilyra'),
      say('ilyra', 'Ben. Üç gündür bu sürünün izindeyim. Ormanımı yaktılar.'),
      say('hero', 'Ateşi yakan onlar değil. Emri veren aşağıda.'),
      say('ilyra', 'O hâlde oklarım da aşağıya iner. Ama önde duran siz olun.'),
      say('bram', 'Elfler. Hep arkadan konuşurlar.'),
      act('join', 'ilyra'),
    ] },
    ogreIntro: { theme: 'ash', actors: { hero: { x: 0.18, on: true }, bram: { x: 0.36, on: true }, ogre: { x: 0.78, flip: true, from: 'right' } }, steps: [
      act('shake'),
      say('bram', 'Yer mi sallandı, yoksa karnım mı guruldadı?'),
      act('enter', 'ogre'),
      act('shake'),
      say('ogre', 'KÜÇÜK ETLER. KAPI KAPALI.'),
      say('hero', 'Bugün kapılarla şansımız yok. Dizilin!'),
    ] },
    eddaJoins: { theme: 'ash', actors: { hero: { x: 0.2, on: true }, ilyra: { x: 0.38, on: true }, edda: { x: 0.78, flip: true, from: 'right' } }, steps: [
      say('ilyra', 'Ogrenin arkasında bir kafes var. İçinde biri nefes alıyor.'),
      act('enter', 'edda'),
      say('edda', 'Adım Edda. Şifacıyım. Müritler, ölülerini uyandırmam için beni aldı.'),
      say('hero', 'Uyandırdın mı?'),
      say('edda', 'Hayır. Bu yüzden kafesteydim.'),
      say('edda', 'Aşağıda yaralanacaksınız. Bırakın da işimi yapayım.'),
      act('join', 'edda'),
    ] },
    gorrakJoins: { theme: 'swamp', actors: { hero: { x: 0.18, on: true }, edda: { x: 0.36, on: true }, gorrak: { x: 0.78, flip: true, from: 'right' } }, steps: [
      act('enter', 'gorrak'),
      say('edda', 'Dikkat, arkamızda bir ork var!'),
      say('gorrak', 'Arkanızda değilim. Önünüzdeyim. Siz ters bakıyorsunuz.'),
      say('hero', 'Müritlerle misin?'),
      say('gorrak', 'Klanımın kemikleri o tahtta yürüyor. Onları yatırmaya geldim.'),
      say('hero', 'O zaman aynı yolu yürüyoruz.'),
      act('join', 'gorrak'),
    ] },
    bossIntro: { theme: 'crypt', actors: { hero: { x: 0.2, on: true }, bram: { x: 0.38, on: true }, boneKing: { x: 0.76, flip: true, on: true } }, steps: [
      say('boneKing', 'Üç yüz kış. Ve beni uyandıran, bir avuç sıcak nefes.'),
      say('hero', 'Tacını bırak Morvath. Krallığın bitti.'),
      say('boneKing', 'Krallıklar biter. Ordular bitmez.'),
      act('flash'), act('shake'),
      say('bram', 'Kardeşlerimin zırhı... onları sen giydirmişsin.'),
      say('hero', 'Ön safı koruyun. Bu gece son nöbet.'),
    ] },
    vesperJoins: { theme: 'crypt', actors: { hero: { x: 0.18, on: true }, bram: { x: 0.36, on: true }, vesper: { x: 0.76, flip: true, from: 'right' } }, steps: [
      act('shake'),
      say('hero', 'Taç söndü. Duman çekiliyor.'),
      act('flash'),
      act('enter', 'vesper'),
      say('bram', 'Biri daha kalktı! Kalkanlar!'),
      say('vesper', 'Sakin ol cüce. Yüzyıllardır ilk kez kendi irademle ayaktayım.'),
      say('vesper', 'Adım Vesper. Kralın büyücüsüydüm. Zincirim onunla birlikte kırıldı.'),
      say('hero', 'Özgürsün. Nereye gideceksin?'),
      say('vesper', 'Morvath tacı kendi dövmedi. Onu dövenin adını biliyorum.'),
      act('join', 'vesper'),
      say(null, 'Kripta sustu. Yol ise daha yeni başlıyor.'),
    ] },
    // İkinci yarının yol arkadaşları
    zahirJoins: { theme: 'desert', actors: { hero: { x: 0.18, on: true }, vesper: { x: 0.36, on: true }, zahir: { x: 0.78, flip: true, from: 'right' } }, steps: [
      say('vesper', 'Kumun altında biri var. Nefes alıyor, hem de sinirli sinirli.'),
      act('enter', 'zahir'),
      say('zahir', 'Zahir. Kervan kılavuzuyum. Kervanım iki gün önce o hükümdarın avucundaydı.'),
      say('hero', 'Hükümdar düştü. Artık serbestsin.'),
      say('zahir', 'Buzul geçidinin yolunu bir tek ben bilirim. Ücretim basit: beni o çöle geri götürmeyin.'),
      act('join', 'zahir'),
    ] },
    sigrunJoins: { theme: 'ice', actors: { hero: { x: 0.18, on: true }, bram: { x: 0.36, on: true }, sigrun: { x: 0.78, flip: true, from: 'right' } }, steps: [
      say('bram', 'Buzun içinde cüce zırhı var. Bu işareti tanıyorum.'),
      act('flash'), act('enter', 'sigrun'),
      say('sigrun', 'Dağ rahibesi Sigrun. Ejderi uyutmak için ilahi söylüyordum. Kaç kış oldu?'),
      say('bram', 'Üç yüz.'),
      say('sigrun', 'Demek nakaratı fazla uzattım.'),
      say('hero', 'Soluğun bize lazım. Aşağısı daha sıcak.'),
      act('join', 'sigrun'),
    ] },
    mirelJoins: { theme: 'fungal', actors: { hero: { x: 0.18, on: true }, gorrak: { x: 0.36, on: true }, mirel: { x: 0.78, flip: true, from: 'right' } }, steps: [
      say('gorrak', 'Şu mantar yürüyor. Vurayım mı?'),
      act('enter', 'mirel'),
      say('mirel', 'O benim şapkam. Vurma lütfen, daha yeni alıştı bana.'),
      say('mirel', 'Mirel. Sporları incelerim. Hepsinin kökü aynı yere iniyor: erimiş taç altınına.'),
      say('hero', 'Azhkar’ın ocağına.'),
      say('mirel', 'Kökü kurutmadan mağara iyileşmez. Yanınızda yer var mı?'),
      act('join', 'mirel'),
    ] },
    kardukJoins: { theme: 'volcano', actors: { hero: { x: 0.18, on: true }, gorrak: { x: 0.36, on: true }, karduk: { x: 0.78, flip: true, from: 'right' } }, steps: [
      act('shake'), act('enter', 'karduk'),
      say('gorrak', 'Karduk. Seni ölü sanıyorduk.'),
      say('karduk', 'Azhkar’ın ocağını ben besledim. On yıl kömür taşıdım, klan yaşasın diye.'),
      say('gorrak', 'Klan yaşadı. Sana kızgın yaşadı.'),
      say('karduk', 'O zaman kalkanımla ödeyeyim. Ocağın kapısını içeriden bilirim.'),
      act('join', 'karduk'),
    ] },
    iraJoins: { theme: 'void', actors: { hero: { x: 0.18, on: true }, vesper: { x: 0.36, on: true }, ira: { x: 0.78, flip: true, from: 'right' } }, steps: [
      act('flash'), act('enter', 'ira'),
      say('vesper', 'Ira. Kralın son kılıcı. Boşluğa atıldığını kendi gözümle gördüm.'),
      say('ira', 'Atılmadım, atladım. Taç başıma uzatılınca başka çıkış yoktu.'),
      say('hero', 'Demek tacı geri çeviren biri varmış.'),
      say('ira', 'Bir kişi yetmedi. Bakalım hepimiz yetecek miyiz.'),
      act('join', 'ira'),
    ] },
    // Biyom boss'larının kısa girişleri
    broodIntro: { theme: 'forest', actors: duel('ilyra', 'broodQueen'), steps: [
      say('ilyra', 'Bu ağaçları tanırım. Bu ipleri tanımıyorum.'),
      act('shake'), act('enter', 'broodQueen'),
      say('hero', 'İplerin sahibi de bizi tanımıyor. Tanışalım.'),
    ] },
    bogIntro: { theme: 'swamp', actors: duel('bram', 'bogMother'), steps: [
      say('bram', 'Çizmem gitti. Bataklık çizmemi yedi.'),
      act('enter', 'bogMother'), act('shake'),
      say('bram', 'Çizmemi yiyen bu. Geri istemiyorum.'),
      say('hero', 'Yakından vurun, dibe çekilmeyin!'),
    ] },
    sandIntro: { theme: 'desert', actors: duel('vesper', 'sandLord'), steps: [
      say('vesper', 'Bu hükümdarın tacını da aynı el dövdü. Bak, o da uyuyamıyor.'),
      act('shake'), act('enter', 'sandLord'),
      say('sandLord', 'TAÇ... AĞIR...'),
      say('hero', 'O hâlde indirelim.'),
    ] },
    frostIntro: { theme: 'ice', actors: duel('edda', 'frostWyrm'), steps: [
      say('edda', 'Parmaklarınızı oynatın. Oynatamayan bana söylesin.'),
      act('flash'), act('enter', 'frostWyrm'),
      say('edda', 'Bunu iyileştiremem. Kaçınmanız gerekiyor.'),
    ] },
    sporeIntro: { theme: 'fungal', actors: duel('gorrak', 'sporeKing'), steps: [
      say('gorrak', 'Mantar yenir.'),
      act('enter', 'sporeKing'), act('shake'),
      say('gorrak', 'Bu mantar da öyle düşünüyor.'),
    ] },
    fireIntro: { theme: 'volcano', actors: duel('bram', 'fireWyrm'), steps: [
      say('bram', 'Cüceler böyle bir ocağa bin altın verirdi.'),
      act('flash'), act('enter', 'fireWyrm'),
      say('hero', 'Ocağın sahibi satmıyor.'),
    ] },
    voidIntro: { theme: 'void', actors: duel('vesper', 'voidLord'), steps: [
      say('vesper', 'Uzun bakma. O da bakmayı öğreniyor.'),
      act('enter', 'voidLord'), act('flash'),
      say('hero', 'Öyleyse ona son bir şey gösterelim.'),
    ] },
    smithIntro: { theme: 'forge', actors: duel('vesper', 'crownSmith'), steps: [
      say('crownSmith', 'Her kral bana geldi. Hepsi aynı şeyi istedi: bitmesin.'),
      say('vesper', 'Bitmeyen şeyin adı krallık değil Azhkar. Zincir.'),
      act('shake'),
      say('crownSmith', 'Sıradaki taç hazır. Başın yeterince büyük mü {hero}?'),
      say('hero', 'Ocağı söndürün. Hepsini.'),
    ] },
    ending: { theme: 'forge', actors: { hero: { x: 0.2, on: true }, bram: { x: 0.38, on: true }, vesper: { x: 0.74, flip: true, on: true } }, steps: [
      act('shake'), act('flash'),
      say('vesper', 'Çekiç sustu. Üç yüz kıştır ilk kez.'),
      say('bram', 'Peki bu taçları ne yapacağız?'),
      say('hero', 'Eritip kapı yapacağız. Senin nöbetini tutabileceğin bir kapı.'),
      say('bram', '...Gözüme kül kaçtı.'),
      say(null, 'Taç Ocağı söndü. Ama haritanın kenarı hâlâ boş.'),
    ] },
  };
})();
