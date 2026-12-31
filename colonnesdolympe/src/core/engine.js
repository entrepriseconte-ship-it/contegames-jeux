// Les Colonnes d'Olympe — Moteur V4 « Mémoire de l'Architecte d'Olympe »
// CONTE GAMES STUDIO — Phase 5 s mémorisation → masquage total du plan → chute temps réel 60 FPS
// → rappel automatique périodique (10s..22s) → 3 cœurs → 4 aides (Œil d'Athéna, Sablier, Bouclier d'Héra, Pose Auto)

import {
  MOTIFS,
  rotatePieceCells,
  getCellsBounds
} from './constants.js';

export const ENGINE_STATUS = Object.freeze({
  PLAYING: 'playing',
  VICTORY: 'victory',
  DEFEAT: 'defeat'
});

export const ENGINE_PHASE = Object.freeze({
  MEMORIZE: 'memorize',
  PLAYING: 'playing'
});

function cloneGrid(grid) {
  return grid.map((col) => col.map((cell) => (cell ? { ...cell } : null)));
}

function cloneColumns(columns) {
  return columns.map((c) => ({
    ...c,
    motifGoals: c.motifGoals ? c.motifGoals.map((g) => ({ ...g })) : []
  }));
}

function cloneQueue(queue) {
  return queue.map((p) => ({
    shape: p.shape,
    motifs: [...p.motifs]
  }));
}

/**
 * Courbe de difficulté « Sacrée Mémoire » sur les 100 niveaux :
 * - N1-15  : chute très douce (0.55..0.75 cases/s), rappel 2.2s toutes les 10s
 * - N16-55 : chute modérée (0.85..1.25 cases/s), rappel 1.8s toutes les 12..15s
 * - N56-100: chute rythmée (1.30..1.85 cases/s), rappel 1.4s toutes les 18..22s
 * + niveaux « respiration » réguliers en début de région
 */
export function computeMemoryProfile(levelId) {
  const id = Math.max(1, Math.min(100, Number(levelId) || 1));
  let fallSpeed;
  let flashInterval;
  let flashDuration;

  if (id <= 15) {
    const t = (id - 1) / 14;
    fallSpeed = 0.55 + t * 0.20;
    flashInterval = 20;
    flashDuration = 2.5;
  } else if (id <= 55) {
    const t = (id - 16) / 39;
    fallSpeed = 0.85 + t * 0.40;
    flashInterval = 20;
    flashDuration = 2.0;
  } else {
    const t = (id - 56) / 44;
    fallSpeed = 1.30 + t * 0.55;
    flashInterval = 20;
    flashDuration = 1.6;
  }

  // Niveaux « respiration » en début de région ou tous les 10 niveaux
  const breatherIds = new Set([6, 16, 26, 31, 45, 59, 73, 87]);
  if (breatherIds.has(id)) {
    fallSpeed = Number((fallSpeed * 0.86).toFixed(2));
    flashDuration = Number((flashDuration + 0.25).toFixed(2));
  }

  return {
    memorizeDuration: 5.0,
    fallSpeed: Number(fallSpeed.toFixed(2)),
    flashInterval,
    flashDuration
  };
}

export class TempleEngine {
  constructor(levelDef, options = {}) {
    this.level = levelDef;
    this.cols = levelDef.cols;
    this.rows = levelDef.rows;
    this.calmMode = Boolean(options.calmMode);
    this.skipMemorizeOnReset = Boolean(options.skipMemorize);
    this.solverMode = Boolean(options.solverMode);
    this.memoryProfile = computeMemoryProfile(levelDef.id);
    this.reset();
  }

