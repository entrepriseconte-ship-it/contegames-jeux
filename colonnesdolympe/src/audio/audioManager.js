// Les Colonnes d'Olympe — Gestionnaire Audio Studio (MP3 100 % instrumentaux + bruitages réalistes pierre/marbre)
// CONTE GAMES STUDIO — ZÉRO musique chiptune / 8-bit / synthé rétro !

export const MUSIC_PLAYLIST = Object.freeze([
  { id: 'menu_olympe', file: 'assets/audio/music/01_menu_olympe.mp3', titleKey: 'track_menu' },
  { id: 'carte_grece', file: 'assets/audio/music/02_carte_grece.mp3', titleKey: 'track_map' },
  { id: 'region_1_oliviers', file: 'assets/audio/music/03_cote_oliviers.mp3', titleKey: 'track_r1' },
  { id: 'region_2_arcadie', file: 'assets/audio/music/04_foret_arcadienne.mp3', titleKey: 'track_r2' },
  { id: 'region_3_parnasse', file: 'assets/audio/music/05_mont_parnasse.mp3', titleKey: 'track_r3' },
  { id: 'region_4_oracle', file: 'assets/audio/music/06_ruines_oracle.mp3', titleKey: 'track_r4' },
  { id: 'region_5_egee', file: 'assets/audio/music/07_iles_egeennes.mp3', titleKey: 'track_r5' },
  { id: 'region_6_hades', file: 'assets/audio/music/08_portes_hades.mp3', titleKey: 'track_r6' },
  { id: 'region_7_olympe', file: 'assets/audio/music/09_sommet_olympe.mp3', titleKey: 'track_r7' },
  { id: 'epreuve_divine', file: 'assets/audio/music/10_epreuve_divine.mp3', titleKey: 'track_trial' },
  { id: 'epreuve_poseidon', file: 'assets/audio/music/11_epreuve_poseidon.mp3', titleKey: 'track_poseidon' },
  { id: 'victoire_temple', file: 'assets/audio/music/12_victoire_temple.mp3', titleKey: 'track_victory' }
]);

