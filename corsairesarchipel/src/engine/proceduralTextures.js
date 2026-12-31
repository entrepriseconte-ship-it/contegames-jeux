// Les Corsaires de l'Archipel — Banque PBR Procédurale 1024×1024 (Albedo + Sobel Normal + Roughness + AO)
// CONTE GAMES STUDIO — Zéro plastique, textures réalistes 2026 pour navires, équipage, îles et forteresses
import * as THREE from '../vendor/three.module.js';

const PBR_SIZE = 512;

function makeCanvas(w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  drawFn(ctx, w, h);
  return c;
}

function hash01(i, salt = 1.0) {
  const s = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Construit un ensemble PBR complet à partir d'un canvas Albedo 1024×1024 et d'un canvas Hauteur 1024×1024 :
 * - map (sRGB CanvasTexture)
 * - normalMap (Sobel 3×3 tangent-space DataTexture)
 * - roughnessMap (linéaire DataTexture dérivée des creux/saillies)
 * - aoMap (occlusion ambiante locale dérivée du champ de hauteur, channel=0)
 */
function buildPBRMaterialMaps({
  size = PBR_SIZE,
  width = null,
  height: heightPx = null,
  auxSize = 256,
  repeatX = 1,
  repeatY = 1,
  wrap = THREE.RepeatWrapping,
  anisotropy = 8,
  normalStrength = 2.4,
  roughBase = 0.62,
  roughRange = 0.26,
  aoStrength = 0.50,
  drawAlbedo,
  drawHeight,
}) {
  const cw = width || size;
  const ch = heightPx || size;
  const albedoCanvas = makeCanvas(cw, ch, drawAlbedo);
  const hSize = Math.min(Math.max(cw, ch), auxSize);
  const heightCanvas = drawHeight
    ? makeCanvas(hSize, hSize, (ctx) => {
        ctx.save();
        ctx.scale(hSize / cw, hSize / ch);
        drawHeight(ctx, cw, ch);
        ctx.restore();
      })
    : makeCanvas(hSize, hSize, (ctx, w, h) => {
        ctx.drawImage(albedoCanvas, 0, 0, w, h);
      });

  const hCtx = heightCanvas.getContext('2d', { willReadFrequently: true });
  const hData = hCtx.getImageData(0, 0, hSize, hSize).data;

  // Extraire le champ de hauteur normalisé 0..1 (Float32Array pour un Sobel ultra rapide)
  const total = hSize * hSize;
  const height = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    const p = i * 4;
    height[i] = (hData[p] * 0.299 + hData[p + 1] * 0.587 + hData[p + 2] * 0.114) / 255.0;
  }

  const normPixels = new Uint8Array(total * 4);
  const roughPixels = new Uint8Array(total * 4);
  const aoPixels = new Uint8Array(total * 4);
  const mask = hSize - 1;
  const isPowerOf2 = (hSize & mask) === 0;
  const idxAt = isPowerOf2
    ? (x, y) => ((y & mask) * hSize) + (x & mask)
    : (x, y) => (((y + hSize) % hSize) * hSize) + ((x + hSize) % hSize);

  for (let y = 0; y < hSize; y++) {
    const ym1 = isPowerOf2 ? (y - 1) & mask : (y - 1 + hSize) % hSize;
    const yp1 = isPowerOf2 ? (y + 1) & mask : (y + 1) % hSize;
    const rowM1 = ym1 * hSize;
    const row0 = y * hSize;
    const rowP1 = yp1 * hSize;

    for (let x = 0; x < hSize; x++) {
      const xm1 = isPowerOf2 ? (x - 1) & mask : (x - 1 + hSize) % hSize;
      const xp1 = isPowerOf2 ? (x + 1) & mask : (x + 1) % hSize;

      const tl = height[rowM1 + xm1];
      const tc = height[rowM1 + x];
      const tr = height[rowM1 + xp1];
      const ml = height[row0 + xm1];
      const mc = height[row0 + x];
      const mr = height[row0 + xp1];
      const bl = height[rowP1 + xm1];
      const bc = height[rowP1 + x];
      const br = height[rowP1 + xp1];

      // Filtre de Sobel 3×3
      const dX = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
      const dY = (bl + 2.0 * bc + br) - (tl + 2.0 * tc + tr);

      let nx = -dX * normalStrength;
      let ny = dY * normalStrength; // Y inversé pour espace tangent WebGL avec flipY=true
      let nz = 1.0;
      const invLen = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const o = (row0 + x) * 4;
      normPixels[o] = Math.max(0, Math.min(255, Math.round((nx * 0.5 + 0.5) * 255)));
      normPixels[o + 1] = Math.max(0, Math.min(255, Math.round((ny * 0.5 + 0.5) * 255)));
      normPixels[o + 2] = Math.max(0, Math.min(255, Math.round((nz * 0.5 + 0.5) * 255)));
      normPixels[o + 3] = 255;

      // Roughness : plus rugueux dans les creux (joints/fissures), plus satiné sur les saillies
      const rVal = Math.max(0.08, Math.min(0.98, roughBase + (0.55 - mc) * roughRange));
      const rByte = Math.round(rVal * 255);
      roughPixels[o] = rByte;
      roughPixels[o + 1] = rByte;
      roughPixels[o + 2] = rByte;
      roughPixels[o + 3] = 255;

      // AO locale : compare la hauteur centrale à un anneau de voisinage (rayon 2 px)
      const avgNeigh = (
        height[idxAt(x - 2, y)] + height[idxAt(x + 2, y)] +
        height[idxAt(x, y - 2)] + height[idxAt(x, y + 2)] +
        tl + tr + bl + br
      ) * 0.125;
      const crevice = Math.max(0.0, avgNeigh - mc);
      const aoVal = Math.max(0.28, Math.min(1.0, 1.0 - (crevice * 3.4 + (1.0 - mc) * 0.35) * aoStrength));
      const aoByte = Math.round(aoVal * 255);
      aoPixels[o] = aoByte;
      aoPixels[o + 1] = aoByte;
      aoPixels[o + 2] = aoByte;
      aoPixels[o + 3] = 255;
    }
  }

  const configureTex = (tex, isSRGB, aniso = 1) => {
    tex.wrapS = wrap;
    tex.wrapT = wrap;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = aniso;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  const map = configureTex(new THREE.CanvasTexture(albedoCanvas), true, Math.min(16, anisotropy));

  const normalMap = new THREE.DataTexture(normPixels, hSize, hSize, THREE.RGBAFormat);
  normalMap.flipY = true;
  configureTex(normalMap, false, 1);

  const roughnessMap = new THREE.DataTexture(roughPixels, hSize, hSize, THREE.RGBAFormat);
  roughnessMap.flipY = true;
  configureTex(roughnessMap, false, 1);

  const aoMap = new THREE.DataTexture(aoPixels, hSize, hSize, THREE.RGBAFormat);
  aoMap.flipY = true;
  aoMap.channel = 0; // Utilise le canal UV principal (Three.js r152+ / r187)
  configureTex(aoMap, false, 1);

  return { map, normalMap, roughnessMap, aoMap };
}

// ============================================================================
// FONCTIONS DE DESSIN HD 1024×1024 (VOILES, EMBLÈMES, PAVILLON)
// ============================================================================

function drawSailCanvasBase(ctx, w, h, palette = 'cream') {
  const isRed = palette === 'red';
  // Toile lin/chanvre chaude et lumineuse sans aucun banding concentrique (fidèle à ref_4 & ref_2!)
  const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
  if (isRed) {
    baseGrad.addColorStop(0.0, '#bd2620');
    baseGrad.addColorStop(0.55, '#a81e1a');
    baseGrad.addColorStop(1.0, '#7c1412');
  } else {
    baseGrad.addColorStop(0.0, '#faf4e6');
    baseGrad.addColorStop(0.55, '#f2e8d3');
    baseGrad.addColorStop(1.0, '#e3d5b8');
  }
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // 14 lés verticaux finement cousus (coutures délicates réalistes — ZÉRO barre noire épaisse!)
  const strips = 14;
  const sw = w / strips;
  for (let i = 0; i < strips; i++) {
    const x = i * sw;
    const tone = (i % 2 === 0 ? 1 : -1);
    ctx.fillStyle = isRed
      ? (tone > 0 ? 'rgba(255, 160, 125, 0.055)' : 'rgba(34, 4, 4, 0.08)')
      : (tone > 0 ? 'rgba(255, 252, 244, 0.14)' : 'rgba(138, 108, 72, 0.065)');
    ctx.fillRect(x, 0, sw, h);

    // Fin relief de couture rabattue (ombre douce + arête éclairée)
    ctx.strokeStyle = isRed ? 'rgba(42, 6, 6, 0.28)' : 'rgba(104, 78, 48, 0.22)';
    ctx.lineWidth = Math.max(1.4, w * 0.0018);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();

    ctx.strokeStyle = isRed ? 'rgba(255, 195, 165, 0.10)' : 'rgba(255, 252, 245, 0.28)';
    ctx.lineWidth = Math.max(1.0, w * 0.0012);
    ctx.beginPath();
    ctx.moveTo(x + 2, 0);
    ctx.lineTo(x + 2, h);
    ctx.stroke();
  }

  // Fine trame tissée lin/chanvre haute fréquence (douce et naturelle)
  const stepY = Math.max(3, Math.round(h / 240));
  const stepX = Math.max(4, Math.round(w / 200));
  ctx.strokeStyle = isRed ? 'rgba(255, 210, 190, 0.035)' : 'rgba(126, 98, 66, 0.042)';
  ctx.lineWidth = 1.0;
  for (let y = 0; y < h; y += stepY) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let x = 0; x < w; x += stepX) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Plis de vent doux & patine marine délicate (légères nuances ensoleillées)
  for (let i = 0; i < 360; i++) {
    const px = hash01(i, 1.3) * w;
    const py = hash01(i, 2.7) * h;
    const pr = (0.014 + hash01(i, 4.1) * 0.048) * w;
    ctx.fillStyle = i % 2 === 0
      ? (isRed ? 'rgba(42, 8, 8, 0.04)' : 'rgba(130, 98, 62, 0.032)')
      : (isRed ? 'rgba(255, 175, 145, 0.035)' : 'rgba(255, 252, 244, 0.05)');
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bandes de ris fines & délicates garcettes de chanvre (propres et subtiles, 0 gros points noirs!)
  for (const ry of [h * 0.26, h * 0.74]) {
    const bandH = Math.max(8, h * 0.015);
    ctx.fillStyle = isRed ? 'rgba(54, 10, 10, 0.16)' : 'rgba(138, 108, 72, 0.11)';
    ctx.fillRect(0, ry - bandH * 0.5, w, bandH);
    ctx.strokeStyle = isRed ? 'rgba(38, 6, 6, 0.24)' : 'rgba(104, 78, 48, 0.22)';
    ctx.lineWidth = Math.max(1.2, w * 0.0014);
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(0, ry - bandH * 0.5);
    ctx.lineTo(w, ry - bandH * 0.5);
    ctx.moveTo(0, ry + bandH * 0.5);
    ctx.lineTo(w, ry + bandH * 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let gx = sw * 0.5; gx < w; gx += sw) {
      ctx.fillStyle = isRed ? 'rgba(42, 10, 8, 0.42)' : 'rgba(92, 68, 42, 0.36)';
      ctx.beginPath();
      ctx.arc(gx, ry, Math.max(2.0, w * 0.0028), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isRed ? 'rgba(220, 185, 150, 0.48)' : 'rgba(116, 90, 58, 0.44)';
      ctx.lineWidth = Math.max(1.4, w * 0.0018);
      ctx.beginPath();
      ctx.moveTo(gx, ry);
      ctx.quadraticCurveTo(gx + w * 0.006, ry + h * 0.016, gx + w * 0.001, ry + h * 0.032);
      ctx.stroke();
    }
  }

  // Douce bordure de ralingue périphérique (sans halo radial qui crée des anneaux!)
  const hemW = Math.max(6, w * 0.010);
  ctx.strokeStyle = isRed ? 'rgba(46, 12, 10, 0.42)' : 'rgba(118, 92, 58, 0.38)';
  ctx.lineWidth = hemW;
  ctx.strokeRect(hemW * 0.5, hemW * 0.5, w - hemW, h - hemW);
}

function drawSailJibCanvas(ctx, w, h) {
  // Toile de foc & voile d'étai lumineuse à coutures obliques fines (0 quadrillage vert, 100 % lin tendu!)
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0.0, '#fbf5e8');
  bg.addColorStop(0.55, '#f2e8d2');
  bg.addColorStop(1.0, '#dfd0b4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const strips = 12;
  const sw = w / strips;
  for (let i = 0; i < strips; i++) {
    const x = i * sw;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,253,246,0.12)' : 'rgba(138,108,72,0.05)';
    ctx.fillRect(x, 0, sw, h);
    ctx.strokeStyle = 'rgba(112, 86, 54, 0.18)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(126, 98, 66, 0.036)';
  ctx.lineWidth = 1.0;
  for (let y = 0; y < h; y += 5) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(134,102,64,0.028)' : 'rgba(255,252,244,0.045)';
    ctx.beginPath();
    ctx.arc(hash01(i, 2.3) * w, hash01(i, 5.1) * h, 14 + hash01(i, 7.7) * 38, 0, Math.PI * 2);
    ctx.fill();
  }
  // Fin ourlet chanvre en bordure
  ctx.strokeStyle = 'rgba(116, 90, 56, 0.36)';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, w - 8, h - 8);
}

function drawSailHeightMap(ctx, w, h) {
  ctx.fillStyle = '#868686';
  ctx.fillRect(0, 0, w, h);
  const strips = 14;
  const sw = w / strips;
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1.2;
  for (let y = 0; y < h; y += 5) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.10)';
  for (let x = 0; x < w; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let i = 0; i < strips; i++) {
    const x = i * sw;
    ctx.fillStyle = '#5c5c5c';
    ctx.fillRect(x - 1.5, 0, 3, h);
    ctx.fillStyle = '#a8a8a8';
    ctx.fillRect(x + 1.5, 0, 3.5, h);
  }
  for (const ry of [h * 0.26, h * 0.74]) {
    ctx.fillStyle = '#9e9e9e';
    ctx.fillRect(0, ry - 6, w, 12);
  }
}

