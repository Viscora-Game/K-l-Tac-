// Her bölgenin kendi özelliği: ya belli aralıklarla olur ya da savaş boyunca sürer (kind: 'passive'). İki tarafı da etkiler. Kurallar: core/events.js
// Sürekli olanlar: move (adım süresi katı), pace (saldırı hızı katı), cover (uzaktan vuruş katı), heal (yetenek şifası katı), crit (kritik katı),
// energy (büyük yetenek dolum katı), last: [can payı, saldırı katı]. spirit: düşenin takımına saldırı. sleep: her taraftan rastgele biri uyur. slow: herkes yavaş vurur
// quiet: sık olduğu için adı yalnız ilk seferde yazar
// kind: lane (rastgele hat), strongest (canı en çok olan), all (herkes), back (en gerideki) hasar; heal, shield, rage (saldırı), stun (sn)
// drown (eksik canın payı kadar hasar), gild (en sert vuran stun sn donar, payı kadar kalkan alır). grow, max: hasar payı her seferinde grow kadar artar, max'ta durur
// share: canın payı. every: aralık (sn), first: ilk an
(function () {
  const D = globalThis.G.data;
  D.events = {
    ash:    { name: 'Son Kor', kind: 'passive', last: [0.35, 1.2], color: '#ffb35c', desc: 'Canı %35’in altına düşen herkes %20 daha sert vurur.' },
    forest: { name: 'Sık Ağaçlar', kind: 'passive', cover: 0.85, color: '#a8e05a', desc: 'Dallar okları ve büyüleri keser: uzaktan vuruşlar %15 zayıftır.' },
    swamp:  { name: 'Ağır Hava', kind: 'passive', heal: 0.7, color: '#b6d06a', desc: 'Bataklık havası yaraları azdırır: şifa yetenekleri %30 az iyileştirir.' },
    crypt:  { name: 'Öfkeli Ruhlar', kind: 'spirit', share: 0.15, dur: 6, color: '#8ff0e8', desc: 'Biri düşünce ruhu takımına güç verir: arkadaşlarının saldırısı 6 sn %15 artar.' },
    desert: { name: 'Kum Fırtınası', kind: 'slow', share: 0.3, dur: 4, first: 8, every: 12, color: '#ffd98a', desc: 'Fırtına çıkınca herkes 4 sn boyunca %30 yavaş saldırır.' },
    ice:    { name: 'Buz Tutan Zemin', kind: 'passive', move: 2, pace: 0.9, color: '#9fe4ff', desc: 'Soğukta herkes yarı hızda yürür ve %10 yavaş saldırır.' },
    fungal: { name: 'Uyku Sporu', kind: 'sleep', share: 1.5, first: 8, every: 10, color: '#9af0d8', desc: 'Spor patlayınca iki taraftan da rastgele biri 1,5 sn uyur. Boss uyumaz.' },
    volcano: { name: 'Kızgın Zemin', kind: 'all', share: 0.01, first: 4, every: 4, quiet: true, color: '#ff8a4a', desc: 'Lavın üstünde duran yanar: herkes 4 saniyede bir canının %1’ini kaybeder.' },
    void:   { name: 'Yıldız Akımı', kind: 'passive', energy: 1.3, color: '#c8a8ff', desc: 'Büyük yetenekler %30 hızlı dolar. Boss da büyük hamlesine daha çabuk hazırlanır.' },
    forge:  { name: 'Bilenmiş Çelik', kind: 'passive', crit: 1.25, color: '#ffc06a', desc: 'Ocağın ateşi silahları biler: kritik vuruşlar %25 daha sert iner.' },
    coast:  { name: 'Gelgit', kind: 'lane', share: 0.08, first: 8, every: 11, color: '#7fd8ff', desc: 'Ara sıra bir hattı dalga süpürür, o hattaki herkes canının %8’ini kaybeder.' },
    garden: { name: 'Şifalı Çiy', kind: 'heal', share: 0.05, first: 10, every: 12, color: '#9af0a4', desc: 'Çiy düştükçe sahadaki herkes canının %5’ini geri kazanır.' },
    clock:  { name: 'Saat Vuruşu', kind: 'stun', share: 0.8, first: 12, every: 14, color: '#ffe08c', desc: 'Çan çalınca boss dışında herkes 0,8 sn donar.' },
    storm:  { name: 'Yıldırım', kind: 'strongest', share: 0.08, first: 7, every: 8, color: '#fff27a', desc: 'Yıldırım her tarafta canı en yüksek olanı bulur, canının %8’ini alır.' },
    sunken: { name: 'Boğucu Su', kind: 'drown', share: 0.08, first: 9, every: 8, color: '#6ad0b8', desc: 'Su yükselince herkes eksik canının %8’ini kaybeder. Canı dolu olan etkilenmez.' },
    mirror: { name: 'Yansıma', kind: 'shield', share: 0.09, first: 9, every: 13, color: '#e6d0ff', desc: 'İki tarafta da canı en az kalan, %9’luk cam kalkan kazanır.' },
    blood:  { name: 'Kızıl Ay', kind: 'rage', share: 0.2, first: 9, every: 14, dur: 5, color: '#ff5a6a', desc: 'Ay parladığında herkesin saldırısı 5 sn boyunca %20 artar.' },
    sun:    { name: 'Kavuran Işık', kind: 'back', share: 0.05, first: 9, every: 11, color: '#ffe066', desc: 'Işık her tarafta en geride duranı yakar, canının %5’ini alır.' },
    vault:  { name: 'Altın Nazarı', kind: 'gild', share: 0.12, stun: 1.2, first: 7, every: 12, color: '#ffd24a', desc: 'İki tarafın da en sert vuranı altına dönüşür: 1,2 sn donar ama %12’lik kalkan kazanır.' },
    throne: { name: 'Kül Yağmuru', kind: 'all', share: 0.02, grow: 0.005, max: 0.05, first: 8, every: 8, color: '#ff8a4a', desc: 'Kor yağar: herkes canının %2’sini kaybeder. Her yağmur bir öncekinden ağırdır, %5’e kadar çıkar.' },
  };
})();
