// L’Archéologue des Brumes — Sauvegarde automatique locale, Pièces d’or, Collection de reliques & Coffre 7 jours
// CONTE GAMES STUDIO — com.contegames.archeologuedesbrumes

import { EXPEDITION_TOOLS, RELIC_BY_ID } from './constants.js';

const STORAGE_KEY = 'archeologue_brumes_save_v1';

export const LIVES_CONFIG = Object.freeze({
  maxLives: 5,
  unlockLevel: 5,
  regenMs: 5 * 60 * 1000, // +1 vie toutes les 5 minutes (horloge réelle Date.now)
  buyOneCost: 25,        // +1 vie = 25 pièces
  pass2hCost: 350,        // Pass 2 h vies illimitées = 350 pièces
  pass2hMs: 2 * 60 * 60 * 1000,
  dailyGiftMs: 30 * 60 * 1000 // Cadeau du jour : 30 min vies illimitées (1x/jour)
});

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function isGamePixEnv() {
  return typeof window !== 'undefined' && Boolean(window.__ARCHEOLOGUE_GAMEPIX__ || window.GamePix);
}

function defaultData() {
  return {
    version: 2,
    lang: isGamePixEnv() ? 'en-US' : 'fr-FR',
    highestUnlocked: 1,
    currentLevel: 1,
    stars: {}, // { "1": 3, ... }
    discoveredRelics: [], // ['sun_medallion', ...]
    unseenRelics: [], // pour pastille rouge sur Collection
    seenTutorials: {},
    selectedBrush: 'teak_classic',
    musicVolume: 0.72,
    sfxVolume: 0.85,
    muted: false,
    calmMode: false,
    ageGroup: null, // 'under13' | '13_15' | '16_plus'
    adConsent: null, // 'personalized' | 'non_personalized'
    dailyChallengeCompletedDate: null,
    dailyStreakDay: 0, // 0..7
    lastChestDate: null,
    coins: 40, // Économie serrée : pièces rares & précieuses
    lives: LIVES_CONFIG.maxLives,
    livesUpdatedAt: null,
    unlimitedLivesUntil: 0,
    lastFreeLivesGiftDate: null,
    tools: { hint: 3, loupe: 2, trowel: 1, sandglass: 1 },
    completedSinceAd: 0
  };
}

export class SaveManager {
  constructor() {
    this.data = this._load();
    this.syncLives();
  }

  _load() {
    if (typeof window === 'undefined') return defaultData();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultData();
      const parsed = JSON.parse(raw);
      const def = defaultData();
      const parsedLives = typeof parsed.lives === 'number'
        ? Math.max(0, Math.min(LIVES_CONFIG.maxLives, Math.floor(parsed.lives)))
        : def.lives;
      return {
        ...def,
        ...parsed,
        coins: typeof parsed.coins === 'number' ? Math.max(0, Math.floor(parsed.coins)) : def.coins,
        lives: parsedLives,
        highestUnlocked: Math.max(1, Math.min(100, Math.floor(Number(parsed.highestUnlocked) || 1))),
        currentLevel: Math.max(1, Math.min(100, Math.floor(Number(parsed.currentLevel) || 1))),
        sfxVolume: Number.isFinite(parsed.sfxVolume) ? Math.max(0, Math.min(1, parsed.sfxVolume)) : def.sfxVolume,
        musicVolume: Number.isFinite(parsed.musicVolume) ? Math.max(0, Math.min(1, parsed.musicVolume)) : def.musicVolume,
        livesUpdatedAt: typeof parsed.livesUpdatedAt === 'number' ? parsed.livesUpdatedAt : null,
        unlimitedLivesUntil: typeof parsed.unlimitedLivesUntil === 'number' ? parsed.unlimitedLivesUntil : 0,
        lastFreeLivesGiftDate: typeof parsed.lastFreeLivesGiftDate === 'string' ? parsed.lastFreeLivesGiftDate : null,
        tools: { ...def.tools, ...(parsed.tools || {}) },
        stars: { ...(parsed.stars || {}) },
        seenTutorials: { ...(parsed.seenTutorials || {}) },
        discoveredRelics: Array.isArray(parsed.discoveredRelics) ? parsed.discoveredRelics : [],
        unseenRelics: Array.isArray(parsed.unseenRelics) ? parsed.unseenRelics : []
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
      // Stockage indisponible
    }
  }

