// ============================================================================
// TÊTES EN FOLIE ! — Moteur Arcade PIXAR 4K / 60 FPS (Stand 3D + Marteau 3D)
//   - Stand 3D sculpté assets/pixar_4k/ui/board_carnival_9holes.webp (846×1115)
//   - 9 trous calibrés au pixel près avec clip elliptique inférieur 3D
//   - HUD gravé directement dans le panneau central en noyer (y=24%..40%)
//   - Vrai marteau forain 3D animé assets/pixar_4k/ui/mallet_forain_3d.webp
//     (suit la souris PC, frappe physique violente + onde de choc + vibration hold)
// ============================================================================
import { WORLDS, getHeadById } from '../data/heads100.js';
import { getLevelConfig } from '../data/levels100.js';
import { drawCartoonHead, getPixarSpriteMip, preloadPixarSprites } from './headRenderer.js';
import { t, getTaunts } from '../i18n/translations.js';

// Stand 3D nettoyé sans pieds bizarres : 846×1058 (recalibré au pixel près depuis 846×1115)
const BOARD_ASPECT = 846 / 1058;
const Y_SCALE = 1115 / 1058;

// Coordonnées exactes des 9 trous (en ratio 0..1 de board_carnival_9holes.webp 846×1058)
const HOLE_SPECS = [
  // Rangée 1 (arrière)
  { cx: 0.2842, cy: 0.4875 * Y_SCALE, rx: 0.0556, ry: 0.0318 * Y_SCALE },
  { cx: 0.4969, cy: 0.4879 * Y_SCALE, rx: 0.0550, ry: 0.0318 * Y_SCALE },
  { cx: 0.7104, cy: 0.4876 * Y_SCALE, rx: 0.0556, ry: 0.0323 * Y_SCALE },
  // Rangée 2 (milieu)
  { cx: 0.2690, cy: 0.6198 * Y_SCALE, rx: 0.0603, ry: 0.0372 * Y_SCALE },
  { cx: 0.4966, cy: 0.6198 * Y_SCALE, rx: 0.0597, ry: 0.0377 * Y_SCALE },
  { cx: 0.7241, cy: 0.6196 * Y_SCALE, rx: 0.0591, ry: 0.0381 * Y_SCALE },
  // Rangée 3 (premier plan)
  { cx: 0.2534, cy: 0.7706 * Y_SCALE, rx: 0.0650, ry: 0.0448 * Y_SCALE },
  { cx: 0.4965, cy: 0.7710 * Y_SCALE, rx: 0.0644, ry: 0.0444 * Y_SCALE },
  { cx: 0.7398, cy: 0.7708 * Y_SCALE, rx: 0.0632, ry: 0.0448 * Y_SCALE }
];

// Ampoules du fronton & côtés du stand (en ratio 0..1 de board_carnival_9holes.webp 846×1058)
const STAND_BULBS = [
  [0.205, 0.125], [0.268, 0.085], [0.340, 0.052], [0.418, 0.032], [0.500, 0.026],
  [0.582, 0.032], [0.660, 0.052], [0.732, 0.085], [0.795, 0.125],
  [0.104, 0.255], [0.108, 0.325], [0.111, 0.392], [0.114, 0.460],
  [0.896, 0.255], [0.892, 0.325], [0.889, 0.392], [0.886, 0.460]
].map(([bx, by]) => [bx, by * Y_SCALE]);

function lerp(a, b, k) {
  return a + (b - a) * k;
}

