// AéroPistils : Brigade des Nuages — Moteur Shoot'em Up Vertical 2.5D/3D HD 60 FPS
// - Zone de combat logique 540x960 (portrait 9:16 natif) + panorama aérien plein écran 16:9 sur PC !
// - Tactile ultra-fluide (glisser au doigt avec offset confort + option joystick) + Souris + Clavier + Manette.
// - Mécanique signature : Prismes de Nuage (Éventail, Drones pétales, Bouclier cristallin, Rayon perçant) + Tempête de Pétales.
// - 8 ennemis mécaniques expressifs + 10 Boss uniques à 3 phases & points faibles visibles + obstacles météo par monde.

import { getWorldById } from '../levels/worlds10.js';
import { getBossByWorld } from '../levels/bosses10.js';
import { ENEMY_TYPES, getLevelById } from '../levels/levels100.js';
import { getPlaneById, getEffectivePlaneStats } from '../data/planes.js';
import { getCachedImage, preloadWorldAssets } from './assetLoader.js';
import { audioManager } from '../audio/audioManager.js';

export const PLAY_W = 540;
export const PLAY_H = 960;

export class AeroGameEngine {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.callbacks = callbacks;

    this.running = false;
    this.paused = false;
    this.rafId = 0;
    this.lastTs = 0;

    // Viewport dynamique (portrait 9:16 OU PC 16:9 plein écran)
    this.viewW = PLAY_W;
    this.viewH = PLAY_H;
    this.playX = 0;
    this.playY = 0;
    this.scale = 1;
    this.dpr = 1;

    // État partie
    this.state = 'idle'; // 'idle' | 'playing' | 'boss_intro' | 'victory' | 'defeat'
    this.level = getLevelById(1);
    this.world = getWorldById(1);
    this.bossDef = getBossByWorld(1);
    this.planeDef = getPlaneById('corolle01');
    this.planeSkin = this.planeDef.skins[0];
    this.stats = getEffectivePlaneStats('corolle01', {});

    this.elapsed = 0;
    this.scrollY = 0;
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.enemiesDestroyed = 0;
    this.prismsCollected = 0;
    this.tookDamage = false;
    this.nextWaveIdx = 0;
    this.bossIntroTimer = 0;
    this.screenShake = 0;
    this.specialFlash = 0;
    this.damageFlash = 0;
    this.secondChanceUsed = false;

    this.player = this.makeInitialPlayer();
    this.enemies = [];
    this.boss = null;
    this.playerBullets = [];
    this.enemyBullets = [];
    this.prisms = [];
    this.hazards = [];
    this.particles = [];
    this.ambient = [];
    this.clouds = [];
    this.floatingTexts = [];

    // Entrées (tactile + souris + clavier + manette)
    this.keys = new Set();
    this.pointerActive = false;
    this.pointerId = null;
    this.pointerIsTouch = false;
    this.dragOffsetX = 0;
    this.dragOffsetY = 0;
    this.targetX = PLAY_W / 2;
    this.targetY = PLAY_H - 165;
    this.joystickVec = { x: 0, y: 0, active: false };
    this.autoFire = true;

    // Caches offscreen haute performance (garantit 60 FPS réels sur mobile & PC sans aucun dégradé recréé par frame)
    this._bgCacheKey = '';
    this._sideBgCanvas = null;
    this._tileCanvas = null;
    this._tileLogicalW = 0;
    this._tileLogicalH = 0;
    this._seamCanvas = null;
    this._cloudPuffCanvas = null;
    this._cloudPuffTint = '';
    this._glowCache = new Map();
    this._enemyBulletCache = new Map();
    this._playerBulletCache = new Map();
    this._mipCache = new Map();
    this._prismGlowCanvas = null;
    this._droneOrbCanvas = null;
    this._flameCanvas = null;

