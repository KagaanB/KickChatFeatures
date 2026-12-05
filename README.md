<div align="center">
  <h1>KickChatFeatures</h1>
  <p><strong>A comprehensive toolkit for Kick.com: per-user chat history, reply chains, fullscreen column & liquid-glass pop-up chat, and live message translation.</strong></p>

  <p><a href="README.tr.md">🇹🇷 Türkçe Açıklama</a></p>
  
  <h1>KickChatFeatures</h1>
  <p><strong>A comprehensive toolkit for Kick.com: per-user chat history, reply chains, fullscreen column & liquid-glass pop-up chat, and live message translation.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Version-1.42.2-53fc18?style=flat-square&logo=tampermonkey&logoColor=black" alt="Version">
    <img src="https://img.shields.io/badge/Platform-Kick.com-0b0e0f?style=flat-square" alt="Platform">
    <img src="https://img.shields.io/badge/Languages-TR%20%7C%20EN%20%7C%20PT%20%7C%20DE%20%7C%20FR%20%7C%20IT%20%7C%20JA-blue?style=flat-square" alt="Languages">
  </p>

  <p>
    <a href="https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js">
      <img src="https://img.shields.io/badge/Install_Userscript-53fc18?style=for-the-badge&logo=tampermonkey&logoColor=black" alt="Install Userscript">
    </a>
  </p>
</div>

---

## ✨ Features

### 📜 Per-User Chat History & Reply Chains
* **Click Any Nickname:** Click a username in Kick chat (or pinned messages) to view their recorded messages right beneath Kick's native profile card.
* **Reply Chain Viewer:** Click on any reply message to trace the full conversation thread upward (parent messages) and downward (responses).
* **Cross-Channel Favorites:** Star (`★`) important messages to collect them in a unified Favorites window across all channels.
* **7TV & Emote Support:** Learns channel and 7TV emotes automatically, rendering them cleanly inside the history panel without duplicate text.
* **Smart Multi-Tab Recording:** Uses tab leadership election so opening the same stream in multiple tabs never duplicates messages or overwrites storage.
* **Privacy & Storage Control:** Records only your own messages by default (with unlimited retention); toggle *"Record everyone's messages"* per channel when needed.
* **Export & Backup:** Export individual user logs or full channel chat logs as `.txt`, and back up/restore all settings and history as `.json`.

### 🖥️ Fullscreen Chat Modes
* **Column Chat:** Brings the native chat panel beside the video player in fullscreen mode with customizable width (*Narrow, Default, Wide, Max*), side placement (*Left / Right*), and smooth slide animations.
* **Liquid-Glass Pop-Up Chat:** A floating, translucent glass overlay (`backdrop-filter`) over the fullscreen video with adjustable opacity, blur, preset sizes, corner snapping, and drag/resize locks.

### 🌐 Live Translation
* **Per-Channel Toggle:** Automatically appends a translated line below foreign-language messages in chat.
* **33 Target Languages:** Translates into your panel language by default, or choose any of 33 supported languages independently. Emote names, links, and `@mentions` are excluded from translation requests.

### 🌍 Multi-Language UI & Built-in Tour
* Full interface localization in **Turkish, English, Portuguese, German, French, Italian, and Japanese** (auto-detected from browser settings).
* Includes an interactive step-by-step **Quick Guide** (`?` button) and **Release Notes** viewer.

---

## 🚀 Installation

1. Install a userscript manager in your browser:
   * **Chrome / Edge / Brave:** [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/)
   * **Firefox:** [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) or [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/)
2. **[Click here to install KickChatFeatures](https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js)**
3. Click **Install** when your userscript manager prompts you.
4. Open any channel on [Kick.com](https://kick.com/) — the **KickChatFeatures** icon will appear in the top navigation bar (and on the player bar in theater/fullscreen mode).

> **Auto-Updates:** Configured with `@updateURL` and `@downloadURL`, so Tampermonkey will automatically check for and install future updates from this repository.

---

## 🔒 Privacy & Data Storage

* **100% Local Storage:** All chat logs, favorites, and preferences are stored locally inside your browser's userscript storage (`GM_getValue`). Nothing is uploaded to any external server.
* **Live Translation:** Disabled by default. When enabled for a channel, only the plain text of incoming messages (excluding emotes, URLs, and `@mentions`) is sent to `translate.googleapis.com`.

---

## 🤝 Credits

Developed by **KaganB** *(Co-developed with Claude)*.
