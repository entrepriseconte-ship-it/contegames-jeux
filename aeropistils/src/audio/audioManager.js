// AéroPistils : Brigade des Nuages — Gestionnaire Audio Propre (15 Musiques Aléatoires + 3 Boss Aléatoires avec Crossfade)
// INTERDICTION ABSOLUE de musique WebAudio/8-bit/chiptune : la musique provient UNIQUEMENT de vrais MP3 studio (-18 LUFS) !

import {
  TRACK_CATALOG,
  AVAILABLE_MUSIC_FILES,
  getAvailableStageTracks,
  getAvailableBossTracks,
  pickRandomFromPool,
} from './musicManifest.js';

class AudioManager {
  constructor() {
    this.musicVol = 0.72;
    this.sfxVol = 0.82;
    this.currentAudio = null;
    this.fadingOutAudio = null;
    this.fadeTimer = null;
    this.currentTrackId = null;
    this.currentMode = null; // 'stage' | 'boss' | 'manual'
    this.pendingContext = 'stage'; // 'stage' | 'boss'
    this.lastStageTrackId = null;
    this.lastBossTrackId = null;
    this.pausedByAd = false;
    this.ctx = null;
    this.unlocked = false;
    this.manifestSynced = false;
    this.onTrackChange = null;
  }

  async syncRuntimeManifest() {
    if (this.manifestSynced) return;
    this.manifestSynced = true;
    try {
      if (typeof window === 'undefined' || !window.location?.protocol?.startsWith('http')) return;
      const res = await fetch('assets/music/manifest.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data?.files)) {
        let added = 0;
        for (const f of data.files) {
          if (typeof f === 'string' && !AVAILABLE_MUSIC_FILES.has(f)) {
            AVAILABLE_MUSIC_FILES.add(f);
            added++;
          }
        }
        if (added > 0 && !this.currentAudio && this.pendingContext) {
          this.playContextMusic(0, this.pendingContext === 'boss', { forceNew: true, crossfadeMs: 0 });
        }
      }
    } catch {
      // Silencieux : aucun bruit console si hors-ligne ou sans manifeste externe
    }
  }

