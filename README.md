<div align="center">

<img src="assets/icon_readme.png" width="120" alt="Tercih Pusulam simgesi" />

# 🎓 Tercih Pusulam

### Türkiye üniversitelerini keşfet, tercih listeni oluştur.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo_SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Android](https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)
![AsyncStorage](https://img.shields.io/badge/AsyncStorage-1e66f5?style=for-the-badge)

**BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi · 2026–2027 Güz**

[⬇️ **APK'yı indir**](https://github.com/ZehraBurcu/bsm447-odev-b231210031/releases/tag/v1.0.0) &nbsp;•&nbsp; [🎬 **Ekran kaydını izle**](https://drive.google.com/file/d/1JIMF9qBeobQ0f3AkWLiH1-it4zEUmWIk/view?usp=sharing)

</div>

---

## 📋 Ödev Bilgileri

| | |
|---|---|
| 🆔 **Öğrenci no** | B231210031 |
| 📚 **Konu** | K04 · Üniversite Rehberi |
| 🔀 **Varyant** | a · Türkiye üniversiteleri |
| ➕ **Ek kural** | 2 · A→Z / Z→A sıralama |
| 💾 **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`) |

---

## 📱 Ekran Görüntüleri

<div align="center">

| 🏫 Liste | 🔍 Detay | ⭐ Tercih listem |
|:---:|:---:|:---:|
| <img src="./assets/EG_1.jpeg" width="240" alt="Liste ekranı" /> | <img src="./assets/EG_2.jpeg" width="240" alt="Detay ekranı" /> | <img src="./assets/EG_3.jpeg" width="240" alt="Tercih listem ekranı" /> |

</div>

---

## ⬇️ APK

Android telefona doğrudan kurulabilen sürüm:

> 📦 **[APK_BAGLANTISI_BURAYA](https://github.com/ZehraBurcu/bsm447-odev-b231210031/releases/tag/v1.0.0)**

İndirdikten sonra dosyaya dokunup kur. Bilinmeyen kaynaklardan kuruluma izin vermen istenebilir.

---

## 🎬 Ekran Kaydı

Üç ekranı gösteren, en fazla 1 dakikalık kayıt:

> ▶️ **[EKRAN_KAYDI_BAGLANTISI_BURAYA](https://drive.google.com/file/d/1JIMF9qBeobQ0f3AkWLiH1-it4zEUmWIk/view?usp=sharing)**

---

## ✨ Özellikler

| Ekran | Ne yapar? |
|---|---|
| 🏫 **Liste** | Türkiye'deki üniversiteleri listeler. Arama kutusu listeyi anında süzer (büyük/küçük harfe duyarsız). **A → Z / Z → A** düğmesi sırayı değiştirir; düğmenin yazısı o anki sırayı gösterir. |
| 🔍 **Detay** | Seçilen üniversitenin ülkesini, alan adlarını ve web sayfalarını gösterir. **Web sitesini aç** düğmesiyle siteye gider, **Tercih listeme ekle / çıkar** düğmesiyle listeyi günceller. |
| ⭐ **Tercih listem** | Eklenen üniversiteleri **sıra numarasıyla** listeler. Uygulamayı kapatıp açsan da kayıtlar yerinde durur. |

Ek olarak: 🔄 yükleme göstergesi, 📡 internet yokken hata mesajı ve **Tekrar dene** düğmesi, 🫙 boş liste mesajları.

---

## 🧭 Gezinme Yapısı

```
Stack Navigator
├── Tabs (Bottom Tab Navigator)
│   ├── 🏫 Liste
│   └── ⭐ Tercih listem
└── 🔍 Detay   ← route.params ile üniversite kaydını alır
```

---

## 🌐 Veri Kaynağı

Veri, uygulama çalışırken şu adresten **bir kez** çekilir ve state'te tutulur:

`https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json`

Dosyada dünyadaki 10 binden fazla üniversite bulunur. Türkiye kayıtları `alpha_two_code === "TR"` ile süzülür, aynı isimli kayıtlar tekrarlanmaz.

> ℹ️ Kaynaktaki üniversite adları İngilizcedir (ör. *Istanbul Technical University*), bu yüzden arama da İngilizce adlara göre çalışır.

---

## 🗂️ Klasör Yapısı

```
App.js
app.json
eas.json
assets/
  icon.png
  adaptive-icon.png
screenshots/
  liste.png
  detay.png
  tercih-listem.png
src/
  services/
    universityApi.js     veriyi çeker, TR süzmesini yapar
    tercihStorage.js     AsyncStorage okuma / yazma
  hooks/
    useUniversities.js   yükleniyor / hata / veri durumu
  context/
    TercihContext.js     Detay ve Tercih listem'in paylaştığı liste
  navigation/
    AppNavigator.js      Tab + Stack
  screens/
    ListeScreen.js
    DetayScreen.js
    TercihListemScreen.js
```

---

## 🚀 Çalıştırma

```bash
npm install
npx expo start
```

📲 Telefonda **Expo Go (SDK 58)** ile QR kodu okut.

APK üretmek için:

```bash
eas build -p android --profile preview
```

---

## ✅ Ödev Gereksinimleri

| Gereksinim | Durum |
|---|---|
| 3 ekran: Liste → Detay → Tercih listem | ✅ |
| Bottom Tab + Stack, Detay'a `route.params` ile veri | ✅ |
| Veri bir kez çekilir, state'te tutulur | ✅ |
| `alpha_two_code` ile Türkiye süzmesi | ✅ |
| Kalıcı veri (AsyncStorage), kayıtlar sıra numarasıyla | ✅ |
| Web sitesini aç (`Linking.openURL`) | ✅ |
| Ek kural 2: A→Z / Z→A sıralama | ✅ |
| Uygulama adı ve simgesi (`app.json`) | ✅ |
| `npx expo-doctor` temiz (20/20) | ✅ |
| APK (`eas build -p android --profile preview`) | ✅ |

---

<div align="center">

Hazırlayan: **Zehra Burcu** &nbsp;·&nbsp; Made with ❤️ and React Native

</div>
