// Les Corsaires de l'Archipel — Gestionnaire Audio Naval (15 MP3 Studio + Ambiance Mer/Vent + Effets Maritimes)
// ZÉRO musique WebAudio / 8-bit / chiptune : uniquement les vraies pistes MP3 studio -18 LUFS.
// Ambiance mer & vent continue en bruit filtré doux + effets sonores organiques (canons, éclaboussures, impacts bois, cloche, mouettes, tonnerre).

import { TRACK_CATALOG, AVAILABLE_MUSIC_FILES, pickRandomTrack } from './musicManifest.js';
import { saveManager } from '../core/saveManager.js';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.audioEl = null;
    this.currentTrack = null;
    this.activeZone = 1;
    this.isEpicMode = false;
    this.started = false;
    this.onTrackChange = null;
    this._noiseBuf = null;
    this._oceanNode = null;
    this._oceanGain = null;
    this._oceanFilter = null;
    this._wasPlayingBeforeAd = false;
  }

  get musicEl() {
    return this.audioEl;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _getNoiseBuffer() {
    const ctx = this.ensureCtx();
    if (!ctx) return null;
    if (!this._noiseBuf) {
      const len = ctx.sampleRate * 3;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.04 * w) / 1.04;
        data[i] = last * 2.2;
      }
      this._noiseBuf = buf;
    }
    return this._noiseBuf;
  }

  _startOceanLoop() {
    const ctx = this.ensureCtx();
    const buf = this._getNoiseBuffer();
    if (!ctx || !buf || this._oceanNode) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.8;

    const gain = ctx.createGain();
    const vol = saveManager.data.oceanMuted ? 0 : (saveManager.data.oceanVolume ?? 0.45) * 0.16;
    gain.gain.value = vol;

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    this._oceanNode = src;
    this._oceanFilter = filter;
    this._oceanGain = gain;
  }

  setOceanIntensity(speedRatio = 0.3, stormRatio = 0) {
    if (!this._oceanGain || !this._oceanFilter || !this.ctx) return;
    const muted = saveManager.data.oceanMuted;
    const base = muted ? 0 : (saveManager.data.oceanVolume ?? 0.45);
    const targetVol = base * (0.12 + speedRatio * 0.10 + stormRatio * 0.14);
    const targetFreq = 360 + speedRatio * 340 + stormRatio * 520;
    const now = this.ctx.currentTime;
    this._oceanGain.gain.setTargetAtTime(targetVol, now, 0.25);
    this._oceanFilter.frequency.setTargetAtTime(targetFreq, now, 0.25);
  }

  unlockAndStart(zoneId = 1, preferEpic = true) {
    this.ensureCtx();
    this._startOceanLoop();
    this.activeZone = zoneId;
    this.isEpicMode = preferEpic;
    if (!this.started) {
      this.started = true;
      this.playNextTrack(zoneId, preferEpic);
    }
  }

  setContext(zoneId = 1, preferEpic = false, forceNewTrack = false) {
    if (!forceNewTrack && this.activeZone === zoneId && this.isEpicMode === preferEpic && this.currentTrack) return;
    this.activeZone = zoneId;
    this.isEpicMode = preferEpic;
    if (this.started && !saveManager.data.musicMuted) {
      this.playNextTrack(zoneId, preferEpic);
    }
  }

  playNextTrack(zoneId = this.activeZone, preferEpic = this.isEpicMode) {
    const tr = pickRandomTrack(zoneId, this.currentTrack?.id || null, preferEpic);
    if (!tr) return false;
    return this.playTrackById(tr.id);
  }

  playTrackById(id) {
    const tr = TRACK_CATALOG.find((t) => t.id === id);
    if (!tr || !AVAILABLE_MUSIC_FILES.has(tr.file)) return false;
    this.currentTrack = tr;
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.preload = 'auto';
      this.audioEl.addEventListener('ended', () => {
        this.playNextTrack(this.activeZone, this.isEpicMode);
      });
    }
    this.audioEl.src = tr.file;
    this.audioEl.volume = saveManager.data.musicMuted ? 0 : (saveManager.data.musicVolume ?? 0.52);
    this.audioEl.play().catch(() => {});
    if (this.onTrackChange) this.onTrackChange(tr);
    return true;
  }

  pauseForAd() {
    if (this.audioEl && !this.audioEl.paused) {
      this.audioEl.pause();
      this._wasPlayingBeforeAd = true;
    }
    if (this._oceanGain && this.ctx) {
      this._oceanGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
    }
  }

  resumeAfterAd() {
    if (this._wasPlayingBeforeAd && this.audioEl && !saveManager.data.musicMuted) {
      this._wasPlayingBeforeAd = false;
      this.audioEl.play().catch(() => {});
    }
    this.applyVolumes();
  }

  applyVolumes() {
    if (this.audioEl) {
      this.audioEl.volume = saveManager.data.musicMuted ? 0 : (saveManager.data.musicVolume ?? 0.52);
      if (saveManager.data.musicMuted) this.audioEl.pause();
      else if (this.currentTrack && this.audioEl.paused) this.audioEl.play().catch(() => {});
    }
    if (this._oceanGain && this.ctx) {
      const vol = saveManager.data.oceanMuted ? 0 : (saveManager.data.oceanVolume ?? 0.45) * 0.14;
      this._oceanGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.15);
    }
  }

  playSfx(type, pan = 0) {
    if (saveManager.data.sfxMuted) return;
    const vol = (saveManager.data.sfxVolume ?? 0.78) * 0.42;
    if (vol <= 0.005) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const createOut = () => {
      if (ctx.createStereoPanner) {
        const p = ctx.createStereoPanner();
        p.pan.value = Math.max(-0.85, Math.min(0.85, pan));
        p.connect(ctx.destination);
        return p;
      }
      return ctx.destination;
    };
    const out = createOut();

    if (type === 'cannon') {
      // Détonation grave + souffle poudre + claquement bois
      const nbuf = this._getNoiseBuffer();
      if (nbuf) {
        const src = ctx.createBufferSource();
        src.buffer = nbuf;
        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(1100, now);
        filt.frequency.exponentialRampToValueAtTime(140, now + 0.55);
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol * 1.4, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
        src.connect(filt).connect(g).connect(out);
        src.start(now, Math.random() * 1.2, 0.65);
      }
      const boom = ctx.createOscillator();
      const bg = ctx.createGain();
      boom.type = 'sine';
      boom.frequency.setValueAtTime(125, now);
      boom.frequency.exponentialRampToValueAtTime(36, now + 0.34);
      bg.gain.setValueAtTime(vol * 1.1, now);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      boom.connect(bg).connect(out);
      boom.start(now);
      boom.stop(now + 0.40);
    } else if (type === 'splash') {
      const nbuf = this._getNoiseBuffer();
      if (nbuf) {
        const src = ctx.createBufferSource();
        src.buffer = nbuf;
        const filt = ctx.createBiquadFilter();
        filt.type = 'bandpass';
        filt.frequency.setValueAtTime(750, now);
        filt.frequency.exponentialRampToValueAtTime(320, now + 0.42);
        filt.Q.value = 1.1;
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol * 0.72, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        src.connect(filt).connect(g).connect(out);
        src.start(now, Math.random() * 1.2, 0.48);
      }
    } else if (type === 'hit_wood') {
      const nbuf = this._getNoiseBuffer();
      if (nbuf) {
        const src = ctx.createBufferSource();
        src.buffer = nbuf;
        const filt = ctx.createBiquadFilter();
        filt.type = 'bandpass';
        filt.frequency.setValueAtTime(480, now);
        filt.Q.value = 1.8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol * 1.0, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        src.connect(filt).connect(g).connect(out);
        src.start(now, Math.random() * 1.0, 0.30);
      }
      const thud = ctx.createOscillator();
      const tg = ctx.createGain();
      thud.type = 'triangle';
      thud.frequency.setValueAtTime(160, now);
      thud.frequency.exponentialRampToValueAtTime(52, now + 0.22);
      tg.gain.setValueAtTime(vol * 0.9, now);
      tg.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      thud.connect(tg).connect(out);
      thud.start(now);
      thud.stop(now + 0.25);
    } else if (type === 'sails') {
      // Claquement de toile au vent
      const nbuf = this._getNoiseBuffer();
      if (nbuf) {
        const src = ctx.createBufferSource();
        src.buffer = nbuf;
        const filt = ctx.createBiquadFilter();
        filt.type = 'bandpass';
        filt.frequency.setValueAtTime(320, now);
        filt.frequency.exponentialRampToValueAtTime(980, now + 0.26);
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol * 0.65, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        src.connect(filt).connect(g).connect(out);
        src.start(now, Math.random(), 0.36);
      }
    } else if (type === 'bell' || type === 'win') {
      const freqs = type === 'win' ? [523.25, 659.25, 783.99, 1046.5] : [740, 1110];
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.08);
        g.gain.setValueAtTime(vol * 0.45, now + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.55);
        osc.connect(g).connect(out);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.58);
      });
    } else if (type === 'thunder') {
      const nbuf = this._getNoiseBuffer();
      if (nbuf) {
        const src = ctx.createBufferSource();
        src.buffer = nbuf;
        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(260, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.02, now);
        g.gain.linearRampToValueAtTime(vol * 1.15, now + 0.14);
        g.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
        src.connect(filt).connect(g).connect(out);
        src.start(now, 0.2, 2.0);
      }
    } else if (type === 'gull') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1450, now);
      osc.frequency.linearRampToValueAtTime(1920, now + 0.09);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.26);
      g.gain.setValueAtTime(vol * 0.22, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(g).connect(out);
      osc.start(now);
      osc.stop(now + 0.30);
    } else if (type === 'fail') {
      [310, 240, 185].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + i * 0.14);
        g.gain.setValueAtTime(vol * 0.45, now + i * 0.14);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.32);
        osc.connect(g).connect(out);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 0.35);
      });
    } else {
      // Clic bois/laiton léger
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.055);
      g.gain.setValueAtTime(vol * 0.38, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(g).connect(out);
      osc.start(now);
      osc.stop(now + 0.07);
    }
  }
}

export const soundEngine = new SoundEngine();
