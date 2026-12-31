// Bille d'Évasion — 100 Niveaux 100 % Uniques (5 Mondes × 20 Niveaux)
// Chaque niveau a son propre tracé unique, ses mécaniques progressives,
// un chemin garanti solvable (vérifié par solveur) et son décor unique (marbleTextures.js).
import { getLevelDecor } from '../engine/marbleTextures.js';

function createRng(seed) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Représentation de grille :
// Pour une grille (cols × rows) :
//   hWalls[r][c] = true s'il y a un mur horizontal ENTRE (c, r-1) et (c, r)  (r = 1..rows-1, c = 0..cols-1)
//   vWalls[r][c] = true s'il y a un mur vertical   ENTRE (c-1, r) et (c, r)  (r = 0..rows-1, c = 1..cols-1)
// Coordonnées normalisées de cellule : (c + 0.5, r + 0.5)
function makeFullWalls(cols, rows) {
  const hWalls = Array.from({ length: rows + 1 }, (_, r) =>
    Array.from({ length: cols }, () => r > 0 && r < rows)
  );
  const vWalls = Array.from({ length: rows }, () =>
    Array.from({ length: cols + 1 }, (_, c) => c > 0 && c < cols)
  );
  return { hWalls, vWalls };
}

function openEdge(walls, c1, r1, c2, r2) {
  if (c1 === c2) {
    const r = Math.max(r1, r2);
    walls.hWalls[r][c1] = false;
  } else if (r1 === r2) {
    const c = Math.max(c1, c2);
    walls.vWalls[r1][c] = false;
  }
}

function isOpen(walls, cols, rows, c1, r1, c2, r2) {
  if (c2 < 0 || c2 >= cols || r2 < 0 || r2 >= rows) return false;
  if (Math.abs(c1 - c2) + Math.abs(r1 - r2) !== 1) return false;
  if (c1 === c2) return !walls.hWalls[Math.max(r1, r2)][c1];
  return !walls.vWalls[r1][Math.max(c1, c2)];
}

// Résout le chemin le plus court dans la grille entre start et goal
export function findGridPath(cols, rows, walls, start, goal, blockedSet = null) {
  const key = (c, r) => `${c},${r}`;
  const q = [[start.c, start.r]];
  const prev = new Map([[key(start.c, start.r), null]]);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (q.length) {
    const [c, r] = q.shift();
    if (c === goal.c && r === goal.r) {
      const path = [];
      let cur = key(c, r);
      while (cur) {
        const [cc, rr] = cur.split(',').map(Number);
        path.push({ c: cc, r: rr });
        cur = prev.get(cur);
      }
      return path.reverse();
    }
    for (const [dc, dr] of dirs) {
      const nc = c + dc, nr = r + dr;
      const nk = key(nc, nr);
      if (prev.has(nk)) continue;
      if (blockedSet && blockedSet.has(nk)) continue;
      if (!isOpen(walls, cols, rows, c, r, nc, nr)) continue;
      prev.set(nk, key(c, r));
      q.push([nc, nr]);
    }
  }
  return null;
}

// Trace un couloir serpentin ou labyrinthe varié selon style (8 algorithmes/styles distincts !)
function carveMaze(cols, rows, seed, style) {
  const rng = createRng(seed);
  const walls = makeFullWalls(cols, rows);
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  const startC = style % 2 === 0 ? 0 : Math.floor(rng() * cols);
  const startR = 0;

  if (style === 'serpentine') {
    // Couloir large serpentin avec poches pièges (idéal niveaux d'initiation)
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols - 1; c++) openEdge(walls, c, r, c + 1, r);
      if (r < rows - 1) {
        const turnCol = r % 2 === 0 ? cols - 1 : 0;
        openEdge(walls, turnCol, r, turnCol, r + 1);
      }
    }
    return walls;
  }

  // Growing Tree paramétrable (mélange DFS long couloir / Prim ramifications / biais H ou V)
  const cells = [[startC, startR]];
  visited[startR][startC] = true;

  while (cells.length) {
    let pickIdx;
    if (style === 'dfs_long') pickIdx = cells.length - 1;
    else if (style === 'prim_branch') pickIdx = Math.floor(rng() * cells.length);
    else if (style === 'hybrid_70') pickIdx = rng() < 0.72 ? cells.length - 1 : Math.floor(rng() * cells.length);
    else if (style === 'hybrid_40') pickIdx = rng() < 0.40 ? cells.length - 1 : Math.floor(rng() * cells.length);
    else if (style === 'oldest_mix') pickIdx = rng() < 0.65 ? cells.length - 1 : 0;
    else pickIdx = rng() < 0.85 ? cells.length - 1 : Math.floor(rng() * cells.length);

    const [c, r] = cells[pickIdx];
    const neighbors = [];
    for (const [dc, dr] of dirs) {
      const nc = c + dc, nr = r + dr;
      if (nc >= 0 && nc < cols && nr >= 0 && nr < rows && !visited[nr][nc]) {
        // Biais directionnel selon le style pour casser toute monotonie visuelle
        let weight = 1;
        if (style === 'horiz_bias' && dr === 0) weight = 3.2;
        if (style === 'vert_bias' && dc === 0) weight = 3.0;
        neighbors.push({ nc, nr, weight });
      }
    }

    if (!neighbors.length) {
      cells.splice(pickIdx, 1);
      continue;
    }

    // Tirage pondéré
    const tot = neighbors.reduce((a, b) => a + b.weight, 0);
    let t = rng() * tot;
    let chosen = neighbors[0];
    for (const n of neighbors) {
      t -= n.weight;
      if (t <= 0) { chosen = n; break; }
    }
    openEdge(walls, c, r, chosen.nc, chosen.nr);
    visited[chosen.nr][chosen.nc] = true;
    cells.push([chosen.nc, chosen.nr]);
  }

  // Ouvre quelques boucles choisies (braiding) pour créer de vraies bifurcations & raccourcis
  const braidRatio = style === 'prim_branch' ? 0.12 : 0.08;
  for (let r = 1; r < rows - 1; r++) {
    for (let c = 1; c < cols - 1; c++) {
      if (rng() < braidRatio) {
        const [dc, dr] = dirs[Math.floor(rng() * 4)];
        openEdge(walls, c, r, c + dc, r + dr);
      }
    }
  }
  return walls;
}

