// Le Bracelet de Jade — Géométrie exacte du Long Serpent Maya & Physique 2D du Bracelet enfilé autour du serpent
// RÈGLE D'ANTHONY :
// - Le bracelet est ENFILÉ DIRECTEMENT AUTOUR DU SERPENT (pas sur une branche/liane séparée).
// - Le serpent est BEAUCOUP PLUS LONG (longs lacets sinueux, avec monde étendu & caméra fluide sur les longs parcours).
// - Le joueur tient le bracelet (doigt / souris / 4 flèches / ZQSD) et se déplace librement en 2D (gauche/droite/haut/bas)
//   selon l'orientation du serpent. Si le bord intérieur du bracelet touche la peau du serpent -> CONTACT !

export function sampleCatmullRom(controlPts, samplesPerSeg = 26) {
  if (!controlPts || controlPts.length < 2) return [];
  const pts = [];
  const n = controlPts.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = controlPts[Math.max(0, i - 1)];
    const p1 = controlPts[i];
    const p2 = controlPts[i + 1];
    const p3 = controlPts[Math.min(n - 1, i + 2)];
    for (let s = 0; s < samplesPerSeg; s++) {
      const t = s / samplesPerSeg;
      const t2 = t * t;
      const t3 = t2 * t;
      const x = 0.5 * (
        (2 * p1[0]) +
        (-p0[0] + p2[0]) * t +
        (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
        (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3
      );
      const y = 0.5 * (
        (2 * p1[1]) +
        (-p0[1] + p2[1]) * t +
        (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
        (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3
      );
      pts.push({ x, y });
    }
  }
  const last = controlPts[n - 1];
  pts.push({ x: last[0], y: last[1] });
  return buildArcLengthTable(pts);
}

export function buildArcLengthTable(rawPts) {
  const pts = [];
  let total = 0;
  for (let i = 0; i < rawPts.length; i++) {
    if (i > 0) {
      total += Math.hypot(rawPts[i].x - rawPts[i - 1].x, rawPts[i].y - rawPts[i - 1].y);
    }
    pts.push({ x: rawPts[i].x, y: rawPts[i].y, dist: total, u: 0, tx: 1, ty: 0, nx: 0, ny: -1 });
  }
  const denom = total || 1;
  for (let i = 0; i < pts.length; i++) {
    pts[i].u = pts[i].dist / denom;
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    pts[i].tx = dx / len;
    pts[i].ty = dy / len;
    pts[i].nx = -pts[i].ty;
    pts[i].ny = pts[i].tx;
  }
  pts.totalLength = total;
  return pts;
}

export function evalCurveAt(table, u) {
  const clamped = Math.max(0, Math.min(1, u));
  let lo = 0;
  let hi = table.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (table[mid].u <= clamped) lo = mid;
    else hi = mid;
  }
  const a = table[lo];
  const b = table[hi];
  const span = Math.max(1e-6, b.u - a.u);
  const f = Math.max(0, Math.min(1, (clamped - a.u) / span));
  const tx = a.tx + (b.tx - a.tx) * f;
  const ty = a.ty + (b.ty - a.ty) * f;
  const len = Math.hypot(tx, ty) || 1;
  return {
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f,
    tx: tx / len,
    ty: ty / len,
    nx: -ty / len,
    ny: tx / len,
    u: clamped,
  };
}

/**
 * Évalue la géométrie vivante complète du serpent à l'instant t :
 * - Corps très long en coordonnées monde (x ∈ [0.10..0.90], y peut s'étendre au-delà de 1.0 sur les longs serpents!)
 * - Respiration cyclique qui gonfle/dégonfle certains tronçons (avec halo annonciateur clair)
 * - Ondulation douce du corps (Monde 3 rivière, Monde 4 vent dans les cimes, Monde 5 marécage)
 * - Balancement léger de la queue et de la tête
 * - Arches de pierre Maya (Monde 2) qui s'ouvrent et se ferment en rythme autour d'un tronçon du serpent
 */
export function evaluateSnakeState(levelRuntime, time) {
  const lvl = levelRuntime.level;
  const base = levelRuntime.snakeBase;
  const mech = lvl.mechanics || {};
  const baseRadius = lvl.snakeRadius || 0.025;
  const breathZones = lvl.breathZones || [];
  const n = base.length;
  const points = new Array(n);

  for (let i = 0; i < n; i++) {
    const p = base[i];
    const u = p.u;

    // Profil naturel : queue fine au départ A (u=0..0.08), corps homogène lisible, cou affiné juste avant la tête B (u=1)
    let taper = 1.0;
    if (u < 0.07) taper = 0.58 + (u / 0.07) * 0.42;
    else if (u > 0.94) taper = 0.92;

    let radius = baseRadius * taper;
    let dx = 0;
    let dy = 0;
    let warn = 0;

    // Respiration cyclique sur zones ciblées (gonfle le tronçon, réduisant le jeu libre dans le bracelet)
    for (let z = 0; z < breathZones.length; z++) {
      const bz = breathZones[z];
      const distU = Math.abs(u - bz.u);
      const widthU = bz.width || 0.065;
      if (distU < widthU) {
        const bell = Math.cos((distU / widthU) * Math.PI * 0.5) ** 2;
        const period = bz.period || 4.2;
        const phase = ((time + (bz.phase || 0)) % period) / period;
        let swell = 0;
        let wLevel = 0;
        // 0.00..0.48 : repos calme (grande ouverture dans le bracelet)
        // 0.48..0.66 : signe annonciateur doré-ambre
        // 0.66..0.88 : gonflement du serpent
        // 0.88..1.00 : dégonflement doux
        if (phase >= 0.48 && phase < 0.66) {
          wLevel = Math.sin(((phase - 0.48) / 0.18) * Math.PI);
          swell = 0.12 * ((phase - 0.48) / 0.18);
        } else if (phase >= 0.66 && phase < 0.88) {
          const s = (phase - 0.66) / 0.22;
          swell = 0.12 + 0.88 * Math.sin(s * Math.PI);
          wLevel = Math.max(0.4, Math.sin(s * Math.PI));
        } else if (phase >= 0.88) {
          swell = 0.12 * (1 - (phase - 0.88) / 0.12);
        }
        radius += (bz.swellRadius || 0.017) * swell * bell;
        if (wLevel * bell > warn) warn = wLevel * bell;
      }
    }

    // Ondulation vivante douce du serpent (le joueur doit suivre l'ondulation gauche/droite ou haut/bas !)
    const anchorFade = Math.sin(Math.PI * Math.max(0, Math.min(1, u)));
    if (mech.bodyWaveAmp && mech.bodyWaveAmp > 0) {
      const wave = Math.sin(time * (mech.bodyWaveSpeed || 1.25) + u * Math.PI * (mech.bodyWaveFreq || 4.0));
      dx += p.nx * wave * mech.bodyWaveAmp * anchorFade;
      dy += p.ny * wave * mech.bodyWaveAmp * anchorFade;
    }

    // Coup de vent rythmique Monde 4 (annonce claire + léger décalage latéral)
    if (mech.windGustAmp && mech.windGustAmp > 0) {
      const cycle = (time * (mech.windGustSpeed || 0.72)) % (Math.PI * 2);
      const gust = Math.max(0, Math.sin(cycle)) ** 2;
      dx += gust * mech.windGustAmp * anchorFade;
      if (gust > 0.25) warn = Math.max(warn, gust * 0.45 * anchorFade);
    }

    // Léger balancement de la queue (Monde 2+)
    if (mech.tailSwayAmp && u > 0.03 && u < 0.16) {
      const fade = Math.sin(((u - 0.03) / 0.13) * Math.PI);
      const sway = Math.sin(time * (mech.tailSwaySpeed || 1.6)) * mech.tailSwayAmp * fade;
      dx += p.nx * sway;
      dy += p.ny * sway;
    }

    points[i] = {
      x: p.x + dx,
      y: p.y + dy,
      u,
      tx: p.tx,
      ty: p.ty,
      nx: p.nx,
      ny: p.ny,
      radius,
      warn,
    };
  }

  // Recalcule tangentes & normales réelles après ondulation pour que le bracelet s'aligne au pixel près
  for (let i = 0; i < n; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(n - 1, i + 1)];
    const ddx = next.x - prev.x;
    const ddy = next.y - prev.y;
    const len = Math.hypot(ddx, ddy) || 1;
    points[i].tx = ddx / len;
    points[i].ty = ddy / len;
    points[i].nx = -points[i].ty;
    points[i].ny = points[i].tx;
  }

  // Langue bifide décorative/animée à la tête (signe vivant sans jamais piéger injustement le point B)
  let tongue = null;
  if (mech.tonguePeriod && mech.tonguePeriod > 0) {
    const head = points[n - 1];
    const period = mech.tonguePeriod;
    const phase = ((time + (mech.tonguePhase || 0)) % period) / period;
    let warn = 0;
    let ext = 0;
    if (phase >= 0.62 && phase < 0.76) warn = (phase - 0.62) / 0.14;
    else if (phase >= 0.76 && phase < 0.90) {
      warn = 1;
      ext = Math.sin(((phase - 0.76) / 0.14) * Math.PI);
    }
    const angle = Math.atan2(head.ty, head.tx);
    const maxLen = 0.055;
    tongue = {
      ox: head.x + Math.cos(angle) * (head.radius * 1.45),
      oy: head.y + Math.sin(angle) * (head.radius * 1.45),
      angle,
      warn,
      ext,
      tipX: head.x + Math.cos(angle) * (head.radius * 1.45 + maxLen * ext),
      tipY: head.y + Math.sin(angle) * (head.radius * 1.45 + maxLen * ext),
    };
  }

  // Arches de pierre Maya (Monde 2 + finales Monde 5) qui s'ouvrent / se ferment en rythme autour du serpent
  const arches = [];
  if (Array.isArray(lvl.arches)) {
    for (const ar of lvl.arches) {
      const period = ar.period || 4.4;
      const phase = ((time + (ar.phase || 0)) % period) / period;
      let closed = 0;
      let warn = 0;
      if (phase >= 0.50 && phase < 0.68) warn = (phase - 0.50) / 0.18;
      else if (phase >= 0.68 && phase < 0.90) {
        warn = 1;
        closed = Math.sin(((phase - 0.68) / 0.22) * Math.PI);
      }
      arches.push({ ...ar, closed, warn });
    }
  }

  return { points, tongue, arches };
}

export function evalDynamicSnakeAt(snakePoints, u) {
  const clamped = Math.max(0, Math.min(1, u));
  let lo = 0;
  let hi = snakePoints.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (snakePoints[mid].u <= clamped) lo = mid;
    else hi = mid;
  }
  const a = snakePoints[lo];
  const b = snakePoints[hi];
  const span = Math.max(1e-6, b.u - a.u);
  const f = Math.max(0, Math.min(1, (clamped - a.u) / span));
  const tx = a.tx + (b.tx - a.tx) * f;
  const ty = a.ty + (b.ty - a.ty) * f;
  const len = Math.hypot(tx, ty) || 1;
  return {
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f,
    tx: tx / len,
    ty: ty / len,
    nx: -ty / len,
    ny: tx / len,
    radius: a.radius + (b.radius - a.radius) * f,
    warn: a.warn + (b.warn - a.warn) * f,
    u: clamped,
  };
}