  unlock() {
    if (!this.unlocked) {
      this.unlocked = true;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC && !this.ctx) this.ctx = new AC();
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      } catch {}
    }
    if (this.currentAudio && this.currentAudio.paused && !this.pausedByAd && this.musicVol > 0.001) {
      this.currentAudio.play().catch(() => {});
    } else if (!this.currentAudio && this.pendingContext) {
      this.playContextMusic(0, this.pendingContext === 'boss', { forceNew: true, crossfadeMs: 0 });
    }
  }

  setMusicVolume(v) {
    this.musicVol = Math.max(0, Math.min(1, Number(v)));
    if (this.currentAudio && !this.fadeTimer) {
      this.currentAudio.volume = this.musicVol;
    }
    if (this.currentAudio) {
      if (this.musicVol <= 0.001) {
        this._clearFade();
        this.currentAudio.pause();
      } else if (this.unlocked && !this.pausedByAd && this.currentAudio.paused) {
        this.currentAudio.play().catch(() => {});
      }
    }
  }

  setSfxVolume(v) {
    this.sfxVol = Math.max(0, Math.min(1, Number(v)));
  }

  _clearFade() {
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.fadingOutAudio) {
      try {
        this.fadingOutAudio.pause();
        this.fadingOutAudio.currentTime = 0;
      } catch {}
      this.fadingOutAudio = null;
    }
  }

  _transitionToTrack(track, { crossfadeMs = 650, loop = true, mode = 'stage' } = {}) {
    if (!track || !AVAILABLE_MUSIC_FILES.has(track.file)) return false;

    if (this.currentTrackId === track.id && this.currentAudio) {
      this.currentMode = mode;
      this.currentAudio.loop = loop;
      if (!this.fadeTimer) this.currentAudio.volume = this.musicVol;
      if (this.unlocked && this.musicVol > 0.001 && this.currentAudio.paused && !this.pausedByAd) {
        this.currentAudio.play().catch(() => {});
      }
      return true;
    }

    this._clearFade();
    const prevAudio = this.currentAudio;

    try {
      const nextAudio = new Audio(track.file);
      nextAudio.loop = loop;
      nextAudio.preload = 'auto';

      nextAudio.addEventListener('error', () => {
        AVAILABLE_MUSIC_FILES.delete(track.file);
        if (this.currentAudio === nextAudio) {
          this.currentAudio = null;
          this.currentTrackId = null;
        }
      });

      nextAudio.addEventListener('ended', () => {
        if (this.currentAudio !== nextAudio) return;
        if (this.currentMode === 'stage') {
          this.playRandomStage({ forceNew: true, crossfadeMs: 700 });
        } else if (this.currentMode === 'boss') {
          this.playRandomBoss({ forceNew: true, crossfadeMs: 600 });
        }
      });

      this.currentAudio = nextAudio;
      this.currentTrackId = track.id;
      this.currentMode = mode;
      if (track.isBoss) this.lastBossTrackId = track.id;
      else this.lastStageTrackId = track.id;

      const canCrossfade = Boolean(
        prevAudio &&
        !prevAudio.paused &&
        prevAudio.volume > 0.005 &&
        crossfadeMs > 0 &&
        this.unlocked &&
        !this.pausedByAd &&
        this.musicVol > 0.001
      );

      if (canCrossfade) {
        const startPrevVol = prevAudio.volume;
        const stepMs = 30;
        const totalSteps = Math.max(1, Math.round(crossfadeMs / stepMs));
        let step = 0;

        this.fadingOutAudio = prevAudio;
        nextAudio.volume = 0;
        nextAudio.play().catch(() => {});

        this.fadeTimer = setInterval(() => {
          step++;
          const ratio = Math.min(1, step / totalSteps);
          const targetVol = this.pausedByAd ? 0 : this.musicVol;
          try { prevAudio.volume = Math.max(0, startPrevVol * (1 - ratio)); } catch {}
          try { nextAudio.volume = Math.max(0, Math.min(1, targetVol * ratio)); } catch {}
          if (ratio >= 1) {
            this._clearFade();
            try { nextAudio.volume = targetVol; } catch {}
          }
        }, stepMs);
      } else {
        if (prevAudio) {
          try {
            prevAudio.pause();
            prevAudio.currentTime = 0;
          } catch {}
        }
        nextAudio.volume = this.musicVol;
        if (this.unlocked && this.musicVol > 0.001 && !this.pausedByAd) {
          nextAudio.play().catch(() => {});
        }
      }

      this.onTrackChange?.(track);
      return true;
    } catch {
      return false;
    }
  }

  playTrackById(trackId, { crossfadeMs = 450 } = {}) {
    const track = TRACK_CATALOG.find((t) => t.id === trackId);
    if (!track || !AVAILABLE_MUSIC_FILES.has(track.file)) return false;
    const mode = track.isBoss ? 'boss' : 'stage';
    this.pendingContext = mode;
    const pool = track.isBoss ? getAvailableBossTracks() : getAvailableStageTracks();
    const shouldLoop = track.isBoss ? true : pool.length <= 1;
    return this._transitionToTrack(track, { crossfadeMs, loop: shouldLoop, mode });
  }

  playRandomStage({ forceNew = false, crossfadeMs = 650 } = {}) {
    this.pendingContext = 'stage';
    const pool = getAvailableStageTracks();
    if (pool.length === 0) return null;

    if (!forceNew && this.currentMode === 'stage' && this.currentAudio && this.currentTrackId) {
      if (this.unlocked && !this.pausedByAd && this.musicVol > 0.001 && this.currentAudio.paused) {
        this.currentAudio.play().catch(() => {});
      }
      return TRACK_CATALOG.find((t) => t.id === this.currentTrackId) || null;
    }

    const avoidId = this.lastStageTrackId || this.currentTrackId;
    const picked = pickRandomFromPool(pool, avoidId);
    if (!picked) return null;
    this._transitionToTrack(picked, {
      crossfadeMs,
      loop: pool.length <= 1,
      mode: 'stage',
    });
    return picked;
  }

  playRandomBoss({ forceNew = true, crossfadeMs = 700 } = {}) {
    this.pendingContext = 'boss';
    const pool = getAvailableBossTracks();
    if (pool.length === 0) return null;

    if (!forceNew && this.currentMode === 'boss' && this.currentAudio && this.currentTrackId) {
      if (this.unlocked && !this.pausedByAd && this.musicVol > 0.001 && this.currentAudio.paused) {
        this.currentAudio.play().catch(() => {});
      }
      return TRACK_CATALOG.find((t) => t.id === this.currentTrackId) || null;
    }

    const avoidId = this.lastBossTrackId || this.currentTrackId;
    const picked = pickRandomFromPool(pool, avoidId);
    if (!picked) return null;
    this._transitionToTrack(picked, {
      crossfadeMs,
      loop: true,
      mode: 'boss',
    });
    return picked;
  }

  playContextMusic(_worldId = 0, isBoss = false, options = {}) {
    if (isBoss) {
      return this.playRandomBoss({
        forceNew: options.forceNew ?? true,
        crossfadeMs: options.crossfadeMs ?? 700,
      });
    }
    return this.playRandomStage({
      forceNew: options.forceNew ?? false,
      crossfadeMs: options.crossfadeMs ?? 650,
    });
  }

  stopMusic() {
    this._clearFade();
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {}
    }
    this.currentAudio = null;
    this.currentTrackId = null;
    this.currentMode = null;
  }

  pauseForAd() {
    this.pausedByAd = true;
    this._clearFade();
    if (this.currentAudio && !this.currentAudio.paused) {
      try { this.currentAudio.pause(); } catch {}
    }
  }

  resumeAfterAd() {
    this.pausedByAd = false;
    if (this.currentAudio && this.musicVol > 0.001) {
      this.currentAudio.volume = this.musicVol;
      this.currentAudio.play().catch(() => {});
    }
  }

  // Bruitages courts & doux (uniquement SFX d'impact/tir/bonus — JAMAIS de musique synthé !)
  playSfx(type) {
    if (this.sfxVol <= 0.01) return;
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') return;
      const now = this.ctx.currentTime;
      const gain = this.ctx.createGain();
      gain.connect(this.ctx.destination);
      const vol = this.sfxVol * 0.22;

      const osc = this.ctx.createOscillator();
      if (type === 'shoot') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(760, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.055);
        gain.gain.setValueAtTime(vol * 0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.065);
      } else if (type === 'hit') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.07);
        gain.gain.setValueAtTime(vol * 0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(72, now + 0.14);
        gain.gain.setValueAtTime(vol * 0.85, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (type === 'prism') {
        const notes = [587.3, 783.99, 1046.5];
        notes.forEach((f, i) => {
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(f, now + i * 0.05);
          g.gain.setValueAtTime(vol * 0.7, now + i * 0.05);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.18);
          o.connect(g);
          g.connect(this.ctx.destination);
          o.start(now + i * 0.05);
          o.stop(now + i * 0.05 + 0.19);
        });
      } else if (type === 'damage') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(175, now);
        osc.frequency.exponentialRampToValueAtTime(68, now + 0.22);
        gain.gain.setValueAtTime(vol * 0.85, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'special') {
        const notes = [440, 659.25, 880, 1318.5];
        notes.forEach((f, i) => {
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(f, now + i * 0.045);
          g.gain.setValueAtTime(vol * 0.75, now + i * 0.045);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.28);
          o.connect(g);
          g.connect(this.ctx.destination);
          o.start(now + i * 0.045);
          o.stop(now + i * 0.045 + 0.3);
        });
      } else if (type === 'boss_alert') {
        [330, 440, 330].forEach((f, i) => {
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(f, now + i * 0.16);
          g.gain.setValueAtTime(vol * 0.8, now + i * 0.16);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.14);
          o.connect(g);
          g.connect(this.ctx.destination);
          o.start(now + i * 0.16);
          o.stop(now + i * 0.16 + 0.15);
        });
      } else if (type === 'victory') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(f, now + i * 0.08);
          g.gain.setValueAtTime(vol * 0.75, now + i * 0.08);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.32);
          o.connect(g);
          g.connect(this.ctx.destination);
          o.start(now + i * 0.08);
          o.stop(now + i * 0.08 + 0.34);
        });
      } else if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.04);
        gain.gain.setValueAtTime(vol * 0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch {}
  }
}

export const audioManager = new AudioManager();
