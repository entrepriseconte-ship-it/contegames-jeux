// Gestionnaire Audio Studio — Le Grimoire des Trois Lunes (CONTE GAMES STUDIO)
// 11 pistes MP3 instrumentales orchestrales + tirage aléatoire sans répétition consécutive
// + Master Audio Gate strict (GamePix / Pubs / Arrière-plan) + SFX cristallins harmonieux

export const MUSIC_PLAYLIST = Object.freeze([
  { id: 'accueil_grimoire', file: 'assets/audio/music/01_accueil_trois_lunes.mp3', titleKey: 'track_01', isHome: true },
  { id: 'bibliotheque_nuit', file: 'assets/audio/music/02_bibliotheque_celeste.mp3', titleKey: 'track_02' },
  { id: 'observatoire_astres', file: 'assets/audio/music/03_observatoire_astres.mp3', titleKey: 'track_03' },
  { id: 'serre_papillons', file: 'assets/audio/music/04_serre_papillons.mp3', titleKey: 'track_04' },
  { id: 'tour_astrolabe', file: 'assets/audio/music/05_tour_astrolabe.mp3', titleKey: 'track_05' },
  { id: 'sanctuaire_cristal', file: 'assets/audio/music/06_sanctuaire_cristal.mp3', titleKey: 'track_06' },
  { id: 'galerie_grimoires', file: 'assets/audio/music/07_galerie_grimoires.mp3', titleKey: 'track_07' },
  { id: 'archives_minuit', file: 'assets/audio/music/08_archives_minuit.mp3', titleKey: 'track_08' },
  { id: 'tisserand_lumiere', file: 'assets/audio/music/09_tisserand_lumiere.mp3', titleKey: 'track_09' },
  { id: 'coeur_trois_lunes', file: 'assets/audio/music/11_coeur_trois_lunes.mp3', titleKey: 'track_11' }
]);

export class AudioManager {
  constructor(saveManager) {
    this.save = saveManager;
    this.ctx = null;
    this.masterGain = null;
    this.currentTrackId = null;
    this.lastLevelTrackId = null;
    this.currentAudio = null;
    this._audioEl = null;
    this._needsUnlock = true;
    this._userStopped = false;
    this._pendingTrack = null;
    this.availableTracks = new Set(MUSIC_PLAYLIST.map((t) => t.id));
    this.probeDone = false;
    this.fadeTimer = null;
    this.isPreviewing = false;

    // Master Audio Gate (GamePix / Pubs / Visibilité onglet)
    this.externalMuted = false;
    this.externalPaused = false;
    this.adPaused = false;
    this.pageHidden = false;
    this._wasPlayingBeforeGate = false;

    this._bindLifecycleGates();
    this._bindIosUnlock();
  }

  _getAudioEl() {
    if (!this._audioEl && typeof Audio !== 'undefined') {
      const el = new Audio();
      el.preload = 'auto';
      el.playsInline = true;
      try { el.setAttribute('playsinline', ''); el.setAttribute('webkit-playsinline', ''); } catch {}
      this._audioEl = el;
    }
    return this._audioEl;
  }

