/**
 * Moteur de Personnages V3.2 « chair et souffle » — Alma & Nino (finition Fable 5.2)
 *
 * Les 12 poses peintes HD restent la base (zéro pantin en tubes, zéro tête collée), mais elles ne sont
 * plus posées en bloc rigide comme un autocollant :
 *   - chaque pose est dessinée en fines tranches déformées (colonne souple) : les jambes traînent derrière
 *     le balancier, le corps se cambre en vol, les bras et les pointes ondulent ;
 *   - la courbure suit un ressort sous-amorti (élan + rebond après chaque changement de vitesse) ;
 *   - le passage d'une pose à l'autre est fondu et accompagné d'un écrasement/étirement, sans saut ;
 *   - l'écharpe de soie d'Alma est une vraie chaîne physique qui flotte derrière elle.
 * Les mains restent verrouillées au pixel près : la même déformation est appliquée aux points de prise.
 */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/**
 * Spécifications géométriques exactes (en coordonnées normalisées 0..1)
 * pour chaque pose peinte afin que mains, genoux et pieds se verrouillent
 * au pixel près sur les trapèzes, le partenaire et la plateforme.
 * axis : sens des tranches souples (V = corps vertical, U = corps allongé en vol, N = groupé rigide).
 */
const POSE_SPECS = {
  alma: {
    bar: {
      drawH: 174,
      anchorU: 0.72, anchorV: 0.06, // Mains serrées sur la barre
      handU: 0.72, handV: 0.06,
      chestU: 0.78, chestV: 0.45,
      nativeFacing: 1,
      axis: 'V',
      neckU: 0.81, neckV: 0.41,
    },
    fly: {
      drawW: 196,
      anchorU: 0.50, anchorV: 0.46, // Centre de masse en vol
      handU: 0.94, handV: 0.22,     // Mains tendues vers le partenaire
      chestU: 0.62, chestV: 0.44,
      nativeFacing: 1,
      axis: 'U',
      neckU: 0.60, neckV: 0.27,
    },
    tuck: {
      drawW: 124,
      anchorU: 0.52, anchorV: 0.48,
      handU: 0.76, handV: 0.45,
      chestU: 0.52, chestV: 0.48,
      nativeFacing: 1,
      axis: 'N',
      neckU: 0.50, neckV: 0.55,
    },
    catcher: {
      drawH: 168,
      anchorU: 0.58, anchorV: 0.14, // Genoux pliés verrouillés sur la barre
      handU: 0.07, handV: 0.72,     // Mains tendues à gauche vers le voltigeur
      chestU: 0.52, chestV: 0.56,
      nativeFacing: -1,
      axis: 'V',
      neckU: 0.54, neckV: 0.76,
    },
    platform: {
      drawH: 168,
      anchorU: 0.48, anchorV: 0.95, // Pieds posés sur la plateforme
      handU: 0.06, handV: 0.36,     // Mains tendues à gauche
      chestU: 0.48, chestV: 0.42,
      nativeFacing: -1,
      axis: 'V',
      neckU: 0.47, neckV: 0.21,
    },
    salut: {
      drawH: 172,
      anchorU: 0.50, anchorV: 0.95, // Pieds posés sur la plateforme
      handU: 0.88, handV: 0.08,
      chestU: 0.50, chestV: 0.38,
      nativeFacing: 1,
      axis: 'V',
      neckU: 0.47, neckV: 0.26,
    },
  },
  nino: {
    bar: {
      drawH: 192,
      anchorU: 0.49, anchorV: 0.05, // Mains serrées sur la barre
      handU: 0.49, handV: 0.05,
      chestU: 0.58, chestV: 0.34,
      nativeFacing: 1,
      axis: 'V',
    },
    fly: {
      drawW: 206,
      anchorU: 0.48, anchorV: 0.44,
      handU: 0.95, handV: 0.24,
      chestU: 0.62, chestV: 0.38,
      nativeFacing: 1,
      axis: 'U',
    },
    tuck: {
      drawW: 118,
      anchorU: 0.50, anchorV: 0.50,
      handU: 0.72, handV: 0.46,
      chestU: 0.50, chestV: 0.50,
      nativeFacing: 1,
      axis: 'N',
    },
    catcher: {
      drawH: 170,
      anchorU: 0.48, anchorV: 0.10, // Genoux pliés verrouillés sur la barre
      handU: 0.08, handV: 0.84,     // Mains tendues à gauche vers le voltigeur
      chestU: 0.56, chestV: 0.60,
      nativeFacing: -1,
      axis: 'V',
    },
    platform: {
      drawH: 174,
      anchorU: 0.50, anchorV: 0.95,
      handU: 0.06, handV: 0.38,
      chestU: 0.50, chestV: 0.40,
      nativeFacing: -1,
      axis: 'V',
    },
    salut: {
      drawH: 178,
      anchorU: 0.50, anchorV: 0.95,
      handU: 0.88, handV: 0.08,
      chestU: 0.50, chestV: 0.38,
      nativeFacing: 1,
      axis: 'V',
    },
  },
};

