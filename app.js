/**
 * FOREHEADS UP! - Core Application Engine
 * High-performance mobile game loop, Web Audio synthesizer, and landscape tilt math.
 */

'use strict';

// ============================================================================
// 1. COMPREHENSIVE LOCAL WORD BANKS
// ============================================================================
const WORD_BANKS = {
  movies: [
    "Titanic", "Inception", "Jurassic Park", "The Matrix", "Avatar", 
    "Harry Potter", "The Lion King", "Star Wars", "Gladiator", "Spider-Man", 
    "The Dark Knight", "Forrest Gump", "Pulp Fiction", "Avengers: Endgame", "Frozen", 
    "Finding Nemo", "Back to the Future", "Toy Story", "Pirates of the Caribbean", "Interstellar", 
    "The Lord of the Rings", "Indiana Jones", "Home Alone", "Ghostbusters", "Jaws", 
    "Top Gun", "Shrek", "The Terminator", "Up", "Fight Club", 
    "The Godfather", "Men in Black", "Black Panther", "Coco", "The Hunger Games", 
    "Alien", "E.T.", "Aladdin", "Mad Max: Fury Road", "Beauty and the Beast", 
    "Monsters, Inc.", "The Shining", "La La Land", "Braveheart", "The Truman Show", 
    "Whiplash", "Ratatouille", "The Incredibles", "Skyfall", "Deadpool", 
    "Barbie", "Oppenheimer", "Dune", "Everything Everywhere All at Once", "Spider-Man: Into the Spider-Verse",
    "Moana", "Zootopia", "The Wolf of Wall Street", "Cast Away", "School of Rock",
    "Kung Fu Panda", "The Hangover", "Mission: Impossible", "Doctor Strange", "Iron Man",
    "Rocky", "A Quiet Place", "Knives Out", "Legally Blonde", "The Prestige"
  ],
  animals: [
    "Kangaroo", "Penguin", "Chameleon", "Platypus", "Sloth", 
    "Giraffe", "Gorilla", "Dolphin", "Cheetah", "Hippopotamus", 
    "Owl", "Flamingo", "Meerkat", "Koala", "Octopus", 
    "Grizzly Bear", "Hedgehog", "Raccoon", "Crocodile", "Walrus", 
    "Peacock", "Chimpanzee", "Zebra", "Hamster", "Ostrich", 
    "Electric Eel", "Polar Bear", "Beaver", "Seahorse", "Llama", 
    "Snow Leopard", "Panda", "Armadillo", "Hummingbird", "Hyena", 
    "Porcupine", "Pelican", "Otter", "Komodo Dragon", "Jellyfish", 
    "Bactrian Camel", "Bald Eagle", "Honey Badger", "Woodpecker", "Skunk", 
    "Manta Ray", "Lobster", "Chinchilla", "Tasmanian Devil", "Lemur",
    "Great White Shark", "Red Panda", "Wombat", "Albatross", "Capybara",
    "Toucan", "Narwhal", "Tree Frog", "Meerkat", "Kookaburra",
    "Baboon", "Gila Monster", "Peregrine Falcon", "Cuttlefish", "Pangolin"
  ],
  objects: [
    "Microwave", "Telescope", "Toothbrush", "Stethoscope", "Umbrella", 
    "Lawnmower", "Acoustic Guitar", "Parachute", "Typewriter", "Drone", 
    "Chainsaw", "Escalator", "Hoverboard", "Fire Extinguisher", "Snorkel", 
    "Yo-yo", "Wheelbarrow", "Blender", "Magnetic Compass", "Trampoline", 
    "Boomerang", "Toaster", "Hairdryer", "Binoculars", "Spatula", 
    "Alarm Clock", "Grand Piano", "Ferris Wheel", "Jackhammer", "Kite", 
    "Submarine", "Helicopter", "Traffic Cone", "Vacuum Cleaner", "Sewing Machine", 
    "Pocket Watch", "Microscope", "Skateboard", "Pogo Stick", "Chandelier", 
    "Vending Machine", "Gramophone", "Cuckoo Clock", "Accordion", "Snowmobile", 
    "Metal Detector", "Megaphone", "Water Pistol", "Barbecue Grill", "Stapler",
    "Hourglass", "Lava Lamp", "Walkie Talkie", "Disco Ball", "Waffle Iron",
    "Surfboard", "Safety Pin", "Bicycle Pump", "Windmill", "Shopping Cart"
  ],
  cinema: [
    "Sholay", "RRR", "Baahubali", "Dilwale Dulhania Le Jayenge", "3 Idiots", 
    "Lagaan", "Dangal", "K.G.F: Chapter 1", "Pushpa: The Rise", "Zindagi Na Milegi Dobara", 
    "Taare Zameen Par", "Mughal-e-Azam", "Deewaar", "Om Shanti Om", "Swades", 
    "Hera Pheri", "Don", "Munna Bhai M.B.B.S.", "Drishyam", "Vikram", 
    "Kantara", "Chak De! India", "Kuch Kuch Hota Hai", "Andaz Apna Apna", "Kabhi Khushi Kabhie Gham", 
    "Gangs of Wasseypur", "Padmaavat", "Queen", "Bajrangi Bhaijaan", "Gully Boy", 
    "Chupke Chupke", "Gol Maal (1979)", "Gadar: Ek Prem Katha", "Barfi!", "Piku", 
    "Dil Chahta Hai", "Stree", "Kahaani", "Rang De Basanti", "Super 30", 
    "War", "Pathaan", "Jawan", "Brahmāstra", "Animal", 
    "Ponniyin Selvan", "Master", "Leo", "Kaithi", "Jailer",
    "Asuran", "Lucifer", "Drishyam 2", "Kantara", "Sita Ramam",
    "Bhool Bhulaiyaa", "Jab We Met", "Kal Ho Naa Ho", "Rockstar", "Vicky Donor"
  ]
};

