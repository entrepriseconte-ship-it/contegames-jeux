// Bille d'Évasion — Moteur Audio Studio (Playlist MP3 aléatoire sans répétition + Bruitages réalistes + Master Audio Gate)
// Règle studio :
// - 8 à 10 musiques MP3 instrumentales modernes uniques dans assets/audio/ (0 chiptune / 0 rétro 8-bit !)
// - Lecture aléatoire sans jamais répéter la même piste sur 2 niveaux de suite
// - Master Audio Gate absolu : coupe 100 % musiques + SFX sur pause, pub ou soundOff

export const MUSIC_PLAYLIST = [
  { id: 'track_01', file: 'assets/audio/01_atelier_noyer.mp3', title: 'Atelier du Noyer', world: 1 },
  { id: 'track_02', file: 'assets/audio/02_velours_cramoisi.mp3', title: 'Velours Cramoisi', world: 1 },
  { id: 'track_03', file: 'assets/audio/03_rouages_laiton.mp3', title: 'Rouages de Laiton', world: 2 },
  { id: 'track_04', file: 'assets/audio/04_pendule_etoiles.mp3', title: 'Pendule des Étoiles', world: 2 },
  { id: 'track_05', file: 'assets/audio/05_pont_du_galion.mp3', title: 'Pont du Galion', world: 3 },
  { id: 'track_06', file: 'assets/audio/06_boussole_d_or.mp3', title: 'Boussole d’Or', world: 3 },
  { id: 'track_07', file: 'assets/audio/07_forge_basalte.mp3', title: 'Forge de Basalte', world: 4 },
  { id: 'track_08', file: 'assets/audio/08_braises_anciennes.mp3', title: 'Braises Anciennes', world: 4 },
  { id: 'track_09', file: 'assets/audio/09_galerie_royale.mp3', title: 'Galerie Royale', world: 5 },
  { id: 'track_10', file: 'assets/audio/10_couronne_d_or.mp3', title: 'Couronne d’Or', world: 5 },
];

export class AudioEngine {
  constructor(settings) {
    this.musicOn = settings.musicOn !== false;
    this.sfxOn = settings.sfxOn !== false;
    this.musicVol = settings.musicVol ?? 0.72;
    this.sfxVol = settings.sfxVol ?? 0.85;
    this.gateMuted = false;

    this.ctx = null;
    this.masterGain = null;
    this.rollGain = null;
    this.rollFilter = null;
    this.rollStarted = false;

    this.audioEl = new Audio();
    this.audioEl.preload = 'auto';
    this.audioEl.playsInline = true;
    try { this.audioEl.setAttribute('playsinline', ''); this.audioEl.setAttribute('webkit-playsinline', ''); } catch {}
    this.audioEl.loop = false;

    this.currentTrackIdx = -1;
    this.availableTracks = new Set();
    this._shuffleBag = [];
    this._manifestLoaded = false;
    this._pendingPlayRequest = null; // { type: 'random' | 'index', arg }

    this.audioEl.addEventListener('ended', () => this.playRandomTrack());
    this.audioEl.addEventListener('error', () => {
      if (this.currentTrackIdx >= 0) {
        this.availableTracks.delete(this.currentTrackIdx);
        this._shuffleBag = this._shuffleBag.filter(i => i !== this.currentTrackIdx);
      }
    });

    // Charge manifest.json proprement pour ne JAMAIS provoquer de 404 si un MP3 n'est pas encore posé !
    this._readyPromise = this._loadManifest();
  }