function computeDims(img, spec) {
  const iw = img?.naturalWidth || img?.width || 256;
  const ih = img?.naturalHeight || img?.height || 256;
  if (spec.drawH) {
    const dh = spec.drawH;
    const dw = dh * (iw / ih);
    return { dw, dh };
  }
  const dw = spec.drawW || 180;
  const dh = dw * (ih / iw);
  return { dw, dh };
}

/**
 * Déformation souple d'un point de la pose (coordonnées locales en unités monde, origine = ancre).
 * axis V : décalage horizontal qui grandit avec la distance verticale à l'ancre (jambes qui traînent).
 * axis U : décalage vertical qui grandit avec la distance horizontale à l'ancre (corps qui se cambre).
 */
function warpOffset(spec, w, n) {
  if (spec.axis === 'N' || !w) return 0;
  const an = Math.abs(n);
  const sign = n < 0 ? -1 : 1;
  return w.bend * an * an * sign + w.waveAmp * Math.pow(an, 1.5) * Math.sin(w.wavePhase - an * w.waveK);
}

const STRETCH_K = 0.6;

function warpPoint(spec, w, dw, dh, u, v) {
  let lx = (u - spec.anchorU) * dw;
  let ly = (v - spec.anchorV) * dh;
  if (spec.axis === 'V') {
    lx += warpOffset(spec, w, v - spec.anchorV) * dh;
    ly *= 1 + (w ? w.stretch : 0) * STRETCH_K;
  } else if (spec.axis === 'U') {
    ly += warpOffset(spec, w, u - spec.anchorU) * dw;
    lx *= 1 + (w ? w.stretch : 0) * STRETCH_K;
  }
  return { lx, ly };
}

function localToWorld(P, lx, ly) {
  const x = lx * P.scaleX * P.flipX;
  const y = ly * P.scaleY;
  const c = Math.cos(P.rot);
  const s = Math.sin(P.rot);
  return { x: P.worldX + x * c - y * s, y: P.worldY + x * s + y * c };
}

const BANDS = 26;
const PAD_K = 0.4;

/**
 * Compose la pose déformée dans un calque hors-écran à la définition native de l'image.
 * Chaque bande est cisaillée (déformation linéaire par morceaux) : les bords de bandes restent calés sur
 * des pixels entiers, donc aucune couture ni ligne visible, et la silhouette se courbe de façon continue.
 */
