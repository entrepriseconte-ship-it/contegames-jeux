/**
 * Nino Skate — Cap sur le Large
 * Moteur audio complet :
 * - Volumes séparés Musique & Effets sonores
 * - Playlist aléatoire depuis `assets/audio/music/manifest.json` SANS JAMAIS rejouer 2× de suite le même morceau
 *   (variation pondérée selon le monde, silence propre si les MP3 ne sont pas encore présents)
 * - Effets sonores originaux WebAudio réalistes :
 *   roues uréthane adaptées au sol (asphalte / pavés / bois du pont / terre forêt),
 *   charge de saut progressive douce, pop/ollie du skate, glissade basse, whoosh de figure,
 *   réception propre / claquement planche, collecte pièces & badges, fanfare d'arrivée.
 */

export const MUSIC_MANIFEST_URL = 'assets/audio/music/manifest.json';

export const DEFAULT_10_TRACK_FILES = Object.freeze(
  Array.from({ length: 10 }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      id: `track_${num}`,
      file: `track_${num}.mp3`,
      src: `assets/audio/music/track_${num}.mp3`,
      title: `Track ${num}`,
      worlds: [idx + 1],
    };
  })
);

/**
 * Construit un planning aléatoire des pistes musicales sur 100 niveaux
 * avec règle STRICTE : jamais la même musique sur 2 niveaux consécutifs !
 */
export function build100LevelMusicSchedule(tracks, rng = Math.random) {
  const list = Array.isArray(tracks) && tracks.length > 0 ? tracks : DEFAULT_10_TRACK_FILES;
  const schedule = {};
  let prevId = null;
  for (let lvl = 1; lvl <= 100; lvl++) {
    const worldId = Math.floor((lvl - 1) / 10) + 1;
    const picked = selectNextPlaylistTrack(list, prevId, worldId, rng);
    const id = picked ? (picked.id || picked.file) : null;
    schedule[lvl] = id;
    prevId = id;
  }
  return schedule;
}

/**
 * Sélectionne le prochain morceau de la playlist sans jamais répéter `lastTrackId`
 * (dès qu'il existe au moins 2 pistes), avec priorité douce aux pistes adaptées au monde courant.
 */
