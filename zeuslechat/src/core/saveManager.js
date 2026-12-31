// Zeus le Chat — Le Dragon des Royaumes : Sauvegarde locale, 5 Vies (niv. 5+) & Économie Serrée
const STORAGE_KEY = 'cgs_zeus_le_chat_v1';

export const MAX_LIVES = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000; // +1 vie gratuite / 5 min (horloge réelle Date.now())
export const LIVES_ENFORCED_FROM_LEVEL = 5; // Niveaux 1-4 libres ; dès le niveau 5 : 5 vies hermétiques !
export const LIFE_COST_ONE = 100;           // +1 vie = 100 pièces
export const LIFE_COST_PASS_2H = 350;       // 2 h vies illimitées ∞ = 350 pièces
export const PASS_2H_MS = 2 * 60 * 60 * 1000;
export const DAILY_FREE_UNLIMITED_MS = 30 * 60 * 1000; // Cadeau du jour : 30 min ∞ (1×/jour)

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function createDefaultState() {
  return {
    version: 1,
    ageGroup: null,        // 'under13' | 'over13'
    gdprConsent: null,     // 'personalized' | 'non_personalized'
    lang: null,
    musicVol: 0.72,
    sfxVol: 0.85,
    highestUnlockedLevel: 1,
    lastPlayedLevel: 1,
    levelResults: {},      // { [id]: { stars: 1..3, bestScore: number } }
    rescuedCreatures: [],  // array of creature IDs
    unlockedRelics: [],    // array of relic IDs
    coins: 0,
    levelsCompletedSinceAd: 0,
    totalLevelsFinished: 0,
    lives: MAX_LIVES,
    lifeRegenAt: null,
    unlimitedLivesUntil: 0,
    dailyUnlimitedGiftDate: null,
    pendingLevelPenalty: null,
    stats: {
      starsCollected: 0,
      gemsCollected: 0,
      ringsCleared: 0,
      fairiesRescued: 0,
      bossesDefeated: 0,
      victories: 0,
      defeats: 0,
    },
  };
}

class SaveManager {
  constructor() {
    this.state = this.load();
    this.syncLives();
    // Fermeture / rechargement en plein vol (niv. 5+) = abandon = -1 vie (anti-triche)
    if (this.state.pendingLevelPenalty != null) {
      const id = Number(this.state.pendingLevelPenalty);
      this.state.pendingLevelPenalty = null;
      this.consumeLife({ id });
      this.save();
    }
  }

