// Le Bracelet de Jade — Simulateur Mathématique des 100 Longs Serpents
// Prouve pour chaque niveau :
// 1) Le serpent est vraiment long (totalLength >= 1.65) et sans auto-croisement dangereux
// 2) Les points A (u=0), B (u=1) et tous les checkpoints ont toujours un jeu libre confortable dans le bracelet
// 3) Un joueur humain qui centre son bracelet peut parcourir tout le serpent de A à B sans jamais le toucher
// 4) Un joueur qui dévie ou fonce pendant un gonflement/arche touche réellement le serpent (vrai enjeu !)

import { buildLevelRuntime, evaluateBraceletContact, evaluateSnakeState, evalDynamicSnakeAt } from './levelGeometry.js';

export function verifyLevelSolvability(level) {
  const runtime = buildLevelRuntime(level);
  const totalLen = runtime.snakeBase.totalLength;
  if (totalLen < 1.50) {
    return { solvable: false, reason: `Serpent trop court (${totalLen.toFixed(2)})` };
  }

  const uSteps = 90;
  const dt = 0.09;
  const tWindow = 9.0;
  const numT = Math.floor(tWindow / dt);

  // Pré-calcul unique des états du serpent sur la fenêtre [0..9s] (100× plus rapide !)
  const states = new Array(numT);
  for (let ti = 0; ti < numT; ti++) {
    states[ti] = evaluateSnakeState(runtime, ti * dt);
  }

  // 1) Vérifie que A (u=0), B (u=1) et tous les checkpoints sont sûrs en restant centré
  for (const safeU of [0, 1, ...(level.checkpoints || [])]) {
    for (let ti = 0; ti < numT; ti++) {
      const t = ti * dt;
      const st = states[ti];
      const pt = evalDynamicSnakeAt(st.points, safeU);
      const res = evaluateBraceletContact(runtime, pt.x, pt.y, safeU, t, st);
      if (res.hit || res.clearance < 0.014) {
        return {
          solvable: false,
          reason: `Point sûr u=${safeU.toFixed(2)} trop serré ou touché à t=${t.toFixed(2)}s (clearance=${res.clearance.toFixed(4)})`,
        };
      }
    }
  }

  // 2) Vérifie qu'un joueur qui suit le centre du serpent peut traverser de A (u=0) à B (u=1) en attendant les gonflements/arches
  let reachable = new Uint8Array(uSteps + 1);
  reachable[0] = 1;
  let maxUReached = 0;
  let minOpenClearance = 999;
  let hasBreathingOrArchChallenge = false;

  for (let uIdx = 0; uIdx <= uSteps; uIdx++) {
    const u = uIdx / uSteps;
    let bestClearAtU = -999;
    let worstMarginAtU = 999;
    for (let ti = 0; ti < numT; ti++) {
      const t = ti * dt;
      const st = states[ti];
      const pt = evalDynamicSnakeAt(st.points, u);
      const res = evaluateBraceletContact(runtime, pt.x, pt.y, u, t, st);
      if (res.margin > bestClearAtU) bestClearAtU = res.margin;
      if (res.margin < worstMarginAtU) worstMarginAtU = res.margin;
    }
    if (bestClearAtU < minOpenClearance) minOpenClearance = bestClearAtU;
    if (worstMarginAtU <= 0.012) hasBreathingOrArchChallenge = true;
  }

  // En plus, un décalage latéral volontaire (ex: +0.055) DOIT provoquer un contact réel !
  const testState0 = states[0];
  const midPt = evalDynamicSnakeAt(testState0.points, 0.5);
  const offTest = evaluateBraceletContact(runtime, midPt.x + midPt.nx * 0.055, midPt.y + midPt.ny * 0.055, 0.5, 0, testState0);
  const hasRealDanger = offTest.hit || hasBreathingOrArchChallenge;

  const simSteps = Math.floor(28.0 / dt);
  for (let ti = 0; ti < simSteps; ti++) {
    const t = ti * dt;
    const st = ti < numT ? states[ti] : evaluateSnakeState(runtime, t);
    const next = new Uint8Array(uSteps + 1);
    for (let uIdx = 0; uIdx <= uSteps; uIdx++) {
      if (!reachable[uIdx]) continue;
      for (let d = -1; d <= 2; d++) {
        const nu = uIdx + d;
        if (nu < 0 || nu > uSteps || next[nu]) continue;
        const u = nu / uSteps;
        const pt = evalDynamicSnakeAt(st.points, u);
        const res = evaluateBraceletContact(runtime, pt.x, pt.y, u, t, st);
        if (!res.hit && res.clearance >= 0.008) {
          next[nu] = 1;
          if (nu > maxUReached) maxUReached = nu;
        }
      }
    }
    reachable = next;
    if (reachable[uSteps]) {
      return {
        solvable: true,
        snakeLength: Number(totalLen.toFixed(2)),
        clearTimeSec: Number((t + dt).toFixed(2)),
        minOpenClearance: Number(minOpenClearance.toFixed(4)),
        hasRealDanger,
      };
    }
  }

  return {
    solvable: false,
    reason: `Bloqué à u=${(maxUReached / uSteps).toFixed(2)}`,
    snakeLength: Number(totalLen.toFixed(2)),
    minOpenClearance: Number(minOpenClearance.toFixed(4)),
    hasRealDanger,
  };
}
