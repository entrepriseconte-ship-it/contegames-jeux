// Zeus le Chat — Audio Manager Blindé iPhone WKWebView (Lecteur synchrone playsInline, playlist anti-répétition + Bruitages cinéma)
import { saveManager } from './saveManager.js';

export const MUSIC_TRACKS = [
  { id: 1, file: 'assets/audio/music_01.mp3', title: 'Où s’ouvrent les Nuages' },
  { id: 2, file: 'assets/audio/music_02.mp3', title: 'Mandolines du Ciel' },
  { id: 3, file: 'assets/audio/music_03.mp3', title: 'Crête de Cristal' },
  { id: 4, file: 'assets/audio/music_04.mp3', title: 'Au-dessus des Cascades' },
  { id: 5, file: 'assets/audio/music_05.mp3', title: 'Vallée Dorée' },
  { id: 6, file: 'assets/audio/music_06.mp3', title: 'Haute Porte d’Ivoire' },
  { id: 7, file: 'assets/audio/music_07.mp3', title: 'Courbure des Cieux' },
  { id: 8, file: 'assets/audio/music_08.mp3', title: 'Citadelle des Étoiles' },
  { id: 9, file: 'assets/audio/music_09.mp3', title: 'Envol des Chevaucheurs' },
  { id: 10, file: 'assets/audio/music_10.mp3', title: 'Couronne des Vents' },
];

class AudioManager {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.unlocked = false;
    this.availableTracks = [];
    this.playedQueue = [];
    this.currentTrackIndex = -1;
    this.ambientTimer = null;
    this.ambientStep = 0;

