// Gestionnaire de sauvegarde locale, 5 vies (niv. 5+) & économie serrée — L'Ombre du Butin (CONTE GAMES STUDIO)

const STORAGE_KEY = 'ombre_du_butin_save_v1';

export const MAX_LIVES = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000;          // +1 vie gratuite toutes les 5 minutes (horloge réelle)
export const LIFE_COIN_COST = 100;                    // 100 pièces = +1 vie immédiate
export const UNLIMITED_2H_COST = 350;                 // 350 pièces = pass 2 h vies illimitées ∞
export const UNLIMITED_2H_MS = 2 * 60 * 60 * 1000;    // 2 heures
export const DAILY_GIFT_30M_MS = 30 * 60 * 1000;      // Cadeau du jour : 30 min vies illimitées ∞ (1×/jour)
export const LIVES_MIN_LEVEL = 5;                     // Niveaux 1–4 libres ; vies actives dès le niveau 5

function todayKeyLocal(now = Date.now()) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createDefaultData() {
  return {
    version: 1,
    lang: null,
    ageGroup: null,       // 'under13' | '13_15' | '16_plus'
    adConsent: null,      // 'personalized' | 'non_personalized'
    muted: false,
    musicVolume: 0.72,
    sfxVolume: 0.85,
    reducedEffects: false,
    highestUnlocked: 1,
    completedSinceAd: 0,
    coins: 0,             // Économie serrée : 0 défaite, 20-30 1re victoire, 5 replay
    lives: MAX_LIVES,     // 5 vies dès le niveau 5 (niveaux 1-4 libres)
    nextLifeAt: 0,        // Timestamp ms horloge réelle Date.now()
    unlimitedUntil: 0,    // Timestamp ms fin vies illimitées ∞
    dailyGiftDate: '',    // 'YYYY-MM-DD' du dernier cadeau 30 min ∞
    stars: {},            // { "1": 3, "2": 2 }
    bestTimes: {},        // { "1": 24.5 }
    bonusLoots: {},       // { "1": 2 } (0..3 butins secondaires ramenés sur ce niveau)
    relicsUnlocked: [],   // liste d'ids 'relic_01_...'
    trophies: [],         // trophées accomplis
    dailyDoneDates: [],   // ['2026-12-01']
    totalLootStolen: 0,
    seenTutorials: []     // ['manor', 'crouch', 'hide', 'lure', 'bag_weight', 'return_alert', 'laser', 'lever']
  };
}

export class SaveManager {
  constructor() {
    this.data = createDefaultData();
    this.load();
  }

