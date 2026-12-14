import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import KarakterKarti from '../components/KarakterKarti'; // listedeki kartin aynisi
import { kaydedilenleriGetir } from '../depolama';
import { RENKLER } from '../yardimcilar'; // uygulamanin renk temasi

// kaydedilenler ekrani: detayda kaydedilen karakterleri telefondaki kayitlardan okuyup listeler
export default function KaydedilenlerEkrani({ navigation }) {
  const [kaydedilenler, setKaydedilenler] = useState([]); // kayitli karakter dizisi basta bos

  // useFocusEffect ekran her one geldiginde (sekmeye her gecildiginde) calisir
  // useEffect sadece ilk acilista calisirdi, detayda kaydet/cikar yapip donunce liste eski kalirdi
  // useCallback fonku her cizimde yeniden olusturmaz, [] oldugu icin hep ayni fonk kalir
  // useFocusEffect boyle ister yoksa her cizimde tekrar tekrar calisir
  useFocusEffect(
    useCallback(() => {
      async function listeyiGetir() {
        const liste = await kaydedilenleriGetir();
        setKaydedilenler(liste); // state degisince ekran yeniden cizilir
      }
      listeyiGetir();
    }, [])
  );

  return (
    <View style={styles.kap}>
      <Text style={styles.sayac}>{kaydedilenler.length} kayit</Text>

      <FlatList
        data={kaydedilenler}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <KarakterKarti
            karakter={item}
            // listedeki gibi detay ekranina karakteri gonderir, detayda kayitlardan cikarilabilir
            onPress={() => navigation.navigate('Detay', { karakter: item })}
          />
        )}
        // hic kayit yoksa listenin yerine bu yazi cizilir
        ListEmptyComponent={<Text style={styles.bos}>Henüz kaydedilen karakter yok</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1 },
  sayac: { marginHorizontal: 12, marginTop: 12, marginBottom: 4, color: RENKLER.gri },
  bos: { textAlign: 'center', marginTop: 20, color: RENKLER.gri },
});
