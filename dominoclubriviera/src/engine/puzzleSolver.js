/**
 * Domino Club — Riviera 1962
 * Exact Minimax Endgame Solver for "Le Dernier Domino" daily puzzles.
 * Proves mathematical solvability against ALL legal opponent responses (empty boneyard).
 */

import { getLegalMoves, handPips } from './dominoEngine.js';

function cloneTile(t) {
  return { id: t.id, a: t.a, b: t.b, isDouble: t.a === t.b, pips: t.a + t.b };
}

export function makeTile(a, b) {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  return { id: `${lo}-${hi}`, a: lo, b: hi, isDouble: lo === hi, pips: lo + hi };
}

/**
 * Evaluate exact game-theoretic outcome for 'player' from a given endgame state (empty boneyard).
 * Returns { outcome: +1 (player win) | 0 (draw) | -1 (player loss), margin: number, bestMove, movesUsed }
 */
export function solveEndgame(state, memo = new Map()) {
  const { openLeft, openRight, playerHand, opponentHand, turn, consecutivePasses, playerMovesLeft } = state;

  // Terminal checks
  if (playerHand.length === 0) {
    return { outcome: 1, margin: handPips(opponentHand), bestMove: null, playerTurnsNeeded: 0 };
  }
  if (opponentHand.length === 0) {
    return { outcome: -1, margin: -handPips(playerHand), bestMove: null, playerTurnsNeeded: 99 };
  }
  if (consecutivePasses >= 2) {
    const p = handPips(playerHand);
    const o = handPips(opponentHand);
    if (p < o) return { outcome: 1, margin: o - p, bestMove: null, playerTurnsNeeded: 0 };
    if (o < p) return { outcome: -1, margin: -(p - o), bestMove: null, playerTurnsNeeded: 99 };
    return { outcome: 0, margin: 0, bestMove: null, playerTurnsNeeded: 99 };
  }
  if (playerMovesLeft !== null && playerMovesLeft <= 0 && turn === 'player') {
    // Player ran out of move budget without winning
    return { outcome: -1, margin: -99, bestMove: null, playerTurnsNeeded: 99 };
  }

  const key = `${turn}|${openLeft}|${openRight}|${consecutivePasses}|${playerMovesLeft}|${playerHand.map((t) => t.id).sort().join(',')}|${opponentHand.map((t) => t.id).sort().join(',')}`;
  if (memo.has(key)) return memo.get(key);

  const activeHand = turn === 'player' ? playerHand : opponentHand;
  const legal = getLegalMoves(activeHand, openLeft, openRight, null);

  if (legal.length === 0) {
    // Forced pass
    const res = solveEndgame(
      {
        openLeft,
        openRight,
        playerHand,
        opponentHand,
        turn: turn === 'player' ? 'opponent' : 'player',
        consecutivePasses: consecutivePasses + 1,
        playerMovesLeft,
      },
      memo
    );
    const out = { ...res, bestMove: { action: 'pass' } };
    memo.set(key, out);
    return out;
  }

  // Deduplicate semantically identical moves when openLeft === openRight
  const seenStep = new Set();
  const candidates = [];
  for (const m of legal) {
    const newLeft = m.side === 'left' ? (m.tile.b === openLeft ? m.tile.a : m.tile.b) : openLeft;
    const newRight = m.side === 'right' ? (m.tile.a === openRight ? m.tile.b : m.tile.a) : openRight;
    const sig = `${m.tile.id}|${newLeft}|${newRight}|${m.side}`;
    if (!seenStep.has(sig)) {
      seenStep.add(sig);
      candidates.push({ ...m, newLeft, newRight });
    }
  }

  let best = null;
  for (const m of candidates) {
    const nextPlayerHand =
      turn === 'player' ? playerHand.filter((t) => t.id !== m.tile.id) : playerHand.map(cloneTile);
    const nextOppHand =
      turn === 'opponent' ? opponentHand.filter((t) => t.id !== m.tile.id) : opponentHand.map(cloneTile);

    const child = solveEndgame(
      {
        openLeft: m.newLeft,
        openRight: m.newRight,
        playerHand: nextPlayerHand,
        opponentHand: nextOppHand,
        turn: turn === 'player' ? 'opponent' : 'player',
        consecutivePasses: 0,
        playerMovesLeft:
          playerMovesLeft === null ? null : turn === 'player' ? playerMovesLeft - 1 : playerMovesLeft,
      },
      memo
    );

    const turnsNeeded = turn === 'player' ? child.playerTurnsNeeded + 1 : child.playerTurnsNeeded;
    const candidateRes = {
      outcome: child.outcome,
      margin: child.margin,
      bestMove: { action: 'play', tileId: m.tile.id, side: m.side },
      playerTurnsNeeded: turnsNeeded,
    };

    if (!best) {
      best = candidateRes;
    } else if (turn === 'player') {
      // Maximize outcome, then prefer fewer turns, then larger margin
      if (
        candidateRes.outcome > best.outcome ||
        (candidateRes.outcome === best.outcome && candidateRes.playerTurnsNeeded < best.playerTurnsNeeded) ||
        (candidateRes.outcome === best.outcome &&
          candidateRes.playerTurnsNeeded === best.playerTurnsNeeded &&
          candidateRes.margin > best.margin)
      ) {
        best = candidateRes;
      }
    } else {
      // Opponent minimizes player's outcome, then minimizes margin
      if (
        candidateRes.outcome < best.outcome ||
        (candidateRes.outcome === best.outcome && candidateRes.margin < best.margin)
      ) {
        best = candidateRes;
      }
    }
  }

  memo.set(key, best);
  return best;
}

