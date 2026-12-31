/**
 * Audio Manager Studio — L'EFFET DOMINO (CONTE GAMES STUDIO)
 * - Zéro musique chiptune/8-bit WebAudio !
 * - Prêt pour les 10 musiques MP3 instrumentales Gemini Lyria (assets/audio/music/manifest.json),
 *   lecture toujours aléatoire sans jamais répéter la même piste sur 2 niveaux à la suite,
 *   zéro erreur 404 tant que le dossier attend les MP3.
 * - Effets sonores acoustiques riches & distincts (bois, dominos à hauteur montante,
 *   bille chromée, ressort, levier, aimant, cloche harmonique, coffre, lanterne, fanfare 3 couronnes).
 * - Master Audio Gate GamePix respecté.
 */

export class AudioManager {
  constructor(saveManager) {
    this.save = saveManager;
    this.ctx = null;
    this.mutedByPlatform = false;
    this.unlocked = false;

    // Playlist MP3 instrumentale
    this.tracks = [];
    this.audioEl = null;
    this.currentTrackIndex = -1;
    this.lastLevelTrackIndex = -1;
    this.manifestLoaded = false;

    this._initPlatformGate();
  }

  _initPlatformGate() {
    if (typeof window !== 'undefined' && window.GamePix) {
      try {
        if (typeof window.GamePix.onMute === 'function') {
          window.GamePix.onMute(() => {
            this.mutedByPlatform = true;
            this._syncMusicVolume();
          });
        }
        if (typeof window.GamePix.onUnmute === 'function') {
          window.GamePix.onUnmute(() => {
            this.mutedByPlatform = false;
            this._syncMusicVolume();
          });
        }
      } catch {}
    }
  }

  async loadManifest() {
    if (this.manifestLoaded) return this.tracks;
    this.manifestLoaded = true;
    try {
      const res = await fetch('./assets/audio/music/manifest.json', { cache: 'no-store' });
      if (!res.ok) return [];
      const data = await res.json();
      if (Array.isArray(data.tracks)) {
        this.tracks = data.tracks.filter((t) => t && t.file);
      }
    } catch {
      this.tracks = [];
    }
    return this.tracks;
  }

  unlock() {
    this.unlocked = true;
    if (!this.ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.tracks.length > 0 && (!this.audioEl || this.audioEl.paused)) {
      this.playNextRandomTrack();
    }
  }

  setMusicVolume(v) {
    this.save.data.settings.musicVol = Math.max(0, Math.min(1, v));
    this.save.save();
    this._syncMusicVolume();
  }

  setSfxVolume(v) {
    this.save.data.settings.sfxVol = Math.max(0, Math.min(1, v));
    this.save.save();
  }

  getEffectiveMusicVol() {
    if (this.mutedByPlatform) return 0;
    return this.save.data.settings.musicVol ?? 0.72;
  }

  getEffectiveSfxVol() {
    if (this.mutedByPlatform) return 0;
    return this.save.data.settings.sfxVol ?? 0.85;
  }

  _syncMusicVolume() {
    if (this.audioEl) {
      this.audioEl.volume = this.getEffectiveMusicVol();
      this.audioEl.muted = this.mutedByPlatform || this.getEffectiveMusicVol() <= 0.001;
    }
  }