  async _loadManifest() {
    try {
      const resp = await fetch('assets/audio/manifest.json', { cache: 'no-store' });
      if (resp.ok) {
        const data = await resp.json();
        const declared = new Set(
          (Array.isArray(data?.tracks) ? data.tracks : (Array.isArray(data?.files) ? data.files : []))
            .map(f => String(f).replace(/^assets\/audio\//i, ''))
        );
        MUSIC_PLAYLIST.forEach((tr, idx) => {
          const base = tr.file.replace(/^assets\/audio\//i, '');
          if (declared.has(base)) this.availableTracks.add(idx);
        });
      }
    } catch {
      // Aucun manifest lisible : reste silencieux proprement (0 erreur 404 console !)
    }
    this._manifestLoaded = true;
    this._refillShuffleBag();
    if (this._pendingPlayRequest && this.availableTracks.size > 0) {
      const req = this._pendingPlayRequest;
      this._pendingPlayRequest = null;
      if (req.type === 'index') this.playTrackByIndex(req.arg);
      else this.playRandomTrack(req.arg);
    }
  }

  _refillShuffleBag() {
    const arr = [...this.availableTracks];
    // Mélange Fisher-Yates impartial
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // Évite que le 1er morceau du nouveau sac soit identique au morceau qui vient juste de jouer !
    if (arr.length > 1 && arr[0] === this.currentTrackIdx) {
      const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
      [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
    }
    this._shuffleBag = arr;
  }

  _ensureCtx() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended' && !this.gateMuted) this.ctx.resume().catch(() => {});
      return this.ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    this.ctx = new AC();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.gateMuted ? 0 : 1;
    this.masterGain.connect(this.ctx.destination);
    return this.ctx;
  }

  // Débloque WebAudio & lecture iOS sur geste utilisateur (autoStart=false évite une double assignation src avant startLevel)
  unlock(autoStart = true) {
    this._ensureCtx();
    if (autoStart && this.musicOn && !this.gateMuted && this.audioEl.paused) {
      if (!this._manifestLoaded) {
        this._pendingPlayRequest = { type: 'random', arg: null };
      } else if (this.availableTracks.size > 0) {
        this.playRandomTrack();
      }
    }
  }

  // Master Audio Gate (pubs, pause, mise en arrière-plan, GamePix)
  setGateMuted(muted) {
    this.gateMuted = !!muted;
    if (this.gateMuted) {
      this.audioEl.muted = true;
      this.audioEl.pause();
      if (this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.02);
      if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
    } else {
      this.audioEl.muted = !this.musicOn;
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      if (this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(1, this.ctx.currentTime, 0.04);
      if (this.musicOn && this.currentTrackIdx >= 0 && this.availableTracks.has(this.currentTrackIdx)) {
        this.audioEl.play().catch(() => {});
      }
    }
  }

  setMusicEnabled(on) {
    this.musicOn = !!on;
    this.audioEl.muted = !this.musicOn || this.gateMuted;
    this.audioEl.volume = this.musicVol;
    if (!this.musicOn) this.audioEl.pause();
    else if (!this.gateMuted) {
      if (this.currentTrackIdx < 0) this.playRandomTrack();
      else if (this.availableTracks.has(this.currentTrackIdx)) this.audioEl.play().catch(() => {});
    }
  }

  setSfxEnabled(on) {
    this.sfxOn = !!on;
    if (!this.sfxOn && this.rollGain && this.ctx) {
      this.rollGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03);
    }
  }

  setVolumes(musicVol, sfxVol) {
    this.musicVol = musicVol;
    this.sfxVol = sfxVol;
    this.audioEl.volume = this.musicVol;
  }

  playTrackByIndex(idx) {
    if (idx < 0 || idx >= MUSIC_PLAYLIST.length) return;
    if (!this._manifestLoaded) {
      this._pendingPlayRequest = { type: 'index', arg: idx };
      return;
    }
    if (!this.availableTracks.has(idx)) return;
    this.currentTrackIdx = idx;
    this._shuffleBag = this._shuffleBag.filter(i => i !== idx);
    const t = MUSIC_PLAYLIST[idx];
    this.audioEl.src = t.file;
    this.audioEl.volume = this.musicVol;
    this.audioEl.muted = !this.musicOn || this.gateMuted;
    if (this.musicOn && !this.gateMuted) {
      this.audioEl.play().catch(() => {});
    }
  }

  // Lecture aléatoire par sac Fisher-Yates (les 10 pistes tournent toutes sans JAMAIS répéter 2 fois de suite !)
  playRandomTrack(preferWorldId = null) {
    if (!this._manifestLoaded) {
      this._pendingPlayRequest = { type: 'random', arg: preferWorldId };
      return;
    }
    if (this.availableTracks.size === 0) return;
    if (this._shuffleBag.length === 0) this._refillShuffleBag();

    let bagPos = -1;
    if (preferWorldId && Math.random() < 0.55) {
      bagPos = this._shuffleBag.findIndex(i => i !== this.currentTrackIdx && MUSIC_PLAYLIST[i]?.world === preferWorldId);
    }
    if (bagPos < 0) {
      bagPos = this._shuffleBag.findIndex(i => i !== this.currentTrackIdx);
    }
    if (bagPos < 0) {
      this._refillShuffleBag();
      bagPos = 0;
    }
    const [nextIdx] = this._shuffleBag.splice(bagPos, 1);
    if (typeof nextIdx === 'number') this.playTrackByIndex(nextIdx);
  }

  // Bruitage réaliste continu de bille acier qui roule sur le bois verni (filtrage doux proportionnel à la vitesse)
  updateRollSound(speedNorm) {
    if (!this.sfxOn || this.gateMuted || !this.ctx) return;
    if (!this.rollStarted && speedNorm > 0.06) {
      this.rollStarted = true;
      const len = this.ctx.sampleRate * 2;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.04 * white) / 1.04;
        d[i] = last * 3.5;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      this.rollFilter = this.ctx.createBiquadFilter();
      this.rollFilter.type = 'bandpass';
      this.rollFilter.frequency.value = 260;
      this.rollFilter.Q.value = 1.8;
      this.rollGain = this.ctx.createGain();
      this.rollGain.gain.value = 0;
      src.connect(this.rollFilter);
      this.rollFilter.connect(this.rollGain);
      this.rollGain.connect(this.masterGain);
      src.start();
    }
    if (this.rollGain && this.rollFilter) {
      const targetGain = Math.min(0.14, speedNorm * 0.14) * this.sfxVol;
      this.rollGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.04);
      this.rollFilter.frequency.setTargetAtTime(190 + speedNorm * 420, this.ctx.currentTime, 0.05);
    }
  }

  // Choc réaliste bille acier contre bordure laiton/bois
  playWallHit(strength = 0.5) {
    if (!this.sfxOn || this.gateMuted) return;
    const ctx = this._ensureCtx(); if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    const baseF = 340 + strength * 240;
    osc.frequency.setValueAtTime(baseF, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.075);
    g.gain.setValueAtTime(Math.min(0.24, 0.08 + strength * 0.16) * this.sfxVol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.connect(g); g.connect(this.masterGain);
    osc.start(now); osc.stop(now + 0.09);
  }

  // Déclic mécanique net d'interrupteur laiton + ouverture de pont
  playSwitch() {
    if (!this.sfxOn || this.gateMuted) return;
    const ctx = this._ensureCtx(); if (!ctx) return;
    const now = ctx.currentTime;
    [520, 780].forEach((f, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, now + idx * 0.07);
      g.gain.setValueAtTime(0.16 * this.sfxVol, now + idx * 0.07);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.18);
      o.connect(g); g.connect(this.masterGain);
      o.start(now + idx * 0.07); o.stop(now + idx * 0.07 + 0.2);
    });
  }

