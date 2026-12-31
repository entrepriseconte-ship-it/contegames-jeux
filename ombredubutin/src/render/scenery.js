// Décors HD précalculés — L'Ombre du Butin (CONTE GAMES STUDIO)
// Salles en vraie vue plongeante : parquets posés lame par lame, marbres veinés, tapis d'un seul tenant,
// murs en volume (corniche + façade lambrissée, tableaux, appliques, fenêtres), jardin nocturne,
// puis éclairage physique : carte de lumière chaude (bougies, appliques, lustres) + clair de lune, ombres douces.

import { PROJ_K as K } from './characters.js';
import { rng, lg, rg, rr, goldLine, sphere, contactShadow, PROPS, DECOR_SPRITE, HIDE_SPRITE, LURE_SPRITE } from './props.js';

export const CAP_UP = 0.34;   // débord de la corniche vers le nord
export const FACE_H = 0.70;   // hauteur visible d'une façade de mur
const LM = 12;                // définition de la carte de lumière (px par tuile)

export const STYLES = {
  1: { floor: 'chevron', wood: ['#a8672f', '#935726', '#b87838', '#84491f', '#9c5c2a'], wall: '#d8c39a', wall2: '#b79c6e', wains: '#efe5cc', cap: '#2a3850', capHi: '#4a5d7e', trim: '#e2b552', motif: 'damask', rug: ['#8a1c2a', '#e0b860', '#f3e2b4', '#3a2a5c'], ext: 'garden', guard: 'guard_blue', amb: [0.34, 0.36, 0.52] },
  2: { floor: 'checker', marble: ['#ece6d8', '#b9b2a6'], wall: '#7a2632', wall2: '#58161f', wains: '#3c2418', cap: '#2e2430', capHi: '#584858', trim: '#e0b458', motif: 'stripes', rug: ['#7a1826', '#e5bc5b', '#f3e2b4', '#1f3a5c'], ext: 'garden', guard: 'guard_crimson', amb: [0.36, 0.37, 0.52] },
  3: { floor: 'planks', wood: ['#7a5a40', '#6a4c34', '#86664a', '#5c402a', '#73543c'], wall: '#2f5a48', wall2: '#1d3c30', wains: '#4a3020', cap: '#2e2824', capHi: '#5a5048', trim: '#d2a44e', motif: 'damask', rug: ['#1f4b43', '#dcb14e', '#efe0b0', '#6a1c26'], ext: 'garden', guard: 'guard_crimson', amb: [0.33, 0.35, 0.50] },
  4: { floor: 'celestial', marble: ['#27406c', '#1c3058'], wall: '#27386a', wall2: '#172448', wains: '#101a36', cap: '#1a2440', capHi: '#3c4f80', trim: '#f0c860', motif: 'stars', rug: ['#5c1829', '#f2ca5c', '#f6e6b8', '#1c2c5c'], ext: 'garden', guard: 'guard_blue', amb: [0.36, 0.40, 0.60] },
  5: { floor: 'checker', marble: ['#eaf2fa', '#b4c8de'], wall: '#b8cfe6', wall2: '#8eabc8', wains: '#eef4fa', cap: '#2c4260', capHi: '#5a7aa4', trim: '#eef4fb', motif: 'damask', rug: ['#1f3d6e', '#f4d374', '#f8eecf', '#7a1c30'], ext: 'snow', guard: 'guard_winter', amb: [0.40, 0.44, 0.62] },
  6: { floor: 'chevron', wood: ['#6a3620', '#58290f', '#7a4226', '#4a2210', '#633018'], wall: '#1f6a52', wall2: '#124836', wains: '#3a2014', cap: '#2a1c18', capHi: '#5a4034', trim: '#f0c457', motif: 'deco', rug: ['#115443', '#f3c655', '#f6e8b6', '#7a1c26'], ext: 'garden', guard: 'guard_crimson', amb: [0.34, 0.35, 0.50] },
  7: { floor: 'chevron', wood: ['#70301f', '#5c2416', '#7e3a26', '#4c1c12', '#66291a'], wall: '#e6d2a4', wall2: '#c4a870', wains: '#8a1c28', cap: '#33161c', capHi: '#6a3038', trim: '#f4c85a', motif: 'deco', rug: ['#9a1626', '#ffd366', '#f8e8b8', '#3a1430'], ext: 'garden', guard: 'guard_crimson', amb: [0.36, 0.34, 0.48] },
  8: { floor: 'planks', wood: ['#7c4826', '#6a3a1a', '#8a5430', '#5a3014', '#734222'], wall: '#6a3a22', wall2: '#4a2412', wains: '#3a1c0e', cap: '#24201e', capHi: '#4c4440', trim: '#dfa944', motif: 'plain', rug: ['#19355c', '#e9be54', '#f2e2b4', '#6a1c26'], ext: 'rails', guard: 'guard_blue', amb: [0.33, 0.34, 0.50] },
  9: { floor: 'planks', wood: ['#8a6038', '#74502c', '#987044', '#644424', '#805a34'], wall: '#e4e8ea', wall2: '#aeb8c0', wains: '#22405c', cap: '#1a2c3c', capHi: '#3c5870', trim: '#d8a647', motif: 'plain', rug: ['#16424a', '#eab84f', '#f2e4b6', '#6a1c26'], ext: 'sea', guard: 'guard_naval', amb: [0.34, 0.38, 0.54] },
  10: { floor: 'mosaic', marble: ['#e0d6c0', '#39485e'], wall: '#56305e', wall2: '#381c40', wains: '#241428', cap: '#22202e', capHi: '#4a4660', trim: '#ffd360', motif: 'deco', rug: ['#561b48', '#ffda70', '#f8eac0', '#1c3c5c'], ext: 'plaza', guard: 'guard_blue', amb: [0.36, 0.36, 0.54] }
};

