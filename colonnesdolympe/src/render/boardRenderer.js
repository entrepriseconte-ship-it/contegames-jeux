// Les Colonnes d'Olympe — Moteur de rendu Canvas 2D HD AAA (60 FPS) — V2
// Fidélité stricte aux 3 références :
//  - Ref 1 (Temple d'Athéna) : dalle d'ardoise bleu-nuit gravée (fronton & Athéna), frises méandre,
//    vrais tambours de marbre sculpté HD, bas-reliefs nets, chapiteau ionique 3D, repères H=X, braseros vivants.
//  - Ref 2 (Épreuve de Poséidon) : ZÉRO boîte rectangulaire opaque ! Colonnes élevées directement devant l'arche
//    de tempête, guides dorés fins, vrais socles de marbre sculpté avec compteurs 2/5 & ✓, rayonnement doré
//    translucide + rayons verticaux + fines étincelles 'lighter', reflets dorés animés sur le sol mouillé.

import {
  MOTIFS,
  getRegionForLevel,
  rotatePieceCells,
  getCellsBounds
} from '../core/constants.js';
import { ENGINE_STATUS, ENGINE_PHASE } from '../core/engine.js';

const SKIN_TINTS = {
  travertine_gold: null,
  athena_ivory: { color: 'rgba(255, 252, 246, 0.24)', mode: 'screen' },
  aegean_cobalt: { color: 'rgba(120, 185, 235, 0.28)', mode: 'color' },
  olympus_aureum: { color: 'rgba(255, 206, 86, 0.26)', mode: 'soft-light' }
};

const SPRITE_PATHS = {
  [MOTIFS.FLUTE]: 'assets/sprites/drum_flute.webp',
  [MOTIFS.OWL]: 'assets/sprites/drum_owl.webp',
  [MOTIFS.LAUREL]: 'assets/sprites/drum_laurel.webp',
  [MOTIFS.MEANDER]: 'assets/sprites/drum_meander.webp',
  [MOTIFS.TRIDENT]: 'assets/sprites/drum_trident.webp',
  [MOTIFS.BOLT]: 'assets/sprites/drum_bolt.webp',
  [MOTIFS.RUIN]: 'assets/sprites/drum_ruin.webp',
  [MOTIFS.OBSIDIAN]: 'assets/sprites/drum_obsidian.webp',
  capital: 'assets/sprites/ionic_capital.webp',
  pedestal: 'assets/sprites/marble_pedestal.webp',
  frieze: 'assets/sprites/frieze_meander.webp',
  slate: 'assets/sprites/slate_athena_blueprint.webp',
  marbleSlab: 'assets/ui/marble_veined_tile.webp'
};

// Cache global des sprites HD & fonds pour un chargement instantané dès la 1re frame du Niveau 1
const SPRITE_CACHE = {};
const BG_CACHE = {};

function preloadImageInto(cache, key, src) {
  if (typeof Image === 'undefined' || cache[key]) return;
  const entry = { img: new Image(), loaded: false };
  entry.img.onload = () => { entry.loaded = true; };
  entry.img.src = src;
  cache[key] = entry;
}

function ensureSpritesLoaded() {
  if (typeof Image === 'undefined') return;
  for (const [key, src] of Object.entries(SPRITE_PATHS)) {
    preloadImageInto(SPRITE_CACHE, key, src);
  }
}

export function preloadGameAssets() {
  ensureSpritesLoaded();
  if (typeof Image === 'undefined') return;
  const criticalBgs = [
    'assets/backgrounds/region_1_oliviers.webp',
    'assets/backgrounds/epreuve_poseidon_storm.webp',
    'assets/ui/athena_medallion.webp',
    'assets/ui/zeus_medallion.webp',
    'assets/sprites/star_gold_3d.webp'
  ];
  for (const src of criticalBgs) {
    preloadImageInto(BG_CACHE, src, src);
  }
}

export class BoardRenderer {
  constructor(canvas, engine, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.engine = engine;
    this.skinId = options.skinId || 'travertine_gold';
    this.maxDpr = Math.max(1, Math.min(3, Number(options.maxDpr) || 3));
    this.bgImage = null;
    this.bgLoaded = false;

    this.time = 0;
    this.particles = [];
    this.ambient = [];
    this.effects = [];
    this.shakeTime = 0;
    this.lightningAlpha = 0;
    this.nextLightningAt = 3.2;
    this._staticCache = null;
    this._staticCacheKey = '';
    this._mipCache = new Map();
    this._lastW = 0;
    this._lastH = 0;
    this._lastDpr = 0;

    this.layout = {
      w: 390,
      h: 520,
      boardX: 30,
      boardY: 30,
      boardW: 330,
      boardH: 430,
      cellSize: 48,
      pedestalH: 46,
      floorReflectH: 22
    };

    ensureSpritesLoaded();
    this._initAmbientParticles();
    this._loadBackground();
  }

  setEngine(engine, skinId = null) {
    this.engine = engine;
    if (skinId) this.skinId = skinId;
    this.particles = [];
    this.effects = [];
    this.shakeTime = 0;
    this._staticCacheKey = '';
    this._initAmbientParticles();
    this._loadBackground();
  }

  setSkin(skinId) {
    this.skinId = Object.prototype.hasOwnProperty.call(SKIN_TINTS, skinId) ? skinId : 'travertine_gold';
  }

  /** Baisse la définition d'un palier (3× → 2× → 1,5×). Renvoie true si un palier a été appliqué. */
  lowerQuality() {
    const steps = [3, 2, 1.5];
    const next = steps.find((s) => s < this.maxDpr - 0.01);
    if (!next) return false;
    this.maxDpr = next;
    this._lastDpr = 0; // force le recalcul du canvas et du cache statique
    return true;
  }

  _getRegion() {
    return getRegionForLevel(this.engine.level.id);
  }

  _isStormTrial() {
    const reg = this._getRegion();
    return Boolean(this.engine.level.isDivineTrial && (reg.id === 2 || reg.id === 5));
  }

  _getSprite(key) {
    const entry = SPRITE_CACHE[key];
    return entry && entry.loaded ? entry.img : null;
  }

  _getMipSprite(key, img, targetW, targetH) {
    if (!img || typeof document === 'undefined' || !img.naturalWidth) return img;
    const dpr = this._lastDpr || 1;
    const pw = Math.max(16, Math.ceil(targetW * dpr));
    const ph = Math.max(16, Math.ceil(targetH * dpr));
    if (img.naturalWidth <= pw * 1.4 && img.naturalHeight <= ph * 1.4) return img;
    if (!this._mipCache) this._mipCache = new Map();
    const k = `${key}|${pw}x${ph}`;
    let c = this._mipCache.get(k);
    if (!c) {
      if (this._mipCache.size > 48) this._mipCache.clear();
      c = document.createElement('canvas');
      c.width = pw;
      c.height = ph;
      const mctx = c.getContext('2d');
      mctx.imageSmoothingEnabled = true;
      mctx.imageSmoothingQuality = 'high';
      mctx.drawImage(img, 0, 0, pw, ph);
      this._mipCache.set(k, c);
    }
    return c;
  }

  _loadBackground() {
    if (typeof Image === 'undefined') return;
    const reg = this._getRegion();
    const src = this.engine.level.isDivineTrial ? reg.trialBgImage : reg.bgImage;
    const cached = BG_CACHE[src];
    if (cached && cached.loaded && cached.img.naturalWidth > 0) {
      this.bgImage = cached.img;
      this.bgLoaded = true;
      return;
    }
    const entry = cached || { img: new Image(), loaded: false };
    BG_CACHE[src] = entry;
    this.bgImage = entry.img;
    this.bgLoaded = false;
    const onReady = () => {
      entry.loaded = true;
      if (this.bgImage === entry.img) {
        this.bgLoaded = true;
      }
    };
    if (entry.img.complete && entry.img.naturalWidth > 0) {
      onReady();
    } else {
      entry.img.addEventListener('load', onReady, { once: true });
      if (!entry.img.src) entry.img.src = src;
    }
  }