// =========================================================================
// NIVEAUX SIGNATURE FAITS MAIN (1, 2, 3, 4, 5, 25, 60, 100)
// Fidèles aux 5 images de référence tout en ayant des tracés 100 % originaux !
// =========================================================================
function buildHandcraftedLevel(num) {
  const decor = getLevelDecor(num);

  // NIVEAU 1 — Initiation lisible & élégante inspirée de ref_1 & ref_2 (100 % couloirs ouverts sans cases fermées, 3 trous dégagés)
  if (num === 1) {
    const cols = 5, rows = 7;
    const walls = makeFullWalls(cols, rows);
    // Ouvre tout le plateau en couloirs larges et élégants (zéro case fermée type gaufrier !)
    const edges = [
      // Couloir supérieur : départ (0,0) -> droite -> descente
      [0,0,1,0],[1,0,2,0],[2,0,3,0],[3,0,4,0],
      [0,0,0,1],[0,1,1,1],[1,1,2,1],[2,1,2,0],
      [3,0,3,1],[4,0,4,1],[4,1,4,2],
      // Couloir central : droite -> gauche -> descente
      [4,2,3,2],[3,2,2,2],[2,2,1,2],[1,2,0,2],
      [0,2,0,3],[0,3,0,4],[1,2,1,3],[2,3,3,3],[3,3,4,3],[4,3,4,2],
      // Couloir inférieur : gauche -> droite -> sortie (4,6)
      [0,4,1,4],[1,4,2,4],[2,4,3,4],[3,4,4,4],
      [0,4,0,5],[0,5,1,5],[1,5,1,6],[0,5,0,6],[0,6,1,6],[1,6,2,6],[2,6,3,6],
      [2,4,2,5],[3,4,3,5],[3,5,3,6],[4,4,4,5],[4,5,4,6]
    ];
    for (const [c1, r1, c2, r2] of edges) openEdge(walls, c1, r1, c2, r2);
    return {
      id: 1, worldId: 1, cols, rows, walls,
      start: { c: 0, r: 0 }, exit: { c: 4, r: 6 },
      holes: [
        { x: 3.5, y: 1.5, r: 0.29 },
        { x: 1.5, y: 3.5, r: 0.29 },
        { x: 2.5, y: 5.5, r: 0.29 }
      ],
      checkpoints: [], bridges: [], tiltBridges: [], electricWalls: [], turntables: [], sliders: [], switches: [], drawbridges: [], zones: [],
      missionKey: 'mission_tilt_intro',
      parTime: 22, timeLimit: 45, decor
    };
  }

  // NIVEAU 2 — Premières bifurcations & premier tapis rapide (4 trous)
  if (num === 2) {
    const cols = 5, rows = 8;
    const walls = carveMaze(cols, rows, 202602, 'hybrid_70');
    const start = { c: 0, r: 0 }, exit = { c: 4, r: 7 };
    const path = findGridPath(cols, rows, walls, start, exit);
    const holes = pickSafeHoles(cols, rows, walls, path, 4, 202602);
    const boostCell = path[Math.floor(path.length * 0.45)];
    return {
      id: 2, worldId: 1, cols, rows, walls, start, exit, holes,
      checkpoints: [],
      bridges: [], tiltBridges: [], electricWalls: [], turntables: [], sliders: [], switches: [], drawbridges: [],
      zones: [{ c: boostCell.c, r: boostCell.r, type: 'boost' }],
      missionKey: 'mission_avoid_holes',
      parTime: 26, timeLimit: 48, decor
    };
  }

  // NIVEAU 3 (1/3!) — Premier PONT BASCULANT mécanique au-dessus d'un gouffre + bouclier émeraude !
  if (num === 3) {
    const cols = 6, rows = 8;
    const walls = carveMaze(cols, rows, 202603, 'dfs_long');
    const start = { c: 0, r: 0 }, exit = { c: 5, r: 7 };
    const path = findGridPath(cols, rows, walls, start, exit);
    const bridgeIdx = Math.floor(path.length * 0.35);
    const cpIdx = Math.floor(path.length * 0.60);
    const bCell = path[bridgeIdx];
    const bPrev = path[Math.max(0, bridgeIdx - 1)];
    const bNext = path[Math.min(path.length - 1, bridgeIdx + 1)];
    const horiz = (bPrev.r === bCell.r && bNext.r === bCell.r);
    const holes = pickSafeHoles(cols, rows, walls, path, 5, 202603, [bCell, path[cpIdx]]);
    return {
      id: 3, worldId: 1, cols, rows, walls, start, exit, holes,
      checkpoints: [{ c: path[cpIdx].c, r: path[cpIdx].r, style: 'shield' }],
      bridges: [],
      tiltBridges: [{ c: bCell.c, r: bCell.r, dir: horiz ? 'h' : 'v', period: 4.8, phase: 0.4 }],
      electricWalls: [],
      turntables: [], sliders: [], switches: [], drawbridges: [], zones: [],
      missionKey: 'mission_tilt_bridge',
      parTime: 30, timeLimit: 55, decor
    };
  }

  // NIVEAU 4 — Première barrière coulissante sur tige d'acier (rythme doux)
  if (num === 4) {
    const cols = 6, rows = 9;
    const walls = carveMaze(cols, rows, 202604, 'horiz_bias');
    const start = { c: 5, r: 0 }, exit = { c: 0, r: 8 };
    const path = findGridPath(cols, rows, walls, start, exit);
    const cpIdx = Math.floor(path.length * 0.5);
    const slIdx = Math.floor(path.length * 0.68);
    const slCell = path[slIdx];
    const slPrev = path[slIdx - 1];
    const axis = slPrev.c === slCell.c ? 'h' : 'v'; // coulisse perpendiculairement au couloir
    const holes = pickSafeHoles(cols, rows, walls, path, 6, 202604, [path[cpIdx], slCell]);
    return {
      id: 4, worldId: 1, cols, rows, walls, start, exit, holes,
      checkpoints: [{ c: path[cpIdx].c, r: path[cpIdx].r, style: 'shield' }],
      bridges: [], tiltBridges: [], electricWalls: [], turntables: [],
      sliders: [{ c: slCell.c, r: slCell.r, axis, speed: 1.05, phase: 0, span: 0.78 }],
      switches: [], drawbridges: [], zones: [],
      missionKey: 'mission_slider_intro',
      parTime: 34, timeLimit: 56, decor
    };
  }

  // NIVEAU 5 — Début des 5 vies ! Premier interrupteur à levier + porte dorée + checkpoint
  if (num === 5) {
    const cols = 6, rows = 9;
    const walls = carveMaze(cols, rows, 202605, 'hybrid_70');
    const start = { c: 0, r: 0 }, exit = { c: 5, r: 8 };
    const path = findGridPath(cols, rows, walls, start, exit);
    const swIdx = Math.floor(path.length * 0.34);
    const cpIdx = Math.floor(path.length * 0.55);
    const gateIdx = Math.floor(path.length * 0.76);
    const swCell = path[swIdx];
    const gateCell = path[gateIdx];
    const gatePrev = path[gateIdx - 1];
    const holes = pickSafeHoles(cols, rows, walls, path, 7, 202605, [swCell, path[cpIdx], gateCell]);
    return {
      id: 5, worldId: 1, cols, rows, walls, start, exit, holes,
      checkpoints: [{ c: path[cpIdx].c, r: path[cpIdx].r, style: 'shield' }],
      bridges: [], tiltBridges: [], electricWalls: [], turntables: [], sliders: [],
      switches: [{ id: 'sw1', c: swCell.c, r: swCell.r, target: 'db1' }],
      drawbridges: [{ id: 'db1', c: gateCell.c, r: gateCell.r, dir: gatePrev.r === gateCell.r ? 'h' : 'v', startsOpen: false }],
      zones: [],
      missionKey: 'mission_switch_gate',
      parTime: 38, timeLimit: 62, decor
    };
  }

  // NIVEAU 25 — Jalon inspiré de ref_3 : 2 ponts arqués dorés + 1 barrière coulissante + 11 trous
  if (num === 25) {
    const cols = 7, rows = 11;
    const walls = carveMaze(cols, rows, 202625, 'hybrid_70');
    const start = { c: 1, r: 0 }, exit = { c: 4, r: 10 };
    const path = findGridPath(cols, rows, walls, start, exit);
    const b1 = path[Math.floor(path.length * 0.28)];
    const b1p = path[Math.floor(path.length * 0.28) - 1];
    const b2 = path[Math.floor(path.length * 0.72)];
    const b2p = path[Math.floor(path.length * 0.72) - 1];
    const sl = path[Math.floor(path.length * 0.50)];
    const slp = path[Math.floor(path.length * 0.50) - 1];
    const cp = path[Math.floor(path.length * 0.44)];
    const holes = pickSafeHoles(cols, rows, walls, path, 11, 202625, [b1, b2, sl, cp]);
    return {
      id: 25, worldId: 2, cols, rows, walls, start, exit, holes,
      checkpoints: [{ c: cp.c, r: cp.r, style: 'shield' }],
      bridges: [
        { c: b1.c, r: b1.r, dir: b1p.r === b1.r ? 'h' : 'v' },
        { c: b2.c, r: b2.r, dir: b2p.r === b2.r ? 'h' : 'v' }
      ],
      tiltBridges: [], electricWalls: [],
      turntables: [],
      sliders: [{ c: sl.c, r: sl.r, axis: slp.c === sl.c ? 'h' : 'v', speed: 1.25, phase: 0.4, span: 0.8 }],
      switches: [], drawbridges: [], zones: [],
      missionKey: 'mission_bridges_clock',
      parTime: 46, timeLimit: 72, decor
    };
  }

  // NIVEAU 60 (1/3!) — Jalon inspiré de ref_4 + ZONE DE MURS ÉLECTRIQUES haute tension !
  if (num === 60) {
    const cols = 7, rows = 11;
    const walls = carveMaze(cols, rows, 202660, 'prim_branch');
    const start = { c: 1, r: 0 }, exit = { c: 6, r: 10 };
    const path = findGridPath(cols, rows, walls, start, exit);
    const t1 = path[Math.floor(path.length * 0.26)];
    const sw = path[Math.floor(path.length * 0.40)];
    const db = path[Math.floor(path.length * 0.54)];
    const dbp = path[Math.floor(path.length * 0.54) - 1];
    const t2 = path[Math.floor(path.length * 0.72)];
    const cp1 = path[Math.floor(path.length * 0.16)];
    const cp2 = path[Math.floor(path.length * 0.82)];
    const holes = pickSafeHoles(cols, rows, walls, path, 13, 202660, [t1, sw, db, t2, cp1, cp2]);
    const electricWalls = pickElectricWalls(cols, rows, walls, path, start, exit, 4, 202660);
    return {
      id: 60, worldId: 3, cols, rows, walls, start, exit, holes,
      checkpoints: [
        { c: cp1.c, r: cp1.r, style: 'shield' },
        { c: cp2.c, r: cp2.r, style: 'shield' }
      ],
      bridges: [],
      tiltBridges: [],
      electricWalls,
      turntables: [
        { c: t1.c, r: t1.r, speed: 0.95, radius: 0.48 },
        { c: t2.c, r: t2.r, speed: -1.10, radius: 0.48 }
      ],
      sliders: [],
      switches: [{ id: 'sw1', c: sw.c, r: sw.r, target: 'db1' }],
      drawbridges: [{ id: 'db1', c: db.c, r: db.r, dir: dbp.r === db.r ? 'h' : 'v', startsOpen: false }],
      zones: [],
      missionKey: 'mission_electric_walls',
      parTime: 56, timeLimit: 88, decor
    };
  }

  // NIVEAU 100 — Épreuve Finale Royale inspirée de ref_5 : 4 barrières coulissantes + médaillon laurier + pont basculant + sortie impériale !
  if (num === 100) {
    const cols = 8, rows = 12;
    const walls = carveMaze(cols, rows, 2026100, 'hybrid_70');
    const start = { c: 0, r: 0 }, exit = { c: 7, r: 11 };
    const path = findGridPath(cols, rows, walls, start, exit);
    const s1 = path[Math.floor(path.length * 0.18)], s1p = path[Math.floor(path.length * 0.18) - 1];
    const sw = path[Math.floor(path.length * 0.34)];
    const cp = path[Math.floor(path.length * 0.48)];
    const s2 = path[Math.floor(path.length * 0.60)], s2p = path[Math.floor(path.length * 0.60) - 1];
    const db = path[Math.floor(path.length * 0.72)], dbp = path[Math.floor(path.length * 0.72) - 1];
    const s3 = path[Math.floor(path.length * 0.84)], s3p = path[Math.floor(path.length * 0.84) - 1];
    const holes = pickSafeHoles(cols, rows, walls, path, 15, 2026100, [s1, sw, cp, s2, db, s3]);
    return {
      id: 100, worldId: 5, cols, rows, walls, start, exit, holes,
      checkpoints: [{ c: cp.c, r: cp.r, style: 'laurel' }],
      bridges: [{ c: path[Math.floor(path.length * 0.27)].c, r: path[Math.floor(path.length * 0.27)].r, dir: 'h' }],
      tiltBridges: [], electricWalls: [],
      turntables: [{ c: path[Math.floor(path.length * 0.90)].c, r: path[Math.floor(path.length * 0.90)].r, speed: 1.15, radius: 0.46 }],
      sliders: [
        { c: s1.c, r: s1.r, axis: s1p.c === s1.c ? 'h' : 'v', speed: 1.35, phase: 0, span: 0.80 },
        { c: s2.c, r: s2.r, axis: s2p.c === s2.c ? 'h' : 'v', speed: 1.50, phase: 1.6, span: 0.80 },
        { c: s3.c, r: s3.r, axis: s3p.c === s3.c ? 'h' : 'v', speed: 1.60, phase: 3.1, span: 0.80 },
      ],
      switches: [{ id: 'sw1', c: sw.c, r: sw.r, target: 'db1' }],
      drawbridges: [{ id: 'db1', c: db.c, r: db.r, dir: dbp.r === db.r ? 'h' : 'v', startsOpen: false }],
      zones: [{ c: path[Math.floor(path.length * 0.40)].c, r: path[Math.floor(path.length * 0.40)].r, type: 'boost' }],
      missionKey: 'mission_final_100',
      parTime: 75, timeLimit: 112, decor
    };
  }

  return null;
}

