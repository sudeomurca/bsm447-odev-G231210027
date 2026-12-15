# Gryffindor Rehberi

BSM447 Mobil Programlama dönem ödevi. HP-API'den Gryffindor binasındaki karakterleri listeleyen, detaylarını gösteren ve seçilen karakterleri telefonda kalıcı olarak saklayan React Native (Expo) uygulaması.

## Ödev bilgileri

| | |
|---|---|
| **Öğrenci no** | G231210027 |
| **Konu** | K25 · Büyücülük Okulu (HP-API) |
| **Varyant** | a) Gryffindor |
| **Ek kural** | 3 · Kayıt sayısı ve "Sonuç bulunamadı" |
| **Kalıcı veri yöntemi** | AsyncStorage |

## Ekranlar

- **Liste:** API'den gelen Gryffindor karakterleri listelenir. Arama kutusuyla ada göre filtrelenir.
- **Detay:** Seçilen karakterin resmi, türü, doğum tarihi, asası, patronusu ve oyuncusu gösterilir. **Kaydet** düğmesiyle karakter kaydedilir ya da kaydedilenlerden çıkarılır.
- **Kaydedilenler:** Kaydedilen karakterler listelenir. Uygulama kapatılıp açıldığında da liste durur.

## Ek kural 3

- Liste ve Kaydedilenler ekranında listenin üstünde **kayıt sayısı** yazar (örn. "47 kayıt"). Arama yapıldıkça sayı güncellenir.
- Aramaya uyan karakter yoksa liste yerine **"Sonuç bulunamadı"** yazısı çıkar.

## Kalıcı veri

Kaydedilen karakterler `@react-native-async-storage/async-storage` ile telefona yazılır (`depolama.js`). Karakter dizisi `JSON.stringify` ile metne çevrilip `@kaydedilenler` anahtarıyla saklanır, okurken `JSON.parse` ile tekrar diziye çevrilir.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](ekran-goruntuleri/liste.webp) | ![Detay](ekran-goruntuleri/detay.webp) | ![Kaydedilenler](ekran-goruntuleri/kaydedilenler.webp) |

## APK

[APK'yı indir](https://expo.dev/artifacts/eas/-xk0apTwSRTXvAzOpyQcxtX7Rz5ybMNUtJNMcqmWYaM.apk) (EAS Build, Android)

## Ekran kaydı

[Uygulama tanıtım videosu (1 dk)](https://drive.google.com/file/d/13T5IfqVpbOEPguXHTUimnMCW3GGdbNLX/view?usp=sharing)

## Çalıştırma

```bash
npm install
npx expo start
```

Çıkan QR kod telefondaki Expo Go uygulamasıyla okutulur.

## Kullanılanlar

- Expo SDK 58, React Native
- React Navigation (alt sekmeler + yığın)
- AsyncStorage
- API: https://hp-api.onrender.com/api/characters/house/gryffindor