  _initAmbientParticles() {
    const reg = this._getRegion();
    this.ambient = [];
    const count = this._isStormTrial() ? 38 : 22;
    for (let i = 0; i < count; i++) {
      this.ambient.push({
        x: Math.random(),
        y: Math.random(),
        vx: this._isStormTrial() ? -0.05 : (Math.random() - 0.5) * 0.03,
        vy: this._isStormTrial()
          ? (0.35 + Math.random() * 0.35)
          : (reg.ambientType === 'embers' ? -(0.04 + Math.random() * 0.07) : (0.015 + Math.random() * 0.045)),
        size: 1.2 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.28 + Math.random() * 0.45
      });
    }
  }

  consumeEngineEvents(events) {
    if (!Array.isArray(events)) return;
    for (const ev of events) {
      if (ev.type === 'drop' && Array.isArray(ev.cells)) {
        for (const c of ev.cells) {
          const p = this.cellToPixel(c.x, c.y);
          this._spawnSparkles(p.cx, p.cy + this.layout.cellSize * 0.38, 5, '#f6e7c4', 48);
        }
      } else if (ev.type === 'motif_aligned' && Array.isArray(ev.cells)) {
        for (const c of ev.cells) {
          const p = this.cellToPixel(c.x, c.y);
          this._spawnSparkles(p.cx, p.cy, 8, '#ffe694', 75);
        }
      } else if (ev.type === 'column_complete') {
        const bay = ev.bay;
        const topP = this.cellToPixel(bay, ev.height - 1);
        this.effects.push({
          type: 'column_ascend',
          bay,
          height: ev.height,
          t: 0,
          duration: 1.2
        });
        this._spawnSparkles(topP.cx, topP.y, 14, '#fff2bc', 110);
      } else if (ev.type === 'power_poseidon_hit') {
        const p = this.cellToPixel(ev.x, ev.y);
        this.effects.push({ type: 'wave', x: p.cx, y: p.cy, t: 0, duration: 0.7 });
        this._spawnSparkles(p.cx, p.cy, 14, '#7be6ff', 130);
      } else if (ev.type === 'power_zeus_hit') {
        const p = this.cellToPixel(ev.x, ev.y);
        this.effects.push({ type: 'bolt', x: p.cx, y: p.cy, t: 0, duration: 0.55 });
        this._spawnSparkles(p.cx, p.cy, 16, '#ffe985', 160);
        this.shakeTime = 0.24;
      } else if (ev.type === 'memory_error' && Array.isArray(ev.cells)) {
        if (ev.shielded) {
          for (const c of ev.cells) {
            const p = this.cellToPixel(c.x, c.y);
            this.effects.push({ type: 'shield_ring', x: p.cx, y: p.cy, t: 0, duration: 0.65 });
            this._spawnSparkles(p.cx, p.cy, 10, '#ffe88a', 95);
          }
        } else {
          this.shakeTime = 0.28;
          this.effects.push({ type: 'crumble_cells', cells: ev.cells, t: 0, duration: 0.52 });
          for (const c of ev.cells) {
            const p = this.cellToPixel(c.x, c.y);
            this._spawnSparkles(p.cx, p.cy, 9, '#ff745c', 120);
          }
        }
      } else if (ev.type === 'victory') {
        for (const col of this.engine.columns) {
          const p = this.cellToPixel(col.bay, col.targetHeight - 1);
          this._spawnSparkles(p.cx, p.cy, 12, '#ffe994', 125);
        }
      }
    }
  }