export function selectNextPlaylistTrack(tracks, lastTrackId = null, worldId = 1, rng = Math.random) {
  if (!Array.isArray(tracks) || tracks.length === 0) return null;
  if (tracks.length === 1) return tracks[0];

  const nonRepeating = tracks.filter((t) => (t.id || t.file) !== lastTrackId);
  const pool = nonRepeating.length > 0 ? nonRepeating : tracks;

  // Pondération douce selon le monde si la piste indique des mondes préférés
  const weights = pool.map((track) => {
    if (Array.isArray(track.worlds) && track.worlds.includes(worldId)) {
      return 2.6;
    }
    return 1.0;
  });

  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let r = rng() * totalWeight;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

const SURFACE_PROFILES = Object.freeze({
  asphalt: { filterFreq: 950, q: 1.1, gain: 0.14, tickInterval: 0.28, tickFreq: 185, tickGain: 0.03 },
  cobble: { filterFreq: 760, q: 1.8, gain: 0.17, tickInterval: 0.095, tickFreq: 260, tickGain: 0.085 },
  park: { filterFreq: 640, q: 0.9, gain: 0.13, tickInterval: 0.22, tickFreq: 160, tickGain: 0.035 },
  quay: { filterFreq: 1050, q: 1.3, gain: 0.15, tickInterval: 0.24, tickFreq: 220, tickGain: 0.055 },
  forest: { filterFreq: 480, q: 0.8, gain: 0.14, tickInterval: 0.16, tickFreq: 130, tickGain: 0.045 },
  stone: { filterFreq: 840, q: 1.9, gain: 0.17, tickInterval: 0.11, tickFreq: 280, tickGain: 0.08 },
  coast: { filterFreq: 980, q: 1.2, gain: 0.14, tickInterval: 0.25, tickFreq: 205, tickGain: 0.04 },
  port: { filterFreq: 720, q: 1.5, gain: 0.16, tickInterval: 0.14, tickFreq: 175, tickGain: 0.075 },
  deck: { filterFreq: 680, q: 2.1, gain: 0.17, tickInterval: 0.125, tickFreq: 155, tickGain: 0.095 },
  festival: { filterFreq: 720, q: 2.0, gain: 0.16, tickInterval: 0.13, tickFreq: 165, tickGain: 0.085 },
});

export class SoundEngine {
  constructor(options = {}) {
    this.musicVolume = typeof options.musicVolume === 'number' ? options.musicVolume : 0.72;
    this.sfxVolume = typeof options.sfxVolume === 'number' ? options.sfxVolume : 0.85;
    this.musicMuted = false;
    this.sfxMuted = false;

    this._ctx = null;
    this._noiseBuffer = null;
    this._sfxMaster = null;

    // Playlist musique MP3 (10 pistes uniques aléatoires, jamais 2 niveaux de suite identiques)
    this._manifestUrl = options.manifestUrl || MUSIC_MANIFEST_URL;
    this._allTracks = [];
    this._tracks = [];
    this._levelSchedule = {};
    this._manifestLoaded = false;
    this._lastTrackId = null;
    this._lastLevelId = null;
    this._currentWorldId = 1;
    this._audioEl = null;
    this._musicPlaying = false;
    this._missingTrackIds = new Set();
    this._consecutiveMissingErrors = 0;
    this._anyTrackPlayed = false;

    // Boucle continue de roulement des roues en uréthane
    this._rollNodes = null;
    this._rollSurface = 'asphalt';
    this._rollTickTimer = 0;

    // Son progressif de charge de saut
    this._chargeNodes = null;

    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('conte-pub-ouverte', () => this.pauseAll());
      window.addEventListener('conte-pub-fermee', () => this.resumeAll());
    }

    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.pauseAll();
        } else {
          this.resumeAll();
        }
      });
    }
  }

  _hasBrowserAudio() {
    return typeof globalThis !== 'undefined' && (globalThis.AudioContext || globalThis.webkitAudioContext);
  }

  unlock() {
    if (!this._hasBrowserAudio()) return false;
    if (!this._ctx) {
      const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
      this._ctx = new AudioCtx();
      this._sfxMaster = this._ctx.createGain();
      this._sfxMaster.gain.value = this.sfxMuted ? 0 : this.sfxVolume;
      this._sfxMaster.connect(this._ctx.destination);
      this._noiseBuffer = this._createNoiseBuffer(this._ctx);
    }
    if (this._ctx.state === 'suspended') {
      this._ctx.resume().catch(() => {});
    }
    return true;
  }

  _createNoiseBuffer(ctx) {
    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Bruit rose doux pour un grain d'uréthane réaliste (jamais agressif)
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  // --- VOLUMES SÉPARÉS ---

  setMusicVolume(vol) {
    this.musicVolume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (this._audioEl) {
      this._audioEl.volume = this.musicMuted ? 0 : this.musicVolume;
    }
  }

  setSfxVolume(vol) {
    this.sfxVolume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (this._sfxMaster && this._ctx) {
      this._sfxMaster.gain.setTargetAtTime(this.sfxMuted ? 0 : this.sfxVolume, this._ctx.currentTime, 0.02);
    }
  }

  setMusicMuted(muted) {
    this.musicMuted = Boolean(muted);
    if (this._audioEl) {
      this._audioEl.volume = this.musicMuted ? 0 : this.musicVolume;
    }
  }

  setSfxMuted(muted) {
    this.sfxMuted = Boolean(muted);
    if (this._sfxMaster && this._ctx) {
      this._sfxMaster.gain.setTargetAtTime(this.sfxMuted ? 0 : this.sfxVolume, this._ctx.currentTime, 0.02);
    }
  }

  // --- PLAYLIST MUSIQUE MP3 ---

  async loadMusicManifest() {
    if (this._manifestLoaded) return this._tracks;
    this._manifestLoaded = true;
    if (typeof fetch !== 'function') {
      this._allTracks = [...DEFAULT_10_TRACK_FILES];
      this._tracks = [...this._allTracks];
      this._levelSchedule = build100LevelMusicSchedule(this._allTracks);
      return this._tracks;
    }

    try {
      const res = await fetch(this._manifestUrl, { cache: 'no-cache' });
      if (!res.ok) {
        this._allTracks = DEFAULT_10_TRACK_FILES.map((t) => ({ ...t, ready: false }));
      } else {
        const data = await res.json();
        const rawTracks = Array.isArray(data) ? data : Array.isArray(data?.tracks) ? data.tracks : [];
        // 0 erreur console : on ne demande QUE les MP3 déclarés déposés ("filesReady": true ou "ready": true par piste)
        const allReady = !Array.isArray(data) && data?.filesReady === true;
        this._allTracks = rawTracks
          .filter((t) => t && (t.file || t.src || t.url))
          .map((t, idx) => ({
            ready: allReady || t.ready === true,
            id: t.id || t.file || `track_${String(idx + 1).padStart(2, '0')}`,
            file: t.file || `track_${String(idx + 1).padStart(2, '0')}.mp3`,
            src: t.url || t.src || `assets/audio/music/${t.file}`,
            title: t.title || `Track ${idx + 1}`,
            worlds: Array.isArray(t.worlds) ? t.worlds : null,
          }));
      }
      this._tracks = this._allTracks.filter((t) => t.ready !== false && !this._missingTrackIds.has(t.id));
      this._levelSchedule = build100LevelMusicSchedule(this._allTracks);
      return this._tracks;
    } catch {
      // Fallback silencieux propre
      this._allTracks = [...DEFAULT_10_TRACK_FILES];
      this._tracks = [...this._allTracks];
      this._levelSchedule = build100LevelMusicSchedule(this._allTracks);
      return this._tracks;
    }
  }

  getMusicPlaylistInfo() {
    return {
      totalDeclared: this._allTracks.length,
      availableCount: this._tracks.length,
      currentTrackId: this._lastTrackId,
      lastLevelId: this._lastLevelId,
      scheduleSample: this._levelSchedule,
    };
  }

  setWorldMusicContext(worldId) {
    this._currentWorldId = Number(worldId) || 1;
  }

  /**
   * Lance la musique d'un niveau donné en garantissant STRICTEMENT de ne jamais
   * rejouer la même piste sur 2 niveaux consécutifs (et fallback silencieux si les MP3 arrivent).
   */
  async startLevelMusic(levelId, worldId = this._currentWorldId) {
    this._currentWorldId = Number(worldId) || 1;
    await this.loadMusicManifest();
    if (this._tracks.length === 0 || typeof Audio === 'undefined') {
      return false;
    }
    const isNewLevel = levelId !== this._lastLevelId;
    this._lastLevelId = levelId;
    this._musicPlaying = true;

    // Si on relance le MÊME niveau et que la piste joue déjà, on la laisse couler naturellement
    if (!isNewLevel && this._audioEl && !this._audioEl.paused) {
      this._audioEl.volume = this.musicMuted ? 0 : this.musicVolume;
      return true;
    }

    // Si un niveau différent démarre, on sélectionne une piste garantie différente de la précédente !
    const scheduledId = typeof levelId === 'number' ? this._levelSchedule[levelId] : null;
    const preferredTrack =
      scheduledId && scheduledId !== this._lastTrackId
        ? this._tracks.find((t) => t.id === scheduledId) || null
        : null;

    return this._playNextTrack(preferredTrack);
  }

  async startMusic(worldId = this._currentWorldId, levelId = null) {
    if (levelId !== null && levelId !== undefined) {
      return this.startLevelMusic(levelId, worldId);
    }
    this._currentWorldId = Number(worldId) || 1;
    await this.loadMusicManifest();
    if (this._tracks.length === 0 || typeof Audio === 'undefined') {
      return false;
    }
    this._musicPlaying = true;
    if (this._audioEl && !this._audioEl.paused) {
      this._audioEl.volume = this.musicMuted ? 0 : this.musicVolume;
      return true;
    }
    return this._playNextTrack();
  }

  _playNextTrack(forcedTrack = null) {
    if (!this._musicPlaying || this._tracks.length === 0 || typeof Audio === 'undefined') return false;
    // Si aucune piste n'a pu jouer après 2 essais consécutifs (MP3 en cours de téléchargement), silence propre sans spammer
    if (!this._anyTrackPlayed && this._consecutiveMissingErrors >= 2) {
      this._musicPlaying = false;
      return false;
    }

    const next =
      forcedTrack && forcedTrack.id !== this._lastTrackId
        ? forcedTrack
        : selectNextPlaylistTrack(this._tracks, this._lastTrackId, this._currentWorldId);
    if (!next) return false;

    this._lastTrackId = next.id;
    let el = this._audioEl;
    if (!el) {
      el = new Audio();
      el.preload = 'auto';
      el.playsInline = true;
      try { el.setAttribute('playsinline', ''); el.setAttribute('webkit-playsinline', ''); } catch {}
      this._audioEl = el;
    }
    el.onended = null;
    el.onerror = null;
    el.onplaying = null;
    el.src = next.src;
    el.volume = this.musicMuted ? 0 : this.musicVolume;
    el.onplaying = () => {
      this._anyTrackPlayed = true;
      this._consecutiveMissingErrors = 0;
    };
    el.onended = () => {
      if (this._musicPlaying) this._playNextTrack();
    };
    el.onerror = () => {
      // Fallback silencieux propre si le MP3 n'est pas encore déposé dans assets/audio/music/
      this._missingTrackIds.add(next.id);
      this._tracks = this._tracks.filter((t) => t.id !== next.id);
      this._consecutiveMissingErrors += 1;
      if (!this._anyTrackPlayed && this._consecutiveMissingErrors >= 2) {
        this._musicPlaying = false;
        return;
      }
      if (this._musicPlaying && this._tracks.length > 0) {
        this._playNextTrack();
      }
    };
    el.play().catch(() => {
      // Attendra le premier geste utilisateur ou restera silencieux proprement
    });
    return true;
  }

  stopMusic() {
    this._musicPlaying = false;
    if (this._audioEl) {
      this._audioEl.pause();
      this._audioEl.currentTime = 0;
    }
  }

  pauseAll() {
    if (this._audioEl && !this._audioEl.paused) {
      this._audioEl.pause();
    }
    this.setRollingState({ active: false, grounded: false, speedRatio: 0 });
    this.stopChargeSound();
  }

  resumeAll() {
    if (this._musicPlaying && this._audioEl && this._audioEl.paused) {
      this._audioEl.play().catch(() => {});
    }
  }

  // --- EFFETS SONORES WEBAUDIO RÉALISTES ---

  /**
   * Met à jour le son continu des roues uréthane selon la vitesse, le contact au sol et le type de sol.
   */
  setRollingState({ active = false, grounded = false, speedRatio = 0, surface = 'asphalt', dt = 0.016 } = {}) {
    if (!this._ctx || !this._sfxMaster || !this._noiseBuffer) return;

    const shouldRoll = active && grounded && speedRatio > 0.06 && !this.sfxMuted;
    const profile = SURFACE_PROFILES[surface] || SURFACE_PROFILES.asphalt;
    this._rollSurface = surface;

    if (!shouldRoll) {
      if (this._rollNodes) {
        this._rollNodes.gain.gain.setTargetAtTime(0.0001, this._ctx.currentTime, 0.04);
      }
      return;
    }

    if (!this._rollNodes) {
      const src = this._ctx.createBufferSource();
      src.buffer = this._noiseBuffer;
      src.loop = true;

      const filter = this._ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = profile.filterFreq;
      filter.Q.value = profile.q;

      const gain = this._ctx.createGain();
      gain.gain.value = 0.0001;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this._sfxMaster);
      src.start();

      this._rollNodes = { src, filter, gain };
    }

    const clampedSpeed = Math.max(0.1, Math.min(1.5, speedRatio));
    const now = this._ctx.currentTime;
    this._rollNodes.filter.frequency.setTargetAtTime(profile.filterFreq * (0.78 + clampedSpeed * 0.42), now, 0.05);
    this._rollNodes.filter.Q.setTargetAtTime(profile.q, now, 0.05);
    this._rollNodes.gain.gain.setTargetAtTime(profile.gain * clampedSpeed, now, 0.04);

    // Micro-claquements rythmiques des joints (pavés, planches du pont en teck, dalles du quai)
    this._rollTickTimer -= dt * clampedSpeed;
    if (this._rollTickTimer <= 0) {
      this._rollTickTimer = profile.tickInterval * (0.85 + Math.random() * 0.3);
      this._playSurfaceTick(profile.tickFreq, profile.tickGain * clampedSpeed, surface === 'deck' || surface === 'festival');
    }
  }

  _playSurfaceTick(freq, volume, isWoodHollow) {
    if (!this._ctx || !this._sfxMaster || volume <= 0.002) return;
    const now = this._ctx.currentTime;
    const osc = this._ctx.createOscillator();
    const g = this._ctx.createGain();
    osc.type = isWoodHollow ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq * (0.94 + Math.random() * 0.12), now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + 0.032);
    g.gain.setValueAtTime(volume, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.038);
    osc.connect(g);
    g.connect(this._sfxMaster);
    osc.start(now);
    osc.stop(now + 0.042);
  }

  /**
   * Son progressif doux pendant que le joueur maintient pour charger son saut (`ratio` 0..1).
   */
  updateChargeSound(ratio) {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const r = Math.max(0, Math.min(1, Number(ratio) || 0));
    if (r <= 0.02) {
      this.stopChargeSound();
      return;
    }

    const now = this._ctx.currentTime;
    if (!this._chargeNodes) {
      const osc = this._ctx.createOscillator();
      const osc2 = this._ctx.createOscillator();
      const filter = this._ctx.createBiquadFilter();
      const gain = this._ctx.createGain();

      osc.type = 'sine';
      osc2.type = 'triangle';
      filter.type = 'lowpass';
      filter.frequency.value = 1200;
      gain.gain.value = 0.0001;

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this._sfxMaster);
      osc.start(now);
      osc2.start(now);

      this._chargeNodes = { osc, osc2, filter, gain };
    }

    const baseFreq = 230 + r * 290;
    this._chargeNodes.osc.frequency.setTargetAtTime(baseFreq, now, 0.03);
    this._chargeNodes.osc2.frequency.setTargetAtTime(baseFreq * 1.5, now, 0.03);
    this._chargeNodes.gain.gain.setTargetAtTime(0.04 + r * 0.06, now, 0.03);
  }

  stopChargeSound() {
    if (!this._chargeNodes || !this._ctx) return;
    const now = this._ctx.currentTime;
    const nodes = this._chargeNodes;
    this._chargeNodes = null;
    try {
      nodes.gain.gain.setTargetAtTime(0.0001, now, 0.025);
      nodes.osc.stop(now + 0.09);
      nodes.osc2.stop(now + 0.09);
    } catch {
      // Ignore already stopped
    }
  }

  /**
   * Pop / ollie réaliste du skate (claquement du tail en bois + souffle de décollage).
   */
  playJump(chargeRatio = 0) {
    this.stopChargeSound();
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    const power = Math.max(0, Math.min(1, chargeRatio));

    // 1. Claquement sec du tail bois (bruit filtré court)
    const snap = this._ctx.createBufferSource();
    snap.buffer = this._noiseBuffer;
    const snapFilter = this._ctx.createBiquadFilter();
    snapFilter.type = 'bandpass';
    snapFilter.frequency.setValueAtTime(1650 + power * 450, now);
    snapFilter.Q.value = 2.4;
    const snapGain = this._ctx.createGain();
    snapGain.gain.setValueAtTime(0.32 + power * 0.16, now);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    snap.connect(snapFilter);
    snapFilter.connect(snapGain);
    snapGain.connect(this._sfxMaster);
    snap.start(now);
    snap.stop(now + 0.075);

    // 2. Corps bois du skate + élan ascendant
    const body = this._ctx.createOscillator();
    const bodyGain = this._ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(190 + power * 70, now);
    body.frequency.exponentialRampToValueAtTime(420 + power * 180, now + 0.13);
    bodyGain.gain.setValueAtTime(0.18 + power * 0.1, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    body.connect(bodyGain);
    bodyGain.connect(this._sfxMaster);
    body.start(now);
    body.stop(now + 0.16);
  }

  /**
   * Glissade basse sous un obstacle (souffle fluide + léger dérapage uréthane).
   */
  playSlide() {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;

    const src = this._ctx.createBufferSource();
    src.buffer = this._noiseBuffer;
    const filter = this._ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1500, now);
    filter.frequency.exponentialRampToValueAtTime(480, now + 0.28);
    filter.Q.value = 1.6;

    const gain = this._ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this._sfxMaster);
    src.start(now);
    src.stop(now + 0.35);
  }

  /**
   * Whoosh de figure en l'air + étincelle musicale proportionnelle au combo.
   */
  playTrick(comboLevel = 1) {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    const step = Math.min(6, Math.max(0, comboLevel - 1));

    // Whoosh d'air
    const src = this._ctx.createBufferSource();
    src.buffer = this._noiseBuffer;
    const filter = this._ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(600, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.12);
    filter.frequency.exponentialRampToValueAtTime(750, now + 0.24);
    filter.Q.value = 2.0;

    const g = this._ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    src.connect(filter);
    filter.connect(g);
    g.connect(this._sfxMaster);
    src.start(now);
    src.stop(now + 0.28);

    // Note lumineuse
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    this._playTone(notes[step], 0.18, 'triangle', 0.13, now + 0.03);
    this._playTone(notes[Math.min(notes.length - 1, step + 1)], 0.16, 'sine', 0.09, now + 0.09);
  }

  /**
   * Réception propre / double claquement réaliste des 4 roues uréthane + planche érable.
   */
  playLand(intensity = 0.7, perfect = false) {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    const amp = Math.max(0.3, Math.min(1, intensity));

    // Double claquement (roues arrière puis roues avant : 28 ms d'écart)
    for (const offset of [0, 0.028]) {
      const osc = this._ctx.createOscillator();
      const g = this._ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(165 + offset * 600, now + offset);
      osc.frequency.exponentialRampToValueAtTime(68, now + offset + 0.055);
      g.gain.setValueAtTime(0.22 * amp, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.065);
      osc.connect(g);
      g.connect(this._sfxMaster);
      osc.start(now + offset);
      osc.stop(now + offset + 0.07);
    }

    if (perfect) {
      this._playTone(659.25, 0.14, 'sine', 0.11, now + 0.02);
      this._playTone(987.77, 0.18, 'sine', 0.09, now + 0.07);
    }
  }

  playCoin(streak = 0) {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    const scale = [783.99, 880.0, 987.77, 1046.5, 1174.66, 1318.51];
    const f = scale[streak % scale.length];
    this._playTone(f, 0.11, 'sine', 0.14, now);
    this._playTone(f * 1.5, 0.13, 'triangle', 0.08, now + 0.045);
  }

  playBadge(index = 0) {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    const root = [523.25, 587.33, 659.25][index % 3];
    this._playTone(root, 0.16, 'triangle', 0.15, now);
    this._playTone(root * 1.25, 0.18, 'triangle', 0.15, now + 0.07);
    this._playTone(root * 1.5, 0.26, 'sine', 0.16, now + 0.14);
  }

  playFriendlyBonus() {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    this._playTone(587.33, 0.12, 'sine', 0.12, now);
    this._playTone(880.0, 0.16, 'sine', 0.12, now + 0.08);
  }

  playStumble() {
    this.stopChargeSound();
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    const osc = this._ctx.createOscillator();
    const g = this._ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(54, now + 0.22);

    const filter = this._ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    g.gain.setValueAtTime(0.24, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this._sfxMaster);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  playUiClick() {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    this._playTone(620, 0.055, 'triangle', 0.1, now);
  }

  playPurchase() {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    this._playTone(523.25, 0.1, 'triangle', 0.14, now);
    this._playTone(659.25, 0.12, 'triangle', 0.14, now + 0.07);
    this._playTone(783.99, 0.14, 'triangle', 0.14, now + 0.14);
    this._playTone(1046.5, 0.28, 'sine', 0.16, now + 0.21);
  }

  playLifeGained() {
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    this._playTone(440, 0.12, 'sine', 0.13, now);
    this._playTone(659.25, 0.18, 'sine', 0.14, now + 0.09);
    this._playTone(880, 0.26, 'triangle', 0.14, now + 0.18);
  }

  playFinishFanfare(isFestivalFinale = false) {
    this.stopChargeSound();
    if (!this.unlock() || !this._ctx || !this._sfxMaster || this.sfxMuted) return;
    const now = this._ctx.currentTime;
    const notes = isFestivalFinale
      ? [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.51]
      : [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, i) => {
      const start = now + i * 0.095;
      const dur = i === notes.length - 1 ? 0.55 : 0.18;
      this._playTone(freq, dur, 'triangle', 0.16, start);
      this._playTone(freq * 0.5, dur, 'sine', 0.09, start);
    });
  }

  _playTone(freq, duration, type, volume, startTime) {
    if (!this._ctx || !this._sfxMaster) return;
    const osc = this._ctx.createOscillator();
    const gain = this._ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);
    osc.connect(gain);
    gain.connect(this._sfxMaster);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}

export const soundEngine = new SoundEngine();