function hash2(x, y, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(h, k, to = [0, 0, 0]) {
  const c = hexToRgb(h);
  return `rgb(${Math.round(c[0] + (to[0] - c[0]) * k)},${Math.round(c[1] + (to[1] - c[1]) * k)},${Math.round(c[2] + (to[2] - c[2]) * k)})`;
}
const WHITE = [255, 255, 255];

// ============================================================ SOLS
function paintFloor(ctx, S) {
  const { st, bx0, by0, bx1, by1, rnd } = S;
  const w = bx1 - bx0 + 1, h = by1 - by0 + 1;
  if (st.floor === 'chevron') {
    const c = 0.5, pw = 0.17;
    ctx.fillStyle = st.wood[3]; ctx.fillRect(bx0, by0, w, h);
    for (let i = 0; i * c < w; i++) {
      const x0 = bx0 + i * c, x1 = x0 + c, s = i % 2 === 0 ? 1 : -1;
      for (let y = by0 - c - pw; y < by0 + h + c; y += pw) {
        const tone = st.wood[Math.floor(rnd() * st.wood.length)];
        const ya = y + (s > 0 ? 0 : c), yb = y + (s > 0 ? c : 0);
        ctx.fillStyle = lg(ctx, x0, ya, x1, yb, [0, mix(tone, 0.08 * rnd(), WHITE), 1, mix(tone, 0.14 * rnd())]);
        ctx.beginPath(); ctx.moveTo(x0, ya); ctx.lineTo(x1, yb); ctx.lineTo(x1, yb + pw); ctx.lineTo(x0, ya + pw); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(30,14,6,0.55)'; ctx.lineWidth = 0.012; ctx.stroke();
        if (rnd() < 0.5) { // fil du bois
          ctx.strokeStyle = 'rgba(40,18,6,0.22)'; ctx.lineWidth = 0.008;
          ctx.beginPath(); ctx.moveTo(x0 + 0.04, ya + pw * 0.5 + (yb - ya) * 0.08); ctx.lineTo(x1 - 0.04, yb + pw * 0.5 - (yb - ya) * 0.08); ctx.stroke();
        }
      }
      ctx.strokeStyle = 'rgba(24,10,4,0.5)'; ctx.lineWidth = 0.014;
      ctx.beginPath(); ctx.moveTo(x0, by0); ctx.lineTo(x0, by0 + h); ctx.stroke();
    }
    // vernis : léger voile brillant
    ctx.fillStyle = lg(ctx, bx0, by0, bx0 + w, by0 + h, [0, 'rgba(255,236,190,0.07)', 0.5, 'rgba(255,236,190,0)', 1, 'rgba(255,236,190,0.05)']);
    ctx.fillRect(bx0, by0, w, h);
  } else if (st.floor === 'planks') {
    const pw = 0.2;
    for (let i = 0; i * pw < w; i++) {
      const x0 = bx0 + i * pw;
      let y = by0 - rnd() * 1.6;
      while (y < by0 + h) {
        const len = 1.4 + rnd() * 1.4;
        const tone = st.wood[Math.floor(rnd() * st.wood.length)];
        ctx.fillStyle = lg(ctx, x0, 0, x0 + pw, 0, [0, mix(tone, 0.1, WHITE), 0.5, tone, 1, mix(tone, 0.14)]);
        ctx.fillRect(x0, y, pw, len);
        ctx.strokeStyle = 'rgba(26,12,5,0.6)'; ctx.lineWidth = 0.012; ctx.strokeRect(x0, y, pw, len);
        ctx.fillStyle = 'rgba(20,10,4,0.55)';
        ctx.beginPath(); ctx.arc(x0 + pw * 0.3, y + 0.05, 0.011, 0, 6.2832); ctx.arc(x0 + pw * 0.7, y + 0.05, 0.011, 0, 6.2832); ctx.fill();
        if (rnd() < 0.6) {
          ctx.strokeStyle = 'rgba(40,18,6,0.2)'; ctx.lineWidth = 0.008;
          ctx.beginPath(); ctx.moveTo(x0 + pw * (0.3 + rnd() * 0.4), y + 0.1); ctx.lineTo(x0 + pw * (0.3 + rnd() * 0.4), y + len - 0.1); ctx.stroke();
        }
        y += len;
      }
    }
  } else {
    // dalles de marbre veinées (damier, céleste, mosaïque)
    const n = st.floor === 'celestial' ? 1 : 2;
    const sz = 1 / n;
    for (let j = 0; j < h * n; j++) {
      for (let i = 0; i < w * n; i++) {
        const x = bx0 + i * sz, y = by0 + j * sz;
        const base = st.marble[(i + j) % 2 === 0 || st.floor === 'celestial' ? 0 : 1];
        const k = rnd();
        ctx.fillStyle = lg(ctx, x, y, x + sz, y + sz, [0, mix(base, 0.1 + 0.06 * k, WHITE), 1, mix(base, 0.1 * k)]);
        ctx.fillRect(x, y, sz, sz);
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, sz, sz); ctx.clip();
        const dark = hexToRgb(base)[0] < 120;
        for (let v = 0; v < 2; v++) { // veines
          ctx.strokeStyle = dark ? `rgba(190,210,255,${0.10 + rnd() * 0.12})` : `rgba(90,84,96,${0.10 + rnd() * 0.14})`;
          ctx.lineWidth = 0.008 + rnd() * 0.012;
          const sx = x + rnd() * sz, sy = y - 0.05;
          ctx.beginPath(); ctx.moveTo(sx, sy);
          ctx.bezierCurveTo(sx + (rnd() - 0.5) * sz, y + sz * 0.3, sx + (rnd() - 0.5) * sz, y + sz * 0.7, sx + (rnd() - 0.5) * sz * 1.4, y + sz + 0.05);
          ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = st.floor === 'celestial' || st.floor === 'mosaic' ? 'rgba(236,196,96,0.55)' : 'rgba(40,36,44,0.4)';
        ctx.lineWidth = st.floor === 'celestial' ? 0.018 : 0.01;
        ctx.strokeRect(x, y, sz, sz);
        if (st.floor === 'celestial' || st.floor === 'mosaic') {
          ctx.fillStyle = '#f0c860';
          ctx.beginPath(); ctx.moveTo(x, y - 0.045); ctx.lineTo(x + 0.045, y); ctx.lineTo(x, y + 0.045); ctx.lineTo(x - 0.045, y); ctx.closePath(); ctx.fill();
        }
        // poli : reflet doux
        ctx.fillStyle = rg(ctx, x + sz * 0.3, y + sz * 0.28, 0, sz * 0.5, [0, 'rgba(255,255,255,0.10)', 1, 'rgba(255,255,255,0)']);
        ctx.fillRect(x, y, sz, sz);
      }
    }
  }
}

function paintCreaky(ctx, x, y, st, rnd) {
  // dalle descellée / lame qui grince : fissures nettes, lisibles sans être criardes
  ctx.save();
  ctx.beginPath(); ctx.rect(x + 0.04, y + 0.04, 0.92, 0.92); ctx.clip();
  ctx.fillStyle = 'rgba(20,10,6,0.10)'; ctx.fillRect(x, y, 1, 1);
  ctx.strokeStyle = 'rgba(12,6,3,0.85)'; ctx.lineWidth = 0.022; ctx.lineJoin = 'round';
  for (let k = 0; k < 2; k++) {
    let px = x + 0.1 + rnd() * 0.2, py = y + 0.2 + k * 0.42 + rnd() * 0.1;
    ctx.beginPath(); ctx.moveTo(px, py);
    for (let i = 0; i < 5; i++) { px += 0.14 + rnd() * 0.06; py += (rnd() - 0.5) * 0.2; ctx.lineTo(px, py); }
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,214,140,0.5)'; ctx.lineWidth = 0.014;
  ctx.strokeRect(x + 0.07, y + 0.07, 0.86, 0.86);
  ctx.fillStyle = 'rgba(255,220,150,0.75)';
  for (const [dx, dy] of [[0.12, 0.12], [0.88, 0.12], [0.12, 0.88], [0.88, 0.88]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, 0.022, 0, 6.2832); ctx.fill(); }
  ctx.restore();
}

// ============================================================ TAPIS D'UN SEUL TENANT
function rugRects(S) {
  const { g, gw, gh } = S;
  const used = new Set();
  const out = [];
  const is = (x, y) => g(x, y) === ',' && !used.has(x + y * 64);
  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      if (!is(x, y)) continue;
      let w = 1; while (is(x + w, y)) w++;
      let h = 1;
      outer: for (;;) { for (let i = 0; i < w; i++) if (!is(x + i, y + h)) break outer; h++; }
      // préférer la bande verticale si elle couvre davantage
      let h2 = 1; while (is(x, y + h2)) h2++;
      let w2 = 1;
      outer2: for (;;) { for (let j = 0; j < h2; j++) if (!is(x + w2, y + j)) break outer2; w2++; }
      if (w2 * h2 > w * h) { w = w2; h = h2; }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) used.add(x + i + (y + j) * 64);
      out.push({ x, y, w, h });
    }
  }
  return out;
}

function paintRug(ctx, r, st, rnd) {
  const [field, gold, cream, accent] = st.rug;
  const m = 0.06;
  const x = r.x + m, y = r.y + m, w = r.w - 2 * m, h = r.h - 2 * m;
  const vertical = h >= w;
  // ombre portée douce du tapis sur le sol
  ctx.fillStyle = 'rgba(6,3,2,0.34)'; rr(ctx, x + 0.03, y + 0.05, w, h, 0.05); ctx.fill();
  // franges aux deux petits côtés
  ctx.strokeStyle = cream; ctx.lineWidth = 0.014;
  ctx.beginPath();
  if (vertical) { for (let fx = x + 0.03; fx < x + w - 0.01; fx += 0.035) { ctx.moveTo(fx, y - 0.045); ctx.lineTo(fx, y + 0.01); ctx.moveTo(fx, y + h - 0.01); ctx.lineTo(fx, y + h + 0.045); } }
  else { for (let fy = y + 0.03; fy < y + h - 0.01; fy += 0.035) { ctx.moveTo(x - 0.045, fy); ctx.lineTo(x + 0.01, fy); ctx.moveTo(x + w - 0.01, fy); ctx.lineTo(x + w + 0.045, fy); } }
  ctx.stroke();
  // champ + bordures tissées
  ctx.fillStyle = mix(field, 0.25); rr(ctx, x, y, w, h, 0.03); ctx.fill();
  const b1 = 0.05, b2 = Math.min(0.2, Math.min(w, h) * 0.2);
  ctx.fillStyle = gold; ctx.fillRect(x + b1, y + b1, w - 2 * b1, h - 2 * b1);
  ctx.fillStyle = accent; ctx.fillRect(x + b1 + 0.02, y + b1 + 0.02, w - 2 * b1 - 0.04, h - 2 * b1 - 0.04);
  ctx.fillStyle = lg(ctx, x, y, x + w, y + h, [0, mix(field, 0.1, WHITE), 0.5, field, 1, mix(field, 0.18)]);
  ctx.fillRect(x + b2, y + b2, w - 2 * b2, h - 2 * b2);
  ctx.strokeStyle = gold; ctx.lineWidth = 0.014; ctx.strokeRect(x + b2, y + b2, w - 2 * b2, h - 2 * b2);
  ctx.strokeStyle = cream; ctx.lineWidth = 0.008; ctx.strokeRect(x + b2 + 0.035, y + b2 + 0.035, w - 2 * b2 - 0.07, h - 2 * b2 - 0.07);
  // frise de losanges dans la bordure
  const bandMid = (b1 + 0.02 + b2) / 2;
  ctx.fillStyle = cream;
  const lozenge = (cx, cy, s) => { ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.lineTo(cx + s, cy); ctx.lineTo(cx, cy + s); ctx.lineTo(cx - s, cy); ctx.closePath(); ctx.fill(); };
  const sB = Math.min(0.03, (b2 - b1) * 0.3);
  const nx = Math.max(2, Math.round((w - 2 * b2) / 0.16)), ny = Math.max(2, Math.round((h - 2 * b2) / 0.16));
  for (let i = 0; i <= nx; i++) { const cx = x + b2 + (i / nx) * (w - 2 * b2); lozenge(cx, y + bandMid, sB); lozenge(cx, y + h - bandMid, sB); }
  for (let j = 0; j <= ny; j++) { const cy = y + b2 + (j / ny) * (h - 2 * b2); lozenge(x + bandMid, cy, sB); lozenge(x + w - bandMid, cy, sB); }
  // médaillons floraux du champ (répartis selon la taille, jamais coupés)
  ctx.save();
  ctx.beginPath(); ctx.rect(x + b2 + 0.04, y + b2 + 0.04, w - 2 * b2 - 0.08, h - 2 * b2 - 0.08); ctx.clip();
  const fw = w - 2 * b2, fh = h - 2 * b2;
  const long = Math.max(fw, fh), short = Math.min(fw, fh);
  const count = Math.max(1, Math.round(long / Math.max(1.5, short * 1.15)));
  for (let k = 0; k < count; k++) {
    const t = (k + 0.5) / count;
    const cx = vertical ? x + w / 2 : x + b2 + t * fw;
    const cy = vertical ? y + b2 + t * fh : y + h / 2;
    const R = Math.min(short * 0.42, (long / count) * 0.42);
    ctx.fillStyle = mix(accent, 0.05);
    ctx.beginPath(); ctx.moveTo(cx, cy - R); ctx.quadraticCurveTo(cx + R * 0.55, cy - R * 0.55, cx + R, cy); ctx.quadraticCurveTo(cx + R * 0.55, cy + R * 0.55, cx, cy + R);
    ctx.quadraticCurveTo(cx - R * 0.55, cy + R * 0.55, cx - R, cy); ctx.quadraticCurveTo(cx - R * 0.55, cy - R * 0.55, cx, cy - R); ctx.fill();
    ctx.strokeStyle = gold; ctx.lineWidth = 0.016; ctx.stroke();
    for (let p = 0; p < 8; p++) {
      const a = p * 0.785;
      ctx.fillStyle = p % 2 ? cream : gold;
      ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * R * 0.42, cy + Math.sin(a) * R * 0.42, R * 0.2, R * 0.085, a, 0, 6.2832); ctx.fill();
    }
    ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(cx, cy, R * 0.15, 0, 6.2832); ctx.fill();
    ctx.fillStyle = field; ctx.beginPath(); ctx.arc(cx, cy, R * 0.07, 0, 6.2832); ctx.fill();
  }
  // semis de fleurons
  for (let i = 0; i < Math.round(fw * fh * 5); i++) {
    const cx = x + b2 + 0.08 + rnd() * (fw - 0.16), cy = y + b2 + 0.08 + rnd() * (fh - 0.16);
    ctx.fillStyle = i % 2 ? 'rgba(244,222,160,0.5)' : 'rgba(255,255,255,0.16)';
    lozenge(cx, cy, 0.022);
  }
  // trame du tissage
  ctx.strokeStyle = 'rgba(0,0,0,0.07)'; ctx.lineWidth = 0.006;
  ctx.beginPath(); for (let ly = y; ly < y + h; ly += 0.03) { ctx.moveTo(x, ly); ctx.lineTo(x + w, ly); } ctx.stroke();
  ctx.restore();
}

