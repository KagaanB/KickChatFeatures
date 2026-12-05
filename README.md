<div align="center">
  <img src="assets/logo.png" alt="KickChatFeatures Logo" width="140">
  <h1>KickChatFeatures</h1>
  <p><strong>A comprehensive toolkit for Kick.com: per-user chat history, reply chains, fullscreen column &amp; liquid-glass pop-up chat, and live message translation.</strong></p>
  <p><em>Kick.com için kapsamlı sohbet aracı: kullanıcı bazlı sohbet geçmişi, yanıt zincirleri, tam ekran sütun ve cam efektli pop-up sohbet ile anlık mesaj çevirisi.</em></p>

  <p>
    <img src="https://img.shields.io/badge/Version-1.42.2-53fc18?style=flat-square&amp;logo=tampermonkey&amp;logoColor=black" alt="Version">
    <img src="https://img.shields.io/badge/Platform-Kick.com-0b0e0f?style=flat-square" alt="Platform">
    <img src="https://img.shields.io/badge/Languages-TR%20%7C%20EN%20%7C%20PT%20%7C%20DE%20%7C%20FR%20%7C%20IT%20%7C%20JA-blue?style=flat-square" alt="Languages">
  </p>

  <p>
    <a href="https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js">
      <img src="https://img.shields.io/badge/Install_Userscript-53fc18?style=for-the-badge&amp;logo=tampermonkey&amp;logoColor=black" alt="Install Userscript">
    </a>
  </p>

  <p><a href="#english">English</a> • <a href="#türkçe">Türkçe</a></p>
</div>

---

<a id="english"></a>
## 🇬🇧 English

### ✨ Features

#### 📜 Per-User Chat History &amp; Reply Chains
* **Click Any Nickname:** Click a username in Kick chat (or pinned messages) to view their recorded messages right beneath Kick's native profile card.
* **Reply Chain Viewer:** Click on any reply message to trace the full conversation thread upward (parent messages) and downward (responses).
* **Cross-Channel Favorites:** Star (`★`) important messages to collect them in a unified Favorites window across all channels.
* **7TV &amp; Emote Support:** Learns channel and 7TV emotes automatically, rendering them cleanly inside the history panel without duplicate text.
* **Smart Multi-Tab Recording:** Uses tab leadership election so opening the same stream in multiple tabs never duplicates messages or overwrites storage.
* **Privacy &amp; Storage Control:** Records only your own messages by default (with unlimited retention); toggle *"Record everyone's messages"* per channel when needed.
* **Export &amp; Backup:** Export individual user logs or full channel chat logs as `.txt`, and back up/restore all settings and history as `.json`.

#### 🖥️ Fullscreen Chat Modes
* **Column Chat:** Brings the native chat panel beside the video player in fullscreen mode with customizable width (*Narrow, Default, Wide, Max*), side placement (*Left / Right*), and smooth slide animations.
* **Liquid-Glass Pop-Up Chat:** A floating, translucent glass overlay (`backdrop-filter`) over the fullscreen video with adjustable opacity, blur, preset sizes, corner snapping, and drag/resize locks.

#### 🌐 Live Chat Translation
* **Per-Channel Toggle:** Automatically appends a translated line below foreign-language messages in chat.
* **33 Target Languages:** Translates into your panel language by default, or choose any of 33 supported languages independently. Emote names, links, and `@mentions` are excluded from translation requests.

#### 🌍 Multi-Language UI &amp; Built-in Tour
* Full interface localization in **Turkish, English, Portuguese, German, French, Italian, and Japanese** (auto-detected from browser settings).
* Includes an interactive step-by-step **Quick Guide** (`?` button) and **Release Notes** viewer.

### 🚀 Installation

1. Install a userscript manager in your browser:
   * **Chrome / Edge / Brave:** [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/)
   * **Firefox:** [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) or [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/)
