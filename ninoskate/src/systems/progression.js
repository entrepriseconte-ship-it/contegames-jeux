/**
 * Nino Skate — Cap sur le Large
 * Système de sauvegarde (`nino_skate_save_v1`), règle permanente 5 vies dès le niveau 5,
 * économie serrée, garage cosmétique 0 pay-to-win, records personnels et progression narrative.
 * Module ES pur (0 dépendance externe), fonctionne dans le navigateur et sous Node.
 */

export const SAVE_STORAGE_KEY = 'nino_skate_save_v1';

export const LIVES_CONFIG = Object.freeze({
  startLevel: 5, // Niveaux 1 à 4 libres (aucune perte de vie)
  maxLives: 5,
  regenIntervalMs: 5 * 60 * 1000, // +1 vie toutes les 5 minutes réelles
  dailyGiftUnlimitedMs: 30 * 60 * 1000, // Cadeau du jour : 30 min ∞ gratuit (1×/jour)
  pass2hUnlimitedMs: 2 * 60 * 60 * 1000, // Pass 2 h ∞
  buyOneLifeCost: 100, // +1 vie = 100 pièces
  buyPass2hCost: 350, // Pass 2 h ∞ = 350 pièces
});

export const ECONOMY_CONFIG = Object.freeze({
  coinsOnFail: 0, // Économie serrée : 0 pièce sur un raté
  baseVictoryMin: 20, // ~20-30 pièces sur une vraie victoire (règle studio 06/12)
  baseVictoryMax: 25,
  victoryCap: 30, // plafond absolu par victoire, bonus compris
  firstClearBonus: 3,
  challengeFirstBonus: 1,
  dailyChallengeCoins: 30,
  dailyChallengeRepeatCoins: 20,
});

/**
 * Catalogue du Garage « SKATE » — 100 % cosmétique (0 pay-to-win).
 */
