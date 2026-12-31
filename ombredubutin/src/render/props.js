// Mobilier & objets de musée HD — L'Ombre du Butin (CONTE GAMES STUDIO)
// Chaque objet est dessiné en volume (dessus + façade + reflets + ombres propres) dans la même vue plongeante
// que les salles, puis mis en cache à la définition réelle de l'écran. Unités : 1 = une tuile.

import { PROJ_K as K } from './characters.js';

export function rng(seed) {
  let a = (seed >>> 0) + 0x9e3779b9;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function lg(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (let i = 0; i < stops.length; i += 2) g.addColorStop(stops[i], stops[i + 1]);
  return g;
}
function rg(ctx, x, y, r0, r1, stops) {
  const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
  for (let i = 0; i < stops.length; i += 2) g.addColorStop(stops[i], stops[i + 1]);
  return g;
}
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}

export const MAT = {
  wood: { top: ['#9a5a30', '#7a4322'], front: ['#6e3a1c', '#3c1d0c'], line: '#2a1408' },
  dark: { top: ['#5a3420', '#40220f'], front: ['#3a1f10', '#1e0f07'], line: '#140904' },
  marble: { top: ['#f6f1e6', '#d8d0c0'], front: ['#d9d1c2', '#9c9486'], line: '#6f685c' },
  stone: { top: ['#8f97a8', '#6c7486'], front: ['#606878', '#353b49'], line: '#20242e' },
  brass: { top: ['#ffe9a6', '#d9a23e'], front: ['#c48e30', '#6e4a10'], line: '#3c2706' },
  velvet: { top: ['#b8283a', '#8c1626'], front: ['#7c1222', '#470811'], line: '#2c040a' },
  green: { top: ['#2f7a5c', '#1f5a42'], front: ['#1a4a36', '#0d2a1e'], line: '#07170f' }
};

/** Boîte en volume : empreinte au sol (x, y, w, d), hauteur h, posée à l'altitude z0. */
export function obox(ctx, x, y, w, d, h, mat, z0 = 0, r = 0.02) {
  const top = y - d / 2 - (z0 + h) * K;
  const fy = y + d / 2 - (z0 + h) * K;
  ctx.fillStyle = lg(ctx, 0, fy, 0, fy + h * K, [0, mat.front[0], 1, mat.front[1]]);
  rr(ctx, x - w / 2, fy - r, w, h * K + r, r); ctx.fill();
  ctx.fillStyle = lg(ctx, x - w / 2, top, x + w / 2, top + d, [0, mat.top[0], 1, mat.top[1]]);
  rr(ctx, x - w / 2, top, w, d, r); ctx.fill();
  ctx.strokeStyle = mat.line; ctx.lineWidth = 0.012;
  rr(ctx, x - w / 2, top, w, d + h * K, r); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 0.012;
  ctx.beginPath(); ctx.moveTo(x - w / 2 + r, fy); ctx.lineTo(x + w / 2 - r, fy); ctx.stroke();
}

/** Cylindre en volume. */
export function ocyl(ctx, x, y, rad, h, mat, z0 = 0) {
  const ty = y - (z0 + h) * K, by = y - z0 * K;
  ctx.fillStyle = lg(ctx, x - rad, 0, x + rad, 0, [0, mat.front[0], 0.35, mat.top[1], 0.6, mat.front[0], 1, mat.front[1]]);
  ctx.beginPath();
  ctx.moveTo(x - rad, ty); ctx.lineTo(x - rad, by);
  ctx.arc(x, by, rad, Math.PI, 0, true);
  ctx.lineTo(x + rad, ty); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = mat.line; ctx.lineWidth = 0.012; ctx.stroke();
  ctx.fillStyle = rg(ctx, x - rad * 0.3, ty - rad * 0.3, 0, rad * 1.3, [0, mat.top[0], 1, mat.top[1]]);
  ctx.beginPath(); ctx.arc(x, ty, rad, 0, 6.2832); ctx.fill(); ctx.stroke();
}

function goldLine(ctx, x0, y0, x1, y1, w = 0.02) {
  ctx.strokeStyle = '#6e4a10'; ctx.lineWidth = w + 0.012; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.strokeStyle = '#f1c868'; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,214,0.85)'; ctx.lineWidth = w * 0.3;
  ctx.beginPath(); ctx.moveTo(x0, y0 - w * 0.2); ctx.lineTo(x1, y1 - w * 0.2); ctx.stroke();
}
function sphere(ctx, x, y, r, cLight, cMid, cDark) {
  ctx.fillStyle = rg(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.25, [0, cLight, 0.5, cMid, 1, cDark]);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
}
function contactShadow(ctx, x, y, rx, ry, a = 0.5) {
  ctx.fillStyle = rg(ctx, 0, 0, 0, 1, [0, `rgba(4,3,8,${a})`, 0.6, `rgba(4,3,8,${a * 0.5})`, 1, 'rgba(4,3,8,0)']);
  ctx.save(); ctx.translate(x, y); ctx.scale(rx, ry);
  ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.2832); ctx.fill(); ctx.restore();
}

/** Cloche de verre brillante : parois translucides, arêtes laiton, reflets blancs nets. */
export function glassBox(ctx, x, y, w, d, h, z0) {
  const top = y - d / 2 - (z0 + h) * K;
  const fy = y + d / 2 - (z0 + h) * K;
  // paroi arrière + côtés (volume visible à travers le verre)
  ctx.fillStyle = 'rgba(150,205,235,0.10)';
  ctx.fillRect(x - w / 2, top, w, d + h * K);
  // façade : dégradé froid
  ctx.fillStyle = lg(ctx, x - w / 2, fy, x + w / 2, fy + h * K, [0, 'rgba(225,246,255,0.30)', 0.45, 'rgba(160,215,245,0.10)', 1, 'rgba(120,180,225,0.20)']);
  ctx.fillRect(x - w / 2, fy, w, h * K);
  // dessus
  ctx.fillStyle = lg(ctx, x - w / 2, top, x + w / 2, top + d, [0, 'rgba(240,252,255,0.42)', 0.5, 'rgba(170,220,250,0.12)', 1, 'rgba(200,236,255,0.26)']);
  ctx.fillRect(x - w / 2, top, w, d);
  // reflets spéculaires blancs en biais
  ctx.save();
  ctx.beginPath(); ctx.rect(x - w / 2, top, w, d + h * K); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath();
  ctx.moveTo(x - w * 0.36, fy + h * K); ctx.lineTo(x - w * 0.14, top); ctx.lineTo(x - w * 0.06, top); ctx.lineTo(x - w * 0.28, fy + h * K);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath();
  ctx.moveTo(x - w * 0.2, fy + h * K); ctx.lineTo(x + w * 0.02, top); ctx.lineTo(x + w * 0.05, top); ctx.lineTo(x - w * 0.17, fy + h * K);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.3, fy + h * K); ctx.lineTo(x + w * 0.42, fy + h * K * 0.3); ctx.lineTo(x + w * 0.46, fy + h * K * 0.3); ctx.lineTo(x + w * 0.34, fy + h * K);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // arêtes laiton
  const e = 0.022;
  goldLine(ctx, x - w / 2, top, x + w / 2, top, e);
  goldLine(ctx, x - w / 2, fy, x + w / 2, fy, e);
  goldLine(ctx, x - w / 2, fy + h * K, x + w / 2, fy + h * K, e);
  goldLine(ctx, x - w / 2, top, x - w / 2, fy + h * K, e);
  goldLine(ctx, x + w / 2, top, x + w / 2, fy + h * K, e);
  // éclats d'angle
  for (const [sx, sy] of [[x - w / 2, fy], [x + w / 2, top]]) {
    ctx.fillStyle = rg(ctx, sx, sy, 0, 0.07, [0, 'rgba(255,255,255,0.95)', 1, 'rgba(255,255,255,0)']);
    ctx.beginPath(); ctx.arc(sx, sy, 0.07, 0, 6.2832); ctx.fill();
  }
}