// Choisit des positions de trous 100 % ÉQUITABLES (sur des impasses / poches adjacentes au chemin,
// ou décalées sur un coin de cellule large) — JAMAIS un trou qui bloque mathématiquement le passage !
function pickSafeHoles(cols, rows, walls, mainPath, count, seed, reservedCells = []) {
  const rng = createRng(seed * 37 + 19);
  const pathSet = new Set(mainPath.map(p => `${p.c},${p.r}`));
  const resSet = new Set(reservedCells.filter(Boolean).map(p => `${p.c},${p.r}`));
  resSet.add(`${mainPath[0].c},${mainPath[0].r}`);
  resSet.add(`${mainPath[mainPath.length - 1].c},${mainPath[mainPath.length - 1].r}`);

  const candidates = [];
  // 1) Priorité aux cellules hors chemin principal (impasses & embranchements dangereux = 100 % lisibles & jamais bloquants!)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const k = `${c},${r}`;
      if (pathSet.has(k) || resSet.has(k)) continue;
      candidates.push({ x: c + 0.5, y: r + 0.5, r: 0.29, priority: 1, key: k });
    }
  }

  // Mélange déterministe
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  const chosen = [];
  for (const cand of candidates) {
    if (chosen.length >= count) break;
    // Évite deux trous collés l'un à l'autre pour garder un plateau aéré et chic
    if (chosen.some(h => Math.hypot(h.x - cand.x, h.y - cand.y) < 1.15)) continue;
    chosen.push({ x: cand.x, y: cand.y, r: cand.r });
  }

  // 2) Si besoin de plus de trous (petites grilles), ajoute des trous de coin latéral sur le chemin
  // uniquement dans une cellule où un bord est libre de l'autre côté (espace de passage > 0.62 unité vs bille 0.24!)
  if (chosen.length < count) {
    for (let i = 2; i < mainPath.length - 2 && chosen.length < count; i += 2) {
      const p = mainPath[i];
      const k = `${p.c},${p.r}`;
      if (resSet.has(k)) continue;
      // Place le trou dans un coin qui n'est pas sur l'axe entrée->sortie de la cellule
      const prev = mainPath[i - 1], next = mainPath[i + 1];
      if (prev.c !== next.c && prev.r !== next.r) {
        // Virage : coin extérieur opposé à la diagonale intérieure (rayon discret 0.23, laisse large passage!)
        const ox = (prev.c + next.c - 2 * p.c) > 0 ? -0.26 : 0.26;
        const oy = (prev.r + next.r - 2 * p.r) > 0 ? -0.26 : 0.26;
        const hx = p.c + 0.5 + ox, hy = p.r + 0.5 + oy;
        if (!chosen.some(h => Math.hypot(h.x - hx, h.y - hy) < 1.05)) {
          chosen.push({ x: hx, y: hy, r: 0.22 });
        }
      }
    }
  }
  return chosen;
}

