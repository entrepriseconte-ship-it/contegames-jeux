// Le Bracelet de Jade — Gestionnaire Audio (15 MP3 studio Gemini Lyria + bruitages organiques doux)
// ZÉRO musique WebAudio synthétisée ! Uniquement vrais MP3 pour la musique, et doux bruitages organiques pour le ressenti tactile.
import { getState, updateState } from '../core/saveStore.js';
import { TRACK_CATALOG, AVAILABLE_MUSIC_FILES, pickRandomTrack } from './musicManifest.js';

class AudioManager {
  constructor() {
    this.ctx = null;
    this.audioEl = null;
    this.currentTrack = null;
    this.lastTrackId = null;
    this.currentWorld = 1;
    this.unlocked = false;
    this.lastSlideSoundTs = 0;
  }

  ensureAudioContext() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlockFromGesture() {
    this.unlocked = true;
    this.ensureAudioContext();
    const st = getState();
    if (st.musicEnabled && !this.currentTrack) {
      this.playRandomForWorld(this.currentWorld);
    } else if (st.musicEnabled && this.audioEl && this.audioEl.paused) {
      this.audioEl.play().catch(() => {});
    }
  }

  playTrackById(trackId) {
    const tr = TRACK_CATALOG.find((t) => t.id === trackId);
    if (!tr || !AVAILABLE_MUSIC_FILES.has(tr.file)) return false;
    const st = getState();
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.preload = 'auto';
      this.audioEl.addEventListener('ended', () => {
        this.playRandomForWorld(this.currentWorld);
      });
    }
    this.currentTrack = tr;
    this.lastTrackId = tr.id;
    this.audioEl.src = tr.file;
    this.audioEl.volume = st.musicEnabled ? st.musicVolume : 0;
    if (st.musicEnabled) {
      this.audioEl.play().catch(() => {});
    }
    window.dispatchEvent(new CustomEvent('music-track-changed', { detail: tr }));
    return true;
  }

  playRandomForWorld(worldId = 1) {
    this.currentWorld = worldId;
    const next = pickRandomTrack(worldId, this.lastTrackId);
    if (!next) return false;
    return this.playTrackById(next.id);
  }

  setMusicEnabled(enabled) {
    updateState({ musicEnabled: Boolean(enabled) });
    if (this.audioEl) {
      if (enabled) {
        this.audioEl.volume = getState().musicVolume;
        this.audioEl.play().catch(() => {});
      } else {
        this.audioEl.pause();
      }
    } else if (enabled && this.unlocked) {
      this.playRandomForWorld(this.currentWorld);
    }
  }

  setSfxEnabled(enabled) {
    updateState({ sfxEnabled: Boolean(enabled) });
  }

  setMusicVolume(v) {
    const clamped = Math.max(0, Math.min(1, Number(v)));
    updateState({ musicVolume: clamped });
    if (this.audioEl && getState().musicEnabled) this.audioEl.volume = clamped;
  }

  // --- Bruitages organiques très doux (glissement jade, feuilles, checkpoint, sursaut serpent, carillon victoire) ---
  _canSfx() {
    const st = getState();
    return st.sfxEnabled && st.sfxVolume > 0.01;
  }

  playClick() {
    if (!this._canSfx()) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.055);
    gain.gain.setValueAtTime(0.09 * getState().sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playGlideTick(speedNorm = 0.5) {
    if (!this._canSfx()) return;
    const tMs = performance.now();
    if (tMs - this.lastSlideSoundTs < 110) return;
    this.lastSlideSoundTs = tMs;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Doux frottement soyeux de liane + tintement discret de jade
    const bufferSize = Math.floor(ctx.sampleRate * 0.06);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400 + speedNorm * 900;
    filter.Q.value = 3.2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.035 * getState().sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);
  }

  playCheckpoint() {
    if (!this._canSfx()) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [587.33, 880, 1174.66];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);
      gain.gain.setValueAtTime(0.11 * getState().sfxVolume, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.34);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.36);
    });
  }

  playSnakeStartle() {
    if (!this._canSfx()) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Petit sursaut rigolo (boing doux + souffle court, jamais effrayant)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.28);
    gain.gain.setValueAtTime(0.16 * getState().sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);

    // Léger souffle d'air / bruissement de feuilles
    const len = Math.floor(ctx.sampleRate * 0.18);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1800;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.07 * getState().sfxVolume, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    src.connect(f).connect(g2).connect(ctx.destination);
    src.start(now);
  }

  playVictory() {
    if (!this._canSfx()) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.12 * getState().sfxVolume, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.55);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.58);
    });
  }

  playDefeat() {
    if (!this._canSfx()) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [440, 392, 329.63, 261.63];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.11);
      gain.gain.setValueAtTime(0.11 * getState().sfxVolume, now + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.32);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.35);
    });
  }
}

export const audioManager = new AudioManager();