function plinth(ctx, w, d, h, mat = MAT.wood) {
  obox(ctx, 0, 0, w + 0.06, d + 0.06, 0.07, mat, 0);
  obox(ctx, 0, 0, w, d, h - 0.13, mat, 0.07);
  obox(ctx, 0, 0, w + 0.05, d + 0.05, 0.06, mat, h - 0.06);
  const fy = d / 2 - (h - 0.13 + 0.07) * K;
  goldLine(ctx, -w / 2 + 0.05, fy + 0.07, w / 2 - 0.05, fy + 0.07, 0.014);
  goldLine(ctx, -w / 2 + 0.05, d / 2 - 0.1 * K - 0.02, w / 2 - 0.05, d / 2 - 0.1 * K - 0.02, 0.014);
}

function marbleBust(ctx, z0, s = 1) {
  const y = -z0 * K;
  // épaules drapées
  ctx.fillStyle = lg(ctx, -0.2 * s, 0, 0.2 * s, 0, [0, '#fbf7ee', 0.55, '#ded6c6', 1, '#a39b8c']);
  ctx.beginPath();
  ctx.moveTo(-0.19 * s, y);
  ctx.bezierCurveTo(-0.2 * s, y - 0.14 * s, -0.1 * s, y - 0.2 * s, -0.045 * s, y - 0.22 * s);
  ctx.lineTo(0.045 * s, y - 0.22 * s);
  ctx.bezierCurveTo(0.1 * s, y - 0.2 * s, 0.2 * s, y - 0.14 * s, 0.19 * s, y);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7d7668'; ctx.lineWidth = 0.012; ctx.stroke();
  // plis du drapé
  ctx.strokeStyle = 'rgba(120,112,98,0.6)'; ctx.lineWidth = 0.012;
  ctx.beginPath(); ctx.moveTo(-0.11 * s, y - 0.02 * s); ctx.quadraticCurveTo(-0.02 * s, y - 0.08 * s, 0.1 * s, y - 0.14 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.05 * s, y - 0.01 * s); ctx.quadraticCurveTo(0.04 * s, y - 0.06 * s, 0.14 * s, y - 0.08 * s); ctx.stroke();
  // cou + tête sculptée (front, nez, chevelure en boucles)
  ctx.fillStyle = '#d8d0c0'; ctx.fillRect(-0.04 * s, y - 0.28 * s, 0.08 * s, 0.08 * s);
  const hy = y - 0.36 * s;
  ctx.fillStyle = rg(ctx, -0.04 * s, hy - 0.05 * s, 0.01, 0.17 * s, [0, '#ffffff', 0.55, '#e6dfd0', 1, '#a69e8f']);
  ctx.beginPath(); ctx.ellipse(0, hy, 0.105 * s, 0.125 * s, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#7d7668'; ctx.lineWidth = 0.012; ctx.stroke();
  ctx.fillStyle = '#efe8da';
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (1.02 + i * 0.16);
    ctx.beginPath(); ctx.arc(Math.cos(a) * 0.1 * s, hy + Math.sin(a) * 0.11 * s, 0.038 * s, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(125,118,104,0.7)'; ctx.lineWidth = 0.008; ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(110,102,90,0.75)'; ctx.lineWidth = 0.01;
  ctx.beginPath(); ctx.moveTo(-0.045 * s, hy - 0.005 * s); ctx.lineTo(-0.012 * s, hy); ctx.moveTo(0.045 * s, hy - 0.005 * s); ctx.lineTo(0.012 * s, hy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(-0.012 * s, hy + 0.05 * s); ctx.lineTo(0.008 * s, hy + 0.052 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.025 * s, hy + 0.08 * s); ctx.quadraticCurveTo(0, hy + 0.09 * s, 0.025 * s, hy + 0.08 * s); ctx.stroke();
}

function flame(ctx, x, y, s = 1) {
  ctx.fillStyle = rg(ctx, x, y, 0, 0.09 * s, [0, 'rgba(255,236,170,0.9)', 1, 'rgba(255,200,90,0)']);
  ctx.beginPath(); ctx.arc(x, y, 0.09 * s, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#ffd26a';
  ctx.beginPath(); ctx.moveTo(x, y - 0.06 * s); ctx.quadraticCurveTo(x + 0.03 * s, y, x, y + 0.025 * s); ctx.quadraticCurveTo(x - 0.03 * s, y, x, y - 0.06 * s); ctx.fill();
  ctx.fillStyle = '#fffbe6';
  ctx.beginPath(); ctx.ellipse(x, y, 0.011 * s, 0.022 * s, 0, 0, 6.2832); ctx.fill();
}

function candle(ctx, x, y, z, h = 0.1) {
  const by = y - z * K;
  ctx.fillStyle = lg(ctx, x - 0.02, 0, x + 0.02, 0, [0, '#fff9ea', 1, '#cfc4a8']);
  ctx.fillRect(x - 0.018, by - h * K, 0.036, h * K);
  return [x, by - h * K - 0.03];
}

// ------------------------------------------------------------------ Catalogue
// Chaque entrée : draw(ctx, rnd) dessine l'objet ; flames = points de flamme animés (x, y écran relatifs) ; tall = trié en profondeur.
export const PROPS = {
  display_case: { tall: true, shadow: [0.5, 0.3], draw(ctx, rnd) {
    plinth(ctx, 0.74, 0.56, 0.44);
    // coussin + objet d'art
    const zy = -0.44 * K;
    ctx.fillStyle = lg(ctx, 0, zy - 0.2, 0, zy + 0.2, [0, '#a8243a', 1, '#6c1022']);
    rr(ctx, -0.27, zy - 0.19, 0.54, 0.38, 0.05); ctx.fill();
    const kind = Math.floor(rnd() * 3);
    if (kind === 0) { // vase de porcelaine
      ctx.fillStyle = lg(ctx, -0.1, 0, 0.1, 0, [0, '#fdfdf8', 0.5, '#cfe0f0', 1, '#7f9cc0']);
      ctx.beginPath(); ctx.moveTo(-0.04, zy - 0.36); ctx.bezierCurveTo(-0.16, zy - 0.28, -0.15, zy - 0.06, -0.06, zy); ctx.lineTo(0.06, zy);
      ctx.bezierCurveTo(0.15, zy - 0.06, 0.16, zy - 0.28, 0.04, zy - 0.36); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#2e4f86'; ctx.lineWidth = 0.014;
      ctx.beginPath(); ctx.moveTo(-0.11, zy - 0.2); ctx.quadraticCurveTo(0, zy - 0.14, 0.11, zy - 0.2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.1, zy - 0.1); ctx.quadraticCurveTo(0, zy - 0.05, 0.1, zy - 0.1); ctx.stroke();
      goldLine(ctx, -0.045, zy - 0.36, 0.045, zy - 0.36, 0.018);
    } else if (kind === 1) { // livre ancien ouvert
      ctx.fillStyle = '#5a2e14'; rr(ctx, -0.2, zy - 0.15, 0.4, 0.22, 0.02); ctx.fill();
      ctx.fillStyle = lg(ctx, -0.18, 0, 0, 0, [0, '#f2e6c4', 1, '#d8c79a']); ctx.fillRect(-0.18, zy - 0.14, 0.18, 0.19);
      ctx.fillStyle = lg(ctx, 0, 0, 0.18, 0, [0, '#d8c79a', 1, '#f2e6c4']); ctx.fillRect(0, zy - 0.14, 0.18, 0.19);
      ctx.strokeStyle = 'rgba(70,48,24,0.6)'; ctx.lineWidth = 0.006;
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-0.16, zy - 0.11 + i * 0.032); ctx.lineTo(-0.03, zy - 0.11 + i * 0.032); ctx.moveTo(0.03, zy - 0.11 + i * 0.032); ctx.lineTo(0.16, zy - 0.11 + i * 0.032); ctx.stroke(); }
    } else { // masque doré
      ctx.fillStyle = rg(ctx, -0.03, zy - 0.22, 0.01, 0.2, [0, '#fff3b8', 0.5, '#e2ac40', 1, '#7c5210']);
      ctx.beginPath(); ctx.ellipse(0, zy - 0.17, 0.11, 0.15, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = '#2a1606';
      ctx.beginPath(); ctx.ellipse(-0.042, zy - 0.2, 0.026, 0.014, 0.2, 0, 6.2832); ctx.ellipse(0.042, zy - 0.2, 0.026, 0.014, -0.2, 0, 6.2832); ctx.fill();
    }
    glassBox(ctx, 0, 0, 0.64, 0.46, 0.5, 0.44);
  } },
  vitrine_base: { shadow: [0.56, 0.34], draw(ctx) {
    plinth(ctx, 0.8, 0.62, 0.42);
    const zy = -0.42 * K;
    ctx.fillStyle = lg(ctx, 0, zy - 0.22, 0, zy + 0.22, [0, '#b02a40', 1, '#6a0e20']);
    rr(ctx, -0.3, zy - 0.22, 0.6, 0.44, 0.06); ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,120,0.8)'; ctx.lineWidth = 0.014; rr(ctx, -0.27, zy - 0.19, 0.54, 0.38, 0.05); ctx.stroke();
    // plaque de laiton gravée
    ctx.fillStyle = lg(ctx, 0, 0.14, 0, 0.2, [0, '#ffe9a6', 1, '#b98426']); rr(ctx, -0.12, 0.31 - 0.26 * K, 0.24, 0.07, 0.01); ctx.fill();
  } },
  vitrine_glass: { draw(ctx) { glassBox(ctx, 0, 0, 0.7, 0.52, 0.56, 0.42); } },
  bust: { tall: true, shadow: [0.38, 0.24], draw(ctx) {
    plinth(ctx, 0.36, 0.34, 0.62, MAT.marble);
    marbleBust(ctx, 0.62, 1);
  } },
  statue: { tall: true, shadow: [0.42, 0.26], draw(ctx) {
    plinth(ctx, 0.5, 0.44, 0.4, MAT.marble);
    const y = -0.4 * K;
    // drapé antique
    ctx.fillStyle = lg(ctx, -0.18, 0, 0.18, 0, [0, '#fbf7ee', 0.5, '#e0d8c8', 1, '#9c9485']);
    ctx.beginPath();
    ctx.moveTo(-0.17, y); ctx.bezierCurveTo(-0.2, y - 0.3, -0.13, y - 0.55, -0.1, y - 0.66);
    ctx.lineTo(0.1, y - 0.66); ctx.bezierCurveTo(0.14, y - 0.5, 0.2, y - 0.3, 0.17, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7d7668'; ctx.lineWidth = 0.012; ctx.stroke();
    ctx.strokeStyle = 'rgba(120,112,98,0.6)'; ctx.lineWidth = 0.012;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-0.11 + i * 0.07, y - 0.5); ctx.quadraticCurveTo(-0.14 + i * 0.09, y - 0.25, -0.12 + i * 0.085, y - 0.02); ctx.stroke(); }
    // bras levé tenant une lampe
    ctx.strokeStyle = '#e8e0d0'; ctx.lineWidth = 0.055; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0.1, y - 0.62); ctx.lineTo(0.2, y - 0.74); ctx.lineTo(0.17, y - 0.9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.1, y - 0.62); ctx.lineTo(-0.16, y - 0.46); ctx.lineTo(-0.08, y - 0.36); ctx.stroke();
    ctx.save(); ctx.translate(0, y - 0.42); marbleBust(ctx, 0, 0.86); ctx.restore();
    sphere(ctx, 0.17, y - 0.94, 0.04, '#ffffff', '#e6dfd0', '#a69e8f');
  } },
  desk: { tall: true, shadow: [0.62, 0.34], draw(ctx) {
    // fauteuil derrière le bureau
    obox(ctx, 0, -0.3, 0.34, 0.2, 0.3, MAT.velvet, 0, 0.04);
    obox(ctx, 0, -0.39, 0.36, 0.07, 0.42, MAT.dark, 0.3, 0.03);
    // pieds + plateau
    obox(ctx, -0.33, 0.05, 0.2, 0.42, 0.36, MAT.dark);
    obox(ctx, 0.33, 0.05, 0.2, 0.42, 0.36, MAT.dark);
    obox(ctx, 0, 0.05, 0.92, 0.5, 0.07, MAT.wood, 0.36);
    const ty = 0.05 - 0.25 - 0.43 * K;
    ctx.fillStyle = lg(ctx, -0.36, ty, 0.36, ty + 0.4, [0, '#2f7a5c', 1, '#184c38']);
    rr(ctx, -0.36, ty + 0.06, 0.72, 0.38, 0.02); ctx.fill();
    ctx.strokeStyle = '#e6bc5c'; ctx.lineWidth = 0.012; rr(ctx, -0.34, ty + 0.08, 0.68, 0.34, 0.015); ctx.stroke();
    // papiers, plume, encrier
    ctx.save(); ctx.translate(-0.12, ty + 0.26); ctx.rotate(-0.2);
    ctx.fillStyle = '#f3ead0'; ctx.fillRect(-0.09, -0.07, 0.18, 0.14);
    ctx.strokeStyle = 'rgba(70,50,30,0.55)'; ctx.lineWidth = 0.006;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-0.07, -0.045 + i * 0.03); ctx.lineTo(0.07, -0.045 + i * 0.03); ctx.stroke(); }
    ctx.restore();
    sphere(ctx, 0.08, ty + 0.34, 0.03, '#6a7088', '#22263a', '#090a12');
    // lampe banquier : pied laiton + abat-jour vert lumineux
    goldLine(ctx, 0.24, ty + 0.24, 0.24, ty + 0.1, 0.02);
    ctx.fillStyle = lg(ctx, 0, ty + 0.02, 0, ty + 0.12, [0, '#7ff0b4', 1, '#1c7a52']);
    rr(ctx, 0.14, ty + 0.03, 0.2, 0.085, 0.04); ctx.fill();
    ctx.fillStyle = rg(ctx, 0.24, ty + 0.2, 0, 0.2, [0, 'rgba(255,240,170,0.55)', 1, 'rgba(255,240,170,0)']);
    ctx.beginPath(); ctx.arc(0.24, ty + 0.2, 0.2, 0, 6.2832); ctx.fill();
  } },
  bench: { shadow: [0.56, 0.26], draw(ctx) {
    for (const sx of [-0.36, 0.36]) obox(ctx, sx, 0, 0.07, 0.3, 0.16, MAT.brass);
    obox(ctx, 0, 0, 0.92, 0.36, 0.12, MAT.velvet, 0.16, 0.05);
    const ty = -0.18 - 0.28 * K;
    ctx.fillStyle = 'rgba(40,4,10,0.55)';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(-0.32 + i * 0.16, ty + 0.11 + j * 0.14, 0.014, 0, 6.2832); ctx.fill(); }
    ctx.strokeStyle = 'rgba(255,170,170,0.25)'; ctx.lineWidth = 0.01;
    ctx.beginPath(); ctx.moveTo(-0.4, ty + 0.05); ctx.lineTo(0.4, ty + 0.05); ctx.stroke();
  } },
  round_table: { tall: true, shadow: [0.6, 0.38], draw(ctx, rnd) {
    for (const a of [2.5, 0.64, 4.2]) { // chaises capitonnées
      const cx = Math.cos(a) * 0.4, cy = Math.sin(a) * 0.36;
      obox(ctx, cx, cy, 0.2, 0.2, 0.24, MAT.velvet, 0, 0.04);
    }
    ocyl(ctx, 0, 0.02, 0.07, 0.36, MAT.dark);
    ocyl(ctx, 0, 0.02, 0.33, 0.05, MAT.wood, 0.36);
    const ty = 0.02 - 0.41 * K;
    ctx.strokeStyle = 'rgba(240,200,104,0.7)'; ctx.lineWidth = 0.012; ctx.beginPath(); ctx.arc(0, ty, 0.27, 0, 6.2832); ctx.stroke();
    // vase de fleurs
    ocyl(ctx, 0, ty + 0.02, 0.06, 0.12, { top: ['#f6fbff', '#c6d8ea'], front: ['#dfeaf6', '#8ea4be'], line: '#56687e' });
    for (let i = 0; i < 16; i++) {
      const a = rnd() * 6.28, r = rnd() * 0.13;
      const fx = Math.cos(a) * r, fy2 = ty - 0.13 + Math.sin(a) * r * 0.7;
      ctx.fillStyle = i % 3 === 0 ? '#3f7a44' : (i % 3 === 1 ? '#f4f0ff' : '#c9a6ee');
      ctx.beginPath(); ctx.arc(fx, fy2, 0.03 + rnd() * 0.012, 0, 6.2832); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(fx - 0.008, fy2 - 0.01, 0.01, 0, 6.2832); ctx.fill();
    }
  } },
  seats_row: { shadow: [0.56, 0.3], draw(ctx) {
    for (let i = -1; i <= 1; i++) {
      const x = i * 0.3;
      obox(ctx, x, 0.06, 0.26, 0.26, 0.2, MAT.velvet, 0, 0.04);
      obox(ctx, x, -0.12, 0.26, 0.08, 0.34, MAT.velvet, 0.2, 0.04);
      ctx.fillStyle = 'rgba(255,190,190,0.2)';
      rr(ctx, x - 0.1, -0.16 - 0.54 * K + 0.02, 0.2, 0.03, 0.012); ctx.fill();
    }
    for (const x of [-0.45, -0.15, 0.15, 0.45]) obox(ctx, x, 0.03, 0.035, 0.3, 0.3, MAT.brass);
  } },
  telescope: { tall: true, shadow: [0.5, 0.3], draw(ctx) {
    ocyl(ctx, 0, 0.04, 0.3, 0.08, MAT.dark);
    ocyl(ctx, 0, 0.04, 0.06, 0.5, MAT.brass, 0.08);
    // monture + tube laiton incliné vers le ciel
    const y0 = 0.04 - 0.6 * K;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#3c2706'; ctx.lineWidth = 0.2; ctx.beginPath(); ctx.moveTo(-0.26, y0 + 0.14); ctx.lineTo(0.3, y0 - 0.42); ctx.stroke();
    ctx.strokeStyle = lg(ctx, -0.1, y0 - 0.2, 0.06, y0 - 0.04, [0, '#fff0b4', 0.4, '#dba540', 1, '#7a5212']);
    ctx.lineWidth = 0.17; ctx.beginPath(); ctx.moveTo(-0.26, y0 + 0.14); ctx.lineTo(0.3, y0 - 0.42); ctx.stroke();
    ctx.strokeStyle = '#8a5e16'; ctx.lineWidth = 0.19; ctx.lineCap = 'butt';
    for (const k of [0.12, 0.5, 0.88]) { ctx.beginPath(); ctx.moveTo(-0.26 + 0.56 * k - 0.012, y0 + 0.14 - 0.56 * k + 0.012); ctx.lineTo(-0.26 + 0.56 * k + 0.012, y0 + 0.14 - 0.56 * k - 0.012); ctx.stroke(); }
    sphere(ctx, 0.31, y0 - 0.43, 0.075, '#dff4ff', '#5d93c8', '#16284a');
    ctx.strokeStyle = '#f1c868'; ctx.lineWidth = 0.02; ctx.beginPath(); ctx.arc(0.31, y0 - 0.43, 0.08, 0, 6.2832); ctx.stroke();
    sphere(ctx, -0.29, y0 + 0.17, 0.045, '#fff0b4', '#c58e30', '#5a3a0a');
  } },
  globe: { tall: true, shadow: [0.38, 0.24], draw(ctx) {
    ocyl(ctx, 0, 0.02, 0.2, 0.06, MAT.dark);
    ocyl(ctx, 0, 0.02, 0.04, 0.3, MAT.wood, 0.06);
    const cy = 0.02 - 0.62 * K;
    sphere(ctx, 0, cy, 0.22, '#bfe6ff', '#3f7fc0', '#12264e');
    ctx.save(); ctx.beginPath(); ctx.arc(0, cy, 0.22, 0, 6.2832); ctx.clip();
    ctx.fillStyle = 'rgba(120,170,96,0.9)';
    ctx.beginPath(); ctx.ellipse(-0.08, cy - 0.05, 0.09, 0.12, 0.4, 0, 6.2832); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0.1, cy + 0.06, 0.07, 0.09, -0.5, 0, 6.2832); ctx.fill();
    ctx.fillStyle = rg(ctx, -0.08, cy - 0.1, 0, 0.14, [0, 'rgba(255,255,255,0.7)', 1, 'rgba(255,255,255,0)']);
    ctx.fillRect(-0.3, cy - 0.3, 0.6, 0.6);
    ctx.restore();
    ctx.strokeStyle = '#6e4a10'; ctx.lineWidth = 0.04; ctx.beginPath(); ctx.ellipse(0, cy, 0.25, 0.25, 0, -0.4, Math.PI + 0.4); ctx.stroke();
    ctx.strokeStyle = '#f1c868'; ctx.lineWidth = 0.024; ctx.beginPath(); ctx.ellipse(0, cy, 0.25, 0.25, 0, -0.4, Math.PI + 0.4); ctx.stroke();
  } },
  candelabra: { tall: true, shadow: [0.26, 0.16], flames: [[-0.13, -0.97 * K - 0.02], [0, -1.1 * K - 0.02], [0.13, -0.97 * K - 0.02]], draw(ctx) {
    ocyl(ctx, 0, 0, 0.13, 0.05, MAT.brass);
    ocyl(ctx, 0, 0, 0.028, 0.86, MAT.brass, 0.05);
    sphere(ctx, 0, -0.5 * K, 0.05, '#fff0b4', '#d9a23e', '#6e4a10');
    const y = -0.84 * K;
    ctx.strokeStyle = '#6e4a10'; ctx.lineWidth = 0.04; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-0.13, y - 0.02); ctx.quadraticCurveTo(-0.13, y + 0.08, 0, y + 0.05); ctx.quadraticCurveTo(0.13, y + 0.08, 0.13, y - 0.02); ctx.stroke();
    ctx.strokeStyle = '#f1c868'; ctx.lineWidth = 0.024; ctx.stroke();
    for (const [x, z] of [[-0.13, 0.87], [0, 1.0], [0.13, 0.87]]) {
      ocyl(ctx, x, 0, 0.035, 0.02, MAT.brass, z - 0.02);
      candle(ctx, x, 0, z, 0.1);
    }
  } },
  lantern: { flames: [[0, -0.05]], draw(ctx) {
    // lanterne de façade en fer forgé
    ctx.fillStyle = '#1a1612'; rr(ctx, -0.1, -0.2, 0.2, 0.3, 0.03); ctx.fill();
    ctx.fillStyle = lg(ctx, 0, -0.17, 0, 0.07, [0, '#fff3c0', 1, '#f0a83c']); rr(ctx, -0.075, -0.17, 0.15, 0.24, 0.02); ctx.fill();
    ctx.strokeStyle = '#1a1612'; ctx.lineWidth = 0.016;
    ctx.beginPath(); ctx.moveTo(0, -0.17); ctx.lineTo(0, 0.07); ctx.moveTo(-0.075, -0.05); ctx.lineTo(0.075, -0.05); ctx.stroke();
    ctx.fillStyle = '#2a221a'; ctx.beginPath(); ctx.moveTo(-0.13, -0.2); ctx.lineTo(0, -0.31); ctx.lineTo(0.13, -0.2); ctx.closePath(); ctx.fill();
    goldLine(ctx, -0.1, 0.1, 0.1, 0.1, 0.02);
  } },
  chandelier: { flames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [Math.cos(i * 0.785) * 0.42, Math.sin(i * 0.785) * 0.42 - 0.03]), draw(ctx) {
    ctx.strokeStyle = '#6e4a10'; ctx.lineWidth = 0.07; ctx.beginPath(); ctx.arc(0, 0, 0.42, 0, 6.2832); ctx.stroke();
    ctx.strokeStyle = '#f1c868'; ctx.lineWidth = 0.045; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,250,214,0.8)'; ctx.lineWidth = 0.012; ctx.beginPath(); ctx.arc(0, -0.012, 0.42, 0, 6.2832); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785;
      goldLine(ctx, 0, 0, Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0.022);
      const x = Math.cos(a) * 0.42, y = Math.sin(a) * 0.42;
      ctx.fillStyle = '#fff9ea'; ctx.fillRect(x - 0.018, y - 0.03, 0.036, 0.05);
      // pampilles de cristal
      const cx = Math.cos(a + 0.39) * 0.3, cy = Math.sin(a + 0.39) * 0.3;
      ctx.fillStyle = 'rgba(230,246,255,0.9)';
      ctx.beginPath(); ctx.moveTo(cx, cy - 0.035); ctx.lineTo(cx + 0.022, cy); ctx.lineTo(cx, cy + 0.045); ctx.lineTo(cx - 0.022, cy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.arc(cx - 0.005, cy - 0.008, 0.008, 0, 6.2832); ctx.fill();
    }
    sphere(ctx, 0, 0, 0.09, '#fff3b8', '#d9a23e', '#6e4a10');
  } },
  curtain: { tall: true, shadow: [0.56, 0.2], draw(ctx, rnd) {
    const top = -1.12 * K, bot = 0.06;
    // tombé de velours à gros plis
    const n = 7;
    for (let i = 0; i < n; i++) {
      const x0 = -0.42 + (i / n) * 0.84, w = 0.84 / n;
      ctx.fillStyle = lg(ctx, x0, 0, x0 + w, 0, [0, '#5c0c18', 0.35, '#c22c40', 0.6, '#9a1a2c', 1, '#4a0812']);
      ctx.beginPath();
      ctx.moveTo(x0, top + 0.05); ctx.lineTo(x0 + w, top + 0.05);
      ctx.lineTo(x0 + w, bot - 0.02 + (i % 2) * 0.02); ctx.quadraticCurveTo(x0 + w / 2, bot + 0.03, x0, bot - 0.02 + ((i + 1) % 2) * 0.02);
      ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(30,2,6,0.7)'; ctx.lineWidth = 0.012; ctx.strokeRect(-0.42, top + 0.05, 0.84, bot - top - 0.07);
    // lambrequin doré + embrasses à glands
    ctx.fillStyle = lg(ctx, 0, top - 0.02, 0, top + 0.14, [0, '#8c1626', 1, '#5a0c18']);
    ctx.beginPath(); ctx.moveTo(-0.46, top - 0.02); ctx.lineTo(0.46, top - 0.02); ctx.lineTo(0.46, top + 0.1);
    for (let i = 5; i >= 0; i--) ctx.quadraticCurveTo(-0.46 + (i + 0.5) * 0.1533, top + 0.2, -0.46 + i * 0.1533, top + 0.1);
    ctx.closePath(); ctx.fill();
    goldLine(ctx, -0.5, top - 0.02, 0.5, top - 0.02, 0.035);
    sphere(ctx, -0.5, top - 0.02, 0.04, '#fff0b4', '#d9a23e', '#6e4a10');
    sphere(ctx, 0.5, top - 0.02, 0.04, '#fff0b4', '#d9a23e', '#6e4a10');
    ctx.strokeStyle = '#f1c868'; ctx.lineWidth = 0.014;
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-0.46 + (i + 0.5) * 0.1533, top + 0.15); ctx.lineTo(-0.46 + (i + 0.5) * 0.1533, top + 0.2); ctx.stroke(); }
  } },
  wardrobe: { tall: true, shadow: [0.56, 0.3], draw(ctx) {
    obox(ctx, 0, 0, 0.84, 0.46, 1.1, MAT.wood, 0, 0.02);
    obox(ctx, 0, 0, 0.9, 0.5, 0.07, MAT.dark, 1.1, 0.02);
    const fy = 0.23 - 1.1 * K;
    // deux portes à panneaux moulurés
    for (const sx of [-0.2, 0.2]) {
      ctx.strokeStyle = '#2a1408'; ctx.lineWidth = 0.014;
      rr(ctx, sx - 0.17, fy + 0.05, 0.34, 1.1 * K - 0.1, 0.02); ctx.stroke();
      ctx.fillStyle = lg(ctx, sx - 0.13, 0, sx + 0.13, 0, [0, '#8a4c26', 0.5, '#6a3618', 1, '#52260e']);
      rr(ctx, sx - 0.13, fy + 0.09, 0.26, 1.1 * K * 0.42, 0.02); ctx.fill();
      rr(ctx, sx - 0.13, fy + 0.09 + 1.1 * K * 0.48, 0.26, 1.1 * K * 0.32, 0.02); ctx.fill();
      ctx.strokeStyle = 'rgba(255,214,150,0.3)'; ctx.lineWidth = 0.008;
      rr(ctx, sx - 0.13, fy + 0.09, 0.26, 1.1 * K * 0.42, 0.02); ctx.stroke();
    }
    sphere(ctx, -0.035, fy + 0.4, 0.022, '#fff0b4', '#d9a23e', '#6e4a10');
    sphere(ctx, 0.035, fy + 0.4, 0.022, '#fff0b4', '#d9a23e', '#6e4a10');
    goldLine(ctx, -0.4, fy + 0.012, 0.4, fy + 0.012, 0.016);
  } },
  alcove: { tall: true, shadow: [0.56, 0.2], draw(ctx) {
    // niche de pierre voûtée, intérieur dans l'ombre
    const top = -1.15 * K;
    ctx.fillStyle = lg(ctx, -0.45, 0, 0.45, 0, [0, '#a9a294', 0.5, '#8a8376', 1, '#5c564c']);
    ctx.beginPath(); ctx.moveTo(-0.45, 0.1); ctx.lineTo(-0.45, top + 0.25); ctx.quadraticCurveTo(-0.45, top - 0.06, 0, top - 0.08); ctx.quadraticCurveTo(0.45, top - 0.06, 0.45, top + 0.25); ctx.lineTo(0.45, 0.1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3a352e'; ctx.lineWidth = 0.014; ctx.stroke();
    ctx.fillStyle = lg(ctx, 0, top, 0, 0.1, [0, '#0c0d16', 1, '#1c1d2a']);
    ctx.beginPath(); ctx.moveTo(-0.3, 0.1); ctx.lineTo(-0.3, top + 0.3); ctx.quadraticCurveTo(-0.3, top + 0.08, 0, top + 0.07); ctx.quadraticCurveTo(0.3, top + 0.08, 0.3, top + 0.3); ctx.lineTo(0.3, 0.1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,210,0.35)'; ctx.lineWidth = 0.012;
    ctx.beginPath(); ctx.moveTo(-0.4, top + 0.25); ctx.quadraticCurveTo(-0.4, top - 0.02, 0, top - 0.04); ctx.stroke();
    // clé de voûte + socles
    obox(ctx, 0, 0.08, 0.96, 0.1, 0.06, MAT.stone, 0, 0.01);
    ctx.fillStyle = '#c2bbac'; ctx.beginPath(); ctx.moveTo(-0.05, top - 0.09); ctx.lineTo(0.05, top - 0.09); ctx.lineTo(0.035, top + 0.06); ctx.lineTo(-0.035, top + 0.06); ctx.closePath(); ctx.fill();
  } },
  pillar: { tall: true, shadow: [0.36, 0.22], draw(ctx) {
    obox(ctx, 0, 0, 0.5, 0.44, 0.1, MAT.marble);
    ocyl(ctx, 0, 0, 0.19, 1.1, MAT.marble, 0.1);
    ctx.strokeStyle = 'rgba(120,112,98,0.45)'; ctx.lineWidth = 0.014;
    for (const x of [-0.11, -0.04, 0.04, 0.11]) { ctx.beginPath(); ctx.moveTo(x, -0.1 * K + 0.15); ctx.lineTo(x, -1.2 * K + 0.02); ctx.stroke(); }
    obox(ctx, 0, 0, 0.5, 0.44, 0.09, MAT.marble, 1.2);
  } },
  bell: { tall: true, shadow: [0.3, 0.18], draw(ctx) {
    ocyl(ctx, 0, 0, 0.14, 0.04, MAT.dark);
    ocyl(ctx, 0, 0, 0.035, 0.4, MAT.dark, 0.04);
    ocyl(ctx, 0, 0, 0.22, 0.04, MAT.wood, 0.44);
    const y = -0.48 * K;
    ctx.fillStyle = lg(ctx, -0.09, 0, 0.09, 0, [0, '#fff3b8', 0.45, '#e0ac42', 1, '#7a5212']);
    ctx.beginPath(); ctx.moveTo(-0.1, y); ctx.quadraticCurveTo(-0.08, y - 0.07, -0.05, y - 0.13); ctx.quadraticCurveTo(0, y - 0.17, 0.05, y - 0.13); ctx.quadraticCurveTo(0.08, y - 0.07, 0.1, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3c2706'; ctx.lineWidth = 0.012; ctx.stroke();
    ctx.fillStyle = '#4a2a12'; rr(ctx, -0.014, y - 0.24, 0.028, 0.09, 0.012); ctx.fill();
    sphere(ctx, 0, y - 0.25, 0.022, '#fff0b4', '#d9a23e', '#6e4a10');
  } },
  clock: { tall: true, shadow: [0.3, 0.2], draw(ctx) {
    obox(ctx, 0, 0, 0.4, 0.3, 0.12, MAT.dark);
    obox(ctx, 0, 0, 0.32, 0.24, 0.7, MAT.wood, 0.12);
    obox(ctx, 0, 0, 0.42, 0.3, 0.36, MAT.dark, 0.82);
    const fy = 0.15 - 1.18 * K;
    ctx.fillStyle = '#f6efdc'; ctx.beginPath(); ctx.arc(0, fy + 0.12, 0.085, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = '#f1c868'; ctx.lineWidth = 0.02; ctx.stroke();
    ctx.strokeStyle = '#2a1408'; ctx.lineWidth = 0.012; ctx.beginPath(); ctx.moveTo(0, fy + 0.12); ctx.lineTo(0, fy + 0.06); ctx.moveTo(0, fy + 0.12); ctx.lineTo(0.04, fy + 0.13); ctx.stroke();
    ctx.fillStyle = 'rgba(10,6,4,0.8)'; rr(ctx, -0.09, fy + 0.28, 0.18, 0.3, 0.02); ctx.fill();
    goldLine(ctx, 0, fy + 0.3, 0.02, fy + 0.5, 0.012);
    sphere(ctx, 0.02, fy + 0.52, 0.035, '#fff0b4', '#d9a23e', '#6e4a10');
  } },
  gramophone: { tall: true, shadow: [0.34, 0.22], draw(ctx) {
    ocyl(ctx, 0, 0, 0.05, 0.36, MAT.dark);
    obox(ctx, 0, 0, 0.44, 0.4, 0.05, MAT.wood, 0.36);
    obox(ctx, 0, 0.02, 0.3, 0.26, 0.1, MAT.dark, 0.41);
    const y = 0.02 - 0.51 * K;
    ctx.fillStyle = '#16121a'; ctx.beginPath(); ctx.ellipse(0, y - 0.02, 0.11, 0.09, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#b02a40'; ctx.beginPath(); ctx.arc(0, y - 0.02, 0.03, 0, 6.2832); ctx.fill();
    // grand pavillon de laiton
    ctx.fillStyle = lg(ctx, 0.02, y - 0.5, 0.34, y - 0.2, [0, '#fff3b8', 0.5, '#e0ac42', 1, '#7a5212']);
    ctx.beginPath(); ctx.moveTo(0.08, y - 0.06); ctx.quadraticCurveTo(0.1, y - 0.3, 0.02, y - 0.46); ctx.quadraticCurveTo(0.2, y - 0.56, 0.36, y - 0.4); ctx.quadraticCurveTo(0.2, y - 0.3, 0.13, y - 0.05); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3c2706'; ctx.lineWidth = 0.012; ctx.stroke();
    ctx.fillStyle = '#5a3a0a'; ctx.beginPath(); ctx.ellipse(0.19, y - 0.44, 0.15, 0.07, -0.25, 0, 6.2832); ctx.fill();
    ctx.fillStyle = rg(ctx, 0.19, y - 0.44, 0, 0.12, [0, '#2a1806', 1, '#a97524']); ctx.beginPath(); ctx.ellipse(0.19, y - 0.44, 0.12, 0.05, -0.25, 0, 6.2832); ctx.fill();
  } },
  // ---- Butins secondaires (petits trésors) ----
  loot_purse: { draw(ctx) {
    ctx.fillStyle = rg(ctx, -0.04, -0.04, 0.01, 0.2, [0, '#c98a4a', 0.6, '#8a5222', 1, '#4a2a0e']);
    ctx.beginPath(); ctx.moveTo(-0.05, -0.12); ctx.bezierCurveTo(-0.2, -0.04, -0.17, 0.13, 0, 0.13); ctx.bezierCurveTo(0.17, 0.13, 0.2, -0.04, 0.05, -0.12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2a1606'; ctx.lineWidth = 0.014; ctx.stroke();
    ctx.fillStyle = '#8a5222'; ctx.beginPath(); ctx.moveTo(-0.07, -0.12); ctx.lineTo(-0.1, -0.2); ctx.lineTo(0.1, -0.2); ctx.lineTo(0.07, -0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
    goldLine(ctx, -0.07, -0.12, 0.07, -0.12, 0.022);
    for (const [x, y] of [[-0.02, -0.21], [0.045, -0.2], [0.11, 0.1]]) sphere(ctx, x, y, 0.035, '#fff6c4', '#f0b83c', '#8a5a0c');
  } },
  loot_chalice: { draw(ctx) {
    ctx.fillStyle = lg(ctx, -0.12, 0, 0.12, 0, [0, '#fff3b8', 0.45, '#e6b248', 1, '#7a5212']);
    ctx.beginPath(); ctx.moveTo(-0.13, -0.2); ctx.quadraticCurveTo(-0.12, -0.03, -0.025, -0.01); ctx.lineTo(-0.025, 0.07); ctx.lineTo(-0.09, 0.13); ctx.lineTo(0.09, 0.13); ctx.lineTo(0.025, 0.07); ctx.lineTo(0.025, -0.01); ctx.quadraticCurveTo(0.12, -0.03, 0.13, -0.2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3c2706'; ctx.lineWidth = 0.014; ctx.stroke();
    ctx.fillStyle = '#5a3a0a'; ctx.beginPath(); ctx.ellipse(0, -0.2, 0.13, 0.035, 0, 0, 6.2832); ctx.fill();
    sphere(ctx, 0, -0.1, 0.03, '#ffd0d6', '#d83a54', '#6a0c1e');
    sphere(ctx, -0.07, -0.12, 0.02, '#d8fff0', '#2fc890', '#0a5a3c');
    sphere(ctx, 0.07, -0.12, 0.02, '#d8fff0', '#2fc890', '#0a5a3c');
  } },
  loot_gem: { draw(ctx) {
    const pts = [[0, -0.19], [0.13, -0.1], [0.16, 0.02], [0, 0.18], [-0.16, 0.02], [-0.13, -0.1]];
    ctx.fillStyle = lg(ctx, -0.16, -0.19, 0.16, 0.18, [0, '#c8ffe8', 0.4, '#2fe0a0', 1, '#0a6a48']);
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#063a28'; ctx.lineWidth = 0.014; ctx.stroke();
    ctx.strokeStyle = 'rgba(230,255,244,0.7)'; ctx.lineWidth = 0.01;
    ctx.beginPath(); ctx.moveTo(-0.13, -0.1); ctx.lineTo(-0.05, 0); ctx.lineTo(0, 0.18); ctx.moveTo(0.13, -0.1); ctx.lineTo(0.05, 0); ctx.lineTo(0, 0.18); ctx.moveTo(-0.05, 0); ctx.lineTo(0.05, 0); ctx.moveTo(-0.05, 0); ctx.lineTo(0, -0.19); ctx.lineTo(0.05, 0); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.moveTo(-0.09, -0.09); ctx.lineTo(-0.02, -0.14); ctx.lineTo(-0.045, -0.03); ctx.closePath(); ctx.fill();
  } },
  loot_statuette: { draw(ctx) {
    obox(ctx, 0, 0.1, 0.2, 0.14, 0.05, MAT.dark);
    ctx.fillStyle = lg(ctx, -0.08, 0, 0.08, 0, [0, '#fff3b8', 0.45, '#e0ac42', 1, '#7a5212']);
    ctx.beginPath(); ctx.moveTo(-0.07, 0.06); ctx.quadraticCurveTo(-0.09, -0.06, -0.035, -0.1); ctx.lineTo(0.035, -0.1); ctx.quadraticCurveTo(0.09, -0.06, 0.07, 0.06); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3c2706'; ctx.lineWidth = 0.012; ctx.stroke();
    sphere(ctx, 0, -0.15, 0.05, '#fff6c4', '#e6b248', '#7a5212');
    ctx.strokeStyle = '#e6b248'; ctx.lineWidth = 0.03; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0.05, -0.08); ctx.lineTo(0.11, -0.16); ctx.stroke();
  } },
  loot_scroll: { draw(ctx) {
    ctx.save(); ctx.rotate(-0.35);
    ctx.fillStyle = lg(ctx, 0, -0.07, 0, 0.07, [0, '#fbf2d6', 0.6, '#e6d6a8', 1, '#b89e68']);
    rr(ctx, -0.16, -0.065, 0.32, 0.13, 0.05); ctx.fill();
    ctx.strokeStyle = '#6a4e22'; ctx.lineWidth = 0.012; ctx.stroke();
    for (const x of [-0.16, 0.16]) { ctx.fillStyle = '#d8c48e'; ctx.beginPath(); ctx.ellipse(x, 0, 0.03, 0.065, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#b02a40'; ctx.fillRect(-0.03, -0.068, 0.06, 0.136);
    ctx.restore();
    sphere(ctx, 0.005, 0.02, 0.035, '#ff8a98', '#c81e3a', '#5a0816');
  } },
  loot_astrolabe: { draw(ctx) {
    sphere(ctx, 0, 0, 0.17, '#fff3b8', '#d9a23e', '#6e4a10');
    ctx.fillStyle = '#16264a'; ctx.beginPath(); ctx.arc(0, 0, 0.12, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = '#f1c868'; ctx.lineWidth = 0.014;
    ctx.beginPath(); ctx.arc(0, 0, 0.08, 0, 6.2832); ctx.moveTo(-0.12, 0); ctx.lineTo(0.12, 0); ctx.moveTo(0, -0.12); ctx.lineTo(0, 0.12); ctx.stroke();
    goldLine(ctx, -0.08, 0.06, 0.09, -0.07, 0.016);
    sphere(ctx, 0, -0.2, 0.03, '#fff3b8', '#d9a23e', '#6e4a10');
  } },
  loot_mask: { draw(ctx) {
    ctx.fillStyle = lg(ctx, -0.18, -0.1, 0.18, 0.1, [0, '#fff3b8', 0.5, '#e6b248', 1, '#8a5a12']);
    ctx.beginPath(); ctx.moveTo(-0.19, -0.07); ctx.quadraticCurveTo(0, -0.15, 0.19, -0.07); ctx.quadraticCurveTo(0.2, 0.08, 0.07, 0.09); ctx.quadraticCurveTo(0, 0.02, -0.07, 0.09); ctx.quadraticCurveTo(-0.2, 0.08, -0.19, -0.07); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3c2706'; ctx.lineWidth = 0.012; ctx.stroke();
    ctx.fillStyle = '#1a1006';
    ctx.beginPath(); ctx.ellipse(-0.085, -0.02, 0.045, 0.026, 0.25, 0, 6.2832); ctx.ellipse(0.085, -0.02, 0.045, 0.026, -0.25, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#d83a54'; ctx.beginPath(); ctx.moveTo(0.16, -0.1); ctx.quadraticCurveTo(0.26, -0.26, 0.2, -0.3); ctx.quadraticCurveTo(0.16, -0.2, 0.12, -0.11); ctx.closePath(); ctx.fill();
    sphere(ctx, 0, -0.085, 0.02, '#d8fff0', '#2fc890', '#0a5a3c');
  } }
};

export const LOOT_SPRITE = { purse: 'loot_purse', chalice: 'loot_chalice', gem: 'loot_gem', statuette: 'loot_statuette', scroll: 'loot_scroll', astrolabe: 'loot_astrolabe', mask: 'loot_mask' };
export const DECOR_SPRITE = { desk: 'desk', bench: 'bench', round_table: 'round_table', display_case: 'display_case', statue: 'statue', bust: 'bust', seats_row: 'seats_row', telescope: 'telescope', globe: 'globe', candelabra: 'candelabra', lantern: 'lantern', chandelier: 'chandelier' };
export const HIDE_SPRITE = { curtain: 'curtain', wardrobe: 'wardrobe', alcove: 'alcove', pillar: 'pillar' };
export const LURE_SPRITE = { bell: 'bell', clock: 'clock', gramophone: 'gramophone' };

const SPR_W = 2.0, SPR_H = 2.3, SPR_OX = 1.0, SPR_OY = 1.75; // boîte du sprite en tuiles, origine = point au sol

/** Cache de sprites à la définition réelle (px par tuile). */
export class PropCache {
  constructor() { this.map = new Map(); this.ppt = 0; }
  setScale(ppt) {
    if (Math.abs(ppt - this.ppt) > 0.01) { this.map.clear(); this.ppt = ppt; }
  }
  get(name, variant = 0) {
    const key = `${name}|${variant}`;
    let s = this.map.get(key);
    if (s) return s;
    const def = PROPS[name];
    if (!def) return null;
    const c = document.createElement('canvas');
    c.width = Math.ceil(SPR_W * this.ppt);
    c.height = Math.ceil(SPR_H * this.ppt);
    const g = c.getContext('2d');
    g.scale(this.ppt, this.ppt);
    g.translate(SPR_OX, SPR_OY);
    g.lineJoin = 'round';
    def.draw(g, rng(variant * 977 + name.length * 131 + 7));
    s = { canvas: c, def };
    this.map.set(key, s);
    return s;
  }
  /** Dessine le sprite avec son point au sol en (x, y), en unités tuile. */
  draw(ctx, name, x, y, variant = 0, scale = 1) {
    const s = this.get(name, variant);
    if (!s) return null;
    ctx.drawImage(s.canvas, x - SPR_OX * scale, y - SPR_OY * scale, SPR_W * scale, SPR_H * scale);
    return s;
  }
}

export { contactShadow, flame, lg, rg, rr, goldLine, sphere };