export function projectBraceletLocallyOnSnake(snakePoints, currentU, bx, by, searchWindow = 0.09) {
  const n = snakePoints.length;
  const uMin = Math.max(0, currentU - searchWindow);
  const uMax = Math.min(1, currentU + searchWindow);

  let bestIdx = 0;
  let bestDistSq = Infinity;

  for (let i = 0; i < n; i++) {
    const p = snakePoints[i];
    if (p.u < uMin || p.u > uMax) continue;
    const dx = bx - p.x;
    const dy = by - p.y;
    const d2 = dx * dx + dy * dy;
    if (d2 < bestDistSq) {
      bestDistSq = d2;
      bestIdx = i;
    }
  }

  // Raffinement continu sur le segment adjacent [bestIdx-1..bestIdx+1]
  let bestU = snakePoints[bestIdx].u;
  let bestPt = snakePoints[bestIdx];
  let bestD = Math.sqrt(bestDistSq);

  for (const segStart of [bestIdx - 1, bestIdx]) {
    if (segStart < 0 || segStart >= n - 1) continue;
    const a = snakePoints[segStart];
    const b = snakePoints[segStart + 1];
    const abx = b.x - a.x;
    const aby = b.y - a.y;
    const l2 = abx * abx + aby * aby;
    if (l2 < 1e-9) continue;
    const t = Math.max(0, Math.min(1, ((bx - a.x) * abx + (by - a.y) * aby) / l2));
    const px = a.x + abx * t;
    const py = a.y + aby * t;
    const d = Math.hypot(bx - px, by - py);
    if (d < bestD) {
      bestD = d;
      bestU = a.u + (b.u - a.u) * t;
      bestPt = evalDynamicSnakeAt(snakePoints, bestU);
    }
  }

  const dx = bx - bestPt.x;
  const dy = by - bestPt.y;
  const lateralOffset = dx * bestPt.nx + dy * bestPt.ny;
  return {
    u: bestU,
    snakePt: bestPt,
    lateralOffset,
    absOffset: Math.abs(lateralOffset),
  };
}

