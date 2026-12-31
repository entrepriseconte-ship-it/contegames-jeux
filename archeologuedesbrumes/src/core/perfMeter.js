// L’Archéologue des Brumes — Mesure de fluidité (finition Fable 5.2)
// Ajoutez « ?fps=1 » à l'adresse du jeu pour afficher : images par seconde, rapport du chrono
// (temps du jeu ÷ temps réel, doit rester entre 0,98 et 1,02) et la définition réelle du plateau.
// « ?notch=1 » simule l'encoche d'un iPhone pour vérifier que rien ne passe dessous.

export class PerfMeter {
  constructor() {
    const q = (typeof location !== 'undefined' && location.search) || '';
    this.enabled = /[?&]fps=1\b/.test(q);
    this.canvasInfo = '';
    this.notes = [];
    this.box = null;
    this.reset('boot');
    if (typeof window !== 'undefined') {
      window.__ARCH_PERF__ = () => this.snapshot();
      if (/[?&]notch=1\b/.test(q)) {
        document.documentElement.classList.add('f52-notch');
        for (const cls of ['f52-notch-shape', 'f52-home-bar']) {
          const d = document.createElement('div');
          d.className = cls;
          document.body.appendChild(d);
        }
      }
      if (this.enabled) {
        this.box = document.createElement('div');
        this.box.className = 'f52-fps';
        this.box.textContent = 'FPS …';
        document.body.appendChild(this.box);
      }
    }
  }

  reset(view) {
    this.view = view;
    this.winFrames = 0;
    this.winStart = (typeof performance !== 'undefined') ? performance.now() : 0;
    this.samples = [];
    this.frames = 0;
    this.gameSec = 0;
    this.realSec = 0;
    this.maxDt = 0;
    this.workMs = 0;
    this.workN = 0;
  }

  /** Temps de calcul + dessin d'une image (millisecondes). */
  work(ms) {
    this.workMs += ms;
    this.workN += 1;
  }

  note(text) {
    this.notes.push(text);
    if (this.notes.length > 6) this.notes.shift();
  }

  /** À appeler à chaque image. Renvoie les images/s de la dernière demi-seconde, sinon null. */
  frame(now, rawDt, dt, chronoRunning) {
    this.frames += 1;
    this.winFrames += 1;
    if (rawDt > this.maxDt && this.frames > 3) this.maxDt = rawDt;
    if (chronoRunning) {
      this.gameSec += dt;
      this.realSec += rawDt;
    }
    const span = now - this.winStart;
    if (span < 500) return null;
    const fps = (this.winFrames * 1000) / span;
    this.samples.push(fps);
    if (this.samples.length > 600) this.samples.shift();
    this.winFrames = 0;
    this.winStart = now;
    if (this.box) {
      const s = this.snapshot();
      this.box.textContent =
        `FPS ${s.fps.toFixed(0)}  moy ${s.avg.toFixed(1)}  min ${s.min.toFixed(0)}\n` +
        `chrono ${s.ratio.toFixed(3)}  (${s.gameSec.toFixed(1)} s / ${s.realSec.toFixed(1)} s)\n` +
        `plateau ${s.canvas || '-'}  dpr ${s.dpr}  calcul ${s.workMs.toFixed(1)} ms${s.notes ? '  ' + s.notes : ''}`;
    }
    return fps;
  }

  snapshot() {
    const list = this.samples.length > 2 ? this.samples.slice(1) : this.samples; // 1re demi-seconde = chargement
    const avg = list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0;
    const min = list.length ? Math.min(...list) : 0;
    return {
      view: this.view,
      fps: this.samples.length ? this.samples[this.samples.length - 1] : 0,
      avg,
      min,
      samples: list.length,
      ratio: this.realSec > 0 ? this.gameSec / this.realSec : 1,
      gameSec: this.gameSec,
      realSec: this.realSec,
      frames: this.frames,
      maxDt: this.maxDt,
      workMs: this.workN ? this.workMs / this.workN : 0,
      canvas: this.canvasInfo,
      dpr: (typeof window !== 'undefined' && window.devicePixelRatio) || 1,
      notes: this.notes.join(', ')
    };
  }
}
