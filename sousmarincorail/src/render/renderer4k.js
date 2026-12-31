// Le Sous-Marin de Corail — Moteur de Rendu Canvas 2D 4K / 60 FPS Réels (CONTE GAMES STUDIO)
// 30 décors sous-marins vivants, 8 espèces marines Pixar originales (0 clone Némo),
// retournement ZERO effet feuille de papier, 7 familles de missions illustrées en temps réel.

import { WORLD_W, WORLD_H, OCEANS, BIOME_SCENES_30, getBiomeForLevel } from '../core/constants.js';

const CORE_ASSET_PATHS = {
  bgHome: './assets/bg/bg_home_corail.webp',
  bgBoard: './assets/bg/bg_board_corail.webp',
  bg_01: './assets/backgrounds/biomes/bg_01.webp',
  bg_02: './assets/backgrounds/biomes/bg_02.webp',
  bg_03: './assets/backgrounds/biomes/bg_03.webp',
  submarine: './assets/sprites/submarine.webp',
  turtle: './assets/sprites/turtle.webp',
  jellyfish: './assets/sprites/jellyfish.webp',
  chest: './assets/sprites/chest.webp',
  clam: './assets/sprites/clam.webp',
  ropeNet: './assets/sprites/rope_net_3d.webp',
  manta: './assets/sprites/fauna/manta.webp',
  seahorse: './assets/sprites/fauna/seahorse.webp',
  angelfish: './assets/sprites/fauna/angelfish.webp',
  octopus: './assets/sprites/fauna/octopus.webp',
  dolphin: './assets/sprites/fauna/dolphin.webp',
  lanternfish: './assets/sprites/fauna/lanternfish.webp',
  butterflyfish: './assets/sprites/fauna/butterflyfish.webp',
  hermitcrab: './assets/sprites/fauna/hermitcrab.webp'
};

const HOME_FAUNA_SHOWCASE = [
  { species: 'manta',         yFrac: 0.24, speed: 46, dir:  1, sizeFrac: 0.135, offset: 140 },
  { species: 'dolphin',       yFrac: 0.36, speed: 58, dir: -1, sizeFrac: 0.120, offset: 520 },
  { species: 'angelfish',     yFrac: 0.56, speed: 36, dir:  1, sizeFrac: 0.088, offset: 880 },
  { species: 'seahorse',      yFrac: 0.68, speed: 22, dir: -1, sizeFrac: 0.068, offset: 310 },
  { species: 'butterflyfish', yFrac: 0.44, speed: 40, dir:  1, sizeFrac: 0.082, offset: 1120 }
];

export class CoralRenderer4K {
  constructor(canvas, engine) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.engine = engine;
    this.mode = 'home'; // 'home' | 'game'
    this.images = {};
    this.loadedCount = 0;
    this.totalAssets = Object.keys(CORE_ASSET_PATHS).length;

    this.viewW = 1280;
    this.viewH = 720;
    this.dpr = 1;
    this.cam = { x: WORLD_W / 2, y: WORLD_H / 2, scale: 1 };

    this._bgCache = null;
    this._bgCacheKey = '';
    this._sunbeamCache = new Map();
    this._causticSprite = this._createCausticSprite();

