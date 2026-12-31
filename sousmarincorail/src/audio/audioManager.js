// Le Sous-Marin de Corail — Audio Aquatique Doux & Playlist Aléatoire Sans Répétition (8+ MP3)
// ZERO musique 8-bit/chiptune ! Supporte assets/audio/music/manifest.json + assets/audio/tracks.json.
// Lecture TOUJOURS ALÉATOIRE (shuffle bag) & JAMAIS la même musique sur 2 niveaux à la suite !

export class AudioManager {
  constructor(saveManager) {
    this.save = saveManager;
    this.ctx = null;
    this.noiseBuffer = null;
    this.gates = new Set();
    this.tracks = [];
    this.audioEl = null;
    this.currentTrackIdx = -1;
    this.lastLevelTrackIdx = -1;
    this._shuffleBag = [];
    this.isPlayingMusic = false;
    this._manifestLoaded = false;

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.pauseForGate('tab_hidden');
        else this.resumeFromGate('tab_hidden');
      });
    }
  }

  async loadPlaylistManifest() {
    if (this._manifestLoaded || typeof fetch === 'undefined') return this.tracks;
    this._manifestLoaded = true;
    const collected = [];
    const seen = new Set();

    const tryLoad = async (url, baseDir) => {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) return;
        const json = await res.json();
        if (Array.isArray(json.tracks)) {
          for (const tr of json.tracks) {
            if (!tr || !tr.file) continue;
            const src = tr.src || (tr.file.startsWith('./') || tr.file.startsWith('assets/') ? tr.file : `${baseDir}${tr.file}`);
            if (!seen.has(src)) {
              seen.add(src);
              collected.push({ file: tr.file, title: tr.title || tr.file, src });
            }
          }
        }
      } catch {
        // Silencieux si manifeste absent ou hors ligne
      }
    };

    await tryLoad('./assets/audio/music/manifest.json', './assets/audio/music/');
    if (collected.length === 0) {
      await tryLoad('./assets/audio/tracks.json', './assets/audio/');
    }

    this.tracks = collected;
    this._refillShuffleBag(this.lastLevelTrackIdx);
    return this.tracks;
  }

  _refillShuffleBag(excludeIdx = -1) {
    const n = this.tracks.length;
    if (n === 0) {
      this._shuffleBag = [];
      return;
    }
    const indices = Array.from({ length: n }, (_, i) => i);
    // Mélange de Fisher-Yates
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    // Garantir qu'on ne tire JAMAIS la même piste que celle qui vient de jouer
    if (n > 1 && excludeIdx >= 0 && indices[indices.length - 1] === excludeIdx) {
      [indices[0], indices[indices.length - 1]] = [indices[indices.length - 1], indices[0]];
    }
    this._shuffleBag = indices;
  }

  pickNextRandomTrackIdx(excludeIdx = this.currentTrackIdx) {
    const n = this.tracks.length;
    if (n === 0) return -1;
    if (n === 1) return 0;
    if (this._shuffleBag.length === 0) {
      this._refillShuffleBag(excludeIdx);
    }
    let next = this._shuffleBag.pop();
    if (next === excludeIdx) {
      if (this._shuffleBag.length === 0) this._refillShuffleBag(excludeIdx);
      const alt = this._shuffleBag.pop();
      this._shuffleBag.unshift(next);
      next = alt;
    }
    return next;
  }

  onLevelStart() {
    if (!this.tracks.length || !this.save.data.musicEnabled || this.isMutedByGate()) return;
    const nextIdx = this.pickNextRandomTrackIdx(this.lastLevelTrackIdx);
    if (nextIdx >= 0) {
      this.lastLevelTrackIdx = nextIdx;
      this.playTrack(nextIdx);
    }
  }

  _ensureCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
        const len = Math.floor(this.ctx.sampleRate * 0.5);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
        this.noiseBuffer = buf;
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended' && this.gates.size === 0) {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  isMutedByGate() {
    return this.gates.size > 0;
  }

  pauseForGate(reason) {
    this.gates.add(reason);
    if (this.audioEl && !this.audioEl.paused) {
      this.audioEl.pause();
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  resumeFromGate(reason) {
    this.gates.delete(reason);
    if (this.gates.size > 0) return;
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.audioEl && this.save.data.musicEnabled && this.isPlayingMusic) {
      this.audioEl.play().catch(() => {});
    }
  }

  setSfxEnabled(v) {
    this.save.data.sfxEnabled = Boolean(v);
    this.save.save();
  }

  setMusicEnabled(v) {
    this.save.data.musicEnabled = Boolean(v);
    this.save.save();
    if (!v) {
      if (this.audioEl) this.audioEl.pause();
      this.isPlayingMusic = false;
    } else if (this.tracks.length > 0) {
      const idx = this.currentTrackIdx >= 0 ? this.currentTrackIdx : this.pickNextRandomTrackIdx(-1);
      if (idx >= 0) this.playTrack(idx);
    }
  }

  setSfxVolume(v) {
    this.save.data.sfxVolume = Math.max(0, Math.min(1, Number(v)));
    this.save.save();
  }

  setMusicVolume(v) {
    this.save.data.musicVolume = Math.max(0, Math.min(1, Number(v)));
    this.save.save();
    if (this.audioEl) this.audioEl.volume = this.save.data.musicVolume;
  }

  playTrack(idx) {
    if (!this.tracks.length || typeof Audio === 'undefined') return;
    this.currentTrackIdx = ((idx % this.tracks.length) + this.tracks.length) % this.tracks.length;
    this.lastLevelTrackIdx = this.currentTrackIdx;
    this.save.data.currentTrackIdx = this.currentTrackIdx;
    this.save.save();
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.preload = 'auto';
      this.audioEl.playsInline = true;
      try { this.audioEl.setAttribute('playsinline', ''); this.audioEl.setAttribute('webkit-playsinline', ''); } catch {}
      this.audioEl.addEventListener('ended', () => {
        const nextIdx = this.pickNextRandomTrackIdx(this.currentTrackIdx);
        if (nextIdx >= 0) this.playTrack(nextIdx);
      });
      this.audioEl.addEventListener('error', () => {
        // Ignore silencieusement si un MP3 n'est pas encore importé
        this.isPlayingMusic = false;
      });
    }
    const tr = this.tracks[this.currentTrackIdx];
    this.audioEl.src = tr.src || `./assets/audio/music/${tr.file}`;
    this.audioEl.volume = this.save.data.musicVolume;
    this.isPlayingMusic = true;
    if (this.save.data.musicEnabled && !this.isMutedByGate()) {
      this.audioEl.play().catch(() => {});
    }
  }

  unlockOnGesture() {
    this._ensureCtx();
    if (this.save.data.musicEnabled && this.tracks.length > 0 && !this.isPlayingMusic && !this.isMutedByGate()) {
      const idx = this.pickNextRandomTrackIdx(this.lastLevelTrackIdx);
      if (idx >= 0) this.playTrack(idx);
    }
  }

  // --- Effets aquatiques doux (bulles filtrées, ping sonar, pince laiton, carillon perle/sauvetage) ---

  playClawClick() {
    if (!this.save.data.sfxEnabled || this.isMutedByGate()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.14 * this.save.data.sfxVolume;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.08);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);

    const snap = ctx.createOscillator();
    const sg = ctx.createGain();
    snap.type = 'sine';
    snap.frequency.setValueAtTime(1320, now + 0.02);
    snap.frequency.exponentialRampToValueAtTime(860, now + 0.09);
    sg.gain.setValueAtTime(vol * 0.45, now + 0.02);
    sg.gain.exponentialRampToValueAtTime(0.0008, now + 0.10);
    snap.connect(sg).connect(ctx.destination);
    snap.start(now + 0.02);
    snap.stop(now + 0.105);
  }

  playSonarPing() {
    if (!this.save.data.sfxEnabled || this.isMutedByGate()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.15 * this.save.data.sfxVolume;

    [0, 0.24].forEach((delay, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const baseFreq = idx === 0 ? 1174.66 : 1174.66 * 0.992;
      osc.frequency.setValueAtTime(baseFreq, now + delay);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.04, now + delay + 0.55);
      const amp = idx === 0 ? vol : vol * 0.36;
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.linearRampToValueAtTime(amp, now + delay + 0.022);
      g.gain.exponentialRampToValueAtTime(0.0006, now + delay + 0.65);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + 0.68);
    });
  }

  playBubbleBurst(strong = false) {
    if (!this.save.data.sfxEnabled || this.isMutedByGate()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = (strong ? 0.14 : 0.09) * this.save.data.sfxVolume;

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.24);
      filter.Q.value = 3.2;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(vol * 0.65, now + 0.04);
      ng.gain.exponentialRampToValueAtTime(0.0008, now + 0.26);
      src.connect(filter).connect(ng).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.28);
    }

    const freqs = strong ? [340, 490, 680, 920] : [380, 560, 740];
    freqs.forEach((f, i) => {
      const t = now + i * 0.042;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 1.55, t + 0.075);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol * 0.72, t + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.085);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.09);
    });
  }

  playCollectChime() {
    if (!this.save.data.sfxEnabled || this.isMutedByGate()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.13 * this.save.data.sfxVolume;
    const notes = [659.25, 880.0, 1174.66, 1567.98];
    notes.forEach((f, i) => {
      const t = now + i * 0.05;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.42);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  }

  playHullHit() {
    if (!this.save.data.sfxEnabled || this.isMutedByGate()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.16 * this.save.data.sfxVolume;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.22);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  playVictoryFanfare() {
    if (!this.save.data.sfxEnabled || this.isMutedByGate()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.14 * this.save.data.sfxVolume;
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    chord.forEach((f, i) => {
      const t = now + i * 0.08;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.92);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.96);
    });
  }

  playDefeatTone() {
    if (!this.save.data.sfxEnabled || this.isMutedByGate()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.13 * this.save.data.sfxVolume;
    [392.0, 329.63, 261.63].forEach((f, i) => {
      const t = now + i * 0.16;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.45);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.48);
    });
  }

  playHunterAlert() {
    if (!this.save.data.sfxEnabled || this.isMutedByGate()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.13 * this.save.data.sfxVolume;
    [0, 0.14].forEach((delay) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 1200;
      osc.frequency.setValueAtTime(520, now + delay);
      osc.frequency.exponentialRampToValueAtTime(860, now + delay + 0.10);
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.linearRampToValueAtTime(vol * 0.7, now + delay + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + delay + 0.12);
      osc.connect(filt).connect(g).connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + 0.13);
    });
  }

  playWrongOrder() {
    if (!this.save.data.sfxEnabled || this.isMutedByGate()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.13 * this.save.data.sfxVolume;
    [260, 195].forEach((f, i) => {
      const t = now + i * 0.11;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.14);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }
}
