/**
 * Renderer Cinéma Pixar AAA 60 FPS — Le Cirque du Dernier Fil (V3.1 — Optimisé 60 FPS en 1080p & Mobile)
 *
 * Optimisations GPU/CPU 60 FPS :
 *  - Cache hors-écran pré-redimensionné 1:1 par thème et taille d'écran (0 redimensionnement bicubique par frame !)
 *  - Sprites de halo lumineux pré-rendus 64×64 réutilisés pour les lanternes & poussières (0 createRadialGradient par frame)
 *  - 3 vrais décors panoramiques peints Pixar HD 16:9 + vrai public peint vivant en gradins
 *  - Alma & Nino en vraies poses peintes Pixar HD (characters.js V3)
 */

import { WORLD } from '../core/config.js';
import { PLAY_STATE } from './physics.js';
import { drawAcrobatProfile } from './characters.js';

const THEME_LIGHTING = {
  moon: {
    bgKey: 'bgMoon',
    tint: null,
    beamA: 'rgba(255, 224, 152, 0.13)',
    beamB: 'rgba(176, 206, 255, 0.09)',
    ovationGlow: 'rgba(255, 214, 122, 0.22)',
    lanternUs: [0.16, 0.24, 0.35, 0.45, 0.55, 0.65, 0.76, 0.84],
    lanternY: 0.84,
    crowdTop: 0.60,
    beamTint: [255, 222, 150],
  },
  fire: {
    bgKey: 'bgRoyal',
    tint: 'rgba(120, 26, 8, 0.14)',
    beamA: 'rgba(255, 174, 78, 0.16)',
    beamB: 'rgba(255, 112, 54, 0.11)',
    ovationGlow: 'rgba(255, 168, 72, 0.26)',
    lanternUs: [0.12, 0.24, 0.36, 0.46, 0.54, 0.64, 0.76, 0.88],
    lanternY: 0.78,
    crowdTop: 0.66,
    beamTint: [255, 176, 96],
  },
  wind: {
    bgKey: 'bgVenise',
    tint: null,
    beamA: 'rgba(196, 228, 255, 0.12)',
    beamB: 'rgba(255, 220, 140, 0.12)',
    ovationGlow: 'rgba(255, 218, 134, 0.20)',
    lanternUs: [0.21, 0.26, 0.73, 0.78],
    lanternY: 0.88,
    crowdTop: 0.76,
    beamTint: [214, 230, 255],
  },
  royal: {
    bgKey: 'bgRoyal',
    tint: null,
    beamA: 'rgba(255, 232, 136, 0.16)',
    beamB: 'rgba(255, 198, 112, 0.12)',
    ovationGlow: 'rgba(255, 222, 128, 0.28)',
    lanternUs: [0.12, 0.24, 0.36, 0.46, 0.54, 0.64, 0.76, 0.88],
    lanternY: 0.78,
    crowdTop: 0.66,
    beamTint: [255, 226, 140],
  },
};