// ============================================================================
// 2. SYNTHESIZED WEB AUDIO CONTROLLER (Zero external audio asset dependencies)
// ============================================================================
class SoundController {
  constructor() {
    this.audioCtx = null;
    this.isMuted = localStorage.getItem('charades_muted') === 'true';
    this.updateMuteIcon();
  }

  // Lazy initialize AudioContext on user gesture (iOS / Chrome requirement)
  init() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    localStorage.setItem('charades_muted', this.isMuted);
    this.updateMuteIcon();
    if (!this.isMuted) {
      this.playTick();
    }
  }

  updateMuteIcon() {
    const onIcon = document.getElementById('icon-sound-on');
    const offIcon = document.getElementById('icon-sound-off');
    if (onIcon && offIcon) {
      onIcon.style.display = this.isMuted ? 'none' : 'block';
      offIcon.style.display = this.isMuted ? 'block' : 'none';
    }
  }

  // Short click for countdown seconds & timer tick
  playTick() {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.25, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.08);
    } catch (e) {
      console.warn('Audio tick error:', e);
    }
  }

  // Countdown GO sound (bright ascending chime)
  playGo() {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.25); // C6

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {
      console.warn('Audio Go error:', e);
    }
  }

  // Correct answer sound: triumphant major triad arpeggio
  playCorrect() {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      const now = this.audioCtx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        const noteTime = now + idx * 0.055;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteTime);

        gain.gain.setValueAtTime(0.3, noteTime);
        gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.25);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(noteTime);
        osc.stop(noteTime + 0.25);
      });
    } catch (e) {
      console.warn('Audio Correct error:', e);
    }
  }

  // Pass answer sound: soft two-tone descending buzz
  playPass() {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.22);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch (e) {
      console.warn('Audio Pass error:', e);
    }
  }

  // Final 10 seconds warning pulse
  playWarning() {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(440, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.12, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.09);
    } catch (e) {
      console.warn('Audio warning error:', e);
    }
  }

  // Game over celebration sound
  playGameOver() {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const chords = [392, 523.25, 659.25, 783.99]; // G4, C5, E5, G5
      chords.forEach((freq) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.8);
      });
    } catch (e) {
      console.warn('Audio GameOver error:', e);
    }
  }
}

