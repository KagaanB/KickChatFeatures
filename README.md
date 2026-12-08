<div align="center">
  <img src="assets/logo.png" alt="KickChatFeatures Logo" width="140">
  <h1>KickChatFeatures</h1>
  <p><strong>Your chat toolkit for Kick.com — history, reply chains, fullscreen chat, live translation and an experimental ad blocker.</strong></p>
  <p><em>Kick.com için sohbet araç seti — geçmiş, yanıt zincirleri, tam ekran sohbet, anlık çeviri ve deneysel reklam engelleyici.</em></p>

  <p>
    <img src="https://img.shields.io/badge/Version-1.47.8-53fc18?style=flat-square&logo=tampermonkey&logoColor=black" alt="Version">
    <img src="https://img.shields.io/badge/Platform-Kick.com-0b0e0f?style=flat-square" alt="Platform">
    <img src="https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square" alt="License">
    <img src="https://img.shields.io/badge/UI-TR%20%7C%20EN%20%7C%20PT%20%7C%20DE%20%7C%20FR%20%7C%20IT%20%7C%20JA-8a8a8a?style=flat-square" alt="Languages">
  </p>

  <p>
    <a href="https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js">
      <img src="https://img.shields.io/badge/Install_%7C_Kur-53fc18?style=for-the-badge&logo=tampermonkey&logoColor=black" alt="Install">
    </a>
  </p>

  <p><a href="#english">🇬🇧 English</a> • <a href="#türkçe">🇹🇷 Türkçe</a></p>
</div>

---

<a id="english"></a>
## 🇬🇧 English

### ✨ What it does

| | |
|---|---|
| 📜 **Chat history** | Click any username to see their recorded messages right under Kick's profile card. |
| 🔗 **Reply chains** | Click a reply to follow the whole conversation, up and down. |
| ⭐ **Favorites** | Star messages and manage them from one window, across all channels. |
| 🖥️ **Fullscreen chat** | A column chat beside the player, or a translucent glass pop-up over the video. |
| 🌐 **Live translation** | Translates foreign-language messages under the original, per channel, into 33 languages. |
| 🛡️ **Ad Blocker** *(experimental)* | Tries to play streams without ads. |
| 💾 **Export & backup** | `.txt` for logs, `.json` for a full backup and restore. |
| 🌍 **7 languages** | Turkish, English, Portuguese, German, French, Italian, Japanese. |

<details>
<summary><b>More details</b></summary>

- **History:** works from nicknames in chat and in pinned messages. Learns channel and 7TV emotes and shows them properly.
- **Recording:** by default only *your own* messages are recorded, with no limit. Turn on *"Record everyone's messages"* per channel if you want others too.
- **Multi-tab:** if the same channel is open in several tabs, one tab records, so nothing is duplicated or overwritten. Data is written every 15 seconds and immediately when you leave the page; failed saves are retried.
- **Column chat:** width (Narrow, Default, Wide, Max) and side (Left / Right) are adjustable.
- **Pop-up chat:** adjustable size, corner, opacity and blur, with drag/resize locks.
- **Translation:** off by default, switched on per channel. Emote names, links and `@mentions` are never sent. Choose Google or DeepL.
- **Ad Blocker:** open it from the shield icon in the control window (green = on, red = off) and reload the page after turning it on. An optional *Debug info* label shows its status in the corner of the stream. It relies on how Kick serves streams, so it may stop working if Kick changes things.
- **Built in:** a step-by-step guided tour and release notes (click the logo).

</details>

### 🚀 Installation

1. Install a userscript manager:
   - **Chrome / Edge / Brave:** [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/)
   - **Firefox:** [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) or [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/)