// Sélectionne une zone cohérente de murs intérieurs ÉLECTRIQUES le long du milieu du parcours (jamais collés au départ/sortie !)
function pickElectricWalls(cols, rows, walls, mainPath, start, exit, count, seed) {
  const rng = createRng(seed * 53 + 11);
  const picked = [];
  const seen = new Set();
  const lo = Math.max(2, Math.floor(mainPath.length * 0.22));
  const hi = Math.min(mainPath.length - 3, Math.floor(mainPath.length * 0.78));
  const candidates = [];

  for (let i = lo; i <= hi; i++) {
    const { c, r } = mainPath[i];
    if (Math.hypot(c - start.c, r - start.r) < 2.2) continue;
    if (Math.hypot(c - exit.c, r - exit.r) < 1.8) continue;
    // Regarde les murs intérieurs bordant cette cellule (jamais la bordure extérieure du plateau)
    if (r > 0 && walls.hWalls[r][c]) candidates.push({ type: 'h', c, r });
    if (r + 1 < rows && walls.hWalls[r + 1][c]) candidates.push({ type: 'h', c, r: r + 1 });
    if (c > 0 && walls.vWalls[r][c]) candidates.push({ type: 'v', c, r });
    if (c + 1 < cols && walls.vWalls[r][c + 1]) candidates.push({ type: 'v', c: c + 1, r });
  }

  for (const cand of candidates) {
    const k = `${cand.type}:${cand.c},${cand.r}`;
    if (seen.has(k)) continue;
    seen.add(k);
    // Choisit un tronçon groupé (zone électrique lisible) avec un peu de variété
    if (picked.length < count && (picked.length === 0 || rng() < 0.72)) {
      picked.push(cand);
    }
  }
  for (const cand of candidates) {
    if (picked.length >= count) break;
    const k = `${cand.type}:${cand.c},${cand.r}`;
    if (!picked.some(p => p.type === cand.type && p.c === cand.c && p.r === cand.r)) {
      picked.push(cand);
    }
  }
  return picked.slice(0, count);
}