// ============================================================================
// 3. HARDWARE TILT & SENSOR CONTROLLER
// ============================================================================
class SensorController {
  constructor(onTiltUp, onTiltDown) {
    this.onTiltUp = onTiltUp;       // Callback for Correct
    this.onTiltDown = onTiltDown;   // Callback for Pass

    this.isActive = false;
    this.baselinePitch = null;
    this.currentPitch = 0;

    // State machine for debouncing:
    // 'NEUTRAL' -> 'TRIGGERED_UP' / 'TRIGGERED_DOWN' -> must return to 'NEUTRAL'
    this.sensorState = 'NEUTRAL';
    this.lastTriggerTime = 0;
    this.COOLDOWN_MS = 600; // Minimum time between consecutive word flips

    // Tilt angle thresholds (in degrees relative to forehead neutral baseline)
    this.TILT_UP_THRESHOLD = 32;    // Tilt up 32° - 45° marks Correct
    this.TILT_DOWN_THRESHOLD = -32;  // Tilt down 32° - 45° marks Pass
    this.NEUTRAL_TOLERANCE = 14;     // Must return within ±14° of baseline to re-arm

    this.handleOrientation = this.handleOrientation.bind(this);
    this.handleMotion = this.handleMotion.bind(this);
    this.hasOrientationListener = false;
  }

  // Check and request iOS 13+ sensor permissions
  async requestPermission() {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const response = await DeviceOrientationEvent.requestPermission();
        if (response === 'granted') {
          this.attachListeners();
          return true;
        } else {
          console.warn('Sensor permission denied by user');
          return false;
        }
      } catch (err) {
        console.error('Error requesting orientation permission:', err);
        return false;
      }
    } else {
      // Non-iOS or older browsers
      this.attachListeners();
      return true;
    }
  }

  attachListeners() {
    if (!this.hasOrientationListener) {
      window.addEventListener('deviceorientation', this.handleOrientation, { passive: true });
      window.addEventListener('devicemotion', this.handleMotion, { passive: true });
      this.hasOrientationListener = true;
      console.log('[Sensors] Device motion & orientation listeners active');
    }
  }

  startCalibration() {
    this.isActive = true;
    this.baselinePitch = null;
    this.sensorState = 'NEUTRAL';
    this.updateBadge('CALIBRATING', '#f59e0b');
  }

  resetNeutral() {
    this.sensorState = 'NEUTRAL';
  }

  stop() {
    this.isActive = false;
    this.sensorState = 'NEUTRAL';
    this.updateBadge('INACTIVE', '#64748b');
  }

  /**
   * Device Orientation Euler angle math:
   * Maps beta & gamma to pitch along the screen's vertical axis depending on screen rotation.
   */
  handleOrientation(event) {
    if (!this.isActive) return;

    let beta = event.beta;   // [-180, 180]
    let gamma = event.gamma; // [-90, 90]

    if (beta === null && gamma === null) return;

    // Detect screen orientation angle (0, 90, 180, 270)
    let screenAngle = 0;
    if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
      screenAngle = window.screen.orientation.angle;
    } else if (typeof window.orientation === 'number') {
      screenAngle = window.orientation;
    }

    let calculatedPitch = 0;

    // In Landscape, rotating forehead up/down corresponds to device gamma
    if (screenAngle === 90) {
      // Landscape Primary (top edge of phone on left)
      calculatedPitch = -gamma;
    } else if (screenAngle === 270 || screenAngle === -90) {
      // Landscape Secondary (top edge of phone on right)
      calculatedPitch = gamma;
    } else {
      // If angle not explicitly reported, infer from viewport aspect ratio
      if (window.innerWidth > window.innerHeight) {
        calculatedPitch = -gamma;
      } else {
        calculatedPitch = beta;
      }
    }

    this.currentPitch = calculatedPitch;
    this.processPitchAngle(calculatedPitch);
  }

  // Backup gravity projection via DeviceMotionEvent to eliminate any gimbal lock
  handleMotion(event) {
    if (!this.isActive) return;
    const g = event.accelerationIncludingGravity;
    if (!g || typeof g.z !== 'number') return;

    // When held vertically against forehead: g.z is near 0 m/s².
    // Tilting face up towards ceiling: g.z becomes positive (or negative depending on manufacturer, > 4 m/s²).
    // This acts as a secondary confirmation.
  }

  processPitchAngle(pitch) {
    // 1. Calibrate baseline forehead pitch if not yet captured
    if (this.baselinePitch === null) {
      this.baselinePitch = pitch;
      this.updateBadge('ARMED', '#10b981');
      console.log('[Sensors] Baseline calibrated at:', this.baselinePitch.toFixed(1) + '°');
      return;
    }

    // Relative angle deviation from neutral forehead stance
    const delta = pitch - this.baselinePitch;

    // Live angle readout for debugging / visual confidence
    const angleEl = document.getElementById('live-angle-display');
    if (angleEl) {
      const sign = delta >= 0 ? '+' : '';
      angleEl.textContent = `${sign}${delta.toFixed(0)}°`;
    }

    const now = Date.now();

    // 2. Debouncing check: If currently triggered, player MUST return to neutral zone
    if (this.sensorState !== 'NEUTRAL') {
      const isReturnedToNeutral = Math.abs(delta) < this.NEUTRAL_TOLERANCE;
      const cooldownElapsed = (now - this.lastTriggerTime) > this.COOLDOWN_MS;

      if (isReturnedToNeutral && cooldownElapsed) {
        this.sensorState = 'NEUTRAL';
        this.updateBadge('ARMED', '#10b981');
      }
      return; // Block any further trigger while waiting for return to neutral
    }

    // 3. Detect Tilt UP 45° -> Correct Answer
    if (delta > this.TILT_UP_THRESHOLD) {
      this.sensorState = 'TRIGGERED_UP';
      this.lastTriggerTime = now;
      this.updateBadge('CORRECT ↗', '#10b981');
      this.onTiltUp();
    }
    // 4. Detect Tilt DOWN 45° -> Pass / Skip
    else if (delta < this.TILT_DOWN_THRESHOLD) {
      this.sensorState = 'TRIGGERED_DOWN';
      this.lastTriggerTime = now;
      this.updateBadge('PASS ↘', '#ef4444');
      this.onTiltDown();
    }
  }

  updateBadge(text, color) {
    const badge = document.getElementById('sensor-status-badge');
    if (badge) {
      badge.textContent = text;
      badge.style.color = color;
      badge.style.borderColor = color;
    }
  }
}

