# Kiripardy (NextJS customizable Local Hosting Jeopardy Creator)

yeah whatever, make a jeopardy on ppt if u cant use this idc

AI Generated Motivated Text Below: 
---

## ✨ Features

- 🎮 **Dynamic Board & Clues**: Automatically generates categories and point rows based on your config.
- 🎨 **Full Theme Customization**: Change accent colors, fonts, and dark mode backgrounds in one place.
- 🎬 **Multi-Media Clues**: Native support for **Audio tracks (`.mp3`)**, **Videos (`.mp4`)**, **Single Images**, **Multi-Image Galleries**, and **Plain Text**.
- 👥 **3-Player Manual Scoreboard**:
  - Direct point entry (type any number directly).
  - Quick `+100` / `-100` adjustment buttons.
  - Editable player/team names.
  - State persistence via `localStorage`.
- 🏆 **Standalone Final Jeopardy**: Configurable round for wagers, final clues, or custom challenge formats.
- ⚡ **Auto Silhouette Generator**: Included Python/OpenCV script to turn character art into silhouette question clues.

---

## 🚀 Quick Start

### 1. Clone & Install Dependencies

```bash
git clone [URL](https://github.com/Kirit0me/kiripardy.git)
cd nextjs-jeopardy
npm install
```

### 2. Folder Structure

I have given samples to start with, there are lot of customizations there and can be added, please do fork and try and give PRs if you like it.

```

├── app/
│   ├── layout.js                 # Global font, background, and state provider
│   ├── page.js                   # Dynamic Jeopardy Board & Scoreboard
│   ├── final-jeopardy/
│   │   └── page.js               # Final Jeopardy Screen
│   └── [category]/
│       └── [points]/
│           ├── page.js           # Dynamic Question Screen
│           └── answer/
│               └── page.js       # Dynamic Answer Screen
├── components/
│   └── MediaRenderer.js          # Handles Audio, Video, Images & Text
├── context/
│   └── GameContext.js            # Scoreboard state & answered clue tracking
├── data/
│   └── gameData.js               # SINGLE SOURCE OF TRUTH (Config & Clues)
├── public/
│   ├── bg.jpg                    # Default background image (Ik I have a goated one)
│   ├── audio/                    # MP3 audio clips
│   ├── videos/                   # MP4 video clips
│   └── images/                   # JPG/PNG clue & answer images
└── scripts/
    └── sil.py     # Python silhouette generation tool

```

### 1. Run

``` npm run dev ```