const STYLES = ['dfs_long', 'hybrid_70', 'horiz_bias', 'prim_branch', 'vert_bias', 'hybrid_40', 'oldest_mix'];

const START_EXIT_PAIRS = [
  (c, r) => [{ c: 0, r: 0 }, { c: c - 1, r: r - 1 }],
  (c, r) => [{ c: c - 1, r: 0 }, { c: 0, r: r - 1 }],
  (c, r) => [{ c: Math.floor(c / 2), r: 0 }, { c: Math.floor(c / 2), r: r - 1 }],
  (c, r) => [{ c: 0, r: r - 1 }, { c: c - 1, r: 0 }],
  (c, r) => [{ c: c - 1, r: r - 1 }, { c: 0, r: 0 }],
  (c, r) => [{ c: 1, r: 0 }, { c: c - 2, r: r - 1 }],
];

// Génère n'importe lequel des 100 niveaux (1..100) avec garantie de diversité & solvabilité
export function getLevel(num) {
  const n = Math.max(1, Math.min(100, Math.floor(num)));
  const handcrafted = buildHandcraftedLevel(n);
  if (handcrafted) return handcrafted;

  const decor = getLevelDecor(n);
  const worldId = decor.worldId;
  const inWorld = decor.inWorld; // 0..19
  const rng = createRng(n * 7919 + worldId * 101);

  // Taille de plateau qui varie & progresse par monde + niveaux respiration
  const isBreather = (n % 5 === 0) && n < 95;
  let cols, rows;
  if (worldId === 1) { cols = n < 12 ? 6 : 7; rows = n < 10 ? 9 : 10; }
  else if (worldId === 2) { cols = 7; rows = inWorld < 10 ? 10 : 11; }
  else if (worldId === 3) { cols = 7; rows = 11; }
  else if (worldId === 4) { cols = inWorld < 10 ? 7 : 8; rows = 11; }
  else { cols = 8; rows = inWorld < 10 ? 11 : 12; }

  const style = STYLES[(n * 3 + worldId) % STYLES.length];
  const [start, exit] = START_EXIT_PAIRS[(n + worldId * 2) % START_EXIT_PAIRS.length](cols, rows);
  const walls = carveMaze(cols, rows, n * 1009 + 77, style);
  const path = findGridPath(cols, rows, walls, start, exit);

  const reserved = [];
  const checkpoints = [];
  const bridges = [];
  const tiltBridges = [];
  const electricWalls = [];
  const turntables = [];
  const sliders = [];
  const switches = [];
  const drawbridges = [];
  const zones = [];

  const pickAt = (frac) => {
    const i = Math.max(2, Math.min(path.length - 3, Math.floor(path.length * frac)));
    return { i, cell: path[i], prev: path[i - 1], next: path[i + 1] };
  };
  const notReserved = (c) => !reserved.some(r => r.c === c.c && r.r === c.r);

  // 1) Points de contrôle (dès niveau 6, 1 puis 2 sur les longs niveaux)
  const cp1 = pickAt(0.48);
  checkpoints.push({ c: cp1.cell.c, r: cp1.cell.r, style: worldId === 5 ? 'laurel' : 'shield' });
  reserved.push(cp1.cell);
  if (n >= 45 && path.length >= 24) {
    const cp2 = pickAt(0.76);
    if (notReserved(cp2.cell)) {
      checkpoints.push({ c: cp2.cell.c, r: cp2.cell.r, style: worldId === 5 ? 'laurel' : 'shield' });
      reserved.push(cp2.cell);
    }
  }

  // 2) Ponts arqués (Monde 1 niv. 8+, Monde 3 ponts multiples, Monde 5)
  if ((worldId === 1 && n >= 8 && n % 2 === 0) || worldId === 3 || (worldId >= 2 && n % 3 === 0)) {
    const b1 = pickAt(0.28);
    if (notReserved(b1.cell)) {
      const horiz = (b1.prev.r === b1.cell.r && b1.next.r === b1.cell.r);
      bridges.push({ c: b1.cell.c, r: b1.cell.r, dir: horiz ? 'h' : 'v' });
      reserved.push(b1.cell);
    }
    if (worldId === 3 && path.length >= 20) {
      const b2 = pickAt(0.66);
      if (notReserved(b2.cell)) {
        const horiz = (b2.prev.r === b2.cell.r && b2.next.r === b2.cell.r);
        bridges.push({ c: b2.cell.c, r: b2.cell.r, dir: horiz ? 'h' : 'v' });
        reserved.push(b2.cell);
      }
    }
  }

  // 3) Plateformes tournantes (Horlogerie Monde 2+, Navire Monde 3, Palais Monde 5)
  if (worldId === 2 || (worldId >= 3 && n % 2 === 0)) {
    const t1 = pickAt(0.36);
    if (notReserved(t1.cell)) {
      const spd = (0.85 + (worldId - 1) * 0.12) * (n % 2 === 0 ? 1 : -1);
      turntables.push({ c: t1.cell.c, r: t1.cell.r, speed: spd, radius: 0.47 });
      reserved.push(t1.cell);
    }
    if ((worldId === 2 && inWorld >= 10) || worldId === 5) {
      const t2 = pickAt(0.68);
      if (notReserved(t2.cell)) {
        turntables.push({ c: t2.cell.c, r: t2.cell.r, speed: -1.05, radius: 0.47 });
        reserved.push(t2.cell);
      }
    }
  }

  // 4) Interrupteur à levier + Pont-levis / Porte (toujours l'interrupteur AVANT la porte sur le chemin !)
  if (n >= 10 && (n % 2 === 1 || worldId >= 3)) {
    const sw = pickAt(0.24);
    const db = pickAt(0.62);
    if (notReserved(sw.cell) && notReserved(db.cell)) {
      switches.push({ id: 'sw1', c: sw.cell.c, r: sw.cell.r, target: 'db1' });
      drawbridges.push({ id: 'db1', c: db.cell.c, r: db.cell.r, dir: db.prev.r === db.cell.r ? 'h' : 'v', startsOpen: false });
      reserved.push(sw.cell, db.cell);
    }
  }

  // 5) Barrières coulissantes sur tiges acier (dès niv. 7, multipliées dans Mondes 4 & 5)
  const sliderCount = isBreather ? 1 : (worldId === 1 ? (n >= 7 ? 1 : 0) : worldId === 2 ? 1 : worldId === 3 ? 2 : worldId === 4 ? 2 : 3);
  const sliderFracs = [0.20, 0.56, 0.84];
  for (let s = 0; s < sliderCount; s++) {
    const sl = pickAt(sliderFracs[s % sliderFracs.length]);
    if (notReserved(sl.cell)) {
      const axis = sl.prev.c === sl.cell.c ? 'h' : 'v';
      sliders.push({
        c: sl.cell.c, r: sl.cell.r, axis,
        speed: 1.0 + worldId * 0.12 + s * 0.15,
        phase: rng() * Math.PI * 2,
        span: 0.78
      });
      reserved.push(sl.cell);
    }
  }

  // 6) Surfaces spéciales (accélération / ralentissement velours / chaleur volcanique)
  if (n >= 9) {
    const z1 = pickAt(0.32);
    if (notReserved(z1.cell)) {
      zones.push({ c: z1.cell.c, r: z1.cell.r, type: (n % 2 === 0 || worldId === 4) ? 'boost' : 'slow' });
      reserved.push(z1.cell);
    }
    if (worldId >= 4) {
      const z2 = pickAt(0.72);
      if (notReserved(z2.cell)) {
        zones.push({ c: z2.cell.c, r: z2.cell.r, type: 'boost' });
        reserved.push(z2.cell);
      }
    }
  }

  // 6b) Règle permanente d'Anthony (13/12) : 1 niveau sur 3 (33/100 exact) avec PONTS BASCULANTS ou ZONES DE MURS ÉLECTRIQUES !
  if (n % 3 === 0) {
    if (n % 6 === 3) {
      // Cherche la 1re cellule libre sur le parcours pour garantir 100 % des niveaux multiples de 6+3 avec pont basculant !
      const tryFracs = [0.30, 0.42, 0.58, 0.22, 0.68, 0.74, 0.34, 0.52];
      for (const fr of tryFracs) {
        const tb1 = pickAt(fr);
        if (notReserved(tb1.cell)) {
          const horiz = (tb1.prev.r === tb1.cell.r && tb1.next.r === tb1.cell.r);
          tiltBridges.push({
            c: tb1.cell.c, r: tb1.cell.r, dir: horiz ? 'h' : 'v',
            period: Math.max(3.6, 4.9 - (worldId - 1) * 0.28),
            phase: (n * 0.7) % 4.0
          });
          reserved.push(tb1.cell);
          break;
        }
      }
      if (worldId >= 3 && path.length >= 20) {
        for (const fr of [0.66, 0.74, 0.54, 0.44]) {
          const tb2 = pickAt(fr);
          if (notReserved(tb2.cell)) {
            const horiz = (tb2.prev.r === tb2.cell.r && tb2.next.r === tb2.cell.r);
            tiltBridges.push({
              c: tb2.cell.c, r: tb2.cell.r, dir: horiz ? 'h' : 'v',
              period: Math.max(3.4, 4.6 - (worldId - 1) * 0.25),
              phase: (n * 0.7 + 2.1) % 4.0
            });
            reserved.push(tb2.cell);
            break;
          }
        }
      }
    } else {
      // Zone de murs ÉLECTRIQUES (à ne pas toucher sinon recommencer !)
      const eCount = Math.min(5, 2 + Math.floor(worldId * 0.75));
      electricWalls.push(...pickElectricWalls(cols, rows, walls, path, start, exit, eCount, n * 313 + 7));
      // Dans les mondes experts 4–5 (multiples de 12), on ajoute aussi 1 pont basculant !
      if (worldId >= 4 && n % 12 === 0) {
        for (const fr of [0.38, 0.52, 0.64, 0.28]) {
          const tb = pickAt(fr);
          if (notReserved(tb.cell)) {
            const horiz = (tb.prev.r === tb.cell.r && tb.next.r === tb.cell.r);
            tiltBridges.push({ c: tb.cell.c, r: tb.cell.r, dir: horiz ? 'h' : 'v', period: 3.9, phase: 1.1 });
            reserved.push(tb.cell);
            break;
          }
        }
      }
    }
  }

  // 7) Trous noirs profonds équitables (croissance douce avec respirations)
  const baseHoles = 5 + Math.floor(n * 0.10);
  const holeCount = isBreather ? Math.max(5, baseHoles - 2) : Math.min(16, baseHoles);
  const holes = pickSafeHoles(cols, rows, walls, path, holeCount, n * 911 + 17, reserved);

  const missionKey = electricWalls.length
    ? 'mission_electric_walls'
    : tiltBridges.length
      ? 'mission_tilt_bridge'
      : switches.length
        ? 'mission_switch_gate'
        : turntables.length
          ? 'mission_turntable_switch'
          : bridges.length
            ? 'mission_bridges_clock'
            : sliders.length
              ? 'mission_slider_intro'
              : 'mission_avoid_holes';

  // Temps limite calibré selon la difficulté réelle (longueur + mécanismes + monde)
  const rawLimit = Math.round(
    26 + path.length * 1.45 + sliders.length * 5 + tiltBridges.length * 8 + electricWalls.length * 4 + switches.length * 6 - (worldId - 1) * 2
  );
  const timeLimit = Math.max(44, Math.min(125, rawLimit));

  return {
    id: n, worldId, cols, rows, walls, start, exit, holes,
    checkpoints, bridges, tiltBridges, electricWalls, turntables, sliders, switches, drawbridges, zones,
    missionKey,
    parTime: Math.round(24 + n * 0.48),
    timeLimit,
    decor
  };
}

// Calcule une empreinte unique du tracé pour garantir 0 doublon parmi les 100 niveaux
export function getLevelSignature(lvl) {
  const h = lvl.walls.hWalls.map(r => r.map(v => (v ? '1' : '0')).join('')).join('/');
  const v = lvl.walls.vWalls.map(r => r.map(v => (v ? '1' : '0')).join('')).join('/');
  return `${lvl.cols}x${lvl.rows}|${lvl.start.c},${lvl.start.r}->${lvl.exit.c},${lvl.exit.r}|${h}|${v}`;
}