    this.initAmbientEntities();
    this.bindInputs();
    this.resize();
    this._initFpsOverlay();
  }

  _initFpsOverlay() {
    try {
      if (typeof window === 'undefined' || !new URLSearchParams(window.location.search).has('fps')) return;
      const el = document.createElement('div');
      el.id = 'aero-fps-badge';
      el.dir = 'ltr';
      el.style.cssText = 'position:fixed;bottom:6px;left:6px;z-index:9999;padding:3px 8px;border-radius:6px;background:rgba(10,20,44,0.78);border:1px solid rgba(255,224,130,0.65);color:#ffe999;font:700 12px/1.2 monospace;pointer-events:none;direction:ltr;';
      el.textContent = '-- FPS';
      document.body.appendChild(el);
      this._fpsBadgeEl = el;
    } catch {}
  }

  makeInitialPlayer() {
    return {
      x: PLAY_W / 2,
      y: PLAY_H - 165,
      vx: 0,
      vy: 0,
      bank: 0,
      radius: 14, // hitbox juste et précise au cœur du cockpit
      hp: 3,
      maxHp: 3,
      invuln: 0,
      fireCd: 0,
      specialCharge: 25, // 0..100
      shieldHits: 0,
      shieldTimer: 0,
      fanTimer: 0,
      fanLevel: 0,
      droneTimer: 0,
      beamTimer: 0,
      droneAngle: 0,
    };
  }

  initAmbientEntities() {
    this.clouds = [];
    for (let i = 0; i < 14; i++) {
      this.clouds.push({
        x: Math.random() * 1400 - 430,
        y: Math.random() * PLAY_H,
        r: 42 + Math.random() * 75,
        speed: 22 + Math.random() * 38,
        alpha: 0.16 + Math.random() * 0.24,
        layer: i % 2,
      });
    }
    this.ambient = [];
    for (let i = 0; i < 38; i++) {
      this.ambient.push({
        x: Math.random() * 1400 - 430,
        y: Math.random() * PLAY_H,
        size: 3 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 32,
        vy: 30 + Math.random() * 65,
        phase: Math.random() * Math.PI * 2,
        colorIdx: i % 3,
      });
    }
  }

  resize() {
    const rect = this.canvas.parentElement?.getBoundingClientRect() || { width: window.innerWidth, height: window.innerHeight };
    const cw = Math.max(240, Math.round(rect.width));
    const ch = Math.max(240, Math.round(rect.height));
    // Pleine définition réelle de l'écran (jusqu'à ×3 sur iPhone) : textes, tirs et contours nets.
    // Régulateur : si l'appareil n'arrive pas à tenir 60 images/s, la définition baisse d'un cran (jamais sous ×1,5).
    if (!this._dprCap) this._dprCap = window.__AERO_DPR_MAX || 3;
    this.dpr = Math.min(this._dprCap, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(cw * this.dpr);
    this.canvas.height = Math.round(ch * this.dpr);
    // (redimensionner le canvas remet le contexte à zéro -> on redemande le lissage haute qualité)
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';

    this.scale = Math.min(cw / PLAY_W, ch / PLAY_H);
    this.viewW = cw / this.scale;
    this.viewH = ch / this.scale;
    this.playX = (this.viewW - PLAY_W) / 2;
    this.playY = (this.viewH - PLAY_H) / 2;
    this._bgCacheKey = '';
    if (this._mipCache) this._mipCache.clear();
  }

  screenToPlay(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const sx = (clientX - rect.left) / this.scale;
    const sy = (clientY - rect.top) / this.scale;
    return {
      x: sx - this.playX,
      y: sy - this.playY,
    };
  }

  bindInputs() {
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        if (this.state === 'playing' || this.state === 'boss_intro') e.preventDefault();
      }
      this.keys.add(e.code);
      if ((e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') && this.state === 'playing' && !this.paused) {
        this.triggerSpecial();
      }
      if ((e.code === 'Escape' || e.code === 'KeyP') && (this.state === 'playing' || this.state === 'boss_intro')) {
        this.callbacks.onTogglePause?.();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.button === 2) return;
      audioManager.unlock();
      if (this.state !== 'playing' && this.state !== 'boss_intro') return;
      this.pointerActive = true;
      this.pointerId = e.pointerId;
      this.pointerIsTouch = e.pointerType === 'touch';
      const p = this.screenToPlay(e.clientX, e.clientY);
      if (this.pointerIsTouch) {
        // Glisser 100 % relatif : le pouce peut se poser N'IMPORTE OÙ (même sur les côtés en mode couché)
        // et l'avion suit le mouvement du doigt sans jamais sauter ni se cacher sous le pouce.
        this.dragOffsetX = this.player.x - p.x;
        this.dragOffsetY = this.player.y - p.y;
      } else {
        this.dragOffsetX = 0;
        this.dragOffsetY = 0;
      }
      this.targetX = this.clampX(p.x + this.dragOffsetX);
      this.targetY = this.clampY(p.y + this.dragOffsetY);
      this._lastTouchPlay = p;
      try { this.canvas.setPointerCapture(e.pointerId); } catch {}
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.pointerActive || e.pointerId !== this.pointerId) return;
      const p = this.screenToPlay(e.clientX, e.clientY);
      if (this.pointerIsTouch && this._lastTouchPlay) {
        // Déplacement par différence : aucune zone morte quand l'avion touche un bord puis repart
        this.targetX = this.clampX(this.targetX + (p.x - this._lastTouchPlay.x));
        this.targetY = this.clampY(this.targetY + (p.y - this._lastTouchPlay.y));
        this._lastTouchPlay = p;
      } else {
        this.targetX = this.clampX(p.x + this.dragOffsetX);
        this.targetY = this.clampY(p.y + this.dragOffsetY);
      }
    });

    const releasePointer = (e) => {
      if (this.pointerId === e.pointerId) {
        this.pointerActive = false;
        this.pointerId = null;
      }
    };
    this.canvas.addEventListener('pointerup', releasePointer);
    this.canvas.addEventListener('pointercancel', releasePointer);
  }

  setJoystickVector(dx, dy, active) {
    this.joystickVec = { x: dx, y: dy, active };
  }

  clampX(x) {
    return Math.max(46, Math.min(PLAY_W - 46, x));
  }

  clampY(y) {
    return Math.max(130, Math.min(PLAY_H - 96, y));
  }

  getBossVisualScale(def) {
    const targetW = Math.min(430, Math.round(def.width * 1.48));
    return targetW / def.width;
  }

  async startLevel(levelId, saveData) {
    this.level = getLevelById(levelId);
    this.world = getWorldById(this.level.worldId);
    this.bossDef = getBossByWorld(this.level.worldId);
    this.planeDef = getPlaneById(saveData.selectedPlane);
    const skinId = saveData.planeSkins?.[this.planeDef.id] || 'classic';
    this.planeSkin = this.planeDef.skins.find((s) => s.id === skinId) || this.planeDef.skins[0];
    this.stats = getEffectivePlaneStats(this.planeDef.id, saveData.upgrades);
    this.autoFire = saveData.settings?.autoFire !== false;

    await preloadWorldAssets(this.world.bg, this.bossDef.sprite);

    this.elapsed = 0;
    this.scrollY = 0;
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.enemiesDestroyed = 0;
    this.prismsCollected = 0;
    this.tookDamage = false;
    this.nextWaveIdx = 0;
    this.bossIntroTimer = 0;
    this.screenShake = 0;
    this.specialFlash = 0;
    this.damageFlash = 0;
    this.secondChanceUsed = false;

    this.player = this.makeInitialPlayer();
    this.player.hp = this.stats.maxHp;
    this.player.maxHp = this.stats.maxHp;
    this.targetX = this.player.x;
    this.targetY = this.player.y;

    this.enemies = [];
    this.boss = null;
    this.playerBullets = [];
    this.enemyBullets = [];
    this.prisms = [];
    this.hazards = [];
    this.particles = [];
    this.floatingTexts = [];

    this.paused = false;
    this.state = 'playing';
    this._sideBgDirty = true;
    audioManager.playContextMusic(this.world.id, false, { forceNew: true, crossfadeMs: 650 });
    this.callbacks.onHudUpdate?.(this.getHudSnapshot());

    if (!this.running) {
      this.running = true;
      this.lastTs = performance.now();
      this.loop(this.lastTs);
    }
  }

  grantSecondChance() {
    if (this.state !== 'defeat') return;
    this.secondChanceUsed = true;
    this.player.hp = this.player.maxHp;
    this.player.invuln = 3.2;
    this.player.shieldHits = 1;
    this.player.shieldTimer = 10;
    this.enemyBullets = [];
    this.hazards = [];
    this.specialFlash = 0.55;
    this.state = 'playing';
    this.paused = false;
    audioManager.playSfx('special');
    this.callbacks.onHudUpdate?.(this.getHudSnapshot());
  }

  stop() {
    this.state = 'idle';
    this.paused = false;
  }

  setPaused(flag) {
    this.paused = Boolean(flag);
  }

  loop(ts) {
    if (!this.running) return;
    const rawDt = (ts - this.lastTs) / 1000;
    this.lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, rawDt));

    if (!this.paused && (this.state === 'playing' || this.state === 'boss_intro')) {
      this.update(dt);
      this._regulateResolution(rawDt);
      this._trackFps(rawDt);
    }
    // Dans les menus (accueil, carte) le canvas est entièrement caché par l'écran peint :
    // on ne le redessine pas -> batterie et fluidité des menus préservées sur téléphone.
    if (this.state !== 'idle') this.render();
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  _trackFps(rawDt) {
    if (!(rawDt > 0) || rawDt > 0.25) return;
    this._fpsSum = (this._fpsSum || 0) + rawDt;
    this._fpsN = (this._fpsN || 0) + 1;
    if (this._fpsSum >= 0.5) {
      const fps = Math.round((this._fpsN / this._fpsSum) * 10) / 10;
      this.currentFps = fps;
      window.__AERO_FPS__ = fps;
      if (this._fpsBadgeEl) {
        this._fpsBadgeEl.textContent = `${fps.toFixed(1)} FPS · ×${this.dpr.toFixed(1)}`;
      }
      this._fpsSum = 0;
      this._fpsN = 0;
    }
  }

  // Mesure rapide sur 30 images (~0,5 s) : si < 55 i/s (avgMs > 18,2 ms) -> baisse la définition d'un cran (×3 → ×2 → ×1,5)
  _regulateResolution(rawDt) {
    if (!(rawDt > 0) || rawDt > 0.25) return; // onglet en arrière-plan, pause système : on ignore
    this._ftSum = (this._ftSum || 0) + rawDt;
    this._ftN = (this._ftN || 0) + 1;
    if (this._ftN < 30) return;
    const avgMs = (this._ftSum / this._ftN) * 1000;
    this._ftSum = 0;
    this._ftN = 0;
    if (avgMs > 18.2 && this.dpr > 1.5) {
      const step = avgMs > 26 ? 1.0 : 0.5;
      this._dprCap = Math.max(1.5, this.dpr - step);
      this.resize();
    }
  }

  updateAmbientOnly(dt) {
    for (const c of this.clouds) {
      c.y += c.speed * dt;
      if (c.y > PLAY_H + c.r) { c.y = -c.r * 1.4; c.x = Math.random() * 1400 - 430; }
    }
    for (const a of this.ambient) {
      a.phase += dt * 2.2;
      a.x += (a.vx + Math.sin(a.phase) * 18) * dt;
      a.y += a.vy * dt;
      if (a.y > PLAY_H + 30) { a.y = -25; a.x = Math.random() * 1400 - 430; }
    }
  }

  update(dt) {
    this.elapsed += dt;
    this.scrollY += this.level.scrollSpeed * dt;
    this.screenShake = Math.max(0, this.screenShake - dt * 18);
    this.specialFlash = Math.max(0, this.specialFlash - dt * 1.6);
    this.damageFlash = Math.max(0, this.damageFlash - dt * 2.4);

    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 0;
    }

    this.updateAmbientOnly(dt);
    this.updatePlayer(dt);

    if (this.state === 'boss_intro') {
      this.bossIntroTimer -= dt;
      if (this.boss) {
        this.boss.y += (338 - this.boss.y) * Math.min(1, dt * 3.5);
      }
      if (this.bossIntroTimer <= 0) {
        this.state = 'playing';
        this.callbacks.onBossIntroEnd?.();
      }
      this.updateParticles(dt);
      this.callbacks.onHudUpdate?.(this.getHudSnapshot());
      return;
    }

    // Spawn des vagues programmées
    while (this.nextWaveIdx < this.level.waves.length && this.elapsed >= this.level.waves[this.nextWaveIdx].time) {
      const wave = this.level.waves[this.nextWaveIdx];
      this.spawnWave(wave);
      this.nextWaveIdx++;
    }

    // Déclenchement du Boss si niveau X-10 et vagues d'intro terminées
    if (this.level.isBoss && !this.boss && this.nextWaveIdx >= this.level.waves.length && this.enemies.length === 0) {
      this.spawnBoss();
    }

    this.updateEnemies(dt);
    this.updateBoss(dt);
    this.updateBullets(dt);
    this.updatePrisms(dt);
    this.updateHazards(dt);
    this.updateParticles(dt);
    this.checkLevelCompletion();

    this.callbacks.onHudUpdate?.(this.getHudSnapshot());
  }

  pollGamepad() {
    try {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const pad of pads) {
        if (!pad) continue;
        const gx = Math.abs(pad.axes[0] || 0) > 0.18 ? pad.axes[0] : 0;
        const gy = Math.abs(pad.axes[1] || 0) > 0.18 ? pad.axes[1] : 0;
        if (pad.buttons?.[1]?.pressed || pad.buttons?.[2]?.pressed || pad.buttons?.[5]?.pressed) {
          this.triggerSpecial();
        }
        return { gx, gy, fire: Boolean(pad.buttons?.[0]?.pressed) };
      }
    } catch {}
    return { gx: 0, gy: 0, fire: false };
  }

  updatePlayer(dt) {
    const p = this.player;
    const prevX = p.x;
    const speed = 355 * this.stats.speed;

    let kx = 0, ky = 0;
    if (this.keys.has('ArrowLeft') || this.keys.has('KeyA') || this.keys.has('KeyQ')) kx -= 1;
    if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) kx += 1;
    if (this.keys.has('ArrowUp') || this.keys.has('KeyW') || this.keys.has('KeyZ')) ky -= 1;
    if (this.keys.has('ArrowDown') || this.keys.has('KeyS')) ky += 1;

    const pad = this.pollGamepad();
    kx += pad.gx;
    ky += pad.gy;

    if (this.joystickVec.active) {
      kx += this.joystickVec.x;
      ky += this.joystickVec.y;
    }

    if (Math.abs(kx) > 0.01 || Math.abs(ky) > 0.01) {
      const len = Math.hypot(kx, ky);
      const nx = len > 1 ? kx / len : kx;
      const ny = len > 1 ? ky / len : ky;
      p.x = this.clampX(p.x + nx * speed * dt);
      p.y = this.clampY(p.y + ny * speed * dt);
      this.targetX = p.x;
      this.targetY = p.y;
    } else if (this.pointerActive) {
      const follow = Math.min(1, dt * 18);
      p.x = this.clampX(p.x + (this.targetX - p.x) * follow);
      p.y = this.clampY(p.y + (this.targetY - p.y) * follow);
    }

    p.vx = (p.x - prevX) / dt;
    const desiredBank = Math.max(-0.28, Math.min(0.28, p.vx * 0.00085));
    p.bank += (desiredBank - p.bank) * Math.min(1, dt * 12);

    p.invuln = Math.max(0, p.invuln - dt);
    p.fanTimer = Math.max(0, p.fanTimer - dt);
    if (p.fanTimer <= 0) p.fanLevel = 0;
    p.droneTimer = Math.max(0, p.droneTimer - dt);
    p.beamTimer = Math.max(0, p.beamTimer - dt);
    if (p.shieldTimer > 0) {
      p.shieldTimer -= dt;
      if (p.shieldTimer <= 0) p.shieldHits = 0;
    }
    p.droneAngle += dt * 4.5;

    // Tir principal fluide (automatique ou maintenu)
    p.fireCd -= dt;
    const wantsFire = this.autoFire || this.pointerActive || this.joystickVec.active || pad.fire || this.keys.has('KeyJ');
    if (wantsFire && p.fireCd <= 0 && this.state === 'playing') {
      this.firePlayerVolley();
      p.fireCd = Math.max(0.085, 0.165 / this.stats.fireRate);
    }
  }

  firePlayerVolley() {
    const p = this.player;
    const dmg = 14 * this.stats.power;
    const color = this.planeDef.shotColor;
    const accent = this.planeDef.shotAccent;

    const pushShot = (x, y, vx, vy, power, radius = 6, piercing = false) => {
      this.playerBullets.push({ x, y, vx, vy, dmg: power, r: radius, color, accent, piercing });
    };

    if (p.beamTimer > 0) {
      // Rayon concentré perçant (Prisme Rubis-Ambre)
      pushShot(p.x, p.y - 52, 0, -980, dmg * 1.95, 11, true);
      pushShot(p.x - 18, p.y - 36, -22, -880, dmg * 0.65, 5, false);
      pushShot(p.x + 18, p.y - 36, 22, -880, dmg * 0.65, 5, false);
    } else if (p.fanTimer > 0) {
      // Tir en éventail 3 puis 5 faisceaux (Prisme Cyan)
      const angles = p.fanLevel >= 2 ? [-0.34, -0.17, 0, 0.17, 0.34] : [-0.22, 0, 0.22];
      for (const a of angles) {
        pushShot(p.x + Math.sin(a) * 22, p.y - 46, Math.sin(a) * 790, -Math.cos(a) * 820, dmg * 0.88, 6.5, false);
      }
    } else {
      // Tir propre à chaque avion de l'escadrille (tous équilibrés)
      if (this.planeDef.shotPattern === 'rapid_needle') {
        pushShot(p.x - 14, p.y - 46, 0, -900, dmg * 0.56, 5, false);
        pushShot(p.x + 14, p.y - 46, 0, -900, dmg * 0.56, 5, false);
      } else if (this.planeDef.shotPattern === 'wave_arc') {
        pushShot(p.x, p.y - 48, 0, -840, dmg * 0.72, 6, false);
        pushShot(p.x - 24, p.y - 34, -65, -800, dmg * 0.48, 5, false);
        pushShot(p.x + 24, p.y - 34, 65, -800, dmg * 0.48, 5, false);
      } else if (this.planeDef.shotPattern === 'heavy_brass') {
        pushShot(p.x, p.y - 50, 0, -760, dmg * 1.25, 8.5, false);
      } else if (this.planeDef.shotPattern === 'solar_tri') {
        pushShot(p.x, p.y - 50, 0, -860, dmg * 0.68, 6.5, false);
        pushShot(p.x - 22, p.y - 36, -40, -830, dmg * 0.46, 5.5, false);
        pushShot(p.x + 22, p.y - 36, 40, -830, dmg * 0.46, 5.5, false);
      } else {
        pushShot(p.x - 14, p.y - 46, 0, -850, dmg * 0.62, 6, false);
        pushShot(p.x + 14, p.y - 46, 0, -850, dmg * 0.62, 6, false);
      }
    }

    // Drones d'escorte pétales (Prisme Émeraude-Or)
    if (p.droneTimer > 0) {
      const dx = 76 + Math.sin(p.droneAngle) * 6;
      const dy = 14 + Math.cos(p.droneAngle) * 7;
      pushShot(p.x - dx, p.y + dy - 18, -18, -860, dmg * 0.58, 5.5, false);
      pushShot(p.x + dx, p.y + dy - 18, 18, -860, dmg * 0.58, 5.5, false);
    }

    if (Math.random() < 0.35) audioManager.playSfx('shoot');
  }

  triggerSpecial() {
    const p = this.player;
    if (this.state !== 'playing' || p.specialCharge < 100) return false;
    p.specialCharge = 0;
    p.invuln = Math.max(p.invuln, 1.8);
    this.specialFlash = 0.85;
    this.screenShake = 8;
    audioManager.playSfx('special');

    // Nettoie tous les projectiles ennemis en les transformant en étincelles de score
    const cleared = this.enemyBullets.length;
    for (const b of this.enemyBullets) {
      this.spawnBurst(b.x, b.y, '#7ef7ff', 4);
    }
    this.enemyBullets = [];
    this.score += cleared * 15;

    // Onde pétales qui inflige de lourds dégâts aux ennemis et au boss sans cacher l'action
    for (let i = 0; i < 36; i++) {
      const a = (Math.PI * 2 * i) / 36;
      this.particles.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(a) * (240 + (i % 3) * 85),
        vy: Math.sin(a) * (240 + (i % 3) * 85),
        life: 0.75,
        maxLife: 0.75,
        size: 8,
        color: i % 2 === 0 ? '#ff8fb8' : '#7ef7ff',
        kind: 'petal',
      });
    }

    for (const e of this.enemies) {
      e.hp -= 120 * this.stats.power;
      e.flash = 0.25;
      this.spawnBurst(e.x, e.y, '#ffd466', 6);
    }
    if (this.boss) {
      this.boss.hp -= 240 * this.stats.power;
      this.boss.flash = 0.25;
      this.spawnBurst(this.boss.x, this.boss.y, '#ffd466', 14);
    }
    return true;
  }

  spawnWave(wave) {
    const def = ENEMY_TYPES[wave.enemyType] || ENEMY_TYPES.drummer;
    const count = wave.count;
    const centerBias = PLAY_W / 2 + wave.laneBias * PLAY_W;
    const prismCarrierIdx = wave.dropPrism ? Math.floor(count / 2) : -1;

    for (let i = 0; i < count; i++) {
      const frac = count === 1 ? 0.5 : i / (count - 1);
      let x = 75 + frac * (PLAY_W - 150);
      let y = -55 - i * 44;
      let vx = 0;

      if (wave.formation === 'v_chevron') {
        const off = i - (count - 1) / 2;
        x = Math.max(58, Math.min(PLAY_W - 58, centerBias + off * 66));
        y = -55 - Math.abs(off) * 44;
      } else if (wave.formation === 'double_column') {
        x = i % 2 === 0 ? 135 : PLAY_W - 135;
        y = -55 - Math.floor(i / 2) * 72;
      } else if (wave.formation === 'diagonal_sweep_l') {
        x = 65 + frac * (PLAY_W - 150);
        y = -50 - i * 52;
        vx = 28;
      } else if (wave.formation === 'diagonal_sweep_r') {
        x = PLAY_W - 65 - frac * (PLAY_W - 150);
        y = -50 - i * 52;
        vx = -28;
      } else if (wave.formation === 'pincer_flanks') {
        x = i % 2 === 0 ? 72 : PLAY_W - 72;
        y = -60 - Math.floor(i / 2) * 68;
        vx = i % 2 === 0 ? 35 : -35;
      } else if (wave.formation === 'crescent_arc') {
        const off = (frac - 0.5) * 2;
        x = PLAY_W / 2 + off * 195;
        y = -55 - (1 - off * off) * 75;
      } else if (wave.formation === 'cross_dash_pair') {
        x = i % 2 === 0 ? -30 : PLAY_W + 30;
        y = 140 + Math.floor(i / 2) * 90;
        vx = i % 2 === 0 ? 190 : -190;
      }

      this.enemies.push({
        type: def.id,
        def,
        x,
        y,
        baseX: x,
        vx,
        vy: def.speed * this.level.speedMult,
        hp: Math.round(def.hp * this.level.hpMult),
        maxHp: Math.round(def.hp * this.level.hpMult),
        r: def.radius,
        age: 0,
        phaseOffset: i * 0.85,
        fireCd: (0.7 + (i % 3) * 0.45) / this.level.fireMult,
        telegraph: 0,
        flash: 0,
        dropPrism: i === prismCarrierIdx ? wave.dropPrism : null,
      });
    }

    // Escorte secondaire variée
    if (wave.escortType && ENEMY_TYPES[wave.escortType]) {
      const ed = ENEMY_TYPES[wave.escortType];
      for (const sx of [110, PLAY_W - 110]) {
        this.enemies.push({
          type: ed.id,
          def: ed,
          x: sx,
          y: -95,
          baseX: sx,
          vx: 0,
          vy: ed.speed * this.level.speedMult,
          hp: Math.round(ed.hp * this.level.hpMult),
          maxHp: Math.round(ed.hp * this.level.hpMult),
          r: ed.radius,
          age: 0,
          phaseOffset: sx * 0.01,
          fireCd: 1.2 / this.level.fireMult,
          telegraph: 0,
          flash: 0,
          dropPrism: null,
        });
      }
    }

    // Événement météo / obstacle propre au monde (toujours télégraphié et esquivable)
    if (wave.triggerHazard) {
      this.spawnWorldHazard();
    }
  }

  spawnWorldHazard() {
    const hType = this.world.hazardType;
    const laneX = 95 + Math.random() * (PLAY_W - 190);
    if (hType === 'solar_beam' || hType === 'ice_shard' || hType === 'magma_plume') {
      // Couloir annoncé pendant 1.35 s avant activation brève
      this.hazards.push({
        kind: hType,
        x: laneX,
        y: 0,
        w: 58,
        timer: 1.35,
        activeTimer: 0.95,
        state: 'telegraph',
      });
    } else if (hType === 'gear_gate' || hType === 'lantern_mine' || hType === 'spore_drift') {
      // Orbe/engrenage dérivant lentement avec grand espace de passage
      this.hazards.push({
        kind: hType,
        x: laneX,
        y: -45,
        vx: (Math.random() - 0.5) * 45,
        vy: 118,
        r: 22,
        rot: 0,
        state: 'drift',
      });
    } else {
      // Brise / courant latéral doux annoncé visuellement (pousse légèrement l'avion sans faire de dégâts)
      this.hazards.push({
        kind: 'wind_stream',
        dir: Math.random() < 0.5 ? -1 : 1,
        timer: 2.8,
        state: 'wind',
      });
    }
  }

  spawnBoss() {
    this.boss = {
      def: this.bossDef,
      x: PLAY_W / 2,
      y: -140,
      hp: this.bossDef.baseHp,
      maxHp: this.bossDef.baseHp,
      phaseIdx: 0,
      age: 0,
      fireCd: 1.1,
      patternIdx: 0,
      flash: 0,
      laserTelegraph: 0,
      laserX: PLAY_W / 2,
      laserActive: 0,
    };
    this.state = 'boss_intro';
    this.bossIntroTimer = 2.1;
    this.enemyBullets = [];
    audioManager.playSfx('boss_alert');
    audioManager.playContextMusic(this.world.id, true, { forceNew: true, crossfadeMs: 700 });
    this.callbacks.onBossIntroStart?.(this.bossDef);
  }

  updateEnemies(dt) {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.age += dt;
      e.flash = Math.max(0, e.flash - dt);

      if (e.hp <= 0) {
        this.destroyEnemy(e);
        this.enemies.splice(i, 1);
        continue;
      }

      // Mouvement propre au comportement de l'ennemi
      const beh = e.def.behavior;
      if (beh === 'sine_weave') {
        e.y += e.vy * dt;
        e.x = this.clampEnemyX(e.baseX + Math.sin(e.age * 3.1 + e.phaseOffset) * 68);
      } else if (beh === 'dive_loop') {
        if (e.age < 1.55) {
          e.y += e.vy * dt;
          e.x += Math.sin(e.age * 2.5 + e.phaseOffset) * 70 * dt;
        } else {
          // Plonge puis remonte élégamment
          e.y -= e.vy * 0.72 * dt;
          e.x += (e.baseX < PLAY_W / 2 ? 1 : -1) * 110 * dt;
        }
      } else if (beh === 'hover_patrol' || beh === 'heavy_cruiser') {
        if (e.y < 185 + (e.phaseOffset % 3) * 38) e.y += e.vy * 1.45 * dt;
        else {
          e.x = this.clampEnemyX(e.baseX + Math.sin(e.age * 1.35 + e.phaseOffset) * 85);
          e.y += 12 * dt;
        }
      } else if (beh === 'stop_and_shoot') {
        if (e.y < 235) e.y += e.vy * 1.35 * dt;
        else if (e.age > 5.2) e.y += e.vy * 1.2 * dt;
      } else if (beh === 'cross_dash') {
        e.x += e.vx * dt;
        e.y += Math.sin(e.age * 4) * 55 * dt + 36 * dt;
      } else {
        e.x += e.vx * dt;
        e.y += e.vy * dt;
      }

      // Tir ennemi (toujours lisible et jamais surchargé)
      if (e.y > 40 && e.y < PLAY_H - 220 && e.x > 25 && e.x < PLAY_W - 25) {
        e.fireCd -= dt;
        if (e.def.shotType === 'telegraph_burst' && e.fireCd < 0.65 && e.fireCd > 0) {
          e.telegraph = 0.65 - e.fireCd;
        } else {
          e.telegraph = 0;
        }
        if (e.fireCd <= 0 && this.enemyBullets.length < 34) {
          this.fireEnemyShot(e);
          e.fireCd = (e.def.fireRate / this.level.fireMult) * (0.9 + Math.random() * 0.25);
        }
      }

      // Collision corps à corps joueur <-> ennemi
      const dist = Math.hypot(e.x - this.player.x, e.y - this.player.y);
      if (dist < e.r * 0.72 + this.player.radius) {
        this.damagePlayer();
        e.hp -= 35;
      }

      // Sortie hors écran
      if (e.y > PLAY_H + 110 || e.y < -220 || e.x < -140 || e.x > PLAY_W + 140) {
        this.enemies.splice(i, 1);
      }
    }
  }

  clampEnemyX(x) {
    return Math.max(42, Math.min(PLAY_W - 42, x));
  }

  fireEnemyShot(e) {
    const speed = 225 * Math.min(1.35, this.level.speedMult);
    const dx = this.player.x - e.x;
    const dy = this.player.y - e.y;
    const baseAngle = Math.atan2(dy, dx);

    const addBullet = (vx, vy, r = 7, style = 'magenta') => {
      this.enemyBullets.push({ x: e.x, y: e.y + e.r * 0.45, vx, vy, r, style });
    };

    const st = e.def.shotType;
    if (st === 'aimed') {
      addBullet(Math.cos(baseAngle) * speed * 1.12, Math.sin(baseAngle) * speed * 1.12, 7, 'coral');
    } else if (st === 'twin') {
      addBullet(-36, speed, 6.5, 'amber');
      addBullet(36, speed, 6.5, 'amber');
    } else if (st === 'fan3') {
      for (const off of [-0.28, 0, 0.28]) {
        addBullet(Math.sin(off) * speed, Math.cos(off) * speed, 7.5, 'magenta');
      }
    } else if (st === 'ring6') {
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI * 2 * k) / 6 + e.age;
        addBullet(Math.cos(a) * speed * 0.85, Math.sin(a) * speed * 0.85, 7, 'violet');
      }
    } else if (st === 'telegraph_burst') {
      for (const off of [-0.36, -0.18, 0, 0.18, 0.36]) {
        addBullet(Math.cos(baseAngle + off) * speed * 1.05, Math.sin(baseAngle + off) * speed * 1.05, 8, 'coral');
      }
    } else {
      addBullet(0, speed, 7, 'magenta');
    }
  }

  updateBoss(dt) {
    const b = this.boss;
    if (!b) return;

    b.age += dt;
    b.flash = Math.max(0, b.flash - dt);

    if (b.hp <= 0) {
      this.defeatBoss();
      return;
    }

    // Passage de phase fluide (Phase 1 → 2 → 3 avec vrai changement de comportement)
    const ratio = b.hp / b.maxHp;
    let newPhase = 0;
    if (ratio <= 0.33) newPhase = 2;
    else if (ratio <= 0.66) newPhase = 1;
    if (newPhase > b.phaseIdx) {
      b.phaseIdx = newPhase;
      this.screenShake = 9;
      this.enemyBullets = []; // Respiration juste à chaque changement de phase !
      this.spawnBurst(b.x, b.y, '#ffd466', 22);
      // Lâche un Prisme de Nuage utile entre les phases pour récompenser le joueur
      const pType = ['fan', 'shield', 'drone', 'beam'][(b.def.id + newPhase) % 4];
      this.spawnPrism(b.x, b.y + 40, pType);
      audioManager.playSfx('boss_alert');
    }

    const phase = b.def.phases[b.phaseIdx];
    const ms = phase.moveStyle;
    if (ms === 'figure_eight') {
      b.x = PLAY_W / 2 + Math.sin(b.age * 1.25) * 84;
      b.y = 338 + Math.sin(b.age * 2.5) * 22;
    } else if (ms === 'zigzag_dash') {
      b.x = PLAY_W / 2 + Math.sin(b.age * 1.85) * 92;
      b.y = 336 + Math.cos(b.age * 1.4) * 20;
    } else if (ms === 'swoop_hover') {
      b.x = PLAY_W / 2 + Math.sin(b.age * 1.1) * 80;
      b.y = 336 + Math.max(0, Math.sin(b.age * 1.7)) * 38;
    } else if (ms === 'pendulum') {
      b.x = PLAY_W / 2 + Math.sin(b.age * 1.05) * 88;
      b.y = 334 + (1 - Math.cos(b.age * 1.05)) * 18;
    } else {
      b.x = PLAY_W / 2 + Math.sin(b.age * 1.0) * 80;
      b.y = 338 + Math.sin(b.age * 1.6) * 16;
    }

    // Gestion du rayon télégraphié du boss
    if (b.laserTelegraph > 0) {
      b.laserTelegraph -= dt;
      if (b.laserTelegraph <= 0) {
        b.laserActive = 0.85;
        audioManager.playSfx('special');
      }
    } else if (b.laserActive > 0) {
      b.laserActive -= dt;
      if (Math.abs(this.player.x - b.laserX) < 32 && this.player.y > b.y) {
        this.damagePlayer();
      }
    }

    // Patterns d'attaques esquivables avec passages de sécurité garantis
    b.fireCd -= dt;
    if (b.fireCd <= 0) {
      const pat = phase.patterns[b.patternIdx % phase.patterns.length];
      b.patternIdx++;
      this.fireBossPattern(b, pat, b.phaseIdx);
      b.fireCd = phase.fireInterval;
    }
  }

  fireBossPattern(b, pat, phaseIdx) {
    const spd = 210 + b.def.worldId * 11 + phaseIdx * 22;
    const addB = (x, y, vx, vy, r = 8, style = 'magenta') => {
      if (this.enemyBullets.length < 48) {
        this.enemyBullets.push({ x, y, vx, vy, r, style });
      }
    };
    const aim = Math.atan2(this.player.y - b.y, this.player.x - b.x);

    if (pat === 'laser_telegraph') {
      b.laserX = Math.max(80, Math.min(PLAY_W - 80, this.player.x));
      b.laserTelegraph = 1.15;
      audioManager.playSfx('boss_alert');
      return;
    }

    if (pat === 'petal_ring_gap' || pat === 'amber_ring_gap' || pat === 'gear_rings') {
      // Anneau avec un couloir d'esquive garanti de 55° !
      const count = 12;
      const gapStart = aim - 0.42;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count;
        const diff = Math.abs(Math.atan2(Math.sin(a - gapStart), Math.cos(a - gapStart)));
        if (diff < 0.48) continue; // couloir sûr garanti !
        addB(b.x, b.y + 20, Math.cos(a) * spd * 0.9, Math.sin(a) * spd * 0.9, 8.5, 'amber');
      }
    } else if (pat === 'bubble_curtain_gap' || pat === 'aurora_curtain') {
      // Rideau horizontal avec 2 larges passages sûrs
      const gapX = 110 + ((b.patternIdx * 137) % (PLAY_W - 220));
      for (let x = 45; x <= PLAY_W - 45; x += 56) {
        if (Math.abs(x - gapX) < 68) continue;
        addB(x, b.y + 45, 0, spd * 0.92, 8.5, 'coral');
      }
    } else if (pat === 'spiral_blossom' || pat === 'vortex_spiral' || pat === 'clock_hands') {
      const arms = 5 + phaseIdx;
      for (let i = 0; i < arms; i++) {
        const a = b.age * 2.4 + (Math.PI * 2 * i) / arms;
        addB(b.x, b.y + 18, Math.cos(a) * spd * 0.92, Math.sin(a) * spd * 0.92, 8, 'violet');
      }
    } else if (pat === 'turbine_twin' || pat === 'rotor_streams' || pat === 'side_volley') {
      for (const sx of [-78, 78]) {
        for (const off of [-0.22, 0, 0.22]) {
          addB(b.x + sx, b.y + 12, Math.sin(off) * spd, Math.cos(off) * spd * 1.05, 8, 'magenta');
        }
      }
    } else if (pat === 'summon_scarabs' || pat === 'summon_origami' || pat === 'summon_darts') {
      const et = pat === 'summon_scarabs' ? 'scarab' : (pat === 'summon_origami' ? 'origami' : 'dart');
      if (this.enemies.length < 4) {
        const def = ENEMY_TYPES[et];
        for (const sx of [b.x - 110, b.x + 110]) {
          this.enemies.push({
            type: et, def, x: Math.max(50, Math.min(PLAY_W - 50, sx)), y: b.y + 20,
            baseX: sx, vx: 0, vy: def.speed * 0.95, hp: Math.round(def.hp * 0.9), maxHp: Math.round(def.hp * 0.9),
            r: def.radius, age: 0, phaseOffset: sx * 0.02, fireCd: 1.4, telegraph: 0, flash: 0, dropPrism: null,
          });
        }
      }
    } else if (pat === 'prism_drop_wave') {
      this.spawnPrism(b.x, b.y + 50, ['fan', 'drone', 'beam'][b.patternIdx % 3]);
      for (const off of [-0.35, 0, 0.35]) {
        addB(b.x, b.y + 22, Math.cos(aim + off) * spd, Math.sin(aim + off) * spd, 8, 'coral');
      }
    } else {
      // Éventail ciblé lisible
      const spread = [-0.42, -0.21, 0, 0.21, 0.42];
      for (const off of spread) {
        addB(b.x, b.y + 28, Math.cos(aim + off) * spd, Math.sin(aim + off) * spd, 8.5, 'magenta');
      }
    }
  }

  updateBullets(dt) {
    // Projectiles joueur
    for (let i = this.playerBullets.length - 1; i >= 0; i--) {
      const b = this.playerBullets[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.y < -40 || b.x < -30 || b.x > PLAY_W + 30) {
        this.playerBullets.splice(i, 1);
        continue;
      }

      let consumed = false;
      // Touche ennemis
      for (let j = this.enemies.length - 1; j >= 0; j--) {
        const e = this.enemies[j];
        if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + b.r) {
          const shielded = e.def.hasFrontShield && b.y > e.y && !b.piercing;
          e.hp -= shielded ? b.dmg * 0.45 : b.dmg;
          e.flash = 0.08;
          this.spawnSpark(b.x, b.y, shielded ? '#72f6ff' : '#ffe066');
          if (!b.piercing) { consumed = true; break; }
        }
      }

      // Touche Boss & Points Faibles visibles (coups critiques x1.65 !)
      if (!consumed && this.boss && this.state === 'playing') {
        const boss = this.boss;
        const bScale = this.getBossVisualScale(boss.def);
        let hitWeak = false;
        for (const wp of boss.def.weakPoints) {
          if (Math.hypot(b.x - (boss.x + wp.ox * bScale), b.y - (boss.y + wp.oy * bScale)) < wp.r * Math.min(1.25, bScale) + b.r) {
            boss.hp -= b.dmg * 1.65;
            boss.flash = 0.09;
            this.score += 18;
            this.player.specialCharge = Math.min(100, this.player.specialCharge + 0.55 * this.stats.specialCharge);
            this.spawnSpark(b.x, b.y, '#7ef7ff');
            hitWeak = true;
            break;
          }
        }
        if (!hitWeak && Math.abs(b.x - boss.x) < boss.def.width * bScale * 0.38 && Math.abs(b.y - boss.y) < boss.def.height * bScale * 0.36) {
          boss.hp -= b.dmg;
          boss.flash = 0.06;
          this.score += 8;
          this.player.specialCharge = Math.min(100, this.player.specialCharge + 0.3 * this.stats.specialCharge);
          this.spawnSpark(b.x, b.y, '#ffe066');
          hitWeak = true;
        }
        if (hitWeak && !b.piercing) consumed = true;
      }

      if (consumed) this.playerBullets.splice(i, 1);
    }

    // Projectiles ennemis
    for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
      const b = this.enemyBullets[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.y > PLAY_H + 40 || b.y < -40 || b.x < -40 || b.x > PLAY_W + 40) {
        this.enemyBullets.splice(i, 1);
        continue;
      }
      if (Math.hypot(b.x - this.player.x, b.y - this.player.y) < b.r * 0.78 + this.player.radius) {
        this.enemyBullets.splice(i, 1);
        this.damagePlayer();
      }
    }
  }

  spawnPrism(x, y, type) {
    this.prisms.push({
      x: Math.max(55, Math.min(PLAY_W - 55, x)),
      y,
      type,
      vy: 96,
      age: 0,
      r: 24,
    });
  }

  updatePrisms(dt) {
    for (let i = this.prisms.length - 1; i >= 0; i--) {
      const pr = this.prisms[i];
      pr.age += dt;
      pr.y += pr.vy * dt;
      pr.x += Math.sin(pr.age * 3.5) * 24 * dt;

      // Légère attraction magnétique quand le joueur prend le risque de s'approcher
      const dist = Math.hypot(pr.x - this.player.x, pr.y - this.player.y);
      if (dist < 105) {
        pr.x += ((this.player.x - pr.x) / Math.max(1, dist)) * 220 * dt;
        pr.y += ((this.player.y - pr.y) / Math.max(1, dist)) * 220 * dt;
      }

      if (dist < pr.r + this.player.radius + 14) {
        this.collectPrism(pr);
        this.prisms.splice(i, 1);
        continue;
      }
      if (pr.y > PLAY_H + 50) this.prisms.splice(i, 1);
    }
  }

  collectPrism(pr) {
    const p = this.player;
    const dur = 11.5 + this.stats.prismDurationBonus;
    this.prismsCollected += 1;
    this.score += 250;
    p.specialCharge = Math.min(100, p.specialCharge + 18 * this.stats.specialCharge);
    audioManager.playSfx('prism');

    if (pr.type === 'fan') {
      p.fanLevel = Math.min(2, p.fanLevel + 1);
      p.fanTimer = dur;
    } else if (pr.type === 'drone') {
      p.droneTimer = dur;
    } else if (pr.type === 'shield') {
      p.shieldHits = Math.min(2, p.shieldHits + 1);
      p.shieldTimer = dur + 4;
    } else if (pr.type === 'beam') {
      p.beamTimer = dur * 0.9;
    }

    this.spawnBurst(pr.x, pr.y, '#7ef7ff', 14);
    this.floatingTexts.push({ x: pr.x, y: pr.y - 16, text: '+250', color: '#7ef7ff', life: 0.9 });
  }

  updateHazards(dt) {
    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      if (h.state === 'telegraph') {
        h.timer -= dt;
        if (h.timer <= 0) h.state = 'active';
      } else if (h.state === 'active') {
        h.activeTimer -= dt;
        if (Math.abs(this.player.x - h.x) < h.w * 0.45) {
          this.damagePlayer();
        }
        if (h.activeTimer <= 0) this.hazards.splice(i, 1);
      } else if (h.state === 'drift') {
        h.x += h.vx * dt;
        h.y += h.vy * dt;
        h.rot += dt * 3;
        if (Math.hypot(h.x - this.player.x, h.y - this.player.y) < h.r + this.player.radius) {
          this.damagePlayer();
          this.spawnBurst(h.x, h.y, '#ffba42', 10);
          this.hazards.splice(i, 1);
          continue;
        }
        if (h.y > PLAY_H + 60) this.hazards.splice(i, 1);
      } else if (h.state === 'wind') {
        h.timer -= dt;
        this.player.x = this.clampX(this.player.x + h.dir * 38 * dt);
        if (h.timer <= 0) this.hazards.splice(i, 1);
      }
    }
  }

  destroyEnemy(e) {
    this.enemiesDestroyed += 1;
    this.combo += 1;
    this.comboTimer = 3.2;
    const pts = Math.round(e.def.score * (1 + Math.min(1.5, this.combo * 0.08)));
    this.score += pts;
    this.player.specialCharge = Math.min(100, this.player.specialCharge + 6.5 * this.stats.specialCharge);
    audioManager.playSfx('pop');

    // Désassemblage mécanique joyeux (engrenages, étincelles, vapeur douce — ZÉRO sang !)
    this.spawnMechanicalDisassembly(e.x, e.y, 12);
    this.floatingTexts.push({ x: e.x, y: e.y - 12, text: `+${pts}`, color: '#ffe57f', life: 0.75 });

    if (e.dropPrism) {
      this.spawnPrism(e.x, e.y, e.dropPrism);
    }
  }

  defeatBoss() {
    const b = this.boss;
    if (!b) return;
    this.boss = null;
    this.enemyBullets = [];
    this.hazards = [];
    this.score += 2500 + b.def.worldId * 450;
    this.screenShake = 14;
    this.specialFlash = 0.75;
    this.spawnMechanicalDisassembly(b.x, b.y, 38);
    audioManager.playSfx('victory');
    this.triggerVictory();
  }

  damagePlayer() {
    const p = this.player;
    if (p.invuln > 0 || this.state !== 'playing') return;

    if (p.shieldHits > 0) {
      p.shieldHits -= 1;
      p.invuln = 1.25;
      this.spawnBurst(p.x, p.y, '#69f0ff', 16);
      audioManager.playSfx('prism');
      return;
    }

    p.hp -= 1;
    p.invuln = 1.85;
    this.tookDamage = true;
    this.combo = 0;
    this.damageFlash = 0.7;
    this.screenShake = 10;
    this.spawnBurst(p.x, p.y, '#ff6b6b', 14);
    audioManager.playSfx('damage');

    if (p.hp <= 0) {
      this.state = 'defeat';
      this.callbacks.onDefeat?.({
        levelId: this.level.id,
        worldId: this.world.id,
        score: this.score,
        canSecondChance: !this.secondChanceUsed,
      });
    }
  }

  checkLevelCompletion() {
    if (this.state !== 'playing') return;
    if (!this.level.isBoss && this.nextWaveIdx >= this.level.waves.length && this.enemies.length === 0) {
      this.triggerVictory();
    }
  }

  triggerVictory() {
    if (this.state === 'victory') return;
    this.state = 'victory';
    this.enemyBullets = [];
    const stars = !this.tookDamage && this.score >= this.level.targetScore3Stars * 0.75
      ? 3
      : (this.player.hp >= 2 ? 2 : 1);
    const coinsEarned = 15 + stars * 5; // Économie serrée : 20–30 pièces (5 sur replay via saveStore)
    audioManager.playSfx('victory');
    this.callbacks.onVictory?.({
      levelId: this.level.id,
      worldId: this.world.id,
      isBoss: this.level.isBoss,
      score: this.score,
      stars,
      coinsEarned,
      enemiesDestroyed: this.enemiesDestroyed,
      prismsCollected: this.prismsCollected,
      noHit: !this.tookDamage,
    });
  }

  spawnSpark(x, y, color) {
    for (let i = 0; i < 4; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 50 + Math.random() * 110;
      this.particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0.22, maxLife: 0.22, size: 3.5, color, kind: 'spark',
      });
    }
  }

  spawnBurst(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const sp = 80 + Math.random() * 170;
      this.particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0.45, maxLife: 0.45, size: 4 + Math.random() * 4, color, kind: 'spark',
      });
    }
  }

  spawnMechanicalDisassembly(x, y, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 60 + Math.random() * 190;
      const kind = i % 3 === 0 ? 'gear' : (i % 3 === 1 ? 'puff' : 'spark');
      this.particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0.62, maxLife: 0.62,
        size: kind === 'puff' ? 12 + Math.random() * 10 : 5 + Math.random() * 5,
        color: kind === 'gear' ? '#f5b841' : (kind === 'puff' ? '#fff7eb' : '#ffdd66'),
        rot: Math.random() * 6,
        kind,
      });
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= 0.96;
      pt.vy *= 0.96;
      if (pt.rot !== undefined) pt.rot += dt * 5;
      if (pt.life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      ft.y -= 42 * dt;
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }
  }

  getHudSnapshot() {
    const p = this.player;
    return {
      levelCode: this.level.code,
      worldId: this.world.id,
      score: this.score,
      hp: p.hp,
      maxHp: p.maxHp,
      specialCharge: Math.round(p.specialCharge),
      shieldHits: p.shieldHits,
      fanTimer: p.fanTimer,
      droneTimer: p.droneTimer,
      beamTimer: p.beamTimer,
      boss: this.boss ? {
        key: this.boss.def.key,
        hpRatio: Math.max(0, this.boss.hp / this.boss.maxHp),
        phase: this.boss.phaseIdx + 1,
      } : null,
      progressRatio: this.level.isBoss
        ? (this.boss ? 1 - this.boss.hp / this.boss.maxHp : 0.1)
        : Math.min(1, this.nextWaveIdx / Math.max(1, this.level.waves.length)),
    };
  }

  // ====================== RENDU 2.5D/3D HD 60 FPS ======================
  render() {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr * this.scale, this.dpr * this.scale);

    // 1. Fond panoramique (flancs statiques dessinés UNE seule fois, couloir central 1:1 60 FPS !)
    this.renderBackdrop(ctx);

    // 2. Plan de jeu centré (540x960) avec léger tremblement d'impact
    const sx = this.screenShake > 0 ? (Math.random() - 0.5) * this.screenShake : 0;
    const sy = this.screenShake > 0 ? (Math.random() - 0.5) * this.screenShake : 0;
    ctx.save();
    ctx.translate(this.playX + sx, this.playY + sy);

    // Clip propre du couloir de jeu (uniquement nécessaire en paysage/PC où viewW > PLAY_W)
    const needsClip = this.viewW > PLAY_W + 4;
    if (needsClip) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, PLAY_W, PLAY_H);
      ctx.clip();
    }

    this.renderHazards(ctx);
    this.renderPrisms(ctx);
    this.renderPlayerBullets(ctx);
    this.renderEnemies(ctx);
    this.renderBoss(ctx);
    this.renderPlayer(ctx);
    this.renderEnemyBullets(ctx);
    this.renderParticles(ctx);
    this.renderFloatingTexts(ctx);

    // Éclat spécial / dégâts
    if (this.specialFlash > 0) {
      ctx.fillStyle = `rgba(190, 248, 255, ${this.specialFlash * 0.35})`;
      ctx.fillRect(0, 0, PLAY_W, PLAY_H);
    }
    if (this.damageFlash > 0) {
      ctx.fillStyle = `rgba(255, 70, 90, ${this.damageFlash * 0.32})`;
      ctx.fillRect(0, 0, PLAY_W, PLAY_H);
    }

    if (needsClip) ctx.restore(); // fin clip
    ctx.restore(); // fin translate playX/Y
    ctx.restore();
  }

  _ensureBackdropCache(bgImg) {
    const w = this.world;
    const tileW = this.viewW > PLAY_W + 40 ? PLAY_W : this.viewW;
    const key = `${w.id}|${this.canvas.width}x${this.canvas.height}|${bgImg ? bgImg.naturalWidth : 0}`;
    if (this._bgCacheKey === key) return;
    this._bgCacheKey = key;

    // 1. Fond panoramique + dégradé ciel pré-rendus en 1:1 pixels réels (0 redimensionnement à chaque frame !)
    const side = document.createElement('canvas');
    side.width = this.canvas.width;
    side.height = this.canvas.height;
    const sctx = side.getContext('2d');
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = 'high';
    const sGrad = sctx.createLinearGradient(0, 0, 0, side.height);
    sGrad.addColorStop(0, w.skyTop);
    sGrad.addColorStop(1, w.skyBottom);
    sctx.fillStyle = sGrad;
    sctx.fillRect(0, 0, side.width, side.height);
    if (bgImg && bgImg.naturalWidth > 0 && this.viewW > PLAY_W + 40) {
      const coverScale = Math.max(side.width / bgImg.naturalWidth, side.height / bgImg.naturalHeight);
      const cw = bgImg.naturalWidth * coverScale;
      const ch = bgImg.naturalHeight * coverScale;
      sctx.globalAlpha = 0.72;
      sctx.drawImage(bgImg, (side.width - cw) / 2, (side.height - ch) / 2, cw, ch);
      sctx.globalAlpha = 1;
      // Voile doux + filets dorés verticaux pré-rendus UNE seule fois dans _sideBgCanvas (0 surdessin/frame !)
      sctx.fillStyle = 'rgba(10, 26, 62, 0.22)';
      sctx.fillRect(0, 0, side.width, side.height);
      const pxS = this.dpr * this.scale;
      const lx = Math.round(this.playX * pxS);
      const rx = Math.round((this.playX + PLAY_W) * pxS);
      const bGrad = sctx.createLinearGradient(0, 0, 0, side.height);
      bGrad.addColorStop(0, 'rgba(255, 224, 130, 0.25)');
      bGrad.addColorStop(0.5, 'rgba(255, 224, 130, 0.75)');
      bGrad.addColorStop(1, 'rgba(255, 224, 130, 0.25)');
      sctx.strokeStyle = bGrad;
      sctx.lineWidth = Math.max(2, Math.round(3 * pxS));
      sctx.beginPath();
      sctx.moveTo(lx - 1, 0); sctx.lineTo(lx - 1, side.height);
      sctx.moveTo(rx + 1, 0); sctx.lineTo(rx + 1, side.height);
      sctx.stroke();
    }
    this._sideBgCanvas = side;
    this._sideBgDirty = true;

    // 2. Tuile de décor pré-scalée à la résolution exacte d'affichage
    if (bgImg && bgImg.naturalWidth > 0) {
      const tileH = Math.ceil(tileW * (bgImg.naturalHeight / bgImg.naturalWidth));
      this._tileLogicalW = tileW;
      this._tileLogicalH = tileH;
      const pxScale = this.dpr * this.scale;
      const tc = document.createElement('canvas');
      tc.width = Math.max(1, Math.ceil(tileW * pxScale));
      tc.height = Math.max(1, Math.ceil(tileH * pxScale));
      const tctx = tc.getContext('2d');
      tctx.imageSmoothingEnabled = true;
      tctx.imageSmoothingQuality = 'high'; // agrandissement le plus net possible, calculé une seule fois
      tctx.drawImage(bgImg, 0, 0, tc.width, tc.height);

      // Raccord invisible entre deux tuiles (plus de ligne coupée net dans le ciel) :
      // le bas de la peinture se fond progressivement dans son haut (fondu enchaîné des VRAIS pixels,
      // aucun dessin ajouté). La tuile raccourcit de la hauteur du fondu.
      const fadePx = Math.round(tc.height * 0.16);
      const loopPx = tc.height - fadePx;
      const sm = document.createElement('canvas');
      sm.width = tc.width;
      sm.height = loopPx;
      const smc = sm.getContext('2d');
      smc.drawImage(tc, 0, 0); // rangées 0 .. H-f
      const strip = document.createElement('canvas');
      strip.width = tc.width;
      strip.height = fadePx;
      const stc = strip.getContext('2d');
      stc.drawImage(tc, 0, loopPx, tc.width, fadePx, 0, 0, tc.width, fadePx); // rangées H-f .. H
      stc.globalCompositeOperation = 'destination-in';
      const fg = stc.createLinearGradient(0, 0, 0, fadePx);
      fg.addColorStop(0, 'rgba(0,0,0,1)');
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      stc.fillStyle = fg;
      stc.fillRect(0, 0, tc.width, fadePx);
      smc.drawImage(strip, 0, 0);
      this._tileCanvas = sm;
      this._tileLogicalH = loopPx / pxScale;

      // 3. Bandeau nuageux de jonction pré-rendu (zéro createRadialGradient par frame !)
      const seamH = 150;
      const sc = document.createElement('canvas');
      sc.width = Math.max(1, Math.ceil(tileW));
      sc.height = seamH;
      const smctx = sc.getContext('2d');
      const seamGrad = smctx.createLinearGradient(0, 0, 0, seamH);
      seamGrad.addColorStop(0, 'rgba(255,255,255,0)');
      seamGrad.addColorStop(0.5, w.cloudTint);
      seamGrad.addColorStop(1, 'rgba(255,255,255,0)');
      smctx.fillStyle = seamGrad;
      smctx.fillRect(0, 0, sc.width, seamH);
      for (let cx = 24; cx <= sc.width - 16; cx += 72) {
        const r = 48 + ((cx * 17) % 24);
        const cg = smctx.createRadialGradient(cx, seamH / 2, 6, cx, seamH / 2, r);
        cg.addColorStop(0, w.cloudTint);
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        smctx.fillStyle = cg;
        smctx.beginPath();
        smctx.arc(cx, seamH / 2, r, 0, Math.PI * 2);
        smctx.fill();
      }
      this._seamCanvas = sc;
    } else {
      this._tileCanvas = null;
      this._seamCanvas = null;
    }

    // 4. Sprite nuage volumétrique pré-rendu
    if (this._cloudPuffTint !== w.cloudTint || !this._cloudPuffCanvas) {
      this._cloudPuffTint = w.cloudTint;
      const cc = document.createElement('canvas');
      cc.width = 96;
      cc.height = 96;
      const cctx = cc.getContext('2d');
      const g = cctx.createRadialGradient(48, 48, 5, 48, 48, 46);
      g.addColorStop(0, w.cloudTint);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      cctx.fillStyle = g;
      cctx.fillRect(0, 0, 96, 96);
      this._cloudPuffCanvas = cc;
    }
  }

  // Même calcul que les filtres CSS hue-rotate() + saturate() (matrices W3C), appliqué une seule fois par tenue.
  _getSkinnedSprite(img, hue, sat) {
    this._skinCache = this._skinCache || new Map();
    const key = `${img.src}|${hue}|${sat}`;
    const hit = this._skinCache.get(key);
    if (hit) return hit;
    const c = document.createElement('canvas');
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const cx = c.getContext('2d', { willReadFrequently: true });
    cx.drawImage(img, 0, 0);
    try {
      const data = cx.getImageData(0, 0, c.width, c.height);
      const a = (hue * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a);
      const H = [
        0.213 + co * 0.787 - si * 0.213, 0.715 - co * 0.715 - si * 0.715, 0.072 - co * 0.072 + si * 0.928,
        0.213 - co * 0.213 + si * 0.143, 0.715 + co * 0.285 + si * 0.140, 0.072 - co * 0.072 - si * 0.283,
        0.213 - co * 0.213 - si * 0.787, 0.715 - co * 0.715 + si * 0.715, 0.072 + co * 0.928 + si * 0.072,
      ];
      const s = sat;
      const S = [
        0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s,
        0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s,
        0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s,
      ];
      const M = [0, 1, 2].flatMap((r) => [0, 1, 2].map((k) => S[r * 3] * H[k] + S[r * 3 + 1] * H[3 + k] + S[r * 3 + 2] * H[6 + k]));
      const d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] === 0) continue;
        const r = d[i], g = d[i + 1], b = d[i + 2];
        d[i] = M[0] * r + M[1] * g + M[2] * b;
        d[i + 1] = M[3] * r + M[4] * g + M[5] * b;
        d[i + 2] = M[6] * r + M[7] * g + M[8] * b;
      }
      cx.putImageData(data, 0, 0);
    } catch {
      // image protégée (ne devrait pas arriver : même origine) -> tenue classique
    }
    this._skinCache.set(key, c);
    return c;
  }

  // Pré-scale HD 1:1 en pixels réels une seule fois par taille : zéro downsampling Lanczos par frame -> 60 FPS réels !
  _getMipSprite(img, drawW, drawH, cacheId = null) {
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (!srcW || !srcH) return img;
    const pxScale = this.dpr * this.scale;
    const pw = Math.max(16, Math.min(srcW, Math.ceil(drawW * pxScale)));
    const ph = Math.max(16, Math.min(srcH, Math.ceil(drawH * pxScale)));
    if (srcW <= pw * 1.12 && srcH <= ph * 1.12) return img;
    const key = `${cacheId || img.src || 'c'}|${pw}x${ph}`;
    let mip = this._mipCache.get(key);
    if (mip) return mip;
    mip = document.createElement('canvas');
    mip.width = pw;
    mip.height = ph;
    const mctx = mip.getContext('2d');
    mctx.imageSmoothingEnabled = true;
    mctx.imageSmoothingQuality = 'high';
    mctx.drawImage(img, 0, 0, pw, ph);
    this._mipCache.set(key, mip);
    return mip;
  }

  _getPrismGlowSprite() {
    if (this._prismGlowCanvas) return this._prismGlowCanvas;
    const c = document.createElement('canvas');
    c.width = 72; c.height = 72;
    const gctx = c.getContext('2d');
    const rg = gctx.createRadialGradient(36, 36, 4, 36, 36, 34);
    rg.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
    rg.addColorStop(0.5, 'rgba(120, 245, 255, 0.45)');
    rg.addColorStop(1, 'rgba(120, 245, 255, 0)');
    gctx.fillStyle = rg;
    gctx.fillRect(0, 0, 72, 72);
    this._prismGlowCanvas = c;
    return c;
  }

  _getDroneOrbSprite() {
    if (this._droneOrbCanvas) return this._droneOrbCanvas;
    const c = document.createElement('canvas');
    c.width = 36; c.height = 36;
    const dctx = c.getContext('2d');
    const dg = dctx.createRadialGradient(18, 18, 2, 18, 18, 15);
    dg.addColorStop(0, '#ffffff');
    dg.addColorStop(0.45, '#5df5b8');
    dg.addColorStop(1, '#f5b841');
    dctx.fillStyle = dg;
    dctx.beginPath();
    dctx.arc(18, 18, 12, 0, Math.PI * 2);
    dctx.fill();
    dctx.strokeStyle = '#fff3b0';
    dctx.lineWidth = 2;
    dctx.stroke();
    this._droneOrbCanvas = c;
    return c;
  }

  _getFlameSprite() {
    if (this._flameCanvas) return this._flameCanvas;
    const c = document.createElement('canvas');
    c.width = 24; c.height = 64;
    const fctx = c.getContext('2d');
    const fg = fctx.createLinearGradient(12, 0, 12, 62);
    fg.addColorStop(0, '#ffffff');
    fg.addColorStop(0.35, '#59f2ff');
    fg.addColorStop(1, 'rgba(40, 150, 255, 0)');
    fctx.fillStyle = fg;
    fctx.beginPath();
    fctx.moveTo(3, 0); fctx.lineTo(21, 0); fctx.lineTo(12, 62); fctx.closePath();
    fctx.fill();
    this._flameCanvas = c;
    return c;
  }

  _getGlowSprite(color) {
    let spr = this._glowCache.get(color);
    if (spr) return spr;
    spr = document.createElement('canvas');
    spr.width = 48;
    spr.height = 48;
    const gctx = spr.getContext('2d');
    const gr = gctx.createRadialGradient(24, 24, 2, 24, 24, 23);
    gr.addColorStop(0, color);
    gr.addColorStop(1, 'rgba(255, 190, 80, 0)');
    gctx.fillStyle = gr;
    gctx.fillRect(0, 0, 48, 48);
    this._glowCache.set(color, spr);
    return spr;
  }

  _getEnemyBulletSprite(style) {
    let spr = this._enemyBulletCache.get(style);
    if (spr) return spr;
    spr = document.createElement('canvas');
    spr.width = 48;
    spr.height = 48;
    const bctx = spr.getContext('2d');
    const outer = style === 'amber' ? '#ff9d2e' : (style === 'violet' ? '#d04bff' : '#ff2e7a');
    const g = bctx.createRadialGradient(24, 24, 3, 24, 24, 22);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.45, outer);
    g.addColorStop(1, 'rgba(255, 46, 122, 0)');
    bctx.fillStyle = g;
    bctx.beginPath();
    bctx.arc(24, 24, 22, 0, Math.PI * 2);
    bctx.fill();
    bctx.strokeStyle = '#380926';
    bctx.lineWidth = 2.2;
    bctx.fillStyle = '#fff5fa';
    bctx.beginPath();
    bctx.arc(24, 24, 8.5, 0, Math.PI * 2);
    bctx.fill();
    bctx.stroke();
    this._enemyBulletCache.set(style, spr);
    return spr;
  }

  _getPlayerBulletSprite(color, accent, piercing) {
    const key = `${color}|${accent}|${piercing ? 1 : 0}`;
    let spr = this._playerBulletCache.get(key);
    if (spr) return spr;
    spr = document.createElement('canvas');
    spr.width = 36;
    spr.height = 68;
    const bctx = spr.getContext('2d');
    bctx.translate(18, 34);
    const len = piercing ? 30 : 22;
    const rx = piercing ? 10 : 6.5;
    const g = bctx.createLinearGradient(0, -len, 0, len * 0.65);
    g.addColorStop(0, accent);
    g.addColorStop(0.55, color);
    g.addColorStop(1, 'rgba(80, 210, 255, 0)');
    bctx.fillStyle = g;
    bctx.beginPath();
    bctx.ellipse(0, 0, rx, len * 0.72, 0, 0, Math.PI * 2);
    bctx.fill();
    bctx.fillStyle = '#ffffff';
    bctx.beginPath();
    bctx.ellipse(0, -3, rx * 0.42, len * 0.34, 0, 0, Math.PI * 2);
    bctx.fill();
    this._playerBulletCache.set(key, spr);
    return spr;
  }

  renderBackdrop(ctx) {
    const w = this.world;
    const bgImg = getCachedImage(w.bg);
    this._ensureBackdropCache(bgImg);

    // Blit 1:1 du fond panoramique + tuile centrale en pixels exacts (0 surdessin, 0 resampling CPU !)
    const pxScale = this.dpr * this.scale;
    const drawXLogical = (this.viewW - this._tileLogicalW) / 2;
    const centerPxX = Math.round(drawXLogical * pxScale);
    const centerPxW = this._tileCanvas ? this._tileCanvas.width : 0;

    // Flancs panoramiques statiques : dessinés UNE seule fois après resize/changement de monde (0 surdessin 60 FPS !)
    if (this._sideBgCanvas && (this._sideBgDirty || !this._tileCanvas)) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
      if (this._tileCanvas && centerPxX > 0) {
        ctx.drawImage(this._sideBgCanvas, 0, 0, centerPxX, this.canvas.height, 0, 0, centerPxX, this.canvas.height);
        const rx = centerPxX + centerPxW;
        const rw = this.canvas.width - rx;
        if (rw > 0) ctx.drawImage(this._sideBgCanvas, rx, 0, rw, this.canvas.height, rx, 0, rw, this.canvas.height);
      } else {
        ctx.drawImage(this._sideBgCanvas, 0, 0);
      }
      ctx.restore();
      this._sideBgDirty = false;
    }

    // Tuile centrale pré-scalée en défilement vertical fluide 1:1 pixels (raccord déjà fondu dans _tileCanvas)
    if (this._tileCanvas) {
      const tileH = this._tileLogicalH;
      const offset = ((this.scrollY * 0.72) % tileH + tileH) % tileH;

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
      const tilePxH = this._tileCanvas.height;
      const offPx = Math.floor(offset * pxScale);
      for (let yPx = offPx - tilePxH; yPx < this.canvas.height + tilePxH; yPx += tilePxH) {
        ctx.drawImage(this._tileCanvas, centerPxX, yPx);
      }
      ctx.restore();
    }

    // Nuages & vie ambiante confinés au couloir actif (préserve les flancs panoramiques sans jamais les redessiner)
    const clipCorridor = this.viewW > PLAY_W + 4;
    if (clipCorridor) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(this.playX, 0, PLAY_W, this.viewH);
      ctx.clip();
    }

    // Rubans d'aurore boréale animés pour le Monde 6
    if (w.ambientType === 'aurora_snow') {
      ctx.save();
      ctx.fillStyle = 'rgba(110, 240, 235, 0.16)';
      ctx.beginPath();
      ctx.moveTo(this.playX, 140 + Math.sin(this.elapsed) * 30);
      ctx.bezierCurveTo(this.playX + PLAY_W * 0.35, 60 + Math.cos(this.elapsed * 0.8) * 45, this.playX + PLAY_W * 0.65, 220 + Math.sin(this.elapsed * 0.7) * 45, this.playX + PLAY_W, 120);
      ctx.lineTo(this.playX + PLAY_W, 290);
      ctx.lineTo(this.playX, 290);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Nuages lumineux volumétriques en parallaxe douce (sprite pré-rendu)
    if (this._cloudPuffCanvas) {
      ctx.save();
      for (const c of this.clouds) {
        const cx = this.playX + c.x;
        if (cx + c.r < this.playX || cx - c.r > this.playX + PLAY_W) continue;
        ctx.globalAlpha = c.alpha;
        ctx.drawImage(this._cloudPuffCanvas, cx - c.r, c.y - c.r, c.r * 2, c.r * 2);
      }
      ctx.restore();
    }

    // Vie ambiante 60 FPS propre à chaque monde (zéro createRadialGradient par frame)
    ctx.save();
    const isGlow = w.ambientType === 'lantern_glow' || w.ambientType === 'fireflies' || w.ambientType === 'forge_embers';
    for (const a of this.ambient) {
      const ax = this.playX + a.x;
      if (ax < this.playX - 24 || ax > this.playX + PLAY_W + 24) continue;
      const col = w.ambientColors[a.colorIdx % w.ambientColors.length];
      if (isGlow) {
        const pulse = 0.65 + 0.35 * Math.sin(a.phase * 2.5);
        const rad = a.size * 3.2;
        ctx.globalAlpha = 0.75 * pulse;
        ctx.drawImage(this._getGlowSprite(col), ax - rad, a.y - rad, rad * 2, rad * 2);
      } else {
        ctx.globalAlpha = 0.78;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(ax, a.y, a.size, a.size * 0.55, a.phase, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    if (clipCorridor) ctx.restore();
  }

  renderPlayer(ctx) {
    if (this.state === 'idle') return;
    const p = this.player;
    if (p.invuln > 0 && Math.floor(p.invuln * 16) % 2 === 0) return;

    ctx.save();
    ctx.translate(p.x, p.y);

    // Ombre portée douce sur les nuages (proportionnée à l'avion agrandi)
    ctx.fillStyle = 'rgba(14, 34, 72, 0.24)';
    ctx.beginPath();
    ctx.ellipse(18, 52, 48, 21, 0, 0, Math.PI * 2);
    ctx.fill();

    // Flammes des réacteurs turquoise lumineux (sprite pré-calculé : 0 createLinearGradient par frame)
    const flameSpr = this._getFlameSprite();
    const flameH = 52 + Math.sin(this.elapsed * 45) * 9;
    ctx.drawImage(flameSpr, -17 - 10, 40, 20, flameH);
    ctx.drawImage(flameSpr, 17 - 10, 40, 20, flameH);

    // Avion HD agrandi fidèle aux références (~32 % de la largeur, hitbox cockpit 14 px intacte)
    ctx.save();
    ctx.rotate(p.bank * 0.42);
    ctx.scale(1 - Math.abs(p.bank) * 0.16, 1);
    const rawImg = getCachedImage(this.planeDef.sprite);
    // Teinte de la tenue pré-calculée UNE fois (marche aussi sur iPhone où ctx.filter n'existe pas, et 0 coût par image)
    const skinKey = this.planeSkin ? `${this.planeDef.sprite}|${this.planeSkin.hue}|${this.planeSkin.sat}` : this.planeDef.sprite;
    const img = rawImg && rawImg.naturalWidth > 0 && this.planeSkin && (this.planeSkin.hue !== 0 || this.planeSkin.sat !== 1)
      ? this._getSkinnedSprite(rawImg, this.planeSkin.hue, this.planeSkin.sat)
      : rawImg;
    if (img && (img.naturalWidth > 0 || img.width > 0) && rawImg.naturalWidth > 0) {
      const drawW = 172;
      const drawH = drawW * (rawImg.naturalHeight / rawImg.naturalWidth);
      const mip = this._getMipSprite(img, drawW, drawH, skinKey);
      ctx.drawImage(mip, -drawW / 2, -drawH / 2, drawW, drawH);
    } else {
      ctx.fillStyle = '#ff7b72';
      ctx.beginPath();
      ctx.moveTo(0, -52); ctx.lineTo(46, 36); ctx.lineTo(-46, 36); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    // Drones d'escorte pétales (sprite pré-calculé)
    if (p.droneTimer > 0) {
      const dx = 76 + Math.sin(p.droneAngle) * 6;
      const dy = 14 + Math.cos(p.droneAngle) * 7;
      const dSpr = this._getDroneOrbSprite();
      ctx.drawImage(dSpr, -dx - 18, dy - 18, 36, 36);
      ctx.drawImage(dSpr, dx - 18, dy - 18, 36, 36);
    }

    // Bouclier d'éther cristallin
    if (p.shieldHits > 0) {
      const pulse = 0.88 + 0.12 * Math.sin(this.elapsed * 8);
      ctx.strokeStyle = '#7bf5ff';
      ctx.lineWidth = 3.5;
      ctx.fillStyle = 'rgba(105, 240, 255, 0.16)';
      ctx.beginPath();
      ctx.arc(0, 0, 74 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  renderEnemies(ctx) {
    for (const e of this.enemies) {
      ctx.save();
      ctx.translate(e.x, e.y);

      // Ombre douce
      ctx.fillStyle = 'rgba(14, 34, 72, 0.22)';
      ctx.beginPath();
      ctx.ellipse(10, e.r + 12, e.r * 0.78, e.r * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      // Télégraphe visuel avant tir lourd
      if (e.telegraph > 0) {
        const g = ctx.createRadialGradient(0, e.r * 0.4, 2, 0, e.r * 0.4, 26);
        g.addColorStop(0, 'rgba(255, 240, 160, 0.95)');
        g.addColorStop(1, 'rgba(255, 75, 110, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, e.r * 0.4, 26, 0, Math.PI * 2);
        ctx.fill();
      }

      const wobble = Math.sin(e.age * 5 + e.phaseOffset) * 0.06;
      ctx.rotate(wobble);

      const img = getCachedImage(e.def.sprite);
      const size = e.r * 3.05;
      if (img && img.naturalWidth > 0) {
        const h = size * (img.naturalHeight / img.naturalWidth);
        const mip = this._getMipSprite(img, size, h, e.def.sprite);
        ctx.drawImage(mip, -size / 2, -h / 2, size, h);
        if (e.flash > 0) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.45;
          ctx.drawImage(mip, -size / 2, -h / 2, size, h);
          ctx.restore();
        }
      } else {
        ctx.fillStyle = '#e09f3e';
        ctx.beginPath();
        ctx.arc(0, 0, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bouclier énergétique visible sur le drone bouclier
      if (e.def.hasFrontShield) {
        ctx.strokeStyle = '#6cf7ff';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(0, 8, e.r * 1.05, 0.2 * Math.PI, 0.8 * Math.PI);
        ctx.stroke();
      }

      // Petite barre de vie propre pour les ennemis lourds / dirigeables entamés
      if (e.maxHp >= 55 && e.hp < e.maxHp) {
        const bw = e.r * 1.4;
        ctx.fillStyle = 'rgba(15, 26, 52, 0.78)';
        ctx.fillRect(-bw / 2, -e.r - 14, bw, 6);
        ctx.fillStyle = '#ff6b8b';
        ctx.fillRect(-bw / 2 + 1, -e.r - 13, (bw - 2) * Math.max(0, e.hp / e.maxHp), 4);
      }

      ctx.restore();
    }
  }

  renderBoss(ctx) {
    const b = this.boss;
    if (!b) return;

    // Télégraphe / rayon laser du boss
    if (b.laserTelegraph > 0) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 224, 102, ${0.45 + 0.45 * Math.sin(this.elapsed * 28)})`;
      ctx.setLineDash([12, 10]);
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(b.laserX, b.y + 40);
      ctx.lineTo(b.laserX, PLAY_H);
      ctx.stroke();
      ctx.restore();
    } else if (b.laserActive > 0) {
      ctx.save();
      const lg = ctx.createLinearGradient(b.laserX - 30, 0, b.laserX + 30, 0);
      lg.addColorStop(0, 'rgba(255, 80, 140, 0)');
      lg.addColorStop(0.25, 'rgba(255, 110, 165, 0.85)');
      lg.addColorStop(0.5, '#ffffff');
      lg.addColorStop(0.75, 'rgba(255, 110, 165, 0.85)');
      lg.addColorStop(1, 'rgba(255, 80, 140, 0)');
      ctx.fillStyle = lg;
      ctx.fillRect(b.laserX - 30, b.y + 30, 60, PLAY_H - b.y);
      ctx.restore();
    }

    ctx.save();
    ctx.translate(b.x, b.y);

    const bScale = this.getBossVisualScale(b.def);
    const drawW = b.def.width * bScale;

    // Ombre majestueuse
    ctx.fillStyle = 'rgba(12, 24, 58, 0.26)';
    ctx.beginPath();
    ctx.ellipse(20, 118, drawW * 0.42, 44, 0, 0, Math.PI * 2);
    ctx.fill();

    const breathe = 1 + Math.sin(b.age * 3.2) * 0.022;
    ctx.scale(breathe, breathe);

    const img = getCachedImage(b.def.sprite);
    if (img && img.naturalWidth > 0) {
      const w = drawW;
      const h = w * (img.naturalHeight / img.naturalWidth);
      const mip = this._getMipSprite(img, w, h, b.def.sprite);
      ctx.drawImage(mip, -w / 2, -h / 2, w, h);
      if (b.flash > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.4;
        ctx.drawImage(mip, -w / 2, -h / 2, w, h);
        ctx.restore();
      }
    }

    // Points faibles lumineux pulsants (positionnés exactement sur le boss agrandi)
    const pulse = 0.55 + 0.45 * Math.sin(b.age * 7);
    for (const wp of b.def.weakPoints) {
      ctx.strokeStyle = `rgba(110, 250, 255, ${0.42 + pulse * 0.45})`;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(wp.ox * bScale, wp.oy * bScale, wp.r * Math.min(1.25, bScale) * (0.72 + pulse * 0.14), 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  renderPlayerBullets(ctx) {
    for (const b of this.playerBullets) {
      const spr = this._getPlayerBulletSprite(b.color, b.accent, b.piercing);
      ctx.drawImage(spr, b.x - 18, b.y - 34, 36, 68);
    }
  }

  renderEnemyBullets(ctx) {
    // Projectiles ennemis à cœur blanc incandescent + aura saturée ultra-lisible sur 100 % des fonds !
    for (const b of this.enemyBullets) {
      const spr = this._getEnemyBulletSprite(b.style);
      const size = b.r * 4.4;
      ctx.drawImage(spr, b.x - size / 2, b.y - size / 2, size, size);
    }
  }

  renderPrisms(ctx) {
    const map = {
      fan: 'assets/sprites/prism_fan.webp',
      drone: 'assets/sprites/prism_drone.webp',
      shield: 'assets/sprites/prism_shield.webp',
      beam: 'assets/sprites/prism_beam.webp',
    };
    const pGlow = this._getPrismGlowSprite();
    for (const pr of this.prisms) {
      ctx.save();
      ctx.translate(pr.x, pr.y);
      const glow = 0.7 + 0.3 * Math.sin(pr.age * 8);
      ctx.globalAlpha = glow;
      ctx.drawImage(pGlow, -36, -36, 72, 72);
      ctx.globalAlpha = 1;

      ctx.rotate(Math.sin(pr.age * 4) * 0.14);
      const img = getCachedImage(map[pr.type]);
      if (img && img.naturalWidth > 0) {
        const s = 54;
        const h = s * (img.naturalHeight / img.naturalWidth);
        const mip = this._getMipSprite(img, s, h, map[pr.type]);
        ctx.drawImage(mip, -s / 2, -h / 2, s, h);
      }
      ctx.restore();
    }
  }

  renderHazards(ctx) {
    for (const h of this.hazards) {
      ctx.save();
      if (h.state === 'telegraph') {
        const a = 0.25 + 0.25 * Math.sin(this.elapsed * 22);
        ctx.fillStyle = `rgba(255, 210, 90, ${a})`;
        ctx.fillRect(h.x - h.w / 2, 0, h.w, PLAY_H);
        ctx.strokeStyle = '#ffdf70';
        ctx.setLineDash([10, 8]);
        ctx.lineWidth = 3;
        ctx.strokeRect(h.x - h.w / 2, 0, h.w, PLAY_H);
      } else if (h.state === 'active') {
        const col = h.kind === 'ice_shard' ? 'rgba(125, 245, 255, 0.78)' : 'rgba(255, 165, 65, 0.78)';
        ctx.fillStyle = col;
        ctx.fillRect(h.x - h.w / 2, 0, h.w, PLAY_H);
      } else if (h.state === 'drift') {
        ctx.translate(h.x, h.y);
        ctx.rotate(h.rot);
        ctx.fillStyle = '#f5b841';
        ctx.strokeStyle = '#4a2b0d';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const ang = (Math.PI * 2 * k) / 8;
          const rad = k % 2 === 0 ? h.r : h.r * 0.68;
          if (k === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (h.state === 'wind') {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
        ctx.lineWidth = 2.5;
        for (let k = 0; k < 5; k++) {
          const y = 180 + k * 145;
          const x0 = ((this.elapsed * 260 * h.dir) % PLAY_W + PLAY_W) % PLAY_W;
          ctx.beginPath();
          ctx.moveTo(x0, y);
          ctx.lineTo(x0 + h.dir * 65, y);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  renderParticles(ctx) {
    for (const pt of this.particles) {
      const alpha = Math.max(0, pt.life / pt.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(pt.x, pt.y);
      if (pt.kind === 'gear') {
        ctx.rotate(pt.rot || 0);
        ctx.fillStyle = pt.color;
        ctx.strokeStyle = '#5c340b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (pt.kind === 'petal') {
        ctx.rotate(Math.atan2(pt.vy, pt.vx));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, pt.size * 1.4, pt.size * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(0, 0, pt.size * alpha + 1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  renderFloatingTexts(ctx) {
    ctx.save();
    ctx.font = '900 20px "Lilita One", sans-serif';
    ctx.textAlign = 'center';
    for (const ft of this.floatingTexts) {
      ctx.globalAlpha = Math.min(1, ft.life * 1.6);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#1b1d3d';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.restore();
  }
}
