// Bille d'Évasion — Moteur Physique 3D Haute Précision (sous-pas fixe 240 Hz)
// - Roulement naturel, inertie contrôlable, friction réaliste, rebonds doux
// - Zéro traversée de mur, zéro blocage en coin, zéro flottement sur trou
// - Gravité cohérente sur ponts arqués, plateformes tournantes, barrières mobiles & interrupteurs
import * as THREE from '../vendor/three.module.js';

export const BALL_RADIUS = 0.215;
export const WALL_HALF_THICK = 0.085;

export class MarblePhysics {
  constructor(level, callbacks = {}) {
    this.level = level;
    this.cb = callbacks;
    this.reset(true);
  }

  reset(full = false) {
    const lvl = this.level;
    this.time = 0;
    this.state = 'playing'; // 'playing' | 'falling' | 'shocked' | 'won'
    this.fallTimer = 0;
    this.fallHole = null;
    this.shockTimer = 0;

    if (full) {
      this.spawn = { x: lvl.start.c + 0.5, y: lvl.start.r + 0.5 };
      this.activatedCheckpoints = new Set();
      this.activatedSwitches = new Set();
    }

    this.x = this.spawn.x;
    this.y = this.spawn.y;
    this.z = BALL_RADIUS; // hauteur 3D (z = verticale en logique physique)
    this.vx = 0;
    this.vy = 0;
    this.vz = 0;
    this.speed = 0;
    this.quat = new THREE.Quaternion();
    this.lastHitSfx = 0;

    // État dynamique des mécanismes
    this.sliderStates = (lvl.sliders || []).map(s => ({ ...s, offset: 0, posX: s.c + 0.5, posY: s.r + 0.5 }));
    this.turntableStates = (lvl.turntables || []).map(t => ({ ...t, angle: 0 }));
    this.drawbridgeStates = (lvl.drawbridges || []).map(d => ({ ...d, openAmount: d.startsOpen ? 1 : 0 }));
    this.tiltBridgeStates = (lvl.tiltBridges || []).map(tb => ({ ...tb, openRatio: 0, warning: false }));

    // Pré-construit tous les segments AABB statiques des murs du plateau pour collisions ultra-rapides
    this.staticWalls = this._buildStaticWallBoxes();
  }

  respawnAtCheckpoint() {
    this.state = 'playing';
    this.fallTimer = 0;
    this.fallHole = null;
    this.x = this.spawn.x;
    this.y = this.spawn.y;
    this.z = BALL_RADIUS + 0.25; // léger drop d'apparition propre
    this.vx = 0;
    this.vy = 0;
    this.vz = 0;
  }

