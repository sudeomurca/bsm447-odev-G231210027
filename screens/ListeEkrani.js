import { useEffect, useState } from 'react'; // hook fonk.lari al 
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';//ekrana cizim yapan componentler
import KarakterKarti from '../components/KarakterKarti'; // kendi yazdigimiz kart componenti, export default oldugu icin suslu parantezsiz
import { RENKLER } from '../yardimcilar'; // uygulamanin renk temasi

const API_ADRESI = 'https://hp-api.onrender.com/api/characters/house/gryffindor';

// disariya import edilebilen ana fonk orn appjs e
export default function ListeEkrani({ navigation }) {
  //karakterler, apiden gelen karakter dizisi
  // state tanimlar ve [deger,degeri degistiren fonk] dizisini dondurur
  const [karakterler, setKarakterler] = useState([]); 
  // istek suruyor mu, ekran acilirken istek atilcagindan default deger true
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null); // hata var mi basta yok null
  const [arama, setArama] = useState(''); // arama kutusuna yazilan metin basta bos 

  // filtrelenmis state degil cunku karakterler ve arama statelerinden hesaplanabiliyor
  // filter fonk true dondugu elemanlardan yeni dizi dondurur asil dizi degismez
  // k her bir karakter, adini ve aranani kucuk harfe cevirip icinde geciyor mu  bakar
  // trim metnin basindaki ve sonundaki bosluklari siler
  const filtrelenmis = karakterler.filter((k) =>
    k.name.toLowerCase().includes(arama.trim().toLowerCase()) //lower ile normalizasyon yapiyoruz upper da diyebilirdik amac tek bir hale getirip karsilastirmak
  );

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
        throw new Error('Sunucu hata verdi: ' + cevap.status); // bilerek hata firlatir catche atlar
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
        <ActivityIndicator size="large" color={RENKLER.altin} />
        <Text style={styles.bilgi}>Yukleniyor…</Text>
      </View>
    );
  }

  if (hata) {//hata null degilse
    return (
      <View style={styles.ortala}>
        <Text style={styles.hataYazi}>{hata}</Text>
        {/* dokununca verileriGetir tekrar calisir, () yazilmadi cunku hemen degil dokununca cagrilsin */}
        <Pressable style={styles.dugme} onPress={verileriGetir}>
          <Text style={styles.dugmeYazi}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }
  // yukleme bittiyse ve hata yoksa listeyi dondur
  return (
    // flatlistin ustune baska bilesenler koyacagimizdan hepsini view icine aldik
    <View style={styles.kap}>
      <TextInput
        style={styles.aramaKutusu}
        placeholder="Karakter ara..." // kutu bosken yazar
        value={arama} // kutuda arama state i gorunur
        onChangeText={setArama} // her harf yazilinca yeni metin arama state ine yazilir ekran yeniden cizilir
      />
      {/* length dizi eleman sayisi, aramayla birlikte guncellenir */}
      <Text style={styles.sayac}>{filtrelenmis.length} kayit</Text>

      <FlatList //sadece ekranda gorunen satirlar icin diziyi liste olarak cizer performanslidir
        data={filtrelenmis} // artik tum liste degil filtrelenmis liste gosterilir
        keyExtractor={(item) => item.id} //her satira benzersiz key react satir degisikliklerini keyle takip eder
        renderItem={({ item }) => ( // dizideki he releman icin cagrilir ve o satirin jsx ini dondurur
          <KarakterKarti
            karakter={item} // karta prop olarak o satirin karakteri verilir
            // Detay adi appjs teki stack.screen name degeriyle ayni olmali diye
            onPress={() => navigation.navigate('Detay', { karakter: item })} // detay ekranina gec , detay ekranina karakter: item verisi gonderilir
          />
        )}
        // dizi bossa yani aramaya uyan karakter yoksa listenin yerine bu yazi cizilir
        ListEmptyComponent={<Text style={styles.bos}>Sonuç bulunamadı</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({//stil nesnelerini tanimlar style={styles.} diye kullanilir yukarda
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },//align yatayda justify dikeyde ortalar flex bos alani komple kaplar
  bilgi: { marginTop: 10, color: RENKLER.gri }, //margintop ustteki elemanla aradaki dis bosluk
  hataYazi: { color: RENKLER.altin, textAlign: 'center', marginBottom: 12 },
  // paddingVertical alt ust, paddingHorizontal sag sol ic bosluk
  dugme: { backgroundColor: RENKLER.altin, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  dugmeYazi: { color: RENKLER.bordo, fontWeight: 'bold' },
  kap: { flex: 1 }, // view tum ekrani kaplasin ki liste asagi kadar uzansin
  // borderWidth kenarlik kalinligi, borderColor kenarlik rengi, borderRadius kose yuvarlakligi
  // arka plan koyu oldugu icin kutuya krem zemin verildi yoksa yazilan siyah metin gorunmez
  aramaKutusu: { margin: 12, padding: 10, borderWidth: 1, borderColor: RENKLER.altin, borderRadius: 8, backgroundColor: RENKLER.krem },
  sayac: { marginHorizontal: 12, marginBottom: 4, color: RENKLER.gri }, // marginHorizontal sag sol dis bosluk
  bos: { textAlign: 'center', marginTop: 20, color: RENKLER.gri },
});