  /** Lecture aléatoire sans JAMAIS répéter la même piste deux niveaux de suite */
  playNextRandomTrack(forNewLevel = false) {
    if (!this.tracks.length || typeof Audio === 'undefined') return null;
    let pool = this.tracks.map((_, i) => i);
    const avoid = forNewLevel ? this.lastLevelTrackIndex : this.currentTrackIndex;
    if (pool.length > 1 && avoid >= 0) {
      pool = pool.filter((i) => i !== avoid);
    }
    const nextIdx = pool[Math.floor(Math.random() * pool.length)];
    this.currentTrackIndex = nextIdx;
    if (forNewLevel) this.lastLevelTrackIndex = nextIdx;

    const track = this.tracks[nextIdx];
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.addEventListener('ended', () => this.playNextRandomTrack(false));
    }
    this.audioEl.src = `./assets/audio/music/${track.file}`;
    this._syncMusicVolume();
    if (this.unlocked) {
      this.audioEl.play().catch(() => {});
    }
    return track;
  }

  getCurrentTrackTitle() {
    if (this.currentTrackIndex >= 0 && this.tracks[this.currentTrackIndex]) {
      return this.tracks[this.currentTrackIndex].title || this.tracks[this.currentTrackIndex].file;
    }
    return null;
  }

  // --- Effets sonores acoustiques (WebAudio pur SFX, volume indépendant) ---
  _tone(freq, dur, type = 'sine', gainVal = 0.2, freqEnd = null, delay = 0) {
    const vol = this.getEffectiveSfxVol();
    if (!this.ctx || vol <= 0.01) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + dur);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal * vol, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  _noiseBurst(dur, filterFreq, gainVal = 0.16, delay = 0) {
    const vol = this.getEffectiveSfxVol();
    if (!this.ctx || vol <= 0.01) return;
    const now = this.ctx.currentTime + delay;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(filterFreq, now);
    flt.Q.setValueAtTime(2.8, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainVal * vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.ctx.destination);
    src.start(now);
  }

  playUiClick() {
    this._tone(520, 0.06, 'triangle', 0.14, 380);
  }

  playPlaceWood() {
    this._noiseBurst(0.045, 720, 0.22);
    this._tone(210, 0.065, 'triangle', 0.18, 130);
  }

  playRotateTick() {
    this._tone(640, 0.035, 'sine', 0.1, 740);
  }

  playDominoClack(chainOrder = 1) {
    const step = Math.min(20, chainOrder);
    const base = 360 * Math.pow(1.032, step);
    this._noiseBurst(0.035, 1650 + step * 45, 0.24);
    this._tone(base, 0.055, 'triangle', 0.2, base * 0.65);
  }

  playBallRoll() {
    this._tone(160, 0.14, 'sine', 0.12, 220);
    this._noiseBurst(0.08, 950, 0.09);
  }

  playSpringBoing() {
    this._tone(190, 0.28, 'sine', 0.22, 520);
    this._tone(285, 0.22, 'triangle', 0.14, 680, 0.02);
  }

  playLeverClick() {
    this._noiseBurst(0.05, 1200, 0.2);
    this._tone(310, 0.08, 'triangle', 0.18, 490);
  }

  playMagnetHum() {
    this._tone(145, 0.26, 'sine', 0.14, 210);
    this._tone(290, 0.22, 'triangle', 0.08, 420);
  }

  playSwitchOn() {
    this._tone(523.25, 0.12, 'triangle', 0.18, 659.25);
    this._tone(783.99, 0.18, 'sine', 0.16, null, 0.05);
  }

  playGearSpin() {
    this._noiseBurst(0.09, 1380, 0.12);
    this._tone(260, 0.12, 'triangle', 0.1, 340);
  }

  playGoal(goalType) {
    if (goalType === 'bell') {
      this._tone(880, 0.75, 'sine', 0.25);
      this._tone(1760, 0.55, 'sine', 0.14);
      this._tone(2637, 0.4, 'sine', 0.08);
    } else if (goalType === 'chest' || goalType === 'key_lock') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this._tone(f, 0.28, 'triangle', 0.18, null, i * 0.07);
      });
    } else if (goalType === 'songbird') {
      [1046, 1318, 1568, 1397, 1760].forEach((f, i) => {
        this._tone(f, 0.11, 'sine', 0.15, f * 1.08, i * 0.075);
      });
    } else {
      [440, 554.37, 659.25, 880].forEach((f, i) => {
        this._tone(f, 0.3, 'triangle', 0.18, null, i * 0.065);
      });
    }
  }

  playFailSoft() {
    this._tone(290, 0.16, 'triangle', 0.15, 220);
    this._tone(215, 0.22, 'sine', 0.13, 170, 0.12);
  }

  playVictoryFanfare(crowns = 3) {
    const notes = crowns >= 3
      ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
      : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this._tone(f, 0.38, 'triangle', 0.2, null, i * 0.09);
      this._tone(f * 0.5, 0.35, 'sine', 0.1, null, i * 0.09);
    });
  }
}
