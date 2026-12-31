// L’Archéologue des Brumes — Gestionnaire Audio Studio (10 MP3 100 % instrumentaux + SFX réalistes)
// CONTE GAMES STUDIO — ZÉRO musique chiptune / 8-bit / synthé rétro !

export const MUSIC_PLAYLIST = Object.freeze([
  { id: 'theme_expedition',     file: 'assets/audio/music/01_theme_expedition.mp3',     titleKey: 'track_theme' },
  { id: 'ch1_jungle_brumes',    file: 'assets/audio/music/02_ch1_jungle_brumes.mp3',    titleKey: 'track_ch1' },
  { id: 'ch2_canyon_gres',      file: 'assets/audio/music/03_ch2_canyon_gres.mp3',      titleKey: 'track_ch2' },
  { id: 'ch3_grotte_glacee',    file: 'assets/audio/music/04_ch3_grotte_glacee.mp3',    titleKey: 'track_ch3' },
  { id: 'ch4_temple_englouti',  file: 'assets/audio/music/05_ch4_temple_englouti.mp3',  titleKey: 'track_ch4' },
  { id: 'ch5_foret_pierres',    file: 'assets/audio/music/06_ch5_foret_pierres.mp3',    titleKey: 'track_ch5' },
  { id: 'ch6_cite_troglodyte',  file: 'assets/audio/music/07_ch6_cite_troglodyte.mp3',  titleKey: 'track_ch6' },
  { id: 'ch7_plateau_volcanique', file: 'assets/audio/music/08_ch7_plateau_volcanique.mp3', titleKey: 'track_ch7' },
  { id: 'ch8_desert_astronomie', file: 'assets/audio/music/09_ch8_desert_astronomie.mp3', titleKey: 'track_ch8' },
  { id: 'ch9_ruines_cotieres',  file: 'assets/audio/music/10_ch9_ruines_cotieres.mp3',  titleKey: 'track_ch9' },
]);

export class AudioManager {
  constructor(saveManager) {
    this.save = saveManager;
    this.ctx = null;
    this.masterGain = null;
    this.currentTrackId = null;
    this.lastRandomTrackId = null;
    this.currentAudio = null;
    this.wasPlayingBeforeGate = false;
    this.gateReasons = new Set();
    this.availableTracks = new Set(MUSIC_PLAYLIST.map((t) => t.id));
    this.probeDone = false;
  }

  isGated() {
    return this.gateReasons.size > 0;
  }

