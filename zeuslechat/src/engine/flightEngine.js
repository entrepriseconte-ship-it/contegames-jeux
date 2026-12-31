// Zeus le Chat — Le Dragon des Royaumes : Moteur de Vol Aérien Organique 60 FPS (Aérodynamique + 112 Ennemis Uniques + Combos + Courants d'air + 8 Boss Uniques)
import { getWorldById } from '../data/worlds.js';
import { ENEMY_BY_ID } from '../data/enemies112.js';
import { audioManager } from '../core/audioManager.js';
import { t } from '../data/i18n.js';

export const DASH_DURATION = 0.88;
export const DASH_COOLDOWN = 2.45;

export class FlightEngine {
  constructor(callbacks) {
    this.cb = callbacks || {};
    this.running = false;
    this.paused = false;
    this.state = null;
    this.input = {
      joyX: 0,
      joyY: 0,
      keys: new Set(),
      pointerTarget: null,
    };
    this._nextEntId = 1;
  }

  startLevel(level) {
    const world = getWorldById(level.worldId);
    this.state = {
      level,
      world,
      time: 0,
      elapsed: 0,
      progress: 0, // 0..1
      scrollFactor: 1,
      shake: 0,
      hitstop: 0,
      flashAlpha: 0,
      flashColor: '#ffffff',
      cameraY: 0,
      cameraZoom: 1,
      score: 0,
      combo: 0,
      comboTimer: 0,
      maxCombo: 0,
      hearts: level.startHearts,
      maxHearts: level.startHearts,
      starsCollected: 0,
      gemsCollected: 0,
      ringsCleared: 0,
      fairiesRescued: 0,
      rescuedIds: [],
      guideOrbs: 0,
      missionCount: 0,
      missionTarget: level.targetCount,
      usedDash: false,
      eventIndex: 0,
      reflectPromptActive: false,
      inWindStream: false,
      finishGate: null,
      hero: {
        x: 0.24,
        y: 0.45,
        vx: 0,
        vy: 0,
        pitch: 0,
        bank: 0,
        wingPhase: 0.4,
        wingSpeed: 5.8,
        liftOffset: 0,
        dashTimer: 0,
        dashCooldown: 0,
        speedBoostTimer: 0,
        invulnTimer: 1.2,
        shieldActive: false,
        shieldPopTimer: 0,
        trail: [],
      },
      entities: [],
      projectiles: [],
      particles: [],
      floatingTexts: [],
      companions: [],
      boss: null,
      guideBird: level.missionType === 'follow_guide' ? { x: 0.64, y: 0.45, wingPhase: 0 } : null,
      finished: false,
    };

    if (level.isBoss && level.boss) {
      const hueMap = {
        boss_storm_king: 200,
        boss_summit_griffin: 0,
        boss_amethyst_queen: 0,
        boss_mist_serpent: 155,
        boss_golden_sphinx: 35,
        boss_twilight_phoenix: 0,
        boss_aurora_stag: 130,
        boss_celestial_roots: 0,
      };
      this.state.boss = {
        def: level.boss,
        x: 1.18,
        targetX: 0.80,
        baseX: 0.80,
        y: 0.46,
        vy: 0,
        hp: level.boss.maxHp,
        maxHp: level.boss.maxHp,
        phase: 1,
        attackTimer: 1.65,
        telegraph: 0,
        hitFlash: 0,
        recoilX: 0,
        lungeX: 0,
        patternIdx: 0,
        bonusStarTimer: 4.5,
        hueShift: hueMap[level.boss.id] || 0,
      };
    }

    this.running = true;
    this.paused = false;
    this.input.joyX = 0;
    this.input.joyY = 0;
    this.input.pointerTarget = null;
    this.cb.onHudUpdate?.(this.state);
  }

  stop() {
    this.running = false;
    this.paused = false;
  }

  setPaused(flag) {
    this.paused = Boolean(flag);
  }

  setJoystick(nx, ny) {
    this.input.joyX = Math.max(-1, Math.min(1, nx));
    this.input.joyY = Math.max(-1, Math.min(1, ny));
    if (Math.hypot(nx, ny) > 0.05) this.input.pointerTarget = null;
  }

  setPointerTarget(nx, ny) {
    if (nx == null || ny == null) {
      this.input.pointerTarget = null;
      return;
    }
    this.input.pointerTarget = {
      x: Math.max(0.11, Math.min(0.76, nx)),
      y: Math.max(0.17, Math.min(0.72, ny)),
    };
  }

  setKey(code, pressed) {
    if (pressed) this.input.keys.add(code);
    else this.input.keys.delete(code);
  }

  triggerDash() {
    if (!this.running || this.paused || !this.state || this.state.finished) return false;
    const h = this.state.hero;
    if (!this.state.level.allowDash) {
      this.cb.onToast?.('no_dash');
      return false;
    }
    if (h.dashCooldown > 0 || h.dashTimer > 0) return false;
    h.dashTimer = DASH_DURATION;
    h.dashCooldown = DASH_COOLDOWN;
    h.invulnTimer = Math.max(h.invulnTimer, DASH_DURATION + 0.18);
    // Impulsion avant aérodynamique immédiate
    h.vx = Math.max(h.vx + 0.24, 0.34);
    this.state.usedDash = true;
    this.state.shake = Math.max(this.state.shake, 0.18);
    audioManager.playSfx('elan');
    this.spawnBurst(h.x, h.y, '#7beeff', 18, 'spark');
    this.spawnBurst(h.x - 0.04, h.y, '#ffe066', 12, 'star');
    this.spawnShockwave(h.x + 0.06, h.y, '#8cf4ff', 0.14);
    return true;
  }

