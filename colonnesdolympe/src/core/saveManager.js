// Les Colonnes d'Olympe — Sauvegarde automatique hors-ligne, Drachmes d'or, Boutique d'aides, sceaux, récits & défis
// CONTE GAMES STUDIO — com.contegames.colonnesdolympe

const STORAGE_KEY = 'colonnes_dolympe_save_v1';

export const LIVES_START_LEVEL = 5;
export const MAX_LIVES = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000;          // +1 vie toutes les 5 min (horloge réelle)
export const LIFE_BUY_COST = 25;                    // +1 vie = 100 Drachmes
export const LIFE_PASS_2H_COST = 350;                // Pass 2 h ∞ = 350 Drachmes
export const LIFE_PASS_2H_MS = 2 * 60 * 60 * 1000;   // 2 heures illimitées
export const LIFE_DAILY_GIFT_MS = 30 * 60 * 1000;    // Cadeau du jour : 30 min ∞ (1×/jour)

export const MARBLE_SKINS = Object.freeze([
  { id: 'travertine_gold', unlockStars: 0, accent: '#f0c45c' },
  { id: 'athena_ivory', unlockStars: 15, accent: '#d9b578' },
  { id: 'aegean_cobalt', unlockStars: 45, accent: '#56c2f5' },
  { id: 'olympus_aureum', unlockStars: 90, accent: '#ffe17d' }
]);

export const SHOP_ITEMS = Object.freeze([
  { id: 'peek', price: 60, canWatchAd: true, icon: 'eye', titleKey: 'bonus_peek', descKey: 'shop_desc_peek' },
  { id: 'slow', price: 80, canWatchAd: true, icon: 'hourglass', titleKey: 'bonus_slow', descKey: 'shop_desc_slow' },
  { id: 'shield', price: 100, canWatchAd: false, icon: 'shield', titleKey: 'bonus_shield', descKey: 'shop_desc_shield' },
  { id: 'auto', price: 120, canWatchAd: false, icon: 'autoPlace', titleKey: 'bonus_auto', descKey: 'shop_desc_auto' }
]);

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function defaultData() {
  return {
    version: 3,
    lang: 'fr-FR',
    highestUnlocked: 1,
    currentLevel: 1,
    stars: {}, // { "1": 3, "2": 2, ... }
    seals: [], // ['seal_region_1', ...]
    storiesUnlocked: [], // [0..7]
    seenTutorials: {}, // { tuto_basics: true, ... }
    selectedSkin: 'travertine_gold',
    musicVolume: 0.7,
    sfxVolume: 0.85,
    calmMode: false,
    ageGroup: null, // 'under13' | '13_15' | '16_plus'
    adConsent: null, // 'personalized' | 'non_personalized'
    dailyChallengeCompletedDate: null,
    dailyStreakDay: 0, // 0..7
    lastOfferingDate: null,
    bonusHints: 3,
    drachmas: 50,
    lives: MAX_LIVES,
    nextLifeAt: null,
    unlimitedLivesUntil: 0,
    lastDailyLivesGiftDate: null,
    activeRunLevelId: null,
    items: { peek: 1, slow: 1, shield: 1, auto: 1 },
    completedSinceAd: 0
  };
}

export class SaveManager {
  constructor() {
    this.data = this._load();
    this.syncLives();
    // Anti-contournement fermeture/rechargement en pleine partie (niv. 5+) : -1 vie au retour
    if (typeof this.data.activeRunLevelId === 'number' && this.data.activeRunLevelId >= LIVES_START_LEVEL) {
      const abandonedLvl = this.data.activeRunLevelId;
      this.data.activeRunLevelId = null;
      this.consumeLifeForDefeat(abandonedLvl);
    }
  }