function paintCompass(ctx, cx, cy, R) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = rg(ctx, 0, 0, 0, R, [0, 'rgba(20,34,70,0.9)', 1, 'rgba(14,24,52,0.9)']);
  ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.2832); ctx.fill();
  for (const [r, w] of [[R, 0.05], [R * 0.84, 0.02], [R * 0.44, 0.02]]) {
    ctx.strokeStyle = '#7a5212'; ctx.lineWidth = w + 0.014; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.stroke();
    ctx.strokeStyle = '#f0c860'; ctx.lineWidth = w; ctx.stroke();
  }
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, long = k % 4 === 0, mid = k % 2 === 0;
    const L = long ? R * 0.8 : mid ? R * 0.6 : R * 0.4, wd = long ? R * 0.11 : R * 0.07;
    ctx.save(); ctx.rotate(a);
    ctx.fillStyle = '#f6e7c0'; ctx.beginPath(); ctx.moveTo(0, -L); ctx.lineTo(wd, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = long ? '#d9a23e' : '#6f8fc8'; ctx.beginPath(); ctx.moveTo(0, -L); ctx.lineTo(-wd, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#f0c860';
  for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12; ctx.beginPath(); ctx.arc(Math.cos(a) * R * 0.92, Math.sin(a) * R * 0.92, 0.02, 0, 6.2832); ctx.fill(); }
  sphere(ctx, 0, 0, R * 0.07, '#fff3b8', '#d9a23e', '#6e4a10');
  ctx.restore();
}

// ============================================================ EXTÉRIEUR NOCTURNE
function paintFlagstones(ctx, x, y, w, h, rnd, tone = [118, 126, 142]) {
  ctx.fillStyle = 'rgb(38,42,52)'; ctx.fillRect(x, y, w, h);
  const rows = Math.max(1, Math.round(h / 0.34));
  const rh = h / rows;
  for (let j = 0; j < rows; j++) {
    let cx = x - rnd() * 0.3;
    while (cx < x + w) {
      const sw = 0.36 + rnd() * 0.4;
      const k = 0.78 + rnd() * 0.36;
      const x0 = Math.max(x, cx) + 0.012, x1 = Math.min(x + w, cx + sw) - 0.012;
      if (x1 - x0 > 0.04) {
        ctx.fillStyle = lg(ctx, x0, y + j * rh, x1, y + (j + 1) * rh, [0, `rgb(${tone[0] * k + 14 | 0},${tone[1] * k + 14 | 0},${tone[2] * k + 14 | 0})`, 1, `rgb(${tone[0] * k * 0.8 | 0},${tone[1] * k * 0.8 | 0},${tone[2] * k * 0.8 | 0})`]);
        rr(ctx, x0, y + j * rh + 0.012, x1 - x0, rh - 0.024, 0.03); ctx.fill();
      }
      cx += sw;
    }
  }
}