  // Carillon cristallin de point de contrôle
  playCheckpoint() {
    if (!this.sfxOn || this.gateMuted) return;
    const ctx = this._ensureCtx(); if (!ctx) return;
    const now = ctx.currentTime;
    [587.3, 880, 1174.7].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, now + i * 0.06);
      g.gain.setValueAtTime(0.13 * this.sfxVol, now + i * 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.35);
      o.connect(g); g.connect(this.masterGain);
      o.start(now + i * 0.06); o.stop(now + i * 0.06 + 0.38);
    });
  }

  // Chute nette dans un trou profond
  playFall() {
    if (!this.sfxOn || this.gateMuted) return;
    const ctx = this._ensureCtx(); if (!ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(360, now);
    o.frequency.exponentialRampToValueAtTime(68, now + 0.42);
    g.gain.setValueAtTime(0.22 * this.sfxVol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    o.connect(g); g.connect(this.masterGain);
    o.start(now); o.stop(now + 0.46);
  }

  // Décharge électrique nette (mur électrique touché)
  playElectricShock() {
    if (!this.sfxOn || this.gateMuted) return;
    const ctx = this._ensureCtx(); if (!ctx) return;
    const now = ctx.currentTime;
    [920, 420, 1280, 260].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f, now + i * 0.045);
      o.frequency.exponentialRampToValueAtTime(f * 0.45, now + i * 0.045 + 0.07);
      g.gain.setValueAtTime(0.14 * this.sfxVol, now + i * 0.045);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.08);
      o.connect(g); g.connect(this.masterGain);
      o.start(now + i * 0.045); o.stop(now + i * 0.045 + 0.09);
    });
  }

  // Petit tic-tac horloger discret dans les 5 dernières secondes
  playTimerTick() {
    if (!this.sfxOn || this.gateMuted) return;
    const ctx = this._ensureCtx(); if (!ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(980, now);
    g.gain.setValueAtTime(0.08 * this.sfxVol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    o.connect(g); g.connect(this.masterGain);
    o.start(now); o.stop(now + 0.06);
  }

  // Accord doré lumineux de victoire
  playWin() {
    if (!this.sfxOn || this.gateMuted) return;
    const ctx = this._ensureCtx(); if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f, now + i * 0.085);
      g.gain.setValueAtTime(0.16 * this.sfxVol, now + i * 0.085);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.55);
      o.connect(g); g.connect(this.masterGain);
      o.start(now + i * 0.085); o.stop(now + i * 0.085 + 0.58);
    });
  }
}