function drawPlayerCorsairEmblem(ctx, w, h) {
  // Emblème original Conte Games Studio : Ancre sculptée + 2 sabres croisés + couronne cordage doré
  const cx = w * 0.5;
  const cy = h * 0.5;
  const sc = w / 512;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sc, sc);

  ctx.strokeStyle = 'rgba(142, 96, 26, 0.76)';
  ctx.lineWidth = 11;
  ctx.setLineDash([14, 6]);
  ctx.beginPath();
  ctx.arc(0, 0, 126, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = 'rgba(18, 38, 62, 0.68)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 112, 0, Math.PI * 2);
  ctx.stroke();

  // Deux sabres courbes croisés
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.scale(dir, 1);
    ctx.rotate(-0.68);
    ctx.fillStyle = 'rgba(20, 42, 68, 0.86)';
    ctx.beginPath();
    ctx.moveTo(-7, 56);
    ctx.quadraticCurveTo(-15, -18, 8, -114);
    ctx.quadraticCurveTo(15, -40, 8, 56);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(218, 168, 62, 0.80)';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.fillStyle = 'rgba(184, 130, 32, 0.92)';
    ctx.fillRect(-22, 52, 44, 10);
    ctx.fillRect(-6, 62, 12, 34);
    ctx.beginPath();
    ctx.arc(0, 98, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Ancre centrale
  ctx.fillStyle = 'rgba(16, 36, 62, 0.92)';
  ctx.strokeStyle = 'rgba(220, 170, 62, 0.88)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -80, 18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillRect(-8, -62, 16, 126);
  ctx.strokeRect(-8, -62, 16, 126);
  ctx.fillRect(-46, -46, 92, 14);
  ctx.strokeRect(-46, -46, 92, 14);

  ctx.lineWidth = 15;
  ctx.strokeStyle = 'rgba(16, 36, 62, 0.94)';
  ctx.beginPath();
  ctx.arc(0, 20, 64, 0.16 * Math.PI, 0.84 * Math.PI);
  ctx.stroke();
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = 'rgba(220, 170, 62, 0.86)';
  ctx.beginPath();
  ctx.arc(0, 20, 64, 0.16 * Math.PI, 0.84 * Math.PI);
  ctx.stroke();

  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 56, 50);
    ctx.lineTo(dir * 75, 22);
    ctx.lineTo(dir * 44, 34);
    ctx.closePath();
    ctx.fillStyle = 'rgba(16, 36, 62, 0.94)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(220, 170, 62, 0.88)';
    ctx.stroke();
  }

  // Rose des vents dorée
  ctx.fillStyle = 'rgba(228, 176, 56, 0.96)';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? 19 : 7.5;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawEnemyCorsairEmblem(ctx, w, h) {
  // Emblème rival rouge/crème (fidèle à ref_2 : 2 sabres courbes blancs croisés + losange corsaire!)
  const cx = w * 0.5;
  const cy = h * 0.5;
  const sc = w / 512;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sc, sc);
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.scale(dir, 1);
    ctx.rotate(-0.74);
    ctx.fillStyle = 'rgba(246, 236, 214, 0.92)';
    ctx.beginPath();
    ctx.moveTo(-9, 68);
    ctx.quadraticCurveTo(-18, -22, 11, -124);
    ctx.quadraticCurveTo(20, -34, 11, 68);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-28, 62, 56, 11);
    ctx.fillRect(-7, 73, 14, 34);
    ctx.beginPath();
    ctx.arc(0, 110, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(248, 240, 222, 0.95)';
  ctx.beginPath();
  ctx.moveTo(0, -40);
  ctx.lineTo(30, 0);
  ctx.lineTo(0, 40);
  ctx.lineTo(-30, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(130, 20, 18, 0.85)';
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPirateFlagAlbedo(ctx, w, h) {
  // Pavillon corsaire noir vieilli tissé 1024×640 avec bord battant déchiré/effiloché en alpha cutout (fidèle à ref_2!)
  ctx.clearRect(0, 0, w, h);

  // Masque de découpe du drapeau : côté mât (x=0) bien droit, côté battant (x=w) légèrement déchiré/effiloché au vent!
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(w * 0.88, 18);
  // Bord droit battant effiloché organique (entaille triangulaire + lambeaux crédibles!)
  const notches = [
    [0.98, 0.08], [0.92, 0.16], [0.99, 0.25], [0.90, 0.36],
    [0.97, 0.48], [0.87, 0.56], [0.98, 0.67], [0.91, 0.78],
    [0.97, 0.89], [0.89, 0.96],
  ];
  for (const [nx, ny] of notches) ctx.lineTo(w * nx, h * ny);
  ctx.lineTo(0, h - 12);
  ctx.closePath();
  ctx.clip();

  // Toile noire marine vieillie avec trame & plis de vent
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#12151b');
  bg.addColorStop(0.5, '#191d24');
  bg.addColorStop(1, '#101318');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  for (let y = 0; y < h; y += 5) {
    ctx.fillStyle = y % 10 === 0 ? 'rgba(255,255,255,0.028)' : 'rgba(0,0,0,0.11)';
    ctx.fillRect(0, y, w, 2);
  }
  for (let x = 0; x < w; x += 64) {
    const g = ctx.createLinearGradient(x, 0, x + 64, 0);
    g.addColorStop(0, 'rgba(0,0,0,0.22)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.045)');
    g.addColorStop(1, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 64, h);
  }
  // Usure sel marin sur le tissu
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(210,200,180,0.025)' : 'rgba(0,0,0,0.08)';
    ctx.beginPath();
    ctx.arc(hash01(i, 3.1) * w, hash01(i, 6.2) * h, 8 + (i % 26), 0, Math.PI * 2);
    ctx.fill();
  }

  // Ourlet cousu discret côté mât et bordures haut/bas
  ctx.strokeStyle = 'rgba(218, 206, 182, 0.18)';
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 7]);
  ctx.strokeRect(20, 26, w * 0.85, h - 52);
  ctx.setLineDash([]);

  const cx = w * 0.45;
  const cy = h * 0.50;
  const sc = h / 460;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sc, sc);

  // 1. Deux sabres d'abordage courbes réalistes croisés (lame ombrée + reflet + garde en coquille!)
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.scale(dir, 1);
    ctx.rotate(-0.88);
    // Lame courbée affûtée
    const bladeGrad = ctx.createLinearGradient(-14, -80, 16, 40);
    bladeGrad.addColorStop(0, '#f4eedc');
    bladeGrad.addColorStop(0.55, '#dcd1b8');
    bladeGrad.addColorStop(1, '#afa288');
    ctx.fillStyle = bladeGrad;
    ctx.beginPath();
    ctx.moveTo(-7, 74);
    ctx.quadraticCurveTo(-18, -32, 12, -168);
    ctx.quadraticCurveTo(22, -46, 10, 74);
    ctx.closePath();
    ctx.fill();
    // Rainure centrale de lame
    ctx.strokeStyle = 'rgba(30, 32, 38, 0.42)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(1, 56);
    ctx.quadraticCurveTo(-5, -30, 10, -130);
    ctx.stroke();
    // Garde en coquille corsaire + poignée striée + pommeau
    ctx.fillStyle = '#d4c4a2';
    ctx.beginPath();
    ctx.moveTo(-34, 72);
    ctx.quadraticCurveTo(0, 58, 34, 72);
    ctx.quadraticCurveTo(0, 88, -34, 72);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c8b690';
    ctx.fillRect(-7, 78, 14, 40);
    ctx.strokeStyle = 'rgba(20,22,28,0.65)';
    ctx.lineWidth = 2.2;
    for (let gy = 86; gy <= 110; gy += 8) {
      ctx.beginPath();
      ctx.moveTo(-7, gy);
      ctx.lineTo(7, gy);
      ctx.stroke();
    }
    ctx.fillStyle = '#dfd2b4';
    ctx.beginPath();
    ctx.arc(0, 122, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 2. Crâne corsaire anatomique gravé & ombré (pommettes, tempes creusées, mâchoire carrée — 0 smiley enfantin!)
  const skullGrad = ctx.createRadialGradient(-10, -54, 12, 0, -16, 98);
  skullGrad.addColorStop(0.0, '#fbf5e4');
  skullGrad.addColorStop(0.62, '#e2d7be');
  skullGrad.addColorStop(1.0, '#a89c82');
  ctx.fillStyle = skullGrad;
  ctx.beginPath();
  // Voûte crânienne haute + tempes légèrement pincées + pommettes saillantes + mâchoire anguleuse
  ctx.moveTo(0, -108);
  ctx.bezierCurveTo(48, -108, 66, -74, 62, -34);
  ctx.bezierCurveTo(60, -16, 68, -2, 56, 14);
  ctx.bezierCurveTo(46, 26, 38, 28, 35, 44);
  ctx.lineTo(30, 68);
  ctx.quadraticCurveTo(0, 78, -30, 68);
  ctx.lineTo(-35, 44);
  ctx.bezierCurveTo(-38, 28, -46, 26, -56, 14);
  ctx.bezierCurveTo(-68, -2, -60, -16, -62, -34);
  ctx.bezierCurveTo(-66, -74, -48, -108, 0, -108);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(18, 20, 26, 0.72)';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Ombre des pommettes & arcade sourcilière menaçante
  ctx.strokeStyle = 'rgba(60, 52, 40, 0.45)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-46, -42);
  ctx.quadraticCurveTo(-22, -52, -4, -36);
  ctx.moveTo(46, -42);
  ctx.quadraticCurveTo(22, -52, 4, -36);
  ctx.stroke();

  // Fissure crânienne gravée réaliste
  ctx.strokeStyle = 'rgba(26, 26, 32, 0.55)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(22, -96);
  ctx.lineTo(14, -76);
  ctx.lineTo(24, -64);
  ctx.stroke();

  // Orbites anguleuses profondes (expression corsaire farouche façon ref_2!)
  ctx.fillStyle = '#12151b';
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 10, -30);
    ctx.quadraticCurveTo(dir * 26, -40, dir * 42, -26);
    ctx.quadraticCurveTo(dir * 44, -6, dir * 24, -4);
    ctx.quadraticCurveTo(dir * 9, -6, dir * 10, -30);
    ctx.closePath();
    ctx.fill();
  }

  // Cavité nasale inversée bifide anatomique
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(-10, 14);
  ctx.quadraticCurveTo(-4, 18, 0, 10);
  ctx.quadraticCurveTo(4, 18, 10, 14);
  ctx.closePath();
  ctx.fill();

  // Mâchoire & dents ciselées
  ctx.fillRect(-26, 38, 52, 4.5);
  for (let tx = -20; tx <= 20; tx += 8) {
    ctx.fillRect(tx - 1.6, 36, 3.2, 28);
  }
  ctx.restore();
  ctx.restore();
}

// ============================================================================
// CLASSE BANQUE DE TEXTURES PBR 1024×1024
// ============================================================================

class ProceduralTextureBank {
  constructor() {
    this._ready = false;
    this.textures = {};
    this.pbr = {};
  }