function paintShrub(ctx, x, y, s, rnd, snow) {
  // massif d'hortensias : feuillage découpé + grappes de petites fleurs (jamais une simple boule)
  contactShadow(ctx, x + 0.06 * s, y + 0.12 * s, 0.62 * s, 0.36 * s, 0.55);
  for (let i = 0; i < 26; i++) {
    const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 0.42 * s;
    const lx = x + Math.cos(a) * r, ly = y + Math.sin(a) * r * 0.72 - 0.06 * s;
    const k = rnd();
    ctx.fillStyle = snow ? `rgb(${150 + k * 60 | 0},${176 + k * 50 | 0},${190 + k * 50 | 0})` : `rgb(${30 + k * 34 | 0},${78 + k * 54 | 0},${44 + k * 30 | 0})`;
    ctx.beginPath(); ctx.ellipse(lx, ly, 0.13 * s, 0.07 * s, a, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(8,24,12,0.5)'; ctx.lineWidth = 0.008; ctx.stroke();
  }
  const heads = 4 + Math.floor(rnd() * 3);
  const palette = snow ? [[236, 244, 252], [214, 228, 246]] : [[196, 204, 250], [240, 214, 244], [248, 248, 255], [170, 196, 248]];
  for (let hI = 0; hI < heads; hI++) {
    const a = rnd() * 6.28, r = rnd() * 0.28 * s;
    const hx = x + Math.cos(a) * r, hy = y + Math.sin(a) * r * 0.7 - 0.1 * s;
    const col = palette[Math.floor(rnd() * palette.length)];
    for (let p = 0; p < 14; p++) {
      const pa = rnd() * 6.28, pr = Math.sqrt(rnd()) * 0.1 * s;
      const k = 0.8 + rnd() * 0.2;
      ctx.fillStyle = `rgb(${col[0] * k | 0},${col[1] * k | 0},${col[2] * k | 0})`;
      ctx.beginPath(); ctx.arc(hx + Math.cos(pa) * pr, hy + Math.sin(pa) * pr * 0.8, 0.028 * s, 0, 6.2832); ctx.fill();
    }
  }
}

function paintHedge(ctx, x, y, w, h, rnd, snow) {
  contactShadow(ctx, x + w / 2 + 0.1, y + h / 2 + 0.16, w * 0.62, h * 0.62, 0.5);
  const top = y - 0.3 * K;
  ctx.fillStyle = snow ? '#5c7684' : '#173d27'; rr(ctx, x, top + 0.14, w, h + 0.1, 0.14); ctx.fill();
  ctx.fillStyle = lg(ctx, x, top, x + w, top + h, [0, snow ? '#dfeaf4' : '#3f7a4a', 1, snow ? '#a9bfd0' : '#235634']);
  rr(ctx, x, top, w, h, 0.14); ctx.fill();
  const n = Math.round(w * h * 60);
  for (let i = 0; i < n; i++) {
    const lx = x + 0.05 + rnd() * (w - 0.1), ly = top + 0.04 + rnd() * (h - 0.08);
    const k = rnd();
    ctx.fillStyle = snow ? `rgba(${220 + k * 30 | 0},${232 + k * 20 | 0},255,0.8)` : `rgba(${40 + k * 50 | 0},${96 + k * 60 | 0},${52 + k * 30 | 0},0.9)`;
    ctx.beginPath(); ctx.ellipse(lx, ly, 0.05, 0.026, rnd() * 3.14, 0, 6.2832); ctx.fill();
  }
}

function paintLampPost(ctx, x, y) {
  contactShadow(ctx, x + 0.04, y + 0.06, 0.26, 0.15, 0.6);
  ctx.fillStyle = '#14161c'; ctx.beginPath(); ctx.ellipse(x, y, 0.1, 0.07, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#0c0e12'; ctx.lineWidth = 0.07; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 1.25 * K); ctx.stroke();
  ctx.strokeStyle = '#3a4050'; ctx.lineWidth = 0.02; ctx.beginPath(); ctx.moveTo(x - 0.016, y); ctx.lineTo(x - 0.016, y - 1.25 * K); ctx.stroke();
  const ly = y - 1.36 * K;
  ctx.fillStyle = '#16181e'; rr(ctx, x - 0.11, ly - 0.15, 0.22, 0.26, 0.03); ctx.fill();
  ctx.fillStyle = lg(ctx, 0, ly - 0.12, 0, ly + 0.09, [0, '#fff6cc', 1, '#f2ac40']); rr(ctx, x - 0.08, ly - 0.12, 0.16, 0.2, 0.02); ctx.fill();
  ctx.fillStyle = '#16181e'; ctx.beginPath(); ctx.moveTo(x - 0.14, ly - 0.14); ctx.lineTo(x, ly - 0.26); ctx.lineTo(x + 0.14, ly - 0.14); ctx.closePath(); ctx.fill();
}

function paintExterior(ctx, S) {
  const { st, P, gw, gh, bx0, by0, bx1, by1, rnd, isVoid, entry } = S;
  const X0 = -P, Y0 = -P, WW = gw + 2 * P, HH = gh + 2 * P;
  const ext = st.ext;
  const snow = ext === 'snow';
  const base = ext === 'sea' ? '#1c5a6c' : ext === 'rails' ? '#5a5458' : snow ? '#c6d6e8' : ext === 'plaza' ? '#6a7080' : '#3a6a46';
  ctx.fillStyle = base; ctx.fillRect(X0, Y0, WW, HH);
  // matière du terrain : touffes, graviers, vaguelettes
  const n = Math.round(WW * HH * 14);
  for (let i = 0; i < n; i++) {
    const x = X0 + rnd() * WW, y = Y0 + rnd() * HH, k = rnd();
    if (ext === 'sea') {
      ctx.strokeStyle = `rgba(${150 + k * 80 | 0},${220 + k * 30 | 0},255,${0.10 + k * 0.16})`; ctx.lineWidth = 0.02;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 0.2, y - 0.07, x + 0.42, y); ctx.stroke();
    } else if (ext === 'rails' || ext === 'plaza') {
      ctx.fillStyle = `rgba(${k > 0.5 ? 210 : 20},${k > 0.5 ? 205 : 18},${k > 0.5 ? 200 : 22},${0.10 + rnd() * 0.14})`;
      ctx.beginPath(); ctx.ellipse(x, y, 0.035 + rnd() * 0.03, 0.025, rnd() * 3, 0, 6.2832); ctx.fill();
    } else {
      ctx.strokeStyle = snow ? `rgba(255,255,255,${0.2 + k * 0.3})` : `rgba(${60 + k * 70 | 0},${120 + k * 70 | 0},${60 + k * 40 | 0},${0.35 + k * 0.3})`;
      ctx.lineWidth = 0.014;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 0.06, y - 0.05 - rnd() * 0.05); ctx.stroke();
    }
  }
  for (let i = 0; i < WW * HH * 0.6; i++) { // grandes nuances douces
    const x = X0 + rnd() * WW, y = Y0 + rnd() * HH, r = 0.5 + rnd() * 1.2;
    ctx.fillStyle = rg(ctx, x, y, 0, r, [0, rnd() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.10)', 1, 'rgba(0,0,0,0)']);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
  }

  if (ext === 'rails') {
    for (const rx of [bx0 - 2.2, bx1 + 3.2]) {
      for (let y = Y0; y < Y0 + HH; y += 0.46) { ctx.fillStyle = lg(ctx, 0, y, 0, y + 0.2, [0, '#6a4a30', 1, '#3c2816']); ctx.fillRect(rx - 0.75, y, 1.5, 0.2); }
      for (const dx of [-0.52, 0.52]) {
        ctx.fillStyle = '#1c1e24'; ctx.fillRect(rx + dx - 0.06, Y0, 0.12, HH);
        ctx.fillStyle = lg(ctx, rx + dx - 0.04, 0, rx + dx + 0.04, 0, [0, '#e8eef6', 0.5, '#8e98a8', 1, '#4a5260']); ctx.fillRect(rx + dx - 0.04, Y0, 0.08, HH);
      }
    }
  }

  // dallage : terrasse autour du bâtiment + allée devant la porte
  const tone = ext === 'sea' ? [150, 110, 72] : snow ? [176, 190, 208] : [118, 126, 142];
  if (ext !== 'rails') {
    for (let y = by0 - 1; y <= by1 + 1; y++) for (let x = bx0 - 1; x <= bx1 + 1; x++) {
      if (!isVoid(x, y)) continue;
      let near = false;
      for (let dy = -1; dy <= 1 && !near; dy++) for (let dx = -1; dx <= 1; dx++) if (!isVoid(x + dx, y + dy)) { near = true; break; }
      if (near) paintFlagstones(ctx, x, y, 1, 1, rnd, tone);
    }
  }
  const north = entry.y <= by0;
  if (ext !== 'sea') {
    const pw = 1.9, px = entry.x + 0.5 - pw / 2;
    if (north) paintFlagstones(ctx, px, Y0, pw, entry.y - Y0, rnd, [138, 140, 150]);
    else paintFlagstones(ctx, px, entry.y + 1, pw, Y0 + HH - entry.y - 1, rnd, [138, 140, 150]);
    // perron : trois marches larges devant la porte
    const sy = north ? entry.y - 0.75 : entry.y + 1;
    for (let k = 0; k < 3; k++) {
      const wS = 1.5 + k * 0.28, yy = north ? sy + (2 - k) * 0.25 : sy + k * 0.25;
      ctx.fillStyle = lg(ctx, 0, yy, 0, yy + 0.25, [0, '#c8ccd6', 0.75, '#9aa0ae', 1, '#585e6c']);
      rr(ctx, entry.x + 0.5 - wS / 2, yy, wS, 0.25, 0.03); ctx.fill();
      ctx.strokeStyle = 'rgba(20,22,30,0.6)'; ctx.lineWidth = 0.012; ctx.stroke();
    }
  }

  // ombre portée du bâtiment sur le jardin
  ctx.fillStyle = rg(ctx, 0, 0, 0, 1, [0, 'rgba(2,4,10,0.55)', 0.7, 'rgba(2,4,10,0.4)', 1, 'rgba(2,4,10,0)']);
  ctx.save(); ctx.translate((bx0 + bx1 + 1) / 2 + 0.5, (by0 + by1 + 1) / 2 + 0.7); ctx.scale((bx1 - bx0 + 1) * 0.72, (by1 - by0 + 1) * 0.66);
  ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.2832); ctx.fill(); ctx.restore();

  const lamps = [];
  if (ext === 'garden' || ext === 'snow' || ext === 'plaza') {
    // haies taillées de part et d'autre + massifs fleuris au pied des murs
    const hx0 = bx0 - 2.9, hx1 = bx1 + 2.1;
    for (let y = by0 - 0.4; y < by1 + 1; y += 3.1) {
      const len = Math.min(2.5, by1 + 1.2 - y);
      if (len > 0.8) { paintHedge(ctx, hx0, y, 0.8, len, rnd, snow); paintHedge(ctx, hx1, y, 0.8, len, rnd, snow); }
    }
    const fy = north ? by0 - 2.7 : by1 + 2.9;
    for (let x = bx0 - 2.9; x < bx1 + 2.6; x += 3.2) {
      const len = Math.min(2.6, bx1 + 2.9 - x);
      if (len > 0.9 && (x + len < entry.x - 0.8 || x > entry.x + 1.8)) paintHedge(ctx, x, fy, len, 0.78, rnd, snow);
    }
    for (let y = by0 + 1; y <= by1; y += 3) {
      paintShrub(ctx, bx0 - 1.45, y + 0.5, 0.95 + rnd() * 0.2, rnd, snow);
      paintShrub(ctx, bx1 + 2.45, y + 1.4, 0.95 + rnd() * 0.2, rnd, snow);
    }
    for (let x = bx0 + 0.5; x <= bx1 + 0.5; x += 2.6) {
      if (Math.abs(x - entry.x - 0.5) > 1.7) paintShrub(ctx, x, north ? by0 - 1.2 : by1 + 2.05, 0.9 + rnd() * 0.2, rnd, snow);
    }
  }
  if (ext !== 'sea') {
    const ly = north ? entry.y - 1.5 : entry.y + 2.35;
    for (const dx of [-1.25, 2.25]) { paintLampPost(ctx, entry.x + dx, ly); lamps.push({ x: entry.x + dx, y: ly - 0.2, hy: ly - 1.36 * K }); }
    const fx = bx0 - 2.0, fx2 = bx1 + 3.0, my = (by0 + by1) / 2;
    if (ext !== 'rails') for (const [lx, ly2] of [[fx, my - 2], [fx2, my + 2.5]]) { paintLampPost(ctx, lx, ly2); lamps.push({ x: lx, y: ly2 - 0.2, hy: ly2 - 1.36 * K }); }
  }
  return lamps;
}

