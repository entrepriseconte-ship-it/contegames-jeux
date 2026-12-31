// Personnages Pixar 3D HD — L'Ombre du Butin (CONTE GAMES STUDIO)
// 6 personnages cinéma détourés (zéro liseré, zéro trait noir vectoriel) :
// cambrioleuse (face 3/4, dos 3/4, profil accroupie), garde de nuit + lanterne, inspecteur + lampe, chien berger.
// Animations fluides 60 FPS : foulée rythmée, balancement épaules/hanches, inclinaison en virage,
// respiration douce à l'arrêt, halo lumineux chaud sur lanterne/lampe, ombre portée douce au sol.

export const PROJ_K = 0.62; // 1 unité de hauteur = 0.62 tuile vers le haut de l'écran

// Conservé pour compatibilité avec les appels existants
export const PALETTES = {
  hero: {},
  guard_blue: {},
  guard_crimson: {},
  guard_winter: {},
  guard_naval: {},
  inspector: {},
  captain: {},
  hound: {}
};

const SPRITE_DEFS = {
  hero_front: {
    src: 'assets/pixar_hd/cutouts/hero_front.webp',
    ax: 0.50,
    ay: 0.94,
    naturalLeft: false,
    hScale: 1.15,
    bagU: 0.28,
    bagV: 0.50
  },
  hero_back: {
    src: 'assets/pixar_hd/cutouts/hero_back.webp',
    ax: 0.52,
    ay: 0.94,
    naturalLeft: true,
    hScale: 1.15,
    bagU: 0.30,
    bagV: 0.53
  },
  hero_crouch: {
    src: 'assets/pixar_hd/cutouts/hero_crouch.webp',
    ax: 0.48,
    ay: 0.93,
    naturalLeft: false,
    hScale: 0.90,
    bagU: 0.38,
    bagV: 0.52
  },
  guard_night: {
    src: 'assets/pixar_hd/cutouts/guard_night.webp',
    ax: 0.37,
    ay: 0.94,
    naturalLeft: false,
    hScale: 1.22,
    lanternU: 0.855,
    lanternV: 0.495
  },
  inspector: {
    src: 'assets/pixar_hd/cutouts/inspector.webp',
    ax: 0.42,
    ay: 0.95,
    naturalLeft: false,
    hScale: 1.20,
    lampU: 0.90,
    lampV: 0.515
  },
  dog: {
    src: 'assets/pixar_hd/cutouts/dog.webp',
    ax: 0.52,
    ay: 0.86,
    naturalLeft: false,
    hScale: 0.78
  }
};

// ---------------------------------------------------------------------------------------------------------------
// POSES DE MARCHE (loi d'Anthony du 01/12 : personne n'avance figé, les jambes et les bras doivent bouger).
// Aujourd'hui chaque personnage n'a qu'UNE image : il se balance et rebondit, mais ses jambes ne bougent pas.
// Dès que les vraies poses de marche peintes existent, il suffit de :
//   1) poser les fichiers à côté de l'image de base, même taille de toile et même cadrage, nommés
//      <nom>_m1.webp, <nom>_m2.webp, <nom>_m3.webp, <nom>_m4.webp   (ex. hero_front_m1.webp … hero_front_m4.webp)
//      ordre d'une foulée : m1 = appui pied gauche, m2 = passage, m3 = appui pied droit, m4 = passage ;
//   2) remplacer le 0 par 4 ci-dessous pour ce personnage (ou 6, 8… s'il y a plus de poses).
// Aucun autre changement de code n'est nécessaire : le jeu enchaîne les poses au rythme des pas.
export const WALK_POSES = {
  hero_front: 4,
  hero_back: 4,
  hero_crouch: 4,
  guard_night: 4,
  inspector: 4,
  dog: 4
};

const spriteCache = {};
let preloadPromise = null;

