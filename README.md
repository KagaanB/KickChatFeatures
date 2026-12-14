<p align="center"><img src="assets/kcf/logo.png" width="72" alt="KickChatFeatures"></p>
<h1 align="center">KickChatFeatures</h1>

<p align="center">
  Keep chat on screen, follow replies and find messages you missed on Kick.<br>
  Kick’te sohbeti ekranda tut, yanıtları takip et ve kaçırdığın mesajları bul.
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
  <a href="#english">🇬🇧 English</a> · <a href="#türkçe">🇹🇷 Türkçe</a> · <a href="#installation">Installation</a> · <a href="#kurulum">Kurulum</a> · <a href="https://github.com/KagaanB/KickChatFeatures/releases">Releases</a> · <a href="https://github.com/KagaanB/KickChatFeatures/issues">Issues</a>
</p>

## English

<p align="center"><img src="assets/kcf/live-en.jpg" alt="Floating chat with a Spanish message translated into English and inline message controls"></p>

**Fullscreen chat** · Dock chat on either side of the stream or float it over the video. Drag the window, resize it and adjust its transparency and blur.

**Live translation** · Read translations below the original messages. Hover over any message to translate just that line, copy it or save it to favorites.

### Who said what?

Click a username to see their saved messages under the Kick profile card. Click a reply to see the original message and the replies that followed.

<p align="center"><img src="assets/kcf/history-en.jpg" alt="Message history for mira and a five-message reply chain"></p>

### Search, favorites and translation

<details>
<summary><b>🔎 Search all channels</b></summary>

Remember just one word? Search saved chat by keyword, channel, username or date. Narrow it down to replies or favorites.

<p align="center"><img src="assets/kcf/search-en.jpg" alt="Searching saved messages for lake"></p>

</details>

<details>
<summary><b>⭐ Browse favorites by channel</b></summary>

Star a message in live chat and find it later in the channel list.

<p align="center"><img src="assets/kcf/stars-en.jpg" alt="Favorites grouped by channel"></p>

</details>

<details>
<summary><b>💬 See surrounding messages and translate a draft</b></summary>

Open a search result’s context to view up to 10 saved messages on either side. To write back in another language, open the translator next to **Send** and press **Enter** to preview. You decide when to send.

<p align="center"><img src="assets/kcf/preview-en.jpg" alt="Conversation context and draft translation"></p>

</details>

### Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. [Install KickChatFeatures](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js) and confirm in your userscript manager.
3. Open a channel on [Kick](https://kick.com/) and click the KickChatFeatures icon in the top bar.

**Privacy** · History, favorites and settings stay in your browser. Translation is optional and sends text to Google Translate or DeepL. Previewing a draft never posts it to chat.

<details>
<summary>More features and settings</summary>

- Check recording status and storage by channel. History only includes messages saved by your browser.
- Export chat logs as TXT or back up and restore your data as JSON.
- Choose from seven interface languages. Set translation per channel and keep custom words untranslated.
- Try the experimental ad blocker. Some ads may still appear.

</details>

---

## Türkçe

<p align="center"><img src="assets/kcf/live-tr.jpg" alt="Tam ekran yayında cam efektli sohbet, Türkçeye çevrilen mesaj ve satır içi düğmeler"></p>

**Tam ekran sohbet** · Sohbeti yayının sağına veya soluna yerleştir. İstersen videonun üzerinde yüzen pencereyi kullan. Konumunu, boyutunu, saydamlığını ve bulanıklığını ayarla.

**Anlık çeviri** · Çevirileri orijinal mesajların altında oku. Tek bir mesajı çevirmek, kopyalamak veya favorilere eklemek için üzerine gel.

### Kim kime ne yazmıştı?

Kullanıcı adına tıkla, Kick profil kartının altında o kişinin kayıtlı mesajlarını gör. Bir yanıta tıklayarak ilk mesajdan sonraki yanıtlara kadar konuşmayı takip et.

<p align="center"><img src="assets/kcf/history-tr.jpg" alt="mira kullanıcısının mesaj geçmişi ve beş mesajlık yanıt zinciri"></p>

### Arama, favoriler ve çeviri

<details>
<summary><b>🔎 Tüm kanallarda ara</b></summary>

Sadece bir kelimeyi mi hatırlıyorsun? Kayıtlı sohbetlerde kelime, kanal, kullanıcı veya tarihe göre ara. İstersen yalnızca yanıtları ya da favorileri göster.

<p align="center"><img src="assets/kcf/search-tr.jpg" alt="Göl kelimesi için arama sonuçları"></p>

</details>

<details>
<summary><b>⭐ Favorilerini kanala göre görüntüle</b></summary>

Canlı sohbette yıldızladığın mesajları tek pencerede kanallara göre görüntüle.

<p align="center"><img src="assets/kcf/stars-tr.jpg" alt="Kanallara göre favoriler"></p>

</details>

<details>
<summary><b>💬 Konuşmanın bağlamını gör ve göndermeden önce çevir</b></summary>

Arama sonucunun yanındaki bağlam düğmesiyle önceki ve sonraki 10’ar kayıtlı mesaja bak. Başka dilde yanıt yazmak için **Gönder** yanındaki çeviriyi açıp **Enter** ile önizle. Mesajı ne zaman göndereceğine sen karar verirsin.

<p align="center"><img src="assets/kcf/preview-tr.jpg" alt="Konuşma bağlamı ve çeviri önizlemesi"></p>

</details>

<p align="center"><a href="https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js"><img src="assets/kcf/install-tr.svg" width="244" alt="KickChatFeatures’ı kur"></a></p>

### Kurulum

1. [Tampermonkey](https://www.tampermonkey.net/) veya [Violentmonkey](https://violentmonkey.github.io/) kur.
2. [KickChatFeatures’ı kur](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js) bağlantısına tıkla ve açılan ekranda kurulumu onayla.
3. [Kick](https://kick.com/) üzerinde bir kanal aç ve üst çubuktaki KickChatFeatures simgesine tıkla.

**Gizlilik** · Sohbet geçmişin, favorilerin ve ayarların tarayıcında kalır. İsteğe bağlı çeviri özelliği metni Google Çeviri veya DeepL’e gönderir. Önizleme, mesajını sohbette paylaşmaz.

<details>
<summary>Diğer özellikler ve ayarlar</summary>

- Kayıt durumunu ve kanalların ne kadar yer kapladığını gör. Geçmişte yalnızca tarayıcının kaydettiği mesajlar bulunur.
- Sohbeti TXT olarak dışa aktar. Verilerini JSON olarak yedekle ve geri yükle.
- Yedi arayüz dilinden birini seç. Çeviriyi her kanal için ayrı ayarla ve çevrilmesini istemediğin kelimeleri belirle.
- Deneysel reklam engelleyiciyi dene. Bazı reklamlar görünmeye devam edebilir.

</details>

---

**[KaganB](https://github.com/KagaanB)** · Co-developed with Claude / Claude ile birlikte geliştirildi · [GPL-3.0](LICENSE)

Unofficial project, unaffiliated with Kick. / Kick ile resmî bir bağlantısı yoktur.

<sub>Demo screenshots with sample messages · Örnek mesajlarla hazırlanmış ekran görüntüleri · [Background photo / Arka plan](https://images.unsplash.com/photo-1470770841072-f978cf4d019e) · [Unsplash](https://unsplash.com/license)</sub>