  load() {
    const def = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      return {
        ...def,
        ...p,
        lives: typeof p.lives === 'number' ? Math.max(0, Math.min(MAX_LIVES, Math.floor(p.lives))) : MAX_LIVES,
        lifeRegenAt: typeof p.lifeRegenAt === 'number' ? p.lifeRegenAt : null,
        unlimitedLivesUntil: typeof p.unlimitedLivesUntil === 'number' ? p.unlimitedLivesUntil : 0,
        dailyUnlimitedGiftDate: typeof p.dailyUnlimitedGiftDate === 'string' ? p.dailyUnlimitedGiftDate : null,
        levelResults: p.levelResults || {},
        rescuedCreatures: Array.isArray(p.rescuedCreatures) ? p.rescuedCreatures : [],
        unlockedRelics: Array.isArray(p.unlockedRelics) ? p.unlockedRelics : [],
        stats: { ...def.stats, ...(p.stats || {}) },
      };
    } catch {
      return def;
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore restricted frame storage errors
    }
  }

  isLivesEnforcedForLevel(level) {
    const id = typeof level === 'number' ? level : Number(level?.id || 1);
    return id >= LIVES_ENFORCED_FROM_LEVEL;
  }

  hasUnlimitedLives(now = Date.now()) {
    return (this.state.unlimitedLivesUntil || 0) > now;
  }

  getUnlimitedRemainingMs(now = Date.now()) {
    return Math.max(0, (this.state.unlimitedLivesUntil || 0) - now);
  }

  syncLives(now = Date.now()) {
    let changed = false;
    if (this.state.lives >= MAX_LIVES) {
      if (this.state.lifeRegenAt !== null) {
        this.state.lifeRegenAt = null;
        changed = true;
      }
      return changed;
    }
    if (!this.state.lifeRegenAt) {
      this.state.lifeRegenAt = now;
      changed = true;
    }
    const elapsed = Math.max(0, now - this.state.lifeRegenAt);
    const gained = Math.floor(elapsed / LIFE_REGEN_MS);
    if (gained > 0) {
      this.state.lives = Math.min(MAX_LIVES, this.state.lives + gained);
      if (this.state.lives >= MAX_LIVES) {
        this.state.lifeRegenAt = null;
      } else {
        this.state.lifeRegenAt += gained * LIFE_REGEN_MS;
      }
      changed = true;
    }
    if (changed) this.save();
    return changed;
  }

  getMsUntilNextLife(now = Date.now()) {
    this.syncLives(now);
    if (this.state.lives >= MAX_LIVES || !this.state.lifeRegenAt) return 0;
    return Math.max(0, LIFE_REGEN_MS - (now - this.state.lifeRegenAt));
  }

  canStartLevel(level) {
    this.syncLives();
    if (!this.isLivesEnforcedForLevel(level)) return true;
    if (this.hasUnlimitedLives()) return true;
    return this.state.lives > 0;
  }

  markPendingLevel(level) {
    if (!this.isLivesEnforcedForLevel(level)) return;
    this.state.pendingLevelPenalty = Number(level.id);
    this.save();
  }

  clearPendingLevel() {
    if (this.state.pendingLevelPenalty == null) return;
    this.state.pendingLevelPenalty = null;
    this.save();
  }

  consumeLife(level, now = Date.now()) {
    this.syncLives(now);
    if (!this.isLivesEnforcedForLevel(level)) return false;
    if (this.hasUnlimitedLives(now)) return false;
    if (this.state.lives <= 0) return false;
    const wasFull = this.state.lives >= MAX_LIVES;
    this.state.lives = Math.max(0, this.state.lives - 1);
    if (wasFull || !this.state.lifeRegenAt) {
      this.state.lifeRegenAt = now;
    }
    this.save();
    return true;
  }

  addLives(count = 1) {
    this.syncLives();
    this.state.lives = Math.min(MAX_LIVES, this.state.lives + count);
    if (this.state.lives >= MAX_LIVES) this.state.lifeRegenAt = null;
    this.save();
  }

  canClaimDailyUnlimited() {
    return this.state.dailyUnlimitedGiftDate !== todayIso();
  }

  claimDailyUnlimited(now = Date.now()) {
    if (!this.canClaimDailyUnlimited()) return false;
    this.state.dailyUnlimitedGiftDate = todayIso();
    this.state.unlimitedLivesUntil = Math.max(now, this.state.unlimitedLivesUntil || 0) + DAILY_FREE_UNLIMITED_MS;
    this.save();
    return true;
  }

  buyOneLife() {
    this.syncLives();
    if (this.state.lives >= MAX_LIVES || this.state.coins < LIFE_COST_ONE) return false;
    this.state.coins -= LIFE_COST_ONE;
    this.addLives(1);
    return true;
  }

  buyPass2h(now = Date.now()) {
    if (this.state.coins < LIFE_COST_PASS_2H) return false;
    this.state.coins -= LIFE_COST_PASS_2H;
    this.state.unlimitedLivesUntil = Math.max(now, this.state.unlimitedLivesUntil || 0) + PASS_2H_MS;
    this.save();
    return true;
  }

  recordVictory(level, { stars = 3, score = 0, rescuedIds = [], relicId = null, starsCollected = 0, gemsCollected = 0, ringsCleared = 0 }) {
    this.clearPendingLevel();
    const prev = this.state.levelResults[level.id];
    const isFirstClear = !prev;
    this.state.levelResults[level.id] = {
      stars: Math.max(prev?.stars || 0, stars),
      bestScore: Math.max(prev?.bestScore || 0, score),
    };
    if (level.id >= this.state.highestUnlockedLevel && level.id < 100) {
      this.state.highestUnlockedLevel = level.id + 1;
    }
    this.state.lastPlayedLevel = Math.min(100, level.id + 1);

    // Économie serrée : 20-30 pièces sur victoire (rejouer un niveau déjà gagné donne 10 pièces)
    const earnedCoins = isFirstClear ? level.rewardCoins : Math.max(10, Math.floor(level.rewardCoins * 0.45));
    this.state.coins += earnedCoins;
    this.state.totalLevelsFinished += 1;
    this.state.levelsCompletedSinceAd += 1;

    for (const cid of rescuedIds) {
      if (cid && !this.state.rescuedCreatures.includes(cid)) {
        this.state.rescuedCreatures.push(cid);
      }
    }
    if (relicId && !this.state.unlockedRelics.includes(relicId)) {
      this.state.unlockedRelics.push(relicId);
    }

    this.state.stats.victories += 1;
    this.state.stats.starsCollected += starsCollected;
    this.state.stats.gemsCollected += gemsCollected;
    this.state.stats.ringsCleared += ringsCleared;
    this.state.stats.fairiesRescued += rescuedIds.length;
    if (level.isBoss) this.state.stats.bossesDefeated += 1;
    this.save();
    return { earnedCoins, isFirstClear };
  }

  recordDefeat(level) {
    this.clearPendingLevel();
    this.state.stats.defeats += 1;
    this.state.totalLevelsFinished += 1;
    this.state.levelsCompletedSinceAd += 1;
    const lostLife = this.consumeLife(level);
    this.save();
    return { earnedCoins: 0, lostLife }; // Toujours 0 pièce sur échec !
  }

  getTotalStars() {
    return Object.values(this.state.levelResults).reduce((acc, r) => acc + (r?.stars || 0), 0);
  }

  getCompletedCount() {
    return Object.keys(this.state.levelResults).length;
  }

  resetProgress() {
    const { ageGroup, gdprConsent, lang, musicVol, sfxVol } = this.state;
    this.state = {
      ...createDefaultState(),
      ageGroup,
      gdprConsent,
      lang,
      musicVol,
      sfxVol,
    };
    this.save();
  }
}

export const saveManager = new SaveManager();