  _load() {
    if (typeof window === 'undefined') return defaultData();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultData();
      const parsed = JSON.parse(raw);
      const def = defaultData();
      return {
        ...def,
        ...parsed,
        drachmas: typeof parsed.drachmas === 'number' ? parsed.drachmas : def.drachmas,
        lives: typeof parsed.lives === 'number' ? Math.max(0, Math.min(MAX_LIVES, Math.floor(parsed.lives))) : def.lives,
        nextLifeAt: typeof parsed.nextLifeAt === 'number' ? parsed.nextLifeAt : null,
        unlimitedLivesUntil: typeof parsed.unlimitedLivesUntil === 'number' ? parsed.unlimitedLivesUntil : 0,
        lastDailyLivesGiftDate: typeof parsed.lastDailyLivesGiftDate === 'string' ? parsed.lastDailyLivesGiftDate : null,
        activeRunLevelId: typeof parsed.activeRunLevelId === 'number' ? parsed.activeRunLevelId : null,
        items: { ...def.items, ...(parsed.items || {}) },
        stars: { ...(parsed.stars || {}) },
        seenTutorials: { ...(parsed.seenTutorials || {}) },
        seals: Array.isArray(parsed.seals) ? parsed.seals : [],
        storiesUnlocked: Array.isArray(parsed.storiesUnlocked) ? parsed.storiesUnlocked : []
      };
    } catch {
      return defaultData();
    }
  }

  save() {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Stockage privé ou quota plein
    }
  }

  getTotalStars() {
    return Object.values(this.data.stars).reduce((acc, s) => acc + (Number(s) || 0), 0);
  }

  getCompletedLevelsCount() {
    return Object.keys(this.data.stars).length;
  }

  getDrachmas() {
    return Math.max(0, Math.floor(this.data.drachmas || 0));
  }

  addDrachmas(amount) {
    this.data.drachmas = Math.max(0, this.getDrachmas() + Math.floor(amount || 0));
    this.save();
    return this.data.drachmas;
  }

  getItemCount(itemId) {
    return Math.max(0, Math.floor((this.data.items && this.data.items[itemId]) || 0));
  }

  addItem(itemId, count = 1) {
    if (!this.data.items) this.data.items = { peek: 0, slow: 0, shield: 0, auto: 0 };
    this.data.items[itemId] = this.getItemCount(itemId) + count;
    this.save();
    return this.data.items[itemId];
  }

  consumeItem(itemId) {
    const cur = this.getItemCount(itemId);
    if (cur <= 0) return false;
    this.data.items[itemId] = cur - 1;
    this.save();
    return true;
  }

  buyShopItem(itemId) {
    const item = SHOP_ITEMS.find((s) => s.id === itemId);
    if (!item) return { ok: false, reason: 'unknown' };
    if (this.getDrachmas() < item.price) {
      return { ok: false, reason: 'not_enough', price: item.price };
    }
    this.data.drachmas -= item.price;
    this.addItem(itemId, 1);
    return { ok: true, drachmas: this.data.drachmas, count: this.getItemCount(itemId) };
  }

  // ==================== SYSTÈME 5 VIES DÈS LE NIVEAU 5 (HORLOGE RÉELLE Date.now()) ====================

  syncLives(now = Date.now()) {
    let changed = false;
    if (typeof this.data.lives !== 'number' || Number.isNaN(this.data.lives)) {
      this.data.lives = MAX_LIVES;
      changed = true;
    }
    this.data.lives = Math.max(0, Math.min(MAX_LIVES, Math.floor(this.data.lives)));

    if (this.data.lives >= MAX_LIVES) {
      if (this.data.nextLifeAt !== null) {
        this.data.nextLifeAt = null;
        changed = true;
      }
      if (changed) this.save();
      return this.getLivesStatus(now);
    }

    if (typeof this.data.nextLifeAt !== 'number' || !Number.isFinite(this.data.nextLifeAt)) {
      this.data.nextLifeAt = now + LIFE_REGEN_MS;
      changed = true;
    } else if (now >= this.data.nextLifeAt) {
      const elapsedAfterFirst = now - this.data.nextLifeAt;
      const gained = 1 + Math.floor(elapsedAfterFirst / LIFE_REGEN_MS);
      this.data.lives = Math.min(MAX_LIVES, this.data.lives + gained);
      if (this.data.lives >= MAX_LIVES) {
        this.data.nextLifeAt = null;
      } else {
        this.data.nextLifeAt = this.data.nextLifeAt + gained * LIFE_REGEN_MS;
      }
      changed = true;
    }

    if (changed) this.save();
    return this.getLivesStatus(now);
  }

  hasUnlimitedLives(now = Date.now()) {
    return typeof this.data.unlimitedLivesUntil === 'number' && this.data.unlimitedLivesUntil > now;
  }

  canClaimDailyLivesGift() {
    return this.data.lastDailyLivesGiftDate !== getTodayKey();
  }

  getLivesStatus(now = Date.now()) {
    const unlimitedRemainingMs = Math.max(0, (this.data.unlimitedLivesUntil || 0) - now);
    const isUnlimited = unlimitedRemainingMs > 0;
    const lives = Math.max(0, Math.min(MAX_LIVES, Math.floor(this.data.lives ?? MAX_LIVES)));
    const msUntilNextLife = (lives < MAX_LIVES && typeof this.data.nextLifeAt === 'number')
      ? Math.max(0, this.data.nextLifeAt - now)
      : 0;
    return {
      lives,
      maxLives: MAX_LIVES,
      isUnlimited,
      unlimitedRemainingMs,
      nextLifeAt: this.data.nextLifeAt,
      msUntilNextLife,
      canClaimDailyGift: this.canClaimDailyLivesGift()
    };
  }

  canStartLevel(levelId, now = Date.now()) {
    const st = this.syncLives(now);
    if (Number(levelId) < LIVES_START_LEVEL) return true;
    return st.isUnlimited || st.lives > 0;
  }

  beginLevelRun(levelId) {
    const id = Number(levelId);
    this.data.activeRunLevelId = id >= LIVES_START_LEVEL ? id : null;
    this.save();
  }

  clearLevelRun() {
    if (this.data.activeRunLevelId !== null) {
      this.data.activeRunLevelId = null;
      this.save();
    }
  }

  consumeLifeForAbandon(levelId, now = Date.now()) {
    this.data.activeRunLevelId = null;
    return this.consumeLifeForDefeat(levelId, now);
  }

  consumeLifeForDefeat(levelId, now = Date.now()) {
    this.data.activeRunLevelId = null;
    const stBefore = this.syncLives(now);
    if (Number(levelId) < LIVES_START_LEVEL || stBefore.isUnlimited) {
      this.save();
      return { consumed: false, status: stBefore };
    }
    const prev = this.data.lives;
    this.data.lives = Math.max(0, prev - 1);
    if (prev >= MAX_LIVES && this.data.lives < MAX_LIVES) {
      this.data.nextLifeAt = now + LIFE_REGEN_MS;
    } else if (this.data.lives < MAX_LIVES && typeof this.data.nextLifeAt !== 'number') {
      this.data.nextLifeAt = now + LIFE_REGEN_MS;
    }
    this.save();
    return { consumed: true, status: this.getLivesStatus(now) };
  }

  addLife(count = 1, now = Date.now()) {
    this.syncLives(now);
    this.data.lives = Math.min(MAX_LIVES, (this.data.lives || 0) + Math.max(1, Math.floor(count)));
    if (this.data.lives >= MAX_LIVES) {
      this.data.nextLifeAt = null;
    }
    this.save();
    return this.getLivesStatus(now);
  }

  grantUnlimitedLives(durationMs, now = Date.now()) {
    this.syncLives(now);
    const base = Math.max(now, this.data.unlimitedLivesUntil || 0);
    this.data.unlimitedLivesUntil = base + Math.max(0, durationMs);
    this.save();
    return this.getLivesStatus(now);
  }

  buyOneLife(now = Date.now()) {
    const st = this.syncLives(now);
    if (st.lives >= MAX_LIVES) return { ok: false, reason: 'already_full', status: st };
    if (this.getDrachmas() < LIFE_BUY_COST) {
      return { ok: false, reason: 'not_enough', price: LIFE_BUY_COST, status: st };
    }
    this.data.drachmas -= LIFE_BUY_COST;
    const status = this.addLife(1, now);
    return { ok: true, drachmas: this.data.drachmas, status };
  }

  buyUnlimitedPass2h(now = Date.now()) {
    const st = this.syncLives(now);
    if (this.getDrachmas() < LIFE_PASS_2H_COST) {
      return { ok: false, reason: 'not_enough', price: LIFE_PASS_2H_COST, status: st };
    }
    this.data.drachmas -= LIFE_PASS_2H_COST;
    const status = this.grantUnlimitedLives(LIFE_PASS_2H_MS, now);
    return { ok: true, drachmas: this.data.drachmas, status };
  }

  claimDailyLivesGift(now = Date.now()) {
    if (!this.canClaimDailyLivesGift()) {
      return { ok: false, reason: 'already_claimed', status: this.syncLives(now) };
    }
    this.data.lastDailyLivesGiftDate = getTodayKey();
    const status = this.grantUnlimitedLives(LIFE_DAILY_GIFT_MS, now);
    return { ok: true, minutes: 30, status };
  }

  recordVictory(levelDef, starsEarned, { mistakes = 0, isDaily = false } = {}) {
    this.data.activeRunLevelId = null;
    const id = levelDef.id;
    const prev = this.data.stars[id] || 0;
    const isFirstWin = prev === 0;
    this.data.stars[id] = Math.max(prev, starsEarned);
    // Le défi du jour ne débloque pas la campagne.
    if (!isDaily) {
      if (id >= this.data.highestUnlocked && id < 100) {
        this.data.highestUnlocked = id + 1;
      }
      this.data.currentLevel = Math.min(100, id + 1);
    }

    // Économie serrée studio : 20–30 Drachmes sur 1re victoire, 5 Drachmes sur replay, 0 sur raté
    const earnedDrachmas = isFirstWin
      ? (starsEarned >= 3 ? 30 : (starsEarned === 2 ? 25 : 20))
      : 5;
    this.data.drachmas = this.getDrachmas() + earnedDrachmas;

    let unlockedSeal = null;
    if (levelDef.isDivineTrial) {
      const sealKey = `seal_region_${levelDef.regionId}`;
      if (!this.data.seals.includes(sealKey)) {
        this.data.seals.push(sealKey);
        unlockedSeal = sealKey;
      }
      if (!this.data.storiesUnlocked.includes(levelDef.regionId)) {
        this.data.storiesUnlocked.push(levelDef.regionId);
      }
    }

    if (id === 1 && !this.data.storiesUnlocked.includes(0)) {
      this.data.storiesUnlocked.push(0);
    }

    this.data.completedSinceAd = (this.data.completedSinceAd || 0) + 1;
    this.save();
    return { unlockedSeal, totalStars: this.getTotalStars(), earnedDrachmas, isFirstWin };
  }

  markTutorialSeen(tutoId) {
    if (!tutoId) return;
    this.data.seenTutorials[tutoId] = true;
    this.save();
  }

  hasSeenTutorial(tutoId) {
    return Boolean(tutoId && this.data.seenTutorials[tutoId]);
  }

  getDailyChallengeLevelId() {
    const today = getTodayKey();
    let hash = 0;
    for (let i = 0; i < today.length; i++) {
      hash = (hash * 31 + today.charCodeAt(i)) >>> 0;
    }
    return 6 + (hash % 94);
  }

  isDailyChallengeDoneToday() {
    return this.data.dailyChallengeCompletedDate === getTodayKey();
  }

  markDailyChallengeDone() {
    this.data.dailyChallengeCompletedDate = getTodayKey();
    this.data.bonusHints = (this.data.bonusHints || 0) + 2;
    this.save();
  }

  canClaimDailyOffering() {
    return this.data.lastOfferingDate !== getTodayKey();
  }

  claimDailyOffering() {
    if (!this.canClaimDailyOffering()) return null;
    const nextDay = (this.data.dailyStreakDay % 7) + 1;
    this.data.dailyStreakDay = nextDay;
    this.data.lastOfferingDate = getTodayKey();
    const rewardHints = nextDay === 7 ? 3 : 1;
    const rewardDrachmas = nextDay === 7 ? 60 : 15 + nextDay * 5;
    this.data.bonusHints = (this.data.bonusHints || 0) + rewardHints;
    this.data.drachmas = this.getDrachmas() + rewardDrachmas;
    this.save();
    return { day: nextDay, rewardHints, rewardDrachmas, drachmas: rewardDrachmas };
  }

  isSkinUnlocked(skinId) {
    const skin = MARBLE_SKINS.find((s) => s.id === skinId);
    if (!skin) return false;
    return this.getTotalStars() >= skin.unlockStars;
  }

  resetProgress() {
    const keepLang = this.data.lang;
    const keepAge = this.data.ageGroup;
    const keepConsent = this.data.adConsent;
    const keepMusic = this.data.musicVolume;
    const keepSfx = this.data.sfxVolume;
    this.data = defaultData();
    this.data.lang = keepLang;
    this.data.ageGroup = keepAge;
    this.data.adConsent = keepConsent;
    this.data.musicVolume = keepMusic;
    this.data.sfxVolume = keepSfx;
    this.save();
  }
}