export const COSMETICS_CATALOG = Object.freeze({
  boards: [
    { id: 'board_wave', nameKey: 'cosmetic.board_wave', price: 0, defaultUnlocked: true, primary: '#1E88E5', accent: '#64D2FF', pattern: 'wave', payToWin: false },
    { id: 'board_sunset', nameKey: 'cosmetic.board_sunset', price: 140, defaultUnlocked: false, primary: '#FF6B4A', accent: '#FFD166', pattern: 'stripes', payToWin: false },
    { id: 'board_forest', nameKey: 'cosmetic.board_forest', price: 220, defaultUnlocked: false, primary: '#2E8B57', accent: '#A8E6A1', pattern: 'leaves', payToWin: false },
    { id: 'board_alpine', nameKey: 'cosmetic.board_alpine', price: 320, defaultUnlocked: false, primary: '#3B6BA5', accent: '#E8F4FF', pattern: 'peaks', payToWin: false },
    { id: 'board_harbor', nameKey: 'cosmetic.board_harbor', price: 420, defaultUnlocked: false, primary: '#1D3557', accent: '#F4A261', pattern: 'anchor', payToWin: false },
    { id: 'board_festival', nameKey: 'cosmetic.board_festival', price: 560, defaultUnlocked: false, primary: '#FF3D7F', accent: '#FFD60A', pattern: 'starburst', payToWin: false },
  ],
  outfits: [
    { id: 'outfit_street', nameKey: 'cosmetic.outfit_street', price: 0, defaultUnlocked: true, shirt: '#2E93D1', shorts: '#334155', sneakers: '#FF8A3D', payToWin: false },
    { id: 'outfit_market', nameKey: 'cosmetic.outfit_market', price: 160, defaultUnlocked: false, shirt: '#E76F51', shorts: '#264653', sneakers: '#F4A261', payToWin: false },
    { id: 'outfit_ranger', nameKey: 'cosmetic.outfit_ranger', price: 250, defaultUnlocked: false, shirt: '#3A9D5D', shorts: '#6B4F3A', sneakers: '#E9C46A', payToWin: false },
    { id: 'outfit_sailor', nameKey: 'cosmetic.outfit_sailor', price: 360, defaultUnlocked: false, shirt: '#F8FAFC', shorts: '#1D4ED8', sneakers: '#EF4444', payToWin: false },
    { id: 'outfit_festival', nameKey: 'cosmetic.outfit_festival', price: 480, defaultUnlocked: false, shirt: '#7C3AED', shorts: '#1E1B4B', sneakers: '#FACC15', payToWin: false },
  ],
  helmets: [
    { id: 'helmet_green', nameKey: 'cosmetic.helmet_green', price: 0, defaultUnlocked: true, shell: '#2BB673', stripe: '#E8FFF2', payToWin: false },
    { id: 'helmet_coral', nameKey: 'cosmetic.helmet_coral', price: 130, defaultUnlocked: false, shell: '#FF6B57', stripe: '#FFF1E6', payToWin: false },
    { id: 'helmet_cobalt', nameKey: 'cosmetic.helmet_cobalt', price: 210, defaultUnlocked: false, shell: '#2563EB', stripe: '#93C5FD', payToWin: false },
    { id: 'helmet_gold', nameKey: 'cosmetic.helmet_gold', price: 340, defaultUnlocked: false, shell: '#F59E0B', stripe: '#FEF3C7', payToWin: false },
    { id: 'helmet_star', nameKey: 'cosmetic.helmet_star', price: 460, defaultUnlocked: false, shell: '#EC4899', stripe: '#FDE047', payToWin: false },
  ],
  backpacks: [
    { id: 'pack_classic', nameKey: 'cosmetic.pack_classic', price: 0, defaultUnlocked: true, body: '#2563EB', trim: '#FBBF24', payToWin: false },
    { id: 'pack_canvas', nameKey: 'cosmetic.pack_canvas', price: 150, defaultUnlocked: false, body: '#D97706', trim: '#FEF3C7', payToWin: false },
    { id: 'pack_leaf', nameKey: 'cosmetic.pack_leaf', price: 240, defaultUnlocked: false, body: '#15803D', trim: '#BBF7D0', payToWin: false },
    { id: 'pack_anchor', nameKey: 'cosmetic.pack_anchor', price: 350, defaultUnlocked: false, body: '#0F172A', trim: '#38BDF8', payToWin: false },
    { id: 'pack_boombox', nameKey: 'cosmetic.pack_boombox', price: 490, defaultUnlocked: false, body: '#9333EA', trim: '#F472B6', payToWin: false },
  ],
  trails: [
    { id: 'trail_spark', nameKey: 'cosmetic.trail_spark', price: 0, defaultUnlocked: true, colorA: '#FFF3B0', colorB: '#FF9F1C', style: 'spark', payToWin: false },
    { id: 'trail_wave', nameKey: 'cosmetic.trail_wave', price: 180, defaultUnlocked: false, colorA: '#38BDF8', colorB: '#E0F2FE', style: 'bubble', payToWin: false },
    { id: 'trail_leaves', nameKey: 'cosmetic.trail_leaves', price: 260, defaultUnlocked: false, colorA: '#4ADE80', colorB: '#FDE047', style: 'leaf', payToWin: false },
    { id: 'trail_gold', nameKey: 'cosmetic.trail_gold', price: 380, defaultUnlocked: false, colorA: '#FACC15', colorB: '#FB923C', style: 'ribbon', payToWin: false },
    { id: 'trail_confetti', nameKey: 'cosmetic.trail_confetti', price: 520, defaultUnlocked: false, colorA: '#FF3D7F', colorB: '#22D3EE', style: 'confetti', payToWin: false },
  ],
});

const CATEGORY_KEYS = ['boards', 'outfits', 'helmets', 'backpacks', 'trails'];