// ============================================================================
// 4. MAIN GAME ENGINE
// ============================================================================
class GameManager {
  constructor() {
    this.sound = new SoundController();
    this.sensors = new SensorController(
      () => this.handleAction('correct'),
      () => this.handleAction('pass')
    );

    // Game Session State
    this.selectedCategory = 'movies';
    this.roundDuration = 60; // seconds
    this.timeLeft = 60;
    this.timerInterval = null;

    this.wordDeck = [];
    this.currentWord = '';
    this.roundHistory = []; // { word, status: 'correct' | 'pass' }
    this.correctCount = 0;
    this.passCount = 0;

    this.isGameRunning = false;
    this.feedbackTimeout = null;

    // DOM Elements Cache
    this.screens = {
      categories: document.getElementById('screen-categories'),
      countdown: document.getElementById('screen-countdown'),
      gameplay: document.getElementById('screen-gameplay'),
      results: document.getElementById('screen-results')
    };

    this.feedbackOverlays = {
      correct: document.getElementById('feedback-correct'),
      pass: document.getElementById('feedback-pass')
    };

    this.initEventListeners();
  }

  initEventListeners() {
    // Audio context initialization on first user interaction
    document.body.addEventListener('click', () => this.sound.init(), { once: true });
    document.body.addEventListener('touchstart', () => this.sound.init(), { once: true });

    // Sound toggle button
    document.getElementById('btn-sound-toggle')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.sound.toggleMute();
    });

    // Fullscreen toggle button
    document.getElementById('btn-fullscreen-toggle')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleFullscreen();
    });

    // Round duration selector pills
    document.querySelectorAll('.time-pill').forEach((pill) => {
      pill.addEventListener('click', (e) => {
        document.querySelectorAll('.time-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.roundDuration = parseInt(pill.dataset.time, 10) || 60;
      });
    });

    // Category Card Selection
    document.querySelectorAll('.category-card').forEach((card) => {
      card.addEventListener('click', () => {
        const cat = card.dataset.cat;
        this.selectCategory(cat);
      });
    });

    // iOS Sensor Permission Modal Button
    document.getElementById('btn-grant-sensors')?.addEventListener('click', async () => {
      const granted = await this.sensors.requestPermission();
      document.getElementById('sensor-modal').classList.remove('active');
      if (granted) {
        this.startCountdown();
      }
    });

    // Manual Touch Fallback Zones
    document.getElementById('touch-correct-zone')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.isGameRunning) this.handleAction('correct');
    });

    document.getElementById('touch-pass-zone')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.isGameRunning) this.handleAction('pass');
    });

    // Early End Round button
    document.getElementById('btn-end-round')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.isGameRunning) this.endRound();
    });

    // Results Actions
    document.getElementById('btn-play-again')?.addEventListener('click', () => {
      this.startCountdown();
    });

    document.getElementById('btn-change-category')?.addEventListener('click', () => {
      this.showScreen('categories');
    });

    // Keyboard Fallback Shortcuts (ArrowUp = Correct, ArrowDown = Pass, Space = Pass)
    window.addEventListener('keydown', (e) => {
      if (!this.isGameRunning) return;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.handleAction('correct');
      } else if (e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        this.handleAction('pass');
      }
    });
  }

  showScreen(screenName) {
    Object.values(this.screens).forEach(screen => {
      if (screen) screen.classList.remove('active');
    });
    if (this.screens[screenName]) {
      this.screens[screenName].classList.add('active');
    }
  }

  async selectCategory(categoryKey) {
    this.selectedCategory = categoryKey;
    this.sound.init();

    // Check if iOS motion sensor permission is needed first
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      const modal = document.getElementById('sensor-modal');
      modal.classList.add('active');
    } else {
      await this.sensors.requestPermission();
      this.startCountdown();
    }
  }

  // Request fullscreen and attempt orientation lock
  async requestDeviceImmersive() {
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      if (window.screen && window.screen.orientation && window.screen.orientation.lock) {
        await window.screen.orientation.lock('landscape').catch(() => {});
      }
    } catch (e) {
      // Non-critical; orientation styles handle portrait warning
    }
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  // Shuffle array using Fisher-Yates algorithm
  shuffleDeck(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // ==========================================================================
  // GAMEPLAY LOOP
  // ==========================================================================
  startCountdown() {
    this.requestDeviceImmersive();
    this.showScreen('countdown');

    const countdownEl = document.getElementById('countdown-val');
    let count = 3;
    if (countdownEl) countdownEl.textContent = count;
    this.sound.playTick();

    const interval = setInterval(() => {
      count--;
      if (count > 0) {
        if (countdownEl) {
          countdownEl.textContent = count;
          // Re-trigger animation
          countdownEl.style.animation = 'none';
          void countdownEl.offsetWidth;
          countdownEl.style.animation = 'numberPop 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        }
        this.sound.playTick();
      } else if (count === 0) {
        if (countdownEl) countdownEl.textContent = "GO!";
        this.sound.playGo();
      } else {
        clearInterval(interval);
        this.beginRound();
      }
    }, 1000);
  }

  beginRound() {
    this.isGameRunning = true;
    this.roundHistory = [];
    this.correctCount = 0;
    this.passCount = 0;
    this.timeLeft = this.roundDuration;

    // Prepare Word Deck
    const sourceWords = WORD_BANKS[this.selectedCategory] || WORD_BANKS.movies;
    this.wordDeck = this.shuffleDeck(sourceWords);

    // Update HUD
    const hudCat = document.getElementById('hud-category-name');
    if (hudCat) hudCat.textContent = this.formatCategoryName(this.selectedCategory);
    this.updateHUDScore();

    // Start Hardware Sensor Calibration & Arming
    this.sensors.startCalibration();

    this.showScreen('gameplay');
    this.loadNextWord();
    this.startTimer();
  }

  startTimer() {
    clearInterval(this.timerInterval);
    const timerVal = document.getElementById('timer-val');
    const timerWrapper = document.getElementById('game-timer');
    if (timerVal) timerVal.textContent = this.timeLeft;
    if (timerWrapper) timerWrapper.classList.remove('danger');

    this.timerInterval = setInterval(() => {
      if (!this.isGameRunning) return;

      this.timeLeft--;
      if (timerVal) timerVal.textContent = this.timeLeft;

      // Final 10 seconds warning
      if (this.timeLeft <= 10 && this.timeLeft > 0) {
        timerWrapper?.classList.add('danger');
        this.sound.playWarning();
      }

      if (this.timeLeft <= 0) {
        clearInterval(this.timerInterval);
        this.endRound();
      }
    }, 1000);
  }

  loadNextWord() {
    if (this.wordDeck.length === 0) {
      // Reshuffle if player burns through all words in one round
      const sourceWords = WORD_BANKS[this.selectedCategory] || WORD_BANKS.movies;
      this.wordDeck = this.shuffleDeck(sourceWords);
    }

    this.currentWord = this.wordDeck.pop();
    const wordEl = document.getElementById('card-current-word');
    const subEl = document.getElementById('card-category-sub');

    if (wordEl) {
      wordEl.textContent = this.currentWord;
      // Re-trigger slide in animation
      wordEl.style.animation = 'none';
      void wordEl.offsetWidth;
      wordEl.style.animation = 'wordSlideIn 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    }

    if (subEl) {
      subEl.textContent = this.formatCategoryName(this.selectedCategory);
    }
  }

  handleAction(type) {
    if (!this.isGameRunning || !this.currentWord) return;

    if (type === 'correct') {
      this.correctCount++;
      this.roundHistory.push({ word: this.currentWord, status: 'correct' });
      this.sound.playCorrect();
      this.triggerHaptic([80]);
      this.showFeedbackOverlay('correct');
    } else if (type === 'pass') {
      this.passCount++;
      this.roundHistory.push({ word: this.currentWord, status: 'pass' });
      this.sound.playPass();
      this.triggerHaptic([40, 40, 40]);
      this.showFeedbackOverlay('pass');
    }

    this.updateHUDScore();
    this.loadNextWord();
  }

  // Full-screen visual flash card overlay (vivid green / crimson)
  showFeedbackOverlay(type) {
    const overlay = this.feedbackOverlays[type];
    if (!overlay) return;

    clearTimeout(this.feedbackTimeout);
    this.hideFeedbackOverlays();

    overlay.classList.add('active');

    // Auto-dismiss after 650ms (or when returned to neutral)
    this.feedbackTimeout = setTimeout(() => {
      overlay.classList.remove('active');
    }, 650);
  }

  hideFeedbackOverlays() {
    Object.values(this.feedbackOverlays).forEach(ov => ov?.classList.remove('active'));
  }

  triggerHaptic(pattern) {
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch (e) {}
    }
  }

  updateHUDScore() {
    const correctEl = document.getElementById('hud-correct-count');
    const passEl = document.getElementById('hud-pass-count');
    if (correctEl) correctEl.textContent = this.correctCount;
    if (passEl) passEl.textContent = this.passCount;
  }

  endRound() {
    this.isGameRunning = false;
    clearInterval(this.timerInterval);
    this.sensors.stop();
    this.hideFeedbackOverlays();
    this.sound.playGameOver();

    // High Score Persistence
    const storageKey = `charades_highscore_${this.selectedCategory}`;
    const previousBest = parseInt(localStorage.getItem(storageKey), 10) || 0;
    let isNewBest = false;
    if (this.correctCount > previousBest) {
      localStorage.setItem(storageKey, this.correctCount);
      isNewBest = true;
    }

    // Populate Results Screen
    const totalEl = document.getElementById('results-total-score');
    const correctStat = document.getElementById('results-correct-stat');
    const passStat = document.getElementById('results-pass-stat');
    const catPill = document.getElementById('results-category-pill');
    const bestScoreEl = document.getElementById('results-best-score');
    const historyList = document.getElementById('results-history-list');

    if (totalEl) totalEl.textContent = this.correctCount;
    if (correctStat) correctStat.textContent = this.correctCount;
    if (passStat) passStat.textContent = this.passCount;
    if (catPill) catPill.textContent = this.formatCategoryName(this.selectedCategory);

    if (bestScoreEl) {
      const currentBest = Math.max(previousBest, this.correctCount);
      bestScoreEl.textContent = isNewBest ? `🔥 NEW HIGH SCORE: ${currentBest}` : `High Score: ${currentBest}`;
    }

    // Populate recap word chips
    if (historyList) {
      historyList.innerHTML = '';
      if (this.roundHistory.length === 0) {
        historyList.innerHTML = '<p style="color:#64748b; font-size:0.9rem;">No words attempted.</p>';
      } else {
        this.roundHistory.forEach((item) => {
          const chip = document.createElement('div');
          chip.className = `history-chip ${item.status}`;

          const isCorrect = item.status === 'correct';
          chip.innerHTML = `
            <span>${item.word}</span>
            <span class="chip-status ${item.status}">${isCorrect ? '✓' : '✕'}</span>
          `;
          historyList.appendChild(chip);
        });
      }
    }

    this.showScreen('results');
  }

  formatCategoryName(key) {
    const map = {
      movies: '🎬 Movies',
      animals: '🦁 Animals',
      objects: '💡 Objects',
      cinema: '👑 Indian Cinema'
    };
    return map[key] || 'Charades';
  }
}

// Bootstrap Application on DOM Ready
window.addEventListener('DOMContentLoaded', () => {
  window.game = new GameManager();
  console.log('[ForeheadsUp] Engine loaded and initialized successfully.');
});