  _bindIosUnlock() {
    if (typeof window === 'undefined') return;
    const onGesture = (e) => {
      if (this.isGateClosed) return;
      this._ensureContext();
      if (!this._needsUnlock || this._userStopped) return;
      if (e?.target && typeof e.target.closest === 'function' && e.target.closest('[data-play-track]')) return;
      const el = this.currentAudio;
      if (el && el.src && el.paused) {
        const p = el.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            this._needsUnlock = false;
            this._fadeVolume(el, this.musicVolume, 250);
          }).catch(() => {});
        }
      } else if (this._pendingTrack) {
        const pt = this._pendingTrack;
        this._pendingTrack = null;
        this.playTrack(pt.id, pt.opts);
      }
    };
    for (const ev of ['touchstart', 'pointerdown', 'click', 'keydown']) {
      window.addEventListener(ev, onGesture, { capture: true, passive: true });
    }
  }

  _bindLifecycleGates() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        this.pageHidden = document.hidden;
        this._applyMasterGate();
      });
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', () => {
        this.pageHidden = true;
        this._applyMasterGate();
      });
      window.addEventListener('pageshow', () => {
        this.pageHidden = false;
        this._applyMasterGate();
      });
    }
  }

  get isGateClosed() {
    return Boolean(this.muted || this.externalMuted || this.externalPaused || this.adPaused || this.pageHidden);
  }

  setExternalMute(flag) {
    this.externalMuted = Boolean(flag);
    this._applyMasterGate();
  }

  setExternalPaused(flag) {
    this.externalPaused = Boolean(flag);
    this._applyMasterGate();
  }

  pauseForAd() {
    this.adPaused = true;
    this._applyMasterGate();
  }

  resumeFromAd() {
    this.adPaused = false;
    this._applyMasterGate();
  }

  _applyMasterGate() {
    const closed = this.isGateClosed;
    if (closed) {
      if (this.fadeTimer) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
      if (this.masterGain && this.ctx) {
        try {
          this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
          this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
        } catch {}
      }
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
      if (this.currentAudio) {
        try {
          if (!this.currentAudio.paused) this._wasPlayingBeforeGate = true;
          this.currentAudio.muted = true;
          this.currentAudio.volume = 0;
          this.currentAudio.pause();
        } catch {}
      }
    } else {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (this.masterGain && this.ctx) {
        try {
          this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
          this.masterGain.gain.setValueAtTime(1, this.ctx.currentTime);
        } catch {}
      }
      if (this.currentAudio) {
        try {
          this.currentAudio.muted = false;
          this.currentAudio.volume = this.musicVolume;
          if (this._wasPlayingBeforeGate) {
            this._wasPlayingBeforeGate = false;
            this.currentAudio.play().catch(() => {});
          }
        } catch {}
      }
    }
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null;
    if (this.isGateClosed) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(1, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended' && !this.isGateClosed) {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  get muted() {
    return Boolean(this.save?.data?.muted);
  }

  get musicVolume() {
    if (this.isGateClosed) return 0;
    return this.save ? (this.save.data.musicVolume ?? 0.72) : 0.72;
  }

  get sfxVolume() {
    if (this.isGateClosed) return 0;
    return this.save ? (this.save.data.sfxVolume ?? 0.85) : 0.85;
  }

  toggleMute() {
    if (!this.save) return false;
    this.save.data.muted = !this.save.data.muted;
    this.save.save();
    this._applyMasterGate();
    return this.save.data.muted;
  }

  setMusicVolume(v) {
    const val = Math.max(0, Math.min(1, Number(v) || 0));
    if (this.save) {
      this.save.data.musicVolume = val;
      if (val > 0 && this.save.data.muted) this.save.data.muted = false;
      this.save.save();
    }
    if (this.currentAudio && !this.isGateClosed) {
      this.currentAudio.muted = false;
      this.currentAudio.volume = this.musicVolume;
    }
  }

  setSfxVolume(v) {
    const val = Math.max(0, Math.min(1, Number(v) || 0));
    if (this.save) {
      this.save.data.sfxVolume = val;
      if (val > 0 && this.save.data.muted) this.save.data.muted = false;
      this.save.save();
    }
  }

  async loadMusicManifest() {
    if (this.probeDone) return;
    this.probeDone = true;
    try {
      const res = await fetch('assets/audio/music/manifest.json', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.available)) {
          for (const id of data.available) this.availableTracks.add(id);
        }
      }
    } catch {
      // Aucun fichier MP3 importé pour le moment
    }
  }

  isTrackAvailable(trackId) {
    return this.availableTracks.has(trackId);
  }

  async playHomeMusic() {
    this.isPreviewing = false;
    return this.playTrack('accueil_grimoire', { loop: true });
  }

  async playRandomLevelMusic(forceChange = false) {
    await this.loadMusicManifest();
    this.isPreviewing = false;
    const levelTracks = MUSIC_PLAYLIST.filter((t) => !t.isHome && this.availableTracks.has(t.id));
    if (levelTracks.length === 0) return false;
    if (!forceChange && this.currentAudio && !this.currentAudio.paused && this.currentTrackId !== 'accueil_grimoire') {
      return true;
    }
    const candidates = levelTracks.length > 1
      ? levelTracks.filter((t) => t.id !== this.lastLevelTrackId)
      : levelTracks;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    this.lastLevelTrackId = chosen.id;
    return this.playTrack(chosen.id, { loop: false, autoNextLevelTrack: true });
  }

  async playTrack(trackId, { loop = true, preview = false, autoNextLevelTrack = false } = {}) {
    if (!this.probeDone) this.loadMusicManifest().catch(() => {});
    this._userStopped = false;
    this.isPreviewing = preview;
    if (this.currentTrackId === trackId && this.currentAudio && !this.currentAudio.paused) {
      return true;
    }
    if (!this.availableTracks.has(trackId)) {
      this.currentTrackId = trackId;
      return false;
    }
    const track = MUSIC_PLAYLIST.find((t) => t.id === trackId);
    const audio = this._getAudioEl();
    if (!track || !audio) return false;

    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    audio.loop = loop;
    audio.muted = this.isGateClosed;
    audio.volume = this.musicVolume;
    audio.onended = autoNextLevelTrack ? () => {
      if (!this.isPreviewing && this.currentAudio === audio) {
        this.playRandomLevelMusic(true);
      }
    } : null;
    if (!audio.src || !audio.src.endsWith(track.file)) {
      audio.src = track.file;
    }
    try { audio.currentTime = 0; } catch {}
    this.currentTrackId = trackId;
    this.currentAudio = audio;

    if (this.isGateClosed) {
      this._wasPlayingBeforeGate = true;
      return false;
    }

    try {
      await audio.play();
      this._needsUnlock = false;
      this._pendingTrack = null;
      return true;
    } catch {
      this._pendingTrack = { id: trackId, opts: { loop, preview, autoNextLevelTrack } };
      return false;
    }
  }

  _fadeVolume(audio, target, durationMs) {
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const steps = 12;
    const start = audio.volume;
    let step = 0;
    this.fadeTimer = setInterval(() => {
      step++;
      const t = Math.min(1, step / steps);
      if (this.currentAudio === audio && !this.isGateClosed) {
        audio.volume = Math.max(0, Math.min(1, start + (target - start) * t));
      }
      if (step >= steps || this.isGateClosed) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }, Math.max(16, Math.round(durationMs / steps)));
  }

  fadeOutAndStop(durationMs = 200) {
    return new Promise((resolve) => {
      if (this.fadeTimer) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
      const audio = this.currentAudio;
      if (!audio) {
        resolve();
        return;
      }
      const startVol = audio.volume;
      if (startVol <= 0.01 || durationMs <= 0) {
        this.stopMusic();
        resolve();
        return;
      }
      const steps = 8;
      let s = 0;
      const timer = setInterval(() => {
        s++;
        try {
          audio.volume = Math.max(0, startVol * (1 - s / steps));
        } catch {}
        if (s >= steps) {
          clearInterval(timer);
          if (this.currentAudio === audio) this.stopMusic();
          else {
            try { audio.pause(); } catch {}
          }
          resolve();
        }
      }, Math.max(15, Math.round(durationMs / steps)));
    });
  }

  stopMusic() {
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    this._userStopped = true;
    this._pendingTrack = null;
    this._wasPlayingBeforeGate = false;
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {}
      this.currentAudio = null;
    }
  }

  // ==================== BRUITAGES COURTS CRISTALLINS & PARCHEMIN (SFX UNIQUEMENT) ====================

  _createNoiseBuffer(ctx, duration) {
    const len = Math.floor(ctx.sampleRate * duration);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
    }
    return buf;
  }

  playSfx(name) {
    if (this.isGateClosed) return;
    const vol = this.sfxVolume;
    if (vol <= 0.01) return;
    const ctx = this._ensureContext();
    if (!ctx || !this.masterGain) return;
    const out = this.masterGain;
    const now = ctx.currentTime;

    if (name === 'flip') {
      const src = ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(ctx, 0.07);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1100, now);
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.16 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      src.connect(bp).connect(g).connect(out);
      src.start(now);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.06);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.06 * vol, now);
      g2.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(g2).connect(out);
      osc.start(now);
      osc.stop(now + 0.07);
      return;
    }

    if (name === 'match') {
      [587.33, 739.99, 880, 1174.66].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.14 * vol, now + idx * 0.045);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.45);
        osc.connect(g).connect(out);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.46);
      });
      return;
    }

    if (name === 'unlock') {
      [523.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.12 * vol, now + idx * 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.32);
        osc.connect(g).connect(out);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.34);
      });
      return;
    }

    if (name === 'frost') {
      const src = ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(ctx, 0.11);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(2400, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.18 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      src.connect(hp).connect(g).connect(out);
      src.start(now);
      return;
    }

    if (name === 'mismatch') {
      [330, 246.94].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.11 * vol, now + idx * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.22);
        osc.connect(g).connect(out);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.24);
      });
      return;
    }

    if (name === 'hint' || name === 'moon_power') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.12 * vol, now + idx * 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.42);
        osc.connect(g).connect(out);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.44);
      });
      return;
    }

    if (name === 'victory') {
      [440, 554.37, 659.25, 880, 1108.73, 1318.51].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.075);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.15 * vol, now + idx * 0.075);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.85);
        osc.connect(g).connect(out);
        osc.start(now + idx * 0.075);
        osc.stop(now + idx * 0.075 + 0.88);
      });
      return;
    }

    if (name === 'defeat') {
      [329.63, 293.66, 246.94, 196].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.12 * vol, now + idx * 0.11);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.35);
        osc.connect(g).connect(out);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.38);
      });
    }
  }
}
