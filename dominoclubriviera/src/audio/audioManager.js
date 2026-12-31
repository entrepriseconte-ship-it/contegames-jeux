/**
 * Domino Club — Riviera 1962
 * Authentic Wood Foley Synthesizer (WebAudio) +
 * 8 Cuban Instrumental Tracks Non-Repeating Shuffle Player with smooth table ducking.
 */

const DEFAULT_TRACKS = [
  { id: '01', file: 'assets/audio/music/01_terrasse_riviera_accueil.mp3', title: 'Son de Villefranche', genre: 'Son cubano' },
  { id: '02', file: 'assets/audio/music/02_son_du_port.mp3', title: 'Brise du Malecón', genre: 'Son cubano' },
  { id: '03', file: 'assets/audio/music/03_bolero_coucher_soleil.mp3', title: 'Terrasse 1962', genre: 'Son cubano' },
  { id: '04', file: 'assets/audio/music/04_chachacha_palmiers.mp3', title: 'Boléro du Cap-Ferrat', genre: 'Boléro' },
  { id: '05', file: 'assets/audio/music/05_guajira_terrasse.mp3', title: 'Crépuscule à Nice', genre: 'Boléro' },
  { id: '06', file: 'assets/audio/music/06_danzon_riviera_62.mp3', title: 'Cha-cha des Agrumes', genre: 'Cha-cha-chá' },
  { id: '07', file: 'assets/audio/music/07_son_havane_ete.mp3', title: 'Guajira de Menton', genre: 'Guajira' },
  { id: '08', file: 'assets/audio/music/08_bolero_etoiles_club.mp3', title: 'Danzón du Club', genre: 'Danzón' },
];

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.musicEnabled = true;
    this.tracks = [...DEFAULT_TRACKS];
    this.queue = [];
    this.lastTrackId = null;
    this.currentAudio = null;
    this.currentTrack = null;
    this.isAtTable = false;
    this.targetMusicVolume = 0.54;
    this.unlocked = false;
    this.availableFiles = new Set();
    this.manifestLoaded = false;
    this.fadeRaf = null;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  async initManifest() {
    if (this.manifestLoaded) return;
    this.manifestLoaded = true;
    try {
      const res = await fetch('assets/audio/music/manifest.json', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.tracks) && data.tracks.length > 0) {
          this.tracks = data.tracks.map((t, i) => {
            const rawFile = typeof t === 'string' ? t : t.file;
            const file = rawFile.startsWith('assets/') ? rawFile : `assets/audio/music/${rawFile}`;
            return {
              id: (typeof t === 'object' && t.id) || String(i + 1).padStart(2, '0'),
              file,
              title: (typeof t === 'object' && t.title) || DEFAULT_TRACKS[i % DEFAULT_TRACKS.length].title,
              genre: (typeof t === 'object' && t.genre) || 'Cuban Instrumental',
            };
          });
          for (const t of this.tracks) this.availableFiles.add(t.file);
        } else if (Array.isArray(data.available) && data.available.length > 0) {
          this.tracks = data.available.map((entry, i) => {
            const name = entry.endsWith('.mp3') ? entry : `${entry}.mp3`;
            const file = name.startsWith('assets/') ? name : `assets/audio/music/${name}`;
            const def = DEFAULT_TRACKS[i % DEFAULT_TRACKS.length];
            return { id: def.id, file, title: def.title, genre: def.genre };
          });
          for (const t of this.tracks) this.availableFiles.add(t.file);
        }
      }
    } catch {
      // Manifest not yet present — will gracefully remain silent until MP3s are added
    }
  }

  unlockFromGesture() {
    this.ensureContext();
    if (!this.unlocked) {
      this.unlocked = true;
      if (this.musicEnabled && this.availableFiles.size > 0 && !this.currentAudio) {
        this.playNextTrack();
      }
    }
  }

  setSfxEnabled(v) {
    this.sfxEnabled = Boolean(v);
  }

  setMusicEnabled(v) {
    this.musicEnabled = Boolean(v);
    if (!this.musicEnabled) {
      if (this.currentAudio) {
        this.currentAudio.pause();
      }
    } else if (this.unlocked) {
      if (this.currentAudio) {
        this.currentAudio.play().catch(() => {});
        this.fadeToVolume(this.targetMusicVolume);
      } else if (this.availableFiles.size > 0) {
        this.playNextTrack();
      }
    }
  }

  /**
   * Smoothly lower volume when sitting at the domino table so wooden clacks take center stage.
   */
  setTableMode(atTable) {
    this.isAtTable = Boolean(atTable);
    this.targetMusicVolume = this.isAtTable ? 0.21 : 0.54;
    this.fadeToVolume(this.targetMusicVolume);
  }

  fadeToVolume(target) {
    if (!this.currentAudio) return;
    if (this.fadeRaf) cancelAnimationFrame(this.fadeRaf);
    const audio = this.currentAudio;
    const step = () => {
      const diff = target - audio.volume;
      if (Math.abs(diff) < 0.01) {
        audio.volume = Math.max(0, Math.min(1, target));
        return;
      }
      audio.volume = Math.max(0, Math.min(1, audio.volume + diff * 0.09));
      this.fadeRaf = requestAnimationFrame(step);
    };
    this.fadeRaf = requestAnimationFrame(step);
  }

  refillQueue() {
    const pool = this.tracks.filter((t) => this.availableFiles.has(t.file));
    if (pool.length === 0) return;
    // Fisher-Yates shuffle guaranteeing no immediate repeat of lastTrackId
    const arr = [...pool];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.length > 1 && arr[0].id === this.lastTrackId) {
      [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
    }
    this.queue = arr;
  }

  playNextTrack() {
    if (!this.musicEnabled || this.availableFiles.size === 0) return;
    if (this.queue.length === 0) this.refillQueue();
    if (this.queue.length === 0) return;

    const next = this.queue.shift();
    this.lastTrackId = next.id;
    this.currentTrack = next;

    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.src = '';
    }
    const audio = new Audio(next.file);
    audio.volume = 0.02;
    audio.preload = 'auto';
    audio.addEventListener('ended', () => {
      this.playNextTrack();
    });
    audio.addEventListener('error', () => {
      // Remove missing track so we never loop errors
      this.availableFiles.delete(next.file);
      this.currentAudio = null;
    });
    this.currentAudio = audio;
    audio.play().then(() => {
      this.fadeToVolume(this.targetMusicVolume);
    }).catch(() => {
      // Autoplay blocked until next gesture
    });
  }

  // --- REALISTIC WOOD FOLEY (zero 8-bit beeps!) ---

  /**
   * Authentic matte solid-maple "toc" hitting baize felt, with organic pitch/timbre variations.
   */
  playWoodClack(intensity = 1.0) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const pitchVar = 0.92 + Math.random() * 0.17;
    const gainScale = Math.max(0.35, Math.min(1.25, intensity));

    // Layer 1: Short wooden impact click transient (filtered noise burst)
    const bufSize = Math.floor(ctx.sampleRate * 0.045);
    const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.18));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1180 * pitchVar, now);
    bp.Q.setValueAtTime(2.6, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.38 * gainScale, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
    noise.connect(bp).connect(nGain).connect(ctx.destination);
    noise.start(now);

    // Layer 2: Hardwood maple body resonance (dual damped modes)
    const modes = [
      { freq: 410 * pitchVar, decay: 0.068, vol: 0.30 },
      { freq: 940 * pitchVar, decay: 0.036, vol: 0.19 },
    ];
    for (const m of modes) {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(m.freq * 1.08, now);
      osc.frequency.exponentialRampToValueAtTime(m.freq, now + 0.015);
      const g = ctx.createGain();
      g.gain.setValueAtTime(m.vol * gainScale, now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + m.decay);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + m.decay + 0.01);
    }

    // Layer 3: Soft baize felt table thump
    const thump = ctx.createOscillator();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(155 * pitchVar, now);
    thump.frequency.exponentialRampToValueAtTime(68, now + 0.055);
    const tGain = ctx.createGain();
    tGain.gain.setValueAtTime(0.24 * gainScale, now);
    tGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.06);
    thump.connect(tGain).connect(ctx.destination);
    thump.start(now);
    thump.stop(now + 0.065);
  }

  playWoodPick() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const p = 0.95 + Math.random() * 0.12;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660 * p, now);
    osc.frequency.exponentialRampToValueAtTime(420 * p, now + 0.025);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.03);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  playWoodSlide() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.11);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      ch[i] = (Math.random() * 2 - 1) * env * 0.35;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const lp = ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.setValueAtTime(750, now);
    lp.Q.setValueAtTime(1.4, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.16, now);
    src.connect(lp).connect(g).connect(ctx.destination);
    src.start(now);
  }

  playShuffle() {
    if (!this.sfxEnabled) return;
    const delays = [0, 55, 115, 185, 245];
    delays.forEach((d, i) => {
      setTimeout(() => this.playWoodClack(0.45 + i * 0.08), d);
    });
  }

  playWarmChord(win = true) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Acoustic marimba/nylon-guitar warm chord (C major 6 for win, A minor gentle for loss)
    const freqs = win ? [261.63, 329.63, 392.0, 440.0, 523.25] : [293.66, 261.63, 220.0];
    freqs.forEach((f, i) => {
      const start = now + i * 0.075;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.11, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, start + 0.48);
      osc.connect(g).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.5);
    });
  }
}
