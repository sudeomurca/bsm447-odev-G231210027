// birden fazla ekranda kullanilacak yardimci fonklar
// export (defaultsuz) bir dosyadan birden fazla sey disari verilebilir
// alan dosya import { evRengi, basHarfler } from '../yardimcilar' diye suslu parantezle alir

// uygulamanin renk temasi, gryffindor armasindaki renkler
// bir rengi degistirmek icin sadece burayi degistirmek yeter, kullanan her yer degisir
// kullanimi: RENKLER.altin yazinca '#d3a625' gelir
export const RENKLER = {
  bordo: '#740001', // baslik ve alt sekme cubugu
  koyuBordo: '#4a0a12', // ekranlarin arka plani
  altin: '#d3a625', // secili sekme, baslik yazisi, dugmeler
  gri: '#a7a9ac', // secili olmayan sekme, kucuk bilgi yazilari
  krem: '#f3e9d2', // kartlar, arama kutusu, bilgi kutusu
};

// her binanin rengi, nesne anahtar: deger seklinde tutar
// EV_RENKLERI['Gryffindor'] yazinca '#740001' gelir
export const EV_RENKLERI = {
  Gryffindor: '#740001',
  Slytherin: '#1a472a',
  Ravenclaw: '#0e1a40',
  Hufflepuff: '#ecb939',
};

// binanin rengini dondurur, listede olmayan ya da bos bina gelirse gri
export function evRengi(ev) {
  return EV_RENKLERI[ev] || 'gray'; //yoksa gri kullanilir
}

// adin bas harflerini dondurur orn Harry Potter ise HP doner
export function basHarfler(ad) {
  // split metni bosluklardan bolup kelime dizisi yapar, filter ile bos kalan parcalar atilir
  const kelimeler = ad.trim().split(' ').filter((k) => k !== '');
  if (kelimeler.length === 0) return '?'; // ad bossa soru isareti
  const ilk = kelimeler[0][0]; // [0] ilk kelime, ikinci [0] o kelimenin ilk harfi
  // kosul ? dogruysa : yanlissa  birden fazla kelime varsa son kelimenin ilk harfi yoksa bos
  const son = kelimeler.length > 1 ? kelimeler[kelimeler.length - 1][0] : '';
  return (ilk + son).toUpperCase();
}

// ---- detay ekrani icin ceviriler ----
// api degerleri ingilizce geliyor, ekranda turkce gostermek icin sozlukler (anahtar: ingilizce, deger: turkce)
// gryffindor verisinde gecen tum degerler var, sozlukte olmayan gelirse oldugu gibi gosterilir

const AGACLAR = {
  holly: 'Çoban püskülü',
  vine: 'Asma',
  willow: 'Söğüt',
  fir: 'Köknar',
  oak: 'Meşe',
  cherry: 'Kiraz',
  yew: 'Porsuk',
  cypress: 'Servi',
  mahogany: 'Maun',
  larch: 'Melez',
  chestnut: 'Kestane',
};

const OZLER = {
  'phoenix tail feather': 'anka kuşu kuyruk tüyü', // anahtarda bosluk varsa tirnak icinde yazilir
  'phoenix feather': 'anka kuşu tüyü',
  'dragon heartstring': 'ejderha kalp teli',
  'unicorn tail hair': 'tek boynuzlu at kılı',
};

const TURLER = {
  human: 'İnsan',
  'half-giant': 'Yarı dev',
  werewolf: 'Kurt adam',
  ghost: 'Hayalet',
};

const PATRONUSLAR = {
  stag: 'Erkek geyik',
  otter: 'Su samuru',
  'Jack Russell terrier': 'Jack Russell teriyer',
  'tabby cat': 'Tekir kedi',
  'Non-Corporeal': 'Bedensiz',
  horse: 'At',
  hare: 'Yabani tavşan',
  wolf: 'Kurt',
  weasel: 'Gelincik',
  Phoenix: 'Anka kuşu',
  goat: 'Keçi',
};

// sozlukte karsiligi varsa turkcesini yoksa geleni oldugu gibi dondurur, bos gelirse bos doner
function cevir(sozluk, deger) {
  if (!deger) return ''; // ! degil demek, deger bos ('') ya da null ise
  return sozluk[deger] || deger;
}

// diger dosyalarin kullandigi kisa fonklar, hangi sozlugun kullanilacagini kendileri biliyor
export function turMetni(tur) {
  return cevir(TURLER, tur);
}

export function patronusMetni(patronus) {
  return cevir(PATRONUSLAR, patronus);
}

// '31-07-1980' -> '31.07.1980', split ile tirelerden bolup join ile noktayla birlestirir
export function tarihMetni(tarih) {
  if (!tarih) return '';
  return tarih.split('-').join('.');
}

// asa nesnesini tek satira cevirir orn { wood: 'willow', core: 'unicorn tail hair', length: 10.75 }
// -> 'Söğüt, tek boynuzlu at kılı, 10,75 inç'   bos olan parca yazilmaz, hepsi bossa '' doner
export function asaMetni(asa) {
  if (!asa) return '';
  // uzunluk sayi olarak geliyor (10.75), String ile metne cevirip noktayi virgul yapiyoruz
  const uzunluk = asa.length ? String(asa.length).replace('.', ',') + ' inç' : '';
  // 3 parcayi diziye koy, filter ile bos olanlari at, join ile aralarina virgul koyup birlestir
  const metin = [cevir(AGACLAR, asa.wood), cevir(OZLER, asa.core), uzunluk]
    .filter((parca) => parca !== '')
    .join(', ');
  if (metin === '') return '';
  // agac yoksa ozden basliyor, cumlenin ilk harfi buyuk olsun diye: ilk harf buyuk + gerisi (slice(1) 1. indexten sona kadar)
  return metin[0].toUpperCase() + metin.slice(1);
}