// ============================================================ MURS EN VOLUME
function paintFace(ctx, x, y, S, opts) {
  // façade intérieure d'un mur (vue depuis la salle) : papier peint, cimaise dorée, lambris, plinthe
  const { st } = S;
  const y0 = y + 1 - FACE_H, h = FACE_H;
  const split = y0 + h * 0.56;
  ctx.fillStyle = lg(ctx, 0, y0, 0, split, [0, mix(st.wall, 0.32), 0.25, st.wall, 1, mix(st.wall, 0.06, WHITE)]);
  ctx.fillRect(x, y0, 1.001, split - y0);
  // motif du papier peint
  ctx.save(); ctx.beginPath(); ctx.rect(x, y0 + 0.03, 1, split - y0 - 0.03); ctx.clip();
  if (st.motif === 'damask' || st.motif === 'deco') {
    ctx.fillStyle = st.motif === 'deco' ? 'rgba(244,206,110,0.32)' : 'rgba(255,255,255,0.13)';
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) {
      const cx = x + (i + (j % 2) * 0.5) * 0.25, cy = y0 + 0.08 + j * 0.13;
      ctx.beginPath(); ctx.moveTo(cx, cy - 0.045); ctx.quadraticCurveTo(cx + 0.03, cy, cx, cy + 0.045); ctx.quadraticCurveTo(cx - 0.03, cy, cx, cy - 0.045); ctx.fill();
    }
  } else if (st.motif === 'stripes') {
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    for (let i = 0; i < 5; i++) ctx.fillRect(x + i * 0.2, y0, 0.1, split - y0);
  } else if (st.motif === 'stars') {
    ctx.fillStyle = 'rgba(246,214,120,0.75)';
    for (let i = 0; i < 6; i++) { const cx = x + hash2(x, y, i) * 0.96 + 0.02, cy = y0 + 0.05 + hash2(y, x, i + 9) * (split - y0 - 0.1), r = 0.012 + hash2(x + i, y, 3) * 0.014; ctx.beginPath(); ctx.moveTo(cx, cy - r * 2); ctx.lineTo(cx + r * 0.5, cy - r * 0.5); ctx.lineTo(cx + r * 2, cy); ctx.lineTo(cx + r * 0.5, cy + r * 0.5); ctx.lineTo(cx, cy + r * 2); ctx.lineTo(cx - r * 0.5, cy + r * 0.5); ctx.lineTo(cx - r * 2, cy); ctx.lineTo(cx - r * 0.5, cy - r * 0.5); ctx.closePath(); ctx.fill(); }
  }
  ctx.restore();
  // lambris bas à panneaux moulurés
  ctx.fillStyle = lg(ctx, 0, split, 0, y + 1, [0, mix(st.wains, 0.04, WHITE), 1, mix(st.wains, 0.28)]);
  ctx.fillRect(x, split, 1.001, y + 1 - split);
  for (const px of [0.06, 0.53]) {
    ctx.strokeStyle = mix(st.wains, 0.4); ctx.lineWidth = 0.014; ctx.strokeRect(x + px, split + 0.06, 0.41, y + 1 - split - 0.13);
    ctx.strokeStyle = mix(st.wains, 0.3, WHITE); ctx.lineWidth = 0.008;
    ctx.beginPath(); ctx.moveTo(x + px + 0.012, split + 0.06 + (y + 1 - split - 0.13)); ctx.lineTo(x + px + 0.012, split + 0.072); ctx.lineTo(x + px + 0.41, split + 0.072); ctx.stroke();
  }
  goldLine(ctx, x, split, x + 1, split, 0.022);
  ctx.fillStyle = mix(st.wains, 0.6); ctx.fillRect(x, y + 1 - 0.045, 1.001, 0.045);
  // ombre sous la corniche + occlusion au pied
  ctx.fillStyle = lg(ctx, 0, y0, 0, y0 + 0.14, [0, 'rgba(4,4,12,0.55)', 1, 'rgba(4,4,12,0)']); ctx.fillRect(x, y0, 1.001, 0.14);
  if (opts.left) { ctx.fillStyle = lg(ctx, x, 0, x + 0.16, 0, [0, 'rgba(4,4,12,0.5)', 1, 'rgba(4,4,12,0)']); ctx.fillRect(x, y0, 0.16, h); }
  if (opts.right) { ctx.fillStyle = lg(ctx, x + 1, 0, x + 0.84, 0, [0, 'rgba(4,4,12,0.5)', 1, 'rgba(4,4,12,0)']); ctx.fillRect(x + 0.84, y0, 0.16, h); }
}

function paintWindowOnFace(ctx, x, y, S) {
  const y0 = y + 1 - FACE_H;
  const wx = x + 0.16, ww = 0.68, wy = y0 + 0.05, wh = FACE_H - 0.2;
  // embrasure + ciel de nuit + lune
  ctx.fillStyle = '#1a140e'; rr(ctx, wx - 0.035, wy - 0.03, ww + 0.07, wh + 0.07, 0.04); ctx.fill();
  ctx.fillStyle = lg(ctx, 0, wy, 0, wy + wh, [0, '#0e1a40', 0.55, '#27407e', 1, '#5a78b4']);
  ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx, wy + 0.16); ctx.quadraticCurveTo(wx, wy, wx + ww / 2, wy); ctx.quadraticCurveTo(wx + ww, wy, wx + ww, wy + 0.16); ctx.lineTo(wx + ww, wy + wh); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = rg(ctx, wx + ww * 0.66, wy + 0.15, 0, 0.3, [0, 'rgba(236,244,255,0.95)', 0.2, 'rgba(200,222,255,0.5)', 1, 'rgba(160,190,255,0)']);
  ctx.fillRect(wx, wy, ww, wh);
  ctx.fillStyle = '#f4f8ff'; ctx.beginPath(); ctx.arc(wx + ww * 0.66, wy + 0.15, 0.05, 0, 6.2832); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(wx + hash2(x, y, i) * ww, wy + hash2(y, x, i) * wh * 0.7, 0.008, 0, 6.2832); ctx.fill(); }
  // reflet de vitre
  ctx.fillStyle = 'rgba(255,255,255,0.20)'; ctx.beginPath(); ctx.moveTo(wx + 0.05, wy + wh); ctx.lineTo(wx + 0.28, wy); ctx.lineTo(wx + 0.36, wy); ctx.lineTo(wx + 0.13, wy + wh); ctx.closePath(); ctx.fill();
  ctx.restore();
  // petits bois dorés
  goldLine(ctx, wx + ww / 2, wy + 0.01, wx + ww / 2, wy + wh, 0.022);
  goldLine(ctx, wx, wy + wh * 0.38, wx + ww, wy + wh * 0.38, 0.018);
  goldLine(ctx, wx, wy + wh * 0.7, wx + ww, wy + wh * 0.7, 0.018);
  ctx.strokeStyle = '#f1c868'; ctx.lineWidth = 0.028;
  ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx, wy + 0.16); ctx.quadraticCurveTo(wx, wy, wx + ww / 2, wy); ctx.quadraticCurveTo(wx + ww, wy, wx + ww, wy + 0.16); ctx.lineTo(wx + ww, wy + wh); ctx.stroke();
  // rideaux de velours retenus sur les côtés
  for (const sd of [0, 1]) {
    const cx0 = sd ? wx + ww - 0.1 : wx - 0.06;
    ctx.fillStyle = lg(ctx, cx0, 0, cx0 + 0.16, 0, [0, '#5c0c18', 0.4, '#b82a3e', 1, '#5c0c18']);
    ctx.beginPath(); ctx.moveTo(cx0, wy - 0.02); ctx.lineTo(cx0 + 0.16, wy - 0.02); ctx.quadraticCurveTo(cx0 + (sd ? 0.2 : -0.04), wy + wh * 0.5, cx0 + (sd ? 0.16 : 0), wy + wh + 0.08); ctx.lineTo(cx0 + (sd ? 0.04 : 0.12), wy + wh + 0.08); ctx.quadraticCurveTo(cx0 + (sd ? 0.02 : 0.14), wy + wh * 0.5, cx0 + (sd ? 0 : 0.16), wy - 0.02); ctx.fill();
  }
  goldLine(ctx, wx - 0.1, wy - 0.03, wx + ww + 0.1, wy - 0.03, 0.026);
}

function paintPainting(ctx, x, y, seed) {
  const y0 = y + 1 - FACE_H + 0.06;
  const w = 0.5 + hash2(x, y, seed) * 0.16, h = 0.3, px = x + 0.5 - w / 2;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(px + 0.02, y0 + 0.03, w, h);
  ctx.fillStyle = lg(ctx, px, y0, px + w, y0 + h, [0, '#fff0b4', 0.5, '#d9a23e', 1, '#7a5212']); rr(ctx, px, y0, w, h, 0.015); ctx.fill();
  ctx.strokeStyle = '#4a300a'; ctx.lineWidth = 0.01; ctx.stroke();
  const ix = px + 0.045, iy = y0 + 0.045, iw = w - 0.09, ih = h - 0.09;
  const kind = Math.floor(hash2(y, x, seed + 1) * 3);
  if (kind === 0) { // portrait
    ctx.fillStyle = lg(ctx, 0, iy, 0, iy + ih, [0, '#3a2a22', 1, '#1c1410']); ctx.fillRect(ix, iy, iw, ih);
    ctx.fillStyle = '#7a1c2a'; ctx.beginPath(); ctx.ellipse(ix + iw / 2, iy + ih * 0.95, iw * 0.3, ih * 0.4, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#e8c4a0'; ctx.beginPath(); ctx.arc(ix + iw / 2, iy + ih * 0.42, ih * 0.2, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#4a2c1a'; ctx.beginPath(); ctx.arc(ix + iw / 2, iy + ih * 0.34, ih * 0.2, Math.PI, 0); ctx.fill();
  } else if (kind === 1) { // paysage
    ctx.fillStyle = lg(ctx, 0, iy, 0, iy + ih, [0, '#f0c890', 0.5, '#d89a70', 1, '#4a6a4c']); ctx.fillRect(ix, iy, iw, ih);
    ctx.fillStyle = '#35523c'; ctx.beginPath(); ctx.moveTo(ix, iy + ih); ctx.lineTo(ix, iy + ih * 0.6); ctx.quadraticCurveTo(ix + iw * 0.3, iy + ih * 0.3, ix + iw * 0.55, iy + ih * 0.62); ctx.quadraticCurveTo(ix + iw * 0.8, iy + ih * 0.45, ix + iw, iy + ih * 0.66); ctx.lineTo(ix + iw, iy + ih); ctx.fill();
    ctx.fillStyle = '#fff4d0'; ctx.beginPath(); ctx.arc(ix + iw * 0.72, iy + ih * 0.3, ih * 0.1, 0, 6.2832); ctx.fill();
  } else { // marine
    ctx.fillStyle = lg(ctx, 0, iy, 0, iy + ih, [0, '#8fb2d0', 0.55, '#c8d8e4', 0.56, '#2c5a80', 1, '#16344e']); ctx.fillRect(ix, iy, iw, ih);
    ctx.fillStyle = '#f4f0e4'; ctx.beginPath(); ctx.moveTo(ix + iw * 0.5, iy + ih * 0.16); ctx.lineTo(ix + iw * 0.68, iy + ih * 0.6); ctx.lineTo(ix + iw * 0.5, iy + ih * 0.6); ctx.fill();
    ctx.fillStyle = '#4a2c16'; ctx.fillRect(ix + iw * 0.36, iy + ih * 0.6, iw * 0.36, ih * 0.08);
  }
  ctx.strokeStyle = 'rgba(40,24,6,0.7)'; ctx.lineWidth = 0.008; ctx.strokeRect(ix, iy, iw, ih);
  ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.beginPath(); ctx.moveTo(ix, iy + ih); ctx.lineTo(ix + iw * 0.4, iy); ctx.lineTo(ix + iw * 0.6, iy); ctx.lineTo(ix + iw * 0.2, iy + ih); ctx.fill();
}

function paintSconce(ctx, x, y) {
  const cx = x + 0.5, cy = y + 1 - FACE_H + 0.2;
  ctx.fillStyle = lg(ctx, cx - 0.05, 0, cx + 0.05, 0, [0, '#fff0b4', 0.5, '#d9a23e', 1, '#7a5212']);
  ctx.beginPath(); ctx.ellipse(cx, cy + 0.07, 0.045, 0.07, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#d9a23e'; ctx.lineWidth = 0.022; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy + 0.06); ctx.quadraticCurveTo(cx - 0.11, cy + 0.07, cx - 0.1, cy - 0.01); ctx.moveTo(cx, cy + 0.06); ctx.quadraticCurveTo(cx + 0.11, cy + 0.07, cx + 0.1, cy - 0.01); ctx.stroke();
  ctx.fillStyle = '#fff9ea'; ctx.fillRect(cx - 0.115, cy - 0.07, 0.03, 0.065); ctx.fillRect(cx + 0.085, cy - 0.07, 0.03, 0.065);
  return [[cx - 0.1, cy - 0.1], [cx + 0.1, cy - 0.1]];
}

function paintFacade(ctx, x, y, S, isWin) {
  // façade extérieure sud en pierre de taille, éclairée par la lune
  const y0 = y + 1 - FACE_H;
  ctx.fillStyle = lg(ctx, 0, y0, 0, y + 1, [0, '#566078', 0.7, '#3c455a', 1, '#262c3c']); ctx.fillRect(x, y0, 1.001, FACE_H);
  ctx.strokeStyle = 'rgba(14,18,28,0.6)'; ctx.lineWidth = 0.012;
  for (let j = 0; j < 3; j++) {
    const yy = y0 + j * (FACE_H - 0.1) / 3;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 1, yy); ctx.stroke();
    const off = (j % 2) * 0.25 + 0.12;
    for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(x + off + i * 0.5, yy); ctx.lineTo(x + off + i * 0.5, yy + (FACE_H - 0.1) / 3); ctx.stroke(); }
  }
  ctx.fillStyle = lg(ctx, 0, y + 0.9, 0, y + 1, [0, '#6a7288', 1, '#2a3040']); ctx.fillRect(x, y + 0.9, 1.001, 0.1);
  if (isWin) {
    const wx = x + 0.2, wy = y0 + 0.07, ww = 0.6, wh = FACE_H - 0.24;
    ctx.fillStyle = '#12141c'; rr(ctx, wx - 0.03, wy - 0.03, ww + 0.06, wh + 0.06, 0.03); ctx.fill();
    ctx.fillStyle = lg(ctx, 0, wy, 0, wy + wh, [0, '#ffe7a8', 1, '#f2a544']); ctx.fillRect(wx, wy, ww, wh);
    ctx.strokeStyle = '#2a1c10'; ctx.lineWidth = 0.022; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
  }
}