  resetAll() {
    const keepLang = this.data.lang || 'fr-FR';
    const keepAge = this.data.ageGroup;
    const keepConsent = this.data.adConsent;
    this.data = defaultData();
    this.data.lang = keepLang;
    this.data.ageGroup = keepAge;
    this.data.adConsent = keepConsent;
    this.save();
  }

  getTotalStars() {
    return Object.values(this.data.stars).reduce((acc, s) => acc + (Number(s) || 0), 0);
  }

  getCompletedLevelsCount() {
    return Object.keys(this.data.stars).length;
  }

  getCoins() {
    return Math.max(0, Math.floor(this.data.coins || 0));
  }

  addCoins(amount) {
    this.data.coins = Math.max(0, this.getCoins() + Math.floor(amount || 0));
    this.save();
    return this.data.coins;
  }

  getToolCount(toolId) {
    return Math.max(0, Math.floor((this.data.tools && this.data.tools[toolId]) || 0));
  }

  addTool(toolId, count = 1) {
    if (!this.data.tools) this.data.tools = { hint: 0, loupe: 0, trowel: 0, sandglass: 0 };
    this.data.tools[toolId] = this.getToolCount(toolId) + count;
    this.save();
    return this.data.tools[toolId];
  }

  consumeTool(toolId) {
    const cur = this.getToolCount(toolId);
    if (cur <= 0) return false;
    this.data.tools[toolId] = cur - 1;
    this.save();
    return true;
  }

  buyTool(toolId) {
    const item = EXPEDITION_TOOLS.find((t) => t.id === toolId);
    if (!item) return { ok: false, reason: 'unknown' };
    if (this.getCoins() < item.price) {
      return { ok: false, reason: 'not_enough', price: item.price };
    }
    this.data.coins -= item.price;
    this.addTool(toolId, 1);
    return { ok: true, coins: this.data.coins, count: this.getToolCount(toolId) };
  }

  // ==================== SYSTÈME 5 VIES DÈS NIVEAU 5 (HORLOGE RÉELLE Date.now) ====================

  syncLives(now = Date.now()) {
    let lives = typeof this.data.lives === 'number' ? Math.floor(this.data.lives) : LIVES_CONFIG.maxLives;
    lives = Math.max(0, Math.min(LIVES_CONFIG.maxLives, lives));
    this.data.lives = lives;

    if (lives >= LIVES_CONFIG.maxLives) {
      if (this.data.livesUpdatedAt !== null) {
        this.data.livesUpdatedAt = null;
        this.save();
      }
      return lives;
    }

    if (typeof this.data.livesUpdatedAt !== 'number' || !Number.isFinite(this.data.livesUpdatedAt)) {
      this.data.livesUpdatedAt = now;
      this.save();
      return lives;
    }

    if (this.data.livesUpdatedAt > now) {
      this.data.livesUpdatedAt = now;
      this.save();
      return lives;
    }

    const elapsed = now - this.data.livesUpdatedAt;
    const gained = Math.floor(elapsed / LIVES_CONFIG.regenMs);
    if (gained > 0) {
      this.data.lives = Math.min(LIVES_CONFIG.maxLives, lives + gained);
      if (this.data.lives >= LIVES_CONFIG.maxLives) {
        this.data.livesUpdatedAt = null;
      } else {
        this.data.livesUpdatedAt += gained * LIVES_CONFIG.regenMs;
      }
      this.save();
    }
    return this.data.lives;
  }

  getLives(now = Date.now()) {
    return this.syncLives(now);
  }

