// Bille d'Évasion — Sauvegarde automatique, réglages & système 5 vies (dès niveau 5)
// Règle studio :
// - Niveaux 1 à 4 libres (zéro perte de vie pour une prise en main agréable)
// - À partir du niveau 5 : 5 vies (❤️ 5/5), minuteur réel 5 min (+1 vie même jeu fermé),
//   pièces serrées (0 sur raté, 25 première victoire, 10 rejoué ; +1 vie = 100 pièces, 2 h ∞ = 350 pièces),
//   cadeau du jour 30 min ∞ gratuit (1×/jour)
//   ET possibilité de recommencer le niveau librement sans blocage obligatoire !

const SAVE_KEY = 'bille_evasion_save_v1';
export const MAX_LIVES = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000; // 5 minutes
export const COST_ONE_LIFE = 100;
export const COST_INF_2H = 350;
export const DAILY_GIFT_MS = 30 * 60 * 1000; // 30 minutes ∞

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function defaultState() {
  return {
    unlockedLevel: 1,
    completed: {}, // { [lvl]: { bestTime, stars } }
    coins: 0,
    lives: MAX_LIVES,
    nextLifeAt: 0,
    infiniteUntil: 0,
    lastDailyGiftDate: '',
    tutorialSeen: false,
    settings: {
      lang: '',
      sensitivity: 1.0,
      deadzoneDeg: 2.0,
      touchMode: true,
      reduceMotion: false,
      musicOn: true,
      sfxOn: true,
      musicVol: 0.72,
      sfxVol: 0.85,
    }
  };
}

export class SaveManager {
  constructor() {
    this.data = this._load();
    this.tickLives();
  }

  _load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch {}
  }

  isInfiniteLives(now = Date.now()) {
    return (this.data.infiniteUntil || 0) > now;
  }

  getInfiniteRemainingMs(now = Date.now()) {
    return Math.max(0, (this.data.infiniteUntil || 0) - now);
  }

  tickLives(now = Date.now()) {
    if (this.data.lives >= MAX_LIVES) {
      this.data.lives = MAX_LIVES;
      this.data.nextLifeAt = 0;
      return;
    }
    if (!this.data.nextLifeAt) {
      this.data.nextLifeAt = now + LIFE_REGEN_MS;
      this.save();
      return;
    }
    let changed = false;
    while (this.data.lives < MAX_LIVES && now >= this.data.nextLifeAt) {
      this.data.lives++;
      changed = true;
      this.data.nextLifeAt = this.data.lives < MAX_LIVES ? this.data.nextLifeAt + LIFE_REGEN_MS : 0;
    }
    if (changed) this.save();
  }

  getNextLifeCountdownMs(now = Date.now()) {
    this.tickLives(now);
    if (this.data.lives >= MAX_LIVES || !this.data.nextLifeAt) return 0;
    return Math.max(0, this.data.nextLifeAt - now);
  }

  // Perte de vie uniquement à partir du niveau 5 (et hors vies illimitées)
  loseLife(levelNum) {
    if (levelNum < 5) return { lost: false, lives: this.data.lives, depleted: false };
    this.tickLives();
    if (this.isInfiniteLives()) return { lost: false, lives: MAX_LIVES, depleted: false };
    if (this.data.lives > 0) {
      const wasFull = this.data.lives === MAX_LIVES;
      this.data.lives = Math.max(0, this.data.lives - 1);
      if (wasFull) this.data.nextLifeAt = Date.now() + LIFE_REGEN_MS;
      this.save();
    }
    return { lost: true, lives: this.data.lives, depleted: this.data.lives <= 0 };
  }

  addLife(count = 1) {
    this.tickLives();
    this.data.lives = Math.min(MAX_LIVES, this.data.lives + count);
    if (this.data.lives >= MAX_LIVES) this.data.nextLifeAt = 0;
    this.save();
  }

  buyOneLife() {
    if (this.data.coins < COST_ONE_LIFE) return false;
    this.data.coins -= COST_ONE_LIFE;
    this.addLife(1);
    return true;
  }

  buyInfinite2h() {
    if (this.data.coins < COST_INF_2H) return false;
    this.data.coins -= COST_INF_2H;
    const base = Math.max(Date.now(), this.data.infiniteUntil || 0);
    this.data.infiniteUntil = base + 2 * 60 * 60 * 1000;
    this.data.lives = MAX_LIVES;
    this.data.nextLifeAt = 0;
    this.save();
    return true;
  }

  canClaimDailyGift() {
    return this.data.lastDailyGiftDate !== todayStr();
  }

  claimDailyGift() {
    if (!this.canClaimDailyGift()) return false;
    this.data.lastDailyGiftDate = todayStr();
    const base = Math.max(Date.now(), this.data.infiniteUntil || 0);
    this.data.infiniteUntil = base + DAILY_GIFT_MS;
    this.data.lives = MAX_LIVES;
    this.data.nextLifeAt = 0;
    this.save();
    return true;
  }

  recordWin(levelNum, elapsedSec, parTime, fallsInRun) {
    const firstClear = !this.data.completed[levelNum];
    const stars = (fallsInRun === 0 && elapsedSec <= parTime) ? 3 : (fallsInRun <= 1 ? 2 : 1);
    const prev = this.data.completed[levelNum];
    this.data.completed[levelNum] = {
      bestTime: prev ? Math.min(prev.bestTime, elapsedSec) : elapsedSec,
      stars: prev ? Math.max(prev.stars, stars) : stars
    };
    if (levelNum >= this.data.unlockedLevel && levelNum < 100) {
      this.data.unlockedLevel = levelNum + 1;
    }
    // Économie serrée : 25 pièces à la 1re victoire, 10 si rejoué, 0 en cas de raté
    const earnedCoins = firstClear ? 25 : 10;
    this.data.coins += earnedCoins;
    this.save();
    return { stars, earnedCoins, firstClear };
  }

  getTotalCompleted() {
    return Object.keys(this.data.completed).length;
  }
}
