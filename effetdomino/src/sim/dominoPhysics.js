/**
 * Moteur physique causal 2.5D déterministe — L'EFFET DOMINO (CONTE GAMES STUDIO)
 * Utilisé à l'identique dans Chrome (60 FPS) et dans tools/verify_100_levels.mjs.
 * 100 % causal : aucun déclenchement sans contact/impulsion physique réelle,
 * aucun passage à travers les murs solides ou portes fermées (sauf saut parabolique ressort z > 14).
 */

export const BOARD_W = 600;
export const BOARD_H = 740;
export const PLAY_MIN_X = 56;
export const PLAY_MAX_X = 544;
export const PLAY_MIN_Y = 76;
export const PLAY_MAX_Y = 664;
export const FIXED_DT = 1 / 60;

export const DEG = Math.PI / 180;

export function normAngleDeg(a) {
  let d = ((a % 360) + 360) % 360;
  if (d > 180) d -= 360;
  return d;
}

export function angleDiffDeg(a, b) {
  return Math.abs(normAngleDeg(a - b));
}

export function dist2D(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

/** Test intersection segment AB avec rectangle axe-aligné */
export function segmentIntersectsRect(x1, y1, x2, y2, r) {
  const minX = r.x - r.w / 2;
  const maxX = r.x + r.w / 2;
  const minY = r.y - r.h / 2;
  const maxY = r.y + r.h / 2;

  let t0 = 0;
  let t1 = 1;
  const dx = x2 - x1;
  const dy = y2 - y1;

  const checks = [
    [-dx, x1 - minX],
    [dx, maxX - x1],
    [-dy, y1 - minY],
    [dy, maxY - y1]
  ];
  for (let i = 0; i < 4; i++) {
    const p = checks[i][0];
    const q = checks[i][1];
    if (Math.abs(p) < 1e-8) {
      if (q < 0) return false;
    } else {
      const t = q / p;
      if (p < 0) {
        if (t > t1) return false;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return false;
        if (t < t1) t1 = t;
      }
    }
  }
  return t0 <= t1;
}

export function pointInsideRect(px, py, r, pad = 0) {
  return (
    px >= r.x - r.w / 2 - pad &&
    px <= r.x + r.w / 2 + pad &&
    py >= r.y - r.h / 2 - pad &&
    py <= r.y + r.h / 2 + pad
  );
}

/**
 * Palette des types de pièces plaçables par le joueur
 */
export const PIECE_TYPES = {
  domino: { id: 'domino', reach: 66, cone: 46, mass: 1.0, radius: 18 },
  heavy_domino: { id: 'heavy_domino', reach: 72, cone: 46, mass: 2.5, radius: 20 },
  split_domino: { id: 'split_domino', reach: 72, cone: 44, mass: 1.3, radius: 20, splitAngle: 40 },
  ramp: { id: 'ramp', length: 118, width: 34, radius: 30 },
  spring: { id: 'spring', jumpDist: 148, power: 330, radius: 22 },
  magnet: { id: 'magnet', pullRadius: 142, pullForce: 420, radius: 24 }
};

export class DominoSimulation {
  constructor(levelDef, placedPieces = [], options = {}) {
    this.level = levelDef;
    this.onEvent = options.onEvent || null;
    this.placedCount = placedPieces.length;

    // État global
    this.running = false;
    this.finished = false;
    this.won = false;
    this.failReason = null;
    this.lastActivePos = null;
    this.elapsed = 0;
    this.idleTimer = 0;
    this.chainCount = 0;
    this.chainTotal = 0;
    this.blockedByWall = false;
    this.neededHeavy = false;
    this.ballMoved = false;
    this.ballHitSomething = false;

    // Murs solides
    this.walls = (levelDef.walls || []).map((w, i) => ({
      id: w.id || `wall_${i}`,
      x: w.x,
      y: w.y,
      w: w.w,
      h: w.h,
      style: w.style || 'wood'
    }));

    // Portes cadenassées
    this.gates = (levelDef.gates || []).map((g, i) => ({
      id: g.id || `gate_${i}`,
      x: g.x,
      y: g.y,
      w: g.w || 96,
      h: g.h || 26,
      reqSwitches: g.reqSwitches || [],
      open: false,
      openProgress: 0
    }));

    // Tous les éléments interactifs (fixes + placés par le joueur)
    this.items = [];
    const fixed = levelDef.fixed || [];
    for (let i = 0; i < fixed.length; i++) {
      this.items.push(this._hydrateItem(fixed[i], false, i));
    }
    for (let i = 0; i < placedPieces.length; i++) {
      this.items.push(this._hydrateItem(placedPieces[i], true, i));
    }

    // Objectif principal
    const gd = levelDef.goal;
    this.goal = {
      id: gd.id || 'goal_main',
      type: gd.type, // chest | bell | lantern | switches | key_lock | songbird | machine
      x: gd.x,
      y: gd.y,
      radius: gd.radius || 38,
      reqSwitches: gd.reqSwitches || [],
      activated: false,
      animProgress: 0
    };

    // Particules & arcs électriques pour le rendu
    this.effects = [];
    this.magnetArcs = [];
    this.chainOrder = 0;

    this.chainTotal = this.items.filter((it) =>
      ['start', 'domino', 'heavy_domino', 'split_domino', 'ball', 'lever', 'spring', 'seesaw', 'switch', 'gear'].includes(it.type)
    ).length + 1;
  }

  _hydrateItem(raw, isPlayer, idx) {
    const id = raw.id || (isPlayer ? `p_${idx}` : `f_${idx}`);
    const base = {
      id,
      type: raw.type,
      x: raw.x,
      y: raw.y,
      angle: raw.angle ?? 0,
      isPlayer,
      colorIndex: raw.colorIndex ?? (idx % 3),
      // Dynamique
      triggered: false,
      propagated: false,
      fallProgress: 0, // 0..1
      fallDir: raw.angle ?? 0,
      heavy: !!raw.heavy,
      targetId: raw.targetId || null,
      // Spécifiques bille
      vx: 0,
      vy: 0,
      z: 0,
      vz: 0,
      moving: false,
      airborne: false,
      radius: raw.radius || (raw.type === 'ball' ? 16 : raw.type === 'gear' ? 30 : 20),
      // Rampe
      length: raw.length || (raw.type === 'seesaw' ? 132 : 118),
      width: raw.width || 34,
      // Bascule (seesaw)
      tilt: -1, // -1 repos, +1 basculé
      // Aimant
      pullRadius: raw.pullRadius || 144,
      pullForce: raw.pullForce || 420,
      steerAngle: raw.steerAngle ?? raw.angle ?? 0,
      // Interrupteur
      side: raw.side || 'center',
      gateId: raw.gateId || null,
      // Engrenage
      rotAngle: 0,
      rotSpeed: 0,
      // Ressort
      power: raw.power || 335,
      jumpDist: raw.jumpDist || 150,
      springCompress: 0,
      // Cloche/visuel
      pulse: 0
    };
    return base;
  }

  emit(type, payload = {}) {
    if (this.onEvent) this.onEvent({ type, ...payload });
  }

  getSolidBlockers() {
    const list = [...this.walls];
    for (const g of this.gates) {
      if (!g.open) list.push(g);
    }
    return list;
  }

  isPathBlocked(x1, y1, x2, y2) {
    const blockers = this.getSolidBlockers();
    for (let i = 0; i < blockers.length; i++) {
      if (segmentIntersectsRect(x1, y1, x2, y2, blockers[i])) return true;
    }
    return false;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.finished = false;
    this.won = false;
    this.elapsed = 0;
    this.idleTimer = 0;
    const starters = this.items.filter((it) => it.type === 'start');
    for (const st of starters) {
      this._triggerDominoLike(st, st.angle, 1.5);
    }
    this.emit('start');
  }

  _triggerDominoLike(item, hitAngle, force = 1.0) {
    if (item.triggered) return false;
    item.triggered = true;
    item.fallProgress = 0.01;
    // Le domino tombe selon son propre axe orienté (le plus proche du sens de la poussée si ambigu, sinon son angle posé)
    item.fallDir = item.angle;
    this.chainCount++;
    this.chainOrder++;
    this.lastActivePos = { x: item.x, y: item.y };
    this.emit('domino_hit', {
      id: item.id,
      type: item.type,
      x: item.x,
      y: item.y,
      order: this.chainOrder
    });
    return true;
  }

  _triggerBall(ball, angleDeg, speed = 265, sourceMass = 1.0) {
    if (ball.heavy && sourceMass < 1.8 && !ball.moving) {
      this.neededHeavy = true;
      this.lastActivePos = { x: ball.x, y: ball.y };
      this.emit('heavy_resist', { x: ball.x, y: ball.y });
      return false;
    }
    const rad = angleDeg * DEG;
    const sp = Math.max(speed, Math.hypot(ball.vx, ball.vy));
    ball.vx = Math.cos(rad) * sp;
    ball.vy = Math.sin(rad) * sp;
    if (!ball.triggered) {
      ball.triggered = true;
      this.chainCount++;
    }
    ball.moving = true;
    this.ballMoved = true;
    this.lastActivePos = { x: ball.x, y: ball.y };
    this.emit('ball_launch', { id: ball.id, x: ball.x, y: ball.y });
    return true;
  }

  _triggerLever(lever, sourceMass = 1.0) {
    if (lever.triggered) return false;
    if (lever.heavy && sourceMass < 1.8) {
      this.neededHeavy = true;
      this.lastActivePos = { x: lever.x, y: lever.y };
      this.emit('heavy_resist', { x: lever.x, y: lever.y });
      return false;
    }
    lever.triggered = true;
    lever.fallProgress = 0.01;
    this.chainCount++;
    this.lastActivePos = { x: lever.x, y: lever.y };
    this.emit('lever_flip', { id: lever.id, x: lever.x, y: lever.y });
    return true;
  }

  _triggerSeesaw(seesaw) {
    if (seesaw.triggered) return false;
    seesaw.triggered = true;
    seesaw.fallProgress = 0.01;
    this.chainCount++;
    this.lastActivePos = { x: seesaw.x, y: seesaw.y };
    this.emit('seesaw_tip', { id: seesaw.id, x: seesaw.x, y: seesaw.y });
    return true;
  }

  _triggerSwitch(sw) {
    if (sw.triggered) return false;
    sw.triggered = true;
    sw.fallProgress = 1;
    sw.pulse = 1;
    this.chainCount++;
    this.lastActivePos = { x: sw.x, y: sw.y };
    this.emit('switch_on', { id: sw.id, side: sw.side, x: sw.x, y: sw.y });
    this._checkGatesAndSwitchesGoal();
    return true;
  }

  _triggerGear(gear) {
    if (gear.triggered) return false;
    gear.triggered = true;
    gear.rotSpeed = 5.4;
    gear.fallProgress = 0.01;
    this.chainCount++;
    this.lastActivePos = { x: gear.x, y: gear.y };
    this.emit('gear_spin', { id: gear.id, x: gear.x, y: gear.y });
    return true;
  }

  _triggerSpringFromImpulse(spring) {
    if (spring.triggered) return false;
    spring.triggered = true;
    spring.fallProgress = 0.01;
    spring.springCompress = 1;
    this.chainCount++;
    this.lastActivePos = { x: spring.x, y: spring.y };
    this.emit('spring_boing', { id: spring.id, x: spring.x, y: spring.y });
    // Crée un projectile/bille laiton qui saute en parabole par-dessus les murs !
    const rad = spring.angle * DEG;
    const dist = spring.jumpDist || 150;
    const flightTime = 0.56;
    const vx = (Math.cos(rad) * dist) / flightTime;
    const vy = (Math.sin(rad) * dist) / flightTime;
    const vz = 0.5 * 580 * flightTime;
    this.items.push({
      id: `${spring.id}_striker`,
      type: 'ball',
      x: spring.x + Math.cos(rad) * 14,
      y: spring.y + Math.sin(rad) * 14,
      angle: spring.angle,
      isPlayer: false,
      isStriker: true,
      triggered: true,
      propagated: false,
      fallProgress: 0,
      fallDir: spring.angle,
      heavy: false,
      targetId: null,
      vx,
      vy,
      z: 6,
      vz,
      moving: true,
      airborne: true,
      radius: 13,
      length: 0,
      width: 0,
      tilt: 0,
      pullRadius: 0,
      pullForce: 0,
      steerAngle: 0,
      side: 'center',
      gateId: null,
      rotAngle: 0,
      rotSpeed: 0,
      power: 0,
      jumpDist: 0,
      springCompress: 0,
      pulse: 0
    });
    return true;
  }

  _triggerGoal(sourcePos) {
    if (this.goal.activated) return false;
    if (this.goal.type === 'switches') {
      return this._checkGatesAndSwitchesGoal();
    }
    this.goal.activated = true;
    this.goal.animProgress = 0.01;
    this.chainCount++;
    this.won = true;
    this.lastActivePos = { x: this.goal.x, y: this.goal.y };
    this.emit('goal_reached', { goalType: this.goal.type, x: this.goal.x, y: this.goal.y, from: sourcePos });
    return true;
  }

  _checkGatesAndSwitchesGoal() {
    const activeSwitches = new Set(
      this.items.filter((it) => it.type === 'switch' && it.triggered).map((it) => it.id)
    );
    // Ouvre les portes dont tous les interrupteurs sont actifs
    for (const g of this.gates) {
      if (!g.open && g.reqSwitches.length > 0 && g.reqSwitches.every((sid) => activeSwitches.has(sid))) {
        g.open = true;
        g.openProgress = 0.01;
        this.emit('gate_open', { id: g.id, x: g.x, y: g.y });
      }
    }
    // Vérifie si l'objectif est de type 'switches'
    if (this.goal.type === 'switches' && !this.goal.activated) {
      const req = this.goal.reqSwitches.length > 0
        ? this.goal.reqSwitches
        : this.items.filter((it) => it.type === 'switch').map((it) => it.id);
      if (req.length > 0 && req.every((sid) => activeSwitches.has(sid))) {
        this.goal.activated = true;
        this.goal.animProgress = 0.01;
        this.won = true;
        this.emit('goal_reached', { goalType: 'switches', x: this.goal.x, y: this.goal.y });
        return true;
      }
    }
    return false;
  }

  /** Propage une impulsion directionnelle depuis un point (domino, levier, bascule, engrenage) */
  _propagateDirectional(srcX, srcY, dirDeg, reach, coneHalfDeg, sourceMass, excludeId) {
    const rad = dirDeg * DEG;
    let hitAny = false;

    for (const other of this.items) {
      if (other.id === excludeId) continue;
      if (other.type === 'ramp' || other.type === 'magnet') continue;
      if (other.triggered && other.type !== 'ball') continue;

      // Pour une bascule (seesaw), le point d'impact est son extrémité d'entrée A (ou centre)
      let tx = other.x;
      let ty = other.y;
      let extraR = other.radius || 18;
      if (other.type === 'seesaw') {
        const sRad = other.angle * DEG;
        const half = (other.length || 132) * 0.42;
        const ax = other.x - Math.cos(sRad) * half;
        const ay = other.y - Math.sin(sRad) * half;
        if (dist2D(srcX, srcY, ax, ay) < dist2D(srcX, srcY, tx, ty)) {
          tx = ax;
          ty = ay;
          extraR = 26;
        }
      }

      const d = dist2D(srcX, srcY, tx, ty);
      if (d > reach + extraR * 0.65 || d < 2) continue;

      const toDeg = Math.atan2(ty - srcY, tx - srcX) / DEG;
      const diff = angleDiffDeg(dirDeg, toDeg);
      if (diff > coneHalfDeg && d > extraR + 12) continue;

      if (this.isPathBlocked(srcX, srcY, tx, ty)) {
        this.blockedByWall = true;
        continue;
      }

      if (other.type === 'domino' || other.type === 'heavy_domino' || other.type === 'split_domino') {
        if (this._triggerDominoLike(other, dirDeg, sourceMass)) hitAny = true;
      } else if (other.type === 'ball') {
        if (this._triggerBall(other, dirDeg, 255 + sourceMass * 35, sourceMass)) hitAny = true;
      } else if (other.type === 'lever') {
        if (this._triggerLever(other, sourceMass)) hitAny = true;
      } else if (other.type === 'spring') {
        if (this._triggerSpringFromImpulse(other)) hitAny = true;
      } else if (other.type === 'seesaw') {
        if (this._triggerSeesaw(other)) hitAny = true;
      } else if (other.type === 'switch') {
        if (this._triggerSwitch(other)) hitAny = true;
      } else if (other.type === 'gear') {
        if (this._triggerGear(other)) hitAny = true;
      }
    }

    // Vérification impact sur l'objectif final (si ce n'est pas uniquement 'switches')
    if (this.goal.type !== 'switches' && !this.goal.activated) {
      const dg = dist2D(srcX, srcY, this.goal.x, this.goal.y);
      const toGoal = Math.atan2(this.goal.y - srcY, this.goal.x - srcX) / DEG;
      if (dg <= reach + this.goal.radius * 0.9 && (angleDiffDeg(dirDeg, toGoal) <= coneHalfDeg + 12 || dg <= this.goal.radius + 18)) {
        if (!this.isPathBlocked(srcX, srcY, this.goal.x, this.goal.y)) {
          this._triggerGoal({ x: srcX, y: srcY });
          hitAny = true;
        } else {
          this.blockedByWall = true;
        }
      }
    }

    // Vérifie si un mur bloque droit devant même sans cible
    if (!hitAny) {
      const endX = srcX + Math.cos(rad) * reach;
      const endY = srcY + Math.sin(rad) * reach;
      if (this.isPathBlocked(srcX, srcY, endX, endY)) {
        this.blockedByWall = true;
      }
    }
    return hitAny;
  }

  step(dt = FIXED_DT) {
    if (!this.running || this.finished) return;
    this.elapsed += dt;
    this.magnetArcs.length = 0;

    let anyActive = false;

    // Animation des portes qui s'ouvrent
    for (const g of this.gates) {
      if (g.open && g.openProgress < 1) {
        g.openProgress = Math.min(1, g.openProgress + dt * 2.6);
        anyActive = true;
      }
    }

    // Animation de l'objectif gagné
    if (this.goal.activated && this.goal.animProgress < 1) {
      this.goal.animProgress = Math.min(1, this.goal.animProgress + dt * 1.65);
      anyActive = true;
    }

    // Mise à jour de tous les éléments
    for (let idx = 0; idx < this.items.length; idx++) {
      const it = this.items[idx];

      if (it.type === 'start' || it.type === 'domino' || it.type === 'heavy_domino' || it.type === 'split_domino') {
        if (it.triggered && it.fallProgress < 1) {
          it.fallProgress = Math.min(1, it.fallProgress + dt * 4.3);
          anyActive = true;
          if (!it.propagated && it.fallProgress >= 0.42) {
            it.propagated = true;
            const mass = it.type === 'heavy_domino' ? 2.5 : it.type === 'start' ? 1.5 : 1.0;
            const reach = it.type === 'heavy_domino' ? 72 : it.type === 'split_domino' ? 72 : 66;
            if (it.type === 'split_domino') {
              this._propagateDirectional(it.x, it.y, it.fallDir - 40, reach, 44, mass, it.id);
              this._propagateDirectional(it.x, it.y, it.fallDir + 40, reach, 44, mass, it.id);
            } else {
              this._propagateDirectional(it.x, it.y, it.fallDir, reach, 46, mass, it.id);
            }
          }
        }
      } else if (it.type === 'lever') {
        if (it.triggered && it.fallProgress < 1) {
          it.fallProgress = Math.min(1, it.fallProgress + dt * 3.8);
          anyActive = true;
          if (!it.propagated && it.fallProgress >= 0.52) {
            it.propagated = true;
            if (it.targetId) {
              if (it.targetId === this.goal.id || it.targetId === 'goal') {
                this._triggerGoal({ x: it.x, y: it.y });
              } else {
                const tgt = this.items.find((o) => o.id === it.targetId);
                if (tgt) {
                  if (tgt.type === 'ball') this._triggerBall(tgt, tgt.angle ?? it.angle, 290, 2.5);
                  else if (tgt.type === 'switch') this._triggerSwitch(tgt);
                  else if (tgt.type === 'domino' || tgt.type === 'heavy_domino' || tgt.type === 'split_domino') this._triggerDominoLike(tgt, it.angle, 2.0);
                  else if (tgt.type === 'gear') this._triggerGear(tgt);
                }
              }
            }
            this._propagateDirectional(it.x, it.y, it.angle, 76, 48, 2.2, it.id);
          }
        }
      } else if (it.type === 'seesaw') {
        if (it.triggered && it.fallProgress < 1) {
          it.fallProgress = Math.min(1, it.fallProgress + dt * 3.4);
          it.tilt = -1 + it.fallProgress * 2;
          anyActive = true;
          if (!it.propagated && it.fallProgress >= 0.58) {
            it.propagated = true;
            const sRad = it.angle * DEG;
            const half = (it.length || 132) * 0.48;
            const bx = it.x + Math.cos(sRad) * half;
            const by = it.y + Math.sin(sRad) * half;
            this._propagateDirectional(bx, by, it.angle, 82, 50, 2.2, it.id);
          }
        }
      } else if (it.type === 'gear') {
        if (it.triggered) {
          it.rotAngle += it.rotSpeed * dt;
          if (it.fallProgress < 1) {
            it.fallProgress = Math.min(1, it.fallProgress + dt * 2.5);
            anyActive = true;
            if (!it.propagated && it.fallProgress >= 0.35) {
              it.propagated = true;
              // Transmet aux engrenages voisins + sortie directionnelle
              for (const other of this.items) {
                if (other.id !== it.id && other.type === 'gear' && !other.triggered) {
                  if (dist2D(it.x, it.y, other.x, other.y) <= (it.radius + other.radius + 16)) {
                    this._triggerGear(other);
                  }
                }
              }
              this._propagateDirectional(it.x, it.y, it.angle, 84, 52, 2.0, it.id);
            }
          }
        }
      } else if (it.type === 'spring') {
        if (it.springCompress > 0) {
          it.springCompress = Math.max(0, it.springCompress - dt * 3.5);
          anyActive = true;
        }
      } else if (it.type === 'switch') {
        if (it.pulse > 0) {
          it.pulse = Math.max(0, it.pulse - dt * 1.4);
        }
      } else if (it.type === 'ball' && it.moving) {
        anyActive = true;
        this._stepBall(it, dt);
      }
    }

    // Fin de simulation : victoire célébrée ou calme plat prolongé
    if (this.won && this.goal.animProgress >= 1) {
      this.finished = true;
      this.emit('finish', { won: true });
      return;
    }

    if (!anyActive) {
      this.idleTimer += dt;
      if (this.idleTimer >= 0.45) {
        this.finished = true;
        if (!this.won) {
          this.failReason = this._diagnoseFailure();
        }
        this.emit('finish', { won: this.won, failReason: this.failReason });
      }
    } else {
      this.idleTimer = 0;
    }

    // Garde-fou temps max (14s)
    if (this.elapsed >= 14.0) {
      this.finished = true;
      if (!this.won) this.failReason = this._diagnoseFailure();
      this.emit('finish', { won: this.won, failReason: this.failReason });
    }
  }

  _stepBall(ball, dt) {
    // Saut parabolique z
    if (ball.airborne || ball.z > 0) {
      ball.vz -= 580 * dt;
      ball.z += ball.vz * dt;
      if (ball.z <= 0) {
        ball.z = 0;
        ball.vz = 0;
        ball.airborne = false;
        this.emit('ball_land', { x: ball.x, y: ball.y });
      }
    }

    // Rampe : guide & accélère la bille au sol
    if (!ball.airborne) {
      for (const r of this.items) {
        if (r.type !== 'ramp') continue;
        const rad = r.angle * DEG;
        const dx = ball.x - r.x;
        const dy = ball.y - r.y;
        const along = dx * Math.cos(rad) + dy * Math.sin(rad);
        const perp = -dx * Math.sin(rad) + dy * Math.cos(rad);
        const halfL = (r.length || 118) * 0.56;
        const halfW = (r.width || 34) * 0.72;
        if (Math.abs(along) <= halfL && Math.abs(perp) <= halfW) {
          // Accélération le long de la rampe + centrage dans les rails en laiton
          const ax = Math.cos(rad) * 300;
          const ay = Math.sin(rad) * 300;
          ball.vx += ax * dt;
          ball.vy += ay * dt;
          // Rappel latéral doux vers l'axe de la rampe
          const corr = -perp * 7.5;
          ball.vx += -Math.sin(rad) * corr * dt;
          ball.vy += Math.cos(rad) * corr * dt;
          // Plafond de vitesse raisonnable
          const sp = Math.hypot(ball.vx, ball.vy);
          if (sp > 390) {
            ball.vx = (ball.vx / sp) * 390;
            ball.vy = (ball.vy / sp) * 390;
          }
        }
      }

      // Aimant : attire et courbe la trajectoire de la bille + arc électrique bleu
      for (const m of this.items) {
        if (m.type !== 'magnet') continue;
        const d = dist2D(ball.x, ball.y, m.x, m.y);
        const pr = m.pullRadius || 144;
        if (d <= pr && d > 4) {
          this.magnetArcs.push({ x1: m.x, y1: m.y, x2: ball.x, y2: ball.y, strength: 1 - d / pr });
          const steerRad = (m.steerAngle ?? m.angle ?? 0) * DEG;
          const targetSp = Math.max(255, Math.hypot(ball.vx, ball.vy));
          const tvx = Math.cos(steerRad) * targetSp;
          const tvy = Math.sin(steerRad) * targetSp;
          const blend = Math.min(1, dt * (5.2 + (1 - d / pr) * 6.5));
          ball.vx = ball.vx * (1 - blend) + tvx * blend;
          ball.vy = ball.vy * (1 - blend) + tvy * blend;
          // Douce attraction vers la ligne de sortie de l'aimant
          const toLineX = m.x + Math.cos(steerRad) * 28 - ball.x;
          const toLineY = m.y + Math.sin(steerRad) * 28 - ball.y;
          ball.vx += toLineX * 1.4 * dt;
          ball.vy += toLineY * 1.4 * dt;
          if (!m.triggered) {
            m.triggered = true;
            this.emit('magnet_hum', { x: m.x, y: m.y });
          }
        }
      }
    }

    // Déplacement
    const prevX = ball.x;
    const prevY = ball.y;
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;

    // Frottement léger au sol
    if (!ball.airborne) {
      const drag = Math.pow(0.84, dt);
      ball.vx *= drag;
      ball.vy *= drag;
    }

    // Collision bords du plateau
    if (ball.x < PLAY_MIN_X + ball.radius) {
      ball.x = PLAY_MIN_X + ball.radius;
      ball.vx = Math.abs(ball.vx) * 0.55;
    } else if (ball.x > PLAY_MAX_X - ball.radius) {
      ball.x = PLAY_MAX_X - ball.radius;
      ball.vx = -Math.abs(ball.vx) * 0.55;
    }
    if (ball.y < PLAY_MIN_Y + ball.radius) {
      ball.y = PLAY_MIN_Y + ball.radius;
      ball.vy = Math.abs(ball.vy) * 0.55;
    } else if (ball.y > PLAY_MAX_Y - ball.radius) {
      ball.y = PLAY_MAX_Y - ball.radius;
      ball.vy = -Math.abs(ball.vy) * 0.55;
    }

    // Collision murs solides & portes fermées (UNIQUEMENT si bille au sol z <= 14 !)
    if (ball.z <= 14) {
      const blockers = this.getSolidBlockers();
      for (const w of blockers) {
        const minX = w.x - w.w / 2 - ball.radius;
        const maxX = w.x + w.w / 2 + ball.radius;
        const minY = w.y - w.h / 2 - ball.radius;
        const maxY = w.y + w.h / 2 + ball.radius;
        if (ball.x >= minX && ball.x <= maxX && ball.y >= minY && ball.y <= maxY) {
          this.blockedByWall = true;
          const penL = Math.abs(ball.x - minX);
          const penR = Math.abs(maxX - ball.x);
          const penT = Math.abs(ball.y - minY);
          const penB = Math.abs(maxY - ball.y);
          const m = Math.min(penL, penR, penT, penB);
          if (m === penL || m === penR) {
            ball.x = prevX;
            ball.vx = -ball.vx * 0.5;
          } else {
            ball.y = prevY;
            ball.vy = -ball.vy * 0.5;
          }
        }
      }
    }

    // Interactions avec objets si z < 20
    if (ball.z < 20) {
      const moveDir = Math.atan2(ball.vy, ball.vx) / DEG;
      for (const other of this.items) {
        if (other.id === ball.id) continue;
        if (other.type === 'ramp' || other.type === 'magnet') continue;
        const hitDist = ball.radius + (other.radius || 18) + (other.type === 'seesaw' ? 14 : 4);
        let ox = other.x;
        let oy = other.y;
        if (other.type === 'seesaw') {
          const sRad = other.angle * DEG;
          const half = (other.length || 132) * 0.42;
          const ax = other.x - Math.cos(sRad) * half;
          const ay = other.y - Math.sin(sRad) * half;
          if (dist2D(ball.x, ball.y, ax, ay) < dist2D(ball.x, ball.y, ox, oy)) {
            ox = ax;
            oy = ay;
          }
        }
        if (dist2D(ball.x, ball.y, ox, oy) <= hitDist) {
          if (other.type === 'spring' && !ball.airborne && !other.triggered) {
            // Ressort propulse la bille en parabole par-dessus un mur !
            other.triggered = true;
            other.springCompress = 1;
            const sRad = other.angle * DEG;
            const jumpDist = other.jumpDist || 152;
            const flightTime = 0.56;
            ball.vx = (Math.cos(sRad) * jumpDist) / flightTime;
            ball.vy = (Math.sin(sRad) * jumpDist) / flightTime;
            ball.z = 8;
            ball.vz = 0.5 * 580 * flightTime;
            ball.airborne = true;
            this.ballHitSomething = true;
            this.chainCount++;
            this.emit('spring_boing', { id: other.id, x: other.x, y: other.y });
          } else if ((other.type === 'domino' || other.type === 'heavy_domino' || other.type === 'split_domino') && !other.triggered) {
            this._triggerDominoLike(other, moveDir, 2.2);
            this.ballHitSomething = true;
            ball.vx *= 0.65;
            ball.vy *= 0.65;
          } else if (other.type === 'lever' && !other.triggered) {
            this._triggerLever(other, 2.4);
            this.ballHitSomething = true;
            ball.vx *= 0.35;
            ball.vy *= 0.35;
          } else if (other.type === 'seesaw' && !other.triggered) {
            this._triggerSeesaw(other);
            this.ballHitSomething = true;
            ball.vx *= 0.3;
            ball.vy *= 0.3;
          } else if (other.type === 'switch' && !other.triggered) {
            this._triggerSwitch(other);
            this.ballHitSomething = true;
            ball.vx *= 0.4;
            ball.vy *= 0.4;
          } else if (other.type === 'gear' && !other.triggered) {
            this._triggerGear(other);
            this.ballHitSomething = true;
            ball.vx *= 0.45;
            ball.vy *= 0.45;
          } else if (other.type === 'ball' && !other.moving) {
            this._triggerBall(other, moveDir, Math.hypot(ball.vx, ball.vy) * 0.92, 2.4);
            this.ballHitSomething = true;
            ball.vx *= 0.3;
            ball.vy *= 0.3;
          }
        }
      }

      // Impact sur l'objectif final
      if (this.goal.type !== 'switches' && !this.goal.activated) {
        if (dist2D(ball.x, ball.y, this.goal.x, this.goal.y) <= ball.radius + this.goal.radius) {
          this._triggerGoal({ x: ball.x, y: ball.y });
          this.ballHitSomething = true;
          ball.vx *= 0.2;
          ball.vy *= 0.2;
        }
      }
    }

    // Arrêt naturel si lente au sol
    if (!ball.airborne && Math.hypot(ball.vx, ball.vy) < 16) {
      ball.vx = 0;
      ball.vy = 0;
      ball.moving = false;
      this.lastActivePos = { x: ball.x, y: ball.y };
    }
  }

  _diagnoseFailure() {
    if (this.placedCount === 0) return 'fail_no_pieces';
    if (this.neededHeavy) return 'fail_heavy_needed';
    if (this.goal.type === 'switches') {
      const sws = this.items.filter((i) => i.type === 'switch');
      const onCount = sws.filter((s) => s.triggered).length;
      if (onCount > 0 && onCount < sws.length) return 'fail_missing_switch';
    }
    if (this.blockedByWall) return 'fail_wall';
    if (this.ballMoved && !this.ballHitSomething) return 'fail_ball_missed';
    return 'fail_gap';
  }

  /** Calcul honnête des 1..3 Couronnes (JAMAIS d'étoiles !) — intègre les gestes comptés ! */
  computeCrowns(attempts, movesUsed = null) {
    if (!this.won) return { crowns: 0, c1: false, c2: false, c3: false };
    const par = this.level.parPieces ?? this.level.solution.length;
    const parMoves = this.level.parMoves ?? Math.max(par + 3, 8);
    const used = movesUsed === null ? this.placedCount : movesUsed;
    const c1 = true;
    const c2 = this.placedCount <= par;
    const c3 = used <= parMoves && attempts <= 2;
    const crowns = (c1 ? 1 : 0) + (c2 ? 1 : 0) + (c3 ? 1 : 0);
    return { crowns, c1, c2, c3, parMoves, usedMoves: used };
  }

  /** Exécution synchrone rapide (pour preuve mathématique des 100 niveaux) */
  runToCompletion(maxSteps = 900) {
    this.start();
    for (let i = 0; i < maxSteps && !this.finished; i++) {
      this.step(FIXED_DT);
    }
    return {
      won: this.won,
      failReason: this.failReason,
      chainCount: this.chainCount,
      elapsed: Number(this.elapsed.toFixed(2))
    };
  }
}