function paintCap(ctx, x, y, S, contBelow, isWin) {
  // dessus du mur : couronnement de pierre mouluré (chanfrein clair côté lune, sombre à l'opposé), joints de taille
  const { st, isWallAt, isFloor } = S;
  const y0 = y - CAP_UP, y1 = contBelow ? y + 1 - CAP_UP : y + 1 - FACE_H;
  const hh = y1 - y0;
  const L = isWallAt(x - 1, y), R = isWallAt(x + 1, y), U = isWallAt(x, y - 1), D = isWallAt(x, y + 1);
  // mur vu de dessus : épaisseur réelle de pierre (plus fin qu'une case) quand il longe une salle
  const inL = contBelow && isFloor(x - 1, y) ? 0.17 : 0, inR = contBelow && isFloor(x + 1, y) ? 0.17 : 0;
  const xa = x + inL, xb = x + 1 - inR, ww = xb - xa;
  const k = hash2(x, y, 5);
  if (inL) { ctx.fillStyle = lg(ctx, xa - 0.17, 0, xa, 0, [0, 'rgba(4,4,12,0)', 1, 'rgba(4,4,12,0.55)']); ctx.fillRect(xa - 0.17, y0, 0.17, hh); }
  if (inR) { ctx.fillStyle = lg(ctx, xb + 0.2, 0, xb, 0, [0, 'rgba(4,4,12,0)', 1, 'rgba(4,4,12,0.7)']); ctx.fillRect(xb, y0, 0.2, hh); }
  ctx.fillStyle = lg(ctx, xa, y0, xb, y1, [0, mix(st.capHi, 0.05 + k * 0.08), 1, mix(st.capHi, 0.34)]);
  ctx.fillRect(xa, y0, ww + 0.001, hh + 0.001);
  const e = 0.075;
  if (!U) { ctx.fillStyle = mix(st.capHi, 0.34, WHITE); ctx.fillRect(xa, y0, ww, e); }
  if (!L || inL) { ctx.fillStyle = mix(st.capHi, 0.22, WHITE); ctx.fillRect(xa, y0, e, hh); }
  if (!R || inR) { ctx.fillStyle = mix(st.cap, 0.25); ctx.fillRect(xb - e, y0, e, hh); }
  if (!D) { ctx.fillStyle = mix(st.cap, 0.3); ctx.fillRect(xa, y1 - e * 0.8, ww, e * 0.8); }
  // dalle centrale légèrement en creux + joints
  ctx.strokeStyle = 'rgba(8,10,20,0.32)'; ctx.lineWidth = 0.012;
  ctx.beginPath();
  const ix0 = xa + ((!L || inL) ? e + 0.04 : 0), ix1 = xb - ((!R || inR) ? e + 0.04 : 0);
  const iy0 = y0 + (!U ? e + 0.04 : 0), iy1 = y1 - (!D ? e + 0.03 : 0);
  if (!L || inL) { ctx.moveTo(ix0, iy0); ctx.lineTo(ix0, iy1); }
  if (!R || inR) { ctx.moveTo(ix1, iy0); ctx.lineTo(ix1, iy1); }
  if (!U) { ctx.moveTo(ix0, iy0); ctx.lineTo(ix1, iy0); }
  if (L || R) { const jx = xa + ww * (0.35 + k * 0.3); ctx.moveTo(jx, iy0); ctx.lineTo(jx, iy1); }
  else { const jy = y0 + hh * (0.35 + k * 0.3); ctx.moveTo(ix0, jy); ctx.lineTo(ix1, jy); }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 0.01;
  ctx.beginPath(); if (!L || inL) { ctx.moveTo(ix0 + 0.014, iy0); ctx.lineTo(ix0 + 0.014, iy1); } ctx.stroke();
  if (isWin && !L && !R) {
    // fenêtre d'un mur latéral vue du dessus : verrière à petits bois dorés, reflet de lune
    const gx0 = xa + ww * 0.5 - 0.13;
    ctx.fillStyle = '#141a2a'; rr(ctx, gx0 - 0.03, y0 + 0.07, 0.32, hh - 0.14, 0.03); ctx.fill();
    ctx.fillStyle = lg(ctx, gx0, y0, gx0 + 0.26, y1, [0, '#e6f3ff', 0.35, '#8fbcec', 0.7, '#4a78b8', 1, '#a8d0f8']); rr(ctx, gx0, y0 + 0.1, 0.26, hh - 0.2, 0.02); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.moveTo(gx0 + 0.03, y0 + hh * 0.45); ctx.lineTo(gx0 + 0.2, y0 + 0.13); ctx.lineTo(gx0 + 0.24, y0 + 0.13); ctx.lineTo(gx0 + 0.07, y0 + hh * 0.45); ctx.fill();
    goldLine(ctx, gx0, y0 + hh * 0.36, gx0 + 0.26, y0 + hh * 0.36, 0.016);
    goldLine(ctx, gx0, y0 + hh * 0.66, gx0 + 0.26, y0 + hh * 0.66, 0.016);
    ctx.strokeStyle = '#f1c868'; ctx.lineWidth = 0.022; rr(ctx, gx0, y0 + 0.1, 0.26, hh - 0.2, 0.02); ctx.stroke();
  }
  // corniche dorée au bord de la façade
  if (!contBelow) goldLine(ctx, x - (L ? 0.01 : 0), y1, x + 1 + (R ? 0.01 : 0), y1, 0.03);
}

function paintDoor(ctx, S) {
  const { entry, isVoid } = S;
  const x = entry.x, y = entry.y;
  const south = isVoid(x, y + 1) || y >= S.gh - 1;
  // montants de pierre
  for (const dx of [-0.07, 0.93]) {
    ctx.fillStyle = lg(ctx, x + dx, 0, x + dx + 0.14, 0, [0, '#d8dce6', 0.5, '#a0a6b6', 1, '#5a6070']);
    ctx.fillRect(x + dx, y - CAP_UP, 0.14, 1 + CAP_UP);
    ctx.strokeStyle = 'rgba(16,18,28,0.7)'; ctx.lineWidth = 0.012; ctx.strokeRect(x + dx, y - CAP_UP, 0.14, 1 + CAP_UP);
  }
  // deux vantaux de chêne ouverts vers l'extérieur
  for (const sd of [0, 1]) {
    const hx = sd ? x + 0.98 : x + 0.02, dir = sd ? 1 : -1;
    const ex = hx + dir * 0.34, ey = south ? y + 1.42 : y - 0.5;
    const hy = south ? y + 0.94 : y + 0.06;
    ctx.fillStyle = lg(ctx, hx, hy, ex, ey, [0, '#8a5226', 1, '#4e2a10']);
    ctx.beginPath(); ctx.moveTo(hx, hy - 0.62 * K); ctx.lineTo(ex, ey - 0.62 * K); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#201006'; ctx.lineWidth = 0.014; ctx.stroke();
    ctx.strokeStyle = 'rgba(240,200,104,0.9)'; ctx.lineWidth = 0.018;
    ctx.beginPath(); ctx.moveTo(hx + (ex - hx) * 0.15, hy + (ey - hy) * 0.15 - 0.5 * K); ctx.lineTo(hx + (ex - hx) * 0.85, hy + (ey - hy) * 0.85 - 0.5 * K);
    ctx.moveTo(hx + (ex - hx) * 0.15, hy + (ey - hy) * 0.15 - 0.12 * K); ctx.lineTo(hx + (ex - hx) * 0.85, hy + (ey - hy) * 0.85 - 0.12 * K); ctx.stroke();
    sphere(ctx, hx + (ex - hx) * 0.8, hy + (ey - hy) * 0.8 - 0.32 * K, 0.03, '#fff0b4', '#d9a23e', '#6e4a10');
  }
}

