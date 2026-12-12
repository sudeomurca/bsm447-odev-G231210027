import { useEffect, useState } from 'react'; // hook fonk.lari al 
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';//ekrana cizim yapan componentler

const API_ADRESI = 'https://hp-api.onrender.com/api/characters/house/gryffindor';

export default function ListeEkrani({ navigation }) {// disariya import edilebilen ana fonk orn appjs e
  //karakterler, apiden gelen karakter dizisi
  const [karakterler, setKarakterler] = useState([]); // state tanimlar ve [deger,degeri degistiren fonk] dizisini dondurur
  // istek suruyor mu, ekran acilirken istek atilcagindan default deger true
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null); // hata var mi basta yok null

  // async fonk icinde await kullanmak icin
  // veriyi apiden ceker hem acilista hem tekrar dene dugmesinde cagrilir
  async function verileriGetir() {
    // bu fonklar cagirilinca component yeniden cizilir
    setYukleniyor(true);//istek basladi yukleniyor state i true
    setHata(null);//onceki denemeden hata varsa sifirla

    try {//kodda hata oldugunda catche atla
      //fetch adrese http get istegi atar ve bir response nesnesi dondurur
      // await istek bitene kadar bekleyip sonucu cevap degiskenine yazar
      const cevap = await fetch(API_ADRESI);
      if (!cevap.ok) { //cevap ok hhtp durum kod 200 299 arasiysa true
        throw new Error('Sunucu hata verdi: ' + cevap.status);
      }
      const veri = await cevap.json(); // json() cevap govdesineki json metnini js dizisine cevirir
      setKarakterler(veri); //gelen dizi state e yazilir ekran yeniden cizilir liste gorulur
    } catch (e) { //hata varsa calisir e hata nesnesi
      setHata('Veriler alinamadi. Internet baglantini kontrol et.');
    } finally { //try veya catch sonrasi her durumda calisir
      setYukleniyor(false); // istek bitti yukleniyor state false yap
    }
  }
 // use effect react e ekran cizdikten sonra verdigim isi yap der
  useEffect(() => {
    verileriGetir(); //is verileri cagirmak 
  }, []); // [] demek bu isi sadece bi kez ekran ilk acilinca yap

  //kosullu render state e gore farkli ekran dondurur
  // true ise sadece yukleniyor ekrani doner kodun kalani calismaz
  if (yukleniyor) {
    return ( // ekrana ne cizilcegi tarif edilir
      <View style={styles.ortala}>
        <ActivityIndicator size="large" color="#7f0909" />
        <Text style={styles.bilgi}>Yukleniyor…</Text>
      </View>
    );
  }

  if (hata) {//hata null degilse
    return (
      <View style={styles.ortala}>
        <Text style={styles.hataYazi}>{hata}</Text>
        <Pressable style={styles.dugme} onPress={verileriGetir}> 
          <Text style={styles.dugmeYazi}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }
  // yukleme bittiyse ve hata yoksa listeyi dondur
  return (
    <FlatList //sadece ekranda gorunen satirlar icin diziyi liste olarak cizer performanslidir
      data={karakterler}
      keyExtractor={(item) => item.id} //her satira benzersiz key react satir degisikliklerini keyle takip eder
      renderItem={({ item }) => ( // dizideki he releman icin cagrilir ve o satirin jsx ini dondurur
        <Pressable
          style={styles.satir}
          // Detay adi appjs teki stack.screen name degeriyle ayni olmali diye
          onPress={() => navigation.navigate('Detay', { karakter: item })} // detay ekranina gec , detay ekranina karakter: item verisi gonderilir
        >
          <Text style={styles.ad}>{item.name}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({//stil nesnelerini tanimlar style={styles.} diye kullanilir yukarda
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },//align yatayda justify dikeyde ortalar flex bos alani komple kaplar
  bilgi: { marginTop: 10, color: 'gray' }, //margintop ustteki elemanla aradaki dis bosluk
  hataYazi: { color: '#7f0909', textAlign: 'center', marginBottom: 12 }, 
  // paddingVertical alt ust, paddingHorizontal sag sol ic bosluk
  dugme: { backgroundColor: '#7f0909', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  dugmeYazi: { color: 'white', fontWeight: 'bold' },
  // borderBottomWidth , borderBottomColor satir altlarinda 1 piksellik gri cizgi
  satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  ad: { fontSize: 16 },
});