  // Fines étincelles ponctuelles AAA (ZERO grosse boule jaune opaque !)
  _spawnSparkles(x, y, count, color, speed) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.25 + Math.random() * 0.75) * speed;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 28,
        life: 0.35 + Math.random() * 0.42,
        maxLife: 0.77,
        size: 1.1 + Math.random() * 1.5,
        color
      });
    }
    if (this.particles.length > 75) {
      this.particles.splice(0, this.particles.length - 75);
    }
  }

  resize() {
    const w = Math.max(200, Math.floor(this.canvas.clientWidth || this.canvas.getBoundingClientRect().width));
    const h = Math.max(220, Math.floor(this.canvas.clientHeight || this.canvas.getBoundingClientRect().height));
    const dpr = Math.min(this.maxDpr || 3, window.devicePixelRatio || 1);

    if (w === this._lastW && h === this._lastH && dpr === this._lastDpr && this.layout.slateTopY) {
      return;
    }
    this._lastW = w;
    this._lastH = h;
    this._lastDpr = dpr;
    this._staticCacheKey = '';

    if (this.canvas.width !== Math.floor(w * dpr) || this.canvas.height !== Math.floor(h * dpr)) {
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
    }
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';

    const stormMode = this._isStormTrial();
    const compactH = h < 420;
    // Sur Ref 1 : encastrer proprement entre les colonnades avec pilastres marbre sculptés
    // Sur Ref 2 (Poséidon) : dégager complètement la statue d'Athéna à gauche (padLeft >= 22%) !
    const padLeft = stormMode
      ? Math.max(compactH ? 34 : 52, Math.floor(w * (compactH ? 0.16 : 0.225)))
      : Math.max(compactH ? 12 : 22, Math.floor(w * (compactH ? 0.06 : 0.09)));
    const padRight = stormMode
      ? Math.max(12, Math.floor(w * 0.065))
      : Math.max(compactH ? 12 : 22, Math.floor(w * (compactH ? 0.06 : 0.09)));
    const padTop = compactH ? Math.max(8, Math.floor(h * 0.02)) : Math.max(14, Math.floor(h * 0.025));
    const floorReflectH = compactH
      ? (stormMode ? 12 : 6)
      : (stormMode ? Math.max(24, Math.floor(h * 0.055)) : Math.max(10, Math.floor(h * 0.022)));
    const pedestalH = compactH
      ? Math.max(24, Math.floor(h * 0.075))
      : Math.max(40, Math.floor(h * 0.092));
    const availW = w - padLeft - padRight;
    const availH = h - padTop - pedestalH - floorReflectH - (compactH ? 6 : 12);

    const cellByW = Math.floor(availW / this.engine.cols);
    const cellByH = Math.floor(availH / (this.engine.rows + (compactH ? 2.2 : 2.5)));
    const cellSize = Math.max(compactH ? 18 : 26, Math.min(cellByW, cellByH, 68));

    const boardW = cellSize * this.engine.cols;
    const boardH = cellSize * this.engine.rows;
    const boardX = stormMode
      ? Math.floor(padLeft + (availW - boardW) / 2)
      : Math.floor((w - boardW) / 2);
    const boardY = Math.floor(h - floorReflectH - pedestalH - boardH - (compactH ? 2 : 4));
    const slateTopY = Math.max(compactH ? 8 : 14, boardY - Math.floor(cellSize * (compactH ? 1.9 : 2.2)));

    this.layout = {
      w,
      h,
      boardX,
      boardY,
      boardW,
      boardH,
      cellSize,
      pedestalH,
      floorReflectH,
      slateTopY
    };
  }

  cellToPixel(x, y) {
    const { boardX, boardY, boardH, cellSize } = this.layout;
    const px = boardX + x * cellSize;
    const py = boardY + boardH - (y + 1) * cellSize;
    return {
      x: px,
      y: py,
      cx: px + cellSize / 2,
      cy: py + cellSize / 2
    };
  }

  pixelToCell(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const { boardX, boardY, boardW, boardH, cellSize } = this.layout;

    const gx = Math.floor((px - boardX) / cellSize);
    const gyFromTop = Math.floor((py - boardY) / cellSize);
    const gy = this.engine.rows - 1 - gyFromTop;

    const inHoriz = px >= boardX && px <= boardX + boardW;
    const inVert = py >= boardY - cellSize * 2.2 && py <= boardY + boardH;

    return {
      x: Math.max(0, Math.min(this.engine.cols - 1, gx)),
      y: Math.max(0, Math.min(this.engine.rows - 1, gy)),
      inBoard: inHoriz && inVert,
      inGridExact: gx >= 0 && gx < this.engine.cols && gy >= 0 && gy < this.engine.rows
    };
  }

  update(dt) {
    this.time += dt;
    if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);

    if (this._isStormTrial()) {
      if (this.time >= this.nextLightningAt) {
        this.lightningAlpha = 0.62;
        this.nextLightningAt = this.time + 3.4 + Math.random() * 4.2;
      }
      if (this.lightningAlpha > 0) {
        this.lightningAlpha = Math.max(0, this.lightningAlpha - dt * 2.6);
      }
    } else {
      this.lightningAlpha = 0;
    }

    for (const a of this.ambient) {
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      if (a.y > 1.05) { a.y = -0.05; a.x = Math.random(); }
      if (a.y < -0.05) { a.y = 1.05; a.x = Math.random(); }
      if (a.x < -0.05) a.x = 1.05;
      if (a.x > 1.05) a.x = -0.05;
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += 170 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = this.effects.length - 1; i >= 0; i--) {
      const ef = this.effects[i];
      ef.t += dt;
      if (ef.t >= ef.duration) this.effects.splice(i, 1);
    }
  }

  render() {
    this.resize();
    const ctx = this.ctx;
    const { w, h } = this.layout;
    const reg = this._getRegion();
    const stormMode = this._isStormTrial();

    ctx.save();
    if (this.shakeTime > 0) {
      const mag = this.shakeTime * 14;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // 1+2) Couche statique mise en cache offscreen (décor + dalle ardoise + pilastres + frises → 60 FPS verrouillés !)
    this._drawCachedStaticScene(ctx, w, h, reg, stormMode);

    if (stormMode && this.lightningAlpha > 0) {
      ctx.fillStyle = `rgba(170, 228, 255, ${this.lightningAlpha * 0.26})`;
      ctx.fillRect(0, 0, w, h);
    }

    // 3) Guides de colonnes cibles, hauteurs H=X, silhouettes chapiteaux & emplacements motifs
    this._drawColumnBlueprints(ctx, reg, stormMode);

    // 4) Socles de marbre sculpté + reflets dorés animés sur le sol mouillé (sous les colonnes !)
    this._drawPedestalsAndFloor(ctx, reg, stormMode);

    // 5) Pierres posées (vrais sprites HD marbre sculpté) + colonnes achevées illuminées + chapiteau ionique 3D
    this._drawPlacedStones(ctx, reg, stormMode);

    // 6) Fantôme d'atterrissage + Indice solveur + Fragment actif dans faisceau divin
    this._drawActivePieceAndGhosts(ctx, reg, stormMode);

    // 7) Cibles surlignées si Poséidon ou Zeus actif
    if (this.engine.activePowerMode) {
      this._drawPowerTargetingOverlay(ctx);
    }

    // 8) Braseros vacillants + pluie/feuilles + effets spéciaux & fines étincelles
    this._drawLivingAtmosphere(ctx, w, h, reg, stormMode);
    this._drawEffectsAndParticles(ctx);

    ctx.restore();
  }

  _drawCachedStaticScene(ctx, w, h, reg, stormMode) {
    const dpr = this._lastDpr || Math.min(this.maxDpr || 3, window.devicePixelRatio || 1);
    const key = [
      w, h, dpr, this.engine.level.id, reg.id, stormMode ? 1 : 0,
      this.bgLoaded ? 1 : 0,
      this._getSprite('slate') ? 1 : 0,
      this._getSprite('frieze') ? 1 : 0,
      this._getSprite('marbleSlab') ? 1 : 0
    ].join('|');

    if (this._staticCacheKey !== key || !this._staticCache) {
      if (!this._staticCache && typeof document !== 'undefined') {
        this._staticCache = document.createElement('canvas');
      }
      if (this._staticCache) {
        this._staticCache.width = Math.floor(w * dpr);
        this._staticCache.height = Math.floor(h * dpr);
        const sctx = this._staticCache.getContext('2d');
        sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        sctx.imageSmoothingEnabled = true;
        sctx.imageSmoothingQuality = 'high';
        this._drawBackdrop(sctx, w, h, reg, stormMode);
        if (!stormMode) {
          this._drawAthenaSlateBoard(sctx, reg);
        } else {
          this._drawStormSubtleBayHints(sctx);
        }
        this._staticCacheKey = key;
      }
    }

    if (this._staticCache) {
      ctx.drawImage(this._staticCache, 0, 0, w, h);
    } else {
      this._drawBackdrop(ctx, w, h, reg, stormMode);
      if (!stormMode) this._drawAthenaSlateBoard(ctx, reg);
      else this._drawStormSubtleBayHints(ctx);
    }
  }

  _drawBackdrop(ctx, w, h, reg, stormMode) {
    if (this.bgLoaded && this.bgImage) {
      const iw = this.bgImage.naturalWidth || 1;
      const ih = this.bgImage.naturalHeight || 1;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;
      ctx.drawImage(this.bgImage, dx, dy, dw, dh);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0f2238');
      g.addColorStop(1, '#1c344f');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    if (stormMode && this.lightningAlpha > 0) {
      ctx.fillStyle = `rgba(170, 228, 255, ${this.lightningAlpha * 0.26})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  /**
   * Ref 1 — Dalle d'ardoise bleu-nuit gravée encadrée de vrais pilastres de marbre veiné sculpté
   * + frise méandre supérieure (0 bande de mer découpée au couteau, intégration architecturale totale !).
   */
  _drawAthenaSlateBoard(ctx, reg) {
    const { boardX, boardY, boardW, boardH, cellSize, pedestalH, slateTopY } = this.layout;
    const pad = 6;
    const sx = boardX - pad;
    const sy = slateTopY;
    const sw = boardW + pad * 2;
    const sh = (boardY + boardH) - sy;
    const pilW = Math.max(16, Math.min(34, Math.round(cellSize * 0.44)));
    const marbleImg = this._getSprite('marbleSlab');

    ctx.save();

    // Pilastres sculptés en marbre veiné Carrare qui ancrent la dalle dans l'architecture du temple
    for (const side of [-1, 1]) {
      const px = side < 0 ? sx - pilW : sx + sw;
      const py = sy - 10;
      const ph = sh + pedestalH + 12;
      ctx.save();
      ctx.shadowColor = 'rgba(6, 10, 18, 0.65)';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.rect(px, py, pilW, ph);
      ctx.clip();
      if (marbleImg) {
        const tileS = 220;
        for (let ty = py; ty < py + ph; ty += tileS) {
          ctx.drawImage(marbleImg, px, ty, pilW, tileS);
        }
      } else {
        ctx.fillStyle = '#e6d6b8';
        ctx.fillRect(px, py, pilW, ph);
      }
      // Ombrage cylindrique 3D cannelé du pilastre
      const fl = ctx.createLinearGradient(px, 0, px + pilW, 0);
      fl.addColorStop(0, 'rgba(54, 36, 14, 0.56)');
      fl.addColorStop(0.24, 'rgba(255, 250, 232, 0.32)');
      fl.addColorStop(0.55, 'rgba(218, 194, 152, 0.14)');
      fl.addColorStop(0.84, 'rgba(72, 48, 20, 0.32)');
      fl.addColorStop(1, 'rgba(42, 26, 10, 0.62)');
      ctx.fillStyle = fl;
      ctx.fillRect(px, py, pilW, ph);
      // Cannelures verticales gravées
      ctx.strokeStyle = 'rgba(72, 48, 20, 0.25)';
      ctx.lineWidth = 1;
      for (const frac of [0.32, 0.66]) {
        ctx.beginPath();
        ctx.moveTo(px + pilW * frac, py + 12);
        ctx.lineTo(px + pilW * frac, py + ph - 12);
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = '#d9ae52';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(px, py, pilW, ph);
    }

    // Ombre portée douce de la dalle d'ardoise
    ctx.shadowColor = 'rgba(8, 12, 20, 0.72)';
    ctx.shadowBlur = 16;
    ctx.fillStyle = 'rgba(13, 27, 45, 0.94)';
    ctx.fillRect(sx, sy, sw, sh);
    ctx.shadowBlur = 0;

    // Texture d'ardoise bleu-nuit gravée (Fronton + Athéna en filigrane net façon Ref 1)
    const slate = this._getSprite('slate');
    ctx.save();
    ctx.beginPath();
    ctx.rect(sx, sy, sw, sh);
    ctx.clip();

    if (slate) {
      // Couvre la dalle sans déformer le fronton gravé
      const sRatio = slate.naturalWidth / slate.naturalHeight;
      const dRatio = sw / sh;
      let dw = sw, dh = sh, dx = sx, dy = sy;
      if (dRatio > sRatio) {
        dh = sw / sRatio;
      } else {
        dw = sh * sRatio;
        dx = sx - (dw - sw) / 2;
      }
      ctx.globalAlpha = 0.92;
      ctx.drawImage(slate, dx, dy, dw, dh);
      ctx.globalAlpha = 1;
      // Légère teinte régionale très subtile pour distinguer Arcadie / Oracle / Hadès / Olympe
      if (reg.id !== 1) {
        ctx.fillStyle = this._hexToRgba(reg.boardTint, 0.34);
        ctx.fillRect(sx, sy, sw, sh);
      }
    } else {
      const innerGrad = ctx.createLinearGradient(sx, sy, sx, sy + sh);
      innerGrad.addColorStop(0, this._hexToRgba(reg.boardTint, 0.9));
      innerGrad.addColorStop(1, '#0c1c30');
      ctx.fillStyle = innerGrad;
      ctx.fillRect(sx, sy, sw, sh);
    }

    // Lignes verticales de baies fines en or architectural (Ref 1)
    ctx.strokeStyle = 'rgba(232, 198, 132, 0.20)';
    ctx.lineWidth = 1;
    for (let c = 0; c <= this.engine.cols; c++) {
      const lx = boardX + c * cellSize;
      ctx.beginPath();
      ctx.moveTo(lx, sy + 12);
      ctx.lineTo(lx, boardY + boardH);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(232, 198, 132, 0.065)';
    for (let r = 0; r <= this.engine.rows; r++) {
      const ly = boardY + r * cellSize;
      ctx.beginPath();
      ctx.moveTo(boardX, ly);
      ctx.lineTo(boardX + boardW, ly);
      ctx.stroke();
    }

    // Ligne limite supérieure discrète
    ctx.strokeStyle = 'rgba(246, 206, 118, 0.34)';
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(boardX, boardY);
    ctx.lineTo(boardX + boardW, boardY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Vignettage interne léger pour la profondeur
    const vig = ctx.createLinearGradient(sx, 0, sx + sw, 0);
    vig.addColorStop(0, 'rgba(5, 11, 20, 0.36)');
    vig.addColorStop(0.1, 'rgba(5, 11, 20, 0)');
    vig.addColorStop(0.9, 'rgba(5, 11, 20, 0)');
    vig.addColorStop(1, 'rgba(5, 11, 20, 0.36)');
    ctx.fillStyle = vig;
    ctx.fillRect(sx, sy, sw, sh);
    ctx.restore();

    // Fine moulure or biseautée autour de la dalle (jamais de gros tube qui coupe les colonnes du fond !)
    ctx.strokeStyle = reg.boardBorder;
    ctx.lineWidth = 2;
    ctx.strokeRect(sx, sy, sw, sh);
    ctx.strokeStyle = 'rgba(255, 245, 210, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(sx + 2, sy + 2, sw - 4, sh - 4);

    // Frise grecque méandre sculptée en haut de la dalle + couronnement pilastres (Ref 1)
    const frieze = this._getSprite('frieze');
    const friezeH = 12;
    const totalTopX = sx - pilW;
    const totalTopW = sw + pilW * 2;
    if (frieze) {
      const tileW = Math.round(friezeH * (frieze.naturalWidth / frieze.naturalHeight));
      ctx.save();
      ctx.beginPath();
      ctx.rect(totalTopX, sy - friezeH + 1, totalTopW, friezeH);
      ctx.clip();
      for (let fx = totalTopX; fx < totalTopX + totalTopW; fx += tileW) {
        ctx.drawImage(frieze, fx, sy - friezeH + 1, tileW, friezeH);
      }
      ctx.restore();
      ctx.strokeStyle = '#e5bc62';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(totalTopX, sy - friezeH + 1, totalTopW, friezeH);
    }

    ctx.restore();
  }

  /**
   * Ref 2 (Tempête Poséidon) — AUCUNE boîte rectangulaire opaque !
   * Seulement un léger dégradé bas très doux pour faire ressortir le marbre devant les vagues.
   */
  _drawStormSubtleBayHints(ctx) {
    const { boardX, boardY, boardW, boardH } = this.layout;
    ctx.save();
    // Très fin repère horizontal du plafond (translucide)
    ctx.strokeStyle = 'rgba(130, 224, 255, 0.22)';
    ctx.setLineDash([4, 6]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(boardX, boardY);
    ctx.lineTo(boardX + boardW, boardY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  _drawColumnBlueprints(ctx, reg, stormMode) {
    // V4 Mémoire : le plan lumineux n'apparaît QUE pendant les 5 s de mémorisation, les rappels auto (10..22s) et VOIR LE PLAN 5 s !
    // Hors de ces fenêtres (bpAlpha === 0) : ZÉRO pointillé, ZÉRO H=X, ZÉRO aide tricheuse !
    const bpAlpha = this.engine.getBlueprintAlpha();
    if (bpAlpha <= 0.01) return;

    const { cellSize } = this.layout;
    const fluteSprite = this._getSprite(MOTIFS.FLUTE);
    const capSprite = this._getSprite('capital');

    ctx.save();
    ctx.globalAlpha = bpAlpha;

    for (const colDef of this.engine.columns) {
      const bay = colDef.bay;
      const th = colDef.targetHeight;
      const topCell = this.cellToPixel(bay, th - 1);
      const botCell = this.cellToPixel(bay, 0);
      const colH = th * cellSize;

      ctx.save();
      if (!colDef.completed) {
        // Silhouette lumineuse du temple mémorisable : tambours dorés translucides jusqu'à la hauteur exacte !
        for (let row = 0; row < th; row++) {
          if (this.engine.grid[bay][row]) continue;
          const cp = this.cellToPixel(bay, row);
          const goal = colDef.motifGoals.find((g) => g.row === row);
          const spr = (goal && this._getSprite(goal.motif)) || fluteSprite;
          if (spr) {
            ctx.save();
            ctx.globalAlpha = bpAlpha * 0.44;
            ctx.drawImage(spr, cp.x + 2, cp.y + 1, cellSize - 4, cellSize - 2);
            ctx.restore();
          }
        }

        const bayGrad = ctx.createLinearGradient(topCell.x, topCell.y, topCell.x, botCell.y + cellSize);
        bayGrad.addColorStop(0, stormMode ? 'rgba(92, 224, 255, 0.28)' : 'rgba(255, 224, 128, 0.24)');
        bayGrad.addColorStop(1, stormMode ? 'rgba(30, 110, 180, 0.14)' : 'rgba(255, 206, 98, 0.08)');
        ctx.fillStyle = bayGrad;
        ctx.fillRect(topCell.x + 2, topCell.y, cellSize - 4, colH);

        // Contour doré lumineux du plan
        ctx.strokeStyle = stormMode ? 'rgba(130, 234, 255, 0.92)' : 'rgba(255, 228, 138, 0.92)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(topCell.x + 2.5, topCell.y + 1, cellSize - 5, colH - 2);
        ctx.setLineDash([]);

        // Chapiteau fantôme doré au sommet du plan pour ancrer la hauteur visuellement
        if (capSprite) {
          const cw = cellSize * 1.02;
          const ch = cw * (capSprite.naturalHeight / capSprite.naturalWidth);
          ctx.save();
          ctx.globalAlpha = bpAlpha * 0.62;
          ctx.drawImage(capSprite, topCell.cx - cw / 2, topCell.y - ch * 0.72, cw, ch);
          ctx.restore();
        }

        // Repère doré "H=X" visible uniquement quand le plan est illuminé
        const fontSize = Math.max(11, Math.floor(cellSize * 0.27));
        const label = `H=${th}`;
        ctx.font = `700 ${fontSize}px "Lora", Georgia, serif`;
        const tw = ctx.measureText(label).width;
        const pillW = tw + 10;
        const pillH = fontSize + 5;
        const pillX = topCell.cx - pillW / 2;
        const pillY = topCell.y - pillH - Math.round(cellSize * 0.34);

        ctx.fillStyle = 'rgba(10, 22, 40, 0.86)';
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, 4);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 224, 128, 0.85)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff0b2';
        ctx.fillText(label, topCell.cx, pillY + pillH / 2 + 0.5);
      }

      // Médaillons de motifs sacrés exigés (visibles uniquement avec le plan lumineux)
      for (const goal of colDef.motifGoals) {
        const gp = this.cellToPixel(bay, goal.row);
        const existing = this.engine.grid[bay][goal.row];
        if (!existing) {
          const r = cellSize * 0.36;
          ctx.save();
          ctx.fillStyle = 'rgba(10, 22, 40, 0.88)';
          ctx.beginPath();
          ctx.arc(gp.cx, gp.cy, r, 0, Math.PI * 2);
          ctx.fill();

          const motifImg = this._getSprite(goal.motif);
          if (motifImg) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(gp.cx, gp.cy, r - 2, 0, Math.PI * 2);
            ctx.clip();
            ctx.globalAlpha = bpAlpha * 0.92;
            ctx.drawImage(motifImg, gp.cx - r, gp.cy - r, r * 2, r * 2);
            ctx.restore();
          }
          ctx.strokeStyle = '#ffe07c';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(gp.cx, gp.cy, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore();
    }

    ctx.restore();
  }

  _drawPlacedStones(ctx, reg, stormMode) {
    const { cellSize } = this.layout;

    for (let x = 0; x < this.engine.cols; x++) {
      const colDef = this.engine.getColumnDef(x);
      const isColDone = Boolean(colDef && colDef.completed);

      // Halo doré doux + rayons verticaux translucides derrière une colonne achevée (Ref 2 — ZERO gros ronds opaques !)
      if (isColDone) {
        this._drawCompletedColumnRadiance(ctx, x, colDef.targetHeight);
      }

      for (let y = 0; y < this.engine.rows; y++) {
        const cell = this.engine.grid[x][y];
        if (!cell) continue;
        const p = this.cellToPixel(x, y);
        const isColumnStone = Boolean(colDef && y < colDef.targetHeight);
        this._drawMarbleBlock(ctx, p.x, p.y, cellSize, cell.motif, {
          locked: cell.locked || isColDone,
          isColumnStone,
          preplaced: cell.preplaced
        });
      }

      // Vrai chapiteau ionique 3D sculpté au sommet de chaque colonne terminée ! (Ref 1 & Ref 2)
      if (isColDone) {
        const topP = this.cellToPixel(x, colDef.targetHeight - 1);
        this._drawIonicCapital(ctx, topP.cx, topP.y, cellSize);
        this._drawColumnSparkleRim(ctx, x, colDef.targetHeight);
      }
    }
  }

  /**
   * Rayonnement doré AAA façon Ref 2 : halo radial/elliptique fondu doux (ZERO bord rectangulaire brutal !)
   * + faisceaux lumineux verticaux doux au-dessus du chapiteau.
   */
  _drawCompletedColumnRadiance(ctx, bay, targetHeight) {
    const { cellSize, slateTopY } = this.layout;
    const topP = this.cellToPixel(bay, targetHeight - 1);
    const colH = targetHeight * cellSize;
    const pulse = 0.84 + 0.16 * Math.sin(this.time * 2.8 + bay * 1.1);
    const stormMode = this._isStormTrial();

    ctx.save();
    if (!stormMode) {
      ctx.beginPath();
      ctx.rect(0, slateTopY + 1, this.layout.w, this.layout.h - slateTopY);
      ctx.clip();
    }
    ctx.globalCompositeOperation = 'lighter';

    // 1) Halo elliptique fondu en douceur tout le long du fût (0 coupure horizontale nette !)
    const cx = topP.cx;
    const cy = topP.y + colH * 0.48;
    const rx = cellSize * 0.78;
    const ry = colH * 0.62 + cellSize * 0.35;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / Math.max(1, rx));
    const softHalo = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
    softHalo.addColorStop(0, `rgba(255, 236, 158, ${0.32 * pulse})`);
    softHalo.addColorStop(0.55, `rgba(255, 210, 92, ${0.18 * pulse})`);
    softHalo.addColorStop(1, 'rgba(255, 194, 58, 0)');
    ctx.fillStyle = softHalo;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2) Rayons de lumière dorés verticaux doux au-dessus du chapiteau (fondus en pointe douce)
    const rayH = cellSize * 1.25;
    const rayBaseY = topP.y - cellSize * 0.22;
    const rayGrad = ctx.createLinearGradient(0, rayBaseY - rayH, 0, rayBaseY);
    rayGrad.addColorStop(0, 'rgba(255, 235, 160, 0)');
    rayGrad.addColorStop(0.6, `rgba(255, 224, 120, ${0.16 * pulse})`);
    rayGrad.addColorStop(1, `rgba(255, 245, 198, ${0.34 * pulse})`);
    ctx.fillStyle = rayGrad;
    for (let i = 0; i < 5; i++) {
      const rxPos = topP.x + (i + 0.5) * (cellSize / 5);
      const rw = Math.max(1.8, cellSize * (i === 2 ? 0.13 : 0.07));
      const rh = rayH * (0.7 + 0.26 * Math.sin(this.time * 2.2 + i * 1.3 + bay));
      ctx.fillRect(rxPos - rw / 2, rayBaseY - rh, rw, rh);
    }

    ctx.restore();
  }

  /**
   * Fines étincelles ponctuelles en étoile scintillante le long des bords d'une colonne illuminée (Ref 2).
   * Ultra-fines, cristallines, confinées près de la colonne (ZERO rond jaune flou !).
   */
  _drawColumnSparkleRim(ctx, bay, targetHeight) {
    const { cellSize } = this.layout;
    const topP = this.cellToPixel(bay, targetHeight - 1);
    const colH = targetHeight * cellSize;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const sparkleCount = 8;
    for (let i = 0; i < sparkleCount; i++) {
      const phase = (this.time * 0.22 + i / sparkleCount + bay * 0.19) % 1;
      const side = i % 2 === 0 ? -1 : 1;
      const sx = topP.cx + side * (cellSize * 0.47 + Math.sin(this.time * 2.5 + i * 2.1) * 3);
      const sy = topP.y + colH - phase * (colH + cellSize * 0.35);
      const twinkle = Math.sin(phase * Math.PI) * (0.55 + 0.45 * Math.sin(this.time * 7 + i * 3));
      if (twinkle <= 0.12) continue;

      const arm = 2.5 + (i % 3) * 1.1;
      ctx.strokeStyle = `rgba(255, 248, 212, ${0.85 * twinkle})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx - arm, sy); ctx.lineTo(sx + arm, sy);
      ctx.moveTo(sx, sy - arm); ctx.lineTo(sx, sy + arm);
      ctx.stroke();

      ctx.fillStyle = `rgba(255, 255, 240, ${0.95 * twinkle})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawMarbleBlock(ctx, x, y, size, motif, opts = {}) {
    const padX = opts.isColumnStone ? 1 : 1.5;
    const padY = opts.isColumnStone ? 0.5 : 1.2;
    const bx = x + padX;
    const by = y + padY;
    const bw = size - padX * 2;
    const bh = size - padY * 2;

    ctx.save();

    // Halo doux si pièce active en suspension
    if (opts.active) {
      ctx.shadowColor = 'rgba(255, 222, 120, 0.9)';
      ctx.shadowBlur = 14;
    }

    const sprite = this._getSprite(motif) || this._getSprite(MOTIFS.FLUTE);
    if (sprite) {
      const mip = this._getMipSprite(motif || MOTIFS.FLUTE, sprite, bw, bh);
      ctx.drawImage(mip, bx, by, bw, bh);
    } else {
      // Fallback propre si image pas encore décodée
      const grad = ctx.createLinearGradient(bx, by, bx + bw, by);
      grad.addColorStop(0, '#9e825a');
      grad.addColorStop(0.3, '#f3e5c7');
      grad.addColorStop(0.7, '#d8c096');
      grad.addColorStop(1, '#7f6642');
      ctx.fillStyle = grad;
      ctx.fillRect(bx, by, bw, bh);
    }
    ctx.shadowBlur = 0;

    // Teinte subtile du skin de marbre choisi (pour les marbres standards)
    const tint = SKIN_TINTS[this.skinId];
    if (tint && motif !== MOTIFS.OBSIDIAN && motif !== MOTIFS.RUIN) {
      ctx.save();
      ctx.globalCompositeOperation = tint.mode;
      ctx.fillStyle = tint.color;
      ctx.fillRect(bx, by, bw, bh);
      ctx.restore();
    }

    // Ombrage cylindrique 3D léger pour unifier les tambours empilés en une vraie colonne ronde
    if (motif !== MOTIFS.OBSIDIAN) {
      const cyl = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      cyl.addColorStop(0, 'rgba(32, 20, 8, 0.28)');
      cyl.addColorStop(0.18, 'rgba(255, 248, 224, 0.10)');
      cyl.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
      cyl.addColorStop(0.84, 'rgba(28, 18, 8, 0.12)');
      cyl.addColorStop(1, 'rgba(24, 14, 6, 0.34)');
      ctx.fillStyle = cyl;
      ctx.fillRect(bx, by, bw, bh);
    }

    // Fin joint horizontal entre tambours de pierre
    ctx.strokeStyle = 'rgba(42, 28, 12, 0.42)';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);

    // Illumination dorée translucide sur colonne terminée (préserve 100% du bas-relief sculpté !)
    if (opts.locked) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const goldWash = ctx.createLinearGradient(bx, by, bx + bw, by);
      goldWash.addColorStop(0, 'rgba(255, 198, 64, 0.34)');
      goldWash.addColorStop(0.5, 'rgba(255, 232, 138, 0.22)');
      goldWash.addColorStop(1, 'rgba(255, 198, 64, 0.34)');
      ctx.fillStyle = goldWash;
      ctx.fillRect(bx, by, bw, bh);
      ctx.restore();

      ctx.strokeStyle = 'rgba(255, 232, 138, 0.82)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(bx + 0.7, by + 0.7, bw - 1.4, bh - 1.4);
    } else if (opts.active) {
      ctx.strokeStyle = 'rgba(255, 230, 145, 0.92)';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(bx + 0.8, by + 0.8, bw - 1.6, bh - 1.6);
    }

    ctx.restore();
  }

  _drawIonicCapital(ctx, centerX, topY, cellSize) {
    const cap = this._getSprite('capital');
    ctx.save();
    if (cap) {
      // Strictement <= cellSize * 1.04 pour que 2 colonnes contiguës ne se mordent JAMAIS !
      const capW = cellSize * 1.03;
      const capH = capW * (cap.naturalHeight / cap.naturalWidth);
      const dx = centerX - capW / 2;
      const dy = topY - capH * 0.72;
      ctx.shadowColor = 'rgba(255, 212, 92, 0.75)';
      ctx.shadowBlur = 10;
      const mipCap = this._getMipSprite('capital', cap, capW, capH);
      ctx.drawImage(mipCap, dx, dy, capW, capH);
      ctx.shadowBlur = 0;

      // Éclat doré doux sur les volutes
      ctx.globalCompositeOperation = 'lighter';
      const glint = ctx.createRadialGradient(centerX, dy + capH * 0.35, 2, centerX, dy + capH * 0.35, capW * 0.52);
      glint.addColorStop(0, 'rgba(255, 245, 195, 0.28)');
      glint.addColorStop(1, 'rgba(255, 214, 96, 0)');
      ctx.fillStyle = glint;
      ctx.beginPath();
      ctx.arc(centerX, dy + capH * 0.35, capW * 0.52, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#f0c457';
      ctx.fillRect(centerX - cellSize * 0.5, topY - cellSize * 0.3, cellSize, cellSize * 0.32);
    }
    ctx.restore();
  }

  _drawActivePieceAndGhosts(ctx, reg, stormMode) {
    // Pendant les 5 s de mémorisation, on laisse le plan lumineux 100 % dégagé sans pierre en chute !
    if (this.engine.status !== ENGINE_STATUS.PLAYING || !this.engine.activePiece) return;
    if (this.engine.phase === ENGINE_PHASE.MEMORIZE) return;

    const { cellSize, boardX, boardY, boardH } = this.layout;
    const piece = this.engine.activePiece;
    const isSlowMo = this.engine.slowMoRemaining > 0;

    // 1) Indice solveur doré (uniquement si le joueur a activé INDICE)
    if (this.engine.hintGhost && Array.isArray(this.engine.hintGhost.cells)) {
      const pulse = 0.55 + 0.45 * Math.sin(this.time * 5);
      ctx.save();
      for (const hc of this.engine.hintGhost.cells) {
        const hp = this.cellToPixel(hc.x, hc.y);
        ctx.fillStyle = `rgba(255, 224, 110, ${0.24 * pulse})`;
        ctx.fillRect(hp.x + 2, hp.y + 2, cellSize - 4, cellSize - 4);
        ctx.strokeStyle = `rgba(255, 232, 138, ${0.95 * pulse})`;
        ctx.lineWidth = 2.2;
        ctx.strokeRect(hp.x + 2, hp.y + 2, cellSize - 4, cellSize - 4);
      }
      ctx.restore();
    }

    // 2) Chute fluide en temps réel (fallY en cases depuis le sol → 60 FPS !)
    const cells = rotatePieceCells(piece.shape, piece.rotation, piece.motifs);
    const bounds = getCellsBounds(cells);
    const anchorX = boardX + piece.x * cellSize;
    const pieceW = bounds.width * cellSize;
    const pieceH = bounds.height * cellSize;
    const topClipY = stormMode ? 6 : (this.layout.slateTopY + 3);
    const minBottomY = topClipY + 6 + pieceH;
    const rawBottomY = boardY + boardH - (piece.fallY ?? (this.engine.rows + 0.1)) * cellSize;
    const anchorBottomY = Math.max(minBottomY, Math.min(boardY + boardH, rawBottomY));

    ctx.save();

    // Repères verticaux ultra-discrets d'alignement sous la pierre qui tombe (ne triche pas sur la hauteur !)
    ctx.save();
    ctx.strokeStyle = isSlowMo ? 'rgba(255, 226, 118, 0.24)' : 'rgba(255, 236, 178, 0.13)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.moveTo(anchorX + 2, anchorBottomY + 4);
    ctx.lineTo(anchorX + 2, boardY + boardH);
    ctx.moveTo(anchorX + pieceW - 2, anchorBottomY + 4);
    ctx.lineTo(anchorX + pieceW - 2, boardY + boardH);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Faisceau lumineux vertical strié en 'lighter', STRICTEMENT confiné sous topClipY (0 dépassement sur la frise !)
    ctx.save();
    ctx.beginPath();
    ctx.rect(boardX - 4, topClipY, this.layout.boardW + 8, this.layout.h - topClipY);
    ctx.clip();
    ctx.globalCompositeOperation = 'lighter';
    const beamH = Math.max(54, cellSize * 1.45);
    const beamTop = Math.max(topClipY, anchorBottomY - pieceH - beamH);
    const beamGrad = ctx.createLinearGradient(0, beamTop, 0, anchorBottomY);
    if (isSlowMo) {
      beamGrad.addColorStop(0, 'rgba(255, 220, 96, 0)');
      beamGrad.addColorStop(0.5, 'rgba(255, 228, 128, 0.32)');
      beamGrad.addColorStop(1, 'rgba(255, 246, 188, 0.52)');
    } else if (stormMode) {
      beamGrad.addColorStop(0, 'rgba(66, 206, 255, 0)');
      beamGrad.addColorStop(0.55, 'rgba(84, 218, 255, 0.24)');
      beamGrad.addColorStop(1, 'rgba(155, 240, 255, 0.44)');
    } else {
      beamGrad.addColorStop(0, 'rgba(255, 214, 112, 0)');
      beamGrad.addColorStop(0.55, 'rgba(255, 218, 120, 0.20)');
      beamGrad.addColorStop(1, 'rgba(255, 238, 168, 0.36)');
    }
    ctx.fillStyle = beamGrad;
    ctx.fillRect(anchorX + 2, beamTop, pieceW - 4, anchorBottomY - beamTop);

    const stripeGrad = ctx.createLinearGradient(0, beamTop, 0, anchorBottomY);
    if (stormMode && !isSlowMo) {
      stripeGrad.addColorStop(0, 'rgba(175, 244, 255, 0)');
      stripeGrad.addColorStop(0.35, 'rgba(175, 244, 255, 0.24)');
      stripeGrad.addColorStop(1, 'rgba(175, 244, 255, 0.16)');
    } else {
      stripeGrad.addColorStop(0, 'rgba(255, 244, 195, 0)');
      stripeGrad.addColorStop(0.35, 'rgba(255, 244, 195, 0.26)');
      stripeGrad.addColorStop(1, 'rgba(255, 244, 195, 0.14)');
    }
    ctx.fillStyle = stripeGrad;
    for (let s = 0; s < 4; s++) {
      const sx = anchorX + (s + 0.5) * (pieceW / 4);
      ctx.fillRect(sx - 1.4, beamTop + 2, 2.8, Math.max(0, anchorBottomY - beamTop - 6));
    }
    ctx.restore();

    // Dessine les vrais blocs de marbre sculpté du fragment actif en chute
    for (const c of cells) {
      const bx = anchorX + c.dx * cellSize;
      const by = anchorBottomY - (c.dy + 1) * cellSize;
      this._drawMarbleBlock(ctx, bx, by, cellSize, c.motif, { active: true });
    }

    // Crochets d'angle dorés [ ] nets (pulsation dorée Chronos si RALENTI actif)
    const pad = 4;
    const x1 = anchorX - pad;
    const y1 = anchorBottomY - pieceH - pad;
    const x2 = anchorX + pieceW + pad;
    const y2 = anchorBottomY + pad;
    const arm = 10;
    ctx.strokeStyle = isSlowMo ? '#fff4b0' : '#ffe694';
    ctx.lineWidth = isSlowMo ? 2.8 : 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1 + arm); ctx.lineTo(x1, y1); ctx.lineTo(x1 + arm, y1);
    ctx.moveTo(x2 - arm, y1); ctx.lineTo(x2, y1); ctx.lineTo(x2, y1 + arm);
    ctx.moveTo(x1, y2 - arm); ctx.lineTo(x1, y2); ctx.lineTo(x1 + arm, y2);
    ctx.moveTo(x2 - arm, y2); ctx.lineTo(x2, y2); ctx.lineTo(x2, y2 - arm);
    ctx.stroke();

    ctx.restore();
  }

  /**
   * Vrais socles de marbre sculpté (`marble_pedestal.webp`) + plinthe marbre veiné sculpté + frise méandre (Ref 1)
   * + dallage de temple en marbre mouillé sous les 4 socles (Ref 2) + cartouches 2/5 & ✓ calés dans la base du socle !
   */
  _drawPedestalsAndFloor(ctx, reg, stormMode) {
    const { boardX, boardY, boardW, boardH, cellSize, pedestalH, floorReflectH, w, h } = this.layout;
    const floorY = boardY + boardH;
    const pedImg = this._getSprite('pedestal');
    const friezeImg = this._getSprite('frieze');
    const marbleImg = this._getSprite('marbleSlab');

    ctx.save();

    if (!stormMode) {
      // Vraie plinthe en marbre Carrare veiné sculpté (0 dégradé beige plat !)
      const px0 = boardX - 6;
      const pw = boardW + 12;
      ctx.save();
      ctx.beginPath();
      ctx.rect(px0, floorY, pw, pedestalH);
      ctx.clip();
      if (marbleImg) {
        const tileS = 220;
        for (let tx = px0; tx < px0 + pw; tx += tileS) {
          ctx.drawImage(marbleImg, tx, floorY, tileS, tileS);
        }
      } else {
        ctx.fillStyle = '#dcc8a2';
        ctx.fillRect(px0, floorY, pw, pedestalH);
      }
      // Relief de pierre taillée 3D (biseau haut lumineux + ombrage bas)
      const bevel = ctx.createLinearGradient(0, floorY, 0, floorY + pedestalH);
      bevel.addColorStop(0, 'rgba(255, 250, 232, 0.36)');
      bevel.addColorStop(0.22, 'rgba(210, 184, 138, 0.14)');
      bevel.addColorStop(0.76, 'rgba(72, 50, 22, 0.38)');
      bevel.addColorStop(1, 'rgba(36, 24, 10, 0.58)');
      ctx.fillStyle = bevel;
      ctx.fillRect(px0, floorY, pw, pedestalH);
      ctx.restore();

      if (friezeImg) {
        const fh = 11;
        const fw = Math.round(fh * (friezeImg.naturalWidth / friezeImg.naturalHeight));
        ctx.save();
        ctx.beginPath();
        ctx.rect(px0, floorY + pedestalH - fh, pw, fh);
        ctx.clip();
        for (let fx = px0; fx < px0 + pw; fx += fw) {
          ctx.drawImage(friezeImg, fx, floorY + pedestalH - fh, fw, fh);
        }
        ctx.restore();
      }
      ctx.strokeStyle = '#e5be64';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(px0, floorY, pw, pedestalH);
    } else {
      // Sur Poséidon : vrai dallage/marchepied de temple en pierre mouillée ancrant les 4 socles !
      const daisTop = floorY + pedestalH - 12;
      const daisH = Math.max(floorReflectH + 16, h - daisTop);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, daisTop, w, daisH);
      ctx.clip();
      if (marbleImg) {
        const tileS = 240;
        ctx.globalAlpha = 0.42;
        for (let tx = 0; tx < w; tx += tileS) {
          ctx.drawImage(marbleImg, tx, daisTop, tileS, tileS);
        }
        ctx.globalAlpha = 1;
      }
      const wetGrad = ctx.createLinearGradient(0, daisTop, 0, daisTop + daisH);
      wetGrad.addColorStop(0, 'rgba(18, 42, 70, 0.86)');
      wetGrad.addColorStop(0.25, 'rgba(12, 28, 48, 0.76)');
      wetGrad.addColorStop(1, 'rgba(6, 15, 28, 0.92)');
      ctx.fillStyle = wetGrad;
      ctx.fillRect(0, daisTop, w, daisH);
      // Lignes de joints de dalles de temple en perspective douce
      ctx.strokeStyle = 'rgba(140, 210, 255, 0.20)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, daisTop + 1);
      ctx.lineTo(w, daisTop + 1);
      ctx.moveTo(0, daisTop + 14);
      ctx.lineTo(w, daisTop + 14);
      for (let i = 1; i < 7; i++) {
        const gx = (w / 7) * i;
        ctx.moveTo(gx, daisTop);
        ctx.lineTo(gx + (gx - w / 2) * 0.25, daisTop + daisH);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Socles individuels de marbre sculpté sous chaque colonne cible (Ref 1 & Ref 2 !)
    for (const colDef of this.engine.columns) {
      const info = this.engine.inspectColumnBay(colDef.bay);
      const px = boardX + colDef.bay * cellSize;
      const cx = px + cellSize / 2;

      // 1) Reflets dorés/bleus animés sur le dallage mouillé sous chaque colonne (Ref 2 !)
      if (stormMode) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const shimmer = 0.78 + 0.22 * Math.sin(this.time * 2.9 + colDef.bay * 1.4);
        const refY = floorY + pedestalH - 4;
        const refH = floorReflectH + 18;
        const refG = ctx.createRadialGradient(cx, refY, 3, cx, refY + refH * 0.55, cellSize * 0.9);
        if (colDef.completed) {
          refG.addColorStop(0, `rgba(255, 224, 114, ${0.65 * shimmer})`);
          refG.addColorStop(0.5, `rgba(255, 190, 68, ${0.28 * shimmer})`);
          refG.addColorStop(1, 'rgba(255, 180, 48, 0)');
        } else {
          refG.addColorStop(0, `rgba(115, 210, 255, ${0.22 * shimmer})`);
          refG.addColorStop(1, 'rgba(90, 170, 240, 0)');
        }
        ctx.fillStyle = refG;
        ctx.fillRect(px - cellSize * 0.35, refY - 4, cellSize * 1.7, refH + 10);
        ctx.restore();
      }

      // 2) Vrai sprite socle de marbre sculpté (ancré juste sous la 1re pierre)
      const pedW = Math.min(cellSize - 2, cellSize * 0.96);
      const pedDrawH = Math.min(pedestalH - (stormMode ? 0 : 9), pedW * 0.80);
      if (pedImg) {
        const mipPed = this._getMipSprite('pedestal', pedImg, pedW, pedDrawH);
        ctx.drawImage(mipPed, cx - pedW / 2, floorY - 3, pedW, pedDrawH);
        if (colDef.completed) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = 'rgba(255, 216, 102, 0.20)';
          ctx.fillRect(cx - pedW / 2, floorY - 2, pedW, pedDrawH);
          ctx.restore();
        }
      }

      // 3) Cartouche incrusté proprement DANS la base inférieure du socle (ne mord plus sur la moulure supérieure !)
      const badgeW = Math.max(24, Math.min(cellSize - 10, 42));
      const badgeH = Math.max(15, Math.min(pedestalH * 0.42, 19));
      const bx = cx - badgeW / 2;
      const by = stormMode
        ? floorY + pedDrawH - badgeH + 3
        : floorY + pedestalH - 12 - badgeH;

      ctx.fillStyle = colDef.completed ? '#14351c' : (info.overbuilt ? '#4a1816' : '#0d1e33');
      ctx.beginPath();
      ctx.roundRect(bx, by, badgeW, badgeH, 3.5);
      ctx.fill();
      ctx.strokeStyle = colDef.completed ? '#ffe072' : (info.overbuilt ? '#ff745c' : '#e0b356');
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.font = `700 ${Math.max(10, Math.floor(badgeH * 0.62))}px "Lora", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const bpVisible = this.engine.getBlueprintAlpha() > 0.15;
      if (colDef.completed) {
        ctx.fillStyle = '#9cff85';
        ctx.fillText('✓', cx, by + badgeH / 2 + 0.5);
      } else if (bpVisible) {
        ctx.fillStyle = '#fff3d4';
        ctx.fillText(`${info.height}/${colDef.targetHeight}`, cx, by + badgeH / 2 + 0.5);
      } else {
        // Mode Mémoire caché : on affiche uniquement ce qui est déjà posé (jamais targetHeight !)
        ctx.fillStyle = info.height > 0 ? '#ffe59c' : 'rgba(235, 214, 168, 0.65)';
        ctx.fillText(info.height > 0 ? `${info.height}` : '•', cx, by + badgeH / 2 + 0.5);
      }
    }

    ctx.restore();
  }

  _drawPowerTargetingOverlay(ctx) {
    const mode = this.engine.activePowerMode;
    const targets = mode === 'poseidon' ? this.engine.getPoseidonTargets() : this.engine.getZeusTargets();
    const { cellSize } = this.layout;
    const pulse = 0.55 + 0.45 * Math.sin(this.time * 6.5);

    ctx.save();
    for (const t of targets) {
      const p = this.cellToPixel(t.x, t.y);
      ctx.fillStyle = mode === 'poseidon'
        ? `rgba(63, 210, 255, ${0.30 * pulse})`
        : `rgba(255, 224, 96, ${0.34 * pulse})`;
      ctx.fillRect(p.x + 1, p.y + 1, cellSize - 2, cellSize - 2);
      ctx.strokeStyle = mode === 'poseidon' ? '#7ce7ff' : '#fff08a';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(p.x + 2, p.y + 2, cellSize - 4, cellSize - 4);
    }
    ctx.restore();
  }

  _drawLivingAtmosphere(ctx, w, h, reg, stormMode) {
    ctx.save();
    // Halos chauds vacillants des braseros latéraux (60 FPS)
    const flicker = 0.86 + 0.14 * Math.sin(this.time * 9.5) + 0.07 * Math.sin(this.time * 17.3);
    const braziers = stormMode
      ? [{ x: w * 0.09, y: h * 0.79 }, { x: w * 0.92, y: h * 0.84 }]
      : [{ x: w * 0.055, y: h * 0.72 }, { x: w * 0.945, y: h * 0.72 }];

    ctx.globalCompositeOperation = 'lighter';
    for (const b of braziers) {
      const rad = Math.max(38, w * 0.13) * flicker;
      const g = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, rad);
      g.addColorStop(0, 'rgba(255, 214, 112, 0.38)');
      g.addColorStop(0.45, 'rgba(255, 134, 42, 0.15)');
      g.addColorStop(1, 'rgba(255, 110, 20, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';

    // Particules d'ambiance discrètes
    for (const a of this.ambient) {
      const px = a.x * w;
      const py = a.y * h;
      const sway = Math.sin(this.time * 2.2 + a.phase) * 5;
      if (stormMode) {
        ctx.strokeStyle = `rgba(175, 224, 255, ${a.alpha * 0.42})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 3.5, py + 13);
        ctx.stroke();
      } else if (reg.ambientType === 'olive_leaves') {
        ctx.fillStyle = `rgba(176, 204, 112, ${a.alpha * 0.5})`;
        ctx.beginPath();
        ctx.ellipse(px + sway, py, a.size * 1.3, a.size * 0.55, this.time + a.phase, 0, Math.PI * 2);
        ctx.fill();
      } else if (reg.ambientType === 'embers') {
        ctx.fillStyle = `rgba(255, 136, 56, ${a.alpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(px + sway * 0.4, py, a.size * 0.75, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const pulse = 0.4 + 0.6 * Math.sin(this.time * 3 + a.phase);
        ctx.fillStyle = reg.ambientType === 'oracle_mist'
          ? `rgba(208, 160, 255, ${a.alpha * pulse * 0.5})`
          : `rgba(255, 234, 148, ${a.alpha * pulse * 0.5})`;
        ctx.beginPath();
        ctx.arc(px + sway, py, a.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _drawEffectsAndParticles(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const ef of this.effects) {
      const p = ef.t / ef.duration;
      if (ef.type === 'wave') {
        ctx.strokeStyle = `rgba(105, 228, 255, ${1 - p})`;
        ctx.lineWidth = 3.5 * (1 - p);
        ctx.beginPath();
        ctx.arc(ef.x, ef.y, 12 + p * 68, 0, Math.PI * 2);
        ctx.stroke();
      } else if (ef.type === 'bolt') {
        ctx.strokeStyle = `rgba(255, 246, 178, ${1 - p})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ef.x + (Math.random() - 0.5) * 16, 0);
        ctx.lineTo(ef.x + (Math.random() - 0.5) * 24, ef.y * 0.45);
        ctx.lineTo(ef.x + (Math.random() - 0.5) * 14, ef.y * 0.75);
        ctx.lineTo(ef.x, ef.y);
        ctx.stroke();
      } else if (ef.type === 'shield_ring') {
        ctx.strokeStyle = `rgba(255, 224, 114, ${1 - p})`;
        ctx.lineWidth = 4 * (1 - p);
        ctx.beginPath();
        ctx.arc(ef.x, ef.y, 10 + p * 54, 0, Math.PI * 2);
        ctx.stroke();
      } else if (ef.type === 'crumble_cells' && Array.isArray(ef.cells)) {
        const a = Math.max(0, 1 - p);
        const cs = this.layout.cellSize;
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        for (const c of ef.cells) {
          const cp = this.cellToPixel(c.x, c.y);
          const fallOff = p * p * 18;
          ctx.fillStyle = `rgba(218, 42, 34, ${0.65 * a})`;
          ctx.fillRect(cp.x + 2, cp.y + 2 + fallOff, cs - 4, cs - 4);
          ctx.strokeStyle = `rgba(255, 198, 160, ${0.95 * a})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cp.x + 6, cp.y + 6 + fallOff);
          ctx.lineTo(cp.cx, cp.cy + fallOff);
          ctx.lineTo(cp.x + cs - 8, cp.y + cs - 6 + fallOff);
          ctx.moveTo(cp.x + cs - 7, cp.y + 8 + fallOff);
          ctx.lineTo(cp.cx - 2, cp.cy + 2 + fallOff);
          ctx.stroke();
        }
        ctx.restore();
      } else if (ef.type === 'column_ascend') {
        const topP = this.cellToPixel(ef.bay, ef.height - 1);
        const grad = ctx.createLinearGradient(0, topP.y - 40, 0, topP.y + ef.height * this.layout.cellSize);
        grad.addColorStop(0, 'rgba(255, 244, 185, 0)');
        grad.addColorStop(0.5, `rgba(255, 228, 130, ${(1 - p) * 0.36})`);
        grad.addColorStop(1, 'rgba(255, 210, 90, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(topP.x - 4, topP.y - 40, this.layout.cellSize + 8, ef.height * this.layout.cellSize + 44);
      }
    }

    // Fines étincelles cristallines (JAMAIS de gros ronds flous !)
    for (const pt of this.particles) {
      const a = Math.max(0, pt.life / pt.maxLife);
      const arm = pt.size * 2.2;
      ctx.strokeStyle = `rgba(255, 246, 200, ${a * 0.78})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pt.x - arm, pt.y); ctx.lineTo(pt.x + arm, pt.y);
      ctx.moveTo(pt.x, pt.y - arm); ctx.lineTo(pt.x, pt.y + arm);
      ctx.stroke();
      ctx.fillStyle = `rgba(255, 254, 238, ${a * 0.92})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.min(1.4, pt.size * 0.65), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const n = parseInt(clean, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
}