  load() {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.data = { ...createDefaultData(), ...parsed };
      }
    } catch {
      this.data = createDefaultData();
    }
  }

  save() {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Stockage indisponible
    }
  }

  getStars(levelId) {
    return Number(this.data.stars[String(levelId)] || 0);
  }

  getTotalStars() {
    let sum = 0;
    for (const v of Object.values(this.data.stars)) sum += Number(v) || 0;
    return sum;
  }

  getBonusLootCount(levelId) {
    return Number(this.data.bonusLoots[String(levelId)] || 0);
  }

  getTotalBonusLoot() {
    let sum = 0;
    for (const v of Object.values(this.data.bonusLoots)) sum += Number(v) || 0;
    return sum;
  }

  hasSeenTutorial(id) {
    return Array.isArray(this.data.seenTutorials) && this.data.seenTutorials.includes(id);
  }

  markTutorialSeen(id) {
    if (!Array.isArray(this.data.seenTutorials)) this.data.seenTutorials = [];
    if (!this.data.seenTutorials.includes(id)) {
      this.data.seenTutorials.push(id);
      this.save();
    }
  }

  recordVictory({ levelId, starsEarned, elapsedSec, bonusLootsCount, relicId, isDaily, dailyDateKey }) {
    const key = String(levelId);
    const prevStars = Number(this.data.stars[key] || 0);
    const wasDailyDone = isDaily && dailyDateKey && this.isDailyDone(dailyDateKey);

    // Économie serrée : 20-30 pièces sur 1re victoire (20=1★, 25=2★, 30=3★), 5 pièces sur replay, 0 sur défaite
    let coinsEarned = 5;
    if (isDaily) {
      coinsEarned = wasDailyDone ? 5 : 25;
    } else if (prevStars === 0) {
      coinsEarned = 20 + Math.max(0, Math.min(2, (Number(starsEarned) || 1) - 1)) * 5;
    }
    this.data.coins = Math.max(0, (Number(this.data.coins) || 0) + coinsEarned);

    if (starsEarned > prevStars) this.data.stars[key] = starsEarned;

    const prevTime = this.data.bestTimes[key];
    if (!prevTime || elapsedSec < prevTime) {
      this.data.bestTimes[key] = Math.round(elapsedSec * 10) / 10;
    }

    const prevBonus = Number(this.data.bonusLoots[key] || 0);
    if (bonusLootsCount > prevBonus) {
      this.data.bonusLoots[key] = bonusLootsCount;
    }

    if (!isDaily && levelId >= this.data.highestUnlocked && levelId < 100) {
      this.data.highestUnlocked = levelId + 1;
    }

    if (relicId && !this.data.relicsUnlocked.includes(relicId)) {
      this.data.relicsUnlocked.push(relicId);
    }

    if (isDaily && dailyDateKey && !this.data.dailyDoneDates.includes(dailyDateKey)) {
      this.data.dailyDoneDates.push(dailyDateKey);
    }

    this.data.totalLootStolen = (Number(this.data.totalLootStolen) || 0) + 1 + (Number(bonusLootsCount) || 0);
    this.data.completedSinceAd = (Number(this.data.completedSinceAd) || 0) + 1;

    this._checkTrophies({ bonusLootsCount, starsEarned, elapsedSec });
    this.save();
    return { coinsEarned, totalCoins: this.data.coins };
  }

  _checkTrophies({ bonusLootsCount, starsEarned }) {
    const add = (id) => {
      if (!this.data.trophies.includes(id)) this.data.trophies.push(id);
    };
    add('trophy_first_heist');
    if (bonusLootsCount >= 3) add('trophy_full_bag');
    if (starsEarned >= 3) add('trophy_ghost');
    if (this.data.highestUnlocked > 10) add('trophy_world_1');
    if (this.data.highestUnlocked > 50) add('trophy_master_thief');
    if (Object.keys(this.data.stars).length >= 100) add('trophy_legend_100');
  }

  isDailyDone(dateKey) {
    return Array.isArray(this.data.dailyDoneDates) && this.data.dailyDoneDates.includes(dateKey);
  }

  getCoins() {
    return Math.max(0, Number(this.data.coins) || 0);
  }

  // ==================== SYSTÈME DES 5 VIES DÈS LE NIVEAU 5 ====================

  levelUsesLives(levelObj) {
    if (!levelObj || levelObj.isDaily) return false;
    return Number(levelObj.id || 1) >= LIVES_MIN_LEVEL;
  }

  syncLives(now = Date.now()) {
    if (typeof this.data.lives !== 'number' || Number.isNaN(this.data.lives)) {
      this.data.lives = MAX_LIVES;
    }
    if (typeof this.data.nextLifeAt !== 'number' || Number.isNaN(this.data.nextLifeAt)) {
      this.data.nextLifeAt = 0;
    }
    if (typeof this.data.coins !== 'number' || Number.isNaN(this.data.coins)) {
      this.data.coins = 0;
    }

    let changed = false;
    if (this.data.lives >= MAX_LIVES) {
      this.data.lives = MAX_LIVES;
      if (this.data.nextLifeAt !== 0) {
        this.data.nextLifeAt = 0;
        changed = true;
      }
    } else {
      if (this.data.nextLifeAt <= 0) {
        this.data.nextLifeAt = now + LIFE_REGEN_MS;
        changed = true;
      } else if (now >= this.data.nextLifeAt) {
        const gained = 1 + Math.floor((now - this.data.nextLifeAt) / LIFE_REGEN_MS);
        this.data.lives = Math.min(MAX_LIVES, this.data.lives + gained);
        if (this.data.lives >= MAX_LIVES) {
          this.data.nextLifeAt = 0;
        } else {
          this.data.nextLifeAt = this.data.nextLifeAt + gained * LIFE_REGEN_MS;
        }
        changed = true;
      }
    }

    if (changed) this.save();

    const unlimitedUntil = typeof this.data.unlimitedUntil === 'number' ? this.data.unlimitedUntil : 0;
    const unlimitedRemainingMs = Math.max(0, unlimitedUntil - now);
    const isUnlimited = unlimitedRemainingMs > 0;
    const canClaimDailyGift = (this.data.dailyGiftDate || '') !== todayKeyLocal(now);
    const msToNextLife = this.data.lives < MAX_LIVES && this.data.nextLifeAt > now
      ? Math.max(0, this.data.nextLifeAt - now)
      : 0;

    return {
      lives: this.data.lives,
      maxLives: MAX_LIVES,
      msToNextLife,
      isFull: this.data.lives >= MAX_LIVES,
      isUnlimited,
      unlimitedRemainingMs,
      canClaimDailyGift,
      coins: this.getCoins()
    };
  }

  loseLife(levelObj, now = Date.now()) {
    const info = this.syncLives(now);
    if (!this.levelUsesLives(levelObj) || info.isUnlimited) {
      return { lost: false, lives: info.lives, outOfLives: false, isUnlimited: info.isUnlimited };
    }
    const wasFull = this.data.lives >= MAX_LIVES;
    this.data.lives = Math.max(0, this.data.lives - 1);
    if (wasFull || this.data.nextLifeAt <= 0) {
      this.data.nextLifeAt = now + LIFE_REGEN_MS;
    }
    this.save();
    return {
      lost: true,
      lives: this.data.lives,
      outOfLives: this.data.lives <= 0,
      isUnlimited: false
    };
  }

  restoreOneLife(now = Date.now()) {
    this.syncLives(now);
    this.data.lives = Math.min(MAX_LIVES, this.data.lives + 1);
    if (this.data.lives >= MAX_LIVES) {
      this.data.nextLifeAt = 0;
    }
    this.save();
    return { ok: true, lives: this.data.lives };
  }

  buyLifeWithCoins(now = Date.now()) {
    this.syncLives(now);
    if (this.data.lives >= MAX_LIVES) {
      return { ok: false, reason: 'full', lives: this.data.lives, coins: this.getCoins() };
    }
    if (this.getCoins() < LIFE_COIN_COST) {
      return { ok: false, reason: 'insufficient_coins', lives: this.data.lives, coins: this.getCoins() };
    }
    this.data.coins = this.getCoins() - LIFE_COIN_COST;
    this.data.lives = Math.min(MAX_LIVES, this.data.lives + 1);
    if (this.data.lives >= MAX_LIVES) {
      this.data.nextLifeAt = 0;
    }
    this.save();
    return { ok: true, lives: this.data.lives, coins: this.getCoins() };
  }

  buyUnlimited2hWithCoins(now = Date.now()) {
    this.syncLives(now);
    if (this.getCoins() < UNLIMITED_2H_COST) {
      return { ok: false, reason: 'insufficient_coins', coins: this.getCoins() };
    }
    this.data.coins = this.getCoins() - UNLIMITED_2H_COST;
    const base = Math.max(now, this.data.unlimitedUntil || 0);
    this.data.unlimitedUntil = base + UNLIMITED_2H_MS;
    this.data.lives = MAX_LIVES;
    this.data.nextLifeAt = 0;
    this.save();
    return { ok: true, coins: this.getCoins(), unlimitedUntil: this.data.unlimitedUntil };
  }

  claimDailyGift30m(now = Date.now()) {
    const today = todayKeyLocal(now);
    if ((this.data.dailyGiftDate || '') === today) {
      return { ok: false, reason: 'already_claimed' };
    }
    this.data.dailyGiftDate = today;
    const base = Math.max(now, this.data.unlimitedUntil || 0);
    this.data.unlimitedUntil = base + DAILY_GIFT_30M_MS;
    this.data.lives = MAX_LIVES;
    this.data.nextLifeAt = 0;
    this.save();
    return { ok: true, unlimitedUntil: this.data.unlimitedUntil };
  }

  grantLifeFromAd(now = Date.now()) {
    return this.restoreOneLife(now);
  }
}
