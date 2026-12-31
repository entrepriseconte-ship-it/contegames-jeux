// Gestionnaire Audio Studio & Master Audio Gate — L'Ombre du Butin (CONTE GAMES STUDIO)
// 11 pistes MP3 instrumentales studio modernes + bruitages réalistes d'infiltration + coupure stricte pubs/GamePix

export const MUSIC_PLAYLIST = Object.freeze([
  { id: 'accueil_ombre',         file: 'assets/audio/music/01_accueil_ombre_butin.mp3',   titleKey: 'track_01', isHome: true },
  { id: 'monde_01_manoir',       file: 'assets/audio/music/02_manoir_ancien.mp3',         titleKey: 'track_02', worldId: 1 },
  { id: 'monde_02_musee',        file: 'assets/audio/music/03_musee_art.mp3',             titleKey: 'track_03', worldId: 2 },
  { id: 'monde_03_galerie',      file: 'assets/audio/music/04_galerie_historique.mp3',    titleKey: 'track_04', worldId: 3 },
  { id: 'monde_04_observatoire', file: 'assets/audio/music/05_observatoire_etoiles.mp3',  titleKey: 'track_05', worldId: 4 },
  { id: 'monde_05_palais',       file: 'assets/audio/music/06_palais_hiver.mp3',          titleKey: 'track_06', worldId: 5 },
  { id: 'monde_06_hotel',        file: 'assets/audio/music/07_hotel_luxe.mp3',            titleKey: 'track_07', worldId: 6 },
  { id: 'monde_07_opera',        file: 'assets/audio/music/08_grand_opera.mp3',           titleKey: 'track_08', worldId: 7 },
  { id: 'monde_08_train',        file: 'assets/audio/music/09_train_collection.mp3',      titleKey: 'track_09', worldId: 8 },
  { id: 'monde_09_navire',       file: 'assets/audio/music/10_navire_musee.mp3',          titleKey: 'track_10', worldId: 9 },
]);

export class AudioManager {
  constructor(saveManager) {
    this.save = saveManager;
    this.ctx = null;
    this.masterGain = null;
    this.currentTrackId = null;
    this.currentAudio = null;
    this.availableTracks = new Set(MUSIC_PLAYLIST.slice(0, 10).map((t) => t.id));
    this.lastRandomTrackId = null;
    this.probeDone = false;
    this.fadeTimer = null;
    this.isPreviewing = false;
    this.duckFactor = 1.0;
    this.lastStepAt = 0;

    // Master Audio Gate (GamePix soundOff / pause / pubs / arrière-plan)
    this.externalMuted = false;
    this.platformSuspended = false;
    this._wasPlayingBeforeSuspend = false;
    this._hooksBound = false;
    this.bindPlatformHooks();
  }

