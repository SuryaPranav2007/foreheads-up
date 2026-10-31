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
  ],
  actors: [
    "Leonardo DiCaprio", "Tom Cruise", "Morgan Freeman", "Shah Rukh Khan", "Meryl Streep", 
    "Robert Downey Jr.", "Brad Pitt", "Johnny Depp", "Denzel Washington", "Scarlett Johansson", 
    "Amitabh Bachchan", "Christian Bale", "Keanu Reeves", "Tom Hanks", "Will Smith", 
    "Emma Stone", "Ryan Gosling", "Cillian Murphy", "Heath Ledger", "Al Pacino", 
    "Robert De Niro", "Rajinikanth", "Kamal Haasan", "Hrithik Roshan", "Aamir Khan", 
    "Salman Khan", "Deepika Padukone", "Priyanka Chopra", "Ranbir Kapoor", "Ranveer Singh", 
    "Samuel L. Jackson", "Matt Damon", "Hugh Jackman", "Chris Hemsworth", "Chris Evans", 
    "Benedict Cumberbatch", "Anne Hathaway", "Natalie Portman", "Zendaya", "Jennifer Lawrence", 
    "Margot Robbie", "Dwayne Johnson", "Jackie Chan", "Jim Carrey", "Robin Williams", 
    "Harrison Ford", "Anthony Hopkins", "Ian McKellen", "Daniel Day-Lewis", "Joaquin Phoenix",
    "Viola Davis", "Cate Blanchett", "Florence Pugh", "Timothée Chalamet", "Pedro Pascal"
  ]
};

// ============================================================================
// 1.1 REUSABLE UNBIASED FISHER-YATES (KNUTH) SHUFFLE HELPER
// ============================================================================
/**
 * Unbiased Fisher-Yates (Knuth) Array Shuffle Algorithm
 * 
 * 1. Creates a shallow clone of the input array so the original master database
 *    is never mutated or depleted.
 * 2. Iterates backward from index (length - 1) down to 1.
 * 3. In each step, picks an unbiased random integer j in [0, i] and swaps elements.
 * 
 * Time Complexity: O(n) linear time
 * Space Complexity: O(n) for the pristine cloned array
 * 
 * @template T
 * @param {T[]} array - The master theme word array.
 * @returns {T[]} A fresh, randomized copy with unbiased permutation.
 */