export function preloadCharacterSprites() {
  if (preloadPromise) return preloadPromise;
  if (typeof Image === 'undefined') {
    preloadPromise = Promise.resolve();
    return preloadPromise;
  }
  const promises = [];
  const load = (cacheKey, src) => {
    const img = new Image();
    img.decoding = 'async';
    spriteCache[cacheKey] = img;
    promises.push(new Promise((resolve) => {
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    }));
  };
  for (const [key, def] of Object.entries(SPRITE_DEFS)) {
    load(key, def.src);
    for (let i = 1; i <= (WALK_POSES[key] || 0); i++) load(`${key}_m${i}`, def.src.replace(/\.webp$/, `_m${i}.webp`));
  }
  preloadPromise = Promise.all(promises);
  return preloadPromise;
}

// Préchargement immédiat dès l'import du module
preloadCharacterSprites();

let shadowSprite = null;
function getShadowSprite() {
  if (shadowSprite) return shadowSprite;
  const S = 96;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(S / 2, S / 2, S * 0.06, S / 2, S / 2, S / 2);
  rg.addColorStop(0, 'rgba(5,3,10,0.66)');
  rg.addColorStop(0.52, 'rgba(5,3,10,0.34)');
  rg.addColorStop(1, 'rgba(5,3,10,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, S, S);
  shadowSprite = c;
  return c;
}

let warmHaloSprite = null;
function getWarmHaloSprite() {
  if (warmHaloSprite) return warmHaloSprite;
  const S = 128;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(S / 2, S / 2, 1, S / 2, S / 2, S / 2);
  rg.addColorStop(0, 'rgba(255,248,205,0.95)');
  rg.addColorStop(0.22, 'rgba(255,214,116,0.58)');
  rg.addColorStop(0.55, 'rgba(255,168,64,0.18)');
  rg.addColorStop(1, 'rgba(255,140,40,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, S, S);
  warmHaloSprite = c;
  return c;
}

export function drawSoftShadow(ctx, x, y, rx, ry, alpha = 1) {
  const s = getShadowSprite();
  const pa = ctx.globalAlpha;
  ctx.globalAlpha = pa * alpha;
  ctx.drawImage(s, x - rx, y - ry, rx * 2, ry * 2);
  ctx.globalAlpha = pa;
}

function getReadySprite(key) {
  const img = spriteCache[key];
  if (img && img.complete && img.naturalWidth > 0) return img;
  return null;
}

// Image à dessiner pour ce personnage : une pose de marche si elles existent et qu'il avance, sinon l'image de base.
function getWalkSprite(key, phase, move) {
  const n = WALK_POSES[key] || 0;
  if (n > 0 && move > 0.45) {
    const turn = ((phase / (Math.PI * 2)) % 1 + 1) % 1; // 0..1 sur une foulée complète (deux pas)
    const img = getReadySprite(`${key}_m${1 + Math.floor(turn * n) % n}`);
    if (img) return img;
  }
  return getReadySprite(key);
}

/**
 * Dessine un personnage humain Pixar 3D HD (héroïne, garde de nuit, capitaine ou inspecteur).
 * ctx est en unités « tuile », origine monde.
 * o: { x, y, angle, phase, move (0..1), crouch (0..1), kind, light:[r,g,b], time, action, scale, alpha, loot, facing, turn }
 */
export function drawHuman(ctx, o) {
  const m = o.move || 0;
  const cr = o.crouch || 0;
  const t = o.time || 0;
  const sc = o.scale || 1;
  const seed = o.seed || 0;
  const dx = Math.cos(o.angle);
  const dy = Math.sin(o.angle);
  const ph = o.phase || 0;
  const sn = Math.sin(ph);
  const cs = Math.cos(ph);
  const picking = o.action === 'pick';

  // Sélection automatique de la pose Pixar selon rôle & direction
  let spriteKey = 'guard_night';
  let sizeBoost = 1;
  if (o.kind === 'hero') {
    if (cr > 0.35) spriteKey = 'hero_crouch';
    else if (dy < -0.35 && !picking) spriteKey = 'hero_back';
    else spriteKey = 'hero_front';
  } else if (o.kind === 'inspector') {
    spriteKey = 'inspector';
  } else if (o.kind === 'captain') {
    spriteKey = 'guard_night';
    sizeBoost = 1.06;
  } else {
    spriteKey = 'guard_night';
  }

  const def = SPRITE_DEFS[spriteKey];
  const img = getWalkSprite(spriteKey, ph, picking ? 0 : m);
  if (!img) return;

  // Direction gauche/droite stable (évite le clignotement quand dx ≈ 0)
  const facingSign = o.facing !== undefined
    ? (o.facing < 0 ? -1 : 1)
    : (dx < -0.02 ? -1 : 1);
  const flipX = def.naturalLeft ? (facingSign > 0 ? -1 : 1) : (facingSign < 0 ? -1 : 1);

  // Dimensions monde en tuiles (proportions naturelles exactes du cutout, zéro étirement)
  const aspect = img.naturalWidth / img.naturalHeight;
  const h = def.hScale * sizeBoost * sc;
  const w = h * aspect;

  // Mouvement organique : foulée rythmée, balancement d'épaules/hanches, respiration douce, virage souple
  const strideFreq2 = Math.cos(ph * 2);
  const walkBob = Math.abs(sn) * (cr > 0.35 ? 0.045 : 0.068) * m;
  const idleBreath = Math.sin(t * 2.15 + seed);
  const breathY = idleBreath * 0.014 * (1 - m * 0.65);

  // Squash & stretch subtil façon animation 3D Pixar (léger tassement à chaque appui de botte)
  const scaleX = 1 - strideFreq2 * 0.026 * m - idleBreath * 0.008 * (1 - m);
  const scaleY = 1 + strideFreq2 * 0.030 * m + idleBreath * 0.013 * (1 - m);

  // Balancement gauche/droite en marchant + inclinaison souple dans les virages
  const turnLean = Math.max(-0.10, Math.min(0.10, (o.turn || 0) * 0.032)) * m;
  const walkSway = sn * (cr > 0.35 ? 0.035 : 0.052) * m;
  const idleSway = Math.sin(t * 1.25 + seed) * 0.011 * (1 - m);
  const pickRock = picking ? Math.sin(t * 9.5) * 0.035 : 0;
  const rot = walkSway + idleSway + turnLean + pickRock;

  // Léger cisaillement des épaules/manteau pour un élan naturel
  const shearX = sn * 0.028 * m + (cr > 0.35 ? facingSign * 0.03 * m : 0);
  const stepShiftX = sn * 0.018 * m * facingSign;

  ctx.save();
  ctx.translate(o.x + stepShiftX, o.y - walkBob - breathY);
  if (o.alpha !== undefined && o.alpha < 1) ctx.globalAlpha *= o.alpha;
  ctx.rotate(rot);
  ctx.transform(1, 0, shearX, 1, 0, 0);
  ctx.scale(flipX * scaleX, scaleY);

  const drawX = -w * def.ax;
  const drawY = -h * def.ay;

  ctx.drawImage(img, drawX, drawY, w, h);

  // Halo lumineux chaud réaliste autour de la lanterne du garde / lampe torche de l'inspecteur
  const halo = getWarmHaloSprite();
  if (def.lanternU !== undefined) {
    const lx = drawX + w * def.lanternU;
    const ly = drawY + h * def.lanternV;
    const fl = 0.88 + 0.12 * Math.sin(t * 14 + seed * 3.1) + 0.05 * Math.sin(t * 27 + seed);
    const hr = 0.44 * sc * (0.94 + 0.08 * fl);
    const prevOp = ctx.globalCompositeOperation;
    const prevA = ctx.globalAlpha;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = prevA * 0.72 * fl;
    ctx.drawImage(halo, lx - hr, ly - hr, hr * 2, hr * 2);
    // Cœur brillant dans le verre de la lanterne
    const crR = 0.13 * sc * fl;
    ctx.globalAlpha = prevA * 0.85;
    ctx.drawImage(halo, lx - crR, ly - crR, crR * 2, crR * 2);
    ctx.globalAlpha = prevA;
    ctx.globalCompositeOperation = prevOp;
  } else if (def.lampU !== undefined) {
    const lx = drawX + w * def.lampU;
    const ly = drawY + h * def.lampV;
    const fl = 0.94 + 0.06 * Math.sin(t * 11 + seed);
    const hr = 0.36 * sc * fl;
    const prevOp = ctx.globalCompositeOperation;
    const prevA = ctx.globalAlpha;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = prevA * 0.80 * fl;
    ctx.drawImage(halo, lx - hr, ly - hr, hr * 2, hr * 2);
    ctx.globalAlpha = prevA;
    ctx.globalCompositeOperation = prevOp;
  }

  // Éclat doré discret sur la sacoche quand l'héroïne transporte la relique volée
  if (o.kind === 'hero' && o.loot && def.bagU !== undefined) {
    const bx = drawX + w * def.bagU;
    const by = drawY + h * def.bagV;
    const pulse = 0.65 + 0.35 * Math.sin(t * 6.2);
    const gr = 0.24 * sc * pulse;
    const prevOp = ctx.globalCompositeOperation;
    const prevA = ctx.globalAlpha;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = prevA * 0.62 * pulse;
    ctx.drawImage(halo, bx - gr, by - gr, gr * 2, gr * 2);
    ctx.globalAlpha = prevA;
    ctx.globalCompositeOperation = prevOp;
  }

  // Étincelle de crochetage active devant l'héroïne
  if (picking) {
    const px = drawX + w * 0.78;
    const py = drawY + h * 0.46;
    const sp = 0.55 + 0.45 * Math.sin(t * 22);
    const pr = 0.18 * sc * sp;
    const prevOp = ctx.globalCompositeOperation;
    const prevA = ctx.globalAlpha;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = prevA * 0.75 * sp;
    ctx.drawImage(halo, px - pr, py - pr, pr * 2, pr * 2);
    ctx.globalAlpha = prevA;
    ctx.globalCompositeOperation = prevOp;
  }

  ctx.restore();
}

/**
 * Chien de garde berger allemand Pixar 3D HD :
 * trot énergique rebondissant, tangage organique, flairage/halètement à l'arrêt.
 */
export function drawHound(ctx, o) {
  const m = o.move || 0;
  const t = o.time || 0;
  const sc = o.scale || 1;
  const seed = o.seed || 0;
  const dx = Math.cos(o.angle);
  const ph = o.phase || 0;
  const sn = Math.sin(ph);
  const cs = Math.cos(ph);

  const def = SPRITE_DEFS.dog;
  const img = getWalkSprite('dog', ph, m);
  if (!img) return;

  const facingSign = o.facing !== undefined
    ? (o.facing < 0 ? -1 : 1)
    : (dx < -0.02 ? -1 : 1);
  const flipX = facingSign < 0 ? -1 : 1;

  const aspect = img.naturalWidth / img.naturalHeight;
  const h = def.hScale * sc;
  const w = h * aspect;

  // Trot dynamique à 4 pattes + halètement/flairage vivant à l'arrêt
  const trotBob = Math.abs(sn) * 0.072 * m;
  const idlePant = Math.sin(t * 3.4 + seed);
  const scaleX = 1 + cs * 0.042 * m + idlePant * 0.012 * (1 - m);
  const scaleY = 1 - cs * 0.032 * m - idlePant * 0.010 * (1 - m);
  const turnLean = Math.max(-0.08, Math.min(0.08, (o.turn || 0) * 0.025)) * m;
  const rot = sn * 0.062 * m + Math.sin(t * 2.3 + seed) * 0.016 * (1 - m) + turnLean;
  const shearX = cs * 0.032 * m;

  ctx.save();
  ctx.translate(o.x, o.y - trotBob);
  if (o.alpha !== undefined && o.alpha < 1) ctx.globalAlpha *= o.alpha;
  ctx.rotate(rot);
  ctx.transform(1, 0, shearX, 1, 0, 0);
  ctx.scale(flipX * scaleX, scaleY);

  const drawX = -w * def.ax;
  const drawY = -h * def.ay;

  ctx.drawImage(img, drawX, drawY, w, h);

  ctx.restore();
}
