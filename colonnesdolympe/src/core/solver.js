// Les Colonnes d'Olympe — Solveur architectural & Indice tactique
// Vérifie qu'un niveau possède au moins une solution valide et calcule le meilleur prochain coup.

import { ENGINE_STATUS, TempleEngine } from './engine.js';

/**
 * Évalue heuristiquement la qualité architecturale d'un plateau en cours.
 */
function evaluateState(engine) {
  let score = 0;
  for (const colDef of engine.columns) {
    if (colDef.completed) {
      score += 500;
      continue;
    }
    const info = engine.inspectColumnBay(colDef.bay);
    if (info.overbuilt) {
      score -= 180 * (info.height - colDef.targetHeight);
    } else if (info.hasGap) {
      score -= 150;
    } else {
      score += info.solidHeight * 35;
    }
    // Bonus motifs alignés, malus motifs faux
    for (const g of colDef.motifGoals) {
      const cell = engine.grid[colDef.bay][g.row];
      if (cell) {
        if (cell.motif === g.motif) score += 90;
        else score -= 220;
      }
    }
  }

  // Léger malus pour les pierres parasites trop hautes dans les baies neutres
  for (let x = 0; x < engine.cols; x++) {
    if (engine.getColumnDef(x)) continue;
    let h = 0;
    for (let y = 0; y < engine.rows; y++) {
      if (engine.grid[x][y]) h = y + 1;
    }
    score -= h * 12;
  }

  return score;
}

/**
 * Rejoue un plan exact [{ x, rotation }] sur un niveau pour vérifier mathématiquement sa validité.
 */
export function verifySolutionPlan(levelDef, plan) {
  if (!Array.isArray(plan) || plan.length === 0) {
    return { valid: false, reason: 'empty_plan' };
  }
  const eng = new TempleEngine(levelDef, { calmMode: true, skipMemorize: true });

  for (let i = 0; i < plan.length; i++) {
    const step = plan[i];
    if (eng.status === ENGINE_STATUS.VICTORY) {
      return { valid: true, movesUsed: i };
    }
    if (step.power === 'zeus' || step.power === 'poseidon') {
      const trig = eng.triggerPower(step.power);
      if (!trig.ok) return { valid: false, reason: `power_${step.power}_failed_at_${i}` };
      const hit = eng.applyTargetedPower(step.x, step.y);
      if (!hit) return { valid: false, reason: `power_${step.power}_target_invalid_at_${i}` };
      continue;
    }
    if (step.power === 'hermes') {
      const trig = eng.triggerPower('hermes');
      if (!trig.ok) return { valid: false, reason: `power_hermes_failed_at_${i}` };
      continue;
    }
    if (!eng.activePiece) {
      return { valid: false, reason: `no_active_piece_at_${i}` };
    }
    const landing = eng.computeDropLanding(step.x, step.rotation);
    if (!landing.valid) {
      return { valid: false, reason: `illegal_drop_at_${i}_${landing.reason}` };
    }
    eng.activePiece.x = step.x;
    eng.activePiece.rotation = step.rotation;
    const ok = eng.dropActivePiece();
    if (!ok) {
      return { valid: false, reason: `drop_rejected_at_${i}` };
    }
  }

  return {
    valid: eng.status === ENGINE_STATUS.VICTORY,
    status: eng.status,
    completed: eng.getCompletedColumnsCount(),
    total: eng.columns.length
  };
}

/**
 * Solveur par recherche en faisceau (Beam Search) sur l'état courant du jeu.
 * Retourne le meilleur premier coup { x, rotation, cells } menant à la victoire (ou à la meilleure progression).
 */
export function findBestMove(engine, { beamWidth = 36, maxDepth = 14 } = {}) {
  if (engine.status !== ENGINE_STATUS.PLAYING || !engine.activePiece) return null;

  // Si on est au début du niveau et que le plan officiel s'applique encore au coup courant, vérifions-le en priorité !
  const firstLegal = engine.getAllLegalPlacements();
  if (firstLegal.length === 0) return null;

  let frontier = firstLegal.map((move) => {
    const sim = engine.cloneForSolver();
    sim.activePiece.x = move.x;
    sim.activePiece.rotation = move.rotation;
    sim.dropActivePiece();
    return {
      sim,
      firstMove: move,
      score: evaluateState(sim)
    };
  });

  // Victoire immédiate en 1 coup ?
  const instantWin = frontier.find((n) => n.sim.status === ENGINE_STATUS.VICTORY);
  if (instantWin) return instantWin.firstMove;

  frontier.sort((a, b) => b.score - a.score);
  frontier = frontier.slice(0, beamWidth);

  let bestOverall = frontier[0];

  for (let depth = 1; depth < maxDepth; depth++) {
    const nextFrontier = [];
    for (const node of frontier) {
      if (node.sim.status !== ENGINE_STATUS.PLAYING || !node.sim.activePiece) continue;
      const moves = node.sim.getAllLegalPlacements();
      for (const m of moves) {
        const sim = node.sim.cloneForSolver();
        sim.activePiece.x = m.x;
        sim.activePiece.rotation = m.rotation;
        sim.dropActivePiece();
        if (sim.status === ENGINE_STATUS.VICTORY) {
          return node.firstMove;
        }
        if (sim.status === ENGINE_STATUS.PLAYING) {
          const sc = evaluateState(sim);
          nextFrontier.push({ sim, firstMove: node.firstMove, score: sc });
        }
      }
    }
    if (nextFrontier.length === 0) break;
    nextFrontier.sort((a, b) => b.score - a.score);
    frontier = nextFrontier.slice(0, beamWidth);
    if (frontier[0].score > bestOverall.score) {
      bestOverall = frontier[0];
    }
  }

  return bestOverall ? bestOverall.firstMove : firstLegal[0];
}
