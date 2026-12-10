# Aura Ultra Premium — Chrome New Tab Dashboard

<p align="center">
  <img src="assets/readme_assets/header.svg" alt="Aura Ultra Premium" width="100%" />
</p>

<p align="center">
  <a href="https://developer.chrome.com/docs/extensions/mv3/"><img src="https://img.shields.io/badge/Chrome%20Extension-MV3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Chrome Extension MV3"></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"></a>
  <a href="https://developer.chrome.com/docs/extensions/mv3/manifest/"><img src="https://img.shields.io/badge/Manifest-V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Manifest V3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="License"></a>
</p>

---

## 🎯 Overview

**Aura Ultra Premium** is a sleek, modern Chrome extension that replaces your default New Tab page with a premium, glassmorphism-inspired dashboard designed for **focus, productivity, and style**.

Enjoy a polished browsing experience with a live clock, personalized greetings, quick access shortcuts, a todo list, notes, a Pomodoro timer, and fully customizable themes and backgrounds.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎨 **Glassmorphism UI** | Beautiful frosted-glass aesthetic with depth and blur effects |
| 🕐 **Live Clock & Greeting** | Real-time clock with dynamic, time-aware personalized greetings |
| 🔍 **Quick Search Integration** | Instant search from the new tab page |
| 🔗 **Customizable Shortcuts** | Add, edit, reorder quick-access links to your favorite sites |
| ✅ **Task List** | Daily productivity tracker with checkboxes |
| 📝 **Scratchpad / Notes** | Quick notes area, persists locally |
| ⏱️ **Pomodoro Timer** | Focus & break modes with configurable durations |
| 🌓 **Light & Dark Themes** | System-aware or manual theme switching |
| 🖼️ **Custom Backgrounds** | Upload your own images or use built-in presets |
| 💾 **Data Export/Import/Reset** | Backup, restore, or wipe your settings instantly |

---

## 🚀 Installation

### From Source (Developer Mode)

1. **Download/Clone** this repository to your computer
2. Open Google Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** (top-left)
5. Select the extension folder (this directory)
6. Open a new tab and enjoy **Aura Ultra Premium**!

---

## 📁 Project Structure

```
newtab-dashboard/
├── manifest.json        # Extension configuration (MV3)
├── index.html           # Main UI layout & styling
├── app.js               # Extension logic & interactivity
├── assets/              # Icons, backgrounds, fonts (optional)
└── README.md
```

### Key Files

| File | Purpose |
|------|---------|
| `manifest.json` | MV3 manifest: permissions, icons, background scripts, content security policy |
| `index.html` | Semantic HTML5 structure, glassmorphism CSS, responsive layout |
| `app.js` | Clock, greetings, shortcuts CRUD, tasks, notes, Pomodoro, theme/background manager, storage sync |

---

## 📖 Usage

| Action | How-To |
|--------|--------|
| **Add Shortcut** | Click `+` button → enter name & URL → save |
| **Edit/Delete** | Hover shortcut → click edit (✏️) or delete (🗑️) |
| **Manage Tasks** | Click task input → type → Enter to add; click checkbox to complete |
| **Take Notes** | Type in scratchpad area → saves automatically as you type |
| **Pomodoro** | Use the timer's Start / Break / Reset buttons |
| **Switch Theme** | Click ☀️/🌙 toggle in header |
| **Change Background** | Click 🖼️ to restore the default abstract wallpaper |
| **Backup Data** | Settings → **Export** → saves JSON file |
| **Restore Data** | Settings → **Import** → select JSON file |
| **Reset All** | Settings → **Reset** → confirm (irreversible) |

---

## 🔒 Privacy

- **100% Local Storage** — All preferences, tasks, notes, and shortcuts stored in your browser via `chrome.storage.local`
- **No Analytics or Tracking** — No analytics, no tracking, no accounts
- **Network Use Is Opt-In and Visible** — the only outbound requests are the optional speed test (`speed.cloudflare.com`, `www.google.com`) and site favicons (`icons.duckduckgo.com`). They are the sole entries in the CSP `connect-src` in `manifest.json`.
- **Minimal Permissions** — only `storage`. No `alarms`, `notifications`, or `activeTab` are requested.
- **Open Source** — Audit the code yourself

---

## 🛠️ Development

### Prerequisites
- Google Chrome (latest stable)
- Basic knowledge of HTML/CSS/JS

### Making Changes
1. Edit files under `index.html`, `app/`, or `manifest.json`
2. Go to `chrome://extensions`
3. Click **Refresh** (🔄) on the extension card
4. Open a new tab to test

### Manifest V3 Notes
- Service worker (`background.js`) for install-time defaults and badge updates
- `chrome.storage.local` for persistence
- CSP-compliant inline scripts avoided

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

---

## 👏 Credits

Designed and developed by **Tekulapalli Abhiram**  
[@abhiram-tekulapalli](https://github.com/abhiram-tekulapalli)

---

<p align="center">
  <img src="assets/readme_assets/footer.svg" alt="Footer" width="100%" />
</p>