  reset() {
    this.grid = Array.from({ length: this.cols }, () => Array(this.rows).fill(null));

    this.columns = this.level.columns.map((c) => ({
      bay: c.bay,
      targetHeight: c.targetHeight,
      motifGoals: (c.motifGoals || []).map((g) => ({ row: g.row, motif: g.motif })),
      completed: false
    }));

    if (Array.isArray(this.level.preplaced)) {
      for (const p of this.level.preplaced) {
        if (p.x >= 0 && p.x < this.cols && p.y >= 0 && p.y < this.rows) {
          this.grid[p.x][p.y] = {
            motif: p.motif || MOTIFS.RUIN,
            locked: false,
            preplaced: true,
            pieceId: -1,
            placedAt: 0
          };
        }
      }
    }

    this.queue = cloneQueue(this.level.queue);
    this.totalStones = this.queue.length;
    this.nextPieceUid = 1;
    this.movesCount = 0;
    this.undoUsed = 0;
    this.powersUsed = 0;
    this.hintsUsed = 0;
    this.mistakesCount = 0;
    this.elapsedPlaySeconds = 0;

    // Règle stricte Anthony : ZÉRO erreur tolérée (1 cœur sacré + Bouclier d'Héra en protection)
    // Une mauvaise pose arrête la partie : Pub ou 60 Drachmes pour faire repartir la pièce d'en haut, sinon Perdu !
    this.maxHearts = 1;
    this.hearts = 1;
    this.shieldCharges = 0;

    this.status = ENGINE_STATUS.PLAYING;
    this.defeatReason = null;

    // Phase 1 (5 s mémorisation) → Phase 2 (jeu mémoire caché)
    this.memorizeDuration = this.memoryProfile.memorizeDuration;
    this.phase = this.skipMemorizeOnReset ? ENGINE_PHASE.PLAYING : ENGINE_PHASE.MEMORIZE;
    this.memorizeRemaining = this.phase === ENGINE_PHASE.MEMORIZE ? this.memorizeDuration : 0;

    // Phase 3 : Rappel automatique UNIQUE à 20 s (1 fois au début + 1 fois à 20 s, puis plus jamais !)
    this.flashInterval = 20;
    this.flashDuration = this.memoryProfile.flashDuration;
    this.flashCountdown = 20;
    this.flashRemaining = 0;
    this.autoRecallDone = false;

    // Phase 4 : Bonus actifs (VOIR LE PLAN 5 s + RALENTI 20 s)
    this.peekRemaining = 0;
    this.slowMoRemaining = 0;

    // Vitesse de chute temps réel (cases / seconde)
    this.fallSpeed = this.memoryProfile.fallSpeed;
    this.descentProgress = 0;
    this.descentSpeed = this._computeDescentSpeed();

    // Charges des 4 pouvoirs classiques (conservées pour compatibilité complète)
    this.powerCharges = {
      athena: this.level.powers?.athena ?? 0,
      poseidon: this.level.powers?.poseidon ?? 0,
      hermes: this.level.powers?.hermes ?? 0,
      zeus: this.level.powers?.zeus ?? 0
    };

    this.activePowerMode = null;
    this.athenaVisionActive = false;
    this.hermesBoostActive = false;
    this.hintGhost = null;

    this.maxUndos = this.level.isDivineTrial ? 2 : 3;
    this.undosRemaining = this.maxUndos;
    this.undoStack = [];
    this.lastEvents = [];

    this.activePiece = null;
    this.spawnNextPiece();
    this._checkAllColumns(false);
  }

  _computeDescentSpeed() {
    if (this.solverMode) return 0;
    return this.calmMode ? Math.min(0.35, this.fallSpeed * 0.55) : this.fallSpeed;
  }

  getEffectiveFallSpeed() {
    if (this.solverMode) return 0;
    const base = this.calmMode ? Math.min(0.38, this.fallSpeed * 0.6) : this.fallSpeed;
    return this.slowMoRemaining > 0 ? base * 0.45 : base;
  }

  setCalmMode(enabled) {
    this.calmMode = Boolean(enabled);
    this.descentSpeed = this._computeDescentSpeed();
  }

  skipMemorize() {
    if (this.phase !== ENGINE_PHASE.MEMORIZE) return false;
    this.phase = ENGINE_PHASE.PLAYING;
    this.memorizeRemaining = 0;
    this.flashCountdown = this.flashInterval;
    this.lastEvents.push({ type: 'memorize_end' });
    return true;
  }

  /**
   * Opacité exacte [0..1] du plan du temple à afficher sur le canvas :
   * - 1.0 pendant les 5 s de mémorisation (fondu doux sur 0.35s)
   * - 1.0 pendant VOIR LE PLAN 5 s (fondu doux sur 0.35s)
   * - Fondu en cloche [0..0.90..0] pendant le rappel automatique périodique
   * - 0.0 STRICTEMENT tout le reste du temps (ZÉRO pointillé tricheur !)
   */
  getBlueprintAlpha() {
    if (this.phase === ENGINE_PHASE.MEMORIZE) {
      if (this.memorizeRemaining < 0.35) {
        return Math.max(0, this.memorizeRemaining / 0.35);
      }
      return 1;
    }
    if (this.peekRemaining > 0) {
      if (this.peekRemaining < 0.35) {
        return Math.max(0, this.peekRemaining / 0.35);
      }
      return 1;
    }
    if (this.flashRemaining > 0) {
      const elapsed = this.flashDuration - this.flashRemaining;
      const fadeIn = Math.min(1, elapsed / 0.25);
      const fadeOut = Math.min(1, this.flashRemaining / 0.4);
      return 0.90 * Math.min(fadeIn, fadeOut);
    }
    return 0;
  }

