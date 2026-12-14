// kaydedilen karakterleri telefonda saklayan fonklar, detay ve kaydedilenler ekrani kullanir
// AsyncStorage telefonda kalici anahtar deger deposu, uygulama kapansa da silinmez
// sadece metin saklar, o yuzden diziyi JSON metnine cevirip yaziyoruz okurken geri diziye ceviriyoruz
import AsyncStorage from '@react-native-async-storage/async-storage';

// tum kayitlar tek anahtar altinda tek dizi olarak duruyor
const ANAHTAR = '@kaydedilenler';

// kayitli karakter dizisini dondurur, hic kayit yoksa ya da hata olursa bos dizi
// async fonk her zaman Promise dondurur, kullanan yer await ile sonucu bekler
export async function kaydedilenleriGetir() {
  try {
    // getItem anahtardaki metni okur, o anahtarla hic yazilmadiysa null doner
    const metin = await AsyncStorage.getItem(ANAHTAR);
    if (metin === null) return [];
    return JSON.parse(metin); // JSON.parse metni js dizisine/nesnesine cevirir
  } catch (e) {
    console.log('kayitlar okunamadi', e); // console.log terminale yazar, hatayi gormek icin
    return [];
  }
}

// karakteri kayitlara ekler
export async function kaydet(karakter) {
  try {
    const liste = await kaydedilenleriGetir();
    // ayni karakter iki kez girmesin diye once ayni id li olani cikar
    const digerleri = liste.filter((k) => k.id !== karakter.id);
    // ... (spread) dizinin elemanlarini yeni dizinin icine tek tek acar, sonuna yeni karakter eklenir
    const yeniListe = [...digerleri, karakter];
    // JSON.stringify diziyi metne cevirir, setItem metni anahtara yazar (eskisinin uzerine)
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
  } catch (e) {
    console.log('kaydedilemedi', e);
  }
}

// id si verilen karakteri kayitlardan siler
export async function cikar(id) {
  try {
    const liste = await kaydedilenleriGetir();
    const yeniListe = liste.filter((k) => k.id !== id); // o id disindakiler kalir
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
  } catch (e) {
    console.log('silinemedi', e);
  }
}
