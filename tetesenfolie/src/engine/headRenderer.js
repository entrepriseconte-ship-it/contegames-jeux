// ============================================================================
// TÊTES EN FOLIE ! — Moteur de Rendu PIXAR 3D 4K (20 Sprites PNG Détourés)
// ZÉRO rond vectoriel plat : 100 % vrais personnages Pixar 3D animés en 60 FPS !
// ============================================================================
import { PIXAR_SPRITES } from '../data/heads100.js';

const SPRITE_CACHE = new Map();
const SPRITE_MIP_CACHE = new Map();
let preloadPromise = null;

function getMipSprite(spriteKey, img, targetMaxDim = 256) {
  if (!img || !img.complete || img.naturalWidth === 0) return img;
  if (img.naturalHeight <= targetMaxDim + 32) return img;
  const mipKey = `${spriteKey}_${targetMaxDim}`;
  let mip = SPRITE_MIP_CACHE.get(mipKey);
  if (!mip) {
    const aspect = img.naturalWidth / img.naturalHeight;
    const h = targetMaxDim;
    const w = Math.max(1, Math.round(h * aspect));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const mctx = c.getContext('2d');
    mctx.imageSmoothingEnabled = true;
    mctx.imageSmoothingQuality = 'high';
    mctx.drawImage(img, 0, 0, w, h);
    mip = c;
    SPRITE_MIP_CACHE.set(mipKey, mip);
  }
  return mip;
}

export function getPixarSprite(spriteKey) {
  let img = SPRITE_CACHE.get(spriteKey);
  if (!img) {
    img = new Image();
    img.src = `assets/pixar_4k/${spriteKey}.webp`;
    SPRITE_CACHE.set(spriteKey, img);
  }
  return img;
}

export function getPixarSpriteMip(spriteKey, targetMaxDim = 128) {
  const img = getPixarSprite(spriteKey);
  return getMipSprite(spriteKey, img, targetMaxDim);
}

export function preloadPixarSprites() {
  if (preloadPromise) return preloadPromise;
  preloadPromise = Promise.all(
    PIXAR_SPRITES.map(
      (key) =>
        new Promise((resolve) => {
          const img = getPixarSprite(key);
          const warm = () => {
            // Pré-chauffe les mips 512 px et 128 px hors manche -> 0 micro-gel 60 FPS !
            try {
              getMipSprite(key, img, 512);
              getMipSprite(key, img, 128);
            } catch {}
            resolve(img);
          };
          if (img.complete && img.naturalWidth > 0) return warm();
          img.addEventListener('load', () => {
            if (typeof img.decode === 'function') img.decode().then(warm, warm);
            else warm();
          }, { once: true });
          img.addEventListener('error', () => resolve(img), { once: true });
        })
    )
  );
  return preloadPromise;
}

/**
 * Dessine une vraie tête Pixar 3D détourée à (x, y) avec rayon visuel r,
 * squash & stretch organique, rebonds vivants, effets d'impact / moquerie /
 * halo doré Maintenir / étincelles mèche Bombe / bouclier Boss 4 trous.
 */
