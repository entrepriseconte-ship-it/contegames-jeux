// Moteur d'Infiltration Temps Réel 60 FPS — L'Ombre du Butin (CONTE GAMES STUDIO)
// Raycasting cônes de vision bloqués par murs, bruitages dalles, cachettes, leurres, crochetage, retour tendu.

import { BAG_SPEED_MULT } from '../core/constants.js';

export class StealthEngine {
  constructor(level, { onSfx = null, onPhaseReturn = null, onVictory = null, onDefeat = null } = {}) {
    this.level = level;
    this.onSfx = onSfx || (() => {});
    this.onPhaseReturn = onPhaseReturn || (() => {});
    this.onVictory = onVictory || (() => {});
    this.onDefeat = onDefeat || (() => {});

    this.width = level.width;
    this.height = level.height;
    this.grid = level.grid.map((row) => row.split(''));

    // Obstacles solides (murs, fenêtres, meubles solid: true, portes fermées)
    this.solidDecorSet = new Set((level.decor || []).filter((d) => d.solid).map((d) => `${d.x},${d.y}`));

    this.gates = (level.gates || []).map((g) => ({ ...g, open: false, anim: 0 }));
    this.switches = (level.switches || []).map((s) => ({ ...s, activated: false }));
    this.lasers = (level.lasers || []).map((l) => ({ ...l, active: false, warning: false }));

    this.bonusLoots = (level.bonusLoots || []).map((b) => ({ ...b, taken: false, pulse: Math.random() * 6.28 }));
    this.hidingSpots = (level.hidingSpots || []).map((h) => ({ ...h }));
    this.lureProps = (level.lureProps || []).map((lp) => ({ ...lp, cooldown: 0 }));

    this.relic = { ...level.relic, taken: false, vitrineSeenOpen: false };
    this.entry = { ...level.entry };

    this._spawn = null;
    let spawnX = level.entry.x + 0.5;
    let spawnY = level.entry.y - 0.15;
    let spawnAngle = -Math.PI / 2;
    if (level.entry.y === 0) {
      spawnY = level.entry.y + 1.15;
      spawnAngle = Math.PI / 2;
    } else if (level.entry.x === 0) {
      spawnX = level.entry.x + 1.15;
      spawnY = level.entry.y + 0.5;
      spawnAngle = 0;
    } else if (level.entry.x >= this.width - 1) {
      spawnX = level.entry.x - 0.15;
      spawnY = level.entry.y + 0.5;
      spawnAngle = Math.PI;
    }

    this._spawn = { x: spawnX, y: spawnY, angle: spawnAngle };
    this.player = {
      x: spawnX,
      y: spawnY,
      vx: 0,
      vy: 0,
      angle: spawnAngle,
      crouched: false,
      hiddenSpotId: null,
      walkPhase: 0,
      moving: false,
      bagCount: 0,
      lockpickProgress: 0,
      isLockpicking: false,
      stealHoldTime: 0
    };

    this.guards = (level.guards || []).map((gd) => this._createGuard(gd));
    this.returnGuardSpec = level.returnGuard || null;
    this.returnTriggered = false;

    this.ripples = [];      // Ondes sonores leurre / pas bruyants
    this.particles = [];    // Étincelles crochetage / vol / alerte
    this.footsteps = [];    // Traces de pas discrètes temporaires

    this.alert = 0;         // 0..100
    this.maxAlertReached = 0;
    this.luresLeft = level.lureCharges ?? 2;
    this.timeLeft = level.timeLimit || 95;
    this.elapsedSec = 0;
    this.hasStarted = false;
    this.paused = false;
    this.status = 'playing'; // 'playing' | 'victory' | 'defeat'
    this.defeatReason = null;
    this.secondChanceUsed = false;

    this.clockTime = 0;
    this.input = { dx: 0, dy: 0, stealHeld: false };
    this._buildPlayerSolids();
    this.lastNoisyTileKey = '';
  }

  _createGuard(spec) {
    const wp0 = spec.waypoints[0];
    const wp1 = spec.waypoints[1] || wp0;
    const initAngle = Math.atan2(wp1.y - wp0.y, wp1.x - wp0.x);
    return {
      ...spec,
      x: wp0.x + 0.5,
      y: wp0.y + 0.5,
      angle: Number.isFinite(initAngle) ? initAngle : 0,
      targetAngle: Number.isFinite(initAngle) ? initAngle : 0,
      wpIndex: 0,
      wpDir: 1,
      waitTimer: 0.25,
      lookIdx: 0,
      walkPhase: Math.random() * 6.28,
      state: 'patrol', // 'patrol' | 'investigate' | 'alert' | 'chase'
      investigateTarget: null,
      investigateTimer: 0,
      speedBoost: 1.0,
      visionPoly: [],
      seesPlayer: false
    };
  }