  ensure() {
    if (this._ready) return this.textures;
    this._ready = true;

    // 1. BOIS DE PONT CALFATÉ VIEILLI & CLOUTÉ 1024×1024 PBR HD
    this.pbr.woodDeck = buildPBRMaterialMaps({
      size: 1024,
      auxSize: 512,
      repeatX: 2,
      repeatY: 3,
      anisotropy: 8,
      normalStrength: 2.9,
      roughBase: 0.58,
      roughRange: 0.28,
      aoStrength: 0.60,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#8b5a2f';
        ctx.fillRect(0, 0, w, h);
        const planks = 12;
        const pw = w / planks;
        for (let i = 0; i < planks; i++) {
          const shade = ((i * 37) % 30) - 14;
          const r = Math.min(225, Math.max(92, 154 + shade));
          const g = Math.min(172, Math.max(58, 102 + Math.round(shade * 0.72)));
          const b = Math.min(110, Math.max(30, 56 + Math.round(shade * 0.45)));
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
          ctx.fillRect(i * pw + 3, 0, pw - 6, h);

          // Patine sel & soleil longitudinale
          const grad = ctx.createLinearGradient(i * pw, 0, i * pw, h);
          grad.addColorStop(0, 'rgba(255, 224, 175, 0.11)');
          grad.addColorStop(0.45, 'rgba(42, 22, 8, 0.11)');
          grad.addColorStop(1, 'rgba(255, 220, 165, 0.09)');
          ctx.fillStyle = grad;
          ctx.fillRect(i * pw + 3, 0, pw - 6, h);

          // Veinage organique fin
          ctx.strokeStyle = 'rgba(54, 26, 8, 0.28)';
          ctx.lineWidth = 2.0;
          for (let gIdx = 0; gIdx < 12; gIdx++) {
            const gx = i * pw + 6 + (gIdx * (pw - 12)) / 11;
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.bezierCurveTo(
              gx + Math.sin(i + gIdx) * 8, h * 0.33,
              gx - Math.cos(i * 2 + gIdx) * 8, h * 0.66,
              gx, h
            );
            ctx.stroke();
          }

          // Nœuds de bois naturels
          if (i % 3 === 1) {
            const kx = i * pw + pw * 0.52;
            const ky = ((i * 277) % (h - 140)) + 70;
            ctx.strokeStyle = 'rgba(44, 18, 6, 0.42)';
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.ellipse(kx, ky, 8, 22, 0.08, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Joint noir de calfatage entre planches
          ctx.fillStyle = 'rgba(20, 10, 4, 0.88)';
          ctx.fillRect(i * pw, 0, 5.2, h);

          // Joints transversaux en quinconce + chevilles/clous de pont
          for (const offset of [0, 512]) {
            const jy = ((i * 193 + offset) % (h - 48)) + 24;
            ctx.fillStyle = 'rgba(20, 10, 4, 0.88)';
            ctx.fillRect(i * pw, jy, pw, 5.0);
            for (const dy of [-14, 18]) {
              for (const dx of [pw * 0.28, pw * 0.72]) {
                ctx.fillStyle = 'rgba(28, 15, 6, 0.88)';
                ctx.beginPath();
                ctx.arc(i * pw + dx, jy + dy, 4.2, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = 'rgba(220, 174, 98, 0.44)';
                ctx.beginPath();
                ctx.arc(i * pw + dx - 1.2, jy + dy - 1.2, 1.8, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#b4b4b4';
        ctx.fillRect(0, 0, w, h);
        const planks = 12;
        const pw = w / planks;
        for (let i = 0; i < planks; i++) {
          const base = 178 + ((i * 23) % 24);
          ctx.fillStyle = `rgb(${base},${base},${base})`;
          ctx.fillRect(i * pw + 4, 0, pw - 8, h);
          // Veinage subtil en relief
          ctx.strokeStyle = 'rgba(80,80,80,0.22)';
          ctx.lineWidth = 2.0;
          for (let gIdx = 0; gIdx < 12; gIdx++) {
            const gx = i * pw + 6 + (gIdx * (pw - 12)) / 11;
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.bezierCurveTo(gx + Math.sin(i + gIdx) * 8, h * 0.33, gx - Math.cos(i * 2 + gIdx) * 8, h * 0.66, gx, h);
            ctx.stroke();
          }
          // Joints profonds de calfatage
          ctx.fillStyle = '#181818';
          ctx.fillRect(i * pw, 0, 5.5, h);
          for (const offset of [0, 512]) {
            const jy = ((i * 193 + offset) % (h - 48)) + 24;
            ctx.fillStyle = '#181818';
            ctx.fillRect(i * pw, jy, pw, 5.2);
            for (const dy of [-14, 18]) {
              for (const dx of [pw * 0.28, pw * 0.72]) {
                ctx.fillStyle = '#505050';
                ctx.beginPath();
                ctx.arc(i * pw + dx, jy + dy, 4.5, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        }
      },
    });
    this.textures.woodDeck = this.pbr.woodDeck.map;

    // 2. BORDÉ COQUE VRAIES LONGUES PLANCHES HORIZONTALES DE CHÊNE SCULPTÉ & CALFATÉ 2048×1024 PBR HD (fidèle à ref_4!)
    this.pbr.woodHull = buildPBRMaterialMaps({
      width: 2048,
      height: 1024,
      auxSize: 512,
      repeatX: 1,
      repeatY: 1,
      anisotropy: 12,
      normalStrength: 3.1,
      roughBase: 0.50,
      roughRange: 0.30,
      aoStrength: 0.62,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#c8b49a';
        ctx.fillRect(0, 0, w, h);
        const rows = 14;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          const y = r * rh;
          const tone = ((r * 43) % 34) - 17;
          const R = Math.min(238, Math.max(148, 202 + tone));
          const G = Math.min(218, Math.max(130, 180 + Math.round(tone * 0.86)));
          const B = Math.min(194, Math.max(108, 152 + Math.round(tone * 0.72)));
          ctx.fillStyle = `rgb(${R},${G},${B})`;
          ctx.fillRect(0, y + 3, w, rh - 5);

          // Profil bombé subtil par bordé (haut éclairé, bas ombré pour vrai relief 3D)
          const vGrad = ctx.createLinearGradient(0, y, 0, y + rh);
          vGrad.addColorStop(0.0, 'rgba(255, 245, 224, 0.22)');
          vGrad.addColorStop(0.22, 'rgba(255, 245, 224, 0.04)');
          vGrad.addColorStop(0.76, 'rgba(28, 14, 6, 0.06)');
          vGrad.addColorStop(1.0, 'rgba(18, 8, 3, 0.28)');
          ctx.fillStyle = vGrad;
          ctx.fillRect(0, y + 3, w, rh - 5);

          // Patine longitudinale sel marin & vernis chêne
          const grad = ctx.createLinearGradient(0, y, w, y);
          grad.addColorStop(0.0, 'rgba(34, 18, 8, 0.16)');
          grad.addColorStop(0.28, 'rgba(255, 244, 224, 0.11)');
          grad.addColorStop(0.62, 'rgba(28, 14, 6, 0.14)');
          grad.addColorStop(1.0, 'rgba(255, 242, 220, 0.09)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, y + 3, w, rh - 5);

          // Fibres longues et droites du chêne (haute définition 2048 px, 0 ondulation artificielle!)
          ctx.strokeStyle = 'rgba(34, 18, 8, 0.20)';
          ctx.lineWidth = 1.4;
          for (let fIdx = 0; fIdx < 12; fIdx++) {
            const fy = y + 5 + (fIdx * (rh - 10)) / 11;
            ctx.beginPath();
            ctx.moveTo(0, fy);
            ctx.bezierCurveTo(
              w * 0.33, fy + Math.sin(r * 1.9 + fIdx * 0.8) * 1.6,
              w * 0.67, fy - Math.cos(r * 2.3 + fIdx * 0.9) * 1.6,
              w, fy
            );
            ctx.stroke();
          }

          // Nœuds de chêne naturels discrets
          if (r % 3 === 0) {
            const kx = ((r * 617 + 290) % (w - 260)) + 130;
            const ky = y + rh * 0.52;
            ctx.strokeStyle = 'rgba(32, 16, 6, 0.36)';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.ellipse(kx, ky, 34, 6.5, 0.03, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Joint horizontal profond de calfatage au brai noir
          ctx.fillStyle = 'rgba(14, 7, 3, 0.82)';
          ctx.fillRect(0, y, w, 4.2);
          ctx.fillStyle = 'rgba(255, 246, 226, 0.22)';
          ctx.fillRect(0, y + 4.2, w, 2.0);

          // Joints d'about très espacés + gournables (chevilles bois/fer)
          for (const seg of [0, 1]) {
            const jx = ((r * 589 + seg * 1024 + 180) % (w - 140)) + 70;
            ctx.fillStyle = 'rgba(16, 8, 4, 0.52)';
            ctx.fillRect(jx, y + 2, 3.2, rh - 2);
            for (const dx of [-18, 20]) {
              ctx.fillStyle = 'rgba(20, 12, 6, 0.62)';
              ctx.beginPath();
              ctx.arc(jx + dx, y + rh * 0.32, 3.4, 0, Math.PI * 2);
              ctx.arc(jx + dx, y + rh * 0.70, 3.4, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = 'rgba(245, 224, 188, 0.25)';
              ctx.beginPath();
              ctx.arc(jx + dx - 1.0, y + rh * 0.32 - 1.0, 1.3, 0, Math.PI * 2);
              ctx.arc(jx + dx - 1.0, y + rh * 0.70 - 1.0, 1.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        // Légère ligne de flottaison patinée sel marin en partie basse
        const saltGrad = ctx.createLinearGradient(0, h * 0.78, 0, h);
        saltGrad.addColorStop(0.0, 'rgba(20, 28, 24, 0.0)');
        saltGrad.addColorStop(0.6, 'rgba(28, 36, 30, 0.16)');
        saltGrad.addColorStop(1.0, 'rgba(12, 16, 14, 0.32)');
        ctx.fillStyle = saltGrad;
        ctx.fillRect(0, h * 0.78, w, h * 0.22);
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#b4b4b4';
        ctx.fillRect(0, 0, w, h);
        const rows = 14;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          const y = r * rh;
          const v = 166 + ((r * 19) % 28);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.fillRect(0, y + 4, w, rh - 4);
          ctx.strokeStyle = 'rgba(66,66,66,0.18)';
          ctx.lineWidth = 1.4;
          for (let fIdx = 0; fIdx < 12; fIdx++) {
            const fy = y + 5 + (fIdx * (rh - 10)) / 11;
            ctx.beginPath();
            ctx.moveTo(0, fy);
            ctx.bezierCurveTo(w * 0.33, fy + Math.sin(r * 1.9 + fIdx * 0.8) * 1.6, w * 0.67, fy - Math.cos(r * 2.3 + fIdx * 0.9) * 1.6, w, fy);
            ctx.stroke();
          }
          ctx.fillStyle = '#141414';
          ctx.fillRect(0, y, w, 4.4);
          for (const seg of [0, 1]) {
            const jx = ((r * 589 + seg * 1024 + 180) % (w - 140)) + 70;
            ctx.fillStyle = '#202020';
            ctx.fillRect(jx, y, 3.2, rh);
          }
        }
      },
    });
    this.textures.woodHull = this.pbr.woodHull.map;

    // 2B. BANDE DE SABORDS PEINTE XVIIIe AVEC MOULURES DORÉES HAUT/BAS 2048×512 PBR HD (fidèle à ref_4!)
    this.pbr.hullStripe = buildPBRMaterialMaps({
      width: 2048,
      height: 512,
      auxSize: 512,
      repeatX: 1,
      repeatY: 1,
      wrap: THREE.RepeatWrapping,
      anisotropy: 12,
      normalStrength: 3.0,
      roughBase: 0.44,
      roughRange: 0.24,
      aoStrength: 0.54,
      drawAlbedo: (ctx, w, h) => {
        // Fond blanc-ivoire neutre (teinté par mat.color du skin coque : bleu royal, cramoisi, émeraude, obsidienne!)
        ctx.fillStyle = '#e8e4dc';
        ctx.fillRect(0, 0, w, h);
        const rows = 5;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          const y = r * rh;
          const tone = ((r * 29) % 20) - 10;
          const v = 224 + tone;
          ctx.fillStyle = `rgb(${v},${v - 2},${v - 6})`;
          ctx.fillRect(0, y + 3, w, rh - 5);
          // Fin veinage horizontal peint
          ctx.strokeStyle = 'rgba(42, 34, 24, 0.14)';
          ctx.lineWidth = 1.6;
          for (let f = 0; f < 6; f++) {
            const fy = y + 10 + (f * (rh - 20)) / 5;
            ctx.beginPath();
            ctx.moveTo(0, fy);
            ctx.bezierCurveTo(w * 0.35, fy + Math.sin(r + f) * 4, w * 0.70, fy - Math.cos(r + f) * 4, w, fy);
            ctx.stroke();
          }
          ctx.fillStyle = 'rgba(20, 16, 12, 0.52)';
          ctx.fillRect(0, y, w, 3.6);
        }
        // Double liston / moulure sculptée haute et basse (filet clair crème/or façon USS Constitution ref_4!)
        const drawMoulding = (my, mh) => {
          const g = ctx.createLinearGradient(0, my, 0, my + mh);
          g.addColorStop(0.0, 'rgba(30, 22, 12, 0.75)');
          g.addColorStop(0.22, 'rgba(255, 248, 226, 0.92)');
          g.addColorStop(0.55, 'rgba(244, 226, 178, 0.85)');
          g.addColorStop(0.85, 'rgba(72, 54, 28, 0.65)');
          g.addColorStop(1.0, 'rgba(18, 12, 6, 0.82)');
          ctx.fillStyle = g;
          ctx.fillRect(0, my, w, mh);
        };
        drawMoulding(0, 34);
        drawMoulding(h - 34, 34);
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#9a9a9a';
        ctx.fillRect(0, 0, w, h);
        const rows = 5;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          ctx.fillStyle = '#1c1c1c';
          ctx.fillRect(0, r * rh, w, 4);
        }
        // Relief saillant sur les 2 listons haut & bas
        ctx.fillStyle = '#f0f0f0';
        ctx.fillRect(0, 5, w, 24);
        ctx.fillRect(0, h - 29, w, 24);
        ctx.fillStyle = '#181818';
        ctx.fillRect(0, 30, w, 6);
        ctx.fillRect(0, h - 36, w, 6);
      },
    });
    this.textures.hullStripe = this.pbr.hullStripe.map;

    // 3a. TOILE DE VOILE LIN/CHANVRE 1024×1024 PBR HD (voiles carrées)
    this.pbr.sailCloth = buildPBRMaterialMaps({
      size: 1024,
      auxSize: 512,
      wrap: THREE.ClampToEdgeWrapping,
      anisotropy: 8,
      normalStrength: 1.75,
      roughBase: 0.76,
      roughRange: 0.14,
      aoStrength: 0.28,
      drawAlbedo: (ctx, w, h) => drawSailCanvasBase(ctx, w, h, 'cream'),
      drawHeight: drawSailHeightMap,
    });
    this.textures.sailCloth = this.pbr.sailCloth.map;

    // 3a-bis. TOILE DE FOC / VOILE D'ÉTAI 1024×1024 PBR HD (ZÉRO quadrillage, lin tendu chaud!)
    const sailJibMap = new THREE.CanvasTexture(makeCanvas(1024, 1024, drawSailJibCanvas));
    sailJibMap.wrapS = THREE.ClampToEdgeWrapping;
    sailJibMap.wrapT = THREE.ClampToEdgeWrapping;
    sailJibMap.anisotropy = 8;
    sailJibMap.colorSpace = THREE.SRGBColorSpace;
    this.pbr.sailJib = {
      map: sailJibMap,
      normalMap: this.pbr.sailCloth.normalMap,
      roughnessMap: this.pbr.sailCloth.roughnessMap,
      aoMap: this.pbr.sailCloth.aoMap,
    };
    this.textures.sailJib = sailJibMap;

    // 3b. GRAND-VOILE JOUEUR 1024×1024 PBR HD (partage normal/roughness/AO de sailCloth pour zéro gaspillage RAM!)
    const sailPlayerMap = new THREE.CanvasTexture(makeCanvas(1024, 1024, (ctx, w, h) => {
      drawSailCanvasBase(ctx, w, h, 'cream');
      drawPlayerCorsairEmblem(ctx, w, h);
    }));
    sailPlayerMap.anisotropy = 8;
    sailPlayerMap.colorSpace = THREE.SRGBColorSpace;
    this.pbr.sailMainPlayer = {
      map: sailPlayerMap,
      normalMap: this.pbr.sailCloth.normalMap,
      roughnessMap: this.pbr.sailCloth.roughnessMap,
      aoMap: this.pbr.sailCloth.aoMap,
    };
    this.textures.sailMainPlayer = sailPlayerMap;

    // 3c. VOILE ROUGE ENNEMIE 1024×1024 PBR HD (ref_2!)
    const sailEnemyRedMap = new THREE.CanvasTexture(makeCanvas(1024, 1024, (ctx, w, h) => {
      drawSailCanvasBase(ctx, w, h, 'red');
    }));
    sailEnemyRedMap.anisotropy = 8;
    sailEnemyRedMap.colorSpace = THREE.SRGBColorSpace;
    this.pbr.sailEnemyRed = {
      map: sailEnemyRedMap,
      normalMap: this.pbr.sailCloth.normalMap,
      roughnessMap: this.pbr.sailCloth.roughnessMap,
      aoMap: this.pbr.sailCloth.aoMap,
    };
    this.textures.sailEnemyRed = sailEnemyRedMap;

    // 3d. GRAND-VOILE ROUGE ENNEMIE À SABRES CROISÉS BLANCS 1024×1024 PBR HD (ref_2!)
    const sailEnemyMainMap = new THREE.CanvasTexture(makeCanvas(1024, 1024, (ctx, w, h) => {
      drawSailCanvasBase(ctx, w, h, 'red');
      drawEnemyCorsairEmblem(ctx, w, h);
    }));
    sailEnemyMainMap.anisotropy = 8;
    sailEnemyMainMap.colorSpace = THREE.SRGBColorSpace;
    this.pbr.sailMainEnemy = {
      map: sailEnemyMainMap,
      normalMap: this.pbr.sailCloth.normalMap,
      roughnessMap: this.pbr.sailCloth.roughnessMap,
      aoMap: this.pbr.sailCloth.aoMap,
    };
    this.textures.sailMainEnemy = sailEnemyMainMap;

    // 4. DRAPEAU PIRATE NOIR HAUTE RÉSOLUTION 1024×640 PBR (ratio 1.6:1 exact -> 0 écrasement, ref_2 haut gauche!)
    // glTF encode v=0 en haut et v=1 en bas -> flipY=false obligatoire pour garder le crâne & les sabres À L'ENDROIT sur tous les drapeaux !
    const flagMap = new THREE.CanvasTexture(makeCanvas(1024, 640, drawPirateFlagAlbedo));
    flagMap.flipY = false;
    flagMap.anisotropy = 8;
    flagMap.colorSpace = THREE.SRGBColorSpace;
    this.pbr.flagPirate = {
      map: flagMap,
      normalMap: this.pbr.sailCloth.normalMap,
      roughnessMap: this.pbr.sailCloth.roughnessMap,
      aoMap: this.pbr.sailCloth.aoMap,
    };
    this.textures.flagPirate = flagMap;

    // 4b. GALERIE DE POUPE GEORGIENNE XVIIIe HD 1024×512 (`SternWindow`, fidèle à ref_4 USS Constitution : 6 baies à meneaux + pilastres dorés + verre ambré chaud!)
    const sternWinCanvas = makeCanvas(1024, 512, (ctx, w, h) => {
      // Boiserie de poupe acajou sombre sculpté
      ctx.fillStyle = '#1b1410';
      ctx.fillRect(0, 0, w, h);

      // Frise sculptée dorée haute et basse (corniche de galerie arrière)
      const drawTrim = (y, th) => {
        const g = ctx.createLinearGradient(0, y, 0, y + th);
        g.addColorStop(0.0, '#5a3a10');
        g.addColorStop(0.35, '#f2cc6c');
        g.addColorStop(0.65, '#c6922c');
        g.addColorStop(1.0, '#4a2e0c');
        ctx.fillStyle = g;
        ctx.fillRect(0, y, w, th);
      };
      drawTrim(0, 28);
      drawTrim(h - 32, 32);

      // 6 baies vitrées géorgiennes à petits bois sombres & lueur de cabine à la bougie
      const bays = 6;
      const padX = 28;
      const gapX = 18;
      const bayW = (w - padX * 2 - gapX * (bays - 1)) / bays;
      const topY = 44;
      const botY = h - 48;
      const bayH = botY - topY;

      for (let i = 0; i < bays; i++) {
        const bx = padX + i * (bayW + gapX);

        // Pilastre sculpté avec filet or entre les baies
        if (i > 0) {
          const px = bx - gapX;
          ctx.fillStyle = '#281b12';
          ctx.fillRect(px + 2, topY - 6, gapX - 4, bayH + 12);
          ctx.fillStyle = '#d4a23c';
          ctx.fillRect(px + gapX * 0.5 - 2, topY + 6, 4, bayH - 12);
          // Chapiteau doré en haut & base dorée
          ctx.fillRect(px + 1, topY - 4, gapX - 2, 10);
          ctx.fillRect(px + 1, botY - 6, gapX - 2, 10);
        }

        // Encadrement bois biseauté & filet d'or autour de la baie
        ctx.fillStyle = '#120d09';
        ctx.fillRect(bx - 4, topY - 4, bayW + 8, bayH + 8);
        ctx.strokeStyle = '#c89836';
        ctx.lineWidth = 3;
        ctx.strokeRect(bx - 2, topY - 2, bayW + 4, bayH + 4);

        // Vitre : haut profond nuit/ciel bleu-nuit, cœur chaud bougie dorée dans la cabine du capitaine
        const vg = ctx.createLinearGradient(bx, topY, bx, botY);
        vg.addColorStop(0.0, '#102032');
        vg.addColorStop(0.32, '#2a2a2c');
        vg.addColorStop(0.68, '#8a4c18');
        vg.addColorStop(1.0, '#44200a');
        ctx.fillStyle = vg;
        ctx.fillRect(bx, topY, bayW, bayH);

        // Lueur douce de lanterne intérieure (pas un triangle fluo, vrai dégradé chaleureux!)
        const lg = ctx.createRadialGradient(
          bx + bayW * 0.5, topY + bayH * 0.64, 6,
          bx + bayW * 0.5, topY + bayH * 0.62, bayH * 0.56
        );
        const warmBoost = (i === 2 || i === 3) ? 1.0 : 0.78;
        lg.addColorStop(0.0, `rgba(255, 224, 146, ${(0.88 * warmBoost).toFixed(2)})`);
        lg.addColorStop(0.42, `rgba(232, 138, 42, ${(0.62 * warmBoost).toFixed(2)})`);
        lg.addColorStop(0.80, `rgba(128, 52, 14, ${(0.24 * warmBoost).toFixed(2)})`);
        lg.addColorStop(1.0, 'rgba(18, 28, 42, 0.0)');
        ctx.fillStyle = lg;
        ctx.fillRect(bx, topY, bayW, bayH);

        // Reflet diagonal de verre soufflé marin (bleu ciel clair)
        ctx.save();
        ctx.beginPath();
        ctx.rect(bx, topY, bayW, bayH);
        ctx.clip();
        const rf = ctx.createLinearGradient(bx, topY, bx + bayW, botY);
        rf.addColorStop(0.16, 'rgba(215, 240, 255, 0.0)');
        rf.addColorStop(0.26, 'rgba(215, 240, 255, 0.34)');
        rf.addColorStop(0.35, 'rgba(215, 240, 255, 0.0)');
        ctx.fillStyle = rf;
        ctx.fillRect(bx, topY, bayW, bayH);
        ctx.restore();

        // Petits bois / meneaux géorgiens fins (2 colonnes × 3 rangées = 6 carreaux par baie!)
        ctx.strokeStyle = '#1a120b';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(bx + bayW * 0.5, topY);
        ctx.lineTo(bx + bayW * 0.5, botY);
        ctx.moveTo(bx, topY + bayH * 0.33);
        ctx.lineTo(bx + bayW, topY + bayH * 0.33);
        ctx.moveTo(bx, topY + bayH * 0.67);
        ctx.lineTo(bx + bayW, topY + bayH * 0.67);
        ctx.stroke();

        // Fin reflet doré sur les petits bois
        ctx.strokeStyle = 'rgba(210, 162, 68, 0.38)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(bx + bayW * 0.5 + 3, topY);
        ctx.lineTo(bx + bayW * 0.5 + 3, botY);
        ctx.stroke();
      }
    });
    const sternWinTex = new THREE.CanvasTexture(sternWinCanvas);
    sternWinTex.colorSpace = THREE.SRGBColorSpace;
    sternWinTex.anisotropy = 8;

    const sternWinEmissive = new THREE.CanvasTexture(makeCanvas(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
      const bays = 6;
      const padX = 14;
      const gapX = 9;
      const bayW = (w - padX * 2 - gapX * (bays - 1)) / bays;
      const topY = 22;
      const botY = h - 24;
      const bayH = botY - topY;
      for (let i = 0; i < bays; i++) {
        const bx = padX + i * (bayW + gapX);
        const warmBoost = (i === 2 || i === 3) ? 1.0 : 0.72;
        const g = ctx.createRadialGradient(
          bx + bayW * 0.5, topY + bayH * 0.64, 3,
          bx + bayW * 0.5, topY + bayH * 0.62, bayH * 0.56
        );
        g.addColorStop(0.0, `rgba(255, 214, 128, ${warmBoost.toFixed(2)})`);
        g.addColorStop(0.45, `rgba(220, 118, 28, ${(0.72 * warmBoost).toFixed(2)})`);
        g.addColorStop(0.88, `rgba(88, 30, 6, ${(0.35 * warmBoost).toFixed(2)})`);
        g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
        ctx.fillStyle = g;
        ctx.fillRect(bx, topY, bayW, bayH);
        // Masquer les petits bois en noir pur (aucune émission sur le bois!)
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(bx + bayW * 0.5, topY); ctx.lineTo(bx + bayW * 0.5, botY);
        ctx.moveTo(bx, topY + bayH * 0.33); ctx.lineTo(bx + bayW, topY + bayH * 0.33);
        ctx.moveTo(bx, topY + bayH * 0.67); ctx.lineTo(bx + bayW, topY + bayH * 0.67);
        ctx.stroke();
      }
    }));
    sternWinEmissive.colorSpace = THREE.SRGBColorSpace;
    this.pbr.sternWindow = { map: sternWinTex, emissiveMap: sternWinEmissive };

    // 4b-bis. VERRE DE LANTERNE ROYALE EN LAITON (`LanternGlow` : flamme blanche-or au cœur + ambre chaud + reflets verre — 0 jaune plat!)
    const lanternGlassMap = new THREE.CanvasTexture(makeCanvas(256, 256, (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#5a2408');
      bg.addColorStop(0.28, '#cc6814');
      bg.addColorStop(0.55, '#ffd478');
      bg.addColorStop(0.82, '#c85a10');
      bg.addColorStop(1.0, '#461a06');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      // Cœur de flamme chaude verticale + reflet spéculaire de verre courbé
      for (const fx of [w * 0.25, w * 0.75]) {
        const fg = ctx.createRadialGradient(fx, h * 0.52, 4, fx, h * 0.52, w * 0.28);
        fg.addColorStop(0.0, 'rgba(255, 252, 232, 0.98)');
        fg.addColorStop(0.35, 'rgba(255, 204, 96, 0.80)');
        fg.addColorStop(0.75, 'rgba(218, 92, 16, 0.25)');
        fg.addColorStop(1.0, 'rgba(80, 24, 4, 0.0)');
        ctx.fillStyle = fg;
        ctx.fillRect(0, 0, w, h);
      }
      // Reflet blanc brillant de verre bombé
      ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.fillRect(w * 0.10, h * 0.12, w * 0.05, h * 0.72);
      ctx.fillRect(w * 0.60, h * 0.12, w * 0.05, h * 0.72);
      // Fins joints horizontaux de verre serti
      ctx.strokeStyle = 'rgba(42, 22, 8, 0.65)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.06); ctx.lineTo(w, h * 0.06);
      ctx.moveTo(0, h * 0.94); ctx.lineTo(w, h * 0.94);
      ctx.stroke();
    }));
    lanternGlassMap.wrapS = THREE.RepeatWrapping;
    lanternGlassMap.wrapT = THREE.ClampToEdgeWrapping;
    lanternGlassMap.colorSpace = THREE.SRGBColorSpace;
    this.pbr.lanternGlass = { map: lanternGlassMap };

    // 4c. COULÉE DE LAVE BASALTIQUE INCANDESCENTE V5 (`LavaFlow` : magma orange-jaune vif très lisible + croûte noire fissurée!)
    const lavaAlbedo = new THREE.CanvasTexture(makeCanvas(512, 512, (ctx, w, h) => {
      // Fond magma incandescent rouge-orange vif (très visible même à distance!)
      const mg = ctx.createLinearGradient(0, 0, w, 0);
      mg.addColorStop(0.0, '#4a1204');
      mg.addColorStop(0.18, '#d43606');
      mg.addColorStop(0.50, '#ff8e18');
      mg.addColorStop(0.82, '#d43606');
      mg.addColorStop(1.0, '#4a1204');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, w, h);
      // Plaques de croûte basaltique sombre flottant sur les bords du torrent de lave
      for (let i = 0; i < 240; i++) {
        const edgeBias = (i % 3 === 0) ? 0.5 : (i % 2 === 0 ? 0.12 : 0.88);
        const x = (edgeBias + (hash01(i, 2.1) - 0.5) * 0.42) * w;
        const y = hash01(i, 5.7) * h;
        const r = 8 + (i % 24);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(32, 14, 10, 0.48)' : 'rgba(18, 10, 10, 0.72)';
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * 0.55, hash01(i, 8.3) * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      // Veines de lave blanche-jaune brûlante au cœur de la coulée
      for (let v = 0; v < 16; v++) {
        let vx = (0.24 + hash01(v, 3.1) * 0.52) * w;
        ctx.strokeStyle = v % 2 === 0 ? 'rgba(255, 224, 92, 0.94)' : 'rgba(255, 132, 22, 0.90)';
        ctx.lineWidth = 6 + (v % 9);
        ctx.beginPath();
        ctx.moveTo(vx, 0);
        for (let y = 0; y <= h; y += 32) {
          vx += Math.sin(y * 0.025 + v * 1.9) * 16;
          ctx.lineTo(vx, y);
        }
        ctx.stroke();
      }
    }));
    lavaAlbedo.wrapS = THREE.RepeatWrapping;
    lavaAlbedo.wrapT = THREE.RepeatWrapping;
    lavaAlbedo.colorSpace = THREE.SRGBColorSpace;

    const lavaEmissive = new THREE.CanvasTexture(makeCanvas(512, 512, (ctx, w, h) => {
      const mg = ctx.createLinearGradient(0, 0, w, 0);
      mg.addColorStop(0.0, '#2a0600');
      mg.addColorStop(0.22, '#cf2a02');
      mg.addColorStop(0.50, '#ff8a14');
      mg.addColorStop(0.78, '#cf2a02');
      mg.addColorStop(1.0, '#2a0600');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, w, h);
      for (let v = 0; v < 16; v++) {
        let vx = (0.24 + hash01(v, 3.1) * 0.52) * w;
        ctx.strokeStyle = '#ff961e';
        ctx.lineWidth = 9 + (v % 8);
        ctx.beginPath();
        ctx.moveTo(vx, 0);
        for (let y = 0; y <= h; y += 32) {
          vx += Math.sin(y * 0.025 + v * 1.9) * 16;
          ctx.lineTo(vx, y);
        }
        ctx.stroke();
        vx = (0.24 + hash01(v, 3.1) * 0.52) * w;
        ctx.strokeStyle = '#fff0a4';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(vx, 0);
        for (let y = 0; y <= h; y += 32) {
          vx += Math.sin(y * 0.025 + v * 1.9) * 16;
          ctx.lineTo(vx, y);
        }
        ctx.stroke();
      }
    }));
    lavaEmissive.wrapS = THREE.RepeatWrapping;
    lavaEmissive.wrapT = THREE.RepeatWrapping;
    lavaEmissive.colorSpace = THREE.SRGBColorSpace;
    this.pbr.lavaFlow = { map: lavaAlbedo, emissiveMap: lavaEmissive };

    // 5. ROCHE FALAISE STRATIFIÉE TROPICALE 1024×1024 PBR V6 (blocs fracturés, strates obliques, fissures & mousse — normalStrength 4.2!)
    this.pbr.rock = buildPBRMaterialMaps({
      size: PBR_SIZE,
      repeatX: 2,
      repeatY: 2,
      normalStrength: 4.2,
      roughBase: 0.86,
      roughRange: 0.18,
      aoStrength: 0.72,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#8b816f';
        ctx.fillRect(0, 0, w, h);
        // Strates géologiques obliques naturelles (variations chaudes calcaire / granit / gris-brun)
        for (let s = 0; s < 28; s++) {
          const sy = (s / 28) * h;
          const sh = 24 + (s % 4) * 14;
          const tone = ((s * 37) % 44) - 22;
          ctx.fillStyle = `rgba(${132 + tone}, ${122 + Math.round(tone * 0.9)}, ${102 + Math.round(tone * 0.8)}, 0.46)`;
          ctx.beginPath();
          ctx.moveTo(0, sy);
          for (let x = 0; x <= w; x += 64) {
            ctx.lineTo(x, sy + Math.sin(x * 0.012 + s * 1.1) * 18 + Math.cos(x * 0.03 - s) * 7);
          }
          ctx.lineTo(w, sy + sh);
          ctx.lineTo(0, sy + sh);
          ctx.closePath();
          ctx.fill();
        }
        // Facettes rocheuses anguleuses & blocs minéraux fracturés
        for (let i = 0; i < 1600; i++) {
          const x = hash01(i, 1.1) * w;
          const y = hash01(i, 2.3) * h;
          const rx = 12 + (i % 44);
          const ry = 7 + (i % 24);
          const ang = (hash01(i, 4.7) - 0.5) * 0.75;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(ang);
          ctx.fillStyle = i % 6 === 0
            ? 'rgba(38, 33, 27, 0.34)'
            : i % 6 === 1
              ? 'rgba(218, 206, 178, 0.26)'
              : i % 6 === 2
                ? 'rgba(54, 104, 38, 0.30)'
                : i % 6 === 3
                  ? 'rgba(84, 72, 58, 0.28)'
                  : i % 6 === 4
                    ? 'rgba(154, 140, 114, 0.24)'
                    : 'rgba(68, 92, 46, 0.22)';
          ctx.beginPath();
          ctx.moveTo(-rx, -ry * 0.5);
          ctx.lineTo(rx * 0.4, -ry);
          ctx.lineTo(rx, ry * 0.3);
          ctx.lineTo(-rx * 0.3, ry);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        // Fissures & diaclases profondes de falaise
        ctx.strokeStyle = 'rgba(22, 18, 13, 0.56)';
        ctx.lineWidth = 3.2;
        for (let c = 0; c < 60; c++) {
          let cx = hash01(c, 5.1) * w;
          let cy = hash01(c, 7.3) * h;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          for (let s = 0; s < 5; s++) {
            cx += (hash01(c * 7 + s, 9.1) - 0.5) * 78;
            cy += 24 + hash01(c * 7 + s, 3.7) * 52;
            ctx.lineTo(cx, cy);
          }
          ctx.stroke();
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#848484';
        ctx.fillRect(0, 0, w, h);
        for (let s = 0; s < 28; s++) {
          const sy = (s / 28) * h;
          const g = 96 + ((s * 43) % 92);
          ctx.fillStyle = `rgba(${g},${g},${g},0.55)`;
          ctx.beginPath();
          ctx.moveTo(0, sy);
          for (let x = 0; x <= w; x += 64) {
            ctx.lineTo(x, sy + Math.sin(x * 0.012 + s * 1.1) * 18);
          }
          ctx.lineTo(w, sy + 36);
          ctx.lineTo(0, sy + 36);
          ctx.closePath();
          ctx.fill();
        }
        for (let i = 0; i < 1400; i++) {
          const x = hash01(i, 1.1) * w;
          const y = hash01(i, 2.3) * h;
          const g = i % 2 === 0 ? 52 + (i % 50) : 162 + (i % 80);
          ctx.fillStyle = `rgba(${g},${g},${g},0.52)`;
          ctx.beginPath();
          ctx.ellipse(x, y, 14 + (i % 34), 8 + (i % 20), (hash01(i, 4.7) - 0.5) * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = '#101010';
        ctx.lineWidth = 4.0;
        for (let c = 0; c < 60; c++) {
          let cx = hash01(c, 5.1) * w;
          let cy = hash01(c, 7.3) * h;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          for (let s = 0; s < 5; s++) {
            cx += (hash01(c * 7 + s, 9.1) - 0.5) * 78;
            cy += 24 + hash01(c * 7 + s, 3.7) * 52;
            ctx.lineTo(cx, cy);
          }
          ctx.stroke();
        }
      },
    });
    this.textures.rock = this.pbr.rock.map;

    // 5b. BASALTE VOLCANIQUE PRISMATIQUE & CENDRÉ 1024×1024 PBR V6 (`CliffRockVolcano` — contraste minéral fort, 0 cône marron lisse!)
    this.pbr.basaltVolcano = buildPBRMaterialMaps({
      size: PBR_SIZE,
      repeatX: 2,
      repeatY: 2,
      normalStrength: 4.8,
      roughBase: 0.78,
      roughRange: 0.24,
      aoStrength: 0.78,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#383436';
        ctx.fillRect(0, 0, w, h);
        // Colonnes & arêtes verticales de basalte refroidi avec arêtes cendrées claires
        const cols = 18;
        const cw = w / cols;
        for (let c = 0; c < cols; c++) {
          const x = c * cw;
          const v = 42 + ((c * 29) % 34);
          const grad = ctx.createLinearGradient(x, 0, x + cw, 0);
          grad.addColorStop(0.0, `rgb(${v - 18}, ${v - 20}, ${v - 18})`);
          grad.addColorStop(0.32, `rgb(${v + 24}, ${v + 20}, ${v + 18})`);
          grad.addColorStop(0.75, `rgb(${v + 6}, ${v + 4}, ${v + 5})`);
          grad.addColorStop(1.0, `rgb(${v - 22}, ${v - 22}, ${v - 20})`);
          ctx.fillStyle = grad;
          ctx.fillRect(x, 0, cw, h);
        }
        // Éclats anguleux de basalte & dépôts de cendres volcaniques gris-ocre
        for (let i = 0; i < 1800; i++) {
          const x = hash01(i, 1.7) * w;
          const y = hash01(i, 3.3) * h;
          const rx = 8 + (i % 34);
          const ry = 12 + (i % 42);
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate((hash01(i, 5.1) - 0.5) * 0.55);
          ctx.fillStyle = i % 5 === 0
            ? 'rgba(128, 118, 112, 0.26)'  // arête cendrée bien lisible!
            : i % 5 === 1
              ? 'rgba(18, 15, 17, 0.42)'
              : i % 5 === 2
                ? 'rgba(84, 70, 64, 0.28)'
                : i % 5 === 3
                  ? 'rgba(148, 62, 24, 0.12)' // nuance oxyde/soufre volcanique
                  : 'rgba(54, 50, 52, 0.34)';
          ctx.fillRect(-rx * 0.5, -ry * 0.5, rx, ry);
          ctx.restore();
        }
        // Crevasses volcaniques sombres
        ctx.strokeStyle = 'rgba(10, 8, 9, 0.72)';
        ctx.lineWidth = 3.5;
        for (let c = 0; c < 68; c++) {
          let cx = hash01(c, 4.3) * w;
          let cy = hash01(c, 6.7) * h;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          for (let s = 0; s < 5; s++) {
            cx += (hash01(c * 9 + s, 2.1) - 0.5) * 58;
            cy += 28 + hash01(c * 9 + s, 8.3) * 62;
            ctx.lineTo(cx, cy);
          }
          ctx.stroke();
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#707070';
        ctx.fillRect(0, 0, w, h);
        const cols = 18;
        const cw = w / cols;
        for (let c = 0; c < cols; c++) {
          const x = c * cw;
          const grad = ctx.createLinearGradient(x, 0, x + cw, 0);
          grad.addColorStop(0.0, '#181818');
          grad.addColorStop(0.28, '#dcdcdc');
          grad.addColorStop(0.75, '#929292');
          grad.addColorStop(1.0, '#141414');
          ctx.fillStyle = grad;
          ctx.fillRect(x, 0, cw, h);
        }
        for (let i = 0; i < 1400; i++) {
          const g = i % 2 === 0 ? 45 + (i % 50) : 165 + (i % 78);
          ctx.fillStyle = `rgba(${g},${g},${g},0.48)`;
          ctx.fillRect(hash01(i, 1.7) * w, hash01(i, 3.3) * h, 10 + (i % 30), 14 + (i % 38));
        }
        ctx.strokeStyle = '#080808';
        ctx.lineWidth = 4.2;
        for (let c = 0; c < 68; c++) {
          let cx = hash01(c, 4.3) * w;
          let cy = hash01(c, 6.7) * h;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          for (let s = 0; s < 5; s++) {
            cx += (hash01(c * 9 + s, 2.1) - 0.5) * 58;
            cy += 28 + hash01(c * 9 + s, 8.3) * 62;
            ctx.lineTo(cx, cy);
          }
          ctx.stroke();
        }
      },
    });
    this.textures.basaltVolcano = this.pbr.basaltVolcano.map;

    // 6. HERBE / JUNGLE TROPICALE 1024×1024 PBR
    this.pbr.veg = buildPBRMaterialMaps({
      size: PBR_SIZE,
      repeatX: 2,
      repeatY: 2,
      normalStrength: 3.0,
      roughBase: 0.78,
      roughRange: 0.20,
      aoStrength: 0.58,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#386e2d';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 2200; i++) {
          const x = hash01(i, 3.1) * w;
          const y = hash01(i, 6.7) * h;
          const ang = hash01(i, 8.9) * Math.PI * 2;
          const rx = 8 + (i % 20);
          const ry = 4 + (i % 9);
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(ang);
          ctx.fillStyle = i % 4 === 0
            ? 'rgba(20, 62, 18, 0.58)'
            : i % 4 === 1
              ? 'rgba(116, 178, 56, 0.45)'
              : i % 4 === 2
                ? 'rgba(48, 118, 36, 0.52)'
                : 'rgba(154, 198, 72, 0.34)';
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#505050';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 2000; i++) {
          const x = hash01(i, 3.1) * w;
          const y = hash01(i, 6.7) * h;
          const ang = hash01(i, 8.9) * Math.PI * 2;
          const v = 90 + ((i * 37) % 140);
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(ang);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, 8 + (i % 18), 4 + (i % 8), 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      },
    });
    this.textures.veg = this.pbr.veg.map;

    // 7. PIERRE DE FORTERESSE / PHARE / TOUR DE GUET (BLOCS TAILLÉS IRRÉGULIERS, MORTIER CREUX, MOUSSE & COULURES) PBR
    this.pbr.stone = buildPBRMaterialMaps({
      size: 512,
      auxSize: 256,
      anisotropy: 8,
      repeatX: 2,
      repeatY: 2,
      normalStrength: 4.4,
      roughBase: 0.86,
      roughRange: 0.18,
      aoStrength: 0.74,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#473e33'; // mortier profond foncé bien contrasté!
        ctx.fillRect(0, 0, w, h);
        const rows = 10;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          let x = -(r % 2) * 86;
          let c = 0;
          while (x < w) {
            const cw = 115 + ((r * 37 + c * 53) % 95); // blocs irréguliers réalistes (0 mur Playmobil!)
            const y = r * rh;
            const idx = r * 23 + c * 41;
            const d = ((idx * 19) % 44) - 20;
            const rr = Math.min(235, Math.max(118, 192 + d));
            const gg = Math.min(218, Math.max(104, 174 + Math.round(d * 0.92)));
            const bb = Math.min(188, Math.max(82, 142 + Math.round(d * 0.78)));
            ctx.fillStyle = `rgb(${rr}, ${gg}, ${bb})`;
            ctx.fillRect(x + 5, y + 5, cw - 10, rh - 10);

            // Biseau haut ensoleillé & ombre portée bas de chaque pierre de taille
            ctx.fillStyle = 'rgba(255, 248, 228, 0.24)';
            ctx.fillRect(x + 6, y + 6, cw - 12, 7);
            ctx.fillStyle = 'rgba(42, 32, 22, 0.28)';
            ctx.fillRect(x + 6, y + rh - 14, cw - 12, 8);

            // Mousse & patine marine organique sur certains blocs
            if (idx % 3 === 0) {
              ctx.fillStyle = 'rgba(56, 86, 42, 0.24)';
              ctx.fillRect(x + 6, y + rh - 26, cw - 12, 18);
            }
            x += cw;
            c++;
          }
        }
        // Coulures verticales d'humidité et d'embruns + grain minéral
        for (let st = 0; st < 26; st++) {
          const sx = hash01(st, 3.7) * w;
          const sw = 12 + (st % 26);
          const sg = ctx.createLinearGradient(0, 0, 0, h * 0.8);
          sg.addColorStop(0, 'rgba(34, 42, 26, 0.26)');
          sg.addColorStop(0.6, 'rgba(38, 32, 24, 0.14)');
          sg.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
          ctx.fillStyle = sg;
          ctx.fillRect(sx, 0, sw, h * 0.8);
        }
        for (let i = 0; i < 1600; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(32,26,18,0.18)' : 'rgba(248,240,220,0.14)';
          ctx.fillRect(hash01(i, 2.2) * w, hash01(i, 4.4) * h, 4 + (i % 10), 4 + (i % 8));
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#0e0e0e'; // joints de mortier très creusés en normalMap!
        ctx.fillRect(0, 0, w, h);
        const rows = 10;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          let x = -(r % 2) * 86;
          let c = 0;
          while (x < w) {
            const cw = 115 + ((r * 37 + c * 53) % 95);
            const y = r * rh;
            const g = 152 + (((r * 13 + c * 29) * 19) % 72);
            ctx.fillStyle = `rgb(${g},${g},${g})`;
            ctx.fillRect(x + 6, y + 6, cw - 12, rh - 12);
            x += cw;
            c++;
          }
        }
        for (let i = 0; i < 1200; i++) {
          const g = i % 2 === 0 ? 110 : 210;
          ctx.fillStyle = `rgba(${g},${g},${g},0.28)`;
          ctx.fillRect(hash01(i, 2.2) * w, hash01(i, 4.4) * h, 5 + (i % 10), 5 + (i % 8));
        }
      },
    });
    this.textures.stone = this.pbr.stone.map;

    // 7b. PIERRE PEINTE ROUGE MARINE ÉCAILLÉE POUR LE PHARE (`TowerRedStone`, 512 px PBR — 0 plastique rouge!)
    this.pbr.towerRedStone = buildPBRMaterialMaps({
      size: 512,
      repeatX: 2,
      repeatY: 2,
      normalStrength: 3.6,
      roughBase: 0.80,
      roughRange: 0.20,
      aoStrength: 0.62,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#5e1a14';
        ctx.fillRect(0, 0, w, h);
        const rows = 8;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          let x = -(r % 2) * 44;
          let c = 0;
          while (x < w) {
            const cw = 68 + ((r * 23 + c * 31) % 44);
            const y = r * rh;
            const d = ((r * 17 + c * 13) % 28) - 14;
            ctx.fillStyle = `rgb(${176 + d}, ${42 + Math.round(d * 0.4)}, ${34 + Math.round(d * 0.3)})`;
            ctx.fillRect(x + 3, y + 3, cw - 6, rh - 6);
            // Éclats de peinture écaillée laissant voir la pierre claire dessous
            if ((r + c) % 4 === 0) {
              ctx.fillStyle = 'rgba(210, 194, 168, 0.36)';
              ctx.fillRect(x + 8, y + 8, cw * 0.35, rh * 0.35);
            }
            x += cw;
            c++;
          }
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#181818';
        ctx.fillRect(0, 0, w, h);
        const rows = 8;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          let x = -(r % 2) * 44;
          let c = 0;
          while (x < w) {
            const cw = 68 + ((r * 23 + c * 31) % 44);
            const g = 160 + ((r * 19 + c * 29) % 60);
            ctx.fillStyle = `rgb(${g},${g},${g})`;
            ctx.fillRect(x + 4, r * rh + 4, cw - 8, rh - 8);
            x += cw;
            c++;
          }
        }
      },
    });
    this.textures.towerRedStone = this.pbr.towerRedStone.map;

    // 7c. TUILES CANAL TERRE CUITE PATINÉES (`TerracottaRoof`, PBR pour citadelle, tours de guet & maison du phare!)
    this.pbr.terracottaRoof = buildPBRMaterialMaps({
      size: 512,
      auxSize: 256,
      anisotropy: 8,
      repeatX: 2,
      repeatY: 2,
      normalStrength: 3.8,
      roughBase: 0.78,
      roughRange: 0.18,
      aoStrength: 0.66,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#7e341c';
        ctx.fillRect(0, 0, w, h);
        const rows = 10;
        const cols = 12;
        const rh = h / rows;
        const cw = w / cols;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * cw;
            const y = r * rh;
            const d = (((r * 19 + c * 31) * 17) % 36) - 18;
            const g = ctx.createLinearGradient(x, y, x + cw, y);
            g.addColorStop(0.0, `rgb(${112 + d}, ${44 + Math.round(d * 0.4)}, ${24 + Math.round(d * 0.3)})`);
            g.addColorStop(0.45, `rgb(${198 + d}, ${88 + Math.round(d * 0.5)}, ${46 + Math.round(d * 0.4)})`);
            g.addColorStop(1.0, `rgb(${96 + d}, ${36 + Math.round(d * 0.4)}, ${20 + Math.round(d * 0.3)})`);
            ctx.fillStyle = g;
            ctx.fillRect(x + 1, y + 2, cw - 2, rh - 4);
            ctx.fillStyle = 'rgba(28, 12, 6, 0.45)';
            ctx.fillRect(x, y + rh - 5, cw, 5);
          }
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#202020';
        ctx.fillRect(0, 0, w, h);
        const rows = 10;
        const cols = 12;
        const rh = h / rows;
        const cw = w / cols;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * cw;
            const y = r * rh;
            const g = ctx.createLinearGradient(x, y, x + cw, y);
            g.addColorStop(0.0, '#2c2c2c');
            g.addColorStop(0.5, '#e8e8e8');
            g.addColorStop(1.0, '#282828');
            ctx.fillStyle = g;
            ctx.fillRect(x + 1, y + 2, cw - 2, rh - 5);
          }
        }
      },
    });
    this.textures.terracottaRoof = this.pbr.terracottaRoof.map;

    // 7d. CASCADE D'EAU VIVE TRANSPARENTE À BORDS FONDUS (`Waterfall`, 512 px seamless vertical — 0 bloc cyan plat!)
    const wfCanvas = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const bg = ctx.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0.0, 'rgba(215, 245, 252, 0.0)');
      bg.addColorStop(0.18, 'rgba(225, 248, 255, 0.52)');
      bg.addColorStop(0.50, 'rgba(255, 255, 255, 0.88)');
      bg.addColorStop(0.82, 'rgba(225, 248, 255, 0.52)');
      bg.addColorStop(1.0, 'rgba(215, 245, 252, 0.0)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      // Filets verticaux d'écume blanche mousseuse & embruns
      for (let i = 0; i < 190; i++) {
        const u = 0.12 + hash01(i, 1.3) * 0.76;
        const x = u * w;
        const y = hash01(i, 2.9) * h;
        const len = 54 + (i % 140);
        const rw = 3 + (i % 11);
        const edgeA = Math.sin(((u - 0.10) / 0.80) * Math.PI);
        ctx.fillStyle = i % 3 === 0
          ? `rgba(255, 255, 255, ${(0.82 * edgeA).toFixed(2)})`
          : `rgba(185, 236, 246, ${(0.42 * edgeA).toFixed(2)})`;
        ctx.fillRect(x, y, rw, len);
        if (y + len > h) ctx.fillRect(x, 0, rw, (y + len) - h);
      }
    });
    const wfTex = new THREE.CanvasTexture(wfCanvas);
    wfTex.wrapS = THREE.ClampToEdgeWrapping;
    wfTex.wrapT = THREE.RepeatWrapping;
    wfTex.colorSpace = THREE.SRGBColorSpace;
    this.pbr.waterfall = { map: wfTex };
    this.textures.waterfall = wfTex;

    // 7e. ÉCORCE DE PALMIER ANNELÉE NATURELLE (`PalmTrunk` / `PalmTrunkHD`, 512 px PBR — brun doré tropical, ZÉRO rayures zèbre!)
    this.pbr.palmTrunk = buildPBRMaterialMaps({
      size: 512,
      auxSize: 256,
      anisotropy: 8,
      repeatX: 1,
      repeatY: 1,
      normalStrength: 3.4,
      roughBase: 0.90,
      roughRange: 0.14,
      aoStrength: 0.60,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#8b6d4c';
        ctx.fillRect(0, 0, w, h);
        const rings = 16;
        const rh = h / rings;
        for (let r = 0; r < rings; r++) {
          const y = r * rh;
          const d = ((r * 23) % 22) - 10;
          // Transition douce brun sable / cannelle naturelle (pas de bandes noires dures!)
          const grad = ctx.createLinearGradient(0, y, 0, y + rh);
          grad.addColorStop(0.0, `rgb(${104 + Math.round(d * 0.5)}, ${80 + Math.round(d * 0.4)}, ${54 + Math.round(d * 0.3)})`);
          grad.addColorStop(0.24, `rgb(${156 + d}, ${126 + Math.round(d * 0.85)}, ${90 + Math.round(d * 0.7)})`);
          grad.addColorStop(0.68, `rgb(${136 + d}, ${108 + Math.round(d * 0.8)}, ${76 + Math.round(d * 0.65)})`);
          grad.addColorStop(1.0, `rgb(${96 + Math.round(d * 0.4)}, ${74 + Math.round(d * 0.35)}, ${50 + Math.round(d * 0.3)})`);
          ctx.fillStyle = grad;
          ctx.fillRect(0, y, w, rh);

          // Sillon d'anneau doux et naturel
          ctx.strokeStyle = 'rgba(54, 36, 20, 0.40)';
          ctx.lineWidth = 3.0;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 24) {
            const wy = y + Math.sin(x * 0.03 + r * 1.4) * 2.5;
            if (x === 0) ctx.moveTo(x, wy);
            else ctx.lineTo(x, wy);
          }
          ctx.stroke();

          ctx.strokeStyle = 'rgba(218, 192, 152, 0.24)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 24) {
            const wy = y + 4 + Math.sin(x * 0.03 + r * 1.4) * 2.5;
            if (x === 0) ctx.moveTo(x, wy);
            else ctx.lineTo(x, wy);
          }
          ctx.stroke();
        }
        // Fibres longitudinales & lichen gris-vert discret d'écorce tropicale
        for (let i = 0; i < 420; i++) {
          const fx = hash01(i, 1.9) * w;
          const fy = hash01(i, 4.3) * h;
          const flen = 12 + (i % 34);
          ctx.fillStyle = i % 3 === 0 ? 'rgba(56, 38, 22, 0.22)' : i % 3 === 1 ? 'rgba(214, 190, 154, 0.18)' : 'rgba(116, 120, 86, 0.14)';
          ctx.fillRect(fx, fy, 1.5 + (i % 2), flen);
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#909090';
        ctx.fillRect(0, 0, w, h);
        const rings = 16;
        const rh = h / rings;
        for (let r = 0; r < rings; r++) {
          const y = r * rh;
          const g = ctx.createLinearGradient(0, y, 0, y + rh);
          g.addColorStop(0.0, '#3a3a3a');
          g.addColorStop(0.22, '#d8d8d8');
          g.addColorStop(0.75, '#a8a8a8');
          g.addColorStop(1.0, '#444444');
          ctx.fillStyle = g;
          ctx.fillRect(0, y, w, rh);
        }
      },
    });
    this.textures.palmTrunk = this.pbr.palmTrunk.map;

    // 7e-bis. PALME DE COCOTIER HAUTE DÉFINITION 1024×512 AVEC FOLIOLES DENTELÉES EN ALPHA CUTOUT!
    const palmFrondAlbedoCanvas = makeCanvas(1024, 512, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const midY = h * 0.50;

      // 36 paires de folioles fines, élancées et légèrement courbées vers la pointe
      const pairs = 36;
      for (let i = 0; i < pairs; i++) {
        const u = 0.04 + (i / (pairs - 1)) * 0.93;
        const bx = u * w;
        const env = Math.sin(Math.pow(u, 0.78) * Math.PI);
        const leafLenBase = h * (0.14 + 0.35 * env);

        for (const side of [-1, 1]) {
          const jitter = hash01(i * 3 + (side > 0 ? 1 : 0), 7.3);
          const len = leafLenBase * (0.86 + jitter * 0.24);
          const sweepX = len * (0.28 + u * 0.56 + (jitter - 0.5) * 0.10);
          const tipX = Math.min(w - 4, bx + sweepX);
          const tipY = midY + side * len * (0.94 - u * 0.20);
          const ctrlX = bx + sweepX * 0.42;
          const ctrlY = midY + side * len * 0.62;
          const halfW = (5.6 + 5.8 * env) * (0.85 + jitter * 0.30);

          const sunTint = hash01(i * 5 + (side > 0 ? 2 : 0), 2.1);
          const grad = ctx.createLinearGradient(bx, midY, tipX, tipY);
          grad.addColorStop(0.0, sunTint > 0.7 ? '#2c6c20' : '#1e5819');
          grad.addColorStop(0.45, sunTint > 0.65 ? '#489828' : '#358022');
          grad.addColorStop(0.82, sunTint > 0.75 ? '#7ec036' : '#58a82e');
          grad.addColorStop(1.0, sunTint > 0.85 ? '#b4c63c' : '#76b834');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(bx - halfW * 0.45, midY);
          ctx.quadraticCurveTo(ctrlX - halfW * 0.75, ctrlY, tipX, tipY);
          ctx.quadraticCurveTo(ctrlX + halfW * 0.85, ctrlY - side * halfW * 0.25, bx + halfW * 0.55, midY);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = 'rgba(184, 228, 92, 0.42)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(bx, midY);
          ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(12, 42, 10, 0.34)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(bx - halfW * 0.4, midY);
          ctx.quadraticCurveTo(ctrlX - halfW * 0.65, ctrlY, tipX, tipY);
          ctx.stroke();
        }
      }

      const rachisGrad = ctx.createLinearGradient(0, midY, w, midY);
      rachisGrad.addColorStop(0.0, '#788a2e');
      rachisGrad.addColorStop(0.35, '#92b438');
      rachisGrad.addColorStop(1.0, '#a6ca48');
      ctx.fillStyle = rachisGrad;
      ctx.beginPath();
      ctx.moveTo(0, midY - 12);
      ctx.lineTo(w * 0.98, midY - 2);
      ctx.lineTo(w * 0.98, midY + 2);
      ctx.lineTo(0, midY + 12);
      ctx.closePath();
      ctx.fill();
    });
    const palmFrondTex = new THREE.CanvasTexture(palmFrondAlbedoCanvas);
    palmFrondTex.wrapS = THREE.ClampToEdgeWrapping;
    palmFrondTex.wrapT = THREE.ClampToEdgeWrapping;
    palmFrondTex.anisotropy = 8;
    palmFrondTex.colorSpace = THREE.SRGBColorSpace;
    palmFrondTex.needsUpdate = true;

    this.pbr.palmFrond = { map: palmFrondTex, normalMap: null, roughnessMap: null, aoMap: null };
    this.textures.palmFrond = palmFrondTex;

    // 7e-ter. ATLAS ARCHITECTURAL UNIQUE 2048×2048 PBR (16 TUILES 512×512 = 1 SEUL DRAW CALL PAR ÎLE -> 60 FPS!)
    // Grille 4×4 (col 0..3, rowCanvas 0..3 de haut en bas) :
    //   Row 0 : [0] hutPlank   | [1] stucco     | [2] thatch     | [3] dockWood
    //   Row 1 : [0] pilingWood | [1] shutter    | [2] oakDoor    | [3] darkWood
    //   Row 2 : [0] stone      | [1] darkStone  | [2] terracotta | [3] rope
    //   Row 3 : [0] iron       | [1] brass      | [2] coconut    | [3] crestWood
    this.pbr.islandArchAtlas = buildPBRMaterialMaps({
      size: 2048,
      auxSize: 512,
      anisotropy: 8,
      wrap: THREE.ClampToEdgeWrapping,
      repeatX: 1,
      repeatY: 1,
      normalStrength: 3.4,
      roughBase: 0.84,
      roughRange: 0.22,
      aoStrength: 0.68,
      drawAlbedo: (ctx, W, H) => {
        const S = W / 4; // 512 px par tuile
        const tile = (col, row, fn) => {
          ctx.save();
          ctx.beginPath();
          ctx.rect(col * S, row * S, S, S);
          ctx.clip();
          ctx.translate(col * S, row * S);
          fn(ctx, S, S);
          ctx.restore();
        };

        // (0,0) hutPlank : planches horizontales de cèdre/chêne vieilli chaleureux + clous + mousse basse
        tile(0, 0, (c, w, h) => {
          c.fillStyle = '#5c3b20';
          c.fillRect(0, 0, w, h);
          const rows = 9, rh = h / rows;
          for (let r = 0; r < rows; r++) {
            const y = r * rh, d = ((r * 37) % 38) - 18;
            const R = Math.min(212, Math.max(114, 162 + d));
            const G = Math.min(156, Math.max(72, 108 + Math.round(d * 0.78)));
            const B = Math.min(104, Math.max(40, 62 + Math.round(d * 0.52)));
            const pg = c.createLinearGradient(0, y, 0, y + rh);
            pg.addColorStop(0.0, `rgb(${Math.min(235, R + 20)},${Math.min(182, G + 14)},${Math.min(126, B + 10)})`);
            pg.addColorStop(0.55, `rgb(${R},${G},${B})`);
            pg.addColorStop(0.92, `rgb(${Math.max(40, R - 32)},${Math.max(24, G - 24)},${Math.max(14, B - 16)})`);
            pg.addColorStop(1.0, '#1e1107');
            c.fillStyle = pg;
            c.fillRect(0, y + 2, w, rh - 2);
            c.strokeStyle = 'rgba(42,20,8,0.28)';
            c.lineWidth = 1.4;
            for (let f = 0; f < 8; f++) {
              const fy = y + 6 + (f * (rh - 12)) / 7;
              c.beginPath(); c.moveTo(0, fy);
              c.bezierCurveTo(w * 0.33, fy + Math.sin(r * 2.1 + f) * 4, w * 0.66, fy - Math.cos(r * 1.7 + f) * 4, w, fy);
              c.stroke();
            }
            c.fillStyle = 'rgba(18,9,3,0.86)';
            c.fillRect(0, y, w, 3.2);
            const jx = ((r * 179 + 110) % (w - 100)) + 50;
            c.fillRect(jx, y, 2.5, rh);
            for (const dx of [-10, 12]) {
              for (const dy of [rh * 0.3, rh * 0.72]) {
                c.fillStyle = 'rgba(22,16,12,0.85)';
                c.beginPath(); c.arc(jx + dx, y + dy, 2.6, 0, Math.PI * 2); c.fill();
              }
            }
          }
          const bm = c.createLinearGradient(0, h * 0.84, 0, h);
          bm.addColorStop(0, 'rgba(38,62,24,0)'); bm.addColorStop(1, 'rgba(32,54,20,0.34)');
          c.fillStyle = bm; c.fillRect(0, h * 0.84, w, h * 0.16);
        });

        // (1,0) stucco : crépi colonial ocre chaleureux + patine + pierres apparentes
        tile(1, 0, (c, w, h) => {
          const bg = c.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, '#e0c492'); bg.addColorStop(0.55, '#d2b07a'); bg.addColorStop(1, '#b48d5a');
          c.fillStyle = bg; c.fillRect(0, 0, w, h);
          for (let i = 0; i < 650; i++) {
            c.fillStyle = i % 4 === 0 ? 'rgba(248,232,198,0.18)' : i % 4 === 1 ? 'rgba(138,98,54,0.16)' : i % 4 === 2 ? 'rgba(92,72,46,0.12)' : 'rgba(62,82,42,0.08)';
            c.beginPath();
            c.ellipse(hash01(i, 1.7) * w, hash01(i, 3.3) * h, 8 + (i % 24), 5 + (i % 14), hash01(i, 5.1) * Math.PI, 0, Math.PI * 2);
            c.fill();
          }
          for (const [px, py, pw, ph] of [[90, 340, 40, 22], [134, 360, 32, 20], [360, 320, 42, 24], [326, 348, 36, 22]]) {
            c.fillStyle = '#9c8364'; c.fillRect(px, py, pw, ph);
            c.strokeStyle = 'rgba(54,38,22,0.55)'; c.lineWidth = 2.5; c.strokeRect(px, py, pw, ph);
          }
        });

        // (2,0) thatch : toit chaume tressé caribéen en 7 strates dorées
        tile(2, 0, (c, w, h) => {
          c.fillStyle = '#7d5626'; c.fillRect(0, 0, w, h);
          const tiers = 7, th = h / tiers;
          for (let t = 0; t < tiers; t++) {
            const y0 = t * th;
            const sh = c.createLinearGradient(0, y0, 0, y0 + th * 0.34);
            sh.addColorStop(0, 'rgba(24,14,4,0.78)'); sh.addColorStop(1, 'rgba(24,14,4,0)');
            c.fillStyle = sh; c.fillRect(0, y0, w, th * 0.34);
            for (let s = 0; s < 260; s++) {
              const sx = hash01(t * 400 + s, 1.3) * w;
              const sy = y0 + hash01(t * 400 + s, 2.9) * (th * 0.22);
              const len = th * (0.78 + hash01(t * 400 + s, 4.7) * 0.36);
              const sway = (hash01(t * 400 + s, 6.1) - 0.5) * 8;
              const tone = s % 5;
              c.strokeStyle = tone === 0 ? '#d8aa52' : tone === 1 ? '#be8938' : tone === 2 ? '#9a6826' : tone === 3 ? '#e6c26e' : '#6a4418';
              c.lineWidth = 2.0 + (s % 3);
              c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + sway, sy + len); c.stroke();
            }
            c.strokeStyle = 'rgba(30,16,5,0.70)'; c.lineWidth = 3;
            c.beginPath();
            for (let x = 0; x <= w; x += 10) {
              const jy = y0 + th - 2 + Math.sin(x * 0.14 + t * 3.1) * 3;
              if (x === 0) c.moveTo(x, jy); else c.lineTo(x, jy);
            }
            c.stroke();
          }
        });

        // (3,0) dockWood : bois marin vieilli de ponton (veines, fissures, clous rouillés & algues vertes)
        tile(3, 0, (c, w, h) => {
          c.fillStyle = '#6c533a'; c.fillRect(0, 0, w, h);
          const planks = 6, ph = h / planks;
          for (let p = 0; p < planks; p++) {
            const y = p * ph, d = ((p * 43) % 34) - 16;
            c.fillStyle = `rgb(${134 + d},${104 + Math.round(d * 0.82)},${74 + Math.round(d * 0.65)})`;
            c.fillRect(0, y + 3, w, ph - 6);
            const wear = c.createLinearGradient(0, y, w, y);
            wear.addColorStop(0.0, 'rgba(38,52,22,0.26)');
            wear.addColorStop(0.5, 'rgba(232,210,172,0.18)');
            wear.addColorStop(1.0, 'rgba(34,50,20,0.26)');
            c.fillStyle = wear; c.fillRect(0, y + 3, w, ph - 6);
            c.strokeStyle = 'rgba(36,22,10,0.36)'; c.lineWidth = 1.5;
            for (let g = 0; g < 9; g++) {
              const gy = y + 7 + (g * (ph - 14)) / 8;
              c.beginPath(); c.moveTo(0, gy);
              c.bezierCurveTo(w * 0.35, gy + Math.sin(p * 2.3 + g) * 4, w * 0.70, gy - Math.cos(p + g) * 4, w, gy);
              c.stroke();
            }
            c.fillStyle = 'rgba(18,11,5,0.90)'; c.fillRect(0, y, w, 4);
            for (const nx of [w * 0.10, w * 0.50, w * 0.90]) {
              for (const ny of [y + ph * 0.30, y + ph * 0.72]) {
                c.fillStyle = 'rgba(24,18,14,0.88)';
                c.beginPath(); c.arc(nx, ny, 3.2, 0, Math.PI * 2); c.fill();
              }
            }
            if (p % 2 === 0) {
              c.fillStyle = 'rgba(42,84,32,0.38)';
              c.fillRect(hash01(p, 3.1) * w * 0.5, y + 2, 110 + (p * 37) % 90, 8);
            }
          }
        });

        // (0,1) pilingWood : pilotis marins verticaux avec mousse verte & algues au ras de l'eau (bas de tuile)
        tile(0, 1, (c, w, h) => {
          const g = c.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0.0, '#8e6d4b'); g.addColorStop(0.42, '#6b4d31');
          g.addColorStop(0.62, '#3d3622'); g.addColorStop(0.78, '#26441e'); g.addColorStop(1.0, '#193016');
          c.fillStyle = g; c.fillRect(0, 0, w, h);
          for (let i = 0; i < 110; i++) {
            const x = (i / 110) * w;
            c.strokeStyle = i % 3 === 0 ? 'rgba(20,12,6,0.52)' : 'rgba(196,166,124,0.20)';
            c.lineWidth = 1.6 + (i % 3);
            c.beginPath(); c.moveTo(x, 0); c.lineTo(x + (hash01(i, 5.5) - 0.5) * 9, h); c.stroke();
          }
          for (let i = 0; i < 280; i++) {
            const mx = hash01(i, 3.7) * w, my = h * (0.56 + hash01(i, 8.1) * 0.42);
            c.fillStyle = i % 5 === 0 ? 'rgba(182,178,152,0.36)' : i % 2 === 0 ? 'rgba(38,94,32,0.48)' : 'rgba(62,118,36,0.38)';
            c.beginPath(); c.ellipse(mx, my, 5 + (i % 14), 4 + (i % 9), 0, 0, Math.PI * 2); c.fill();
          }
        });

        // (1,1) shutterWood : volets persiennes turquoise caribéen vieilli + éclats bois + pentures fer
        tile(1, 1, (c, w, h) => {
          c.fillStyle = '#2c6f73'; c.fillRect(0, 0, w, h);
          const slats = 10, padX = 52, padY = 42, innerH = h - padY * 2, sh = innerH / slats;
          for (let s = 0; s < slats; s++) {
            const sy = padY + s * sh;
            const sg = c.createLinearGradient(0, sy, 0, sy + sh);
            sg.addColorStop(0.0, '#133236'); sg.addColorStop(0.22, '#3d8b8f');
            sg.addColorStop(0.75, '#256064'); sg.addColorStop(1.0, '#10282c');
            c.fillStyle = sg; c.fillRect(padX, sy + 2, w - padX * 2, sh - 4);
          }
          for (let i = 0; i < 48; i++) {
            c.fillStyle = 'rgba(136,92,52,0.42)';
            c.fillRect(hash01(i, 2.7) * (w - 28), hash01(i, 6.1) * (h - 14), 8 + (i % 18), 4 + (i % 9));
          }
          c.strokeStyle = 'rgba(18,36,38,0.72)'; c.lineWidth = 10;
          c.strokeRect(5, 5, w - 10, h - 10); c.strokeRect(padX, padY, w - padX * 2, innerH);
          c.fillStyle = '#24262a'; c.fillRect(0, h * 0.22, w * 0.42, 16); c.fillRect(0, h * 0.74, w * 0.42, 16);
        });

        // (2,1) oakDoor : porte en chêne ferré 5 planches + pentures fer forgé + anneau laiton!
        tile(2, 1, (c, w, h) => {
          c.fillStyle = '#5a3519'; c.fillRect(0, 0, w, h);
          const boards = 5, bw = w / boards;
          for (let b = 0; b < boards; b++) {
            const x = b * bw, d = ((b * 31) % 28) - 14;
            c.fillStyle = `rgb(${112 + d},${68 + Math.round(d * 0.7)},${34 + Math.round(d * 0.45)})`;
            c.fillRect(x + 2, 0, bw - 4, h);
            c.strokeStyle = 'rgba(34,16,6,0.34)'; c.lineWidth = 1.6;
            for (let g = 0; g < 6; g++) {
              const gx = x + 8 + (g * (bw - 16)) / 5;
              c.beginPath(); c.moveTo(gx, 0); c.bezierCurveTo(gx + 4, h * 0.33, gx - 4, h * 0.66, gx, h); c.stroke();
            }
            c.fillStyle = '#1d0f06'; c.fillRect(x, 0, 4, h);
          }
          c.fillStyle = '#4a2a12';
          c.fillRect(8, h * 0.14, w - 16, 38); c.fillRect(8, h * 0.76, w - 16, 38);
          c.strokeStyle = '#241206'; c.lineWidth = 3;
          c.strokeRect(8, h * 0.14, w - 16, 38); c.strokeRect(8, h * 0.76, w - 16, 38);
          for (const hy of [h * 0.18, h * 0.80]) {
            c.fillStyle = '#23262b'; c.fillRect(0, hy - 11, w * 0.64, 22);
            c.beginPath(); c.arc(w * 0.64, hy, 14, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#5a606a';
            for (const rx of [w * 0.12, w * 0.30, w * 0.48, w * 0.64]) {
              c.beginPath(); c.arc(rx, hy, 4, 0, Math.PI * 2); c.fill();
            }
          }
          const hx = w * 0.80, hy = h * 0.52;
          c.fillStyle = '#26282c'; c.beginPath(); c.arc(hx, hy, 22, 0, Math.PI * 2); c.fill();
          c.strokeStyle = '#efc65a'; c.lineWidth = 9; c.beginPath(); c.arc(hx, hy + 17, 21, 0, Math.PI * 2); c.stroke();
          c.fillStyle = '#f8dc7c'; c.beginPath(); c.arc(hx, hy, 9, 0, Math.PI * 2); c.fill();
          c.strokeStyle = '#241206'; c.lineWidth = 12; c.strokeRect(6, 6, w - 12, h - 12);
        });

        // (3,1) darkWood : poutres & colombages en chêne sombre patiné
        tile(3, 1, (c, w, h) => {
          c.fillStyle = '#4e3119'; c.fillRect(0, 0, w, h);
          for (let y = 0; y < h; y += 64) {
            const d = ((y * 13) % 20) - 10;
            c.fillStyle = `rgb(${82 + d},${52 + Math.round(d * 0.7)},${28 + Math.round(d * 0.4)})`;
            c.fillRect(0, y, w, 62);
            c.fillStyle = 'rgba(20,10,4,0.45)'; c.fillRect(0, y, w, 3);
          }
          c.strokeStyle = 'rgba(24,12,4,0.34)'; c.lineWidth = 2;
          for (let i = 0; i < 48; i++) {
            const fy = (i / 48) * h;
            c.beginPath(); c.moveTo(0, fy);
            c.bezierCurveTo(w * 0.35, fy + Math.sin(i) * 5, w * 0.7, fy - Math.cos(i) * 5, w, fy); c.stroke();
          }
        });

        // (0,2) stone : pierre taillée calcaire chaude de tour de guet
        tile(0, 2, (c, w, h) => {
          c.fillStyle = '#473e33'; c.fillRect(0, 0, w, h);
          const rows = 9, rh = h / rows;
          for (let r = 0; r < rows; r++) {
            let x = -(r % 2) * 44, col = 0;
            while (x < w) {
              const cw = 64 + ((r * 37 + col * 53) % 52), y = r * rh;
              const d = (((r * 23 + col * 41) * 19) % 40) - 18;
              c.fillStyle = `rgb(${190 + d},${172 + Math.round(d * 0.9)},${140 + Math.round(d * 0.8)})`;
              c.fillRect(x + 3, y + 3, cw - 6, rh - 6);
              c.fillStyle = 'rgba(255,248,228,0.22)'; c.fillRect(x + 4, y + 4, cw - 8, 4);
              c.fillStyle = 'rgba(42,32,22,0.26)'; c.fillRect(x + 4, y + rh - 8, cw - 8, 4);
              if ((r + col) % 3 === 0) { c.fillStyle = 'rgba(56,86,42,0.24)'; c.fillRect(x + 4, y + rh - 14, cw - 8, 9); }
              x += cw; col++;
            }
          }
        });

        // (1,2) darkStone : pierre de taille plus foncée (contreforts, corniches, corbeaux)
        tile(1, 2, (c, w, h) => {
          c.fillStyle = '#342c24'; c.fillRect(0, 0, w, h);
          const rows = 7, rh = h / rows;
          for (let r = 0; r < rows; r++) {
            let x = -(r % 2) * 50, col = 0;
            while (x < w) {
              const cw = 74 + ((r * 29 + col * 43) % 54), y = r * rh;
              const d = (((r * 19 + col * 31) * 17) % 32) - 16;
              c.fillStyle = `rgb(${136 + d},${120 + Math.round(d * 0.9)},${96 + Math.round(d * 0.8)})`;
              c.fillRect(x + 3, y + 3, cw - 6, rh - 6);
              c.fillStyle = 'rgba(255,246,224,0.16)'; c.fillRect(x + 4, y + 4, cw - 8, 4);
              x += cw; col++;
            }
          }
        });

        // (2,2) terracotta : tuiles canal terre cuite patinées (toit tour de guet)
        tile(2, 2, (c, w, h) => {
          c.fillStyle = '#7e341c'; c.fillRect(0, 0, w, h);
          const rows = 10, cols = 12, rh = h / rows, cw = w / cols;
          for (let r = 0; r < rows; r++) {
            for (let col = 0; col < cols; col++) {
              const x = col * cw, y = r * rh;
              const d = (((r * 19 + col * 31) * 17) % 34) - 16;
              const g = c.createLinearGradient(x, y, x + cw, y);
              g.addColorStop(0.0, `rgb(${112 + d},${44 + Math.round(d * 0.4)},${24 + Math.round(d * 0.3)})`);
              g.addColorStop(0.45, `rgb(${198 + d},${88 + Math.round(d * 0.5)},${46 + Math.round(d * 0.4)})`);
              g.addColorStop(1.0, `rgb(${96 + d},${36 + Math.round(d * 0.4)},${20 + Math.round(d * 0.3)})`);
              c.fillStyle = g; c.fillRect(x + 1, y + 2, cw - 2, rh - 4);
              c.fillStyle = 'rgba(28,12,6,0.45)'; c.fillRect(x, y + rh - 5, cw, 5);
            }
          }
        });

        // (3,2) rope : cordage chanvre torsadé
        tile(3, 2, (c, w, h) => {
          c.fillStyle = '#8b6f47'; c.fillRect(0, 0, w, h);
          c.strokeStyle = 'rgba(42,28,14,0.62)'; c.lineWidth = 10;
          for (let i = -w; i < w * 2; i += 24) {
            c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h * 0.65, h); c.stroke();
          }
          c.strokeStyle = 'rgba(232,208,162,0.28)'; c.lineWidth = 4;
          for (let i = -w + 8; i < w * 2; i += 24) {
            c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h * 0.65, h); c.stroke();
          }
        });

        // (0,3) iron : fer forgé sombre martelé
        tile(0, 3, (c, w, h) => {
          c.fillStyle = '#32363c'; c.fillRect(0, 0, w, h);
          for (let i = 0; i < 450; i++) {
            c.fillStyle = i % 4 === 0 ? 'rgba(110,62,32,0.18)' : i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(12,14,18,0.20)';
            c.beginPath(); c.arc(hash01(i, 3.3) * w, hash01(i, 7.7) * h, 3 + (i % 9), 0, Math.PI * 2); c.fill();
          }
        });

        // (1,3) brass : laiton doré brossé
        tile(1, 3, (c, w, h) => {
          const g = c.createLinearGradient(0, 0, w, h);
          g.addColorStop(0, '#c89632'); g.addColorStop(0.5, '#f4d26e'); g.addColorStop(1, '#a67620');
          c.fillStyle = g; c.fillRect(0, 0, w, h);
        });

        // (2,3) coconut : noix de coco fibreuse
        tile(2, 3, (c, w, h) => {
          const g = c.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, '#724e26'); g.addColorStop(0.5, '#583718'); g.addColorStop(1, '#3d240e');
          c.fillStyle = g; c.fillRect(0, 0, w, h);
          for (let i = 0; i < 240; i++) {
            c.strokeStyle = i % 2 === 0 ? 'rgba(136,96,48,0.34)' : 'rgba(26,14,4,0.38)';
            c.lineWidth = 2.5;
            const x = hash01(i, 1.4) * w;
            c.beginPath(); c.moveTo(x, 0); c.lineTo(x + (hash01(i, 3.2) - 0.5) * 20, h); c.stroke();
          }
        });