  _buildStaticWallBoxes() {
    const { cols, rows, walls } = this.level;
    const boxes = [];
    const T = WALL_HALF_THICK;
    const eSet = new Set((this.level.electricWalls || []).map(ew => `${ew.type}:${ew.c},${ew.r}`));
    // Bordure extérieure solide (imperméable)
    boxes.push({ minX: -0.5, maxX: cols + 0.5, minY: -0.5, maxY: T, electric: false });
    boxes.push({ minX: -0.5, maxX: cols + 0.5, minY: rows - T, maxY: rows + 0.5, electric: false });
    boxes.push({ minX: -0.5, maxX: T, minY: -0.5, maxY: rows + 0.5, electric: false });
    boxes.push({ minX: cols - T, maxX: cols + 0.5, minY: -0.5, maxY: rows + 0.5, electric: false });

    // Murs horizontaux intérieurs
    for (let r = 1; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (walls.hWalls[r][c]) {
          boxes.push({ minX: c - T, maxX: c + 1 + T, minY: r - T, maxY: r + T, electric: eSet.has(`h:${c},${r}`) });
        }
      }
    }
    // Murs verticaux intérieurs
    for (let r = 0; r < rows; r++) {
      for (let c = 1; c < cols; c++) {
        if (walls.vWalls[r][c]) {
          boxes.push({ minX: c - T, maxX: c + T, minY: r - T, maxY: r + 1 + T, electric: eSet.has(`v:${c},${r}`) });
        }
      }
    }
    return boxes;
  }

  // Résout la collision cercle (x, y, R) contre un rectangle AABB avec rebond amorti
  _collideAABB(box, restitution = 0.28, pushVx = 0, pushVy = 0) {
    const cx = Math.max(box.minX, Math.min(this.x, box.maxX));
    const cy = Math.max(box.minY, Math.min(this.y, box.maxY));
    const dx = this.x - cx;
    const dy = this.y - cy;
    const distSq = dx * dx + dy * dy;
    if (distSq >= BALL_RADIUS * BALL_RADIUS) return false;

    let nx = 0, ny = 0, pen = 0;
    if (distSq > 1e-8) {
      const dist = Math.sqrt(distSq);
      nx = dx / dist;
      ny = dy / dist;
      pen = BALL_RADIUS - dist;
    } else {
      // Centre à l'intérieur (sécurité anti-tunneling) : expulse vers la face la plus proche
      const left = Math.abs(this.x - box.minX);
      const right = Math.abs(box.maxX - this.x);
      const top = Math.abs(this.y - box.minY);
      const bottom = Math.abs(box.maxY - this.y);
      const m = Math.min(left, right, top, bottom);
      if (m === left) { nx = -1; pen = left + BALL_RADIUS; }
      else if (m === right) { nx = 1; pen = right + BALL_RADIUS; }
      else if (m === top) { ny = -1; pen = top + BALL_RADIUS; }
      else { ny = 1; pen = bottom + BALL_RADIUS; }
    }

    this.x += nx * pen;
    this.y += ny * pen;

    const rvx = this.vx - pushVx;
    const rvy = this.vy - pushVy;
    const vn = rvx * nx + rvy * ny;
    if (vn < 0) {
      const imp = -(1 + restitution) * vn;
      this.vx += nx * imp;
      this.vy += ny * imp;
      // Petit bruit de choc bois/or proportionnel à l'impact
      if (Math.abs(vn) > 0.75 && this.time - this.lastHitSfx > 0.085) {
        this.lastHitSfx = this.time;
        this.cb.onWallHit?.(Math.min(1, Math.abs(vn) / 4.5));
      }
    }
    return true;
  }

  // Calcule l'élévation 3D du plateau (pont arqué lisse) et sa pente locale (gravité réaliste!)
  _getBridgeHeightAndSlope(x, y) {
    let h = 0, gx = 0, gy = 0;
    for (const b of this.level.bridges) {
      const bx = b.c + 0.5, by = b.r + 0.5;
      const dx = x - bx, dy = y - by;
      if (Math.abs(dx) < 0.46 && Math.abs(dy) < 0.46) {
        const u = b.dir === 'h' ? dx / 0.46 : dy / 0.46; // -1..1
        const arch = Math.cos(u * Math.PI * 0.5);
        const curH = Math.max(0, arch * 0.24);
        if (curH > h) {
          h = curH;
          const dArch = -Math.sin(u * Math.PI * 0.5) * (Math.PI * 0.5) * 0.24 / 0.46;
          if (b.dir === 'h') gx = dArch; else gy = dArch;
        }
      }
    }
    return { h, gx, gy };
  }

  step(dt, tiltX, tiltY) {
    const clampedDt = Math.min(0.05, Math.max(0, dt));
    const subSteps = Math.max(1, Math.ceil(clampedDt * 240));
    const h = clampedDt / subSteps;

    for (let s = 0; s < subSteps; s++) {
      this._subStep(h, tiltX, tiltY);
      if (this.state !== 'playing') {
        if (this.state === 'falling') {
          this.fallTimer += h;
          this.vz -= 18 * h;
          this.z += this.vz * h;
          if (this.fallHole) {
            this.x += (this.fallHole.x - this.x) * Math.min(1, 14 * h);
            this.y += (this.fallHole.y - this.y) * Math.min(1, 14 * h);
          }
          if (this.fallTimer >= 0.55) {
            this.cb.onFallComplete?.();
            break;
          }
        } else if (this.state === 'shocked') {
          this.shockTimer += h;
          this.vx *= 0.85;
          this.vy *= 0.85;
          if (this.shockTimer >= 0.46) {
            this.cb.onElectricHit?.();
            break;
          }
        }
        break;
      }
    }
  }

  _subStep(dt, tiltX, tiltY) {
    this.time += dt;
    const lvl = this.level;

    // 1) Anime les mécanismes mobiles (barrières coulissantes, plateformes tournantes, ponts-levis)
    for (const sl of this.sliderStates) {
      const prevOff = sl.offset;
      // Mouvement sinusoïdal doux avec micro-pauses aux extrémités (juste & lisible !)
      const raw = Math.sin(this.time * sl.speed + sl.phase);
      const shaped = Math.sign(raw) * Math.pow(Math.abs(raw), 0.78);
      sl.offset = shaped * (sl.span * 0.44);
      sl.vel = (sl.offset - prevOff) / Math.max(1e-5, dt);
      sl.posX = sl.c + 0.5 + (sl.axis === 'h' ? sl.offset : 0);
      sl.posY = sl.r + 0.5 + (sl.axis === 'v' ? sl.offset : 0);
    }
    for (const tt of this.turntableStates) {
      tt.angle += tt.speed * dt;
    }
    for (const db of this.drawbridgeStates) {
      const want = (db.startsOpen || this.activatedSwitches.has(db.id)) ? 1 : 0;
      db.openAmount += (want - db.openAmount) * Math.min(1, 5.5 * dt);
    }
    // Ponts basculants périodiques (0..0.54 plat sûr | 0.54..0.66 alerte | 0.66..0.94 basculé ouvert | 0.94..1.0 refermeture)
    for (const tb of this.tiltBridgeStates) {
      const per = tb.period || 4.6;
      const cyc = ((this.time + (tb.phase || 0)) % per) / per;
      let wantOpen = 0;
      tb.warning = false;
      if (cyc >= 0.54 && cyc < 0.66) {
        tb.warning = true;
        wantOpen = 0.04;
      } else if (cyc >= 0.66 && cyc < 0.94) {
        wantOpen = 1.0;
      }
      tb.openRatio += (wantOpen - tb.openRatio) * Math.min(1, 9.5 * dt);
    }

    // 2) Zones de surface (vitesse / frein velours)
    let friction = 2.65;
    let accelScale = 1.0;
    const curC = Math.floor(this.x), curR = Math.floor(this.y);
    for (const z of lvl.zones) {
      if (z.c === curC && z.r === curR) {
        if (z.type === 'boost') { friction = 1.35; accelScale = 1.42; }
        else if (z.type === 'slow') { friction = 5.4; accelScale = 0.72; }
      }
    }

    // 3) Gravité d'inclinaison du plateau + gravité sur pont arqué + léger tangage marin Monde 3
    const { h: bridgeH, gx: bridgeGx, gy: bridgeGy } = this._getBridgeHeightAndSlope(this.x, this.y);
    const GRAVITY = 12.2;
    let ax = tiltX * GRAVITY * accelScale - bridgeGx * 5.2;
    let ay = tiltY * GRAVITY * accelScale - bridgeGy * 5.2;

    if (lvl.worldId === 3 && !this.cb.reduceMotion) {
      // Très léger roulis marin naturel dans le Monde Navire (n'empêche jamais le contrôle)
      ax += Math.sin(this.time * 0.9) * 0.22;
    }

    // Effet doux d'entraînement sur plateforme tournante
    for (const tt of this.turntableStates) {
      const tx = tt.c + 0.5, ty = tt.r + 0.5;
      const dx = this.x - tx, dy = this.y - ty;
      const d = Math.hypot(dx, dy);
      if (d < tt.radius && d > 0.02) {
        // Entraînement tangentiel doux + légère force centripète de maintien
        const tangX = -dy * tt.speed * 0.52;
        const tangY = dx * tt.speed * 0.52;
        ax += (tangX - this.vx * 0.35) * 1.4;
        ay += (tangY - this.vy * 0.35) * 1.4;
      }
    }

    // Léger chanfrein de bord de trou (uniquement quand la bille mord le bord du trou)
    for (const hole of lvl.holes) {
      const dx = hole.x - this.x;
      const dy = hole.y - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist < hole.r * 1.18 && dist > 1e-4) {
        const edgeRatio = 1 - dist / (hole.r * 1.18);
        ax += (dx / dist) * edgeRatio * 6.4;
        ay += (dy / dist) * edgeRatio * 6.4;
      }
    }

    // Intégration semi-implicite d'Euler avec amortissement exponentiel propre
    this.vx += ax * dt;
    this.vy += ay * dt;
    const damp = Math.exp(-friction * dt);
    this.vx *= damp;
    this.vy *= damp;

    // Plafond vitesse maîtrisable (jamais de bille folle incontrôlable)
    const maxSpeed = 4.65;
    const spd = Math.hypot(this.vx, this.vy);
    if (spd > maxSpeed) {
      this.vx = (this.vx / spd) * maxSpeed;
      this.vy = (this.vy / spd) * maxSpeed;
    }
    if (spd < 0.012 && Math.hypot(tiltX, tiltY) < 0.01) {
      this.vx = 0; this.vy = 0;
    }

    const oldX = this.x, oldY = this.y;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // 4) Collisions solides (murs statiques + murs électriques + ponts-levis fermés + barrières coulissantes)
    let hitElectric = false;
    for (let iter = 0; iter < 2; iter++) {
      for (const box of this.staticWalls) {
        const hit = this._collideAABB(box, 0.28);
        if (hit && box.electric) hitElectric = true;
      }
      if (hitElectric) break;
      // Pont-levis / porte verrouillée tant que l'interrupteur n'a pas été enclenché
      for (const db of this.drawbridgeStates) {
        if (db.openAmount < 0.72) {
          const cx = db.c + 0.5, cy = db.r + 0.5;
          const halfW = db.dir === 'h' ? 0.14 : 0.44;
          const halfH = db.dir === 'v' ? 0.14 : 0.44;
          this._collideAABB({ minX: cx - halfW, maxX: cx + halfW, minY: cy - halfH, maxY: cy + halfH }, 0.30);
        }
      }
      // Barrières coulissantes sur tiges d'acier (boîte compacte pour toujours laisser un créneau franc!)
      for (const sl of this.sliderStates) {
        const hw = sl.axis === 'h' ? 0.22 : 0.12;
        const hh = sl.axis === 'v' ? 0.22 : 0.12;
        const pvx = sl.axis === 'h' ? sl.vel * 0.35 : 0;
        const pvy = sl.axis === 'v' ? sl.vel * 0.35 : 0;
        this._collideAABB(
          { minX: sl.posX - hw, maxX: sl.posX + hw, minY: sl.posY - hh, maxY: sl.posY + hh },
          0.32, pvx, pvy
        );
      }
    }

    if (hitElectric) {
      this.state = 'shocked';
      this.shockTimer = 0;
      this.vx = 0;
      this.vy = 0;
      this.cb.onElectricStart?.();
      return;
    }

    // Clamp absolu de sécurité dans le plateau (impossible de sortir !)
    const margin = WALL_HALF_THICK + BALL_RADIUS;
    this.x = Math.max(margin, Math.min(lvl.cols - margin, this.x));
    this.y = Math.max(margin, Math.min(lvl.rows - margin, this.y));

    // Élévation 3D lissée sur pont + micro-drop au respawn
    const targetZ = BALL_RADIUS + bridgeH;
    if (this.z > targetZ + 0.005) {
      this.vz -= 24 * dt;
      this.z = Math.max(targetZ, this.z + this.vz * dt);
      if (this.z === targetZ) this.vz = 0;
    } else {
      this.z = targetZ;
    }

    // Rotation réaliste de la sphère 3D (roulement sans glissement)
    const moveX = this.x - oldX;
    const moveY = this.y - oldY;
    const moveDist = Math.hypot(moveX, moveY);
    this.speed = moveDist / Math.max(1e-5, dt);
    if (moveDist > 1e-6) {
      // En Three.js : X = droite (+x), Y = haut (+z), Z = bas (+y)
      const axis = new THREE.Vector3(moveY / moveDist, 0, -moveX / moveDist).normalize();
      const dq = new THREE.Quaternion().setFromAxisAngle(axis, moveDist / BALL_RADIUS);
      this.quat.premultiply(dq);
    }

    // 5) Détection des interrupteurs mécaniques
    for (const sw of lvl.switches) {
      if (this.activatedSwitches.has(sw.target)) continue;
      if (Math.hypot(this.x - (sw.c + 0.5), this.y - (sw.r + 0.5)) < 0.34) {
        this.activatedSwitches.add(sw.target);
        this.cb.onSwitch?.(sw);
      }
    }

    // 6) Détection des points de contrôle
    for (let i = 0; i < lvl.checkpoints.length; i++) {
      const cp = lvl.checkpoints[i];
      if (this.activatedCheckpoints.has(i)) continue;
      if (Math.hypot(this.x - (cp.c + 0.5), this.y - (cp.r + 0.5)) < 0.35) {
        this.activatedCheckpoints.add(i);
        this.spawn = { x: cp.c + 0.5, y: cp.r + 0.5 };
        this.cb.onCheckpoint?.(i, cp);
      }
    }

    // 7) Détection de chute dans un trou noir (seulement si la bille bascule vraiment dedans !)
    for (const hole of lvl.holes) {
      const d = Math.hypot(this.x - hole.x, this.y - hole.y);
      if (d < hole.r * 0.78) {
        this.state = 'falling';
        this.fallTimer = 0;
        this.fallHole = hole;
        this.vz = -1.2;
        this.cb.onFallStart?.(hole);
        return;
      }
    }

    // 7b) Chute dans le gouffre d'un pont basculant quand le tablier est relevé !
    for (const tb of this.tiltBridgeStates) {
      if (tb.openRatio > 0.45) {
        const tx = tb.c + 0.5, ty = tb.r + 0.5;
        const d = Math.hypot(this.x - tx, this.y - ty);
        if (d < 0.34) {
          this.state = 'falling';
          this.fallTimer = 0;
          this.fallHole = { x: tx, y: ty, r: 0.36 };
          this.vz = -1.4;
          this.cb.onFallStart?.(this.fallHole);
          return;
        }
      }
    }

    // 8) Détection de la sortie lumineuse dorée !
    const ex = lvl.exit.c + 0.5, ey = lvl.exit.r + 0.5;
    if (Math.hypot(this.x - ex, this.y - ey) < 0.34) {
      this.state = 'won';
      this.vx = 0; this.vy = 0;
      this.cb.onWin?.();
    }
  }
}
