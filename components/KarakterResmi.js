import { Image, StyleSheet, Text, View } from 'react-native';
import { basHarfler, evRengi } from '../yardimcilar';

// karakterin yuvarlak resmi, resmi yoksa bas harfli avatar
// hem kartta (kucuk) hem detay ekraninda (buyuk) kullaniliyor, o yuzden ayri component
// props: karakter = karakter nesnesi, boyut = dairenin cap i (piksel)
export default function KarakterResmi({ karakter, boyut }) {
  // genislik yukseklik boyut kadar, borderRadius yarisi olunca tam daire
  // boyut prop tan geldigi icin stylesheet e sabit yazilamiyor, burada hesaplaniyor
  const daire = { width: boyut, height: boyut, borderRadius: boyut / 2 };

  // karakter.image doluysa resim dondur, return olunca fonk biter asagisi calismaz
  if (karakter.image) {
    // Image resim gosterir, source={{ uri: adres }} internetteki resmi yukler
    return <Image source={{ uri: karakter.image }} style={[styles.resim, daire]} />;
  }

  // buraya geldiyse resim yok: binanin renginde daire, icinde bas harfler
  return (
    <View style={[styles.avatar, daire, { backgroundColor: evRengi(karakter.house) }]}>
      {/* yazi boyutu dairenin boyutuna gore, kucuk dairede kucuk buyukte buyuk */}
      <Text style={[styles.avatarYazi, { fontSize: boyut * 0.36 }]}>{basHarfler(karakter.name)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  resim: { backgroundColor: '#eee' }, // resim yuklenene kadar gri gorunur
  avatar: { alignItems: 'center', justifyContent: 'center' }, // bas harfler dairenin ortasinda
  avatarYazi: { color: 'white', fontWeight: 'bold' },
});
