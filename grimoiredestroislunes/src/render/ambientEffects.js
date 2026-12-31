// Lumière nocturne vivante — Le Grimoire des Trois Lunes (CONTE GAMES STUDIO)
// Finition Fable 5.2 : chaque bougie, lanterne, cristal et lune du décor reçoit sa propre lumière,
// posée exactement sur l'image (même cadrage « cover » que le fond). Les flammes respirent et vacillent,
// les rayons de lune balaient doucement la pièce, les lucioles se promènent et clignotent.
// Tout est dessiné avec des images de lumière préparées une seule fois (aucun dégradé recalculé par image),
// à la pleine définition de l'écran, avec un temps plafonné à 0,1 s par image.

const TAU = Math.PI * 2;

function makeSprite(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  return c;
}

function radialSprite(size, stops) {
  return makeSprite(size, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    for (const [p, col] of stops) g.addColorStop(p, col);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });
}

export class AmbientEffects {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    this.mode = 'home';
    this.reducedGlow = false;
    this.running = false;
    this.rafId = 0;
    this.lastTs = 0;
    this.t = 0;

    // Mesure de fluidité (compteur ?fps=1 et robot de contrôle)
    this.currentFps = 60;
    this.minFps = 60;
    this.worstFrameMs = 0;
    this._frameTimes = [];
    this._lowFpsTime = 0;
    this.quality = 1; // échelle interne du calque de lumière (baisse seule si l'appareil peine)
    this.frameListeners = [];

    this.scene = { aspect: 9 / 16, lights: [] };

