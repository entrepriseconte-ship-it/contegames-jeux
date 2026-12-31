/**
 * L'EFFET DOMINO — Système 5 vies (règle permanente d'Anthony du 06/12/2026, façon Candy Crush)
 * Niveaux 1 à 4 : libres. À partir du niveau 5 : 5 vies ❤️, -1 vie sur une vraie défaite
 * (chaîne lancée qui échoue ; quitter, recommencer ou annuler avant de lancer ne coûte rien).
 * +1 vie toutes les 5 min (horloge réelle Date.now(), même jeu fermé), 🎁 Cadeau du jour 30 min ∞ (1 fois/jour),
 * +1 vie = 100 pièces, pass 2 h ∞ = 350 pièces, pub récompensée = +1 vie.
 * Économie serrée : 0 pièce sur un raté, 20 à 30 sur une victoire. (Claude Opus 5.5)
 * Les pièces restent dans la sauvegarde principale du jeu (save.data.coins) : ce module ne garde que les vies.
 */
export const MAX_LIVES = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000;
export const LIFE_COIN_COST = 100;
export const UNLIMITED_2H_COST = 350;
export const UNLIMITED_2H_MS = 2 * 60 * 60 * 1000;
export const DAILY_GIFT_30M_MS = 30 * 60 * 1000;
export const LIVES_MIN_LEVEL = 5;
const STORE_KEY = 'conte_leffet_domino_lives_v1';

function todayKeyLocal(now = Date.now()) {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export class LivesManager {
  constructor(saveManager) {
    this.save = saveManager; // pièces = this.save.data.coins
    this.s = {};
    try { this.s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch { this.s = {}; }
    this.sync();
  }

  store() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(this.s)); } catch { /* stockage plein : on continue */ }
  }

  get coins() { return Math.max(0, Number(this.save.data.coins) || 0); }

  /** Les vies ne comptent qu'à partir du niveau 5 (niveaux 1 à 4 libres). */
  static activeForLevel(levelId) { return (Number(levelId) || 1) >= LIVES_MIN_LEVEL; }

  /** Pièces d'une victoire : 20 (1 couronne), 25 (2), 30 (3). Jamais rien sur un raté. */
  static coinsForVictory(crowns) {
    const c = Math.max(1, Math.min(3, Number(crowns) || 1));
    return 15 + c * 5;
  }

  sync(now = Date.now()) {
    const s = this.s;
    let changed = false;
    if (typeof s.lives !== 'number' || Number.isNaN(s.lives)) { s.lives = MAX_LIVES; changed = true; }
    if (typeof s.nextLifeAt !== 'number' || Number.isNaN(s.nextLifeAt)) { s.nextLifeAt = 0; changed = true; }
    if (typeof s.unlimitedUntil !== 'number' || Number.isNaN(s.unlimitedUntil)) { s.unlimitedUntil = 0; changed = true; }
    if (s.lives >= MAX_LIVES) {
      if (s.lives !== MAX_LIVES) { s.lives = MAX_LIVES; changed = true; }
      if (s.nextLifeAt !== 0) { s.nextLifeAt = 0; changed = true; }
    } else if (s.nextLifeAt <= 0) {
      s.nextLifeAt = now + LIFE_REGEN_MS; changed = true;
    } else if (now >= s.nextLifeAt) {
      const gained = 1 + Math.floor((now - s.nextLifeAt) / LIFE_REGEN_MS);
      s.lives = Math.min(MAX_LIVES, s.lives + gained);
      s.nextLifeAt = s.lives >= MAX_LIVES ? 0 : s.nextLifeAt + gained * LIFE_REGEN_MS;
      changed = true;
    }
    if (changed) this.store();
    const unlimitedRemainingMs = Math.max(0, s.unlimitedUntil - now);
    return {
      lives: s.lives,
      maxLives: MAX_LIVES,
      coins: this.coins,
      isFull: s.lives >= MAX_LIVES,
      isUnlimited: unlimitedRemainingMs > 0,
      unlimitedRemainingMs,
      msToNextLife: s.lives < MAX_LIVES && s.nextLifeAt > now ? s.nextLifeAt - now : 0,
      canClaimDailyGift: (s.dailyGiftDate || '') !== todayKeyLocal(now)
    };
  }

  canPlay(levelId, now = Date.now()) {
    if (!LivesManager.activeForLevel(levelId)) return true;
    const info = this.sync(now);
    return info.isUnlimited || info.lives > 0;
  }

  loseLife(now = Date.now()) {
    const info = this.sync(now);
    if (info.isUnlimited) return { lost: false, outOfLives: false };
    const s = this.s;
    const wasFull = s.lives >= MAX_LIVES;
    s.lives = Math.max(0, s.lives - 1);
    if (wasFull || s.nextLifeAt <= 0) s.nextLifeAt = now + LIFE_REGEN_MS;
    this.store();
    return { lost: true, outOfLives: s.lives <= 0 };
  }

  _spendCoins(n) {
    if (this.coins < n) return false;
    this.save.data.coins = this.coins - n;
    this.save.save();
    return true;
  }

  _addLife() {
    this.s.lives = Math.min(MAX_LIVES, this.s.lives + 1);
    if (this.s.lives >= MAX_LIVES) this.s.nextLifeAt = 0;
    this.store();
  }

  buyLifeWithCoins(now = Date.now()) {
    const info = this.sync(now);
    if (info.isFull) return { ok: false, reason: 'full' };
    if (!this._spendCoins(LIFE_COIN_COST)) return { ok: false, reason: 'coins' };
    this._addLife();
    return { ok: true };
  }

  buyUnlimited2h(now = Date.now()) {
    this.sync(now);
    if (!this._spendCoins(UNLIMITED_2H_COST)) return { ok: false, reason: 'coins' };
    this.s.unlimitedUntil = Math.max(now, this.s.unlimitedUntil || 0) + UNLIMITED_2H_MS;
    this.s.lives = MAX_LIVES;
    this.s.nextLifeAt = 0;
    this.store();
    return { ok: true };
  }

  claimDailyGift(now = Date.now()) {
    const today = todayKeyLocal(now);
    if ((this.s.dailyGiftDate || '') === today) return { ok: false, reason: 'claimed' };
    this.s.dailyGiftDate = today;
    this.s.unlimitedUntil = Math.max(now, this.s.unlimitedUntil || 0) + DAILY_GIFT_30M_MS;
    this.s.lives = MAX_LIVES;
    this.s.nextLifeAt = 0;
    this.store();
    return { ok: true };
  }

  grantLifeFromAd(now = Date.now()) {
    const info = this.sync(now);
    if (info.isFull) return { ok: false, reason: 'full' };
    this._addLife();
    return { ok: true };
  }
}

export function formatMs(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