2. **[Click here to install KickChatFeatures](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js)**
3. Click **Install** when your userscript manager prompts you.
4. Open any channel on [Kick.com](https://kick.com/) — the **KickChatFeatures** icon will appear in the top navigation bar (and on the player bar in theater/fullscreen mode).

> **Auto-Updates:** Configured with `@updateURL` and `@downloadURL`, so Tampermonkey will automatically check for and install future updates from this repository.

### 🔒 Privacy &amp; Data Storage

* **100% Local Storage:** All chat logs, favorites, and preferences are stored locally inside your browser's userscript storage (`GM_getValue`). Nothing is uploaded to any external server.
* **Live Translation:** Disabled by default. When enabled for a channel, only the plain text of incoming messages (excluding emotes, URLs, and `@mentions`) is sent to `translate.googleapis.com`.

---

<a id="türkçe"></a>
## 🇹🇷 Türkçe

### ✨ Özellikler

#### 📜 Kullanıcı Bazlı Sohbet Geçmişi ve Yanıt Zincirleri
* **Nick'e Tıklayarak Geçmiş Görünümü:** Kick sohbetindeki (veya sabitlenmiş mesajlardaki) herhangi bir kullanıcı adına tıkladığında, o kişinin kayıtlı mesajları Kick'in profil kartının hemen altında açılır.
* **Yanıt Zinciri Penceresi:** Yanıt içeren bir mesaja tıkladığında konuşmanın öncesini (yanıtlanan mesajları) ve sonrasını (gelen yanıtları) zincir halinde görebilirsin.
* **Kanallar Arası Favoriler:** Beğendiğin mesajları `★` simgesiyle favorilere ekleyip tüm kanallardaki favori mesajlarını tek pencereden yönetebilirsin.
* **7TV ve Emote Desteği:** Kanaldaki ve 7TV'deki emote'ları otomatik tanır; çift yazı/tekrar sorunlarını ayıklayarak panelde görsel olarak gösterir.
* **Çoklu Sekme Liderliği:** Aynı kanalı birden fazla sekmede açtığında kayıt görevini tek bir "lider" sekme üstlenir; mesajlar ikiye katlanmaz ve kayıtlar ezilmez.
* **Gizlilik ve Saklama Kontrolü:** Varsayılan olarak yalnızca kendi hesaplarının mesajlarını (sınırsız) kaydeder; kanal bazında *"Herkesin mesajını kaydet"* anahtarını açarak diğer kullanıcıları da kaydedebilirsin.
* **Dışa Aktarma ve Yedekleme:** Tek bir kullanıcının veya tüm kanalın sohbet geçmişini `.txt` olarak indirebilir; tüm verileri ve ayarları `.json` dosyasıyla yedekleyip geri yükleyebilirsin.

#### 🖥️ Tam Ekran Sohbet Modları
* **Sütun Sohbet:** Tam ekranda sohbeti oynatıcının yanında sütun olarak açar; genişlik (*Dar, Varsayılan, Geniş, Maksimum*), konum (*Sol / Sağ*) ve kayma animasyonlarıyla özelleştirilebilir.
* **Cam Efektli Pop-Up Sohbet:** Tam ekran videonun üzerinde yarı saydam, bulanık cam (`backdrop-filter`) görünümünde yüzen bir sohbet penceresi sunar; boyut, köşe konumu, saydamlık, bulanıklık ve sürükleme/boyutlandırma kilitleri ayarlanabilir.

#### 🌐 Anlık Chat Çevirisi
* **Kanal Bazlı Kullanım:** Açık olduğu kanalda yabancı dildeki mesajların altına çeviri satırı ekler.
* **33 Hedef Dil:** Varsayılan olarak panel diline çevirir; istersen 33 dil arasından bağımsız bir hedef dil seçebilirsin. Emote adları, bağlantılar ve `@etiketler` çeviri isteğine gönderilmez.

#### 🌍 Çoklu Dil Desteği ve Kısa Rehber
* Arayüz dili **Türkçe, İngilizce, Portekizce, Almanca, Fransızca, İtalyanca ve Japonca** dillerini destekler (tarayıcı diline göre otomatik seçilir).
* Paneldeki `?` düğmesinden açılabilen adımlı **Kısa Rehber** ve logoya tıklayınca açılan **Sürüm Notları** penceresi içerir.

### 🚀 Kurulum

1. Tarayıcına bir userscript yöneticisi kur:
   * **Chrome / Edge / Brave:** [Tampermonkey](https://www.tampermonkey.net/) veya [Violentmonkey](https://violentmonkey.github.io/)
   * **Firefox:** [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) veya [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/)
2. **[KickChatFeatures'ı kurmak için buraya tıkla](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js)**
3. Yöneticinin açtığı kurulum ekranında **Kur / Install** seçeneğine tıkla.
4. [Kick.com](https://kick.com/) üzerinde bir kanal açtığında üst menü çubuğunda (tam ekran veya tiyatro modunda ise oynatıcı çubuğunda) **KickChatFeatures** simgesini göreceksin.

> **Otomatik Güncelleme:** Betikte `@updateURL` ve `@downloadURL` tanımlı olduğu için Tampermonkey yeni sürümleri bu depodan otomatik kontrol edip güncelleyecektir.

### 🔒 Gizlilik ve Veri Saklama

* **Tamamen Yerel Depolama:** Tüm sohbet kayıtları, favoriler ve tercihler tarayıcındaki userscript depolamasında (`GM_getValue`) tutulur; harici bir sunucuya gönderilmez.
* **Anlık Çeviri:** Varsayılan olarak kapalıdır. Bir kanalda açıldığında yalnızca gelen mesajların düz metni (emote adları, bağlantılar ve `@etiketler` hariç) `translate.googleapis.com` servisine gönderilir.

---

## 🤝 Credits / Geliştiriciler

**KaganB** *(Co-developed with Claude)*
