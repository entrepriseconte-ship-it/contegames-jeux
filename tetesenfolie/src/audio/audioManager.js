// ============================================================================
// TÊTES EN FOLIE ! — Lecteur 8 Musiques Aléatoires Sans Répétition + SFX Cartoon
// ============================================================================

export class AudioManager {
  constructor() {
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.ctx = null;
    this.manifest = null;
    this.playlist = [];
    this.queue = [];
    this.currentAudio = null;
    this.currentTrack = null;
    this.currentLevelBlock = -1;
    this.unlocked = false;

    try {
      const m = localStorage.getItem('tetes_en_folie_music');
      const s = localStorage.getItem('tetes_en_folie_sfx');
      if (m !== null) this.musicEnabled = m === '1';
      if (s !== null) this.sfxEnabled = s === '1';
    } catch {}
  }

  async initManifest() {
    if (this.manifest) return this.manifest;
    try {
      const res = await fetch('assets/audio/music/manifest.json', { cache: 'no-store' });
      if (res.ok) {
        this.manifest = await res.json();
        this.playlist = Array.isArray(this.manifest.tracks) ? this.manifest.tracks.slice() : [];
        this._refillQueue(null);
      }
    } catch {
      this.manifest = { tracks: [] };
      this.playlist = [];
    }
    return this.manifest;
  }

  _refillQueue(avoidId) {
    const arr = this.playlist.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (avoidId && arr.length > 1 && arr[0].id === avoidId) {
      [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
    }
    this.queue = arr;
  }

  _ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock(autoPlay = true) {
    this.unlocked = true;
    this._ensureCtx();
    if (autoPlay && this.musicEnabled && !this.currentAudio) {
      this.playNextMusic();
    }
  }

  // Change de musique aléatoirement sans répétition tous les 3 niveaux (1-3, 4-6, 7-9...)
  onLevelStart(levelNum) {
    const block = Math.floor((Math.max(1, Number(levelNum) || 1) - 1) / 3);
    this.unlocked = true;
    this._ensureCtx();
    if (!this.musicEnabled) {
      this.currentLevelBlock = block;
      return;
    }
    if (!this.currentAudio || this.currentLevelBlock !== block) {
      this.currentLevelBlock = block;
      this.playNextMusic();
    } else if (this.currentAudio.paused && !this._adPaused) {
      this.currentAudio.play().catch(() => {});
    }
  }

  async playNextMusic() {
    if (!this.musicEnabled) return;
    await this.initManifest();
    if (!this.playlist.length) return;
    if (!this.queue.length) {
      this._refillQueue(this.currentTrack?.id || null);
    }
    const next = this.queue.shift();
    if (!next) return;
    this.currentTrack = next;

    if (this.currentAudio) {
      this.currentAudio.onended = null;
      this.currentAudio.pause();
      this.currentAudio = null;
    }

    try {
      const audio = new Audio(next.src);
      audio.volume = 0.42;
      audio.preload = 'auto';
      audio.onended = () => {
        if (this.musicEnabled) this.playNextMusic();
      };
      this.currentAudio = audio;
      await audio.play().catch(() => {});
    } catch {}
  }

  setMusicEnabled(val) {
    this.musicEnabled = !!val;
    try {
      localStorage.setItem('tetes_en_folie_music', this.musicEnabled ? '1' : '0');
    } catch {}
    if (!this.musicEnabled && this.currentAudio) {
      this.currentAudio.pause();
    } else if (this.musicEnabled) {
      if (this.currentAudio) {
        this.currentAudio.play().catch(() => {});
      } else {
        this.playNextMusic();
      }
    }
  }

  setSfxEnabled(val) {
    this.sfxEnabled = !!val;
    try {
      localStorage.setItem('tetes_en_folie_sfx', this.sfxEnabled ? '1' : '0');
    } catch {}
  }

  pauseForAd(paused) {
    this._adPaused = !!paused;
    if (this._adPaused) {
      if (this.currentAudio && !this.currentAudio.paused) {
        this._resumeMusicAfterAd = true;
        this.currentAudio.pause();
      } else {
        this._resumeMusicAfterAd = false;
      }
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    } else {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (this._resumeMusicAfterAd && this.musicEnabled && this.currentAudio) {
        this.currentAudio.play().catch(() => {});
      }
      this._resumeMusicAfterAd = false;
    }
  }

  // === SFX CARTOON PIXAR ULTRA-EXPRESSIFS ===

  playPop(pitch = 1.0) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(760 * pitch, now + 0.085);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  playBonk(combo = 1, pitch = 1.0) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const boost = Math.min(1.8, 1 + (combo - 1) * 0.06);

    // Frappe cartoon rebondissante
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420 * pitch * boost, now);
    osc.frequency.exponentialRampToValueAtTime(160 * pitch, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(620 * pitch * boost, now + 0.15);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);

    // Clochette dorée d'impact
    const bell = ctx.createOscillator();
    const bg = ctx.createGain();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(880 * boost, now + 0.02);
    bg.gain.setValueAtTime(0.16, now + 0.02);
    bg.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    bell.connect(bg).connect(ctx.destination);
    bell.start(now + 0.02);
    bell.stop(now + 0.25);
  }

  playHoldTick(progress) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(360 + progress * 580, now);
    gain.gain.setValueAtTime(0.10, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playHoldJackpot() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f, now + i * 0.055);
      g.gain.setValueAtTime(0.22, now + i * 0.055);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.28);
      o.connect(g).connect(ctx.destination);
      o.start(now + i * 0.055);
      o.stop(now + i * 0.055 + 0.30);
    });
  }

  playTrapBoom() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(190, now);
    o.frequency.exponentialRampToValueAtTime(48, now + 0.32);
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    o.connect(g).connect(ctx.destination);
    o.start(now);
    o.stop(now + 0.35);
  }

  // Rire cartoon synthétisé drôle et varié quand une tête se moque du joueur !
  playMockLaugh(pitch = 1.0) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const syllables = 4;
    for (let i = 0; i < syllables; i++) {
      const t0 = now + i * 0.09;
      const o = ctx.createOscillator();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = 'triangle';
      const base = (390 - i * 26) * pitch;
      o.frequency.setValueAtTime(base * 1.15, t0);
      o.frequency.exponentialRampToValueAtTime(base * 0.84, t0 + 0.075);
      f.type = 'bandpass';
      f.frequency.setValueAtTime(1100 * pitch, t0);
      f.Q.value = 3.2;
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(0.24, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.08);
      o.connect(f).connect(g).connect(ctx.destination);
      o.start(t0);
      o.stop(t0 + 0.085);
    }
  }

  playSwapWhoosh() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(280, now);
    o.frequency.exponentialRampToValueAtTime(920, now + 0.16);
    o.frequency.exponentialRampToValueAtTime(340, now + 0.28);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
    o.connect(g).connect(ctx.destination);
    o.start(now);
    o.stop(now + 0.31);
  }

  playVictoryFanfare() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const seq = [523.25, 659.25, 783.99, 659.25, 1046.5];
    const times = [0, 0.10, 0.20, 0.32, 0.44];
    seq.forEach((f, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f, now + times[idx]);
      g.gain.setValueAtTime(0.24, now + times[idx]);
      g.gain.exponentialRampToValueAtTime(0.001, now + times[idx] + 0.36);
      o.connect(g).connect(ctx.destination);
      o.start(now + times[idx]);
      o.stop(now + times[idx] + 0.38);
    });
  }
}