/**
 * Vérifie si le bord intérieur du bracelet (rayon intérieur = braceletInnerRadius) touche le serpent
 * (rayon du serpent = snakePt.radius) OU une arche de pierre fermée.
 * - clearance = braceletInnerRadius - snakePt.radius (jeu libre total de chaque côté)
 * - margin = clearance - absOffset (> 0 = sain, <= 0 = contact avec les écailles du serpent !)
 */
export function evaluateBraceletContact(levelRuntime, braceletX, braceletY, currentU, time, precomputedState = null) {
  const snakeState = precomputedState || evaluateSnakeState(levelRuntime, time);
  const proj = projectBraceletLocallyOnSnake(snakeState.points, currentU, braceletX, braceletY, 0.09);
  const innerR = levelRuntime.level.braceletInnerRadius || 0.056;

  // Jeu libre disponible entre l'intérieur de l'anneau et la peau du serpent
  const clearance = innerR - proj.snakePt.radius;
  let margin = clearance - proj.absOffset;
  let hitSource = margin <= 0 ? 'snake' : null;
  const dangerRatio = clearance > 0.001
    ? Math.max(0, Math.min(1.5, proj.absOffset / clearance))
    : 1.5;

  // Arches de pierre Maya (Monde 2+)
  for (const ar of snakeState.arches) {
    if (ar.closed > 0.52 && Math.abs(proj.u - ar.u) < 0.022) {
      margin = -0.015;
      hitSource = 'arch';
    }
  }

  return {
    hit: margin <= 0,
    margin,
    clearance,
    dangerRatio,
    hitSource,
    proj,
    snakeState,
  };
}

export function buildLevelRuntime(level) {
  const snakeBase = sampleCatmullRom(level.snakeControlPts, 28);
  let minY = 999;
  let maxY = -999;
  for (const p of snakeBase) {
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  return {
    level,
    snakeBase,
    minY,
    maxY,
    spanY: Math.max(0.8, maxY - minY + 0.24),
  };
}
