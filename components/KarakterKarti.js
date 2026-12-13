import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { basHarfler, evRengi } from '../yardimcilar'; // ../ bir ust klasor, yardimcilar js proje kokunde

// bir karakterin kartini gosteren kendi ozel componentimiz
// liste ve kaydedilenler ekraninda ayni kart kullanilacak, kod iki yerde tekrar etmesin diye ayri dosya
// props: karakter = gosterilecek karakter nesnesi, onPress = karta dokununca calisacak fonk
// bu propslari kullanan ekran verir orn <KarakterKarti karakter={item} onPress={...} />
export default function KarakterKarti({ karakter, onPress }) {
  const renk = evRengi(karakter.house); // binanin rengi cok yerde kullanilacak

  return (
    <Pressable
      // style a dizi verilebilir, sirayla birlestirilir: once kart stili sonra binaya gore sol kenar rengi
      style={[styles.kart, { borderLeftColor: renk }]}
      onPress={onPress} // dokununca ekranin verdigi fonk calisir, kart nereye gidilecegini bilmez
    >
      {/* karakter.image doluysa resim, bos metinse ('') bas harfli avatar gosterilir (ternary) */}
      {karakter.image ? (
        // Image resim gosterir, source={{ uri: adres }} internetteki resmi yukler
        <Image source={{ uri: karakter.image }} style={styles.resim} />
      ) : (
        // avatar daire, arka plan rengi binanin rengi, icinde bas harfler
        <View style={[styles.resim, styles.avatar, { backgroundColor: renk }]}>
          <Text style={styles.avatarYazi}>{basHarfler(karakter.name)}</Text>
        </View>
      )}

      {/* ad ve bina alt alta, resmin sagina */}
      <View style={styles.yazilar}>
        <Text style={styles.ad}>{karakter.name}</Text>
        <Text style={[styles.ev, { color: renk }]}>{karakter.house}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // kart: flexDirection row icindekileri yan yana dizer (varsayilan alt alta), alignItems dikeyde ortalar
  // borderLeftWidth sol kenar kalinligi, rengi yukarda binaya gore veriliyor
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 12,
    marginVertical: 5,
    padding: 10,
    borderRadius: 8,
    borderLeftWidth: 6,
  },
  // genislik yukseklik 56, borderRadius yarisi (28) olunca tam daire olur
  resim: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#eee' },
  avatar: { alignItems: 'center', justifyContent: 'center' }, // bas harfler dairenin ortasinda
  avatarYazi: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  yazilar: { marginLeft: 12, flex: 1 }, // flex 1 kalan genisligi kaplar, uzun ad tasmaz
  ad: { fontSize: 16, fontWeight: 'bold' },
  ev: { fontSize: 13, marginTop: 2 },
});
