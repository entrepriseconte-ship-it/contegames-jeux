// AéroPistils : Brigade des Nuages — Sauvegarde Locale Fiable (localStorage + secours mémoire)

const STORAGE_KEY = 'contegames_aeropistils_save_v1';

export const LIVES_UNLOCK_LEVEL = 5;
export const MAX_LIVES = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000;        // +1 vie gratuite toutes les 5 min (horloge réelle)
export const COST_ONE_LIFE = 100;                  // +1 vie = 100 pièces
export const COST_PASS_2H = 350;                   // Pass 2 h ∞ = 350 pièces
export const PASS_2H_MS = 2 * 60 * 60 * 1000;      // 2 heures de vies illimitées
export const DAILY_GIFT_30M_MS = 30 * 60 * 1000;   // 30 minutes de vies illimitées (1×/jour)

function todayStamp(now = Date.now()) {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function createDefaultSave() {
  return {
    version: 1,
    highestUnlocked: 1,
    selectedPlane: 'corolle01',
    unlockedPlanes: ['corolle01'],
    planeSkins: { corolle01: 'classic' },
    unlockedSkins: { corolle01: ['classic'] },
    upgrades: {
      corolle01: { fire: 0, engine: 0, prism: 0 },
    },
    coins: 0,
    totalScore: 0,
    levels: {},          // { "1": { stars: 3, bestScore: 12400, noHit: true } }
    bossesDefeated: [],  // [1, 2, ...]
    lives: {
      count: MAX_LIVES,
      nextRegenAt: 0,
      unlimitedUntil: 0,
      lastGiftDate: '',
    },
    daily: {
      date: '',
      claimed: false,
      progress: { enemies: 0, prisms: 0, levels: 0 },
      completedIds: [],
    },
    streak: {
      lastClaimDate: '',
      dayIndex: 0, // 0..6, jamais remis à zéro de force (fidélisation saine !)
    },
    settings: {
      lang: 'auto',
      musicVol: 0.72,
      sfxVol: 0.82,
      autoFire: true,
      joystickMode: 'drag', // 'drag' | 'joystick'
    },
    legal: {
      ageGroup: null,    // '<13' | '13-15' | '16+'
      gdprChoice: null,  // 'personalized' | 'non_personalized'
    },
  };
}

class SaveStore {
  constructor() {
    this.data = this.load();
    this.syncLives();
  }

  load() {
    const def = createDefaultSave();
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        ...def,
        ...parsed,
        lives: { ...def.lives, ...(parsed.lives || {}) },
        settings: { ...def.settings, ...(parsed.settings || {}) },
        legal: { ...def.legal, ...(parsed.legal || {}) },
        daily: {
          ...def.daily,
          ...(parsed.daily || {}),
          progress: { ...def.daily.progress, ...(parsed.daily?.progress || {}) },
        },
        streak: { ...def.streak, ...(parsed.streak || {}) },
        levels: { ...(parsed.levels || {}) },
        upgrades: { ...def.upgrades, ...(parsed.upgrades || {}) },
        planeSkins: { ...def.planeSkins, ...(parsed.planeSkins || {}) },
        unlockedSkins: { ...def.unlockedSkins, ...(parsed.unlockedSkins || {}) },
      };
    } catch {
      return def;
    }
  }

  save() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      }
    } catch {
      // mode navigation privée sans stockage
    }
  }

  resetAll() {
    this.data = createDefaultSave();
    this.save();
  }

  // ============ SYSTÈME 5 VIES DÈS LE NIVEAU 5 + HORLOGE RÉELLE (Date.now()) ============
  syncLives(now = Date.now()) {
    const l = this.data.lives || (this.data.lives = { count: MAX_LIVES, nextRegenAt: 0, unlimitedUntil: 0, lastGiftDate: '' });
    l.count = Math.max(0, Math.min(MAX_LIVES, Number.isFinite(l.count) ? Math.floor(l.count) : MAX_LIVES));
    l.nextRegenAt = Number.isFinite(l.nextRegenAt) ? l.nextRegenAt : 0;
    l.unlimitedUntil = Number.isFinite(l.unlimitedUntil) ? l.unlimitedUntil : 0;
    let changed = false;

    if (l.count >= MAX_LIVES) {
      if (l.nextRegenAt !== 0) {
        l.nextRegenAt = 0;
        changed = true;
      }
    } else if (l.nextRegenAt <= 0) {
      l.nextRegenAt = now + LIFE_REGEN_MS;
      changed = true;
    } else if (now >= l.nextRegenAt) {
      const gained = 1 + Math.floor((now - l.nextRegenAt) / LIFE_REGEN_MS);
      l.count = Math.min(MAX_LIVES, l.count + gained);
      if (l.count >= MAX_LIVES) {
        l.nextRegenAt = 0;
      } else {
        l.nextRegenAt += gained * LIFE_REGEN_MS;
      }
      changed = true;
    }

    if (changed) this.save();
    return l;
  }

  isUnlimitedLives(now = Date.now()) {
    return (this.data.lives?.unlimitedUntil || 0) > now;
  }

  getLivesStatus(now = Date.now()) {
    const l = this.syncLives(now);
    const unlimited = l.unlimitedUntil > now;
    return {
      count: l.count,
      max: MAX_LIVES,
      unlimited,
      unlimitedRemainingMs: unlimited ? Math.max(0, l.unlimitedUntil - now) : 0,
      nextRegenInMs: l.count < MAX_LIVES && l.nextRegenAt > now ? l.nextRegenAt - now : 0,
      nextRegenAt: l.nextRegenAt,
      canClaimDailyGift: l.lastGiftDate !== todayStamp(now),
    };
  }

  canPlayLevel(levelId, now = Date.now()) {
    if (Number(levelId) < LIVES_UNLOCK_LEVEL) return true;
    const st = this.getLivesStatus(now);
    return st.unlimited || st.count > 0;
  }

  consumeLifeOnDefeat(levelId, now = Date.now()) {
    if (Number(levelId) < LIVES_UNLOCK_LEVEL) {
      return { lost: false, reason: 'free_level', status: this.getLivesStatus(now) };
    }
    const l = this.syncLives(now);
    if (l.unlimitedUntil > now) {
      return { lost: false, reason: 'unlimited', status: this.getLivesStatus(now) };
    }
    if (l.count > 0) {
      const wasFull = l.count >= MAX_LIVES;
      l.count -= 1;
      if (wasFull || l.nextRegenAt <= 0) {
        l.nextRegenAt = now + LIFE_REGEN_MS;
      }
      this.save();
      return { lost: true, reason: 'defeat', status: this.getLivesStatus(now) };
    }
    return { lost: false, reason: 'already_zero', status: this.getLivesStatus(now) };
  }

  grantOneLife(now = Date.now()) {
    const l = this.syncLives(now);
    if (l.count >= MAX_LIVES) return false;
    l.count += 1;
    if (l.count >= MAX_LIVES) l.nextRegenAt = 0;
    this.save();
    return true;
  }

  buyOneLife(now = Date.now()) {
    const l = this.syncLives(now);
    if (this.data.coins < COST_ONE_LIFE || l.count >= MAX_LIVES) return false;
    this.data.coins -= COST_ONE_LIFE;
    l.count += 1;
    if (l.count >= MAX_LIVES) l.nextRegenAt = 0;
    this.save();
    return true;
  }

  buyUnlimitedPass2h(now = Date.now()) {
    this.syncLives(now);
    if (this.data.coins < COST_PASS_2H) return false;
    this.data.coins -= COST_PASS_2H;
    const base = Math.max(now, this.data.lives.unlimitedUntil || 0);
    this.data.lives.unlimitedUntil = base + PASS_2H_MS;
    this.save();
    return true;
  }

  claimDailyUnlimitedGift(now = Date.now()) {
    this.syncLives(now);
    const today = todayStamp(now);
    if (this.data.lives.lastGiftDate === today) return false;
    this.data.lives.lastGiftDate = today;
    const base = Math.max(now, this.data.lives.unlimitedUntil || 0);
    this.data.lives.unlimitedUntil = base + DAILY_GIFT_30M_MS;
    this.save();
    return true;
  }

  // ============ ÉCONOMIE SERRÉE (0 raté, 20–30 1re victoire, 5 replay) ============
  computeWinCoins(levelId, stars) {
    const prev = this.data.levels[String(levelId)];
    const isReplay = Boolean(prev && prev.stars > 0);
    if (isReplay) return 5;
    const clampedStars = Math.max(1, Math.min(3, Number(stars) || 1));
    return 15 + clampedStars * 5; // 1★ = 20, 2★ = 25, 3★ = 30
  }

  ensureDailyReset() {
    const today = todayStamp();
    if (this.data.daily.date !== today) {
      this.data.daily = {
        date: today,
        claimed: false,
        progress: { enemies: 0, prisms: 0, levels: 0 },
        completedIds: [],
      };
      this.save();
    }
  }

  canClaimDailyChest() {
    return this.data.streak.lastClaimDate !== todayStamp();
  }

  claimDailyChest() {
    if (!this.canClaimDailyChest()) return null;
    const rewards = [15, 20, 25, 30, 35, 45, 60];
    const idx = this.data.streak.dayIndex % 7;
    const coins = rewards[idx];
    this.data.coins += coins;
    this.data.streak.lastClaimDate = todayStamp();
    this.data.streak.dayIndex = (idx + 1) % 7;
    this.save();
    return { day: idx + 1, coins };
  }

  recordLevelWin({ levelId, worldId, isBoss, score, stars, coinsEarned, enemiesDestroyed, prismsCollected, noHit }) {
    this.ensureDailyReset();
    const key = String(levelId);
    const prev = this.data.levels[key] || { stars: 0, bestScore: 0, noHit: false };
    const finalCoins = typeof coinsEarned === 'number' ? coinsEarned : this.computeWinCoins(levelId, stars);
    this.data.levels[key] = {
      stars: Math.max(prev.stars, stars),
      bestScore: Math.max(prev.bestScore, score),
      noHit: prev.noHit || Boolean(noHit),
    };
    if (levelId >= this.data.highestUnlocked && levelId < 100) {
      this.data.highestUnlocked = levelId + 1;
    }
    if (isBoss && !this.data.bossesDefeated.includes(worldId)) {
      this.data.bossesDefeated.push(worldId);
      this.data.bossesDefeated.sort((a, b) => a - b);
    }
    this.data.coins += finalCoins;
    this.data.totalScore += score;
    this.data.daily.progress.enemies += enemiesDestroyed;
    this.data.daily.progress.prisms += prismsCollected;
    this.data.daily.progress.levels += 1;
    this.save();
    return finalCoins;
  }

  getTotalStars() {
    return Object.values(this.data.levels).reduce((acc, l) => acc + (l.stars || 0), 0);
  }
}

export const saveStore = new SaveStore();