function getTodayDateStr(nowMs = Date.now()) {
  const d = new Date(nowMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

function resolveDefaultStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const testKey = '__nino_probe__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return window.localStorage;
    }
  } catch {
    // Fallback silencieux (mode privé / Node)
  }
  return createMemoryStorage();
}

export function createDefaultSave(nowMs = Date.now()) {
  return {
    version: 1,
    createdAt: nowMs,
    updatedAt: nowMs,
    highestUnlockedLevel: 1,
    coins: 0,
    totalBadges: 0,
    lives: {
      current: LIVES_CONFIG.maxLives,
      max: LIVES_CONFIG.maxLives,
      lastRegenAt: nowMs,
      unlimitedUntil: 0,
      lastDailyGiftDate: null,
    },
    equipped: {
      boards: 'board_wave',
      outfits: 'outfit_street',
      helmets: 'helmet_green',
      backpacks: 'pack_classic',
      trails: 'trail_spark',
    },
    unlockedCosmetics: {
      boards: ['board_wave'],
      outfits: ['outfit_street'],
      helmets: ['helmet_green'],
      backpacks: ['pack_classic'],
      trails: ['trail_spark'],
    },
    levels: {}, // { [levelId]: { cleared, bestScore, bestTimeSec, bestBadges, badgeMask, stars, completedChallenges, attempts } }
    dailyRecords: {}, // { [YYYY-MM-DD]: { completed, bestScore, bestTimeSec, badges } }
    narrative: {
      seenIntros: [],
      seenOutros: [],
    },
    showTutorialAgain: false,
    settings: {
      locale: null,
      musicVolume: 0.72,
      sfxVolume: 0.85,
      haptics: true,
    },
  };
}

export class ProgressionManager {
  constructor(storage = null, nowProvider = () => Date.now()) {
    this._storage = storage || resolveDefaultStorage();
    this._now = nowProvider;
    this._listeners = new Set();
    this.state = this._load();
    this.syncLives();
  }