  bindPlatformHooks() {
    if (this._hooksBound || typeof window === 'undefined') return;
    this._hooksBound = true;

    const attachGamePix = () => {
      const gpx = window.GamePix;
      if (!gpx) return;
      try {
        if (typeof gpx.onSoundOff === 'function') gpx.onSoundOff(() => this.setExternalMute(true));
        if (typeof gpx.onSoundOn === 'function') gpx.onSoundOn(() => this.setExternalMute(false));
        if (typeof gpx.onPause === 'function') gpx.onPause(() => this.suspendForAdOrPause());
        if (typeof gpx.onResume === 'function') gpx.onResume(() => this.resumeAfterAdOrPause());
      } catch {}
    };
    attachGamePix();

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.suspendForAdOrPause();
        else this.resumeAfterAdOrPause();
      });
    }
    window.addEventListener('pagehide', () => this.suspendForAdOrPause());
    window.addEventListener('pageshow', () => this.resumeAfterAdOrPause());
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null;
    if (this.externalMuted || this.platformSuspended) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.isAudioBlocked() ? 0 : 1;
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended' && !this.isAudioBlocked()) {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _dest() {
    return this.masterGain || this.ctx?.destination;
  }

  isAudioBlocked() {
    return Boolean(this.muted || this.externalMuted || this.platformSuspended);
  }

  _applyMasterGate() {
    const blocked = this.isAudioBlocked();
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(blocked ? 0 : 1, this.ctx.currentTime);
      } catch {}
    }
    if (this.ctx) {
      if (blocked && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      } else if (!blocked && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }
    if (this.currentAudio) {
      this.currentAudio.muted = blocked;
      this.currentAudio.volume = blocked ? 0 : this.musicVolume;
      if (blocked) {
        if (!this.currentAudio.paused) {
          this._wasPlayingBeforeSuspend = true;
          try { this.currentAudio.pause(); } catch {}
        }
      } else if (this._wasPlayingBeforeSuspend) {
        this._wasPlayingBeforeSuspend = false;
        this.currentAudio.play().catch(() => {});
      }
    }
  }

  setExternalMute(flag) {
    this.externalMuted = Boolean(flag);
    this._applyMasterGate();
  }

  suspendForAdOrPause() {
    this.platformSuspended = true;
    this._applyMasterGate();
  }

  resumeAfterAdOrPause() {
    this.platformSuspended = false;
    this._applyMasterGate();
  }

  get muted() {
    return Boolean(this.save?.data?.muted);
  }

  get musicVolume() {
    if (this.isAudioBlocked()) return 0;
    return (this.save ? (this.save.data.musicVolume ?? 0.72) : 0.72) * this.duckFactor;
  }

  get sfxVolume() {
    if (this.isAudioBlocked()) return 0;
    return this.save ? (this.save.data.sfxVolume ?? 0.85) : 0.85;
  }

  setPausedDuck(paused) {
    this.duckFactor = paused ? 0.35 : 1.0;
    if (this.currentAudio && !this.isAudioBlocked()) {
      this.currentAudio.volume = this.musicVolume;
    }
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
    this._applyMasterGate();
  }

  setSfxVolume(v) {
    const val = Math.max(0, Math.min(1, Number(v) || 0));
    if (this.save) {
      this.save.data.sfxVolume = val;
      if (val > 0 && this.save.data.muted) this.save.data.muted = false;
      this.save.save();
    }
    this._applyMasterGate();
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
      // Aucune piste chargée
    }
  }

  isTrackAvailable(trackId) {
    return this.availableTracks.has(trackId);
  }

  async playHomeMusic() {
    this.isPreviewing = false;
    return this.playTrack('accueil_ombre', { loop: true });
  }

  playWorldMusic(worldId) {
    if (!this.probeDone) this.loadMusicManifest().catch(() => {});
    this.isPreviewing = false;
    const avail = MUSIC_PLAYLIST.filter((t) => this.availableTracks.has(t.id));
    if (!avail.length) return false;
    const pool = avail.length > 1 ? avail.filter((t) => t.id !== this.lastRandomTrackId) : avail;
    const pick = pool[Math.floor(Math.random() * pool.length)] || avail[0];
    this.lastRandomTrackId = pick.id;
    return this.playTrack(pick.id, { loop: false, autoNext: true });
  }

  playTrack(trackId, { loop = true, preview = false, autoNext = false } = {}) {
    if (!this.probeDone) this.loadMusicManifest().catch(() => {});
    this.isPreviewing = preview;
    if (this.currentTrackId === trackId && this.currentAudio && !this.currentAudio.paused) {
      return true;
    }
    if (!this.availableTracks.has(trackId)) {
      this.currentTrackId = trackId;
      return false;
    }
    const track = MUSIC_PLAYLIST.find((t) => t.id === trackId);
    if (!track || typeof Audio === 'undefined') return false;

    if (this.fadeTimer) { clearInterval(this.fadeTimer); this.fadeTimer = null; }
    let audio = this.currentAudio;
    if (!audio) {
      audio = new Audio();
      audio.preload = 'auto';
      audio.playsInline = true;
      try { audio.setAttribute('playsinline', ''); audio.setAttribute('webkit-playsinline', ''); } catch {}
      this.currentAudio = audio;
    }
    audio.loop = loop;
    audio.muted = this.isAudioBlocked();
    audio.volume = this.musicVolume;
    audio.onended = autoNext ? () => {
      if (!this.isPreviewing && !this.isAudioBlocked()) this.playWorldMusic();
    } : null;
    audio.src = track.file;
    try { audio.currentTime = 0; } catch {}
    this.currentTrackId = trackId;
    this.lastRandomTrackId = trackId;
    if (this.isAudioBlocked()) {
      this._wasPlayingBeforeSuspend = true;
      return true;
    }
    audio.play().catch(() => {});
    return true;
  }

  _fadeVolume(audio, target, durationMs) {
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const steps = 12;
    const start = audio.volume;
    let step = 0;
    this.fadeTimer = setInterval(() => {
      step++;
      const t = Math.min(1, step / steps);
      if (this.currentAudio === audio) {
        audio.volume = this.isAudioBlocked() ? 0 : Math.max(0, Math.min(1, start + (target - start) * t));
      }
      if (step >= steps) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }, Math.max(16, Math.round(durationMs / steps)));
  }

  fadeOutAndStop(durationMs = 180) {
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
    this._wasPlayingBeforeSuspend = false;
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {}
      this.currentAudio = null;
    }
  }

  // ==================== BRUITAGES REALISTES D'INFILTRATION (SFX UNIQUEMENT) ====================

  _noise(ctx, duration, decay = 0.35) {
    const len = Math.max(64, Math.floor(ctx.sampleRate * duration));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * decay));
    }
    return buf;
  }

  playStep(surface = 'wood', crouched = false) {
    if (this.isAudioBlocked()) return;
    const nowMs = performance.now();
    if (nowMs - this.lastStepAt < (crouched ? 340 : 210)) return;
    this.lastStepAt = nowMs;
    const vol = this.sfxVolume * (crouched ? 0.35 : 0.75);
    if (vol <= 0.01) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this._noise(ctx, surface === 'noisy' ? 0.09 : 0.045, 0.25);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = surface === 'carpet' ? 320 : surface === 'marble' ? 1450 : surface === 'noisy' ? 2100 : 720;
    flt.Q.value = surface === 'noisy' ? 3.2 : 1.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime((surface === 'noisy' ? 0.28 : 0.12) * vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + (surface === 'noisy' ? 0.09 : 0.045));
    src.connect(flt).connect(g).connect(this._dest());
    src.start(now);
  }

  playSfx(name) {
    if (this.isAudioBlocked()) return;
    const vol = this.sfxVolume;
    if (vol <= 0.01) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const dest = this._dest();
    const now = ctx.currentTime;

    if (name === 'click') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.04);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.09 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(g).connect(dest);
      osc.start(now);
      osc.stop(now + 0.05);
      return;
    }

    if (name === 'crouch') {
      const src = ctx.createBufferSource();
      src.buffer = this._noise(ctx, 0.08, 0.4);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 650;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.14 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      src.connect(lp).connect(g).connect(dest);
      src.start(now);
      return;
    }

    if (name === 'hide') {
      const src = ctx.createBufferSource();
      src.buffer = this._noise(ctx, 0.16, 0.45);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(900, now);
      bp.frequency.linearRampToValueAtTime(480, now + 0.15);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.18 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      src.connect(bp).connect(g).connect(dest);
      src.start(now);
      return;
    }

    if (name === 'lure') {
      [1567.98, 2093.0].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.035);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.15 * vol, now + idx * 0.035);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.42);
        osc.connect(g).connect(dest);
        osc.start(now + idx * 0.035);
        osc.stop(now + idx * 0.035 + 0.44);
      });
      return;
    }

    if (name === 'lockpick') {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1180, now);
      osc.frequency.exponentialRampToValueAtTime(1640, now + 0.03);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.09 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(g).connect(dest);
      osc.start(now);
      osc.stop(now + 0.045);
      return;
    }

    if (name === 'loot' || name === 'relic') {
      const freqs = name === 'relic' ? [523.25, 659.25, 783.99, 1046.5] : [659.25, 880, 1174.66];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.05);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.14 * vol, now + idx * 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.42);
        osc.connect(g).connect(dest);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.44);
      });
      return;
    }

    if (name === 'suspicion') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(570, now + 0.14);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.12 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(g).connect(dest);
      osc.start(now);
      osc.stop(now + 0.19);
      return;
    }

    if (name === 'alert') {
      [880, 1180].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.09);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.18 * vol, now + idx * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.18);
        osc.connect(g).connect(dest);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.19);
      });
      return;
    }

    if (name === 'lever') {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(340, now + 0.11);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.16 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(g).connect(dest);
      osc.start(now);
      osc.stop(now + 0.17);
      return;
    }

    if (name === 'victory') {
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.075);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.16 * vol, now + idx * 0.075);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.72);
        osc.connect(g).connect(dest);
        osc.start(now + idx * 0.075);
        osc.stop(now + idx * 0.075 + 0.75);
      });
      return;
    }

    if (name === 'defeat') {
      [349.23, 311.13, 261.63, 207.65].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.11);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.14 * vol, now + idx * 0.11);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.34);
        osc.connect(g).connect(dest);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.36);
      });
    }
  }
}
