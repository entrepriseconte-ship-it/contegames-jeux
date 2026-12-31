// L’Archéologue des Brumes — Moteur de fouille & mémoire spatiale archéologique 60 FPS
// CONTE GAMES STUDIO — 100 % original
// Cycle exact :
//  1) Phase 'observe'  : reliques visibles, CHRONO FIGÉ (0s écoulée)
//  2) Phase 'covering' : vague de sable doré recouvre les cases (~0.55 s), CHRONO TOUJOURS FIGÉ
//  3) Phase 'dig'      : CHRONO DÉMARRE !
//     - Bonne case (relique)     : +1 relique, 0 essai consommé !
//     - Case à croûte (givre/basalte) : 1er coup brise la croûte pour 0 essai !
//     - Mauvaise case (vide)     : -1 essai, marque pierre fissurée
//  4) Pause : fige le chrono ET masque strictement la grille !
//  5) Victoire / Défaite (+ Seconde Chance / Indice / Loupe / Truelle / Sablier)

export class DigEngine {
  constructor(levelDef, { onSfx = null, onStateChange = null } = {}) {
    this.level = levelDef;
    this.onSfx = onSfx;
    this.onStateChange = onStateChange;
    this.reset();
  }

  reset() {
    const lvl = this.level;
    this.rows = lvl.rows;
    this.cols = lvl.cols;
    this.phase = 'observe'; // 'observe' | 'covering' | 'dig' | 'victory' | 'defeat'
    this.paused = false;

    this.observeTotal = lvl.observeSeconds;
    this.observeRemaining = lvl.observeSeconds;
    this.coverProgress = 0; // 0..1

    this.timeLimit = lvl.timeLimitSec;
    this.timeRemaining = lvl.timeLimitSec;
    this.maxTries = lvl.maxTries;
    this.triesRemaining = lvl.maxTries;

    this.totalRelics = lvl.relicPositions.length;
    this.foundRelicIndices = [];
    this.mistakes = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.bonusCoins = 0;
    this.earlyCoverAwarded = false;
    this.goldenFound = false;
    this.defeatReason = null; // 'time' | 'tries'
    this.cursor = { r: Math.floor(this.rows / 2), c: Math.floor(this.cols / 2) };
    this.hintPulseCell = null; // { r, c, timer }
    this.brushAnim = null; // { r, c, progress, isRelic }
    this.shakeTimer = 0;

    // Grille 2D des cellules
    this.grid = [];
    for (let r = 0; r < this.rows; r++) {
      const row = [];
      for (let c = 0; c < this.cols; c++) {
        row.push({
          r,
          c,
          isObstacle: false,
          hasCrust: false,
          relicIndex: -1,
          relicId: null,
          isGolden: false,
          dug: false,
          revealAnim: 0 // 0..1
        });
      }
      this.grid.push(row);
    }

    for (const o of (lvl.obstacles || [])) {
      if (this.grid[o.r]?.[o.c]) this.grid[o.r][o.c].isObstacle = true;
    }
    for (const cr of (lvl.crusts || [])) {
      const cell = this.grid[cr.r]?.[cr.c];
      if (cell && !cell.isObstacle) cell.hasCrust = true;
    }
    lvl.relicPositions.forEach((rp, idx) => {
      const cell = this.grid[rp.r]?.[rp.c];
      if (cell && !cell.isObstacle) {
        cell.relicIndex = idx;
        cell.relicId = rp.relicId;
        cell.isGolden = Boolean(rp.isGolden);
      }
    });

    // Garder le curseur sur une case non-obstacle
    if (this.grid[this.cursor.r]?.[this.cursor.c]?.isObstacle) {
      outer: for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          if (!this.grid[r][c].isObstacle) {
            this.cursor = { r, c };
            break outer;
          }
        }
      }
    }

    this._emit();
  }

  _sfx(name) {
    if (typeof this.onSfx === 'function') this.onSfx(name);
  }

  _emit() {
    if (typeof this.onStateChange === 'function') this.onStateChange(this);
  }

  setPaused(paused) {
    if (this.phase === 'victory' || this.phase === 'defeat') return;
    const next = Boolean(paused);
    if (this.paused === next) return;
    this.paused = next;
    this._emit();
  }

  skipObserve() {
    if (this.phase !== 'observe' || this.paused) return false;
    if (this.observeRemaining >= 1.5 && !this.earlyCoverAwarded) {
      this.earlyCoverAwarded = true;
      this.bonusCoins += 3;
    }
    this.observeRemaining = 0;
    this.phase = 'covering';
    this.coverProgress = 0;
    this._sfx('cover_sand');
    this._emit();
    return true;
  }

  extendObserve(seconds = 2.0) {
    if (this.phase !== 'observe' || this.paused) return false;
    this.observeRemaining += seconds;
    this.observeTotal = Math.max(this.observeTotal, this.observeRemaining);
    this._sfx('hint');
    this._emit();
    return true;
  }

  addTry(count = 1) {
    if (this.phase !== 'dig') return false;
    this.triesRemaining += count;
    this.maxTries = Math.max(this.maxTries, this.triesRemaining);
    this._sfx('hint');
    this._emit();
    return true;
  }

  addTime(seconds = 10) {
    if (this.phase !== 'dig') return false;
    this.timeRemaining += seconds;
    this.timeLimit = Math.max(this.timeLimit, this.timeRemaining);
    this._sfx('hint');
    this._emit();
    return true;
  }

  grantSecondChance() {
    if (this.phase !== 'defeat') return false;
    this.phase = 'dig';
    this.defeatReason = null;
    this.timeRemaining += 18;
    this.triesRemaining += 2;
    this._sfx('hint');
    this._emit();
    return true;
  }

  triggerHint() {
    if (this.phase !== 'dig' || this.paused) return null;
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const cell = this.grid[r][c];
        if (cell.relicIndex >= 0 && !cell.dug) {
          this.hintPulseCell = { r, c, timer: 2.6 };
          this._sfx('hint');
          this._emit();
          return { r, c };
        }
      }
    }
    return null;
  }

  moveCursor(dr, dc) {
    if (this.paused) return;
    let nr = (this.cursor.r + dr + this.rows) % this.rows;
    let nc = (this.cursor.c + dc + this.cols) % this.cols;
    for (let step = 0; step < this.rows * this.cols; step++) {
      if (!this.grid[nr][nc].isObstacle) {
        this.cursor = { r: nr, c: nc };
        return;
      }
      nc = (nc + (dc || 1) + this.cols) % this.cols;
      if (nc === 0) nr = (nr + (dr || 1) + this.rows) % this.rows;
    }
  }

  digCell(r, c) {
    if (this.phase !== 'dig' || this.paused) return { ok: false, reason: 'not_digging' };
    const cell = this.grid[r]?.[c];
    if (!cell || cell.isObstacle || cell.dug) return { ok: false, reason: 'invalid_cell' };

    this.cursor = { r, c };

    // 1) Croûte protectrice (Givre / Basalte) : le 1er coup brise la croûte pour 0 essai !
    if (cell.hasCrust) {
      cell.hasCrust = false;
      this.brushAnim = { r, c, progress: 0, isRelic: false, isCrust: true };
      this._sfx('crust');
      this._emit();
      return { ok: true, action: 'cracked_crust', r, c };
    }

    // 2) Fouille réelle
    cell.dug = true;
    cell.revealAnim = 0.01;
    this._sfx('brush');

    if (this.hintPulseCell && this.hintPulseCell.r === r && this.hintPulseCell.c === c) {
      this.hintPulseCell = null;
    }

    if (cell.relicIndex >= 0) {
      // Bonne case : 0 essai consommé ! + Combo Sans Faute + Bonus Relique Dorée
      this.foundRelicIndices.push(cell.relicIndex);
      this.combo += 1;
      if (this.combo > this.bestCombo) this.bestCombo = this.combo;
      if (this.combo >= 2) {
        this.bonusCoins += 2;
      }
      let goldenBonus = false;
      if (cell.isGolden) {
        goldenBonus = true;
        this.goldenFound = true;
        this.bonusCoins += 5;
        this.timeRemaining += 4;
        this.timeLimit = Math.max(this.timeLimit, this.timeRemaining);
      }
      this.brushAnim = { r, c, progress: 0, isRelic: true, isGolden: goldenBonus };
      this._sfx(goldenBonus ? 'golden_relic' : (this.combo >= 2 ? 'combo' : 'relic'));

      if (this.foundRelicIndices.length >= this.totalRelics) {
        if (this.level.missionType === 'blitz') this.bonusCoins += 5;
        this.phase = 'victory';
        this._sfx('victory');
      }
      this._emit();
      return {
        ok: true,
        action: 'found_relic',
        relicId: cell.relicId,
        isGolden: goldenBonus,
        combo: this.combo,
        r,
        c
      };
    }

    // Mauvaise case : -1 essai + réinitialise le combo
    this.combo = 0;
    this.mistakes += 1;
    this.triesRemaining = Math.max(0, this.triesRemaining - 1);
    this.brushAnim = { r, c, progress: 0, isRelic: false };
    this.shakeTimer = 0.24;
    this._sfx('miss');

    if (this.triesRemaining <= 0) {
      this.phase = 'defeat';
      this.defeatReason = 'tries';
      this._sfx('defeat');
    }
    this._emit();
    return { ok: true, action: 'empty_miss', r, c };
  }

  step(dt) {
    if (this.paused) return;
    const clampedDt = Math.min(0.25, Math.max(0, dt));

    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - clampedDt);

    if (this.hintPulseCell) {
      this.hintPulseCell.timer -= clampedDt;
      if (this.hintPulseCell.timer <= 0) this.hintPulseCell = null;
    }

    if (this.brushAnim) {
      this.brushAnim.progress += clampedDt * 2.6;
      if (this.brushAnim.progress >= 1) this.brushAnim = null;
    }

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const cell = this.grid[r][c];
        if (cell.dug && cell.revealAnim > 0 && cell.revealAnim < 1) {
          cell.revealAnim = Math.min(1, cell.revealAnim + clampedDt * 4.5);
        }
      }
    }

    if (this.phase === 'observe') {
      // CHRONO DE FOUILLE STRICTEMENT FIGÉ PENDANT L'OBSERVATION
      this.observeRemaining = Math.max(0, this.observeRemaining - clampedDt);
      if (this.observeRemaining <= 0) {
        this.phase = 'covering';
        this.coverProgress = 0;
        this._sfx('cover_sand');
        this._emit();
      }
      return;
    }

    if (this.phase === 'covering') {
      // Vague de sable qui recouvre doucement (chrono encore figé)
      this.coverProgress = Math.min(1, this.coverProgress + clampedDt * 1.85);
      if (this.coverProgress >= 1) {
        this.phase = 'dig';
        this._emit();
      }
      return;
    }

    if (this.phase === 'dig') {
      this.timeRemaining = Math.max(0, this.timeRemaining - clampedDt);
      if (this.timeRemaining <= 0) {
        this.phase = 'defeat';
        this.defeatReason = 'time';
        this._sfx('defeat');
        this._emit();
      }
    }
  }

  computeStars() {
    if (this.phase !== 'victory') return 0;
    const timeRatio = this.timeLimit > 0 ? this.timeRemaining / this.timeLimit : 1;
    if (this.mistakes === 0 && timeRatio >= 0.35) return 3;
    if (this.mistakes <= 1 && timeRatio >= 0.15) return 2;
    return 1;
  }
}
