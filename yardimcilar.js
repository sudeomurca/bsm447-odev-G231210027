// birden fazla ekranda kullanilacak yardimci fonklar
// export (defaultsuz) bir dosyadan birden fazla sey disari verilebilir
// alan dosya import { evRengi, basHarfler } from '../yardimcilar' diye suslu parantezle alir

// her binanin rengi, nesne anahtar: deger seklinde tutar
// EV_RENKLERI['Gryffindor'] yazinca '#7f0909' gelir
export const EV_RENKLERI = {
  Gryffindor: '#7f0909',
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
