// L’Archéologue des Brumes — Moteur de rendu 2.5D illustré, pleine définition (finition Fable 5.2)
// CONTE GAMES STUDIO — fidèle aux références ref2 & ref3 : lumière chaude vivante, poussières d'or,
// reliques brillantes, cadre de pierre épais en 9 morceaux (zéro étirement), zéro shadowBlur en boucle.

import { RELICS_CATALOG, BRUSH_SKINS } from '../core/constants.js';

const MAX_CANVAS_PIXELS = 8_500_000; // garde-fou mémoire 4K HiDPI (≈ 2915 x 2915)
const FRAME_RIM_SRC = 0.19;   // épaisseur du cadre dans l'image source (fraction de la largeur)
const FRAME_CORNER_SRC = 0.30; // taille d'un coin dans l'image source

// Cache partagé des textures du plateau (zéro flash brun/jaune au lancement d'un niveau)
const SHARED_ASSETS = new Map();
const SHARED_PROMISES = new Map();
const CORE_BOARD_ENTRIES = [
  ['frame_stone', 'assets/ui/grid_frame_stone.webp'],
  ['tile_sand', 'assets/sprites/tile_sand.webp'],
  ['tile_cracked', 'assets/sprites/tile_cracked.webp'],
  ['tile_crust', 'assets/sprites/tile_crust.webp'],
  ['tile_bedrock', 'assets/sprites/tile_bedrock.webp'],
  ['tile_alcove', 'assets/sprites/tile_alcove.webp'],
  ['brush', 'assets/sprites/brush_tool.webp']
];
const UI_PRELOAD_URLS = [
  'assets/ui/btn_teal_gold_l.webp', 'assets/ui/btn_teal_gold_m.webp', 'assets/ui/btn_teal_gold_r.webp',
  'assets/ui/btn_terra_gold_l.webp', 'assets/ui/btn_terra_gold_m.webp', 'assets/ui/btn_terra_gold_r.webp',
  'assets/ui/tray_relic_shelf_l.webp', 'assets/ui/tray_relic_shelf_m.webp', 'assets/ui/tray_relic_shelf_r.webp',
  'assets/ui/panel_stone_ornate_top.webp', 'assets/ui/panel_stone_ornate_mid.webp', 'assets/ui/panel_stone_ornate_bot.webp',
  'assets/ui/frame_card.webp'
];

function loadCachedImage(key, src) {
  if (typeof Image === 'undefined') return Promise.resolve(null);
  const existing = SHARED_ASSETS.get(key);
  if (existing && existing.complete && existing.naturalWidth > 0) {
    return Promise.resolve(existing);
  }
  if (SHARED_PROMISES.has(key)) return SHARED_PROMISES.get(key);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      SHARED_ASSETS.set(key, img);
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
  SHARED_PROMISES.set(key, p);
  return p;
}