  isUnlimitedLives(now = Date.now()) {
    return (this.data.unlimitedLivesUntil || 0) > now;
  }

  getUnlimitedRemainingMs(now = Date.now()) {
    return Math.max(0, (this.data.unlimitedLivesUntil || 0) - now);
  }

  getNextLifeMs(now = Date.now()) {
    this.syncLives(now);
    if (this.isUnlimitedLives(now) || this.data.lives >= LIVES_CONFIG.maxLives || !this.data.livesUpdatedAt) {
      return 0;
    }
    return Math.max(0, LIVES_CONFIG.regenMs - (now - this.data.livesUpdatedAt));
  }

  canPlayLevel(levelId, now = Date.now()) {
    if (Number(levelId) < LIVES_CONFIG.unlockLevel) return true;
    if (this.isUnlimitedLives(now)) return true;
    return this.getLives(now) > 0;
  }

  loseLifeOnDefeat(levelId, now = Date.now()) {
    const cur = this.syncLives(now);
    if (Number(levelId) < LIVES_CONFIG.unlockLevel) {
      return { lost: false, reason: 'free_level', lives: cur };
    }
    if (this.isUnlimitedLives(now)) {
      return { lost: false, reason: 'unlimited', lives: cur };
    }
    if (cur <= 0) {
      return { lost: false, reason: 'already_zero', lives: 0 };
    }
    if (cur === LIVES_CONFIG.maxLives) {
      this.data.livesUpdatedAt = now;
    }
    this.data.lives = cur - 1;
    this.save();
    return { lost: true, lives: this.data.lives };
  }

  addLife(count = 1, now = Date.now()) {
    const cur = this.syncLives(now);
    this.data.lives = Math.min(LIVES_CONFIG.maxLives, cur + Math.max(1, Math.floor(count)));
    if (this.data.lives >= LIVES_CONFIG.maxLives) {
      this.data.livesUpdatedAt = null;
    }
    this.save();
    return this.data.lives;
  }

  grantUnlimitedLives(durationMs, now = Date.now()) {
    const base = Math.max(now, this.data.unlimitedLivesUntil || 0);
    this.data.unlimitedLivesUntil = base + Math.max(0, Math.floor(durationMs || 0));
    this.save();
    return this.data.unlimitedLivesUntil;
  }

  buyOneLife(now = Date.now()) {
    const cur = this.syncLives(now);
    if (cur >= LIVES_CONFIG.maxLives) {
      return { ok: false, reason: 'full', lives: cur };
    }
    if (this.getCoins() < LIVES_CONFIG.buyOneCost) {
      return { ok: false, reason: 'not_enough', cost: LIVES_CONFIG.buyOneCost };
    }
    this.data.coins -= LIVES_CONFIG.buyOneCost;
    this.addLife(1, now);
    return { ok: true, lives: this.data.lives, coins: this.data.coins };
  }

  buyUnlimitedPass2h(now = Date.now()) {
    if (this.getCoins() < LIVES_CONFIG.pass2hCost) {
      return { ok: false, reason: 'not_enough', cost: LIVES_CONFIG.pass2hCost };
    }
    this.data.coins -= LIVES_CONFIG.pass2hCost;
    this.grantUnlimitedLives(LIVES_CONFIG.pass2hMs, now);
    return { ok: true, unlimitedUntil: this.data.unlimitedLivesUntil, coins: this.data.coins };
  }

  canClaimDailyLivesGift() {
    return this.data.lastFreeLivesGiftDate !== getTodayKey();
  }

  claimDailyLivesGift(now = Date.now()) {
    if (!this.canClaimDailyLivesGift()) {
      return { ok: false, reason: 'already_claimed' };
    }
    this.data.lastFreeLivesGiftDate = getTodayKey();
    this.grantUnlimitedLives(LIVES_CONFIG.dailyGiftMs, now);
    return { ok: true, unlimitedUntil: this.data.unlimitedLivesUntil };
  }

