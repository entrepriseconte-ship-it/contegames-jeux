/**
 * Domino Club — Riviera 1962
 * Ultra-lightweight 60 FPS Ambient Riviera Overlay (pre-rendered golden fairy-light sprite,
 * gentle bay water glints & warm sunlit dust motes; 0 per-frame gradient allocations).
 */

export class AmbianceRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.mode = 'noon';
    this.ambientTag = 'sailboats';
    this.particles = [];
    this.w = 1;
    this.h = 1;
    this._glowSprite = this._buildGlowSprite();
    this.initParticles();
  }

  _buildGlowSprite() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const gctx = c.getContext('2d');
    const g = gctx.createRadialGradient(32, 32, 1, 32, 32, 31);
    g.addColorStop(0, 'rgba(255, 242, 184, 0.82)');
    g.addColorStop(0.45, 'rgba(255, 194, 92, 0.32)');
    g.addColorStop(1, 'rgba(255, 160, 60, 0)');
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, 64, 64);
    return c;
  }

  initParticles() {
    this.particles = [];
    for (let i = 0; i < 24; i++) {
      this.particles.push({
        x: Math.random(),
        y: Math.random(),
        vx: 0.004 + Math.random() * 0.01,
        vy: -0.003 - Math.random() * 0.008,
        r: 1.4 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.8,
      });
    }
  }

  setMood(mode = 'noon', ambientTag = 'sailboats') {
    this.mode = mode;
    this.ambientTag = ambientTag;
  }

  resize(w, h) {
    // Soft bokeh/dust overlay runs at 1x CSS resolution for constant 60 FPS even on 4K/Retina
    this.w = Math.max(1, Math.round(w));
    this.h = Math.max(1, Math.round(h));
    if (this.canvas.width !== this.w || this.canvas.height !== this.h) {
      this.canvas.width = this.w;
      this.canvas.height = this.h;
    }
  }

  render(timeSec) {
    const ctx = this.ctx;
    const w = this.w;
    const h = this.h;
    ctx.clearRect(0, 0, w, h);

    const isEvening = this.mode === 'sunset' || this.mode === 'twilight';

    // 1. Subtle sparkling sea glints across upper scenic band
    const seaBandY = h * 0.25;
    ctx.fillStyle = isEvening ? 'rgba(255, 206, 128, 0.26)' : 'rgba(255, 252, 230, 0.24)';
    for (let i = 0; i < 10; i++) {
      const gx = ((i * 0.095 + timeSec * 0.006 * (i % 2 === 0 ? 1 : -0.6)) % 1 + 1) % 1;
      const gy = seaBandY + Math.sin(i * 2.7) * (h * 0.035);
      const pulse = Math.pow(Math.max(0, Math.sin(timeSec * 2.2 + i * 1.7)), 2);
      if (pulse < 0.1) continue;
      ctx.globalAlpha = 0.25 + 0.75 * pulse;
      const rx = 7 + (i % 3) * 3;
      ctx.fillRect(gx * w - rx, gy - 1.2, rx * 2, 2.4);
    }

    // 2. Warm pergola string-light glow pulses (zero gradient allocations!)
    if (isEvening || this.ambientTag === 'garlands' || this.ambientTag === 'lanterns') {
      const count = 7;
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const lx = w * (0.1 + t * 0.8);
        const sag = Math.sin(t * Math.PI) * 26;
        const ly = 34 + sag;
        const pulse = 0.65 + 0.35 * Math.sin(timeSec * 2.4 + i * 1.1);
        const rad = 18 + pulse * 10;
        ctx.globalAlpha = 0.55 * pulse;
        ctx.drawImage(this._glowSprite, lx - rad, ly - rad, rad * 2, rad * 2);
      }
    }

    // 3. Floating warm sunlight dust motes
    ctx.fillStyle = isEvening ? '#ffdc84' : '#fff8d6';
    for (const p of this.particles) {
      const px = ((p.x + timeSec * p.vx) % 1) * w;
      const py = ((p.y + timeSec * p.vy + 10) % 1) * h;
      const tw = 0.2 + 0.45 * (0.5 + 0.5 * Math.sin(timeSec * p.speed + p.phase));
      ctx.globalAlpha = tw;
      ctx.fillRect(px - p.r, py - p.r, p.r * 2, p.r * 2);
    }
    ctx.globalAlpha = 1;
  }
}