function shuffleArray(array) {
  if (!Array.isArray(array)) {
    console.warn('[Shuffle] Expected an array, received:', array);
    return [];
  }

  // Deep/shallow copy to guarantee zero mutation of master database
  const shuffled = [...array];

  // Fisher-Yates backward iteration
  for (let i = shuffled.length - 1; i > 0; i--) {
    // Generate uniform random index: 0 <= j <= i
    const j = Math.floor(Math.random() * (i + 1));
    // Swap elements at i and j
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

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
// 3. HARDWARE TILT & SENSOR CONTROLLER (Forehead-Mounted Precision)
// ============================================================================
class SensorController {
  constructor(onTiltUp, onTiltDown) {
    this.onTiltUp = onTiltUp;       // Callback for Correct
    this.onTiltDown = onTiltDown;   // Callback for Pass

    this.isActive = false;
    this.currentPitch = 90;

    // Debounce & Re-Arm State Lock
    // isLocked = true when a tilt registers; must return to neutral zone to unlock
    this.isLocked = false;

    // EXACT HARDWARE CALIBRATION THRESHOLDS:
    // Neutral: ~90° (phone vertical against forehead)
    // Tilt UP (Sky-facing): <= 45°
    // Tilt DOWN (Ground-facing): >= 135°
    // Neutral Re-Arm Zone: 65° to 115°
    this.PITCH_UP_THRESHOLD = 45;       // Tilt UP trigger: pitch <= 45°
    this.PITCH_DOWN_THRESHOLD = 135;    // Tilt DOWN trigger: pitch >= 135°
    this.NEUTRAL_MIN = 65;              // Re-arm zone lower bound (neutral zone)
    this.NEUTRAL_MAX = 115;             // Re-arm zone upper bound (neutral zone)

    this.handleOrientation = this.handleOrientation.bind(this);
    this.handleMotion = this.handleMotion.bind(this);
    this.hasListeners = false;
  }

  // Check and request iOS 13+ sensor permissions
  async requestPermission() {
    let granted = true;

    // iOS 13+ DeviceOrientation permission
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') granted = false;
      } catch (err) {
        console.warn('DeviceOrientation permission request error:', err);
        granted = false;
      }
    }

    // iOS 13+ DeviceMotion permission (if available)
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      try {
        await DeviceMotionEvent.requestPermission();
      } catch (e) {}
    }

    if (granted) {
      this.attachListeners();
      return true;
    } else {
      console.warn('[Sensors] Motion sensor permission not granted');
      return false;
    }
  }

  attachListeners() {
    if (!this.hasListeners) {
      window.addEventListener('deviceorientation', this.handleOrientation, { passive: true });
      window.addEventListener('devicemotion', this.handleMotion, { passive: true });
      this.hasListeners = true;
      console.log('[Sensors] 100% Calibrated Forehead Tilt Listeners Armed');
    }
  }

  startCalibration() {
    this.isActive = true;
    this.isLocked = false;
    this.currentPitch = 90;
    this.updateBadge('NEUTRAL (90°)', '#94a3b8');
  }

  resetNeutral() {
    this.isLocked = false;
    this.updateBadge('NEUTRAL (90°)', '#94a3b8');
  }

  stop() {
    this.isActive = false;
    this.isLocked = false;
    this.updateBadge('INACTIVE', '#64748b');
  }

  /**
   * Device Orientation Euler Angle Math:
   * Maps 3D Euler angles (beta, gamma) to physical pitch angle relative to gravity.
   * 
   * When held horizontally against the forehead (screen facing other players):
   * - Neutral vertical position against forehead = ~90°
   * - Pitching backward toward sky/ceiling = pitch decreases toward 0° (trigger at <= 45°)
   * - Pitching forward toward ground/floor = pitch increases toward 180° (trigger at >= 135°)
   */
  handleOrientation(event) {
    if (!this.isActive) return;

    const beta = event.beta;
    const gamma = event.gamma;
    if (beta === null && gamma === null) return;

    // Detect screen orientation (0, 90, 180, 270)
    let screenAngle = 0;
    if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
      screenAngle = window.screen.orientation.angle;
    } else if (typeof window.orientation === 'number') {
      screenAngle = window.orientation;
    } else if (window.innerWidth > window.innerHeight) {
      screenAngle = 90;
    }

    const deg2rad = Math.PI / 180;
    const bRad = (beta || 0) * deg2rad;
    const gRad = (gamma || 0) * deg2rad;

    // Earth's UP vector projected into phone's internal 3D coordinate system:
    const uX = -Math.cos(bRad) * Math.sin(gRad);
    const uY = Math.sin(bRad);
    const uZ = Math.cos(bRad) * Math.cos(gRad); // Screen Normal vector (pointing away from screen)

    // Determine visual top-edge (UP) component in landscape vs portrait
    let vUp = 0;
    if (screenAngle === 90) {
      // Landscape Primary (top of phone on left, home/USB port on right)
      vUp = uX;
    } else if (screenAngle === 270 || screenAngle === -90) {
      // Landscape Secondary (top of phone on right)
      vUp = -uX;
    } else if (screenAngle === 180) {
      vUp = -uY;
    } else {
      // Portrait or default landscape fallback
      vUp = (window.innerWidth > window.innerHeight) ? uX : uY;
    }

    // Normal vector pointing outward from screen
    const vNormal = uZ;

    // Angle of normal relative to vertical up:
    // Neutral vertical: vNormal ≈ 0, vUp > 0 => atan2 = 0° => pitch = 90°
    // Sky-facing: vNormal > 0 => pitch decreases toward 0° (<= 45°)
    // Ground-facing: vNormal < 0 => pitch increases toward 180° (>= 135°)
    const angleOffset = Math.atan2(vNormal, vUp) * (180 / Math.PI);
    const pitch = 90 - angleOffset;

    this.currentPitch = pitch;
    this.processPitchAngle(pitch);
  }

  // Backup acceleration projection (eliminates any Euler gimbal lock)
  handleMotion(event) {
    if (!this.isActive) return;
    const g = event.accelerationIncludingGravity;
    if (!g || typeof g.z !== 'number') return;

    // If orientation events are not firing or beta/gamma are null,
    // compute pitch directly from raw accelerometer gravity vector
    if (this.currentPitch === null) {
      let screenAngle = 0;
      if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
        screenAngle = window.screen.orientation.angle;
      } else if (typeof window.orientation === 'number') {
        screenAngle = window.orientation;
      }

      let aUp = 0;
      if (screenAngle === 90) {
        aUp = g.x || 0;
      } else if (screenAngle === 270 || screenAngle === -90) {
        aUp = -(g.x || 0);
      } else {
        aUp = (window.innerWidth > window.innerHeight) ? (g.x || 0) : (g.y || 0);
      }

      const aNormal = g.z || 0;
      const angleOffset = Math.atan2(aNormal, aUp) * (180 / Math.PI);
      const pitch = 90 - angleOffset;
      this.currentPitch = pitch;
      this.processPitchAngle(pitch);
    }
  }

  /**
   * Core State Machine & Debounce Lock:
   * 1. If isLocked === true: Reject all triggers until pitch returns to neutral (65° - 115°).
   * 2. If isLocked === false:
   *    - pitch <= 45°  => Trigger CORRECT (Tilt UP)
   *    - pitch >= 135° => Trigger PASS (Tilt DOWN)
   */
  processPitchAngle(pitch) {
    // Update live HUD display
    const angleEl = document.getElementById('live-angle-display');
    if (angleEl) {
      angleEl.textContent = `${Math.round(pitch)}°`;
    }

    // 1. DEBOUNCE / RE-ARM LOCK: Check if returning to neutral zone
    if (this.isLocked) {
      if (pitch >= this.NEUTRAL_MIN && pitch <= this.NEUTRAL_MAX) {
        // Returned to neutral zone! Release lock and re-arm sensor
        this.isLocked = false;
        this.updateBadge('ARMED', '#10b981');
        // Notify game to clear feedback overlay if still visible
        if (window.game && typeof window.game.hideFeedbackOverlays === 'function') {
          window.game.hideFeedbackOverlays();
        }
      } else {
        this.updateBadge('LOCKED', '#f59e0b');
      }
      return; // Do NOT accept any new tilt inputs while locked!
    }

    // 2. TRIGGER ACTIONS WHEN UNLOCKED:
    // A. TILT UP (Sky-Facing / Correct) -> pitch <= 45°
    if (pitch <= this.PITCH_UP_THRESHOLD) {
      this.isLocked = true;
      this.updateBadge('CORRECT ↗', '#10b981');
      this.onTiltUp();
    }
    // B. TILT DOWN (Ground-Facing / Pass) -> pitch >= 135°
    else if (pitch >= this.PITCH_DOWN_THRESHOLD) {
      this.isLocked = true;
      this.updateBadge('PASS ↘', '#ef4444');
      this.onTiltDown();
    }
    // C. IN NEUTRAL LISTENING ZONE (65° to 115°)
    else if (pitch >= this.NEUTRAL_MIN && pitch <= this.NEUTRAL_MAX) {
      this.updateBadge('NEUTRAL (ARMED)', '#10b981');
    }
    // D. IN TRANSITION ZONE
    else {
      this.updateBadge('LISTENING', '#94a3b8');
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

    // ---- Screen Wake Lock: dual-layer approach ----
    // Layer 1: Modern Screen Wake Lock API (Chrome 84+, most Android browsers)
    this.wakeLock = null;
    // Layer 2: Tiny silent looping video — the classic NoSleep trick that
    //          works on older WebViews and TWAs that ignore the API.
    this._noSleepVideo = this._createNoSleepVideo();

    // Re-acquire both layers if user switches apps and comes back mid-game
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && this.isGameRunning) {
        this._acquireWakeLock();
      }
    });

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
        this.startGame(this.selectedCategory);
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

    // Results Actions: Play Again creates a brand new shuffled permutation
    document.getElementById('btn-play-again')?.addEventListener('click', () => {
      this.startGame(this.selectedCategory);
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
      this.startGame(categoryKey);
    }
  }

  /**
   * Initializes a brand-new round for the specified theme:
   * 1. Fetches the pristine master word array from WORD_BANKS without mutation.
   * 2. Shuffles the cloned array via Fisher-Yates (Knuth) algorithm.
   * 3. Resets round stats and starts the 3-second countdown.
   * 
   * @param {string} [categoryName] - Name/key of the theme to start.
   */
  startGame(categoryName) {
    if (categoryName && WORD_BANKS[categoryName]) {
      this.selectedCategory = categoryName;
    }

    // 1. Fetch pristine master word array for the selected theme
    const masterList = WORD_BANKS[this.selectedCategory] || WORD_BANKS.movies;

    // 2. Deep copy & Fisher-Yates shuffle without mutating master database
    this.wordDeck = shuffleArray(masterList);
    this.currentDeckIndex = 0;

    // 3. Reset round tracking state
    this.roundHistory = [];
    this.correctCount = 0;
    this.passCount = 0;
    this.timeLeft = this.roundDuration;

    // 4. Launch 3-second countdown
    this.startCountdown();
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

  // ==========================================================================
  // GAMEPLAY LOOP
  // ==========================================================================
  // -------------------------------------------------------------------------
  // SCREEN WAKE LOCK: Dual-layer (API + silent video fallback)
  // -------------------------------------------------------------------------

  /**
   * Creates a tiny 1-second silent MP4 video that loops forever.
   * Playing this in the background is the "NoSleep.js" trick —
   * it prevents Android (and older iOS) from dimming/sleeping the screen.
   * The video is hidden off-screen and has no user-visible effect.
   */
  _createNoSleepVideo() {
    const video = document.createElement('video');
    video.setAttribute('loop', '');
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('preload', 'auto');
    // Tiny base-64 encoded 1s silent 1x1 MP4 (same data used by NoSleep.js)
    video.src = 'data:video/mp4;base64,AAAAIGZ0eXBtcDQyAAAAAG1wNDJtcDQxaXNvbWlzbzIAAAAA\
AAADcW1vb3YAAABsbXZoZAAAAAAAAAAAAAAAAAAAA+gAAAAAAAEAAAEAAAAAAAAAAAAAAAABAAAAAAAAAAAA\
AAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAABhpb2RzAAAAABCAgIAQAE////8A\
AP/wAAACcW1vb3YAAABsbXZoZAAAAAAAAAAAAAAAAAAAA+gAAAAAAAEAAAEAAAAAAAAAAAAAAAABAAAAAAAA\
AAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAYaW9kcwAAAABAgICAEABE////\
AAD/8AAABkttZGlhAAAAIG1kaGQAAAAAAAAAAAAAAAAAABUAAAAAAABVxAAAAAAALWhkbHIAAAAAAAAAAHZp\
ZGUAAAAAAAAAAAAAAAAASGFuZGxlcgAAAAMpbWluZgAAABR2bWhkAAAAAQAAAAAAAAAAAAAAJGRpbmYAAAAc\
ZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAAA61N0YmwAAACXc3RzZAAAAAAAAAABAAAAh2F2YzEAAAAAAAAAAQAA\
AAAAAAAAAAAAAAAAAAAAAgACAEgAAABIAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY\
//8AAAAxYXZjQwFkABX/4QAYZ2QAFazZQoAI/gC5IAAAAwAEAAADAPMoyAEABWjuPIAAAAAYc3R0cwAAAAAA\
AAABAAAAAgAAAAQAAAAUc3RzcwAAAAAAAAABAAAAASAAAACIc3RzYwAAAAAAAAABAAAAAgAAAAIAAAABAAAAFHN0\
c3oAAAAAAAAAAAAAAAgAAAADAAAAFHN0Y28AAAAAAAAAAQAAADAAAABidWR0YQAAAFptZXRhAAAAAAAAACFo\
dGxzAAAAAAAAAAAAAAAAAAAAAAAAFHN0c3oAAAAAAAAAAAAAAAAA';
    video.style.cssText = 'position:fixed;top:-1px;left:-1px;width:1px;height:1px;opacity:0.01;pointer-events:none;';
    document.body.appendChild(video);
    return video;
  }

  async _acquireWakeLock() {
    // --- Layer 1: Screen Wake Lock API ---
    if ('wakeLock' in navigator) {
      try {
        if (this.wakeLock) {
          await this.wakeLock.release().catch(() => {});
          this.wakeLock = null;
        }
        this.wakeLock = await navigator.wakeLock.request('screen');
        this.wakeLock.addEventListener('release', () => { this.wakeLock = null; });
        console.log('[WakeLock] Screen Wake Lock API: active');
      } catch (err) {
        console.warn('[WakeLock] API failed, relying on video fallback:', err.message);
      }
    }
    // --- Layer 2: Silent video loop (works everywhere) ---
    if (this._noSleepVideo) {
      this._noSleepVideo.play().catch(() => {});
      console.log('[WakeLock] Silent video fallback: playing');
    }
  }

  async _releaseWakeLock() {
    // Release API lock
    if (this.wakeLock) {
      await this.wakeLock.release().catch(() => {});
      this.wakeLock = null;
      console.log('[WakeLock] Screen Wake Lock API: released');
    }
    // Pause the silent video
    if (this._noSleepVideo) {
      this._noSleepVideo.pause();
      console.log('[WakeLock] Silent video fallback: paused');
    }
  }

  startCountdown() {
    this.requestDeviceImmersive();
    this._acquireWakeLock(); // Prevent screen sleep for the entire game session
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

    // Guarantee active deck is armed with a randomized permutation
    if (!this.wordDeck || this.currentDeckIndex >= this.wordDeck.length) {
      const masterList = WORD_BANKS[this.selectedCategory] || WORD_BANKS.movies;
      this.wordDeck = shuffleArray(masterList);
      this.currentDeckIndex = 0;
    }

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
    // Zero-repeat guarantee: Sequential index traversal of the shuffled deck.
    // If all words in current deck have been displayed, draw a fresh permutation.
    if (!this.wordDeck || this.currentDeckIndex >= this.wordDeck.length) {
      const masterList = WORD_BANKS[this.selectedCategory] || WORD_BANKS.movies;
      this.wordDeck = shuffleArray(masterList);
      this.currentDeckIndex = 0;
    }

    this.currentWord = this.wordDeck[this.currentDeckIndex++];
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

    // Lock sensor to debounce until player is steady in neutral zone
    if (this.sensors) {
      this.sensors.isLocked = true;
    }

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
    this._releaseWakeLock(); // Game over — allow screen to sleep normally again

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
      cinema: '👑 Indian Cinema',
      actors: '⭐ Actors'
    };
    return map[key] || 'Charades';
  }
}

// Bootstrap Application on DOM Ready
window.addEventListener('DOMContentLoaded', () => {
  window.game = new GameManager();
  console.log('[ForeheadsUp] Engine loaded and initialized successfully.');
});