  recordVictory(levelDef, starsEarned, { mistakes = 0, isDaily = false, extraBonusCoins = 0 } = {}) {
    const id = levelDef.id;
    const prev = this.data.stars[id] || 0;
    const isFirstClear = prev === 0;
    const isFreshDaily = Boolean(isDaily) && !this.isDailyChallengeDoneToday();

    this.data.stars[id] = Math.max(prev, starsEarned);
    // Le défi du jour ne débloque pas la campagne.
    if (!isDaily) {
      if (id >= this.data.highestUnlocked && id < 100) {
        this.data.highestUnlocked = id + 1;
      }
      this.data.currentLevel = Math.min(100, id + 1);
    }

    // Économie serrée obligatoire : 0 sur défaite, 20–30 sur 1re victoire, 5 en replay
    let earnedCoins = 5;
    if (isFirstClear) {
      const starBase = starsEarned >= 3 ? 30 : (starsEarned === 2 ? 25 : 20);
      const bonus = Math.min(5, Math.max(0, Math.floor(extraBonusCoins || 0)));
      earnedCoins = Math.min(30, Math.max(20, starBase + bonus));
    } else if (isFreshDaily) {
      earnedCoins = 25;
    }
    this.data.coins = this.getCoins() + earnedCoins;

    const newlyDiscovered = [];
    for (const relicId of (levelDef.relicIds || [])) {
      if (RELIC_BY_ID[relicId] && !this.data.discoveredRelics.includes(relicId)) {
        this.data.discoveredRelics.push(relicId);
        if (!this.data.unseenRelics.includes(relicId)) {
          this.data.unseenRelics.push(relicId);
        }
        newlyDiscovered.push(relicId);
      }
    }

    if (isDaily) {
      this.data.dailyChallengeCompletedDate = getTodayKey();
      if (isFreshDaily) this.addTool('hint', 1);
    }

    this.data.completedSinceAd = (this.data.completedSinceAd || 0) + 1;
    this.save();
    return { newlyDiscovered, totalStars: this.getTotalStars(), earnedCoins, isFirstClear };
  }

  markCollectionViewed() {
    if (this.data.unseenRelics.length > 0) {
      this.data.unseenRelics = [];
      this.save();
    }
  }

  hasSeenTutorial(tutoId) {
    return Boolean(tutoId && this.data.seenTutorials[tutoId]);
  }

  markTutorialSeen(tutoId) {
    if (!tutoId) return;
    this.data.seenTutorials[tutoId] = true;
    this.save();
  }

  getDailyChallengeLevelId() {
    const today = getTodayKey();
    let hash = 0;
    for (let i = 0; i < today.length; i++) {
      hash = (hash * 31 + today.charCodeAt(i)) >>> 0;
    }
    return 5 + (hash % 96);
  }

  isDailyChallengeDoneToday() {
    return this.data.dailyChallengeCompletedDate === getTodayKey();
  }

  canClaimDailyChest() {
    return this.data.lastChestDate !== getTodayKey();
  }

  claimDailyChest() {
    if (!this.canClaimDailyChest()) return null;
    const nextDay = (this.data.dailyStreakDay % 7) + 1;
    this.data.dailyStreakDay = nextDay;
    this.data.lastChestDate = getTodayKey();

    const rewardMap = {
      1: { coins: 15, tool: 'hint', qty: 1 },
      2: { coins: 20, tool: 'loupe', qty: 1 },
      3: { coins: 25, tool: 'hint', qty: 1 },
      4: { coins: 30, tool: 'sandglass', qty: 1 },
      5: { coins: 35, tool: 'trowel', qty: 1 },
      6: { coins: 45, tool: 'hint', qty: 1 },
      7: { coins: 75, tool: 'trowel', qty: 1 }
    };
    const rw = rewardMap[nextDay] || rewardMap[1];
    this.data.coins = this.getCoins() + rw.coins;
    this.addTool(rw.tool, rw.qty);
    this.save();
    return { day: nextDay, ...rw };
  }
}
