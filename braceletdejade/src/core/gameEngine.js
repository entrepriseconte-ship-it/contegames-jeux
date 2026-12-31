// Le Bracelet de Jade — Moteur 2.5D Vivant 60 FPS (Bracelet enfilé DIRECTEMENT autour d'un TRÈS LONG Serpent Maya)
// - Le bracelet entoure le corps du serpent (demi-anneau arrière DERRIÈRE le serpent, demi-anneau avant or/jade DEVANT le serpent)
// - Contrôle libre 2D (gauche/droite/haut/bas) au doigt (mobile), à la souris (PC) et aux 4 flèches / ZQSD (PC)
// - Caméra fluide verticale pour suivre les très longs serpents multi-lacets + mini-jauge de progression A -> B
// - Si le bord intérieur du bracelet touche les écailles du serpent (ou une arche fermée) -> sursaut rigolo + -1 feuille + retour checkpoint

import { getImageSync, preloadImages } from './assetLoader.js';
import { getWorldForLevel } from '../data/worlds5.js';
import { getBraceletById } from '../data/bracelets.js';
import { getState } from './saveStore.js';
import { audioManager } from '../audio/audioManager.js';
import {
  buildLevelRuntime,
  evalDynamicSnakeAt,
  evaluateBraceletContact,
  evaluateSnakeState,
} from '../levels/levelGeometry.js';

export class JadeGameEngine {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    // Toile opaque (le décor peint couvre tout l'écran) : le navigateur n'a plus à la mélanger avec la page
    this.ctx = canvas.getContext('2d', { alpha: false }) || canvas.getContext('2d');
    this.callbacks = callbacks;

    this.mode = 'title'; // 'title' | 'map' | 'play'
    this.runtime = null;
    this.world = getWorldForLevel(1);
    this.bgSrc = 'assets/bg/bg_title_hero.webp';

    // État libre 2D du bracelet autour du serpent
    this.braceletU = 0;
    this.braceletX = 0.5;
    this.braceletY = 0.8;
    this.braceletAngle = 0;
    this.dangerRatio = 0;
    this.checkpointU = 0;
    this.reachedCheckpoints = new Set();
    this.leaves = 3;
    this.hitsTaken = 0;
    this.elapsedSec = 0;
    this.time = 0;
    this.paused = false;
    this.finished = false;
    this.graceTimer = 0;
    this.snakeShockTimer = 0;
    this.returnAnim = null;

    // Caméra verticale fluide pour les très longs serpents
    this.cameraY = 0;
    this.maxCameraY = 0;
    this.baseOffsetY = 0;
    this._sceneCanvas = null;
    this._sceneCtx = null;

    // Entrées libres 2D (doigt, souris, 4 flèches / ZQSD)
    this.dragging = false;
    this.activePointerId = null;
    this.grabOffsetX = 0;
    this.grabOffsetY = 0;
    this.keys = new Set();

    // Géométrie projetée écran
    this.width = 1280;
    this.height = 720;
    this.dpr = 1;
    this.dprCap = 3; // pleine définition réelle (iPhone 3×), abaissée seulement si l'appareil peine
    this._perfAcc = 0;
    this._perfN = 0;
    this.playBox = { x: 0, y: 0, w: 500, h: 500, size: 500 };

    this.ambientParticles = this._createAmbientParticles(46);
    this.fxParticles = [];
    this.butterflies = [
      { bx: 0.14, by: 0.28, phase: 0.0, speed: 0.85, rx: 0.04, ry: 0.025, scale: 0.068 },
      { bx: 0.86, by: 0.56, phase: 2.3, speed: 0.95, rx: 0.035, ry: 0.03, scale: 0.060 },
    ];