  spawnShockwave(x, y, color = '#8cf4ff', maxRadius = 0.14) {
    if (!this.state) return;
    this.state.particles.push({
      kind: 'ring_wave',
      x,
      y,
      vx: 0.06,
      vy: 0,
      size: 0.025,
      maxRadius,
      life: 0.34,
      maxLife: 0.34,
      color,
    });
  }

  spawnBurst(x, y, color, count = 12, kind = 'dot') {
    if (!this.state) return;
    const pts = this.state.particles;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 0.07 + Math.random() * 0.26;
      pts.push({
        kind,
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 3 + Math.random() * 5.2,
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 8,
        life: 0.38 + Math.random() * 0.38,
        maxLife: 0.76,
        color,
      });
    }
    if (pts.length > 220) pts.splice(0, pts.length - 220);
  }

  spawnFloatingText(x, y, text, color = '#ffe985', scale = 1) {
    if (!this.state) return;
    this.state.floatingTexts.push({
      x: Math.max(0.10, Math.min(0.90, x)),
      y: Math.max(0.16, Math.min(0.78, y)),
      vy: -0.14,
      text,
      color,
      scale,
      life: 0.92,
      maxLife: 0.92,
    });
    if (this.state.floatingTexts.length > 18) {
      this.state.floatingTexts.shift();
    }
  }

  registerCombo(x, y, basePoints) {
    const s = this.state;
    s.combo = Math.min(25, s.combo + 1);
    s.comboTimer = 2.85;
    if (s.combo > s.maxCombo) s.maxCombo = s.combo;
    const mult = s.combo >= 12 ? 5 : (s.combo >= 8 ? 4 : (s.combo >= 4 ? 3 : (s.combo >= 2 ? 2 : 1)));
    const pts = Math.round(basePoints * mult);
    s.score += pts;
    if (mult >= 2 && (s.combo === 2 || s.combo === 4 || s.combo === 8 || s.combo === 12 || s.combo % 5 === 0)) {
      this.spawnFloatingText(x, y - 0.05, `×${mult} +${pts}`, mult >= 4 ? '#7ef8ff' : '#ffe875', 1.18);
    } else {
      this.spawnFloatingText(x, y - 0.03, `+${pts}`, '#fff3a8', 0.95);
    }
    return mult;
  }

  update(dt) {
    if (!this.running || this.paused || !this.state || this.state.finished) return;
    const s = this.state;
    const lv = s.level;

    // Micro-ralenti cinématique sur impact héroïque (hitstop 35–45 ms)
    if (s.hitstop > 0) {
      s.hitstop = Math.max(0, s.hitstop - dt);
      s.shake = Math.max(0, s.shake - dt * 2.5);
      s.flashAlpha = Math.max(0, s.flashAlpha - dt * 4.5);
      this.updateParticles(dt * 0.35);
      this.updateFloatingTexts(dt * 0.5);
      return;
    }

    s.time += dt;
    s.elapsed += dt;
    s.shake = Math.max(0, s.shake - dt * 3.6);
    s.flashAlpha = Math.max(0, s.flashAlpha - dt * 3.2);

    if (s.comboTimer > 0) {
      s.comboTimer -= dt;
      if (s.comboTimer <= 0) {
        s.combo = 0;
        s.comboTimer = 0;
      }
    }

    this.updateHero(dt);
    this.spawnTimelineEvents();
    this.updateEntities(dt);
    if (s.boss) this.updateBoss(dt);
    this.updateProjectiles(dt);
    this.updateCompanions(dt);
    this.updateParticles(dt);
    this.updateFloatingTexts(dt);

    // Progression + Portail Céleste d'arrivée sur les 3 dernières secondes d'un vol normal
    if (lv.isBoss && s.boss) {
      s.progress = 1 - s.boss.hp / s.boss.maxHp;
    } else {
      s.progress = Math.min(1, s.elapsed / lv.durationSec);
      const remaining = lv.durationSec - s.elapsed;
      if (remaining <= 2.8 && !s.finishGate) {
        s.finishGate = { x: 1.14, y: 0.44, passed: false };
      }
      if (s.finishGate) {
        const gateSpeed = (0.34 + (lv.speedTier - 1) * 0.05) * s.scrollFactor;
        s.finishGate.x -= gateSpeed * dt;
        if (!s.finishGate.passed && s.finishGate.x <= s.hero.x + 0.08) {
          s.finishGate.passed = true;
          this.spawnBurst(s.hero.x + 0.04, s.hero.y, '#ffe47a', 26, 'star');
          this.spawnShockwave(s.hero.x + 0.04, s.hero.y, '#fff2a6', 0.28);
        }
      }
      if (s.elapsed >= lv.durationSec) {
        this.evaluateEndOfFlight();
      }
    }

    this.cb.onHudUpdate?.(s);
  }

  updateHero(dt) {
    const s = this.state;
    const h = s.hero;
    if (h.dashTimer > 0) h.dashTimer = Math.max(0, h.dashTimer - dt);
    if (h.dashCooldown > 0) {
      // Voler dans un courant d'air doré recharge ÉLAN 2x plus vite !
      const rechargeMul = s.inWindStream ? 2.1 : 1.0;
      h.dashCooldown = Math.max(0, h.dashCooldown - dt * rechargeMul);
    }
    if (h.speedBoostTimer > 0) h.speedBoostTimer = Math.max(0, h.speedBoostTimer - dt);
    if (h.invulnTimer > 0) h.invulnTimer = Math.max(0, h.invulnTimer - dt);
    if (h.shieldPopTimer > 0) h.shieldPopTimer = Math.max(0, h.shieldPopTimer - dt);

    // Combinaison Joystick 8 directions + Clavier (Flèches/ZQSD/WASD) + Doigt/Souris direct fluide
    let ix = this.input.joyX;
    let iy = this.input.joyY;
    const K = this.input.keys;
    if (K.has('ArrowLeft') || K.has('KeyA') || K.has('KeyQ')) ix -= 1;
    if (K.has('ArrowRight') || K.has('KeyD')) ix += 1;
    if (K.has('ArrowUp') || K.has('KeyW') || K.has('KeyZ')) iy -= 1;
    if (K.has('ArrowDown') || K.has('KeyS')) iy += 1;

    const mag = Math.hypot(ix, iy);
    if (mag > 1) {
      ix /= mag;
      iy /= mag;
    } else if (mag > 0.04 && mag < 1) {
      // Courbe de sensibilité douce : micro-ajustements précis au centre, réponse vive en bordure
      const shaped = Math.pow(mag, 1.15);
      ix = (ix / mag) * shaped;
      iy = (iy / mag) * shaped;
    } else if (mag < 0.04 && this.input.pointerTarget) {
      const dx = this.input.pointerTarget.x - h.x;
      const dy = this.input.pointerTarget.y - h.y;
      const d = Math.hypot(dx, dy);
      if (d > 0.01) {
        const gain = Math.min(1, d * 5.8);
        ix = (dx / d) * gain;
        iy = (dy / d) * gain;
      }
    }

    const dashBoost = h.dashTimer > 0 ? 1.56 : (h.speedBoostTimer > 0 ? 1.24 : 1.0);
    const windBoost = s.inWindStream ? 1.16 : 1.0;
    const maxVx = 0.58 * dashBoost * windBoost;
    const maxVy = 0.70 * dashBoost * (iy > 0.25 ? 1.08 : 1.0); // Piqué légèrement plus vif !

    const targetVx = ix * maxVx;
    const targetVy = iy * maxVy;
    // Inertie aérodynamique : très réactive sur impulsion, glisse soyeuse au relâchement
    const hasInput = Math.abs(ix) > 0.05 || Math.abs(iy) > 0.05;
    const accelRate = hasInput ? 13.5 : 7.8;
    const lerp = Math.min(1, dt * accelRate);
    h.vx += (targetVx - h.vx) * lerp;
    h.vy += (targetVy - h.vy) * lerp;

    // Cadence dynamique des ailes selon l'effort de vol (montée = coups rapides, piqué/plané = ample et souple)
    let targetWingSpeed = 6.1;
    if (h.dashTimer > 0) targetWingSpeed = 10.5;
    else if (iy < -0.25) targetWingSpeed = 8.4; // Montée : battements énergiques
    else if (iy > 0.35) targetWingSpeed = 4.2;  // Piqué : ailes profilées glissantes
    else if (ix > 0.35) targetWingSpeed = 7.4;  // Accélération avant
    else if (ix < -0.35) targetWingSpeed = 7.1; // Freinage aérien
    h.wingSpeed += (targetWingSpeed - h.wingSpeed) * Math.min(1, dt * 6);

    const prevSin = Math.sin(h.wingPhase);
    h.wingPhase = (h.wingPhase + dt * h.wingSpeed) % (Math.PI * 2);
    const currSin = Math.sin(h.wingPhase);

    // Déclenche un vrai souffle d'aile doux + micro-portance à chaque descente d'ailes (zéro trait de vent !)
    if (prevSin < 0.35 && currSin >= 0.35 && h.dashTimer <= 0) {
      audioManager.playSfx('wing');
    }

    // Portance naturelle synchronisée au battement d'ailes (légère élévation quand l'aile pousse vers le bas)
    const targetLift = Math.sin(h.wingPhase - 0.75) * (h.dashTimer > 0 ? 1.5 : 5.5);
    h.liftOffset += (targetLift - h.liftOffset) * Math.min(1, dt * 10);

    // Cabrage / piqué fluides + léger roulis avant/arrière
    const targetPitch = Math.max(-0.34, Math.min(0.32, h.vy * 0.44 - (h.vx < -0.15 ? 0.07 : 0)));
    h.pitch += (targetPitch - h.pitch) * Math.min(1, dt * 9.5);
    const targetBank = Math.max(-0.18, Math.min(0.22, h.vx * 0.30));
    h.bank += (targetBank - h.bank) * Math.min(1, dt * 8);

    // Zone de vol HAUTE dans le ciel (toujours au-dessus du paysage, des commandes tactiles, et museau bien dans l'écran !)
    const isPortrait = typeof window !== 'undefined' && window.innerHeight > window.innerWidth;
    const minX = isPortrait ? 0.16 : 0.11;
    const maxX = s.boss ? (isPortrait ? 0.52 : 0.62) : (isPortrait ? 0.69 : 0.78);
    h.x = Math.max(minX, Math.min(maxX, h.x + h.vx * dt));
    h.y = Math.max(0.17, Math.min(0.72, h.y + h.vy * dt));

    // Facteur de vitesse de défilement dynamique selon poussée avant / freinage / Élan / Turbo anneau
    const targetScroll = (1.0 + Math.max(-0.22, Math.min(0.34, h.vx * 0.55)))
      * (h.dashTimer > 0 ? 1.58 : (h.speedBoostTimer > 0 ? 1.32 : (s.inWindStream ? 1.22 : 1.0)));
    s.scrollFactor += (targetScroll - s.scrollFactor) * Math.min(1, dt * 5.5);

    // Caméra aérienne vivante : suit doucement l'altitude + micro-dézoom cinématique sur Élan
    const targetCamY = (h.y - 0.45) * 0.9;
    s.cameraY += (targetCamY - s.cameraY) * Math.min(1, dt * 4.2);
    const targetZoom = h.dashTimer > 0 ? 1.035 : (h.speedBoostTimer > 0 ? 1.018 : 1.0);
    s.cameraZoom += (targetZoom - s.cameraZoom) * Math.min(1, dt * 4.5);

    // Rubans d'air & traînée fluide derrière les ailes/queue (historique 14 points)
    for (const tp of h.trail) {
      tp.x -= (0.34 * s.scrollFactor) * dt;
      tp.age += dt;
    }
    h.trail.unshift({
      x: h.x - 0.04,
      y: h.y,
      pitch: h.pitch,
      dash: h.dashTimer > 0 || h.speedBoostTimer > 0 || s.inWindStream,
      age: 0,
    });
    if (h.trail.length > 16) h.trail.pop();

    // Fines étincelles d'étoiles pendant l'Élan (sans aucun trait de vent !)
    if (h.dashTimer > 0) {
      if (Math.random() < 0.55) {
        s.particles.push({
          kind: 'star',
          x: h.x - 0.05,
          y: h.y + (Math.random() - 0.5) * 0.05,
          vx: -0.24,
          vy: (Math.random() - 0.5) * 0.04,
          size: 3.2 + Math.random() * 2.8,
          rot: Math.random() * 6.28,
          vrot: 5,
          life: 0.32,
          maxLife: 0.32,
          color: Math.random() < 0.5 ? '#ffe88a' : '#b8f4ff',
        });
      }
    }
  }

  spawnTimelineEvents() {
    const s = this.state;
    const evs = s.level.events;
    while (s.eventIndex < evs.length && evs[s.eventIndex].t <= s.elapsed) {
      const ev = evs[s.eventIndex++];
      const enDef = ev.enemyId ? ENEMY_BY_ID[ev.enemyId] : null;
      s.entities.push({
        id: this._nextEntId++,
        kind: ev.kind,
        enemyId: ev.enemyId || null,
        behavior: enDef?.behavior || (ev.kind === 'cloud' ? 'gust' : 'wave'),
        speedMul: enDef?.speed || 1.0,
        sizeMul: enDef?.size || 1.0,
        burstColor: enDef?.burstColor || '#9cf0ff',
        age: 0,
        x: 1.09,
        y: ev.y,
        baseY: ev.y,
        order: ev.order || 0,
        creatureId: ev.creatureId || null,
        amp: ev.amp || 0.06,
        phase: ev.phase || 0,
        length: ev.length || 0.28,
        collected: false,
        dead: false,
      });
    }
  }

  updateEntities(dt) {
    const s = this.state;
    const h = s.hero;
    const baseVx = (0.28 + (s.level.speedTier - 1) * 0.08 + s.world.id * 0.008)
      * (h.dashTimer > 0 ? 1.42 : (h.speedBoostTimer > 0 ? 1.20 : 1));
    s.inWindStream = false;

    if (s.guideBird) {
      s.guideBird.wingPhase = (s.guideBird.wingPhase + dt * 12) % (Math.PI * 2);
      s.guideBird.y = 0.45 + Math.sin(s.time * 1.45 + s.level.id * 0.4) * 0.24;
      s.guideBird.x = 0.65 + Math.cos(s.time * 1.1) * 0.05;
    }

    // Aimant stellaire renforcé quand le combo monte ou en Élan !
    const magnetRange = (h.dashTimer > 0 ? 0.20 : (s.combo >= 4 ? 0.175 : 0.145));

    for (const ent of s.entities) {
      if (ent.collected || ent.dead) continue;
      ent.age = (ent.age || 0) + dt;
      let spdMul = ent.kind === 'enemy' ? (ent.speedMul || 1.0) : (ent.kind === 'dragonfly' ? 1.18 : (ent.kind === 'cloud' ? 0.90 : (ent.kind === 'wind_stream' ? 1.08 : 1.0)));

      // 8 comportements de vol vivants pour les 112 ennemis uniques !
      if (ent.kind === 'enemy') {
        const beh = ent.behavior;
        if (beh === 'wave') {
          ent.y = Math.max(0.16, Math.min(0.74, ent.baseY + Math.sin(s.time * 3.6 + ent.phase) * ent.amp));
        } else if (beh === 'swooper') {
          // Plonge en arc gracieux depuis la partie haute
          const arc = Math.sin(Math.min(Math.PI, ent.age * 1.45));
          ent.y = Math.max(0.16, Math.min(0.74, ent.baseY + arc * (ent.baseY < 0.45 ? 0.17 : -0.17)));
        } else if (beh === 'bobber') {
          ent.y = Math.max(0.16, Math.min(0.74, ent.baseY - Math.abs(Math.sin(s.time * 4.2 + ent.phase)) * (ent.amp * 1.35)));
        } else if (beh === 'zigzag') {
          const tri = Math.asin(Math.sin(s.time * 5.2 + ent.phase)) * (2 / Math.PI);
          ent.y = Math.max(0.16, Math.min(0.74, ent.baseY + tri * (ent.amp * 1.25)));
        } else if (beh === 'dasher') {
          // Ralentit brièvement pour télégraphier puis accélère vivement !
          if (ent.age > 0.65 && ent.age < 1.05) spdMul *= 0.45;
          else if (ent.age >= 1.05) spdMul *= 1.55;
        } else if (beh === 'spinner') {
          ent.y = Math.max(0.16, Math.min(0.74, ent.baseY + Math.sin(s.time * 4.8 + ent.phase) * (ent.amp * 0.7)));
        } else if (beh === 'glider') {
          ent.y = Math.max(0.16, Math.min(0.74, ent.baseY + Math.sin(ent.age * 1.6 + ent.phase) * 0.05));
        }
      } else if (ent.kind === 'dragonfly') {
        ent.y = Math.max(0.15, Math.min(0.76, ent.baseY + Math.sin(s.time * 3.8 + ent.phase) * ent.amp));
      } else if (ent.kind === 'fairy_cage') {
        ent.y = Math.max(0.17, Math.min(0.72, ent.baseY + Math.sin(s.time * 2.4 + ent.id) * 0.024));
      }

      ent.x -= baseVx * spdMul * dt;

      if (ent.x < -0.26) {
        ent.dead = true;
        continue;
      }

      const dx = ent.x - h.x;
      const dy = ent.y - h.y;
      const dist = Math.hypot(dx, dy);

      // Courant d'air doré : accélère Zeus + recharge Élan 2x plus vite !
      if (ent.kind === 'wind_stream') {
        const halfLen = (ent.length || 0.28) * 0.52;
        if (Math.abs(dx) < halfLen && Math.abs(dy) < 0.088) {
          s.inWindStream = true;
          h.speedBoostTimer = Math.max(h.speedBoostTimer, 0.35);
          if (Math.random() < dt * 16) {
            s.particles.push({
              kind: 'spark',
              x: h.x + (Math.random() - 0.5) * 0.06,
              y: h.y + (Math.random() - 0.5) * 0.06,
              vx: -0.42,
              vy: (Math.random() - 0.5) * 0.04,
              size: 4,
              life: 0.32,
              maxLife: 0.32,
              color: '#9cf8ff',
            });
          }
        }
        continue;
      }

      // Rafale de vent physique devant les nuages/djinns souffleurs (Réf 02 !)
      const isGust = ent.kind === 'cloud' || (ent.kind === 'enemy' && ent.behavior === 'gust');
      if (isGust && h.dashTimer <= 0 && dx > 0.04 && dx < 0.26 && Math.abs(dy) < 0.095) {
        h.vx -= dt * 0.58;
        h.vy += (dy >= 0 ? -1 : 1) * dt * 0.14;
      }

      if (ent.kind === 'star' || ent.kind === 'gem' || ent.kind === 'guide_orb') {
        if (dist < magnetRange) {
          const pull = dist < 0.10 ? 11.5 : 8.5;
          ent.x -= dx * dt * pull;
          ent.y -= dy * dt * pull;
        }
        if (dist < 0.080) {
          ent.collected = true;
          if (ent.kind === 'gem') {
            s.gemsCollected++;
            this.registerCombo(ent.x, ent.y, 25);
            audioManager.playSfx('gem', s.combo);
            this.spawnBurst(ent.x, ent.y, '#d482ff', 12, 'star');
          } else {
            s.starsCollected++;
            if (ent.kind === 'guide_orb') s.guideOrbs++;
            this.registerCombo(ent.x, ent.y, 15);
            audioManager.playSfx('star', s.combo);
            this.spawnBurst(ent.x, ent.y, '#ffe066', 9, 'star');
          }
          this.syncMissionCount();
        }
      } else if (ent.kind === 'ring') {
        if (Math.abs(dx) < 0.070 && Math.abs(dy) < 0.12) {
          ent.collected = true;
          s.ringsCleared++;
          h.speedBoostTimer = Math.max(h.speedBoostTimer, 1.15);
          h.dashCooldown = Math.max(0, h.dashCooldown - 0.65);
          this.registerCombo(ent.x, ent.y, 40);
          this.spawnFloatingText(ent.x, ent.y - 0.08, t('fx_boost'), '#84f6ff', 1.15);
          audioManager.playSfx('ring', s.combo);
          this.spawnBurst(ent.x, ent.y, '#fff0a8', 18, 'star');
          this.spawnShockwave(ent.x, ent.y, '#ffe694', 0.19);
          this.syncMissionCount();
        }
      } else if (ent.kind === 'fairy_cage') {
        if (dist < 0.10) {
          ent.collected = true;
          s.fairiesRescued++;
          if (ent.creatureId && !s.rescuedIds.includes(ent.creatureId)) {
            s.rescuedIds.push(ent.creatureId);
          }
          this.registerCombo(ent.x, ent.y, 65);
          this.spawnFloatingText(ent.x, ent.y - 0.07, t('fx_rescued'), '#ffa6e6', 1.18);
          // La fée libérée vole joyeusement à côté de Zeus quelques secondes !
          s.companions.push({
            x: ent.x,
            y: ent.y,
            life: 3.4,
            maxLife: 3.4,
            phase: Math.random() * 6.28,
          });
          audioManager.playSfx('rescue');
          this.spawnBurst(ent.x, ent.y, '#ff9ee0', 18, 'star');
          this.spawnBurst(ent.x, ent.y, '#98f5ff', 12, 'spark');
          this.syncMissionCount();
        }
      } else if (ent.kind === 'shield_pickup') {
        if (dist < 0.088) {
          ent.collected = true;
          h.shieldActive = true;
          s.score += 35;
          audioManager.playSfx('shield');
          this.spawnFloatingText(ent.x, ent.y - 0.05, t('fx_shield'), '#7df4ff', 1.15);
          this.spawnBurst(ent.x, ent.y, '#7df4ff', 16, 'spark');
          this.spawnShockwave(h.x, h.y, '#7df4ff', 0.16);
        }
      } else if (ent.kind === 'heart_pickup') {
        if (dist < 0.085) {
          ent.collected = true;
          s.hearts = Math.min(s.maxHearts, s.hearts + 1);
          audioManager.playSfx('rescue');
          this.spawnFloatingText(ent.x, ent.y - 0.05, '+1 ♥', '#ff82ae', 1.15);
          this.spawnBurst(ent.x, ent.y, '#ff6b9d', 14, 'star');
        }
      } else if (ent.kind === 'enemy' || ent.kind === 'cloud' || ent.kind === 'dragonfly' || ent.kind === 'crystal_shard' || ent.kind === 'gust_orb') {
        const hitR = isGust ? 0.072 : 0.064;
        if (dist < hitR) {
          if (h.dashTimer > 0) {
            // L'Élan fracasse les ennemis avec panache + micro-hitstop !
            ent.dead = true;
            this.registerCombo(ent.x, ent.y, 25);
            s.shake = 0.28;
            s.hitstop = 0.032;
            audioManager.playSfx('deflect');
            this.spawnBurst(ent.x, ent.y, ent.burstColor || '#9cf0ff', 16, 'star');
            this.spawnShockwave(ent.x, ent.y, ent.burstColor || '#a4f4ff', 0.15);
          } else if (h.invulnTimer <= 0) {
            ent.dead = true;
            this.damageHero();
          }
        }
      }
    }

    if (s.entities.length > 100) {
      s.entities = s.entities.filter((e) => !e.collected && !e.dead);
    }
  }

  updateCompanions(dt) {
    const s = this.state;
    const h = s.hero;
    for (let i = s.companions.length - 1; i >= 0; i--) {
      const c = s.companions[i];
      c.life -= dt;
      if (c.life <= 0) {
        s.companions.splice(i, 1);
        continue;
      }
      const targetX = c.life < 0.7 ? 1.15 : (h.x + 0.08 + Math.cos(s.time * 3 + c.phase) * 0.04);
      const targetY = c.life < 0.7 ? 0.14 : (h.y - 0.10 + Math.sin(s.time * 4.5 + c.phase) * 0.035);
      c.x += (targetX - c.x) * Math.min(1, dt * 4.5);
      c.y += (targetY - c.y) * Math.min(1, dt * 4.5);
      if (Math.random() < dt * 12) {
        s.particles.push({
          kind: 'star',
          x: c.x,
          y: c.y,
          vx: -0.15,
          vy: (Math.random() - 0.5) * 0.05,
          size: 3.5,
          rot: Math.random() * 6.28,
          vrot: 4,
          life: 0.35,
          maxLife: 0.35,
          color: '#ffb0e8',
        });
      }
    }
  }

  updateBoss(dt) {
    const s = this.state;
    const b = s.boss;
    if (b.hitFlash > 0) b.hitFlash = Math.max(0, b.hitFlash - dt);
    if (b.recoilX > 0) b.recoilX = Math.max(0, b.recoilX - dt * 0.25);

    // Entrée majestueuse du boss par la droite
    if (b.x > b.baseX && b.recoilX <= 0) {
      b.x = Math.max(b.baseX, b.x - dt * 0.28);
      return;
    }

    // Mise à jour des phases (2 à 3 phases familiales lisibles avec changement d'intensité)
    const ratio = b.hp / b.maxHp;
    const newPhase = ratio <= 0.34 ? Math.min(b.def.phases, 3) : (ratio <= 0.68 ? 2 : 1);
    if (newPhase > b.phase) {
      b.phase = newPhase;
      s.shake = 0.38;
      s.flashAlpha = 0.22;
      s.flashColor = b.def.orbColor;
      this.spawnShockwave(b.x, b.y, b.def.orbColor, 0.28);
    }

    // Mouvement aérien organique propre à chaque phase (dégagé sous le HUD et haut au-dessus du décor)
    const phaseFactor = 1 + (b.phase - 1) * 0.24;
    const targetY = 0.47 + Math.sin(s.time * 1.18 * phaseFactor) * 0.145 + Math.cos(s.time * 0.72) * 0.03;
    b.vy = (targetY - b.y) * 4.5;
    b.y += b.vy * dt;

    // Légère avancée menaçante pendant la télégraphie, puis retour en garde
    const desiredLunge = b.telegraph > 0 ? -0.045 * (1 - b.telegraph / b.def.telegraphSec) : 0;
    b.lungeX += (desiredLunge - b.lungeX) * Math.min(1, dt * 8);
    b.x = Math.min(0.88, b.baseX + b.recoilX + b.lungeX);

    // Étoiles bonus périodiques pendant le combat pour garder le ciel vivant
    b.bonusStarTimer -= dt;
    if (b.bonusStarTimer <= 0) {
      b.bonusStarTimer = 5.2;
      for (let i = 0; i < 3; i++) {
        s.entities.push({
          id: this._nextEntId++,
          kind: 'star',
          x: 1.08 + i * 0.07,
          y: 0.26 + ((b.patternIdx + i) % 3) * 0.17,
          baseY: 0.42,
          collected: false,
          dead: false,
        });
      }
    }

    // Télégraphie puis salve propre au pattern unique du boss !
    if (b.telegraph > 0) {
      b.telegraph -= dt;
      if (b.telegraph <= 0) {
        this.fireBossVolley(b);
        b.attackTimer = Math.max(1.22, 2.20 - (b.phase - 1) * 0.30);
      }
    } else {
      b.attackTimer -= dt;
      if (b.attackTimer <= 0) {
        b.telegraph = b.def.telegraphSec;
      }
    }
  }

  fireBossVolley(b) {
    const s = this.state;
    const patterns = b.def.patterns || ['fan3'];
    const pat = patterns[b.patternIdx % patterns.length];
    const baseSpeed = (b.def.orbSpeed / 1000) * (1 + (b.phase - 1) * 0.08);

    const pushOrb = (ox, oy, vx, vy, reflectable, extra = {}) => {
      s.projectiles.push({
        x: ox,
        y: oy,
        vx,
        vy,
        baseVy: vy,
        color: b.def.orbColor,
        reflectable,
        reflected: false,
        age: 0,
        waveAmp: extra.waveAmp || 0,
        waveFreq: extra.waveFreq || 0,
        wavePhase: extra.wavePhase || 0,
      });
    };

    if (pat === 'wave_stream' || pat === 'zig_orbs' || pat === 'root_wave') {
      // Vague sinusoïdale fluide (2–3 orbes ondulantes + 1 orbe dorée guidée vers Zeus)
      const count = 2 + b.phase;
      for (let i = 0; i < count; i++) {
        const isRef = i === Math.floor(count / 2);
        const offset = (i - (count - 1) / 2) * 0.11;
        pushOrb(
          b.x - 0.08 - i * 0.025,
          Math.max(0.20, Math.min(0.70, b.y + offset)),
          -baseSpeed * (isRef ? 0.96 : 1.02),
          isRef ? (s.hero.y - b.y) * 0.30 : 0,
          isRef,
          { waveAmp: isRef ? 0.06 : 0.16, waveFreq: 5.2, wavePhase: i * 1.1 }
        );
      }
    } else if (pat === 'crystal_ring' || pat === 'sand_rings' || pat === 'celestial_crown') {
      // Couronne d'orbes qui s'écarte gracieusement avec 2 orbes dorées renvoyables !
      const count = 4 + (b.phase >= 3 ? 2 : 0);
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        const isRef = i === 0 || i === Math.floor(count / 2);
        pushOrb(
          b.x - 0.09 + Math.cos(ang) * 0.04,
          Math.max(0.18, Math.min(0.72, b.y + Math.sin(ang) * 0.06)),
          -baseSpeed * 0.95 + Math.cos(ang) * 0.07,
          Math.sin(ang) * 0.22 + (isRef ? (s.hero.y - b.y) * 0.22 : 0),
          isRef
        );
      }
    } else if (pat === 'twilight_rain' || pat === 'aurora_curtain' || pat === 'dive_feathers') {
      // Rideau diagonal élégant + orbe dorée directe au centre
      const count = 3 + b.phase;
      for (let i = 0; i < count; i++) {
        const isRef = i === 1;
        const startY = 0.20 + (i / Math.max(1, count - 1)) * 0.50;
        pushOrb(
          b.x - 0.07 - i * 0.03,
          startY,
          -baseSpeed * (1.06 - i * 0.04),
          isRef ? (s.hero.y - startY) * 0.38 : (i % 2 === 0 ? 0.05 : -0.05),
          isRef
        );
      }
    } else {
      // Éventail classique équilibré (fan3/4/5, gust_wave, solar_beam_orbs, phoenix_arc, seed_barrage)
      const count = 2 + b.phase;
      const reflectIndex = Math.floor(count / 2);
      for (let i = 0; i < count; i++) {
        const spread = (i - (count - 1) / 2) * 0.22;
        const isReflect = i === reflectIndex || (count >= 4 && i === 0);
        const aimY = isReflect ? (s.hero.y - b.y) * 0.45 : spread;
        pushOrb(
          b.x - 0.08,
          b.y + spread * 0.22,
          -baseSpeed,
          aimY * 0.65,
          isReflect
        );
      }
    }
    b.patternIdx++;
  }

  updateProjectiles(dt) {
    const s = this.state;
    const h = s.hero;
    const b = s.boss;
    let promptReady = false;

    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const p = s.projectiles[i];
      p.age = (p.age || 0) + dt;
      if (p.reflected && b) {
        // Trajectoire guidée vive vers le boss !
        const dx = b.x - p.x;
        const dy = b.y - p.y;
        const d = Math.max(0.01, Math.hypot(dx, dy));
        p.vx = (dx / d) * 1.24;
        p.vy = (dy / d) * 1.24;
        if (Math.random() < dt * 30) {
          s.particles.push({
            kind: 'spark',
            x: p.x,
            y: p.y,
            vx: -p.vx * 0.15,
            vy: (Math.random() - 0.5) * 0.06,
            size: 4.5,
            life: 0.24,
            maxLife: 0.24,
            color: '#7ef6ff',
          });
        }
      } else if (p.waveAmp) {
        p.vy = (p.baseVy || 0) + Math.cos(p.age * p.waveFreq + p.wavePhase) * p.waveAmp;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.x < -0.1 || p.x > 1.15 || p.y < -0.1 || p.y > 1.1) {
        s.projectiles.splice(i, 1);
        continue;
      }

      if (p.reflected && b) {
        if (Math.hypot(p.x - b.x, p.y - b.y) < 0.135) {
          s.projectiles.splice(i, 1);
          b.hp = Math.max(0, b.hp - 1);
          b.hitFlash = 0.34;
          b.recoilX = 0.065;
          s.shake = 0.52;
          s.hitstop = 0.042;
          s.flashAlpha = 0.22;
          s.flashColor = '#fff2b0';
          s.score += 120;
          s.missionCount = b.maxHp - b.hp;
          audioManager.playSfx('boss_hit');
          this.spawnBurst(b.x, b.y, '#ffe066', 26, 'star');
          this.spawnBurst(b.x, b.y, b.def.orbColor, 18, 'spark');
          this.spawnShockwave(b.x, b.y, '#ffe575', 0.24);
          this.spawnFloatingText(b.x - 0.06, b.y - 0.10, '-1 ★', '#ffe575', 1.25);
          if (b.hp <= 0) {
            this.finishLevel(true);
            return;
          }
        }
      } else {
        const dist = Math.hypot(p.x - h.x, p.y - h.y);
        if (p.reflectable && dist < 0.27 && h.dashCooldown <= 0 && h.dashTimer <= 0) {
          promptReady = true;
        }
        // Zone généreuse (onde de choc d'Élan devant le museau) pour renvoyer l'orbe dorée !
        if (h.dashTimer > 0 && p.reflectable && dist < 0.22) {
          p.reflected = true;
          p.waveAmp = 0;
          s.score += 55;
          s.shake = 0.34;
          s.hitstop = 0.040;
          audioManager.playSfx('deflect');
          this.spawnBurst(p.x, p.y, '#7bf0ff', 20, 'star');
          this.spawnShockwave(p.x, p.y, '#7bf0ff', 0.18);
          this.spawnFloatingText(p.x, p.y - 0.06, t('fx_reflected'), '#7ef8ff', 1.18);
        } else if (h.dashTimer > 0 && dist < 0.085) {
          s.projectiles.splice(i, 1);
          this.spawnBurst(p.x, p.y, '#ffffff', 9, 'spark');
        } else if (dist < 0.055 && h.invulnTimer <= 0) {
          s.projectiles.splice(i, 1);
          this.damageHero();
        }
      }
    }
    s.reflectPromptActive = promptReady;
  }

  updateParticles(dt) {
    const pts = this.state.particles;
    for (let i = pts.length - 1; i >= 0; i--) {
      const p = pts[i];
      p.life -= dt;
      if (p.life <= 0) {
        pts.splice(i, 1);
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.vrot) p.rot = (p.rot || 0) + p.vrot * dt;
      }
    }
  }

  updateFloatingTexts(dt) {
    const arr = this.state.floatingTexts;
    for (let i = arr.length - 1; i >= 0; i--) {
      const ft = arr[i];
      ft.life -= dt;
      if (ft.life <= 0) {
        arr.splice(i, 1);
      } else {
        ft.y += ft.vy * dt;
        ft.vy *= 0.96;
      }
    }
  }

  syncMissionCount() {
    const s = this.state;
    const m = s.level.missionType;
    if (m === 'collect_stars' || m === 'speed_run') s.missionCount = s.starsCollected;
    else if (m === 'collect_gems') s.missionCount = s.gemsCollected;
    else if (m === 'cloud_rings') s.missionCount = s.ringsCleared;
    else if (m === 'rescue_fairies') s.missionCount = s.fairiesRescued;
    else if (m === 'follow_guide') s.missionCount = s.guideOrbs;
    else if (m === 'route_choice' || m === 'precision_no_dash') s.missionCount = s.starsCollected + s.gemsCollected;
  }

  damageHero() {
    const s = this.state;
    const h = s.hero;
    // Si un Bouclier Céleste est actif, il absorbe le coup !
    if (h.shieldActive) {
      h.shieldActive = false;
      h.shieldPopTimer = 0.45;
      h.invulnTimer = 1.45;
      s.shake = 0.35;
      audioManager.playSfx('deflect');
      this.spawnShockwave(h.x, h.y, '#7df4ff', 0.22);
      this.spawnBurst(h.x, h.y, '#9cf8ff', 18, 'star');
      return;
    }

    s.combo = 0;
    s.comboTimer = 0;
    s.hearts = Math.max(0, s.hearts - 1);
    h.invulnTimer = 1.65;
    s.shake = 0.65;
    s.flashAlpha = 0.24;
    s.flashColor = '#ff6b98';
    audioManager.playSfx('hurt');
    this.spawnBurst(h.x, h.y, '#ff7597', 18, 'spark');
    if (s.hearts <= 0) {
      this.finishLevel(false);
    }
  }

  evaluateEndOfFlight() {
    const s = this.state;
    const lv = s.level;
    this.syncMissionCount();

    let won = s.hearts > 0;
    if (lv.missionType === 'storm_dodge') {
      won = s.hearts >= lv.minHearts;
    } else if (lv.missionType === 'precision_no_dash') {
      won = !s.usedDash && s.missionCount >= lv.targetCount;
    } else if (lv.targetCount > 0) {
      won = s.missionCount >= lv.targetCount;
    }
    this.finishLevel(won);
  }

  finishLevel(won) {
    if (!this.state || this.state.finished) return;
    this.state.finished = true;
    this.running = false;
    const s = this.state;
    const stars = won
      ? (s.hearts >= s.maxHearts ? 3 : (s.hearts >= 2 ? 2 : 1))
      : 0;
    if (won) audioManager.playSfx('victory');
    this.cb.onFinish?.({
      won,
      stars,
      score: Math.round(s.score + s.hearts * 50),
      level: s.level,
      world: s.world,
      rescuedIds: s.rescuedIds,
      relicId: won && s.level.isBoss ? s.world.relicId : null,
      starsCollected: s.starsCollected,
      gemsCollected: s.gemsCollected,
      ringsCleared: s.ringsCleared,
      maxCombo: s.maxCombo,
    });
  }
}
