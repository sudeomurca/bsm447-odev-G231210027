import { Pressable, StyleSheet, Text, View } from 'react-native';
import { evRengi, RENKLER } from '../yardimcilar'; // ../ bir ust klasor, yardimcilar js proje kokunde
import KarakterResmi from './KarakterResmi'; // ./ ayni klasor demek, ikisi de components icinde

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
      {/* resim ya da bas harfli avatar, 56 piksellik daire. hangisi olacagina KarakterResmi karar veriyor
          detay ekraninda da buyuk hali kullanildigi icin ayri componente tasindi */}
      <KarakterResmi karakter={karakter} boyut={56} />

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
    backgroundColor: RENKLER.krem,
    marginHorizontal: 12,
    marginVertical: 5,
    padding: 10,
    borderRadius: 8,
    borderLeftWidth: 6,
  },
  yazilar: { marginLeft: 12, flex: 1 }, // flex 1 kalan genisligi kaplar, uzun ad tasmaz
  ad: { fontSize: 16, fontWeight: 'bold' },
  ev: { fontSize: 13, marginTop: 2 },
});
