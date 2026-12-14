<p align="center"><img src="assets/kcf/logo.png" width="72" alt="KickChatFeatures"></p>
<h1 align="center">KickChatFeatures</h1>

<p align="center">
  Find past messages, follow Kick chat in fullscreen and translate as you watch.<br>
  Kick’te geçmiş mesajları bul, sohbeti tam ekranda takip et ve anında çevir.
</p>

<p align="center">
  <a href="https://github.com/KagaanB/KickChatFeatures/releases"><img src="https://img.shields.io/github/v/release/KagaanB/KickChatFeatures?label=Release&color=53fc18&style=flat-square" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/Kick.com-Userscript-53fc18?style=flat-square" alt="Kick.com userscript">
  <img src="https://img.shields.io/badge/UI-7_languages-53fc18?style=flat-square" alt="7 interface languages">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-53fc18?style=flat-square" alt="GPL-3.0"></a>
</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js"><img src="assets/kcf/install-en.svg" alt="Install KickChatFeatures" width="244"></a>
</p>

<p align="center">
  <a href="#english">🇬🇧 English</a> · <a href="#türkçe">🇹🇷 Türkçe</a> · <a href="#install-en">Installation</a> · <a href="#install-tr">Kurulum</a> · <a href="https://github.com/KagaanB/KickChatFeatures/releases">Releases</a> · <a href="https://github.com/KagaanB/KickChatFeatures/issues">Issues</a>
</p>

## English

### 📜 Chat history

Click a username to see their saved messages below the Kick profile card. Click a reply to follow the **reply chain** from the original message.

<p align="center"><img src="assets/kcf/history-en.jpg" alt="Chat history and reply chain"></p>

- **Search all channels** by keyword, username, channel or date. Filter by replies or favorites.
- **See the context** with up to 10 saved messages before and after a result.
- **Copy or star** a message by hovering over it in live chat. Browse favorites by channel.
- **Back up your history** as JSON or export messages as TXT. Check recording status and storage usage by channel.

<details>
<summary>🔎 Search filters and results</summary>

<p align="center"><img src="assets/kcf/search-en.jpg" alt="🔎 Search filters and results"></p>

</details>

<details>
<summary>⭐ Favorites by channel</summary>

<p align="center"><img src="assets/kcf/stars-en.jpg" alt="⭐ Favorites by channel"></p>

</details>

### 🖥️ Fullscreen chat

#### ▥ Column chat

Keep chat beside the video without covering the stream. Choose the left or right side, adjust the column width, or hide it when you want the full screen.

<p align="center"><img src="assets/kcf/column-en.jpg" alt="Chat in a column beside the stream"></p>

#### 🪟 Pop-up chat

Float chat over the stream. Move and resize the window, then adjust transparency and blur for a glass effect.

<p align="center"><img src="assets/kcf/live-en.jpg" alt="Translucent pop-up chat with inline message actions"></p>

### 🌐 Chat translation

- **Incoming messages.** Turn on automatic translation per channel or hover over a single message to translate it. Read the translation below the original.
- **Your messages.** Open the translator next to **Send**. Press **Enter** to preview the translation or **Shift + Enter** for a new line. Nothing is sent automatically.
- **Preferences.** Choose Google Translate or DeepL, skip selected languages and keep names or gaming terms untranslated.

<p align="center"><img src="assets/kcf/translation-en.jpg" alt="English translations below Spanish, Turkish, French and Italian chat messages"></p>

### 🛡️ Ad blocker

An experimental option that tries to play streams without ads.

<a id="install-en"></a>