function easeOutBack(x) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export class GameEngine {
  constructor(canvas, audio, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    this.audio = audio;
    this.cb = callbacks || {};

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = 0;
    this.height = 0;

    // État général
    this.mode = 'menu'; // 'menu' | 'playing' | 'paused' | 'ended'
    this.levelConfig = getLevelConfig(1);
    this.world = WORLDS[0];
    this.time = 0;
    this.timeLeft = 34;
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.hits = 0;
    this.misses = 0;
    this.feverTimer = 0;

    // V3 : État des missions de têtes & chrono strict
    this.mission = {
      targets: [],
      noBomb: false,
      bombHit: false,
      bonusScore: 0,
      bonusCombo: 0,
      bossHits: 0
    };
    this.targetLastSpawnTime = {};
    this.briefingTimer = 0;
    this.winDelayTimer = 0;
    this.failDelayTimer = 0;
    this.failReason = null;
    this.redFlash = 0;

    // Caméra & plateau
    this.shake = 0;
    this.boardAngle = 0;
    this.targetBoardAngle = 0;
    this.twistTimer = 0;
    this.bannerText = '';
    this.bannerTimer = 0;

    // 9 trous alignés au pixel près sur board_carnival_9holes.webp
    this.holes = HOLE_SPECS.map((spec, i) => ({
      index: i,
      slot: i,
      spec,
      x: 0,
      y: 0,
      curX: 0,
      curY: 0,
      rx: 34,
      ry: 22,
      r: 34,
      pulse: 0
    }));

    // Entités actives
    this.entities = [];
    this.boss = null;
    this.spawnCooldown = 0.4;
    this.activeHoldId = null;

    // Pointeur & Marteau Forain 3D Pixar animé !
    this.pointer = { x: 0, y: 0, down: false, id: null, isTouch: false, inside: false, vx: 0 };
    this.mallet = {
      x: 0,
      y: 0,
      visible: false,
      sway: 0,
      swingTimer: 0, // >0 pendant l'animation de frappe (0.24s -> 0)
      swingDur: 0.24,
      swingX: 0,
      swingY: 0,
      holding: false,
      impactFlash: 0
    };

    // Effets visuels vivants
    this.particles = [];
    this.shockwaves = [];
    this.ambient = [];
    this.floatingTexts = [];
    this.tauntSigns = [];

    // Assets UI Pixar 4K (stand 3D 2048×2561 + marteau 3D 2048×2090) avec mip-caches 60 FPS
    this.boardImg = new Image();
    this.boardImg.addEventListener('load', () => { if (this.boardRect) this._getBoardMip(); }, { once: true });
    this.boardImg.src = 'assets/pixar_4k/ui/board_carnival_9holes.webp';
    this.malletImg = new Image();
    this.malletImg.addEventListener('load', () => { if (this.boardRect) this._getMalletMip(); }, { once: true });
    this.malletImg.src = 'assets/pixar_4k/ui/mallet_forain_3d.webp';
    this._boardMip = null;
    this._boardMipKey = '';
    this._malletMip = null;
    this._malletMipKey = '';

    // Zones cliquables des 2 mini-boutons intégrés dans le panneau central du stand (Accueil & Son)
    this.hudButtons = {
      home: { x: 0, y: 0, r: 20 },
      sound: { x: 0, y: 0, r: 20 }
    };

    // Compteur FPS réel (?fps=1)
    this.fps = 60;
    this.fpsExact = 60.0;
    this.avgFrameMs = 1.0;
    this._frameMsAcc = 0;
    this._frameMsCount = 0;
    this._fpsFrames = 0;
    this._fpsLast = performance.now();
    this._lastTs = performance.now();
    this._raf = null;
    try {
      this.showFps = new URLSearchParams(window.location.search).get('fps') === '1';
    } catch {
      this.showFps = false;
    }

    preloadPixarSprites();
    this._initAmbient();
    this._bindEvents();
    this.resize();
  }

  _initAmbient() {
    this.ambient = Array.from({ length: 18 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.025,
      vy: -0.012 - Math.random() * 0.028,
      size: 3 + Math.random() * 5,
      phase: Math.random() * Math.PI * 2,
      color: ['#ffd166', '#ff6b81', '#fff5cc', '#ff9f1c'][Math.floor(Math.random() * 4)]
    }));
  }

  resize() {
    const rect = this.canvas.parentElement?.getBoundingClientRect() || {
      width: window.innerWidth,
      height: window.innerHeight
    };
    // Pas de hauteur minimale forcée : en paysage (844×390) le stand doit tenir ENTIER dans l'écran
    this.width = Math.max(240, Math.round(rect.width));
    this.height = Math.max(240, Math.round(rect.height));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this._boardMip = null;
    this._malletMip = null;
    this._hudCacheKey = '';
    this._computeBoardLayout(true);
  }

  _computeBoardLayout(snapHoles = false) {
    // Le stand 3D board_carnival_9holes.webp (2048×2561, ratio 846/1058) remplit élégamment mobile, paysage encoche 47px ET PC 16:9 !
    const isLandscapePhone = this.width > this.height && this.height <= 560;
    const padX = isLandscapePhone ? 52 : (this.width >= 820 ? 32 : 8);
    const padTop = this.height >= 760 ? 14 : 6;
    const padBot = 10;
    // PC 1920×1080 : le stand monte jusqu'à sa taille native (846 px de large) au lieu d'un petit 540 px
    const maxW = Math.min(this.width - padX * 2, 846);
    const maxH = this.height - padTop - padBot;

    let bw = maxW;
    let bh = bw / BOARD_ASPECT;
    if (bh > maxH) {
      bh = maxH;
      bw = bh * BOARD_ASPECT;
    }

    const bx = (this.width - bw) / 2;
    const by = padTop + (maxH - bh) / 2;

    this.boardRect = {
      x: bx,
      y: by,
      w: bw,
      h: bh,
      cx: bx + bw / 2,
      cy: by + bh * (0.62 * Y_SCALE)
    };

    for (const h of this.holes) {
      const s = HOLE_SPECS[h.slot];
      h.x = bx + s.cx * bw;
      h.y = by + s.cy * bh;
      h.rx = s.rx * bw;
      h.ry = s.ry * bh;
      h.r = h.rx * 1.18;
      if (snapHoles || !h.curX) {
        h.curX = h.x;
        h.curY = h.y;
      }
    }
    if (snapHoles && this.boss) {
      this._syncBossTarget(true);
    }

    // Mini-boutons Accueil & Son intégrés aux extrémités du panneau en noyer (calibrés 846×1058)
    const btnR = Math.max(14, bw * 0.031);
    this.hudButtons.home = { x: bx + bw * 0.224, y: by + bh * (0.268 * Y_SCALE), r: btnR };
    this.hudButtons.sound = { x: bx + bw * 0.776, y: by + bh * (0.268 * Y_SCALE), r: btnR };
    if (!this.mallet.x && !this.mallet.y) {
      this.mallet.x = this.boardRect.cx;
      this.mallet.y = this.boardRect.cy;
    }
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.resize());

    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    this.canvas.addEventListener('pointerdown', (e) => {
      this.audio.unlock();
      const pos = getPos(e);
      this.pointer.x = pos.x;
      this.pointer.y = pos.y;
      this.pointer.down = true;
      this.pointer.id = e.pointerId;
      this.pointer.isTouch = e.pointerType === 'touch';
      this.pointer.inside = true;
      if (this.mode === 'playing') {
        // Vérifie d'abord les 2 mini-boutons intégrés dans le panneau bois du stand
        if (Math.hypot(pos.x - this.hudButtons.home.x, pos.y - this.hudButtons.home.y) <= this.hudButtons.home.r * 1.25) {
          this.cb.onHomeClick?.();
          return;
        }
        if (Math.hypot(pos.x - this.hudButtons.sound.x, pos.y - this.hudButtons.sound.y) <= this.hudButtons.sound.r * 1.25) {
          this.cb.onMuteClick?.();
          return;
        }
        // Si la carte de briefing mission est affichée, un clic/tap la ferme et lance l'action aussitôt !
        if (this.briefingTimer > 0) {
          this.briefingTimer = 0;
          return;
        }
        if (this.winDelayTimer > 0 || this.failDelayTimer > 0) return;
        this._triggerMalletStrike(pos.x, pos.y);
        this._handlePress(pos.x, pos.y);
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const pos = getPos(e);
      this.pointer.vx = pos.x - this.pointer.x;
      this.pointer.x = pos.x;
      this.pointer.y = pos.y;
      this.pointer.isTouch = e.pointerType === 'touch';
      this.pointer.inside = true;
      if (!this.pointer.isTouch && this.mode === 'playing') {
        this.mallet.visible = true;
      }
    });

    this.canvas.addEventListener('pointerleave', () => {
      this.pointer.inside = false;
      if (!this.pointer.isTouch && this.mallet.swingTimer <= 0 && !this.mallet.holding) {
        this.mallet.visible = false;
      }
    });

    const release = () => {
      this.pointer.down = false;
      this.pointer.id = null;
      this.mallet.holding = false;
      this._handleRelease();
    };
    this.canvas.addEventListener('pointerup', release);
    this.canvas.addEventListener('pointercancel', release);

    const keyMap = {
      Digit1: 0, Digit2: 1, Digit3: 2,
      Digit4: 3, Digit5: 4, Digit6: 5,
      Digit7: 6, Digit8: 7, Digit9: 8,
      Numpad7: 0, Numpad8: 1, Numpad9: 2,
      Numpad4: 3, Numpad5: 4, Numpad6: 5,
      Numpad1: 6, Numpad2: 7, Numpad3: 8,
      KeyQ: 0, KeyW: 1, KeyE: 2,
      KeyA: 3, KeyS: 4, KeyD: 5,
      KeyZ: 6, KeyX: 7, KeyC: 8
    };
    window.addEventListener('keydown', (e) => {
      if (this.mode !== 'playing' || e.repeat) return;
      if (this.briefingTimer > 0) {
        this.briefingTimer = 0;
        return;
      }
      if (this.winDelayTimer > 0 || this.failDelayTimer > 0) return;
      const slot = keyMap[e.code];
      if (slot === undefined) return;
      const h = this.holes.find((hole) => hole.slot === slot);
      if (h) {
        this.audio.unlock();
        this._triggerMalletStrike(h.curX, h.curY);
        this._handlePress(h.curX, h.curY);
      }
    });
    window.addEventListener('keyup', (e) => {
      if (this.mode !== 'playing') return;
      if (keyMap[e.code] !== undefined) {
        this.mallet.holding = false;
        this._handleRelease();
      }
    });
  }

  _triggerMalletStrike(x, y) {
    this.mallet.visible = true;
    this.mallet.x = x;
    this.mallet.y = y;
    this.mallet.swingX = x;
    this.mallet.swingY = y;
    this.mallet.swingTimer = this.mallet.swingDur;
    this.mallet.impactFlash = 1;
    // Petite onde de choc dorée même sur frappe rapide
    this.shockwaves.push({ x, y, r: 10, maxR: 58, life: 0.24, maxLife: 0.24, color: '#ffe066' });
  }

  startLoop() {
    if (this._raf) return;
    this._lastTs = performance.now();
    const tick = (now) => {
      // Chrono fidèle au temps réel (test du chrono 0,98–1,02) même si l'appareil a un à-coup :
      // le temps écoulé (jusqu'à 1 s) est rattrapé en petits pas de 1/30 s pour garder une physique stable.
      // Au-delà (onglet en arrière-plan, appel entrant...), le jeu ne fait pas de bond.
      let realDt = Math.max(0.001, (now - this._lastTs) / 1000);
      if (realDt > 1) realDt = 1 / 60;
      this._lastTs = now;
      this._fpsFrames++;
      if (now - this._fpsLast >= 500) {
        this.fpsExact = (this._fpsFrames * 1000) / (now - this._fpsLast);
        this.fps = Math.round(this.fpsExact);
        if (this._frameMsCount > 0) {
          this.avgFrameMs = this._frameMsAcc / this._frameMsCount;
          this._frameMsAcc = 0;
          this._frameMsCount = 0;
        }
        this._fpsFrames = 0;
        this._fpsLast = now;
      }
      const tWork0 = performance.now();
      let rem = realDt;
      while (rem > 1e-6) {
        const step = Math.min(rem, 1 / 30);
        this.update(step);
        rem -= step;
      }
      this.render();
      this._frameMsAcc += (performance.now() - tWork0);
      this._frameMsCount++;
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }

  startLevel(levelNum) {
    this.levelConfig = getLevelConfig(levelNum);
    this.world = WORLDS[this.levelConfig.worldIndex];
    const tintEl = document.getElementById('bg-tint');
    if (tintEl) tintEl.style.setProperty('--world-tint', this.world.tint || 'rgba(255, 190, 90, 0.06)');

    this.mode = 'playing';
    this.canvas.classList.add('playing-cursor');
    this.timeLeft = this.levelConfig.durationSec;
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.hits = 0;
    this.misses = 0;
    this.feverTimer = 0;
    this.shake = 0;
    this.boardAngle = 0;
    this.targetBoardAngle = 0;
    this.twistTimer = 6.5;
    this.bannerText = '';
    this.bannerTimer = 0;
    this.entities = [];
    this.particles = [];
    this.shockwaves = [];
    this.floatingTexts = [];
    this.tauntSigns = [];
    this.activeHoldId = null;
    this.mallet.holding = false;
    this.mallet.swingTimer = 0;
    this.spawnCooldown = 0.22;

    // V3 : Initialisation des missions de têtes & chrono strict
    const mCfg = this.levelConfig.mission || { targets: [], noBomb: false, bonusScore: 0, bonusCombo: 0, bossHits: 0 };
    this.mission = {
      targets: (mCfg.targets || []).map((mt) => ({
        ...mt,
        done: 0,
        flash: 0
      })),
      noBomb: !!mCfg.noBomb,
      bombHit: false,
      bonusScore: mCfg.bonusScore || 0,
      bonusCombo: mCfg.bonusCombo || 0,
      bossHits: mCfg.bossHits || 0
    };
    this.targetLastSpawnTime = {};
    for (const mt of this.mission.targets) {
      this.targetLastSpawnTime[mt.spriteKey] = this.time - 1.5;
    }
    this.lastBombSpawnTime = this.time - 2.0;
    this.briefingTimer = 2.0;
    this.winDelayTimer = 0;
    this.failDelayTimer = 0;
    this.failReason = null;
    this.redFlash = 0;

    this.holes.forEach((h, i) => {
      h.slot = i;
      h.pulse = 0;
    });
    this._computeBoardLayout();
    this.holes.forEach((h) => {
      h.curX = h.x;
      h.curY = h.y;
    });

    if (this.levelConfig.isBoss && this.levelConfig.bossConfig) {
      const bc = this.levelConfig.bossConfig;
      this.boss = {
        head: getHeadById(bc.headId),
        hp: bc.maxHp,
        maxHp: bc.maxHp,
        quad: 0,
        x: 0,
        y: 0,
        phase: 'vulnerable',
        phaseTimer: 3.4,
        moveTimer: bc.moveIntervalSec,
        hitsSinceHold: 0,
        holdRequiredEvery: bc.holdRequiredEvery,
        holdProgress: 0,
        isHolding: false,
        hitAnim: 0,
        popAnim: 0,
        mockAnim: 0
      };
      this._syncBossTarget(true);
      this._showBanner(t('bossAlert'));
    } else {
      this.boss = null;
      if (this.levelConfig.twist === 'upsideDown') this._showBanner(t('upsideWarn'));
      else if (this.levelConfig.twist === 'boardRotate') this._showBanner(t('rotateWarn'));
      else if (this.levelConfig.twist === 'holeSwap') this._showBanner(t('swapWarn'));
    }

    this._emitHud();
  }

  addExtraTime(seconds = 10) {
    if (this.mode !== 'ended') return;
    this.mode = 'playing';
    this.canvas.classList.add('playing-cursor');
    this.timeLeft = seconds;
    this.failDelayTimer = 0;
    this.failReason = null;
    this._showBanner(`+${seconds}s !`);
    this._emitHud();
  }

  setPaused(paused) {
    if (this.mode === 'playing' && paused) this.mode = 'paused';
    else if (this.mode === 'paused' && !paused) this.mode = 'playing';
  }

  setMenuMode() {
    this.mode = 'menu';
    this.canvas.classList.remove('playing-cursor');
    this.entities = [];
    this.boss = null;
    this.tauntSigns = [];
    this.shockwaves = [];
    this.boardAngle = 0;
    this.targetBoardAngle = 0;
    this.mallet.visible = false;
    this.mallet.holding = false;
  }

  _showBanner(text) {
    this.bannerText = text;
    this.bannerTimer = 2.0;
  }

  _bossQuadSlots(quad) {
    return [
      [0, 1, 3, 4],
      [1, 2, 4, 5],
      [3, 4, 6, 7],
      [4, 5, 7, 8]
    ][quad % 4];
  }

  _syncBossTarget(instant = false) {
    if (!this.boss) return;
    const slots = this._bossQuadSlots(this.boss.quad);
    let sx = 0;
    let sy = 0;
    for (const s of slots) {
      const h = this.holes.find((hole) => hole.slot === s);
      if (h) {
        sx += h.x;
        sy += h.y;
      }
    }
    const tx = sx / 4;
    const ty = sy / 4;
    if (instant) {
      this.boss.x = tx;
      this.boss.y = ty;
    } else {
      this.boss.x = lerp(this.boss.x, tx, 0.16);
      this.boss.y = lerp(this.boss.y, ty, 0.16);
    }
  }

  _pickWeightedRole() {
    const w = this.levelConfig.weights;
    const entries = Object.entries(w).filter(([, v]) => v > 0);
    const total = entries.reduce((acc, [, v]) => acc + v, 0);
    let r = Math.random() * total;
    for (const [role, val] of entries) {
      r -= val;
      if (r <= 0) return role;
    }
    return 'normal';
  }

  _pickHeadForRole(role) {
    const pool = this.levelConfig.poolHeadIds.map((id) => getHeadById(id));
    const exact = pool.filter((h) => h.role === role);
    if (exact.length) return exact[Math.floor(Math.random() * exact.length)];
    const nonBoss = pool.filter((h) => h.role !== 'boss');
    return nonBoss[Math.floor(Math.random() * nonBoss.length)] || pool[0];
  }

  _getFreeHoles() {
    const occupied = new Set(this.entities.map((e) => e.holeIndex));
    if (this.boss) {
      for (const slot of this._bossQuadSlots(this.boss.quad)) {
        const h = this.holes.find((hole) => hole.slot === slot);
        if (h) occupied.add(h.index);
      }
    }
    return this.holes.filter((h) => !occupied.has(h.index));
  }

  _pickHeadBySpriteKey(spriteKey) {
    const pool = this.levelConfig.poolHeadIds.map((id) => getHeadById(id));
    const found = pool.find((h) => h.spriteKey === spriteKey);
    if (found) return found;
    return pool[0];
  }

  _isNeededMissionSprite(spriteKey) {
    return this.mission.targets.some((mt) => mt.spriteKey === spriteKey && mt.done < mt.count);
  }

  _areAllMissionsComplete() {
    if (this.mission.bombHit) return false;
    if (this.boss && this.boss.hp > 0) return false;
    for (const mt of this.mission.targets) {
      if (mt.done < mt.count) return false;
    }
    if (this.mission.bonusScore > 0 && this.score < this.mission.bonusScore) return false;
    if (this.mission.bonusCombo > 0 && this.maxCombo < this.mission.bonusCombo) return false;
    return true;
  }

  _checkMissionVictory() {
    if (this.winDelayTimer > 0 || this.failDelayTimer > 0 || this.mode !== 'playing') return false;
    if (!this._areAllMissionsComplete()) return false;
    this.winDelayTimer = 0.52;
    this.activeHoldId = null;
    this.mallet.holding = false;
    this._showBanner(t('missionComplete'));
    this.audio.playVictoryFanfare();
    this._spawnBurst(this.boardRect.cx, this.boardRect.cy - 40, '#ffe066', 40);
    this._spawnBurst(this.boardRect.cx - 80, this.boardRect.cy, '#00f5d4', 24);
    this._spawnBurst(this.boardRect.cx + 80, this.boardRect.cy, '#ff4d6d', 24);
    return true;
  }

  _recordMissionHit(spriteKey, x, y) {
    let matched = false;
    for (const mt of this.mission.targets) {
      if (mt.spriteKey === spriteKey && mt.done < mt.count) {
        mt.done += 1;
        mt.flash = 1.0;
        matched = true;
        const doneLabel = mt.done >= mt.count ? `${mt.done}/${mt.count} ✓` : `${mt.done}/${mt.count}`;
        this._spawnFloatingText(x, y - 34, doneLabel, mt.done >= mt.count ? '#58f287' : '#ffe45e', 1.18);
        break;
      }
    }
    this._checkMissionVictory();
    return matched;
  }

  _spawnOne() {
    const free = this._getFreeHoles();
    if (!free.length) return;

    const activeTraps = this.entities.filter((e) => e.role === 'trap' && e.state !== 'down' && e.state !== 'hit').length;
    const activeBySprite = new Map();
    for (const e of this.entities) {
      if (e.state === 'down' || e.state === 'hit' || e.state === 'mock') continue;
      activeBySprite.set(e.head.spriteKey, (activeBySprite.get(e.head.spriteKey) || 0) + 1);
    }

    // 0) Sur un niveau "0× Bombe", garantit que des bombes apparaissent régulièrement pour un vrai défi réflexe !
    if (this.mission.noBomb && activeTraps === 0 && free.length >= 2 && (this.time - (this.lastBombSpawnTime || 0)) >= 3.2) {
      const hole = free[Math.floor(Math.random() * free.length)];
      const bombHead = this._pickHeadForRole('trap');
      const stay = Math.max(1.25, (this.levelConfig.stayDurationMs / 1000) * 1.05);
      const ent = this._makeEntity(hole.index, bombHead, 'trap', stay);
      this.entities.push(ent);
      this.lastBombSpawnTime = this.time;
      hole.pulse = 1;
      this.audio.playPop(bombHead.voicePitch);
      return;
    }

    // 1) Équilibrage intelligent du spawner : garantit que les têtes exigées par la mission sortent assez souvent !
    const needTargets = this.mission.targets.filter((mt) => mt.done < mt.count);
    const availableNeed = needTargets.filter((mt) => {
      const remaining = mt.count - mt.done;
      const onBoard = activeBySprite.get(mt.spriteKey) || 0;
      const cap = mt.spriteKey === 'head_roi_or' ? 1 : Math.min(2, remaining);
      return onBoard < cap;
    });

    // Anti-famine strict : si une cible requise n'est pas apparue depuis > 2.2s, on la fait sortir immédiatement !
    let forcedTarget = null;
    for (const mt of availableNeed) {
      const since = this.time - (this.targetLastSpawnTime[mt.spriteKey] || 0);
      if (since >= 2.2) {
        forcedTarget = mt;
        break;
      }
    }

    const urgencyBoost = this.timeLeft <= 14 ? 0.80 : 0.62;
    if (!forcedTarget && availableNeed.length > 0 && Math.random() < urgencyBoost) {
      // Tirage pondéré par le nombre restant à taper
      const totalRem = availableNeed.reduce((acc, mt) => acc + (mt.count - mt.done), 0);
      let r = Math.random() * totalRem;
      for (const mt of availableNeed) {
        r -= (mt.count - mt.done);
        if (r <= 0) {
          forcedTarget = mt;
          break;
        }
      }
      if (!forcedTarget) forcedTarget = availableNeed[0];
    }

    if (forcedTarget) {
      const hole = free[Math.floor(Math.random() * free.length)];
      const head = this._pickHeadBySpriteKey(forcedTarget.spriteKey);
      const role = forcedTarget.spriteKey === 'head_roi_or' ? 'hold' : (head.role === 'boss' || head.role === 'trap' ? 'normal' : head.role);
      const baseStay = this.levelConfig.stayDurationMs / 1000;
      let stay = role === 'hold'
        ? Math.max(2.35, baseStay * 1.75)
        : Math.max(1.25, baseStay * 1.18);
      // En mission, on garde la cible lisible sans la téléporter/swaper hors de portée injustement
      const effectiveRole = (role === 'swapper') ? 'normal' : role;
      const ent = this._makeEntity(hole.index, head, effectiveRole, stay);
      ent.isMissionTarget = true;
      this.entities.push(ent);
      this.targetLastSpawnTime[forcedTarget.spriteKey] = this.time;
      hole.pulse = 1;
      this.audio.playPop(head.voicePitch);
      return;
    }

    // 2) Sinon : spawn normal (pièges bombes contrôlés + autres têtes du monde pour le challenge visuel !)
    let role = this.boss
      ? (Math.random() < 0.42 ? 'trap' : Math.random() < 0.45 ? 'hold' : 'normal')
      : this._pickWeightedRole();

    // Limite à 2 bombes simultanées max (et évite de boucher le dernier trou libre)
    if (role === 'trap' && (activeTraps >= 2 || free.length <= 2)) {
      role = 'normal';
    }
    // Évite de spawner un Roi d'Or si un autre est déjà sur le plateau
    if (role === 'hold' && (activeBySprite.get('head_roi_or') || 0) >= 1) {
      role = 'normal';
    }

    if (role === 'swapper' && free.length >= 2) {
      const h1 = free[Math.floor(Math.random() * free.length)];
      const rest = free.filter((h) => h.index !== h1.index);
      const h2 = rest[Math.floor(Math.random() * rest.length)];
      const head1 = this._pickHeadForRole('swapper');
      const head2 = this._pickHeadForRole('normal');
      const stay = (this.levelConfig.stayDurationMs / 1000) * 1.25;
      const e1 = this._makeEntity(h1.index, head1, 'swapper', stay);
      const e2 = this._makeEntity(h2.index, head2, 'swapper', stay);
      e1.isMissionTarget = this._isNeededMissionSprite(head1.spriteKey);
      e2.isMissionTarget = this._isNeededMissionSprite(head2.spriteKey);
      e1.swapPartnerId = e2.uid;
      e2.swapPartnerId = e1.uid;
      e1.swapAt = 0.40;
      e2.swapAt = 0.40;
      this.entities.push(e1, e2);
      h1.pulse = 1;
      h2.pulse = 1;
      this.audio.playPop(head1.voicePitch);
      return;
    }

    const hole = free[Math.floor(Math.random() * free.length)];
    const head = this._pickHeadForRole(role);
    let stay = this.levelConfig.stayDurationMs / 1000;
    if (role === 'hold') stay = Math.max(2.2, stay * 1.65);
    if (role === 'trap') stay *= 0.92;
    if (role === 'peeker') stay *= 1.32;

    const ent = this._makeEntity(hole.index, head, role, stay);
    ent.isMissionTarget = this._isNeededMissionSprite(head.spriteKey);
    if (ent.isMissionTarget) this.targetLastSpawnTime[head.spriteKey] = this.time;
    if (role === 'trap') this.lastBombSpawnTime = this.time;
    this.entities.push(ent);
    hole.pulse = 1;
    this.audio.playPop(head.voicePitch);
  }

  _makeEntity(holeIndex, head, role, staySec) {
    const upsideDown =
      this.levelConfig.twist === 'upsideDown'
        ? Math.random() < 0.65
        : this.levelConfig.worldIndex >= 5 && Math.random() < 0.22;

    return {
      uid: Math.random().toString(36).slice(2, 9),
      holeIndex,
      head,
      role,
      upsideDown,
      state: role === 'peeker' ? 'peeking' : 'rising',
      age: 0,
      staySec,
      pop: 0,
      holdProgress: 0,
      holdTickAccum: 0,
      teleported: false,
      swapPartnerId: null,
      swapAt: 0,
      swapT: 0,
      swapFrom: null,
      swapTo: null,
      squashX: 0.72,
      squashY: 1.34
    };
  }

  _boardTransformPoint(px, py) {
    const cx = this.boardRect.cx;
    const cy = this.boardRect.cy;
    const dx = px - cx;
    const dy = py - cy;
    const c = Math.cos(-this.boardAngle);
    const s = Math.sin(-this.boardAngle);
    return {
      x: cx + dx * c - dy * s,
      y: cy + dx * s + dy * c
    };
  }

  _handlePress(px, py) {
    const p = this._boardTransformPoint(px, py);

    // 1) Boss géant 4 trous
    if (this.boss && this.boss.hp > 0) {
      const distBoss = Math.hypot(p.x - this.boss.x, p.y - this.boss.y);
      const bossR = this.holes[4].rx * 2.25;
      if (distBoss <= bossR) {
        if (this.boss.phase === 'shield') {
          this._onTrapHit(this.boss.x, this.boss.y, this.boss.head, false);
          this.boss.mockAnim = 0.6;
          return;
        }
        if (this.boss.phase === 'hold') {
          this.boss.isHolding = true;
          this.activeHoldId = 'BOSS';
          this.mallet.holding = true;
          this.mallet.swingX = this.boss.x;
          this.mallet.swingY = this.boss.y - 16;
          return;
        }
        this.boss.hp -= 1;
        this.boss.hitAnim = 0.35;
        this.boss.hitsSinceHold += 1;
        this.combo += 1;
        this.maxCombo = Math.max(this.maxCombo, this.combo);
        this.hits += 1;
        this._awardPoints(120, this.boss.x, this.boss.y - 12, '#ffe066');
        this.audio.playBonk(this.combo, this.boss.head.voicePitch);
        this._spawnBurst(this.boss.x, this.boss.y, '#ffd166', 22);
        this.shockwaves.push({ x: this.boss.x, y: this.boss.y, r: 16, maxR: 120, life: 0.30, maxLife: 0.30, color: '#ffe066' });
        this.shake = 11;

        if (this.boss.hp <= 0) {
          this._awardPoints(550, this.boss.x, this.boss.y - 30, '#00f5d4');
          this._spawnBurst(this.boss.x, this.boss.y, '#ff007f', 44);
          this.audio.playHoldJackpot();
          this._checkMissionVictory();
        } else if (this.boss.hitsSinceHold >= this.boss.holdRequiredEvery) {
          this.boss.hitsSinceHold = 0;
          this.boss.phase = 'hold';
          this.boss.phaseTimer = 4.2;
          this.boss.holdProgress = 0;
          this._showBanner(t('ruleHold'));
        }
        this._emitHud();
        return;
      }
    }

    // 2) Têtes actives dans les 9 trous
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const ent = this.entities[i];
      if (ent.state === 'hit' || ent.state === 'mock' || ent.state === 'down' || ent.state === 'peeking') continue;
      const h = this.holes[ent.holeIndex];
      const pos = this._getEntityPos(ent);
      const hitCenterY = pos.y - h.ry * 0.85;
      const hitR = h.rx * 1.48;
      if (Math.hypot(p.x - pos.x, p.y - hitCenterY) <= hitR) {
        if (ent.role === 'trap') {
          ent.state = 'mock';
          ent.age = 0;
          this._onTrapHit(pos.x, hitCenterY, ent.head, true);
          return;
        }
        if (ent.role === 'hold') {
          ent.state = 'holding';
          this.activeHoldId = ent.uid;
          this.mallet.holding = true;
          this.mallet.swingX = pos.x;
          this.mallet.swingY = hitCenterY;
          ent.squashX = 1.18;
          ent.squashY = 0.84;
          return;
        }
        // Impact violent du marteau forain 3D !
        ent.state = 'hit';
        ent.age = 0;
        ent.squashX = 1.45;
        ent.squashY = 0.52;
        h.pulse = 1;
        this.combo += 1;
        this.maxCombo = Math.max(this.maxCombo, this.combo);
        this.hits += 1;
        if (this.combo >= 8 && this.feverTimer <= 0) {
          this.feverTimer = 6.0;
          this._showBanner(t('fever'));
        }
        const basePts = ent.role === 'teleporter' || ent.role === 'swapper' ? 140 : ent.role === 'trickster' ? 130 : 100;
        this._awardPoints(basePts, pos.x, hitCenterY - 10, '#ffe066');
        this.audio.playBonk(this.combo, ent.head.voicePitch);
        this._spawnBurst(pos.x, hitCenterY, ent.head.accent || '#ffd166', 20);
        this.shockwaves.push({ x: pos.x, y: hitCenterY, r: 12, maxR: h.rx * 2.1, life: 0.28, maxLife: 0.28, color: '#ffe45e' });
        this.shake = this.combo >= 4 ? 10 : 6;
        this._recordMissionHit(ent.head.spriteKey, pos.x, hitCenterY);
        this._emitHud();
        return;
      }
    }
  }

  _handleRelease() {
    if (!this.activeHoldId) return;
    if (this.activeHoldId === 'BOSS' && this.boss) {
      this.boss.isHolding = false;
    } else {
      const ent = this.entities.find((e) => e.uid === this.activeHoldId);
      if (ent && ent.state === 'holding') ent.state = 'up';
    }
    this.activeHoldId = null;
    this.mallet.holding = false;
  }

  _onTrapHit(x, y, head, isBomb = true) {
    this.combo = 0;
    this.feverTimer = 0;
    this.misses += 1;
    this.shake = 18;
    this.redFlash = 0.85;
    this.audio.playTrapBoom();
    this.audio.playMockLaugh(head.voicePitch * 0.85);
    this._spawnBurst(x, y, '#ff2a40', 34);
    this.shockwaves.push({ x, y, r: 14, maxR: 135, life: 0.38, maxLife: 0.38, color: '#ff3b5c' });

    // Si le niveau a la mission "0 BOMBE" et qu'une bombe a été touchée : ÉCHEC IMMÉDIAT !
    if (isBomb && this.mission.noBomb) {
      this.mission.bombHit = true;
      this.failReason = 'bomb';
      this.failDelayTimer = 0.65;
      this.activeHoldId = null;
      this.mallet.holding = false;
      this._spawnFloatingText(x, y - 24, t('bombFailed'), '#ff3b5c', 1.38);
      this._showBanner(t('bombFailed'));
      this._emitHud();
      return;
    }

    this.timeLeft = Math.max(0.5, this.timeLeft - 3);
    this._spawnFloatingText(x, y - 24, `${t('dontTap')} -3s`, '#ff3b5c', 1.25);
    this._spawnTauntSign(x, y - 48, head);
    this._emitHud();
  }

  _awardPoints(base, x, y, color = '#ffe066') {
    const feverMult = this.feverTimer > 0 ? 2 : 1;
    const comboBonus = Math.min(2.5, 1 + Math.floor(this.combo / 4) * 0.25);
    const pts = Math.round(base * comboBonus * feverMult);
    this.score += pts;
    this._spawnFloatingText(x, y - 16, `+${pts}`, color, feverMult > 1 ? 1.28 : 1.0);
    if (this.mission.bonusScore > 0 || this.mission.bonusCombo > 0) {
      this._checkMissionVictory();
    }
    return pts;
  }

  _spawnBurst(x, y, color, count = 16) {
    const colors = [color, '#ffd166', '#ffffff', '#ff4d6d', '#00f5d4'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 95 + Math.random() * 270;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 90,
        size: 4 + Math.random() * 7.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        life: 0.42 + Math.random() * 0.4,
        maxLife: 0.82,
        color: colors[i % colors.length],
        star: i % 3 === 0
      });
    }
  }

  _spawnFloatingText(x, y, text, color = '#ffe066', scale = 1) {
    const hudFloor = this.boardRect ? this.boardRect.y + this.boardRect.h * (0.43 * Y_SCALE) : 0;
    this.floatingTexts.push({ x, y: Math.max(hudFloor, y), vy: -76, text, color, scale, life: 0.85, maxLife: 0.85 });
  }

  _spawnTauntSign(x, y, head) {
    const list = getTaunts();
    const text = list[Math.floor(Math.random() * list.length)];
    this.tauntSigns.push({
      x,
      y,
      text,
      life: 1.05,
      maxLife: 1.05,
      tilt: (Math.random() - 0.5) * 0.24,
      accent: head.accent || '#ffbe0b'
    });
  }

  _getEntityPos(ent) {
    const h = this.holes[ent.holeIndex];
    if (ent.state === 'swapping' && ent.swapFrom && ent.swapTo) {
      const k = Math.min(1, ent.swapT);
      const x = lerp(ent.swapFrom.x, ent.swapTo.x, k);
      const y = lerp(ent.swapFrom.y, ent.swapTo.y, k) - Math.sin(k * Math.PI) * h.rx * 1.9;
      return { x, y };
    }
    return { x: h.curX, y: h.curY };
  }

  _triggerHoleSwap() {
    const a = Math.floor(Math.random() * 9);
    let b = Math.floor(Math.random() * 9);
    if (b === a) b = (a + 4) % 9;
    const ha = this.holes[a];
    const hb = this.holes[b];
    const tmp = ha.slot;
    ha.slot = hb.slot;
    hb.slot = tmp;
    this._computeBoardLayout();
    this.audio.playSwapWhoosh();
    this._showBanner(t('swapWarn'));
  }

  update(dt) {
    this.time += dt;

    for (const a of this.ambient) {
      a.x += a.vx * dt + Math.sin(this.time * 1.3 + a.phase) * 0.008 * dt;
      a.y += a.vy * dt;
      if (a.y < -0.05) { a.y = 1.05; a.x = Math.random(); }
      if (a.x < -0.05) a.x = 1.05;
      if (a.x > 1.05) a.x = -0.05;
    }

    if (this.mode !== 'playing') {
      this._updateEffects(dt);
      return;
    }

    if (this.redFlash > 0) this.redFlash = Math.max(0, this.redFlash - dt * 2.2);
    for (const mt of this.mission.targets) {
      if (mt.flash > 0) mt.flash = Math.max(0, mt.flash - dt * 3.0);
    }
    if (this.bannerTimer > 0) this.bannerTimer = Math.max(0, this.bannerTimer - dt);
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * 65);

    // Pause courte sur la carte de briefing mission au départ (chrono gelé)
    if (this.briefingTimer > 0) {
      this.briefingTimer = Math.max(0, this.briefingTimer - dt);
      this._updateEffects(dt);
      return;
    }

    // Délai bref d'impact victoire / échec bombe avant modale de fin
    if (this.winDelayTimer > 0) {
      this.winDelayTimer = Math.max(0, this.winDelayTimer - dt);
      this._updateEntities(dt);
      this._updateEffects(dt);
      if (this.winDelayTimer <= 0) this._finishLevel(true, 'mission');
      return;
    }
    if (this.failDelayTimer > 0) {
      this.failDelayTimer = Math.max(0, this.failDelayTimer - dt);
      this._updateEntities(dt);
      this._updateEffects(dt);
      if (this.failDelayTimer <= 0) this._finishLevel(false, this.failReason || 'bomb');
      return;
    }

    this.timeLeft = Math.max(0, this.timeLeft - dt);
    if (this.feverTimer > 0) this.feverTimer = Math.max(0, this.feverTimer - dt);

    // Mise à jour fluide du marteau forain 3D
    if (this.mallet.swingTimer > 0) {
      this.mallet.swingTimer = Math.max(0, this.mallet.swingTimer - dt);
    }
    if (this.mallet.impactFlash > 0) {
      this.mallet.impactFlash = Math.max(0, this.mallet.impactFlash - dt * 5);
    }
    if (!this.pointer.isTouch && this.pointer.inside && !this.mallet.holding) {
      this.mallet.x = lerp(this.mallet.x || this.pointer.x, this.pointer.x, Math.min(1, dt * 26));
      this.mallet.y = lerp(this.mallet.y || this.pointer.y, this.pointer.y, Math.min(1, dt * 26));
      this.mallet.sway = lerp(this.mallet.sway, Math.max(-0.22, Math.min(0.22, this.pointer.vx * 0.008)), Math.min(1, dt * 14));
      this.pointer.vx *= 0.8;
    } else if (this.mallet.holding) {
      this.mallet.x = this.mallet.swingX + (Math.random() - 0.5) * 6;
      this.mallet.y = this.mallet.swingY + (Math.random() - 0.5) * 5;
      if (Math.random() < dt * 22) {
        this._spawnBurst(this.mallet.swingX, this.mallet.swingY, '#ffe066', 2);
      }
    } else if (this.pointer.isTouch && this.mallet.swingTimer <= 0 && !this.mallet.holding) {
      this.mallet.visible = false;
    }

    for (const h of this.holes) {
      h.curX = lerp(h.curX, h.x, Math.min(1, dt * 11));
      h.curY = lerp(h.curY, h.y, Math.min(1, dt * 11));
      if (h.pulse > 0) h.pulse = Math.max(0, h.pulse - dt * 3.5);
    }

    const twist = this.levelConfig.twist;
    if (twist === 'boardTilt') {
      this.boardAngle = Math.sin(this.time * 2.0) * 0.065;
    } else if (twist === 'boardRotate' || twist === 'chaosMix') {
      this.twistTimer -= dt;
      if (this.twistTimer <= 0) {
        this.twistTimer = 8.5;
        this.targetBoardAngle = this.targetBoardAngle === 0 ? 0.14 : -this.targetBoardAngle;
        this.audio.playSwapWhoosh();
        this._showBanner(t('rotateWarn'));
      }
      this.boardAngle = lerp(this.boardAngle, this.targetBoardAngle, Math.min(1, dt * 5.5));
    } else {
      this.boardAngle = lerp(this.boardAngle, 0, Math.min(1, dt * 6));
    }

    if (twist === 'holeSwap') {
      this.twistTimer -= dt;
      if (this.twistTimer <= 0) {
        this.twistTimer = 7.2;
        this._triggerHoleSwap();
      }
    }

    if (this.boss && this.boss.hp > 0) this._updateBoss(dt);

    this.spawnCooldown -= dt;
    const activeCount = this.entities.filter((e) => e.state !== 'down' && e.state !== 'hit').length;
    if (this.spawnCooldown <= 0 && activeCount < this.levelConfig.maxSimultaneous) {
      this._spawnOne();
      if (twist === 'doublePop' && activeCount + 1 < this.levelConfig.maxSimultaneous && Math.random() < 0.48) {
        this._spawnOne();
      }
      const baseSec = this.levelConfig.spawnIntervalMs / 1000;
      const feverSpeed = this.feverTimer > 0 ? 0.80 : 1;
      this.spawnCooldown = baseSec * feverSpeed * (0.76 + Math.random() * 0.44);
    }

    this._updateEntities(dt);
    this._updateEffects(dt);
    this._emitHud();

    if (this.timeLeft <= 0) {
      const won = this._areAllMissionsComplete();
      this._finishLevel(won, won ? 'mission' : 'time');
    }
  }

  _updateBoss(dt) {
    const b = this.boss;
    const bc = this.levelConfig.bossConfig;
    b.popAnim = Math.min(1, b.popAnim + dt * 3.5);
    if (b.hitAnim > 0) b.hitAnim = Math.max(0, b.hitAnim - dt);
    if (b.mockAnim > 0) b.mockAnim = Math.max(0, b.mockAnim - dt);

    b.moveTimer -= dt;
    if (b.moveTimer <= 0 && !b.isHolding) {
      b.moveTimer = bc.moveIntervalSec;
      b.quad = (b.quad + 1 + Math.floor(Math.random() * 3)) % 4;
      this.audio.playSwapWhoosh();
    }
    this._syncBossTarget(false);

    if (b.phase === 'hold') {
      if (b.isHolding && this.pointer.down) {
        b.holdProgress = Math.min(1, b.holdProgress + dt / 0.85);
        if (Math.random() < dt * 12) this.audio.playHoldTick(b.holdProgress);
        if (b.holdProgress >= 1) {
          b.isHolding = false;
          this.activeHoldId = null;
          this.mallet.holding = false;
          b.hp = Math.max(0, b.hp - 3);
          b.hitAnim = 0.5;
          b.phase = 'vulnerable';
          b.phaseTimer = 4.0;
          this._awardPoints(400, b.x, b.y, '#00f5d4');
          this.audio.playHoldJackpot();
          this._spawnBurst(b.x, b.y, '#ffe066', 34);
          this.shockwaves.push({ x: b.x, y: b.y, r: 20, maxR: 150, life: 0.36, maxLife: 0.36, color: '#00f5d4' });
          this.shake = 14;
          if (b.hp <= 0) this._checkMissionVictory();
        }
      } else {
        b.phaseTimer -= dt;
        if (b.phaseTimer <= 0) {
          b.phase = 'vulnerable';
          b.phaseTimer = 3.4;
        }
      }
    } else {
      b.phaseTimer -= dt;
      if (b.phaseTimer <= 0) {
        if (b.phase === 'vulnerable') {
          b.phase = 'shield';
          b.phaseTimer = 2.2;
          this._showBanner(t('shielded'));
        } else {
          b.phase = 'vulnerable';
          b.phaseTimer = bc.shieldIntervalSec;
        }
      }
    }
  }

  _updateEntities(dt) {
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const ent = this.entities[i];
      ent.age += dt;
      ent.squashX = lerp(ent.squashX, 1, Math.min(1, dt * 12));
      ent.squashY = lerp(ent.squashY, 1, Math.min(1, dt * 12));

      if (ent.state === 'peeking') {
        ent.pop = Math.min(0.45, ent.age * 2.2);
        if (ent.age >= 0.45) {
          const free = this._getFreeHoles();
          if (free.length) {
            ent.holeIndex = free[Math.floor(Math.random() * free.length)].index;
            this.holes[ent.holeIndex].pulse = 1;
          }
          ent.state = 'rising';
          ent.age = 0;
          ent.pop = 0;
          this.audio.playPop(ent.head.voicePitch * 1.15);
        }
        continue;
      }

      if (ent.state === 'rising') {
        ent.pop = Math.min(1, ent.age / 0.18);
        if (ent.pop >= 1) {
          ent.state = 'up';
          ent.age = 0;
          ent.squashX = 1.16;
          ent.squashY = 0.86;
        }
        continue;
      }

      if (ent.state === 'holding') {
        ent.pop = 1;
        if (!this.pointer.down || this.activeHoldId !== ent.uid) {
          ent.state = 'up';
          continue;
        }
        ent.holdProgress = Math.min(1, ent.holdProgress + dt / 0.60);
        ent.holdTickAccum += dt;
        if (ent.holdTickAccum >= 0.11) {
          ent.holdTickAccum = 0;
          this.audio.playHoldTick(ent.holdProgress);
        }
        if (ent.holdProgress >= 1) {
          this.activeHoldId = null;
          this.mallet.holding = false;
          ent.state = 'hit';
          ent.age = 0;
          this.combo += 2;
          this.maxCombo = Math.max(this.maxCombo, this.combo);
          this.hits += 1;
          const pos = this._getEntityPos(ent);
          const h = this.holes[ent.holeIndex];
          this._awardPoints(350, pos.x, pos.y - h.ry, '#00f5d4');
          this._spawnFloatingText(pos.x, pos.y - h.ry * 2.1, `${t('perfect')}`, '#ffd166', 1.15);
          this.audio.playHoldJackpot();
          this._spawnBurst(pos.x, pos.y - h.ry, '#ffe066', 30);
          this.shockwaves.push({ x: pos.x, y: pos.y - h.ry, r: 16, maxR: h.rx * 2.6, life: 0.34, maxLife: 0.34, color: '#00f5d4' });
          this.shake = 12;
          this._recordMissionHit(ent.head.spriteKey, pos.x, pos.y - h.ry);
          this._emitHud();
        }
        continue;
      }

      if (ent.state === 'swapping') {
        ent.swapT += dt * 2.8;
        if (ent.swapT >= 1) {
          ent.state = 'up';
          ent.squashX = 1.22;
          ent.squashY = 0.82;
        }
        continue;
      }

      if (ent.state === 'up') {
        if (ent.role === 'teleporter' && !ent.teleported && ent.age >= ent.staySec * 0.42) {
          const free = this._getFreeHoles();
          if (free.length) {
            const oldPos = this._getEntityPos(ent);
            this._spawnBurst(oldPos.x, oldPos.y, '#c77dff', 10);
            ent.holeIndex = free[Math.floor(Math.random() * free.length)].index;
            ent.teleported = true;
            ent.squashX = 0.72;
            ent.squashY = 1.32;
            this.holes[ent.holeIndex].pulse = 1;
            this.audio.playSwapWhoosh();
          }
        }

        if (ent.role === 'swapper' && ent.swapPartnerId && ent.age >= ent.swapAt) {
          const partner = this.entities.find((o) => o.uid === ent.swapPartnerId && o.state === 'up');
          ent.swapPartnerId = null;
          if (partner) {
            partner.swapPartnerId = null;
            const h1 = this.holes[ent.holeIndex];
            const h2 = this.holes[partner.holeIndex];
            ent.swapFrom = { x: h1.curX, y: h1.curY };
            ent.swapTo = { x: h2.curX, y: h2.curY };
            partner.swapFrom = { x: h2.curX, y: h2.curY };
            partner.swapTo = { x: h1.curX, y: h1.curY };
            const tmpIdx = ent.holeIndex;
            ent.holeIndex = partner.holeIndex;
            partner.holeIndex = tmpIdx;
            ent.state = 'swapping';
            partner.state = 'swapping';
            ent.swapT = 0;
            partner.swapT = 0;
            this.audio.playSwapWhoosh();
          }
        }

        const limit = ent.role === 'trickster' ? ent.staySec * 0.76 : ent.staySec;
        if (ent.age >= limit) {
          if (ent.role === 'trap') {
            const pos = this._getEntityPos(ent);
            this.score += 50;
            this._spawnFloatingText(pos.x, pos.y - 24, '+50', '#4cd964', 0.92);
            ent.state = 'down';
            ent.age = 0;
          } else {
            ent.state = 'mock';
            ent.age = 0;
            this.combo = 0;
            this.misses += 1;
            const pos = this._getEntityPos(ent);
            const h = this.holes[ent.holeIndex];
            this.audio.playMockLaugh(ent.head.voicePitch);
            this._spawnTauntSign(pos.x, pos.y - h.rx * 2.25, ent.head);
          }
        }
        continue;
      }

      if (ent.state === 'hit') {
        ent.pop = Math.max(0, 1 - ent.age / 0.24);
        if (ent.age >= 0.24) this.entities.splice(i, 1);
        continue;
      }

      if (ent.state === 'mock') {
        ent.pop = ent.age < 0.56 ? 1 : Math.max(0, 1 - (ent.age - 0.56) / 0.22);
        if (ent.age >= 0.78) this.entities.splice(i, 1);
        continue;
      }

      if (ent.state === 'down') {
        ent.pop = Math.max(0, 1 - ent.age / 0.20);
        if (ent.age >= 0.20) this.entities.splice(i, 1);
      }
    }
  }

  _updateEffects(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 520 * dt;
      p.rot += p.vrot * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life -= dt;
      if (sw.life <= 0) this.shockwaves.splice(i, 1);
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const f = this.floatingTexts[i];
      const hudFloor = this.boardRect ? this.boardRect.y + this.boardRect.h * (0.43 * Y_SCALE) : 0;
      f.y = Math.max(hudFloor, f.y + f.vy * dt);
      f.life -= dt;
      if (f.life <= 0) this.floatingTexts.splice(i, 1);
    }
    for (let i = this.tauntSigns.length - 1; i >= 0; i--) {
      const s = this.tauntSigns[i];
      s.life -= dt;
      if (s.life <= 0) this.tauntSigns.splice(i, 1);
    }
  }

  _finishLevel(won, reason = null) {
    if (this.mode === 'ended') return;
    this.mode = 'ended';
    this.canvas.classList.remove('playing-cursor');
    this.activeHoldId = null;
    this.mallet.holding = false;
    this.mallet.visible = false;
    if (won && this.winDelayTimer <= 0) this.audio.playVictoryFanfare();
    else if (!won) this.audio.playMockLaugh(0.95);

    const timeRatio = this.timeLeft / Math.max(1, this.levelConfig.durationSec);
    const stars = !won
      ? 0
      : (timeRatio >= 0.42 || this.score >= this.levelConfig.star3Score)
      ? 3
      : (timeRatio >= 0.20 || this.score >= this.levelConfig.star2Score)
      ? 2
      : 1;

    const missionSnapshot = {
      targets: this.mission.targets.map((mt) => ({
        spriteKey: mt.spriteKey,
        headId: mt.headId,
        count: mt.count,
        done: mt.done
      })),
      noBomb: this.mission.noBomb,
      bombHit: this.mission.bombHit,
      bonusScore: this.mission.bonusScore,
      bonusCombo: this.mission.bonusCombo,
      bossHp: this.boss ? this.boss.hp : 0,
      bossMaxHp: this.boss ? this.boss.maxHp : 0
    };

    this.cb.onLevelEnd?.({
      won,
      failReason: won ? null : (reason || this.failReason || 'time'),
      level: this.levelConfig.level,
      score: this.score,
      targetScore: this.levelConfig.targetScore,
      timeLeft: Math.max(0, Math.ceil(this.timeLeft)),
      durationSec: this.levelConfig.durationSec,
      mission: missionSnapshot,
      stars,
      maxCombo: this.maxCombo,
      hits: this.hits,
      misses: this.misses,
      unlockHeadId: won ? this.levelConfig.unlockHeadId : null
    });
  }

  _emitHud() {
    this.cb.onHudUpdate?.({
      level: this.levelConfig.level,
      worldKey: this.levelConfig.worldKey,
      score: this.score,
      targetScore: this.levelConfig.targetScore,
      combo: this.combo,
      timeLeft: this.timeLeft,
      mission: this.mission,
      fever: this.feverTimer > 0,
      fps: this.fps,
      bossHp: this.boss ? this.boss.hp : null,
      bossMaxHp: this.boss ? this.boss.maxHp : null
    });
  }

  // ==========================================================================
  // RENDU PIXAR 4K / 60 FPS — Stand 3D Sculpté + HUD Gravé + Marteau 3D
  // ==========================================================================
  _getBoardMip() {
    if (!this.boardImg.complete || !this.boardImg.naturalWidth) return null;
    const w = Math.round(this.boardRect.w * this.dpr);
    const h = Math.round(this.boardRect.h * this.dpr);
    const key = `${w}x${h}`;
    if (this._boardMip && this._boardMipKey === key) return this._boardMip;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cctx = c.getContext('2d');
    cctx.imageSmoothingEnabled = true;
    cctx.imageSmoothingQuality = 'high';
    cctx.drawImage(this.boardImg, 0, 0, w, h);
    this._boardMip = c;
    this._boardMipKey = key;
    return c;
  }

  _getMalletMip() {
    if (!this.malletImg.complete || !this.malletImg.naturalWidth) return null;
    const size = Math.round(Math.max(180, this.boardRect.w * 0.38) * this.dpr);
    const key = String(size);
    if (this._malletMip && this._malletMipKey === key) return this._malletMip;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const cctx = c.getContext('2d');
    cctx.imageSmoothingEnabled = true;
    cctx.imageSmoothingQuality = 'high';
    cctx.drawImage(this.malletImg, 0, 0, size, size);
    this._malletMip = c;
    this._malletMipKey = key;
    return c;
  }

  render() {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    this._renderBackdrop(ctx);

    if (this.mode === 'playing' || this.mode === 'paused' || this.mode === 'ended') {
      const sx = this.shake > 0 ? (Math.random() - 0.5) * this.shake : 0;
      const sy = this.shake > 0 ? (Math.random() - 0.5) * this.shake : 0;

      ctx.save();
      ctx.translate(this.boardRect.cx + sx, this.boardRect.cy + sy);
      ctx.rotate(this.boardAngle);
      ctx.translate(-this.boardRect.cx, -this.boardRect.cy);

      this._renderCarnivalStand(ctx);
      this._renderEngravedHud(ctx);
      this._renderHolesAndHeads(ctx);
      this._renderBoss(ctx);
      this._renderSpotlight(ctx);
      this._renderEffects(ctx);

      ctx.restore();

      if (this.redFlash > 0) {
        ctx.fillStyle = `rgba(255, 24, 48, ${(this.redFlash * 0.34).toFixed(2)})`;
        ctx.fillRect(0, 0, this.width, this.height);
      }

      if (this.briefingTimer > 0 && this.mode === 'playing') {
        this._renderMissionBriefing(ctx);
      } else if (this.bannerTimer > 0 && this.bannerText) {
        this._renderBanner(ctx);
      }

      // Vrai marteau forain 3D Pixar par-dessus le stand !
      if (this.mode === 'playing' && this.briefingTimer <= 0 && this.mallet.visible) {
        this._renderMallet(ctx);
      }
    }

    if (this.showFps) {
      this._renderFpsBadge(ctx);
    }

    ctx.restore();
  }

  _renderFpsBadge(ctx) {
    const isLandscapePhone = this.width > this.height && this.height <= 560;
    const x = isLandscapePhone ? 54 : 10;
    const y = 10;
    const txt = `${this.fpsExact.toFixed(1)} FPS • ${this.avgFrameMs.toFixed(1)} ms`;
    ctx.save();
    ctx.direction = 'ltr';
    ctx.font = '900 12px "Fredoka", "Segoe UI", sans-serif';
    const w = Math.max(118, ctx.measureText(txt).width + 18);
    const h = 24;
    ctx.fillStyle = 'rgba(20, 7, 4, 0.84)';
    drawRoundedRect(ctx, x, y, w, h, 8);
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = this.fpsExact >= 55 ? '#58f287' : '#ffbe0b';
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff9d6';
    ctx.fillText(txt, x + w / 2, y + h / 2 + 0.5);
    ctx.restore();
  }

  _renderBackdrop(ctx) {
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    for (const a of this.ambient) {
      const px = a.x * w;
      const py = a.y * h;
      const alpha = 0.35 + 0.52 * Math.sin(this.time * 3.2 + a.phase);
      ctx.fillStyle = `rgba(255, 240, 175, ${(alpha * 0.28).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px, py, a.size * 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = a.color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(px, py, a.size * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (this.feverTimer > 0) {
      const pulse = 0.24 + 0.14 * Math.sin(this.time * 16);
      ctx.strokeStyle = `rgba(255, 215, 70, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 22;
      ctx.strokeRect(0, 0, w, h);
    }
  }

  _renderCarnivalStand(ctx) {
    const { x, y, w, h } = this.boardRect;
    const mip = this._getBoardMip();
    if (mip) {
      ctx.drawImage(mip, x, y, w, h);
    }

    // Halos chauds pulsants subtils sur les 17 ampoules du stand forain (vivant 60 FPS !)
    for (let i = 0; i < STAND_BULBS.length; i++) {
      const [bxr, byr] = STAND_BULBS[i];
      const glow = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(this.time * 6.5 - i * 0.6));
      const bx = x + bxr * w;
      const by = y + byr * h;
      ctx.fillStyle = `rgba(255, 232, 130, ${(0.24 * glow).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(bx, by, w * 0.028 * (0.8 + glow * 0.35), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // HUD mis en cache (passe Claude 07/12) : le panneau n'est redessiné que lorsqu'une valeur affichée change
  // (seconde du chrono, compteur de mission, combo...). Sinon une seule image est recopiée -> 60 FPS sur téléphone.
  _hudSignature(scale) {
    const L = this.cb.getLivesInfo?.();
    const lives = this.levelConfig.level >= 5 && L ? (L.isUnlimited ? 'U' : `${L.lives}/${L.maxLives}`) : '';
    const parts = [t('level'), this.levelConfig.level, t(this.world.key), lives,
      (!this.audio.musicEnabled && !this.audio.sfxEnabled) ? 'M' : 'S'];
    if (this.boss) parts.push(`B${this.boss.hp}/${this.boss.maxHp}${this.boss.hitAnim > 0 ? '!' : ''}`);
    for (const mt of this.mission.targets) parts.push(`${mt.done}/${mt.count}:${Math.round((mt.flash || 0) * 10)}`);
    parts.push(this.mission.noBomb ? `nb${this.mission.bombHit ? 1 : 0}${this._areAllMissionsComplete() ? 1 : 0}` : '');
    parts.push(this.mission.bonusScore > 0 ? `s${this.score}` : this.mission.bonusCombo > 0 ? `c${this.maxCombo}` : '');
    const dur = Math.max(1, this.levelConfig.durationSec);
    const ratio = Math.max(0, Math.min(1, this.timeLeft / dur));
    const barPx = this.boardRect.w * 0.59 * 0.88 * scale;
    const crit = this.timeLeft <= 5.05;
    parts.push(Math.ceil(this.timeLeft), Math.round(ratio * barPx / 3), crit ? Math.round((0.55 + 0.45 * Math.sin(this.time * 16)) * 10) : 'n',
      this.timeLeft <= 10.05 ? 'w' : '', this.combo >= 2 || this.feverTimer > 0 ? `x${this.combo}${this.feverTimer > 0 ? 'f' : ''}` : '');
    return parts.join('|');
  }

  _renderEngravedHud(ctx) {
    const { x, y, w, h } = this.boardRect;
    const m = ctx.getTransform();
    const scale = Math.max(1, Math.hypot(m.a, m.b));
    const btnR = this.hudButtons.home.r;
    const rx = x + w * 0.12;
    const rw = w * 0.76;
    const ry = y + h * (0.268 * Y_SCALE) - btnR - 12;
    const rh = (y + h * (0.362 * Y_SCALE) + Math.max(14, Math.round(h * 0.0205)) + 14) - ry;
    const key = `${this._hudSignature(scale)}|${rx.toFixed(1)}|${ry.toFixed(1)}|${rw.toFixed(1)}|${rh.toFixed(1)}|${scale.toFixed(3)}`;
    if (!this._hudCache) this._hudCache = document.createElement('canvas');
    const cv = this._hudCache;
    if (this._hudCacheKey !== key) {
      const cw = Math.ceil(rw * scale);
      const ch = Math.ceil(rh * scale);
      if (cv.width !== cw || cv.height !== ch) {
        cv.width = cw;
        cv.height = ch;
      }
      const hc = cv.getContext('2d');
      hc.setTransform(1, 0, 0, 1, 0, 0);
      hc.clearRect(0, 0, cv.width, cv.height);
      hc.setTransform(scale, 0, 0, scale, -rx * scale, -ry * scale);
      this._drawEngravedHud(hc);
      this._hudCacheKey = key;
      this._hudRedraws = (this._hudRedraws || 0) + 1;
    }
    ctx.drawImage(cv, rx, ry, rw, rh);
  }

  // HUD entièrement intégré et gravé dans le panneau central en noyer du stand (y=24%..40%, x=20%..80%)
  _drawEngravedHud(ctx) {
    const { x, y, w, h } = this.boardRect;
    const px = x + w * 0.205;
    const pw = w * 0.59;
    const cx = x + w * 0.5;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 1) Mini-boutons dorés ronds Accueil & Son intégrés aux coins du panneau noyer
    const drawMiniBtn = (btn, type) => {
      ctx.fillStyle = '#3b1506';
      ctx.beginPath();
      ctx.arc(btn.x, btn.y + 2, btn.r + 2, 0, Math.PI * 2);
      ctx.fill();

      const bg = ctx.createLinearGradient(btn.x, btn.y - btn.r, btn.x, btn.y + btn.r);
      if (type === 'home') {
        bg.addColorStop(0, '#e63956');
        bg.addColorStop(1, '#7a0a1f');
      } else {
        bg.addColorStop(0, '#f5a623');
        bg.addColorStop(1, '#8c4508');
      }
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(btn.x, btn.y, btn.r, 0, Math.PI * 2);
      ctx.fill();
      // Jonc doré épais en relief (contour sombre + or dégradé), jamais un filet fin
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#2e0e04';
      ctx.stroke();
      const btnRim = ctx.createLinearGradient(btn.x, btn.y - btn.r, btn.x, btn.y + btn.r);
      btnRim.addColorStop(0, '#fff3a8');
      btnRim.addColorStop(0.45, '#f6c445');
      btnRim.addColorStop(1, '#a5560a');
      ctx.lineWidth = 3.6;
      ctx.strokeStyle = btnRim;
      ctx.stroke();

      // Icône vectorielle dorée nette (ZÉRO emoji !)
      const s = btn.r * 0.52;
      ctx.fillStyle = '#fff5cc';
      ctx.strokeStyle = '#4a1804';
      ctx.lineWidth = 1.5;
      if (type === 'home') {
        ctx.beginPath();
        ctx.moveTo(btn.x, btn.y - s);
        ctx.lineTo(btn.x + s, btn.y - s * 0.05);
        ctx.lineTo(btn.x + s * 0.65, btn.y - s * 0.05);
        ctx.lineTo(btn.x + s * 0.65, btn.y + s * 0.85);
        ctx.lineTo(btn.x - s * 0.65, btn.y + s * 0.85);
        ctx.lineTo(btn.x - s * 0.65, btn.y - s * 0.05);
        ctx.lineTo(btn.x - s, btn.y - s * 0.05);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        const muted = !this.audio.musicEnabled && !this.audio.sfxEnabled;
        ctx.beginPath();
        ctx.moveTo(btn.x - s * 0.85, btn.y - s * 0.35);
        ctx.lineTo(btn.x - s * 0.25, btn.y - s * 0.35);
        ctx.lineTo(btn.x + s * 0.35, btn.y - s * 0.85);
        ctx.lineTo(btn.x + s * 0.35, btn.y + s * 0.85);
        ctx.lineTo(btn.x - s * 0.25, btn.y + s * 0.35);
        ctx.lineTo(btn.x - s * 0.85, btn.y + s * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        if (muted) {
          ctx.strokeStyle = '#ff596e';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(btn.x + s * 0.45, btn.y - s * 0.4);
          ctx.lineTo(btn.x + s * 0.95, btn.y + s * 0.4);
          ctx.moveTo(btn.x + s * 0.95, btn.y - s * 0.4);
          ctx.lineTo(btn.x + s * 0.45, btn.y + s * 0.4);
          ctx.stroke();
        }
      }
    };
    drawMiniBtn(this.hudButtons.home, 'home');
    drawMiniBtn(this.hudButtons.sound, 'sound');

    // 2) Ligne haute du panneau noyer : NIVEAU + MONDE (+ Vies si niveau >= 5)
    const topY = y + h * (0.268 * Y_SCALE);
    const maxTitleW = (this.hudButtons.sound.x - this.hudButtons.home.x) - this.hudButtons.home.r * 2.8;
    let fTitle = Math.max(10, Math.round(w * 0.0255));
    const livesInfo = this.cb.getLivesInfo?.();
    const livesSuffix = this.levelConfig.level >= 5 && livesInfo
      ? (livesInfo.isUnlimited ? ' • ♥∞' : ` • ♥${livesInfo.lives}/${livesInfo.maxLives}`)
      : '';
    const lvLabel = `${t('level')} ${this.levelConfig.level} • ${t(this.world.key)}${livesSuffix}`;
    ctx.font = `900 ${fTitle}px "Fredoka", "Arial Black", sans-serif`;
    while (fTitle > 8 && ctx.measureText(lvLabel).width > maxTitleW) {
      fTitle -= 1;
      ctx.font = `900 ${fTitle}px "Fredoka", "Arial Black", sans-serif`;
    }
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#2e0e04';
    ctx.strokeText(lvLabel, cx, topY);
    ctx.fillStyle = '#ffe680';
    ctx.fillText(lvLabel, cx, topY);

    // 3) Ligne centrale V3 : VRAIES MISSIONS DE TÊTES (sprites peints + compteurs live + 0 Bombe)
    const midY = y + h * (0.319 * Y_SCALE);
    const chips = [];
    if (this.boss && this.boss.maxHp > 0) {
      const doneBoss = Math.max(0, this.boss.maxHp - this.boss.hp);
      chips.push({
        kind: 'head',
        spriteKey: this.boss.head.spriteKey || 'head_boss_clown',
        text: `${doneBoss}/${this.boss.maxHp}`,
        done: this.boss.hp <= 0,
        failed: false,
        flash: this.boss.hitAnim > 0 ? 1 : 0
      });
    }
    for (const mt of this.mission.targets) {
      const isDone = mt.done >= mt.count;
      chips.push({
        kind: 'head',
        spriteKey: mt.spriteKey,
        text: isDone ? `${mt.count}/${mt.count}` : `${mt.done}/${mt.count}`,
        done: isDone,
        failed: false,
        flash: mt.flash || 0
      });
    }
    if (this.mission.noBomb) {
      chips.push({
        kind: 'nobomb',
        spriteKey: 'head_bombe',
        text: '0',
        done: !this.mission.bombHit && this._areAllMissionsComplete(),
        failed: this.mission.bombHit,
        flash: this.mission.bombHit ? 1 : 0
      });
    }
    if (this.mission.bonusScore > 0) {
      chips.push({
        kind: 'score',
        spriteKey: null,
        text: `★${this.score}/${this.mission.bonusScore}`,
        done: this.score >= this.mission.bonusScore,
        failed: false,
        flash: 0
      });
    } else if (this.mission.bonusCombo > 0) {
      chips.push({
        kind: 'combo',
        spriteKey: null,
        text: `×${this.maxCombo}/${this.mission.bonusCombo}`,
        done: this.maxCombo >= this.mission.bonusCombo,
        failed: false,
        flash: 0
      });
    }

    const availW = pw * 0.94;
    const chipGap = Math.max(4, Math.round(w * 0.011));
    const chipH = Math.max(24, Math.round(h * 0.0365));
    const maxChipW = Math.min(w * 0.195, (availW - chipGap * Math.max(0, chips.length - 1)) / Math.max(1, chips.length));
    const totalW = chips.length * maxChipW + Math.max(0, chips.length - 1) * chipGap;
    let curX = cx - totalW / 2;

    for (const ch of chips) {
      const popScale = ch.flash > 0 ? 1 + ch.flash * 0.10 : 1;
      const ccx = curX + maxChipW / 2;
      const ccy = midY;

      ctx.save();
      ctx.translate(ccx, ccy);
      ctx.scale(popScale, popScale);

      // Cartouche bois/or sculpté (vert émeraude validé, rouge si bombe ratée)
      const g = ctx.createLinearGradient(0, -chipH / 2, 0, chipH / 2);
      if (ch.failed) {
        g.addColorStop(0, '#c1121f');
        g.addColorStop(1, '#590612');
      } else if (ch.done) {
        g.addColorStop(0, '#258547');
        g.addColorStop(1, '#0f4724');
      } else if (ch.kind === 'nobomb') {
        g.addColorStop(0, '#5a1618');
        g.addColorStop(1, '#2c090a');
      } else {
        g.addColorStop(0, '#5c260e');
        g.addColorStop(1, '#2a0d05');
      }
      ctx.fillStyle = g;
      drawRoundedRect(ctx, -maxChipW / 2, -chipH / 2, maxChipW, chipH, 9);
      ctx.fill();
      // Cadre épais sculpté : contour sombre + jonc coloré dégradé (or / vert validé / rouge raté)
      ctx.lineWidth = 5.5;
      ctx.strokeStyle = '#240802';
      ctx.stroke();
      const chipRim = ctx.createLinearGradient(0, -chipH / 2, 0, chipH / 2);
      if (ch.failed) {
        chipRim.addColorStop(0, '#ffc2cb'); chipRim.addColorStop(0.5, '#ff4d6d'); chipRim.addColorStop(1, '#8a0a1d');
      } else if (ch.done) {
        chipRim.addColorStop(0, '#d8ffe2'); chipRim.addColorStop(0.5, '#76ff9e'); chipRim.addColorStop(1, '#16733a');
      } else if (ch.kind === 'nobomb') {
        chipRim.addColorStop(0, '#ffd0d0'); chipRim.addColorStop(0.5, '#ff6b6b'); chipRim.addColorStop(1, '#8a1d1d');
      } else {
        chipRim.addColorStop(0, '#fff3a8'); chipRim.addColorStop(0.45, '#f6c445'); chipRim.addColorStop(1, '#a5560a');
      }
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = chipRim;
      ctx.stroke();

      if (ch.spriteKey) {
        const spImg = getPixarSpriteMip(ch.spriteKey, 96);
        const icoSize = chipH * 1.12;
        const icoX = -maxChipW / 2 + icoSize * 0.50 + 2;
        const iw = spImg?.naturalWidth || spImg?.width || 0;
        const ih = spImg?.naturalHeight || spImg?.height || 0;
        if (spImg && iw > 0 && ih > 0) {
          const asp = iw / ih;
          const dh = icoSize;
          const dw = dh * asp;
          ctx.drawImage(spImg, icoX - dw / 2, -dh / 2, dw, dh);
        }
        // Symbole interdit rouge net sur l'icône Bombe pour "0 BOMBE"
        if (ch.kind === 'nobomb') {
          const rr = icoSize * 0.39;
          ctx.strokeStyle = '#ff2a40';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(icoX, 0, rr, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(icoX - rr * 0.68, -rr * 0.68);
          ctx.lineTo(icoX + rr * 0.68, rr * 0.68);
          ctx.stroke();
        }

        const txtAreaX = icoX + icoSize * 0.48;
        const txtCenterX = (txtAreaX + maxChipW / 2 - 3) / 2;
        let fChip = Math.max(10, Math.round(chipH * 0.44));
        const label = ch.done ? '✓' : ch.failed ? '✕' : ch.text;
        ctx.font = `900 ${fChip}px "Fredoka", "Arial Black", sans-serif`;
        const maxTxtW = maxChipW / 2 - txtAreaX - 2;
        while (fChip > 8 && ctx.measureText(label).width > maxTxtW) {
          fChip -= 1;
          ctx.font = `900 ${fChip}px "Fredoka", "Arial Black", sans-serif`;
        }
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#240802';
        ctx.strokeText(label, txtCenterX, 1);
        ctx.fillStyle = ch.failed ? '#ff758f' : ch.done ? '#7dff9b' : ch.kind === 'nobomb' ? '#ffb3b3' : '#fff5cc';
        ctx.fillText(label, txtCenterX, 1);
      } else {
        let fChip = Math.max(9, Math.round(chipH * 0.40));
        ctx.font = `900 ${fChip}px "Fredoka", "Arial Black", sans-serif`;
        while (fChip > 8 && ctx.measureText(ch.text).width > maxChipW - 8) {
          fChip -= 1;
          ctx.font = `900 ${fChip}px "Fredoka", "Arial Black", sans-serif`;
        }
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#240802';
        ctx.strokeText(ch.text, 0, 1);
        ctx.fillStyle = ch.done ? '#7dff9b' : '#ffe26a';
        ctx.fillText(ch.text, 0, 1);
      }

      ctx.restore();
      curX += maxChipW + chipGap;
    }

    // 4) Barre de CHRONO STRICT (vire rouge vif pulsant sous les 5 dernières secondes !)
    const barW = pw * 0.88;
    const barH = Math.max(14, Math.round(h * 0.0205));
    const barX = cx - barW / 2;
    const barY = y + h * (0.362 * Y_SCALE);

    const timeRatio = Math.max(0, Math.min(1, this.timeLeft / Math.max(1, this.levelConfig.durationSec)));
    const criticalTime = this.timeLeft <= 5.05;
    const warnTime = this.timeLeft <= 10.05;
    const redPulse = criticalTime ? (0.55 + 0.45 * Math.sin(this.time * 16)) : 0;

    // Piste sombre gravée dans le bois + halo rouge critique sous 5s
    if (criticalTime) {
      ctx.fillStyle = `rgba(255, 24, 52, ${(0.28 + 0.34 * redPulse).toFixed(2)})`;
      drawRoundedRect(ctx, barX - 5, barY - 5, barW + 10, barH + 10, barH / 2 + 5);
      ctx.fill();
    }
    ctx.fillStyle = '#240b04';
    drawRoundedRect(ctx, barX - 2, barY - 2, barW + 4, barH + 4, barH / 2 + 2);
    ctx.fill();
    // Gorge du chrono : cadre épais (contour sombre + jonc doré, rouge sous 5 s)
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#1e0802';
    ctx.stroke();
    const barRim = ctx.createLinearGradient(0, barY - 2, 0, barY + barH + 2);
    if (criticalTime) {
      barRim.addColorStop(0, '#ffc2cb'); barRim.addColorStop(0.5, '#ff4d6d'); barRim.addColorStop(1, '#8a0a1d');
    } else {
      barRim.addColorStop(0, '#fff3a8'); barRim.addColorStop(0.45, '#e9b23c'); barRim.addColorStop(1, '#94500a');
    }
    ctx.lineWidth = 3.4;
    ctx.strokeStyle = barRim;
    ctx.stroke();

    const fillG = ctx.createLinearGradient(barX, barY, barX + barW, barY);
    if (criticalTime) {
      fillG.addColorStop(0, '#b8001f');
      fillG.addColorStop(0.5, '#ff1738');
      fillG.addColorStop(1, '#ff596e');
    } else if (warnTime) {
      fillG.addColorStop(0, '#e85d04');
      fillG.addColorStop(1, '#ffba08');
    } else {
      fillG.addColorStop(0, '#ff9f1c');
      fillG.addColorStop(0.55, '#ffe45e');
      fillG.addColorStop(1, '#58e882');
    }
    ctx.fillStyle = fillG;
    if (timeRatio > 0.015) {
      drawRoundedRect(ctx, barX, barY, Math.max(barH, barW * timeRatio), barH, barH / 2);
      ctx.fill();
    }

    const sec = Math.ceil(this.timeLeft);
    const fTime = Math.max(10, Math.round(barH * 0.82 * (criticalTime ? 1 + redPulse * 0.12 : 1)));
    ctx.font = `900 ${fTime}px "Fredoka", "Arial Black", sans-serif`;
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = criticalTime ? '#4a020d' : '#2b0d04';
    const timeTxt = `${sec}s`;
    ctx.strokeText(timeTxt, cx, barY + barH / 2 + 0.5);
    ctx.fillStyle = criticalTime ? '#fff0f3' : '#ffffff';
    ctx.fillText(timeTxt, cx, barY + barH / 2 + 0.5);

    // Badge Combo / Fièvre compact à droite de la barre si actif
    if (this.combo >= 2 || this.feverTimer > 0) {
      const fCombo = Math.max(9, Math.round(w * 0.022));
      ctx.font = `900 ${fCombo}px "Fredoka", "Arial Black", sans-serif`;
      const cTxt = this.feverTimer > 0 ? `×${this.combo}!` : `×${this.combo}`;
      const cw = Math.max(34, ctx.measureText(cTxt).width + 12);
      const bx = barX + barW - cw - 2;
      const by = barY + barH / 2;
      ctx.fillStyle = this.feverTimer > 0 ? '#d90429' : '#9c3608';
      drawRoundedRect(ctx, bx, by - barH * 0.45, cw, barH * 0.9, 6);
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#2a0b02';
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffe45e';
      ctx.stroke();
      ctx.fillStyle = '#fff9d6';
      ctx.fillText(cTxt, bx + cw / 2, by + 0.5);
    }

    ctx.restore();
  }

  _renderHolesAndHeads(ctx) {
    // Ordre de profondeur (arrière -> premier plan) pour perspective 3D parfaite
    const sortedHoles = this.holes.slice().sort((a, b) => a.curY - b.curY);

    for (const h of sortedHoles) {
      const ent = this.entities.find((e) => e.holeIndex === h.index && e.state !== 'swapping');
      if (ent) {
        this._renderEntityInHole(ctx, ent, h);
      }
    }

    // Têtes en plein échange aérien dessinées par-dessus le stand
    for (const ent of this.entities) {
      if (ent.state !== 'swapping') continue;
      const pos = this._getEntityPos(ent);
      const h = this.holes[ent.holeIndex];
      drawCartoonHead(ctx, ent.head, pos.x, pos.y - h.ry, h.rx * 1.15, {
        state: 'idle',
        lookX: 0,
        time: this.time,
        squashX: 1.08,
        squashY: 0.92,
        upsideDown: ent.upsideDown,
        roleOverride: ent.role
      });
    }
  }

  _renderEntityInHole(ctx, ent, h) {
    const popEase = easeOutBack(Math.min(1, ent.pop));
    const headR = h.rx * 1.14;
    const baseY = h.curY + h.ry * 1.85;
    const topY = h.curY - h.ry * 0.82;
    const drawY = lerp(baseY, topY, popEase);

    // Masque 3D elliptique épousant EXACTEMENT la lèvre inférieure dorée du trou du stand !
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(h.curX, h.curY, h.rx * 1.06, h.ry * 1.04, 0, 0, Math.PI, false);
    ctx.lineTo(h.curX - h.rx * 2.6, h.curY);
    ctx.lineTo(h.curX - h.rx * 2.6, h.curY - h.rx * 4.4);
    ctx.lineTo(h.curX + h.rx * 2.6, h.curY - h.rx * 4.4);
    ctx.lineTo(h.curX + h.rx * 2.6, h.curY);
    ctx.closePath();
    ctx.clip();

    const dx = this.pointer.x - h.curX;
    const lookX = Math.max(-1, Math.min(1, dx / 180));

    drawCartoonHead(ctx, ent.head, h.curX, drawY, headR, {
      state: ent.state,
      lookX,
      time: this.time,
      squashX: ent.squashX,
      squashY: ent.squashY,
      upsideDown: ent.upsideDown,
      roleOverride: ent.role,
      holdProgress: ent.holdProgress
    });

    // Légère ombre intérieure sur le bas du cou qui plonge dans le trou sombre
    const shadeY = h.curY + h.ry * 0.15;
    const sg = ctx.createLinearGradient(0, shadeY - h.ry * 0.6, 0, shadeY + h.ry * 0.9);
    sg.addColorStop(0, 'rgba(0,0,0,0)');
    sg.addColorStop(1, 'rgba(12,4,2,0.72)');
    ctx.fillStyle = sg;
    ctx.fillRect(h.curX - h.rx * 1.4, shadeY - h.ry * 0.6, h.rx * 2.8, h.ry * 1.6);

    ctx.restore();

    // Indicateurs visuels réflexes au-dessus du clip
    if (ent.role === 'hold' && (ent.state === 'up' || ent.state === 'holding')) {
      const rr = headR * 1.15;
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 224, 90, 0.35)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(h.curX, drawY, rr, 0, Math.PI * 2);
      ctx.stroke();

      const prog = Math.max(0.06, ent.holdProgress);
      ctx.strokeStyle = 'rgba(255, 230, 80, 0.38)';
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(h.curX, drawY, rr, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = ent.holdProgress > 0.6 ? '#00f5d4' : '#ffe600';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(h.curX, drawY, rr, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2);
      ctx.stroke();

      ctx.font = `900 ${Math.max(11, Math.round(h.rx * 0.42))}px "Fredoka", "Arial Black", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#3b1506';
      const label = ent.state === 'holding' ? t('holdNow') : t('ruleHold');
      ctx.strokeText(label, h.curX, drawY - headR * 1.24);
      ctx.fillStyle = '#fff3b0';
      ctx.fillText(label, h.curX, drawY - headR * 1.24);
      ctx.restore();
    } else if (ent.role === 'trap' && ent.state === 'up') {
      ctx.save();
      ctx.font = `900 ${Math.max(13, Math.round(h.rx * 0.48))}px "Fredoka", "Arial Black", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#29040a';
      ctx.strokeText('✕', h.curX, drawY - headR * 1.18);
      ctx.fillStyle = '#ff3b5c';
      ctx.fillText('✕', h.curX, drawY - headR * 1.18);
      ctx.restore();
    } else if (ent.isMissionTarget && this._isNeededMissionSprite(ent.head.spriteKey) && (ent.state === 'up' || ent.state === 'rising')) {
      // Petit badge étoile dorée discret sur les têtes cibles de la mission !
      const pulse = 0.88 + 0.16 * Math.sin(this.time * 12);
      const sx = h.curX + headR * 0.78;
      const sy = drawY - headR * 0.88;
      const sr = Math.max(8, h.rx * 0.28) * pulse;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = '#ffe45e';
      ctx.strokeStyle = '#5c1d05';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? sr : sr * 0.46;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  _renderBoss(ctx) {
    if (!this.boss || this.boss.hp <= 0) return;
    const b = this.boss;
    const r = this.holes[4].rx * 2.05 * easeOutBack(b.popAnim);
    const hitSq = b.hitAnim > 0 ? 1 + Math.sin(b.hitAnim * 24) * 0.14 : 1;

    drawCartoonHead(ctx, b.head, b.x, b.y - r * 0.14, r, {
      state: b.phase === 'shield' ? 'shield' : b.hitAnim > 0 ? 'hit' : b.mockAnim > 0 ? 'mock' : b.isHolding ? 'holding' : 'idle',
      lookX: Math.sin(this.time * 2.2) * 0.5,
      time: this.time,
      squashX: hitSq,
      squashY: 2 - hitSq,
      roleOverride: b.phase === 'hold' ? 'hold' : 'boss',
      holdProgress: b.holdProgress
    });

    if (b.phase === 'hold') {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,224,90,0.4)';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(b.x, b.y - r * 0.14, r * 1.15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#00f5d4';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(b.x, b.y - r * 0.14, r * 1.15, -Math.PI / 2, -Math.PI / 2 + Math.max(0.06, b.holdProgress) * Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Barre de vie royale du Boss au-dessus de sa couronne
    const bw = r * 1.85;
    const bh = 14;
    const bx = b.x - bw / 2;
    const by = b.y - r * 1.66;
    ctx.save();
    ctx.fillStyle = '#2b0d14';
    drawRoundedRect(ctx, bx - 3, by - 3, bw + 6, bh + 6, 9);
    ctx.fill();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    const hpRatio = Math.max(0, b.hp / b.maxHp);
    const hg = ctx.createLinearGradient(bx, by, bx + bw, by);
    hg.addColorStop(0, '#ff2e63');
    hg.addColorStop(1, '#ffbe0b');
    ctx.fillStyle = hg;
    drawRoundedRect(ctx, bx, by, bw * hpRatio, bh, 6);
    ctx.fill();
    ctx.restore();
  }

  _renderSpotlight(ctx) {
    if (this.levelConfig.twist !== 'spotlight') return;
    const { x, y, w, h } = this.boardRect;
    const sx = x + w * (0.5 + Math.sin(this.time * 1.4) * 0.28);
    const sy = y + h * (0.62 * Y_SCALE + Math.cos(this.time * 1.1) * 0.16);
    const sg = ctx.createRadialGradient(sx, sy, w * 0.14, sx, sy, w * 0.48);
    sg.addColorStop(0, 'rgba(255, 245, 200, 0.16)');
    sg.addColorStop(1, 'rgba(10, 6, 20, 0.42)');
    ctx.save();
    ctx.fillStyle = sg;
    ctx.fillRect(x + w * 0.12, y + h * (0.42 * Y_SCALE), w * 0.76, h * (0.44 * Y_SCALE));
    ctx.restore();
  }

  _renderEffects(ctx) {
    // Ondes de choc dorées d'impact du marteau !
    for (const sw of this.shockwaves) {
      const k = 1 - sw.life / sw.maxLife;
      const rad = lerp(sw.r, sw.maxR, k);
      const alpha = Math.max(0, 1 - k);
      ctx.save();
      ctx.globalAlpha = alpha * 0.88;
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = Math.max(2, 9 * (1 - k));
      ctx.beginPath();
      ctx.ellipse(sw.x, sw.y, rad, rad * 0.68, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Particules confettis / étoiles
    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.star) {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? p.size * 1.4 : p.size * 0.55;
          if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.72);
      }
      ctx.restore();
    }

    // Mini-pancartes moqueuses en bois/or
    for (const s of this.tauntSigns) {
      const alpha = Math.min(1, s.life * 2.4);
      const pop = easeOutBack(Math.min(1, (s.maxLife - s.life) * 6.5));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(s.x, s.y - (s.maxLife - s.life) * 20);
      ctx.rotate(s.tilt);
      ctx.scale(pop, pop);

      ctx.font = '900 14px "Fredoka", "Arial Black", sans-serif';
      const tw = Math.max(82, ctx.measureText(s.text).width + 24);
      const th = 30;

      ctx.fillStyle = '#7d4019';
      ctx.fillRect(-3.5, th / 2 - 2, 7, 18);

      const pg = ctx.createLinearGradient(-tw / 2, -th / 2, -tw / 2, th / 2);
      pg.addColorStop(0, '#fff5cc');
      pg.addColorStop(1, '#ffd166');
      ctx.fillStyle = pg;
      drawRoundedRect(ctx, -tw / 2, -th / 2, tw, th, 9);
      ctx.fill();
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = '#6e2c0b';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#5c1408';
      ctx.fillText(s.text, 0, 1);
      ctx.restore();
    }

    // Scores flottants en relief 3D
    for (const f of this.floatingTexts) {
      const alpha = Math.min(1, (f.life / f.maxLife) * 1.8);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `900 ${Math.round(23 * f.scale)}px "Fredoka", "Arial Black", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#331204';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }
  }

  // VRAI MARTEAU FORAIN 3D PIXAR ANIMÉ — pivot sur la poignée (12%, 90%) en miroir droitier :
  // c'est la face crème/or du gros barillet (85%, 50%) qui écrase PILE le crâne de la tête !
  _renderMallet(ctx) {
    const mip = this._getMalletMip();
    if (!mip) return;

    const m = this.mallet;
    const size = Math.max(106, Math.min(162, this.boardRect.w * 0.29));
    const IMPACT_ANGLE = -0.52;
    let angle = 0.28 + m.sway;
    let scX = 1;
    let scY = 1;

    if (m.holding) {
      angle = IMPACT_ANGLE;
      scX = 1.07;
      scY = 0.92;
    } else if (m.swingTimer > 0) {
      const p = 1 - m.swingTimer / m.swingDur; // 0 -> 1
      if (p < 0.16) {
        const k = p / 0.16;
        angle = lerp(0.28, 0.44, k);
      } else if (p < 0.48) {
        const k = (p - 0.16) / 0.32;
        angle = lerp(0.44, IMPACT_ANGLE, k * k);
        if (k > 0.72) {
          scX = 1.12;
          scY = 0.88;
        }
      } else {
        const k = (p - 0.48) / 0.52;
        angle = lerp(IMPACT_ANGLE, 0.28, easeOutBack(k));
      }
    }

    const drawX = m.swingTimer > 0 || m.holding ? m.swingX : m.x;
    const drawY = m.swingTimer > 0 || m.holding ? m.swingY : m.y;

    ctx.save();
    // Ombre portée douce sous la zone d'impact
    ctx.fillStyle = 'rgba(18, 6, 2, 0.30)';
    ctx.beginPath();
    ctx.ellipse(drawX + size * 0.08, drawY + size * 0.14, size * 0.24, size * 0.08, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pivot exact sur la poignée (12%, 90%) -> à angle=-0.52 rad, la face crème/or (85%, 50%) tombe PILE sur (drawX, drawY) !
    ctx.translate(drawX + size * 0.83, drawY + size * 0.02);
    ctx.rotate(angle);
    ctx.scale(-scX, scY);
    ctx.drawImage(mip, -size * 0.12, -size * 0.90, size, size);
    ctx.restore();
  }

  _renderMissionBriefing(ctx) {
    const { x, y, w, h } = this.boardRect;
    const cx = x + w * 0.5;
    const cy = y + h * (0.62 * Y_SCALE);
    const cardW = Math.min(w * 0.86, 440);
    const cardH = Math.min(h * 0.30, 235);
    const left = cx - cardW / 2;
    const top = cy - cardH / 2;

    const fadeIn = Math.min(1, (2.0 - this.briefingTimer) * 6);
    const fadeOut = Math.min(1, this.briefingTimer * 4);
    const alpha = Math.min(fadeIn, fadeOut);

    ctx.save();
    ctx.globalAlpha = Math.max(0.05, alpha);

    // Voile doux sur le plateau
    ctx.fillStyle = 'rgba(16, 4, 2, 0.42)';
    ctx.fillRect(0, 0, this.width, this.height);

    // Plaque bois acajou & laiton sculptée en relief 3D
    const bg = ctx.createLinearGradient(left, top, left, top + cardH);
    bg.addColorStop(0, '#6e2c11');
    bg.addColorStop(0.5, '#3f1507');
    bg.addColorStop(1, '#260a03');
    ctx.fillStyle = bg;
    drawRoundedRect(ctx, left, top, cardW, cardH, 20);
    ctx.fill();

    // Cadre laiton ÉPAIS en relief (contour sombre + jonc doré dégradé + gorge intérieure) : zéro filet fin
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#2a0b02';
    ctx.stroke();
    const rim = ctx.createLinearGradient(left, top, left, top + cardH);
    rim.addColorStop(0, '#fff3a8');
    rim.addColorStop(0.3, '#f6c445');
    rim.addColorStop(0.62, '#b8650a');
    rim.addColorStop(0.85, '#ffd76a');
    rim.addColorStop(1, '#8a4306');
    ctx.lineWidth = 6.5;
    ctx.strokeStyle = rim;
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(46, 12, 3, 0.9)';
    drawRoundedRect(ctx, left + 6.5, top + 6.5, cardW - 13, cardH - 13, 15);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Titre mission
    const innerW = cardW - 34;
    const fitFont = (txt, size, minSize) => {
      let f = size;
      ctx.font = `900 ${f}px "Fredoka", "Arial Black", sans-serif`;
      while (f > minSize && ctx.measureText(txt).width > innerW) {
        f -= 0.5;
        ctx.font = `900 ${f}px "Fredoka", "Arial Black", sans-serif`;
      }
      return f;
    };
    const headTxt = `${t('level')} ${this.levelConfig.level} • ${t('missionTitle')}`;
    fitFont(headTxt, Math.max(13, Math.round(cardW * 0.052)), 9);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#260902';
    ctx.strokeText(headTxt, cx, top + cardH * 0.17);
    ctx.fillStyle = '#ffe45e';
    ctx.fillText(headTxt, cx, top + cardH * 0.17);

    // Icônes des cibles en grand
    const items = [];
    if (this.boss) {
      items.push({ spriteKey: this.boss.head.spriteKey || 'head_boss_clown', label: `×${this.boss.maxHp}`, isNoBomb: false });
    }
    for (const mt of this.mission.targets) {
      items.push({ spriteKey: mt.spriteKey, label: `×${mt.count}`, isNoBomb: false });
    }
    if (this.mission.noBomb) {
      items.push({ spriteKey: 'head_bombe', label: t('noBombLabel'), isNoBomb: true });
    }

    const slotW = (cardW - 28) / Math.max(1, items.length);
    const icoY = top + cardH * 0.49;
    const icoSize = Math.min(cardH * 0.34, slotW * 0.68);
    items.forEach((it, idx) => {
      const ix = left + 14 + slotW * (idx + 0.5);
      const sp = getPixarSpriteMip(it.spriteKey, 160);
      const iw = sp?.naturalWidth || sp?.width || 0;
      const ih = sp?.naturalHeight || sp?.height || 0;
      if (sp && iw > 0 && ih > 0) {
        const asp = iw / ih;
        const dh = icoSize;
        const dw = dh * asp;
        ctx.drawImage(sp, ix - dw / 2, icoY - dh / 2, dw, dh);
      }
      if (it.isNoBomb) {
        const rr = icoSize * 0.42;
        ctx.strokeStyle = '#ff2a40';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(ix, icoY, rr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ix - rr * 0.68, icoY - rr * 0.68);
        ctx.lineTo(ix + rr * 0.68, icoY + rr * 0.68);
        ctx.stroke();
      }
      let fVal = Math.max(12, Math.round(cardW * 0.044));
      ctx.font = `900 ${fVal}px "Fredoka", "Arial Black", sans-serif`;
      while (fVal > 8 && ctx.measureText(it.label).width > slotW - 6) {
        fVal -= 0.5;
        ctx.font = `900 ${fVal}px "Fredoka", "Arial Black", sans-serif`;
      }
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#240802';
      ctx.strokeText(it.label, ix, icoY + icoSize * 0.66);
      ctx.fillStyle = it.isNoBomb ? '#ff758f' : '#fff6cc';
      ctx.fillText(it.label, ix, icoY + icoSize * 0.66);
    });

    // Chrono strict + invitation
    const footTxt = `${t('time')} : ${this.levelConfig.durationSec}s  •  ${t('tapToStart')}`;
    fitFont(footTxt, Math.max(11, Math.round(cardW * 0.038)), 8);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#240802';
    ctx.strokeText(footTxt, cx, top + cardH * 0.87);
    ctx.fillStyle = '#7dff9b';
    ctx.fillText(footTxt, cx, top + cardH * 0.87);

    ctx.restore();
  }

  _renderBanner(ctx) {
    const cx = this.boardRect.x + this.boardRect.w / 2;
    const cy = this.boardRect.y + this.boardRect.h * (0.435 * Y_SCALE);
    const alpha = Math.min(1, this.bannerTimer * 1.6);
    ctx.save();
    ctx.globalAlpha = alpha;
    // Le bandeau ne dépasse jamais du stand : la police rétrécit pour les langues longues (DE, RU...)
    const maxBannerW = Math.min(this.width - 16, this.boardRect.w * 0.96);
    let fb = 20;
    ctx.font = `900 ${fb}px "Fredoka", "Arial Black", sans-serif`;
    while (fb > 11 && ctx.measureText(this.bannerText).width + 42 > maxBannerW) {
      fb -= 0.5;
      ctx.font = `900 ${fb}px "Fredoka", "Arial Black", sans-serif`;
    }
    const tw = Math.min(maxBannerW, Math.max(175, ctx.measureText(this.bannerText).width + 42));
    const g = ctx.createLinearGradient(cx - tw / 2, cy - 18, cx - tw / 2, cy + 18);
    g.addColorStop(0, '#ff4d6d');
    g.addColorStop(1, '#9d0208');
    ctx.fillStyle = g;
    drawRoundedRect(ctx, cx - tw / 2, cy - 20, tw, 40, 14);
    ctx.fill();
    // Cadre épais en relief : contour sombre + jonc doré dégradé
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#36080d';
    ctx.stroke();
    const bRim = ctx.createLinearGradient(0, cy - 20, 0, cy + 20);
    bRim.addColorStop(0, '#fff3a8');
    bRim.addColorStop(0.45, '#f6c445');
    bRim.addColorStop(1, '#a5560a');
    ctx.lineWidth = 5;
    ctx.strokeStyle = bRim;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#36080d';
    ctx.strokeText(this.bannerText, cx, cy + 1);
    ctx.fillStyle = '#fff9d6';
    ctx.fillText(this.bannerText, cx, cy + 1);
    ctx.restore();
  }
}