    this.sprites = {
      warm: radialSprite(256, [[0, 'rgba(255,236,170,1)'], [0.12, 'rgba(255,206,110,0.78)'], [0.38, 'rgba(255,150,50,0.30)'], [0.7, 'rgba(255,120,30,0.08)'], [1, 'rgba(255,110,20,0)']]),
      core: radialSprite(64, [[0, 'rgba(255,255,240,1)'], [0.35, 'rgba(255,236,160,0.75)'], [1, 'rgba(255,190,80,0)']]),
      teal: radialSprite(256, [[0, 'rgba(160,255,244,0.95)'], [0.2, 'rgba(70,240,220,0.5)'], [0.55, 'rgba(30,190,200,0.14)'], [1, 'rgba(20,160,190,0)']]),
      blue: radialSprite(256, [[0, 'rgba(200,225,255,0.95)'], [0.2, 'rgba(120,170,255,0.5)'], [0.55, 'rgba(70,110,240,0.14)'], [1, 'rgba(50,80,220,0)']]),
      moon: radialSprite(256, [[0, 'rgba(230,246,255,0.9)'], [0.25, 'rgba(150,215,255,0.34)'], [0.6, 'rgba(90,150,255,0.10)'], [1, 'rgba(60,110,230,0)']]),
      fly: radialSprite(64, [[0, 'rgba(240,255,220,1)'], [0.18, 'rgba(170,255,190,0.85)'], [0.5, 'rgba(90,240,200,0.25)'], [1, 'rgba(60,220,200,0)']]),
      dust: radialSprite(32, [[0, 'rgba(255,244,200,1)'], [0.4, 'rgba(255,220,130,0.5)'], [1, 'rgba(255,200,90,0)']]),
      // rayon de lune : faisceau doux plus large en bas
      beam: makeSprite(256, (ctx, s) => {
        const g = ctx.createLinearGradient(0, 0, 0, s);
        g.addColorStop(0, 'rgba(190,235,255,0.55)');
        g.addColorStop(0.5, 'rgba(120,200,250,0.20)');
        g.addColorStop(1, 'rgba(90,170,240,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(s * 0.46, 0); ctx.lineTo(s * 0.54, 0); ctx.lineTo(s * 0.86, s); ctx.lineTo(s * 0.14, s);
        ctx.closePath();
        ctx.fill();
        // bords fondus
        ctx.globalCompositeOperation = 'destination-in';
        const m = ctx.createLinearGradient(0, 0, s, 0);
        m.addColorStop(0.1, 'rgba(0,0,0,0)'); m.addColorStop(0.5, 'rgba(0,0,0,1)'); m.addColorStop(0.9, 'rgba(0,0,0,0)');
        ctx.fillStyle = m;
        ctx.fillRect(0, 0, s, s);
      }),
      star: makeSprite(64, (ctx, s) => {
        const c = s / 2;
        const g = ctx.createRadialGradient(c, c, 0, c, c, c);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        const r = c * 0.98, k = c * 0.13;
        ctx.moveTo(c, c - r); ctx.quadraticCurveTo(c + k, c - k, c + r, c); ctx.quadraticCurveTo(c + k, c + k, c, c + r);
        ctx.quadraticCurveTo(c - k, c + k, c - r, c); ctx.quadraticCurveTo(c - k, c - k, c, c - r);
        ctx.fill();
      })
    };

    // Lucioles : promenade douce (somme de sinus), clignotement lent
    this.flies = Array.from({ length: 22 }, (_, i) => ({
      bx: ((i * 61 + 17) % 100) / 100,
      by: 0.12 + (((i * 37 + 29) % 100) / 100) * 0.8,
      ax: 0.05 + ((i * 13) % 7) * 0.012,
      ay: 0.04 + ((i * 7) % 5) * 0.012,
      f1: 0.11 + ((i * 5) % 9) * 0.017,
      f2: 0.07 + ((i * 3) % 7) * 0.019,
      ph: i * 1.713,
      blink: 0.35 + ((i * 11) % 8) * 0.07,
      size: 0.8 + ((i * 7) % 5) * 0.16
    }));

    // Poussières d'or qui montent lentement
    this.dust = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 73 + 11) % 100) / 100,
      y: ((i * 41 + 19) % 100) / 100,
      ph: i * 1.17,
      sp: 0.006 + (i % 5) * 0.0035,
      r: 0.7 + (i % 4) * 0.35
    }));

    this.bursts = [];
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    window.addEventListener('orientationchange', this._onResize);
    this.resize();
  }

  setMode(mode) { this.mode = mode; }

  setReducedGlow(flag) { this.reducedGlow = Boolean(flag); }

  /** Décor affiché : rapport largeur/hauteur de l'image et liste des lumières [x, y, type, taille] (0..1 dans l'image). */
  setScene(scene) {
    this.scene = { aspect: scene?.aspect || 9 / 16, lights: scene?.lights || [] };
  }

  onFrame(fn) { this.frameListeners.push(fn); }

  resize() {
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    const w = Math.max(200, window.innerWidth || 390);
    const h = Math.max(200, window.innerHeight || 844);
    // Les lueurs sont douces : on plafonne la surface du calque de halos à 280 kpx
    // pour garantir un 60 FPS constant sur iPhone et PC 4K sans jamais toucher à la netteté 4K des cartes, décors et cadres.
    const baseScale = Math.max(1, dpr * 0.5);
    const budgetScale = Math.min(1, Math.sqrt(280000 / (w * h)));
    const scale = Math.min(baseScale, budgetScale) * this.quality;
    const pw = Math.round(w * scale);
    const ph = Math.round(h * scale);
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
    }
    this.w = w; this.h = h; this.scale = scale;
    this.unit = Math.min(w, h) / 400; // taille de référence des particules
  }

  spawnBurst(clientX, clientY, color = '#ffe588', count = 18) {
    if (this.reducedGlow && count > 8) count = 8;
    for (let i = 0; i < count; i++) {
      if (this.bursts.length >= 180) this.bursts.shift();
      const ang = (TAU * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = (50 + Math.random() * 130) * this.unit;
      this.bursts.push({
        x: clientX, y: clientY,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 28 * this.unit,
        life: 0, maxLife: 0.6 + Math.random() * 0.45,
        r: (5 + Math.random() * 6) * this.unit, color, star: i % 3 !== 1, rot: Math.random() * TAU
      });
    }
  }

  spawnVictoryCelebration() {
    const palette = ['#ffe88a', '#4bf5de', '#ffd166', '#d896ff', '#fff9e6'];
    const total = this.reducedGlow ? 24 : 80;
    for (let i = 0; i < total; i++) {
      if (this.bursts.length >= 200) this.bursts.shift();
      const ang = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
      const spd = (100 + Math.random() * 240) * this.unit;
      this.bursts.push({
        x: this.w * 0.5 + (Math.random() - 0.5) * Math.min(this.w * 0.5, 360 * this.unit),
        y: this.h * 0.45 + (Math.random() - 0.5) * 80 * this.unit,
        vx: Math.cos(ang) * spd + (Math.random() - 0.5) * 80 * this.unit, vy: Math.sin(ang) * spd - 45 * this.unit,
        life: 0, maxLife: 1.5 + Math.random() * 1.2,
        r: (6 + Math.random() * 8) * this.unit, color: palette[i % palette.length], star: i % 2 === 0, rot: Math.random() * TAU
      });
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTs = performance.now();
    const loop = (ts) => {
      if (!this.running) return;
      const rawMs = ts - this.lastTs;
      this.lastTs = ts;
      // Temps plafonné à 0,1 s : après une saccade, le jeu ne fait jamais de bond
      const dt = Math.min(0.1, Math.max(0, rawMs / 1000));
      this.t += dt;
      this._measure(ts, rawMs, dt);
      for (const fn of this.frameListeners) fn(dt, ts);
      this.render(dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  _measure(ts, rawMs, dt) {
    const ft = this._frameTimes;
    ft.push(ts);
    while (ft.length && ft[0] < ts - 1000) ft.shift();
    this.currentFps = ft.length;
    if (rawMs > this.worstFrameMs && rawMs < 2000) this.worstFrameMs = rawMs;
    if (ts - (this._minReset || 0) > 5000) { this._minReset = ts; this.minFps = this.currentFps; this.worstFrameMs = rawMs; }
    else if (this.currentFps < this.minFps && ft.length > 5 && ts - (this._startTs || (this._startTs = ts)) > 1500) this.minFps = this.currentFps;
    window.__GRIMOIRE_FPS__ = this.currentFps;
    // Garde-fou : si l'appareil reste sous 50 images/s, on allège le calque de lumière (jamais le jeu ni les cartes)
    if (this.currentFps < 50 && ts - (this._startTs || ts) > 2500) {
      this._lowFpsTime += dt;
      if (this._lowFpsTime > 2 && this.quality > 0.5) {
        this.quality = this.quality > 0.75 ? 0.75 : 0.5;
        this._lowFpsTime = 0;
        this.resize();
      }
    } else {
      this._lowFpsTime = 0;
    }
  }

  /** Position écran d'un point de l'image de fond (même calcul que background-size: cover, centré). */
  _toScreen(x, y) {
    const { w, h } = this;
    const a = this.scene.aspect;
    let iw, ih;
    if (w / h > a) { iw = w; ih = w / a; } else { ih = h; iw = h * a; }
    return [(x - 0.5) * iw + w / 2, (y - 0.5) * ih + h / 2, ih];
  }

  render(dt) {
    const ctx = this.ctx;
    if (!ctx) return;
    const { w, h, t } = this;
    ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    const calm = this.reducedGlow ? 0.45 : 1;
    const S = this.sprites;

    // ---- Lumières accrochées au décor ----
    const lights = this.scene.lights;
    for (let i = 0; i < lights.length; i++) {
      const L = lights[i];
      const [sx, sy, ih] = this._toScreen(L[0], L[1]);
      if (sx < -200 || sx > w + 200 || sy < -200 || sy > h + 200) continue;
      const type = L[2];
      const k = (L[3] || 1) * ih;
      const p = i * 2.399;
      if (type === 'c') {
        // Bougie : vacillement rapide irrégulier + respiration lente, la flamme penche un peu
        const fl = 0.80 + 0.11 * Math.sin(t * 9.7 + p) * Math.sin(t * 5.3 + p * 1.7) + 0.09 * Math.sin(t * 2.1 + p * 0.6) + 0.05 * Math.sin(t * 23 + p * 3.1);
        const r = k * 0.105 * (0.92 + 0.14 * fl);
        ctx.globalAlpha = 0.50 * fl * calm;
        ctx.drawImage(S.warm, sx - r, sy - r * 0.96, r * 2, r * 2);
        const cr = k * 0.012 * (0.9 + 0.3 * fl);
        const lean = Math.sin(t * 6.1 + p) * cr * 0.22;
        ctx.globalAlpha = 0.70 * fl * calm;
        ctx.drawImage(S.core, sx - cr + lean, sy - cr * 1.9, cr * 2, cr * 3.2);
      } else if (type === 'l') {
        // Lanterne / braséro : lueur ample, respiration lente avec un léger vacillement
        const fl = 0.84 + 0.10 * Math.sin(t * 1.9 + p) + 0.06 * Math.sin(t * 7.3 + p * 1.3) * Math.sin(t * 3.1 + p);
        const r = k * 0.15 * (0.94 + 0.10 * fl);
        ctx.globalAlpha = 0.46 * fl * calm;
        ctx.drawImage(S.warm, sx - r, sy - r, r * 2, r * 2);
      } else if (type === 't' || type === 'b') {
        // Cristal : pulsation lente et douce
        const fl = 0.72 + 0.28 * Math.sin(t * 0.9 + p);
        const r = k * 0.12 * (0.9 + 0.16 * fl);
        ctx.globalAlpha = 0.36 * fl * calm;
        ctx.drawImage(type === 't' ? S.teal : S.blue, sx - r, sy - r, r * 2, r * 2);
      } else if (type === 'm') {
        // Lune : halo qui respire + rayons qui balaient doucement
        const fl = 0.8 + 0.2 * Math.sin(t * 0.6 + p);
        const r = k * 0.24;
        ctx.globalAlpha = 0.40 * fl * calm;
        ctx.drawImage(S.moon, sx - r, sy - r, r * 2, r * 2);
        if (!this.reducedGlow) {
          const len = k * 0.62;
          for (let b = 0; b < 5; b++) {
            const ang = (b - 2) * 0.2 + Math.sin(t * 0.17 + b * 1.9 + p) * 0.07;
            const al = 0.10 + 0.07 * Math.sin(t * 0.33 + b * 2.4 + p);
            ctx.save();
            ctx.translate(sx, sy + k * 0.02);
            ctx.rotate(ang);
            ctx.globalAlpha = al;
            ctx.drawImage(S.beam, -len * 0.3, 0, len * 0.6, len);
            ctx.restore();
          }
        }
      }
    }

    // ---- Poussières d'or ----
    const u = this.unit;
    const nd = this.reducedGlow ? 12 : this.dust.length;
    for (let i = 0; i < nd; i++) {
      const m = this.dust[i];
      const px = (((m.x + Math.sin(t * 0.21 + m.ph) * 0.03) % 1) + 1) % 1 * w;
      const py = (((m.y - t * m.sp) % 1) + 1) % 1 * h;
      const tw = 0.5 + 0.5 * Math.sin(t * 1.3 + m.ph * 2.1);
      const r = m.r * (2.2 + 1.6 * tw) * u;
      ctx.globalAlpha = (0.18 + 0.5 * tw * tw) * calm;
      ctx.drawImage(S.dust, px - r, py - r, r * 2, r * 2);
    }

    // ---- Lucioles ----
    const nf = this.reducedGlow ? 8 : this.flies.length;
    for (let i = 0; i < nf; i++) {
      const f = this.flies[i];
      const px = (f.bx + f.ax * Math.sin(t * f.f1 * TAU + f.ph) + f.ax * 0.5 * Math.sin(t * f.f2 * TAU * 2.3 + f.ph * 2)) * w;
      const py = (f.by + f.ay * Math.cos(t * f.f2 * TAU + f.ph * 1.3) + f.ay * 0.5 * Math.sin(t * f.f1 * TAU * 1.7 + f.ph)) * h;
      const bl = Math.max(0, Math.sin(t * f.blink + f.ph * 3));
      const a = bl * bl * (3 - 2 * bl);
      if (a < 0.02) continue;
      const r = f.size * (7 + 5 * a) * u;
      ctx.globalAlpha = 0.85 * a * calm;
      ctx.drawImage(S.fly, px - r, py - r, r * 2, r * 2);
    }

    // ---- Éclats (paires/trios trouvés, victoire) ----
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.life += dt;
      if (b.life >= b.maxLife) { this.bursts.splice(i, 1); continue; }
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += 150 * u * dt;
      b.vx *= 1 - 0.9 * dt;
      const kf = 1 - b.life / b.maxLife;
      const r = b.r * (0.45 + 0.55 * kf);
      ctx.globalAlpha = kf * (this.reducedGlow ? 0.5 : 0.95);
      if (b.star) {
        ctx.drawImage(S.star, b.x - r * 1.5, b.y - r * 1.5, r * 3, r * 3);
        ctx.globalAlpha *= 0.6;
      }
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, r * 0.42, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}