export function preloadBoardAssets(relicIds = [], bgFile = null) {
  if (typeof Image === 'undefined') return Promise.resolve();
  const tasks = [];
  for (const [key, src] of CORE_BOARD_ENTRIES) tasks.push(loadCachedImage(key, src));
  for (const url of UI_PRELOAD_URLS) tasks.push(loadCachedImage(`ui:${url}`, url));
  if (bgFile) tasks.push(loadCachedImage(`bg:${bgFile}`, bgFile));
  const idSet = new Set(relicIds || []);
  for (const rel of RELICS_CATALOG) {
    if (idSet.size === 0 || idSet.has(rel.id)) {
      tasks.push(loadCachedImage(`relic_${rel.id}`, rel.file));
    }
  }
  return Promise.all(tasks);
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

function makeGlowSprite(cInner, cMid, size = 128) {
  if (typeof document === 'undefined') return null;
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const h = size / 2;
  const grad = g.createRadialGradient(h, h, size * 0.03, h, h, h * 0.97);
  grad.addColorStop(0, cInner);
  grad.addColorStop(0.45, cMid);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

// Étoile scintillante à 4 branches (reflet de métal poli)
function makeSparkleSprite(size = 96) {
  if (typeof document === 'undefined') return null;
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const h = size / 2;
  const core = g.createRadialGradient(h, h, 0, h, h, h * 0.42);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(0.35, 'rgba(255,246,200,0.75)');
  core.addColorStop(1, 'rgba(255,220,120,0)');
  g.fillStyle = core;
  g.fillRect(0, 0, size, size);
  g.fillStyle = 'rgba(255,252,235,0.95)';
  for (let i = 0; i < 2; i++) {
    g.save();
    g.translate(h, h);
    g.rotate(i * Math.PI / 2);
    g.beginPath();
    g.moveTo(-h * 0.98, 0);
    g.quadraticCurveTo(0, -h * 0.07, h * 0.98, 0);
    g.quadraticCurveTo(0, h * 0.07, -h * 0.98, 0);
    g.fill();
    g.restore();
  }
  return c;
}

// Rayon de lumière doux (bords estompés), dessiné du haut vers le bas
function makeRaySprite(rgb) {
  if (typeof document === 'undefined') return null;
  const w = 128;
  const h = 512;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const v = g.createLinearGradient(0, 0, 0, h);
  v.addColorStop(0, `rgba(${rgb},0.55)`);
  v.addColorStop(0.55, `rgba(${rgb},0.22)`);
  v.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = v;
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'destination-in';
  const s = g.createLinearGradient(0, 0, w, 0);
  s.addColorStop(0, 'rgba(0,0,0,0)');
  s.addColorStop(0.5, 'rgba(0,0,0,1)');
  s.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = s;
  g.fillRect(0, 0, w, h);
  return c;
}

// Ombre douce carrée (posée sous chaque dalle pour le relief)
function makeSoftShadowSprite() {
  if (typeof document === 'undefined') return null;
  const size = 96;
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  for (let i = 0; i < 10; i++) {
    const inset = 2 + i * 2.2;
    g.fillStyle = 'rgba(8, 5, 2, 0.115)';
    g.beginPath();
    g.roundRect(inset, inset, size - inset * 2, size - inset * 2, 14);
    g.fill();
  }
  return c;
}

function ambientPalette(type) {
  switch (type) {
    case 'ice': return { mote: ['rgba(215,250,255,0.95)', 'rgba(120,220,255,0.30)'], ray: '190,240,255', rays: true, halo: false };
    case 'sunken': return { mote: ['rgba(200,255,248,0.90)', 'rgba(80,230,220,0.26)'], ray: '170,255,240', rays: true, halo: false };
    case 'volcano': return { mote: ['rgba(255,214,150,0.98)', 'rgba(255,110,30,0.40)'], ray: '255,150,70', rays: false, halo: true };
    case 'troglodyte': return { mote: ['rgba(255,232,170,0.95)', 'rgba(255,170,60,0.32)'], ray: '255,214,140', rays: true, halo: true };
    case 'coast': return { mote: ['rgba(255,252,230,0.95)', 'rgba(255,236,170,0.28)'], ray: '255,244,200', rays: true, halo: false };
    case 'desert': return { mote: ['rgba(255,236,180,0.95)', 'rgba(255,190,90,0.30)'], ray: '255,214,150', rays: true, halo: false };
    case 'canyon': return { mote: ['rgba(255,232,170,0.95)', 'rgba(255,170,70,0.30)'], ray: '255,210,140', rays: true, halo: true };
    case 'forest': return { mote: ['rgba(240,255,190,0.95)', 'rgba(190,230,90,0.28)'], ray: '250,244,180', rays: true, halo: false };
    case 'lostcity': return { mote: ['rgba(255,240,190,0.98)', 'rgba(255,205,90,0.32)'], ray: '255,236,170', rays: true, halo: false };
    default: return { mote: ['rgba(255,240,170,0.96)', 'rgba(255,200,80,0.30)'], ray: '255,238,170', rays: true, halo: true };
  }
}

export class BoardRenderer {
  constructor(canvas, saveManager) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    this.save = saveManager;

    this.assets = {};
    this.loadedCount = 0;
    this.totalAssets = 0;

    // Sprites de lumière pré-calculés (aucun shadowBlur pendant le jeu)
    this.glowGoldSprite = makeGlowSprite('rgba(255, 222, 110, 0.90)', 'rgba(255, 165, 30, 0.26)');
    this.glowCyanSprite = makeGlowSprite('rgba(105, 240, 235, 0.85)', 'rgba(30, 175, 200, 0.20)');
    this.glowWarmSprite = makeGlowSprite('rgba(255, 196, 90, 0.85)', 'rgba(255, 110, 25, 0.16)', 256);
    this.mistWarmSprite = makeGlowSprite('rgba(255, 244, 210, 0.24)', 'rgba(255, 224, 156, 0.08)', 256);
    this.sparkleSprite = makeSparkleSprite();
    this.shadowSprite = makeSoftShadowSprite();
    this.moteSprite = null;
    this.raySprite = null;
    this._ambientKey = '';
    this._fx = null;        // petit canevas de travail pour le reflet des reliques
    this._frameCache = null; // cadre de pierre pré-assemblé (redessiné seulement si la taille change)
    this._frameKey = '';

    this.time = 0;
    this.quality = 0; // 0 = pleine qualité, 1 = allégé, 2 = très allégé (palier automatique si le téléphone peine)
    this.particles = [];
    this.digDust = [];
    this.floatingPopups = [];
    this.birds = [
      { x: 0.22, y: 0.14, speed: 0.042, wingPhase: 0.0, scale: 1.0 },
      { x: 0.62, y: 0.10, speed: 0.031, wingPhase: 2.1, scale: 0.78 }
    ];

    this.gridRect = { x: 0, y: 0, w: 0, h: 0, cellSize: 64, gap: 4 };
    this._initParticles();
    this._preloadAssets();
  }

  _preloadAssets() {
    const entries = [...CORE_BOARD_ENTRIES];
    for (const rel of RELICS_CATALOG) {
      entries.push([`relic_${rel.id}`, rel.file]);
    }
    this.totalAssets = entries.length;
    for (const [key, src] of entries) {
      const cached = SHARED_ASSETS.get(key);
      if (cached && cached.complete && cached.naturalWidth > 0) {
        this.assets[key] = cached;
        this.loadedCount += 1;
        continue;
      }
      loadCachedImage(key, src).then((img) => {
        if (img) {
          this.assets[key] = img;
          if (key === 'frame_stone') this._frameKey = '';
        }
        this.loadedCount += 1;
      });
    }
  }

  /** Attend que les textures critiques du niveau soient décodées (évite tout écran transitoire plat). */
  whenCoreReady(relicIds = [], bgFile = null, timeoutMs = 800) {
    const needed = CORE_BOARD_ENTRIES.map(([k, s]) => loadCachedImage(k, s).then((img) => {
      if (img) {
        this.assets[k] = img;
        if (k === 'frame_stone') this._frameKey = '';
      }
    }));
    for (const id of (relicIds || [])) {
      const rel = RELICS_CATALOG.find((r) => r.id === id);
      if (rel) {
        const key = `relic_${rel.id}`;
        needed.push(loadCachedImage(key, rel.file).then((img) => {
          if (img) this.assets[key] = img;
        }));
      }
    }
    if (bgFile) needed.push(loadCachedImage(`bg:${bgFile}`, bgFile));
    for (const url of UI_PRELOAD_URLS.slice(0, 9)) needed.push(loadCachedImage(`ui:${url}`, url));
    const waitAll = Promise.all(needed);
    if (!timeoutMs) return waitAll;
    return Promise.race([waitAll, new Promise((r) => setTimeout(r, timeoutMs))]);
  }

  _initParticles() {
    this.particles = [];
    for (let i = 0; i < 34; i++) {
      this.particles.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.018,
        vy: -0.012 - Math.random() * 0.025,
        size: 1.4 + Math.random() * 2.8,
        alpha: 0.40 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  spawnDigBurst(r, c, isRelic, isCrust = false, { isGolden = false, combo = 0 } = {}) {
    const cs = this.gridRect.cellSize;
    const cx = this.gridRect.x + c * (cs + this.gridRect.gap) + cs * 0.5;
    const cy = this.gridRect.y + r * (cs + this.gridRect.gap) + cs * 0.5;
    const k = cs / 64; // les éclats suivent la taille des dalles (téléphone, PC, 4K)
    const activeSkin = BRUSH_SKINS.find((s) => s.id === this.save?.data?.selectedBrush) || BRUSH_SKINS[0];
    const count = isGolden ? 34 : (isRelic ? 24 : (isCrust ? 16 : 12));
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = ((isGolden ? 95 : (isRelic ? 72 : 48)) + Math.random() * 90) * k;
      const col = isGolden
        ? (i % 2 === 0 ? '#fff3a8' : '#ffb82e')
        : isRelic
          ? (i % 3 === 0 ? activeSkin.tint : (i % 2 === 0 ? '#ffe778' : '#65f5df'))
          : (isCrust ? '#9de6ff' : '#e6be78');
      this.digDust.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 22 * k,
        g: 180 * k,
        life: 0,
        maxLife: isGolden ? 0.85 : (isRelic ? 0.68 : 0.45),
        size: (isGolden ? (3.5 + Math.random() * 4.5) : (isRelic ? (3 + Math.random() * 4) : (2.5 + Math.random() * 3))) * k,
        color: col
      });
    }
    if (isGolden) {
      this.floatingPopups.push({ x: cx, y: cy - cs * 0.16, text: '★ +4s · +5', life: 0, maxLife: 1.05, color: '#fff08a' });
    } else if (isRelic && combo >= 2) {
      this.floatingPopups.push({ x: cx, y: cy - cs * 0.16, text: `×${combo} !`, life: 0, maxLife: 0.9, color: '#7efce2' });
    } else if (isRelic) {
      this.floatingPopups.push({ x: cx, y: cy - cs * 0.12, text: '+1', life: 0, maxLife: 0.75, color: '#ffea80' });
    }
  }

  /** Palier d'allègement automatique (appelé par l'appli si la fluidité baisse durablement). */
  lowerQuality() {
    if (this.quality >= 2) return false;
    this.quality += 1;
    this.resize(this.cssW, this.cssH, this._dpr || 1);
    return true;
  }

  /** Remonte vers la pleine définition 4K HiDPI dès que la fluidité redevient stable. */
  raiseQuality() {
    if (this.quality <= 0) return false;
    this.quality -= 1;
    this.resize(this.cssW, this.cssH, this._dpr || 1);
    return true;
  }

  resize(cssWidth, cssHeight, dpr = 1) {
    const w = Math.max(120, Math.floor(cssWidth));
    const h = Math.max(120, Math.floor(cssHeight));
    this._dpr = dpr;
    // Pleine définition de l'écran (jusqu'à x3), allégée seulement par les paliers automatiques
    let scale = Math.min(3, Math.max(1, dpr));
    if (this.quality === 1) scale = Math.max(1, scale * 0.75);
    else if (this.quality >= 2) scale = Math.max(1, scale * 0.5);
    if (w * h * scale * scale > MAX_CANVAS_PIXELS) scale = Math.max(1, Math.sqrt(MAX_CANVAS_PIXELS / (w * h)));
    const pw = Math.floor(w * scale);
    const ph = Math.floor(h * scale);
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
      this._frameKey = '';
    }
    this.cssW = w;
    this.cssH = h;
    this.scale = scale;
  }

  hitTest(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = (clientX - rect.left) * (this.cssW / rect.width);
    const y = (clientY - rect.top) * (this.cssH / rect.height);
    const { x: gx, y: gy, cellSize, gap } = this.gridRect;
    if (!this.lastRows || !this.lastCols) return null;
    const step = cellSize + gap;
    const col = Math.floor((x - gx + gap * 0.5) / step);
    const row = Math.floor((y - gy + gap * 0.5) / step);
    if (row < 0 || row >= this.lastRows || col < 0 || col >= this.lastCols) return null;
    return { r: row, c: col };
  }

  update(dt, chapter) {
    const calm = Boolean(this.save?.data?.calmMode);
    const stepDt = Math.min(0.1, Math.max(0, dt));
    this.time += stepDt;

    if (!calm) {
      const rising = chapter?.ambientType === 'sunken' || chapter?.ambientType === 'volcano';
      for (const p of this.particles) {
        p.x += p.vx * stepDt;
        p.y += p.vy * stepDt;
        if (rising) {
          if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        } else {
          if (p.y < -0.05) p.y = 1.05;
          if (p.y > 1.05) p.y = -0.05;
        }
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;
      }
      for (const b of this.birds) {
        b.x += b.speed * stepDt;
        b.wingPhase += stepDt * 7.2;
        if (b.x > 1.15) b.x = -0.15;
      }
    }

    for (let i = this.digDust.length - 1; i >= 0; i--) {
      const d = this.digDust[i];
      d.life += stepDt;
      d.x += d.vx * stepDt;
      d.y += d.vy * stepDt;
      d.vy += (d.g || 180) * stepDt;
      if (d.life >= d.maxLife) this.digDust.splice(i, 1);
    }

    const rise = this.gridRect.cellSize * 0.55;
    for (let i = this.floatingPopups.length - 1; i >= 0; i--) {
      const fp = this.floatingPopups[i];
      fp.life += stepDt;
      fp.y -= rise * stepDt;
      if (fp.life >= fp.maxLife) this.floatingPopups.splice(i, 1);
    }
  }

  _computeLayout(w, h, rows, cols) {
    const side = Math.min(w, h);
    const gap = Math.max(3, Math.round(side * 0.012));
    const margin = Math.max(6, Math.round(side * 0.018)); // place de l'ombre autour du cadre
    const RIM = 0.36; // épaisseur du cadre = 36 % d'une dalle (cadre de pierre épais comme ref2)
    const cw = (w - margin * 2 - gap * (cols - 1)) / (cols + RIM * 2);
    const ch = (h - margin * 2 - gap * (rows - 1)) / (rows + RIM * 2);
    const maxCell = side * 0.30;
    const cellSize = Math.max(24, Math.floor(Math.min(cw, ch, maxCell)));
    const rim = Math.max(12, Math.round(cellSize * RIM));
    const gridW = cellSize * cols + gap * (cols - 1);
    const gridH = cellSize * rows + gap * (rows - 1);
    return { gap, cellSize, rim, gridW, gridH };
  }

  render(engine, chapter, showKeyboardCursor = false) {
    if (!engine || !this.cssW || !this.cssH) return;
    const ctx = this.ctx;
    const w = this.cssW;
    const h = this.cssH;

    ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    this.lastRows = engine.rows;
    this.lastCols = engine.cols;

    // 1) Lumière vivante derrière le plateau (rayons chauds, poussières, oiseaux)
    this._renderLivingAmbient(ctx, w, h, chapter, false);

    // 2) Géométrie : grille carrée centrée + cadre de pierre épais
    const { gap, cellSize, rim, gridW, gridH } = this._computeLayout(w, h, engine.rows, engine.cols);
    const shakeAmp = cellSize * 0.06;
    const shakeX = engine.shakeTimer > 0 ? Math.sin(this.time * 55) * shakeAmp * (engine.shakeTimer / 0.24) : 0;
    const gx = Math.round((w - gridW) * 0.5 + shakeX);
    const gy = Math.round((h - gridH) * 0.5);
    this.gridRect = { x: gx, y: gy, w: gridW, h: gridH, cellSize, gap };

    const fx = gx - rim;
    const fy = gy - rim;
    const fw = gridW + rim * 2;
    const fh = gridH + rim * 2;

    // 3) Ombre portée du cadre + fond chaud sous les dalles
    this._drawFrameUnderlay(ctx, fx, fy, fw, fh, rim, gx, gy, gridW, gridH);

    // 4) Chaque case
    const isPausedMasked = engine.paused;
    const shine = this.quality < 2 && !this.save?.data?.calmMode;
    const tileRadius = Math.max(4, cellSize * 0.09);
    for (let r = 0; r < engine.rows; r++) {
      for (let c = 0; c < engine.cols; c++) {
        const cell = engine.grid[r][c];
        const cx = gx + c * (cellSize + gap);
        const cy = gy + r * (cellSize + gap);

        if (isPausedMasked) {
          // PAUSE : grille strictement masquée (zéro triche)
          this._drawCellSprite(ctx, 'tile_bedrock', cx, cy, cellSize, '#3a3026');
          continue;
        }
        if (cell.isObstacle) {
          this._drawCellSprite(ctx, 'tile_bedrock', cx, cy, cellSize, '#4d463c');
          continue;
        }

        const waveThreshold = (r + 0.5) / engine.rows;
        const coveredByWave =
          engine.phase === 'dig' ||
          engine.phase === 'victory' ||
          engine.phase === 'defeat' ||
          (engine.phase === 'covering' && engine.coverProgress >= waveThreshold);

        if (!coveredByWave) {
          // OBSERVATION : alcôve ouverte + relique rayonnante
          this._drawCellSprite(ctx, 'tile_alcove', cx, cy, cellSize, '#302217', false);
          if (cell.relicIndex >= 0) {
            const pulse = 0.85 + 0.15 * Math.sin(this.time * 4.5 + r + c);
            this._drawGlow(ctx, this.glowGoldSprite, cx, cy, cellSize, cell.isGolden ? 1.46 : 1.24, (cell.isGolden ? 0.95 : 0.68) * pulse);
            if (cell.isGolden) this._drawGoldenAuraRing(ctx, cx, cy, cellSize);
            this._drawRelic(ctx, cell.relicId, cx, cy, cellSize, 0.84, shine, r * 7 + c * 3);
          }
          continue;
        }

        if (cell.dug) {
          if (cell.relicIndex >= 0) {
            this._drawCellSprite(ctx, 'tile_alcove', cx, cy, cellSize, '#302217', false);
            const popScale = cell.revealAnim < 1
              ? 0.65 + 0.42 * Math.sin(cell.revealAnim * Math.PI * 0.8)
              : 1.0;
            this._drawGlow(ctx, this.glowGoldSprite, cx, cy, cellSize, 1.30, cell.isGolden ? 0.96 : 0.74);
            if (cell.isGolden) this._drawGoldenAuraRing(ctx, cx, cy, cellSize);
            this._drawRelic(ctx, cell.relicId, cx, cy, cellSize, 0.84 * popScale, shine, r * 7 + c * 3);
          } else {
            this._drawCellSprite(ctx, 'tile_cracked', cx, cy, cellSize, '#7b6248');
          }
        } else {
          if (engine.phase === 'defeat' && cell.relicIndex >= 0) {
            // Défaite : on montre doucement les reliques manquées pour apprendre
            this._drawCellSprite(ctx, 'tile_alcove', cx, cy, cellSize, '#302217', false);
            ctx.globalAlpha = 0.65;
            this._drawRelic(ctx, cell.relicId, cx, cy, cellSize, 0.78, false, 0);
            ctx.globalAlpha = 1;
          } else if (cell.hasCrust) {
            this._drawCellSprite(ctx, 'tile_crust', cx, cy, cellSize, '#5e7382');
            if (chapter?.id === 7 || chapter?.id === 10) {
              ctx.fillStyle = 'rgba(255, 110, 45, 0.18)';
              ctx.beginPath();
              ctx.roundRect(cx + 2, cy + 2, cellSize - 4, cellSize - 4, tileRadius);
              ctx.fill();
            }
          } else {
            this._drawCellSprite(ctx, 'tile_sand', cx, cy, cellSize, '#b98c52');
            if (chapter?.sandTint) {
              ctx.fillStyle = chapter.sandTint;
              ctx.beginPath();
              ctx.roundRect(cx + 2, cy + 2, cellSize - 4, cellSize - 4, tileRadius);
              ctx.fill();
            }
          }

          // Vague de sable doré pendant le recouvrement
          if (engine.phase === 'covering') {
            const localWave = Math.max(0, 1 - (engine.coverProgress - waveThreshold) * 4);
            if (localWave > 0 && localWave < 1) {
              ctx.fillStyle = `rgba(255, 228, 150, ${(0.60 * localWave).toFixed(2)})`;
              ctx.beginPath();
              ctx.roundRect(cx, cy, cellSize, cellSize, tileRadius);
              ctx.fill();
            }
          }

          // Lueur d'indice
          if (engine.hintPulseCell && engine.hintPulseCell.r === r && engine.hintPulseCell.c === c) {
            const p = 0.55 + 0.45 * Math.sin(this.time * 9);
            this._drawGlow(ctx, this.glowCyanSprite, cx, cy, cellSize, 1.34, p);
            ctx.strokeStyle = '#7bf5e4';
            ctx.lineWidth = Math.max(2.5, cellSize * 0.05);
            ctx.beginPath();
            ctx.roundRect(cx + 2, cy + 2, cellSize - 4, cellSize - 4, tileRadius);
            ctx.stroke();
          }
        }

        // Curseur clavier (PC)
        if (showKeyboardCursor && engine.phase === 'dig' && engine.cursor.r === r && engine.cursor.c === c) {
          ctx.strokeStyle = '#ffe57f';
          ctx.lineWidth = Math.max(2.5, cellSize * 0.045);
          ctx.beginPath();
          ctx.roundRect(cx + 1.5, cy + 1.5, cellSize - 3, cellSize - 3, tileRadius);
          ctx.stroke();
        }
      }
    }

    // 5) Cadre de pierre sculptée épais, assemblé en 9 morceaux sans étirement (pré-calculé)
    this._drawStoneFrame(ctx, fx, fy, fw, fh, rim);

    // 6) Pinceau de fouille
    if (engine.brushAnim && !isPausedMasked) {
      const ba = engine.brushAnim;
      const cx = gx + ba.c * (cellSize + gap) + cellSize * 0.5;
      const cy = gy + ba.r * (cellSize + gap) + cellSize * 0.5;
      const sweep = Math.sin(ba.progress * Math.PI * 2.5) * cellSize * 0.24;
      const brushImg = this.assets.brush;
      if (brushImg) {
        const bw = cellSize * 1.15;
        const bh = bw * (brushImg.height / brushImg.width);
        ctx.save();
        ctx.translate(cx + sweep + bw * 0.16, cy - bh * 0.15);
        ctx.rotate(-0.22 + Math.sin(ba.progress * Math.PI * 3) * 0.18);
        ctx.drawImage(brushImg, -bw * 0.22, -bh * 0.82, bw, bh);
        ctx.restore();
      }
    }

    // 7) Lumière vivante devant le plateau (poussières d'or dans les rayons)
    this._renderLivingAmbient(ctx, w, h, chapter, true);

    // 8) Éclats de sable & messages +1
    for (const d of this.digDust) {
      const a = Math.max(0, 1 - d.life / d.maxLife);
      ctx.globalAlpha = a;
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (this.floatingPopups.length) {
      const fontPx = Math.max(13, Math.round(cellSize * 0.30));
      ctx.font = `900 ${fontPx}px "CinzelDeco", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      for (const fp of this.floatingPopups) {
        const a = Math.max(0, Math.min(1, (1 - fp.life / fp.maxLife) * 1.6));
        const half = ctx.measureText(fp.text).width * 0.5 + 4;
        const drawX = Math.max(half, Math.min(w - half, fp.x));
        const drawY = Math.max(fontPx * 0.7, fp.y);
        ctx.globalAlpha = a;
        ctx.lineWidth = Math.max(3, fontPx * 0.22);
        ctx.strokeStyle = '#2d1806';
        ctx.strokeText(fp.text, drawX, drawY);
        ctx.fillStyle = fp.color;
        ctx.fillText(fp.text, drawX, drawY);
      }
      ctx.globalAlpha = 1;
    }
  }

  _drawGlow(ctx, sprite, x, y, size, ratio, alpha) {
    if (!sprite) return;
    const off = (ratio - 1) * 0.5;
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.drawImage(sprite, x - size * off, y - size * off, size * ratio, size * ratio);
    ctx.globalAlpha = 1;
  }

  // Dalle : image dessinée dans ses vraies proportions (jamais étirée) + ombre douce pour le relief
  _drawCellSprite(ctx, assetKey, x, y, size, fallbackColor, withShadow = true) {
    const img = this.assets[assetKey];
    if (withShadow && this.shadowSprite && this.quality < 2) {
      ctx.drawImage(this.shadowSprite, x - size * 0.05, y - size * 0.01, size * 1.10, size * 1.12);
    }
    if (img) {
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const k = size / Math.max(iw, ih);
      const dw = iw * k;
      const dh = ih * k;
      ctx.drawImage(img, x + (size - dw) * 0.5, y + (size - dh) * 0.5, dw, dh);
    } else {
      ctx.fillStyle = fallbackColor;
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, 6);
      ctx.fill();
    }
  }

  _drawGoldenAuraRing(ctx, cx, cy, cellSize) {
    const midX = cx + cellSize * 0.5;
    const midY = cy + cellSize * 0.5;
    const rad = cellSize * 0.44;
    ctx.save();
    ctx.translate(midX, midY);
    ctx.rotate(this.time * 1.4);
    ctx.strokeStyle = 'rgba(255, 232, 118, 0.92)';
    ctx.lineWidth = Math.max(2, cellSize * 0.035);
    ctx.setLineDash([cellSize * 0.14, cellSize * 0.09]);
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Relique : proportions réelles + reflet de lumière qui glisse sur le métal + étoiles scintillantes
  _drawRelic(ctx, relicId, cx, cy, cellSize, ratio = 0.84, shine = false, seed = 0) {
    const img = this.assets[`relic_${relicId}`];
    const sz = cellSize * ratio;
    if (!img) {
      ctx.fillStyle = '#ffd55a';
      ctx.beginPath();
      ctx.arc(cx + cellSize * 0.5, cy + cellSize * 0.5, sz * 0.35, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    const ar = (img.naturalWidth || img.width) / (img.naturalHeight || img.height);
    const rw = ar >= 1 ? sz : sz * ar;
    const rh = ar >= 1 ? sz / ar : sz;
    const dx = cx + (cellSize - rw) * 0.5;
    const dy = cy + (cellSize - rh) * 0.5;

    // Cycle du reflet : il traverse la relique en 0,7 s toutes les 2,8 s (décalé d'une case à l'autre)
    const cyc = ((this.time + seed * 0.37) % 2.8) / 0.7;
    if (shine && cyc < 1) {
      const pw = Math.max(2, Math.ceil(rw * this.scale));
      const ph = Math.max(2, Math.ceil(rh * this.scale));
      if (!this._fx) this._fx = makeCanvas(pw, ph);
      const fxc = this._fx;
      if (fxc.width < pw || fxc.height < ph) {
        fxc.width = Math.max(fxc.width, pw);
        fxc.height = Math.max(fxc.height, ph);
      }
      const g = fxc.getContext('2d');
      g.globalCompositeOperation = 'source-over';
      g.clearRect(0, 0, pw, ph);
      g.drawImage(img, 0, 0, pw, ph);
      g.globalCompositeOperation = 'source-atop';
      const bx = (cyc * 1.6 - 0.3) * pw;
      const band = g.createLinearGradient(bx - pw * 0.28, 0, bx + pw * 0.28, ph * 0.35);
      band.addColorStop(0, 'rgba(255,255,255,0)');
      band.addColorStop(0.5, 'rgba(255,252,226,0.62)');
      band.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = band;
      g.fillRect(0, 0, pw, ph);
      ctx.drawImage(fxc, 0, 0, pw, ph, dx, dy, rw, rh);
    } else {
      ctx.drawImage(img, dx, dy, rw, rh);
    }

    if (shine && this.sparkleSprite) {
      const prev = ctx.globalAlpha;
      for (let i = 0; i < 2; i++) {
        const ph2 = this.time * (2.1 + i * 0.7) + seed * 1.7 + i * 2.4;
        const tw = Math.max(0, Math.sin(ph2));
        if (tw <= 0.05) continue;
        const sx = dx + rw * (0.22 + 0.56 * (((seed * 13 + i * 29) % 17) / 17));
        const sy = dy + rh * (0.16 + 0.40 * (((seed * 7 + i * 11) % 13) / 13));
        const ss = cellSize * (0.16 + 0.20 * tw);
        ctx.globalAlpha = prev * tw * 0.95;
        ctx.drawImage(this.sparkleSprite, sx - ss * 0.5, sy - ss * 0.5, ss, ss);
      }
      ctx.globalAlpha = prev;
    }
  }

  _drawFrameUnderlay(ctx, fx, fy, fw, fh, rim, gx, gy, gridW, gridH) {
    // Ombre portée douce (plusieurs couches, sans flou coûteux)
    const sh = Math.max(4, rim * 0.34);
    ctx.fillStyle = 'rgba(4, 6, 5, 0.085)';
    for (let i = 5; i >= 0; i--) {
      const grow = sh * (i / 5);
      ctx.beginPath();
      ctx.roundRect(fx - grow * 0.6, fy - grow * 0.2 + sh * 0.55, fw + grow * 1.2, fh + grow * 1.0, rim * 0.5 + grow);
      ctx.fill();
    }
    // Fond chaud sous les dalles (terre sombre)
    const pad = rim * 0.35;
    const grad = ctx.createLinearGradient(0, gy - pad, 0, gy + gridH + pad);
    grad.addColorStop(0, '#1a110a');
    grad.addColorStop(1, '#2a1c11');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(gx - pad, gy - pad, gridW + pad * 2, gridH + pad * 2, rim * 0.3);
    ctx.fill();
  }

  // Assemble le cadre une seule fois par taille : 4 coins exacts + frises répétées en miroir (aucun étirement)
  _buildFrameCache(fw, fh, rim) {
    const img = this.assets.frame_stone;
    if (!img) return null;
    const S = this.scale;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const k = (rim * S) / (FRAME_RIM_SRC * iw);           // échelle unique source -> écran
    const sc = Math.round(FRAME_CORNER_SRC * iw);          // coin source
    const dc = sc * k;                                     // coin écran
    const W = Math.round(fw * S);
    const H = Math.round(fh * S);
    const cache = makeCanvas(W, H);
    const g = cache.getContext('2d');
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';

    // Frise d'un bord : tuiles alternées normal / miroir depuis chaque coin, fondu au centre.
    const edge = (sx, sy, sw, shh, horizontal, len, thick, place) => {
      if (len <= 0) return;
      const tileLen = (horizontal ? sw : shh) * k;
      const mk = (fromEnd) => {
        const cnv = makeCanvas(horizontal ? len : thick, horizontal ? thick : len);
        const c2 = cnv.getContext('2d');
        c2.imageSmoothingQuality = 'high';
        const n = Math.ceil(len / tileLen) + 1;
        for (let i = 0; i < n; i++) {
          const flip = i % 2 === 1;
          const pos = fromEnd ? len - (i + 1) * tileLen : i * tileLen;
          c2.save();
          if (horizontal) {
            c2.translate(pos, 0);
            if (flip !== false) { c2.translate(tileLen, 0); c2.scale(-1, 1); }
            c2.drawImage(img, sx, sy, sw, shh, 0, 0, tileLen + 0.5, thick);
          } else {
            c2.translate(0, pos);
            if (flip !== false) { c2.translate(0, tileLen); c2.scale(1, -1); }
            c2.drawImage(img, sx, sy, sw, shh, 0, 0, thick, tileLen + 0.5);
          }
          c2.restore();
        }
        return cnv;
      };
      const a = mk(false);
      const b = mk(true);
      const bc = b.getContext('2d');
      bc.globalCompositeOperation = 'destination-in';
      const fade = horizontal ? bc.createLinearGradient(0, 0, len, 0) : bc.createLinearGradient(0, 0, 0, len);
      fade.addColorStop(0, 'rgba(0,0,0,0)');
      fade.addColorStop(0.38, 'rgba(0,0,0,0)');
      fade.addColorStop(0.62, 'rgba(0,0,0,1)');
      fade.addColorStop(1, 'rgba(0,0,0,1)');
      bc.fillStyle = fade;
      bc.fillRect(0, 0, b.width, b.height);
      const ac = a.getContext('2d');
      ac.drawImage(b, 0, 0);
      g.drawImage(a, place.x, place.y);
    };

    const thick = Math.round(dc);
    const lenX = W - thick * 2;
    const lenY = H - thick * 2;
    edge(sc, 0, iw - sc * 2, sc, true, lenX, thick, { x: thick, y: 0 });
    edge(sc, ih - sc, iw - sc * 2, sc, true, lenX, thick, { x: thick, y: H - thick });
    edge(0, sc, sc, ih - sc * 2, false, lenY, thick, { x: 0, y: thick });
    edge(iw - sc, sc, sc, ih - sc * 2, false, lenY, thick, { x: W - thick, y: thick });
    // Coins exacts
    g.drawImage(img, 0, 0, sc, sc, 0, 0, thick, thick);
    g.drawImage(img, iw - sc, 0, sc, sc, W - thick, 0, thick, thick);
    g.drawImage(img, 0, ih - sc, sc, sc, 0, H - thick, thick, thick);
    g.drawImage(img, iw - sc, ih - sc, sc, sc, W - thick, H - thick, thick, thick);
    return cache;
  }

  _drawStoneFrame(ctx, x, y, w, h, rim) {
    const key = `${Math.round(w * this.scale)}x${Math.round(h * this.scale)}x${rim}`;
    if (key !== this._frameKey) {
      this._frameCache = this._buildFrameCache(w, h, rim);
      this._frameKey = this._frameCache ? key : '';
    }
    if (this._frameCache) {
      ctx.drawImage(this._frameCache, x, y, w, h);
    } else {
      ctx.strokeStyle = '#b9935a';
      ctx.lineWidth = rim;
      ctx.strokeRect(x + rim * 0.5, y + rim * 0.5, w - rim, h - rim);
    }
  }

  _renderLivingAmbient(ctx, w, h, chapter, front) {
    const type = chapter?.ambientType || 'jungle';
    if (this.save?.data?.calmMode) return;
    const pal = ambientPalette(type);
    if (this._ambientKey !== type) {
      this._ambientKey = type;
      this.moteSprite = makeGlowSprite(pal.mote[0], pal.mote[1], 64);
      this.raySprite = makeRaySprite(pal.ray);
    }
    const side = Math.min(w, h);
    const t = this.time;

    if (!front) {
      // Brumes dorées vivantes qui glissent doucement en arrière-plan (zéro voile gris terne)
      if (this.mistWarmSprite && this.quality < 2) {
        ctx.globalCompositeOperation = 'lighter';
        const mw = side * 1.15;
        const mh = side * 0.48;
        const x1 = ((t * 0.022) % 1.4 - 0.2) * w - mw * 0.5;
        const x2 = (1.2 - ((t * 0.016 + 0.5) % 1.4)) * w - mw * 0.5;
        ctx.globalAlpha = 0.22 + 0.05 * Math.sin(t * 0.7);
        ctx.drawImage(this.mistWarmSprite, x1, h * 0.08, mw, mh);
        ctx.globalAlpha = 0.18 + 0.04 * Math.cos(t * 0.55);
        ctx.drawImage(this.mistWarmSprite, x2, h * 0.56, mw * 1.1, mh * 0.9);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      }
      // Halos chauds de torches / lanternes qui vacillent
      if (pal.halo && this.glowWarmSprite) {
        const f1 = 0.82 + 0.18 * Math.sin(t * 8.3) * Math.cos(t * 5.1);
        const f2 = 0.84 + 0.16 * Math.sin(t * 6.9 + 1.7) * Math.cos(t * 4.3);
        const r = side * 0.62;
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.34 * f1;
        ctx.drawImage(this.glowWarmSprite, -r * 0.42, h * 0.10, r, r);
        ctx.globalAlpha = 0.34 * f2;
        ctx.drawImage(this.glowWarmSprite, w - r * 0.58, h * 0.10, r, r);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      }
      // Oiseaux dans le ciel
      if (['jungle', 'canyon', 'desert', 'coast', 'lostcity'].includes(type)) {
        const u = side / 380;
        ctx.strokeStyle = type === 'coast' ? 'rgba(255,255,255,0.88)' : 'rgba(62, 42, 22, 0.76)';
        ctx.lineWidth = 2 * u;
        ctx.lineCap = 'round';
        for (const b of this.birds) {
          const bx = b.x * w;
          const by = b.y * h * 0.35 + Math.sin(t * 2 + b.wingPhase) * 3 * u;
          const flap = Math.sin(b.wingPhase) * 6 * b.scale * u;
          const span = 10 * b.scale * u;
          ctx.beginPath();
          ctx.moveTo(bx - span, by - flap);
          ctx.quadraticCurveTo(bx - span * 0.4, by - Math.abs(flap) * 0.4 - 3 * u, bx, by);
          ctx.quadraticCurveTo(bx + span * 0.4, by - Math.abs(flap) * 0.4 - 3 * u, bx + span, by - flap);
          ctx.stroke();
        }
      }
      return;
    }

    ctx.globalCompositeOperation = 'lighter';
    // Rayons de lumière chaude qui respirent doucement au-dessus du plateau
    if (pal.rays && this.raySprite && this.quality < 2) {
      for (let i = 0; i < 3; i++) {
        const a = 0.10 + 0.07 * Math.sin(t * (0.55 + i * 0.17) + i * 2.1);
        if (a <= 0.01) continue;
        ctx.save();
        ctx.translate(w * (0.10 + i * 0.27), -h * 0.06);
        ctx.rotate(-0.34 + i * 0.05 + 0.03 * Math.sin(t * 0.4 + i));
        ctx.globalAlpha = a;
        ctx.drawImage(this.raySprite, -side * 0.11, 0, side * (0.20 + i * 0.05), h * 1.25);
        ctx.restore();
      }
    }
    // Poussières d'or / lucioles / braises / flocons (points lumineux doux)
    if (this.moteSprite) {
      const u = side / 380;
      const count = this.quality >= 2 ? 14 : this.particles.length;
      for (let i = 0; i < count; i++) {
        const p = this.particles[i];
        const flicker = 0.50 + 0.50 * Math.sin(t * 3.8 + p.phase);
        const s = p.size * 4.6 * u;
        ctx.globalAlpha = Math.min(1, p.alpha * flicker);
        ctx.drawImage(this.moteSprite, p.x * w - s * 0.5, p.y * h - s * 0.5, s, s);
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}

function ambientDpr() {
  return Math.min(2, Math.max(1, (typeof window !== 'undefined' && window.devicePixelRatio) || 1));
}

/**
 * Ambiance vivante de l'écran d'Accueil : flamme de torche et lanterne qui vacillent,
 * rayons de soleil, lucioles dorées, oiseaux dans les brumes (aucun shadowBlur).
 */
export class HomeAmbientRenderer {
  constructor(canvas, saveManager) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    this.save = saveManager;
    this.time = 0;
    this.glowSprite = makeGlowSprite('rgba(255, 210, 100, 0.82)', 'rgba(255, 130, 32, 0.20)', 256);
    this.sunSprite = makeGlowSprite('rgba(255, 248, 205, 0.46)', 'rgba(255, 220, 120, 0.09)', 256);
    this.moteGold = makeGlowSprite('rgba(255, 240, 160, 0.98)', 'rgba(255, 200, 70, 0.32)', 64);
    this.moteJade = makeGlowSprite('rgba(190, 255, 232, 0.95)', 'rgba(90, 230, 190, 0.28)', 64);
    this.raySprite = makeRaySprite('255,240,180');
    this.motes = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.35) * 0.015,
      vy: -0.010 - Math.random() * 0.022,
      size: 1.4 + Math.random() * 2.8,
      alpha: 0.42 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2
    }));
    this.birds = [
      { x: 0.18, y: 0.19, speed: 0.028, phase: 0.2, scale: 1.05 },
      { x: 0.56, y: 0.13, speed: 0.022, phase: 2.3, scale: 0.82 },
      { x: 0.78, y: 0.24, speed: 0.019, phase: 4.1, scale: 0.65 }
    ];
  }

  resize(w, h) {
    let dpr = ambientDpr();
    this.w = Math.max(100, Math.floor(w));
    this.h = Math.max(100, Math.floor(h));
    if (this.w * this.h * dpr * dpr > 4_500_000) dpr = Math.max(1, Math.sqrt(4_500_000 / (this.w * this.h)));
    this.dpr = dpr;
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
  }

  stepAndRender(dt) {
    if (!this.w || !this.h) return;
    const calm = Boolean(this.save?.data?.calmMode);
    const sDt = Math.min(0.1, Math.max(0, dt));
    this.time += sDt;

    const ctx = this.ctx;
    const w = this.w;
    const h = this.h;
    const t = this.time;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (calm) return;

    const isWide = w > h * 1.1;
    const side = Math.min(w, h);
    const u = side / 390;

    ctx.globalCompositeOperation = 'lighter';
    // 1) Torche du pilier et lanterne de l'exploratrice : halos chauds qui vacillent
    const flick1 = 0.80 + 0.20 * Math.sin(t * 9.2) * Math.cos(t * 5.7);
    const flick2 = 0.86 + 0.14 * Math.sin(t * 6.8 + 1.4);
    if (this.glowSprite) {
      ctx.globalAlpha = 0.50 * flick1;
      const tX = isWide ? w * 0.28 : w * 0.045;
      const tY = isWide ? h * 0.25 : h * 0.262;
      const tR = side * (0.34 + 0.02 * Math.sin(t * 11.3));
      ctx.drawImage(this.glowSprite, tX - tR * 0.5, tY - tR * 0.5, tR, tR);

      ctx.globalAlpha = 0.52 * flick2;
      const lX = isWide ? w * 0.505 : w * 0.555;
      const lY = isWide ? h * 0.545 : h * 0.455;
      const lR = side * 0.30;
      ctx.drawImage(this.glowSprite, lX - lR * 0.5, lY - lR * 0.5, lR, lR);
    }

    // 2) Soleil et rayons dorés qui respirent
    if (this.sunSprite) {
      ctx.globalAlpha = 0.32 + 0.08 * Math.sin(t * 1.4);
      const sR = Math.max(w, h) * 0.46;
      ctx.drawImage(this.sunSprite, w - sR * 0.65, -sR * 0.35, sR, sR);
    }
    if (this.raySprite) {
      for (let i = 0; i < 3; i++) {
        const a = 0.09 + 0.06 * Math.sin(t * (0.5 + i * 0.19) + i * 1.9);
        if (a <= 0.01) continue;
        ctx.save();
        ctx.translate(w * (0.98 - i * 0.16), -h * 0.04);
        ctx.rotate(0.42 + i * 0.07 + 0.02 * Math.sin(t * 0.35 + i));
        ctx.globalAlpha = a;
        ctx.drawImage(this.raySprite, -side * 0.10, 0, side * (0.22 + i * 0.05), h * 0.82);
        ctx.restore();
      }
    }

    // 3) Lucioles & poussières d'or
    for (const m of this.motes) {
      m.x += m.vx * sDt;
      m.y += m.vy * sDt;
      if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
      if (m.x < -0.04) m.x = 1.04;
      if (m.x > 1.04) m.x = -0.04;
      const fl = 0.45 + 0.55 * Math.sin(t * 3.6 + m.phase);
      const s = m.size * 4.8 * u;
      ctx.globalAlpha = Math.min(1, m.alpha * fl);
      ctx.drawImage(m.phase > 3.1 ? this.moteGold : this.moteJade, m.x * w - s * 0.5, m.y * h - s * 0.5, s, s);
    }
    ctx.globalCompositeOperation = 'source-over';

    // 4) Oiseaux au-dessus de la vallée des brumes
    ctx.globalAlpha = 0.66;
    ctx.strokeStyle = 'rgba(56, 40, 22, 0.76)';
    ctx.lineWidth = 1.9 * u;
    ctx.lineCap = 'round';
    for (const b of this.birds) {
      b.x += b.speed * sDt;
      b.phase += sDt * 6.4;
      if (b.x > 1.12) b.x = -0.12;
      const bx = b.x * w;
      const by = b.y * h + Math.sin(t * 1.8 + b.phase) * 3.5 * u;
      const flap = Math.sin(b.phase) * 5.2 * b.scale * u;
      const span = 10.5 * b.scale * u;
      ctx.beginPath();
      ctx.moveTo(bx - span, by - flap);
      ctx.quadraticCurveTo(bx - span * 0.4, by - Math.abs(flap) * 0.4 - 2.5 * u, bx, by);
      ctx.quadraticCurveTo(bx + span * 0.4, by - Math.abs(flap) * 0.4 - 2.5 * u, bx + span, by - flap);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
}

/**
 * Confettis dorés & rayons de fête pour l'écran de Victoire.
 */
export class VictoryConfettiRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    this.time = 0;
    const palette = ['#ffe778', '#f59e0b', '#34d399', '#38bdf8', '#fde68a', '#fb7185'];
    this.pieces = Array.from({ length: 68 }, (_, i) => ({
      x: 0.5 + (Math.random() - 0.5) * 0.25,
      y: 0.42 + (Math.random() - 0.5) * 0.14,
      vx: (Math.random() - 0.5) * 0.72,
      vy: -0.35 - Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 8,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 5,
      color: palette[i % palette.length]
    }));
  }

  resize(w, h) {
    // Confettis et rayons de fête : dessin doux derrière la fenêtre, une densité de 1,25 suffit
    // (une toile plein écran en haute densité provoquait un à-coup à l'ouverture de la fenêtre de victoire).
    let dpr = Math.min(1.25, ambientDpr());
    this.w = Math.max(100, Math.floor(w));
    this.h = Math.max(100, Math.floor(h));
    if (this.w * this.h * dpr * dpr > 4_500_000) dpr = Math.max(1, Math.sqrt(4_500_000 / (this.w * this.h)));
    this.dpr = dpr;
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
  }

  stepAndRender(dt) {
    if (!this.w || !this.h) return;
    const sDt = Math.min(0.1, Math.max(0, dt));
    this.time += sDt;
    const ctx = this.ctx;
    const w = this.w;
    const h = this.h;
    const u = Math.min(w, h) / 390;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Rayons dorés tournants derrière la fenêtre de victoire
    ctx.save();
    ctx.translate(w * 0.5, h * 0.45);
    ctx.rotate(this.time * 0.24);
    const rayR = Math.max(w, h) * 0.6;
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 224, 108, 0.085)' : 'rgba(52, 211, 153, 0.05)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-rayR * 0.11, -rayR);
      ctx.lineTo(rayR * 0.11, -rayR);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    for (const p of this.pieces) {
      p.x += p.vx * sDt;
      p.y += p.vy * sDt;
      p.vy += 0.55 * sDt;
      p.vx *= Math.pow(0.62, sDt);
      p.rot += p.vrot * sDt;
      if (p.y > 1.12) {
        p.y = -0.05;
        p.x = Math.random();
        p.vy = 0.12 + Math.random() * 0.22;
        p.vx = (Math.random() - 0.5) * 0.16;
      }
      ctx.save();
      ctx.translate(p.x * w, p.y * h);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.9;
      ctx.fillRect(-p.w * 0.5 * u, -p.h * 0.5 * u, p.w * u, p.h * u * (0.45 + 0.55 * Math.abs(Math.sin(p.rot * 1.5))));
      ctx.restore();
    }
  }
}