function composeWarped(layer, img, spec, warp) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const isV = spec.axis === 'V';
  const pad = Math.ceil((isV ? ih : iw) * PAD_K);
  const cw = isV ? iw + pad * 2 : iw;
  const ch = isV ? ih : ih + pad * 2;
  if (layer.width !== cw || layer.height !== ch) {
    layer.width = cw;
    layer.height = ch;
  }
  const g = layer.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, cw, ch);
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  if (isV) {
    let prevOff = warpOffset(spec, warp, 0 - spec.anchorV) * ih;
    let sy0 = 0;
    for (let i = 1; i <= BANDS; i++) {
      const sy1 = Math.round((i * ih) / BANDS);
      const off = warpOffset(spec, warp, sy1 / ih - spec.anchorV) * ih;
      const k = (off - prevOff) / Math.max(1, sy1 - sy0);
      g.setTransform(1, 0, k, 1, pad + prevOff - k * sy0, 0);
      g.drawImage(img, 0, sy0, iw, sy1 - sy0, 0, sy0, iw, sy1 - sy0);
      prevOff = off;
      sy0 = sy1;
    }
  } else {
    let prevOff = warpOffset(spec, warp, 0 - spec.anchorU) * iw;
    let sx0 = 0;
    for (let i = 1; i <= BANDS; i++) {
      const sx1 = Math.round((i * iw) / BANDS);
      const off = warpOffset(spec, warp, sx1 / iw - spec.anchorU) * iw;
      const k = (off - prevOff) / Math.max(1, sx1 - sx0);
      g.setTransform(1, k, 0, 1, 0, pad + prevOff - k * sx0);
      g.drawImage(img, sx0, 0, sx1 - sx0, ih, sx0, 0, sx1 - sx0, ih);
      prevOff = off;
      sx0 = sx1;
    }
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  return { pad, iw, ih };
}

/** Dessine une pose peinte déformée souplement (ou d'un bloc pour le salto groupé). */
function drawWarpedPose(ctx, img, spec, P, alpha, layer) {
  if (!img || alpha <= 0.01) return;
  const { dw, dh, warp } = P;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(P.worldX, P.worldY);
  ctx.rotate(P.rot);
  ctx.scale(P.flipX * P.scaleX, P.scaleY);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  const ox = -spec.anchorU * dw;
  const oy = -spec.anchorV * dh;
  const st = 1 + warp.stretch * STRETCH_K;

  const flat = Math.abs(warp.bend) < 1e-4 && warp.waveAmp < 1e-4;
  if (flat) {
    if (spec.axis === 'V') ctx.drawImage(img, ox, oy * st, dw, dh * st);
    else ctx.drawImage(img, ox * st, oy, dw * st, dh);
  } else if (spec.axis === 'V' && layer) {
    const m = composeWarped(layer, img, spec, warp);
    const padW = (m.pad / m.iw) * dw;
    ctx.drawImage(layer, ox - padW, oy * st, dw + padW * 2, dh * st);
  } else if (spec.axis === 'U' && layer) {
    const m = composeWarped(layer, img, spec, warp);
    const padH = (m.pad / m.ih) * dh;
    ctx.drawImage(layer, ox * st, oy - padH, dw * st, dh + padH * 2);
  } else {
    ctx.drawImage(img, ox, oy, dw, dh);
  }
  ctx.restore();
}

