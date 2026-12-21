// Bölge olayları: savaş sürerken belli aralıklarla iki tarafı da etkiler. Kurallar: core/events.js
// kind: lane (rastgele hat), strongest (canı en çok olan), all (herkes), back (en gerideki) hasar; heal, shield, rage (saldırı), stun (sn)
// drown (eksik canın payı kadar hasar), gild (en sert vuran stun sn donar, payı kadar kalkan alır). grow, max: hasar payı her seferinde grow kadar artar, max'ta durur
// share: canın payı. every: aralık (sn), first: ilk an
(function () {
  const D = globalThis.G.data;
  D.events = {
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
