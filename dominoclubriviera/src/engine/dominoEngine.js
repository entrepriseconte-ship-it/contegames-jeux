/**
 * Domino Club — Riviera 1962
 * Official Double-Six Domino Engine (28 unique wood tiles, zero cheating).
 */

export const MAX_PIP = 6;
export const HAND_SIZE = 7;
export const DEFAULT_TARGET_SCORE = 60;

/**
 * Create the canonical 28 double-six domino tiles [a, b] where 0 <= a <= b <= 6.
 */
export function createFullSet() {
  const tiles = [];
  for (let a = 0; a <= MAX_PIP; a++) {
    for (let b = a; b <= MAX_PIP; b++) {
      tiles.push({
        id: `${a}-${b}`,
        a,
        b,
        isDouble: a === b,
        pips: a + b,
      });
    }
  }
  return tiles;
}

export function tilePips(tile) {
  return tile.a + tile.b;
}

export function handPips(hand) {
  let total = 0;
  for (const t of hand) total += t.a + t.b;
  return total;
}

export function shuffleTiles(tiles, rng = Math.random) {
  const arr = tiles.map((t) => ({ ...t }));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Determine Round 1 starter and mandatory opening tile per official Double-Six rules:
 * Highest double across both hands; if neither holds a double, highest total pips,
 * tie-broken by highest half value.
 */
export function determineRoundOneOpener(playerHand, opponentHand) {
  const rankTile = (t) => {
    if (t.a === t.b) return 1000 + t.a * 10;
    return t.a + t.b + Math.max(t.a, t.b) * 0.05;
  };
  let best = null;
  for (const t of playerHand) {
    const score = rankTile(t);
    if (!best || score > best.score) best = { actor: 'player', tile: t, score };
  }
  for (const t of opponentHand) {
    const score = rankTile(t);
    if (!best || score > best.score) best = { actor: 'opponent', tile: t, score };
  }
  return best;
}

/**
 * Create a new match state.
 */
export function createMatchState({
  opponentId = 1,
  placeId = 1,
  challengeId = 1,
  targetScore = DEFAULT_TARGET_SCORE,
  rng = Math.random,
} = {}) {
  const match = {
    opponentId,
    placeId,
    challengeId,
    targetScore,
    playerScore: 0,
    opponentScore: 0,
    roundNumber: 0,
    roundHistory: [], // { round, winner, points, reason, playerTotal, opponentTotal }
    lastOpener: null,
    matchWinner: null,
    round: null,
  };
  startNextRound(match, rng);
  return match;
}

/**
 * Deal and start the next round inside an active match.
 */
export function startNextRound(match, rng = Math.random) {
  match.roundNumber += 1;
  const deck = shuffleTiles(createFullSet(), rng);
  const playerHand = deck.slice(0, HAND_SIZE);
  const opponentHand = deck.slice(HAND_SIZE, HAND_SIZE * 2);
  const boneyard = deck.slice(HAND_SIZE * 2);

  let currentTurn = 'player';
  let forcedTileId = null;
  let openingRule = 'free';

  if (match.roundNumber === 1) {
    const opener = determineRoundOneOpener(playerHand, opponentHand);
    currentTurn = opener.actor;
    forcedTileId = opener.tile.id;
    openingRule = opener.tile.isDouble ? 'highestDouble' : 'highestTile';
  } else {
    currentTurn = match.lastOpener === 'player' ? 'opponent' : 'player';
    forcedTileId = null;
    openingRule = 'alternating';
  }

  match.lastOpener = currentTurn;
  match.round = {
    roundNumber: match.roundNumber,
    playerHand,
    opponentHand,
    boneyard,
    chain: [], // Array of placed tile entries: { id, a, b, leftVal, rightVal, isDouble, owner, moveIndex }
    openLeft: null,
    openRight: null,
    currentTurn,
    forcedTileId,
    openingRule,
    consecutivePasses: 0,
    moveIndex: 0,
    playLog: [],
    status: 'playing', // 'playing' | 'domino' | 'blocked'
    roundWinner: null, // 'player' | 'opponent' | 'draw'
    roundPoints: 0,
    undoStack: [],
  };
  return match.round;
}

/**
 * Get all legal moves for a hand against the current chain.
 * Enforces mandatory opening tile on round 1 first move.
 */
export function getLegalMoves(hand, openLeft, openRight, forcedTileId = null) {
  const moves = [];
  if (openLeft === null && openRight === null) {
    for (const tile of hand) {
      if (forcedTileId && tile.id !== forcedTileId) continue;
      moves.push({ tile, side: 'center' });
    }
    return moves;
  }

  for (const tile of hand) {
    const fitsLeft = tile.a === openLeft || tile.b === openLeft;
    const fitsRight = tile.a === openRight || tile.b === openRight;
    if (fitsLeft) moves.push({ tile, side: 'left' });
    if (fitsRight) {
      // Even if openLeft === openRight, placing on the left end vs right end is geometrically distinct
      // on a chain of length >= 1, so both sides remain selectable.
      moves.push({ tile, side: 'right' });
    }
  }
  return moves;
}

export function getLegalSidesForTile(tile, openLeft, openRight, forcedTileId = null) {
  if (!tile) return [];
  if (openLeft === null && openRight === null) {
    if (forcedTileId && tile.id !== forcedTileId) return [];
    return ['center'];
  }
  const sides = [];
  if (tile.a === openLeft || tile.b === openLeft) sides.push('left');
  if (tile.a === openRight || tile.b === openRight) sides.push('right');
  return sides;
}

/**
 * Computes the visible faces of a domino { a, b } for the 4 manual rotations:
 * - 0°   : horizontal [a | b] -> left = a, right = b
 * - 90°  : vertical   [a / b] -> top = a, bottom = b
 * - 180° : horizontal [b | a] -> left = b, right = a
 * - 270° : vertical   [b / a] -> top = b, bottom = a
 */
export function getRotatedTileFaces(tile, rotDeg = 0) {
  const r = ((Math.round(rotDeg) % 360) + 360) % 360;
  if (r === 0) {
    return {
      rotDeg: 0,
      orientation: 'horizontal',
      val1: tile.a,
      val2: tile.b,
      left: tile.a,
      right: tile.b,
      top: null,
      bottom: null,
    };
  }
  if (r === 90) {
    return {
      rotDeg: 90,
      orientation: 'vertical',
      val1: tile.a,
      val2: tile.b,
      left: null,
      right: null,
      top: tile.a,
      bottom: tile.b,
    };
  }
  if (r === 180) {
    return {
      rotDeg: 180,
      orientation: 'horizontal',
      val1: tile.b,
      val2: tile.a,
      left: tile.b,
      right: tile.a,
      top: null,
      bottom: null,
    };
  }
  return {
    rotDeg: 270,
    orientation: 'vertical',
    val1: tile.b,
    val2: tile.a,
    left: null,
    right: null,
    top: tile.b,
    bottom: tile.a,
  };
}

/**
 * Strictly validates BOTH the player's chosen chain end ('center'|'left'|'right')
 * AND the player's chosen 4-way rotation (0°, 90°, 180°, 270°).
 * - Empty table ('center'): any rotation is accepted.
 * - Doubles: perpendicular or aligned works as long as the pip value matches.
 * - Standard tiles: the exact touching face (determined by attachEdge: 'left'|'right'|'top'|'bottom')
 *   MUST match the open end value!
 */
export function validateManualPlacement(tile, rotDeg, side, openLeft, openRight, attachEdges = null) {
  if (!tile) return { ok: false, reason: 'no_tile' };
  if (side === 'center' || (openLeft === null && openRight === null)) {
    return { ok: true, side: 'center' };
  }
  if (side !== 'left' && side !== 'right') {
    return { ok: false, reason: 'invalid_side' };
  }
  const targetVal = side === 'left' ? openLeft : openRight;
  if (tile.a !== targetVal && tile.b !== targetVal) {
    return { ok: false, reason: 'value_mismatch' };
  }
  if (tile.isDouble || tile.a === tile.b) {
    return { ok: true, side };
  }
  const faces = getRotatedTileFaces(tile, rotDeg);
  const edges = Array.isArray(attachEdges)
    ? attachEdges.filter(Boolean)
    : [attachEdges || (side === 'left' ? 'right' : 'left')];
  if (edges.some((edge) => faces[edge] === targetVal)) {
    return { ok: true, side };
  }
  return { ok: false, reason: 'wrong_orientation' };
}

export function cloneRoundSnapshot(round) {
  return {
    playerHand: round.playerHand.map((t) => ({ ...t })),
    opponentHand: round.opponentHand.map((t) => ({ ...t })),
    boneyard: round.boneyard.map((t) => ({ ...t })),
    chain: round.chain.map((c) => ({ ...c })),
    openLeft: round.openLeft,
    openRight: round.openRight,
    currentTurn: round.currentTurn,
    forcedTileId: round.forcedTileId,
    consecutivePasses: round.consecutivePasses,
    moveIndex: round.moveIndex,
    playLog: round.playLog.map((e) => ({ ...e })),
  };
}

export function saveUndoSnapshot(round) {
  round.undoStack.push(cloneRoundSnapshot(round));
  if (round.undoStack.length > 24) round.undoStack.shift();
}

export function restoreUndoSnapshot(round) {
  if (!round || round.status !== 'playing' || round.undoStack.length === 0) return false;
  const snap = round.undoStack.pop();
  round.playerHand = snap.playerHand;
  round.opponentHand = snap.opponentHand;
  round.boneyard = snap.boneyard;
  round.chain = snap.chain;
  round.openLeft = snap.openLeft;
  round.openRight = snap.openRight;
  round.currentTurn = snap.currentTurn;
  round.forcedTileId = snap.forcedTileId;
  round.consecutivePasses = snap.consecutivePasses;
  round.moveIndex = snap.moveIndex;
  round.playLog = snap.playLog;
  return true;
}

/**
 * Apply a tile placement for 'player' or 'opponent'.
 */
export function applyTileMove(match, actor, tileId, side, options = {}) {
  const { allowFreeOpening = false, openingFlip = false } = options;
  const round = match.round;
  if (!round || round.status !== 'playing') {
    return { ok: false, error: 'round_not_playing' };
  }
  if (round.currentTurn !== actor) {
    return { ok: false, error: 'not_actor_turn' };
  }

  const hand = actor === 'player' ? round.playerHand : round.opponentHand;
  const idx = hand.findIndex((t) => t.id === tileId);
  if (idx === -1) {
    return { ok: false, error: 'tile_not_in_hand' };
  }
  const tile = hand[idx];

  const forcedId = !allowFreeOpening && round.chain.length === 0 ? round.forcedTileId : null;
  const legalSides = getLegalSidesForTile(
    tile,
    round.openLeft,
    round.openRight,
    forcedId
  );
  const resolvedSide = round.chain.length === 0 ? 'center' : side;
  if (!legalSides.includes(resolvedSide)) {
    return { ok: false, error: 'illegal_move' };
  }

  // Remove tile from hand
  hand.splice(idx, 1);
  round.moveIndex += 1;
  round.consecutivePasses = 0;
  round.forcedTileId = null;

  let placed;
  if (resolvedSide === 'center') {
    const leftVal = openingFlip ? tile.b : tile.a;
    const rightVal = openingFlip ? tile.a : tile.b;
    placed = {
      id: tile.id,
      a: tile.a,
      b: tile.b,
      leftVal,
      rightVal,
      isDouble: tile.isDouble,
      owner: actor,
      moveIndex: round.moveIndex,
    };
    round.chain.push(placed);
    round.openLeft = leftVal;
    round.openRight = rightVal;
  } else if (resolvedSide === 'left') {
    // New tile's right half must match current openLeft
    const matchVal = round.openLeft;
    const leftVal = tile.b === matchVal ? tile.a : tile.b;
    const rightVal = matchVal;
    placed = {
      id: tile.id,
      a: tile.a,
      b: tile.b,
      leftVal,
      rightVal,
      isDouble: tile.isDouble,
      owner: actor,
      moveIndex: round.moveIndex,
    };
    round.chain.unshift(placed);
    round.openLeft = leftVal;
  } else {
    // 'right': new tile's left half must match current openRight
    const matchVal = round.openRight;
    const leftVal = matchVal;
    const rightVal = tile.a === matchVal ? tile.b : tile.a;
    placed = {
      id: tile.id,
      a: tile.a,
      b: tile.b,
      leftVal,
      rightVal,
      isDouble: tile.isDouble,
      owner: actor,
      moveIndex: round.moveIndex,
    };
    round.chain.push(placed);
    round.openRight = rightVal;
  }

  round.playLog.push({
    moveIndex: round.moveIndex,
    actor,
    action: 'play',
    tileId: tile.id,
    a: tile.a,
    b: tile.b,
    side: resolvedSide,
    openLeft: round.openLeft,
    openRight: round.openRight,
  });

  // Check Domino win (empty hand)
  if (hand.length === 0) {
    const otherHand = actor === 'player' ? round.opponentHand : round.playerHand;
    const points = handPips(otherHand);
    finalizeRound(match, 'domino', actor, points);
    return { ok: true, placed, side: resolvedSide, roundEnded: true };
  }

  round.currentTurn = actor === 'player' ? 'opponent' : 'player';
  return { ok: true, placed, side: resolvedSide, roundEnded: false };
}

/**
 * Draw 1 tile from boneyard.
 * When options.voluntary is true (authentic zero-hint manual play), the player can
 * draw whenever the boneyard is non-empty without the game revealing whether they have a legal move.
 */
export function drawFromBoneyard(match, actor, options = {}) {
  const { voluntary = false } = options;
  const round = match.round;
  if (!round || round.status !== 'playing') return { ok: false, error: 'round_not_playing' };
  if (round.currentTurn !== actor) return { ok: false, error: 'not_actor_turn' };

  const hand = actor === 'player' ? round.playerHand : round.opponentHand;
  if (!voluntary) {
    const legal = getLegalMoves(
      hand,
      round.openLeft,
      round.openRight,
      round.chain.length === 0 ? round.forcedTileId : null
    );
    if (legal.length > 0) return { ok: false, error: 'must_play_legal_move' };
  }
  if (round.boneyard.length === 0) return { ok: false, error: 'boneyard_empty' };

  const drawn = round.boneyard.pop();
  hand.push(drawn);
  round.moveIndex += 1;
  round.playLog.push({
    moveIndex: round.moveIndex,
    actor,
    action: 'draw',
    boneyardLeft: round.boneyard.length,
  });

  const playableNow = getLegalSidesForTile(drawn, round.openLeft, round.openRight).length > 0;
  return {
    ok: true,
    tile: drawn,
    playableNow,
    boneyardLeft: round.boneyard.length,
  };
}

/**
 * Pass turn. When options.voluntary is true (zero-hint manual mode), allowed whenever boneyard is empty.
 */
export function passTurn(match, actor, options = {}) {
  const { voluntary = false } = options;
  const round = match.round;
  if (!round || round.status !== 'playing') return { ok: false, error: 'round_not_playing' };
  if (round.currentTurn !== actor) return { ok: false, error: 'not_actor_turn' };

  const hand = actor === 'player' ? round.playerHand : round.opponentHand;
  if (!voluntary) {
    const legal = getLegalMoves(
      hand,
      round.openLeft,
      round.openRight,
      round.chain.length === 0 ? round.forcedTileId : null
    );
    if (legal.length > 0) return { ok: false, error: 'must_play_legal_move' };
  }
  if (round.boneyard.length > 0) return { ok: false, error: 'must_draw_first' };

  round.consecutivePasses += 1;
  round.moveIndex += 1;
  round.playLog.push({
    moveIndex: round.moveIndex,
    actor,
    action: 'pass',
  });

  if (round.consecutivePasses >= 2) {
    const pPips = handPips(round.playerHand);
    const oPips = handPips(round.opponentHand);
    if (pPips < oPips) {
      finalizeRound(match, 'blocked', 'player', oPips - pPips);
    } else if (oPips < pPips) {
      finalizeRound(match, 'blocked', 'opponent', pPips - oPips);
    } else {
      finalizeRound(match, 'blocked', 'draw', 0);
    }
    return { ok: true, roundEnded: true, blocked: true };
  }

  round.currentTurn = actor === 'player' ? 'opponent' : 'player';
  return { ok: true, roundEnded: false, blocked: false };
}

function finalizeRound(match, reason, winner, points) {
  const round = match.round;
  round.status = reason;
  round.roundWinner = winner;
  round.roundPoints = points;

  if (winner === 'player') match.playerScore += points;
  else if (winner === 'opponent') match.opponentScore += points;

  match.roundHistory.push({
    round: round.roundNumber,
    winner,
    points,
    reason,
    playerTotal: match.playerScore,
    opponentTotal: match.opponentScore,
    playerPipsLeft: handPips(round.playerHand),
    opponentPipsLeft: handPips(round.opponentHand),
  });

  if (match.playerScore >= match.targetScore && match.playerScore > match.opponentScore) {
    match.matchWinner = 'player';
  } else if (match.opponentScore >= match.targetScore && match.opponentScore > match.playerScore) {
    match.matchWinner = 'opponent';
  }
}

/**
 * HONEST AI: uses ONLY public board state + its own hand.
 * NEVER reads playerHand or boneyard tiles!
 */
export function chooseHonestAiMove(round, opponentProfile = {}, rng = Math.random) {
  const aiHand = round.opponentHand;
  const legal = getLegalMoves(
    aiHand,
    round.openLeft,
    round.openRight,
    round.chain.length === 0 ? round.forcedTileId : null
  );
  if (legal.length === 0) return null;
  if (legal.length === 1) return legal[0];

  const skill = Math.max(0.15, Math.min(1, opponentProfile.skill ?? 0.45));
  const style = opponentProfile.style || 'balanced';

  // Count publicly visible pip occurrences (on table + in AI's own hand)
  const seenCounts = [0, 0, 0, 0, 0, 0, 0];
  for (const c of round.chain) {
    seenCounts[c.a] += 1;
    if (c.b !== c.a) seenCounts[c.b] += 1;
  }
  const ownCounts = [0, 0, 0, 0, 0, 0, 0];
  for (const t of aiHand) {
    seenCounts[t.a] += 1;
    ownCounts[t.a] += 1;
    if (t.b !== t.a) {
      seenCounts[t.b] += 1;
      ownCounts[t.b] += 1;
    }
  }

  // Infer suits the player publicly passed or drew on (honest table observation!)
  const playerWeakSuits = new Set();
  for (const entry of round.playLog) {
    if (entry.actor === 'player' && (entry.action === 'pass' || entry.action === 'draw')) {
      // Find the open ends right before this entry
      // Using last play event before this index
      for (let i = round.playLog.indexOf(entry) - 1; i >= 0; i--) {
        if (round.playLog[i].action === 'play') {
          if (round.playLog[i].openLeft !== null) playerWeakSuits.add(round.playLog[i].openLeft);
          if (round.playLog[i].openRight !== null) playerWeakSuits.add(round.playLog[i].openRight);
          break;
        }
      }
    }
  }

  const aiTotalPips = handPips(aiHand);
  let bestMove = legal[0];
  let bestScore = -Infinity;

  for (const move of legal) {
    const t = move.tile;
    let newLeft = round.openLeft;
    let newRight = round.openRight;
    if (move.side === 'center') {
      newLeft = t.a;
      newRight = t.b;
    } else if (move.side === 'left') {
      newLeft = t.b === round.openLeft ? t.a : t.b;
    } else {
      newRight = t.a === round.openRight ? t.b : t.a;
    }

    // Remaining hand counts after playing t
    const remCounts = [...ownCounts];
    remCounts[t.a] -= 1;
    if (t.b !== t.a) remCounts[t.b] -= 1;

    let score = 0;

    // 1. Shed heavy tiles early so we don't get caught holding high pips
    const pipWeight = style === 'heavyDrop' ? 1.55 : style === 'closing' ? 0.95 : 1.15;
    score += t.pips * pipWeight;

    // 2. Doubles are risky if stuck with them later
    if (t.isDouble) {
      const doubleWeight = style === 'doubleKeeper' ? 1.2 : 3.4;
      score += doubleWeight + t.a * 0.45;
    }

    // 3. Keep versatility in own hand (can still play on newLeft or newRight)
    const ownCanFollowLeft = remCounts[newLeft] > 0;
    const ownCanFollowRight = remCounts[newRight] > 0;
    if (ownCanFollowLeft) score += 3.2 * skill;
    if (ownCanFollowRight) score += 3.2 * skill;
    if (ownCanFollowLeft && ownCanFollowRight) score += 2.0 * skill;

    // 4. Suit scarcity / closing strategy (based strictly on public seenCounts)
    const scarcityLeft = seenCounts[newLeft]; // up to 7
    const scarcityRight = seenCounts[newRight];
    if (style === 'closing' || style === 'endgameCounter') {
      score += (scarcityLeft + scarcityRight) * 0.75 * skill;
      if (newLeft === newRight) {
        // Matching both ends squeezes the table
        const squeezeBonus = aiTotalPips - t.pips <= 18 ? 5.0 : 2.2;
        score += squeezeBonus * skill;
      }
    }

    // 5. Exploit publicly observed player passes/draws
    if (skill >= 0.35) {
      if (playerWeakSuits.has(newLeft)) score += 4.2 * skill;
      if (playerWeakSuits.has(newRight)) score += 4.2 * skill;
    }

    // 6. Keep suit diversity in remaining hand
    let distinctRemaining = 0;
    for (let p = 0; p <= 6; p++) if (remCounts[p] > 0) distinctRemaining += 1;
    score += distinctRemaining * (style === 'tempo' ? 1.6 : 1.0) * skill;

    // 7. Human imperfection / personality jitter (stronger for early opponents, tiny for masters)
    const jitter = (1 - skill) * 7.5;
    score += (rng() - 0.5) * jitter;

    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}