export class AudioManager {
  constructor(saveManager) {
    this.save = saveManager;
    this.ctx = null;
    this.currentTrackId = null;
    this.lastLevelTrackId = null;
    this.currentAudio = null;
    this.availableTracks = new Set();
    this.probeDone = false;
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  get musicVolume() {
    return this.save ? (this.save.data.musicVolume ?? 0.7) : 0.7;
  }

  get sfxVolume() {
    return this.save ? (this.save.data.sfxVolume ?? 0.85) : 0.85;
  }

  setMusicVolume(v) {
    const val = Math.max(0, Math.min(1, Number(v) || 0));
    if (this.save) {
      this.save.data.musicVolume = val;
      this.save.save();
    }
    if (this.currentAudio) {
      this.currentAudio.volume = val;
    }
  }

  setSfxVolume(v) {
    const val = Math.max(0, Math.min(1, Number(v) || 0));
    if (this.save) {
      this.save.data.sfxVolume = val;
      this.save.save();
    }
  }

  /**
   * Détecte silencieusement quels fichiers MP3 studio sont réellement présents sur le disque.
   * Ne génère JAMAIS d'erreur 404 dans la console en utilisant un manifeste local optionnel.
   */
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
      // Manifest absent : aucune piste MP3 importée pour le moment
    }
  }

  isTrackAvailable(trackId) {
    return this.availableTracks.has(trackId);
  }

  async playTrack(trackId, { loop = true } = {}) {
    await this.loadMusicManifest();
    if (this.currentTrackId === trackId && this.currentAudio && !this.currentAudio.paused) {
      return true;
    }
    this.stopMusic();
    if (!this.availableTracks.has(trackId)) {
      this.currentTrackId = trackId;
      return false; // Fichier MP3 pas encore importé — jamais de musique synthétique 8-bit de secours !
    }
    const track = MUSIC_PLAYLIST.find((t) => t.id === trackId);
    if (!track || typeof Audio === 'undefined') return false;

    const audio = new Audio(track.file);
    audio.loop = loop;
    audio.volume = this.musicVolume;
    this.currentTrackId = trackId;
    this.currentAudio = audio;
    audio.play().catch(() => {});
    return true;
  }

  /**
   * Lecture aléatoire parmi les pistes de jeu disponibles, JAMAIS la même sur 2 niveaux à la suite.
   */
  async playRandomLevelTrack(preferredId = null) {
    await this.loadMusicManifest();
    const levelPool = MUSIC_PLAYLIST
      .filter((t) => !['menu_olympe', 'carte_grece', 'victoire_temple'].includes(t.id) && this.availableTracks.has(t.id))
      .map((t) => t.id);
    if (levelPool.length === 0) {
      return preferredId ? this.playTrack(preferredId) : false;
    }
    const candidates = levelPool.filter((id) => id !== this.lastLevelTrackId);
    const pool = candidates.length > 0 ? candidates : levelPool;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    this.lastLevelTrackId = chosen;
    return this.playTrack(chosen, { loop: true });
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

  // ==================== BRUITAGES TACTILES RÉALISTES (PIERRE, MARBRE, LYRE, VAGUE, FOUDRE) ====================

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
    const vol = this.sfxVolume;
    if (vol <= 0.01) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (name === 'move') {
      // Glissement feutré de marbre poli
      const src = ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(ctx, 0.055);
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(620, now);
      filter.Q.value = 2.4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.14 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
      return;
    }

    if (name === 'rotate') {
      // Cliquetis doux de pierre ciselée
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.06);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
      return;
    }

    if (name === 'drop') {
      // Impact lourd et mat d'un tambour de marbre qui se cale
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(0.35 * vol, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(g1).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);

      const noise = ctx.createBufferSource();
      noise.buffer = this._createNoiseBuffer(ctx, 0.09);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(950, now);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.22 * vol, now);
      g2.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      noise.connect(lp).connect(g2).connect(ctx.destination);
      noise.start(now);
      return;
    }

    if (name === 'motif_aligned') {
      // Harmonique chaleureuse de lyre grecque sur alignement d'un motif sacré
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.15 * vol, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.42);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.44);
      });
      return;
    }

    if (name === 'column_complete') {
      // Grand accord solaire de harpe/lyre dorée lorsqu'une colonne s'illumine
      [392.0, 493.88, 587.33, 783.99, 987.77].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.16 * vol, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.72);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.75);
      });
      return;
    }

    if (name === 'victory') {
      // Fanfare céleste d'accord olympien
      [440, 554.37, 659.25, 880, 1108.73].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.18 * vol, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.95);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 1.0);
      });
      return;
    }

    if (name === 'power_poseidon') {
      // Déferlante de vague marine filtrée
      const src = ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(ctx, 0.55);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(320, now);
      bp.frequency.exponentialRampToValueAtTime(1100, now + 0.18);
      bp.frequency.exponentialRampToValueAtTime(240, now + 0.52);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.32 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      src.connect(bp).connect(gain).connect(ctx.destination);
      src.start(now);
      return;
    }

    if (name === 'power_zeus') {
      // Éclair sec + grondement de pierre brisée
      const src = ctx.createBufferSource();
      src.buffer = this._createNoiseBuffer(ctx, 0.42);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2600, now);
      lp.frequency.exponentialRampToValueAtTime(180, now + 0.38);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.4 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      src.connect(lp).connect(gain).connect(ctx.destination);
      src.start(now);
      return;
    }

    if (name === 'power_athena' || name === 'power_hermes' || name === 'ui_click') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(name === 'ui_click' ? 540 : 660, now);
      osc.frequency.exponentialRampToValueAtTime(name === 'ui_click' ? 420 : 880, now + 0.09);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.11 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    }
  }
}
