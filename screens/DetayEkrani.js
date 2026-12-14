import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import KarakterResmi from '../components/KarakterResmi';
import { asaMetni, evRengi, patronusMetni, RENKLER, tarihMetni, turMetni } from '../yardimcilar';
import { cikar, kaydedilenleriGetir, kaydet } from '../depolama'; // telefonda kayit tutan fonklar

// detay ekrani: listede dokunulan karakterin ayrintilari
// route: react navigation un verdigi prop, route.params navigate ile gonderilen veriyi tutar
// listede navigation.navigate('Detay', { karakter: item }) dedik, burada route.params.karakter olarak geliyor
export default function DetayEkrani({ route, navigation }) {
  const { karakter } = route.params; // object destructuring: route.params.karakter i karakter degiskenine al
  const renk = evRengi(karakter.house);

  // ust baslikta 'Detay' yerine karakterin adi yazsin
  // setOptions ekranin baslik gibi ayarlarini sonradan degistirir
  // bagimlilik dizisinde karakter var: farkli karakter gelirse baslik yeniden ayarlanir
  useEffect(() => {
    navigation.setOptions({ title: karakter.name });
  }, [navigation, karakter]);

  // karakter kaydedilenlerde mi, dugmenin yazisi buna gore degisir
  const [kayitli, setKayitli] = useState(false);

  // ekran acilinca bu karakter daha once kaydedilmis mi diye telefondaki kayitlara bak
  // useEffect e verilen fonk async olamaz, o yuzden icinde async fonk tanimlayip hemen cagiriyoruz
  useEffect(() => {
    async function kontrolEt() {
      const liste = await kaydedilenleriGetir();
      // some dizide kosula uyan en az bir eleman varsa true doner, id ler ayniysa kayitli demek
      setKayitli(liste.some((k) => k.id === karakter.id));
    }
    kontrolEt();
  }, [karakter]);

  // dugmeye dokununca: kayitliysa cikar degilse kaydet, sonra state i guncelle ki yazi degissin
  async function dugmeyeBasildi() {
    if (kayitli) {
      await cikar(karakter.id);
      setKayitli(false);
    } else {
      await kaydet(karakter);
      setKayitli(true);
    }
  }

  // gosterilecek bilgiler, her biri { etiket, deger } nesnesi
  // degerler yardimcilar daki fonklarla turkceye ve tek satira cevriliyor
  // filter ile degeri bos olanlar atiliyor, boylece bos alan ekranda hic gorunmuyor
  const alanlar = [
    { etiket: 'Oyuncu', deger: karakter.actor },
    { etiket: 'Tür', deger: turMetni(karakter.species) },
    { etiket: 'Doğum tarihi', deger: tarihMetni(karakter.dateOfBirth) },
    { etiket: 'Patronus', deger: patronusMetni(karakter.patronus) },
    { etiket: 'Asa', deger: asaMetni(karakter.wand) },
  ].filter((alan) => alan.deger); // deger bos ('') ise false sayilir, diziye girmez

  return (
    // ScrollView icerik ekrana sigmazsa kaydirilabilsin diye, FlatList ten farki az ve sabit icerik icin
    <ScrollView contentContainerStyle={styles.kap}>
      {/* ust kisim: buyuk resim ya da avatar, ad, bina. ayni component kartta 56 burada 160 boyutla */}
      <KarakterResmi karakter={karakter} boyut={160} />
      <Text style={styles.ad}>{karakter.name}</Text>
      {/* bina yazisi altin renkte, binanin bordo rengi koyu zeminde okunmuyordu */}
      <Text style={styles.ev}>{karakter.house}</Text>

      {/* kaydet dugmesi, arka plani binanin renginde. yazi kayitli state ine gore secilir */}
      <Pressable style={[styles.dugme, { backgroundColor: renk }]} onPress={dugmeyeBasildi}>
        <Text style={styles.dugmeYazi}>{kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}</Text>
      </Pressable>

      {/* bilgi kutusu, sol kenari binanin renginde (listedeki kart gibi) */}
      <View style={[styles.bilgiKutusu, { borderLeftColor: renk }]}>
        {/* hic dolu alan yoksa bilgi yok yazisi, varsa her alan icin bir satir */}
        {alanlar.length === 0 ? (
          <Text style={styles.bos}>Ek bilgi yok</Text>
        ) : (
          // map dizideki her elemani donusturup yeni dizi yapar, burada her alani bir satir jsx ine ceviriyor
          // dizi halinde cizilen her elemana key gerekir (flatlistteki keyExtractor gibi), etiketler farkli oldugu icin key etiket
          alanlar.map((alan) => (
            <View key={alan.etiket} style={styles.satir}>
              <Text style={styles.etiket}>{alan.etiket}</Text>
              <Text style={styles.deger}>{alan.deger}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // ScrollView da ic duzen contentContainerStyle ile verilir, alignItems center hepsini yatayda ortalar
  kap: { alignItems: 'center', padding: 20 },
  ad: { fontSize: 24, fontWeight: 'bold', marginTop: 14, textAlign: 'center', color: RENKLER.krem },
  ev: { fontSize: 16, marginTop: 4, color: RENKLER.altin },
  // dugmenin bordo zemini koyu arka planda kaybolmasin diye altin kenarlik
  dugme: { marginTop: 14, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8, borderWidth: 1, borderColor: RENKLER.altin },
  dugmeYazi: { color: RENKLER.krem, fontWeight: 'bold' },
  // alignSelf stretch kutu ortalanmasin tum genisligi kaplasin
  bilgiKutusu: {
    alignSelf: 'stretch',
    backgroundColor: RENKLER.krem,
    borderRadius: 8,
    borderLeftWidth: 6,
    padding: 14,
    marginTop: 20,
  },
  satir: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: RENKLER.gri }, // satirlar arasinda ince cizgi
  etiket: { fontSize: 13, color: 'gray' }, // ustte kucuk gri etiket
  deger: { fontSize: 16, marginTop: 2 }, // altinda deger
  bos: { color: 'gray', textAlign: 'center' },
});