function drawCatchGlow(ctx, x, y, strength, time) {
  if (strength <= 0.02) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const pulse = 0.86 + 0.14 * Math.sin(time * 9.0);
  const r = 36 * pulse;
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, `rgba(255, 250, 218, ${0.76 * strength})`);
  g.addColorStop(0.45, `rgba(255, 206, 102, ${0.40 * strength})`);
  g.addColorStop(1, 'rgba(255, 190, 82, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSaltoTrail(ctx, x, y, time, isAlma) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const ringR = 54 + Math.sin(time * 18) * 5;
  const g = ctx.createRadialGradient(x, y, 10, x, y, ringR);
  g.addColorStop(0, 'rgba(255, 248, 204, 0.34)');
  g.addColorStop(0.55, isAlma ? 'rgba(255, 128, 86, 0.24)' : 'rgba(255, 214, 112, 0.24)');
  g.addColorStop(1, 'rgba(255, 180, 68, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, ringR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 236, 162, 0.72)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  const baseA = time * 14;
  ctx.beginPath();
  ctx.arc(x, y, 48, baseA, baseA + Math.PI * 0.65);
  ctx.stroke();
  ctx.strokeStyle = isAlma ? 'rgba(255, 134, 96, 0.64)' : 'rgba(255, 214, 120, 0.64)';
  ctx.beginPath();
  ctx.arc(x, y, 42, baseA + Math.PI, baseA + Math.PI * 1.55);
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------------
// Écharpe de soie d'Alma : chaîne physique (Verlet) indépendante du nombre d'images/s
// ---------------------------------------------------------------------
const SCARF_NODES = 16;
const SCARF_SEG = 8.6;

function stepScarf(st, ax, ay, dt, windX, time, facing) {
  if (!st.scarf || Math.hypot(st.scarf[0].x - ax, st.scarf[0].y - ay) > 260) {
    st.scarf = [];
    for (let i = 0; i < SCARF_NODES; i++) {
      const x = ax - facing * i * SCARF_SEG;
      const y = ay + i * 1.5;
      st.scarf.push({ x, y, ox: x, oy: y });
    }
  }
  const nodes = st.scarf;
  let remaining = Math.min(dt, 0.1);
  const prevAx = nodes[0].x;
  const prevAy = nodes[0].y;
  const total = remaining || 1;
  let done = 0;
  while (remaining > 1e-5) {
    const h = Math.min(remaining, 1 / 120);
    remaining -= h;
    done += h;
    const k = done / total;
    nodes[0].x = lerp(prevAx, ax, k);
    nodes[0].y = lerp(prevAy, ay, k);
    const damp = Math.pow(0.02, h); // frottement de l'air (indépendant du pas)
    for (let i = 1; i < nodes.length; i++) {
      const n = nodes[i];
      const vx = (n.x - n.ox) * damp;
      const vy = (n.y - n.oy) * damp;
      n.ox = n.x;
      n.oy = n.y;
      const flutter = Math.sin(time * 7.3 + i * 0.9) * 46 + Math.sin(time * 3.1 + i * 0.5) * 30;
      n.x += vx + (windX * 9 - facing * 460) * h * h;
      n.y += vy + (430 + flutter * 7) * h * h;
    }
    for (let iter = 0; iter < 3; iter++) {
      for (let i = 1; i < nodes.length; i++) {
        const a = nodes[i - 1];
        const b = nodes[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const diff = (dist - SCARF_SEG) / dist;
        if (i === 1) {
          b.x -= dx * diff;
          b.y -= dy * diff;
        } else {
          a.x += dx * diff * 0.4;
          a.y += dy * diff * 0.4;
          b.x -= dx * diff * 0.6;
          b.y -= dy * diff * 0.6;
        }
      }
    }
  }
}

function drawScarf(ctx, nodes, time) {
  const n = nodes.length;
  const L = [];
  const R = [];
  for (let i = 0; i < n; i++) {
    const a = nodes[Math.max(0, i - 1)];
    const b = nodes[Math.min(n - 1, i + 1)];
    let tx = b.x - a.x;
    let ty = b.y - a.y;
    const tl = Math.hypot(tx, ty) || 1;
    tx /= tl;
    ty /= tl;
    const u = i / (n - 1);
    // Ruban qui vrille : la largeur apparente respire le long de la soie
    const twist = 0.55 + 0.45 * Math.abs(Math.sin(u * 5.2 - time * 3.4));
    const w = (1.6 + 8.6 * Math.sin(Math.min(1, u * 1.25 + 0.14) * Math.PI * 0.9)) * twist * (1 - u * 0.3);
    L.push({ x: nodes[i].x - ty * w, y: nodes[i].y + tx * w });
    R.push({ x: nodes[i].x + ty * w, y: nodes[i].y - tx * w });
  }
  ctx.save();
  const g = ctx.createLinearGradient(nodes[0].x, nodes[0].y, nodes[n - 1].x, nodes[n - 1].y);
  g.addColorStop(0, 'rgba(214, 62, 44, 0.96)');
  g.addColorStop(0.45, 'rgba(244, 108, 78, 0.90)');
  g.addColorStop(1, 'rgba(255, 168, 120, 0.55)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(L[0].x, L[0].y);
  for (let i = 1; i < n; i++) {
    const mx = (L[i - 1].x + L[i].x) * 0.5;
    const my = (L[i - 1].y + L[i].y) * 0.5;
    ctx.quadraticCurveTo(L[i - 1].x, L[i - 1].y, mx, my);
  }
  ctx.lineTo(L[n - 1].x, L[n - 1].y);
  ctx.lineTo(R[n - 1].x, R[n - 1].y);
  for (let i = n - 2; i >= 0; i--) {
    const mx = (R[i + 1].x + R[i].x) * 0.5;
    const my = (R[i + 1].y + R[i].y) * 0.5;
    ctx.quadraticCurveTo(R[i + 1].x, R[i + 1].y, mx, my);
  }
  ctx.closePath();
  ctx.fill();
  // Pli de lumière au cœur de la soie + ombre de revers
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(255, 214, 178, 0.55)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(nodes[0].x, nodes[0].y);
  for (let i = 1; i < n - 1; i++) {
    const mx = (nodes[i].x + nodes[i + 1].x) * 0.5;
    const my = (nodes[i].y + nodes[i + 1].y) * 0.5;
    ctx.quadraticCurveTo(nodes[i].x, nodes[i].y, mx, my);
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(120, 18, 24, 0.42)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(R[0].x, R[0].y);
  for (let i = 1; i < n; i++) ctx.lineTo(R[i].x, R[i].y);
  ctx.stroke();
  ctx.restore();
}

function getAnimState(artist) {
  if (!artist._anim) {
    artist._anim = {
      lastTime: null, bend: 0, bendVel: 0, poseKey: null, poseSince: 0, prev: null, scarf: null,
      layerA: document.createElement('canvas'),
      layerB: document.createElement('canvas'),
    };
  }
  return artist._anim;
}

/**
 * Dessin principal d'Alma ou Nino.
 */
export function drawAcrobatProfile(ctx, artist, engine, time, isActiveFlyer, catchGlowStrength, assets, useWarp = true) {
  const id = artist.id === 'alma' ? 'alma' : 'nino';
  const isAlma = id === 'alma';
  const poses = assets?.poses?.[id] || {};
  const specs = POSE_SPECS[id];
  const f = artist.facing || (isAlma ? 1 : -1);
  const calm = !useWarp ? 0 : (engine.settings?.reducedMotion ? 0.25 : 1.0);
  const st = getAnimState(artist);
  const dt = st.lastTime === null ? 0 : clamp(time - st.lastTime, 0, 0.1);
  st.lastTime = time;

  let poseKey = 'bar';
  let worldX = artist.x;
  let worldY = artist.y;
  let rot = 0;
  let scaleX = 1.0;
  let scaleY = 1.0;
  let desiredFacing = f;
  let showSaltoAura = false;
  // Cibles de la déformation souple
  let bendTarget = 0;
  let waveAmp = 0;
  let waveSpeed = 4;
  let waveK = 4.2;
  let stretch = 0;

  if (artist.mode === 'BAR_HOLD' && artist.trapId) {
    const tr = engine.trapezes[artist.trapId];
    const boost = engine.comboBoostTimer > 0 ? 1 : 0;
    poseKey = 'bar';
    worldX = tr.barX;
    worldY = tr.barY + 2;
    const pump = Math.sin(tr.phase * 2.0) * 0.08 + boost * 0.12;
    rot = -tr.angle * 0.92 - tr.angVel * 0.055 + pump * f;
    scaleY = 1.0 + Math.sin(tr.phase * 2.0) * 0.025 + boost * 0.03;
    scaleX = 1.0 - (scaleY - 1.0) * 0.5;
    // Les jambes traînent derrière le balancier puis fouettent vers l'avant au sommet de l'élan
    bendTarget = -tr.angVel * 0.16 + Math.sin(tr.phase * 2.0 + 0.6) * 0.035 * f + boost * 0.07 * f;
    waveAmp = 0.016 + boost * 0.02;
    waveSpeed = 5.2;
    stretch = Math.max(0, Math.cos(tr.phase)) * 0.02;

  } else if (artist.mode === 'CATCHER_HANG' && artist.trapId) {
    const tr = engine.trapezes[artist.trapId];
    const reaching = engine.state === 'FLYING' ? 1 : 0;
    poseKey = 'catcher';
    worldX = tr.barX;
    worldY = tr.barY + 4;
    const breath = Math.sin(time * 3.6) * 0.022;
    rot = -tr.angle * 0.78 + breath;
    scaleY = 1.0 + Math.sin(time * 3.6) * 0.018;
    // Le buste pend sous les genoux : il suit le balancier avec retard, les bras s'étirent vers le voltigeur
    bendTarget = -tr.angVel * 0.13 - reaching * 0.05;
    waveAmp = 0.012 + reaching * 0.008;
    waveSpeed = 3.4 + reaching * 3;
    stretch = reaching * 0.07 + Math.sin(time * 3.6) * 0.012;

  } else if (artist.mode === 'FLYING') {
    const tuck = clamp(artist.tuckAmount || 0, 0, 1);
    const spin = artist.flipAngle || 0;
    const speedX = Math.max(90, Math.abs(artist.vx));
    const velPitch = clamp(Math.atan2(artist.vy, speedX) * 0.42, -0.48, 0.48);

    worldX = artist.x;
    worldY = artist.y + 8;

    if (tuck > 0.22) {
      poseKey = 'tuck';
      rot = velPitch * 0.5 + spin * f;
      const squash = 0.94 + Math.sin(time * 24) * 0.05;
      scaleX = squash;
      scaleY = 1.0 / squash;
      showSaltoAura = true;
    } else {
      poseKey = 'fly';
      const ft = clamp(engine.flightT || 0, 0, 1);
      const arch = Math.sin(ft * Math.PI);
      rot = velPitch - f * arch * 0.08;
      scaleX = 1.02 + arch * 0.04;
      scaleY = 0.98 - arch * 0.02;
      // Le corps se cambre selon la montée/descente, jambes et bras battent dans l'air
      bendTarget = clamp(-artist.vy / 1500, -0.16, 0.16) + arch * 0.05;
      waveAmp = 0.026;
      waveSpeed = 10.5;
      waveK = 5.4;
      stretch = 0.03 + ft * 0.05;
    }

  } else if (artist.mode === 'HELD_BY_PARTNER') {
    const step = engine.getCurrentStep();
    const catcher = engine[step.catcher];
    if (engine.transferPhase === 'PLATFORM_PULL') {
      const p = clamp(engine.transferTimer / Math.max(0.1, engine.transferDuration), 0, 1);
      if (p < 0.62) {
        poseKey = 'bar';
        worldX = artist.handR.x;
        worldY = artist.handR.y;
        rot = lerp(-0.35, 0.06, p / 0.62);
        desiredFacing = 1;
        bendTarget = lerp(0.12, -0.03, p / 0.62);
        waveAmp = 0.02;
        waveSpeed = 6;
      } else {
        poseKey = 'salut';
        const px = isAlma ? engine.platform.standAlmaX : engine.platform.standNinoX;
        worldX = lerp(artist.x, px, (p - 0.62) / 0.38);
        worldY = lerp(artist.y + 40, engine.platform.y - 2, (p - 0.62) / 0.38);
        rot = 0;
        desiredFacing = 1;
        waveAmp = 0.012;
      }
    } else {
      // Main dans la main, verrouillée sur les paumes du porteur
      const baseLock = catcher?._visualHandPos || artist.handR;
      poseKey = 'bar';
      worldX = baseLock.x;
      worldY = baseLock.y;
      rot = -artist.rot * 0.92;
      const ctr = catcher?.trapId ? engine.trapezes[catcher.trapId] : null;
      bendTarget = ctr ? -ctr.angVel * 0.2 : 0;
      waveAmp = 0.024;
      waveSpeed = 6.4;
      stretch = 0.03;
    }

  } else if (artist.mode === 'PLATFORM_CATCHER') {
    poseKey = 'platform';
    worldX = engine.platform.standAlmaX + 8;
    worldY = engine.platform.y - 1;
    rot = Math.sin(time * 3.8) * 0.018;
    scaleY = 1.0 + Math.sin(time * 3.8) * 0.015;
    desiredFacing = -1;
    // Debout : le buste se penche vers le voltigeur, appuis qui respirent
    bendTarget = Math.sin(time * 2.1) * 0.03 + (engine.state === 'FLYING' ? 0.05 : 0);
    waveAmp = 0.01;
    waveSpeed = 3.2;
    stretch = Math.sin(time * 3.8) * 0.012;

  } else if (artist.mode === 'SALUT') {
    poseKey = 'salut';
    worldX = isAlma ? engine.platform.standAlmaX : engine.platform.standNinoX;
    worldY = engine.platform.y - 1;
    const bounce = Math.abs(Math.sin(time * 4.5 + (isAlma ? 0 : 1.2))) * 4.5;
    worldY -= bounce;
    rot = Math.sin(time * 3.0 + (isAlma ? 0 : 0.8)) * 0.035;
    desiredFacing = 1;
    // Révérence vivante : le bras levé salue, le buste se balance
    bendTarget = Math.sin(time * 3.0 + (isAlma ? 0.4 : 1.6)) * 0.05;
    waveAmp = 0.018;
    waveSpeed = 5.5;
    stretch = Math.sin(time * 4.5 + (isAlma ? 0 : 1.2)) * 0.015;

  } else {
    // NET_REST : amorti souplement dans le filet miel
    poseKey = 'tuck';
    worldX = artist.x;
    worldY = artist.y - 6 - engine.netDeflect * 0.25;
    rot = f * 0.45 + Math.sin(time * 5.0) * 0.05;
    const sq = clamp(engine.netDeflect / 220, -0.12, 0.16);
    scaleX = 1.05 + sq;
    scaleY = 0.94 - sq * 0.8;
  }

  const spec = specs[poseKey] || specs.bar;
  const img = poses[poseKey] || poses.fly || poses.bar || (isAlma ? assets?.almaSprite : assets?.ninoSprite);
  const { dw, dh } = computeDims(img, spec);
  const flipX = desiredFacing === spec.nativeFacing ? 1 : -1;

  // Changement de pose : mémoriser l'ancienne pour un fondu + petit écrasement/étirement
  if (st.poseKey !== poseKey) {
    st.prev = st.last && st.poseKey ? { ...st.last, startedAt: time } : null;
    st.poseKey = poseKey;
    st.poseSince = time;
    st.bendVel += (bendTarget - st.bend) * 6; // élan résiduel -> rebond naturel
  }
  const blendDur = 0.13;
  const blendT = st.prev ? clamp((time - st.poseSince) / blendDur, 0, 1) : 1;
  if (blendT < 1 && poseKey !== 'tuck') {
    const pop = 0.90 + 0.10 * easeOutBack(blendT);
    scaleX *= pop;
    scaleY *= 2 - pop;
  }

  // Ressort sous-amorti de la courbure (dans l'espace monde, puis converti dans l'espace de la pose)
  {
    let remaining = dt;
    while (remaining > 1e-5) {
      const h = Math.min(remaining, 1 / 120);
      remaining -= h;
      const acc = (bendTarget - st.bend) * 150 - st.bendVel * 11;
      st.bendVel += acc * h;
      st.bend += st.bendVel * h;
    }
    if (dt === 0) st.bend = bendTarget;
    st.bend = clamp(st.bend, -0.3, 0.3);
  }

  const warp = {
    bend: st.bend * calm * (spec.axis === 'V' ? flipX : 1),
    waveAmp: waveAmp * calm,
    wavePhase: time * waveSpeed + (isAlma ? 0 : 1.7),
    waveK,
    stretch: stretch * calm,
  };
  const P = { worldX, worldY, rot, flipX, scaleX, scaleY, dw, dh, warp };

  // Positions monde exactes (mêmes déformations que l'image) pour verrouillage main-à-main et télémétrie
  const hp = warpPoint(spec, warp, dw, dh, spec.handU, spec.handV);
  const cp = warpPoint(spec, warp, dw, dh, spec.chestU, spec.chestV);
  const handWorld = localToWorld(P, hp.lx, hp.ly);
  const chestWorld = localToWorld(P, cp.lx, cp.ly);

  artist._visualHandPos = handWorld;
  artist._poseName = `${id}_${poseKey}`;
  artist._joints = {
    pose: artist._poseName,
    chest: chestWorld,
    handF: handWorld,
    tuckAmount: artist.tuckAmount || 0,
    bend: st.bend,
    kneeAngleDeg: Math.round((poseKey === 'tuck' ? 38 : (poseKey === 'catcher' ? 88 : (poseKey === 'fly' ? 148 : 118))) + st.bend * 120),
    elbowAngleDeg: Math.round((poseKey === 'tuck' ? 52 : (poseKey === 'fly' ? 166 : 132)) + Math.sin(warp.wavePhase) * waveAmp * 400),
  };

  // 1) Aura dorée chaleureuse sous projecteur autour du voltigeur actif
  if (isActiveFlyer && artist.mode !== 'NET_REST') {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const aura = ctx.createRadialGradient(chestWorld.x, chestWorld.y, 8, chestWorld.x, chestWorld.y, 86);
    aura.addColorStop(0, 'rgba(255, 232, 160, 0.28)');
    aura.addColorStop(0.55, 'rgba(246, 188, 92, 0.11)');
    aura.addColorStop(1, 'rgba(246, 188, 92, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(chestWorld.x, chestWorld.y, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 2) Traînée lumineuse pendant le Salto groupé
  if (showSaltoAura) {
    drawSaltoTrail(ctx, chestWorld.x, chestWorld.y, time, isAlma);
  }

  // 3) Écharpe de soie physique d'Alma (derrière le corps)
  if (isAlma && spec.neckU !== undefined) {
    const np = warpPoint(spec, warp, dw, dh, spec.neckU, spec.neckV);
    const neck = localToWorld(P, np.lx, np.ly);
    const back = desiredFacing; // l'écharpe file à l'opposé du regard
    const windX = (engine.windStrength || 0) * 26 - (artist.mode === 'FLYING' ? artist.vx * 0.5 : 0);
    stepScarf(st, neck.x, neck.y, dt, windX, time, back);
    if (calm > 0) drawScarf(ctx, st.scarf, time);
  }

  // 4) Pose peinte en tranches souples, avec fondu depuis la pose précédente
  if (st.prev && blendT < 1) {
    drawWarpedPose(ctx, st.prev.img, st.prev.spec, st.prev.P, 1 - blendT, st.layerB);
    drawWarpedPose(ctx, img, spec, P, 0.35 + 0.65 * blendT, st.layerA);
  } else {
    st.prev = null;
    drawWarpedPose(ctx, img, spec, P, 1, st.layerA);
  }
  st.last = { img, spec, P };

  // 5) Éclat doré chaleureux sur les paumes à portée de prise
  if (catchGlowStrength > 0.02) {
    drawCatchGlow(ctx, handWorld.x, handWorld.y, catchGlowStrength, time);
  }
}

export function drawHomeDuoPortrait() {}