    this._bindEvents();
    this.resize();
    this._lastTs = performance.now();
    this._raf = requestAnimationFrame((ts) => this._loop(ts));
  }

  _createAmbientParticles(count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.5 + Math.random() * 3.4,
        vx: (Math.random() - 0.5) * 0.018,
        vy: -0.008 - Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.55,
      });
    }
    return arr;
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.button === 2) return;
      audioManager.unlockFromGesture();
      if (this.mode !== 'play' || this.paused || this.finished) return;
      // Pendant le retour au point de contrôle après un contact, pas de reprise (sinon on annulerait le retour)
      if (this.returnAnim) return;
      const pt = this._clientToWorld(e.clientX, e.clientY);
      const dist = Math.hypot(pt.x - this.braceletX, pt.y - this.braceletY);

      // Saisie confortable : on peut poser le doigt sur le bracelet OU n'importe où sur l'écran de jeu (glisser relatif,
      // le doigt ne cache jamais l'anneau, pratique en téléphone debout comme couché). dist garde la petite étincelle.
      if (dist < 0.28 || this.mode === 'play') {
        this.dragging = true;
        this.activePointerId = e.pointerId;
        this.returnAnim = null;
        this.grabOffsetX = this.braceletX - pt.x;
        this.grabOffsetY = this.braceletY - pt.y;
        try { this.canvas.setPointerCapture(e.pointerId); } catch {}
        this._spawnSparkles(this.braceletX, this.braceletY, 6);
        audioManager.playGlideTick(0.6);
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.dragging || (this.activePointerId !== null && e.pointerId !== this.activePointerId)) return;
      if (this.mode !== 'play' || this.paused || this.finished) return;
      // Tous les points réellement parcourus par le doigt depuis la dernière image (le navigateur les regroupe quand
      // l'appareil ralentit) : le bracelet suit le vrai trajet du doigt au lieu de couper les virages en ligne droite.
      const evs = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : null;
      const list = evs && evs.length ? evs : [e];
      for (const ce of list) this._dragTo(ce.clientX, ce.clientY);
    });
    this._dragTo = (clientX, clientY) => {
      const pt = this._clientToWorld(clientX, clientY);
      const targetX = pt.x + this.grabOffsetX;
      const targetY = pt.y + this.grabOffsetY;

      // Déplacement libre 2D fluide (limité en vitesse max par frame pour empêcher tout saut à travers les courbes)
      const dx = targetX - this.braceletX;
      const dy = targetY - this.braceletY;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.0005) {
        const maxStep = 0.055;
        const scale = dist > maxStep ? maxStep / dist : 1;
        this.braceletX += dx * scale;
        this.braceletY += dy * scale;
        if (dist > 0.004) {
          audioManager.playGlideTick(Math.min(1, dist * 16));
          if (Math.random() < 0.35) this._spawnSparkles(this.braceletX, this.braceletY, 1);
        }
      }
    };

    const stopDrag = (e) => {
      if (this.activePointerId !== null && e.pointerId !== this.activePointerId) return;
      this.dragging = false;
      this.activePointerId = null;
    };
    this.canvas.addEventListener('pointerup', stopDrag);
    this.canvas.addEventListener('pointercancel', stopDrag);

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        if (this.mode === 'play') e.preventDefault();
      }
      audioManager.unlockFromGesture();
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
  }

  resize() {
    const wasPortrait = this.height > this.width;
    this.dpr = Math.min(window.devicePixelRatio || 1, this.dprCap);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);

    const isPortrait = this.height > this.width;
    if (wasPortrait !== isPortrait) {
      this.dragging = false;
      this.activePointerId = null;
    }
    const isShortLandscape = !isPortrait && this.height < 520;
    const topBarEl = typeof document !== 'undefined' ? document.querySelector('.play-hud-top') : null;
    const leavesEl = typeof document !== 'undefined' ? document.getElementById('hud-leaves') : null;
    const bottomEl = typeof document !== 'undefined' ? document.querySelector('.hud-bottom-plaque') : null;
    const topBarRect = topBarEl ? topBarEl.getBoundingClientRect() : null;
    const leavesRect = leavesEl ? leavesEl.getBoundingClientRect() : null;
    const bottomRect = bottomEl ? bottomEl.getBoundingClientRect() : null;

    const measuredBottomOfHud = Math.max(
      leavesRect && leavesRect.bottom > 30 ? leavesRect.bottom : 0,
      topBarRect && topBarRect.bottom > 30 ? topBarRect.bottom : 0
    );
    const measuredTop = measuredBottomOfHud > 30 ? measuredBottomOfHud + (isShortLandscape ? 8 : 18) : 0;
    const measuredBot = bottomRect && bottomRect.top > 80 ? (this.height - bottomRect.top) + (isShortLandscape ? 8 : 14) : 0;

    const topSafe = isShortLandscape
      ? Math.max(measuredTop, Math.max(62, this.height * 0.17))
      : Math.max(measuredTop, isPortrait ? Math.max(190, this.height * 0.23) : Math.max(176, this.height * 0.25));
    const botSafe = isShortLandscape
      ? Math.max(measuredBot, Math.max(44, this.height * 0.12))
      : Math.max(measuredBot, isPortrait ? Math.max(88, this.height * 0.11) : Math.max(76, this.height * 0.11));
    const sidePad = isPortrait
      ? Math.max(14, this.width * 0.035)
      : (isShortLandscape ? Math.max(58, this.width * 0.09) : Math.max(80, this.width * 0.11));

    const availW = Math.max(220, this.width - sidePad * 2);
    const availH = Math.max(isShortLandscape ? 160 : 240, this.height - topSafe - botSafe);

    // Unité de projection isotrope adaptée Mobile Portrait, Mobile Paysage (844x390) + PC 16:9 :
    // Sur PC 16:9, les niveaux courts/moyens rentrent 100 % visibles d'un bloc (tête + B + queue + A) !
    // Sur mobile couché ou serpents géants : zoom confortable pour jouer au doigt + caméra verticale fluide avec fondu doux.
    const minY = this.runtime ? this.runtime.minY : 0.14;
    const maxY = this.runtime ? this.runtime.maxY : 1.24;
    const padTop = 0.14;
    const padBot = 0.15;
    const neededWorldH = (maxY - minY) + padTop + padBot;

    let unit;
    if (isPortrait) {
      unit = Math.min(availW, availH);
    } else if (isShortLandscape) {
      // Sur smartphone couché (ex. 844x390), privilégier une taille de bracelet confortable au doigt avec caméra fluide
      unit = Math.min(availW * 0.65, Math.max(262, availH * 0.96));
    } else {
      const fitAllUnit = availH / neededWorldH;
      if (fitAllUnit >= 216) {
        // Tout le serpent rentre confortablement d'un seul bloc sur PC 16:9 !
        unit = Math.min(availW * 0.85, fitAllUnit);
      } else {
        // Serpent géant : zoom confortable pour la précision + caméra verticale fluide avec fondu doux
        unit = Math.min(availW * 0.85, Math.max(268, availH * 0.66));
      }
    }

    const boxW = isPortrait ? unit : Math.min(availW, unit * 1.25);
    const boxH = availH;

    this.playBox = {
      x: (this.width - boxW) * 0.5,
      y: topSafe,
      w: boxW,
      h: boxH,
      unit,
      size: unit,
    };

    if (this.runtime) {
      const visibleWorldH = this.playBox.h / this.playBox.unit;
      if (neededWorldH <= visibleWorldH + 0.02) {
        // Le serpent entier tient à l'écran : centrage vertical propre, 0 scroll, 0 découpe !
        this.maxCameraY = 0;
        this.cameraY = 0;
        const contentPxH = (maxY - minY) * unit;
        const freeTop = Math.max(padTop * unit, (this.playBox.h - contentPxH) * 0.5);
        this.baseOffsetY = freeTop - minY * unit;
      } else {
        this.baseOffsetY = 0;
        const worldHeight = Math.max(1.0, maxY + 0.18);
        this.maxCameraY = Math.max(0, worldHeight - visibleWorldH);
        if (wasPortrait !== isPortrait && this.mode === 'play') {
          this.cameraY = Math.max(0, Math.min(this.maxCameraY, this.braceletY - visibleWorldH * 0.52));
        } else {
          this.cameraY = Math.max(0, Math.min(this.maxCameraY, this.cameraY));
        }
      }
    } else {
      this.baseOffsetY = 0;
    }

    if (this._sceneCanvas) {
      this._sceneCanvas.width = this.canvas.width;
      this._sceneCanvas.height = this.canvas.height;
    }
  }

  _worldToScreen(wx, wy) {
    // Centre horizontalement l'espace [0..1] dans playBox.w et applique le centrage / scroll caméraY vertical
    const xPad = (this.playBox.w - this.playBox.unit) * 0.5;
    return {
      x: this.playBox.x + xPad + wx * this.playBox.unit,
      y: this.playBox.y + this.baseOffsetY + (wy - this.cameraY) * this.playBox.unit,
    };
  }

  _clientToWorld(cx, cy) {
    const rect = this.canvas.getBoundingClientRect();
    const sx = cx - rect.left;
    const sy = cy - rect.top;
    const xPad = (this.playBox.w - this.playBox.unit) * 0.5;
    return {
      x: (sx - this.playBox.x - xPad) / this.playBox.unit,
      y: (sy - this.playBox.y - this.baseOffsetY) / this.playBox.unit + this.cameraY,
    };
  }

  setMode(mode, bgSrc = null) {
    this.mode = mode;
    if (bgSrc) {
      this.bgSrc = bgSrc;
      preloadImages([bgSrc]);
    }
    this.dragging = false;
    this.activePointerId = null;
  }

  startLevel(level) {
    this.mode = 'play';
    this.world = getWorldForLevel(level.world ? (level.world - 1) * 20 + 1 : level.id);
    this.runtime = buildLevelRuntime(level);
    this.bgSrc = level.bg || this.world.bgs[0];
    preloadImages([this.bgSrc]);

    const initSnake = evaluateSnakeState(this.runtime, this.time);
    const startPt = evalDynamicSnakeAt(initSnake.points, 0);

    this.braceletU = 0;
    this.braceletX = startPt.x;
    this.braceletY = startPt.y;
    this.braceletAngle = Math.atan2(startPt.ty, startPt.tx);
    this.dangerRatio = 0;
    this.checkpointU = 0;
    this.reachedCheckpoints = new Set();
    this.leaves = 3;
    this.hitsTaken = 0;
    this.elapsedSec = 0;
    this.paused = false;
    this.finished = false;
    this.graceTimer = 0.85;
    this.snakeShockTimer = 0;
    this.returnAnim = null;
    this.fxParticles = [];
    this.dragging = false;

    this.resize();
    // Place immédiatement la caméra sur le point de départ A
    const visibleWorldH = this.playBox.h / this.playBox.unit;
    this.cameraY = Math.max(0, Math.min(this.maxCameraY, this.braceletY - visibleWorldH * 0.58));
    this._emitHud();
  }

  resumeAfterRewardedLeaf() {
    if (!this.runtime) return;
    this.leaves = 1;
    this.finished = false;
    this.paused = false;
    const st = this._snakeState();
    const pt = evalDynamicSnakeAt(st.points, this.checkpointU);
    this.braceletU = this.checkpointU;
    this.braceletX = pt.x;
    this.braceletY = pt.y;
    this.dangerRatio = 0;
    this.graceTimer = 1.65;
    this.snakeShockTimer = 0;
    this.returnAnim = null;
    this._spawnSparkles(pt.x, pt.y, 18);
    this._emitHud();
  }

  // État vivant du serpent à l'instant présent, calculé une seule fois (moteur, dessin et robot QA le partagent)
  _snakeState() {
    if (this._ssCache && this._ssTime === this.time && this._ssRuntime === this.runtime) return this._ssCache;
    this._ssCache = evaluateSnakeState(this.runtime, this.time);
    this._ssTime = this.time;
    this._ssRuntime = this.runtime;
    return this._ssCache;
  }

  setPaused(flag) {
    this.paused = Boolean(flag);
    if (this.paused) this.dragging = false;
  }

  _emitHud() {
    if (this.callbacks.onHudUpdate) {
      this.callbacks.onHudUpdate({
        leaves: this.leaves,
        progress: this.braceletU,
        elapsedSec: this.elapsedSec,
      });
    }
  }

  _spawnSparkles(wx, wy, count = 12, color = null) {
    const br = getBraceletById(getState().equippedBracelet);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.04 + Math.random() * 0.14;
      this.fxParticles.push({
        x: wx,
        y: wy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.03,
        life: 0.45 + Math.random() * 0.45,
        maxLife: 0.9,
        size: 3 + Math.random() * 4.5,
        color: color || (Math.random() < 0.5 ? br.sparkle : '#ffe680'),
      });
    }
  }

  getDebugState() {
    return {
      mode: this.mode,
      levelId: this.runtime?.level.id || null,
      braceletU: this.braceletU,
      braceletX: this.braceletX,
      braceletY: this.braceletY,
      dangerRatio: this.dangerRatio,
      checkpointU: this.checkpointU,
      leaves: this.leaves,
      hitsTaken: this.hitsTaken,
      elapsedSec: this.elapsedSec,
      finished: this.finished,
      paused: this.paused,
      snakeShockTimer: this.snakeShockTimer,
      graceTimer: this.graceTimer,
      snakeLength: this.runtime?.snakeBase?.totalLength || 0,
      cameraY: this.cameraY,
      maxCameraY: this.maxCameraY,
    };
  }

  // Lecture seule des coordonnées écran (pour robot QA joueur au doigt — aucune triche)
  getScreenGuideAtU(u) {
    if (!this.runtime) return null;
    const st = this._snakeState();
    const pt = evalDynamicSnakeAt(st.points, u);
    const s = this._worldToScreen(pt.x, pt.y);
    return {
      x: s.x,
      y: s.y,
      nx: pt.nx,
      ny: pt.ny,
      radiusPx: pt.radius * this.playBox.unit,
      innerRadiusPx: (this.runtime.level.braceletInnerRadius || 0.056) * this.playBox.unit,
      warn: pt.warn,
      u: pt.u,
    };
  }

  getBraceletScreenPos() {
    return this._worldToScreen(this.braceletX, this.braceletY);
  }

  // Utile pour tests QA : déplace le bracelet exactement sur l'axe du serpent à u donné
  placeBraceletAtU(u) {
    if (!this.runtime) return;
    const st = this._snakeState();
    const pt = evalDynamicSnakeAt(st.points, u);
    this.braceletU = u;
    this.braceletX = pt.x;
    this.braceletY = pt.y;
    this.braceletAngle = Math.atan2(pt.ty, pt.tx);
  }

  _loop(ts) {
    // Temps RÉEL (chrono 1:1 même si l'appareil saccade) : on prend le vrai écart (max 0,25 s)
    // et on le rejoue par petits pas de 1/60 s max pour que le bracelet ne traverse jamais une courbe.
    const rawMs = ts - this._lastTs;
    // Résolution adaptative : si la partie tourne sous ~55 images/s, on baisse vite d'un demi-cran la densité pour verrouiller 60 i/s
    if (this.mode === 'play' && !this.paused && rawMs > 0 && rawMs < 1000) {
      this._perfAcc += Math.min(rawMs, 100);
      this._perfN++;
      if (this._perfN >= 36 || (this._perfN >= 16 && this._perfAcc / this._perfN > 28)) {
        const avg = this._perfAcc / this._perfN;
        this._perfAcc = 0;
        this._perfN = 0;
        if (avg > 18.0 && this.dpr > 1.5) {
          this.dprCap = Math.max(1.5, Math.round((this.dpr - 0.5) * 2) / 2);
          this.resize();
        }
      }
    }
    const dt = Math.min(0.25, Math.max(0, rawMs / 1000));
    this._lastTs = ts;
    const steps = Math.min(15, Math.max(1, Math.ceil(dt * 60 - 0.05)));
    const h = dt / steps;
    if (h > 0) for (let i = 0; i < steps; i++) this._update(h);
    this._render();
    this._raf = requestAnimationFrame((t) => this._loop(t));
  }

  _update(dt) {
    this.time += dt;
    this._updateAmbientParticles(dt);

    if (this.mode !== 'play' || !this.runtime || this.paused) return;

    if (this.snakeShockTimer > 0) this.snakeShockTimer = Math.max(0, this.snakeShockTimer - dt);
    if (this.graceTimer > 0) this.graceTimer = Math.max(0, this.graceTimer - dt);

    for (let i = this.fxParticles.length - 1; i >= 0; i--) {
      const p = this.fxParticles[i];
      p.life -= dt;
      if (p.life <= 0) this.fxParticles.splice(i, 1);
      else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.08 * dt;
      }
    }

    if (this.finished) return;
    this.elapsedSec += dt;

    // Retour doux au dernier checkpoint après un contact
    if (this.returnAnim) {
      this.returnAnim.t += dt;
      const frac = Math.min(1, this.returnAnim.t / this.returnAnim.dur);
      const ease = 1 - (1 - frac) ** 3;
      const st = this._snakeState();
      const curU = this.returnAnim.fromU + (this.returnAnim.toU - this.returnAnim.fromU) * ease;
      const pt = evalDynamicSnakeAt(st.points, curU);
      this.braceletU = curU;
      this.braceletX = pt.x;
      this.braceletY = pt.y;
      this.braceletAngle = Math.atan2(pt.ty, pt.tx);
      this.dangerRatio = 0;
      if (frac >= 1) this.returnAnim = null;
      this._updateCamera(dt);
      this._emitHud();
      return;
    }

    // Contrôles Clavier PC LIBRES 4 DIRECTIONS (Gauche / Droite / Haut / Bas : Flèches & ZQSD / WASD, Espace = frein)
    const braking = this.keys.has('Space');
    if (!braking) {
      let vx = 0;
      let vy = 0;
      if (this.keys.has('ArrowLeft') || this.keys.has('KeyA') || this.keys.has('KeyQ')) vx -= 1;
      if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) vx += 1;
      if (this.keys.has('ArrowUp') || this.keys.has('KeyW') || this.keys.has('KeyZ')) vy -= 1;
      if (this.keys.has('ArrowDown') || this.keys.has('KeyS')) vy += 1;
      if (vx !== 0 || vy !== 0) {
        const len = Math.hypot(vx, vy);
        const speed = 0.25; // vitesse précise et confortable sur les virages du serpent
        this.braceletX += (vx / len) * speed * dt;
        this.braceletY += (vy / len) * speed * dt;
        audioManager.playGlideTick(0.5);
        if (Math.random() < 0.28) this._spawnSparkles(this.braceletX, this.braceletY, 1);
      }
    }

    // Évaluation de la position 2D du bracelet autour du serpent & contact éventuel
    const contact = evaluateBraceletContact(this.runtime, this.braceletX, this.braceletY, this.braceletU, this.time, this._snakeState());
    this.braceletU = contact.proj.u;
    this.dangerRatio = contact.dangerRatio;

    // L'anneau s'oriente naturellement perpendiculairement à la courbe locale du serpent
    const targetAng = Math.atan2(contact.proj.snakePt.ty, contact.proj.snakePt.tx);
    let angDiff = targetAng - this.braceletAngle;
    while (angDiff > Math.PI) angDiff -= Math.PI * 2;
    while (angDiff < -Math.PI) angDiff += Math.PI * 2;
    this.braceletAngle += angDiff * Math.min(1, dt * 18);

    // Empêche le bracelet de sortir complètement du serpent si on tire trop loin (glisse en butée à la peau -> contact!)
    const maxPhysOffset = (this.runtime.level.braceletInnerRadius || 0.056) - contact.proj.snakePt.radius + 0.008;
    if (contact.proj.absOffset > maxPhysOffset && maxPhysOffset > 0) {
      const sgn = Math.sign(contact.proj.lateralOffset) || 1;
      this.braceletX = contact.proj.snakePt.x + contact.proj.snakePt.nx * sgn * maxPhysOffset;
      this.braceletY = contact.proj.snakePt.y + contact.proj.snakePt.ny * sgn * maxPhysOffset;
    }

    // Caméra verticale fluide sur les très longs serpents
    this._updateCamera(dt);

    // Validation des checkpoints Jade le long du serpent
    const cps = this.runtime.level.checkpoints || [];
    for (let i = 0; i < cps.length; i++) {
      const cpU = cps[i];
      if (!this.reachedCheckpoints.has(i) && this.braceletU >= cpU) {
        this.reachedCheckpoints.add(i);
        this.checkpointU = Math.max(this.checkpointU, cpU);
        const pt = evalDynamicSnakeAt(contact.snakeState.points, cpU);
        this._spawnSparkles(pt.x, pt.y, 20, '#5bffb3');
        audioManager.playCheckpoint();
      }
    }

    // Victoire dès l'arrivée au point B près de la tête du serpent (u >= 0.975)
    if (this.braceletU >= 0.975) {
      this.braceletU = 1;
      this.finished = true;
      this.dragging = false;
      const headPt = evalDynamicSnakeAt(contact.snakeState.points, 1);
      this._spawnSparkles(headPt.x, headPt.y, 34, '#ffe66b');
      audioManager.playVictory();
      const stars = this.leaves >= 3 ? 3 : this.leaves === 2 ? 2 : 1;
      this._emitHud();
      if (this.callbacks.onVictory) {
        this.callbacks.onVictory({
          level: this.runtime.level,
          stars,
          leavesLeft: this.leaves,
          elapsedSec: this.elapsedSec,
        });
      }
      return;
    }

    // Contact réel avec la peau du serpent ou une arche de pierre
    if (this.graceTimer <= 0 && contact.hit) {
      this._handleSnakeContact(contact);
    }

    this._emitHud();
  }

  _updateCamera(dt) {
    if (this.maxCameraY <= 0.005) {
      this.cameraY = 0;
      return;
    }
    const visibleWorldH = this.playBox.h / this.playBox.unit;
    const desired = Math.max(0, Math.min(this.maxCameraY, this.braceletY - visibleWorldH * 0.52));
    const before = this.cameraY;
    this.cameraY += (desired - this.cameraY) * Math.min(1, dt * 6.5);
    // Doigt posé pendant que la caméra glisse : le défilement ne doit PAS emporter le bracelet
    // (sinon, doigt immobile, caméra et bracelet se poursuivaient sans fin jusqu'à toucher le serpent).
    if (this.dragging) this.grabOffsetY -= this.cameraY - before;
  }

  _handleSnakeContact(col) {
    this.dragging = false;
    this.activePointerId = null;
    this.leaves = Math.max(0, this.leaves - 1);
    this.hitsTaken++;
    this.snakeShockTimer = 1.15;
    this.graceTimer = 1.45;
    audioManager.playSnakeStartle();
    if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
      try { navigator.vibrate([45, 30, 35]); } catch {}
    }

    this._spawnSparkles(this.braceletX, this.braceletY, 22, '#ff8e53');

    if (this.callbacks.onLeafLost) {
      this.callbacks.onLeafLost(this.leaves, col?.hitSource || 'snake');
    }

    if (this.leaves <= 0) {
      this.finished = true;
      audioManager.playDefeat();
      if (this.callbacks.onDefeat) {
        this.callbacks.onDefeat({
          level: this.runtime.level,
          elapsedSec: this.elapsedSec,
          hasCheckpoint: this.checkpointU > 0,
        });
      }
    } else {
      this.returnAnim = {
        fromU: this.braceletU,
        toU: this.checkpointU,
        t: 0,
        dur: 0.52,
      };
    }
  }

  _updateAmbientParticles(dt) {
    for (const p of this.ambientParticles) {
      p.phase += dt * 1.8;
      p.x += (p.vx + Math.sin(p.phase) * 0.008) * dt;
      p.y += p.vy * dt;
      if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;
    }
  }

  _render() {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    this._drawCoverBackground(ctx);
    this._drawLivingAtmosphere(ctx);

    if (this.mode === 'title') {
      this._drawTitleLivingDetails(ctx);
    } else if (this.mode === 'play' && this.runtime) {
      this._drawGameplayScene(ctx);
    }

    ctx.restore();
  }

  _drawCoverBackground(ctx) {
    const img = getImageSync(this.bgSrc);
    if (!img) {
      const grad = ctx.createLinearGradient(0, 0, 0, this.height);
      grad.addColorStop(0, '#1e7559');
      grad.addColorStop(1, '#0b382c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);
      return;
    }
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.max(this.width / iw, this.height / ih) * 1.04;
    const dw = Math.ceil(iw * scale);
    const dh = Math.ceil(ih * scale);
    const cacheKey = `${this.bgSrc}|${dw}|${dh}`;
    if (!this._bgCache || this._bgCacheKey !== cacheKey) {
      if (!this._bgCache) this._bgCache = document.createElement('canvas');
      this._bgCache.width = dw;
      this._bgCache.height = dh;
      this._bgCache.getContext('2d').drawImage(img, 0, 0, dw, dh);
      this._bgCacheKey = cacheKey;
    }
    const dx = Math.round((this.width - dw) * 0.5);
    // Parallaxe verticale très douce quand la caméra suit un très long serpent
    const camFrac = this.maxCameraY > 0 ? this.cameraY / this.maxCameraY : 0.5;
    const extraH = dh - this.height;
    const dy = Math.round(-extraH * Math.max(0, Math.min(1, camFrac)));
    ctx.drawImage(this._bgCache, dx, dy);
  }

  _drawLivingAtmosphere(ctx) {
    const w = this.width;
    const h = this.height;
    const amb = this.world?.ambient || {};

    // 1 + 2. Brume chaude + rayons de soleil : peints en demi-résolution en cache rafraîchi 8×/s (même rendu doux, ~12× moins coûteux !)
    const atmoKey = `${w}|${h}|${this.mode}|${amb.sunColor || ''}`;
    if (!this._atmo) this._atmo = document.createElement('canvas');
    if (this._atmoKey !== atmoKey || !(this.time - this._atmoT < 1 / 8) || this.time < this._atmoT) {
      const cw = Math.max(1, Math.round(w * 0.5)), ch = Math.max(1, Math.round(h * 0.5));
      if (this._atmo.width !== cw || this._atmo.height !== ch) { this._atmo.width = cw; this._atmo.height = ch; }
      const a = this._atmo.getContext('2d');
      a.setTransform(1, 0, 0, 1, 0, 0);
      a.clearRect(0, 0, cw, ch);
      a.setTransform(0.5, 0, 0, 0.5, 0, 0);
      a.save();
    // 1. Brume atmosphérique lumineuse réaliste (profondeur de champ chaude, JAMAIS grise ni terne !)
    const mistGrad = a.createLinearGradient(0, 0, 0, h);
    mistGrad.addColorStop(0, 'rgba(255, 240, 178, 0.14)');
    mistGrad.addColorStop(0.45, 'rgba(130, 235, 198, 0.06)');
    mistGrad.addColorStop(0.82, 'rgba(180, 250, 225, 0.11)');
    mistGrad.addColorStop(1, 'rgba(10, 52, 38, 0.16)');
    a.fillStyle = mistGrad;
    a.fillRect(0, 0, w, h);

    // 2. Vrais rayons de soleil filtrés en diagonale cohérente (source-over lumineux ultra-rapide 60 FPS !)
    for (let i = 0; i < 4; i++) {
      const sway = Math.sin(this.time * 0.28 + i * 1.9) * 38;
      const x0 = w * (0.08 + i * 0.24) + sway;
      const rayW = w * (0.09 + (i % 2) * 0.04);
      const rayGrad = a.createLinearGradient(x0, 0, x0 + w * 0.26, h * 0.88);
      rayGrad.addColorStop(0, amb.sunColor || 'rgba(255, 244, 178, 0.20)');
      rayGrad.addColorStop(0.55, 'rgba(255, 234, 152, 0.08)');
      rayGrad.addColorStop(1, 'rgba(255, 238, 160, 0)');
      a.fillStyle = rayGrad;
      a.beginPath();
      a.moveTo(x0, 0);
      a.lineTo(x0 + rayW, 0);
      a.lineTo(x0 + rayW + w * 0.30, h);
      a.lineTo(x0 + w * 0.18, h);
      a.closePath();
      a.fill();
    }

      a.restore();
      this._atmoKey = atmoKey;
      this._atmoT = this.time;
    }
    ctx.save();
    ctx.drawImage(this._atmo, 0, 0, w, h);

    // 3. Reflets scintillants réalistes sur l'eau turquoise
    if (amb.waterShimmer || this.mode === 'title') {
      for (let i = 0; i < 16; i++) {
        const sx = ((i * 0.071 + Math.sin(this.time * 0.38 + i) * 0.02) % 1) * w;
        const sy = h * (0.75 + (i % 4) * 0.052);
        const tw = 0.25 + 0.75 * Math.max(0, Math.sin(this.time * 3.1 + i * 1.7));
        ctx.fillStyle = `rgba(225, 255, 255, ${0.46 * tw})`;
        ctx.beginPath();
        ctx.ellipse(sx, sy, 15 * tw, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Torches / braseros vacillants avec vrais halos chauds réalistes
    const torches = this.mode === 'title'
      ? [{ x: 0.12, y: 0.56 }, { x: 0.22, y: 0.68 }, { x: 0.37, y: 0.57 }, { x: 0.44, y: 0.65 }]
      : (amb.torches || []);
    for (let i = 0; i < torches.length; i++) {
      const tr = torches[i];
      const tx = tr.x * w;
      const ty = tr.y * h;
      const flick = 0.88 + 0.16 * Math.sin(this.time * 11 + i * 2.7) + 0.08 * Math.cos(this.time * 17 + i);
      const r = Math.min(w, h) * 0.12 * flick;
      if (!this._haloSprite) {
        const hs = document.createElement('canvas');
        hs.width = hs.height = 256;
        const hc = hs.getContext('2d');
        const halo = hc.createRadialGradient(128, 128, 2, 128, 128, 128);
        halo.addColorStop(0, 'rgba(255, 238, 150, 0.62)');
        halo.addColorStop(0.42, 'rgba(255, 165, 52, 0.26)');
        halo.addColorStop(1, 'rgba(255, 130, 20, 0)');
        hc.fillStyle = halo;
        hc.fillRect(0, 0, 256, 256);
        this._haloSprite = hs;
      }
      ctx.drawImage(this._haloSprite, tx - r, ty - r, r * 2, r * 2);
    }
    ctx.restore();

    // 5. Poussières d'or / lucioles / embruns / feuilles flottantes
    ctx.save();
    const pCol = amb.particleColor || '#fff2a8';
    for (const p of this.ambientParticles) {
      const pulse = 0.45 + 0.55 * Math.sin(p.phase * 1.6);
      ctx.globalAlpha = p.alpha * pulse;
      ctx.fillStyle = pCol;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fill();
      if (amb.particleType === 'fireflies') {
        ctx.globalAlpha = p.alpha * pulse * 0.38;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _drawTitleLivingDetails(ctx) {
    const w = this.width;
    const h = this.height;
    const minD = Math.min(w, h);
    const bImg = getImageSync('assets/sprites/fauna_butterfly.webp');
    if (bImg) {
      for (const b of this.butterflies) {
        const bx = (b.bx + Math.sin(this.time * b.speed + b.phase) * b.rx) * w;
        const by = (b.by + Math.cos(this.time * b.speed * 1.3 + b.phase) * b.ry) * h;
        const flap = 0.72 + 0.28 * Math.abs(Math.sin(this.time * 7.5 + b.phase));
        const sz = minD * b.scale;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(Math.sin(this.time * 1.5 + b.phase) * 0.22);
        ctx.scale(flap, 1);
        ctx.drawImage(bImg, -sz * 0.5, -sz * 0.4, sz, sz * 0.78);
        ctx.restore();
      }
    }
    const frog = getImageSync('assets/sprites/fauna_frog.webp');
    if (frog && w >= 600 && h >= 480) {
      const sz = Math.min(108, minD * 0.135);
      this._drawAnchoredStoneAndFrog(ctx, frog, w * 0.10, h * 0.84, sz);
    }
    const monkey = getImageSync('assets/sprites/fauna_monkey.webp');
    if (monkey && w >= 720 && h >= 480) {
      const sz = Math.min(120, minD * 0.15);
      // Descendu sous les médaillons ? / ⚙ pour zéro chevauchement et ancré sur une vraie branche reliée au bord droit !
      this._drawAnchoredBranchAndAnimal(ctx, monkey, w * 0.89, h * 0.26, sz, 'right', 1.06);
    }
  }

  _drawAnchoredBranchAndAnimal(ctx, img, x, y, sz, side, ratioH) {
    const edgeX = side === 'left' ? -10 : this.width + 10;
    const branchY = y + sz * ratioH * 0.34;
    ctx.save();
    // Vraie branche moussue ancrée au bord de l'écran (jamais un bout flottant dans le vide !)
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(6, 22, 12, 0.38)';
    ctx.lineWidth = Math.max(14, sz * 0.17);
    ctx.beginPath();
    ctx.moveTo(edgeX, branchY + 8);
    ctx.quadraticCurveTo((edgeX + x) * 0.5, branchY + 12, x + (side === 'left' ? sz * 0.28 : -sz * 0.28), branchY + 4);
    ctx.stroke();

    ctx.strokeStyle = '#523418';
    ctx.lineWidth = Math.max(13, sz * 0.16);
    ctx.beginPath();
    ctx.moveTo(edgeX, branchY + 2);
    ctx.quadraticCurveTo((edgeX + x) * 0.5, branchY + 6, x + (side === 'left' ? sz * 0.28 : -sz * 0.28), branchY - 2);
    ctx.stroke();

    // Écorce éclairée + mousse verte sur le dessus de la branche
    ctx.strokeStyle = '#789e34';
    ctx.lineWidth = Math.max(5, sz * 0.06);
    ctx.beginPath();
    ctx.moveTo(edgeX, branchY - 3);
    ctx.quadraticCurveTo((edgeX + x) * 0.5, branchY + 1, x + (side === 'left' ? sz * 0.22 : -sz * 0.22), branchY - 6);
    ctx.stroke();

    // Ombre portée réaliste sous l'animal posé sur la branche
    ctx.fillStyle = 'rgba(5, 22, 12, 0.42)';
    ctx.beginPath();
    ctx.ellipse(x + 2, branchY - 2, sz * 0.34, sz * 0.10, 0, 0, Math.PI * 2);
    ctx.fill();

    const bob = Math.sin(this.time * 1.9 + x) * 2.2;
    ctx.translate(x, y + bob);
    ctx.rotate(Math.sin(this.time * 1.2 + x) * 0.03);
    ctx.drawImage(img, -sz * 0.5, -sz * ratioH * 0.5, sz, sz * ratioH);
    ctx.restore();
  }

  _drawAnchoredStoneAndFrog(ctx, img, x, y, sz) {
    const ratio = (img.naturalHeight || 302) / (img.naturalWidth || 341);
    const isLeft = x < this.width * 0.5;
    // Sur PC côté droit, écarte franchement la grenouille à gauche et en bas de la jauge verticale A->B pour 0 contact avec la lettre A !
    const isRightPcPlay = !isLeft && this.mode === 'play' && this.width > 800;
    const fx = isRightPcPlay ? Math.min(x, this.width - 134) : x;
    const fy = isRightPcPlay ? Math.max(y, this.height - 96) : y;
    const padY = fy + sz * ratio * 0.36;
    const edgeX = isLeft ? -12 : this.width + 12;
    const edgeY = isRightPcPlay ? Math.max(padY + 18, this.height - 42) : padY + 6;

    ctx.save();
    // Branche/feuille de nénuphar botanique sombre ancrée au bord (s'intègre à 100 % dans le décor peint, 0 gros bloc vectoriel beige !)
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(4, 20, 10, 0.48)';
    ctx.lineWidth = Math.max(12, sz * 0.16);
    ctx.beginPath();
    ctx.moveTo(edgeX, edgeY + 6);
    ctx.quadraticCurveTo((edgeX + fx) * 0.5, padY + 12, fx + (isLeft ? sz * 0.34 : -sz * 0.34), padY + 6);
    ctx.stroke();

    const woodGrad = ctx.createLinearGradient(fx, padY - 6, fx, padY + 14);
    woodGrad.addColorStop(0, '#634322');
    woodGrad.addColorStop(0.55, '#422b14');
    woodGrad.addColorStop(1, '#26180a');
    ctx.strokeStyle = woodGrad;
    ctx.lineWidth = Math.max(11, sz * 0.14);
    ctx.beginPath();
    ctx.moveTo(edgeX, edgeY);
    ctx.quadraticCurveTo((edgeX + fx) * 0.5, padY + 6, fx + (isLeft ? sz * 0.32 : -sz * 0.32), padY + 2);
    ctx.stroke();

    // Large feuille tropicale vernie + mousse émeraude sous les pattes de la grenouille
    const leafGrad = ctx.createRadialGradient(fx - sz * 0.12, padY - sz * 0.04, sz * 0.06, fx, padY + 2, sz * 0.58);
    leafGrad.addColorStop(0, '#78cf3a');
    leafGrad.addColorStop(0.58, '#2d7d24');
    leafGrad.addColorStop(1, '#123d15');
    ctx.fillStyle = leafGrad;
    ctx.beginPath();
    ctx.ellipse(fx, padY + 2, sz * 0.54, sz * 0.16, isLeft ? 0.08 : -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Nervure claire de feuille + ombre portée réaliste sous la grenouille
    ctx.strokeStyle = 'rgba(180, 245, 118, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(fx - sz * 0.38, padY + 2);
    ctx.quadraticCurveTo(fx, padY - 2, fx + sz * 0.38, padY + 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(4, 22, 10, 0.52)';
    ctx.beginPath();
    ctx.ellipse(fx + 2, padY - 1, sz * 0.34, sz * 0.085, 0, 0, Math.PI * 2);
    ctx.fill();

    const bob = Math.sin(this.time * 2.2) * 1.6;
    ctx.drawImage(img, fx - sz * 0.5, fy - sz * ratio * 0.5 + bob, sz, sz * ratio);
    ctx.restore();
  }

  _ensureSceneLayer() {
    if (!this._sceneCanvas) {
      this._sceneCanvas = document.createElement('canvas');
      this._sceneCtx = this._sceneCanvas.getContext('2d');
    }
    if (this._sceneCanvas.width !== this.canvas.width || this._sceneCanvas.height !== this.canvas.height) {
      this._sceneCanvas.width = this.canvas.width;
      this._sceneCanvas.height = this.canvas.height;
    }
    return this._sceneCtx;
  }

  _renderGameplayActors(ctx, level, snakeState) {
    // Coup de vent visuel dans le Monde 4
    if (level.mechanics?.windGustAmp > 0) {
      const cycle = (this.time * (level.mechanics.windGustSpeed || 0.72)) % (Math.PI * 2);
      const gust = Math.max(0, Math.sin(cycle)) ** 2;
      if (gust > 0.15) {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 248, 195, ${0.32 * gust})`;
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 6; i++) {
          const wy = this.playBox.y + this.playBox.h * (0.12 + i * 0.15);
          const wx = ((this.time * 340 + i * 170) % (this.width + 160)) - 80;
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.quadraticCurveTo(wx + 45, wy - 8, wx + 90, wy);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Arches de pierre Maya (partie arrière, Monde 2)
    this._drawStoneArches(ctx, snakeState, false);

    // COUCHE ARRIÈRE DU BRACELET (passe DERRIÈRE le serpent !) + anneaux checkpoints arrière
    this._drawCheckpointRings(ctx, snakeState, false);
    this._drawBraceletAroundSnake(ctx, false);

    // TRÈS LONG SERPENT MAYA (passe VISIBLEMENT À L'INTÉRIEUR DU BRACELET !)
    this._drawMayaSnake(ctx, snakeState);

    // COUCHE AVANT DU BRACELET (passe DEVANT le serpent : or ciselé, cabochons jade & reflet brillant !)
    this._drawCheckpointRings(ctx, snakeState, true);
    this._drawBraceletAroundSnake(ctx, true);

    // Arches de pierre Maya (partie avant)
    this._drawStoneArches(ctx, snakeState, true);

    // Médaillons sculptés A (départ queue) et B (arrivée tête)
    this._drawPointPin(ctx, snakeState, 0, 'A', false);
    this._drawPointPin(ctx, snakeState, 1, 'B', true);

    // Particules FX
    this._drawFxParticles(ctx);
  }

  _drawGameplayScene(ctx) {
    const level = this.runtime.level;
    const snakeState = this._snakeState();

    // 1. Faune vivante périphérique (hors parcours)
    this._drawLevelFauna(ctx, level);

    // 2. Rendu du serpent & du bracelet :
    // - Si tout le serpent tient à l'écran (maxCameraY <= 0.005) : rendu direct 100 % net, ZÉRO découpe !
    // - Si serpent géant à défilement vertical (ex. Niv. 100) : calque dédié avec FONDU ALPHA DOUX en haut et en bas (ZÉRO coupe au rasoir !)
    if (this.maxCameraY <= 0.005) {
      this._renderGameplayActors(ctx, level, snakeState);
    } else {
      const sctx = this._ensureSceneLayer();
      sctx.save();
      sctx.setTransform(1, 0, 0, 1, 0, 0);
      sctx.clearRect(0, 0, this._sceneCanvas.width, this._sceneCanvas.height);
      sctx.scale(this.dpr, this.dpr);

      this._renderGameplayActors(sctx, level, snakeState);

      // Masque alpha dégradé ultra-doux (~68 px sous les 3 feuilles, ~48 px au-dessus du bandeau du bas)
      const topFadeStart = Math.max(0, this.playBox.y - 10);
      const topFadeEnd = Math.min(this.height * 0.5, topFadeStart + 68);
      const botFadeEnd = Math.min(this.height, this.playBox.y + this.playBox.h + 10);
      const botFadeStart = Math.max(topFadeEnd + 20, botFadeEnd - 50);

      const needTopFade = this.cameraY > 0.01;
      const needBotFade = this.cameraY < this.maxCameraY - 0.01;

      sctx.globalCompositeOperation = 'destination-in';
      const maskGrad = sctx.createLinearGradient(0, 0, 0, this.height);
      if (needTopFade) {
        maskGrad.addColorStop(0, 'rgba(0,0,0,0)');
        maskGrad.addColorStop(Math.max(0, topFadeStart / this.height), 'rgba(0,0,0,0)');
        maskGrad.addColorStop(Math.min(0.49, topFadeEnd / this.height), 'rgba(0,0,0,1)');
      } else {
        maskGrad.addColorStop(0, 'rgba(0,0,0,1)');
      }
      if (needBotFade) {
        maskGrad.addColorStop(Math.max(0.51, botFadeStart / this.height), 'rgba(0,0,0,1)');
        maskGrad.addColorStop(Math.min(1, botFadeEnd / this.height), 'rgba(0,0,0,0)');
        maskGrad.addColorStop(1, 'rgba(0,0,0,0)');
      } else {
        maskGrad.addColorStop(1, 'rgba(0,0,0,1)');
      }
      sctx.fillStyle = maskGrad;
      sctx.fillRect(0, 0, this.width, this.height);
      sctx.restore();

      ctx.drawImage(this._sceneCanvas, 0, 0, this.width, this.height);
    }

    // 3. Jauge verticale discrète de progression du long serpent (A -> B) sur le côté droit
    this._drawProgressRail(ctx);
  }

  _drawLevelFauna(ctx, level) {
    const fauna = level.fauna || [];
    const w = this.width;
    const h = this.height;
    const minD = Math.min(w, h);
    const isPortrait = h > w;

    for (let i = 0; i < fauna.length; i++) {
      const f = fauna[i];
      const spriteMap = {
        monkey: 'assets/sprites/fauna_monkey.webp',
        frog: 'assets/sprites/fauna_frog.webp',
        toucan: 'assets/sprites/fauna_toucan.webp',
        butterfly: 'assets/sprites/fauna_butterfly.webp',
      };
      const img = getImageSync(spriteMap[f.type]);
      if (!img) continue;

      let sx;
      let sy;
      if (!isPortrait) {
        sx = f.x < 0.5 ? w * (0.04 + f.x * 0.20) : w * (0.78 + (f.x - 0.5) * 0.34);
        sy = h * (0.16 + f.y * 0.68);
      } else {
        sx = f.x < 0.5 ? w * 0.09 : (f.type === 'frog' ? w * 0.84 : w * 0.91);
        sy = f.type === 'frog' ? h - 102 : h * (0.20 + f.y * 0.62);
      }
      const sz = Math.min(96, minD * (f.scale || 0.11));
      const side = f.x < 0.5 ? 'left' : 'right';
      if (f.type === 'butterfly') {
        ctx.save();
        const ox = Math.sin(this.time * 1.1 + i * 2) * 16;
        const oy = Math.cos(this.time * 1.5 + i * 2) * 12;
        const flap = 0.7 + 0.3 * Math.abs(Math.sin(this.time * 8 + i));
        ctx.translate(sx + ox, sy + oy);
        ctx.rotate(Math.sin(this.time * 1.4 + i) * 0.2);
        ctx.scale(flap, 1);
        ctx.drawImage(img, -sz * 0.5, -sz * 0.4, sz, sz * 0.78);
        ctx.restore();
      } else if (f.type === 'frog') {
        this._drawAnchoredStoneAndFrog(ctx, img, sx, Math.min(h - 95, sy), sz);
      } else {
        const ratio = (img.naturalHeight || 1) / (img.naturalWidth || 1);
        // En portrait mobile on les ancre bien contre le bord hors du serpent
        const anchorX = isPortrait ? (side === 'left' ? sz * 0.46 : w - sz * 0.46) : sx;
        const anchorY = Math.max(this.playBox.y + 38, sy);
        this._drawAnchoredBranchAndAnimal(ctx, img, anchorX, anchorY, sz, side, ratio);
      }
    }
  }

  _ensureSnakeBodyStrip(bodyImg, baseDiam) {
    const bw = bodyImg.naturalWidth || bodyImg.width;
    const bh = bodyImg.naturalHeight || bodyImg.height;
    if (!bw || !bh) return null;
    // Bande mipmappée 2,5x la taille écran + 256 px de recouvrement sans couture : ultra-nette (0 scintillement) et 60 i/s constants !
    const targetH = Math.min(bh, Math.max(96, Math.round(baseDiam * 2.6)));
    const targetW = Math.round(bw * (targetH / bh));
    const key = `${bw}|${targetH}`;
    if (this._snakeStrip && this._snakeStripSrc === bodyImg && this._snakeStripKey === key) return this._snakeStrip;
    const pad = Math.min(256, targetW);
    const c = document.createElement('canvas');
    c.width = targetW + pad;
    c.height = targetH;
    const sctx = c.getContext('2d');
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = 'high';
    sctx.drawImage(bodyImg, 0, 0, bw, bh, 0, 0, targetW, targetH);
    const srcPad = Math.round(bw * (pad / targetW));
    sctx.drawImage(bodyImg, 0, 0, srcPad, bh, targetW, 0, pad, targetH);
    this._snakeStrip = c;
    this._snakeStripW = targetW;
    this._snakeStripH = targetH;
    this._snakeStripSrc = bodyImg;
    this._snakeStripKey = key;
    return c;
  }

  _drawMayaSnake(ctx, snakeState) {
    const pts = snakeState.points;
    if (!pts || pts.length < 3) return;
    const unit = this.playBox.unit;

    // Tableau réutilisé d'une image à l'autre (évite ~1 000 objets neufs par image → 60 i/s stables)
    if (!this._screenPts) this._screenPts = [];
    const screenPts = this._screenPts;
    screenPts.length = pts.length;
    const xPad = (this.playBox.w - unit) * 0.5;
    const ox = this.playBox.x + xPad;
    const oy = this.playBox.y + this.baseOffsetY - this.cameraY * unit;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      let q = screenPts[i];
      if (!q) { q = {}; screenPts[i] = q; }
      q.x = p.x; q.y = p.y; q.u = p.u; q.tx = p.tx; q.ty = p.ty; q.nx = p.nx; q.ny = p.ny; q.radius = p.radius; q.warn = p.warn;
      q.sx = ox + p.x * unit; q.sy = oy + p.y * unit; q.rPx = p.radius * unit;
    }

    // 1) Halo d'avertissement chaleureux pré-rendu sur les tronçons qui s'apprêtent à gonfler (0 createRadialGradient par image !)
    if (!this._warnHaloSprite) {
      const ws = document.createElement('canvas');
      ws.width = ws.height = 128;
      const wc = ws.getContext('2d');
      const g = wc.createRadialGradient(64, 64, 18, 64, 64, 64);
      g.addColorStop(0, 'rgba(255, 165, 58, 0.54)');
      g.addColorStop(0.65, 'rgba(255, 108, 42, 0.25)');
      g.addColorStop(1, 'rgba(255, 108, 42, 0)');
      wc.fillStyle = g;
      wc.fillRect(0, 0, 128, 128);
      this._warnHaloSprite = ws;
    }
    ctx.save();
    for (let i = 2; i < screenPts.length - 3; i += 3) {
      const p = screenPts[i];
      if (p.warn > 0.06 && p.sy > -80 && p.sy < this.height + 80) {
        const auraR = p.rPx * (1.85 + p.warn * 0.55);
        ctx.globalAlpha = Math.min(1, p.warn);
        ctx.drawImage(this._warnHaloSprite, p.sx - auraR, p.sy - auraR, auraR * 2, auraR * 2);
      }
    }
    ctx.restore();

    // 2) Ombre portée organique douce sous tout le corps du serpent (double passe ultra-rapide, 0 shadowBlur)
    {
      const midR = screenPts[Math.floor(screenPts.length / 2)].rPx;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(screenPts[0].sx + 6, screenPts[0].sy + 11);
      for (let i = 1; i < screenPts.length; i++) ctx.lineTo(screenPts[i].sx + 6, screenPts[i].sy + 11);
      ctx.strokeStyle = 'rgba(3, 18, 10, 0.16)';
      ctx.lineWidth = midR * 2.65;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(3, 18, 10, 0.26)';
      ctx.lineWidth = midR * 1.98;
      ctx.stroke();
      ctx.restore();
    }

    // 3) Corps peint 4K plaqué sans couture le long de la spline (0 ruban plat ni losange vectoriel en code !)
    const bodyImg = getImageSync('assets/sprites/snake_body_scales.webp');
    const baseDiam = Math.max(12, screenPts[Math.floor(screenPts.length / 2)].rPx * 2.10);
    const strip = bodyImg ? this._ensureSnakeBodyStrip(bodyImg, baseDiam) : null;
    if (strip) {
      const bw = this._snakeStripW;
      const bh = this._snakeStripH;
      // 1 pixel de longueur de bande correspond à bh/baseDiam pixels source (proportion 1:1 exacte des écailles 3D)
      const texPxPerScreenPx = bh / baseDiam;
      const stepTarget = Math.max(3.8, Math.min(6.0, baseDiam * 0.20));

      // Construit la liste compacte des sommets ré-échantillonnés à pas régulier (zéro allocation par trame)
      if (!this._meshPts) this._meshPts = [];
      const mPts = this._meshPts;
      let mLen = 0;
      let arcPx = 0;
      let lastAddedArc = -999;
      let prevX = screenPts[0].sx;
      let prevY = screenPts[0].sy;

      const pushMesh = (sx, sy, rPx, sArc) => {
        let m = mPts[mLen];
        if (!m) { m = {}; mPts[mLen] = m; }
        m.sx = sx; m.sy = sy; m.rPx = rPx; m.arc = sArc;
        mLen++;
      };

      pushMesh(prevX, prevY, screenPts[0].rPx, 0);
      lastAddedArc = 0;

      for (let i = 1; i < screenPts.length; i++) {
        const p = screenPts[i];
        const seg = Math.hypot(p.sx - prevX, p.sy - prevY);
        arcPx += seg;
        prevX = p.sx;
        prevY = p.sy;
        if (arcPx - lastAddedArc >= stepTarget || i === screenPts.length - 1) {
          pushMesh(p.sx, p.sy, p.rPx, arcPx);
          lastAddedArc = arcPx;
        }
      }

      // Passe de maillage texturé le long de la spline (zéro save/restore par segment, culling hors-écran strict)
      ctx.save();
      const baseTransform = ctx.getTransform();
      const padScreen = baseDiam * 2.2;
      let prevAng = mLen > 1 ? Math.atan2(mPts[1].sy - mPts[0].sy, mPts[1].sx - mPts[0].sx) : 0;

      for (let i = 0; i < mLen - 1; i++) {
        const a = mPts[i];
        const b = mPts[i + 1];
        const mx = (a.sx + b.sx) * 0.5;
        const my = (a.sy + b.sy) * 0.5;
        if (my < -padScreen || my > this.height + padScreen || mx < -padScreen || mx > this.width + padScreen) {
          prevAng = Math.atan2(b.sy - a.sy, b.sx - a.sx);
          continue;
        }
        const dx = b.sx - a.sx;
        const dy = b.sy - a.sy;
        const ds = Math.hypot(dx, dy);
        if (ds < 0.2) continue;

        const ang = Math.atan2(dy, dx);
        let dAng = ang - prevAng;
        while (dAng > Math.PI) dAng -= Math.PI * 2;
        while (dAng < -Math.PI) dAng += Math.PI * 2;
        prevAng = ang;

        const r = (a.rPx + b.rPx) * 0.5;
        const drawH = r * 2.12;
        // Recouvrement angulaire calculé pour combler parfaitement l'arc extérieur des virages serrés (zéro fente !)
        const curveExtra = r * Math.abs(dAng) * 1.35;
        const drawW = ds + curveExtra + 2.0;

        const srcW = Math.min(248, Math.max(2, drawW * texPxPerScreenPx));
        let srcX = ((((a.arc + b.arc) * 0.5) * texPxPerScreenPx - srcW * 0.5) % bw + bw) % bw;

        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        ctx.setTransform(
          baseTransform.a * ca + baseTransform.c * sa,
          baseTransform.b * ca + baseTransform.d * sa,
          baseTransform.c * ca - baseTransform.a * sa,
          baseTransform.d * ca - baseTransform.b * sa,
          baseTransform.e + baseTransform.a * mx + baseTransform.c * my,
          baseTransform.f + baseTransform.b * mx + baseTransform.d * my
        );
        ctx.drawImage(strip, srcX, 0, srcW, bh, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
      }
      ctx.restore();
    }

    // 4) Vrai bout de queue peint 4K au départ A (raccord fondu sur le corps, 0 polygone en code)
    const p0 = screenPts[0];
    const p3 = screenPts[Math.min(screenPts.length - 1, 4)];
    const tailAng = Math.atan2(p3.sy - p0.sy, p3.sx - p0.sx);
    this._drawPaintedSnakeTail(ctx, p0.sx, p0.sy, p0.rPx, tailAng);

    // 5) Langue bifide vivante sortant de la bouche au point B
    const head = screenPts[screenPts.length - 1];
    const neck = screenPts[Math.max(0, screenPts.length - 6)];
    const headAngle = Math.atan2(head.sy - neck.sy, head.sx - neck.sx);
    const headDrawH = Math.max(42, (head.rPx * 2.12) / 0.4371);
    const headDrawW = headDrawH * (1024 / 530);

    if (snakeState.tongue && snakeState.tongue.ext > 0.05) {
      const t = snakeState.tongue;
      const snoutDist = headDrawW * 0.78;
      const oxT = head.sx + Math.cos(headAngle) * snoutDist;
      const oyT = head.sy + Math.sin(headAngle) * snoutDist;
      const extPx = Math.max(14, head.rPx * 1.6) * t.ext;
      const tipX = oxT + Math.cos(headAngle) * extPx;
      const tipY = oyT + Math.sin(headAngle) * extPx;
      ctx.save();
      ctx.strokeStyle = '#ff4b5c';
      ctx.lineWidth = Math.max(2.6, unit * 0.0065);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(oxT, oyT);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();
      const forkLen = Math.max(6, unit * 0.014);
      ctx.lineWidth = Math.max(1.8, unit * 0.0042);
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX + Math.cos(headAngle + 0.42) * forkLen, tipY + Math.sin(headAngle + 0.42) * forkLen);
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX + Math.cos(headAngle - 0.42) * forkLen, tipY + Math.sin(headAngle - 0.42) * forkLen);
      ctx.stroke();
      ctx.restore();
    }

    // 6) Vraie tête peinte 4K expressive au point B (toujours à l'endroit, 0 dessin vectoriel)
    this._drawPaintedSnakeHead(ctx, head.sx, head.sy, head.rPx, headAngle, headDrawW, headDrawH);
  }

  _drawPaintedSnakeTail(ctx, x, y, rPx, forwardAngle) {
    const tailImg = getImageSync('assets/sprites/snake_tail.webp');
    if (!tailImg) return;
    if (y < -140 || y > this.height + 140) return;

    const iw = tailImg.naturalWidth || 1024;
    const ih = tailImg.naturalHeight || 352;
    // Hauteur du cou de la queue = 65,08 % de l'image ; centre vertical du cou = 51,06 % (raccord flush sur p0)
    const drawH = Math.max(18, (rPx * 1.94) / 0.6508);
    const drawW = drawH * (iw / ih);
    const flipY = Math.cos(forwardAngle) < 0 ? -1 : 1;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(forwardAngle);
    ctx.scale(1, flipY);

    // Ombre portée organique douce sous la queue bouclée
    ctx.fillStyle = 'rgba(3, 18, 10, 0.24)';
    ctx.beginPath();
    ctx.ellipse(-drawW * 0.38, 7 * flipY, drawW * 0.42, drawH * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    // Raccord fondu sur les premiers pixels du corps (le bord droit 84%-98% de snake_tail.webp est fondu en alpha)
    ctx.drawImage(tailImg, -drawW * 0.82, -drawH * 0.5106, drawW, drawH);
    ctx.restore();
  }

  _drawPaintedSnakeHead(ctx, x, y, rPx, angle, drawW, drawH) {
    const headImg = getImageSync('assets/sprites/snake_head.webp');
    if (!headImg) return;
    if (y < -180 || y > this.height + 180) return;

    const shocked = this.snakeShockTimer > 0;
    const flipY = Math.cos(angle) < 0 ? -1 : 1;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    if (shocked) {
      ctx.translate(0, Math.sin(this.time * 42) * 3.5);
      const pop = 1.0 + Math.sin(this.time * 28) * 0.05;
      ctx.scale(pop, pop * flipY);
    } else {
      ctx.scale(1, flipY);
    }

    // Ombre portée douce directionnelle sous la tête peinte
    ctx.fillStyle = 'rgba(3, 20, 10, 0.28)';
    ctx.beginPath();
    ctx.ellipse(drawW * 0.34, 9 * flipY, drawW * 0.46, drawH * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tête peinte Pixar 3D (cou fondu en alpha à gauche 1,5%-16% pour fusionner sans couture sur la spline)
    ctx.drawImage(headImg, -drawW * 0.16, -drawH * 0.5087, drawW, drawH);
    ctx.restore();

    if (shocked) {
      ctx.save();
      ctx.translate(x, y - drawH * 0.62);
      const pop = 1 + Math.sin(this.time * 24) * 0.12;
      ctx.scale(pop, pop);
      ctx.fillStyle = '#ffd94f';
      ctx.strokeStyle = '#5c2d06';
      ctx.lineWidth = 3;
      ctx.font = `900 ${Math.round(Math.max(22, rPx * 1.45))}px "Coustard-Black", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText('!', 0, 0);
      ctx.fillText('!', 0, 0);
      ctx.restore();
    }
  }

  /**
   * Dessine le grand Bracelet Sacré en Or & Jade ENFILÉ DIRECTEMENT AUTOUR DU SERPENT :
   * - frontPass = false : moitié arrière de l'anneau (DERRIÈRE le serpent)
   * - frontPass = true  : moitié avant bijou sculpté (DEVANT le serpent) + reflet spéculaire + halo d'écart
   */
  _drawBraceletAroundSnake(ctx, frontPass) {
    const s = this._worldToScreen(this.braceletX, this.braceletY);
    const br = getBraceletById(getState().equippedBracelet);
    const innerR = (this.runtime.level.braceletInnerRadius || 0.056) * this.playBox.unit;
    const thickness = Math.max(8, innerR * 0.34);
    const ringRy = innerR + thickness * 0.45; // Rayon perpendiculaire au serpent (visiblement plus grand que le serpent !)
    const ringRx = Math.max(11, ringRy * 0.42); // Profondeur perspective 2.5D de l'anneau

    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(this.braceletAngle);

    if (this.graceTimer > 0 && Math.floor(this.time * 14) % 2 === 0) {
      ctx.globalAlpha = 0.72;
    }

    if (!frontPass) {
      // Halo de proximité / prise : vert-or calme quand centré, ambre-rouge avertisseur dès qu'on frôle le serpent !
      const warn = Math.max(0, Math.min(1, (this.dangerRatio - 0.62) / 0.38));
      const haloR = ringRy * 1.65;
      const g = ctx.createRadialGradient(0, 0, innerR * 0.5, 0, 0, haloR);
      if (warn > 0.05) {
        g.addColorStop(0, `rgba(255, 130, 48, ${0.42 * warn})`);
        g.addColorStop(1, 'rgba(255, 130, 48, 0)');
      } else {
        const a = this.dragging ? 0.36 : 0.22;
        g.addColorStop(0, `rgba(255, 232, 128, ${a})`);
        g.addColorStop(1, 'rgba(45, 240, 148, 0)');
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Moitié ARRIÈRE de l'anneau (passe DERRIÈRE le corps du serpent : angles PI/2 -> 3*PI/2)
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#3d2405';
      ctx.lineWidth = thickness + 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, Math.PI * 0.5, Math.PI * 1.5);
      ctx.stroke();

      ctx.strokeStyle = br.goldDark;
      ctx.lineWidth = thickness * 0.86;
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, Math.PI * 0.5, Math.PI * 1.5);
      ctx.stroke();

      // Fin liseré lumineux interne sur la tranche arrière
      ctx.strokeStyle = br.goldMid;
      ctx.lineWidth = Math.max(2, thickness * 0.24);
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, Math.PI * 0.55, Math.PI * 1.45);
      ctx.stroke();
    } else {
      // Moitié AVANT du bracelet (passe DEVANT le serpent : angles -PI/2 -> +PI/2)
      const warn = Math.max(0, Math.min(1, (this.dangerRatio - 0.68) / 0.32));
      ctx.lineCap = 'round';

      // Contour sombre net
      ctx.strokeStyle = warn > 0.2 ? '#a8230c' : '#4a2b04';
      ctx.lineWidth = thickness + 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();

      // Bandeau or ciselé lumineux
      const bandGrad = ctx.createLinearGradient(0, -ringRy, 0, ringRy);
      bandGrad.addColorStop(0, br.goldLight);
      bandGrad.addColorStop(0.5, br.goldMid);
      bandGrad.addColorStop(1, br.goldLight);
      ctx.strokeStyle = bandGrad;
      ctx.lineWidth = thickness;
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();

      // Reflet spéculaire doré
      ctx.strokeStyle = 'rgba(255, 252, 224, 0.72)';
      ctx.lineWidth = Math.max(2, thickness * 0.22);
      ctx.beginPath();
      ctx.ellipse(0, 0, ringRx, ringRy, 0, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();

      // 3 Cabochons brillants (Jade / Turquoise / Ambre / Obsidienne) sertis sur l'arc avant !
      for (const [theta, scaleG] of [[0, 1.0], [-0.82, 0.64], [0.82, 0.64]]) {
        const gx = Math.cos(theta) * ringRx;
        const gy = Math.sin(theta) * ringRy;
        const gr = thickness * 0.54 * scaleG;
        const gemGrad = ctx.createRadialGradient(gx - gr * 0.3, gy - gr * 0.3, gr * 0.1, gx, gy, gr * 1.15);
        gemGrad.addColorStop(0, '#ffffff');
        gemGrad.addColorStop(0.32, br.gemCore);
        gemGrad.addColorStop(1, br.gemDeep);

        ctx.fillStyle = gemGrad;
        ctx.strokeStyle = br.goldLight;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(gx, gy, gr * 0.78, gr * 1.12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Reflet blanc spéculaire net sur chaque cabochon
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.beginPath();
        ctx.arc(gx - gr * 0.22, gy - gr * 0.32, gr * 0.24, 0, Math.PI * 2);
        ctx.fill();
      }

      // Petits rayons lumineux d'invitation au départ quand pas encore saisi
      if (!this.dragging && this.braceletU < 0.04) {
        ctx.save();
        ctx.rotate(-this.braceletAngle);
        ctx.strokeStyle = 'rgba(255, 248, 195, 0.92)';
        ctx.lineWidth = 2.4;
        for (const a of [-0.45, 0, 0.45]) {
          const pulse = 0.8 + 0.25 * Math.sin(this.time * 5 + a);
          const y0 = -ringRy * 1.18;
          ctx.beginPath();
          ctx.moveTo(Math.sin(a) * ringRy * 0.45, y0);
          ctx.lineTo(Math.sin(a) * ringRy * 0.82, y0 - ringRy * 0.35 * pulse);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    ctx.restore();
  }

  _drawCheckpointRings(ctx, snakeState, frontPass) {
    const cps = this.runtime.level.checkpoints || [];
    const unit = this.playBox.unit;
    for (let i = 0; i < cps.length; i++) {
      const u = cps[i];
      const pt = evalDynamicSnakeAt(snakeState.points, u);
      const s = this._worldToScreen(pt.x, pt.y);
      const ang = Math.atan2(pt.ty, pt.tx);
      const reached = this.reachedCheckpoints.has(i);
      const ry = (this.runtime.level.braceletInnerRadius || 0.056) * unit * 1.05;
      const rx = ry * 0.36;

      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(ang);
      ctx.lineCap = 'round';
      ctx.lineWidth = reached ? 4.5 : 3.5;
      ctx.strokeStyle = reached ? 'rgba(64, 255, 168, 0.92)' : 'rgba(255, 224, 128, 0.58)';
      ctx.setLineDash(reached ? [] : [5, 5]);
      ctx.beginPath();
      if (!frontPass) ctx.ellipse(0, 0, rx, ry, 0, Math.PI * 0.5, Math.PI * 1.5);
      else ctx.ellipse(0, 0, rx, ry, 0, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  }

  _drawStoneArches(ctx, snakeState, frontPass) {
    const arches = snakeState.arches || [];
    if (arches.length === 0) return;
    const unit = this.playBox.unit;
    const sz = Math.max(24, unit * 0.058);

    for (const ar of arches) {
      const pt = evalDynamicSnakeAt(snakeState.points, ar.u);
      const s = this._worldToScreen(pt.x, pt.y);
      const ang = Math.atan2(pt.ty, pt.tx);

      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(ang);

      if (!frontPass) {
        if (ar.warn > 0.05) {
          const g = ctx.createRadialGradient(0, 0, 4, 0, 0, sz * 1.65);
          g.addColorStop(0, `rgba(255, 178, 56, ${0.55 * ar.warn})`);
          g.addColorStop(1, 'rgba(255, 178, 56, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, sz * 1.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#735f42';
        ctx.strokeStyle = '#382a16';
        ctx.lineWidth = 2;
        ctx.fillRect(-sz * 0.3, -sz * 1.25, sz * 0.6, sz * 2.5);
        ctx.strokeRect(-sz * 0.3, -sz * 1.25, sz * 0.6, sz * 2.5);
      } else {
        const gap = sz * (0.98 - ar.closed * 0.72);
        const blockH = sz * 0.44;
        for (const side of [-1, 1]) {
          const by = side * (gap + blockH * 0.5) - blockH * 0.5;
          const grad = ctx.createLinearGradient(0, by, 0, by + blockH);
          grad.addColorStop(0, '#e3bf66');
          grad.addColorStop(1, '#8c6928');
          ctx.fillStyle = grad;
          ctx.strokeStyle = '#402c0a';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(-sz * 0.36, by, sz * 0.72, blockH, 5);
          ctx.fill();
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  _drawPointPin(ctx, snakeState, u, letter, isGoal) {
    const pt = evalDynamicSnakeAt(snakeState.points, u);
    const s = this._worldToScreen(pt.x, pt.y);
    const pinImg = getImageSync('assets/ui/pin_badge_ivory.webp');
    const pinSize = Math.max(38, Math.min(54, this.playBox.unit * 0.105));
    const bob = isGoal ? Math.sin(this.time * 3.2) * 3 : 0;

    // Si hors champ vertical (très long serpent), n'affiche que s'il est visible dans la fenêtre de jeu
    if (s.y < this.playBox.y - 45 || s.y > this.playBox.y + this.playBox.h + 45) return;

    const offsetX = isGoal ? (pt.x > 0.5 ? pinSize * 0.58 : -pinSize * 0.58) : (pt.x < 0.5 ? -pinSize * 0.62 : pinSize * 0.62);
    const offsetY = isGoal ? -pinSize * 1.06 : -pinSize * 0.78;
    const minTopY = this.playBox.y + pinSize * 0.34;
    const py = Math.max(minTopY, Math.min(this.playBox.y + this.playBox.h - pinSize * 0.34, s.y + offsetY + bob));
    const px = Math.max(pinSize * 0.58, Math.min(this.width - pinSize * 0.58, s.x + offsetX));

    ctx.save();
    if (isGoal) {
      const pulse = 1 + Math.sin(this.time * 4) * 0.14;
      const g = ctx.createRadialGradient(px, py, 4, px, py, pinSize * 0.85 * pulse);
      g.addColorStop(0, 'rgba(255, 232, 118, 0.58)');
      g.addColorStop(1, 'rgba(255, 232, 118, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, pinSize * 0.85 * pulse, 0, Math.PI * 2);
      ctx.fill();
    }

    if (pinImg) {
      const h = pinSize * ((pinImg.naturalHeight || 446) / (pinImg.naturalWidth || 396));
      ctx.drawImage(pinImg, px - pinSize * 0.5, py - h * 0.5, pinSize, h);
    }
    ctx.font = `900 ${Math.round(pinSize * 0.50)}px "Coustard-Black", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#153a28';
    ctx.fillText(letter, px, py - pinSize * 0.04);
    ctx.restore();
  }

  _drawProgressRail(ctx) {
    const isShort = this.height < 460;
    const railH = Math.min(isShort ? 130 : 200, Math.max(88, this.playBox.h * 0.48));
    const x = this.width - (this.width > 800 ? 32 : 20);
    const yTop = this.playBox.y + (this.playBox.h - railH) * 0.5;
    const yBot = yTop + railH;

    ctx.save();
    // Rail or & émeraude discret montrant l'avancée A -> B sur le très long serpent
    ctx.fillStyle = 'rgba(8, 38, 28, 0.74)';
    ctx.strokeStyle = '#dfa93f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - 6, yTop, 12, railH, 6);
    ctx.fill();
    ctx.stroke();

    const innerSpan = Math.max(10, railH - 12);
    const fillH = innerSpan * this.braceletU;
    const g = ctx.createLinearGradient(0, yBot, 0, yTop);
    g.addColorStop(0, '#22d47e');
    g.addColorStop(1, '#ffe078');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(x - 3.5, yBot - 6 - fillH, 7, Math.max(4, fillH), 4);
    ctx.fill();

    // Points de contrôle sur la jauge
    for (const cp of (this.runtime.level.checkpoints || [])) {
      const cy = (yBot - 6) - innerSpan * cp;
      ctx.fillStyle = this.braceletU >= cp ? '#52ffb0' : '#ffe28c';
      ctx.beginPath();
      ctx.arc(x, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pastille du bracelet bien calée dans la piste (0 chevauchement avec A ou B !)
    const by = (yBot - 6) - innerSpan * this.braceletU;
    ctx.fillStyle = '#ffe88a';
    ctx.strokeStyle = '#523004';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, by, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Repères gravés B (haut) et A (bas) franchement espacés de la piste & de la pastille !
    ctx.font = '900 12px "Coustard-Black", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffe896';
    ctx.strokeStyle = '#183320';
    ctx.lineWidth = 3.2;
    ctx.strokeText('B', x, yTop - 21);
    ctx.fillText('B', x, yTop - 21);
    ctx.strokeText('A', x, yBot + 24);
    ctx.fillText('A', x, yBot + 24);
    ctx.restore();
  }

  _drawFxParticles(ctx) {
    ctx.save();
    for (const p of this.fxParticles) {
      const s = this._worldToScreen(p.x, p.y);
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, p.size * (0.4 + alpha * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