export class CirqueRenderer {
  constructor(canvas, assets, bgLayerEl = null, fxLayerEl = null) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    this.bgLayerEl = bgLayerEl;
    this.fxLayerEl = fxLayerEl;
    this._fxLayout = '';
    this._fxAmp = -1;
    this._activeBgClass = '';
    this.assets = assets;
    this.dust = this._createDust(22);
    this.stars = this._createStars(32);
    this.ovationSparks = this._createOvationSparks(20);
    this._bgCache = new Map();
    this._homeCache = null;
    this._glowSprite = this._createGlowSprite();
    this._flashSprite = this._createGlowSprite([255, 255, 255], [226, 236, 255], [200, 220, 255]);
    this._moteSprite = this._createGlowSprite([255, 240, 190], [255, 214, 130], [255, 190, 90], 32);
    this._bulbCache = new Map();
    this._beamSprites = new Map();
    this._flashes = [];
    this._lastFxTime = 0;
    // Effets vivants débrayables un à un (zéro déformation du décor/balcon : crowd désactivé)
    this.fx = { crowd: false, beams: true, bulbs: true, warp: true };
    this.BG_URLS = {
      bgMoon: 'assets/bg/bg_chapiteau_moon_v3.webp',
      bgVenise: 'assets/bg/bg_venise_nuit_v3.webp',
      bgRoyal: 'assets/bg/bg_gala_royal_v3.webp',
    };
    this.lastFrameAt = performance.now();
    this.fpsEma = 60;
    this.hudClearance = { top: 0, bottom: 0 };
  }

  _setBgThemeClass(cls) {
    if (!this.bgLayerEl || this._activeBgClass === cls) return;
    if (this._activeBgClass) this.bgLayerEl.classList.remove(this._activeBgClass);
    if (cls) this.bgLayerEl.classList.add(cls);
    this._activeBgClass = cls;
  }

  _createGlowSprite(core = [255, 246, 196], mid = [255, 188, 82], rim = [255, 140, 40], size = 64) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const h = size / 2;
    const rg = g.createRadialGradient(h, h, size / 32, h, h, h);
    rg.addColorStop(0, `rgba(${core[0]}, ${core[1]}, ${core[2]}, 0.95)`);
    rg.addColorStop(0.42, `rgba(${mid[0]}, ${mid[1]}, ${mid[2]}, 0.45)`);
    rg.addColorStop(1, `rgba(${rim[0]}, ${rim[1]}, ${rim[2]}, 0)`);
    g.fillStyle = rg;
    g.fillRect(0, 0, size, size);
    return c;
  }

  /** Placement du décor peint à l'écran, identique au « cover / center » de la couche CSS. */
  _bgMapping(img, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    return { dx: (w - dw) * 0.5, dy: (h - dh) * 0.5, dw, dh, scale };
  }

  /**
   * Repère une fois par décor les vraies ampoules peintes (points chauds très lumineux) pour les faire
   * scintiller à leur place exacte : les guirlandes du chapiteau vivent au lieu de rester une photo.
   */
  _getPaintedBulbs(themeKey, img) {
    if (this._bulbCache.has(themeKey)) return this._bulbCache.get(themeKey);
    const bulbs = [];
    try {
      const W = 344;
      const H = 192;
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(img, 0, 0, W, H);
      const d = g.getImageData(0, 0, W, H).data;
      const lum = new Float32Array(W * H);
      for (let i = 0; i < W * H; i++) {
        const r = d[i * 4];
        const gg = d[i * 4 + 1];
        const b = d[i * 4 + 2];
        lum[i] = r >= 205 && r >= b + 22 ? 0.3 * r + 0.59 * gg + 0.11 * b : 0;
      }
      const cand = [];
      for (let y = 3; y < Math.floor(H * 0.66); y++) {
        for (let x = 3; x < W - 3; x++) {
          const L = lum[y * W + x];
          if (L < 186) continue;
          let isMax = true;
          let brightNeighbours = 0;
          for (let oy = -3; oy <= 3 && isMax; oy++) {
            for (let ox = -3; ox <= 3; ox++) {
              const L2 = lum[(y + oy) * W + x + ox];
              if (L2 > L) { isMax = false; break; }
              if (L2 > 150) brightNeighbours++;
            }
          }
          // Une ampoule est un petit point : on écarte les grandes plages claires (projecteurs, façades)
          if (isMax && brightNeighbours <= 16) cand.push({ x, y, L });
        }
      }
      cand.sort((a, b) => b.L - a.L);
      for (const cnd of cand) {
        if (bulbs.length >= 42) break;
        if (bulbs.some((b) => Math.abs(b.px - cnd.x) < 4 && Math.abs(b.py - cnd.y) < 4)) continue;
        bulbs.push({ px: cnd.x, py: cnd.y, u: (cnd.x + 0.5) / W, v: (cnd.y + 0.5) / H, phase: Math.random() * 6.28, speed: 2.2 + Math.random() * 3.4 });
      }
    } catch {
      // Image non lisible (fichier ouvert hors serveur) : pas de scintillement des guirlandes, rien de cassé
    }
    this._bulbCache.set(themeKey, bulbs);
    return bulbs;
  }

  /**
   * Public vivant + projecteurs de poursuite, confiés au compositeur du navigateur (coût quasi nul par image) :
   *  - la bande des gradins du décor peint est découpée en fines colonnes qui ondulent en deux vagues
   *    cohérentes (respiration au calme, ola quand le public s'enflamme : amplitude pilotée par --crowd-amp) ;
   *  - trois faisceaux doux balaient lentement la piste.
   * La mise en place n'est refaite que si le décor ou la taille d'écran change.
   */
  _layoutLivingBackdrop(themeKey, cfg, bgImg, w, h) {
    const el = this.fxLayerEl;
    if (!el) return;
    const key = `${themeKey}_${Math.round(w)}_${Math.round(h)}_${this.fx.crowd ? 1 : 0}${this.fx.beams ? 1 : 0}`;
    if (this._fxLayout === key) return;
    this._fxLayout = key;
    el.textContent = '';
    if (!bgImg) return;
    const map = this._bgMapping(bgImg, w, h);
    const url = this.BG_URLS[cfg.bgKey] || this.BG_URLS.bgMoon;

    if (this.fx.crowd) {
      const top = Math.floor(h * cfg.crowdTop);
      const bandH = Math.ceil(h - top) + 8;
      const crowd = document.createElement('div');
      crowd.className = 'fx-crowd';
      crowd.style.top = `${top}px`;
      crowd.style.height = `${bandH}px`;
      const colW = w > h ? 26 : 22;
      const n = Math.ceil(w / colW);
      const tint = cfg.tint ? `linear-gradient(${cfg.tint}, ${cfg.tint}), ` : '';
      const frag = document.createDocumentFragment();
      for (let i = 0; i < n; i++) {
        const k = i / n;
        const col = document.createElement('i');
        col.style.left = `${i * colW}px`;
        col.style.width = `${colW + 0.6}px`;
        col.style.animationDelay = `${(-k * 3.1 * 2.6).toFixed(3)}s`;
        const inner = document.createElement('b');
        inner.style.backgroundImage = `${tint}url('${url}')`;
        inner.style.backgroundSize = `${tint ? '100% 100%, ' : ''}${map.dw.toFixed(2)}px ${map.dh.toFixed(2)}px`;
        inner.style.backgroundPosition = `${tint ? '0 0, ' : ''}${(map.dx - i * colW).toFixed(2)}px ${(map.dy - top).toFixed(2)}px`;
        inner.style.animationDelay = `${(k * 7.4 * 1.7).toFixed(3)}s`;
        col.appendChild(inner);
        frag.appendChild(col);
      }
      crowd.appendChild(frag);
      el.appendChild(crowd);
    }

    if (this.fx.beams) {
      const beamUrl = this._getBeamSprite(cfg.beamTint).toDataURL('image/png');
      const beamW = Math.max(w, h) * 0.34;
      const beamLen = h * 1.05;
      const defs = [
        { x: 0.06, a: -28, cls: 'fx-beam fx-beam-a' },
        { x: 0.94, a: 28, cls: 'fx-beam fx-beam-b' },
        { x: 0.5, a: 0, cls: 'fx-beam fx-beam-c' },
      ];
      for (const d of defs) {
        const b = document.createElement('div');
        b.className = d.cls;
        b.style.left = `${w * d.x - beamW * 0.5}px`;
        b.style.top = `${-h * 0.04}px`;
        b.style.width = `${beamW}px`;
        b.style.height = `${beamLen}px`;
        b.style.backgroundImage = `url(${beamUrl})`;
        b.style.setProperty('--beam-a', `${d.a}deg`);
        el.appendChild(b);
      }
    }
    this._fxAmp = -1;
  }

  /** Faisceau de projecteur doux pré-rendu (cône à bords fondus, sans filtre coûteux). */
  _getBeamSprite(tint) {
    const key = tint.join('_');
    if (this._beamSprites.has(key)) return this._beamSprites.get(key);
    const W = 256;
    const H = 512;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    const layers = 12;
    for (let i = 0; i < layers; i++) {
      const k = i / (layers - 1);
      const half = (W * 0.5) * (1 - k * 0.72);
      const topHalf = 5 * (1 - k * 0.5);
      const lg = g.createLinearGradient(0, 0, 0, H);
      lg.addColorStop(0, `rgba(${tint[0]}, ${tint[1]}, ${tint[2]}, 0.10)`);
      lg.addColorStop(0.55, `rgba(${tint[0]}, ${tint[1]}, ${tint[2]}, 0.045)`);
      lg.addColorStop(1, `rgba(${tint[0]}, ${tint[1]}, ${tint[2]}, 0)`);
      g.fillStyle = lg;
      g.beginPath();
      g.moveTo(W * 0.5 - topHalf, 0);
      g.lineTo(W * 0.5 + topHalf, 0);
      g.lineTo(W * 0.5 + half, H);
      g.lineTo(W * 0.5 - half, H);
      g.closePath();
      g.fill();
    }
    this._beamSprites.set(key, c);
    return c;
  }

  _createDust(n) {
    const out = [];
    for (let i = 0; i < n; i++) {
      out.push({
        x: Math.random() * WORLD.width,
        y: 60 + Math.random() * 640,
        r: 1.1 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 14,
        vy: -6 - Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return out;
  }

  _createStars(n) {
    const out = [];
    for (let i = 0; i < n; i++) {
      out.push({
        u: 0.06 + Math.random() * 0.88,
        v: 0.08 + Math.random() * 0.34,
        r: 0.8 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 1.6 + Math.random() * 2.8,
      });
    }
    return out;
  }

  _createOvationSparks(n) {
    const out = [];
    for (let i = 0; i < n; i++) {
      out.push({
        u: 0.06 + (i / n) * 0.88,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 0.9,
        size: 1.6 + Math.random() * 2.2,
      });
    }
    return out;
  }

  measureFps(now) {
    const dt = now - this.lastFrameAt;
    this.lastFrameAt = now;
    if (dt > 0 && dt < 200) {
      const inst = 1000 / dt;
      this.fpsEma = this.fpsEma * 0.9 + inst * 0.1;
    }
    return Math.round(this.fpsEma);
  }

  resize(width, height, dpr) {
    const targetW = Math.max(1, Math.round(width * dpr));
    const targetH = Math.max(1, Math.round(height * dpr));
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
      this._bgCache.clear();
      this._homeCache = null;
    }
    this.viewW = width;
    this.viewH = height;
    this.dpr = dpr;
  }

  /**
   * Pré-rend le décor peint Pixar HD + dégradé de lisibilité HUD UNE SEULE FOIS par taille d'écran.
   * Blit 1:1 ultra-rapide chaque frame -> 60 FPS stables même en 1920×1080 !
   */
  _getCachedStageBackdrop(themeKey) {
    const bw = this.canvas.width;
    const bh = this.canvas.height;
    const key = `${themeKey}_${bw}_${bh}`;
    if (this._bgCache.has(key)) return this._bgCache.get(key);

    const cfg = THEME_LIGHTING[themeKey] || THEME_LIGHTING.moon;
    const bgImg = this.assets[cfg.bgKey] || this.assets.bgMoon || this.assets.pisteBg;

    const padX = Math.round(28 * this.dpr);
    const cw = bw + padX * 2;
    const ch = bh;
    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const g = c.getContext('2d', { alpha: false });

    if (bgImg) {
      const iw = bgImg.naturalWidth || bgImg.width;
      const ih = bgImg.naturalHeight || bgImg.height;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = 'high';
      g.drawImage(bgImg, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
    } else {
      g.fillStyle = '#0B0D1D';
      g.fillRect(0, 0, cw, ch);
    }

    if (cfg.tint) {
      g.fillStyle = cfg.tint;
      g.fillRect(0, 0, cw, ch);
    }

    const shadeH = Math.round(118 * this.dpr);
    const topShade = g.createLinearGradient(0, 0, 0, shadeH);
    topShade.addColorStop(0, 'rgba(6, 7, 16, 0.62)');
    topShade.addColorStop(1, 'rgba(6, 7, 16, 0)');
    g.fillStyle = topShade;
    g.fillRect(0, 0, cw, shadeH);

    const entry = { canvas: c, padX };
    this._bgCache.set(key, entry);
    return entry;
  }

  /**
   * Pré-compose l'écran d'accueil 16:9 cinéma en PLEINE définition HiDPI / 4K
   * (fond Venise peint + portrait Alma & Nino fondu sans couture, sans double lune !)
   * UNE SEULE FOIS par résolution physique d'écran.
   */
  _getCachedHomeBackdrop(w, h) {
    const bw = Math.max(1, Math.round(w * (this.dpr || 1)));
    const bh = Math.max(1, Math.round(h * (this.dpr || 1)));
    if (this._homeCache && this._homeCache.bw === bw && this._homeCache.bh === bh) {
      return this._homeCache.canvas;
    }
    const c = document.createElement('canvas');
    c.width = bw;
    c.height = bh;
    const g = c.getContext('2d', { alpha: false });
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';

    const surroundImg = this.assets.bgVenise || this.assets.bgMoon;
    if (surroundImg) {
      const iw = surroundImg.naturalWidth || surroundImg.width;
      const ih = surroundImg.naturalHeight || surroundImg.height;
      const scale = Math.max(bw / iw, bh / ih) * 1.03;
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (bw - dw) * 0.5;
      const dy = (bh - dh) * 0.5;
      g.drawImage(surroundImg, dx, dy, dw, dh);

      // Sur paysage/16:9, effacer proprement la lune secondaire de bgVenise par clonage doux
      // du vrai ciel étoilé voisin (en coordonnées exactes de l'image : 0 tache bleue, 0 halo)
      if (bw / bh > 0.95 && surroundImg === this.assets.bgVenise) {
        const mx = dx + 0.335 * dw;
        const my = dy + 0.318 * dh;
        const mr = 0.145 * dh;
        const pSize = Math.max(8, Math.ceil(mr * 2));
        const patch = document.createElement('canvas');
        patch.width = pSize;
        patch.height = pSize;
        const pg = patch.getContext('2d');
        pg.imageSmoothingEnabled = true;
        pg.imageSmoothingQuality = 'high';
        const srcR = 0.145 * ih;
        const srcCx = 0.505 * iw;
        const srcCy = 0.285 * ih;
        pg.drawImage(
          surroundImg,
          srcCx - srcR, srcCy - srcR, srcR * 2, srcR * 2,
          0, 0, pSize, pSize
        );
        pg.globalCompositeOperation = 'destination-in';
        const pr = pSize * 0.5;
        const mask = pg.createRadialGradient(pr, pr, pr * 0.44, pr, pr, pr);
        mask.addColorStop(0, 'rgba(0, 0, 0, 1)');
        mask.addColorStop(0.68, 'rgba(0, 0, 0, 0.92)');
        mask.addColorStop(1, 'rgba(0, 0, 0, 0)');
        pg.fillStyle = mask;
        pg.fillRect(0, 0, pSize, pSize);
        g.drawImage(patch, mx - mr, my - mr, mr * 2, mr * 2);
      }
    } else {
      g.fillStyle = '#080C1C';
      g.fillRect(0, 0, bw, bh);
    }

    // Vignette théâtrale douce sur les bords
    const vig = g.createRadialGradient(bw * 0.5, bh * 0.48, Math.min(bw, bh) * 0.2, bw * 0.5, bh * 0.5, Math.max(bw, bh) * 0.72);
    vig.addColorStop(0, 'rgba(10, 8, 18, 0.04)');
    vig.addColorStop(0.7, 'rgba(8, 7, 16, 0.30)');
    vig.addColorStop(1, 'rgba(5, 5, 14, 0.65)');
    g.fillStyle = vig;
    g.fillRect(0, 0, bw, bh);

    // Portrait héroïque d'Alma & Nino fondu proprement au centre en pleine netteté HiDPI
    const img = this.assets.accueilBg;
    if (img) {
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (bw / bh <= 0.92) {
        const scale = Math.max(bw / iw, bh / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        g.drawImage(img, (bw - dw) * 0.5, (bh - dh) * 0.5, dw, dh);
      } else {
        const tmp = document.createElement('canvas');
        tmp.width = iw;
        tmp.height = ih;
        const tg = tmp.getContext('2d');
        tg.drawImage(img, 0, 0);
        tg.globalCompositeOperation = 'destination-in';
        const mask = tg.createLinearGradient(0, 0, iw, 0);
        mask.addColorStop(0, 'rgba(0,0,0,0)');
        mask.addColorStop(0.16, 'rgba(0,0,0,0.82)');
        mask.addColorStop(0.26, 'rgba(0,0,0,1)');
        mask.addColorStop(0.74, 'rgba(0,0,0,1)');
        mask.addColorStop(0.84, 'rgba(0,0,0,0.82)');
        mask.addColorStop(1, 'rgba(0,0,0,0)');
        tg.fillStyle = mask;
        tg.fillRect(0, 0, iw, ih);

        const panelH = bh * 1.01;
        const panelW = panelH * (iw / ih) * 1.12;
        g.drawImage(tmp, (bw - panelW) * 0.5, (bh - panelH) * 0.5, panelW, panelH);
      }
    }

    const botGrad = g.createLinearGradient(0, bh * 0.72, 0, bh);
    botGrad.addColorStop(0, 'rgba(5, 8, 18, 0)');
    botGrad.addColorStop(0.55, 'rgba(7, 9, 20, 0.36)');
    botGrad.addColorStop(1, 'rgba(5, 7, 16, 0.78)');
    g.fillStyle = botGrad;
    g.fillRect(0, bh * 0.72, bw, bh * 0.28);

    this._homeCache = { bw, bh, canvas: c };
    return c;
  }

  _drawPaintedCinemaBackdrop(ctx, w, h, time, parallaxPx, themeKey, audienceExcitement, audienceMood, reducedMotion) {
    const cfg = THEME_LIGHTING[themeKey] || THEME_LIGHTING.moon;
    const bgImg = this.assets[cfg.bgKey] || this.assets.bgMoon;

    // 1) Fond peint HD sur couche dédiée (0 redessin plein écran par image)
    this._setBgThemeClass(`bg-theme-${themeKey || 'moon'}`);
    ctx.clearRect(0, 0, w, h);
    if (this.fxLayerEl) this.fxLayerEl.classList.toggle('hidden', Boolean(reducedMotion));
    if (reducedMotion || !bgImg) return;

    const fxDt = Math.max(0, Math.min(0.1, time - this._lastFxTime));
    this._lastFxTime = time;
    const excite = Math.max(0, Math.min(1, audienceExcitement));
    const cheering = audienceMood === 'OVATION' || audienceMood === 'CHEER' || excite > 0.48;
    const map = this._bgMapping(bgImg, w, h);
    const dpr = this.dpr;

    // 2) + 3) Public vivant et projecteurs de poursuite : couche animée par le compositeur (voir _layoutLivingBackdrop)
    this._layoutLivingBackdrop(themeKey, cfg, bgImg, w, h);
    if (this.fxLayerEl) {
      const ampStep = Math.round((0.9 + excite * 4.1) * 2) / 2; // par demi-pixel : très peu de mises à jour de style
      if (ampStep !== this._fxAmp) {
        this._fxAmp = ampStep;
        this.fxLayerEl.style.setProperty('--crowd-amp', `${ampStep}px`);
        this.fxLayerEl.style.setProperty('--beam-c-alpha', (0.3 + excite * 0.45).toFixed(2));
      }
    }

    // 4b) Eau vivante du Grand Canal de Venise (ondulations fluides + reflets dorés/lunaires, zéro déformation sur bâtiments & balcon)
    if (themeKey === 'wind') {
      this._drawVeniceAnimatedWater(ctx, bgImg, map, w, h, time);
    }

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // 4) Guirlandes : chaque ampoule peinte scintille à sa vraie place (vague lumineuse qui court)
    const bulbs = this.fx.bulbs ? this._getPaintedBulbs(themeKey, bgImg) : [];
    const bulbSize = Math.max(10, 15 * map.scale * 1.376) * (1 + excite * 0.3);
    for (const b of bulbs) {
      const bx = map.dx + b.u * map.dw;
      const by = map.dy + b.v * map.dh;
      if (bx < -20 || bx > w + 20 || by < -20 || by > h + 20) continue;
      const chase = 0.5 + 0.5 * Math.sin(time * 2.6 - b.u * 26);
      const tw = 0.5 + 0.5 * Math.sin(time * b.speed + b.phase);
      ctx.globalAlpha = 0.10 + 0.34 * tw * tw + 0.26 * chase * chase + excite * 0.12;
      ctx.drawImage(this._glowSprite, bx - bulbSize * 0.5, by - bulbSize * 0.5, bulbSize, bulbSize);
    }

    // 5) Lanternes de piste qui palpitent
    const sz = (w > h ? 56 : 40) * (1 + excite * 0.28);
    for (let i = 0; i < cfg.lanternUs.length; i++) {
      const lx = w * cfg.lanternUs[i];
      const ly = h * cfg.lanternY;
      const flick = 0.22 + 0.18 * Math.sin(time * (4.6 + (i % 3)) + i * 1.9) + 0.06 * Math.sin(time * 13.0 + i * 4.1);
      ctx.globalAlpha = flick;
      ctx.drawImage(this._glowSprite, lx - sz * 0.5, ly - sz * 0.5, sz, sz);
    }

    // 6) Éclairs d'appareils photo et étincelles d'ovation dans les gradins
    const crowdTopCss = h * (cfg.crowdTop + 0.05);
    const spawnRate = 0.5 + excite * excite * 16;
    this._flashAcc = (this._flashAcc || 0) + fxDt * spawnRate;
    while (this._flashAcc >= 1 && this._flashes.length < 24) {
      this._flashAcc -= 1;
      this._flashes.push({ u: Math.random(), v: Math.random(), life: 0, max: 0.16 + Math.random() * 0.14, size: 18 + Math.random() * 26 });
    }
    for (let i = this._flashes.length - 1; i >= 0; i--) {
      const fl = this._flashes[i];
      fl.life += fxDt;
      if (fl.life >= fl.max) { this._flashes.splice(i, 1); continue; }
      const k = fl.life / fl.max;
      const a = Math.sin(k * Math.PI);
      const fx = fl.u * w;
      const fy = crowdTopCss + fl.v * (h - crowdTopCss) * 0.8;
      const s2 = fl.size * (0.6 + a * 0.7) * (w > h ? 1.25 : 1);
      ctx.globalAlpha = a * 0.9;
      ctx.drawImage(this._flashSprite, fx - s2 * 0.5, fy - s2 * 0.5, s2, s2);
    }

    if (cheering) {
      for (const sp of this.ovationSparks) {
        const tRise = ((time * sp.speed + sp.phase) % 1);
        const sx2 = sp.u * w + Math.sin(time * 3 + sp.phase) * 14;
        const sy2 = h * (0.94 - tRise * 0.26);
        const a = Math.sin(tRise * Math.PI) * Math.min(1, 0.45 + excite * 0.65);
        const s3 = sp.size * 4.2;
        ctx.globalAlpha = a;
        ctx.drawImage(this._moteSprite, sx2 - s3 * 0.5, sy2 - s3 * 0.5, s3, s3);
      }
    }

    // 7) Bouffée de lumière chaude qui monte de la piste quand le public s'enflamme
    if (excite > 0.3) {
      const gh = h * 0.5;
      const og = ctx.createLinearGradient(0, h, 0, h - gh);
      og.addColorStop(0, cfg.ovationGlow);
      og.addColorStop(1, 'rgba(255, 200, 110, 0)');
      ctx.globalAlpha = Math.min(1, (excite - 0.3) * 1.25);
      ctx.fillStyle = og;
      ctx.fillRect(0, h - gh, w, gh);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  /**
   * Anime uniquement la surface de l'eau du Grand Canal sur le décor de Venise :
   *  - fines tranches horizontales qui ondulent doucement avec les reflets peints des palais,
   *  - clapotis lumineux lunaires et reflets dorés des lanternes qui dérivent sur l'eau.
   * Le masque contourne proprement la balustrade du balcon et les têtes des spectateurs.
   */
  _drawVeniceAnimatedWater(ctx, bgImg, map, w, h, time) {
    if (!bgImg) return;
    const iw = bgImg.naturalWidth || bgImg.width;
    const ih = bgImg.naturalHeight || bgImg.height;
    if (!iw || !ih) return;

    const toX = (u) => map.dx + u * map.dw;
    const toY = (v) => map.dy + v * map.dh;

    const waterTopV = 0.768;
    const waterBotV = 0.892;
    const yTop = toY(waterTopV);
    const yBot = toY(waterBotV);
    if (yBot <= 0 || yTop >= h) return;

    ctx.save();
    // Polygone strictement limité à l'eau du canal (au-dessus de la balustrade et autour des spectateurs)
    ctx.beginPath();
    ctx.moveTo(toX(0.18), toY(0.768));
    ctx.lineTo(toX(0.82), toY(0.768));
    ctx.lineTo(toX(0.81), toY(0.815));
    ctx.lineTo(toX(0.745), toY(0.848));
    ctx.lineTo(toX(0.675), toY(0.868));
    // Contour autour des 2 spectateurs de droite (chapeau + homme)
    ctx.lineTo(toX(0.655), toY(0.842));
    ctx.lineTo(toX(0.570), toY(0.842));
    ctx.lineTo(toX(0.552), toY(0.884));
    ctx.lineTo(toX(0.452), toY(0.884));
    // Contour autour des 2 spectateurs de gauche (femme au chapeau + homme à casquette)
    ctx.lineTo(toX(0.436), toY(0.840));
    ctx.lineTo(toX(0.352), toY(0.840));
    ctx.lineTo(toX(0.328), toY(0.874));
    ctx.lineTo(toX(0.248), toY(0.846));
    ctx.lineTo(toX(0.195), toY(0.812));
    ctx.closePath();
    ctx.clip();

    // 1) Ondulation liquide horizontale de la vraie peinture d'eau (28 bandes fines, 60 FPS)
    const strips = 28;
    const stripSrcH = ((waterBotV - waterTopV) * ih) / strips;
    const stripDstH = (yBot - yTop) / strips;
    const srcX = 0.16 * iw;
    const srcW = 0.68 * iw;
    const dstXBase = toX(0.16);
    const dstW = 0.68 * map.dw;

    for (let i = 0; i < strips; i++) {
      const k = i / (strips - 1);
      const sy = waterTopV * ih + i * stripSrcH;
      const dy = yTop + i * stripDstH;
      const wave1 = Math.sin(time * 2.0 + k * 14.0) * (1.2 + k * 2.4);
      const wave2 = Math.cos(time * 1.25 - k * 8.5) * (0.7 + k * 1.1);
      const shiftX = (wave1 + wave2) * map.scale * 1.2;
      ctx.drawImage(
        bgImg,
        srcX, sy, srcW, stripSrcH + 1,
        dstXBase + shiftX, dy, dstW, stripDstH + 0.8
      );
    }

    // 2) Scintillements de la lune et reflets dorés des palais/gondoles qui glissent sur l'eau
    ctx.globalCompositeOperation = 'lighter';
    const waterH = yBot - yTop;
    for (let i = 0; i < 18; i++) {
      const k = (i + 0.5) / 18;
      const ry = yTop + k * waterH * 0.92;
      const drift = Math.sin(time * (1.5 + (i % 4) * 0.35) + i * 1.7) * (10 + k * 14);
      const shimmer = 0.08 + 0.14 * Math.pow(0.5 + 0.5 * Math.sin(time * (2.6 + (i % 3) * 0.7) + i * 2.1), 2);
      // Reflet lunaire argenté au centre du canal
      const mx = toX(0.455 + Math.sin(i * 1.3) * 0.045) + drift;
      const mw = (18 + k * 42) * map.scale;
      const mh = Math.max(1.2, (1.4 + k * 1.6) * map.scale);
      ctx.fillStyle = `rgba(210, 232, 255, ${shimmer.toFixed(3)})`;
      ctx.fillRect(mx - mw * 0.5, ry, mw, mh);

      // Reflets dorés chauds des quais & gondoles (gauche & droite)
      const isLeft = i % 2 === 0;
      const gx = toX(isLeft ? (0.27 + (i % 5) * 0.03) : (0.58 + (i % 5) * 0.042)) - drift * 0.7;
      const gw = (16 + k * 34) * map.scale;
      ctx.fillStyle = `rgba(255, 206, 118, ${(shimmer * 0.95).toFixed(3)})`;
      ctx.fillRect(gx - gw * 0.5, ry + 1.5, gw, mh);
    }

    ctx.restore();
  }

  // =====================================================================
  // ÉCRAN D'ACCUEIL CINÉMA PLEIN ÉCRAN 16:9 & MOBILE — 60 FPS
  // =====================================================================
  renderHomeScene(time, curtainOpenT, settings) {
    this._setBgThemeClass('bg-theme-home');
    if (this.fxLayerEl && this._fxLayout !== 'home') {
      this._fxLayout = 'home';
      this.fxLayerEl.textContent = '';
    }
    const ctx = this.ctx;
    const w = this.viewW;
    const h = this.viewH;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // 1) Blit 1:1 instantané de la composition cinéma pré-rendue
    const homeBg = this._getCachedHomeBackdrop(w, h);
    if (settings.reducedMotion) {
      ctx.drawImage(homeBg, 0, 0, w, h);
    } else {
      // Tableau vivant : très lent mouvement de caméra (respiration + léger travelling)
      const z = 1.014 + Math.sin(time * 0.23) * 0.010;
      const px = Math.sin(time * 0.17) * w * 0.004;
      const py = Math.cos(time * 0.21) * h * 0.003;
      ctx.drawImage(homeBg, (w - w * z) * 0.5 + px, (h - h * z) * 0.5 + py, w * z, h * z);
    }

    // 2) Étoiles scintillantes
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const s of this.stars) {
      const tw = settings.reducedMotion ? 0.55 : (0.25 + 0.75 * Math.sin(time * s.speed + s.phase) ** 2);
      const ss = s.r * 6.5;
      ctx.globalAlpha = 0.8 * tw;
      ctx.drawImage(this._flashSprite, s.u * w - ss * 0.5, s.v * h - ss * 0.5, ss, ss);
    }
    ctx.restore();

    // 3) Poussières d'or vivantes + rampe d'ampoules (sprite pré-rendu 64×64)
    if (!settings.reducedMotion) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 30; i++) {
        const px = ((i * 137 + time * (10 + (i % 4) * 3)) % w);
        const py = ((i * 97 - time * (14 + (i % 3) * 4) + h * 8) % h);
        const a = 0.25 + 0.45 * Math.sin(time * 2.4 + i) ** 2;
        const r = (1.6 + (i % 3) * 0.8) * 4.2;
        ctx.globalAlpha = a;
        ctx.drawImage(this._moteSprite, px - r * 0.5, py - r * 0.5, r, r);
      }
      ctx.globalAlpha = 1;

      const bulbCount = w > h ? 17 : 11;
      const rampY = h * 0.935;
      for (let i = 0; i < bulbCount; i++) {
        const bx = ((i + 0.5) / bulbCount) * w;
        const fl = 0.26 + 0.22 * Math.sin(time * 3.8 + i * 1.4);
        ctx.globalAlpha = fl;
        ctx.drawImage(this._glowSprite, bx - 18, rampY - 18, 36, 36);
      }
      ctx.restore();
    }

    if (curtainOpenT < 0.98) {
      const closeFrac = 1 - curtainOpenT;
      const cw = w * 0.54;
      if (this.assets.rideauGauche) ctx.drawImage(this.assets.rideauGauche, -cw * (1 - closeFrac), 0, cw, h);
      if (this.assets.rideauDroite) ctx.drawImage(this.assets.rideauDroite, w - cw * closeFrac, 0, cw, h);
    }

    ctx.restore();
  }

  // =====================================================================
  // RENDU DE LA PISTE CINÉMA PIXAR V3 — 60 FPS 1080p & MOBILE
  // =====================================================================
  renderStage(engine, time) {
    const ctx = this.ctx;
    const w = this.viewW;
    const h = this.viewH;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // Cadrage Fable 5.2 : le duo est 15 % plus grand à l'écran (PC et téléphone), tout le numéro reste visible
    const isWide = w > h * 0.95;
    const legacyMobile = Math.min(w / WORLD.mobileViewW, h / WORLD.height);
    // Téléphone : la zone poutre -> filet (680 unités) tient entre le bandeau du haut (150 px) et le bloc jauge du bas (190 px)
    const fitMobile = Math.min(w / 520, Math.max((h - 340) / 680, legacyMobile));
    // Passe finale 08/12 — téléphone couché (écran bas) : la piste tient entre la barre du haut (1 ligne) et la jauge
    // du bas ; le filet reste visible au-dessus de la jauge (avant, les chutes dans le filet passaient derrière elle).
    const isShortWide = isWide && h <= 640; // même seuil que la mise en page couchée de styles.css
    const worldScale = isWide
      ? (isShortWide ? Math.min((h - 92) / 680, w / 1150) : Math.min(h / 830, w / 1150))
      : fitMobile;
    const visWorldW = w / worldScale;
    const visWorldH = h / worldScale;

    const shakeX = engine.cameraShake > 0 ? Math.sin(time * 52) * engine.cameraShake : 0;
    const shakeY = engine.cameraShake > 0 ? Math.cos(time * 47) * engine.cameraShake * 0.6 : 0;
    let camLeftBase = isWide
      ? (WORLD.width * 0.5 - visWorldW * 0.5)
      : Math.max(-40, Math.min(WORLD.width - visWorldW + 40, engine.cameraX - visWorldW * 0.5));
    if (!isWide) {
      // Téléphone : la caméra garde Alma ET Nino (pieds & bras compris) 100 % dans le cadre même en transfert
      let need = 0;
      let lo = Infinity;
      let hi = -Infinity;
      for (const a of [engine.alma, engine.nino]) {
        const c = a._joints?.chest;
        if (c) {
          lo = Math.min(lo, c.x - 132);
          hi = Math.max(hi, c.x + 132);
        }
        const hp = a._visualHandPos;
        if (hp) {
          lo = Math.min(lo, hp.x - 86);
          hi = Math.max(hi, hp.x + 86);
        }
      }
      if (hi - lo > visWorldW && Number.isFinite(lo)) {
        need = (lo + hi) * 0.5 - visWorldW * 0.5 - camLeftBase;
      } else if (hi - lo <= visWorldW) {
        if (lo < camLeftBase) need = lo - camLeftBase;
        else if (hi > camLeftBase + visWorldW) need = hi - (camLeftBase + visWorldW);
      }
      const camDt = Math.max(0, Math.min(0.1, time - (this._camTime || time)));
      this._camTime = time;
      this._camShift = (this._camShift || 0) + (need - (this._camShift || 0)) * Math.min(1, camDt * 12);
      camLeftBase += this._camShift;
    }
    const camLeft = camLeftBase + shakeX;
    const extraTopPortrait = Math.max(0, Math.min(84, ((this.hudClearance?.top || 0) - 150) * 0.45));
    const camTopMobile = worldScale > legacyMobile + 1e-6
      ? WORLD.anchorY - (150 + extraTopPortrait) / worldScale
      : (WORLD.height - visWorldH) * 0.5 - extraTopPortrait / worldScale;
    const camTopWide = isShortWide ? WORLD.anchorY - 24 / worldScale : -62 - Math.max(0, visWorldH - 830) * 0.5;
    const camTop = (isWide ? camTopWide : camTopMobile) + shakeY;

    // Enregistrer les paramètres de caméra pour le QA / Zoom ×2 exact sur le duo
    this._lastCam = { worldScale, camLeft, camTop };

    const camNorm = (engine.cameraX - WORLD.width * 0.5) / (WORLD.width * 0.5);
    const parallaxPx = engine.settings.reducedMotion ? 0 : -camNorm * 22;

    // 1) Décor panoramique peint Pixar HD pré-caché + lumières vivantes 60 FPS
    this._drawPaintedCinemaBackdrop(
      ctx,
      w,
      h,
      time,
      parallaxPx,
      engine.theme,
      engine.audienceExcitement,
      engine.audienceMood,
      engine.settings.reducedMotion
    );

    // 2) Monde de jeu
    ctx.save();
    ctx.scale(worldScale, worldScale);
    ctx.translate(-camLeft, -camTop);

    if (engine.getActDef().hasSpotlight) {
      this._drawRotatingSpotlight(ctx, engine);
    }

    if (Math.abs(engine.windStrength) > 0.08 && !engine.settings.reducedMotion) {
      this._drawWindStreaks(ctx, engine.windStrength, time);
    }

    this._drawRiggingBeam(ctx);
    this._drawFinalPlatform(ctx, engine.platform, engine.state === PLAY_STATE.SALUT_FINALE, time);

    for (const id of ['A', 'B', 'C', 'D']) {
      this._drawTrapeze(ctx, engine.trapezes[id]);
    }

    if (engine.fireHoop) {
      this._drawFireHoop(ctx, engine.fireHoop, time, 'back');
    }

    for (const st of engine.aerialStars) {
      if (!st.collected) {
        this._drawAerialStar(ctx, st, time);
      }
    }

    this._drawHoneyNet(ctx, engine);

    if (!engine.settings.reducedMotion) {
      this._drawAtmosphericDust(ctx, time);
    }

    if (engine.state === PLAY_STATE.ROLE_SWAP && engine.ribbonFrom && engine.ribbonTo) {
      this._drawRoleSwapRibbon(ctx, engine);
    }

    const info = engine.getCatchDistanceInfo();
    const step = engine.getCurrentStep();
    const flyerGlow = info.inRange ? 1.0 : 0.0;

    const firstId = step.catcher;
    const secondId = step.flyer;
    const firstArtist = engine[firstId];
    const secondArtist = engine[secondId];

    drawAcrobatProfile(
      ctx,
      firstArtist,
      engine,
      time,
      engine.state !== PLAY_STATE.ROLE_SWAP && engine.state !== PLAY_STATE.SALUT_FINALE && engine.activeFlyerId === firstId,
      firstId === step.catcher ? flyerGlow : 0,
      this.assets,
      this.fx.warp
    );

    drawAcrobatProfile(
      ctx,
      secondArtist,
      engine,
      time,
      engine.state !== PLAY_STATE.ROLE_SWAP && engine.state !== PLAY_STATE.SALUT_FINALE && engine.activeFlyerId === secondId,
      secondId === step.flyer ? flyerGlow : 0,
      this.assets,
      this.fx.warp
    );

    if (engine.fireHoop) {
      this._drawFireHoop(ctx, engine.fireHoop, time, 'front');
    }

    if (engine.state === PLAY_STATE.TRANSFER && engine.transferPhase !== 'PLATFORM_PULL') {
      const hPos = secondArtist._visualHandPos || secondArtist.handR;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(this._glowSprite, hPos.x - 28, hPos.y - 28, 56, 56);
      ctx.restore();
    }

    for (const p of engine.chalkBurst) {
      const a = 1 - p.life / p.maxLife;
      ctx.fillStyle = p.fire
        ? `rgba(255, 134, 48, ${(a * 0.95).toFixed(2)})`
        : (p.gold ? `rgba(255, 228, 138, ${(a * 0.95).toFixed(2)})` : `rgba(252, 244, 232, ${(a * 0.78).toFixed(2)})`);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const c of engine.confetti) {
      const a = Math.min(1, (1 - c.life / c.maxLife) * 1.6);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w * 0.5, -c.h * 0.5, c.w, c.h);
      ctx.restore();
    }

    ctx.restore();
    ctx.restore();
  }

  _drawRotatingSpotlight(ctx, engine) {
    const sx = engine.spotlightX;
    const on = engine.spotlightOnFlyer;
    const beam = this._getBeamSprite([255, 236, 160]);
    const len = WORLD.netY - WORLD.anchorY;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = on ? 1 : 0.55;
    ctx.drawImage(beam, sx - 150, WORLD.anchorY, 300, len);
    if (on) ctx.drawImage(beam, sx - 100, WORLD.anchorY, 200, len);
    // Flaque de lumière au pied du faisceau
    ctx.globalAlpha = on ? 0.5 : 0.22;
    ctx.drawImage(this._glowSprite, sx - 150, WORLD.netY - 46, 300, 70);
    ctx.restore();
  }

  _drawWindStreaks(ctx, windStrength, time) {
    const dir = windStrength >= 0 ? 1 : -1;
    const intensity = Math.min(1, Math.abs(windStrength) * 0.9);
    ctx.save();
    ctx.strokeStyle = `rgba(218, 238, 255, ${(0.22 + intensity * 0.25).toFixed(2)})`;
    ctx.lineWidth = 2.0;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const y = 135 + i * 68;
      const base = ((time * (180 + i * 22) * dir + i * 190) % (WORLD.width + 260) + WORLD.width + 260) % (WORLD.width + 260) - 130;
      const len = 70 + (i % 3) * 35;
      ctx.beginPath();
      ctx.moveTo(base, y);
      ctx.quadraticCurveTo(base + len * 0.5 * dir, y - 10 * Math.sin(time * 4 + i), base + len * dir, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawFireHoop(ctx, hoop, time, layer) {
    const { x, y, radius, cleared, igniteTimer } = hoop;
    const rx = radius * 0.42;
    const ry = radius * 1.15;

    ctx.save();
    const aStart = layer === 'back' ? Math.PI * 0.5 : -Math.PI * 0.5;
    const aEnd = layer === 'back' ? Math.PI * 1.5 : Math.PI * 0.5;

    if (layer === 'back') {
      ctx.strokeStyle = 'rgba(220, 172, 86, 0.58)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x, WORLD.anchorY + 2);
      ctx.lineTo(x, y - ry);
      ctx.stroke();

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = cleared ? 0.55 : 0.38;
      ctx.drawImage(this._glowSprite, x - ry * 1.3, y - ry * 1.3, ry * 2.6, ry * 2.6);
      ctx.restore();
    }

    ctx.strokeStyle = '#3B180A';
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, aStart, aEnd);
    ctx.stroke();

    ctx.strokeStyle = cleared ? '#FFE88A' : '#E7A947';
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, aStart, aEnd);
    ctx.stroke();

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const flameCount = 10;
    for (let i = 0; i <= flameCount; i++) {
      const a = aStart + (aEnd - aStart) * (i / flameCount);
      const fx = x + Math.cos(a) * rx;
      const fy = y + Math.sin(a) * ry;
      const flick = Math.sin(time * 14 + i * 1.7);
      const fSize = (11 + flick * 4.2) * (1 + igniteTimer * 0.7);
      ctx.fillStyle = cleared ? 'rgba(255, 232, 120, 0.78)' : 'rgba(255, 138, 36, 0.78)';
      ctx.beginPath();
      ctx.ellipse(fx, fy - fSize * 0.35, fSize * 0.52, fSize, flick * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 250, 210, 0.85)';
      ctx.beginPath();
      ctx.ellipse(fx, fy - fSize * 0.25, fSize * 0.24, fSize * 0.52, flick * 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }

  _drawAerialStar(ctx, st, time) {
    const bob = Math.sin(time * 3.8 + st.pulsePhase) * 6;
    const x = st.x;
    const y = st.y + bob;
    const scale = 0.92 + Math.sin(time * 5.2 + st.pulsePhase) * 0.10;

    ctx.save();
    ctx.translate(x, y);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.72;
    const gs = 56 * scale;
    ctx.drawImage(this._glowSprite, -gs * 0.5, -gs * 0.5, gs, gs);
    ctx.restore();

    ctx.rotate(Math.sin(time * 2.2 + st.pulsePhase) * 0.22);
    ctx.scale(scale, scale);

    if (this.assets.starGold) {
      const s = 38;
      ctx.drawImage(this.assets.starGold, -s * 0.5, -s * 0.5, s, s);
    }
    ctx.restore();
  }

  /** Poutre de gréement sculptée (bois sombre, moulures et clous d'or) pré-rendue en tuile haute définition. */
  _getRigTile() {
    if (this._rigTile) return this._rigTile;
    const S = 4; // pixels par unité monde
    const TW = 96;
    const TH = 22;
    const c = document.createElement('canvas');
    c.width = TW * S;
    c.height = TH * S;
    const g = c.getContext('2d');
    g.scale(S, S);
    const wood = g.createLinearGradient(0, 0, 0, TH);
    wood.addColorStop(0, '#1C0D0A');
    wood.addColorStop(0.18, '#5A2C1B');
    wood.addColorStop(0.42, '#3A1A11');
    wood.addColorStop(0.8, '#230F0B');
    wood.addColorStop(1, '#0E0605');
    g.fillStyle = wood;
    g.fillRect(0, 2, TW, TH - 4);
    // Veinage du bois
    g.strokeStyle = 'rgba(120, 66, 38, 0.35)';
    g.lineWidth = 0.5;
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.moveTo(0, 6 + i * 2.6);
      g.bezierCurveTo(TW * 0.3, 5.2 + i * 2.6, TW * 0.7, 6.9 + i * 2.6, TW, 6 + i * 2.6);
      g.stroke();
    }
    // Moulures dorées haut et bas (tore éclairé par le dessus)
    for (const [y, hh] of [[0.6, 3.2], [TH - 4.2, 3.6]]) {
      const gold = g.createLinearGradient(0, y, 0, y + hh);
      gold.addColorStop(0, '#FFF3C4');
      gold.addColorStop(0.3, '#F2C766');
      gold.addColorStop(0.62, '#A8742A');
      gold.addColorStop(1, '#5C3A12');
      g.fillStyle = gold;
      g.fillRect(0, y, TW, hh);
    }
    // Clous bombés et petit cartouche central
    const stud = (x, y, r) => {
      const rg = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
      rg.addColorStop(0, '#FFF6D2');
      rg.addColorStop(0.45, '#E9B955');
      rg.addColorStop(1, '#6B4315');
      g.fillStyle = rg;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    };
    stud(12, TH * 0.5, 1.9);
    stud(TW - 12, TH * 0.5, 1.9);
    g.fillStyle = '#7A1626';
    g.beginPath();
    g.moveTo(TW * 0.5 - 12, TH * 0.5);
    g.quadraticCurveTo(TW * 0.5, TH * 0.5 - 5.2, TW * 0.5 + 12, TH * 0.5);
    g.quadraticCurveTo(TW * 0.5, TH * 0.5 + 5.2, TW * 0.5 - 12, TH * 0.5);
    g.fill();
    g.strokeStyle = '#E9B955';
    g.lineWidth = 0.9;
    g.stroke();
    stud(TW * 0.5, TH * 0.5, 1.5);
    this._rigTile = { canvas: c, w: TW, h: TH };
    return this._rigTile;
  }

  _drawRiggingBeam(ctx) {
    const t = this._getRigTile();
    const y = WORLD.anchorY - t.h + 5;
    for (let x = -576; x < WORLD.width + 576; x += t.w) {
      ctx.drawImage(t.canvas, x, y, t.w + 0.3, t.h);
    }
    // Ombre portée douce sous la poutre
    const sh = ctx.createLinearGradient(0, WORLD.anchorY + 5, 0, WORLD.anchorY + 19);
    sh.addColorStop(0, 'rgba(0, 0, 0, 0.42)');
    sh.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = sh;
    ctx.fillRect(-576, WORLD.anchorY + 5, WORLD.width + 1152, 14);
  }

  _strokeRope(ctx, x1, y1, x2, y2, lit) {
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(14, 7, 5, 0.78)';
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = lit ? '#F3D48A' : '#C99A47';
    ctx.lineWidth = 2.7;
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.stroke();
    // Torsade du chanvre doré : brins clairs en pointillé
    ctx.save();
    ctx.setLineDash([2.6, 2.6]);
    ctx.lineCap = 'butt';
    ctx.strokeStyle = lit ? 'rgba(255, 248, 214, 0.9)' : 'rgba(255, 232, 170, 0.72)';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(x1 - 0.5, y1); ctx.lineTo(x2 - 0.5, y2);
    ctx.stroke();
    ctx.restore();
  }

  _goldBall(ctx, x, y, r) {
    const rg = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    rg.addColorStop(0, '#FFF8DC');
    rg.addColorStop(0.42, '#EDBE5C');
    rg.addColorStop(1, '#6E4516');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawTrapeze(ctx, tr) {
    const spread = 24;
    const ax1 = tr.anchorX - spread * 0.72;
    const ax2 = tr.anchorX + spread * 0.72;
    const bx1 = tr.barX - spread;
    const by1 = tr.barY;
    const bx2 = tr.barX + spread;
    const lit = tr.extraWeight > 0.2;

    this._strokeRope(ctx, ax1, WORLD.anchorY + 4, bx1, by1, lit);
    this._strokeRope(ctx, ax2, WORLD.anchorY + 4, bx2, by1, lit);

    // Anneaux d'accroche bombés
    for (const ax of [ax1, ax2]) {
      ctx.strokeStyle = 'rgba(14, 7, 5, 0.8)';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.arc(ax, WORLD.anchorY + 3.5, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#F0C266';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 250, 220, 0.85)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(ax, WORLD.anchorY + 3.5, 5, Math.PI * 1.05, Math.PI * 1.6);
      ctx.stroke();
    }

    // Barre de bois tourné vernie + viroles d'or
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.roundRect(bx1 - 7, by1 - 2.6, spread * 2 + 14, 9.6, 4.6);
    ctx.fill();
    const barGrad = ctx.createLinearGradient(bx1, by1 - 4.6, bx1, by1 + 4.6);
    barGrad.addColorStop(0, '#FFE9BE');
    barGrad.addColorStop(0.22, '#D08A4A');
    barGrad.addColorStop(0.55, '#8A4620');
    barGrad.addColorStop(1, '#34170A');
    ctx.fillStyle = barGrad;
    ctx.beginPath();
    ctx.roundRect(bx1 - 7, by1 - 4.2, spread * 2 + 14, 8.4, 4.2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 244, 214, 0.5)';
    ctx.beginPath();
    ctx.roundRect(bx1 - 3, by1 - 3.3, spread * 2 + 6, 1.5, 0.75);
    ctx.fill();
    for (const ex of [bx1, bx2]) {
      const fg = ctx.createLinearGradient(ex, by1 - 5, ex, by1 + 5);
      fg.addColorStop(0, '#FFF3C4');
      fg.addColorStop(0.4, '#E9B955');
      fg.addColorStop(1, '#6B4315');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.roundRect(ex - 2.4, by1 - 5, 4.8, 10, 1.6);
      ctx.fill();
    }
    this._goldBall(ctx, bx1 - 7.5, by1, 4.7);
    this._goldBall(ctx, bx2 + 7.5, by1, 4.7);
  }

  /** Plateforme finale sculptée (velours grenat, corniche d'or perlée, lambrequin frangé, glands) pré-rendue. */
  _getPlatformSprite(width) {
    if (this._platSprite && this._platSprite.width === width) return this._platSprite;
    const S = 4;
    const padX = 16;
    const W = width + padX * 2;
    const H = 74;
    const c = document.createElement('canvas');
    c.width = W * S;
    c.height = H * S;
    const g = c.getContext('2d');
    g.scale(S, S);
    const L = padX;
    const R = padX + width;

    // Ombre portée
    g.fillStyle = 'rgba(0, 0, 0, 0.35)';
    g.beginPath();
    g.roundRect(L + 2, 9, width - 4, 20, 6);
    g.fill();

    // Lambrequin de velours festonné
    const scallops = 5;
    const sw = (width - 12) / scallops;
    const vel = g.createLinearGradient(0, 18, 0, 50);
    vel.addColorStop(0, '#8E1A2C');
    vel.addColorStop(0.5, '#5E0E1C');
    vel.addColorStop(1, '#2C070D');
    for (let i = 0; i < scallops; i++) {
      const x0 = L + 6 + i * sw;
      g.fillStyle = vel;
      g.beginPath();
      g.moveTo(x0, 16);
      g.lineTo(x0 + sw, 16);
      g.quadraticCurveTo(x0 + sw, 44, x0 + sw * 0.5, 46);
      g.quadraticCurveTo(x0, 44, x0, 16);
      g.closePath();
      g.fill();
      // Reflet du velours
      const hl = g.createLinearGradient(x0, 0, x0 + sw, 0);
      hl.addColorStop(0, 'rgba(255, 150, 150, 0)');
      hl.addColorStop(0.35, 'rgba(255, 150, 150, 0.22)');
      hl.addColorStop(0.6, 'rgba(255, 150, 150, 0)');
      g.fillStyle = hl;
      g.fill();
      // Galon et franges d'or
      g.strokeStyle = '#EBC066';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(x0 + 0.8, 20);
      g.quadraticCurveTo(x0 + 0.8, 43.4, x0 + sw * 0.5, 45.2);
      g.quadraticCurveTo(x0 + sw - 0.8, 43.4, x0 + sw - 0.8, 20);
      g.stroke();
      g.strokeStyle = 'rgba(255, 226, 150, 0.9)';
      g.lineWidth = 0.55;
      g.lineCap = 'round';
      for (let k = 0; k <= 22; k++) {
        const u = k / 22;
        const fx = x0 + 1.5 + u * (sw - 3);
        const fy = 44.4 - Math.pow(Math.abs(u - 0.5) * 2, 2.2) * 21;
        g.beginPath();
        g.moveTo(fx, fy + 1);
        g.lineTo(fx + (u - 0.5) * 0.8, fy + 5.4);
        g.stroke();
      }
    }
    // Glands d'or aux deux bouts
    for (const tx of [L + 6, R - 6]) {
      g.strokeStyle = '#D9A94E';
      g.lineWidth = 1.1;
      g.beginPath();
      g.moveTo(tx, 20);
      g.lineTo(tx, 50);
      g.stroke();
      const tg = g.createLinearGradient(tx - 4, 0, tx + 4, 0);
      tg.addColorStop(0, '#8C5A1C');
      tg.addColorStop(0.45, '#FCE49C');
      tg.addColorStop(1, '#9C6A22');
      g.fillStyle = tg;
      g.beginPath();
      g.arc(tx, 51.5, 3.2, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.moveTo(tx - 2.8, 53.5);
      g.lineTo(tx + 2.8, 53.5);
      g.lineTo(tx + 4.2, 69);
      g.lineTo(tx - 4.2, 69);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(92, 56, 14, 0.7)';
      g.lineWidth = 0.5;
      for (let k = -2; k <= 2; k++) {
        g.beginPath();
        g.moveTo(tx + k * 1.1, 55);
        g.lineTo(tx + k * 1.6, 68.5);
        g.stroke();
      }
    }

    // Corniche d'or moulurée (doucine + tore) éclairée par le dessus
    const lip = g.createLinearGradient(0, 4, 0, 22);
    lip.addColorStop(0, '#FFF6CE');
    lip.addColorStop(0.16, '#F6D27A');
    lip.addColorStop(0.36, '#B8842E');
    lip.addColorStop(0.5, '#F1C563');
    lip.addColorStop(0.74, '#94621F');
    lip.addColorStop(1, '#4E300E');
    g.fillStyle = lip;
    g.beginPath();
    g.roundRect(L - 3, 4, width + 6, 18, 5);
    g.fill();
    g.strokeStyle = 'rgba(60, 34, 8, 0.8)';
    g.lineWidth = 0.6;
    g.stroke();
    // Rang de perles
    for (let x = L + 4; x <= R - 4; x += 6.4) {
      const rg = g.createRadialGradient(x - 0.7, 16.4, 0.2, x, 17.2, 2.3);
      rg.addColorStop(0, '#FFFBE6');
      rg.addColorStop(0.5, '#EDBE5C');
      rg.addColorStop(1, '#5E3B10');
      g.fillStyle = rg;
      g.beginPath();
      g.arc(x, 17.2, 2.2, 0, Math.PI * 2);
      g.fill();
    }
    // Tapis de velours grenat sur le dessus
    const top = g.createLinearGradient(0, 2, 0, 9);
    top.addColorStop(0, '#C7354C');
    top.addColorStop(0.5, '#8A1A2E');
    top.addColorStop(1, '#4E0C18');
    g.fillStyle = top;
    g.beginPath();
    g.roundRect(L + 1, 1.5, width - 2, 7.5, 3.2);
    g.fill();
    g.fillStyle = 'rgba(255, 196, 196, 0.35)';
    g.beginPath();
    g.roundRect(L + 5, 2.4, width - 10, 1.4, 0.7);
    g.fill();
    // Cabochons rubis aux angles
    for (const rx of [L + 3.5, R - 3.5]) {
      const rg = g.createRadialGradient(rx - 0.9, 11.2, 0.2, rx, 12, 3);
      rg.addColorStop(0, '#FFD6DC');
      rg.addColorStop(0.35, '#E0344E');
      rg.addColorStop(1, '#5A0714');
      g.fillStyle = rg;
      g.beginPath();
      g.arc(rx, 12, 2.8, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#F6D27A';
      g.lineWidth = 0.7;
      g.stroke();
    }
    this._platSprite = { canvas: c, width, W, H, padX };
    return this._platSprite;
  }

  _drawFinalPlatform(ctx, plat, isSalut, time) {
    const left = plat.x - plat.width * 0.5;
    const right = plat.x + plat.width * 0.5;
    const y = plat.y;

    this._strokeRope(ctx, left + 14, WORLD.anchorY + 2, left + 10, y + 4, false);
    this._strokeRope(ctx, right - 14, WORLD.anchorY + 2, right - 10, y + 4, false);

    // Garde-corps doré (tube bombé : ombre, or, reflet)
    const rail = (lw, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(right - 10, y + 2);
      ctx.lineTo(right - 10, y - 56);
      ctx.lineTo(left + 58, y - 56);
      ctx.stroke();
    };
    rail(5.2, 'rgba(20, 10, 4, 0.75)');
    rail(3.4, '#D9A94E');
    ctx.save();
    ctx.translate(-0.6, -0.7);
    rail(1.1, 'rgba(255, 248, 214, 0.85)');
    ctx.restore();
    this._goldBall(ctx, left + 58, y - 56, 3.6);
    this._goldBall(ctx, right - 10, y - 56, 3.6);

    const sp = this._getPlatformSprite(plat.width);
    ctx.drawImage(sp.canvas, left - sp.padX, y - 2, sp.W, sp.H);

    if (isSalut) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.52 + Math.sin(time * 4) * 0.08;
      ctx.drawImage(this._glowSprite, plat.x - 160, y - 220, 320, 320);
      ctx.restore();
    }
  }

  _getStaticHoneyNet() {
    if (this._staticNetCanvas) return this._staticNetCanvas;
    const S = 2;
    const minX = -480;
    const maxX = WORLD.width + 480;
    const w = maxX - minX;
    const topY = WORLD.netY - 8;
    const botY = WORLD.height + 24;
    const h = botY - topY;
    const c = document.createElement('canvas');
    c.width = w * S;
    c.height = h * S;
    const g = c.getContext('2d');
    g.scale(S, S);

    const sagAt = (x) => WORLD.netY + Math.sin((x / WORLD.width) * Math.PI) * 14 - topY;
    const step = 32;
    g.lineCap = 'round';
    g.strokeStyle = 'rgba(238, 188, 96, 0.34)';
    g.lineWidth = 1.15;
    g.beginPath();
    for (let x = minX; x <= maxX; x += step) {
      const yTop = sagAt(x);
      g.moveTo(x - minX, yTop);
      g.lineTo(x - minX + 56, h);
      g.moveTo(x - minX, yTop);
      g.lineTo(x - minX - 56, h);
    }
    g.stroke();

    g.strokeStyle = 'rgba(24, 12, 6, 0.62)';
    g.lineWidth = 5.0;
    g.beginPath();
    for (let x = minX; x <= maxX; x += 24) {
      const y = sagAt(x) + 1.5;
      if (x === minX) g.moveTo(x - minX, y);
      else g.lineTo(x - minX, y);
    }
    g.stroke();

    g.strokeStyle = '#F8CE78';
    g.lineWidth = 2.8;
    g.beginPath();
    for (let x = minX; x <= maxX; x += 24) {
      const y = sagAt(x);
      if (x === minX) g.moveTo(x - minX, y);
      else g.lineTo(x - minX, y);
    }
    g.stroke();

    this._staticNetCanvas = { canvas: c, minX, topY, w, h };
    return this._staticNetCanvas;
  }

  _drawHoneyNet(ctx, engine) {
    if (Math.abs(engine.netDeflect) < 0.2) {
      const sn = this._getStaticHoneyNet();
      ctx.drawImage(sn.canvas, sn.minX, sn.topY, sn.w, sn.h);
      return;
    }
    const topY = WORLD.netY;
    const botY = WORLD.height + 24;
    const impactX = engine.netImpactX;
    const defl = engine.netDeflect;

    const sagAt = (x) => {
      const d = Math.abs(x - impactX);
      const local = Math.exp(-(d * d) / (2 * 96 * 96)) * defl;
      const naturalSag = Math.sin((x / WORLD.width) * Math.PI) * 14;
      return topY + naturalSag + local;
    };

    ctx.save();
    const step = 32;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(238, 188, 96, 0.34)';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    for (let x = -480; x <= WORLD.width + 480; x += step) {
      const yTop = sagAt(x);
      ctx.moveTo(x, yTop);
      ctx.lineTo(x + 56, botY);
      ctx.moveTo(x, yTop);
      ctx.lineTo(x - 56, botY);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(24, 12, 6, 0.62)';
    ctx.lineWidth = 5.0;
    ctx.beginPath();
    for (let x = -480; x <= WORLD.width + 480; x += 24) {
      const y = sagAt(x) + 1.5;
      if (x === -480) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#F8CE78';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = -480; x <= WORLD.width + 480; x += 24) {
      const y = sagAt(x);
      if (x === -480) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  _drawAtmosphericDust(ctx, time) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const d of this.dust) {
      const x = (d.x + time * d.vx + WORLD.width * 4) % WORLD.width;
      const y = 52 + ((d.y + time * d.vy + 640 * 4) % 640);
      const a = 0.24 + 0.40 * Math.sin(time * 2.2 + d.phase) ** 2;
      const r = d.r * 6.2;
      ctx.globalAlpha = a;
      ctx.drawImage(this._moteSprite, x + Math.sin(time * 0.9 + d.phase) * 9 - r * 0.5, y - r * 0.5, r, r);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  _drawRoleSwapRibbon(ctx, engine) {
    const fromArtist = engine[engine.ribbonFrom];
    const toArtist = engine[engine.ribbonTo];
    const t = engine.ribbonAnimT;
    const sx = (fromArtist._visualHandPos || fromArtist.handR).x;
    const sy = (fromArtist._visualHandPos || fromArtist.handR).y;
    const ex = (toArtist._visualHandPos || toArtist.handR).x;
    const ey = (toArtist._visualHandPos || toArtist.handR).y;
    const curX = sx + (ex - sx) * t;
    const curY = sy + (ey - sy) * t - Math.sin(t * Math.PI) * 58;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(255, 226, 142, 0.78)';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo((sx + ex) * 0.5, Math.min(sy, ey) - 65, ex, ey);
    ctx.stroke();

    ctx.drawImage(this._glowSprite, curX - 24, curY - 24, 48, 48);
    ctx.restore();
  }
}
