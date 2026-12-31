// Les Corsaires de l'Archipel — Décors Vivants 60 FPS sur Accueil & Port
// Jamais d'image fixe ! Flammes/lanternes vacillantes avec halos dorés, poussières d'or, étincelles de canon,
// reflets d'eau scintillants dans le port & mouettes vivantes.

export class AmbientCanvasFX {
  constructor(canvas, mode = 'home') {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.mode = mode; // 'home' | 'harbor'
    this.time = 0;

    this.motes = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + (i % 4) * 0.75,
      vx: (Math.random() - 0.3) * 0.014,
      vy: -0.008 - Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2,
    }));

    this.sparks = Array.from({ length: 18 }, () => ({
      active: false,
      x: 0.75,
      y: 0.52,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
    }));

    this.gulls = Array.from({ length: 4 }, (_, i) => ({
      x: 0.60 + i * 0.11,
      y: 0.19 + (i % 3) * 0.035,
      speed: 0.014 + (i % 2) * 0.006,
      scale: 0.58 + (i % 3) * 0.18,
      phase: i * 1.4,
    }));
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const tw = Math.max(1, Math.round(w * dpr));
    const th = Math.max(1, Math.round(h * dpr));
    if (this.canvas.width !== tw || this.canvas.height !== th) {
      this.canvas.width = tw;
      this.canvas.height = th;
    }
  }

  _drawGlow(cx, cy, r, rCol, gCol, bCol, alpha) {
    const g = this.ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha})`);
    g.addColorStop(0.45, `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha * 0.42})`);
    g.addColorStop(1, `rgba(${rCol}, ${gCol}, ${bCol}, 0)`);
    this.ctx.fillStyle = g;
    this.ctx.beginPath();
    this.ctx.arc(cx, cy, r, 0, Math.PI * 2);
    this.ctx.fill();
  }

  _drawGull(x, y, s, flap) {
    const c = this.ctx;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.strokeStyle = 'rgba(255, 250, 240, 0.88)';
    c.lineWidth = 2.0;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-12, -2 + flap * 5);
    c.quadraticCurveTo(-6, -7 - flap * 3, 0, 0);
    c.quadraticCurveTo(6, -7 - flap * 3, 12, -2 + flap * 5);
    c.stroke();
    c.restore();
  }

  render(dt) {
    this.resize();
    this.time += dt;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, w, h);

    const isWide = w > h * 1.15;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    if (this.mode === 'home') {
      // Halos dorés chauds sur les lanternes (adaptés portrait 9:16 et PC 16:9 !)
      const f1 = 0.78 + 0.22 * Math.sin(this.time * 7.4) * Math.cos(this.time * 11.2);
      const f2 = 0.80 + 0.20 * Math.sin(this.time * 6.1 + 1.4);

      if (isWide) {
        this._drawGlow(w * 0.22, h * 0.85, w * 0.08, 255, 195, 78, 0.46 * f1); // Lanterne premier plan
        this._drawGlow(w * 0.225, h * 0.33, w * 0.055, 255, 185, 72, 0.42 * f2); // Lanterne mât
        this._drawGlow(w * 0.79, h * 0.52, w * 0.11, 255, 155, 55, 0.36 * f1); // Bouche canon droite
        this._drawGlow(w * 0.72, h * 0.35, w * 0.18, 255, 175, 82, 0.22); // Soleil tropical
      } else {
        this._drawGlow(w * 0.14, h * 0.83, w * 0.15, 255, 195, 78, 0.46 * f1); // Lanterne bas gauche
        this._drawGlow(w * 0.10, h * 0.34, w * 0.10, 255, 185, 72, 0.42 * f2); // Lanterne mât
        this._drawGlow(w * 0.88, h * 0.48, w * 0.16, 255, 155, 55, 0.34 * f1); // Canon droite
      }

      // Étincelles dorées du canon + poussières d'or
      for (const sp of this.sparks) {
        if (!sp.active && Math.random() < dt * 2.4) {
          sp.active = true;
          sp.x = isWide ? 0.79 : 0.90;
          sp.y = isWide ? 0.53 : 0.49;
          sp.vx = 0.08 + Math.random() * 0.12;
          sp.vy = (Math.random() - 0.65) * 0.08;
          sp.life = 0;
          sp.maxLife = 0.45 + Math.random() * 0.45;
        }
        if (sp.active) {
          sp.life += dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.vy += 0.12 * dt;
          if (sp.life >= sp.maxLife) sp.active = false;
          else {
            const a = 1 - sp.life / sp.maxLife;
            this._drawGlow(sp.x * w, sp.y * h, 4.5, 255, 210, 95, a * 0.85);
          }
        }
      }
    } else {
      // Port tropical vivant : lanterne marché + lanterne chantier naval + scintillements turquoise de l'eau !
      const f = 0.82 + 0.18 * Math.sin(this.time * 6.5);
      if (isWide) {
        this._drawGlow(w * 0.16, h * 0.25, w * 0.06, 255, 200, 92, 0.44 * f);
        this._drawGlow(w * 0.84, h * 0.46, w * 0.05, 255, 195, 86, 0.34 * f);
      } else {
        this._drawGlow(w * 0.12, h * 0.36, w * 0.11, 255, 200, 92, 0.44 * f);
      }

      // Reflets pailletés sur l'eau turquoise du bassin
      for (let i = 0; i < 16; i++) {
        const rx = w * (0.35 + ((i * 0.043 + Math.sin(this.time * 0.6 + i) * 0.015) % 0.52));
        const ry = h * (0.58 + (i % 5) * 0.045);
        const tw = Math.max(0, Math.sin(this.time * 3.1 + i * 1.7));
        if (tw > 0.2) {
          ctx.fillStyle = `rgba(215, 252, 255, ${tw * 0.38})`;
          ctx.fillRect(rx - 9 * tw, ry, 18 * tw, 2.2);
        }
      }
    }

    // Poussières d'or flottantes
    for (const m of this.motes) {
      m.x = (m.x + m.vx * dt + 1) % 1;
      m.y = (m.y + m.vy * dt + 1) % 1;
      const pulse = 0.45 + 0.55 * Math.sin(this.time * 2.4 + m.phase);
      this._drawGlow(m.x * w, m.y * h, m.r * 3.5, 255, 224, 130, 0.55 * pulse);
    }
    ctx.restore();

    // Mouettes en vol lointain (cantonnées dans le ciel droit en accueil pour ne jamais couper le visage)
    for (const g of this.gulls) {
      if (this.mode === 'home') {
        g.x = 0.58 + ((g.x - 0.58 + g.speed * dt + 0.42) % 0.42);
      } else {
        g.x = (g.x + g.speed * dt) % 1.12;
      }
      const gx = (this.mode === 'home' ? g.x : g.x - 0.06) * w;
      const gy = (g.y + Math.sin(this.time * 1.5 + g.phase) * 0.012) * h;
      const flap = Math.sin(this.time * 6.5 + g.phase);
      this._drawGull(gx, gy, g.scale * (w / 1000 + 0.45), flap);
    }
  }
}
