<div align="center">
  <h1>KickChatFeatures</h1>
  <p><strong>Kick.com için kapsamlı sohbet aracı: kullanıcı bazlı sohbet geçmişi, yanıt zincirleri, tam ekran sütun ve cam efektli pop-up sohbet ile anlık mesaj çevirisi.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/S%C3%BCr%C3%BCm-1.42.2-53fc18?style=flat-square&logo=tampermonkey&logoColor=black" alt="Sürüm">
    <img src="https://img.shields.io/badge/Platform-Kick.com-0b0e0f?style=flat-square" alt="Platform">
    <img src="https://img.shields.io/badge/Diller-TR%20%7C%20EN%20%7C%20PT%20%7C%20DE%20%7C%20FR%20%7C%20IT%20%7C%20JA-blue?style=flat-square" alt="Diller">
  </p>

  <p>
    <a href="https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js">
      <img src="https://img.shields.io/badge/Eklentiyi_Kur-53fc18?style=for-the-badge&logo=tampermonkey&logoColor=black" alt="Eklentiyi Kur">
    </a>
  </p>

  <p><a href="README.md">🇺🇸 Read in English</a></p>
</div>

---

## ✨ Özellikler

### 📜 Kullanıcı Bazlı Sohbet Geçmişi ve Yanıt Zincirleri
* **Nick'e Tıklayarak Geçmiş Görünümü:** Kick sohbetindeki (veya sabitlenmiş mesajlardaki) herhangi bir kullanıcı adına tıkladığında, o kişinin kayıtlı mesajları Kick'in profil kartının hemen altında açılır.
* **Yanıt Zinciri Penceresi:** Yanıt içeren bir mesaja tıkladığında konuşmanın öncesini (yanıtlanan mesajları) ve sonrasını (gelen yanıtları) zincir halinde görebilirsin.
* **Kanallar Arası Favoriler:** Beğendiğin mesajları `★` simgesiyle favorilere ekleyip tüm kanallardaki favori mesajlarını tek pencereden yönetebilirsin.
* **7TV ve Emote Desteği:** Kanaldaki ve 7TV'deki emote'ları otomatik tanır; çift yazı/tekrar sorunlarını ayıklayarak panelde görsel olarak gösterir.
* **Çoklu Sekme Liderliği:** Aynı kanalı birden fazla sekmede açtığında kayıt görevini tek bir "lider" sekme üstlenir; mesajlar ikiye katlanmaz ve kayıtlar ezilmez.
* **Gizlilik ve Saklama Kontrolü:** Varsayılan olarak yalnızca kendi hesaplarının mesajlarını (sınırsız) kaydeder; kanal bazında *"Herkesin mesajını kaydet"* anahtarını açarak diğer kullanıcıları da kaydedebilirsin.
* **Dışa Aktarma ve Yedekleme:** Tek bir kullanıcının veya tüm kanalın sohbet geçmişini `.txt` olarak indirebilir; tüm verileri ve ayarları `.json` dosyasıyla yedekleyip geri yükleyebilirsin.

### 🖥️ Tam Ekran Sohbet Modları
* **Sütun Sohbet:** Tam ekranda sohbeti oynatıcının yanında sütun olarak açar; genişlik (*Dar, Varsayılan, Geniş, Maksimum*), konum (*Sol / Sağ*) ve kayma animasyonlarıyla özelleştirilebilir.
* **Cam Efektli Pop-Up Sohbet:** Tam ekran videonun üzerinde yarı saydam, bulanık cam (`backdrop-filter`) görünümünde yüzen bir sohbet penceresi sunar; boyut, köşe konumu, saydamlık, bulanıklık ve sürükleme/boyutlandırma kilitleri ayarlanabilir.

### 🌐 Anlık Çeviri
* **Kanal Bazlı Kullanım:** Açık olduğu kanalda yabancı dildeki mesajların altına çeviri satırı ekler.
* **33 Hedef Dil:** Varsayılan olarak panel diline çevirir; istersen 33 dil arasından bağımsız bir hedef dil seçebilirsin. Emote adları, bağlantılar ve `@etiketler` çeviri isteğine gönderilmez.

### 🌍 Çoklu Dil Desteği ve Kısa Rehber
* Arayüz dili **Türkçe, İngilizce, Portekizce, Almanca, Fransızca, İtalyanca ve Japonca** dillerini destekler (tarayıcı diline göre otomatik seçilir).
* Paneldeki `?` düğmesinden açılabilen adımlı **Kısa Rehber** ve logoya tıklayınca açılan **Sürüm Notları** penceresi içerir.

---

## 🚀 Kurulum

1. Tarayıcına bir userscript yöneticisi kur:
   * **Chrome / Edge / Brave:** [Tampermonkey](https://www.tampermonkey.net/) veya [Violentmonkey](https://violentmonkey.github.io/)
   * **Firefox:** [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) veya [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/)
2. **[KickChatFeatures'ı kurmak için buraya tıkla](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js)**
3. Yöneticinin açtığı kurulum ekranında **Kur / Install** seçeneğine tıkla.
4. [Kick.com](https://kick.com/) üzerinde bir kanal açtığında üst menü çubuğunda (tam ekran veya tiyatro modunda ise oynatıcı çubuğunda) **KickChatFeatures** simgesini göreceksin.

> **Otomatik Güncelleme:** Betikte `@updateURL` ve `@downloadURL` tanımlı olduğu için Tampermonkey yeni sürümleri bu depodan otomatik kontrol edip güncelleyecektir.

---

## 🔒 Gizlilik ve Veri Saklama

* **Tamamen Yerel Depolama:** Tüm sohbet kayıtları, favoriler ve tercihler tarayıcındaki userscript depolamasında (`GM_getValue`) tutulur; harici bir sunucuya gönderilmez.
* **Anlık Çeviri:** Varsayılan olarak kapalıdır. Bir kanalda açıldığında yalnızca gelen mesajların düz metni (emote adları, bağlantılar ve `@etiketler` hariç) `translate.googleapis.com` servisine gönderilir.

---

## 🤝 Geliştiriciler

**KaganB** *(Co-developed with Claude)*[cite: 1]