  getColumnDef(bay) {
    return this.columns.find((c) => c.bay === bay) || null;
  }

  isBayLocked(bay) {
    const col = this.getColumnDef(bay);
    return Boolean(col && col.completed);
  }

  getCompletedColumnsCount() {
    return this.columns.filter((c) => c.completed).length;
  }

  getRemainingStonesCount() {
    return this.queue.length + (this.activePiece ? 1 : 0);
  }

  inspectColumnBay(bay) {
    const colDef = this.getColumnDef(bay);
    const colCells = this.grid[bay];
    let highest = -1;
    let solidHeight = 0;
    let hasGap = false;

    for (let y = 0; y < this.rows; y++) {
      if (colCells[y]) highest = y;
    }

    for (let y = 0; y <= highest; y++) {
      if (colCells[y]) {
        if (!hasGap) solidHeight++;
      } else {
        hasGap = true;
      }
    }

    if (!colDef) {
      return {
        isTarget: false,
        height: highest + 1,
        solidHeight,
        hasGap,
        overbuilt: false,
        motifIssues: [],
        completed: false
      };
    }

    const overbuilt = highest + 1 > colDef.targetHeight;
    const motifIssues = [];
    for (const goal of colDef.motifGoals) {
      const cell = colCells[goal.row];
      if (cell && cell.motif !== goal.motif) {
        motifIssues.push({ row: goal.row, expected: goal.motif, actual: cell.motif });
      }
    }

    const exactSolid = !hasGap && solidHeight === colDef.targetHeight && highest + 1 === colDef.targetHeight;
    const allMotifsOk = colDef.motifGoals.every((g) => {
      const cell = colCells[g.row];
      return cell && cell.motif === g.motif;
    });

    return {
      isTarget: true,
      targetHeight: colDef.targetHeight,
      height: highest + 1,
      solidHeight,
      hasGap,
      overbuilt,
      motifIssues,
      completed: colDef.completed || (exactSolid && allMotifsOk)
    };
  }

  getActiveCells(rotOverride = null) {
    if (!this.activePiece) return [];
    const rot = rotOverride !== null ? rotOverride : this.activePiece.rotation;
    return rotatePieceCells(this.activePiece.shape, rot, this.activePiece.motifs);
  }

  computeDropLanding(x, rotation, pieceOverride = null) {
    const piece = pieceOverride || this.activePiece;
    if (!piece) return { valid: false, reason: 'no_piece' };

    const cells = rotatePieceCells(piece.shape, rotation, piece.motifs);
    const bounds = getCellsBounds(cells);

    if (x < 0 || x + bounds.width > this.cols) {
      return { valid: false, reason: 'out_of_bounds' };
    }

    for (const c of cells) {
      const gx = x + c.dx;
      if (this.isBayLocked(gx)) {
        return { valid: false, reason: 'locked_column' };
      }
    }

    let baseY = 0;
    for (const c of cells) {
      const gx = x + c.dx;
      let highestOcc = -1;
      for (let y = this.rows - 1; y >= 0; y--) {
        if (this.grid[gx][y]) {
          highestOcc = y;
          break;
        }
      }
      const reqBaseY = highestOcc + 1 - c.dy;
      if (reqBaseY > baseY) baseY = reqBaseY;
    }

    for (const c of cells) {
      const gy = baseY + c.dy;
      if (gy < 0 || gy >= this.rows) {
        return { valid: false, reason: 'ceiling_overflow', baseY };
      }
      if (this.grid[x + c.dx][gy]) {
        return { valid: false, reason: 'overlap', baseY };
      }
    }

    return {
      valid: true,
      baseY,
      cells: cells.map((c) => ({ x: x + c.dx, y: baseY + c.dy, motif: c.motif }))
    };
  }

  getAllLegalPlacements(pieceOverride = null) {
    const piece = pieceOverride || this.activePiece;
    if (!piece) return [];
    const seen = new Set();
    const list = [];

    for (let rot = 0; rot < 4; rot++) {
      const cells = rotatePieceCells(piece.shape, rot, piece.motifs);
      const bounds = getCellsBounds(cells);
      for (let x = 0; x <= this.cols - bounds.width; x++) {
        const drop = this.computeDropLanding(x, rot, piece);
        if (!drop.valid) continue;
        const sig = drop.cells
          .map((c) => `${c.x},${c.y},${c.motif}`)
          .sort()
          .join('|');
        if (seen.has(sig)) continue;
        seen.add(sig);
        list.push({ x, rotation: rot, baseY: drop.baseY, cells: drop.cells });
      }
    }
    return list;
  }

