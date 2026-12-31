/**
 * Moteur sonore organique et chaleureux pour « Le Cirque du Dernier Fil »
 * Inclut un vrai public de chapiteau (applaudissements multi-claps spatialisés,
 * grande ovation 3.5-4s, soupir compatissant « Ooooh... »), bruitages de piste
 * et harmoniques acoustiques douces — zéro bip rétro !
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 0.72;
    this.noiseBuffer = null;
    this.pinkBuffer = null;
    this.lastAudienceEvent = null;
    this.audienceEventsCount = 0;
    this.audioErrors = 0;
    this.musicTracks = [];
    this.musicManifestLoaded = false;
    this.musicManifestLoading = false;
    this.musicAudio = null;
    this.currentTrackIdx = -1;
    this.musicStarted = false;
  }

  _loadMusicManifest() {
    if (this.musicManifestLoaded || this.musicManifestLoading || typeof fetch !== 'function') return;
    this.musicManifestLoading = true;
    fetch('assets/audio/music/manifest.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.tracks)) {
          this.musicTracks = data.tracks.filter((t) => typeof t === 'string' && t.length > 0);
        }
        this.musicManifestLoaded = true;
        this.musicManifestLoading = false;
        if (!this.muted && this.musicTracks.length > 0 && !this.musicStarted) {
          this.startMusic(false);
        }
      })
      .catch(() => {
        this.musicManifestLoaded = true;
        this.musicManifestLoading = false;
      });
  }

  _pickNextMusicIndex() {
    const n = this.musicTracks.length;
    if (n <= 1) return 0;
    let idx = Math.floor(Math.random() * n);
    if (idx === this.currentTrackIdx) idx = (idx + 1 + Math.floor(Math.random() * (n - 1))) % n;
    return idx;
  }

  startMusic(forceNext = false) {
    if (this.muted || typeof Audio === 'undefined') return;
    if (!this.musicManifestLoaded) {
      this._loadMusicManifest();
      return;
    }
    if (!this.musicTracks.length) return;
    if (this.musicAudio && !this.musicAudio.paused && !forceNext) return;
    const idx = this._pickNextMusicIndex();
    this.currentTrackIdx = idx;
    if (!this.musicAudio) {
      this.musicAudio = new Audio();
      this.musicAudio.preload = 'auto';
      this.musicAudio.playsInline = true;
      try { this.musicAudio.setAttribute('playsinline', ''); this.musicAudio.setAttribute('webkit-playsinline', ''); } catch {}
      this.musicAudio.addEventListener('ended', () => {
        if (!this.muted) this.startMusic(true);
      });
      this.musicAudio.addEventListener('error', () => {
        // Silencieux si une piste n'est pas encore installée
      });
    }
    this.musicAudio.src = this.musicTracks[idx];
    this.musicAudio.volume = Math.max(0, Math.min(1, this.volume * 0.48));
    this.musicAudio.play().then(() => {
      this.musicStarted = true;
    }).catch(() => {});
  }

  setMuted(muted) {
    this.muted = !!muted;
    if (this.musicAudio) {
      if (this.muted) {
        this.musicAudio.pause();
      } else {
        this.startMusic(false);
      }
    }
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.musicAudio) {
      this.musicAudio.volume = Math.max(0, Math.min(1, this.volume * 0.48));
    }
  }

  _recordAudience(name) {
    this.lastAudienceEvent = name;
    this.audienceEventsCount += 1;
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
      if (!AC) return null;
      try {
        this.ctx = new AC();
      } catch {
        this.audioErrors += 1;
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.noiseBuffer && this.ctx) {
      const sr = this.ctx.sampleRate;
      const len = Math.floor(sr * 2.0);
      const buf = this.ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;

      // Bruit rose doux pour le lit d'applaudissements chaleureux de salle
      const pBuf = this.ctx.createBuffer(1, len, sr);
      const pData = pBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        pData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.14;
        b6 = white * 0.115926;
      }
      this.pinkBuffer = pBuf;
    }
    return this.ctx;
  }

  _connectWithPan(ctx, node, panValue) {
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, panValue));
      node.connect(panner).connect(ctx.destination);
    } else {
      node.connect(ctx.destination);
    }
  }

  // Souffle d'élan de tissu / air quand un voltigeur s'élance
  playWhoosh(intensity = 1) {
    const ctx = this.ensureCtx();
    if (!ctx || !this.noiseBuffer) return;
    try {
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(340, now);
      filter.frequency.exponentialRampToValueAtTime(820, now + 0.22);
      filter.Q.value = 1.5;
      const gain = ctx.createGain();
      const peak = 0.085 * this.volume * intensity;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.30);
      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.32);
    } catch {
      this.audioErrors += 1;
    }
  }

  // Note cristalline chaleureuse sur chaque pastille de série réussie dans le vert
  playComboStep(stepNum = 1, totalSteps = 3, isPerfect = false) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      const scale = [440.0, 523.25, 659.25, 783.99, 880.0];
      const idx = Math.max(0, Math.min(scale.length - 1, stepNum - 1));
      const baseFreq = scale[idx];
      this._pluckAcoustic(baseFreq, isPerfect ? 0.075 : 0.055, 0.38, 0);
      if (isPerfect) {
        this._pluckAcoustic(baseFreq * 1.5, 0.05, 0.42, 0.04);
      }
      // Petit frémissement enthousiaste du public en série
      if (totalSteps >= 2 && stepNum >= 2) {
        this._spawnClapBurst(ctx, ctx.currentTime + 0.02, 7, 0.45, 0.32);
      }
    } catch {
      this.audioErrors += 1;
    }
  }

  // Petit frottement bois/corde discret lors d'un clic dans le rouge
  playMissClick() {
    const ctx = this.ensureCtx();
    if (!ctx || !this.noiseBuffer) return;
    try {
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(380, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.07 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      src.connect(lp).connect(gain).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.16);
    } catch {
      this.audioErrors += 1;
    }
  }

  // Claquement doux peau/magnésie de prise main à main ou barre + harmonique
  playCatch(isPerfect = false) {
    const ctx = this.ensureCtx();
    if (!ctx || !this.noiseBuffer) return;
    try {
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(isPerfect ? 980 : 650, now);
      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(0.15 * this.volume, now);
      g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.10);
      src.connect(lp).connect(g1).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.12);

      if (isPerfect) {
        this._pluckAcoustic(523.25, 0.065, 0.46, 0);
        this._pluckAcoustic(783.99, 0.05, 0.50, 0.045);
        this._pluckAcoustic(1046.5, 0.035, 0.52, 0.09);
      } else {
        this._pluckAcoustic(440.0, 0.05, 0.32, 0);
        this._pluckAcoustic(659.25, 0.035, 0.36, 0.045);
      }
    } catch {
      this.audioErrors += 1;
    }
  }

  // Synthétise un vrai clap de main humaine (double micro-attaque paume/doigts)
  _spawnSingleClap(ctx, startAt, gainScale, pan) {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const offset = Math.random() * 0.9;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(920 + Math.random() * 1250, startAt);
    bp.Q.value = 1.6 + Math.random() * 1.9;

    const g = ctx.createGain();
    const amp = (0.042 + Math.random() * 0.038) * this.volume * gainScale;
    g.gain.setValueAtTime(0.0001, startAt);
    g.gain.linearRampToValueAtTime(amp, startAt + 0.004);
    g.gain.exponentialRampToValueAtTime(amp * 0.28, startAt + 0.015);
    g.gain.linearRampToValueAtTime(amp * 0.65, startAt + 0.020);
    g.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.052 + Math.random() * 0.022);

    src.connect(bp).connect(g);
    this._connectWithPan(ctx, g, pan);
    src.start(startAt, offset, 0.09);
  }

  // Salve multi-claps spatialisée avec courbe de montée/descente naturelle
  _spawnClapBurst(ctx, startAt, count, duration, strength = 1.0) {
    for (let i = 0; i < count; i++) {
      // Distribution plus dense entre 15 % et 65 % de la durée, puis éclaircie progressive
      const u = i / Math.max(1, count - 1);
      const jitter = (Math.random() - 0.5) * (duration / Math.max(4, count)) * 2.2;
      const t = startAt + Math.max(0, Math.min(duration * 0.96, u * duration + jitter));
      const env = Math.sin(Math.min(1, u) * Math.PI);
      const shapedEnv = 0.35 + 0.65 * Math.pow(env, 0.65);
      const pan = (Math.random() * 2 - 1) * 0.85;
      this._spawnSingleClap(ctx, t, strength * shapedEnv, pan);
    }

    // Lit d'ambiance chaleureux de salle de chapiteau (bruit rose filtré en deux bandes douces)
    if (this.pinkBuffer) {
      for (const band of [
        { freq: 860, q: 0.9, amp: 0.075 * strength, pan: -0.35 },
        { freq: 1480, q: 1.1, amp: 0.065 * strength, pan: 0.35 },
      ]) {
        const bed = ctx.createBufferSource();
        bed.buffer = this.pinkBuffer;
        bed.loop = true;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(band.freq, startAt);
        bp.Q.value = band.q;
        const g = ctx.createGain();
        const peak = band.amp * this.volume;
        g.gain.setValueAtTime(0.0001, startAt);
        g.gain.linearRampToValueAtTime(peak, startAt + Math.min(0.32, duration * 0.25));
        g.gain.setValueAtTime(peak * 0.92, startAt + duration * 0.55);
        g.gain.exponentialRampToValueAtTime(0.0001, startAt + duration + 0.18);
        bed.connect(bp).connect(g);
        this._connectWithPan(ctx, g, band.pan);
        bed.start(startAt, Math.random() * 0.8);
        bed.stop(startAt + duration + 0.22);
      }
    }
  }

  // Salve d'applaudissements chaleureuse à chaque saisie réussie (~1.6 s)
  playAudienceClap(intensity = 1.0) {
    this._recordAudience('clap');
    const ctx = this.ensureCtx();
    if (!ctx || !this.noiseBuffer) return;
    try {
      const now = ctx.currentTime + 0.05;
      this._spawnClapBurst(ctx, now, Math.round(30 * intensity), 1.55, 0.78 * intensity);
    } catch {
      this.audioErrors += 1;
    }
  }

  // Grande ovation nourrie du public (série 3/4 curseurs complétée OU Salut Final — 3.6 s)
  playAudienceOvation(duration = 3.6) {
    this._recordAudience('ovation');
    const ctx = this.ensureCtx();
    if (!ctx || !this.noiseBuffer) return;
    try {
      const now = ctx.currentTime + 0.04;
      // 2 vagues d'applaudissements superposées qui enflent puis redescendent naturellement sur 3.5-4s
      this._spawnClapBurst(ctx, now, 72, duration * 0.78, 1.05);
      this._spawnClapBurst(ctx, now + 0.42, 46, duration * 0.85, 0.85);

      // Chaleur lointaine de « Bravo ! / Hourra ! » doux en chœur filtré (formant chaud A/O très feutré)
      const choirFreqs = [196, 246.94, 293.66, 392];
      choirFreqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f * (0.99 + Math.random() * 0.02), now + 0.15);
        osc.frequency.linearRampToValueAtTime(f * 1.03, now + 0.75);
        osc.frequency.linearRampToValueAtTime(f * 0.98, now + 1.85);

        const f1 = ctx.createBiquadFilter();
        f1.type = 'bandpass';
        f1.frequency.setValueAtTime(680 + idx * 90, now + 0.15);
        f1.Q.value = 3.2;

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now + 0.12);
        g.gain.linearRampToValueAtTime(0.011 * this.volume, now + 0.55);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.05);

        osc.connect(f1).connect(g);
        this._connectWithPan(ctx, g, (idx - 1.5) * 0.42);
        osc.start(now + 0.12);
        osc.stop(now + 2.15);
      });
    } catch {
      this.audioErrors += 1;
    }
  }

  // Petit soupir compatissant « Ooooh... » doux du public en cas de chute dans le filet miel
  playAudienceOoooh() {
    this._recordAudience('ooooh');
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + 0.06;
      // Chœur de 6 voix douces qui glissent légèrement vers le bas sur la voyelle « O » (F1 ~430 Hz, F2 ~820 Hz)
      const voices = [185, 220, 247, 294, 330, 370];
      voices.forEach((baseF, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        const detune = (Math.random() - 0.5) * 8;
        osc.frequency.setValueAtTime(baseF + detune, now);
        osc.frequency.exponentialRampToValueAtTime((baseF + detune) * 0.87, now + 0.98);

        const formant1 = ctx.createBiquadFilter();
        formant1.type = 'bandpass';
        formant1.frequency.setValueAtTime(450 + (idx % 3) * 30, now);
        formant1.frequency.exponentialRampToValueAtTime(360, now + 0.98);
        formant1.Q.value = 4.2;

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(920, now);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.016 * this.volume, now + 0.22);
        g.gain.setValueAtTime(0.014 * this.volume, now + 0.58);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.12);

        osc.connect(formant1).connect(lp).connect(g);
        this._connectWithPan(ctx, g, ((idx / (voices.length - 1)) * 2 - 1) * 0.72);
        osc.start(now);
        osc.stop(now + 1.18);
      });

      // Léger souffle d'air de salle pour la texture humaine douce
      if (this.pinkBuffer) {
        const air = ctx.createBufferSource();
        air.buffer = this.pinkBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(520, now);
        bp.Q.value = 2.0;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.032 * this.volume, now + 0.24);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
        air.connect(bp).connect(g).connect(ctx.destination);
        air.start(now);
        air.stop(now + 1.10);
      }
    } catch {
      this.audioErrors += 1;
    }
  }

  // Rebond feutré dans le filet couleur miel + petit « Ooooh... » compatissant du public
  playNetBounce() {
    const ctx = this.ensureCtx();
    if (ctx && this.noiseBuffer) {
      try {
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(210, now);
        bp.frequency.exponentialRampToValueAtTime(120, now + 0.32);
        bp.Q.value = 1.2;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.13 * this.volume, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
        src.connect(bp).connect(gain).connect(ctx.destination);
        src.start(now);
        src.stop(now + 0.4);
      } catch {
        this.audioErrors += 1;
      }
    }
    this.playAudienceOoooh();
  }

  // Tintement cristallin discret lors du passage du ruban lumineux (inversion Alma <-> Nino)
  playRoleSwap() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      this._pluckAcoustic(587.33, 0.05, 0.45, 0.0);
      this._pluckAcoustic(880.0, 0.045, 0.55, 0.09);
    } catch {
      this.audioErrors += 1;
    }
  }

  // Craquement/tension très léger quand le porteur reçoit le poids
  playRopeTension() {
    const ctx = this.ensureCtx();
    if (!ctx || !this.noiseBuffer) return;
    try {
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(320, now);
      bp.Q.value = 3.2;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.05 * this.volume, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      src.connect(bp).connect(gain).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.28);
    } catch {
      this.audioErrors += 1;
    }
  }

  // Salut final : accord chaleureux + grande ovation nourrie du public (3.8 s)
  playApplauseFinale() {
    const ctx = this.ensureCtx();
    if (ctx) {
      try {
        this._pluckAcoustic(392.0, 0.055, 0.85, 0.0);
        this._pluckAcoustic(493.88, 0.055, 0.90, 0.08);
        this._pluckAcoustic(587.33, 0.055, 0.95, 0.16);
        this._pluckAcoustic(783.99, 0.065, 1.15, 0.24);
      } catch {
        this.audioErrors += 1;
      }
    }
    this.playAudienceOvation(3.8);
  }

  playSalto() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      this.playWhoosh(1.45);
      this._pluckAcoustic(523.25, 0.055, 0.42, 0.02);
      this._pluckAcoustic(659.25, 0.06, 0.48, 0.08);
      this._pluckAcoustic(783.99, 0.065, 0.56, 0.14);
    } catch {
      this.audioErrors += 1;
    }
  }

  playStarCollect() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      this._pluckAcoustic(880.0, 0.05, 0.34, 0.0);
      this._pluckAcoustic(1174.66, 0.055, 0.42, 0.06);
    } catch {
      this.audioErrors += 1;
    }
  }

  playFireHoop() {
    const ctx = this.ensureCtx();
    if (!ctx || !this.noiseBuffer) return;
    try {
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(520, now);
      bp.frequency.exponentialRampToValueAtTime(1400, now + 0.22);
      bp.Q.value = 1.6;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14 * this.volume, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
      src.connect(bp).connect(gain).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.42);
      this._pluckAcoustic(587.33, 0.05, 0.45, 0.04);
    } catch {
      this.audioErrors += 1;
    }
  }

  playThreadSnap() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      this._pluckAcoustic(440.0, 0.05, 0.18, 0.0);
      this._pluckAcoustic(293.66, 0.06, 0.36, 0.06);
    } catch {
      this.audioErrors += 1;
    }
  }

  playDefeatChord() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      this._pluckAcoustic(329.63, 0.055, 0.65, 0.0);
      this._pluckAcoustic(293.66, 0.055, 0.72, 0.14);
      this._pluckAcoustic(220.0, 0.065, 0.95, 0.28);
    } catch {
      this.audioErrors += 1;
    }
  }

  _pluckAcoustic(freq, amp, dur, delay = 0) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 3.2, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.1, now + dur);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(amp * this.volume, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(filter).connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.04);
  }
}

export const soundEngine = new SoundEngine();