// ============================================================ LUMIÈRE
function visPoly(S, lx, ly, maxR) {
  const pts = [];
  const N = 84, step = 0.12;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * 6.2832, ca = Math.cos(a), sa = Math.sin(a);
    let d = maxR;
    for (let r = step; r <= maxR; r += step) {
      const c = S.g(Math.floor(lx + ca * r), Math.floor(ly + sa * r));
      if (c === '#' || c === 'W' || c === ' ') { d = Math.min(maxR, r + 0.8); break; }
    }
    pts.push(lx + ca * d, ly + sa * d);
  }
  return pts;
}

function buildLightmap(S, lights, moon) {
  const { gw, gh, P, st, isVoid } = S;
  const c = document.createElement('canvas');
  c.width = Math.ceil((gw + 2 * P) * LM); c.height = Math.ceil((gh + 2 * P) * LM);
  const ctx = c.getContext('2d');
  ctx.scale(LM, LM); ctx.translate(P, P);
  const ext = st.ext === 'snow' ? [0.36, 0.42, 0.58] : [0.30, 0.38, 0.56];
  const toCss = (a, k = 1) => `rgb(${Math.round(a[0] * 255 * k)},${Math.round(a[1] * 255 * k)},${Math.round(a[2] * 255 * k)})`;
  ctx.fillStyle = toCss(ext); ctx.fillRect(-P, -P, gw + 2 * P, gh + 2 * P);
  ctx.fillStyle = toCss(st.amb);
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) if (!isVoid(x, y)) ctx.fillRect(x, y - CAP_UP, 1, 1 + CAP_UP);
  ctx.globalCompositeOperation = 'lighter';
  // clair de lune par les fenêtres
  for (const m of moon) {
    ctx.fillStyle = lg(ctx, m[0], m[1], m[4], m[5], [0, 'rgba(120,160,255,0.42)', 1, 'rgba(120,160,255,0)']);
    ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.lineTo(m[2], m[3]); ctx.lineTo(m[6], m[7]); ctx.lineTo(m[4], m[5]); ctx.closePath(); ctx.fill();
  }
  for (const L of lights) {
    const col = L.col || [255, 196, 120];
    const k = L.k || 1;
    const grad = ctx.createRadialGradient(L.x, L.y, 0, L.x, L.y, L.r);
    grad.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${0.95 * k})`);
    grad.addColorStop(0.22, `rgba(${col[0]},${col[1]},${col[2]},${0.62 * k})`);
    grad.addColorStop(0.55, `rgba(${col[0]},${col[1]},${col[2]},${0.24 * k})`);
    grad.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    if (L.open) ctx.arc(L.x, L.y, L.r, 0, 6.2832);
    else { const p = visPoly(S, L.x, L.y, L.r); ctx.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]); ctx.closePath(); }
    ctx.fill();
  }
  // adoucissement (pénombres) : deux passes de flou léger
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  const tmp = document.createElement('canvas'); tmp.width = c.width; tmp.height = c.height;
  const t = tmp.getContext('2d');
  for (let pass = 0; pass < 2; pass++) {
    t.clearRect(0, 0, c.width, c.height); t.globalAlpha = 1; t.drawImage(c, 0, 0);
    ctx.globalAlpha = 0.25;
    for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) ctx.drawImage(tmp, dx, dy);
    ctx.globalAlpha = 1;
  }
  return c;
}

function applyLight(layer, lm) {
  const tmp = document.createElement('canvas'); tmp.width = layer.width; tmp.height = layer.height;
  const t = tmp.getContext('2d');
  t.imageSmoothingEnabled = true; t.imageSmoothingQuality = 'high';
  t.drawImage(lm, 0, 0, tmp.width, tmp.height);
  t.globalCompositeOperation = 'destination-in'; t.drawImage(layer, 0, 0);
  const c = layer.getContext('2d');
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'multiply'; c.drawImage(tmp, 0, 0); c.restore();
}

// ============================================================ CONSTRUCTION DE LA SCÈNE
export function buildScene(engine, world, ppt, P) {
  const level = engine.level;
  const gw = engine.width, gh = engine.height;
  const st = STYLES[world.id] || STYLES[1];
  const g = (x, y) => (x < 0 || y < 0 || x >= gw || y >= gh) ? ' ' : engine.grid[y][x];
  const isVoid = (x, y) => g(x, y) === ' ';
  const isWallAt = (x, y) => { const c = g(x, y); return c === '#' || c === 'W'; };
  const isFloor = (x, y) => !isVoid(x, y) && !isWallAt(x, y);
  let bx0 = gw, by0 = gh, bx1 = 0, by1 = 0;
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) if (!isVoid(x, y)) { bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y); }
  const rnd = rng((Number(level.id) || 1) * 7919 + 13);
  const S = { engine, level, st, g, gw, gh, P, isVoid, isWallAt, isFloor, bx0, by0, bx1, by1, rnd, entry: engine.entry };

  const mk = () => {
    const c = document.createElement('canvas');
    c.width = Math.ceil((gw + 2 * P) * ppt); c.height = Math.ceil((gh + 2 * P) * ppt);
    const ctx = c.getContext('2d');
    ctx.scale(ppt, ppt); ctx.translate(P, P);
    ctx.lineJoin = 'round';
    return [c, ctx];
  };
  const prof = [['debut', performance.now()]]; // chronométrage de la pose de la salle (lu par les robots de contrôle)
  const mark = (n) => prof.push([n, performance.now()]);
  const [ground, gx] = mk();
  const [walls, wx] = mk();
  const lights = [], flames = [], moon = [], tall = [];

  // ---------- 1. Extérieur ----------
  const lamps = paintExterior(gx, S);
  for (const lp of lamps) { lights.push({ x: lp.x, y: lp.y, r: 3.6, k: 0.9, open: true }); flames.push({ x: lp.x, y: lp.hy, r: 0.55, steady: true }); }

  mark('exterieur');
  // ---------- 2. Sols ----------
  gx.save();
  gx.beginPath();
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) if (!isVoid(x, y)) gx.rect(x, y, 1.002, 1.002);
  gx.clip();
  paintFloor(gx, S);
  for (const dec of level.decor || []) if (dec.kind === 'compass_floor') paintCompass(gx, dec.x + 0.5, dec.y + 0.5, 2.3);
  for (const r of rugRects(S)) paintRug(gx, r, st, rnd);
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
    const c = g(x, y);
    if (c === '~') paintCreaky(gx, x, y, st, rnd);
    if (c === 'D') { // seuil de pierre + paillasson
      gx.fillStyle = lg(gx, 0, y, 0, y + 1, [0, '#b9bcc8', 1, '#8a8e9c']); gx.fillRect(x, y, 1, 1);
      gx.fillStyle = '#5a1420'; rr(gx, x + 0.14, y + 0.24, 0.72, 0.52, 0.04); gx.fill();
      gx.strokeStyle = '#e0b860'; gx.lineWidth = 0.02; rr(gx, x + 0.19, y + 0.29, 0.62, 0.42, 0.03); gx.stroke();
    }
    if (!isFloor(x, y)) continue;
    // occlusion douce au pied des murs (ombres de contact)
    const sh = (x0, y0, x1, y1, a) => { gx.fillStyle = lg(gx, x0, y0, x1, y1, [0, `rgba(4,4,12,${a})`, 1, 'rgba(4,4,12,0)']); };
    if (isWallAt(x, y - 1)) { sh(0, y, 0, y + 0.42, 0.62); gx.fillRect(x, y, 1, 0.42); }
    if (isWallAt(x - 1, y)) { sh(x, 0, x + 0.3, 0, 0.5); gx.fillRect(x, y, 0.3, 1); }
    if (isWallAt(x + 1, y)) { sh(x + 1, 0, x + 0.74, 0, 0.42); gx.fillRect(x + 0.74, y, 0.26, 1); }
    if (isWallAt(x, y + 1)) { sh(0, y + 1, 0, y + 0.8, 0.34); gx.fillRect(x, y + 0.8, 1, 0.2); }
  }
  // clair de lune : taches bleutées projetées au sol par les fenêtres (avec l'ombre des petits bois)
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
    if (g(x, y) !== 'W') continue;
    let q = null;
    if (isFloor(x, y + 1)) q = [x + 0.14, y + 1.02, x + 0.86, y + 1.02, x + 0.55, y + 3.1, x + 1.5, y + 3.1];
    else if (isFloor(x + 1, y)) q = [x + 1.02, y + 0.1, x + 1.02, y + 0.9, x + 3.0, y + 0.7, x + 3.0, y + 1.7];
    else if (isFloor(x - 1, y)) q = [x - 0.02, y + 0.1, x - 0.02, y + 0.9, x - 2.0, y + 0.7, x - 2.0, y + 1.7];
    if (!q) continue;
    moon.push(q);
    gx.fillStyle = lg(gx, q[0], q[1], q[4], q[5], [0, 'rgba(150,190,255,0.22)', 1, 'rgba(150,190,255,0)']);
    gx.beginPath(); gx.moveTo(q[0], q[1]); gx.lineTo(q[2], q[3]); gx.lineTo(q[6], q[7]); gx.lineTo(q[4], q[5]); gx.closePath(); gx.fill();
    gx.strokeStyle = 'rgba(6,10,30,0.22)'; gx.lineWidth = 0.05;
    gx.beginPath(); gx.moveTo((q[0] + q[2]) / 2, (q[1] + q[3]) / 2); gx.lineTo((q[4] + q[6]) / 2, (q[5] + q[7]) / 2);
    gx.moveTo(q[0] + (q[4] - q[0]) * 0.45, q[1] + (q[5] - q[1]) * 0.45); gx.lineTo(q[2] + (q[6] - q[2]) * 0.45, q[3] + (q[7] - q[3]) * 0.45); gx.stroke();
  }
  gx.restore();

  mark('sols');
  // ---------- 3. Mobilier : ombres de contact au sol + liste triée en profondeur ----------
  const addTall = (name, x, y, variant, extra = {}) => {
    const def = PROPS[name];
    if (!def) return;
    const sh = def.shadow || [0.4, 0.24];
    contactShadow(gx, x + 0.07, y + 0.1, sh[0], sh[1], 0.6);
    tall.push({ name, x, y, variant, ...extra });
    if (def.flames) for (const f of def.flames) flames.push({ x: x + f[0], y: y + f[1], r: 0.36, top: extra.overhead });
  };
  for (const dec of level.decor || []) {
    const name = DECOR_SPRITE[dec.kind];
    const cx = dec.x + 0.5, cy = dec.y + 0.5;
    const vr = (dec.x * 31 + dec.y * 17) % 97;
    if (dec.kind === 'candelabra') { addTall('candelabra', cx, cy + 0.12, vr); lights.push({ x: cx, y: cy, r: 3.5, k: 1.0 }); }
    else if (dec.kind === 'chandelier') { tall.push({ name: 'chandelier', x: cx, y: cy, variant: 0, overhead: true }); for (const f of PROPS.chandelier.flames) flames.push({ x: cx + f[0] * 1.5, y: cy - 0.5 + f[1] * 1.5, r: 0.34, top: true }); lights.push({ x: cx, y: cy, r: 5.6, k: 1.15 }); }
    else if (dec.kind === 'lantern') { /* posée sur la façade, voir murs */ }
    else if (dec.kind === 'wall_clock' || dec.kind === 'compass_floor') { /* mur / sol */ }
    else if (name) { addTall(name, cx, cy + 0.2, vr); if (dec.kind === 'desk') lights.push({ x: cx + 0.2, y: cy, r: 1.7, k: 0.5, col: [220, 255, 190] }); }
  }
  for (const hs of engine.hidingSpots) addTall(HIDE_SPRITE[hs.kind] || 'curtain', hs.x + 0.5, hs.y + 0.42, 0, { hide: hs });
  for (const lp of engine.lureProps) addTall(LURE_SPRITE[lp.kind] || 'bell', lp.x + 0.5, lp.y + 0.62, 0, { lure: lp });
  contactShadow(gx, engine.relic.x + 0.57, engine.relic.y + 0.8, 0.56, 0.32, 0.65);
  lights.push({ x: engine.relic.x + 0.5, y: engine.relic.y + 0.5, r: 2.1, k: 0.85, col: [255, 226, 160] });

  mark('mobilier');
  // ---------- 4. Murs ----------
  const seedDeco = Number(level.id) || 1;
  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      if (!isWallAt(x, y)) continue;
      const win = g(x, y) === 'W';
      const below = g(x, y + 1);
      const contBelow = below === '#' || below === 'W';
      if (!contBelow) {
        if (isVoid(x, y + 1)) paintFacade(wx, x, y, S, win);
        else {
          paintFace(wx, x, y, S, { left: isWallAt(x - 1, y + 1), right: isWallAt(x + 1, y + 1) });
          const faceRun = !isWallAt(x - 1, y + 1) && !isWallAt(x + 1, y + 1);
          if (win) paintWindowOnFace(wx, x, y, S);
          else {
            const hsh = hash2(x, y, seedDeco);
            const hasClock = (level.decor || []).some((d) => d.kind === 'wall_clock' && d.x === x && d.y === y + 1);
            if (hasClock) {
              const cx = x + 0.5, cy = y + 1 - FACE_H + 0.3;
              sphere(wx, cx, cy, 0.24, '#fff0b4', '#d9a23e', '#6e4a10');
              wx.fillStyle = '#f8f2e0'; wx.beginPath(); wx.arc(cx, cy, 0.18, 0, 6.2832); wx.fill();
              wx.fillStyle = '#2a1c10';
              for (let k = 0; k < 12; k++) { wx.beginPath(); wx.arc(cx + Math.cos(k * 0.5236) * 0.145, cy + Math.sin(k * 0.5236) * 0.145, k % 3 === 0 ? 0.016 : 0.009, 0, 6.2832); wx.fill(); }
              tall.push({ clock: true, x: cx, y: cy, overhead: true, name: null });
            } else if (faceRun && ((x + y * 2 + seedDeco) % 3 === 0)) {
              const fl = paintSconce(wx, x, y);
              for (const f of fl) flames.push({ x: f[0], y: f[1], r: 0.3, wall: true });
              lights.push({ x: x + 0.5, y: y + 1.12, r: 2.9, k: 0.9 });
            } else if (faceRun && hsh > 0.35) paintPainting(wx, x, y, seedDeco);
          }
        }
      }
      paintCap(wx, x, y, S, contBelow, win);
    }
  }
  // lanternes de façade près de la porte
  for (const dec of level.decor || []) {
    if (dec.kind !== 'lantern') continue;
    const cx = dec.x + 0.5, cy = dec.y + (isVoid(dec.x, dec.y + 1) ? 0.55 : 0.1);
    wx.save(); wx.translate(cx, cy); PROPS.lantern.draw(wx, rnd); wx.restore();
    flames.push({ x: cx, y: cy - 0.05, r: 0.46, steady: true, wall: true });
    lights.push({ x: cx, y: cy + 0.9, r: 3.0, k: 0.85, open: true });
  }
  paintDoor(wx, S);

  mark('murs');
  // ---------- 5. Éclairage ----------
  const lm = buildLightmap(S, lights, moon);
  applyLight(ground, lm);
  applyLight(walls, lm);
  mark('eclairage');
  // halos chauds au pied des sources (rayonnement doré sur le sol et les murs)
  for (const [ctx, kk] of [[gx, 1], [wx, 0.7]]) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    if (ctx === wx) ctx.globalCompositeOperation = 'source-atop';
    for (const L of lights) {
      const col = L.col || [255, 190, 110];
      const r = L.r * 0.5;
      ctx.fillStyle = rg(ctx, L.x, L.y, 0, r, [0, `rgba(${col[0]},${col[1]},${col[2]},${0.26 * kk * (L.k || 1)})`, 1, `rgba(${col[0]},${col[1]},${col[2]},0)`]);
      ctx.beginPath(); ctx.arc(L.x, L.y, r, 0, 6.2832); ctx.fill();
    }
    ctx.restore();
  }
  // fondu des bords du jardin vers la nuit
  gx.save(); gx.globalCompositeOperation = 'destination-out';
  const X0 = -P, Y0 = -P, WW = gw + 2 * P, HH = gh + 2 * P, fd = Math.min(1.6, P * 0.6);
  for (const [x0, y0, x1, y1, rx, ry, rw, rh] of [[X0, 0, X0 + fd, 0, X0, Y0, fd, HH], [X0 + WW, 0, X0 + WW - fd, 0, X0 + WW - fd, Y0, fd, HH], [0, Y0, 0, Y0 + fd, X0, Y0, WW, fd], [0, Y0 + HH, 0, Y0 + HH - fd, X0, Y0 + HH - fd, WW, fd]]) {
    gx.fillStyle = lg(gx, x0, y0, x1, y1, [0, 'rgba(0,0,0,1)', 1, 'rgba(0,0,0,0)']); gx.fillRect(rx, ry, rw, rh);
  }
  gx.restore();

  const lmData = lm.getContext('2d').getImageData(0, 0, lm.width, lm.height);
  const lightAt = (x, y, out) => {
    const px = Math.max(0, Math.min(lm.width - 1, Math.round((x + P) * LM)));
    const py = Math.max(0, Math.min(lm.height - 1, Math.round((y + P) * LM)));
    const i = (py * lm.width + px) * 4;
    out[0] = Math.min(1.12, lmData.data[i] / 255 * 0.86 + 0.26);
    out[1] = Math.min(1.08, lmData.data[i + 1] / 255 * 0.86 + 0.24);
    out[2] = Math.min(1.08, lmData.data[i + 2] / 255 * 0.86 + 0.26);
    return out;
  };

  mark('finitions');
  if (typeof window !== 'undefined') {
    const o = { pixels: ground.width + 'x' + ground.height, ppt, P, total: Math.round(prof[prof.length - 1][1] - prof[0][1]) };
    for (let i = 1; i < prof.length; i++) o[prof[i][0]] = Math.round(prof[i][1] - prof[i - 1][1]);
    window.__SCENE_PROFILE__ = o;
  }
  tall.sort((a, b) => a.y - b.y);
  return { ground, walls, P, ppt, lights, flames, tall, lightAt, st, bbox: [bx0, by0, bx1, by1] };
}
