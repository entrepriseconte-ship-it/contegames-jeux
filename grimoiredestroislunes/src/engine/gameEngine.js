// Moteur de jeu complet — Le Grimoire des Trois Lunes (CONTE GAMES STUDIO)
// Supporte Paires (2x) & Trios (3x), plateaux libres ou masques de forme, cartes Enchaînées, Rune Violette, Givrées,
// chrono démarrant strictement au 1er clic, Pause anti-triche, Série, Pouvoir des Lunes, Indice & Mélanger.

export class GrimoireGameEngine {
  constructor({ level, seed = null, randomLayout = false, onStateChange = null, onEvent = null, onTick = null }) {
    this.level = level;
    this.mode = level.mode === 'trios' ? 'trios' : 'pairs';
    this.groupSize = this.mode === 'trios' ? 3 : 2;
    this.cols = level.cols;
    this.rows = level.rows;
    this.maxTime = level.timeLimit;
    this.timeLeft = level.timeLimit;
    this.maxTries = level.triesLimit;
    this.triesLeft = level.triesLimit;
    this.onStateChange = onStateChange;
    this.onEvent = onEvent;
    this.onTick = onTick; // appelé à chaque image pendant que le chrono tourne (affichage léger du temps)
    this.clockElapsed = 0; // temps de jeu réellement écoulé au chrono (contrôle « temps du jeu ÷ temps réel »)

    this.hasStarted = false; // Le chrono démarre UNIQUEMENT au premier clic !
    this.paused = false;
    this.status = 'playing'; // 'playing' | 'victory' | 'defeat'
    this.lockedInput = false;

    this.streak = 0;
    this.bestStreakThisRun = 0;
    this.moonPower = 0; // 0..4 orbes
    this.maxMoonPower = 4;
    this.matchedGroups = 0;
    this.totalGroups = 0;
    this.collectedHistory = []; // Derniers symboles collectés (affiché dans barre collection)
    this.selectedIds = [];
    this.peekedIds = new Set();
    this.mismatchTimer = null;
    this.peekTimer = null;
    this.secondChanceUsed = false;

    const baseSeed = seed ?? level.seed ?? (level.id * 7919 + 131);
    this.cards = this._buildCards(baseSeed);
    // Passe finale Claude 09/12 : nouvelle donne à chaque partie (sinon, après un échec, on connaît déjà le plateau par cœur).
    // On ne garde qu'une donne prouvée résoluble sans aide (chaînes / givre déblocables), sinon la donne d'origine (prouvée par verify_100_levels).
    if (randomLayout) {
      for (let k = 0; k < 40; k++) {
        const s = (Math.floor(Math.random() * 0x7fffffff) ^ (Date.now() & 0xffff)) >>> 0;
        const trial = this._buildCards(s);
        if (this._isSolvable(trial)) { this.cards = trial; this.layoutSeed = s; break; }
      }
    }
  }