  _load() {
    const fallback = createDefaultSave(this._now());
    try {
      const raw = this._storage.getItem(SAVE_STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;
      return {
        ...fallback,
        ...parsed,
        lives: { ...fallback.lives, ...(parsed.lives || {}) },
        equipped: { ...fallback.equipped, ...(parsed.equipped || {}) },
        unlockedCosmetics: {
          boards: Array.from(new Set(['board_wave', ...(parsed.unlockedCosmetics?.boards || [])])),
          outfits: Array.from(new Set(['outfit_street', ...(parsed.unlockedCosmetics?.outfits || [])])),
          helmets: Array.from(new Set(['helmet_green', ...(parsed.unlockedCosmetics?.helmets || [])])),
          backpacks: Array.from(new Set(['pack_classic', ...(parsed.unlockedCosmetics?.backpacks || [])])),
          trails: Array.from(new Set(['trail_spark', ...(parsed.unlockedCosmetics?.trails || [])])),
        },
        levels: parsed.levels && typeof parsed.levels === 'object' ? parsed.levels : {},
        dailyRecords: parsed.dailyRecords && typeof parsed.dailyRecords === 'object' ? parsed.dailyRecords : {},
        narrative: {
          seenIntros: Array.isArray(parsed.narrative?.seenIntros) ? parsed.narrative.seenIntros : [],
          seenOutros: Array.isArray(parsed.narrative?.seenOutros) ? parsed.narrative.seenOutros : [],
        },
        settings: { ...fallback.settings, ...(parsed.settings || {}) },
      };
    } catch {
      return fallback;
    }
  }

  save() {
    this.state.updatedAt = this._now();
    try {
      this._storage.setItem(SAVE_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore quota errors gracefully
    }
    for (const cb of this._listeners) {
      try {
        cb(this.state);
      } catch {
        // Ignore listener errors
      }
    }
  }

  subscribe(listener) {
    this._listeners.add(listener);
    return () => this._listeners.delete(listener);
  }

  resetProgress() {
    const keepSettings = { ...this.state.settings };
    this.state = createDefaultSave(this._now());
    this.state.settings = keepSettings;
    this.save();
    return this.state;
  }

  // --- RÈGLE PERMANENTE 5 VIES DÈS LE NIVEAU 5 ---

  isLifeRequired(levelId) {
    if (typeof levelId === 'string' && levelId.startsWith('daily_')) return false;
    return Number(levelId) >= LIVES_CONFIG.startLevel;
  }

  isUnlimitedLivesActive(nowMs = this._now()) {
    return (this.state.lives.unlimitedUntil || 0) > nowMs;
  }

  getUnlimitedRemainingMs(nowMs = this._now()) {
    return Math.max(0, (this.state.lives.unlimitedUntil || 0) - nowMs);
  }

  /**
   * Synchronise les vies avec l'horloge réelle (fonctionne même quand le jeu était fermé).
   */
  syncLives(nowMs = this._now()) {
    const lives = this.state.lives;
    if (lives.current >= LIVES_CONFIG.maxLives) {
      lives.current = LIVES_CONFIG.maxLives;
      lives.lastRegenAt = nowMs;
      return this.getLivesSnapshot(nowMs);
    }

    const elapsed = Math.max(0, nowMs - (lives.lastRegenAt || nowMs));
    const gained = Math.floor(elapsed / LIVES_CONFIG.regenIntervalMs);
    if (gained > 0) {
      lives.current = Math.min(LIVES_CONFIG.maxLives, lives.current + gained);
      if (lives.current >= LIVES_CONFIG.maxLives) {
        lives.lastRegenAt = nowMs;
      } else {
        lives.lastRegenAt = (lives.lastRegenAt || nowMs) + gained * LIVES_CONFIG.regenIntervalMs;
      }
      this.save();
    }
    return this.getLivesSnapshot(nowMs);
  }

  getLivesSnapshot(nowMs = this._now()) {
    const lives = this.state.lives;
    const unlimited = this.isUnlimitedLivesActive(nowMs);
    const unlimitedRemainingMs = this.getUnlimitedRemainingMs(nowMs);
    let nextLifeInMs = 0;
    if (!unlimited && lives.current < LIVES_CONFIG.maxLives) {
      const elapsed = Math.max(0, nowMs - (lives.lastRegenAt || nowMs));
      nextLifeInMs = Math.max(0, LIVES_CONFIG.regenIntervalMs - elapsed);
    }
    const today = getTodayDateStr(nowMs);
    const canClaimDailyGift = lives.lastDailyGiftDate !== today;

    return {
      current: lives.current,
      max: LIVES_CONFIG.maxLives,
      unlimited,
      unlimitedRemainingMs,
      nextLifeInMs,
      canClaimDailyGift,
      buyOneLifeCost: LIVES_CONFIG.buyOneLifeCost,
      buyPass2hCost: LIVES_CONFIG.buyPass2hCost,
    };
  }

  canStartLevel(levelId, nowMs = this._now()) {
    this.syncLives(nowMs);
    if (!this.isLifeRequired(levelId)) return true;
    if (this.isUnlimitedLivesActive(nowMs)) return true;
    return this.state.lives.current > 0;
  }

  /**
   * Retire 1 vie sur un raté UNIQUEMENT à partir du niveau 5 (si vies illimitées inactives).
   */
  consumeLifeOnFail(levelId, nowMs = this._now()) {
    this.syncLives(nowMs);
    if (!this.isLifeRequired(levelId) || this.isUnlimitedLivesActive(nowMs)) {
      return { consumed: false, snapshot: this.getLivesSnapshot(nowMs) };
    }
    const wasFull = this.state.lives.current >= LIVES_CONFIG.maxLives;
    if (this.state.lives.current > 0) {
      this.state.lives.current -= 1;
      if (wasFull) {
        this.state.lives.lastRegenAt = nowMs;
      }
      this.save();
      return { consumed: true, snapshot: this.getLivesSnapshot(nowMs) };
    }
    return { consumed: false, snapshot: this.getLivesSnapshot(nowMs) };
  }

  claimDailyUnlimitedGift(nowMs = this._now()) {
    this.syncLives(nowMs);
    const today = getTodayDateStr(nowMs);
    if (this.state.lives.lastDailyGiftDate === today) {
      return { ok: false, reason: 'already_claimed', snapshot: this.getLivesSnapshot(nowMs) };
    }
    const base = Math.max(nowMs, this.state.lives.unlimitedUntil || 0);
    this.state.lives.unlimitedUntil = base + LIVES_CONFIG.dailyGiftUnlimitedMs;
    this.state.lives.lastDailyGiftDate = today;
    this.save();
    return { ok: true, durationMs: LIVES_CONFIG.dailyGiftUnlimitedMs, snapshot: this.getLivesSnapshot(nowMs) };
  }

  buyOneLife(nowMs = this._now()) {
    this.syncLives(nowMs);
    if (this.state.lives.current >= LIVES_CONFIG.maxLives) {
      return { ok: false, reason: 'lives_full', snapshot: this.getLivesSnapshot(nowMs) };
    }
    if (this.state.coins < LIVES_CONFIG.buyOneLifeCost) {
      return { ok: false, reason: 'not_enough_coins', snapshot: this.getLivesSnapshot(nowMs) };
    }
    this.state.coins -= LIVES_CONFIG.buyOneLifeCost;
    this.state.lives.current = Math.min(LIVES_CONFIG.maxLives, this.state.lives.current + 1);
    if (this.state.lives.current >= LIVES_CONFIG.maxLives) {
      this.state.lives.lastRegenAt = nowMs;
    }
    this.save();
    return { ok: true, coinsLeft: this.state.coins, snapshot: this.getLivesSnapshot(nowMs) };
  }

  buyUnlimitedPass2h(nowMs = this._now()) {
    this.syncLives(nowMs);
    if (this.state.coins < LIVES_CONFIG.buyPass2hCost) {
      return { ok: false, reason: 'not_enough_coins', snapshot: this.getLivesSnapshot(nowMs) };
    }
    this.state.coins -= LIVES_CONFIG.buyPass2hCost;
    const base = Math.max(nowMs, this.state.lives.unlimitedUntil || 0);
    this.state.lives.unlimitedUntil = base + LIVES_CONFIG.pass2hUnlimitedMs;
    this.save();
    return { ok: true, coinsLeft: this.state.coins, durationMs: LIVES_CONFIG.pass2hUnlimitedMs, snapshot: this.getLivesSnapshot(nowMs) };
  }

  grantAdLife(nowMs = this._now()) {
    this.syncLives(nowMs);
    this.state.lives.current = Math.min(LIVES_CONFIG.maxLives, this.state.lives.current + 1);
    if (this.state.lives.current >= LIVES_CONFIG.maxLives) {
      this.state.lives.lastRegenAt = nowMs;
    }
    this.save();
    return { ok: true, snapshot: this.getLivesSnapshot(nowMs) };
  }

  // --- RÉSULTATS DE NIVEAU & ÉCONOMIE SERRÉE ---

  /**
   * Calcule et enregistre la fin d'une course.
   * - Échec : 0 pièce gagnée, 1 vie retirée si niveau >= 5.
   * - Victoire : 20–35 pièces de base + petits bonus 1re fois (économie serrée).
   */
  recordRunResult({
    levelId,
    worldId = 1,
    victory = false,
    score = 0,
    timeSec = 0,
    badgeMask = [false, false, false],
    completedChallengeIds = [],
    isDaily = false,
    dailyDate = null,
    nowMs = this._now(),
  }) {
    if (isDaily) {
      const dateKey = dailyDate || getTodayDateStr(nowMs);
      const prev = this.state.dailyRecords[dateKey] || {
        completed: false,
        bestScore: 0,
        bestTimeSec: Infinity,
        badges: 0,
      };
      if (!victory) {
        return {
          victory: false,
          coinsEarned: ECONOMY_CONFIG.coinsOnFail,
          newRecord: false,
          lifeConsumed: false,
        };
      }
      const badgeCount = badgeMask.filter(Boolean).length;
      const firstTime = !prev.completed;
      const coinsEarned = firstTime ? ECONOMY_CONFIG.dailyChallengeCoins : ECONOMY_CONFIG.dailyChallengeRepeatCoins;
      const newRecord = score > prev.bestScore;
      this.state.dailyRecords[dateKey] = {
        completed: true,
        bestScore: Math.max(prev.bestScore, Math.round(score)),
        bestTimeSec: Math.min(prev.bestTimeSec, Number(timeSec.toFixed(2))),
        badges: Math.max(prev.badges, badgeCount),
      };
      this.state.coins += coinsEarned;
      this.save();
      return {
        victory: true,
        coinsEarned,
        newRecord,
        lifeConsumed: false,
        stars: Math.max(1, badgeCount),
      };
    }

    const key = String(levelId);
    const prev = this.state.levels[key] || {
      cleared: false,
      bestScore: 0,
      bestTimeSec: Infinity,
      bestBadges: 0,
      badgeMask: [false, false, false],
      stars: 0,
      completedChallenges: [],
      attempts: 0,
    };
    prev.attempts += 1;

    if (!victory) {
      this.state.levels[key] = prev;
      const lifeRes = this.consumeLifeOnFail(levelId, nowMs);
      this.save();
      return {
        victory: false,
        coinsEarned: ECONOMY_CONFIG.coinsOnFail,
        newRecord: false,
        lifeConsumed: lifeRes.consumed,
        livesSnapshot: lifeRes.snapshot,
      };
    }

    // Victoire réelle : 20–25 pièces selon le monde + petits bonus 1re fois, plafonné à 30 (économie serrée)
    const baseCoins = Math.min(
      ECONOMY_CONFIG.baseVictoryMax,
      ECONOMY_CONFIG.baseVictoryMin + Math.floor((Math.max(1, worldId) - 1) * 0.6)
    );
    const firstClearBonus = prev.cleared ? 0 : ECONOMY_CONFIG.firstClearBonus;
    const prevChallenges = new Set(prev.completedChallenges || []);
    let newChallengeCount = 0;
    for (const cid of completedChallengeIds) {
      if (!prevChallenges.has(cid)) {
        prevChallenges.add(cid);
        newChallengeCount += 1;
      }
    }
    const challengeBonus = newChallengeCount * ECONOMY_CONFIG.challengeFirstBonus;
    const coinsEarned = Math.min(ECONOMY_CONFIG.victoryCap, baseCoins + firstClearBonus + challengeBonus);

    const mergedMask = [0, 1, 2].map((i) => Boolean(prev.badgeMask?.[i] || badgeMask?.[i]));
    const totalMaskCount = mergedMask.filter(Boolean).length;
    const runBadges = badgeMask.filter(Boolean).length;
    const stars = Math.min(3, Math.max(1, runBadges >= 3 ? 3 : runBadges >= 1 ? 2 : 1));
    const newRecord = !prev.cleared || score > prev.bestScore;

    this.state.levels[key] = {
      cleared: true,
      bestScore: Math.max(prev.bestScore, Math.round(score)),
      bestTimeSec: Number(Math.min(prev.bestTimeSec, timeSec > 0 ? timeSec : prev.bestTimeSec).toFixed(2)),
      bestBadges: Math.max(prev.bestBadges, totalMaskCount),
      badgeMask: mergedMask,
      stars: Math.max(prev.stars, stars),
      completedChallenges: Array.from(prevChallenges),
      attempts: prev.attempts,
    };

    if (Number(levelId) >= this.state.highestUnlockedLevel && Number(levelId) < 100) {
      this.state.highestUnlockedLevel = Number(levelId) + 1;
    }

    this.state.coins += coinsEarned;
    this.state.totalBadges = Object.values(this.state.levels).reduce((acc, r) => acc + (r.bestBadges || 0), 0);
    this.save();

    return {
      victory: true,
      coinsEarned,
      baseCoins,
      firstClearBonus,
      challengeBonus,
      newRecord,
      stars,
      lifeConsumed: false,
      record: this.state.levels[key],
      livesSnapshot: this.getLivesSnapshot(nowMs),
    };
  }

  /**
   * Bonus pub récompensée facultative (×2 sur les pièces de la dernière victoire).
   */
  grantDoubleRewardCoins(amount) {
    const bonus = Math.max(0, Math.floor(Number(amount) || 0));
    if (bonus <= 0) return 0;
    this.state.coins += bonus;
    this.save();
    return bonus;
  }

  getLevelRecord(levelId) {
    return this.state.levels[String(levelId)] || null;
  }

  isLevelUnlocked(levelId) {
    return Number(levelId) <= this.state.highestUnlockedLevel;
  }

  // --- GARAGE « SKATE » COSMÉTIQUE (0 PAY-TO-WIN) ---

  getCosmeticItem(category, itemId) {
    const list = COSMETICS_CATALOG[category];
    if (!list) return null;
    return list.find((it) => it.id === itemId) || null;
  }

  isCosmeticUnlocked(category, itemId) {
    return Boolean(this.state.unlockedCosmetics[category]?.includes(itemId));
  }

  buyCosmetic(category, itemId) {
    if (!CATEGORY_KEYS.includes(category)) return { ok: false, reason: 'invalid_category' };
    const item = this.getCosmeticItem(category, itemId);
    if (!item) return { ok: false, reason: 'not_found' };
    if (this.isCosmeticUnlocked(category, itemId)) return { ok: false, reason: 'already_owned' };
    if (this.state.coins < item.price) return { ok: false, reason: 'not_enough_coins' };

    this.state.coins -= item.price;
    this.state.unlockedCosmetics[category].push(itemId);
    this.state.equipped[category] = itemId;
    this.save();
    return { ok: true, item, coinsLeft: this.state.coins };
  }

  equipCosmetic(category, itemId) {
    if (!CATEGORY_KEYS.includes(category)) return { ok: false, reason: 'invalid_category' };
    if (!this.isCosmeticUnlocked(category, itemId)) return { ok: false, reason: 'locked' };
    this.state.equipped[category] = itemId;
    this.save();
    return { ok: true, equipped: { ...this.state.equipped } };
  }

  getEquippedCosmetics() {
    const out = {};
    for (const cat of CATEGORY_KEYS) {
      out[cat] = this.getCosmeticItem(cat, this.state.equipped[cat]) || COSMETICS_CATALOG[cat][0];
    }
    return out;
  }

  // --- CHAPITRES NARRATIFS & TUTORIEL ---

  hasSeenChapterIntro(worldId) {
    return this.state.narrative.seenIntros.includes(Number(worldId));
  }

  markChapterIntroSeen(worldId) {
    const id = Number(worldId);
    if (!this.state.narrative.seenIntros.includes(id)) {
      this.state.narrative.seenIntros.push(id);
      this.save();
    }
  }

  hasSeenChapterOutro(worldId) {
    return this.state.narrative.seenOutros.includes(Number(worldId));
  }

  markChapterOutroSeen(worldId) {
    const id = Number(worldId);
    if (!this.state.narrative.seenOutros.includes(id)) {
      this.state.narrative.seenOutros.push(id);
      this.save();
    }
  }

  setShowTutorialAgain(enabled) {
    this.state.showTutorialAgain = Boolean(enabled);
    this.save();
  }

  updateSettings(partial) {
    this.state.settings = { ...this.state.settings, ...partial };
    this.save();
    return this.state.settings;
  }
}

export const progression = new ProgressionManager();