  spawnNextPiece() {
    if (this.queue.length === 0) {
      this.activePiece = null;
      return false;
    }
    const next = this.queue.shift();
    const spawnY = this.rows + 0.1;
    this.activePiece = {
      uid: this.nextPieceUid++,
      shape: next.shape,
      motifs: [...next.motifs],
      x: 0,
      rotation: 0,
      fallY: spawnY
    };
    this.descentProgress = 0;
    this.hintGhost = null;

    const center = Math.floor(this.cols / 2);
    const legal = this.getAllLegalPlacements(this.activePiece);
    if (legal.length === 0) {
      this.activePiece.x = Math.max(0, Math.min(this.cols - 1, center));
      return false;
    }
    legal.sort((a, b) => Math.abs(a.x - center) - Math.abs(b.x - center) || a.rotation - b.rotation);
    this.activePiece.x = legal[0].x;
    this.activePiece.rotation = legal[0].rotation;
    return true;
  }

  moveHorizontal(dir) {
    if (this.status !== ENGINE_STATUS.PLAYING || !this.activePiece) return false;
    if (this.phase !== ENGINE_PHASE.PLAYING || this.activePowerMode) return false;

    const step = dir < 0 ? -1 : 1;
    const cells = this.getActiveCells();
    const bounds = getCellsBounds(cells);

    for (let dist = 1; dist <= this.cols; dist++) {
      const nx = this.activePiece.x + step * dist;
      if (nx < 0 || nx + bounds.width > this.cols) break;
      const drop = this.computeDropLanding(nx, this.activePiece.rotation);
      if (drop.valid && drop.baseY <= Math.ceil(this.activePiece.fallY) + 0.55) {
        this.activePiece.x = nx;
        this.lastEvents.push({ type: 'move', x: nx });
        return true;
      }
    }
    return false;
  }

  setHorizontalPosition(targetX) {
    if (this.status !== ENGINE_STATUS.PLAYING || !this.activePiece) return false;
    if (this.phase !== ENGINE_PHASE.PLAYING || this.activePowerMode) return false;
    const cells = this.getActiveCells();
    const bounds = getCellsBounds(cells);
    const clamped = Math.max(0, Math.min(this.cols - bounds.width, targetX));
    const drop = this.computeDropLanding(clamped, this.activePiece.rotation);
    if (drop.valid && drop.baseY <= Math.ceil(this.activePiece.fallY) + 0.55) {
      if (this.activePiece.x !== clamped) {
        this.activePiece.x = clamped;
        this.lastEvents.push({ type: 'move', x: clamped });
      }
      return true;
    }
    return false;
  }

  rotate(delta = 1) {
    if (this.status !== ENGINE_STATUS.PLAYING || !this.activePiece) return false;
    if (this.phase !== ENGINE_PHASE.PLAYING || this.activePowerMode) return false;

    const newRot = (((this.activePiece.rotation + delta) % 4) + 4) % 4;
    const kicks = [0, -1, 1, -2, 2];

    for (const kick of kicks) {
      const nx = this.activePiece.x + kick;
      const drop = this.computeDropLanding(nx, newRot);
      if (drop.valid && drop.baseY <= Math.ceil(this.activePiece.fallY) + 0.55) {
        this.activePiece.x = nx;
        this.activePiece.rotation = newRot;
        this.lastEvents.push({ type: 'rotate', rotation: newRot });
        return true;
      }
    }
    return false;
  }