  /** Vrai si tous les groupes peuvent être trouvés en débloquant chaînes et givre par les voisins (sans Pouvoir des Lunes). */
  _isSolvable(cards) {
    const live = cards.filter((c) => !c.empty);
    const bySym = new Map();
    for (const c of live) { if (!bySym.has(c.symbolId)) bySym.set(c.symbolId, []); bySym.get(c.symbolId).push(c); }
    const free = new Map(live.map((c) => [c.gridIdx, !c.chained]));
    const done = new Set();
    let progress = true;
    while (progress) {
      progress = false;
      for (const [sym, arr] of bySym) {
        if (done.has(sym) || !arr.every((c) => free.get(c.gridIdx))) continue;
        done.add(sym); progress = true;
        for (const mc of arr) {
          for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            const nr = mc.r + dr, nc = mc.c + dc;
            if (nr < 0 || nr >= this.rows || nc < 0 || nc >= this.cols) continue;
            const idx = nr * this.cols + nc;
            if (free.has(idx)) free.set(idx, true);
          }
        }
      }
    }
    return done.size === bySym.size;
  }

  _createRng(seed) {
    let s = (Number(seed) || 123456) >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  _buildCards(seed) {
    const rng = this._createRng(seed);
    const totalCells = this.cols * this.rows;
    const activeCoords = [];
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const idx = r * this.cols + c;
        if (!this.level.mask || this.level.mask[idx] === 1) {
          activeCoords.push({ r, c, idx });
        }
      }
    }

    if (activeCoords.length % this.groupSize !== 0) {
      throw new Error(`Niveau ${this.level.id}: ${activeCoords.length} cases actives non divisible par ${this.groupSize}`);
    }

    this.totalGroups = activeCoords.length / this.groupSize;
    const pool = [...this.level.symbols];
    if (pool.length < this.totalGroups) {
      throw new Error(`Niveau ${this.level.id}: pas assez de symboles (${pool.length} < ${this.totalGroups})`);
    }

    // Construire la liste des symboles à placer (exactement groupSize copies chacun)
    const symbolTokens = [];
    const starRuneSet = new Set(this.level.starRuneSymbols || []);
    for (let g = 0; g < this.totalGroups; g++) {
      const symId = pool[g];
      const isStarRune = starRuneSet.has(symId);
      for (let k = 0; k < this.groupSize; k++) {
        symbolTokens.push({ symbolId: symId, starRune: isStarRune });
      }
    }

    // Mélange Fisher-Yates déterministe
    for (let i = symbolTokens.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [symbolTokens[i], symbolTokens[j]] = [symbolTokens[j], symbolTokens[i]];
    }

    const chainedCoords = new Set((this.level.chainedIndices || []).map(Number));
    const frostedCoords = new Set((this.level.frostedIndices || []).map(Number));

    // Créer la grille complète (y compris cases vides décoratives si mask utilisé)
    const cards = Array.from({ length: totalCells }, (_, gridIdx) => {
      const r = Math.floor(gridIdx / this.cols);
      const c = gridIdx % this.cols;
      return {
        gridIdx,
        r,
        c,
        empty: true,
        id: `empty_${gridIdx}`,
        symbolId: null,
        faceUp: false,
        matched: false,
        chained: false,
        frosted: false,
        starRune: false
      };
    });

    activeCoords.forEach((coord, slotIdx) => {
      const tok = symbolTokens[slotIdx];
      cards[coord.idx] = {
        gridIdx: coord.idx,
        r: coord.r,
        c: coord.c,
        empty: false,
        id: `c_${coord.idx}`,
        symbolId: tok.symbolId,
        faceUp: false,
        matched: false,
        chained: chainedCoords.has(coord.idx),
        frosted: !chainedCoords.has(coord.idx) && frostedCoords.has(coord.idx),
        starRune: tok.starRune
      };
    });

    return cards;
  }

  _emit(type, payload = {}) {
    if (this.onEvent) this.onEvent({ type, ...payload });
  }

  _notify() {
    if (this.onStateChange) this.onStateChange(this);
  }

  setPaused(paused) {
    if (this.status !== 'playing') return;
    this.paused = Boolean(paused);
    this._emit(this.paused ? 'paused' : 'resumed');
    this._notify();
  }

  /**
   * Avance le chrono. Appelé à chaque image (60 fois par seconde) avec le temps réel écoulé.
   * Le pas est plafonné à 0,25 s (passe finale Claude 09/12 : à 0,1 s le chrono ralentissait sur un appareil qui saccade) : une saccade ne fait jamais sauter le chrono ni perdre la partie d'un coup.
   */
  tick(dtSeconds) {
    if (this.status !== 'playing' || !this.hasStarted || this.paused) return;
    const dt = Math.min(0.25, Math.max(0, Number(dtSeconds) || 0));
    if (dt <= 0) return;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    this.clockElapsed += dt;
    if (this.timeLeft <= 0) {
      this._triggerDefeat('timeout');
    } else if (this.onTick) {
      this.onTick(this);
    } else {
      this._notify();
    }
  }

  clickCard(cardId) {
    if (this.status !== 'playing' || this.paused || this.lockedInput) {
      return { ignored: true, reason: 'locked_or_paused' };
    }
    const card = this.cards.find((c) => c.id === cardId);
    if (!card || card.empty || card.matched) {
      return { ignored: true, reason: 'invalid_card' };
    }

    // Le chrono démarre STRICTEMENT au premier clic valide sur une carte
    if (!this.hasStarted) {
      this.hasStarted = true;
      this._emit('clock_started');
    }

    if (card.chained) {
      this._emit('blocked_chain', { card });
      return { ignored: true, reason: 'chained' };
    }

    if (card.frosted) {
      card.frosted = false;
      this._emit('frost_broken', { card });
      this._notify();
      return { action: 'frost_broken', card };
    }

    if (card.faceUp || this.selectedIds.includes(card.id)) {
      return { ignored: true, reason: 'already_up' };
    }

    card.faceUp = true;
    this.selectedIds.push(card.id);
    this._emit('card_flipped', { card });
    this._notify();

    if (this.selectedIds.length === this.groupSize) {
      this._evaluateSelection();
    }
    return { action: 'flipped', card };
  }

  _evaluateSelection() {
    const picked = this.selectedIds.map((id) => this.cards.find((c) => c.id === id)).filter(Boolean);
    const firstSym = picked[0]?.symbolId;
    const isMatch = picked.length === this.groupSize && picked.every((c) => c.symbolId === firstSym);

    if (isMatch) {
      for (const c of picked) c.matched = true;
      this.matchedGroups += 1;
      this.streak += 1;
      if (this.streak > this.bestStreakThisRun) this.bestStreakThisRun = this.streak;

      const hasStarRune = picked.some((c) => c.starRune);
      const powerGain = hasStarRune ? 2 : 1;
      this.moonPower = Math.min(this.maxMoonPower, this.moonPower + powerGain);

      this.collectedHistory.unshift({ symbolId: firstSym, count: this.groupSize });
      if (this.collectedHistory.length > 4) this.collectedHistory.pop();

      // Débloque les cartes Enchaînées ou Givrées orthogonales adjacentes aux cartes trouvées
      const unlockedCards = this._unlockAdjacentTo(picked);
      this.selectedIds = [];

      this._emit('match_success', {
        cards: picked,
        symbolId: firstSym,
        streak: this.streak,
        hasStarRune,
        unlockedCards
      });

      if (this.matchedGroups >= this.totalGroups) {
        this.status = 'victory';
        this._emit('victory', {
          stars: this.computeStars(),
          timeLeft: Math.ceil(this.timeLeft),
          triesLeft: this.triesLeft,
          bestStreak: this.bestStreakThisRun
        });
      }
      this._notify();
    } else {
      // Erreur : reste visible ~0,75 s pour mémorisation puis se retourne et consomme 1 essai
      this.lockedInput = true;
      this.streak = 0;
      this.triesLeft = Math.max(0, this.triesLeft - 1);
      this._emit('match_fail_preview', { cards: picked, triesLeft: this.triesLeft });
      this._notify();

      this.mismatchTimer = setTimeout(() => {
        this.mismatchTimer = null;
        for (const c of picked) {
          if (!c.matched) c.faceUp = false;
        }
        this.selectedIds = [];
        this.lockedInput = false;
        this._emit('mismatch_reset', { cards: picked });

        if (this.triesLeft <= 0 && this.status === 'playing') {
          this._triggerDefeat('out_of_tries');
        } else {
          this._notify();
        }
      }, 750);
    }
  }

  _unlockAdjacentTo(matchedCards) {
    const unlocked = [];
    const seen = new Set();
    for (const mc of matchedCards) {
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        const nr = mc.r + dr;
        const nc = mc.c + dc;
        if (nr < 0 || nr >= this.rows || nc < 0 || nc >= this.cols) continue;
        const neighbor = this.cards[nr * this.cols + nc];
        if (!neighbor || neighbor.empty || neighbor.matched || seen.has(neighbor.id)) continue;
        if (neighbor.chained) {
          neighbor.chained = false;
          seen.add(neighbor.id);
          unlocked.push({ type: 'chain', card: neighbor });
        } else if (neighbor.frosted) {
          neighbor.frosted = false;
          seen.add(neighbor.id);
          unlocked.push({ type: 'frost', card: neighbor });
        }
      }
    }
    if (unlocked.length > 0) {
      this._emit('cards_unlocked', { unlocked });
    }
    return unlocked;
  }

  _triggerDefeat(reason) {
    if (this.mismatchTimer) {
      clearTimeout(this.mismatchTimer);
      this.mismatchTimer = null;
    }
    this.lockedInput = false;
    this.status = 'defeat';
    this._emit('defeat', { reason });
    this._notify();
  }

  grantSecondChance() {
    if (this.status !== 'defeat' || this.secondChanceUsed) return false;
    this.secondChanceUsed = true;
    this.status = 'playing';
    this.paused = false;
    this.triesLeft = Math.max(this.triesLeft, 0) + 4;
    this.timeLeft = Math.max(this.timeLeft, 0) + 35;
    this.lockedInput = false;
    for (const c of this.cards) {
      if (!c.matched) c.faceUp = false;
    }
    this.selectedIds = [];
    this._emit('second_chance');
    this._notify();
    return true;
  }

  /**
   * Indice : éclaire et révèle brièvement 1 groupe complet disponible (sans triche ni victoire auto).
   */
  useHint() {
    if (this.status !== 'playing' || this.paused || this.lockedInput) return false;
    if (!this.hasStarted) {
      this.hasStarted = true;
      this._emit('clock_started');
    }
    // Regrouper les cartes non trouvées et non enchaînées par symbolId
    const bySymbol = new Map();
    for (const c of this.cards) {
      if (c.empty || c.matched || c.chained) continue;
      if (!bySymbol.has(c.symbolId)) bySymbol.set(c.symbolId, []);
      bySymbol.get(c.symbolId).push(c);
    }
    let chosenGroup = null;
    for (const arr of bySymbol.values()) {
      if (arr.length >= this.groupSize) {
        chosenGroup = arr.slice(0, this.groupSize);
        break;
      }
    }
    if (!chosenGroup) {
      // S'il ne reste que des cartes enchaînées à débloquer, éclaire la 1re carte enchaînée et un voisin
      const chained = this.cards.find((c) => !c.empty && !c.matched && c.chained);
      if (!chained) return false;
      chosenGroup = [chained];
    }

    this.peekedIds.clear();
    for (const c of chosenGroup) {
      this.peekedIds.add(c.id);
    }
    if (this.peekTimer) clearTimeout(this.peekTimer);
    this._emit('hint_used', { cards: chosenGroup });
    this._notify();

    this.peekTimer = setTimeout(() => {
      this.peekedIds.clear();
      this.peekTimer = null;
      this._notify();
    }, 1500);
    return true;
  }

  /**
   * Pouvoir des Lunes (4/4 orbes) : brise jusqu'à 2 verrous (chaînes/givre) s'il y en a,
   * sinon révèle fugacement 2 paires/groupes ou 4 cartes pendant 1,5 s.
   */
  useMoonPower() {
    if (this.status !== 'playing' || this.paused || this.lockedInput) return false;
    if (this.moonPower < this.maxMoonPower) return false;

    this.moonPower = 0;
    const locked = this.cards.filter((c) => !c.empty && !c.matched && (c.chained || c.frosted));
    if (locked.length > 0) {
      const targets = locked.slice(0, 2);
      for (const t of targets) {
        t.chained = false;
        t.frosted = false;
      }
      this._emit('moon_power_unlock', { cards: targets });
      this._notify();
      return true;
    }

    // Sinon, vision lunaire de 3 cartes non trouvées pendant 1,5 s
    const hidden = this.cards.filter((c) => !c.empty && !c.matched && !c.faceUp).slice(0, 3);
    if (hidden.length === 0) return false;
    for (const c of hidden) this.peekedIds.add(c.id);
    if (this.peekTimer) clearTimeout(this.peekTimer);
    this._emit('moon_power_vision', { cards: hidden });
    this._notify();
    this.peekTimer = setTimeout(() => {
      this.peekedIds.clear();
      this.peekTimer = null;
      this._notify();
    }, 1500);
    return true;
  }

  /**
   * Mélange volontaire : remélange UNIQUEMENT les cartes encore face cachée et non enchaînées (ou toutes non trouvées).
   */
  useShuffle() {
    if (this.status !== 'playing' || this.paused || this.lockedInput) return false;
    if (this.selectedIds.length > 0) {
      for (const id of this.selectedIds) {
        const c = this.cards.find((x) => x.id === id);
        if (c && !c.matched) c.faceUp = false;
      }
      this.selectedIds = [];
    }
    const candidates = this.cards.filter((c) => !c.empty && !c.matched && !c.chained);
    if (candidates.length < 2) return false;
    const payloads = candidates.map((c) => ({ symbolId: c.symbolId, starRune: c.starRune, frosted: c.frosted }));
    for (let i = payloads.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [payloads[i], payloads[j]] = [payloads[j], payloads[i]];
    }
    candidates.forEach((c, idx) => {
      c.symbolId = payloads[idx].symbolId;
      c.starRune = payloads[idx].starRune;
      c.frosted = payloads[idx].frosted;
      c.faceUp = false;
    });
    this._emit('shuffled');
    this._notify();
    return true;
  }

  computeStars() {
    const triesRatio = this.maxTries > 0 ? this.triesLeft / this.maxTries : 1;
    const timeRatio = this.maxTime > 0 ? this.timeLeft / this.maxTime : 1;
    const score = triesRatio * 0.65 + timeRatio * 0.35;
    if (score >= 0.45) return 3;
    if (score >= 0.20) return 2;
    return 1;
  }

  dispose() {
    if (this.mismatchTimer) clearTimeout(this.mismatchTimer);
    if (this.peekTimer) clearTimeout(this.peekTimer);
  }
}