2. **[Click here to install KickChatFeatures](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js)** and confirm in your manager.
3. Open any channel on [Kick.com](https://kick.com/). The **KickChatFeatures** icon appears in the top bar (and on the player bar in theater / fullscreen mode). A short tour starts on first launch.

> **Auto-update:** the script has `@updateURL` / `@downloadURL`, so your manager updates it from this repository.

### 🔒 Privacy

- **Everything stays in your browser.** Chat logs, favorites and settings are saved in your userscript storage. There is no server of ours and nothing is uploaded.
- **Live translation** is off by default. When on, only the plain text of incoming messages (no emotes, links or `@mentions`) goes to the service you chose (Google Translate or DeepL). A DeepL key, if you add one, stays in your browser.
- **Ad Blocker** is off by default. When on, it asks Kick's own public channel API for your stream's playback address, using your normal Kick session. Nothing else is collected or sent.
- No analytics, no tracking.

### ❓ Good to know

- Unofficial fan-made tool. Not affiliated with or endorsed by Kick.
- It works on top of Kick's website, so a Kick update can temporarily break a feature. Please open an [issue](https://github.com/KagaanB/KickChatFeatures/issues) if something stops working.

### 📄 License

Released under the **[GNU GPL v3.0](LICENSE)**. You are free to use, study, modify and share it. If you share a modified version, it must stay open under the same license and keep credit to the original author.

---

<a id="türkçe"></a>
## 🇹🇷 Türkçe

### ✨ Ne yapar?

| | |
|---|---|
| 📜 **Sohbet geçmişi** | Herhangi bir kullanıcı adına tıkla, kayıtlı mesajları Kick'in profil kartının hemen altında aç. |
| 🔗 **Yanıt zincirleri** | Bir yanıta tıkla, konuşmanın öncesini ve sonrasını takip et. |
| ⭐ **Favoriler** | Mesajları yıldızla, tüm kanallardakileri tek pencereden yönet. |
| 🖥️ **Tam ekran sohbet** | Oynatıcının yanında sütun sohbet ya da videonun üstünde yarı saydam cam efektli pop-up sohbet. |
| 🌐 **Anlık çeviri** | Yabancı dildeki mesajların altına çeviri ekler; kanal bazlı, 33 dil. |
| 🛡️ **Reklam Engelleyici** *(deneysel)* | Yayınları reklamsız oynatmayı dener. |
| 💾 **Dışa aktarma ve yedek** | Kayıtlar için `.txt`, tam yedek ve geri yükleme için `.json`. |
| 🌍 **7 dil** | Türkçe, İngilizce, Portekizce, Almanca, Fransızca, İtalyanca, Japonca. |

<details>
<summary><b>Daha fazla ayrıntı</b></summary>

- **Geçmiş:** sohbetteki ve sabitlenmiş mesajlardaki kullanıcı adlarından çalışır. Kanal ve 7TV emote'larını öğrenip düzgün gösterir.
- **Kayıt:** varsayılan olarak yalnızca *kendi* mesajların sınırsız kaydedilir. Başkalarını da kaydetmek için kanal bazında *"Herkesin mesajını kaydet"* anahtarını aç.
- **Çoklu sekme:** aynı kanal birden fazla sekmede açıksa kaydı tek sekme yapar; mesajlar ikiye katlanmaz, kayıtlar ezilmez. Veriler 15 saniyede bir ve sayfadan çıkarken hemen yazılır; başarısız kayıt yeniden denenir.
- **Sütun sohbet:** genişlik (Dar, Varsayılan, Geniş, Maksimum) ve konum (Sol / Sağ) ayarlanabilir.
- **Pop-up sohbet:** boyut, köşe, saydamlık ve bulanıklık ayarlanır; sürükleme/boyutlandırma kilitleri vardır.
- **Çeviri:** varsayılan kapalı, kanal bazında açılır. Emote adları, bağlantılar ve `@etiketler` gönderilmez. Google veya DeepL seçilebilir.
- **Reklam Engelleyici:** kontrol penceresindeki kalkan simgesinden açılır (yeşil = açık, kırmızı = kapalı); açtıktan sonra sayfayı yenile. İsteğe bağlı *Hata ayıklama bilgisi* yayının köşesinde durumunu gösterir. Kick'in yayın sunma şekline bağlıdır; Kick değişiklik yaparsa çalışmayabilir.
- **Yerleşik:** adım adım rehber ve sürüm notları (logoya tıkla).

</details>

### 🚀 Kurulum

1. Bir userscript yöneticisi kur:
   - **Chrome / Edge / Brave:** [Tampermonkey](https://www.tampermonkey.net/) veya [Violentmonkey](https://violentmonkey.github.io/)
   - **Firefox:** [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) veya [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/)
2. **[KickChatFeatures'ı kurmak için buraya tıkla](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js)** ve yöneticide onayla.
3. [Kick.com](https://kick.com/)'da bir kanal aç. **KickChatFeatures** simgesi üst çubukta (tiyatro / tam ekranda oynatıcı çubuğunda) görünür. İlk açılışta kısa bir tur başlar.

> **Otomatik güncelleme:** betikte `@updateURL` / `@downloadURL` tanımlı olduğundan yöneticin güncellemeleri bu depodan alır.

### 🔒 Gizlilik

- **Her şey tarayıcında kalır.** Sohbet kayıtları, favoriler ve ayarlar userscript depolamasında tutulur. Bize ait bir sunucu yoktur, hiçbir şey yüklenmez.
- **Anlık çeviri** varsayılan kapalıdır. Açıkken yalnızca gelen mesajların düz metni (emote, bağlantı ve `@etiket` hariç) seçtiğin servise (Google Çeviri veya DeepL) gider. DeepL anahtarı eklersen tarayıcında kalır.
- **Reklam Engelleyici** varsayılan kapalıdır. Açıkken normal Kick oturumunla Kick'in kendi herkese açık kanal API'sinden yayının oynatma adresini ister. Başka hiçbir şey toplanmaz ya da gönderilmez.
- Analitik ve izleme yoktur.

### ❓ Bilmekte fayda var

- Resmî olmayan bir hayran yapımı araçtır; Kick ile bağlantısı yoktur, onaylanmamıştır.
- Kick'in web sitesinin üstünde çalıştığı için Kick güncellemesi bir özelliği geçici olarak bozabilir. Bir şey çalışmazsa [issue](https://github.com/KagaanB/KickChatFeatures/issues) açabilirsin.

### 📄 Lisans

**[GNU GPL v3.0](LICENSE)** ile yayınlanmıştır. Kullanmak, incelemek, değiştirmek ve paylaşmak serbesttir. Değiştirilmiş bir sürümü paylaşırsan aynı lisansla açık kalmalı ve özgün yazara atıf korunmalıdır.

---

## 🤝 Credits / Geliştiriciler

**KaganB** — *co-developed with Claude / Claude ile birlikte geliştirildi*