/**
 * Evaluate EVERY legal first move for the player in a puzzle.
 * Returns { winningMoves, losingOrDrawMoves, isValidPuzzle, errors }
 */
export function verifyPuzzle(puzzle) {
  const errors = [];
  const seenIds = new Set();

  // Check chain integrity
  if (!Array.isArray(puzzle.chain) || puzzle.chain.length === 0) {
    errors.push('empty_chain');
  } else {
    for (let i = 0; i < puzzle.chain.length; i++) {
      const c = puzzle.chain[i];
      const id = makeTile(c.leftVal, c.rightVal).id;
      if (seenIds.has(id)) errors.push(`duplicate_tile:${id}`);
      seenIds.add(id);
      if (i > 0 && puzzle.chain[i - 1].rightVal !== c.leftVal) {
        errors.push(`broken_chain_at_${i}`);
      }
    }
  }

  const playerHand = puzzle.playerHand.map(([a, b]) => makeTile(a, b));
  const opponentHand = puzzle.opponentHand.map(([a, b]) => makeTile(a, b));

  for (const t of [...playerHand, ...opponentHand]) {
    if (seenIds.has(t.id)) errors.push(`duplicate_tile:${t.id}`);
    seenIds.add(t.id);
  }

  const openLeft = puzzle.chain[0].leftVal;
  const openRight = puzzle.chain[puzzle.chain.length - 1].rightVal;

  const legal = getLegalMoves(playerHand, openLeft, openRight, null);
  const winningMoves = [];
  const nonWinningMoves = [];

  for (const m of legal) {
    const newLeft = m.side === 'left' ? (m.tile.b === openLeft ? m.tile.a : m.tile.b) : openLeft;
    const newRight = m.side === 'right' ? (m.tile.a === openRight ? m.tile.b : m.tile.a) : openRight;
    const nextPlayerHand = playerHand.filter((t) => t.id !== m.tile.id);

    const res = solveEndgame({
      openLeft: newLeft,
      openRight: newRight,
      playerHand: nextPlayerHand,
      opponentHand,
      turn: 'opponent',
      consecutivePasses: 0,
      playerMovesLeft: puzzle.maxMoves ? puzzle.maxMoves - 1 : null,
    });

    const entry = {
      tileId: m.tile.id,
      side: m.side,
      outcome: res.outcome,
      margin: res.margin,
      totalPlayerTurns: res.playerTurnsNeeded + 1,
    };
    if (res.outcome === 1) winningMoves.push(entry);
    else nonWinningMoves.push(entry);
  }

  if (winningMoves.length === 0) errors.push('no_winning_first_move');
  if (puzzle.requireTrap !== false && nonWinningMoves.length === 0) {
    errors.push('no_non_winning_alternative');
  }

  return {
    isValid: errors.length === 0,
    errors,
    openLeft,
    openRight,
    winningMoves,
    nonWinningMoves,
  };
}