        // (3,3) crestWood : enseigne bois sombre avec ancre dorée pirate sculptée
        tile(3, 3, (c, w, h) => {
          c.fillStyle = '#3e2310'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#d4a23c'; c.lineWidth = 22; c.strokeRect(22, 22, w - 44, h - 44);
          c.strokeStyle = '#f2cc68'; c.lineWidth = 18;
          c.beginPath(); c.arc(w * 0.5, h * 0.28, 34, 0, Math.PI * 2); c.stroke();
          c.fillStyle = '#f2cc68';
          c.fillRect(w * 0.5 - 12, h * 0.34, 24, h * 0.42);
          c.fillRect(w * 0.30, h * 0.44, w * 0.40, 22);
          c.beginPath(); c.arc(w * 0.5, h * 0.62, 94, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
        });
      },
    });
    this.textures.islandArchAtlas = this.pbr.islandArchAtlas.map;

    // 7e-quater. FENÊTRE DE CABANE & TAVERNE PIRATE (`IslandShuttersWindow`, 512 px + EMISSIVE!)
    const hutWinAlbedo = new THREE.CanvasTexture(makeCanvas(512, 512, (ctx, w, h) => {
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.54, 20, w * 0.5, h * 0.52, w * 0.62);
      bg.addColorStop(0.0, '#fff7cc');
      bg.addColorStop(0.28, '#ffd46b');
      bg.addColorStop(0.62, '#e28824');
      bg.addColorStop(0.88, '#8a3e10');
      bg.addColorStop(1.0, '#3e1a06');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const refl = ctx.createLinearGradient(0, 0, w, h);
      refl.addColorStop(0.16, 'rgba(255, 255, 255, 0.0)');
      refl.addColorStop(0.24, 'rgba(255, 252, 238, 0.56)');
      refl.addColorStop(0.32, 'rgba(255, 255, 255, 0.0)');
      refl.addColorStop(0.56, 'rgba(255, 250, 224, 0.0)');
      refl.addColorStop(0.63, 'rgba(255, 250, 224, 0.28)');
      refl.addColorStop(0.70, 'rgba(255, 250, 224, 0.0)');
      ctx.fillStyle = refl;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = '#3b2210';
      ctx.lineWidth = 22;
      ctx.strokeRect(11, 11, w - 22, h - 22);
      ctx.strokeStyle = '#6c4220';
      ctx.lineWidth = 6;
      ctx.strokeRect(22, 22, w - 44, h - 44);

      ctx.strokeStyle = '#3b2210';
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 16); ctx.lineTo(w * 0.5, h - 16);
      ctx.moveTo(16, h * 0.35); ctx.lineTo(w - 16, h * 0.35);
      ctx.moveTo(16, h * 0.68); ctx.lineTo(w - 16, h * 0.68);
      ctx.stroke();
    }));
    hutWinAlbedo.anisotropy = 8;
    hutWinAlbedo.colorSpace = THREE.SRGBColorSpace;

    const hutWinEmissive = new THREE.CanvasTexture(makeCanvas(256, 256, (ctx, w, h) => {
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.54, 10, w * 0.5, h * 0.52, w * 0.58);
      bg.addColorStop(0.0, '#fff2b0');
      bg.addColorStop(0.35, '#ffbb4a');
      bg.addColorStop(0.75, '#c46414');
      bg.addColorStop(1.0, '#2a0e02');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, w - 14, h - 14);
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 0); ctx.lineTo(w * 0.5, h);
      ctx.moveTo(0, h * 0.35); ctx.lineTo(w, h * 0.35);
      ctx.moveTo(0, h * 0.68); ctx.lineTo(w, h * 0.68);
      ctx.stroke();
    }));
    hutWinEmissive.colorSpace = THREE.SRGBColorSpace;
    this.pbr.islandShuttersWindow = { map: hutWinAlbedo, emissiveMap: hutWinEmissive };
    this.textures.islandShuttersWindow = hutWinAlbedo;

    // 7f. TISSU LIN FROISSÉ ÉQUIPAGE (`crewCloth`, 512 px PBR) & PEAU HÂLÉE NATURELLE (`crewSkin`, 256 px PBR)
    this.pbr.crewCloth = buildPBRMaterialMaps({
      size: 512,
      repeatX: 2,
      repeatY: 2,
      normalStrength: 2.4,
      roughBase: 0.86,
      roughRange: 0.14,
      aoStrength: 0.48,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#d4c6ae';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 4) {
          ctx.fillStyle = y % 8 === 0 ? 'rgba(255,250,240,0.08)' : 'rgba(72,56,36,0.08)';
          ctx.fillRect(0, y, w, 2);
        }
        for (let x = 0; x < w; x += 5) {
          ctx.fillStyle = 'rgba(64,48,30,0.06)';
          ctx.fillRect(x, 0, 1.5, h);
        }
        // Plis obliques naturels de chemise de marin
        for (let p = 0; p < 22; p++) {
          const px = hash01(p, 2.3) * w;
          const py = hash01(p, 4.7) * h;
          const g = ctx.createLinearGradient(px, py, px + 50, py + 70);
          g.addColorStop(0, 'rgba(255,248,236,0.14)');
          g.addColorStop(0.5, 'rgba(48,34,20,0.18)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(px - 30, py - 30, 110, 110);
        }
      },
    });
    this.textures.crewCloth = this.pbr.crewCloth.map;

    this.pbr.crewSkin = buildPBRMaterialMaps({
      size: 256,
      auxSize: 256,
      repeatX: 1,
      repeatY: 1,
      normalStrength: 0.7,
      roughBase: 0.62,
      roughRange: 0.12,
      aoStrength: 0.25,
      drawAlbedo: (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#d8a684');
        g.addColorStop(0.5, '#c68d68');
        g.addColorStop(1, '#ae7452');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 600; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255,220,190,0.08)' : 'rgba(110,56,30,0.08)';
          ctx.beginPath();
          ctx.arc(hash01(i, 1.4) * w, hash01(i, 3.8) * h, 2 + (i % 6), 0, Math.PI * 2);
          ctx.fill();
        }
      },
    });
    this.textures.crewSkin = this.pbr.crewSkin.map;

    // 8. FONTE DE CANON / FER FORGÉ 1024×1024 PBR
    this.pbr.iron = buildPBRMaterialMaps({
      size: PBR_SIZE,
      repeatX: 1,
      repeatY: 1,
      normalStrength: 2.2,
      roughBase: 0.36,
      roughRange: 0.24,
      aoStrength: 0.45,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#8b9096'; // modulé par IronDark
        ctx.fillRect(0, 0, w, h);
        // Micro-stries de tournage + martelage fonte
        for (let y = 0; y < h; y += 4) {
          ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
          ctx.fillRect(0, y, w, 2);
        }
        for (let i = 0; i < 1800; i++) {
          const x = hash01(i, 3.3) * w;
          const y = hash01(i, 7.7) * h;
          ctx.fillStyle = i % 5 === 0
            ? 'rgba(110, 68, 42, 0.14)' // légère patine marine
            : i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(20,24,28,0.14)';
          ctx.beginPath();
          ctx.arc(x, y, 2 + (i % 8), 0, Math.PI * 2);
          ctx.fill();
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#909090';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 1800; i++) {
          const v = i % 2 === 0 ? 112 : 168;
          ctx.fillStyle = `rgba(${v},${v},${v},0.45)`;
          ctx.beginPath();
          ctx.arc(hash01(i, 3.3) * w, hash01(i, 7.7) * h, 2 + (i % 7), 0, Math.PI * 2);
          ctx.fill();
        }
      },
    });
    this.textures.iron = this.pbr.iron.map;

    // 9. CUIR PATINÉ & TISSU ÉQUIPAGE 1024×1024 PBR
    this.pbr.leather = buildPBRMaterialMaps({
      size: PBR_SIZE,
      repeatX: 2,
      repeatY: 2,
      normalStrength: 2.3,
      roughBase: 0.54,
      roughRange: 0.24,
      aoStrength: 0.42,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#c8bfb5'; // modulé par la couleur du manteau/cuir/chemise
        ctx.fillRect(0, 0, w, h);
        // Grain galet de cuir naturel + plis fins
        for (let i = 0; i < 2400; i++) {
          const x = hash01(i, 1.9) * w;
          const y = hash01(i, 5.4) * h;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255,248,240,0.09)' : 'rgba(28,18,12,0.12)';
          ctx.beginPath();
          ctx.ellipse(x, y, 4 + (i % 9), 3 + (i % 7), hash01(i, 2.1) * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }
        // Surpiqûres discrètes
        ctx.strokeStyle = 'rgba(40, 26, 16, 0.28)';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 7]);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 0);
        ctx.lineTo(w * 0.5, h);
        ctx.stroke();
        ctx.setLineDash([]);
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#8a8a8a';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 2400; i++) {
          const v = i % 2 === 0 ? 166 : 104;
          ctx.fillStyle = `rgba(${v},${v},${v},0.48)`;
          ctx.beginPath();
          ctx.ellipse(hash01(i, 1.9) * w, hash01(i, 5.4) * h, 4 + (i % 8), 3 + (i % 6), hash01(i, 2.1) * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }
      },
    });
    this.textures.leather = this.pbr.leather.map;

    // 10. OR & LAITON CISELÉ ROCOCO PBR HD 1024×512 (`BrassGold` : metalness 0.90, roughness 0.24, rinceaux gravés!)
    this.pbr.brass = buildPBRMaterialMaps({
      width: 1024,
      height: 512,
      auxSize: 512,
      repeatX: 1,
      repeatY: 1,
      anisotropy: 8,
      normalStrength: 1.8,
      roughBase: 0.23,
      roughRange: 0.14,
      aoStrength: 0.36,
      drawAlbedo: (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, '#f5d272');
        g.addColorStop(0.45, '#e8b948');
        g.addColorStop(1.0, '#be8c28');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Fines stries brossées & ciselure d'or baroque
        for (let y = 0; y < h; y += 3) {
          ctx.fillStyle = y % 6 === 0 ? 'rgba(255,252,226,0.08)' : 'rgba(116,74,14,0.08)';
          ctx.fillRect(0, y, w, 1.5);
        }
        ctx.strokeStyle = 'rgba(108, 66, 12, 0.24)';
        ctx.lineWidth = 4;
        for (let x = 32; x < w; x += 128) {
          ctx.beginPath();
          ctx.arc(x + 32, h * 0.5, 28, 0.2, Math.PI * 1.6);
          ctx.stroke();
        }
      },
      drawHeight: (ctx, w, h) => {
        ctx.fillStyle = '#909090';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#e4e4e4';
        ctx.lineWidth = 6;
        for (let x = 32; x < w; x += 128) {
          ctx.beginPath();
          ctx.arc(x + 32, h * 0.5, 28, 0.2, Math.PI * 1.6);
          ctx.stroke();
        }
      },
    });
    this.textures.brass = this.pbr.brass.map;

    // 11. SABLE TROPICAL ONDULÉ & CORDAGE CHANVRE PBR (512px)
    this.pbr.sand = buildPBRMaterialMaps({
      size: 512,
      repeatX: 3,
      repeatY: 3,
      normalStrength: 1.8,
      roughBase: 0.88,
      roughRange: 0.12,
      aoStrength: 0.30,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#e5cd98';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 16) {
          ctx.strokeStyle = 'rgba(160, 128, 72, 0.18)';
          ctx.lineWidth = 4;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 32) {
            const py = y + Math.sin(x * 0.04 + y * 0.1) * 4;
            if (x === 0) ctx.moveTo(x, py);
            else ctx.lineTo(x, py);
          }
          ctx.stroke();
        }
        for (let i = 0; i < 1200; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255,248,224,0.22)' : 'rgba(148,116,66,0.16)';
          ctx.fillRect(hash01(i, 4.1) * w, hash01(i, 8.2) * h, 2, 2);
        }
      },
    });
    this.textures.sand = this.pbr.sand.map;

    this.pbr.rope = buildPBRMaterialMaps({
      size: 512,
      repeatX: 2,
      repeatY: 6,
      normalStrength: 2.6,
      roughBase: 0.88,
      roughRange: 0.14,
      aoStrength: 0.50,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#5e4832';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(26, 18, 10, 0.56)';
        ctx.lineWidth = 10;
        for (let i = -w; i < w * 2; i += 28) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i + h * 0.65, h);
          ctx.stroke();
        }
      },
    });
    this.textures.rope = this.pbr.rope.map;

    // 11B. PBR V7 HD : Doublage cuivre patiné finement riveté 1024×1024 (fines plaques horizontales, ZÉRO briques brunes!)
    this.pbr.copperHull = buildPBRMaterialMaps({
      size: 1024,
      auxSize: 512,
      repeatX: 2,
      repeatY: 1,
      anisotropy: 8,
      normalStrength: 1.7,
      roughBase: 0.34,
      roughRange: 0.18,
      aoStrength: 0.36,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#5e3d28';
        ctx.fillRect(0, 0, w, h);
        const rows = 10;
        const cols = 6;
        const pw = w / cols;
        const ph = h / rows;
        for (let r = 0; r < rows; r++) {
          const xOff = (r % 2) * (pw * 0.5);
          for (let c = -1; c <= cols; c++) {
            const px = c * pw + xOff;
            const py = r * ph;
            const shade = 0.90 + hash01(c + 13, r * 7.1) * 0.18;
            ctx.fillStyle = `rgb(${Math.round(112 * shade)}, ${Math.round(72 * shade)}, ${Math.round(46 * shade)})`;
            ctx.fillRect(px + 1.5, py + 1.5, pw - 3, ph - 3);
            // Légère patine vert-de-gris subtile aux joints horizontaux
            ctx.strokeStyle = 'rgba(34, 62, 54, 0.34)';
            ctx.lineWidth = 2;
            ctx.strokeRect(px + 1, py + 1, pw - 2, ph - 2);
            // Fins rivets de cuivre
            ctx.fillStyle = 'rgba(186, 134, 88, 0.52)';
            for (let ri = 0; ri < 4; ri++) {
              ctx.beginPath();
              ctx.arc(px + 10 + (ri * (pw - 20)) / 3, py + 8, 1.8, 0, Math.PI * 2);
              ctx.arc(px + 10 + (ri * (pw - 20)) / 3, py + ph - 8, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        // Patine foncée humide à la ligne de flottaison
        const wet = ctx.createLinearGradient(0, 0, 0, h);
        wet.addColorStop(0.0, 'rgba(12, 18, 16, 0.30)');
        wet.addColorStop(0.45, 'rgba(20, 34, 28, 0.10)');
        wet.addColorStop(1.0, 'rgba(10, 14, 16, 0.38)');
        ctx.fillStyle = wet;
        ctx.fillRect(0, 0, w, h);
      },
    });

    this.pbr.crewShirtStriped = buildPBRMaterialMaps({
      size: 256,
      repeatX: 2,
      repeatY: 3,
      normalStrength: 1.4,
      roughBase: 0.86,
      roughRange: 0.12,
      aoStrength: 0.35,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#ece2cc';
        ctx.fillRect(0, 0, w, h);
        const bands = 8;
        const bh = h / bands;
        for (let i = 0; i < bands; i += 2) {
          ctx.fillStyle = '#1b3556';
          ctx.fillRect(0, i * bh, w, bh * 0.48);
        }
        for (let y = 0; y < h; y += 4) {
          ctx.fillStyle = 'rgba(0,0,0,0.05)';
          ctx.fillRect(0, y, w, 1);
        }
      },
    });

    this.pbr.sailFrigateRoyal = buildPBRMaterialMaps({
      size: 1024,
      auxSize: 256,
      repeatX: 1,
      repeatY: 1,
      anisotropy: 8,
      normalStrength: 1.8,
      roughBase: 0.88,
      roughRange: 0.10,
      aoStrength: 0.34,
      drawAlbedo: (ctx, w, h) => {
        ctx.fillStyle = '#efe5ce';
        ctx.fillRect(0, 0, w, h);
        // Bandes verticales bleu marine royales sur les côtés + coutures
        ctx.fillStyle = '#153152';
        ctx.fillRect(0, 0, w * 0.13, h);
        ctx.fillRect(w * 0.87, 0, w * 0.13, h);
        ctx.strokeStyle = '#c89b32';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.135, 0); ctx.lineTo(w * 0.135, h);
        ctx.moveTo(w * 0.865, 0); ctx.lineTo(w * 0.865, h);
        ctx.stroke();
        // Emblème couronne & ancre d'or royale au centre
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = '#173459';
        ctx.fillStyle = '#d49d28';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.21, 0, Math.PI * 2);
        ctx.stroke();
        // Croix navale dorée
        ctx.fillRect(-14, -76, 28, 152);
        ctx.fillRect(-68, -14, 136, 28);
        ctx.beginPath();
        ctx.arc(0, 0, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        // Coutures horizontales
        ctx.strokeStyle = 'rgba(65, 48, 30, 0.26)';
        ctx.lineWidth = 2;
        for (let y = h / 5; y < h; y += h / 5) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
      },
    });

    this.pbr.sailGalleonBoss = buildPBRMaterialMaps({
      size: 1024,
      auxSize: 256,
      repeatX: 1,
      repeatY: 1,
      anisotropy: 8,
      normalStrength: 1.9,
      roughBase: 0.86,
      roughRange: 0.12,
      aoStrength: 0.38,
      drawAlbedo: (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#1e0a0e');
        g.addColorStop(0.5, '#5c0e14');
        g.addColorStop(1, '#26080c');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Bordure dorée d'amiral
        ctx.strokeStyle = '#e8b642';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        // Emblème crâne doré couronné & sabres croisés
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = '#f2c44e';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(-110, -85); ctx.lineTo(110, 85);
        ctx.moveTo(110, -85); ctx.lineTo(-110, 85);
        ctx.stroke();
        ctx.fillStyle = '#f8d264';
        ctx.beginPath();
        ctx.arc(0, -14, 58, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-34, 24, 68, 36);
        ctx.fillStyle = '#24080b';
        ctx.beginPath();
        ctx.arc(-20, -14, 14, 0, Math.PI * 2);
        ctx.arc(20, -14, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      },
    });

    // 11C. MARINE ROYALE ANGLAISE (Voiles blanches 1024×1024 à grande Croix Rouge de Saint-Georges + Pavillon Anglais + Croix X plage!)
    const sailEnglishCanvas = makeCanvas(1024, 1024, (ctx, w, h) => {
      drawSailCanvasBase(ctx, w, h, 'cream');
      // Grande croix rouge Royal Navy (Saint-Georges) bordée d'un fin filet or/bleu marine
      const bw = w * 0.17;
      const bh = h * 0.17;
      ctx.fillStyle = '#142c4c';
      ctx.fillRect(w * 0.5 - bw * 0.5 - 6, 0, bw + 12, h);
      ctx.fillRect(0, h * 0.5 - bh * 0.5 - 6, w, bh + 12);
      ctx.fillStyle = '#c81c22';
      ctx.fillRect(w * 0.5 - bw * 0.5, 0, bw, h);
      ctx.fillRect(0, h * 0.5 - bh * 0.5, w, bh);
      // Couronne dorée au cœur de la croix
      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.fillStyle = '#f5ca54';
      ctx.strokeStyle = '#5c2a04';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-30, 18); ctx.lineTo(-34, -12); ctx.lineTo(-14, 2);
      ctx.lineTo(0, -24); ctx.lineTo(14, 2); ctx.lineTo(34, -12);
      ctx.lineTo(30, 18); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillRect(-30, 18, 60, 10);
      ctx.strokeRect(-30, 18, 60, 10);
      ctx.restore();
    });
    const sailEnglishMap = new THREE.CanvasTexture(sailEnglishCanvas);
    sailEnglishMap.anisotropy = 4;
    sailEnglishMap.colorSpace = THREE.SRGBColorSpace;
    this.pbr.sailEnglishRoyal = {
      map: sailEnglishMap,
      normalMap: this.pbr.sailCloth.normalMap,
      roughnessMap: this.pbr.sailCloth.roughnessMap,
      aoMap: this.pbr.sailCloth.aoMap,
    };

    const flagEnglishCanvas = makeCanvas(512, 320, (ctx, w, h) => {
      // Red Ensign Royal Navy (fond écarlate + canton Union / croix Saint-Georges blanche & rouge)
      ctx.fillStyle = '#b8181f';
      ctx.fillRect(0, 0, w, h);
      // Canton bleu marine + croix blanche + croix rouge
      const cw = w * 0.46, ch = h * 0.54;
      ctx.fillStyle = '#0e2854';
      ctx.fillRect(0, 0, cw, ch);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 22;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(cw, ch); ctx.moveTo(cw, 0); ctx.lineTo(0, ch); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cw * 0.5 - 18, 0, 36, ch);
      ctx.fillRect(0, ch * 0.5 - 18, cw, 36);
      ctx.fillStyle = '#d41b22';
      ctx.fillRect(cw * 0.5 - 10, 0, 20, ch);
      ctx.fillRect(0, ch * 0.5 - 10, cw, 20);
      // Bordure cousue or discrète
      ctx.strokeStyle = 'rgba(245, 206, 100, 0.45)';
      ctx.lineWidth = 5;
      ctx.strokeRect(4, 4, w - 8, h - 8);
    });
    const flagEnglishMap = new THREE.CanvasTexture(flagEnglishCanvas);
    flagEnglishMap.flipY = false;
    flagEnglishMap.anisotropy = 4;
    flagEnglishMap.colorSpace = THREE.SRGBColorSpace;
    this.pbr.flagEnglishRoyal = {
      map: flagEnglishMap,
      normalMap: this.pbr.sailCloth.normalMap,
      roughnessMap: this.pbr.sailCloth.roughnessMap,
      aoMap: this.pbr.sailCloth.aoMap,
    };

    // Grande Croix X rouge & or lumineuse pour l'Île Secrète au Trésor !
    const xCanvas = makeCanvas(512, 512, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.5;
      // Halo doré doux sur le sable
      const halo = ctx.createRadialGradient(cx, cy, 24, cx, cy, w * 0.47);
      halo.addColorStop(0.0, 'rgba(255, 215, 75, 0.72)');
      halo.addColorStop(0.55, 'rgba(235, 110, 24, 0.35)');
      halo.addColorStop(1.0, 'rgba(235, 110, 24, 0.0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);
      // Cercle pointillé carte au trésor
      ctx.strokeStyle = '#ffd966';
      ctx.lineWidth = 10;
      ctx.setLineDash([22, 16]);
      ctx.beginPath();
      ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // Grande croix X peinte en rouge carmin + bordure or massif
      ctx.lineCap = 'round';
      for (const [lw, col] of [[68, '#3b0b04'], [54, '#ffd24c'], [34, '#dc1f1c']]) {
        ctx.strokeStyle = col;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.22); ctx.lineTo(w * 0.78, h * 0.78);
        ctx.moveTo(w * 0.78, h * 0.22); ctx.lineTo(w * 0.22, h * 0.78);
        ctx.stroke();
      }
    });
    const xTex = new THREE.CanvasTexture(xCanvas);
    xTex.colorSpace = THREE.SRGBColorSpace;
    this.textures.treasureXMap = xTex;

    // 12. SPRITES DOUX & ÉCUME MARINE ORGANIQUE EN DENTELLE (conservés 100% compatibles)
    const makeRadialSprite = (stops) => {
      const c = makeCanvas(128, 128, (ctx, w, h) => {
        const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
        for (const [off, col] of stops) g.addColorStop(off, col);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };

    this.textures.softSmoke = makeRadialSprite([
      [0.0, 'rgba(215, 220, 226, 0.85)'],
      [0.42, 'rgba(145, 152, 160, 0.55)'],
      [0.78, 'rgba(95, 102, 110, 0.18)'],
      [1.0, 'rgba(80, 86, 94, 0.0)'],
    ]);

    this.textures.flameGlow = makeRadialSprite([
      [0.0, 'rgba(255, 252, 220, 1.0)'],
      [0.30, 'rgba(255, 188, 62, 0.92)'],
      [0.65, 'rgba(255, 92, 24, 0.42)'],
      [1.0, 'rgba(220, 40, 10, 0.0)'],
    ]);

    this.textures.foamSplash = makeRadialSprite([
      [0.0, 'rgba(255, 255, 255, 0.96)'],
      [0.45, 'rgba(220, 248, 255, 0.70)'],
      [0.80, 'rgba(176, 236, 252, 0.22)'],
      [1.0, 'rgba(176, 236, 252, 0.0)'],
    ]);

    const wakeCanvas = makeCanvas(256, 256, (ctx, w, h) => {
      const drawStreak = (x0, y0, x1, y1, rad) => {
        const steps = 26;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const x = x0 + (x1 - x0) * t + Math.sin(t * 14 + x0) * 5;
          const y = y0 + (y1 - y0) * t;
          const r = rad * (0.45 + 0.75 * Math.sin(t * Math.PI));
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, `rgba(255, 255, 255, ${(0.55 * (1 - t * 0.45)).toFixed(2)})`);
          g.addColorStop(0.55, `rgba(218, 248, 255, ${(0.28 * (1 - t * 0.5)).toFixed(2)})`);
          g.addColorStop(1, 'rgba(195, 242, 255, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      drawStreak(w * 0.5, h * 0.14, w * 0.14, h * 0.88, 26);
      drawStreak(w * 0.5, h * 0.14, w * 0.86, h * 0.88, 26);
      drawStreak(w * 0.5, h * 0.16, w * 0.5, h * 0.84, 22);
      for (let i = 0; i < 160; i++) {
        const t = ((i * 37) % 100) / 100;
        const spread = (t * 0.36 + 0.05) * w;
        const side = i % 2 === 0 ? 1 : -1;
        const x = w * 0.5 + side * spread * (0.35 + ((i * 19) % 65) / 100);
        const y = h * (0.14 + t * 0.76);
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.45 * (1 - t * 0.65)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.6 + (i % 5), 0, Math.PI * 2);
        ctx.fill();
      }
    });
    const wakeTex = new THREE.CanvasTexture(wakeCanvas);
    wakeTex.colorSpace = THREE.SRGBColorSpace;
    this.textures.wake = wakeTex;

    const harborRingCanvas = makeCanvas(256, 128, (ctx, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const sh = ctx.createRadialGradient(cx, cy, 8, cx, cy, w * 0.44);
      sh.addColorStop(0.0, 'rgba(3, 30, 46, 0.58)');
      sh.addColorStop(0.55, 'rgba(8, 62, 86, 0.32)');
      sh.addColorStop(0.84, 'rgba(130, 232, 245, 0.24)');
      sh.addColorStop(1.0, 'rgba(160, 244, 255, 0.0)');
      ctx.fillStyle = sh;
      ctx.beginPath();
      ctx.ellipse(cx, cy, w * 0.46, h * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(235, 252, 255, 0.52)';
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 8, 5, 7]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, w * 0.34, h * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    });
    const harborRingTex = new THREE.CanvasTexture(harborRingCanvas);
    harborRingTex.colorSpace = THREE.SRGBColorSpace;
    this.textures.harborWaterRing = harborRingTex;

    return this.textures;
  }

  _applyPBRSet(mat, set, { normalScale = 1.0, roughness = 1.0, metalness = null, aoIntensity = 0.72, colorHex = null } = {}) {
    mat.map = set.map;
    mat.normalMap = set.normalMap;
    mat.normalScale = new THREE.Vector2(normalScale, normalScale);
    mat.roughnessMap = set.roughnessMap;
    mat.aoMap = set.aoMap;
    mat.aoMapIntensity = aoIntensity;
    mat.roughness = roughness;
    if (metalness !== null) mat.metalness = metalness;
    if (colorHex) mat.color.set(colorHex);
  }

  applyTexturesToGlb(group) {
    this.ensure();
    const p = this.pbr;
    group.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      const m = o.material;
      const mName = m.name || '';

      if (mName.startsWith('DeckTeak') || mName.startsWith('SternFloor')) {
        this._applyPBRSet(m, p.woodDeck, { normalScale: 1.15, roughness: 0.92, aoIntensity: 0.75, colorHex: '#ffffff' });
      } else if (mName.startsWith('PalmTrunk')) {
        this._applyPBRSet(m, p.palmTrunk, { normalScale: 1.25, roughness: 0.92, aoIntensity: 0.62, colorHex: '#ffffff' });
      } else if (mName.startsWith('IslandArchAtlas')) {
        this._applyPBRSet(m, p.islandArchAtlas, { normalScale: 1.35, roughness: 0.86, aoIntensity: 0.72, colorHex: '#ffffff' });
      } else if (mName.startsWith('IslandShuttersWindow')) {
        m.map = p.islandShuttersWindow.map;
        m.emissiveMap = p.islandShuttersWindow.emissiveMap;
        m.emissive = new THREE.Color('#ffca64');
        m.emissiveIntensity = 1.30;
        m.roughness = 0.14;
        m.metalness = 0.12;
        m.color.set('#ffffff');
      } else if (mName.startsWith('HullMain') || mName.startsWith('DarkWood')) {
        this._applyPBRSet(m, p.woodHull, { normalScale: 0.88, roughness: 0.76, aoIntensity: 0.62 });
        m.envMapIntensity = 1.15;
      } else if (mName.startsWith('CopperHull')) {
        this._applyPBRSet(m, p.copperHull, { normalScale: 1.10, roughness: 0.32, metalness: 0.84, aoIntensity: 0.50, colorHex: '#ffffff' });
        m.envMapIntensity = 1.35;
      } else if (mName.startsWith('HullStripe')) {
        this._applyPBRSet(m, p.hullStripe, { normalScale: 1.05, roughness: 0.64, aoIntensity: 0.50 });
        m.envMapIntensity = 1.25;
      } else if (mName.startsWith('SailJib')) {
        this._applyPBRSet(m, p.sailJib, { normalScale: 0.75, roughness: 0.90, aoIntensity: 0.26, colorHex: '#ffffff' });
        m.side = THREE.DoubleSide;
      } else if (mName.startsWith('SailMainPlayer')) {
        this._applyPBRSet(m, p.sailMainPlayer, { normalScale: 0.82, roughness: 0.92, aoIntensity: 0.30 });
        m.side = THREE.DoubleSide;
      } else if (mName.startsWith('SailGalleonBoss')) {
        this._applyPBRSet(m, p.sailGalleonBoss, { normalScale: 0.88, roughness: 0.90, aoIntensity: 0.34, colorHex: '#ffffff' });
        m.side = THREE.DoubleSide;
      } else if (mName.startsWith('SailFrigateRoyal')) {
        this._applyPBRSet(m, p.sailFrigateRoyal, { normalScale: 0.85, roughness: 0.92, aoIntensity: 0.32, colorHex: '#ffffff' });
        m.side = THREE.DoubleSide;
      } else if (mName.startsWith('SailMainEnemy')) {
        this._applyPBRSet(m, p.sailMainEnemy, { normalScale: 0.85, roughness: 0.92, aoIntensity: 0.32, colorHex: '#ffffff' });
        m.side = THREE.DoubleSide;
      } else if (mName.startsWith('SailEnemyRed')) {
        this._applyPBRSet(m, p.sailEnemyRed, { normalScale: 0.85, roughness: 0.92, aoIntensity: 0.32, colorHex: '#ffffff' });
        m.side = THREE.DoubleSide;
      } else if (mName.startsWith('SailCloth')) {
        this._applyPBRSet(m, p.sailCloth, { normalScale: 0.82, roughness: 0.92, aoIntensity: 0.30 });
        m.side = THREE.DoubleSide;
      } else if (mName.startsWith('FlagPirate')) {
        this._applyPBRSet(m, p.flagPirate, { normalScale: 0.78, roughness: 0.92, aoIntensity: 0.42, colorHex: '#ffffff' });
        m.alphaTest = 0.45;
        m.transparent = false;
        m.side = THREE.DoubleSide;
      } else if (mName.startsWith('FlagCloth') || mName.startsWith('FortFlag')) {
        this._applyPBRSet(m, p.sailCloth, { normalScale: 0.65, roughness: 0.92, aoIntensity: 0.35 });
        m.side = THREE.DoubleSide;
      } else if (mName.startsWith('SternWindow')) {
        m.map = p.sternWindow.map;
        m.emissiveMap = p.sternWindow.emissiveMap;
        m.emissive = new THREE.Color('#ffbe58');
        m.emissiveIntensity = 1.15;
        m.roughness = 0.10;
        m.metalness = 0.22;
        m.color.set('#ffffff');
      } else if (mName.startsWith('LanternGlow')) {
        m.map = p.lanternGlass.map;
        m.emissiveMap = p.lanternGlass.map;
        m.emissive = new THREE.Color('#ffb848');
        m.emissiveIntensity = 1.55;
        m.roughness = 0.14;
        m.metalness = 0.10;
        m.color.set('#ffffff');
      } else if (mName.startsWith('LavaFlow') || mName.startsWith('LavaGlow')) {
        m.map = p.lavaFlow.map;
        m.emissiveMap = p.lavaFlow.emissiveMap;
        m.emissive = new THREE.Color('#ff6210');
        m.emissiveIntensity = 3.2;
        m.roughness = 0.36;
        m.color.set('#ffffff');
      } else if (mName.startsWith('Waterfall')) {
        m.map = p.waterfall.map;
        m.emissiveMap = p.waterfall.map;
        m.emissive = new THREE.Color('#c8f4ff');
        m.emissiveIntensity = 0.14;
        m.roughness = 0.22;
        m.transparent = true;
        m.depthWrite = false;
        m.opacity = 0.90;
        m.color.set('#ffffff');
      } else if (mName.startsWith('CliffRockVolcano')) {
        this._applyPBRSet(m, p.basaltVolcano, { normalScale: 1.75, roughness: 0.88, aoIntensity: 0.82 });
      } else if (mName.startsWith('CliffRock') || mName.startsWith('RockCoral')) {
        this._applyPBRSet(m, p.rock, { normalScale: 1.65, roughness: 0.94, aoIntensity: 0.78 });
      } else if (mName.startsWith('TowerRedStone') || mName.startsWith('TowerRed')) {
        this._applyPBRSet(m, p.towerRedStone, { normalScale: 1.45, roughness: 0.88, aoIntensity: 0.72, colorHex: '#ffffff' });
      } else if (mName.startsWith('TerracottaRoof')) {
        this._applyPBRSet(m, p.terracottaRoof, { normalScale: 1.55, roughness: 0.86, aoIntensity: 0.74, colorHex: '#ffffff' });
      } else if (mName.startsWith('FortStone') || mName.startsWith('FortDark') || mName.startsWith('TowerWhite')) {
        this._applyPBRSet(m, p.stone, { normalScale: 1.65, roughness: 0.92, aoIntensity: 0.78 });
      } else if (mName.startsWith('PalmLeaf')) {
        m.map = p.palmFrond.map;
        m.normalMap = null;
        m.roughnessMap = null;
        m.aoMap = null;
        m.roughness = 0.56;
        m.metalness = 0.0;
        m.alphaTest = 0.36;
        m.transparent = false;
        m.side = THREE.DoubleSide;
        m.color.set('#ffffff');
      } else if (mName.startsWith('IslandVeg') || mName.startsWith('TropGrass')) {
        this._applyPBRSet(m, p.veg, { normalScale: 1.25, roughness: 0.90, aoIntensity: 0.65 });
      } else if (mName.startsWith('SandGold')) {
        this._applyPBRSet(m, p.sand, { normalScale: 0.95, roughness: 0.96, aoIntensity: 0.48 });
      } else if (mName.startsWith('RopeHemp')) {
        this._applyPBRSet(m, p.rope, { normalScale: 1.15, roughness: 0.96, aoIntensity: 0.65, colorHex: '#ffffff' });
      } else if (mName.startsWith('IronDark') || mName.startsWith('BronzeDark') || mName.startsWith('FortBronze')) {
        this._applyPBRSet(m, p.iron, { normalScale: 0.95, roughness: 0.78, metalness: 0.85, aoIntensity: 0.55 });
      } else if (mName.startsWith('BrassGold') || mName.startsWith('FortGold')) {
        this._applyPBRSet(m, p.brass, { normalScale: 0.72, roughness: 0.22, metalness: 0.90, aoIntensity: 0.35 });
        m.envMapIntensity = 1.45;
      } else if (mName.startsWith('CrewSkin')) {
        this._applyPBRSet(m, p.crewSkin, { normalScale: 0.45, roughness: 0.64, aoIntensity: 0.32, colorHex: '#ffffff' });
      } else if (mName.startsWith('CrewShirtStriped')) {
        this._applyPBRSet(m, p.crewShirtStriped, { normalScale: 0.95, roughness: 0.88, aoIntensity: 0.52, colorHex: '#ffffff' });
      } else if (mName.startsWith('CrewShirt') || mName.startsWith('CrewPants') || mName.startsWith('CrewScarf')) {
        this._applyPBRSet(m, p.crewCloth, { normalScale: 1.05, roughness: 0.90, aoIntensity: 0.58 });
      } else if (mName.startsWith('CaptainCape')) {
        this._applyPBRSet(m, p.crewCloth, { normalScale: 0.90, roughness: 0.78, aoIntensity: 0.55 });
        m.side = THREE.DoubleSide;
      } else if (
        mName.startsWith('CaptainLeather') ||
        mName.startsWith('CrewLeather') ||
        mName.startsWith('CrewBoots') ||
        mName.includes('_Vest')
      ) {
        this._applyPBRSet(m, p.leather, { normalScale: 1.05, roughness: 0.84, aoIntensity: 0.60 });
      }

      m.needsUpdate = true;
    });
  }
}

export const textureBank = new ProceduralTextureBank();
