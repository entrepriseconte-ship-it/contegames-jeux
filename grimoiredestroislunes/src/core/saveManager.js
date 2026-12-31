// Sauvegarde persistante locale — Le Grimoire des Trois Lunes (CONTE GAMES STUDIO)
// Inclut la règle permanente 5 vies dès le niveau 5 (horloge réelle Date.now()) et l'économie serrée.

import {
  STORAGE_KEY,
  TOTAL_LEVELS,
  MAX_LIVES,
  LIVES_START_LEVEL,
  LIFE_REGEN_MS,
  DAILY_GIFT_MS,
  PASS_2H_MS,
  COST_ONE_LIFE,
  COST_PASS_2H,
  COINS_FIRST_WIN,
  COINS_REPLAY_WIN
} from './constants.js';

function isGamePixEnv() {
  return typeof window !== 'undefined' && Boolean(window.__GRIMOIRE_GAMEPIX__ || window.GamePix);
}

/** Accès au stockage local sans jamais planter (certains cadres intégrés le refusent). */
function getStorage() {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

function getLocalTodayStr(now = Date.now()) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createDefaultData() {
  return {
    version: 2,
    lang: isGamePixEnv() ? 'en-US' : 'fr-FR',
    langExplicit: false,
    ageGroup: null, // 'under13' | '13_15' | '16_plus'
    adConsent: null, // 'personalized' | 'non_personalized'
    musicVolume: 0.72,
    sfxVolume: 0.85,
    muted: false,
    reducedGlow: false, // Option accessibilité « Réduire les effets lumineux »
    highestUnlocked: 1,
    stars: {}, // { [levelId]: 1..3 }
    bestTimes: {}, // { [levelId]: secondsLeft }
    discoveredSymbols: {}, // { [symbolId]: count }
    hints: 3,
    shuffles: 2,
    coins: 0, // Économie serrée : 0 au départ, 20-30 par 1re victoire, 5 en replay, 0 sur raté
    lives: MAX_LIVES,
    livesRegenAnchor: null, // timestamp Date.now() du début de régénération si lives < 5
    unlimitedLivesUntil: 0, // timestamp Date.now() de fin de pass illimité (30 min cadeau ou 2 h)
    dailyGiftDate: null,    // 'YYYY-MM-DD' du dernier cadeau 30 min ∞ réclamé (1×/jour)
    stakedLevel: null,      // niveau dont la vie est en jeu (rendue en cas de victoire)
    tutorialsSeen: {
      pairs: false,
      trios: false,
      chained: false,
      starRune: false,
      frosted: false
    },
    dailyDone: {}, // { 'YYYY-MM-DD': { stars, score } }
    dailyStreak: 0,
    lastDailyDate: null,
    completedSinceAd: 0,
    totalMatches: 0,
    bestStreak: 0
  };
}

export class SaveManager {
  constructor() {
    this.data = this._load();
    this.syncLives();
  }

  _load() {
    const fallback = createDefaultData();
    const store = getStorage();
    if (!store) return fallback;
    try {
      const raw = store.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const merged = {
        ...fallback,
        ...parsed,
        stars: { ...(parsed.stars || {}) },
        bestTimes: { ...(parsed.bestTimes || {}) },
        discoveredSymbols: { ...(parsed.discoveredSymbols || {}) },
        tutorialsSeen: { ...fallback.tutorialsSeen, ...(parsed.tutorialsSeen || {}) },
        dailyDone: { ...(parsed.dailyDone || {}) }
      };
      // Normalisation stricte des champs vies & pièces
      if (typeof merged.coins !== 'number' || !Number.isFinite(merged.coins) || merged.coins < 0) {
        merged.coins = 0;
      }
      if (typeof merged.lives !== 'number' || !Number.isFinite(merged.lives)) {
        merged.lives = MAX_LIVES;
      }
      merged.lives = Math.max(0, Math.min(MAX_LIVES, Math.floor(merged.lives)));
      if (typeof merged.unlimitedLivesUntil !== 'number' || !Number.isFinite(merged.unlimitedLivesUntil)) {
        merged.unlimitedLivesUntil = 0;
      }
      // partie interrompue (jeu fermé en pleine partie) : la vie mise en jeu reste perdue
      merged.stakedLevel = null;
      if (merged.lives >= MAX_LIVES) {
        merged.livesRegenAnchor = null;
      } else if (typeof merged.livesRegenAnchor !== 'number' || !Number.isFinite(merged.livesRegenAnchor)) {
        merged.livesRegenAnchor = Date.now();
      }
      return merged;
    } catch {
      return fallback;
    }
  }

  save() {
    const store = getStorage();
    if (!store) return;
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {}
  }

  // ==================== SYSTÈME 5 VIES (DÈS NIVEAU 5) & HORLOGE RÉELLE ====================

  levelRequiresLife(levelId) {
    return Number(levelId) >= LIVES_START_LEVEL;
  }

  syncLives(now = Date.now()) {
    let changed = false;
    if (this.data.lives >= MAX_LIVES) {
      if (this.data.lives !== MAX_LIVES) {
        this.data.lives = MAX_LIVES;
        changed = true;
      }
      if (this.data.livesRegenAnchor !== null) {
        this.data.livesRegenAnchor = null;
        changed = true;
      }
    } else {
      if (typeof this.data.livesRegenAnchor !== 'number' || !Number.isFinite(this.data.livesRegenAnchor)) {
        this.data.livesRegenAnchor = now;
        changed = true;
      } else if (now > this.data.livesRegenAnchor) {
        const elapsed = now - this.data.livesRegenAnchor;
        const gained = Math.floor(elapsed / LIFE_REGEN_MS);
        if (gained > 0) {
          this.data.lives = Math.min(MAX_LIVES, this.data.lives + gained);
          if (this.data.lives >= MAX_LIVES) {
            this.data.livesRegenAnchor = null;
          } else {
            this.data.livesRegenAnchor += gained * LIFE_REGEN_MS;
          }
          changed = true;
        }
      }
    }
    if (changed) this.save();
    return this.data.lives;
  }

  isUnlimitedLives(now = Date.now()) {
    return Number(this.data.unlimitedLivesUntil || 0) > now;
  }

  getUnlimitedRemainingMs(now = Date.now()) {
    return Math.max(0, Number(this.data.unlimitedLivesUntil || 0) - now);
  }

  getNextLifeRemainingMs(now = Date.now()) {
    this.syncLives(now);
    if (this.data.lives >= MAX_LIVES || this.isUnlimitedLives(now)) return 0;
    const anchor = this.data.livesRegenAnchor || now;
    return Math.max(0, LIFE_REGEN_MS - Math.max(0, now - anchor));
  }

  canClaimDailyGift(todayStr = getLocalTodayStr()) {
    return this.data.dailyGiftDate !== todayStr;
  }

  getLivesState(now = Date.now()) {
    this.syncLives(now);
    const unlimited = this.isUnlimitedLives(now);
    const todayStr = getLocalTodayStr(now);
    return {
      lives: this.data.lives,
      maxLives: MAX_LIVES,
      unlimited,
      unlimitedMs: unlimited ? this.getUnlimitedRemainingMs(now) : 0,
      nextLifeMs: unlimited || this.data.lives >= MAX_LIVES ? 0 : this.getNextLifeRemainingMs(now),
      coins: Math.floor(this.data.coins || 0),
      canClaimDailyGift: this.canClaimDailyGift(todayStr),
      costOneLife: COST_ONE_LIFE,
      costPass2h: COST_PASS_2H
    };
  }

  canPlayLevel(levelId, now = Date.now()) {
    if (!this.levelRequiresLife(levelId)) return true;
    this.syncLives(now);
    return this.isUnlimitedLives(now) || this.data.lives > 0;
  }

  /** Consomme 1 vie uniquement sur vraie défaite dès le niveau 5 (niveaux 1-4 toujours libres). */
  consumeLifeOnDefeat(levelId, now = Date.now()) {
    this.syncLives(now);
    if (!this.levelRequiresLife(levelId)) {
      return { lost: false, reason: 'free_level', lives: this.data.lives };
    }
    if (this.isUnlimitedLives(now)) {
      return { lost: false, reason: 'unlimited', lives: this.data.lives };
    }
    if (this.data.lives <= 0) {
      return { lost: false, reason: 'already_empty', lives: 0 };
    }
    const wasFull = this.data.lives >= MAX_LIVES;
    this.data.lives = Math.max(0, this.data.lives - 1);
    if (wasFull || !this.data.livesRegenAnchor) {
      this.data.livesRegenAnchor = now;
    }
    this.save();
    return { lost: true, lives: this.data.lives };
  }

  /**
   * Passe finale Claude 09/12 : la vie est MISE EN JEU dès la 1re carte touchée (niveau 5+, hors vies illimitées).
   * Abandonner (Recommencer, Quitter, fermer le jeu) ne contourne donc plus les 5 vies ; une victoire la rend.
   */
  stakeLifeOnStart(levelId, now = Date.now()) {
    if (this.data.stakedLevel) return true;
    if (!this.levelRequiresLife(levelId) || this.isUnlimitedLives(now)) return false;
    const res = this.consumeLifeOnDefeat(levelId, now);
    if (!res.lost) return false;
    this.data.stakedLevel = Number(levelId);
    this.save();
    return true;
  }

  hasStakedLife() {
    return Boolean(this.data.stakedLevel);
  }

  refundStakedLife(now = Date.now()) {
    if (!this.data.stakedLevel) return false;
    this.data.stakedLevel = null;
    this.grantOneLife(now);
    this.save();
    return true;
  }

  /** Défaite ou abandon : la vie mise en jeu reste perdue. */
  clearStake() {
    if (!this.data.stakedLevel) return false;
    this.data.stakedLevel = null;
    this.save();
    return true;
  }

  grantOneLife(now = Date.now()) {
    this.syncLives(now);
    if (this.data.lives >= MAX_LIVES) return false;
    this.data.lives = Math.min(MAX_LIVES, this.data.lives + 1);
    if (this.data.lives >= MAX_LIVES) {
      this.data.livesRegenAnchor = null;
    } else if (!this.data.livesRegenAnchor) {
      this.data.livesRegenAnchor = now;
    }
    this.save();
    return true;
  }

  buyOneLife(now = Date.now()) {
    this.syncLives(now);
    if (this.data.lives >= MAX_LIVES) return false;
    if ((this.data.coins || 0) < COST_ONE_LIFE) return false;
    this.data.coins -= COST_ONE_LIFE;
    this.grantOneLife(now);
    this.save();
    return true;
  }

  buyUnlimitedPass2h(now = Date.now()) {
    this.syncLives(now);
    if ((this.data.coins || 0) < COST_PASS_2H) return false;
    this.data.coins -= COST_PASS_2H;
    const base = Math.max(now, Number(this.data.unlimitedLivesUntil || 0));
    this.data.unlimitedLivesUntil = base + PASS_2H_MS;
    this.save();
    return true;
  }

  claimDailyGift30m(now = Date.now()) {
    const todayStr = getLocalTodayStr(now);
    if (this.data.dailyGiftDate === todayStr) return false;
    this.data.dailyGiftDate = todayStr;
    const base = Math.max(now, Number(this.data.unlimitedLivesUntil || 0));
    this.data.unlimitedLivesUntil = base + DAILY_GIFT_MS;
    this.save();
    return true;
  }

  // ==================== PROGRESSION & ÉCONOMIE SERRÉE ====================

  getStars(levelId) {
    return Number(this.data.stars[String(levelId)] || 0);
  }

  getTotalStars() {
    return Object.values(this.data.stars).reduce((acc, s) => acc + (Number(s) || 0), 0);
  }

  getCompletedCount() {
    return Object.keys(this.data.stars).filter((k) => Number(this.data.stars[k]) > 0).length;
  }

  recordVictory(levelId, starsEarned, timeRemaining) {
    const key = String(levelId);
    const prev = this.getStars(levelId);
    const isFirstWin = prev === 0;
    if (starsEarned > prev) {
      this.data.stars[key] = starsEarned;
    }
    const prevBest = Number(this.data.bestTimes[key] || 0);
    if (timeRemaining > prevBest) {
      this.data.bestTimes[key] = timeRemaining;
    }
    if (levelId >= this.data.highestUnlocked && levelId < TOTAL_LEVELS) {
      this.data.highestUnlocked = levelId + 1;
    }
    const coinsEarned = isFirstWin
      ? (COINS_FIRST_WIN[starsEarned] || 20)
      : COINS_REPLAY_WIN;
    this.data.coins = (this.data.coins || 0) + coinsEarned;
    this.data.completedSinceAd = (this.data.completedSinceAd || 0) + 1;
    this.save();
    return { coinsEarned, isFirstWin };
  }

  recordDiscoveredSymbol(symbolId, amount = 1) {
    if (!symbolId) return;
    this.data.discoveredSymbols[symbolId] = (this.data.discoveredSymbols[symbolId] || 0) + amount;
    this.data.totalMatches = (this.data.totalMatches || 0) + 1;
  }

  recordDailyVictory(dateStr, starsEarned, score) {
    const isFirstToday = !this.data.dailyDone[dateStr];
    const wasYesterday = (() => {
      if (!this.data.lastDailyDate) return false;
      const d1 = new Date(`${this.data.lastDailyDate}T00:00:00Z`);
      const d2 = new Date(`${dateStr}T00:00:00Z`);
      const diffDays = Math.round((d2 - d1) / 86400000);
      return diffDays === 1;
    })();
    if (this.data.lastDailyDate !== dateStr) {
      this.data.dailyStreak = wasYesterday ? (this.data.dailyStreak || 0) + 1 : 1;
      this.data.lastDailyDate = dateStr;
    }
    this.data.dailyDone[dateStr] = { stars: starsEarned, score };
    const coinsEarned = isFirstToday ? 25 : COINS_REPLAY_WIN;
    this.data.coins = (this.data.coins || 0) + coinsEarned;
    if (isFirstToday) {
      this.data.hints = (this.data.hints || 0) + 1;
    }
    this.save();
    return { coinsEarned, isFirstToday };
  }
}
