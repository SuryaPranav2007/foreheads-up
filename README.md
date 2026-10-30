# 🎭 Foreheads Up! - Charades Party Game

A 100% free, open-source, mobile-first web app and Progressive Web App (PWA) inspired by parlor charades (Heads Up!). Built with vanilla web standards, hardware accelerometer/gyroscope integration, zero external dependencies, synthesized Web Audio, and offline caching.

---

## 🎮 How to Play

1. **2 Players (or 2 Teams):**
   - **Player 1** holds the phone horizontally against their forehead with the screen facing outward toward **Player 2**.
   - **Player 2** acts out, gives clues, or rhymes to describe the word shown on screen (without saying the actual word!).
2. **Tilt Controls (Pitch Axis):**
   - **↗ Tilt UP 45° (Tilt head up toward ceiling):** Marks the answer as **CORRECT** (Green tick screen + cheerful chime).
   - **↘ Tilt DOWN 45° (Nod head down toward floor):** **PASSES / SKIPS** the word (Red cross screen + buzzer).
   - **Neutral Position:** Hold phone upright against forehead facing friends. The game debouncer requires returning to neutral before another tilt can register.
3. **Backup Touch & Keyboard Controls:**
   - Tap right half of screen / press `↑` ArrowUp to mark **Correct**.
   - Tap left half of screen / press `↓` ArrowDown / `Space` to **Pass**.

---

## 🚀 Free GitHub Pages Deployment (Step-by-Step)

You can host this game 100% free with automated HTTPS (required for motion sensors and PWAs) on GitHub Pages:

### 1. Initialize Git Repository
In your terminal, navigate to this project folder:
```bash
git init
git add .
git commit -m "Initial commit: Foreheads Up PWA"
```

### 2. Push to GitHub
1. Create a new public repository on [GitHub](https://github.com/new) named `foreheads-up`.
2. Link your local project and push:
```bash
git branch -M main
git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/foreheads-up.git
git push -u origin main
```

### 3. Enable GitHub Pages
1. On GitHub, navigate to your repository's **Settings** tab.
2. In the left sidebar, click **Pages** (under the "Code and automation" section).
3. Under **Build and deployment** > **Branch**:
   - Source: `Deploy from a branch`
   - Branch: `main` / Folder: `/ (root)`
4. Click **Save**.
5. Wait ~60 seconds. GitHub will provide your live URL:
   `https://<YOUR-GITHUB-USERNAME>.github.io/foreheads-up/`

---

## 📱 How Friends Can Install the PWA on Mobile

- **Android (Chrome):** Open the GitHub Pages link, tap the 3-dots menu `⋮` and select **"Add to Home screen"** or tap the install badge.
- **iOS (Safari):** Open the link in Safari, tap the **Share** button (box with upward arrow) and select **"Add to Home Screen"**.
- Once added, it launches fullscreen in landscape without browser address bars and works **100% offline without internet**.

---

## 🏗️ Architecture & Features

- **Sensory Hardware API (`DeviceOrientationEvent` + `DeviceMotionEvent`):**
  - Robust landscape pitch calculation mapping `beta` and `gamma` according to `screen.orientation.angle`.
  - Hysteresis and debouncing state machine (`NEUTRAL` -> `TRIGGERED` -> `WAITING_FOR_NEUTRAL`) preventing accidental double skips.
  - Native iOS 13+ sensor permission modal with user-gesture activation.
- **Pure Synthesized Web Audio API:**
  - 0 KB audio file downloads.
  - Generates real-time chimes, buzzers, countdown beeps, and fanfare.
  - Zero CORS or network fetch issues offline.
- **Offline Service Worker (`service-worker.js`):**
  - Cache-first strategy for instant sub-second cold starts.
- **Comprehensive Word Banks:**
  - **Movies:** 100+ global iconic cinema titles.
  - **Animals:** 100+ wildlife, birds, sea creatures.
  - **Objects:** 100+ hilarious everyday and quirky items.
  - **Indian Cinema:** 100+ legendary Bollywood and South Indian blockbusters.
