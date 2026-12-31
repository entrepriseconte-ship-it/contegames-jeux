/**
 * Nino Skate — Cap sur le Large
 * Moteur 2,5D Canvas HiDPI 60 FPS réels :
 * - Parallaxe vivante 4K sans couture (miroir doux) + atmosphères animées par monde
 * - Physique calibrée sur PHYSICS_REF (100 % des 100 niveaux mathématiquement franchissables)
 * - Commandes exactes : saut court / saut chargé (maintenir puis relâcher), glissade basse, figures en l'air
 * - Animaux amicaux bienveillants (chiens & chats jamais blessés)
 * - Cosmétiques Garage visibles en direct (traînées & reflets)
 * - Scène d'accueil vivante 2,5D (port au soleil levant + mouettes + Nino sur son skate)
 */

import { PHYSICS_REF, getTerrainElevationAt, getWorld } from '../data/worldsAndLevels.js';
import {
  ALL_BG_FILES,
  EXTRA_SPRITE_FILES,
  RIVAL_SKATERS,
  EXTRA_OBSTACLE_CATALOG,
} from '../data/ninoV2Catalog.js';
import { soundEngine } from '../systems/soundEngine.js';

export const WORLD_BG_FILES = ALL_BG_FILES;

const SPRITE_FILES = Object.freeze({
  nino_0: 'assets/sprites/nino_pose_0.webp',
  nino_1: 'assets/sprites/nino_pose_1.webp',
  nino_2: 'assets/sprites/nino_pose_2.webp',
  nino_3: 'assets/sprites/nino_pose_3.webp',
  nino_4: 'assets/sprites/nino_pose_4.webp',
  nino_5: 'assets/sprites/nino_pose_5.webp',
  nino_6: 'assets/sprites/nino_pose_6.webp',
  nino_7: 'assets/sprites/nino_pose_7.webp',
  obs_dog: 'assets/sprites/obs_dog.webp',
  obs_cat: 'assets/sprites/obs_cat.webp',
  obs_ramp: 'assets/sprites/obs_ramp.webp',
  obs_spring_ramp: 'assets/sprites/obs_spring_ramp.webp',
  obs_log: 'assets/sprites/obs_log.webp',
  obs_arch: 'assets/sprites/obs_arch.webp',
  obs_luggage: 'assets/sprites/obs_luggage.webp',
  obs_rope: 'assets/sprites/obs_rope.webp',
  obs_bench: 'assets/sprites/obs_bench.webp',
  obs_bench_only: 'assets/sprites/obs_bench_only.webp',
  obs_car: 'assets/sprites/obs_car.webp',
  obs_barrier: 'assets/sprites/obs_barrier.webp',
  obs_trashcan: 'assets/sprites/obs_trashcan.webp',
  obs_crate: 'assets/sprites/obs_crate.webp',
  obs_root: 'assets/sprites/obs_root.webp',
  obs_awning: 'assets/sprites/obs_awning.webp',
  ui_heart_ruby: 'assets/ui/heart_ruby_3d.webp',
});

const TRICK_LIST = Object.freeze([
  { id: 'grab', key: 'trick.grab', name: 'AIR GRAB', pose: 'nino_4', points: 150, spin: 0.28 },
  { id: 'kickflip', key: 'trick.kickflip', name: 'KICKFLIP', pose: 'nino_5', points: 190, spin: Math.PI * 2 },
  { id: 'star_wave', key: 'trick.wave360', name: 'WAVE 360°', pose: 'nino_4', points: 230, spin: Math.PI * 2 },
  { id: 'ollie_pro', key: 'trick.superOllie', name: 'SUPER OLLIE', pose: 'nino_5', points: 170, spin: -0.35 },
  { id: 'heelflip', key: 'trick.heelflip', name: 'HEELFLIP', pose: 'nino_5', points: 210, spin: -Math.PI * 2 },
  { id: 'indy_grab', key: 'trick.indyGrab', name: 'INDY GRAB', pose: 'nino_4', points: 185, spin: 0.42 },
  { id: 'shuvit', key: 'trick.shuvit', name: 'SHUVIT', pose: 'nino_5', points: 200, spin: Math.PI * 2 },
  { id: 'backflip', key: 'trick.backflip', name: 'BACKFLIP', pose: 'nino_4', points: 280, spin: -Math.PI * 2 },
]);

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export class AssetBank {
  constructor() {
    this.images = new Map();
    this.promises = new Map();
  }

  loadImage(key, src) {
    if (this.images.has(key)) return Promise.resolve(this.images.get(key));
    if (this.promises.has(key)) return this.promises.get(key);

    const p = new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.images.set(key, img);
        resolve(img);
      };
      img.onerror = () => {
        resolve(null);
      };
      img.src = src;
    });
    this.promises.set(key, p);
    return p;
  }

  async preloadCore() {
    const tasks = [];
    for (const [k, src] of Object.entries(SPRITE_FILES)) {
      tasks.push(this.loadImage(k, src));
    }
    // Précharger les 4 jeunes skateurs rivaux pour les courses en parallèle
    for (const rv of RIVAL_SKATERS) {
      tasks.push(this.loadImage(rv.spriteKey, rv.src));
    }
    tasks.push(this.loadImage('world_08_port', WORLD_BG_FILES.world_08_port));
    tasks.push(this.loadImage('world_01_quartier', WORLD_BG_FILES.world_01_quartier));
    await Promise.all(tasks);
  }

  async loadExtraSprites(keys) {
    const tasks = [];
    for (const k of keys) {
      const src = EXTRA_SPRITE_FILES[k];
      if (src) tasks.push(this.loadImage(k, src));
    }
    await Promise.all(tasks);
  }

  loadWorldBg(bgKey) {
    const src = WORLD_BG_FILES[bgKey] || WORLD_BG_FILES.world_01_quartier;
    return this.loadImage(bgKey, src);
  }

  get(key) {
    return this.images.get(key) || null;
  }
}

export class NinoEngine {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    this.callbacks = callbacks;
    this.assets = new AssetBank();

    // Dimensions logiques (hauteur constante 720, largeur adaptative sans bande noire)
    this.vh = 720;
    this.vw = 1280;
    this.dpr = 1;
    this.groundBaseY = 582;

    // État principal
    this.mode = 'home'; // 'home' | 'playing' | 'paused' | 'victory' | 'failed'
    this.running = false;
    this.rafId = null;
    this.lastFrameTs = 0;
    this.elapsedTime = 0;

    // Suivi FPS réels
    this._fpsAccum = 0;
    this._fpsFrames = 0;
    this.currentFps = 60;
    this.fpsSamples = [];

    // Cosmétiques équipés
    this.cosmetics = {
      boards: { id: 'board_wave', primary: '#1E88E5', accent: '#64D2FF', pattern: 'wave' },
      outfits: { id: 'outfit_street', shirt: '#2E93D1', shorts: '#334155', sneakers: '#FF8A3D' },
      helmets: { id: 'helmet_green', shell: '#2BB673', stripe: '#E8FFF2' },
      backpacks: { id: 'pack_classic', body: '#2563EB', trim: '#FBBF24' },
      trails: { id: 'trail_spark', colorA: '#FFF3B0', colorB: '#FF9F1C', style: 'spark' },
    };

    // Niveau courant & entités dynamiques
    this.level = null;
    this.world = getWorld(8);
    this.obstacles = [];
    this.ramps = [];
    this.coins = [];
    this.badges = [];
    this.hearts = [];
    this.rivals = [];
    this.tutorialHints = [];
    this.activeHint = null;
    this.shownHintKeys = new Set();

    // Joueur Nino
    this.player = this._createDefaultPlayer();

    // Caméra & sensations
    this.cameraX = 0;
    this.shakeTime = 0;
    this.shakeMag = 0;
    this.flashAlpha = 0;
    this.flashColor = '#FFF8D6';

    // Particules, popups flottants, décors vivants
    this.particles = [];
    this.popups = [];
    this.ambientEntities = [];
    this.fireworksTimer = 0;

    // Statistiques de course
    this.runStats = this._createEmptyStats();

    // Entrées joueur
    this.input = {
      jumpHeld: false,
      slideHeld: false,
      jumpBufferedTimer: 0,
      slideBufferedTimer: 0,
    };

    // Cache rendu HUD pour éviter de surcharger le DOM
    this._hudEmitTimer = 0;
    this._homeScrollX = 0;

