# SONORA — Premium Music Player

**CodeAlpha Frontend Development Internship — Task 4**

SONORA is a modern, responsive web music streaming application built with **HTML5**, **CSS3**, and **Vanilla JavaScript** powered by the **HTML5 Audio API**. It features a dark charcoal glassmorphic interface, 12 bundled royalty-free instrumental tracks with custom album artwork, dynamic search, persistent favorites, curated playlists, and full keyboard shortcut support.

---

## Features

- **Real HTML5 Audio Playback:** Play, pause, next/previous track, autoplay next track, and graceful audio error handling.
- **Interactive Seek & Volume Controls:** Click-and-drag progress bar scrubbing, real-time current/total duration formatting, volume slider, and mute/unmute toggle.
- **Shuffle & Repeat Modes:** Toggle shuffle playback and cycle repeat modes (`Off` → `Repeat Playlist` → `Repeat Current Song`).
- **Curated Playlists & Views:** Navigate seamlessly between **Home**, **Discover** (with genre filters), **Your Library**, **Favorites**, and individual **Playlist** views without page reloads.
- **Dynamic Search:** Filter tracks and playlists in real time by song title, artist, genre, or playlist name with a clean empty state.
- **Favorites & Listening History:** Save/remove favorites and track recently played songs with automatic `localStorage` persistence.
- **Keyboard Shortcuts:**
  - `Space` — Play / Pause (disabled while typing in search)
  - `→` — Seek forward 5 seconds
  - `←` — Seek backward 5 seconds
  - `↑` — Volume up (+10%)
  - `↓` — Volume down (-10%)
- **Responsive Design:** Adapts cleanly across desktop, laptop, tablet, and mobile viewports with a collapsible navigation drawer and sticky bottom player.

---

## Technologies Used

- **HTML5** (Semantic structure, ARIA accessibility labels, HTML5 Audio API)
- **CSS3** (CSS Grid, Flexbox, Custom Properties, Glassmorphism `backdrop-filter`, Keyframe animations, Media Queries)
- **Vanilla JavaScript (ES6+)** (Modular IIFE architecture, DOM manipulation, `localStorage` API, Pointer Events)

---

## Project Structure

```text
CodeAlpha_MusicPlayer/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── audio/          # 12 bundled royalty-free WAV tracks
│   └── images/         # 12 custom PNG album artworks
└── screenshots/
    ├── desktop-home.png
    ├── desktop-discover.png
    ├── tablet-view.png
    └── mobile-view.png
```

---

## Installation & Running Locally

1. **Clone or download** the repository:
   ```bash
   git clone <your-repository-url>
   cd CodeAlpha_MusicPlayer
   ```
2. **Start a local static server** (recommended for reliable audio range/metadata handling):
   ```bash
   # Using Python 3
   python -m http.server 8000
   ```
   Or using Node.js:
   ```bash
   npx serve .
   ```
3. Open your browser and visit `http://localhost:8000`.

---

## Screenshots

### Desktop — Home View
![SONORA Desktop Home](screenshots/desktop-home.png)

### Desktop — Discover View
![SONORA Desktop Discover](screenshots/desktop-discover.png)

### Tablet View
![SONORA Tablet View](screenshots/tablet-view.png)

### Mobile View
![SONORA Mobile View](screenshots/mobile-view.png)

---

## Audio Licensing

All 12 audio tracks in `assets/audio/` and album artworks in `assets/images/` are original, locally synthesized royalty-free assets (CC0 / Public Domain equivalent) created specifically for this project, ensuring 100% reliable offline/local playback without copyright restrictions.

---

## CodeAlpha Internship Task

- **Domain:** Frontend Development
- **Task:** Task 4 — Music Player using HTML, CSS & JavaScript
- **Project:** SONORA