  /**
   * Boucle temps réel 60 FPS :
   * 1) Décompte des 5 s de mémorisation -> bascule automatique en PLAYING
   * 2) Décompte VOIR LE PLAN (pause la chute !), RALENTI 20 s, et rappel automatique du plan (10..22s)
   * 3) Descente fluide de la pierre (fallY) -> atterrissage automatique au contact du sol/pierres
   */
  tick(dtSeconds) {
    if (this.status !== ENGINE_STATUS.PLAYING) return;
    const dt = Math.min(0.1, Math.max(0, dtSeconds));

    if (this.phase === ENGINE_PHASE.MEMORIZE) {
      this.memorizeRemaining = Math.max(0, this.memorizeRemaining - dt);
      if (this.memorizeRemaining <= 0) {
        this.phase = ENGINE_PHASE.PLAYING;
        this.flashCountdown = this.flashInterval;
        this.lastEvents.push({ type: 'memorize_end' });
      }
      return;
    }

    if (!this.activePiece) return;

    // Bonus VOIR LE PLAN 5 s : met en PAUSE la chute et affiche tout le plan !
    if (this.peekRemaining > 0) {
      this.peekRemaining = Math.max(0, this.peekRemaining - dt);
      return;
    }

    if (this.activePowerMode) return;

    this.elapsedPlaySeconds += dt;

    // Bonus RALENTI 20 s
    if (this.slowMoRemaining > 0) {
      this.slowMoRemaining = Math.max(0, this.slowMoRemaining - dt);
    }

    // Rappel automatique UNIQUE à 20 s (1 fois au début + 1 fois à 20 s, puis plus jamais auto !)
    if (this.flashRemaining > 0) {
      this.flashRemaining = Math.max(0, this.flashRemaining - dt);
    } else if (!this.autoRecallDone) {
      this.flashCountdown -= dt;
      if (this.flashCountdown <= 0) {
        this.flashRemaining = this.flashDuration;
        this.flashCountdown = 0;
        this.autoRecallDone = true;
        this.lastEvents.push({ type: 'blueprint_flash' });
      }
    }

    // Chute fluide en temps réel de la pierre active
    const effSpeed = this.getEffectiveFallSpeed();
    if (effSpeed > 0) {
      const landing = this.computeDropLanding(this.activePiece.x, this.activePiece.rotation);
      const targetY = landing.valid ? landing.baseY : 0;
      this.activePiece.fallY -= effSpeed * dt;
      const totalSpan = Math.max(1, (this.rows + 0.1) - targetY);
      this.descentProgress = Math.max(0, Math.min(1, ((this.rows + 0.1) - this.activePiece.fallY) / totalSpan));
      if (this.activePiece.fallY <= targetY) {
        this.activePiece.fallY = targetY;
        this.dropActivePiece();
      }
    }
  }

  /**
   * RÈGLE STRICTE ZÉRO ERREUR : TOUTE cellule de la pièce posée doit atterrir
   * proprement dans une colonne cible du plan, sans dépasser, sans trou dessous et au bon motif !
   */
  evaluateMemoryError(cells) {
    if (!Array.isArray(cells) || cells.length === 0) return 'off_plan';
    const pieceSet = new Set(cells.map((c) => `${c.x},${c.y}`));

    for (const c of cells) {
      const colDef = this.getColumnDef(c.x);
      // Interdit qu'une SEULE pierre déborde hors d'une colonne cible !
      if (!colDef) {
        return 'off_plan';
      }
      if (c.y >= colDef.targetHeight) {
        return 'too_high';
      }
      // Interdit de laisser un trou vide sous une pierre dans la colonne
      if (c.y > 0 && !this.grid[c.x][c.y - 1] && !pieceSet.has(`${c.x},${c.y - 1}`)) {
        return 'off_plan';
      }
      const goal = colDef.motifGoals.find((g) => g.row === c.y);
      if (goal && goal.motif !== c.motif) {
        return 'wrong_motif';
      }
    }
    return null;
  }

  hasStrayPlacedBlocks() {
    for (let x = 0; x < this.cols; x++) {
      const colDef = this.getColumnDef(x);
      for (let y = 0; y < this.rows; y++) {
        const cell = this.grid[x][y];
        if (!cell || cell.preplaced) continue;
        if (!colDef || y >= colDef.targetHeight) return true;
      }
    }
    return false;
  }

  _saveUndoSnapshot() {
    this.undoStack.push({
      grid: cloneGrid(this.grid),
      columns: cloneColumns(this.columns),
      queue: cloneQueue(this.queue),
      activePiece: this.activePiece
        ? { ...this.activePiece, motifs: [...this.activePiece.motifs] }
        : null,
      movesCount: this.movesCount,
      powerCharges: { ...this.powerCharges },
      athenaVisionActive: this.athenaVisionActive,
      hermesBoostActive: this.hermesBoostActive,
      hearts: this.hearts,
      shieldCharges: this.shieldCharges,
      mistakesCount: this.mistakesCount,
      status: this.status,
      defeatReason: this.defeatReason
    });
  }