  /**
   * Master Audio Gate (GamePix / Pause / Onglet caché) :
   * Coupe instantanément 100 % des musiques ET des bruitages (ctx.suspend + masterGain=0 + audio.muted + audio.pause).
   */
  pauseForGate(reason = 'external') {
    const alreadyGated = this.isGated();
    this.gateReasons.add(reason);
    if (!alreadyGated && this.currentAudio && !this.currentAudio.paused) {
      this.wasPlayingBeforeGate = true;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.muted = true;
        this.currentAudio.pause();
      } catch {}
    }
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      } catch {}
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  resumeFromGate(reason = 'external') {
    this.gateReasons.delete(reason);
    if (this.isGated()) return;
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(this.muted ? 0 : 1, this.ctx.currentTime);
      } catch {}
    }
    if (this.ctx && this.ctx.state === 'suspended' && !this.muted) {
      this.ctx.resume().catch(() => {});
    }
    if (this.currentAudio) {
      this.currentAudio.muted = this.muted;
      this.currentAudio.volume = this.musicVolume;
      if (this.wasPlayingBeforeGate && !this.muted && this.musicVolume > 0) {
        this.currentAudio.play().catch(() => {});
      }
    }
    this.wasPlayingBeforeGate = false;
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null;
    if (this.isGated()) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 1;
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended' && !this.isGated() && !this.muted) {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  get muted() {
    return Boolean(this.save?.data?.muted);
  }

  get musicVolume() {
    if (this.muted || this.isGated()) return 0;
    return this.save ? (this.save.data.musicVolume ?? 0.72) : 0.72;
  }

  get sfxVolume() {
    if (this.muted || this.isGated()) return 0;
    return this.save ? (this.save.data.sfxVolume ?? 0.85) : 0.85;
  }

  toggleMute() {
    if (!this.save) return false;
    this.save.data.muted = !this.save.data.muted;
    this.save.save();
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(this.muted || this.isGated() ? 0 : 1, this.ctx.currentTime);
      } catch {}
    }
    if (this.currentAudio) {
      this.currentAudio.muted = this.muted || this.isGated();
      this.currentAudio.volume = this.musicVolume;
      if (this.muted) {
        try { this.currentAudio.pause(); } catch {}
      } else if (!this.isGated() && this.musicVolume > 0) {
        this.currentAudio.play().catch(() => {});
      }
    }
    return this.save.data.muted;
  }

  setMusicVolume(v) {
    const val = Math.max(0, Math.min(1, Number(v) || 0));
    if (this.save) {
      this.save.data.musicVolume = val;
      if (val > 0 && this.save.data.muted) this.save.data.muted = false;
      this.save.save();
    }
    if (this.currentAudio) {
      this.currentAudio.volume = this.musicVolume;
    }
  }

  setSfxVolume(v) {
    const val = Math.max(0, Math.min(1, Number(v) || 0));
    if (this.save) {
      this.save.data.sfxVolume = val;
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
      // Aucun MP3 importé pour le moment (0 erreur 404 console)
    }
  }

  isTrackAvailable(trackId) {
    return this.availableTracks.has(trackId);
  }

  playTrack(trackId, { loop = true } = {}) {
    if (!this.probeDone) this.loadMusicManifest().catch(() => {});
    if (this.currentTrackId === trackId && this.currentAudio && !this.currentAudio.paused) {
      return true;
    }
    if (!this.availableTracks.has(trackId)) {
      this.currentTrackId = trackId;
      return false; // Zéro musique synthétique de secours !
    }
    const track = MUSIC_PLAYLIST.find((t) => t.id === trackId);
    if (!track || typeof Audio === 'undefined') return false;

    let audio = this.currentAudio;
    if (!audio) {
      audio = new Audio();
      audio.preload = 'auto';
      audio.playsInline = true;
      try { audio.setAttribute('playsinline', ''); audio.setAttribute('webkit-playsinline', ''); } catch {}
      this.currentAudio = audio;
    }
    audio.loop = loop;
    audio.muted = this.muted || this.isGated();
    audio.volume = this.musicVolume;
    audio.src = track.file;
    try { audio.currentTime = 0; } catch {}
    this.currentTrackId = trackId;
    this.lastRandomTrackId = trackId;
    audio.onended = () => {
      if (!loop && !this.isGated()) this.playRandomEnvironmentTrack();
    };
    if (!this.isGated() && !this.muted) {
      audio.play().catch(() => {});
    } else if (this.isGated()) {
      this.wasPlayingBeforeGate = true;
    }
    return true;
  }

  playRandomEnvironmentTrack(preferredId = null) {
    if (!this.probeDone) this.loadMusicManifest().catch(() => {});
    const envTracks = MUSIC_PLAYLIST.filter((t) => t.id !== 'theme_expedition' && this.availableTracks.has(t.id));
    if (preferredId && this.availableTracks.has(preferredId) && preferredId !== this.lastRandomTrackId) {
      return this.playTrack(preferredId, { loop: false });
    }
    if (envTracks.length === 0) return false;
    const pool = envTracks.length > 1 ? envTracks.filter((t) => t.id !== this.lastRandomTrackId) : envTracks;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    return this.playTrack(pick.id, { loop: false });
  }

  stopMusic() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {}
      this.currentAudio = null;
    }
  }

  // ==================== BRUITAGES COURTS & TACTILES (PINCEAU, RELIQUE, ERREUR DOUCE, INDICE, VICTOIRE) ====================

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
    if (this.isGated() || this.muted) return;
    const vol = this.sfxVolume;
    if (vol <= 0.01) return;
    const ctx = this._ensureContext();
    if (!ctx || !this.masterGain) return;
    const out = this.masterGain;
    const now = ctx.currentTime;

    if (name === 'brush' || name === 'cover_sand') {
      const dur = name === 'cover_sand' ? 0.28 : 0.14;
      const src = ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(ctx, dur);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(name === 'cover_sand' ? 900 : 1450, now);
      bp.frequency.exponentialRampToValueAtTime(520, now + dur);
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.18 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(bp).connect(g).connect(out);
      src.start(now);
      return;
    }

    if (name === 'relic' || name === 'combo' || name === 'golden_relic') {
      const notes = name === 'golden_relic'
        ? [587.33, 739.99, 880, 1174.66, 1479.98, 1760]
        : (name === 'combo' ? [659.25, 830.61, 987.77, 1318.51] : [587.33, 739.99, 880, 1174.66]);
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = name === 'golden_relic' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.042);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.16 * vol, now + i * 0.042);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.042 + 0.46);
        osc.connect(g).connect(out);
        osc.start(now + i * 0.042);
        osc.stop(now + i * 0.042 + 0.48);
      });
      return;
    }

    if (name === 'miss') {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(125, now + 0.14);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.14 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(g).connect(out);
      osc.start(now);
      osc.stop(now + 0.17);
      return;
    }

    if (name === 'crust') {
      const src = ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(ctx, 0.09);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1200, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.16 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      src.connect(hp).connect(g).connect(out);
      src.start(now);
      return;
    }

    if (name === 'hint') {
      [783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.14 * vol, now + i * 0.07);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.35);
        osc.connect(g).connect(out);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.38);
      });
      return;
    }

    if (name === 'victory') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.17 * vol, now + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.72);
        osc.connect(g).connect(out);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.75);
      });
      return;
    }

    if (name === 'defeat') {
      [330, 293.66, 246.94].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.12);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.13 * vol, now + i * 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.36);
        osc.connect(g).connect(out);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.38);
      });
      return;
    }

    if (name === 'ui_click') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.06);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.09 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(g).connect(out);
      osc.start(now);
      osc.stop(now + 0.09);
    }
  }
}
