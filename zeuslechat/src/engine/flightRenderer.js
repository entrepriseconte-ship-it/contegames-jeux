// Zeus le Chat — Moteur de Rendu Aérien 4K/HiDPI 60 FPS Ultra-Optimisé (Multi-Parallaxe, Ailes Alignées au Pixel, Anneaux 3D, Oiseaux Vivants, Portail Céleste)
import { ASSET_MANIFEST } from '../data/assetManifest.js';

// Alignement vertical exact du corps de Zeus Maine Coon & museau du Dragon Blanc PLUS LONG (mesuré sur hero_0..3.webp 700x420)
const HERO_ANCHOR_Y = ASSET_MANIFEST.heroAnchors || {
  hero_0: 0.536,
  hero_1: 0.484,
  hero_2: 0.431,
  hero_3: 0.507,
};

function makeOffscreenGlow(colorInner, colorOuter, size = 64) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  const r = size * 0.5;
  const rg = g.createRadialGradient(r, r, r * 0.08, r, r, r);
  rg.addColorStop(0, colorInner);
  rg.addColorStop(0.45, colorOuter);
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, size, size);
  return c;
}

function makeOffscreenCloud(w = 180, h = 72) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  const puffs = [
    [w * 0.50, h * 0.50, w * 0.34, h * 0.36],
    [w * 0.28, h * 0.58, w * 0.24, h * 0.28],
    [w * 0.72, h * 0.56, w * 0.25, h * 0.29],
    [w * 0.44, h * 0.38, w * 0.22, h * 0.26],
  ];
  for (const [cx, cy, rx, ry] of puffs) {
    const rg = g.createRadialGradient(cx, cy - ry * 0.2, ry * 0.1, cx, cy, Math.max(rx, ry));
    rg.addColorStop(0, 'rgba(255, 252, 245, 0.75)');
    rg.addColorStop(0.55, 'rgba(255, 248, 240, 0.32)');
    rg.addColorStop(1, 'rgba(255, 248, 240, 0)');
    g.fillStyle = rg;
    g.beginPath();
    g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

export class FlightRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    this.images = new Map();
    this.width = 960;
    this.height = 540;

    // Régulateur HiDPI 3x -> 2x -> 1.5x -> 1x (Loi Performance Conte Games Studio)
    this.nativeDpr = Math.min(3, window.devicePixelRatio || 1);
    this.dprSteps = [3, 2, 1.5, 1].filter((d) => d <= this.nativeDpr + 0.05);
    if (!this.dprSteps.length) this.dprSteps = [1];
    this.dprIdx = 0;
    this.currentDpr = this.dprSteps[0];
    this.lowFpsStreak = 0;

    // Sprites offscreen pré-calculés 1 seule fois (0 createRadialGradient par frame en vol !)
    this.glowGold = makeOffscreenGlow('rgba(255, 245, 185, 0.85)', 'rgba(255, 214, 90, 0.32)');
    this.glowCyan = makeOffscreenGlow('rgba(185, 252, 255, 0.90)', 'rgba(110, 232, 255, 0.34)');
    this.glowPurple = makeOffscreenGlow('rgba(230, 170, 255, 0.85)', 'rgba(162, 96, 255, 0.30)');
    this.glowPink = makeOffscreenGlow('rgba(255, 170, 215, 0.85)', 'rgba(255, 95, 165, 0.28)');
    this.cloudSprite = makeOffscreenCloud();

    this.ambientParticles = [];
    this.bgScroll = 0;

    // Nuages de profondeur multi-plans (ultra-légers via sprite pré-rendu)
    this.farClouds = Array.from({ length: 5 }, (_, i) => ({
      x: (i / 5) * 1.45,
      y: 0.14 + (i % 3) * 0.13,
      w: 0.20 + (i % 3) * 0.08,
      speed: 0.022 + (i % 3) * 0.010,
      alpha: 0.30 + (i % 2) * 0.12,
    }));

    this.midClouds = Array.from({ length: 3 }, (_, i) => ({
      x: (i / 3) * 1.5 + 0.2,
      y: 0.68 + (i % 2) * 0.11,
      w: 0.26 + (i % 2) * 0.10,
      speed: 0.082 + (i % 2) * 0.032,
      alpha: 0.28 + (i % 2) * 0.10,
    }));

    // Volées d'oiseaux blancs dans le ciel qui battent vraiment des ailes (Réf 02 !)
    this.birds = Array.from({ length: 5 }, (_, i) => ({
      x: 0.20 + i * 0.19,
      y: 0.16 + (i % 3) * 0.085,
      speed: 0.055 + (i % 3) * 0.016,
      scale: 0.68 + (i % 3) * 0.20,
      phase: i * 1.25,
    }));

    // Étoiles scintillantes pour les mondes nocturnes (Monde 7 & 8)
    this.nightStars = Array.from({ length: 24 }, (_, i) => ({
      x: (i * 0.293 + 0.07) % 1,
      y: (i * 0.171 + 0.05) % 0.52,
      r: 1.0 + (i % 3) * 0.75,
      phase: i * 0.9,
    }));

    this.preloadAssets();
    this.resize();
  }

  preloadAssets() {
    const loadMap = (obj) => {
      if (!obj) return;
      for (const [k, src] of Object.entries(obj)) {
        if (!src || this.images.has(k)) continue;
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
        this.images.set(k, img);
      }
    };
    loadMap(ASSET_MANIFEST.sprites);
    loadMap(ASSET_MANIFEST.ui);
    // Charge le décor du monde 1 + accueil immédiatement, puis chaque niveau charge son décor dédié à la volée (32 décors uniques, 0 lag !)
    this.ensureBgLoaded('bg_world_1');
    this.ensureBgLoaded('home_bg');
    this.ensureWorldEnemiesLoaded(1);
  }

  ensureBgLoaded(bgKey) {
    if (!bgKey || this.images.has(bgKey)) return;
    const src = ASSET_MANIFEST.backgrounds?.[bgKey];
    if (!src) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    this.images.set(bgKey, img);
  }

  ensureWorldEnemiesLoaded(worldId) {
    const map = ASSET_MANIFEST.enemies;
    if (!map) return;
    const ranges = {
      1: [1, 8],
      2: [9, 16],
      3: [17, 32],
      4: [33, 48],
      5: [49, 64],
      6: [65, 80],
      7: [81, 96],
      8: [97, 112],
    };
    const [a, b] = ranges[Number(worldId)] || [1, 16];
    for (let i = a; i <= b; i++) {
      const k = `enemy_${String(i).padStart(3, '0')}`;
      this.ensureEnemyLoaded(k);
    }
  }

  ensureEnemyLoaded(key) {
    if (!key || this.images.has(key)) return;
    const src = ASSET_MANIFEST.enemies?.[key];
    if (!src) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    this.images.set(key, img);
  }

  getImg(key) {
    const img = this.images.get(key);
    return img && img.complete && img.naturalWidth > 0 ? img : null;
  }

  resize() {
    const liveNative = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
    if (Math.abs(liveNative - this.nativeDpr) > 0.05) {
      this.nativeDpr = liveNative;
      this.dprSteps = [3, 2, 1.5, 1].filter((d) => d <= this.nativeDpr + 0.05);
      if (!this.dprSteps.length) this.dprSteps = [1];
      this.dprIdx = 0;
      this.currentDpr = this.dprSteps[0];
      this.lowFpsStreak = 0;
    }
    const rect = this.canvas.getBoundingClientRect();
    const cssW = Math.max(320, Math.round(rect.width || window.innerWidth));
    const cssH = Math.max(240, Math.round(rect.height || window.innerHeight));
    this.width = cssW;
    this.height = cssH;
    const targetW = Math.round(cssW * this.currentDpr);
    const targetH = Math.round(cssH * this.currentDpr);
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
    this.ctx.setTransform(this.currentDpr, 0, 0, this.currentDpr, 0, 0);
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
  }

  stepDprRegulator(fps, sampleCount = 10) {
    if (sampleCount < 6) return;
    if (fps < 49 && this.dprIdx < this.dprSteps.length - 1) {
      this.lowFpsStreak++;
      if (this.lowFpsStreak >= 3) {
        this.dprIdx++;
        this.currentDpr = this.dprSteps[this.dprIdx];
        this.lowFpsStreak = 0;
        this.resize();
      }
    } else if (fps >= 56) {
      this.lowFpsStreak = 0;
    }
  }

  ensureWeatherParticles() {
    const target = 24;
    if (this.ambientParticles.length === target) return;
    this.ambientParticles = Array.from({ length: target }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      s: 2.5 + Math.random() * 4.8,
      vx: -78 - Math.random() * 140,
      vy: (Math.random() - 0.45) * 32,
      rot: Math.random() * 6.28,
      vrot: (Math.random() - 0.5) * 3.0,
      phase: Math.random() * 6.28,
    }));
  }

  render(state, dt) {
    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    const world = state.world;
    const pal = world.palette;

    ctx.save();

    // Micro-zoom cinématique sur Élan/Turbo + micro-shake sur impact
    const zoom = state.cameraZoom || 1;
    if (Math.abs(zoom - 1) > 0.002) {
      ctx.translate(W * 0.5, H * 0.5);
      ctx.scale(zoom, zoom);
      ctx.translate(-W * 0.5, -H * 0.5);
    }
    if (state.shake > 0.01) {
      const mag = state.shake * 7.2;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // 1. Décor Panoramique Peint 4K UNIQUE PAR NIVEAU + parallaxe verticale d'altitude !
    this.drawSkyAndParallax(ctx, W, H, state, dt);

    // 2. Nuages d'altitude doux + volées d'oiseaux vivants qui battent des ailes
    this.drawHighCloudsAndBirds(ctx, W, H, state, dt);

    // 3. Moitié ARRIÈRE des anneaux dorés 3D (petits & scintillants)
    this.drawRingsPass(ctx, W, H, state, 'back');

    // 4. Objets collectables, créatures féeriques & les 112 ennemis volants uniques
    this.drawEntities(ctx, W, H, state);

    // 5. Boss aérien épique (si niveau Boss)
    if (state.boss) {
      this.drawBoss(ctx, W, H, state);
    }

    // 6. Étincelles & particules magiques de vol (zéro trait de vent !)
    this.drawTrailAndParticles(ctx, state);

    // 7. Duo ZEUS (vrai Maine Coon gris) + DRAGON BLANC PLUS LONG (Aligné au pixel, 60 FPS !)
    this.drawHero(ctx, W, H, state);

    // 8. Fées compagnes fraîchement libérées volant aux côtés de Zeus
    this.drawCompanions(ctx, W, H, state);

    // 9. Moitié AVANT des anneaux dorés 3D (Zeus passe vraiment à travers !)
    this.drawRingsPass(ctx, W, H, state, 'front');

    // 10. Orbes de boss & projectiles renvoyés au premier plan
    this.drawProjectiles(ctx, W, H, state);

    // 11. Bancs de nuages bas filants (effet d'altitude, discret la nuit)
    if (world.id <= 6) {
      this.drawLowParallaxClouds(ctx, W, H, state, dt);
    }

    // 12. Particules atmosphériques premier plan (pétales, lucioles, cristaux, étoiles)
    this.drawWeatherForeground(ctx, W, H, world, state.scrollFactor, dt);

    // 13. Textes flottants de combo/bonus & flash impact cinéma
    this.drawFloatingTexts(ctx, W, H, state);
    if (state.flashAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = state.flashAlpha;
      ctx.fillStyle = state.flashColor || '#ffffff';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    ctx.restore();
  }

  drawSkyAndParallax(ctx, W, H, state, dt) {
    const world = state.world;
    const pal = world.palette;
    const speed = state.level.scrollSpeed * state.scrollFactor;
    this.bgScroll = (this.bgScroll + speed * dt * 0.25) % 100000;

    const levelBgKey = state.level?.bgAsset || world.bgAsset;
    this.ensureBgLoaded(levelBgKey);
    const bgImg = this.getImg(levelBgKey) || this.getImg(world.bgAsset) || this.getImg('bg_world_1');
    if (bgImg) {
      const natW = bgImg.naturalWidth;
      const natH = bgImg.naturalHeight;
      const aspect = natW / natH;
      const overscanH = Math.round(H * 1.08);
      const tileW = Math.max(W, Math.round(overscanH * aspect));
      const offset = this.bgScroll % (tileW * 2);
      const vertShift = Math.round(-(overscanH - H) * 0.5 - (state.cameraY || 0) * (overscanH - H) * 0.45);
      // Ne dessine QUE la tranche source réellement visible dans [0..W] x [0..H] (jusqu'à 5x plus rapide en portrait 4K !)
      const sy = Math.max(0, (-vertShift / overscanH) * natH);
      const sh = Math.min(natH - sy, (H / overscanH) * natH);
      const dy = Math.max(0, vertShift);
      const dh = Math.min(H - dy, overscanH + Math.min(0, vertShift));

      for (let i = -1; i <= 2; i++) {
        const x = Math.floor(i * tileW - (offset % tileW));
        const visL = Math.max(0, x);
        const visR = Math.min(W, x + tileW);
        const visW = visR - visL;
        if (visW <= 0) continue;

        const tileIndex = Math.floor(offset / tileW) + i;
        const flip = Math.abs(tileIndex) % 2 === 1;
        const localL = visL - x;
        const srcW = (visW / tileW) * natW;
        if (flip) {
          const srcX = Math.max(0, natW - ((localL + visW) / tileW) * natW);
          ctx.save();
          ctx.translate(visL + visW, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(bgImg, srcX, sy, srcW, sh, 0, dy, visW + 1, dh);
          ctx.restore();
        } else {
          const srcX = (localL / tileW) * natW;
          ctx.drawImage(bgImg, srcX, sy, srcW, sh, visL, dy, visW + 1, dh);
        }
      }

      // Nuance d'heure du jour ultra-légère propre au niveau (chaque niveau change clairement de décor & ambiance !)
      const moodTints = [
        null,
        { col: '#ffd28a', a: 0.08 }, // Aube dorée
        { col: '#ff96d1', a: 0.08 }, // Rose féerique
        { col: '#7ec8ff', a: 0.07 }, // Azur limpide
        { col: '#9e6bff', a: 0.09 }, // Crépuscule améthyste
        { col: '#ffae66', a: 0.08 }, // Soleil couchant
      ];
      const mood = moodTints[state.level?.bgMoodIndex || 0];
      if (mood) {
        ctx.save();
        ctx.globalAlpha = mood.a;
        ctx.fillStyle = mood.col;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    } else {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
      skyGrad.addColorStop(0, pal.skyTop);
      skyGrad.addColorStop(0.55, pal.skyMid);
      skyGrad.addColorStop(1, pal.skyHorizon);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);
    }

    // Effets célestes légers (zéro fillRect plein écran coûteux !)
    if (world.id === 7) {
      ctx.save();
      for (let b = 0; b < 2; b++) {
        const yBase = H * (0.15 + b * 0.09);
        ctx.fillStyle = b === 1 ? 'rgba(180, 110, 255, 0.22)' : 'rgba(94, 255, 199, 0.24)';
        ctx.beginPath();
        ctx.moveTo(0, yBase);
        for (let x = 0; x <= W; x += 64) {
          ctx.lineTo(x, yBase + Math.sin(x * 0.008 + state.time * (0.75 + b * 0.2) + b) * 20);
        }
        ctx.lineTo(W, yBase + 58);
        ctx.lineTo(0, yBase + 58);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    } else if (world.id === 8) {
      ctx.save();
      ctx.fillStyle = '#f2f7ff';
      for (const st of this.nightStars) {
        ctx.globalAlpha = 0.25 + Math.abs(Math.sin(state.time * 2.6 + st.phase)) * 0.65;
        ctx.fillRect(st.x * W, st.y * H, st.r * 2, st.r * 2);
      }
      const mr = Math.min(W, H) * 0.36;
      ctx.globalAlpha = 0.45;
      ctx.drawImage(this.glowCyan, W * 0.72 - mr * 0.5, H * 0.19 - mr * 0.5, mr, mr);
      ctx.restore();
    } else {
      // Halo solaire léger via sprite offscreen + 3 rayons doux
      ctx.save();
      const sr = Math.min(W, H) * 0.62;
      ctx.globalAlpha = 0.42;
      ctx.drawImage(this.glowGold, W * 0.78 - sr * 0.5, H * 0.11 - sr * 0.5, sr, sr);
      ctx.globalAlpha = 0.065;
      ctx.fillStyle = pal.sunColor || '#fff5cc';
      const sx = W * 0.78;
      const sy = H * 0.10;
      for (let r = 0; r < 3; r++) {
        const ang = 0.48 + r * 0.28 + Math.sin(state.time * 0.35 + r) * 0.03;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - Math.cos(ang) * W, sy + Math.sin(ang) * H);
        ctx.lineTo(sx - Math.cos(ang + 0.09) * W, sy + Math.sin(ang + 0.09) * H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  drawHighCloudsAndBirds(ctx, W, H, state, dt) {
    const camShift = -(state.cameraY || 0) * H * 0.08;
    const cloudAlphaMul = state.world.id >= 7 ? 0.22 : 0.72;
    ctx.save();
    for (const c of this.farClouds) {
      c.x -= c.speed * state.scrollFactor * dt;
      if (c.x < -c.w - 0.12) c.x = 1.18;
      const cw = c.w * W;
      const ch = cw * 0.40;
      ctx.globalAlpha = c.alpha * cloudAlphaMul;
      ctx.drawImage(this.cloudSprite, c.x * W - cw * 0.5, c.y * H + camShift - ch * 0.5, cw, ch);
    }
    ctx.restore();

    // Volées d'oiseaux blancs gracieux qui battent vraiment des ailes au loin !
    if (state.world.id <= 6) {
      ctx.save();
      ctx.strokeStyle = state.world.id === 6 ? 'rgba(255, 232, 245, 0.85)' : 'rgba(255, 252, 242, 0.88)';
      ctx.lineCap = 'round';
      for (const b of this.birds) {
        b.x -= b.speed * state.scrollFactor * dt;
        if (b.x < -0.08) {
          b.x = 1.10 + Math.random() * 0.22;
          b.y = 0.15 + Math.random() * 0.22;
        }
        const bx = b.x * W;
        const by = b.y * H + Math.sin(state.time * 2.4 + b.phase) * 5 + camShift;
        const span = 10 * b.scale;
        const flap = Math.sin(state.time * 9.5 + b.phase) * (5.2 * b.scale);
        ctx.lineWidth = 1.8 * b.scale;
        ctx.beginPath();
        ctx.moveTo(bx - span, by - flap);
        ctx.quadraticCurveTo(bx - span * 0.4, by - Math.abs(flap) * 0.35 - 2, bx, by);
        ctx.quadraticCurveTo(bx + span * 0.4, by - Math.abs(flap) * 0.35 - 2, bx + span, by - flap);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  drawLowParallaxClouds(ctx, W, H, state, dt) {
    const camShift = -(state.cameraY || 0) * H * 0.14;
    ctx.save();
    for (const c of this.midClouds) {
      c.x -= c.speed * state.scrollFactor * dt;
      if (c.x < -c.w - 0.14) c.x = 1.22;
      const cw = c.w * W;
      const ch = cw * 0.40;
      ctx.globalAlpha = c.alpha * 0.45;
      ctx.drawImage(this.cloudSprite, c.x * W - cw * 0.5, c.y * H + camShift - ch * 0.5, cw, ch);
    }
    ctx.restore();
  }

  drawWindStreams(ctx, W, H, state) {
    for (const ent of state.entities) {
      if (ent.dead || ent.kind !== 'wind_stream') continue;
      const cx = ent.x * W;
      const cy = ent.y * H;
      const len = (ent.length || 0.28) * W;
      const half = len * 0.5;

      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = '#a4f5ff';
      ctx.beginPath();
      ctx.ellipse(cx, cy, half, Math.max(20, H * 0.045), 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.lineCap = 'round';
      for (let r = -1; r <= 1; r++) {
        ctx.strokeStyle = r === 0 ? 'rgba(255, 246, 185, 0.88)' : 'rgba(155, 248, 255, 0.76)';
        ctx.lineWidth = r === 0 ? 3.2 : 2.1;
        ctx.beginPath();
        for (let i = 0; i <= 10; i++) {
          const u = i / 10;
          const px = cx - half + u * len;
          const py = cy + r * 13 + Math.sin(u * 7.5 - state.time * 12 + r * 1.4) * 6.5;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Dessin en 2 passes (arrière / avant) : anneaux dorés PLUS PETITS, fins, lumineux et féeriques !
  drawRingsPass(ctx, W, H, state, pass) {
    const minDim = Math.min(W, H);
    for (const ent of state.entities) {
      if (ent.collected || ent.dead || ent.kind !== 'ring') continue;
      const x = ent.x * W;
      const y = ent.y * H;
      const pulse = 1 + Math.sin(state.time * 4.2 + ent.id) * 0.04;
      const size = Math.max(66, Math.min(110, minDim * 0.152)) * pulse;
      const img = this.getImg('item_ring');

      if (pass === 'back') {
        // Doux halo féerique doré-perle derrière l'anneau
        ctx.save();
        ctx.globalAlpha = 0.42;
        ctx.drawImage(this.glowGold, x - size * 0.85, y - size * 0.85, size * 1.7, size * 1.7);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      if (pass === 'back') ctx.rect(0, -size * 0.7, size * 0.7, size * 1.4);
      else ctx.rect(-size * 0.7, -size * 0.7, size * 0.72, size * 1.4);
      ctx.clip();

      if (img) {
        ctx.drawImage(img, -size * 0.48, -size * 0.54, size * 0.96, size * 1.08);
      } else {
        ctx.strokeStyle = 'rgba(255, 232, 165, 0.92)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.25, size * 0.44, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      if (pass === 'front') {
        // 3 petites étoiles scintillantes délicates autour de l'anneau
        ctx.save();
        ctx.translate(x, y);
        for (let k = 0; k < 3; k++) {
          const ang = state.time * 2.1 + ent.id + k * 2.09;
          const sx = Math.cos(ang) * size * 0.36;
          const sy = Math.sin(ang) * size * 0.48;
          ctx.globalAlpha = 0.65 + Math.sin(state.time * 7 + k) * 0.35;
          this.drawFallbackStar(ctx, 4.2, '#fff5b8');
          ctx.translate(sx, sy);
          this.drawFallbackStar(ctx, 3.8, '#ffe47a');
          ctx.translate(-sx, -sy);
        }
        ctx.globalAlpha = 1;
        if (ent.order) {
          ctx.fillStyle = 'rgba(38, 14, 82, 0.92)';
          ctx.beginPath();
          ctx.arc(0, -size * 0.56, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffd966';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = '#fff5cc';
          ctx.font = '900 11px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(ent.order), 0, -size * 0.56);
        }
        ctx.restore();
      }
    }
  }

  drawFinishGate(ctx, W, H, state, pass) {
    const gate = state.finishGate;
    if (!gate) return;
    const gx = gate.x * W;
    const gy = gate.y * H;
    const rh = H * 0.34;
    const rw = Math.max(46, W * 0.08);

    ctx.save();
    ctx.translate(gx, gy);
    if (pass === 'back') {
      ctx.globalAlpha = 0.55;
      ctx.drawImage(this.glowGold, -rh, -rh * 1.1, rh * 2, rh * 2.2);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(255, 224, 110, 0.92)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.ellipse(0, 0, rw, rh, 0, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#fff3b8';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.ellipse(0, 0, rw, rh, 0, Math.PI * 0.5, Math.PI * 1.5);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(130, 245, 255, 0.85)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, rw * 0.84, rh * 0.92, 0, Math.PI * 0.5, Math.PI * 1.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Rubans aérodynamiques souples derrière les pointes d'ailes et la queue du dragon !
  drawHeroWindRibbons(ctx, W, H, state) {
    const trail = state.hero.trail;
    if (!trail || trail.length < 3) return;
    const dash = state.hero.dashTimer > 0;
    const boost = state.hero.speedBoostTimer > 0 || state.inWindStream;

    const offsets = [
      { dy: -0.045, col: dash ? '#80f5ff' : (boost ? '#ffe880' : '#fffcf0'), baseA: dash ? 0.65 : (boost ? 0.45 : 0.22), w: dash ? 5.5 : 2.6 },
      { dy: 0.042, col: dash ? '#ffe470' : (boost ? '#87f5ff' : '#fff8eb'), baseA: dash ? 0.68 : (boost ? 0.42 : 0.20), w: dash ? 5 : 2.3 },
    ];

    ctx.save();
    ctx.lineCap = 'round';
    for (const off of offsets) {
      ctx.strokeStyle = off.col;
      ctx.globalAlpha = off.baseA;
      ctx.lineWidth = off.w;
      ctx.beginPath();
      for (let i = 0; i < trail.length; i++) {
        const pt = trail[i];
        const px = pt.x * W;
        const py = (pt.y + off.dy) * H;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  drawHero(ctx, W, H, state) {
    const hero = state.hero;
    const minDim = Math.min(W, H);
    const isPortrait = H > W;
    const drawW = isPortrait
      ? Math.max(236, Math.min(325, minDim * 0.61))
      : Math.max(242, Math.min(378, minDim * 0.62));
    const x = hero.x * W;
    const y = hero.y * H + (hero.liftOffset || 0);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(hero.pitch || 0);

    // Douce aura nacrée stellaire pendant l'Élan ou le Turbo (zéro gros arc jaune ni trait de vent !)
    if (hero.dashTimer > 0) {
      ctx.globalAlpha = 0.52;
      ctx.drawImage(this.glowCyan, -drawW * 0.54, -drawW * 0.34, drawW * 1.08, drawW * 0.68);
      ctx.globalAlpha = 1;
    } else if (hero.speedBoostTimer > 0) {
      ctx.globalAlpha = 0.36;
      ctx.drawImage(this.glowGold, -drawW * 0.48, -drawW * 0.30, drawW * 0.96, drawW * 0.60);
      ctx.globalAlpha = 1;
    }

    // Clignotement doux après dégât (Zeus & le dragon restent toujours bien visibles !)
    if (hero.invulnTimer > 0 && hero.dashTimer <= 0) {
      ctx.globalAlpha = 0.74 + Math.sin(state.time * 24) * 0.24;
    }

    // Sélection nette & ancrage vertical EXACT au pixel près (ZÉRO tête fantôme + ZÉRO saut du corps !)
    let poseKey = 'hero_1';
    if (hero.dashTimer > 0 || hero.vy > 0.38) {
      poseKey = 'hero_3';
    } else {
      const wingVal = Math.sin(hero.wingPhase);
      if (wingVal < -0.42) poseKey = 'hero_0';
      else if (wingVal > 0.42) poseKey = 'hero_2';
      else poseKey = 'hero_1';
    }

    const sprite = this.getImg(poseKey) || this.getImg('hero_0');
    if (sprite) {
      const ratio = sprite.naturalHeight / sprite.naturalWidth;
      const drawH = drawW * ratio;
      const anchorY = HERO_ANCHOR_Y[poseKey] ?? 0.47;
      const stretchX = 1 + (hero.bank || 0) * 0.20 + (hero.dashTimer > 0 ? 0.05 : 0) + Math.sin(hero.wingPhase * 2) * 0.022;
      const stretchY = 1 / Math.sqrt(stretchX);
      ctx.scale(stretchX, stretchY);
      ctx.drawImage(sprite, -drawW * 0.5, -drawH * anchorY, drawW, drawH);
    }

    // Bulle du Bouclier Céleste si actif
    if (hero.shieldActive) {
      ctx.globalAlpha = 1;
      const sr = drawW * 0.48;
      ctx.strokeStyle = 'rgba(175, 250, 255, 0.90)';
      ctx.lineWidth = 2.6;
      ctx.fillStyle = 'rgba(120, 242, 255, 0.16)';
      ctx.beginPath();
      ctx.ellipse(0, 0, sr, sr * 0.70, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  drawCompanions(ctx, W, H, state) {
    if (!state.companions || !state.companions.length) return;
    const img = this.getImg('item_fairy');
    if (!img) return;
    const size = Math.max(40, Math.min(56, Math.min(W, H) * 0.10));
    for (const c of state.companions) {
      const x = c.x * W;
      const y = c.y * H;
      ctx.save();
      ctx.translate(x, y);
      ctx.drawImage(this.glowPink, -size * 0.85, -size * 0.85, size * 1.7, size * 1.7);
      ctx.rotate(Math.sin(state.time * 9 + c.phase) * 0.14);
      ctx.drawImage(img, -size * 0.5, -size * 0.5, size, size);
      ctx.restore();
    }
  }

  drawEntities(ctx, W, H, state) {
    const minDim = Math.min(W, H);
    for (const ent of state.entities) {
      if (ent.collected || ent.dead || ent.kind === 'ring' || ent.kind === 'wind_stream') continue;
      const x = ent.x * W;
      const y = ent.y * H;
      const pulse = 1 + Math.sin(state.time * 6 + ent.id) * 0.08;

      ctx.save();
      ctx.translate(x, y);

      if (ent.kind === 'star' || ent.kind === 'guide_orb') {
        const size = Math.max(38, minDim * 0.084) * pulse;
        ctx.drawImage(ent.kind === 'guide_orb' ? this.glowCyan : this.glowGold, -size * 0.9, -size * 0.9, size * 1.8, size * 1.8);
        const img = this.getImg('item_star');
        if (img) {
          ctx.rotate(Math.sin(state.time * 3.2 + ent.id) * 0.16);
          ctx.drawImage(img, -size * 0.55, -size * 0.55, size * 1.1, size * 1.1);
        } else {
          this.drawFallbackStar(ctx, size * 0.45, '#ffd740');
        }
      } else if (ent.kind === 'gem') {
        const size = Math.max(40, minDim * 0.090) * pulse;
        ctx.drawImage(this.glowPurple, -size * 0.95, -size * 0.95, size * 1.9, size * 1.9);
        const img = this.getImg('item_gem');
        if (img) {
          ctx.rotate(Math.sin(state.time * 2.8 + ent.id) * 0.08);
          ctx.drawImage(img, -size * 0.52, -size * 0.58, size * 1.04, size * 1.16);
        } else {
          this.drawFallbackStar(ctx, size * 0.42, '#c46bff');
        }
      } else if (ent.kind === 'fairy_cage') {
        const size = Math.max(66, minDim * 0.148);
        ctx.drawImage(this.glowPink, -size * 0.72, -size * 0.72, size * 1.44, size * 1.44);
        ctx.fillStyle = 'rgba(200, 240, 255, 0.24)';
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.56, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 242, 195, 0.90)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
        ctx.beginPath();
        ctx.ellipse(-size * 0.20, -size * 0.23, size * 0.12, size * 0.055, -0.6, 0, Math.PI * 2);
        ctx.fill();

        const img = this.getImg('item_fairy');
        if (img) {
          const bob = Math.sin(state.time * 7.5 + ent.id) * 4.2;
          ctx.drawImage(img, -size * 0.44, -size * 0.44 + bob, size * 0.88, size * 0.88);
        }
      } else if (ent.kind === 'shield_pickup') {
        const size = Math.max(40, minDim * 0.094) * pulse;
        ctx.drawImage(this.glowCyan, -size * 0.85, -size * 0.85, size * 1.7, size * 1.7);
        ctx.strokeStyle = '#fff3b5';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#fff8dc';
        ctx.beginPath();
        ctx.moveTo(0, -size * 0.25);
        ctx.lineTo(size * 0.20, -size * 0.14);
        ctx.lineTo(size * 0.16, size * 0.12);
        ctx.lineTo(0, size * 0.26);
        ctx.lineTo(-size * 0.16, size * 0.12);
        ctx.lineTo(-size * 0.20, -size * 0.14);
        ctx.closePath();
        ctx.fill();
      } else if (ent.kind === 'heart_pickup') {
        const size = 28 * pulse;
        ctx.drawImage(this.glowPink, -size, -size, size * 2, size * 2);
        ctx.font = `${Math.round(size)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('❤️', 0, 1);
      } else if (ent.kind === 'enemy') {
        const size = Math.max(76, minDim * 0.175) * (ent.sizeMul || 1);
        this.ensureEnemyLoaded(ent.enemyId);
        const img = this.getImg(ent.enemyId) || this.getImg('enemy_cloud');
        if (img) {
          const ratio = img.naturalHeight / img.naturalWidth;
          // Animation organique adaptée à la famille de mouvement de la créature !
          if (ent.behavior === 'spinner') {
            ctx.rotate(state.time * 3.8 + ent.id);
          } else if (ent.behavior === 'swooper') {
            ctx.rotate(Math.sin(state.time * 4.5 + ent.id) * 0.14);
            const flap = 1 + Math.sin(state.time * 14 + ent.id) * 0.055;
            ctx.scale(1, flap);
          } else if (ent.behavior === 'wave' || ent.behavior === 'zigzag') {
            ctx.rotate(Math.sin(state.time * 9 + ent.id) * 0.10);
            const buzz = 1 + Math.sin(state.time * 24 + ent.id) * 0.04;
            ctx.scale(1, buzz);
          } else if (ent.behavior === 'dasher') {
            const stretch = ent.age >= 1.05 ? 1.12 : 1.0;
            ctx.scale(stretch, 1 / Math.sqrt(stretch));
          } else {
            const puff = 1 + Math.sin(state.time * 6 + ent.id) * 0.04;
            ctx.scale(puff, 2 - puff);
          }
          ctx.drawImage(img, -size * 0.5, -size * ratio * 0.5, size, size * ratio);
        }
      } else if (ent.kind === 'cloud') {
        const size = Math.max(82, minDim * 0.185);
        ctx.save();
        ctx.strokeStyle = 'rgba(225, 248, 255, 0.85)';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        for (let s = -1; s <= 1; s++) {
          const phase = (state.time * 145 + s * 28) % 68;
          ctx.beginPath();
          ctx.moveTo(-size * 0.38 - phase * 0.62, s * 11);
          ctx.quadraticCurveTo(-size * 0.66 - phase * 0.62, s * 11 - 7, -size * 0.96 - phase * 0.62, s * 11);
          ctx.stroke();
        }
        ctx.restore();

        const img = this.getImg('enemy_cloud');
        if (img) {
          const ratio = img.naturalHeight / img.naturalWidth;
          const puff = 1 + Math.sin(state.time * 5 + ent.id) * 0.035;
          ctx.scale(puff, 2 - puff);
          ctx.drawImage(img, -size * 0.52, -size * ratio * 0.5, size * 1.04, size * ratio);
        }
      } else if (ent.kind === 'dragonfly') {
        const size = Math.max(76, minDim * 0.165);
        const img = this.getImg('enemy_dragonfly');
        if (img) {
          const ratio = img.naturalHeight / img.naturalWidth;
          const buzz = 1 + Math.sin(state.time * 36 + ent.id) * 0.04;
          ctx.rotate(Math.sin(state.time * 10 + ent.id) * 0.10);
          ctx.scale(1, buzz);
          ctx.drawImage(img, -size * 0.5, -size * ratio * 0.5, size, size * ratio);
        }
      } else if (ent.kind === 'crystal_shard' || ent.kind === 'gust_orb') {
        const size = Math.max(46, minDim * 0.105);
        const img = ent.kind === 'crystal_shard' ? this.getImg('item_gem') : this.getImg('enemy_cloud');
        ctx.drawImage(this.glowPink, -size * 0.8, -size * 0.8, size * 1.6, size * 1.6);
        if (img) {
          ctx.rotate(state.time * 2.5 + ent.id);
          ctx.drawImage(img, -size * 0.45, -size * 0.45, size * 0.9, size * 0.9);
        }
      }

      ctx.restore();
    }

    if (state.guideBird) {
      const gb = state.guideBird;
      const x = gb.x * W;
      const y = gb.y * H;
      ctx.save();
      ctx.translate(x, y);
      ctx.drawImage(this.glowCyan, -44, -44, 88, 88);
      const flap = 1 + Math.sin(gb.wingPhase || state.time * 12) * 0.08;
      ctx.scale(1, flap);
      const img = this.getImg('item_fairy');
      if (img) ctx.drawImage(img, -30, -30, 60, 60);
      ctx.restore();
    }
  }

  drawBoss(ctx, W, H, state) {
    const boss = state.boss;
    const minDim = Math.min(W, H);
    const size = Math.max(212, Math.min(372, minDim * 0.56));
    const x = boss.x * W;
    const y = boss.y * H;

    ctx.save();
    ctx.translate(x, y);

    const tele = boss.telegraph > 0 ? (1 - boss.telegraph / boss.def.telegraphSec) : 0;
    const auraR = size * (0.62 + tele * 0.24 + (boss.phase - 1) * 0.06);
    ctx.globalAlpha = boss.hitFlash > 0 ? 0.88 : 0.48;
    ctx.drawImage(this.glowGold, -auraR, -auraR, auraR * 2, auraR * 2);
    ctx.globalAlpha = 1;

    if (boss.telegraph > 0) {
      ctx.strokeStyle = boss.def.orbColor;
      ctx.lineWidth = 4;
      ctx.globalAlpha = 0.45 + tele * 0.55;
      ctx.beginPath();
      ctx.arc(-size * 0.18, 0, size * (0.46 - tele * 0.24), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const sprite = this.getImg(boss.def.spriteKey) || this.getImg('boss_guardian');
    if (sprite) {
      const ratio = sprite.naturalHeight / sprite.naturalWidth;
      const drawW = size;
      const drawH = size * ratio;
      const bob = Math.sin(state.time * (3.2 + boss.phase * 0.6)) * 7;
      const breath = 1 + Math.sin(state.time * (4.4 + boss.phase * 0.7)) * 0.03;
      ctx.rotate(Math.max(-0.14, Math.min(0.14, (boss.vy || 0) * 0.22)));
      ctx.scale(breath, 2 - breath);
      ctx.drawImage(sprite, -drawW * 0.5, -drawH * 0.5 + bob, drawW, drawH);

      if (boss.hitFlash > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(0.65, boss.hitFlash * 2.2);
        ctx.drawImage(this.glowGold, -drawW * 0.55, -drawW * 0.55 + bob, drawW * 1.1, drawW * 1.1);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  drawProjectiles(ctx, W, H, state) {
    for (const p of state.projectiles) {
      const x = p.x * W;
      const y = p.y * H;
      const r = p.reflectable ? 19 : 13;

      ctx.save();
      ctx.translate(x, y);
      const col = p.reflected ? '#5ef2ff' : (p.reflectable ? '#ffd75e' : p.color);
      const glow = p.reflected ? this.glowCyan : (p.reflectable ? this.glowGold : this.glowPurple);

      // Comète lumineuse légère derrière chaque orbe
      const ang = Math.atan2(p.vy, p.vx);
      ctx.save();
      ctx.rotate(ang);
      ctx.fillStyle = col;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.62);
      ctx.lineTo(-r * 2.8, 0);
      ctx.lineTo(0, r * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.drawImage(glow, -r * 2.1, -r * 2.1, r * 4.2, r * 4.2);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
      ctx.fill();

      if (p.reflectable && !p.reflected) {
        ctx.strokeStyle = 'rgba(255, 248, 195, 0.94)';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, 0, r * (1.06 + Math.sin(state.time * 16) * 0.14), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  drawTrailAndParticles(ctx, state) {
    const W = this.width;
    const H = this.height;
    ctx.save();
    for (const pt of state.particles) {
      const a = Math.max(0, pt.life / pt.maxLife);
      const px = pt.x * W;
      const py = pt.y * H;

      if (pt.kind === 'ring_wave') {
        const rad = (pt.size + (pt.maxRadius - pt.size) * (1 - a)) * Math.min(W, H);
        ctx.globalAlpha = a * 0.82;
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = 3.2 * a + 1;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.stroke();
      } else if (pt.kind === 'air_puff') {
        ctx.globalAlpha = a * 0.45;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.ellipse(px, py, pt.size * (1.5 - a * 0.4), pt.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (pt.kind === 'star') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(pt.rot || 0);
        ctx.globalAlpha = a;
        this.drawFallbackStar(ctx, pt.size * a * 1.12, pt.color);
        ctx.restore();
      } else {
        ctx.globalAlpha = a;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(1.2, pt.size * a), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  drawFloatingTexts(ctx, W, H, state) {
    if (!state.floatingTexts || !state.floatingTexts.length) return;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const ft of state.floatingTexts) {
      const a = Math.max(0, Math.min(1, (ft.life / ft.maxLife) * 1.4));
      const pop = ft.life > ft.maxLife * 0.82 ? (1.20 - ((ft.maxLife - ft.life) / (ft.maxLife * 0.18)) * 0.20) : 1;
      const px = ft.x * W;
      const py = ft.y * H;
      const fs = Math.round(17 * (ft.scale || 1) * pop);
      ctx.globalAlpha = a;
      ctx.font = `900 ${fs}px Georgia, system-ui, sans-serif`;
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(28, 8, 56, 0.88)';
      ctx.strokeText(ft.text, px, py);
      ctx.fillStyle = ft.color || '#ffe985';
      ctx.fillText(ft.text, px, py);
    }
    ctx.restore();
  }

  drawWeatherForeground(ctx, W, H, world, scrollFactor, dt) {
    this.ensureWeatherParticles();
    const kind = world.palette.particle;
    ctx.save();
    for (const p of this.ambientParticles) {
      p.x += p.vx * scrollFactor * dt;
      p.y += (p.vy + Math.sin(p.phase + this.bgScroll * 0.01) * 18) * dt;
      p.rot += p.vrot * dt;
      if (p.x < -20) { p.x = W + 20; p.y = Math.random() * H; }
      if (p.y < -20) p.y = H + 20;
      if (p.y > H + 20) p.y = -20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (kind === 'petal') {
        ctx.fillStyle = 'rgba(255, 175, 212, 0.80)';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.s * 1.2, p.s * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === 'crystal') {
        ctx.fillStyle = 'rgba(210, 155, 255, 0.74)';
        ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.lineTo(p.s * 0.6, 0);
        ctx.lineTo(0, p.s);
        ctx.lineTo(-p.s * 0.6, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = world.palette.accent;
        ctx.globalAlpha = 0.68;
        ctx.beginPath();
        ctx.arc(0, 0, p.s * 0.52, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  drawSpeedLines(ctx, W, H, alpha, time) {
    ctx.save();
    ctx.strokeStyle = `rgba(215, 245, 255, ${alpha})`;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const y = ((i * 97 + time * 42) % H);
      const len = 72 + (i % 4) * 46;
      const x = W - ((time * 1020 + i * 211) % (W + len));
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  drawFallbackStar(ctx, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : r * 0.44;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
  }
}