  /**
   * Pose immédiatement la pierre active (POSER ou fin de chute naturelle).
   */
  dropActivePiece() {
    if (this.status !== ENGINE_STATUS.PLAYING || !this.activePiece) return false;
    if (this.activePowerMode) return false;
    if (this.phase === ENGINE_PHASE.MEMORIZE) {
      this.skipMemorize();
    }

    const landing = this.computeDropLanding(this.activePiece.x, this.activePiece.rotation);
    if (!landing.valid) {
      this.lastEvents.push({ type: 'blocked', reason: landing.reason });
      return false;
    }

    this.lastEvents = [];

    // Validation STRICTE ZÉRO ERREUR : toute pierre mal posée (hors colonne, trop haute, trou, mauvais motif)
    // est bloquée immédiatement ! Seul le Bouclier la renvoie d'en haut gratuitement ; sinon → popup Pub / 60 Drachmes / Perdu !
    const memError = this.evaluateMemoryError(landing.cells);
    if (memError && !this.solverMode) {
      if (this.shieldCharges > 0) {
        this.shieldCharges--;
        this.activePiece.fallY = this.rows + 0.1;
        this.descentProgress = 0;
        this.lastEvents.push({
          type: 'memory_error',
          reason: memError,
          cells: landing.cells,
          shielded: true,
          hearts: this.hearts
        });
        return true;
      }

      this.hearts = 0;
      this.mistakesCount++;
      this.status = ENGINE_STATUS.DEFEAT;
      this.defeatReason = 'wrong_placement';
      this.lastWrongPlacementError = memError;
      this.lastEvents.push({
        type: 'memory_error',
        reason: memError,
        cells: landing.cells,
        shielded: false,
        hearts: 0
      });
      this.lastEvents.push({ type: 'defeat', reason: 'wrong_placement', errorReason: memError });
      return true;
    }

    this._saveUndoSnapshot();

    const pieceUid = this.activePiece.uid;
    let motifAlignedNow = false;

    for (const c of landing.cells) {
      this.grid[c.x][c.y] = {
        motif: c.motif,
        locked: false,
        preplaced: false,
        pieceId: pieceUid,
        placedAt: this.movesCount + 1
      };
      const colDef = this.getColumnDef(c.x);
      if (colDef && colDef.motifGoals.some((g) => g.row === c.y && g.motif === c.motif)) {
        motifAlignedNow = true;
      }
    }

    this.movesCount++;
    this.hintGhost = null;
    this.hermesBoostActive = false;
    this.lastEvents.push({ type: 'drop', cells: landing.cells });
    if (motifAlignedNow) {
      this.lastEvents.push({ type: 'motif_aligned', cells: landing.cells });
    }

    const newlyCompleted = this._checkAllColumns(true);

    if (this.columns.every((c) => c.completed) && !this.hasStrayPlacedBlocks()) {
      this.status = ENGINE_STATUS.VICTORY;
      this.activePiece = null;
      this.lastEvents.push({ type: 'victory', stars: this.computeStars() });
      return true;
    }

    const spawned = this.spawnNextPiece();
    if (!spawned) {
      if (!this.activePiece) {
        this.status = ENGINE_STATUS.DEFEAT;
        this.defeatReason = 'out_of_stones';
        this.lastEvents.push({ type: 'defeat', reason: 'out_of_stones' });
      } else {
        this.status = ENGINE_STATUS.DEFEAT;
        this.defeatReason = 'ceiling_blocked';
        this.lastEvents.push({ type: 'defeat', reason: 'ceiling_blocked' });
      }
    } else if (newlyCompleted.length > 0) {
      const legal = this.getAllLegalPlacements();
      if (legal.length === 0) {
        this.status = ENGINE_STATUS.DEFEAT;
        this.defeatReason = 'ceiling_blocked';
        this.lastEvents.push({ type: 'defeat', reason: 'ceiling_blocked' });
      }
    }

    return true;
  }

  _checkAllColumns(emitEvents = true) {
    const newlyCompleted = [];
    for (const colDef of this.columns) {
      if (colDef.completed) continue;
      const info = this.inspectColumnBay(colDef.bay);
      if (info.completed) {
        colDef.completed = true;
        for (let y = 0; y < colDef.targetHeight; y++) {
          if (this.grid[colDef.bay][y]) {
            this.grid[colDef.bay][y].locked = true;
          }
        }
        newlyCompleted.push(colDef.bay);
        if (emitEvents) {
          this.lastEvents.push({
            type: 'column_complete',
            bay: colDef.bay,
            height: colDef.targetHeight
          });
        }
      }
    }
    return newlyCompleted;
  }

  // ==================== 4 AIDES V4 (PUB RÉCOMPENSÉE & DRACHMES) ====================