    // Élément audio unique pré-créé pour lecture 100 % synchrone sur iOS WKWebView (zéro fetch HEAD / setTimeout !)
    this.musicEl = typeof Audio !== 'undefined' ? new Audio() : null;
    if (this.musicEl) {
      this.musicEl.preload = 'auto';
      this.musicEl.playsInline = true;
      this.musicEl.setAttribute('playsinline', '');
      this.musicEl.setAttribute('webkit-playsinline', '');
      this.musicEl.addEventListener('ended', () => this.playNextMp3());
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (!this.musicEl || !this.unlocked) return;
          if (document.hidden) {
            if (!this.musicEl.paused) this.musicEl.pause();
          } else if (saveManager.state.musicVol > 0.01 && this.availableTracks.length > 0 && this.musicEl.src) {
            this.musicEl.play().catch(() => {});
          }
        });
      }
    }
  }

  async initCatalog(manifestTracks = []) {
    this.availableTracks = Array.isArray(manifestTracks) ? manifestTracks : [];
  }

  _ensureNoiseBuffer() {
    if (!this.ctx || this.noiseBuffer) return;
    const len = Math.floor(this.ctx.sampleRate * 0.25);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.08 * white) / 1.08;
      data[i] = last * 3.2;
    }
    this.noiseBuffer = buf;
  }

  unlock() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this._ensureNoiseBuffer();
    this.unlocked = true;
    // Lecture synchrone immédiate dans le geste utilisateur (indispensable iPhone Safari/WKWebView !)
    this.ensureMusicPlaying();
  }

  setMusicVolume(v) {
    saveManager.state.musicVol = Math.max(0, Math.min(1, Number(v)));
    saveManager.save();
    if (this.musicEl) {
      this.musicEl.volume = saveManager.state.musicVol * 0.58;
      if (saveManager.state.musicVol <= 0.01 && !this.musicEl.paused) {
        this.musicEl.pause();
      } else if (saveManager.state.musicVol > 0.01 && this.availableTracks.length > 0 && this.musicEl.paused && this.unlocked) {
        this.musicEl.play().catch(() => {});
      }
    }
  }

  setSfxVolume(v) {
    saveManager.state.sfxVol = Math.max(0, Math.min(1, Number(v)));
    saveManager.save();
  }

  pickNextTrackIndex() {
    const n = this.availableTracks.length;
    if (n === 0) return -1;
    if (n === 1) return 0;
    if (this.playedQueue.length >= n) this.playedQueue = [];
    const remaining = [];
    for (let i = 0; i < n; i++) {
      if (!this.playedQueue.includes(i) && i !== this.currentTrackIndex) remaining.push(i);
    }
    const pool = remaining.length > 0 ? remaining : [0];
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    this.playedQueue.push(chosen);
    return chosen;
  }

  ensureMusicPlaying() {
    if (!this.unlocked || saveManager.state.musicVol <= 0.01) return;
    if (this.availableTracks.length > 0 && this.musicEl) {
      if (!this.musicEl.paused && this.musicEl.src) return;
      this.playNextMp3();
    } else if (!this.ambientTimer) {
      this.startGentleHarpAmbient();
    }
  }

  playNextMp3() {
    if (!this.musicEl) return;
    const idx = this.pickNextTrackIndex();
    if (idx < 0) return;
    this.currentTrackIndex = idx;
    const src = this.availableTracks[idx];
    try {
      this.musicEl.src = src;
      this.musicEl.volume = saveManager.state.musicVol * 0.58;
      const p = this.musicEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    } catch {
      this.startGentleHarpAmbient();
    }
  }

  startGentleHarpAmbient() {
    if (this.ambientTimer) return;
    // Progression rêveuse pentatonique douce en attendant l'ajout des 8 MP3 instrumentaux uniques
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 392.0, 329.63, 293.66, 349.23, 440.0, 523.25, 659.25];
    this.ambientTimer = setInterval(() => {
      if (!this.unlocked || !this.ctx || document.hidden || saveManager.state.musicVol <= 0.01) return;
      const vol = saveManager.state.musicVol * 0.036;
      const freq = notes[this.ambientStep % notes.length];
      this.ambientStep++;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 1.2);
    }, 620);
  }

  playSfx(kind, combo = 1) {
    if (!this.unlocked || !this.ctx || saveManager.state.sfxVol <= 0.01) return;
    const vol = saveManager.state.sfxVol * 0.22;
    const t = this.ctx.currentTime;

    const tone = (freq, freqEnd, dur, type = 'sine', gainScale = 1, delay = 0) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t + delay);
      if (freqEnd !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + delay + dur);
      g.gain.setValueAtTime(0.0001, t + delay);
      g.gain.linearRampToValueAtTime(vol * gainScale, t + delay + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t + delay);
      osc.stop(t + delay + dur + 0.02);
    };

    const whoosh = (cutoffStart, cutoffEnd, dur, gainScale = 0.45) => {
      this._ensureNoiseBuffer();
      if (!this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.4;
      filter.frequency.setValueAtTime(cutoffStart, t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(80, cutoffEnd), t + dur);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol * gainScale, t + dur * 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(this.ctx.destination);
      src.start(t);
      src.stop(t + dur + 0.02);
    };

    // Gamme musicale ascendante satisfaisante sur les combos (do-ré-mi-sol-la-do)
    const comboMul = Math.pow(1.06, Math.min(10, Math.max(0, combo - 1)));

    if (kind === 'wing') {
      // Vrai souffle d'aile feutré + légère basse douce
      whoosh(420, 175, 0.16, 0.36);
      tone(125, 76, 0.13, 'sine', 0.18);
    } else if (kind === 'elan') {
      whoosh(620, 1650, 0.24, 0.65);
      tone(340, 920, 0.22, 'triangle', 0.85);
      tone(523, 1046, 0.28, 'sine', 0.6, 0.04);
    } else if (kind === 'star') {
      tone(784 * comboMul, 1175 * comboMul, 0.13, 'sine', 0.68);
      tone(1175 * comboMul, 1568 * comboMul, 0.15, 'triangle', 0.46, 0.045);
    } else if (kind === 'gem') {
      tone(740 * comboMul, 1480 * comboMul, 0.18, 'triangle', 0.78);
      tone(1108 * comboMul, 2217 * comboMul, 0.22, 'sine', 0.45, 0.055);
    } else if (kind === 'ring') {
      whoosh(540, 1400, 0.20, 0.45);
      tone(523.25 * comboMul, 659.25 * comboMul, 0.14, 'sine', 0.75);
      tone(659.25 * comboMul, 783.99 * comboMul, 0.18, 'sine', 0.7, 0.055);
      tone(783.99 * comboMul, 1046.5 * comboMul, 0.25, 'triangle', 0.65, 0.11);
    } else if (kind === 'shield') {
      [587.33, 880, 1174.66].forEach((f, idx) => tone(f, f * 1.04, 0.24, 'sine', 0.62, idx * 0.045));
    } else if (kind === 'rescue') {
      [523, 659, 784, 1046, 1318].forEach((f, idx) => tone(f, f * 1.02, 0.24, 'sine', 0.62, idx * 0.055));
    } else if (kind === 'deflect') {
      whoosh(900, 2200, 0.16, 0.55);
      tone(460, 1240, 0.18, 'sawtooth', 0.52);
      tone(880, 1620, 0.22, 'triangle', 0.75, 0.045);
    } else if (kind === 'boss_hit') {
      tone(220, 90, 0.26, 'sawtooth', 0.78);
      tone(520, 840, 0.22, 'triangle', 0.65, 0.05);
    } else if (kind === 'hurt') {
      tone(260, 110, 0.26, 'sawtooth', 0.7);
    } else if (kind === 'victory') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => tone(f, f, 0.34, 'triangle', 0.75, idx * 0.085));
    } else if (kind === 'click') {
      tone(640, 820, 0.07, 'sine', 0.45);
    }
  }
}

export const audioManager = new AudioManager();