export function drawCartoonHead(ctx, head, x, y, r, options = {}) {
  const {
    state = 'idle',
    lookX = 0,
    time = 0,
    squashX = 1,
    squashY = 1,
    upsideDown = false,
    roleOverride = null,
    holdProgress = 0
  } = options;

  const role = roleOverride || head.role;
  const spriteKey =
    role === 'trap'
      ? 'head_bombe'
      : role === 'hold'
      ? 'head_roi_or'
      : role === 'boss'
      ? head.spriteKey || 'head_boss_clown'
      : head.spriteKey || 'head_papy';

  const img = getPixarSprite(spriteKey);

  ctx.save();
  ctx.translate(x, y);
  if (upsideDown) ctx.rotate(Math.PI);

  // Micro-animations Pixar vivantes (respiration, penchement malicieux vers le doigt, moquerie qui secoue !)
  let rot = lookX * 0.11 + Math.sin(time * 5.2 + head.id) * 0.045;
  let extraSqX = 1 + Math.sin(time * 6.4 + head.id) * 0.025;
  let extraSqY = 1 - Math.sin(time * 6.4 + head.id) * 0.025;
  let bobY = Math.sin(time * 7.5 + head.id) * r * 0.035;

  if (state === 'mock') {
    rot = Math.sin(time * 24) * 0.22;
    extraSqX = 1.08 + Math.sin(time * 28) * 0.08;
    extraSqY = 1.08 - Math.sin(time * 28) * 0.06;
    bobY = -Math.abs(Math.sin(time * 18)) * r * 0.14;
  } else if (state === 'hit') {
    rot = Math.sin(time * 36) * 0.28;
    extraSqX = 1.24;
    extraSqY = 0.72;
  } else if (state === 'holding') {
    const vib = Math.sin(time * 42) * 0.04 * (0.4 + holdProgress);
    rot = vib;
    extraSqX = 1.06 + holdProgress * 0.10;
    extraSqY = 0.94 - holdProgress * 0.06;
  }

  ctx.translate(0, bobY);
  ctx.rotate(rot);
  ctx.scale(squashX * extraSqX, squashY * extraSqY);

  // 1) Ressort doré 3D animé sous le Roi d'Or ("MAINTENIR 1s")
  if (role === 'hold') {
    const comp = 1 - holdProgress * 0.45;
    ctx.strokeStyle = '#ffd54f';
    ctx.lineWidth = Math.max(4, r * 0.12);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, r * 0.72);
    for (let i = 1; i <= 4; i++) {
      ctx.lineTo((i % 2 === 0 ? -1 : 1) * r * 0.34, r * 0.78 + i * r * 0.14 * comp);
    }
    ctx.stroke();
  }

  // 2) Aura légère 60 FPS selon le rôle (lisibilité réflexe instantanée !)
  if (role === 'trap') {
    const pulse = 0.55 + 0.35 * Math.sin(time * 15);
    ctx.fillStyle = `rgba(255, 36, 56, ${(0.34 * pulse).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.28, 0, Math.PI * 2);
    ctx.fill();
  } else if (role === 'hold') {
    const pulse = 0.6 + 0.35 * Math.sin(time * 11);
    ctx.fillStyle = `rgba(255, 224, 72, ${(0.40 * pulse).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.34, 0, Math.PI * 2);
    ctx.fill();
  } else if (role === 'teleporter') {
    ctx.fillStyle = 'rgba(175, 92, 255, 0.32)';
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.24, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3) Ombre de contact douce dans le trou
  ctx.fillStyle = 'rgba(12, 4, 2, 0.46)';
  ctx.beginPath();
  ctx.ellipse(0, r * 0.92, r * 0.78, r * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  // 4) Rendu du VRAI SPRITE PIXAR 3D détouré 2048 px (mip-caché 512 px pour 60 FPS réels ultra-nets HiDPI !)
  if (img && img.complete && img.naturalWidth > 0) {
    const targetH = r * 2.28;
    const aspect = img.naturalWidth / img.naturalHeight;
    const drawH = targetH;
    const drawW = targetH * aspect;
    const srcImg = targetH <= 260 ? getMipSprite(spriteKey, img, 512) : img;
    ctx.drawImage(srcImg, -drawW / 2, -drawH * 0.54, drawW, drawH);
  }

  // 5) Étincelles vivantes 60 FPS sur la mèche de head_bombe.webp !
  if (role === 'trap') {
    const sx = r * 0.42;
    const sy = -r * 0.88;
    const sp = r * (0.22 + Math.sin(time * 34) * 0.08);
    ctx.fillStyle = 'rgba(255, 190, 40, 0.55)';
    ctx.beginPath();
    ctx.arc(sx, sy, sp * 1.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff9c4';
    ctx.beginPath();
    ctx.arc(sx, sy, sp * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  // 6) Étoiles tournoyantes Pixar à l'impact !
  if (state === 'hit') {
    for (let i = 0; i < 4; i++) {
      const a = time * 10 + (i * Math.PI) / 2;
      const sx = Math.cos(a) * r * 0.85;
      const sy = -r * 0.78 + Math.sin(a) * r * 0.24;
      drawStar(ctx, sx, sy, r * 0.18, '#ffe64d');
    }
  }

  // 7) Bouclier énergétique sur le Boss 4 trous en phase protégée !
  if (state === 'shield') {
    ctx.fillStyle = 'rgba(60, 215, 255, 0.26)';
    ctx.beginPath();
    ctx.arc(0, -r * 0.06, r * 1.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = Math.max(4, r * 0.09);
    ctx.strokeStyle = '#9cf4ff';
    ctx.stroke();
  }

  ctx.restore();
}

function drawStar(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.strokeStyle = '#5c2206';
  ctx.lineWidth = Math.max(1.5, size * 0.18);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rad = i % 2 === 0 ? size : size * 0.45;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Dessine un portrait médaillon Pixar 4K (512×512) pour l'Album des 100 Têtes
 * en utilisant les VRAIS sprites Pixar 3D + 10 variantes de cadres précieux sculptés !
 */
export function drawHeadPortraitCard(ctx, head, size = 512) {
  ctx.clearRect(0, 0, size, size);
  const cx = size / 2;
  const cy = size / 2;

  const palettes = {
    gold:     ['#ffd970', '#8c3b10', '#fff3b0', '#b86812'],
    crimson:  ['#ff6b81', '#6e0d25', '#ffe082', '#9e1934'],
    rose:     ['#ff99c8', '#781d4f', '#fff0b8', '#b83b72'],
    amethyst: ['#c77dff', '#3c096c', '#ffe680', '#7b2cbf'],
    sapphire: ['#48cae4', '#0d3b66', '#e0fbff', '#1b6ca8'],
    ruby:     ['#ff4769', '#590822', '#ffe066', '#a81234'],
    amber:    ['#ffb703', '#7f3808', '#fff3b0', '#c4630c'],
    emerald:  ['#52b788', '#14452f', '#e9ffdb', '#2d6a4f'],
    copper:   ['#e09f6d', '#5c2c12', '#ffe4b5', '#9c5221'],
    obsidian: ['#495057', '#14141c', '#ff4d6d', '#8f0a28'],
    royal:    ['#ffe666', '#a85300', '#ffffff', '#e69900'],
    boss:     ['#ff2e63', '#2e0520', '#ffe64d', '#d00038']
  };
  const [bgTop, bgBot, rimHi, rimLo] = palettes[head.frameVariant] || palettes.gold;

  // Fond lumineux circulaire avec rayons doux
  const bg = ctx.createRadialGradient(cx, cy * 0.72, size * 0.05, cx, cy, size * 0.46);
  bg.addColorStop(0, bgTop);
  bg.addColorStop(1, bgBot);
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.455, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.445, 0, Math.PI * 2);
  ctx.clip();

  // Rayons forains cinéma dans le médaillon
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(255, 250, 220, 0.14)';
  for (let i = 0; i < 12; i++) {
    ctx.rotate((Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-size * 0.065, -size * 0.55);
    ctx.lineTo(size * 0.065, -size * 0.55);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Vrai portrait Pixar 3D haute définition centré dans le médaillon !
  const img = getPixarSprite(head.spriteKey);
  if (img && img.complete && img.naturalWidth > 0) {
    const targetH = size * 0.78;
    const aspect = img.naturalWidth / img.naturalHeight;
    const drawH = targetH;
    const drawW = targetH * aspect;
    ctx.drawImage(img, cx - drawW / 2, cy - drawH * 0.47, drawW, drawH);
  }

  // Reflet verre bombé subtil en haut du médaillon
  const gloss = ctx.createLinearGradient(0, size * 0.04, 0, size * 0.36);
  gloss.addColorStop(0, 'rgba(255,255,255,0.34)');
  gloss.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gloss;
  ctx.beginPath();
  ctx.ellipse(cx, size * 0.18, size * 0.34, size * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Anneau extérieur sculpté en laiton/or précieux biseauté
  const rg = ctx.createLinearGradient(0, 0, size, size);
  rg.addColorStop(0, rimHi);
  rg.addColorStop(0.3, '#ffd24d');
  rg.addColorStop(0.55, rimLo);
  rg.addColorStop(0.85, '#ffe580');
  rg.addColorStop(1, '#5e2b04');
  ctx.lineWidth = size * 0.062;
  ctx.strokeStyle = rg;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.458, 0, Math.PI * 2);
  ctx.stroke();

  // Rivets/étoiles décoratifs en haut/bas selon rareté
  if (head.rarity === 'epic' || head.rarity === 'legendary' || head.rarity === 'boss') {
    drawStar(ctx, cx, size * 0.065, size * 0.048, '#fff275');
    drawStar(ctx, cx, size * 0.935, size * 0.036, '#fff275');
  }

  // Liseré gravé intérieur
  ctx.lineWidth = size * 0.012;
  ctx.strokeStyle = 'rgba(42, 14, 4, 0.62)';
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.425, 0, Math.PI * 2);
  ctx.stroke();
}