  activatePeekBlueprint(seconds = 5) {
    if (this.status !== ENGINE_STATUS.PLAYING) return false;
    if (this.phase === ENGINE_PHASE.MEMORIZE) this.skipMemorize();
    this.peekRemaining = Math.max(this.peekRemaining, seconds);
    this.lastEvents = [{ type: 'bonus_peek', seconds }];
    return true;
  }

  activateSlowMotion(seconds = 20) {
    if (this.status !== ENGINE_STATUS.PLAYING) return false;
    if (this.phase === ENGINE_PHASE.MEMORIZE) this.skipMemorize();
    this.slowMoRemaining = Math.max(this.slowMoRemaining, seconds);
    this.lastEvents = [{ type: 'bonus_slow', seconds }];
    return true;
  }

  activateHeraShield() {
    if (this.status !== ENGINE_STATUS.PLAYING) return false;
    if (this.hearts < this.maxHearts) {
      this.hearts++;
      this.lastEvents = [{ type: 'bonus_shield', mode: 'heart', hearts: this.hearts }];
    } else {
      this.shieldCharges++;
      this.lastEvents = [{ type: 'bonus_shield', mode: 'shield', shieldCharges: this.shieldCharges }];
    }
    return true;
  }

  activateHermesAutoPlace(bestMove) {
    if (this.status !== ENGINE_STATUS.PLAYING || !this.activePiece || !bestMove) return false;
    if (this.phase === ENGINE_PHASE.MEMORIZE) this.skipMemorize();
    this.activePiece.x = bestMove.x;
    this.activePiece.rotation = bestMove.rotation;
    const ok = this.dropActivePiece();
    if (ok) {
      this.lastEvents.push({ type: 'bonus_auto' });
    }
    return ok;
  }

  retryActivePieceFromTop() {
    this.status = ENGINE_STATUS.PLAYING;
    this.defeatReason = null;
    this.lastWrongPlacementError = null;
    this.hearts = 1;
    this.peekRemaining = Math.max(this.peekRemaining, 3.0);
    if (!this.activePiece && this.queue.length > 0) {
      this.spawnNextPiece();
    } else if (this.activePiece) {
      this.activePiece.fallY = this.rows + 0.1;
      this.descentProgress = 0;
    }
    this.lastEvents = [{ type: 'second_chance' }];
    return true;
  }

  grantSecondChance() {
    return this.retryActivePieceFromTop();
  }

  // ==================== ANNULER & POUVOIRS MYTHOLOGIQUES CLASSIQUES ====================

  getUndosRemaining() {
    return this.undosRemaining;
  }

  canUndo() {
    return this.undoStack.length > 0 && this.undosRemaining > 0;
  }

  grantBonusUndo(count = 1) {
    this.undosRemaining += count;
  }

  undo() {
    if (!this.canUndo()) return false;
    const snap = this.undoStack.pop();
    this.grid = snap.grid;
    this.columns = snap.columns;
    this.queue = snap.queue;
    this.activePiece = snap.activePiece;
    if (this.activePiece) this.activePiece.fallY = this.rows + 0.1;
    this.movesCount = snap.movesCount;
    this.powerCharges = snap.powerCharges;
    this.athenaVisionActive = snap.athenaVisionActive;
    this.hermesBoostActive = snap.hermesBoostActive;
    this.hearts = snap.hearts ?? this.hearts;
    this.shieldCharges = snap.shieldCharges ?? this.shieldCharges;
    this.mistakesCount = snap.mistakesCount ?? this.mistakesCount;
    this.status = ENGINE_STATUS.PLAYING;
    this.defeatReason = null;
    this.activePowerMode = null;
    this.hintGhost = null;
    this.descentProgress = 0;
    this.undoUsed++;
    this.undosRemaining = Math.max(0, this.undosRemaining - 1);
    this.lastEvents = [{ type: 'undo' }];
    return true;
  }