### 🚀 Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. [Install KickChatFeatures](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js) and confirm in your userscript manager.
3. Open a channel on [Kick](https://kick.com/) and click the KickChatFeatures icon in the top bar.

<p align="center"><a href="https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js"><img src="assets/kcf/install-en.svg" width="244" alt="Install KickChatFeatures"></a></p>

### 📄 License and privacy

**[GPL-3.0](LICENSE)** · An unofficial project by [KaganB](https://github.com/KagaanB), co-developed with Claude. Not affiliated with Kick.

History, favorites and settings stay in your browser. History only covers messages recorded there. Optional translation sends text to Google Translate or DeepL.

---

## Türkçe

### 📜 Chat geçmişi

Kullanıcı adına tıkla, Kick profil kartının altında o kişinin kayıtlı mesajlarını gör. Bir yanıta tıklayarak **yanıt zincirini** ilk mesajdan itibaren takip et.

<p align="center"><img src="assets/kcf/history-tr.jpg" alt="Chat geçmişi ve yanıt zinciri"></p>

- **Tüm kanallarda ara.** Kelime, kullanıcı, kanal veya tarihe göre ara. İstersen yalnızca yanıtları veya favorileri göster.
- **Konuşmanın bağlamını gör.** Bulduğun mesajın öncesindeki ve sonrasındaki 10’ar kayıtlı mesaja göz at.
- **Kopyala veya favorilere ekle.** Canlı sohbette mesajın üzerine gel. Yıldızladığın mesajları tek pencerede kanala göre görüntüle.
- **Geçmişini yedekle.** Mesajları TXT olarak dışa aktar, verilerini JSON olarak yedekle ve geri yükle. Kayıt durumunu ve kanalların kapladığı alanı kontrol et.

<details>
<summary>🔎 Arama filtreleri ve sonuçları</summary>

<p align="center"><img src="assets/kcf/search-tr.jpg" alt="🔎 Arama filtreleri ve sonuçları"></p>

</details>

<details>
<summary>⭐ Kanala göre favoriler</summary>

<p align="center"><img src="assets/kcf/stars-tr.jpg" alt="⭐ Kanala göre favoriler"></p>

</details>

### 🖥️ Tam ekranda chat

#### ▥ Sütun sohbeti

Yayının görüntüsünü kapatmadan sohbeti sağda veya solda takip et. Sütun genişliğini seç, dilediğinde sohbeti gizleyip tekrar aç.

<p align="center"><img src="assets/kcf/column-tr.jpg" alt="Yayının sağında ayrı bir sohbet sütunu"></p>

#### 🪟 Pop-up sohbet

Sohbeti yayının üzerinde yüzen bir pencerede aç. Pencereyi istediğin yere taşı, boyutunu değiştir. Cam efekti için saydamlığı ve bulanıklığı ayarla.

<p align="center"><img src="assets/kcf/live-tr.jpg" alt="Yarı saydam sohbet penceresi ve mesaj düğmeleri"></p>

### 🌐 Chat çevirisi

- **Gelen mesajlar.** Kanal için otomatik çeviriyi aç veya tek bir mesajın üzerine gelip çevir. Çeviriyi orijinal mesajın altında oku.
- **Senin mesajların.** **Gönder** düğmesinin yanındaki çeviriyi aç. **Enter** ile çeviriyi önizle, **Shift + Enter** ile yeni satıra geç. Mesaj otomatik gönderilmez.
- **Tercihler.** Google Çeviri veya DeepL’i seç. İstediğin dilleri otomatik çeviriden hariç tut, adların ve oyun terimlerinin olduğu gibi kalmasını sağla.

<p align="center"><img src="assets/kcf/translation-tr.jpg" alt="İspanyolca, İngilizce, Fransızca ve İtalyanca sohbet mesajlarının altında Türkçe çeviriler"></p>

### 🛡️ Reklam engelleyici

Yayınları reklamsız oynatmayı dener. (Deneysel)

<a id="install-tr"></a>

### 🚀 Kurulum

1. [Tampermonkey](https://www.tampermonkey.net/) veya [Violentmonkey](https://violentmonkey.github.io/) kur.
2. [KickChatFeatures’ı kur](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js) bağlantısına tıkla ve açılan ekranda kurulumu onayla.
3. [Kick](https://kick.com/) üzerinde bir kanal aç ve üst çubuktaki KickChatFeatures simgesine tıkla.

<p align="center"><a href="https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js"><img src="assets/kcf/install-tr.svg" width="244" alt="KickChatFeatures’ı kur"></a></p>

### 📄 Lisans ve gizlilik

**[GPL-3.0](LICENSE)** · [KaganB](https://github.com/KagaanB) tarafından Claude ile birlikte geliştirildi. Kick ile resmî bir bağlantısı yoktur.

Geçmişin, favorilerin ve ayarların tarayıcında kalır. Yalnızca tarayıcının kaydettiği mesajları görebilirsin. Çeviriyi kullanırsan ilgili metin Google Çeviri veya DeepL’e gönderilir.

---

<sub>Demo screenshots with sample messages · Örnek mesajlarla hazırlanmış ekran görüntüleri · [Background photo / Arka plan](https://images.unsplash.com/photo-1470770841072-f978cf4d019e) · [Unsplash](https://unsplash.com/license)</sub>