    this._loadCoreImages();
    this.resize();
  }

  _createCausticSprite() {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const gctx = c.getContext('2d');
    const g = gctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0.0, 'rgba(215, 255, 255, 0.34)');
    g.addColorStop(0.45, 'rgba(130, 244, 255, 0.14)');
    g.addColorStop(1.0, 'rgba(100, 232, 255, 0)');
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, 128, 128);
    // Subtle luminous caustic ring accent
    gctx.strokeStyle = 'rgba(225, 255, 255, 0.16)';
    gctx.lineWidth = 3;
    gctx.beginPath();
    gctx.arc(64, 64, 34, 0, Math.PI * 2);
    gctx.stroke();
    return c;
  }

  _getSunbeamSprite(color) {
    if (typeof document === 'undefined') return null;
    const key = color || 'rgba(205, 255, 255, 0.15)';
    if (this._sunbeamCache.has(key)) return this._sunbeamCache.get(key);
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 256;
    const sctx = c.getContext('2d');
    const g = sctx.createLinearGradient(80, 0, 80, 256);
    g.addColorStop(0, key);
    g.addColorStop(0.58, 'rgba(140, 246, 255, 0.055)');
    g.addColorStop(1, 'rgba(130, 242, 255, 0)');
    sctx.fillStyle = g;
    sctx.beginPath();
    sctx.moveTo(48, 0);
    sctx.lineTo(112, 0);
    sctx.lineTo(160, 256);
    sctx.lineTo(0, 256);
    sctx.closePath();
    sctx.fill();
    // Fondu latéral doux volumétrique (zéro bordure diagonale tranchante -> rayons Pixar soyeux !)
    sctx.globalCompositeOperation = 'destination-in';
    const mask = sctx.createLinearGradient(0, 0, 160, 0);
    mask.addColorStop(0.0, 'rgba(255,255,255,0)');
    mask.addColorStop(0.24, 'rgba(255,255,255,0.58)');
    mask.addColorStop(0.50, 'rgba(255,255,255,1)');
    mask.addColorStop(0.76, 'rgba(255,255,255,0.58)');
    mask.addColorStop(1.0, 'rgba(255,255,255,0)');
    sctx.fillStyle = mask;
    sctx.fillRect(0, 0, 160, 256);
    this._sunbeamCache.set(key, c);
    return c;
  }

  _loadCoreImages() {
    for (const [key, src] of Object.entries(CORE_ASSET_PATHS)) {
      this._loadSingleImage(key, src, true);
    }
  }

  _loadSingleImage(key, src, isCore = false) {
    if (this.images[key]) return this.images[key];
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (isCore) this.loadedCount++;
      this._bgCacheKey = '';
    };
    img.onerror = () => {
      if (isCore) this.loadedCount++;
    };
    img.src = src;
    this.images[key] = img;
    return img;
  }

  preloadBiomeForLevel(levelId) {
    const cur = getBiomeForLevel(levelId);
    this._loadSingleImage(cur.bgKey, cur.bgPath, false);
    const next = getBiomeForLevel(levelId + 1);
    this._loadSingleImage(next.bgKey, next.bgPath, false);
  }

  isBiomeReady(levelId) {
    const b = getBiomeForLevel(levelId);
    const img = this.images[b.bgKey];
    return Boolean(img && img.complete && img.naturalWidth > 0);
  }

  setMode(mode) {
    this.mode = mode;
  }

  resize() {
    if (typeof window === 'undefined') return;
    this.viewW = Math.max(320, window.innerWidth);
    this.viewH = Math.max(240, window.innerHeight);
    const rawDpr = Math.min(2.5, Math.max(1, window.devicePixelRatio || 1));
    // Budget pixel optimal 4K/HiDPI : plein DPR 2x natif sur iPhone Portrait & Paysage (780x1688 / 1688x780),
    // netteté > Full-World sur PC 16:9 (~1715x965 + UI Retina 2x) et 60 FPS réels constants sur tous les écrans !
    const maxPixels = 1_650_000;
    const budgetDpr = Math.sqrt(maxPixels / Math.max(1, this.viewW * this.viewH));
    this.dpr = Math.max(1, Math.min(rawDpr, budgetDpr));
    const pw = Math.round(this.viewW * this.dpr);
    const ph = Math.round(this.viewH * this.dpr);
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
      this._bgCacheKey = '';
    }
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
  }

  _ensureBgCache(imgKey, tint = null) {
    let img = this.images[imgKey];
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Fallback temporaire instantané vers bgBoard le temps du chargement WebP
      img = this.images.bgBoard;
      if (!img || !img.complete || img.naturalWidth === 0) return null;
      imgKey = 'bgBoard';
    }
    const key = `${imgKey}|${this.viewW}x${this.viewH}|${this.dpr}|${tint || ''}`;
    if (this._bgCache && this._bgCacheKey === key) return this._bgCache;

    if (!this._bgCache) {
      this._bgCache = document.createElement('canvas');
    }
    const pw = Math.round(this.viewW * this.dpr);
    const ph = Math.round(this.viewH * this.dpr);
    this._bgCache.width = pw;
    this._bgCache.height = ph;
    const bctx = this._bgCache.getContext('2d', { alpha: false });
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(pw / iw, ph / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    bctx.drawImage(img, (pw - dw) * 0.5, (ph - dh) * 0.5, dw, dh);
    if (tint) {
      bctx.fillStyle = tint;
      bctx.fillRect(0, 0, pw, ph);
    }
    this._bgCacheKey = key;
    return this._bgCache;
  }

  _updateCamera(dt) {
    const aspect = this.viewW / this.viewH;
    const isPortrait = aspect < 0.95;

    if (!isPortrait) {
      const s = Math.min(this.viewW / WORLD_W, this.viewH / WORLD_H);
      this.cam.scale = s;
      this.cam.x += (WORLD_W * 0.5 - this.cam.x) * Math.min(1, dt * 8);
      this.cam.y += (WORLD_H * 0.5 - this.cam.y) * Math.min(1, dt * 8);
    } else {
      const targetScale = Math.max(this.viewH / (WORLD_H * 1.06), this.viewW / 860);
      this.cam.scale = targetScale;
      const halfW = this.viewW / (2 * targetScale);
      const halfH = this.viewH / (2 * targetScale);
      const minX = Math.min(WORLD_W / 2, halfW);
      const maxX = Math.max(WORLD_W / 2, WORLD_W - halfW);
      const minY = Math.min(WORLD_H / 2, halfH);
      const maxY = Math.max(WORLD_H / 2, WORLD_H - halfH);
      const tx = Math.max(minX, Math.min(maxX, this.engine.sub.x + this.engine.sub.facing * 45));
      const ty = Math.max(minY, Math.min(maxY, this.engine.sub.y));
      this.cam.x += (tx - this.cam.x) * Math.min(1, dt * 5.2);
      this.cam.y += (ty - this.cam.y) * Math.min(1, dt * 5.2);
    }
  }

  screenToWorld(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const wx = (sx - this.viewW * 0.5) / this.cam.scale + this.cam.x;
    const wy = (sy - this.viewH * 0.5) / this.cam.scale + this.cam.y;
    return { x: wx, y: wy };
  }

  render(dt) {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    if (this.mode === 'home') {
      this._renderHomeScene(ctx);
    } else {
      this._updateCamera(dt);
      this._renderGameScene(ctx);
    }

    ctx.restore();
  }

  _drawCachedBg(ctx, imgKey, tint = null) {
    const cached = this._ensureBgCache(imgKey, tint);
    if (cached) {
      // Copie 1:1 en pixels natifs (zéro rééchantillonnage GPU sur 2560x1440 -> +20 FPS !)
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(cached, 0, 0);
      ctx.restore();
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, this.viewH);
      grad.addColorStop(0, '#0a6c8e');
      grad.addColorStop(1, '#042240');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.viewW, this.viewH);
    }
  }

  _renderHomeScene(ctx) {
    const t = this.engine.time;
    const w = this.viewW;
    const h = this.viewH;

    this._drawCachedBg(ctx, 'bgHome', null);
    this._drawSunbeams(ctx, w, h, t, 'rgba(205, 255, 255, 0.15)');
    this._drawSurfaceCaustics(ctx, w, h, t);

    // 5 espèces marines originales Pixar vivantes sur l'accueil (ZERO clone Némo !)
    for (let i = 0; i < HOME_FAUNA_SHOWCASE.length; i++) {
      const item = HOME_FAUNA_SHOWCASE[i];
      const img = this.images[item.species];
      if (!img || !img.complete || img.naturalWidth === 0) continue;
      const rawX = ((t * item.speed * item.dir + item.offset) % (w + 260) + (w + 260)) % (w + 260) - 130;
      const fy = h * item.yFrac + Math.sin(t * 2.0 + i * 1.7) * 16;
      const fw = Math.min(w, h) * item.sizeFrac;
      const fh = fw * (img.naturalHeight / img.naturalWidth);
      ctx.save();
      ctx.translate(rawX, fy);
      const wag = 1 + Math.sin(t * 6.5 + i * 2.1) * 0.045;
      ctx.rotate(Math.cos(t * 2.0 + i * 1.7) * 0.06 * item.dir);
      ctx.scale(item.dir * wag, 1 / Math.sqrt(wag));
      ctx.drawImage(img, -fw / 2, -fh / 2, fw, fh);
      ctx.restore();
    }

    // Sous-marin héros flottant doucement au centre lumineux de l'accueil
    const subImg = this.images.submarine;
    if (subImg && subImg.complete && subImg.naturalWidth > 0) {
      const subW = Math.min(w * 0.40, h * 0.44, 340);
      const subH = subW * (subImg.naturalHeight / subImg.naturalWidth);
      const sx = w * 0.46 + Math.sin(t * 0.85) * 16;
      const sy = h * 0.48 + Math.sin(t * 1.65) * 10;

      ctx.save();
      ctx.translate(sx + subW * 0.26, sy + subH * 0.02);
      const beam = ctx.createRadialGradient(0, 0, 8, subW * 0.42, 0, subW * 0.72);
      beam.addColorStop(0, 'rgba(255, 250, 200, 0.30)');
      beam.addColorStop(1, 'rgba(120, 245, 255, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(subW * 0.85, -subH * 0.42);
      ctx.lineTo(subW * 0.85, subH * 0.42);
      ctx.lineTo(0, 14);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(Math.sin(t * 1.3) * 0.045);
      ctx.drawImage(subImg, -subW / 2, -subH / 2, subW, subH);
      ctx.restore();
    }

    this._drawHomeBubbles(ctx, w, h, t);
  }

  _drawSunbeams(ctx, w, h, t, color) {
    const beamSpr = this._getSunbeamSprite(color);
    if (!beamSpr) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const sway = Math.sin(t * 0.55 + i * 1.45) * 34;
      const xTop = w * (0.16 + i * 0.22) + sway * 0.35;
      const beamW = w * (0.17 + (i % 2) * 0.05);
      const beamH = h * 0.88;
      const angle = Math.sin(t * 0.42 + i * 1.35) * 0.055;
      ctx.save();
      ctx.translate(xTop, -8);
      ctx.rotate(angle);
      ctx.globalAlpha = 0.82 + Math.sin(t * 0.9 + i * 1.8) * 0.14;
      ctx.drawImage(beamSpr, -beamW * 0.5, 0, beamW, beamH);
      ctx.restore();
    }
    ctx.restore();
  }

  _drawSurfaceCaustics(ctx, w, h, t) {
    const spr = this._causticSprite;
    if (!spr) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const bandH = h * 0.18;
    // Halos caustiques de surface vivants (sprite pré-calculé -> 0 gradient/frame, 60 FPS constants !)
    for (let i = 0; i < 6; i++) {
      const cx = w * (0.08 + i * 0.168) + Math.sin(t * 0.95 + i * 1.65) * 48;
      const cy = bandH * (0.34 + (i % 2) * 0.18) + Math.cos(t * 1.15 + i) * 9;
      const rw = w * (0.20 + (i % 2) * 0.05);
      const rh = bandH * (0.68 + Math.sin(t * 1.4 + i) * 0.12);
      ctx.globalAlpha = 0.42 + Math.sin(t * 1.8 + i * 2.1) * 0.16;
      ctx.drawImage(spr, cx - rw * 0.5, cy - rh * 0.5, rw, rh);
    }
    // Fine ondulation lumineuse aquatique sous la surface
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = '#c8ffff';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    const steps = 14;
    for (let s = 0; s <= steps; s++) {
      const px = (w * s) / steps;
      const py = bandH * 0.28 + Math.sin(t * 2.1 + s * 0.95) * 6 + Math.cos(t * 1.3 + s * 0.5) * 4;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  _drawHomeBubbles(ctx, w, h, t) {
    ctx.save();
    ctx.fillStyle = 'rgba(215, 252, 255, 0.26)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.56)';
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 20; i++) {
      const bx = ((i * 197 + Math.sin(t * 1.2 + i) * 26) % w + w) % w;
      const by = h - (((t * (32 + (i % 5) * 14) + i * 83) % (h + 60)));
      const r = 2.5 + (i % 5) * 2.0;
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  _renderGameScene(ctx) {
    const t = this.engine.time;
    const lvl = this.engine.level;
    const ocean = OCEANS[(lvl?.ocean || 1) - 1] || OCEANS[0];
    const biome = this.engine.biome || getBiomeForLevel(lvl?.id || 1);

    // S'assurer que l'image du biome est chargée
    if (!this.images[biome.bgKey]) {
      this._loadSingleImage(biome.bgKey, biome.bgPath, false);
    }

    // 1) Fond HD spécifique au niveau (30 thèmes différents, pré-caché 60 FPS !)
    this._drawCachedBg(ctx, biome.bgKey, biome.tint);
    this._drawSunbeams(ctx, this.viewW, this.viewH, t, biome.rayColor || ocean.rayColor);
    this._drawSurfaceCaustics(ctx, this.viewW, this.viewH, t);

    // Aurores boréales vivantes sur les biomes polaires
    if (biome.ambientEffect === 'aurora_shimmer') {
      this._drawAuroraCurtains(ctx, this.viewW, this.viewH, t);
    }

    // Repère monde 1600x900
    ctx.save();
    ctx.translate(this.viewW * 0.5, this.viewH * 0.5);
    ctx.scale(this.cam.scale, this.cam.scale);
    ctx.translate(-this.cam.x, -this.cam.y);

    this._drawSeaweeds(ctx, t);
    this._drawBiomeMotes(ctx, t, biome.ambientEffect);
    this._drawCurrents(ctx, t);
    this._drawRocks(ctx, t);
    this._drawGeysers(ctx, t);
    if (this.engine.sanctuary) {
      this._drawSanctuary(ctx, this.engine.sanctuary, t);
    }
    this._drawAmbientFish(ctx, t);
    this._drawInverterCrystals(ctx, t);
    this._drawCoralGatesAndValves(ctx, t);
    this._drawRunes(ctx, t);
    this._drawKeysAndLocks(ctx, t);
    this._drawValves(ctx, t);
    this._drawChests(ctx, t);
    this._drawClams(ctx, t);
    this._drawMines(ctx, t);
    this._drawTurtles(ctx, t);
    this._drawEscorts(ctx, t);
    this._drawRareCreatures(ctx, t);
    this._drawJellyfish(ctx, t);
    if (this.engine.boss && this.engine.boss.coresLeft > 0) {
      this._drawBoss(ctx, this.engine.boss, t);
    }

    if (this.engine.status === 'playing') {
      const nearest = this.engine.getNearestInteractable();
      if (nearest) this._drawTargetReticle(ctx, nearest, t);
      if (lvl?.id === 1 && this.engine.getObjectiveCounts().done === 0) {
        const firstObj = this.engine.getFirstActiveObjective();
        if (firstObj) this._drawTutorialArrow(ctx, firstObj, t);
      }
    }

    this._drawSubmarine(ctx, t);
    this._drawCarriedKey(ctx, t);
    this._drawSonarWaves(ctx);
    this._drawWorldBubbles(ctx);
    this._drawParticles(ctx);

    if (this.engine.status === 'victory') {
      this._drawVictoryCelebration(ctx, this.engine.victoryTime);
    }

    ctx.restore();

    // CORRECTIF CRITIQUE MISSION 11 : Brouillard radial plein écran en coordonnées écran (100 % canvas, ZERO bande horizontale coupée !)
    if (lvl && lvl.fogLevel > 0.05 && this.engine.status !== 'victory') {
      this._drawDeepFogScreenSpace(ctx, lvl.fogLevel, ocean.fogColor);
    }
  }

  _drawAuroraCurtains(ctx, w, h, t) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 3; i++) {
      const x = w * (0.2 + i * 0.3) + Math.sin(t * 0.7 + i * 2.1) * 80;
      const g = ctx.createLinearGradient(x, 0, x + 60, h * 0.42);
      g.addColorStop(0, i % 2 === 0 ? 'rgba(84, 255, 208, 0.16)' : 'rgba(148, 130, 255, 0.14)');
      g.addColorStop(1, 'rgba(60, 200, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, h * 0.16, w * 0.22, h * 0.22, Math.sin(t * 0.5 + i) * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawBiomeMotes(ctx, t, effect) {
    ctx.save();
    for (const m of this.engine.ambientMotes) {
      const tw = 0.55 + Math.sin(t * 3.1 + m.phase) * 0.45;
      const a = m.alpha * tw;
      if (effect === 'thermal_embers') {
        ctx.fillStyle = `rgba(255, 168, 72, ${a})`;
      } else if (effect === 'plankton_glow') {
        ctx.fillStyle = `rgba(116, 248, 255, ${a})`;
      } else if (effect === 'golden_dust') {
        ctx.fillStyle = `rgba(255, 228, 122, ${a})`;
      } else if (effect === 'arctic_snow') {
        ctx.fillStyle = `rgba(225, 248, 255, ${a * 0.85})`;
      } else if (effect === 'kelp_spores') {
        ctx.fillStyle = `rgba(182, 255, 138, ${a})`;
      } else if (effect === 'aurora_shimmer') {
        ctx.fillStyle = `rgba(138, 255, 224, ${a})`;
      } else {
        ctx.fillStyle = `rgba(220, 252, 255, ${a * 0.78})`;
      }
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r * (0.75 + tw * 0.35), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawSeaweeds(ctx, t) {
    ctx.save();
    // Base prolongée sous WORLD_H (+140) pour que les algues restent enracinées dans le sable même en cadrage iPhone Portrait !
    const baseY = WORLD_H + 140;
    for (const sw of this.engine.seaweeds) {
      for (let b = 0; b < 2; b++) {
        const bx = sw.x + (b - 0.5) * 18;
        const bh = sw.h * (0.68 + b * 0.24) + 120;
        const sway = Math.sin(t * 1.9 + sw.phase + b) * 18;
        const tipY = baseY - bh;
        ctx.fillStyle = `hsla(${sw.hue + b * 10}, 56%, ${24 + b * 7}%, 0.36)`;
        ctx.beginPath();
        ctx.moveTo(bx - 8, baseY);
        ctx.quadraticCurveTo(bx - 12 + sway * 0.45, baseY - bh * 0.52, bx + sway, tipY);
        ctx.quadraticCurveTo(bx + 12 + sway * 0.45, baseY - bh * 0.52, bx + 8, baseY);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _drawCurrents(ctx, t) {
    ctx.save();
    for (const c of this.engine.currents) {
      if (!c.active) continue;
      const dir = c.vx >= 0 ? 1 : -1;
      const isInverted = c.invertedTimer > 0;
      const isThermal = Boolean(c.thermal) && !isInverted;
      const grad = ctx.createLinearGradient(c.x, c.y, c.x + c.w, c.y);
      if (isInverted) {
        grad.addColorStop(0, 'rgba(84, 255, 214, 0.05)');
        grad.addColorStop(0.5, 'rgba(84, 255, 224, 0.34)');
        grad.addColorStop(1, 'rgba(84, 255, 214, 0.05)');
      } else {
        grad.addColorStop(0, isThermal ? 'rgba(255, 168, 84, 0.04)' : 'rgba(92, 236, 255, 0.02)');
        grad.addColorStop(0.5, isThermal ? 'rgba(255, 194, 96, 0.28)' : 'rgba(118, 246, 255, 0.22)');
        grad.addColorStop(1, isThermal ? 'rgba(255, 168, 84, 0.04)' : 'rgba(92, 236, 255, 0.02)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(c.x, c.y, c.w, c.h, 36);
      ctx.fill();

      ctx.strokeStyle = isInverted ? 'rgba(175, 255, 238, 0.85)' : (isThermal ? 'rgba(255, 232, 165, 0.72)' : 'rgba(205, 252, 255, 0.55)');
      ctx.lineWidth = isInverted ? 3.5 : 3;
      for (let row = 0; row < 3; row++) {
        const ry = c.y + c.h * (0.25 + row * 0.25);
        const offset = ((t * 175 * dir + row * 70) % c.w + c.w) % c.w;
        const sx = c.x + offset;
        ctx.beginPath();
        ctx.moveTo(sx - dir * 18, ry - 9);
        ctx.lineTo(sx, ry);
        ctx.lineTo(sx - dir * 18, ry + 9);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  _drawRocks(ctx, t) {
    // Tourbillons marins tourbillonnants translucides (remplace tout rocher vectoriel plat flottant !
    // Repoussent physiquement le sous-marin et servent d'abri naturel contre la méduse chasseuse.)
    if (!this.engine.rocks || !this.engine.rocks.length) return;
    ctx.save();
    for (const rk of this.engine.rocks) {
      ctx.save();
      ctx.translate(rk.x, rk.y);
      const r = rk.r || 46;
      const spin = t * (rk.seed % 2 === 0 ? 2.1 : -2.1) + rk.seed;

      // Halo marin profond translucide
      const outer = ctx.createRadialGradient(0, 0, r * 0.12, 0, 0, r * 1.25);
      outer.addColorStop(0.0, 'rgba(6, 42, 74, 0.56)');
      outer.addColorStop(0.55, 'rgba(32, 168, 206, 0.30)');
      outer.addColorStop(0.85, 'rgba(130, 242, 255, 0.16)');
      outer.addColorStop(1.0, 'rgba(84, 224, 255, 0)');
      ctx.fillStyle = outer;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // 3 bras de courant en spirale lumineuse douce
      ctx.rotate(spin);
      for (let arm = 0; arm < 3; arm++) {
        ctx.save();
        ctx.rotate((arm * Math.PI * 2) / 3);
        ctx.strokeStyle = 'rgba(178, 250, 255, 0.54)';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let step = 0; step <= 14; step++) {
          const frac = step / 14;
          const ang = frac * 2.25;
          const rad = r * (0.16 + frac * 0.86);
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (step === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Micro-bulle d'écume en bout de spirale
        const bx = Math.cos(2.05) * r * 0.92;
        const by = Math.sin(2.05) * r * 0.92;
        ctx.fillStyle = 'rgba(225, 255, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Œil calme au centre du tourbillon
      const core = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 0.34);
      core.addColorStop(0, 'rgba(2, 24, 48, 0.72)');
      core.addColorStop(1, 'rgba(28, 128, 168, 0)');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
    ctx.restore();
  }

  _drawCoralGatesAndValves(ctx, t) {
    if (!this.engine.coralGates.length && !this.engine.gateValves.length) return;
    ctx.save();

    // 1) Câbles d'énergie dorés reliant chaque valve à sa grille de corail
    for (const gv of this.engine.gateValves) {
      const gate = this.engine.coralGates.find((g) => g.id === gv.gateId);
      if (!gate) continue;
      ctx.save();
      ctx.strokeStyle = gv.activated ? 'rgba(102, 255, 206, 0.82)' : 'rgba(255, 214, 96, 0.65)';
      ctx.lineWidth = gv.activated ? 5 : 3.5;
      ctx.setLineDash([12, 10]);
      ctx.lineDashOffset = -t * (gv.activated ? 65 : 28);
      ctx.beginPath();
      ctx.moveTo(gv.x, gv.y);
      ctx.lineTo(gate.x, gate.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 2) Grilles/barrières de corail protégeant une cible
    for (const gate of this.engine.coralGates) {
      const closedAmt = 1 - gate.openAnim;
      if (closedAmt < 0.04) continue;
      const r = gate.r || 88;
      ctx.save();
      ctx.translate(gate.x, gate.y);
      ctx.globalAlpha = closedAmt;

      const flash = gate.bounceFlash > 0;
      const dome = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 1.15);
      dome.addColorStop(0, flash ? 'rgba(255, 92, 108, 0.26)' : 'rgba(255, 214, 92, 0.14)');
      dome.addColorStop(0.8, flash ? 'rgba(255, 92, 108, 0.45)' : 'rgba(255, 178, 66, 0.36)');
      dome.addColorStop(1, 'rgba(255, 160, 50, 0)');
      ctx.fillStyle = dome;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Barreaux sculptés corail-or en arc
      ctx.strokeStyle = flash ? '#ff7c88' : '#ffd86b';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = flash ? 'rgba(255, 140, 150, 0.9)' : 'rgba(255, 224, 128, 0.85)';
      ctx.lineWidth = 4.5;
      for (let k = -2; k <= 2; k++) {
        const xOff = k * (r * 0.32);
        const span = Math.sqrt(Math.max(0, r * r - xOff * xOff));
        ctx.beginPath();
        ctx.moveTo(xOff, -span);
        ctx.lineTo(xOff, span);
        ctx.stroke();
      }

      // Petit cadenas doré au sommet de la grille
      ctx.fillStyle = '#ffd966';
      ctx.strokeStyle = '#5c2d06';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-14, -r - 12, 28, 22, 5);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -r - 12, 9, Math.PI, 0);
      ctx.stroke();
      ctx.restore();
    }

    // 3) Valves dorées d'ouverture de grille
    for (const gv of this.engine.gateValves) {
      ctx.save();
      ctx.translate(gv.x, gv.y);

      const aura = ctx.createRadialGradient(0, 0, 8, 0, 0, 62);
      aura.addColorStop(0, gv.activated ? 'rgba(92, 255, 196, 0.56)' : 'rgba(255, 220, 88, 0.56)');
      aura.addColorStop(1, 'rgba(255, 200, 60, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.fill();

      // Compte à rebours circulaire si valve temporisée
      if (gv.activated && gv.timerMax && gv.timerLeft > 0) {
        const frac = gv.timerLeft / gv.timerMax;
        ctx.strokeStyle = '#78ffdc';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(0, 0, 48, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
        ctx.stroke();
      }

      ctx.rotate(gv.spinAngle);
      ctx.strokeStyle = gv.activated ? '#62ffb8' : '#ffd85c';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.strokeStyle = gv.activated ? '#b4ffde' : '#fff0a8';
        ctx.lineWidth = 5.5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 32, Math.sin(a) * 32);
        ctx.stroke();
      }
      ctx.fillStyle = gv.activated ? '#9affd6' : '#ff9f42';
      ctx.strokeStyle = '#4a2204';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  _drawRunes(ctx, t) {
    if (!this.engine.runes.length) return;
    ctx.save();
    const sorted = [...this.engine.runes].sort((a, b) => a.order - b.order);

    // Liens lumineux entre runes 1 -> 2 -> 3
    for (let i = 0; i < sorted.length - 1; i++) {
      const a = sorted[i];
      const b = sorted[i + 1];
      ctx.strokeStyle = (a.lit && b.lit) ? 'rgba(116, 255, 224, 0.88)' : 'rgba(255, 224, 128, 0.38)';
      ctx.lineWidth = (a.lit && b.lit) ? 5 : 3;
      ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -t * 36;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    for (const rn of sorted) {
      const isNext = !rn.lit && rn.order === this.engine.runeNextOrder;
      const pulse = 1 + Math.sin(t * 5.2 + rn.phase) * (isNext ? 0.08 : 0.03);
      ctx.save();
      ctx.translate(rn.x, rn.y);
      ctx.scale(pulse, pulse);

      const aura = ctx.createRadialGradient(0, 0, 10, 0, 0, 58);
      if (rn.wrongFlash > 0) {
        aura.addColorStop(0, 'rgba(255, 76, 92, 0.72)');
        aura.addColorStop(1, 'rgba(255, 76, 92, 0)');
      } else if (rn.lit) {
        aura.addColorStop(0, 'rgba(104, 255, 218, 0.68)');
        aura.addColorStop(1, 'rgba(104, 255, 218, 0)');
      } else if (isNext) {
        aura.addColorStop(0, 'rgba(255, 228, 96, 0.66)');
        aura.addColorStop(1, 'rgba(255, 210, 60, 0)');
      } else {
        aura.addColorStop(0, 'rgba(128, 220, 255, 0.36)');
        aura.addColorStop(1, 'rgba(128, 220, 255, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 58, 0, Math.PI * 2);
      ctx.fill();

      // Médaillon perle sculpté or
      const g = ctx.createRadialGradient(-10, -10, 4, 0, 0, 34);
      if (rn.wrongFlash > 0) {
        g.addColorStop(0, '#ffd4d8'); g.addColorStop(1, '#b82234');
      } else if (rn.lit) {
        g.addColorStop(0, '#e6fff8'); g.addColorStop(0.55, '#3be2b8'); g.addColorStop(1, '#0e6e62');
      } else {
        g.addColorStop(0, '#fff7cc'); g.addColorStop(0.55, '#2c86b8'); g.addColorStop(1, '#0c365c');
      }
      ctx.fillStyle = g;
      ctx.strokeStyle = rn.lit ? '#9cffde' : (isNext ? '#ffe46e' : '#c69a42');
      ctx.lineWidth = isNext ? 5 : 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Chiffre lumineux 1, 2, 3
      ctx.font = '900 32px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#361a02';
      ctx.fillText(String(rn.order), 1.5, 2.5);
      ctx.fillStyle = '#fff9d6';
      ctx.fillText(String(rn.order), 0, 1);
      ctx.restore();
    }
    ctx.restore();
  }

  _drawKeysAndLocks(ctx, t) {
    if (!this.engine.puzzleKeys.length && !this.engine.locks.length) return;
    ctx.save();

    // Serrures / Socles
    for (const lk of this.engine.locks) {
      ctx.save();
      ctx.translate(lk.x, lk.y);
      const aura = ctx.createRadialGradient(0, 0, 8, 0, 0, 62);
      aura.addColorStop(0, lk.unlocked ? 'rgba(98, 255, 206, 0.54)' : 'rgba(255, 214, 92, 0.56)');
      aura.addColorStop(1, 'rgba(255, 214, 92, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = lk.unlocked ? '#1a7a68' : '#3a2208';
      ctx.strokeStyle = lk.unlocked ? '#8cffda' : '#ffd866';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-28, -28, 56, 56, 14);
      ctx.fill();
      ctx.stroke();

      // Trou de serrure ou coche ouverte
      if (lk.unlocked) {
        ctx.strokeStyle = '#b4ffe6';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-12, 2);
        ctx.lineTo(-2, 12);
        ctx.lineTo(14, -10);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#ffe482';
        ctx.beginPath();
        ctx.arc(0, -6, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-5, 0);
        ctx.lineTo(5, 0);
        ctx.lineTo(8, 16);
        ctx.lineTo(-8, 16);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Clés dorées au sol (non encore portées)
    for (const pk of this.engine.puzzleKeys) {
      if (pk.carried || pk.used) continue;
      if (!pk.revealed) {
        this._drawHiddenShimmer(ctx, pk.x, pk.y, t);
        continue;
      }
      this._drawGoldenKeySprite(ctx, pk.x, pk.y + Math.sin(t * 3.2 + pk.phase) * 7, 1.0, t);
    }
    ctx.restore();
  }

  _drawCarriedKey(ctx, t) {
    if (!this.engine.sub.carriedKeyId) return;
    const pk = this.engine.puzzleKeys.find((k) => k.id === this.engine.sub.carriedKeyId && k.carried && !k.used);
    if (!pk) return;
    this._drawGoldenKeySprite(ctx, pk.x, pk.y, 0.85, t);
  }

  _drawGoldenKeySprite(ctx, x, y, sc, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc, sc);
    ctx.rotate(Math.sin(t * 2.8) * 0.14);

    const g = ctx.createRadialGradient(0, 0, 6, 0, 0, 50);
    g.addColorStop(0, 'rgba(255, 236, 122, 0.68)');
    g.addColorStop(1, 'rgba(255, 210, 60, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 50, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#5c2e04';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-16, 0, 14, 0, Math.PI * 2);
    ctx.moveTo(-2, 0);
    ctx.lineTo(30, 0);
    ctx.moveTo(18, 0);
    ctx.lineTo(18, 12);
    ctx.moveTo(28, 0);
    ctx.lineTo(28, 14);
    ctx.stroke();

    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.arc(-16, 0, 14, 0, Math.PI * 2);
    ctx.moveTo(-2, 0);
    ctx.lineTo(30, 0);
    ctx.moveTo(18, 0);
    ctx.lineTo(18, 12);
    ctx.moveTo(28, 0);
    ctx.lineTo(28, 14);
    ctx.stroke();
    ctx.restore();
  }

  _drawInverterCrystals(ctx, t) {
    if (!this.engine.inverterCrystals.length) return;
    ctx.save();
    for (const ic of this.engine.inverterCrystals) {
      const active = ic.invertedTimer > 0;
      const pulse = 1 + Math.sin(t * 4.5 + ic.phase) * 0.06;
      ctx.save();
      ctx.translate(ic.x, ic.y);

      const aura = ctx.createRadialGradient(0, 0, 8, 0, 0, 68 * pulse);
      if (active) {
        aura.addColorStop(0, 'rgba(104, 255, 230, 0.72)');
        aura.addColorStop(1, 'rgba(84, 240, 255, 0)');
      } else {
        aura.addColorStop(0, 'rgba(182, 118, 255, 0.62)');
        aura.addColorStop(1, 'rgba(130, 72, 255, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 68 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Arc compte à rebours 8 secondes quand inversé
      if (active) {
        const frac = ic.invertedTimer / ic.duration;
        ctx.strokeStyle = '#84ffea';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(0, 0, 48, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
        ctx.stroke();
      }

      // Cristal losange facetté
      const cg = ctx.createLinearGradient(-16, -34, 18, 34);
      if (active) {
        cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.45, '#68ffe8'); cg.addColorStop(1, '#128c88');
      } else {
        cg.addColorStop(0, '#f0d8ff'); cg.addColorStop(0.45, '#b66dff'); cg.addColorStop(1, '#4c1e92');
      }
      ctx.fillStyle = cg;
      ctx.strokeStyle = active ? '#e4fff8' : '#e0b8ff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -36);
      ctx.lineTo(22, 0);
      ctx.lineTo(0, 36);
      ctx.lineTo(-22, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Reflet interne facette
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.lineTo(4, 0);
      ctx.lineTo(0, 32);
      ctx.stroke();

      ctx.font = '900 13px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff5c8';
      ctx.fillText(active ? '⇄ OK' : '◎ SONAR', 0, 52);
      ctx.restore();
    }
    ctx.restore();
  }

  _drawLockShieldIfNeeded(ctx, obj, t) {
    if (!this.engine.isTargetLocked(obj) || obj.gateId) return; // gateId a déjà sa grille corail
    ctx.save();
    ctx.translate(obj.x, obj.y);
    const pulse = 1 + Math.sin(t * 4.5) * 0.05;
    const g = ctx.createRadialGradient(0, 0, 26, 0, 0, 74 * pulse);
    g.addColorStop(0, 'rgba(182, 130, 255, 0.08)');
    g.addColorStop(0.75, 'rgba(182, 130, 255, 0.34)');
    g.addColorStop(1, 'rgba(182, 130, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 74 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(220, 178, 255, 0.88)';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, 62, t, t + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  _drawGeysers(ctx, t) {
    ctx.save();
    for (const g of this.engine.geysers) {
      const colGrad = ctx.createLinearGradient(g.x, g.y + 18, g.x, g.y - 255);
      colGrad.addColorStop(0, 'rgba(84, 248, 255, 0.36)');
      colGrad.addColorStop(0.55, 'rgba(104, 246, 255, 0.14)');
      colGrad.addColorStop(1, 'rgba(104, 246, 255, 0)');
      ctx.fillStyle = colGrad;
      ctx.beginPath();
      ctx.moveTo(g.x - g.r * 0.52, g.y + 16);
      ctx.lineTo(g.x - g.r * 0.92, g.y - 250);
      ctx.lineTo(g.x + g.r * 0.92, g.y - 250);
      ctx.lineTo(g.x + g.r * 0.52, g.y + 16);
      ctx.closePath();
      ctx.fill();

      const baseGlow = ctx.createRadialGradient(g.x, g.y + 14, 4, g.x, g.y + 14, g.r * 0.85);
      baseGlow.addColorStop(0, 'rgba(170, 255, 255, 0.88)');
      baseGlow.addColorStop(0.45, 'rgba(42, 198, 224, 0.52)');
      baseGlow.addColorStop(1, 'rgba(20, 120, 160, 0)');
      ctx.fillStyle = baseGlow;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y + 14, g.r * 0.85, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 8; i++) {
        const prog = ((t * 0.72 + i * 0.125 + g.phase) % 1);
        const bx = g.x + Math.sin(t * 4.2 + i * 2.1) * (10 + prog * 26);
        const by = g.y + 10 - prog * 250;
        const br = (4 + (i % 3) * 2.4) * (1 - prog * 0.35);
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 255, 255, ${(1 - prog) * 0.62})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - prog) * 0.88})`;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      ctx.font = '900 18px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#063954';
      ctx.fillText('O₂ ↑', g.x + 1, g.y - 12 + Math.sin(t * 3 + g.phase) * 4);
      ctx.fillStyle = '#dcffff';
      ctx.fillText('O₂ ↑', g.x, g.y - 14 + Math.sin(t * 3 + g.phase) * 4);
    }
    ctx.restore();
  }

  _drawAmbientFish(ctx, t) {
    for (const f of this.engine.ambientFish) {
      const img = this.images[f.species] || this.images.angelfish;
      if (!img || !img.complete || img.naturalWidth === 0) continue;
      const dir = f.vx >= 0 ? 1 : -1;
      const baseW = f.species === 'manta' ? 148 : f.species === 'dolphin' ? 136 : f.species === 'seahorse' ? 76 : 112;
      const w = baseW * f.scale;
      const h = w * (img.naturalHeight / img.naturalWidth);

      // Animation organique spécifique à chaque espèce (ZERO aplatissement feuille de papier !)
      let rot = 0;
      let sx = 1;
      let sy = 1;
      if (f.species === 'hermitcrab') {
        rot = Math.sin(t * 8.5 + f.phase) * 0.07;
        sy = 1 + Math.abs(Math.sin(t * 8.5 + f.phase)) * 0.04;
      } else if (f.species === 'manta') {
        const flap = Math.sin(t * 3.8 + f.phase);
        rot = flap * 0.06 * dir;
        sy = 1 + flap * 0.075;
        sx = 1 - flap * 0.03;
      } else if (f.species === 'octopus') {
        const pulse = Math.sin(t * 4.5 + f.phase);
        sx = 1 + pulse * 0.06;
        sy = 1 - pulse * 0.06;
        rot = Math.cos(t * 2.2 + f.phase) * 0.08;
      } else if (f.species === 'seahorse') {
        rot = Math.sin(t * 2.6 + f.phase) * 0.08 * dir;
        sy = 1 + Math.sin(t * 4.2 + f.phase) * 0.04;
      } else {
        const wag = 1 + Math.sin(t * 7.5 + f.phase) * 0.055;
        sx = wag;
        sy = 1 / Math.sqrt(wag);
        rot = Math.cos(t * f.freq + f.phase) * 0.06 * dir;
      }

      ctx.save();
      ctx.translate(f.x, f.y);

      // Halo bioluminescent doux sur la lanterne du poisson-lanterne
      if (f.species === 'lanternfish') {
        const lx = dir * w * 0.40;
        const ly = -h * 0.16;
        const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 42);
        lg.addColorStop(0, 'rgba(130, 255, 240, 0.72)');
        lg.addColorStop(1, 'rgba(80, 220, 255, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(lx, ly, 42, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.rotate(rot);
      ctx.scale(dir * sx, sy);
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
    }
  }

  _drawChests(ctx, t) {
    const img = this.images.chest;
    if (!img || !img.complete || img.naturalWidth === 0) return;
    for (const c of this.engine.chests) {
      if (c.collected) continue;
      if (!c.revealed) {
        this._drawHiddenShimmer(ctx, c.x, c.y, t);
        continue;
      }
      const bob = Math.sin(t * 2.4 + c.phase) * 5;
      const w = 104;
      const h = w * (img.naturalHeight / img.naturalWidth);
      ctx.save();
      ctx.translate(c.x, c.y + bob);
      const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, 72);
      glow.addColorStop(0, 'rgba(255, 228, 110, 0.48)');
      glow.addColorStop(1, 'rgba(255, 210, 60, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 72, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
      this._drawLockShieldIfNeeded(ctx, c, t);
    }
  }

  _drawClams(ctx, t) {
    const img = this.images.clam;
    if (!img || !img.complete || img.naturalWidth === 0) return;
    for (const p of this.engine.clams) {
      if (p.collected) continue;
      if (!p.revealed) {
        this._drawHiddenShimmer(ctx, p.x, p.y, t);
        continue;
      }
      const w = 112;
      const h = w * (img.naturalHeight / img.naturalWidth);
      ctx.save();
      ctx.translate(p.x, p.y);

      if (p.isOpen) {
        const pulse = 0.85 + Math.sin(t * 5.2) * 0.15;
        const glow = ctx.createRadialGradient(0, 4, 8, 0, 4, 78 * pulse);
        glow.addColorStop(0, 'rgba(225, 255, 255, 0.70)');
        glow.addColorStop(0.5, 'rgba(98, 240, 255, 0.28)');
        glow.addColorStop(1, 'rgba(98, 240, 255, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 4, 78 * pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      const sy = 0.56 + p.openAmount * 0.44;
      const sx = 1.12 - p.openAmount * 0.12;
      ctx.scale(sx, sy);
      if (!p.isOpen) ctx.globalAlpha = 0.72;
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = p.isOpen ? 'rgba(180, 255, 255, 0.78)' : 'rgba(255, 146, 128, 0.58)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y + 4, 54, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p.openAmount);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawTurtles(ctx, t) {
    for (const tr of this.engine.turtles) {
      if (!tr.revealed && !tr.rescued) {
        this._drawHiddenShimmer(ctx, tr.x, tr.y, t);
        continue;
      }
      const img = tr.species === 'dolphin' ? (this.images.dolphin || this.images.turtle) : this.images.turtle;
      if (!img || !img.complete || img.naturalWidth === 0) continue;

      const flap = Math.sin(tr.phase * 1.45);
      const bob = Math.sin(tr.phase) * 7;
      const w = tr.species === 'dolphin' ? 142 : 132;
      const h = w * (img.naturalHeight / img.naturalWidth);
      const dir = tr.rescued ? (tr.vx >= 0 ? 1 : -1) : 1;

      ctx.save();
      ctx.translate(tr.x, tr.y + bob);
      ctx.rotate(flap * 0.07 * dir);
      ctx.scale(dir * (1 + flap * 0.045), 1 - flap * 0.045);
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();

      // VRAI FILET DE PÊCHE EN CORDE 3D IRRÉGULIER (zéro cercle géométrique !)
      const netImg = this.images.ropeNet;
      if (!tr.rescued) {
        ctx.save();
        ctx.translate(tr.x, tr.y + bob);
        const sway = Math.sin(t * 2.2 + tr.phase);
        ctx.rotate(sway * 0.055);
        ctx.scale(1 + sway * 0.028, 1 - sway * 0.022);
        if (netImg && netImg.complete && netImg.naturalWidth > 0) {
          const nw = tr.species === 'dolphin' ? 176 : 164;
          const nh = nw * (netImg.naturalHeight / netImg.naturalWidth);
          ctx.drawImage(netImg, -nw / 2, -nh / 2, nw, nh);
        }
        ctx.restore();
      } else if (tr.netTearTimer > 0 && netImg && netImg.complete && netImg.naturalWidth > 0) {
        // Animation de déchirure organique du filet en deux moitiés qui s'écartent quand la Pince coupe !
        const p = 1 - tr.netTearTimer / 0.68;
        const nw = tr.species === 'dolphin' ? 176 : 164;
        const nh = nw * (netImg.naturalHeight / netImg.naturalWidth);
        const sw = netImg.naturalWidth;
        const sh = netImg.naturalHeight;
        const spread = p * 74;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - p);
        // Moitié gauche déchirée
        ctx.save();
        ctx.translate(tr.x - spread, tr.y + bob + p * 22);
        ctx.rotate(-p * 0.42);
        ctx.drawImage(netImg, 0, 0, sw * 0.52, sh, -nw * 0.5, -nh * 0.5, nw * 0.52, nh);
        ctx.restore();
        // Moitié droite déchirée
        ctx.save();
        ctx.translate(tr.x + spread, tr.y + bob + p * 26);
        ctx.rotate(p * 0.44);
        ctx.drawImage(netImg, sw * 0.48, 0, sw * 0.52, sh, -nw * 0.02, -nh * 0.5, nw * 0.52, nh);
        ctx.restore();
        ctx.restore();
      }
      this._drawLockShieldIfNeeded(ctx, tr, t);
    }
  }

  _drawMines(ctx, t) {
    ctx.save();
    for (const m of this.engine.mines) {
      // Chaîne d'ancrage vers le fond marin
      ctx.strokeStyle = m.defused ? 'rgba(110, 235, 210, 0.45)' : 'rgba(62, 54, 48, 0.78)';
      ctx.lineWidth = 5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(m.x, m.y + m.radius * 0.7);
      ctx.lineTo(m.x + Math.sin(m.phase) * 10, WORLD_H);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(Math.sin(m.phase * 0.8) * 0.08);

      // Halo d'alerte ou de neutralisation
      const pulse = 0.5 + 0.5 * Math.sin(t * 5.2 + m.phase);
      const aura = ctx.createRadialGradient(0, 0, 12, 0, 0, m.radius + 26);
      if (m.defused) {
        aura.addColorStop(0, 'rgba(92, 255, 214, 0.48)');
        aura.addColorStop(1, 'rgba(92, 255, 214, 0)');
      } else {
        aura.addColorStop(0, `rgba(255, 86, 72, ${0.32 + pulse * 0.25})`);
        aura.addColorStop(1, 'rgba(255, 62, 50, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, m.radius + 26, 0, Math.PI * 2);
      ctx.fill();

      // Pointes métalliques autour de la mine
      const spikes = 8;
      for (let i = 0; i < spikes; i++) {
        const a = (i * Math.PI * 2) / spikes;
        ctx.save();
        ctx.rotate(a);
        ctx.fillStyle = m.defused ? '#47c9aa' : '#6c5a46';
        ctx.strokeStyle = '#241b12';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(m.radius * 0.68, -6);
        ctx.lineTo(m.radius * 1.06, 0);
        ctx.lineTo(m.radius * 0.68, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Corps sphérique en métal/laiton vieilli
      const bodyGrad = ctx.createRadialGradient(-12, -12, 6, 0, 0, m.radius * 0.82);
      if (m.defused) {
        bodyGrad.addColorStop(0, '#a8ffea');
        bodyGrad.addColorStop(0.55, '#2b9c88');
        bodyGrad.addColorStop(1, '#124a46');
      } else {
        bodyGrad.addColorStop(0, '#8d7d6e');
        bodyGrad.addColorStop(0.55, '#3b373c');
        bodyGrad.addColorStop(1, '#18181f');
      }
      ctx.fillStyle = bodyGrad;
      ctx.strokeStyle = m.defused ? '#d8fff4' : '#c89b44';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, m.radius * 0.78, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Voyant lumineux central
      ctx.fillStyle = m.defused ? '#92ffda' : (pulse > 0.45 ? '#ff4a5e' : '#8e1b28');
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();

      if (m.defused) {
        ctx.strokeStyle = '#073b2e';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.lineTo(-1, 5);
        ctx.lineTo(7, -5);
        ctx.stroke();
      }

      ctx.restore();
    }
    ctx.restore();
  }

  _drawSanctuary(ctx, sanc, t) {
    ctx.save();
    ctx.translate(sanc.x, sanc.y);
    const pulse = 1 + Math.sin(t * 3.4) * 0.06;

    // Halo lumineux du portail sanctuaire
    const glow = ctx.createRadialGradient(0, 0, 16, 0, 0, sanc.r * 1.45 * pulse);
    glow.addColorStop(0, 'rgba(130, 255, 240, 0.56)');
    glow.addColorStop(0.55, 'rgba(255, 224, 102, 0.24)');
    glow.addColorStop(1, 'rgba(84, 240, 255, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, sanc.r * 1.45 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Double anneau doré gravé
    ctx.strokeStyle = '#ffe074';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(0, 0, sanc.r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#7cf8ff';
    ctx.lineWidth = 4;
    ctx.setLineDash([16, 12]);
    ctx.save();
    ctx.rotate(t * 0.9);
    ctx.beginPath();
    ctx.arc(0, 0, sanc.r * 0.80, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.setLineDash([]);

    ctx.font = '900 18px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    // Mot traduit dans les 31 langues (06/12) — avant : « SANCTUAIRE » en français pour tout le monde
    const sancLabel = this.labels?.sanctuary || '✦ SANCTUAIRE ✦';
    ctx.fillStyle = '#043248';
    ctx.fillText(sancLabel, 1, sanc.r + 25);
    ctx.fillStyle = '#fff5b8';
    ctx.fillText(sancLabel, 0, sanc.r + 24);
    ctx.restore();
  }

  _drawEscorts(ctx, t) {
    for (const e of this.engine.escorts) {
      const img = this.images[e.species] || this.images.dolphin;
      if (!img || !img.complete || img.naturalWidth === 0) continue;

      const w = 136;
      const h = w * (img.naturalHeight / img.naturalWidth);
      const bob = Math.sin(e.phase) * 6;

      ctx.save();
      ctx.translate(e.x, e.y + bob);

      // Aura de compagnon
      const aura = ctx.createRadialGradient(0, 0, 12, 0, 0, 74);
      aura.addColorStop(0, e.arrived ? 'rgba(116, 255, 206, 0.52)' : (e.following ? 'rgba(112, 248, 255, 0.45)' : 'rgba(255, 224, 110, 0.45)'));
      aura.addColorStop(1, 'rgba(84, 240, 255, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0, Math.PI * 2);
      ctx.fill();

      const wag = 1 + Math.sin(t * 6 + e.phase) * 0.045;
      ctx.rotate(Math.sin(e.phase) * 0.06 * e.facing);
      ctx.scale(e.facing * wag, 1 / Math.sqrt(wag));
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();

      // Badge au-dessus du compagnon
      if (!e.arrived) {
        ctx.save();
        ctx.font = '900 20px "Trebuchet MS", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = e.following ? '#88ffea' : '#ffe278';
        ctx.fillText(e.following ? '♥' : '!', e.x, e.y - 54 + Math.sin(t * 5) * 4);
        ctx.restore();
      }
    }
  }

  _drawValves(ctx, t) {
    ctx.save();
    for (const v of this.engine.valves) {
      ctx.save();
      ctx.translate(v.x, v.y);

      const aura = ctx.createRadialGradient(0, 0, 10, 0, 0, 68);
      if (v.closed) {
        aura.addColorStop(0, 'rgba(92, 255, 190, 0.48)');
        aura.addColorStop(1, 'rgba(92, 255, 190, 0)');
      } else {
        const p = 0.5 + 0.5 * Math.sin(t * 6 + v.phase);
        aura.addColorStop(0, `rgba(255, 196, 78, ${0.40 + p * 0.25})`);
        aura.addColorStop(1, 'rgba(255, 148, 52, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.fill();

      // Socle tuyau laiton
      ctx.fillStyle = '#6c4920';
      ctx.strokeStyle = '#ffd978';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-24, 24, 48, 34, 8);
      ctx.fill();
      ctx.stroke();

      // Roue de valve à 6 rayons
      ctx.rotate(v.spinAngle);
      ctx.strokeStyle = v.closed ? '#58e8a8' : '#ffb842';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#5c2d08';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.strokeStyle = v.closed ? '#88ffca' : '#ffe284';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 36, Math.sin(a) * 36);
        ctx.stroke();
      }

      ctx.fillStyle = v.closed ? '#a6ffd8' : '#ff6b42';
      ctx.strokeStyle = '#3b1e06';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }
    ctx.restore();
  }

  _drawRareCreatures(ctx, t) {
    for (const r of this.engine.rareCreatures) {
      const img = this.images[r.species] || this.images.manta;
      if (!img || !img.complete || img.naturalWidth === 0) continue;

      const w = r.species === 'seahorse' ? 92 : 148;
      const h = w * (img.naturalHeight / img.naturalWidth);

      ctx.save();
      ctx.translate(r.x, r.y);

      // Halo doré d'espèce rare
      const aura = ctx.createRadialGradient(0, 0, 16, 0, 0, 86);
      aura.addColorStop(0, r.scanned ? 'rgba(116, 255, 224, 0.56)' : 'rgba(255, 226, 98, 0.56)');
      aura.addColorStop(1, 'rgba(255, 210, 60, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 86, 0, Math.PI * 2);
      ctx.fill();

      // Viseur photo/scan autour de l'espèce rare
      ctx.strokeStyle = r.scanned ? '#78ffdc' : '#ffe46e';
      ctx.lineWidth = 3.2;
      const box = 58;
      const corner = 16;
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(sx * box, sy * (box - corner));
          ctx.lineTo(sx * box, sy * box);
          ctx.lineTo(sx * (box - corner), sy * box);
          ctx.stroke();
        }
      }

      const wag = 1 + Math.sin(t * 6.5 + r.phase) * 0.05;
      ctx.rotate(Math.sin(r.phase) * 0.07 * r.facing);
      ctx.scale(r.facing * wag, 1 / Math.sqrt(wag));
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
    }
  }

  _drawHiddenShimmer(ctx, x, y, t) {
    const a = 0.16 + Math.sin(t * 3.5 + x) * 0.1;
    ctx.save();
    ctx.strokeStyle = `rgba(128, 240, 255, ${a})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    ctx.arc(x, y, 28 + Math.sin(t * 2.5) * 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  _drawJellyfish(ctx, t) {
    const img = this.images.jellyfish;
    if (!img || !img.complete || img.naturalWidth === 0) return;
    for (const j of this.engine.jellyfish) {
      const pulse = Math.sin(t * 3.6 + j.phase);
      const stunned = j.stunTimer > 0;
      const hunting = !stunned && (j.huntState === 'telegraph' || j.huntState === 'chasing');
      const w = hunting ? 108 : 96;
      const h = w * (img.naturalHeight / img.naturalWidth);

      ctx.save();
      ctx.translate(j.x, j.y);

      // Aura normale ou alerte rouge-magenta pulsée quand la méduse chasse le sous-marin !
      const auraR = hunting ? 92 + Math.sin(t * 14) * 10 : 72;
      const aura = ctx.createRadialGradient(0, -8, 6, 0, 0, auraR);
      if (stunned) {
        aura.addColorStop(0, 'rgba(110, 245, 255, 0.44)');
        aura.addColorStop(1, 'rgba(110, 245, 255, 0)');
      } else if (hunting) {
        aura.addColorStop(0, 'rgba(255, 36, 112, 0.78)');
        aura.addColorStop(0.55, 'rgba(255, 52, 168, 0.36)');
        aura.addColorStop(1, 'rgba(255, 20, 96, 0)');
      } else {
        aura.addColorStop(0, 'rgba(196, 108, 255, 0.50)');
        aura.addColorStop(1, 'rgba(120, 60, 255, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, auraR, 0, Math.PI * 2);
      ctx.fill();

      if (hunting) {
        // Anneau d'alerte chasseuse rouge-magenta
        ctx.strokeStyle = 'rgba(255, 68, 138, 0.92)';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, 64 + Math.sin(t * 16) * 5, t * 4, t * 4 + Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.rotate(stunned ? Math.sin(t * 14) * 0.22 : (hunting ? Math.sin(t * 10) * 0.14 : Math.sin(t * 2.1 + j.phase) * 0.1));
      ctx.scale(1 + pulse * 0.08, 1 - pulse * 0.07);
      if (stunned) ctx.globalAlpha = 0.65;
      ctx.drawImage(img, -w / 2, -h / 2, w, h);

      if (!stunned && (hunting || Math.sin(t * 9 + j.phase) > 0.35)) {
        ctx.strokeStyle = hunting ? 'rgba(255, 118, 182, 0.95)' : 'rgba(155, 250, 255, 0.85)';
        ctx.lineWidth = hunting ? 3 : 2.2;
        ctx.beginPath();
        ctx.moveTo(-26, 22);
        ctx.lineTo(-10, 34);
        ctx.lineTo(8, 24);
        ctx.lineTo(24, 38);
        ctx.stroke();
      }
      ctx.restore();

      // Badge d'alerte ! au-dessus de la méduse chasseuse
      if (hunting) {
        ctx.save();
        const ay = j.y - 68 + Math.sin(t * 14) * 4;
        ctx.fillStyle = '#ff2866';
        ctx.strokeStyle = '#fff2f8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(j.x, ay, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = '900 22px "Trebuchet MS", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.fillText('!', j.x, ay + 1);
        ctx.restore();
      }
    }
  }

  _drawBoss(ctx, boss, t) {
    const img = this.images.jellyfish;
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const pulse = Math.sin(t * 3.1);
    const stunned = boss.stunTimer > 0;
    const w = 188;
    const h = w * (img.naturalHeight / img.naturalWidth);

    ctx.save();
    ctx.translate(boss.x, boss.y);

    const aura = ctx.createRadialGradient(0, -10, 14, 0, 0, 138);
    aura.addColorStop(0, stunned ? 'rgba(110, 252, 255, 0.62)' : 'rgba(232, 92, 255, 0.58)');
    aura.addColorStop(1, 'rgba(140, 40, 255, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 138, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(stunned ? Math.sin(t * 12) * 0.16 : Math.sin(t * 1.8) * 0.08);
    ctx.scale(1 + pulse * 0.08, 1 - pulse * 0.07);
    if (boss.hurtFlash > 0) ctx.globalAlpha = 0.72;
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
    ctx.restore();

    for (let i = 0; i < boss.coresLeft; i++) {
      const ang = t * 2.2 + (i * Math.PI * 2) / boss.coresLeft;
      const px = Math.cos(ang) * 96;
      const py = Math.sin(ang) * 64 - 16;
      const g = ctx.createRadialGradient(px, py, 2, px, py, 18);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.5, stunned ? '#56ffea' : '#ffcf5c');
      g.addColorStop(1, 'rgba(255, 200, 90, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!stunned) {
      ctx.strokeStyle = 'rgba(218, 136, 255, 0.72)';
      ctx.lineWidth = 4;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, boss.radius + 14, t, t + Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  _drawTargetReticle(ctx, nearest, t) {
    const { ref, ready } = nearest;
    const pulse = 1 + Math.sin(t * 6) * 0.08;
    const r = (nearest.kind === 'boss' ? 98 : 66) * pulse;
    ctx.save();
    ctx.translate(ref.x, ref.y);
    ctx.rotate(t * 1.1);
    ctx.strokeStyle = ready ? '#ffe066' : 'rgba(130, 224, 255, 0.72)';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  _drawTutorialArrow(ctx, target, t) {
    const bob = Math.sin(t * 5) * 10;
    const x = target.x;
    const y = target.y - 98 + bob;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#ffd854';
    ctx.strokeStyle = '#5c2e04';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 26);
    ctx.lineTo(-22, -4);
    ctx.lineTo(-9, -4);
    ctx.lineTo(-9, -28);
    ctx.lineTo(9, -28);
    ctx.lineTo(9, -4);
    ctx.lineTo(22, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawSubmarine(ctx, t) {
    const sub = this.engine.sub;
    const img = this.images.submarine;
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const subW = 162;
    const subH = subW * (img.naturalHeight / img.naturalWidth);
    const dir = sub.facing >= 0 ? 1 : -1;

    // Retournement propre ZERO effet feuille de papier :
    // facing bascule instantanément (+1 <-> -1) avec tangage naturel ±0.08 rad et rebond largeur >= 0.92 !
    const turnProg = sub.turnTimer > 0 ? (1 - sub.turnTimer / sub.turnDur) : 0;
    const turnWave = sub.turnTimer > 0 ? Math.sin(turnProg * Math.PI) : 0;
    const turnTilt = turnWave * 0.08 * -dir;
    const widthScale = Math.max(0.92, 1.0 - 0.08 * turnWave);
    const heightScale = 1.0 + 0.04 * turnWave;

    // 1) Faisceau de phare volumétrique
    ctx.save();
    ctx.translate(sub.x, sub.y);
    ctx.rotate(sub.tilt * dir + turnTilt);
    const lx = dir * 48;
    const beamLen = 285 + sub.headlightPulse * 25;
    const beamGrad = ctx.createRadialGradient(lx, 0, 10, lx + dir * beamLen * 0.52, 0, beamLen);
    beamGrad.addColorStop(0, 'rgba(255, 250, 200, 0.34)');
    beamGrad.addColorStop(0.5, 'rgba(130, 245, 255, 0.14)');
    beamGrad.addColorStop(1, 'rgba(110, 235, 255, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(lx, -16);
    ctx.lineTo(lx + dir * beamLen, -108);
    ctx.lineTo(lx + dir * beamLen, 108);
    ctx.lineTo(lx, 16);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 2) Bras-Pince Mécanique Articulé en laiton
    if (this.engine.claw) {
      this._drawArticulatedClaw(ctx, sub, this.engine.claw, dir);
    }

    // 3) Sillage lumineux Turbo
    if (this.engine.turboHeld && sub.turboFuel > 0.04) {
      ctx.save();
      ctx.translate(sub.x - dir * 74, sub.y + 4);
      const jet = ctx.createRadialGradient(0, 0, 4, -dir * 28, 0, 52);
      jet.addColorStop(0, 'rgba(255, 242, 140, 0.85)');
      jet.addColorStop(0.5, 'rgba(84, 245, 255, 0.48)');
      jet.addColorStop(1, 'rgba(84, 245, 255, 0)');
      ctx.fillStyle = jet;
      ctx.beginPath();
      ctx.arc(-dir * 16, 0, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4) Corps du sous-marin (largeur TOUJOURS >= 0.92, jamais écrasée !)
    ctx.save();
    ctx.translate(sub.x, sub.y + Math.sin(t * 2.8) * 3.5);
    ctx.rotate(sub.tilt * dir + turnTilt);
    ctx.scale(dir * widthScale, heightScale);

    if (sub.invuln > 0 && Math.floor(t * 14) % 2 === 0) {
      ctx.globalAlpha = 0.62;
    }
    ctx.drawImage(img, -subW / 2, -subH / 2, subW, subH);

    // Reflet rotatif sur les pales de l'hélice
    ctx.save();
    ctx.translate(-subW * 0.42, 0);
    const bladeH = 26 * Math.abs(Math.sin(sub.propAngle));
    ctx.fillStyle = 'rgba(255, 242, 178, 0.46)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, Math.max(6, bladeH), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();

    if (sub.invuln > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(130, 250, 255, 0.72)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sub.x, sub.y, 82, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawArticulatedClaw(ctx, sub, claw, dir) {
    const p = claw.t / claw.dur;
    const ext = Math.sin(p * Math.PI);
    const sx = sub.x + dir * 24;
    const sy = sub.y + 42;
    const ex = sx + (claw.tx - sx) * ext;
    const ey = sy + (claw.ty - sy) * ext;
    const mx = (sx + ex) * 0.5 + dir * 12;
    const my = (sy + ey) * 0.5 + 24 * (1 - ext * 0.4);

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#5c3308';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(mx, my);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    ctx.strokeStyle = '#f2c14e';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(mx, my);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    for (const [jx, jy] of [[sx, sy], [mx, my], [ex, ey]]) {
      ctx.fillStyle = '#ffe588';
      ctx.strokeStyle = '#6c3c08';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(jx, jy, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    const ang = Math.atan2(ey - my, ex - mx);
    const open = p < 0.46 ? 0.58 : 0.16;
    ctx.translate(ex, ey);
    ctx.rotate(ang);
    ctx.strokeStyle = '#ffda66';
    ctx.lineWidth = 6;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(18 * Math.cos(side * open), 18 * Math.sin(side * open));
      ctx.lineTo(30 * Math.cos(side * open * 0.35), 22 * Math.sin(side * open * 0.5));
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSonarWaves(ctx) {
    ctx.save();
    for (const w of this.engine.sonarWaves) {
      ctx.strokeStyle = `rgba(72, 246, 255, ${w.alpha * 0.28})`;
      ctx.lineWidth = 18 * w.alpha + 4;
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(145, 255, 255, ${w.alpha * 0.92})`;
      ctx.lineWidth = 5 * w.alpha + 2;
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(225, 255, 255, ${w.alpha * 0.50})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w.x, w.y, Math.max(1, w.r - 22), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawWorldBubbles(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(205, 252, 255, 0.22)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
    ctx.lineWidth = 1.1;
    for (const b of this.engine.bubbles) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawParticles(ctx) {
    ctx.save();
    for (const p of this.engine.particles) {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.4 + a * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  _drawDeepFogScreenSpace(ctx, fogLevel, fogColor) {
    const sub = this.engine.sub;
    const w = this.viewW;
    const h = this.viewH;
    const s = this.cam.scale || 1;
    // Coordonnées exactes du sous-marin (légèrement devant le phare) en espace ÉCRAN 100 % canvas
    const sx = (sub.x + sub.facing * 42 - this.cam.x) * s + w * 0.5;
    const sy = (sub.y - this.cam.y) * s + h * 0.5;
    const innerR = Math.max(120, 185 * s);
    const outerR = Math.max(Math.hypot(w, h) * 0.56, 560 * s);
    const alphaEdge = Math.min(0.82, Math.max(0.42, fogLevel + 0.22));

    ctx.save();
    const g = ctx.createRadialGradient(sx, sy, innerR, sx, sy, outerR);
    g.addColorStop(0.0, 'rgba(4, 20, 44, 0)');
    g.addColorStop(0.35, `rgba(4, 24, 52, ${(alphaEdge * 0.26).toFixed(3)})`);
    g.addColorStop(0.72, `rgba(4, 22, 48, ${(alphaEdge * 0.72).toFixed(3)})`);
    g.addColorStop(1.0, fogColor || `rgba(4, 18, 42, ${alphaEdge.toFixed(3)})`);
    ctx.fillStyle = g;
    // Remplit 100 % du canvas écran : ZERO bande rectangulaire ni bordure horizontale coupée !
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  _drawVictoryCelebration(ctx, vt) {
    const chestImg = this.images.chest;
    const cx = WORLD_W * 0.5;
    const cy = WORLD_H * 0.68;
    ctx.save();
    const spot = ctx.createRadialGradient(cx, WORLD_H * 0.45, 20, cx, WORLD_H * 0.45, 360);
    spot.addColorStop(0, 'rgba(255, 240, 150, 0.36)');
    spot.addColorStop(1, 'rgba(255, 210, 60, 0)');
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.arc(cx, WORLD_H * 0.45, 360, 0, Math.PI * 2);
    ctx.fill();

    if (chestImg && chestImg.complete && chestImg.naturalWidth > 0) {
      const cw = 136;
      const ch = cw * (chestImg.naturalHeight / chestImg.naturalWidth);
      ctx.drawImage(chestImg, cx - cw / 2, cy - ch / 2 + Math.sin(vt * 3) * 4, cw, ch);
    }
    ctx.restore();
  }
}