  isTileBlocked(tx, ty) {
    if (!Number.isFinite(tx) || !Number.isFinite(ty) || tx < 0 || tx >= this.width || ty < 0 || ty >= this.height) return true;
    const ch = this.grid[ty][tx];
    if (ch === '#' || ch === 'W' || ch === ' ') return true;
    if (ch === 'G') {
      const gate = this.gates.find((g) => g.x === tx && g.y === ty);
      if (gate && !gate.open) return true;
    }
    if (this.solidDecorSet.has(`${tx},${ty}`)) return true;
    return false;
  }

  /**
   * Cachettes (rideaux, armoires, niches, colonnes) et guéridons à leurre : la cambrioleuse ne les traverse plus.
   * Sécurité : un meuble ne devient solide que si TOUT reste atteignable (relique, sortie, butins, autres cachettes).
   */
  _buildPlayerSolids() {
    this.playerSolid = new Set();
    const cands = [...this.hidingSpots, ...this.lureProps].map((o) => `${o.x},${o.y}`);
    const sx = Math.floor(this.player.x), sy = Math.floor(this.player.y);
    const goals = [[this.relic.x, this.relic.y, true], [this.entry.x, this.entry.y, false]];
    for (const b of this.bonusLoots) goals.push([b.x, b.y, false]);
    for (const h of this.hidingSpots) goals.push([h.x, h.y, true]);
    for (const l of this.lureProps) goals.push([l.x, l.y, true]);
    const reachableAll = () => {
      const w = this.width, seen = new Uint8Array(w * this.height);
      const q = [sx + sy * w]; seen[sx + sy * w] = 1;
      for (let i = 0; i < q.length; i++) {
        const x = q[i] % w, y = (q[i] / w) | 0;
        for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= this.height || seen[nx + ny * w]) continue;
          if (this.isTileBlocked(nx, ny) || this.playerSolid.has(`${nx},${ny}`)) continue;
          seen[nx + ny * w] = 1; q.push(nx + ny * w);
        }
      }
      for (const [gx, gy, adj] of goals) {
        let ok = Boolean(seen[gx + gy * w]);
        if (!ok && (adj || this.playerSolid.has(`${gx},${gy}`))) for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) { const nx = gx + dx, ny = gy + dy; if (nx >= 0 && ny >= 0 && nx < w && ny < this.height && seen[nx + ny * w]) { ok = true; break; } }
        if (!ok) return false;
      }
      return true;
    };
    for (const key of cands) {
      if (key === `${sx},${sy}` || key === `${this.entry.x},${this.entry.y}`) continue;
      if (this.bonusLoots.some((b) => `${b.x},${b.y}` === key)) continue;
      this.playerSolid.add(key);
      if (!reachableAll()) this.playerSolid.delete(key);
    }
  }

  isSightBlocked(tx, ty) {
    if (!Number.isFinite(tx) || !Number.isFinite(ty) || tx < 0 || tx >= this.width || ty < 0 || ty >= this.height) return true;
    const ch = this.grid[ty][tx];
    if (ch === '#' || ch === 'W' || ch === ' ') return true;
    if (ch === 'G') {
      const gate = this.gates.find((g) => g.x === tx && g.y === ty);
      if (gate && !gate.open) return true;
    }
    return false;
  }

  setMoveInput(dx, dy) {
    const len = Math.hypot(dx, dy);
    if (len > 1) {
      this.input.dx = dx / len;
      this.input.dy = dy / len;
    } else {
      this.input.dx = dx;
      this.input.dy = dy;
    }
    if (len > 0.08 && !this.hasStarted && !this.paused && this.status === 'playing') {
      this.hasStarted = true;
    }
  }

  setStealHeld(held) {
    this.input.stealHeld = Boolean(held);
    if (held && !this.hasStarted && !this.paused && this.status === 'playing') {
      this.hasStarted = true;
    }
  }

  toggleCrouch() {
    if (this.status !== 'playing' || this.paused) return false;
    this.hasStarted = true;
    if (this.player.hiddenSpotId) {
      this.player.hiddenSpotId = null;
    }
    this.player.crouched = !this.player.crouched;
    this.onSfx('crouch');
    return this.player.crouched;
  }

  triggerLure() {
    if (this.status !== 'playing' || this.paused) return false;
    this.hasStarted = true;

    // Si proche d'une clochette de décor (lureProp), l'utiliser gratuitement !
    for (const lp of this.lureProps) {
      if (lp.cooldown <= 0 && Math.hypot(this.player.x - (lp.x + 0.5), this.player.y - (lp.y + 0.5)) <= 1.3) {
        lp.cooldown = 6.0;
        this._emitNoise(lp.x + 0.5, lp.y + 0.5, 7.5, '#ffd76b', true);
        this.onSfx('lure');
        return true;
      }
    }

    if (this.luresLeft <= 0) return false;
    this.luresLeft--;
    // Projeter le leurre un peu devant la joueuse si libre, sinon sur place
    const throwDist = 2.0;
    let lx = this.player.x + Math.cos(this.player.angle) * throwDist;
    let ly = this.player.y + Math.sin(this.player.angle) * throwDist;
    if (this.isTileBlocked(Math.floor(lx), Math.floor(ly))) {
      lx = this.player.x;
      ly = this.player.y;
    }
    this._emitNoise(lx, ly, 7.2, '#ffd76b', true);
    this.onSfx('lure');
    return true;
  }

  /**
   * Action contextuelle (bouton E / bouton tactile contextuel) :
   * 1) Se cacher / sortir de cachette, 2) Actionner levier, 3) Sonner clochette décor, 4) Voler relique
   */
  getContextAction() {
    if (this.status !== 'playing') return null;
    if (this.player.hiddenSpotId) {
      return { type: 'leave_hide', labelKey: 'btn_leave_hide' };
    }
    if (!this.relic.taken) {
      const dr = Math.hypot(this.player.x - (this.relic.x + 0.5), this.player.y - (this.relic.y + 0.5));
      if (dr <= 1.25) {
        return { type: 'steal', labelKey: 'btn_steal', target: this.relic };
      }
    }
    for (const sw of this.switches) {
      if (!sw.activated && Math.hypot(this.player.x - (sw.x + 0.5), this.player.y - (sw.y + 0.5)) <= 1.25) {
        return { type: 'switch', labelKey: 'btn_open', target: sw };
      }
    }
    for (const hs of this.hidingSpots) {
      if (Math.hypot(this.player.x - (hs.x + 0.5), this.player.y - (hs.y + 0.5)) <= 1.15) {
        return { type: 'hide', labelKey: 'btn_hide', target: hs };
      }
    }
    for (const lp of this.lureProps) {
      if (lp.cooldown <= 0 && Math.hypot(this.player.x - (lp.x + 0.5), this.player.y - (lp.y + 0.5)) <= 1.25) {
        return { type: 'bell', labelKey: 'btn_bell', target: lp };
      }
    }
    return null;
  }

  performContextAction() {
    if (this.status !== 'playing' || this.paused) return false;
    this.hasStarted = true;
    const act = this.getContextAction();
    if (!act) return false;

    if (act.type === 'leave_hide') {
      this.player.hiddenSpotId = null;
      this.onSfx('hide');
      return true;
    }
    if (act.type === 'hide') {
      this.player.hiddenSpotId = act.target.id;
      this.player.x = act.target.x + 0.5;
      this.player.y = act.target.y + 0.5;
      this.player.crouched = true;
      this.onSfx('hide');
      return true;
    }
    if (act.type === 'switch') {
      act.target.activated = true;
      const gate = this.gates.find((g) => g.id === act.target.targetGateId);
      if (gate) gate.open = true;
      this.onSfx('lever');
      this._spawnSparkles(act.target.x + 0.5, act.target.y + 0.5, '#3ce8b5', 10);
      return true;
    }
    if (act.type === 'bell') {
      act.target.cooldown = 6.0;
      this._emitNoise(act.target.x + 0.5, act.target.y + 0.5, 7.5, '#ffd76b', true);
      this.onSfx('lure');
      return true;
    }
    if (act.type === 'steal') {
      // Un simple tap sur Voler lance ou complète rapidement le crochetage fluide
      this.player.isLockpicking = true;
      return true;
    }
    return false;
  }

  _emitNoise(x, y, radius, color, attractGuards) {
    this.ripples.push({ x, y, r: 0.2, maxR: radius, alpha: 1.0, color });
    if (!attractGuards) return;
    // Attirer le garde le plus proche à portée
    let best = null;
    let bestD = Infinity;
    for (const gd of this.guards) {
      const d = Math.hypot(gd.x - x, gd.y - y);
      if (d <= radius + 1.5 && d < bestD && gd.state !== 'chase') {
        bestD = d;
        best = gd;
      }
    }
    if (best) {
      best.state = 'investigate';
      best.investigateTarget = { x, y };
      best.investigateTimer = 4.5;
      best.investigateTravel = 0;
      this.onSfx('suspicion');
    }
  }

  _spawnSparkles(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 0.8 + Math.random() * 1.6;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        color,
        size: 2.2 + Math.random() * 2.5
      });
    }
  }

  applySecondChance() {
    this.status = 'playing';
    this.defeatReason = null;
    this.secondChanceUsed = true;
    this.alert = 0;
    if (this.timeLeft < 30) this.timeLeft = 35;
    // Replacer la joueuse dans la cachette la plus sûre ou près de l'entrée
    this.player.x = this._spawn.x;
    this.player.y = this._spawn.y;
    this.player.angle = this._spawn.angle;
    this.player.hiddenSpotId = null;
    this.player.isLockpicking = false;
    this._unstick(this.player, 0.28);
    for (const gd of this.guards) {
      gd.state = 'patrol';
      gd.investigateTarget = null;
      const wp0 = gd.waypoints[0];
      gd.x = wp0.x + 0.5;
      gd.y = wp0.y + 0.5;
    }
  }

  addBonusLures(n = 2) {
    this.luresLeft += n;
  }

  getDistanceToExitMeters() {
    const d = Math.hypot(this.player.x - (this.entry.x + 0.5), this.player.y - (this.entry.y + 0.1));
    return Math.max(1, Math.round(d * 2.4));
  }

  update(rawDt) {
    if (this.paused || this.status !== 'playing') return;
    // Temps réel plafonné à 0,1 s par image, découpé en sous-pas de 1/30 s maximum :
    // le chrono reste exact même à 10 images/s et personne ne traverse un mur.
    let remaining = Math.min(0.1, Math.max(0.001, Number(rawDt) || 0));
    while (remaining > 1e-6 && !this.paused && this.status === 'playing') {
      const step = Math.min(remaining, 1 / 30);
      this._step(step);
      remaining -= step;
    }
  }

  _step(dt) {
    this.clockTime += dt;

    if (this.hasStarted) {
      this.elapsedSec += dt;
      this.timeLeft = Math.max(0, this.timeLeft - dt);
      if (this.timeLeft <= 0) {
        this.status = 'defeat';
        this.defeatReason = 'timeout';
        this.onSfx('defeat');
        this.onDefeat({ reason: 'timeout' });
        return;
      }
    }

    // Cooldown des clochettes & animation grilles & lasers
    for (const lp of this.lureProps) if (lp.cooldown > 0) lp.cooldown = Math.max(0, lp.cooldown - dt);
    for (const g of this.gates) {
      if (g.open && g.anim < 1) g.anim = Math.min(1, g.anim + dt * 3.2);
    }
    for (const l of this.lasers) {
      const t = ((this.clockTime + l.phase) % l.period) / l.period;
      l.active = t < l.duty;
      l.warning = !l.active && t > (1.0 - 0.16);
    }

    // 1. Déplacement de la joueuse
    this._updatePlayer(dt);

    // 2. Crochetage relique + butins secondaires + lasers
    this._updateInteractions(dt);

    // 3. Gardes, raycasting cônes, alerte & poursuite
    this._updateGuards(dt);

    // 4. Effets (ondes & particules)
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      rp.r += dt * 7.5;
      rp.alpha = Math.max(0, 1 - rp.r / rp.maxR);
      if (rp.r >= rp.maxR) this.ripples.splice(i, 1);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      if (pt.life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.footsteps.length - 1; i >= 0; i--) {
      this.footsteps[i].alpha -= dt * 0.7;
      if (this.footsteps[i].alpha <= 0) this.footsteps.splice(i, 1);
    }

    // 5. Condition de victoire : Relique prise ET retour à la porte d'entrée
    if (this.relic.taken && !this.player.hiddenSpotId) {
      const distEntry = Math.hypot(this.player.x - (this.entry.x + 0.5), this.player.y - (this.entry.y + 0.5));
      if (distEntry <= 0.92) {
        this._completeVictory();
      }
    }
  }

  _updatePlayer(dt) {
    const dx = this.input.dx;
    const dy = this.input.dy;
    const mag = Math.hypot(dx, dy);

    // Sortie auto de cachette si le joueur pousse franchement le joystick/touches
    if (this.player.hiddenSpotId && mag > 0.35) {
      this.player.hiddenSpotId = null;
      this.onSfx('hide');
    }

    if (this.player.hiddenSpotId || mag < 0.06) {
      this.player.moving = false;
      this.player.vx = 0;
      this.player.vy = 0;
      return;
    }

    // Annuler crochetage si on s'éloigne franchement
    this.player.moving = true;
    const bagMult = BAG_SPEED_MULT[Math.min(3, this.player.bagCount)] || 1.0;
    const baseSpeed = this.player.crouched ? 2.35 : 3.75;
    const speed = baseSpeed * bagMult;
    const stepX = dx * speed * dt;
    const stepY = dy * speed * dt;

    const r = 0.28; // rayon collision joueuse
    const canOccupy = (px, py) => {
      for (const [ox, oy] of [[-r, -r], [r, -r], [-r, r], [r, r]]) {
        const cx = Math.floor(px + ox), cy = Math.floor(py + oy);
        if (this.isTileBlocked(cx, cy) || this.playerSolid.has(`${cx},${cy}`)) return false;
      }
      return true;
    };

    const oldX = this.player.x;
    const oldY = this.player.y;
    if (!canOccupy(this.player.x, this.player.y)) this._unstick(this.player, r);
    let movedX = false, movedY = false;
    if (canOccupy(this.player.x + stepX, this.player.y)) { this.player.x += stepX; movedX = Math.abs(stepX) > 1e-6; }
    if (canOccupy(this.player.x, this.player.y + stepY)) { this.player.y += stepY; movedY = Math.abs(stepY) > 1e-6; }
    // Aide dans les angles : si elle bute sur un coin de mur ou de meuble, elle glisse d'elle-même vers le passage libre.
    const nudge = speed * dt * 0.75;
    if (!movedX && Math.abs(dx) > 0.3 && Math.abs(dy) < 0.6) {
      for (const sgn of [-1, 1]) {
        for (const off of [0.2, 0.4]) {
          if (canOccupy(this.player.x + Math.sign(dx) * 0.06, this.player.y + sgn * off) && canOccupy(this.player.x, this.player.y + sgn * nudge)) {
            this.player.y += sgn * nudge; movedY = true; break;
          }
        }
        if (movedY) break;
      }
    }
    if (!movedY && Math.abs(dy) > 0.3 && Math.abs(dx) < 0.6 && !movedX) {
      for (const sgn of [-1, 1]) {
        let done = false;
        for (const off of [0.2, 0.4]) {
          if (canOccupy(this.player.x + sgn * off, this.player.y + Math.sign(dy) * 0.06) && canOccupy(this.player.x + sgn * nudge, this.player.y)) {
            this.player.x += sgn * nudge; done = true; break;
          }
        }
        if (done) break;
      }
    }

    const moved = Math.hypot(this.player.x - oldX, this.player.y - oldY);
    if (moved > 0.0005) {
      const targetA = Math.atan2(dy, dx);
      this.player.angle = targetA;
      this.player.walkPhase += moved * (this.player.crouched ? 7.5 : 9.2);
      // Traces de pas discrètes
      if (Math.random() < 0.22) {
        this.footsteps.push({ x: this.player.x, y: this.player.y, alpha: 0.45, angle: this.player.angle });
      }
    }

    // Bruit des pas selon la surface
    const tx = Math.floor(this.player.x);
    const ty = Math.floor(this.player.y);
    const tile = this.grid[ty]?.[tx] || '.';
    const tileKey = `${tx},${ty}`;
    if (tile === '~') {
      if (!this.player.crouched && tileKey !== this.lastNoisyTileKey) {
        this.lastNoisyTileKey = tileKey;
        this._emitNoise(this.player.x, this.player.y, 5.2, '#ff8e53', true);
        this.onStepSfx?.('noisy');
        this.onSfx('suspicion');
      } else {
        this.onStepSfx?.('wood', true);
      }
    } else {
      this.lastNoisyTileKey = '';
      const surf = tile === ',' ? 'carpet' : (this.level.worldId === 2 || this.level.worldId === 4 || this.level.worldId === 5) ? 'marble' : 'wood';
      this.onStepSfx?.(surf, this.player.crouched);
    }
  }

  _updateInteractions(dt) {
    // Butins secondaires : collecte automatique à courte distance (<= 0.72)
    for (const bl of this.bonusLoots) {
      bl.pulse += dt * 3.0;
      if (!bl.taken && !this.player.hiddenSpotId) {
        const d = Math.hypot(this.player.x - (bl.x + 0.5), this.player.y - (bl.y + 0.5));
        if (d <= 0.72) {
          bl.taken = true;
          this.player.bagCount = Math.min(3, this.bonusLoots.length, this.player.bagCount + 1);
          this._spawnSparkles(bl.x + 0.5, bl.y + 0.5, '#ffd45e', 12);
          this.onSfx('loot');
        }
      }
    }

    // Crochetage / Vol de la Relique Principale
    if (!this.relic.taken && !this.player.hiddenSpotId) {
      const d = Math.hypot(this.player.x - (this.relic.x + 0.5), this.player.y - (this.relic.y + 0.5));
      if (d <= 1.25 && (this.input.stealHeld || this.player.isLockpicking)) {
        const prevTick = Math.floor(this.player.lockpickProgress * 5);
        this.player.lockpickProgress = Math.min(1, this.player.lockpickProgress + dt / (this.relic.lockTime || 0.95));
        const curTick = Math.floor(this.player.lockpickProgress * 5);
        if (curTick > prevTick) this.onSfx('lockpick');

        if (this.player.lockpickProgress >= 1) {
          this.relic.taken = true;
          this.player.isLockpicking = false;
          this._spawnSparkles(this.relic.x + 0.5, this.relic.y + 0.5, '#3cf5a5', 22);
          this.onSfx('relic');
          this._triggerReturnPhase();
        }
      } else if (d > 1.25) {
        this.player.isLockpicking = false;
        this.player.lockpickProgress = Math.max(0, this.player.lockpickProgress - dt * 1.8);
      }
    }

    // Faisceaux d'alarme temporisés
    if (!this.player.hiddenSpotId) {
      const ptx = Math.floor(this.player.x);
      const pty = Math.floor(this.player.y);
      for (const l of this.lasers) {
        if (l.active && l.x === ptx && l.y === pty) {
          this.alert = Math.min(100, this.alert + dt * 95);
          this.maxAlertReached = Math.max(this.maxAlertReached, this.alert);
          this._emitNoise(this.player.x, this.player.y, 7.5, '#ff4d5a', true);
          this.onSfx('alert');
        }
      }
    }
  }

  _triggerReturnPhase() {
    if (this.returnTriggered) return;
    this.returnTriggered = true;
    if (this.level.onRelicStolen === 'speed_boost') {
      for (const gd of this.guards) gd.speedBoost = 1.15;
    } else if (this.level.onRelicStolen === 'spawn_guard' && this.returnGuardSpec) {
      const rg = this._createGuard(this.returnGuardSpec);
      // Vérifier qu'il ne spawn pas collé à la joueuse
      if (Math.hypot(rg.x - this.player.x, rg.y - this.player.y) > 2.2) {
        rg.speedBoost = 1.08;
        this.guards.push(rg);
      }
    }
    this.onPhaseReturn();
  }

  _updateGuards(dt) {
    let anySees = false;

    for (const gd of this.guards) {
      // 1) Déplacement selon état ('patrol' | 'investigate' | 'chase')
      if (gd.state === 'chase') {
        const dx = this.player.x - gd.x;
        const dy = this.player.y - gd.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.1) {
          gd.targetAngle = Math.atan2(dy, dx);
          const sp = gd.speed * 1.24 * gd.speedBoost;
          this._moveGuardTowards(gd, this.player.x, this.player.y, sp, dt);
        }
        if (dist <= 0.58 && !this.player.hiddenSpotId) {
          this.status = 'defeat';
          this.defeatReason = 'spotted';
          this.onSfx('defeat');
          this.onDefeat({ reason: 'spotted' });
          return;
        }
        // Si joueuse cachée hors vue longtemps, redescend en investigation
        if (this.player.hiddenSpotId || !gd.seesPlayer) {
          gd.investigateTimer -= dt;
          if (gd.investigateTimer <= 0) {
            gd.state = 'patrol';
          }
        } else {
          gd.investigateTimer = 3.2;
        }
      } else if (gd.state === 'investigate' && gd.investigateTarget) {
        const dx = gd.investigateTarget.x - gd.x;
        const dy = gd.investigateTarget.y - gd.y;
        const dist = Math.hypot(dx, dy);
        gd.investigateTravel = (gd.investigateTravel || 0) + dt;
        if (dist > 0.6 && gd.investigateTravel < 9) {
          gd.targetAngle = Math.atan2(dy, dx);
          this._moveGuardTowards(gd, gd.investigateTarget.x, gd.investigateTarget.y, gd.speed * 1.05 * gd.speedBoost, dt);
        } else {
          gd.investigateTimer -= dt;
          gd.targetAngle += dt * 1.7;
          if (gd.investigateTimer <= 0) {
            gd.state = 'patrol';
            gd.investigateTarget = null;
            gd.investigateTravel = 0;
          }
        }
      } else {
        // Patrouille entre waypoints
        const wp = gd.waypoints[gd.wpIndex];
        const tx = wp.x + 0.5;
        const ty = wp.y + 0.5;
        const dx = tx - gd.x;
        const dy = ty - gd.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 0.12) {
          gd.targetAngle = Math.atan2(dy, dx);
          this._moveGuardTowards(gd, tx, ty, gd.speed * gd.speedBoost, dt);
        } else {
          if (wp.lookAngles && wp.lookAngles.length > 0) {
            const angDeg = wp.lookAngles[gd.lookIdx % wp.lookAngles.length];
            gd.targetAngle = (angDeg * Math.PI) / 180;
          }
          gd.waitTimer -= dt;
          if (gd.waitTimer <= 0) {
            if (wp.lookAngles && wp.lookAngles.length > 1 && gd.lookIdx < wp.lookAngles.length - 1) {
              gd.lookIdx++;
              gd.waitTimer = (wp.waitSec || 0.7) * 0.75;
            } else {
              gd.lookIdx = 0;
              if (gd.waypoints.length > 1) {
                if (gd.wpIndex + gd.wpDir >= gd.waypoints.length || gd.wpIndex + gd.wpDir < 0) {
                  gd.wpDir *= -1;
                }
                gd.wpIndex += gd.wpDir;
              }
              gd.waitTimer = gd.waypoints[gd.wpIndex]?.waitSec || 0.6;
            }
          }
        }
      }

      // Lissage rotation torche
      let diff = gd.targetAngle - gd.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      gd.angle += diff * Math.min(1, dt * 8.5);

      // 2) Raycasting du cône de vision réel bloqué par les murs
      const effectiveDist = this.player.crouched ? gd.viewDist * 0.85 : gd.viewDist;
      gd.visionPoly = this._computeVisionPolygon(gd.x, gd.y, gd.angle, gd.fovDeg, gd.viewDist);

      // 3) Détection joueuse dans le cône avec ligne de vue vérifiée : vue = éliminée immédiatement (0 course poursuite !)
      gd.seesPlayer = false;
      if (!this.player.hiddenSpotId) {
        const pdx = this.player.x - gd.x;
        const pdy = this.player.y - gd.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist <= effectiveDist) {
          let pAngle = Math.atan2(pdy, pdx) - gd.angle;
          while (pAngle > Math.PI) pAngle -= Math.PI * 2;
          while (pAngle < -Math.PI) pAngle += Math.PI * 2;
          const halfFov = ((gd.fovDeg * Math.PI) / 180) * 0.5;
          if (Math.abs(pAngle) <= halfFov && this._hasLineOfSight(gd.x, gd.y, this.player.x, this.player.y)) {
            gd.seesPlayer = true;
            anySees = true;
            this.alert = 100;
            this.maxAlertReached = 100;
            this.status = 'defeat';
            this.defeatReason = 'spotted';
            this.onSfx('alert');
            this.onSfx('defeat');
            this.onDefeat({ reason: 'spotted' });
            return;
          }
        }
      }

      // Si la relique a été volée et un garde passe devant la vitrine vide
      if (this.relic.taken && !this.relic.vitrineSeenOpen) {
        const dr = Math.hypot((this.relic.x + 0.5) - gd.x, (this.relic.y + 0.5) - gd.y);
        if (dr <= 2.6 && this._hasLineOfSight(gd.x, gd.y, this.relic.x + 0.5, this.relic.y + 0.5)) {
          this.relic.vitrineSeenOpen = true;
          this.alert = Math.min(100, Math.max(this.alert, 45));
          gd.speedBoost = Math.max(gd.speedBoost, 1.18);
          this.onSfx('suspicion');
        }
      }
    }

    if (!anySees && this.alert > 0) {
      this.alert = Math.max(0, this.alert - dt * 18);
    }
  }

  /** Replace un personnage coincé dans un mur/meuble sur la case libre la plus proche. */
  _unstick(ent, r) {
    const isP = ent === this.player;
    const blocked = (x, y) => this.isTileBlocked(x, y) || (isP && this.playerSolid.has(`${x},${y}`));
    const ok = (px, py) => {
      for (const [ox, oy] of [[-r, -r], [r, -r], [-r, r], [r, r]]) if (blocked(Math.floor(px + ox), Math.floor(py + oy))) return false;
      return true;
    };
    if (ok(ent.x, ent.y)) return false;
    const cx = Math.floor(ent.x), cy = Math.floor(ent.y);
    for (let rad = 0; rad <= 4; rad++) {
      let best = null, bestD = Infinity;
      for (let y = cy - rad; y <= cy + rad; y++) for (let x = cx - rad; x <= cx + rad; x++) {
        if (blocked(x, y)) continue;
        const d = Math.hypot(x + 0.5 - ent.x, y + 0.5 - ent.y);
        if (d < bestD) { bestD = d; best = [x + 0.5, y + 0.5]; }
      }
      if (best) { ent.x = best[0]; ent.y = best[1]; return true; }
    }
    return false;
  }

  /** Prochaine case à viser pour rejoindre (tx, ty) en contournant murs et meubles (parcours en largeur). */
  _nextStepToward(gd, tx, ty) {
    const w = this.width, h = this.height;
    const sx = Math.floor(gd.x), sy = Math.floor(gd.y);
    let gx = Math.floor(tx), gy = Math.floor(ty);
    if (sx === gx && sy === gy) return null;
    const key = `${sx},${sy},${gx},${gy}`;
    if (gd._pathKey === key) return gd._pathNext;
    const prev = new Int16Array(w * h).fill(-1);
    const start = sx + sy * w;
    const q = [start]; prev[start] = start;
    let found = -1;
    const goalBlocked = this.isTileBlocked(gx, gy);
    for (let qi = 0; qi < q.length; qi++) {
      const c = q[qi], x = c % w, y = (c / w) | 0;
      if ((x === gx && y === gy) || (goalBlocked && Math.abs(x - gx) + Math.abs(y - gy) === 1)) { found = c; break; }
      for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
        const nx = x + dx, ny = y + dy, n = nx + ny * w;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h || prev[n] !== -1 || this.isTileBlocked(nx, ny)) continue;
        prev[n] = c; q.push(n);
      }
    }
    let next = null;
    if (found >= 0 && found !== start) {
      let c = found;
      while (prev[c] !== start) c = prev[c];
      next = { x: (c % w) + 0.5, y: ((c / w) | 0) + 0.5 };
    }
    gd._pathKey = key; gd._pathNext = next;
    return next;
  }

  _moveGuardTowards(gd, tx, ty, speed, dt) {
    if (this._unstick(gd, 0.22)) return;
    // Ligne droite si la voie est libre, sinon on suit le vrai chemin case par case : aucun garde ne reste collé à un mur.
    if (!this._walkClear(gd.x, gd.y, tx, ty)) {
      const nx = this._nextStepToward(gd, tx, ty);
      if (nx) { tx = nx.x; ty = nx.y; gd.targetAngle = Math.atan2(ty - gd.y, tx - gd.x); }
    }
    const dx = tx - gd.x;
    const dy = ty - gd.y;
    const d = Math.hypot(dx, dy);
    if (d < 0.001) return;
    const vx = (dx / d) * speed * dt;
    const vy = (dy / d) * speed * dt;
    const r = 0.22;
    const free = (px, py) =>
      !this.isTileBlocked(Math.floor(px - r), Math.floor(py - r)) &&
      !this.isTileBlocked(Math.floor(px + r), Math.floor(py - r)) &&
      !this.isTileBlocked(Math.floor(px - r), Math.floor(py + r)) &&
      !this.isTileBlocked(Math.floor(px + r), Math.floor(py + r));

    const ox = gd.x, oy = gd.y;
    if (free(gd.x + vx, gd.y)) gd.x += vx;
    if (free(gd.x, gd.y + vy)) gd.y += vy;
    const moved = Math.hypot(gd.x - ox, gd.y - oy);
    if (moved > 0.0005) {
      gd.walkPhase += moved * 8.2;
    }
  }

  _walkClear(x0, y0, x1, y1) {
    const d = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(2, Math.ceil(d * 6));
    const r = 0.23;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, sx = x0 + (x1 - x0) * t, sy = y0 + (y1 - y0) * t;
      if (this.isTileBlocked(Math.floor(sx - r), Math.floor(sy - r)) || this.isTileBlocked(Math.floor(sx + r), Math.floor(sy - r)) ||
          this.isTileBlocked(Math.floor(sx - r), Math.floor(sy + r)) || this.isTileBlocked(Math.floor(sx + r), Math.floor(sy + r))) return false;
    }
    return true;
  }

  _hasLineOfSight(x0, y0, x1, y1) {
    const d = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(4, Math.ceil(d * 8));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = x0 + (x1 - x0) * t;
      const sy = y0 + (y1 - y0) * t;
      if (this.isSightBlocked(Math.floor(sx), Math.floor(sy))) return false;
    }
    return true;
  }

  _computeVisionPolygon(ox, oy, angle, fovDeg, maxDist) {
    const rays = 26;
    const half = ((fovDeg * Math.PI) / 180) * 0.5;
    const pts = [{ x: ox, y: oy }];
    const stepSize = 0.09;
    for (let i = 0; i <= rays; i++) {
      const a = angle - half + (i / rays) * (half * 2);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      let dist = maxDist;
      for (let r = stepSize; r <= maxDist; r += stepSize) {
        const px = ox + ca * r;
        const py = oy + sa * r;
        if (this.isSightBlocked(Math.floor(px), Math.floor(py))) {
          dist = Math.max(0.1, r - stepSize * 0.4);
          break;
        }
      }
      pts.push({ x: ox + ca * dist, y: oy + sa * dist });
    }
    return pts;
  }

  _completeVictory() {
    this.status = 'victory';
    this.onSfx('victory');
    // Calcul des étoiles 1..3 : 1 base, +1 si bon temps ou <=1 butin manquant, +1 si 3/3 ou rapide & jamais 100% alerte
    let stars = 1;
    if (this.elapsedSec <= (this.level.parTime || 60) * 1.35 || this.player.bagCount >= 2) stars++;
    if ((this.elapsedSec <= (this.level.parTime || 60) && this.maxAlertReached < 95) || (this.player.bagCount >= 3 && this.maxAlertReached < 95)) {
      stars = 3;
    }
    this.onVictory({
      levelId: this.level.id,
      starsEarned: stars,
      elapsedSec: this.elapsedSec,
      bonusLootsCount: Math.min(this.player.bagCount, this.bonusLoots.length),
      maxBonusLoots: this.bonusLoots.length,
      isDaily: Boolean(this.level.isDaily),
      dailyDateKey: this.level.dailyDateKey || null
    });
  }
}