    this._lastCssW = 0;
    this._lastCssH = 0;
    this._onResize = () => {
      this.resize();
      // Sur iPhone Safari/WKWebView, les vraies dimensions après rotation arrivent parfois 120–300 ms après orientationchange
      setTimeout(() => this.resize(), 120);
      setTimeout(() => this.resize(), 320);
    };
    window.addEventListener('resize', this._onResize);
    window.addEventListener('orientationchange', this._onResize);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', this._onResize);
    }
    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this._ro = new ResizeObserver(() => this.resize());
      this._ro.observe(this.canvas.parentElement);
    }
    this.resize();
    this._initAmbientForWorld(8);
  }

  _createDefaultPlayer() {
    return {
      x: 120,
      y: 0, // Hauteur au-dessus du sol (0 = au sol, >0 = en l'air)
      vy: 0, // Vitesse verticale (>0 vers le haut)
      speed: 475,
      baseSpeed: 475,
      speedBoostTimer: 0,
      grounded: true,
      coyoteTimer: 0,
      charging: false,
      chargeTime: 0,
      chargeRatio: 0,
      sliding: false,
      slideTimer: 0,
      tricking: false,
      trickTimer: 0,
      trickDuration: 0.34,
      trickIndex: 0,
      trickCountInAir: 0,
      trickRotation: 0,
      airTime: 0,
      fromRamp: false,
      lastJumpCharged: false,
      stumbleTimer: 0,
      fallTimer: 0,
      fallDuration: 0.85,
      fallRecoveredPopup: false,
      invulnTimer: 0,
      raceRank: 1,
      hearts: 3,
      maxHearts: 3,
      pushCycle: 0,
      squashX: 1,
      squashY: 1,
      slopeAngle: 0,
      trailTimer: 0,
      dustTimer: 0,
      finishCelebration: 0,
    };
  }

  _createEmptyStats() {
    return {
      score: 0,
      coinsCollected: 0,
      coinStreak: 0,
      badgeMask: [false, false, false],
      combo: 0,
      maxCombo: 0,
      chargedJumps: 0,
      airTricks: 0,
      cleanSlides: 0,
      friendlyJumps: 0,
      stumbles: 0,
      timeSec: 0,
      perfectLandings: 0,
      heartsPickedUp: 0,
    };
  }

  async init() {
    await this.assets.preloadCore();
    this._prewarmBeams();
    this._prewarmFxSprites();
    this.startLoop();
  }

  destroy() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('orientationchange', this._onResize);
    if (window.visualViewport) {
      window.visualViewport.removeEventListener('resize', this._onResize);
    }
    if (this._ro) this._ro.disconnect();
  }

  resize() {
    const parent = this.canvas.parentElement;
    const rect = parent ? parent.getBoundingClientRect() : null;
    const vv = window.visualViewport;
    let rawW = (rect && rect.width) || (vv && vv.width) || window.innerWidth || 390;
    let rawH = (rect && rect.height) || (vv && vv.height) || window.innerHeight || 844;
    // Sécurité iOS Safari / WKWebView après rotation portrait -> paysage :
    // si le conteneur garde encore l'ancienne hauteur portrait (ex: 844 px au lieu de 390 px),
    // on force la vraie hauteur visible de l'écran pour ne JAMAIS couper le bas !
    if (window.innerWidth > 0 && rawW > window.innerWidth + 2) rawW = window.innerWidth;
    if (window.innerHeight > 0 && rawH > window.innerHeight + 2) rawH = window.innerHeight;
    if (vv && vv.width > 0 && rawW > vv.width + 2) rawW = vv.width;
    if (vv && vv.height > 0 && rawH > vv.height + 2) rawH = vv.height;

    const cssW = Math.max(320, Math.round(rawW));
    const cssH = Math.max(240, Math.round(rawH));
    const rawDpr = window.devicePixelRatio || 1;
    this._lastCssW = cssW;
    this._lastCssH = cssH;
    this._lastRawDpr = rawDpr;

    // Netteté 4K / Retina optimale (jusqu'à 3× sur iPhone natif), plafonnée à ~3.7M px pour garder 60 FPS réels
    const maxDprForBudget = Math.sqrt(3700000 / Math.max(1, cssW * cssH));
    this.dpr = clamp(Math.min(rawDpr, 3, maxDprForBudget), 1, 3);

    // Échelle TOUJOURS uniforme (0 image étirée) : paysage = hauteur 720 toujours 100 % visible de haut en bas ;
    // portrait = bande de jeu 760×720 à l'échelle exacte + ciel lumineux & sol prolongés sans coupure.
    const aspect = cssW / cssH;
    this.vh = 720;
    this.groundBaseY = 584;
    this.portrait = aspect < 4 / 3;
    if (this.portrait) {
      this.vw = 760;
      this.fullVh = this.vw / aspect;
      // En portrait, sol à 77% de la hauteur : piste bien au centre visuel, commandes tactiles 100 % sous la route !
      const ground = (cssH * 0.77) * (this.fullVh / cssH);
      this.bandOffsetY = clamp(Math.round(ground - this.groundBaseY), 0, Math.max(0, Math.round(this.fullVh - this.vh)));
      this.homeVw = this.vh * aspect;
    } else {
      this.vw = Math.max(960, Math.round(aspect * this.vh));
      this.fullVh = this.vh;
      this.bandOffsetY = 0;
      this.homeVw = this.vw;
    }

    this.canvas.width = Math.round(cssW * this.dpr);
    this.canvas.height = Math.round(cssH * this.dpr);
    // Ne JAMAIS figer style.width / style.height en pixels (casse la rotation portrait <-> paysage sur iPhone iOS !)
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
  }

  setCosmetics(cosmetics) {
    if (cosmetics) {
      this.cosmetics = cosmetics;
    }
  }

  setModeHome() {
    this.mode = 'home';
    this.world = getWorld(8);
    this.level = null;
    this.particles = [];
    this.popups = [];
    this.input.jumpHeld = false;
    this.input.slideHeld = false;
    soundEngine.setRollingState({ active: false, grounded: false, speedRatio: 0 });
    soundEngine.stopChargeSound();
    this.assets.loadWorldBg('world_08_port');
    this._initAmbientForWorld(8);
  }

  async startLevel(level) {
    this.resize();
    this.level = level;
    this.world = getWorld(level.worldId) || getWorld(1);
    // Charger le décor du niveau + uniquement les sprites d'obstacles Pixar utilisés dans ce niveau (ultra rapide)
    const usedSpriteKeys = new Set();
    for (const o of level.obstacles) {
      if (o.spriteKey) usedSpriteKeys.add(o.spriteKey);
    }
    await Promise.all([
      this.assets.loadWorldBg(level.bgKey),
      this.assets.loadExtraSprites(usedSpriteKeys),
    ]);
    // Préparations lourdes faites PENDANT le chargement (jamais pendant la course) : 0 à-coup au départ
    const t0 = performance.now();
    this._getLoopBg(level.bgKey, level.decorMood);
    this._getBandColors(level.bgKey, level.decorMood);
    this._prewarmBeams();
    this._prewarmFxSprites();
    this.lastPrepMs = Math.round(performance.now() - t0);

    this.player = this._createDefaultPlayer();
    this.player.baseSpeed = level.baseSpeed;
    this.player.speed = level.baseSpeed;
    this.player.x = 120;
    this.cameraX = 0;

    this.runStats = this._createEmptyStats();
    this.particles = [];
    this.popups = [];
    this.shownHintKeys.clear();
    this.activeHint = null;
    this.shakeTime = 0;
    this.flashAlpha = 0;

    // Cloner les entités du niveau pour suivi d'état dynamique
    this.obstacles = level.obstacles.map((o) => ({
      ...o,
      passed: false,
      hit: false,
      dodging: false,
      dodgeT: 0,
      animPhase: Math.random() * Math.PI * 2,
      walkOffset: 0,
      slideRewarded: false,
      friendlyRewarded: false,
    }));

    this.ramps = level.ramps.map((r) => ({
      ...r,
      used: false,
    }));

    this.coins = level.coins.map((c) => ({
      ...c,
      collected: false,
      bobPhase: c.x * 0.015,
    }));

    this.badges = level.badges.map((b) => ({
      ...b,
      collected: false,
      bobPhase: b.index * 1.6,
    }));

    this.hearts = (level.hearts || []).map((h, idx) => ({
      ...h,
      collected: false,
      bobPhase: idx * 2.1 + 0.7,
    }));

    // Course en parallèle avec 3 autres jeunes skateurs !
    const lvlNum = Number(level.id) || 1;
    const startOffsets = [180, 290, 410];
    this.rivals = [0, 1, 2].map((slot) => {
      const def = RIVAL_SKATERS[(lvlNum + slot) % RIVAL_SKATERS.length];
      return {
        ...def,
        x: 120 + startOffsets[slot],
        y: 0,
        vy: 0,
        speed: level.baseSpeed * def.speedFactor,
        grounded: true,
        ducking: false,
        duckTimer: 0,
        spin: 0,
        pushPhase: slot * 1.9,
        overtaken: false,
        finished: false,
      };
    });
    this.player.raceRank = 4;

    this.tutorialHints = (level.tutorialHints || []).map((h) => ({ ...h }));

    this.input.jumpHeld = false;
    this.input.slideHeld = false;
    this.input.jumpBufferedTimer = 0;
    this.input.slideBufferedTimer = 0;

    this._initAmbientForWorld(level.worldId);
    this.mode = 'playing';
    // Image de chauffe (envoi des peintures à la carte graphique) avant le top départ, puis horloge remise à zéro
    try { this.render(); } catch { /* rendu de chauffe facultatif */ }
    this.lastFrameTs = performance.now();
    this._emitHud(true);
  }

  pause() {
    if (this.mode === 'playing') {
      this.mode = 'paused';
      this.input.jumpHeld = false;
      this.input.slideHeld = false;
      soundEngine.setRollingState({ active: false, grounded: false, speedRatio: 0 });
      soundEngine.stopChargeSound();
    }
  }

  resume() {
    if (this.mode === 'paused') {
      this.mode = 'playing';
      this.lastFrameTs = performance.now();
    }
  }

  // --- COMMANDES JOUEUR (Saut variable, Glissade, Figures) ---

  pressJump() {
    if (this.mode !== 'playing') return;
    soundEngine.unlock();
    this.input.jumpHeld = true;

    const p = this.player;
    // En l'air : rappuyer sur SAUT déclenche immédiatement une figure acrobatique qui rapporte des points !
    if (!p.grounded && (p.coyoteTimer <= 0 || p.y >= 14)) {
      this.triggerAirTrick();
      return;
    }

    // Au sol : démarre la charge progressive du saut
    if (p.sliding) {
      p.sliding = false;
      p.slideTimer = 0;
    }
    p.charging = true;
    p.chargeTime = 0;
    p.chargeRatio = 0;
    this._emitHud(true);
  }

  releaseJump() {
    this.input.jumpHeld = false;
    if (this.mode !== 'playing') return;
    const p = this.player;
    if (p.charging) {
      this._executeJump();
    }
  }

  pressSlide() {
    if (this.mode !== 'playing') return;
    soundEngine.unlock();
    this.input.slideHeld = true;

    const p = this.player;
    // Si le joueur était en train de charger, annule proprement la charge
    if (p.charging) {
      p.charging = false;
      p.chargeTime = 0;
      p.chargeRatio = 0;
      soundEngine.stopChargeSound();
    }

    if (p.grounded) {
      if (!p.sliding) {
        p.sliding = true;
        p.slideTimer = PHYSICS_REF.slideDurationSec + 0.08;
        p.squashX = 1.18;
        p.squashY = 0.78;
        soundEngine.playSlide();
        this._spawnDustBurst(p.x - 16, 4, 7);
      }
    } else {
      // En l'air : descente rapide vers une glissade immédiate à l'atterrissage
      p.vy = Math.min(p.vy, -560);
      this.input.slideBufferedTimer = 0.25;
    }
  }

  releaseSlide() {
    this.input.slideHeld = false;
  }

  triggerAirTrick() {
    if (this.mode !== 'playing') return;
    const p = this.player;
    if (p.grounded || p.tricking || p.y < 14) return;

    soundEngine.unlock();
    const trick = TRICK_LIST[(p.trickIndex + p.trickCountInAir) % TRICK_LIST.length];
    p.tricking = true;
    p.trickTimer = 0;
    p.trickDuration = 0.30;
    p.trickIndex = (p.trickIndex + 1) % TRICK_LIST.length;
    // Petit coup de pouce vertical sur la 1ère figure en vol pour qu'elle passe facilement même sur un saut court !
    if (p.trickCountInAir === 0) {
      p.vy = Math.max(p.vy, 175);
    }
    p.trickCountInAir += 1;
    p.trickRotation = 0;

    this.runStats.airTricks += 1;
    this.runStats.combo += 1;
    this.runStats.maxCombo = Math.max(this.runStats.maxCombo, this.runStats.combo);
    const pts = trick.points * Math.min(5, Math.max(1, this.runStats.combo));
    this.runStats.score += pts;

    soundEngine.playTrick(this.runStats.combo);
    this._spawnTrickBurst(p.x, p.y + 42, trick.id);
    this._spawnPopup(
      p.x,
      p.y + 115,
      `${this._t(trick.key, trick.name)} +${pts}`,
      this.runStats.combo >= 3 ? '#FFD60A' : '#38BDF8',
      1.15
    );
    this._emitHud(true);
  }

  _executeJump() {
    const p = this.player;
    const ratio = clamp(p.chargeRatio, 0, 1);
    const eased = ratio < 0.14 ? 0 : Math.pow((ratio - 0.14) / 0.86, 0.82);
    const vy = PHYSICS_REF.shortJumpVy + (PHYSICS_REF.chargedJumpVy - PHYSICS_REF.shortJumpVy) * eased;

    p.vy = vy;
    p.grounded = false;
    p.coyoteTimer = 0;
    p.charging = false;
    p.sliding = false;
    p.fromRamp = false;
    p.trickCountInAir = 0;
    p.airTime = 0;
    p.lastJumpCharged = ratio >= 0.45;
    p.squashX = 0.84;
    p.squashY = 1.2;

    soundEngine.playJump(ratio);

    if (p.lastJumpCharged) {
      this.runStats.chargedJumps += 1;
      this.runStats.score += 75;
      this._spawnChargeBurst(p.x, 8, 16);
      this._spawnPopup(p.x, 96, this._t('hud.chargedJump', 'SAUT CHARGÉ !'), '#FFD166', 1.05);
    } else {
      this._spawnDustBurst(p.x - 10, 4, 8);
    }

    p.chargeTime = 0;
    p.chargeRatio = 0;
    this._emitHud(true);
  }

  _t(key, fallback) {
    if (this.callbacks.translate) {
      const val = this.callbacks.translate(key);
      if (val && val !== key) return val;
    }
    return fallback;
  }

  // --- BOUCLE PRINCIPALE 60 FPS ---

  startLoop() {
    if (this.running) return;
    this.running = true;
    this.lastFrameTs = performance.now();
    const tick = (ts) => {
      if (!this.running) return;
      const rawDt = (ts - this.lastFrameTs) / 1000;
      this.lastFrameTs = ts;

      this._fpsAccum += rawDt;
      this._fpsFrames += 1;
      if (this._fpsAccum >= 0.5) {
        this.currentFps = Math.round(this._fpsFrames / this._fpsAccum);
        this.fpsSamples.push(this.currentFps);
        if (this.fpsSamples.length > 30) this.fpsSamples.shift();
        this._fpsAccum = 0;
        this._fpsFrames = 0;
      }

      // Pas fixes de 1/60 s max : 1 s réelle = 1 s de jeu même si l'appareil saute une image
      // (jusqu'à 0,25 s rattrapés), sans jamais traverser un obstacle d'un coup.
      let remaining = Math.min(0.25, Math.max(0.001, rawDt));
      while (remaining > 1e-6) {
        const step = Math.min(1 / 60, remaining);
        this.elapsedTime += step;
        this.update(step);
        remaining -= step;
      }
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  update(dt) {
    this._updateAmbient(dt);
    this._updateParticles(dt);
    this._updatePopups(dt);

    if (this.mode === 'home') {
      this._homeScrollX += 24 * dt;
      // Petites étincelles discrètes derrière la planche de Nino sur l'accueil
      if (Math.random() < dt * 7) {
        if (this.portrait) this._spawnCosmeticTrailParticle(this.homeVw * 0.5 - 40, this.vh * 0.482 - 4, true);
        else this._spawnCosmeticTrailParticle(this.vw * 0.21 - 24, this.groundBaseY + 12, true);
      }
      return;
    }

    if (this.mode === 'paused') return;

    if (this.mode === 'victory') {
      this.player.finishCelebration += dt;
      this.player.speed = Math.max(0, this.player.speed - 280 * dt);
      this.player.x += this.player.speed * dt;
      this.cameraX = Math.max(0, this.player.x - this.vw * 0.24);
      if (Math.random() < dt * 22) {
        this._spawnConfetti(this.player.x + (Math.random() - 0.3) * 320, 260 + Math.random() * 140);
      }
      return;
    }

    if (this.mode === 'failed') {
      this.player.speed = Math.max(0, this.player.speed - 520 * dt);
      this.player.x += this.player.speed * dt;
      return;
    }

    // --- MODE JEU ACTIF ---
    const p = this.player;
    const level = this.level;
    if (!level) return;

    this.runStats.timeSec += dt;

    // Retour doux du squash/stretch
    p.squashX = lerp(p.squashX, 1, Math.min(1, dt * 11));
    p.squashY = lerp(p.squashY, 1, Math.min(1, dt * 11));

    // Effets caméra & flash
    if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);
    if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - dt * 2.2);

    // Invulnérabilité / chute & relevage / trébuchement / boost vitesse rampe & combos
    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    if (p.stumbleTimer > 0) p.stumbleTimer = Math.max(0, p.stumbleTimer - dt);
    if (p.fallTimer > 0) {
      p.fallTimer = Math.max(0, p.fallTimer - dt);
      if (p.fallTimer <= 0.32 && !p.fallRecoveredPopup && p.hearts > 0) {
        p.fallRecoveredPopup = true;
        p.squashX = 0.88;
        p.squashY = 1.16;
        this._spawnDustBurst(p.x, 4, 8);
        this._spawnPopup(p.x, 112, this._t('hud.getUp', 'On se relève !'), '#4ADE80', 1.12);
      }
    }
    if (p.speedBoostTimer > 0) p.speedBoostTimer = Math.max(0, p.speedBoostTimer - dt);

    // Vitesse cible dynamique (boost vif sur combos & rampes, ralentissement bref pendant la chute puis reprise franche)
    const comboBoost = Math.min(58, this.runStats.combo * 8);
    const rampSurge = p.speedBoostTimer > 0 ? 46 : 0;
    const targetSpeed = p.fallTimer > 0.35
      ? p.baseSpeed * 0.56
      : p.stumbleTimer > 0
        ? p.baseSpeed * 0.72
        : Math.min(level.maxSpeed + 36, p.baseSpeed + comboBoost + rampSurge);
    p.speed = lerp(p.speed, targetSpeed, Math.min(1, dt * 5.2));

    // Avancée horizontale
    const prevX = p.x;
    p.x += p.speed * dt;
    this.runStats.score += p.speed * dt * 0.14;

    // Pente locale du terrain
    const elevNow = getTerrainElevationAt(level.terrainProfile, p.x);
    const elevAhead = getTerrainElevationAt(level.terrainProfile, p.x + 28);
    const rawSlope = ((elevAhead - elevNow) * 0.65) / 28;
    p.slopeAngle = lerp(p.slopeAngle, clamp(Math.atan(rawSlope), -0.26, 0.26), Math.min(1, dt * 10));

    // Charge du saut au sol
    if (p.charging) {
      if (this.input.jumpHeld && (p.grounded || p.coyoteTimer > 0)) {
        p.chargeTime = Math.min(PHYSICS_REF.chargeTimeSec, p.chargeTime + dt);
        p.chargeRatio = clamp(p.chargeTime / PHYSICS_REF.chargeTimeSec, 0, 1);
        p.squashX = lerp(1, 1.12, p.chargeRatio);
        p.squashY = lerp(1, 0.85, p.chargeRatio);
        soundEngine.updateChargeSound(p.chargeRatio);
        if (Math.random() < dt * (12 + p.chargeRatio * 20)) {
          this._spawnChargeSpark(p.x + (Math.random() - 0.5) * 44, 6);
        }
      } else if (!this.input.jumpHeld) {
        this._executeJump();
      }
    }

    // Glissade basse
    if (p.sliding) {
      p.slideTimer -= dt;
      p.dustTimer -= dt;
      if (p.dustTimer <= 0) {
        p.dustTimer = 0.06;
        this._spawnDustBurst(p.x - 24, 3, 2);
      }
      // Si la touche glisser reste maintenue ou si Nino est encore sous un obstacle bas, prolonge jusqu'à sortir proprement
      const underLowObs = this._isUnderSlideObstacle(p.x);
      if (p.slideTimer <= 0 && !underLowObs && !this.input.slideHeld) {
        p.sliding = false;
      }
    }

    // Tampon glissade aérienne
    if (this.input.slideBufferedTimer > 0) {
      this.input.slideBufferedTimer = Math.max(0, this.input.slideBufferedTimer - dt);
    }

    // Physique verticale
    if (!p.grounded) {
      p.airTime += dt;
      p.vy -= PHYSICS_REF.gravity * dt;
      p.y += p.vy * dt;

      // Avancement figure en l'air
      if (p.tricking) {
        p.trickTimer += dt;
        const u = clamp(p.trickTimer / p.trickDuration, 0, 1);
        const trick = TRICK_LIST[(p.trickIndex - 1 + TRICK_LIST.length) % TRICK_LIST.length];
        p.trickRotation = trick.spin * u;
        if (p.trickTimer >= p.trickDuration) {
          p.tricking = false;
          p.trickRotation = 0;
        }
      }

      // Atterrissage
      if (p.y <= 0) {
        p.y = 0;
        p.vy = 0;
        p.grounded = true;
        p.coyoteTimer = 0.09;

        const unfinishedTrick = p.tricking && p.trickTimer < p.trickDuration * 0.72;
        p.tricking = false;
        p.trickRotation = 0;

        if (unfinishedTrick) {
          // Réception ratée : coupe le combo + léger ralentissement, sans perte de cœur injuste
          this.runStats.combo = 0;
          p.stumbleTimer = 0.45;
          p.squashX = 1.24;
          p.squashY = 0.74;
          soundEngine.playLand(1.0, false);
          this._spawnDustBurst(p.x, 4, 12);
        } else {
          const wasBigAir = p.trickCountInAir > 0 || p.fromRamp || p.lastJumpCharged;
          p.squashX = 1.16;
          p.squashY = 0.84;
          soundEngine.playLand(wasBigAir ? 0.9 : 0.65, p.trickCountInAir > 0);
          this._spawnDustBurst(p.x, 4, wasBigAir ? 10 : 6);
          if (p.trickCountInAir > 0) {
            this.runStats.perfectLandings += 1;
            p.speedBoostTimer = Math.max(p.speedBoostTimer, 1.25);
            const bonus = 100 * p.trickCountInAir;
            this.runStats.score += bonus;
            this._spawnPopup(p.x, 96, `${this._t('hud.perfectLanding', 'Réception parfaite !')} +${bonus}`, '#4ADE80', 1.08);
          }
        }

        p.fromRamp = false;
        p.lastJumpCharged = false;
        p.trickCountInAir = 0;

        // Glissade bufferisée à l'atterrissage
        if (this.input.slideBufferedTimer > 0 || this.input.slideHeld) {
          this.input.slideBufferedTimer = 0;
          p.sliding = true;
          p.slideTimer = PHYSICS_REF.slideDurationSec;
          soundEngine.playSlide();
        } else if (this.input.jumpHeld) {
          // Démarre proprement la charge suivante si le bouton Saut était déjà maintenu
          p.charging = true;
          p.chargeTime = 0;
          p.chargeRatio = 0;
        }
      }
    } else {
      p.coyoteTimer = 0.09;
      p.pushCycle += dt * (p.speed / 390);
    }

    // Son réaliste des roues uréthane selon la surface du monde
    soundEngine.setRollingState({
      active: true,
      grounded: p.grounded,
      speedRatio: p.speed / 490,
      surface: level.surface,
      dt,
    });

    // Traînée cosmétique du Garage
    p.trailTimer -= dt;
    if (p.trailTimer <= 0) {
      p.trailTimer = p.grounded ? 0.045 : 0.022;
      const worldScreenY = this._worldToScreenY(p.x, p.y);
      this._spawnCosmeticTrailParticle(p.x - 24, worldScreenY - 12, false);
    }

    // Caméra douce centrée avec grande visibilité devant Nino
    this.cameraX = Math.max(0, p.x - this.vw * 0.24);

    // Interactions rampes, obstacles, rivaux, pièces, badges, indices tutoriel
    this._updateRamps(prevX);
    this._updateObstacles(dt);
    this._updateRivals(dt);
    this._updateCollectibles();
    this._updateTutorialHints();

    // Ligne d'arrivée
    if (p.x >= level.lengthPx) {
      this._triggerVictory();
      return;
    }

    // Émission HUD ~20 Hz pour garder 60 FPS réels sans reflow DOM excessif
    this._hudEmitTimer += dt;
    if (this._hudEmitTimer >= 0.05) {
      this._hudEmitTimer = 0;
      this._emitHud(false);
    }
  }

  _isUnderSlideObstacle(px) {
    for (let i = 0; i < this.obstacles.length; i++) {
      const o = this.obstacles[i];
      if (o.actionRequired === 'slide' && px + 26 > o.x && px - 26 < o.x + o.width) {
        return true;
      }
    }
    return false;
  }

  _updateRamps(prevX) {
    const p = this.player;
    for (let i = 0; i < this.ramps.length; i++) {
      const r = this.ramps[i];
      if (r.used) continue;
      // Nino monte sur la rampe et décolle au sommet
      const rampLaunchX = r.x + r.width * 0.68;
      if (p.grounded && p.x >= r.x && p.x <= r.x + r.width + 20) {
        const progress = clamp((p.x - r.x) / Math.max(1, r.width * 0.72), 0, 1);
        p.slopeAngle = -0.32 * progress;
        if (prevX < rampLaunchX && p.x >= rampLaunchX) {
          r.used = true;
          const apex = PHYSICS_REF.rampApexHeight[r.type] || 180;
          const launchVy = Math.sqrt(2 * PHYSICS_REF.gravity * apex);
          p.vy = launchVy;
          p.y = Math.max(p.y, r.height * 0.65);
          p.grounded = false;
          p.charging = false;
          p.chargeRatio = 0;
          p.sliding = false;
          p.fromRamp = true;
          p.speedBoostTimer = Math.max(p.speedBoostTimer, r.type === 'spring' ? 1.55 : 1.15);
          p.trickCountInAir = 0;
          p.squashX = 0.84;
          p.squashY = 1.24;
          soundEngine.playJump(1.0);
          this._spawnChargeBurst(r.x + r.width, r.height * 0.7, 18);
          this.runStats.score += 120;
          this._spawnPopup(r.x + r.width, r.height + 64, r.type === 'spring' ? this._t('hud.superRamp', 'SUPER RAMPE !') : this._t('hud.takeOff', 'ENVOL !'), '#38BDF8', 1.1);
        }
      }
    }
  }

  _updateObstacles(dt) {
    const p = this.player;
    // Hitbox indulgente et honnête de Nino (0 collision fantôme, marges généreuses sur bords/toit arrondi)
    const halfW = PHYSICS_REF.playerHalfWidth || 16;
    const pLeft = p.x - halfW;
    const pRight = p.x + halfW;
    const pBottom = p.y;
    const pTop = p.y + (p.sliding ? PHYSICS_REF.playerSlideHeight : PHYSICS_REF.playerStandHeight);

    for (let i = 0; i < this.obstacles.length; i++) {
      const o = this.obstacles[i];
      o.animPhase += dt * 4.5;

      // Animation douce des chiens amicaux (trottinent lentement sans jamais surprendre injustement)
      if (o.type === 'dog_friendly' && !o.dodging) {
        o.walkOffset = Math.sin(o.animPhase * 0.7) * 10;
      }

      if (o.dodging) {
        o.dodgeT += dt;
        continue;
      }

      const ox = o.x + (o.walkOffset || 0);
      const edgeM = o.edgeMargin ?? (o.type === 'car_parked' ? 14 : 10);
      const topM = o.topMargin ?? (o.type === 'car_parked' ? 14 : 8);
      const oLeft = ox + edgeM;
      const oRight = ox + o.width - edgeM;

      // Bonus de franchissement propre
      if (!o.passed && pLeft > oRight) {
        o.passed = true;
        if (o.friendly && !o.friendlyRewarded && !o.hit) {
          o.friendlyRewarded = true;
          this.runStats.friendlyJumps += 1;
          this.runStats.combo += 1;
          this.runStats.maxCombo = Math.max(this.runStats.maxCombo, this.runStats.combo);
          this.runStats.score += 150;
          soundEngine.playFriendlyBonus();
          this._spawnHeartBurst(ox + o.width * 0.5, o.height + 24);
          this._spawnPopup(ox + o.width * 0.5, o.height + 68, `${this._t('hud.friendlyJump', 'Saut doux !')} ♥ +150`, '#FF6B9D', 1.05);
        } else if (o.actionRequired === 'slide' && !o.slideRewarded && !o.hit) {
          o.slideRewarded = true;
          this.runStats.cleanSlides += 1;
          this.runStats.combo += 1;
          this.runStats.maxCombo = Math.max(this.runStats.maxCombo, this.runStats.combo);
          this.runStats.score += 100;
          this._spawnPopup(ox + o.width * 0.5, 92, `${this._t('hud.cleanSlide', 'Glissade propre !')} +100`, '#2DD4BF', 1.0);
        }
      }

      if (o.hit) continue;

      // Test chevauchement horizontal
      if (pRight <= oLeft || pLeft >= oRight) continue;

      // Test chevauchement vertical
      let collides = false;
      if (o.actionRequired === 'slide') {
        // Obstacle en hauteur : passage libre entre 0 et clearanceY
        if (pTop > o.clearanceY) {
          collides = true;
        }
      } else {
        // Obstacle au sol : franchissable si les roues passent au-dessus (marge tolérante de topM px)
        if (pBottom < o.height - topM) {
          collides = true;
        }
      }

      if (!collides) continue;

      if (o.friendly) {
        // Animaux amicaux : JAMAIS blessés ! Ils esquivent joyeusement, Nino perd juste son combo & un peu de vitesse
        o.hit = true;
        o.dodging = true;
        o.dodgeT = 0;
        this.runStats.combo = 0;
        p.stumbleTimer = 0.45;
        soundEngine.playFriendlyBonus();
        this._spawnHeartBurst(ox + o.width * 0.5, o.height + 20);
        this._spawnPopup(
          ox + o.width * 0.5,
          o.height + 62,
          o.type === 'dog_friendly' ? '🐶 ♥' : '🐱 ♥',
          '#FF9EBB',
          1.0
        );
        continue;
      }

      // Obstacle solide
      if (p.invulnTimer > 0) continue;

      o.hit = true;
      this.runStats.stumbles += 1;
      this.runStats.combo = 0;
      this.runStats.coinStreak = 0;
      p.hearts = Math.max(0, p.hearts - 1);
      p.invulnTimer = 1.65;
      p.stumbleTimer = 0.85;
      // Chute réaliste : Nino tombe puis se relève sur son skate !
      p.fallTimer = 0.85;
      p.fallDuration = 0.85;
      p.fallRecoveredPopup = false;
      p.charging = false;
      p.chargeRatio = 0;
      p.sliding = false;
      p.tricking = false;
      p.squashX = 1.28;
      p.squashY = 0.68;
      this.shakeTime = 0.26;
      this.shakeMag = 9;
      this.flashColor = '#FF5A5F';
      this.flashAlpha = 0.24;

      soundEngine.playStumble();
      this._spawnDustBurst(p.x, p.y + 18, 16);
      this._emitHud(true);

      if (p.hearts <= 0) {
        this._triggerFailed();
        return;
      }
    }
  }

  /** Met à jour les 3 jeunes skateurs qui courent en parallèle de Nino (sauts auto, esquives & classement live) */
  _updateRivals(dt) {
    if (!this.rivals || !this.rivals.length || !this.level) return;
    const p = this.player;
    const base = this.level.baseSpeed;
    let aheadCount = 0;

    for (let i = 0; i < this.rivals.length; i++) {
      const rv = this.rivals[i];
      rv.pushPhase += dt * 4.4;

      // Rubber-banding naturel pour garder une vraie course en parallèle passionnante !
      const dist = rv.x - p.x; // >0 si devant Nino, <0 si derrière Nino
      let desired = base * rv.speedFactor + Math.sin(this.elapsedTime * 1.3 + i * 2.1) * 26;
      if (dist > 620) desired *= 0.86;
      else if (dist < -340) desired *= 1.16;
      else if (dist < -120) desired *= 1.07;

      rv.speed = lerp(rv.speed, desired, Math.min(1, dt * 3.0));
      rv.x += rv.speed * dt;
      if (rv.x >= this.level.lengthPx) rv.finished = true;

      // Saut automatique par-dessus les obstacles devant le rival & accroupissement sous les arches
      if (rv.grounded) {
        for (let k = 0; k < this.obstacles.length; k++) {
          const o = this.obstacles[k];
          const dx = o.x - rv.x;
          if (dx > 20 && dx < 140) {
            if (o.actionRequired === 'slide') {
              rv.ducking = true;
              rv.duckTimer = 0.48;
            } else {
              rv.grounded = false;
              rv.vy = o.actionRequired === 'charged_jump' ? PHYSICS_REF.chargedJumpVy * 0.92 : PHYSICS_REF.shortJumpVy * 0.96;
              rv.spin = 0;
            }
            break;
          }
        }
        // Envolée sur les rampes
        for (let k = 0; k < this.ramps.length; k++) {
          const r = this.ramps[k];
          if (rv.x >= r.x + r.width * 0.55 && rv.x <= r.x + r.width + 10) {
            rv.grounded = false;
            rv.vy = 940;
            rv.spin = Math.PI * 2;
            break;
          }
        }
      } else {
        rv.vy -= PHYSICS_REF.gravity * dt;
        rv.y += rv.vy * dt;
        if (rv.spin > 0) rv.spin = Math.max(0, rv.spin - dt * 9.5);
        if (rv.y <= 0) {
          rv.y = 0;
          rv.vy = 0;
          rv.grounded = true;
          rv.spin = 0;
        }
      }

      if (rv.duckTimer > 0) {
        rv.duckTimer -= dt;
        if (rv.duckTimer <= 0) rv.ducking = false;
      }

      // Bonus de dépassement quand Nino double un jeune skateur !
      if (!rv.overtaken && p.x > rv.x + 36) {
        rv.overtaken = true;
        this.runStats.score += 200;
        this._spawnPopup(p.x, p.y + 132, `${this._t('hud.overtake', 'DÉPASSEMENT !')} +200`, '#38BDF8', 1.1);
      } else if (rv.overtaken && rv.x > p.x + 120) {
        rv.overtaken = false;
      }

      if (rv.x > p.x) aheadCount += 1;
    }

    p.raceRank = 1 + aheadCount;
  }

  _updateCollectibles() {
    const p = this.player;
    const pCenterY = p.y + (p.sliding ? 24 : 48);

    // Pièces dorées (rayon de collecte confortable de 46 px)
    for (let i = 0; i < this.coins.length; i++) {
      const c = this.coins[i];
      if (c.collected) continue;
      const dx = c.x - p.x;
      if (dx < -60 || dx > 60) continue;
      const dy = c.yOffset - pCenterY;
      if (dx * dx + dy * dy <= 52 * 52) {
        c.collected = true;
        this.runStats.coinsCollected += c.value || 1;
        this.runStats.coinStreak += 1;
        this.runStats.score += 25;
        soundEngine.playCoin(this.runStats.coinStreak);
        this._spawnCoinSparkle(c.x, c.yOffset);
      }
    }

    // 3 Badges spéciaux du parcours
    for (let i = 0; i < this.badges.length; i++) {
      const b = this.badges[i];
      if (b.collected) continue;
      const dx = b.x - p.x;
      if (dx < -64 || dx > 64) continue;
      const dy = b.yOffset - pCenterY;
      if (dx * dx + dy * dy <= 60 * 60) {
        b.collected = true;
        this.runStats.badgeMask[b.index] = true;
        this.runStats.score += 350;
        soundEngine.playBadge(b.index);
        this.flashColor = '#FFE066';
        this.flashAlpha = 0.18;
        this._spawnChargeBurst(b.x, b.yOffset, 22);
        this._spawnPopup(b.x, b.yOffset + 48, `★ ${b.index + 1}/3  +350`, '#FFD60A', 1.22);
        this._emitHud(true);
      }
    }

    // Cœurs rubis 3D récupérables en piste (+1 cœur jusqu'au max, sinon bonus +150 pts !)
    for (let i = 0; i < this.hearts.length; i++) {
      const h = this.hearts[i];
      if (h.collected) continue;
      const dx = h.x - p.x;
      if (dx < -64 || dx > 64) continue;
      const dy = h.yOffset - pCenterY;
      if (dx * dx + dy * dy <= 58 * 58) {
        h.collected = true;
        this.runStats.heartsPickedUp += 1;
        soundEngine.playLifeGained();
        this.flashColor = '#FF5D8F';
        this.flashAlpha = 0.16;
        this._spawnRubyHeartBurst(h.x, h.yOffset);

        if (p.hearts < p.maxHearts) {
          p.hearts = Math.min(p.maxHearts, p.hearts + 1);
          this._spawnPopup(h.x, h.yOffset + 52, '+1 ❤️', '#FF4D6D', 1.3);
        } else {
          this.runStats.score += 150;
          this._spawnPopup(h.x, h.yOffset + 52, '+150 ❤️', '#FFD60A', 1.22);
        }
        this._emitHud(true);
      }
    }
  }

  _updateTutorialHints() {
    const px = this.player.x;
    let found = null;
    for (let i = 0; i < this.tutorialHints.length; i++) {
      const h = this.tutorialHints[i];
      if (px >= h.x && px <= h.x + 560) {
        found = h;
        break;
      }
    }
    if (found !== this.activeHint) {
      this.activeHint = found;
      if (this.callbacks.onTutorialHint) {
        this.callbacks.onTutorialHint(found);
      }
    }
  }

  _evaluateSecondaryChallenges() {
    const level = this.level;
    const s = this.runStats;
    const completedIds = [];
    const details = (level.secondaryChallenges || []).map((ch) => {
      let current = 0;
      let done = false;
      switch (ch.type) {
        case 'collect_badges':
          current = s.badgeMask.filter(Boolean).length;
          done = current >= ch.target;
          break;
        case 'air_tricks':
          current = s.airTricks;
          done = current >= ch.target;
          break;
        case 'charged_jumps':
          current = s.chargedJumps;
          done = current >= ch.target;
          break;
        case 'clean_slides':
          current = s.cleanSlides;
          done = current >= ch.target;
          break;
        case 'collect_coins':
          current = s.coinsCollected;
          done = current >= ch.target;
          break;
        case 'jump_friendly_animals':
          current = s.friendlyJumps;
          done = current >= ch.target;
          break;
        case 'no_stumble':
          current = s.stumbles === 0 ? 1 : 0;
          done = s.stumbles === 0;
          break;
        default:
          done = false;
      }
      if (done) completedIds.push(ch.id);
      return { ...ch, current, done };
    });
    return { completedIds, details };
  }

  _triggerVictory() {
    this.mode = 'victory';
    this.player.charging = false;
    this.player.sliding = false;
    this.player.tricking = false;
    this.input.jumpHeld = false;
    this.input.slideHeld = false;
    soundEngine.setRollingState({ active: false, grounded: false, speedRatio: 0 });
    soundEngine.playFinishFanfare(Boolean(this.level?.isFestivalFinale));

    for (let i = 0; i < 42; i++) {
      this._spawnConfetti(this.player.x + (Math.random() - 0.5) * 400, 180 + Math.random() * 240);
    }

    if (this.player.raceRank === 1 && this.rivals && this.rivals.length > 0) {
      this.runStats.score += 400;
    }

    const { completedIds, details } = this._evaluateSecondaryChallenges();
    const payload = {
      victory: true,
      level: this.level,
      score: Math.round(this.runStats.score),
      timeSec: Number(this.runStats.timeSec.toFixed(2)),
      coinsCollected: this.runStats.coinsCollected,
      badgeMask: [...this.runStats.badgeMask],
      completedChallengeIds: completedIds,
      challengeDetails: details,
      stats: { ...this.runStats },
    };

    this._emitHud(true);
    setTimeout(() => {
      if (this.mode === 'victory' && this.callbacks.onRunEnd) {
        this.callbacks.onRunEnd(payload);
      }
    }, 950);
  }

  _triggerFailed() {
    this.mode = 'failed';
    this.player.charging = false;
    this.player.sliding = false;
    this.input.jumpHeld = false;
    this.input.slideHeld = false;
    soundEngine.setRollingState({ active: false, grounded: false, speedRatio: 0 });
    soundEngine.stopChargeSound();

    const { details } = this._evaluateSecondaryChallenges();
    const payload = {
      victory: false,
      level: this.level,
      score: Math.round(this.runStats.score),
      timeSec: Number(this.runStats.timeSec.toFixed(2)),
      coinsCollected: this.runStats.coinsCollected,
      badgeMask: [...this.runStats.badgeMask],
      completedChallengeIds: [],
      challengeDetails: details,
      stats: { ...this.runStats },
    };

    this._emitHud(true);
    setTimeout(() => {
      if (this.mode === 'failed' && this.callbacks.onRunEnd) {
        this.callbacks.onRunEnd(payload);
      }
    }, 650);
  }

  _emitHud(force = false) {
    if (!this.callbacks.onHudUpdate) return;
    if (!force && this.mode !== 'playing') return;
    const p = this.player;
    const level = this.level;
    this.callbacks.onHudUpdate({
      mode: this.mode,
      levelId: level?.id || 1,
      worldId: level?.worldId || 1,
      progress: level ? clamp(p.x / level.lengthPx, 0, 1) : 0,
      score: Math.round(this.runStats.score),
      coinsCollected: this.runStats.coinsCollected,
      badgeMask: this.runStats.badgeMask,
      combo: this.runStats.combo,
      hearts: p.hearts,
      maxHearts: p.maxHearts,
      charging: p.charging,
      chargeRatio: p.chargeRatio,
      grounded: p.grounded,
      sliding: p.sliding,
      raceRank: p.raceRank || 1,
      raceTotal: (this.rivals?.length || 0) + 1,
      fps: this.currentFps,
    });
  }

  // --- DÉCORS VIVANTS & PARTICULES ---

  _initAmbientForWorld(worldId) {
    this.ambientEntities = [];
    const kind = this._getAmbientKind(worldId);

    // Oiseaux / Mouettes / Papillons / Lucioles / Pétales vivants
    const count = kind === 'seagulls' ? 6 : kind === 'butterflies' ? 9 : 14;
    for (let i = 0; i < count; i++) {
      this.ambientEntities.push({
        kind,
        x: Math.random() * 1800,
        y: 65 + Math.random() * (kind === 'seagulls' ? 210 : 380),
        vx: kind === 'seagulls' ? -(22 + Math.random() * 26) : -(10 + Math.random() * 24),
        vy: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        size: 0.75 + Math.random() * 0.65,
        color: this._pickAmbientColor(worldId, i),
      });
    }
  }

  _getAmbientKind(worldId) {
    if (worldId === 7 || worldId === 8 || worldId === 9 || worldId === 4) return 'seagulls';
    if (worldId === 5) return 'butterflies';
    if (worldId === 3 || worldId === 2) return 'petals';
    if (worldId === 10) return 'festival';
    return 'sun_motes';
  }

  _pickAmbientColor(worldId, idx) {
    if (worldId === 3) return ['#FFB3D9', '#FFE066', '#A8E6A1', '#FFF0F5'][idx % 4];
    if (worldId === 5) return ['#FFE066', '#FFA94D', '#B2F2BB', '#74C0FC'][idx % 4];
    if (worldId === 10) return ['#FF3D7F', '#FFD60A', '#22D3EE', '#A855F7'][idx % 4];
    return '#FFF5CC';
  }

  _updateAmbient(dt) {
    for (let i = 0; i < this.ambientEntities.length; i++) {
      const a = this.ambientEntities[i];
      a.phase += dt * (a.kind === 'butterflies' ? 9 : a.kind === 'seagulls' ? 5.2 : 2.6);
      a.x += a.vx * dt;
      a.y += Math.sin(a.phase) * 14 * dt;
      if (a.x < -80) a.x = this.vw + 80;
      if (a.x > this.vw + 120) a.x = -60;
      if (a.y < 40) a.y = 40;
      if (a.y > 490) a.y = 90;
    }

    // Feux d'artifice vivants sur le Monde 10 (Grand Festival à bord)
    if (this.world?.id === 10 && this.mode === 'playing') {
      this.fireworksTimer -= dt;
      if (this.fireworksTimer <= 0) {
        this.fireworksTimer = 1.6 + Math.random() * 1.4;
        const fx = this.cameraX + this.vw * (0.35 + Math.random() * 0.55);
        const fy = 260 + Math.random() * 160;
        const colors = ['#FF3D7F', '#FFD60A', '#38BDF8', '#4ADE80', '#C084FC'];
        const col = colors[Math.floor(Math.random() * colors.length)];
        for (let k = 0; k < 16; k++) {
          const ang = (k / 16) * Math.PI * 2;
          const spd = 70 + Math.random() * 110;
          this.particles.push({
            worldSpace: true,
            x: fx,
            y: fy,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            life: 0.9,
            maxLife: 0.9,
            size: 4 + Math.random() * 3,
            color: col,
            gravity: -90,
            shape: 'star',
          });
        }
      }
    }
  }

  _spawnDustBurst(worldX, worldY, count) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        worldSpace: true,
        x: worldX + (Math.random() - 0.5) * 24,
        y: worldY + Math.random() * 10,
        vx: -40 - Math.random() * 90,
        vy: 30 + Math.random() * 75,
        life: 0.32 + Math.random() * 0.22,
        maxLife: 0.54,
        size: 5 + Math.random() * 6,
        color: 'rgba(255,248,232,0.75)',
        gravity: -120,
        shape: 'circle',
      });
    }
  }

  _spawnChargeSpark(worldX, worldY) {
    this.particles.push({
      worldSpace: true,
      x: worldX,
      y: worldY,
      vx: (Math.random() - 0.5) * 60,
      vy: 90 + Math.random() * 120,
      life: 0.35,
      maxLife: 0.35,
      size: 4 + Math.random() * 4,
      color: Math.random() < 0.5 ? '#FFE066' : '#FF922B',
      gravity: 40,
      shape: 'star',
    });
  }

  _spawnChargeBurst(worldX, worldY, count) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 80 + Math.random() * 160;
      this.particles.push({
        worldSpace: true,
        x: worldX,
        y: worldY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd + 60,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        size: 5 + Math.random() * 4,
        color: i % 2 === 0 ? '#FFD60A' : '#FF9F1C',
        gravity: -280,
        shape: 'star',
      });
    }
  }

  _spawnTrickBurst(worldX, worldY) {
    const colors = ['#FFD60A', '#38BDF8', '#FF5D8F', '#FFFFFF'];
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const spd = 95 + Math.random() * 110;
      this.particles.push({
        worldSpace: true,
        x: worldX,
        y: worldY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.48,
        maxLife: 0.48,
        size: 5 + Math.random() * 4,
        color: colors[i % colors.length],
        gravity: -160,
        shape: 'star',
      });
    }
  }

  _spawnCoinSparkle(worldX, worldY) {
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      this.particles.push({
        worldSpace: true,
        x: worldX,
        y: worldY,
        vx: Math.cos(ang) * 95,
        vy: Math.sin(ang) * 95,
        life: 0.34,
        maxLife: 0.34,
        size: 4.5,
        color: i % 2 === 0 ? '#FFF3B0' : '#FBBF24',
        gravity: -80,
        shape: 'star',
      });
    }
  }

  _spawnHeartBurst(worldX, worldY) {
    for (let i = 0; i < 6; i++) {
      this.particles.push({
        worldSpace: true,
        x: worldX + (Math.random() - 0.5) * 32,
        y: worldY,
        vx: (Math.random() - 0.5) * 50,
        vy: 85 + Math.random() * 65,
        life: 0.72,
        maxLife: 0.72,
        size: 10,
        color: '#FF5D8F',
        gravity: 20,
        shape: 'heart',
      });
    }
  }

  _spawnRubyHeartBurst(worldX, worldY) {
    // Éclat rubis + étoiles dorées chaleureux à la collecte d'un cœur rubis 3D
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2;
      const spd = 85 + Math.random() * 140;
      const isGold = i % 2 === 0;
      this.particles.push({
        worldSpace: true,
        x: worldX,
        y: worldY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd + 45,
        life: 0.52 + Math.random() * 0.24,
        maxLife: 0.76,
        size: isGold ? 6 : 8,
        color: isGold ? '#FFE066' : '#FF3B6B',
        gravity: -180,
        shape: isGold ? 'star' : 'heart',
      });
    }
  }

  _spawnConfetti(worldX, worldY) {
    const colors = ['#FF3D7F', '#FFD60A', '#22D3EE', '#4ADE80', '#FF8A3D', '#A855F7'];
    this.particles.push({
      worldSpace: true,
      x: worldX,
      y: worldY,
      vx: (Math.random() - 0.5) * 160,
      vy: 60 + Math.random() * 140,
      life: 1.4,
      maxLife: 1.4,
      size: 6 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      gravity: -260,
      shape: 'confetti',
    });
  }

  _spawnCosmeticTrailParticle(xPos, screenY, isScreenSpace) {
    const trail = this.cosmetics?.trails || { colorA: '#FFF3B0', colorB: '#FF9F1C', style: 'spark' };
    if (this.particles.length > 160) return;
    this.particles.push({
      worldSpace: !isScreenSpace,
      x: xPos,
      y: isScreenSpace ? screenY : this.player.y + 12 + (Math.random() - 0.5) * 10,
      vx: -65 - Math.random() * 60,
      vy: (Math.random() - 0.5) * 32,
      life: 0.36,
      maxLife: 0.36,
      size: trail.style === 'bubble' ? 6 : 5,
      color: Math.random() < 0.5 ? trail.colorA : trail.colorB,
      gravity: trail.style === 'bubble' ? 40 : -40,
      shape: trail.style === 'confetti' ? 'confetti' : trail.style === 'bubble' ? 'ring' : 'star',
    });
  }

  _spawnPopup(worldX, worldY, text, color = '#FFFFFF', scale = 1) {
    this.popups.push({
      x: worldX,
      y: worldY,
      text,
      color,
      scale,
      life: 0.95,
      maxLife: 0.95,
    });
  }

  _updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += (pt.gravity || 0) * dt;
    }
  }

  _updatePopups(dt) {
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.life -= dt;
      pop.y += 46 * dt;
      if (pop.life <= 0) this.popups.splice(i, 1);
    }
  }

  // --- COORDONNÉES MONDE → ÉCRAN ---

  _groundScreenYAt(worldX) {
    if (!this.level) return this.groundBaseY;
    const base = this.world?.bgKey === 'world_03_parc' ? 506 : this.groundBaseY;
    const elev = getTerrainElevationAt(this.level.terrainProfile, worldX);
    return base + clamp(elev * 0.62, -72, 46);
  }

  _worldToScreenX(worldX) {
    return worldX - this.cameraX;
  }

  _worldToScreenY(worldX, heightAboveGround = 0) {
    return this._groundScreenYAt(worldX) - heightAboveGround;
  }

  // --- RENDU 2,5D PIXAR 4K ---

  render() {
    // Auto-réparation instantanée si iPhone a tourné (portrait <-> paysage) sans événement resize synchrone
    const vv = window.visualViewport;
    let curW = this.canvas.clientWidth || (this.canvas.parentElement?.clientWidth) || window.innerWidth || 0;
    let curH = this.canvas.clientHeight || (this.canvas.parentElement?.clientHeight) || window.innerHeight || 0;
    if (window.innerWidth > 0 && curW > window.innerWidth + 2) curW = window.innerWidth;
    if (window.innerHeight > 0 && curH > window.innerHeight + 2) curH = window.innerHeight;
    if (vv && vv.width > 0 && curW > vv.width + 2) curW = vv.width;
    if (vv && vv.height > 0 && curH > vv.height + 2) curH = vv.height;
    const rW = Math.round(curW);
    const rH = Math.round(curH);
    const curDpr = window.devicePixelRatio || 1;
    if (
      (rW > 0 && rH > 0 && (Math.abs(rW - this._lastCssW) > 2 || Math.abs(rH - this._lastCssH) > 2)) ||
      curDpr !== this._lastRawDpr
    ) {
      this.resize();
    }

    const ctx = this.ctx;
    const homePortrait = this.portrait && this.mode === 'home';
    const savedVw = this.vw;
    if (homePortrait) this.vw = this.homeVw;
    // Échelle uniforme : en mode couché, on cale TOUJOURS sur la hauteur (canvas.height / vh)
    // pour garantir que Nino, les rivaux, les obstacles et la route sont 100 % visibles !
    const scale = (!this.portrait || homePortrait)
      ? this.canvas.height / this.vh
      : this.canvas.width / this.vw;

    ctx.save();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (this.portrait && !homePortrait) {
      this._renderPortraitFill(ctx);
      ctx.translate(0, this.bandOffsetY);
    }

    // Micro-tremblement caméra sur collision
    if (this.shakeTime > 0) {
      const mag = this.shakeMag * (this.shakeTime / 0.24);
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 1.4);
    }

    if (this.mode === 'home') {
      this._renderHomeScene(ctx);
    } else {
      this._renderGameplayScene(ctx);
    }


    // Flash visuel doux (badge / impact)
    if (this.flashAlpha > 0.005) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillRect(0, -this.bandOffsetY, this.vw, this.fullVh);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.vw = savedVw;
  }

  /** Couleurs réelles du ciel (palette lumineuse du monde + ambiance du décor) et du sol (bas de peinture), pour un ciel portrait cristallin 0 artefact. */
  _getBandColors(bgKey, decorMood = null) {
    this._bandColorCache ||= {};
    const cacheKey = `${bgKey}_${decorMood?.moodId || 'day'}`;
    if (this._bandColorCache[cacheKey]) return this._bandColorCache[cacheKey];
    const bg = this.assets.get(bgKey);
    const pal = this.world?.palette || {};
    const hexToRgbStr = (hex, fb) => {
      if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return fb;
      const h = hex.replace('#', '');
      const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
      if (Number.isNaN(n)) return fb;
      return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
    };
    const useMoodSky = decorMood && decorMood.moodId && decorMood.moodId !== 'day';
    const skyZenith = hexToRgbStr(useMoodSky ? decorMood.skyTop : pal.skyTop, 'rgb(64, 156, 232)');
    const skyHorizon = hexToRgbStr(useMoodSky ? decorMood.skyBottom : pal.skyBottom, 'rgb(168, 218, 250)');
    let bottom = 'rgb(184, 154, 130)';
    let bottomDeep = 'rgb(122, 99, 82)';
    if (bg && bg.width) {
      try {
        const c = document.createElement('canvas');
        c.width = 24;
        c.height = 64;
        const g = c.getContext('2d', { willReadFrequently: true });
        g.drawImage(bg, 0, 0, 24, 64);
        const d = g.getImageData(0, 61, 24, 3).data;
        let r = 0, gg = 0, b = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; }
        const br = Math.round(r / n), bgc = Math.round(gg / n), bb = Math.round(b / n);
        bottom = `rgb(${br}, ${bgc}, ${bb})`;
        bottomDeep = `rgb(${clamp(Math.round(br * 0.68), 16, 255)}, ${clamp(Math.round(bgc * 0.68), 16, 255)}, ${clamp(Math.round(bb * 0.72), 20, 255)})`;
      } catch { /* fallback */ }
    }
    const res = { skyZenith, top: skyHorizon, bottom, bottomDeep };
    this._bandColorCache[cacheKey] = res;
    return res;
  }

  /** Nuage Pixar moelleux pré-rendu une seule fois pour habiller le grand ciel portrait sans coût GPU. */
  _getCloudSprite() {
    if (this._cloudSprite) return this._cloudSprite;
    const c = document.createElement('canvas');
    c.width = 260;
    c.height = 110;
    const g = c.getContext('2d');
    const blobs = [
      [76, 66, 46, 28],
      [126, 48, 56, 36],
      [180, 64, 48, 28],
      [128, 72, 86, 24],
    ];
    for (const [cx, cy, rx, ry] of blobs) {
      const gr = g.createRadialGradient(cx, cy - ry * 0.25, rx * 0.1, cx, cy, rx);
      gr.addColorStop(0, 'rgba(255, 253, 248, 0.88)');
      gr.addColorStop(0.65, 'rgba(244, 249, 255, 0.56)');
      gr.addColorStop(1, 'rgba(240, 248, 255, 0)');
      g.fillStyle = gr;
      g.beginPath();
      g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
    }
    this._cloudSprite = c;
    return c;
  }

  _renderPortraitFill(ctx) {
    const key = this.level?.bgKey || 'world_08_port';
    const cols = this._getBandColors(key, this.level?.decorMood || null);

    // 1. Grand ciel Pixar cristallin et ensoleillé au-dessus de la scène (0 bâtiment retourné, 0 tache marron !)
    const skyH = this.bandOffsetY + 32;
    const skyGrad = ctx.createLinearGradient(0, 0, 0, skyH);
    skyGrad.addColorStop(0, cols.skyZenith);
    skyGrad.addColorStop(0.72, cols.top);
    skyGrad.addColorStop(1, cols.top);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, this.vw, skyH);

    // Halo solaire chaud en haut à droite du ciel portrait
    const sunY = Math.max(110, this.bandOffsetY * 0.38);
    const sunGlow = ctx.createRadialGradient(this.vw * 0.80, sunY, 14, this.vw * 0.80, sunY, this.vw * 0.68);
    sunGlow.addColorStop(0, 'rgba(255, 250, 224, 0.44)');
    sunGlow.addColorStop(0.45, 'rgba(255, 242, 200, 0.16)');
    sunGlow.addColorStop(1, 'rgba(255, 242, 200, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, this.vw, skyH);

    // Nuages doux qui défilent en parallaxe lente dans le ciel portrait
    if (this.bandOffsetY > 80) {
      const cloud = this._getCloudSprite();
      const span = this.vw + 320;
      const scroll = this.cameraX * 0.11 + this.elapsedTime * 10;
      ctx.save();
      for (let i = 0; i < 4; i++) {
        const cx = span - ((scroll + i * 270) % span) - 180;
        const cy = Math.max(24, this.bandOffsetY * (0.28 + (i % 3) * 0.19));
        const sc = 0.72 + (i % 3) * 0.24;
        ctx.globalAlpha = 0.62 - (i % 2) * 0.14;
        ctx.drawImage(cloud, cx, cy, 260 * sc, 110 * sc);
      }
      ctx.restore();
    }

    // 2. Prolongement propre du trottoir/sol sous la scène (derrière les commandes tactiles)
    const botStart = this.bandOffsetY + this.vh - 10;
    const botH = Math.max(0, this.fullVh - botStart + 4);
    if (botH > 0) {
      const botGrad = ctx.createLinearGradient(0, botStart, 0, this.fullVh);
      botGrad.addColorStop(0, cols.bottom);
      botGrad.addColorStop(0.42, cols.bottom);
      botGrad.addColorStop(1, cols.bottomDeep);
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, botStart, this.vw, botH);
    }
  }

  _renderPortraitBandEdges(ctx) {
    // Transition atmosphérique soyeuse peinture ↔ ciel bleu (haut) et peinture ↔ trottoir (bas) : 0 coupure nette !
    const key = this.level?.bgKey || 'world_08_port';
    const cols = this._getBandColors(key, this.level?.decorMood || null);
    const toRgba = (rgb, a) => rgb.replace('rgb(', 'rgba(').replace(')', `, ${a})`);
    const gt = ctx.createLinearGradient(0, -6, 0, 92);
    gt.addColorStop(0, toRgba(cols.top, 1));
    gt.addColorStop(0.32, toRgba(cols.top, 0.72));
    gt.addColorStop(0.68, toRgba(cols.top, 0.22));
    gt.addColorStop(1, toRgba(cols.top, 0));
    ctx.fillStyle = gt;
    ctx.fillRect(0, -6, this.vw, 98);
    const gb = ctx.createLinearGradient(0, this.vh - 38, 0, this.vh + 2);
    gb.addColorStop(0, toRgba(cols.bottom, 0));
    gb.addColorStop(1, toRgba(cols.bottom, 0.98));
    ctx.fillStyle = gb;
    ctx.fillRect(0, this.vh - 38, this.vw, 40);
  }

  _renderHomeScene(ctx) {
    // 1. Fond 4K du port au soleil levant (fidèle à ref_01_accueil.webp)
    const bg = this.assets.get('world_08_port');
    if (bg) {
      const coverScale = Math.max(this.vw / bg.width, this.vh / bg.height);
      const dw = bg.width * coverScale;
      const dh = bg.height * coverScale;
      const dx = (this.vw - dw) * 0.5;
      const dy = (this.vh - dh) * 0.5;
      ctx.drawImage(bg, dx, dy, dw, dh);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, this.vh);
      g.addColorStop(0, '#FF9E5E');
      g.addColorStop(1, '#2D6BA8');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, this.vw, this.vh);
    }

    // 2. Scintillements dorés animés sur l'eau du port
    ctx.save();
    const waterY = this.vh * 0.55;
    for (let i = 0; i < 22; i++) {
      const sx = ((i * 89 + this.elapsedTime * 18) % (this.vw * 0.85)) + this.vw * 0.08;
      const sy = waterY + (i % 5) * 14 + Math.sin(this.elapsedTime * 2.2 + i) * 2;
      const alpha = 0.22 + 0.3 * Math.max(0, Math.sin(this.elapsedTime * 3.1 + i * 1.7));
      ctx.fillStyle = `rgba(255, 240, 185, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(sx, sy, 14 + (i % 4) * 6, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 3. Rayons de soleil chauds + mouettes en vol
    this._renderSunbeams(ctx, this.vw * 0.86, 40, 'rgba(255, 236, 175, 0.14)');
    this._renderAmbient(ctx);

    // 4. Nino vivant sur son skateboard à gauche du quai (fidèle à ref_01_accueil.webp !)
    // Paysage : Nino à gauche du quai ; portrait : Nino centré avec air au-dessus et en dessous
    const ninoX = this.portrait ? this.vw * 0.5 : this.vw * 0.19;
    const ninoFootY = this.portrait ? this.vh * 0.482 : this.vh * 0.90;
    const bob = Math.sin(this.elapsedTime * 2.8) * 4;
    const tilt = Math.sin(this.elapsedTime * 1.7) * 0.035;

    // Ombre portée chaude sous le skate (paysage : Nino roule sur le quai ; portrait : Nino en plein saut, sans ombre au sol)
    if (!this.portrait) {
    ctx.save();
    ctx.fillStyle = 'rgba(28, 22, 34, 0.36)';
    ctx.beginPath();
    ctx.ellipse(ninoX + 6, ninoFootY + 4, 92, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    }

    // Particules traînée accueil
    this._renderParticles(ctx);

    const sprite = this.assets.get('nino_0');
    if (sprite) {
      const targetH = this.portrait ? 208 : 385;
      const targetW = targetH * (sprite.width / sprite.height);
      ctx.save();
      ctx.translate(ninoX, ninoFootY + bob);
      ctx.rotate(tilt);
      ctx.drawImage(sprite, -targetW * 0.5, -targetH + 8, targetW, targetH);
      ctx.restore();
    }

    // Légère vignette cinématique douce pour faire ressortir les boutons 3D
    const vig = ctx.createRadialGradient(this.vw * 0.5, this.vh * 0.45, this.vw * 0.25, this.vw * 0.5, this.vh * 0.5, this.vw * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(12,20,38,0.22)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, this.vw, this.vh);
  }

  _renderGameplayScene(ctx) {
    const level = this.level;
    const world = this.world;
    if (!level || !world) return;

    // 1. Parallaxe 4K sans couture (miroir alterné fluide, plus nerveux à haute vitesse)
    this._renderSeamlessBackground(ctx, level.bgKey, this.cameraX * 0.42);

    // 2. Rayons lumineux & ambiance vivante du monde
    const sunColor = world.id === 10
      ? 'rgba(255, 190, 120, 0.14)'
      : world.id === 5
        ? 'rgba(255, 248, 196, 0.18)'
        : 'rgba(255, 245, 210, 0.13)';
    this._renderSunbeams(ctx, this.vw * 0.78, this.portrait ? -this.bandOffsetY * 0.65 : -20, sunColor);
    if (world.id === 10) {
      this._renderFestivalSpotlights(ctx);
    }
    this._renderAmbient(ctx);

    // 3. Relief de piste / ponts / plateformes & repères de vitesse 1:1
    this._renderTrackOverlay(ctx, level, world);

    // 3b. Lignes d'air dynamiques / motion streaks proportionnelles à la vitesse
    this._renderSpeedLines(ctx);

    // 4. Ligne & arche d'arrivée (si visible)
    this._renderFinishArch(ctx, level);

    // 5. Rampes
    this._renderRamps(ctx);

    // 6. Pièces & Badges
    this._renderCollectibles(ctx);

    // 7. Obstacles arrière (ex: derrière Nino pour les arches, puis Nino, puis partie avant si arche)
    this._renderObstacles(ctx, 'back');

    // 8. Particules derrière Nino + Jeunes skateurs rivaux en course parallèle !
    this._renderRivals(ctx);
    this._renderParticles(ctx);

    // 9. Nino + ombre portée + aura de charge
    this._renderPlayer(ctx);

    // 10. Arches avant (pour que Nino glisse visuellement SOUS l'arche !)
    this._renderObstacles(ctx, 'front');

    // 11. Popups de score & combo
    this._renderPopups(ctx);
  }

  _renderSeamlessBackground(ctx, bgKey, scrollPx) {
    const bg = this.assets.get(bgKey);
    if (!bg) {
      const pal = this.world?.palette || { skyTop: '#56B4F5', skyBottom: '#FDE8C8' };
      const g = ctx.createLinearGradient(0, 0, 0, this.vh);
      g.addColorStop(0, pal.skyTop);
      g.addColorStop(1, pal.skyBottom);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, this.vw, this.vh);
      return;
    }

    // Boucle SANS miroir en opaque pur (ultra-rapide GPU 60 FPS !), avec ambiance du décor pré-cuite
    const src = this._getLoopBg(bgKey, this.level?.decorMood || null) || bg;
    const scale = this.vh / src.height;
    const tileW = Math.ceil(src.width * scale);
    const startTile = Math.floor(scrollPx / tileW);
    const offset = -(scrollPx - startTile * tileW);

    for (let t = -1; t <= Math.ceil(this.vw / tileW) + 1; t++) {
      const drawX = Math.floor(offset + t * tileW);
      if (drawX > this.vw || drawX + tileW < 0) continue;
      ctx.drawImage(src, drawX, 0, tileW + 1, this.vh);
    }
    if (this.portrait) {
      this._renderPortraitBandEdges(ctx);
    }
    return;

    // Voile lumineux atmosphérique très doux aux jonctions de tuiles (gomme toute symétrie miroir visible)
    const seamLight = this.world?.palette?.ambientLight || '#FFF4D6';
    for (let t = 0; t <= Math.ceil(this.vw / tileW) + 1; t++) {
      const seamX = Math.floor(offset + t * tileW);
      if (seamX < -120 || seamX > this.vw + 120) continue;
      const g = ctx.createLinearGradient(seamX - 75, 0, seamX + 75, 0);
      g.addColorStop(0, 'rgba(255,248,225,0)');
      g.addColorStop(0.5, 'rgba(255,248,225,0.16)');
      g.addColorStop(1, 'rgba(255,248,225,0)');
      ctx.fillStyle = g;
      ctx.fillRect(seamX - 75, 0, 150, this.vh * 0.68);
    }
    void seamLight;
  }

  /** Prépare une fois par décor la version « boucle fondue » de la peinture (avec ambiance lumineuse du niveau). */
  _getLoopBg(bgKey, decorMood = null) {
    this._loopCache ||= {};
    const moodId = decorMood?.moodId || 'day';
    const cacheKey = `${bgKey}_${moodId}`;
    if (this._loopCache[cacheKey]) return this._loopCache[cacheKey];
    const bg = this.assets.get(bgKey);
    if (!bg || !bg.width) return null;
    try {
      const W = bg.width;
      const H = bg.height;
      const ov = Math.round(W * 0.3);
      const L = W - ov;
      const c = document.createElement('canvas');
      c.width = L;
      c.height = H;
      const g = c.getContext('2d');
      g.drawImage(bg, 0, 0);
      // Raccord « couture invisible » (technique du patchwork d'images)
      const full = document.createElement('canvas');
      full.width = W;
      full.height = H;
      const fg = full.getContext('2d', { willReadFrequently: true });
      fg.drawImage(bg, 0, 0);
      const tail = fg.getImageData(L, 0, ov, H).data;
      const head = fg.getImageData(0, 0, ov, H).data;
      const cost = new Float32Array(ov * H);
      const from = new Int16Array(ov * H);
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < ov; x++) {
          const i = (y * ov + x) * 4;
          const d = Math.abs(tail[i] - head[i]) + Math.abs(tail[i + 1] - head[i + 1]) + Math.abs(tail[i + 2] - head[i + 2]);
          const edgePenalty = x < 12 || x > ov - 12 ? 400 : 0;
          let best = 0;
          let bx = x;
          if (y > 0) {
            best = Infinity;
            for (let k = -1; k <= 1; k++) {
              const xx = x + k;
              if (xx < 0 || xx >= ov) continue;
              const v = cost[(y - 1) * ov + xx];
              if (v < best) { best = v; bx = xx; }
            }
          }
          cost[y * ov + x] = d + edgePenalty + best;
          from[y * ov + x] = bx;
        }
      }
      const path = new Int16Array(H);
      let px = 0;
      let bestEnd = Infinity;
      for (let x = 0; x < ov; x++) {
        const v = cost[(H - 1) * ov + x];
        if (v < bestEnd) { bestEnd = v; px = x; }
      }
      for (let y = H - 1; y >= 0; y--) {
        path[y] = px;
        px = from[y * ov + px];
      }
      const out = g.createImageData(ov, H);
      const o = out.data;
      const F = 7;
      for (let y = 0; y < H; y++) {
        const cut = path[y];
        for (let x = 0; x < ov; x++) {
          const i = (y * ov + x) * 4;
          const a = x <= cut - F ? 1 : x >= cut + F ? 0 : (cut + F - x) / (2 * F);
          o[i] = tail[i] * a + head[i] * (1 - a);
          o[i + 1] = tail[i + 1] * a + head[i + 1] * (1 - a);
          o[i + 2] = tail[i + 2] * a + head[i + 2] * (1 - a);
          o[i + 3] = 255;
        }
      }
      g.putImageData(out, 0, 0);

      // Si le décor a une ambiance dédiée (coucher de soleil, matin cristallin, crépuscule), pré-cuire sur le canvas une seule fois !
      if (decorMood && moodId !== 'day') {
        const styled = document.createElement('canvas');
        styled.width = L;
        styled.height = H;
        const sg = styled.getContext('2d');
        if (decorMood.filter && decorMood.filter !== 'none') sg.filter = decorMood.filter;
        sg.drawImage(c, 0, 0);
        sg.filter = 'none';
        if (decorMood.tint) {
          const grad = sg.createLinearGradient(0, 0, 0, H);
          grad.addColorStop(0, decorMood.tint);
          grad.addColorStop(0.65, decorMood.tint);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          sg.fillStyle = grad;
          sg.fillRect(0, 0, L, H);
        }
        this._loopCache[cacheKey] = styled;
        return styled;
      }

      this._loopCache[cacheKey] = c;
      return c;
    } catch {
      return null;
    }
  }

  /** Rayon de lumière volumétrique doux (bords flous + fondu en longueur), préparé une seule fois par couleur. */
  _getBeamSprite(color) {
    this._beamCache ||= {};
    if (this._beamCache[color]) return this._beamCache[color];
    const W = 300;
    const H = 800;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    g.filter = 'blur(16px)';
    const lg = g.createLinearGradient(0, 0, 0, H);
    lg.addColorStop(0, color);
    lg.addColorStop(0.55, color.replace(/[\d.]+\)$/, (m) => `${(parseFloat(m) * 0.55).toFixed(3)})`));
    lg.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(W / 2 - 14, 20);
    g.lineTo(W / 2 + 14, 20);
    g.lineTo(W - 40, H - 40);
    g.lineTo(40, H - 40);
    g.closePath();
    g.fill();
    this._beamCache[color] = c;
    return c;
  }

  _getButterflySprite(color) {
    this._bflyCache ||= {};
    if (this._bflyCache[color]) return this._bflyCache[color];
    const R = 4;
    const wing = document.createElement('canvas');
    wing.width = 12 * R;
    wing.height = 22 * R;
    const g = wing.getContext('2d');
    g.scale(R, R);
    g.translate(0, 12);
    const gUp = g.createRadialGradient(4, -3, 0.5, 5, -4, 8);
    gUp.addColorStop(0, 'rgba(255,255,255,0.95)');
    gUp.addColorStop(0.45, color);
    gUp.addColorStop(1, 'rgba(40,30,60,0.85)');
    g.fillStyle = gUp;
    g.beginPath();
    g.ellipse(5, -4, 6.5, 4.6, -0.5, 0, Math.PI * 2);
    g.fill();
    g.globalAlpha = 0.9;
    g.beginPath();
    g.ellipse(4, 3.2, 4.2, 3.2, 0.45, 0, Math.PI * 2);
    g.fill();
    const body = document.createElement('canvas');
    body.width = 10 * R;
    body.height = 20 * R;
    const b = body.getContext('2d');
    b.scale(R, R);
    b.translate(5, 12);
    b.strokeStyle = 'rgba(45,30,25,0.9)';
    b.lineWidth = 1.6;
    b.lineCap = 'round';
    b.beginPath();
    b.moveTo(0, -6);
    b.lineTo(0, 6);
    b.moveTo(0, -6);
    b.quadraticCurveTo(-2, -10, -4, -11);
    b.moveTo(0, -6);
    b.quadraticCurveTo(2, -10, 4, -11);
    b.stroke();
    const res = { wing, body };
    this._bflyCache[color] = res;
    return res;
  }

  _prewarmBeams() {
    for (const c of ['rgba(255, 190, 120, 0.14)', 'rgba(255, 248, 196, 0.18)', 'rgba(255, 245, 210, 0.13)', 'rgba(255, 236, 175, 0.14)']) this._getBeamSprite(c);
  }

  /** Pré-rend une seule fois les sprites FX 4K (ombre douce, pièce 3D, badge, halo rubis) : 0 gradient par frame → 60 FPS béton ! */
  _prewarmFxSprites() {
    if (this._fxReady) return;
    this._fxReady = true;

    // 1. Ombre portée douce au sol (128×64)
    const sh = document.createElement('canvas');
    sh.width = 128; sh.height = 64;
    const sg = sh.getContext('2d');
    sg.save();
    sg.scale(1, 0.5);
    const sGrad = sg.createRadialGradient(64, 64, 8, 64, 64, 62);
    sGrad.addColorStop(0, 'rgba(14, 18, 32, 1)');
    sGrad.addColorStop(0.62, 'rgba(14, 18, 32, 0.52)');
    sGrad.addColorStop(1, 'rgba(14, 18, 32, 0)');
    sg.fillStyle = sGrad;
    sg.beginPath();
    sg.arc(64, 64, 62, 0, Math.PI * 2);
    sg.fill();
    sg.restore();
    this._softShadowSprite = sh;

    // 2. Pièce dorée 3D haute netteté (96×96, centrée à 48,48)
    const coin = document.createElement('canvas');
    coin.width = 96; coin.height = 96;
    const cg = coin.getContext('2d');
    cg.translate(48, 48);
    cg.scale(2, 2);
    // Halo doré doux
    const ch = cg.createRadialGradient(0, 0, 6, 0, 0, 22);
    ch.addColorStop(0, 'rgba(255, 224, 96, 0.36)');
    ch.addColorStop(1, 'rgba(255, 214, 10, 0)');
    cg.fillStyle = ch;
    cg.beginPath(); cg.arc(0, 0, 22, 0, Math.PI * 2); cg.fill();
    // Tranche 3D
    cg.fillStyle = '#B45309';
    cg.beginPath(); cg.ellipse(2.4, 1.4, 14, 14, 0, 0, Math.PI * 2); cg.fill();
    // Face brillante
    const cf = cg.createLinearGradient(-12, -12, 12, 12);
    cf.addColorStop(0, '#FFF8CC');
    cf.addColorStop(0.42, '#FACC15');
    cf.addColorStop(1, '#D97706');
    cg.fillStyle = cf;
    cg.beginPath(); cg.arc(0, 0, 14, 0, Math.PI * 2); cg.fill();
    cg.strokeStyle = '#92400E';
    cg.lineWidth = 2;
    cg.stroke();
    // Reflet spéculaire verre/or
    cg.fillStyle = 'rgba(255,255,255,0.52)';
    cg.beginPath(); cg.ellipse(-4, -5.5, 4.5, 2.2, -0.5, 0, Math.PI * 2); cg.fill();
    // Étoile gravée
    cg.fillStyle = '#FFFBEB';
    this._drawStarPath(cg, 0, 0, 5, 6.2, 2.8);
    cg.fill();
    this._coinSprite = coin;

    // 3. Badge étoile 3D haute netteté (128×128)
    const badge = document.createElement('canvas');
    badge.width = 128; badge.height = 128;
    const bg = badge.getContext('2d');
    bg.translate(64, 64);
    bg.scale(1.6, 1.6);
    const ba = bg.createRadialGradient(0, 0, 8, 0, 0, 38);
    ba.addColorStop(0, 'rgba(255, 224, 102, 0.72)');
    ba.addColorStop(0.58, 'rgba(168, 85, 247, 0.28)');
    ba.addColorStop(1, 'rgba(255, 255, 255, 0)');
    bg.fillStyle = ba;
    bg.beginPath(); bg.arc(0, 0, 38, 0, Math.PI * 2); bg.fill();
    bg.fillStyle = '#581C87';
    bg.beginPath(); bg.arc(0, 3, 22, 0, Math.PI * 2); bg.fill();
    const bm = bg.createLinearGradient(-18, -18, 18, 18);
    bm.addColorStop(0, '#C084FC');
    bm.addColorStop(0.5, '#7C3AED');
    bm.addColorStop(1, '#4C1D95');
    bg.fillStyle = bm;
    bg.beginPath(); bg.arc(0, 0, 21, 0, Math.PI * 2); bg.fill();
    bg.strokeStyle = '#FDE047';
    bg.lineWidth = 4;
    bg.stroke();
    bg.fillStyle = '#FEF08A';
    this._drawStarPath(bg, 0, 0, 5, 12, 5.5);
    bg.fill();
    this._badgeSprite = badge;

    // 4. Halo rubis/or pré-rendu pour les cœurs en piste (128×128)
    const hh = document.createElement('canvas');
    hh.width = 128; hh.height = 128;
    const hg = hh.getContext('2d');
    const hGrad = hg.createRadialGradient(64, 64, 8, 64, 64, 62);
    hGrad.addColorStop(0, 'rgba(255, 232, 130, 0.75)');
    hGrad.addColorStop(0.55, 'rgba(255, 68, 112, 0.36)');
    hGrad.addColorStop(1, 'rgba(255, 68, 112, 0)');
    hg.fillStyle = hGrad;
    hg.beginPath(); hg.arc(64, 64, 62, 0, Math.PI * 2); hg.fill();
    this._heartHaloSprite = hh;
  }

  _renderSunbeams(ctx, originX, originY, color) {
    const sprite = this._getBeamSprite(color);
    ctx.save();
    const pulse = 0.72 + 0.18 * Math.sin(this.elapsedTime * 1.4);
    for (let i = 0; i < 3; i++) {
      const ang = 2.08 + i * 0.26 + Math.sin(this.elapsedTime * 0.5 + i) * 0.025;
      const len = 780;
      const spread = (62 + i * 16) * 2.4;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.translate(originX, originY);
      ctx.rotate(ang - Math.PI / 2);
      ctx.drawImage(sprite, -spread / 2, -10, spread, len);
      ctx.restore();
    }
    ctx.restore();
  }

  _renderFestivalSpotlights(ctx) {
    ctx.save();
    const colors = ['rgba(255,61,127,0.16)', 'rgba(56,189,248,0.16)', 'rgba(250,204,21,0.15)'];
    for (let i = 0; i < 3; i++) {
      const baseX = this.vw * (0.2 + i * 0.3);
      const sway = Math.sin(this.elapsedTime * (1.2 + i * 0.35) + i) * 260;
      const grad = ctx.createLinearGradient(baseX, this.vh * 0.55, baseX + sway, 0);
      grad.addColorStop(0, colors[i]);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(baseX - 24, this.vh * 0.58);
      ctx.lineTo(baseX + sway - 110, 0);
      ctx.lineTo(baseX + sway + 110, 0);
      ctx.lineTo(baseX + 24, this.vh * 0.58);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  _renderAmbient(ctx) {
    ctx.save();
    for (let i = 0; i < this.ambientEntities.length; i++) {
      const a = this.ambientEntities[i];
      if (a.kind === 'seagulls') {
        const wing = Math.sin(a.phase) * 7 * a.size;
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 2.4 * a.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(a.x - 13 * a.size, a.y - wing);
        ctx.quadraticCurveTo(a.x - 5 * a.size, a.y - 6 * a.size, a.x, a.y);
        ctx.quadraticCurveTo(a.x + 5 * a.size, a.y - 6 * a.size, a.x + 13 * a.size, a.y - wing);
        ctx.stroke();
      } else if (a.kind === 'butterflies') {
        // Papillon nuancé : 4 ailes dégradées qui battent (ouverture 3D), corps et antennes sombres
        // Papillon préparé une fois par couleur (ailes dégradées + corps + antennes), puis seulement affiché : léger même sur petit téléphone
        const s = a.size;
        const open = 0.25 + 0.75 * Math.abs(Math.sin(a.phase));
        const spr = this._getButterflySprite(a.color);
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(Math.sin(a.phase * 0.35) * 0.25);
        ctx.scale(s, s);
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.scale(side * open, 1);
          ctx.drawImage(spr.wing, 0, -12, 12, 22);
          ctx.restore();
        }
        ctx.drawImage(spr.body, -5, -12, 10, 20);
        ctx.restore();
      } else if (a.kind === 'petals' || a.kind === 'festival') {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.phase * 0.6);
        ctx.fillStyle = a.color;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.ellipse(0, 0, 5.5 * a.size, 3 * a.size, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        const alpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(a.phase));
        ctx.fillStyle = `rgba(255, 246, 200, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 2.5 * a.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _renderTrackOverlay(ctx, level, world) {
    // Bande de piste subtile qui suit exactement le terrainProfile (ponts, pentes, plateformes)
    // tout en laissant briller le sol peint 4K en dessous !
    const step = 40;
    const startX = Math.floor(this.cameraX / step) * step - step;
    const endX = this.cameraX + this.vw + step * 2;

    ctx.save();

    // 1. Si la section est nettement surélevée (pont / passerelle / terrasse), dessiner une fine bordure sculptée
    // sans jamais masquer les fleurs/décors peints 4K en bas de l'écran !
    let hasBridge = false;
    for (let wx = startX; wx <= endX; wx += step) {
      if (this._groundScreenYAt(wx) < this.groundBaseY - 18) {
        hasBridge = true;
        break;
      }
    }
    if (hasBridge) {
      ctx.beginPath();
      for (let wx = startX; wx <= endX; wx += step) {
        const sx = wx - this.cameraX;
        const gy = this._groundScreenYAt(wx);
        if (wx === startX) ctx.moveTo(sx, gy + 10);
        else ctx.lineTo(sx, gy + 10);
      }
      for (let wx = endX; wx >= startX; wx -= step) {
        const sx = wx - this.cameraX;
        const gy = this._groundScreenYAt(wx);
        ctx.lineTo(sx, gy + 28);
      }
      ctx.closePath();
      ctx.fillStyle = world.palette.groundTop;
      ctx.globalAlpha = 0.88;
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.beginPath();
      for (let wx = startX; wx <= endX; wx += step) {
        const sx = wx - this.cameraX;
        const gy = this._groundScreenYAt(wx);
        if (wx === startX) ctx.moveTo(sx, gy + 10);
        else ctx.lineTo(sx, gy + 10);
      }
      ctx.strokeStyle = 'rgba(255, 245, 224, 0.72)';
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }

    // 2. Repères de piste 1:1 (pointillés route / joints planches teck / cailloux sentier) pour une vraie sensation de vitesse
    const dashSpacing = world.surface === 'deck' || world.surface === 'festival' ? 110 : 140;
    const firstDash = Math.floor(this.cameraX / dashSpacing) * dashSpacing;
    for (let wx = firstDash; wx < this.cameraX + this.vw + dashSpacing; wx += dashSpacing) {
      const sx = wx - this.cameraX;
      const gy = this._groundScreenYAt(wx) + 14;
      if (world.surface === 'asphalt' || world.surface === 'coast') {
        ctx.fillStyle = 'rgba(255, 252, 240, 0.55)';
        ctx.beginPath();
        ctx.roundRect(sx, gy - 3, 52, 6, 3);
        ctx.fill();
      } else if (world.surface === 'deck' || world.surface === 'festival') {
        ctx.strokeStyle = 'rgba(84, 48, 22, 0.35)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(sx, gy - 12);
        ctx.lineTo(sx - 18, gy + 32);
        ctx.stroke();
      } else {
        ctx.fillStyle = 'rgba(255, 244, 214, 0.25)';
        ctx.beginPath();
        ctx.ellipse(sx, gy + 4, 22, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  _renderSpeedLines(ctx) {
    const p = this.player;
    const speedRatio = clamp((p.speed - 420) / 340, 0, 1);
    const boostBonus = p.speedBoostTimer > 0 ? 0.35 : 0;
    const comboBonus = Math.min(0.25, this.runStats.combo * 0.04);
    const intensity = clamp(speedRatio * 0.65 + boostBonus + comboBonus, 0.12, 0.95);
    const lineCount = Math.round(6 + intensity * 9);

    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < lineCount; i++) {
      const seed = i * 173.3;
      const travel = (this.elapsedTime * (p.speed * 1.85 + (i % 4) * 140) + seed * 9) % (this.vw + 340);
      const sx = this.vw + 160 - travel;
      const sy = 96 + ((i * 61) % Math.round(this.vh * 0.72));
      const len = 48 + intensity * 86 + (i % 3) * 22;
      const alpha = (0.09 + intensity * 0.18) * (i % 2 === 0 ? 1 : 0.68);

      // 0 allocation de gradient par frame : trait principal doux + pointe lumineuse
      ctx.strokeStyle = `rgba(224, 242, 254, ${(alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = i % 3 === 0 ? 2.6 : 1.8;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + len, sy);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + len * 0.42, sy);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSoftGroundShadow(ctx, cx, gy, rx, ry, maxAlpha = 0.40) {
    if (this._softShadowSprite) {
      ctx.save();
      ctx.globalAlpha *= maxAlpha;
      ctx.drawImage(this._softShadowSprite, cx - rx, gy - ry, rx * 2, ry * 2);
      ctx.restore();
      return;
    }
    const grad = ctx.createRadialGradient(cx, gy, rx * 0.12, cx, gy, rx);
    grad.addColorStop(0, `rgba(14, 18, 32, ${maxAlpha.toFixed(2)})`);
    grad.addColorStop(0.62, `rgba(14, 18, 32, ${(maxAlpha * 0.52).toFixed(2)})`);
    grad.addColorStop(1, 'rgba(14, 18, 32, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, gy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  _renderFinishArch(ctx, level) {
    const sx = this._worldToScreenX(level.lengthPx);
    if (sx < -220 || sx > this.vw + 220) return;
    const gy = this._groundScreenYAt(level.lengthPx);

    ctx.save();
    // Tapis d'arrivée damier au sol
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#1E293B';
      ctx.fillRect(sx - 18, gy - 8 + i * 8, 18, 8);
      ctx.fillStyle = i % 2 === 1 ? '#FFFFFF' : '#1E293B';
      ctx.fillRect(sx, gy - 8 + i * 8, 18, 8);
    }

    // Poteaux dorés 3D
    const postGrad = ctx.createLinearGradient(sx - 12, 0, sx + 12, 0);
    postGrad.addColorStop(0, '#B45309');
    postGrad.addColorStop(0.5, '#FDE047');
    postGrad.addColorStop(1, '#92400E');
    ctx.fillStyle = postGrad;
    ctx.beginPath();
    ctx.roundRect(sx - 10, gy - 265, 20, 275, 6);
    ctx.fill();

    // Bannière flottante damier + texte ARRIVÉE
    const wave = Math.sin(this.elapsedTime * 5) * 4;
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.roundRect(sx - 92, gy - 275 + wave, 184, 58, 14);
    ctx.fill();
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Frise damier en haut de la bannière
    for (let c = 0; c < 11; c++) {
      ctx.fillStyle = c % 2 === 0 ? '#FFFFFF' : '#1E293B';
      ctx.fillRect(sx - 82 + c * 15, gy - 268 + wave, 15, 10);
    }

    ctx.font = '900 22px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFE066';
    ctx.fillText(this._t('hud.finish', 'ARRIVÉE !'), sx, gy - 231 + wave);
    ctx.restore();
  }

  _renderRamps(ctx) {
    const rampImg = this.assets.get('obs_ramp');
    const springImg = this.assets.get('obs_spring_ramp');
    for (let i = 0; i < this.ramps.length; i++) {
      const r = this.ramps[i];
      const sx = this._worldToScreenX(r.x);
      if (sx + r.width < -160 || sx > this.vw + 160) continue;
      const gy = this._groundScreenYAt(r.x + r.width * 0.5);

      ctx.save();
      // Ombre portée douce réaliste au sol
      this._drawSoftGroundShadow(ctx, sx + r.width * 0.54, gy + 13, r.width * 0.66, 15, 0.42);

      const img = r.type === 'spring' && springImg ? springImg : rampImg;

      // Halo ressort doré/cyan dynamique sous les rampes spring
      if (r.type === 'spring') {
        const glow = 0.28 + 0.20 * Math.sin(this.elapsedTime * 6.5);
        const halo = ctx.createRadialGradient(
          sx + r.width * 0.52, gy - r.height * 0.35, 10,
          sx + r.width * 0.52, gy - r.height * 0.35, r.width * 0.72
        );
        halo.addColorStop(0, `rgba(56, 189, 248, ${glow.toFixed(2)})`);
        halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.ellipse(sx + r.width * 0.52, gy - r.height * 0.35, r.width * 0.72, r.height * 0.78, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      if (img) {
        const drawW = r.type === 'spring' ? r.width * 1.28 : r.width * 1.32;
        const drawH = drawW * (img.height / img.width);
        ctx.drawImage(img, sx - r.width * 0.10, gy + 15 - drawH, drawW, drawH);
      }

      // Chevrons lumineux d'appel au sol devant la rampe
      const pulse = 0.50 + 0.45 * Math.sin(this.elapsedTime * 7.5);
      ctx.strokeStyle = r.type === 'spring'
        ? `rgba(56, 189, 248, ${pulse.toFixed(2)})`
        : `rgba(255, 224, 102, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      for (let c = 0; c < 2; c++) {
        const cx = sx - 28 - c * 18;
        ctx.beginPath();
        ctx.moveTo(cx - 6, gy - 2);
        ctx.lineTo(cx + 4, gy + 6);
        ctx.lineTo(cx - 6, gy + 14);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  _renderCollectibles(ctx) {
    // Pièces dorées tournantes en relief 3D (sprite 4K pré-rendu → brillant & 0 gradient par frame)
    for (let i = 0; i < this.coins.length; i++) {
      const c = this.coins[i];
      if (c.collected) continue;
      const sx = this._worldToScreenX(c.x);
      if (sx < -40 || sx > this.vw + 40) continue;
      const bob = Math.sin(this.elapsedTime * 5 + c.bobPhase) * 5;
      const sy = this._worldToScreenY(c.x, c.yOffset) + bob;
      const spinX = 0.55 + 0.45 * Math.abs(Math.cos(this.elapsedTime * 4.2 + c.bobPhase));

      if (this._coinSprite) {
        const w = 48 * spinX;
        ctx.drawImage(this._coinSprite, sx - w * 0.5, sy - 24, w, 48);
      }
    }

    // 3 Badges spéciaux lumineux (sprite 4K pré-rendu)
    for (let i = 0; i < this.badges.length; i++) {
      const b = this.badges[i];
      if (b.collected) continue;
      const sx = this._worldToScreenX(b.x);
      if (sx < -60 || sx > this.vw + 60) continue;
      const bob = Math.sin(this.elapsedTime * 4 + b.bobPhase) * 7;
      const sy = this._worldToScreenY(b.x, b.yOffset) + bob;
      const pulse = 1 + Math.sin(this.elapsedTime * 4.5 + b.bobPhase) * 0.05;

      if (this._badgeSprite) {
        const size = 80 * pulse;
        ctx.drawImage(this._badgeSprite, sx - size * 0.5, sy - size * 0.5, size, size);
      }
    }

    // Cœurs rubis 3D récupérables en piste (flottement sinusoïdal + halo doré pulsant + étincelles)
    const heartImg = this.assets.get('ui_heart_ruby');
    for (let i = 0; i < this.hearts.length; i++) {
      const h = this.hearts[i];
      if (h.collected) continue;
      const sx = this._worldToScreenX(h.x);
      if (sx < -70 || sx > this.vw + 70) continue;
      const bob = Math.sin(this.elapsedTime * 3.8 + h.bobPhase) * 8;
      const pulse = 1 + Math.sin(this.elapsedTime * 5.2 + h.bobPhase) * 0.07;
      const sy = this._worldToScreenY(h.x, h.yOffset) + bob;

      ctx.save();
      ctx.translate(sx, sy);

      // Halo doré/rubis pulsant (sprite pré-rendu)
      const haloSize = 88 * pulse;
      if (this._heartHaloSprite) {
        ctx.drawImage(this._heartHaloSprite, -haloSize * 0.5, -haloSize * 0.5, haloSize, haloSize);
      }

      // 4 petites étincelles dorées en orbite
      for (let s = 0; s < 4; s++) {
        const ang = this.elapsedTime * 2.4 + h.bobPhase + (s * Math.PI) / 2;
        const ox = Math.cos(ang) * 32;
        const oy = Math.sin(ang) * 26;
        const twinkle = 0.55 + 0.45 * Math.sin(this.elapsedTime * 7 + s * 1.9);
        ctx.fillStyle = `rgba(255, 245, 185, ${twinkle.toFixed(2)})`;
        this._drawStarPath(ctx, ox, oy, 4, 5.2 * twinkle, 2.1 * twinkle);
        ctx.fill();
      }

      // Sprite cœur rubis 3D Pixar
      ctx.scale(pulse, pulse);
      if (heartImg) {
        const drawW = 54;
        const drawH = drawW * (heartImg.height / heartImg.width);
        ctx.drawImage(heartImg, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
      } else {
        ctx.fillStyle = '#E11D48';
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  _drawStarPath(ctx, cx, cy, spikes, outerR, innerR) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
  }

  _renderObstacles(ctx, pass) {
    for (let i = 0; i < this.obstacles.length; i++) {
      const o = this.obstacles[i];
      const isFrontPass = o.actionRequired === 'slide';
      if (pass === 'front' && !isFrontPass) continue;
      if (pass === 'back' && isFrontPass) continue;

      const ox = o.x + (o.walkOffset || 0);
      const sx = this._worldToScreenX(ox);
      if (sx + o.width < -180 || sx > this.vw + 220) continue;

      const gy = this._groundScreenYAt(ox + o.width * 0.5);

      ctx.save();

      // Si animal en esquive joyeuse, petit bond vers l'arrière-plan
      if (o.dodging) {
        const hop = Math.sin(Math.min(1, o.dodgeT * 3) * Math.PI) * 36;
        ctx.globalAlpha = Math.max(0.15, 1 - o.dodgeT * 0.7);
        ctx.translate(0, -hop - o.dodgeT * 18);
      }

      // Ombre portée douce réaliste au sol sous chaque sprite Pixar 3D
      const shadowRx = o.type === 'car_parked'
        ? 106
        : o.actionRequired === 'slide'
          ? 96
          : Math.max(38, o.width * 0.64);
      const shadowRy = o.type === 'car_parked' ? 15 : 12;
      this._drawSoftGroundShadow(ctx, sx + o.width * 0.5, gy + 12, shadowRx, shadowRy, o.actionRequired === 'slide' ? 0.24 : 0.42);

      this._drawObstacleVisual(ctx, o, sx, gy);
      ctx.restore();
    }
  }

  _drawObstacleVisual(ctx, o, sx, gy) {
    const cx = sx + o.width * 0.5;
    switch (o.type) {
      case 'dog_friendly': {
        const img = this.assets.get('obs_dog');
        const hop = Math.abs(Math.sin(o.animPhase * 1.4)) * 7;
        const tilt = Math.sin(o.animPhase * 1.4) * 0.06;
        if (img) {
          const drawH = 78;
          const drawW = drawH * (img.width / img.height);
          ctx.save();
          ctx.translate(cx, gy + 12 - hop);
          ctx.rotate(tilt);
          ctx.drawImage(img, -drawW * 0.5, -drawH, drawW, drawH);
          ctx.restore();
        }
        break;
      }
      case 'cat_friendly': {
        const img = this.assets.get('obs_cat');
        const bob = Math.sin(o.animPhase) * 2.5;
        if (img) {
          const drawH = 70;
          const drawW = drawH * (img.width / img.height);
          ctx.drawImage(img, cx - drawW * 0.5, gy + 12 - drawH + bob, drawW, drawH);
        }
        break;
      }
      case 'trashcan': {
        // Vrai sprite Pixar 3D poubelle métal/bois dédié (obs_trashcan.webp)
        const img = this.assets.get('obs_trashcan');
        if (img) {
          const drawH = 82;
          const drawW = drawH * (img.width / img.height);
          ctx.drawImage(img, cx - drawW * 0.5, gy + 13 - drawH, drawW, drawH);
        }
        break;
      }
      case 'bench': {
        // Vrai sprite Pixar 3D banc bois/fonte dédié (obs_bench_only.webp)
        const img = this.assets.get('obs_bench_only') || this.assets.get('obs_bench');
        if (img) {
          const drawW = 132;
          const drawH = drawW * (img.height / img.width);
          ctx.drawImage(img, cx - drawW * 0.5, gy + 14 - drawH, drawW, drawH);
        }
        break;
      }
      case 'barrier': {
        // Vrai sprite Pixar 3D barrière travaux rouge/blanc + cônes (obs_barrier.webp)
        const img = this.assets.get('obs_barrier');
        if (img) {
          const drawW = 118;
          const drawH = drawW * (img.height / img.width);
          ctx.drawImage(img, cx - drawW * 0.5, gy + 14 - drawH, drawW, drawH);
        }
        break;
      }
      case 'crate': {
        // Vrai sprite Pixar 3D caisse bois port + bouée (obs_crate.webp)
        const img = this.assets.get('obs_crate');
        if (img) {
          const drawW = 108;
          const drawH = drawW * (img.height / img.width);
          ctx.drawImage(img, cx - drawW * 0.5, gy + 14 - drawH, drawW, drawH);
        }
        break;
      }
      case 'car_parked': {
        // Vraie citadine turquoise Pixar 3D (obs_car.webp) + discret marquage blanc de place au sol
        const img = this.assets.get('obs_car');
        const drawW = 204;
        const drawH = img ? drawW * (img.height / img.width) : 108;

        // Discret marquage blanc de place de stationnement au sol
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - drawW * 0.54, gy + 4);
        ctx.lineTo(cx + drawW * 0.54, gy + 4);
        ctx.lineTo(cx + drawW * 0.59, gy + 21);
        ctx.lineTo(cx - drawW * 0.59, gy + 21);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();

        if (img) {
          ctx.drawImage(img, cx - drawW * 0.5, gy + 15 - drawH, drawW, drawH);
        }
        break;
      }
      case 'log': {
        const img = this.assets.get('obs_log');
        if (img) {
          const drawW = 156;
          const drawH = drawW * (img.height / img.width);
          ctx.drawImage(img, cx - drawW * 0.5, gy + 16 - drawH, drawW, drawH);
        }
        break;
      }
      case 'root': {
        // Vraie racine/souche moussue Pixar 3D (obs_root.webp)
        const img = this.assets.get('obs_root');
        if (img) {
          const drawW = 136;
          const drawH = drawW * (img.height / img.width);
          ctx.drawImage(img, cx - drawW * 0.5, gy + 14 - drawH, drawW, drawH);
        }
        break;
      }
      case 'stump': {
        // Souche moussue Pixar 3D retournée en miroir + proportion plus compacte (obs_root.webp)
        const img = this.assets.get('obs_root');
        if (img) {
          const drawW = 114;
          const drawH = 66;
          ctx.save();
          ctx.translate(cx, gy + 14);
          ctx.scale(-1, 1);
          ctx.drawImage(img, -drawW * 0.5, -drawH, drawW, drawH);
          ctx.restore();
        }
        break;
      }
      case 'rope': {
        const img = this.assets.get('obs_rope');
        if (img) {
          const drawW = 112;
          const drawH = drawW * (img.height / img.width);
          ctx.drawImage(img, cx - drawW * 0.5, gy + 14 - drawH, drawW, drawH);
        }
        break;
      }
      case 'luggage_cart': {
        const img = this.assets.get('obs_luggage');
        if (img) {
          const drawH = 118;
          const drawW = drawH * (img.width / img.height);
          ctx.drawImage(img, cx - drawW * 0.5, gy + 15 - drawH, drawW, drawH);
        }
        break;
      }
      case 'arch_low':
      case 'branch_low': {
        const img = this.assets.get('obs_arch');
        if (img) {
          const drawW = 212;
          const drawH = 172;
          ctx.drawImage(img, cx - drawW * 0.5, gy + 16 - drawH, drawW, drawH);
        }
        this._drawSlideHintSign(ctx, cx, gy - 122);
        break;
      }
      case 'sign_low': {
        // Vrai auvent rayé rouge/blanc Pixar 3D (obs_awning.webp) à glisser dessous !
        const img = this.assets.get('obs_awning');
        if (img) {
          const drawW = 188;
          const drawH = 152;
          ctx.drawImage(img, cx - drawW * 0.5, gy + 14 - drawH, drawW, drawH);
        }
        this._drawSlideHintSign(ctx, cx, gy - 118);
        break;
      }
      default: {
        // Rendu des +105 obstacles Pixar 3D supplémentaires (sol & arches à glisser)
        const spec = EXTRA_OBSTACLE_CATALOG[o.type];
        const sKey = o.spriteKey || spec?.spriteKey;
        const img = sKey ? this.assets.get(sKey) : null;
        if (img) {
          const isDrone = sKey === 'obs_x62';
          const hoverY = isDrone ? Math.sin(this.elapsedTime * 5.2 + o.x * 0.02) * 7 - 58 : 0;
          const drawH = o.drawH || spec?.drawH || 96;
          const drawW = drawH * (img.width / img.height);
          ctx.save();
          ctx.translate(cx, gy + 14 + hoverY);
          if (o.flipX || spec?.flipX) ctx.scale(-1, 1);
          ctx.drawImage(img, -drawW * 0.5, -drawH, drawW, drawH);
          ctx.restore();
        }
        if (o.actionRequired === 'slide') {
          this._drawSlideHintSign(ctx, cx, gy - 122);
        }
        break;
      }
    }
  }

  /** Dessine les 3 jeunes skateurs qui courent en parallèle avec Nino */
  _renderRivals(ctx) {
    if (!this.rivals || !this.rivals.length) return;
    for (let i = 0; i < this.rivals.length; i++) {
      const rv = this.rivals[i];
      const sx = this._worldToScreenX(rv.x);
      if (sx < -140 || sx > this.vw + 140) continue;
      const groundY = this._groundScreenYAt(rv.x) + rv.laneOffset;
      const footY = groundY - rv.y;
      const img = this.assets.get(rv.spriteKey);
      if (!img) continue;

      ctx.save();
      // Ombre portée douce au sol sous le jeune skateur
      const shScale = clamp(1 - rv.y / 300, 0.35, 1) * rv.scale;
      this._drawSoftGroundShadow(ctx, sx, groundY + 10, 42 * shScale, 9 * shScale, 0.32);

      const bob = rv.grounded ? Math.sin(rv.pushPhase * 2.2) * 2.6 : 0;
      const drawH = (rv.ducking ? 104 : 142) * rv.scale;
      const drawW = drawH * (img.width / img.height);

      ctx.translate(sx, footY + 12 + bob);
      if (!rv.grounded) {
        ctx.translate(0, -drawH * 0.45);
        ctx.rotate(rv.spin > 0 ? rv.spin : clamp(-rv.vy * 0.00025, -0.22, 0.18));
        ctx.translate(0, drawH * 0.45);
      }
      ctx.drawImage(img, -drawW * 0.5, -drawH, drawW, drawH);
      ctx.restore();

      // Petite étiquette prénom discrète au-dessus du rival
      ctx.save();
      ctx.font = '800 13px "Trebuchet MS", sans-serif';
      const tw = ctx.measureText(rv.name).width + 14;
      const ly = footY - drawH - 12 + bob;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.beginPath();
      ctx.roundRect(sx - tw * 0.5, ly - 11, tw, 20, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#FFFBEB';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(rv.name, sx, ly - 1);
      ctx.restore();
    }
  }

  _drawSlideHintSign(ctx, cx, cy) {
    ctx.save();
    ctx.fillStyle = '#5C3310';
    ctx.beginPath();
    ctx.roundRect(cx - 24, cy - 16, 48, 30, 8);
    ctx.fill();
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Flèche blanche pointant vers le bas
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 9);
    ctx.lineTo(cx, cy + 7);
    ctx.moveTo(cx - 7, cy + 1);
    ctx.lineTo(cx, cy + 8);
    ctx.lineTo(cx + 7, cy + 1);
    ctx.stroke();
    ctx.restore();
  }

  _renderPlayer(ctx) {
    const p = this.player;
    const sx = this._worldToScreenX(p.x);
    const groundY = this._groundScreenYAt(p.x);
    const footY = groundY - p.y;

    // Clignotement doux en invulnérabilité
    if (p.invulnTimer > 0 && Math.floor(p.invulnTimer * 14) % 2 === 0) {
      ctx.save();
      ctx.globalAlpha = 0.52;
    } else {
      ctx.save();
    }

    // 1. Ombre portée réaliste au sol (rétrécit et s'adoucit avec la hauteur du saut)
    const shadowScale = clamp(1 - p.y / 320, 0.35, 1);
    ctx.fillStyle = `rgba(18, 22, 36, ${(0.38 * shadowScale).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(sx, groundY + 12, 46 * shadowScale, 10 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Aura lumineuse dorée sous les roues pendant la charge du saut + mini jauge courbe sur Nino
    if (p.charging && p.chargeRatio > 0.04) {
      const r = p.chargeRatio;
      const glow = ctx.createRadialGradient(sx, footY + 4, 4, sx, footY + 4, 58 + r * 30);
      glow.addColorStop(0, `rgba(255, 224, 102, ${(0.45 + r * 0.45).toFixed(2)})`);
      glow.addColorStop(0.6, `rgba(255, 138, 61, ${(0.25 + r * 0.3).toFixed(2)})`);
      glow.addColorStop(1, 'rgba(255, 138, 61, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.ellipse(sx, footY + 6, 62 + r * 26, 20 + r * 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Jauge courbe lisible directement à gauche de Nino
      ctx.save();
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
      ctx.beginPath();
      ctx.arc(sx, footY - 62, 62, Math.PI * 0.72, Math.PI * 1.28);
      ctx.stroke();

      const arcColor = r < 0.45 ? '#4ADE80' : r < 0.85 ? '#FACC15' : '#FF6B35';
      ctx.strokeStyle = arcColor;
      ctx.beginPath();
      ctx.arc(sx, footY - 62, 62, Math.PI * 0.72, Math.PI * (0.72 + 0.56 * r));
      ctx.stroke();
      ctx.restore();
    }

    // 3. Sélection vivante de la pose Pixar de Nino (zéro autocollant figé !)
    let poseKey = 'nino_0';
    let targetH = 148;
    let extraBounce = 0;

    if (this.mode === 'victory') {
      poseKey = 'nino_7';
      targetH = 152;
      extraBounce = Math.abs(Math.sin(this.elapsedTime * 7)) * -10;
    } else if (!p.grounded) {
      if (p.tricking) {
        const trick = TRICK_LIST[(p.trickIndex - 1 + TRICK_LIST.length) % TRICK_LIST.length];
        poseKey = trick.pose;
        targetH = 144;
      } else if (p.vy > 180) {
        poseKey = 'nino_3';
        targetH = 150;
      } else {
        poseKey = 'nino_4';
        targetH = 144;
      }
    } else if (p.sliding) {
      poseKey = 'nino_6';
      targetH = 104;
    } else if (p.charging) {
      poseKey = 'nino_2';
      targetH = 122;
    } else {
      // Alternance naturelle poussée du pied (nino_1) / glisse équilibrée (nino_0)
      const cycle = p.pushCycle % 2.4;
      if (cycle < 0.68) {
        poseKey = 'nino_1';
        extraBounce = Math.sin((cycle / 0.68) * Math.PI) * -4;
      } else {
        poseKey = 'nino_0';
        extraBounce = Math.sin(this.elapsedTime * 11) * 1.8;
      }
    }

    const sprite = this.assets.get(poseKey) || this.assets.get('nino_0');

    // Léger reflet coloré sous la planche reflétant le skate équipé au Garage
    const boardCosmetic = this.cosmetics?.boards;
    if (boardCosmetic && boardCosmetic.id !== 'board_wave') {
      ctx.fillStyle = boardCosmetic.accent;
      ctx.globalAlpha *= 0.34;
      ctx.beginPath();
      ctx.ellipse(sx, footY + 4, 38, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = p.invulnTimer > 0 && Math.floor(p.invulnTimer * 14) % 2 === 0 ? 0.52 : 1;
    }

    if (sprite) {
      const drawH = targetH;
      const drawW = drawH * (sprite.width / sprite.height);

      ctx.translate(sx, footY + 14 + extraBounce);
      if (p.fallTimer > 0) {
        // Animation réaliste de chute puis relevage : Nino bascule au sol puis se redresse sur son skate !
        const u = clamp(1 - p.fallTimer / (p.fallDuration || 0.85), 0, 1);
        let fallAngle = 0;
        let dropY = 0;
        if (u < 0.36) {
          const t = u / 0.36;
          fallAngle = 1.18 * Math.sin(t * Math.PI * 0.5);
          dropY = 28 * t;
        } else {
          const t = (u - 0.36) / 0.64;
          fallAngle = 1.18 * (1 - t * t * (3 - 2 * t));
          dropY = 28 * (1 - t);
        }
        ctx.translate(0, dropY);
        ctx.translate(0, -drawH * 0.22);
        ctx.rotate(fallAngle);
        ctx.translate(0, drawH * 0.22);
        // Petites étoiles de choc au-dessus du casque pendant la première moitié de la chute
        if (u < 0.52) {
          ctx.save();
          ctx.rotate(-fallAngle);
          for (let s = 0; s < 3; s++) {
            const ang = this.elapsedTime * 8 + (s * Math.PI * 2) / 3;
            const ox = Math.cos(ang) * 26;
            const oy = -drawH * 0.65 + Math.sin(ang) * 9;
            ctx.fillStyle = '#FFE066';
            this._drawStarPath(ctx, ox, oy, 5, 7, 3.2);
            ctx.fill();
          }
          ctx.restore();
        }
      } else if (p.tricking) {
        ctx.translate(0, -drawH * 0.48);
        ctx.rotate(p.trickRotation);
        ctx.translate(0, drawH * 0.48);
      } else if (!p.grounded) {
        ctx.rotate(clamp(-p.vy * 0.00028, -0.24, 0.2));
      } else {
        ctx.rotate(p.slopeAngle);
      }
      ctx.scale(p.squashX, p.squashY);

      ctx.drawImage(sprite, -drawW * 0.5, -drawH, drawW, drawH);
    }

    ctx.restore();
  }

  _renderForegroundParallax(ctx, world) {
    // Discret premier plan flou/bokeh tout en bas (fleurs ou rambarde) qui défile à 1.35× pour la profondeur 2,5D
    const scroll = this.cameraX * 1.35;
    const spacing = 460;
    const first = Math.floor(scroll / spacing) * spacing;
    const isNature = world.id === 3 || world.id === 5 || world.id === 1 || world.id === 2;

    ctx.save();
    for (let x = first; x < scroll + this.vw + spacing; x += spacing) {
      const sx = x - scroll;
      if (isNature) {
        const hue = world.id === 5 ? '#2F855A' : '#EC4899';
        ctx.fillStyle = 'rgba(22, 101, 52, 0.55)';
        ctx.beginPath();
        ctx.ellipse(sx, this.vh + 6, 56, 28, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = hue;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(sx - 18, this.vh - 12, 11, 0, Math.PI * 2);
        ctx.arc(sx + 10, this.vh - 16, 13, 0, Math.PI * 2);
        ctx.arc(sx + 28, this.vh - 8, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (world.id >= 7) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.fillRect(sx, this.vh - 18, 120, 6);
      }
    }
    ctx.restore();
  }

  _renderParticles(ctx) {
    ctx.save();
    for (let i = 0; i < this.particles.length; i++) {
      const pt = this.particles[i];
      const alpha = clamp(pt.life / pt.maxLife, 0, 1);
      const sx = pt.worldSpace ? this._worldToScreenX(pt.x) : pt.x;
      const sy = pt.worldSpace ? this._worldToScreenY(pt.x, pt.y) : pt.y;
      if (sx < -40 || sx > this.vw + 40) continue;

      ctx.globalAlpha = alpha;
      ctx.fillStyle = pt.color;
      if (pt.shape === 'star') {
        this._drawStarPath(ctx, sx, sy, 4, pt.size, pt.size * 0.45);
        ctx.fill();
      } else if (pt.shape === 'ring') {
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sx, sy, pt.size, 0, Math.PI * 2);
        ctx.stroke();
      } else if (pt.shape === 'heart') {
        ctx.font = `700 ${Math.round(pt.size * 1.6)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('♥', sx, sy);
      } else if (pt.shape === 'confetti') {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(pt.life * 8);
        ctx.fillRect(-pt.size * 0.5, -pt.size * 0.3, pt.size, pt.size * 0.6);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(sx, sy, pt.size * (0.5 + 0.5 * alpha), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _renderPopups(ctx) {
    ctx.save();
    ctx.textAlign = 'center';
    const placed = [];
    for (let i = 0; i < this.popups.length; i++) {
      const pop = this.popups[i];
      const alpha = clamp(pop.life / (pop.maxLife * 0.45), 0, 1);
      const size = Math.round(24 * pop.scale);
      ctx.font = `900 ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
      // Toujours entièrement à l'écran (31 langues, portrait compris) et jamais deux textes l'un sur l'autre
      const half = ctx.measureText(pop.text).width / 2 + 10;
      let sx = this._worldToScreenX(pop.x);
      sx = half * 2 >= this.vw ? this.vw / 2 : clamp(sx, half, this.vw - half);
      let sy = this._worldToScreenY(pop.x, pop.y);
      for (let k = 0; k < placed.length; k++) {
        const q = placed[k];
        if (Math.abs(q.x - sx) < q.half + half && Math.abs(q.y - sy) < size + 6) {
          sy = q.y - (size + 8);
          k = -1;
        }
      }
      sy = Math.max(size + 70, sy);
      placed.push({ x: sx, y: sy, half });
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeText(pop.text, sx, sy);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, sx, sy);
    }
    ctx.restore();
  }

  getDebugSnapshot() {
    return {
      mode: this.mode,
      fps: this.currentFps,
      avgFps:
        this.fpsSamples.length > 0
          ? Math.round(this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length)
          : this.currentFps,
      levelId: this.level?.id || null,
      worldId: this.world?.id || null,
      player: {
        x: Math.round(this.player.x),
        y: Math.round(this.player.y),
        vy: Math.round(this.player.vy),
        grounded: this.player.grounded,
        charging: this.player.charging,
        chargeRatio: Number(this.player.chargeRatio.toFixed(2)),
        sliding: this.player.sliding,
        hearts: this.player.hearts,
        maxHearts: this.player.maxHearts,
      },
      heartsOnTrack: this.hearts.map((h) => ({ id: h.id, x: h.x, yOffset: h.yOffset, collected: h.collected })),
      stats: { ...this.runStats },
      viewport: { vw: this.vw, vh: this.vh, dpr: this.dpr },
    };
  }
}