  triggerPower(powerId) {
    if (this.status !== ENGINE_STATUS.PLAYING) return { ok: false, reason: 'not_playing' };
    if (this.activePowerMode === powerId) {
      this.activePowerMode = null;
      return { ok: true, cancelled: true };
    }
    if ((this.powerCharges[powerId] ?? 0) <= 0) {
      return { ok: false, reason: 'no_charges' };
    }
    if (powerId === 'athena') {
      this._saveUndoSnapshot();
      this.powerCharges.athena--;
      this.powersUsed++;
      this.athenaVisionActive = true;
      this.peekRemaining = Math.max(this.peekRemaining, 3.0);
      this.lastEvents = [{ type: 'power_athena' }];
      return { ok: true, mode: 'instant' };
    }
    if (powerId === 'hermes') {
      if (!this.activePiece) return { ok: false, reason: 'no_piece' };
      this._saveUndoSnapshot();
      this.powerCharges.hermes--;
      this.powersUsed++;
      this.hermesBoostActive = true;
      if (this.queue.length > 0) {
        const current = { shape: this.activePiece.shape, motifs: [...this.activePiece.motifs] };
        const next = this.queue.shift();
        this.queue.unshift(current);
        this.activePiece = {
          uid: this.nextPieceUid++,
          shape: next.shape,
          motifs: [...next.motifs],
          x: this.activePiece.x,
          rotation: 0,
          fallY: this.rows + 0.1
        };
      } else {
        this.activePiece.motifs.reverse();
      }
      const legal = this.getAllLegalPlacements();
      if (legal.length > 0) {
        this.activePiece.x = legal[0].x;
        this.activePiece.rotation = legal[0].rotation;
      }
      this.descentProgress = 0;
      this.lastEvents = [{ type: 'power_hermes' }];
      return { ok: true, mode: 'instant' };
    }
    if (powerId === 'poseidon') {
      const targets = this.getPoseidonTargets();
      if (targets.length === 0) return { ok: false, reason: 'no_targets' };
      this.activePowerMode = 'poseidon';
      return { ok: true, mode: 'select_cell', targets };
    }
    if (powerId === 'zeus') {
      const targets = this.getZeusTargets();
      if (targets.length === 0) return { ok: false, reason: 'no_targets' };
      this.activePowerMode = 'zeus';
      return { ok: true, mode: 'select_cell', targets };
    }
    return { ok: false, reason: 'unknown_power' };
  }

  getPoseidonTargets() {
    const targets = [];
    for (let x = 0; x < this.cols; x++) {
      if (this.isBayLocked(x)) continue;
      for (let y = this.rows - 1; y >= 0; y--) {
        const cell = this.grid[x][y];
        if (cell) {
          if (!cell.locked && cell.motif !== MOTIFS.OBSIDIAN) {
            targets.push({ x, y });
          }
          break;
        }
      }
    }
    return targets;
  }

  getZeusTargets() {
    const targets = [];
    for (let x = 0; x < this.cols; x++) {
      if (this.isBayLocked(x)) continue;
      for (let y = 0; y < this.rows; y++) {
        const cell = this.grid[x][y];
        if (cell && !cell.locked) {
          targets.push({ x, y });
        }
      }
    }
    return targets;
  }

  applyTargetedPower(x, y) {
    if (!this.activePowerMode) return false;
    const mode = this.activePowerMode;
    const targets = mode === 'poseidon' ? this.getPoseidonTargets() : this.getZeusTargets();
    if (!targets.some((t) => t.x === x && t.y === y)) return false;

    this._saveUndoSnapshot();
    this.powerCharges[mode]--;
    this.powersUsed++;
    this.activePowerMode = null;

    this.grid[x][y] = null;
    if (mode === 'zeus') {
      for (let row = y + 1; row < this.rows; row++) {
        if (this.grid[x][row]) {
          this.grid[x][row - 1] = this.grid[x][row];
          this.grid[x][row] = null;
        }
      }
    }

    this.lastEvents = [{ type: `power_${mode}_hit`, x, y }];
    this._checkAllColumns(true);
    if (this.columns.every((c) => c.completed)) {
      this.status = ENGINE_STATUS.VICTORY;
      this.activePiece = null;
      this.lastEvents.push({ type: 'victory', stars: this.computeStars() });
    } else if (this.activePiece) {
      const legal = this.getAllLegalPlacements();
      if (legal.length > 0 && !this.computeDropLanding(this.activePiece.x, this.activePiece.rotation).valid) {
        this.activePiece.x = legal[0].x;
        this.activePiece.rotation = legal[0].rotation;
      }
    }
    return true;
  }

  computeStars() {
    if (this.mistakesCount === 0) return 3;
    if (this.mistakesCount === 1) return 2;
    return 1;
  }

  cloneForSolver() {
    const copy = new TempleEngine(this.level, { calmMode: true, skipMemorize: true, solverMode: true });
    copy.grid = cloneGrid(this.grid);
    copy.columns = cloneColumns(this.columns);
    copy.queue = cloneQueue(this.queue);
    copy.activePiece = this.activePiece
      ? { ...this.activePiece, motifs: [...this.activePiece.motifs] }
      : null;
    copy.powerCharges = { ...this.powerCharges };
    copy.status = this.status;
    copy.movesCount = this.movesCount;
    copy.hearts = this.hearts;
    return copy;
  }
}
