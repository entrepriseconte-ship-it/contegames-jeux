// Bille d'Évasion — Commandes Inclinaison Téléphone Posé à Plat + Calibrage + Secours Tactile/Clavier
// Règle essentielle : téléphone POSÉ OU TENU À PLAT (écran vers le haut, parallèle au sol).
// iOS 13+ : demande explicite DeviceOrientationEvent.requestPermission() sur geste utilisateur,
// bascule fluide automatique vers joystick tactile si refusé ou capteur absent, recalibrage auto sur rotation.

function angleDiffDeg(a, b) {
  let d = a - b;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

export class TiltControls {
  constructor(opts = {}) {
    this.sensitivity = opts.sensitivity ?? 1.0; // 0.5..1.8
    this.deadzoneDeg = opts.deadzoneDeg ?? 2.0; // 0.8..4.5 degrés
    this.touchMode = opts.touchMode ?? false;
    this.maxAngleDeg = 13.0;

    // État capteur brut & calibré
    this.hasSensorData = false;
    this.permissionState = 'unknown'; // 'unknown' | 'granted' | 'denied' | 'unsupported'
    this._listenerAttached = false;
    this._recenterNextSample = false;
    this.rawBeta = 0;
    this.rawGamma = 0;
    this.neutralBeta = 0;
    this.neutralGamma = 0;
    this.smoothX = 0;
    this.smoothY = 0;

    // État calibrage en cours
    this.calibrating = false;
    this._calSamples = [];
    this._calDoneCb = null;

    // Commandes clavier PC + pad tactile de secours
    this.keys = new Set();
    this.touchVec = { x: 0, y: 0, active: false };
    this.keyVec = { x: 0, y: 0 };

    // Sortie finale normalisée [-1, 1]
    this.x = 0;
    this.y = 0;

    this._onOrientation = this._onOrientation.bind(this);
    this._onScreenRotate = () => {
      // Lors d'une rotation Portrait <-> Paysage sur iPhone, réinitialise doucement le zéro neutre
      this._recenterNextSample = true;
      this.smoothX = 0;
      this.smoothY = 0;
    };
    this._onKeyDown = (e) => {
      const k = e.code || e.key;
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','KeyZ','KeyQ','w','a','s','d','z','q','W','A','S','D','Z','Q'].includes(k)) {
        this.keys.add(k);
      }
    };
    this._onKeyUp = (e) => {
      this.keys.delete(e.code);
      this.keys.delete(e.key);
    };

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('orientationchange', this._onScreenRotate);
    try { window.screen?.orientation?.addEventListener?.('change', this._onScreenRotate); } catch {}

    // Tente l'écoute passive immédiatement (Android & navigateurs sans popup permission iOS 13+)
    if (typeof window.DeviceOrientationEvent !== 'undefined') {
      if (typeof window.DeviceOrientationEvent.requestPermission !== 'function') {
        this._attachOrientationListener();
        this.permissionState = 'granted';
      }
    } else {
      this.permissionState = 'unsupported';
    }
  }

  _attachOrientationListener() {
    if (this._listenerAttached) return;
    window.addEventListener('deviceorientation', this._onOrientation, true);
    this._listenerAttached = true;
  }

  needsPermissionPrompt() {
    return (
      typeof window.DeviceOrientationEvent !== 'undefined' &&
      typeof window.DeviceOrientationEvent.requestPermission === 'function' &&
      this.permissionState !== 'granted'
    );
  }

  async requestPermissionIfNeeded() {
    if (typeof window.DeviceOrientationEvent === 'undefined') {
      this.permissionState = 'unsupported';
      return false;
    }
    if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
      if (this.permissionState === 'granted') {
        this._attachOrientationListener();
        return true;
      }
      try {
        const res = await window.DeviceOrientationEvent.requestPermission();
        if (res === 'granted') {
          this.permissionState = 'granted';
          this._attachOrientationListener();
          return true;
        }
        this.permissionState = 'denied';
        return false;
      } catch {
        this.permissionState = 'denied';
        return false;
      }
    }
    this._attachOrientationListener();
    this.permissionState = 'granted';
    return true;
  }

  _getOrientedTilt(beta, gamma) {
    // Gère proprement l'orientation écran iPhone/Android (portrait 0°, paysage 90°/-90°/270°, inversé 180°)
    const rawAngle = (typeof window.screen?.orientation?.angle === 'number')
      ? window.screen.orientation.angle
      : (typeof window.orientation === 'number' ? window.orientation : 0);
    const angle = ((rawAngle % 360) + 360) % 360;
    if (angle === 90) return { gx: beta, gy: -gamma };
    if (angle === 270) return { gx: -beta, gy: gamma };
    if (angle === 180) return { gx: -gamma, gy: -beta };
    // Portrait standard à plat : gamma = inclinaison gauche(-)/droite(+), beta = inclinaison avant(-)/arrière(+)
    return { gx: gamma, gy: beta };
  }

  _onOrientation(ev) {
    if (ev.beta == null || ev.gamma == null) return;
    if (!Number.isFinite(ev.beta) || !Number.isFinite(ev.gamma)) return;
    const { gx, gy } = this._getOrientedTilt(ev.beta, ev.gamma);
    this.rawGamma = gx;
    this.rawBeta = gy;
    this.hasSensorData = true;

    if (this._recenterNextSample && !this.calibrating) {
      this._recenterNextSample = false;
      this.neutralGamma = gx;
      this.neutralBeta = gy;
    }

    if (this.calibrating) {
      this._calSamples.push({ gx, gy });
      if (this._calSamples.length >= 16) {
        this._finishCalibration();
      }
    }
  }

  startCalibration(onComplete, timeoutMs = 850) {
    this.calibrating = true;
    this._recenterNextSample = false;
    this._calSamples = [];
    this._calDoneCb = onComplete;
    this.smoothX = 0;
    this.smoothY = 0;
    clearTimeout(this._calTimer);
    this._calTimer = setTimeout(() => {
      if (this.calibrating) this._finishCalibration();
    }, timeoutMs);
  }

  _finishCalibration() {
    clearTimeout(this._calTimer);
    this.calibrating = false;
    if (this._calSamples.length > 0) {
      const n = this._calSamples.length;
      this.neutralGamma = this._calSamples.reduce((a, b) => a + b.gx, 0) / n;
      this.neutralBeta = this._calSamples.reduce((a, b) => a + b.gy, 0) / n;
    } else {
      this.neutralGamma = this.rawGamma;
      this.neutralBeta = this.rawBeta;
    }
    const cb = this._calDoneCb;
    this._calDoneCb = null;
    cb?.({ neutralBeta: this.neutralBeta, neutralGamma: this.neutralGamma, hasSensor: this.hasSensorData });
  }

  setTouchVector(nx, ny, active) {
    const mag = Math.hypot(nx, ny);
    if (mag > 1) { nx /= mag; ny /= mag; }
    this.touchVec.x = nx;
    this.touchVec.y = ny;
    this.touchVec.active = active;
  }

  update(dt) {
    // 1) Clavier PC (flèches / ZQSD / WASD) avec rampe douce
    let kx = 0, ky = 0;
    if (this.keys.has('ArrowLeft') || this.keys.has('KeyA') || this.keys.has('KeyQ') || this.keys.has('a') || this.keys.has('q')) kx -= 1;
    if (this.keys.has('ArrowRight') || this.keys.has('KeyD') || this.keys.has('d')) kx += 1;
    if (this.keys.has('ArrowUp') || this.keys.has('KeyW') || this.keys.has('KeyZ') || this.keys.has('w') || this.keys.has('z')) ky -= 1;
    if (this.keys.has('ArrowDown') || this.keys.has('KeyS') || this.keys.has('s')) ky += 1;
    const km = Math.hypot(kx, ky);
    if (km > 1) { kx /= km; ky /= km; }
    const kLerp = Math.min(1, dt * 12);
    this.keyVec.x += (kx - this.keyVec.x) * kLerp;
    this.keyVec.y += (ky - this.keyVec.y) * kLerp;

    // 2) Capteur inclinaison à plat (si actif et hors mode tactile exclusif)
    let sx = 0, sy = 0;
    if (!this.touchMode && this.hasSensorData && !this.calibrating) {
      const dGamma = angleDiffDeg(this.rawGamma, this.neutralGamma);
      const dBeta = angleDiffDeg(this.rawBeta, this.neutralBeta);
      const dz = this.deadzoneDeg;
      const effMax = Math.max(5.5, this.maxAngleDeg / this.sensitivity);

      const applyCurve = (deg) => {
        const a = Math.abs(deg);
        if (a <= dz) return 0;
        const norm = Math.min(1, (a - dz) / effMax);
        // Courbe quadratique douce près du centre pour des micro-ajustements chirurgicaux sur iPhone
        return Math.sign(deg) * (0.38 * norm + 0.62 * norm * norm);
      };

      const tx = applyCurve(dGamma);
      const ty = applyCurve(dBeta);
      // Filtre passe-bas anti-tremblements réactif (60 FPS)
      const alpha = Math.min(1, dt * 15);
      this.smoothX += (tx - this.smoothX) * alpha;
      this.smoothY += (ty - this.smoothY) * alpha;
      sx = this.smoothX;
      sy = this.smoothY;
    }

    // 3) Combinaison propre : priorité tactile si doigt posé, sinon clavier si pressé, sinon capteur à plat
    if (this.touchVec.active) {
      const tScale = Math.min(1.25, 0.78 + 0.35 * this.sensitivity);
      this.x = this.touchVec.x * tScale;
      this.y = this.touchVec.y * tScale;
    } else if (Math.hypot(this.keyVec.x, this.keyVec.y) > 0.02) {
      const kScale = Math.min(1.25, 0.78 + 0.35 * this.sensitivity);
      this.x = this.keyVec.x * kScale;
      this.y = this.keyVec.y * kScale;
    } else {
      this.x = sx;
      this.y = sy;
    }

    // Clamp vecteur circulaire final
    const m = Math.hypot(this.x, this.y);
    if (m > 1.15) { this.x = (this.x / m) * 1.15; this.y = (this.y / m) * 1.15; }
    return { x: this.x, y: this.y };
  }

  destroy() {
    if (this._listenerAttached) {
      window.removeEventListener('deviceorientation', this._onOrientation, true);
      this._listenerAttached = false;
    }
    window.removeEventListener('orientationchange', this._onScreenRotate);
    try { window.screen?.orientation?.removeEventListener?.('change', this._onScreenRotate); } catch {}
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
  }
}
