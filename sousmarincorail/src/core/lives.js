/**
 * LE SOUS-MARIN DE CORAIL — Système 5 vies (règle permanente d'Anthony du 06/12/2026)
 * Missions 1 à 4 : libres. À partir de la mission 5 : 5 vies ❤️, -1 vie sur une vraie défaite
 * (O₂ épuisé ou coque détruite ; quitter en cours de mission ne coûte rien). +1 vie toutes les 5 min
 * (horloge réelle Date.now(), même jeu fermé), 🎁 Cadeau du jour 30 min ∞ (1 fois/jour),
 * +1 vie = 100 pièces d'or, pass 2 h ∞ = 350, pub récompensée = +1 vie.
 * Économie serrée : 0 pièce sur un raté, 20 à 30 sur une victoire. (Claude Opus 5.5)
 */
export const MAX_LIVES = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000;
export const LIFE_COIN_COST = 100;
export const UNLIMITED_2H_COST = 350;
export const UNLIMITED_2H_MS = 2 * 60 * 60 * 1000;
export const DAILY_GIFT_30M_MS = 30 * 60 * 1000;
export const LIVES_MIN_LEVEL = 5;
export const REPLAY_WIN_COINS = 5;
const STORE_KEY = 'smc_lives_v1';

function todayKeyLocal(now = Date.now()) {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function loadLivesSave() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch { s = {}; }
  if (typeof s.coins !== 'number' || Number.isNaN(s.coins) || s.coins < 0) s.coins = 0;
  return s;
}

export function storeLivesSave(save) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(save)); } catch { /* stockage plein : on continue */ }
}

/** Les vies ne comptent qu'à partir de la mission 5 (missions 1 à 4 libres). */
export function livesActiveForLevel(levelId) {
  return (Number(levelId) || 1) >= LIVES_MIN_LEVEL;
}

/** Pièces d'or d'une victoire : 20 (1 étoile), 25 (2 étoiles), 30 (3 étoiles) en 1re victoire ; 5 sur replay. Jamais rien sur un raté. */
export function coinsForVictory(stars, isReplay = false) {
  if (isReplay) return REPLAY_WIN_COINS;
  const s = Math.max(1, Math.min(3, Number(stars) || 1));
  return 15 + s * 5;
}

export function syncLives(save, now = Date.now()) {
  let changed = false;
  if (typeof save.lives !== 'number' || Number.isNaN(save.lives)) { save.lives = MAX_LIVES; changed = true; }
  if (typeof save.nextLifeAt !== 'number' || Number.isNaN(save.nextLifeAt)) { save.nextLifeAt = 0; changed = true; }
  if (typeof save.unlimitedUntil !== 'number' || Number.isNaN(save.unlimitedUntil)) { save.unlimitedUntil = 0; changed = true; }
  if (save.lives >= MAX_LIVES) {
    if (save.lives !== MAX_LIVES) { save.lives = MAX_LIVES; changed = true; }
    if (save.nextLifeAt !== 0) { save.nextLifeAt = 0; changed = true; }
  } else if (save.nextLifeAt <= 0) {
    save.nextLifeAt = now + LIFE_REGEN_MS; changed = true;
  } else if (now >= save.nextLifeAt) {
    const gained = 1 + Math.floor((now - save.nextLifeAt) / LIFE_REGEN_MS);
    save.lives = Math.min(MAX_LIVES, save.lives + gained);
    save.nextLifeAt = save.lives >= MAX_LIVES ? 0 : save.nextLifeAt + gained * LIFE_REGEN_MS;
    changed = true;
  }
  const unlimitedRemainingMs = Math.max(0, save.unlimitedUntil - now);
  return {
    changed,
    lives: save.lives,
    maxLives: MAX_LIVES,
    coins: save.coins,
    isFull: save.lives >= MAX_LIVES,
    isUnlimited: unlimitedRemainingMs > 0,
    unlimitedRemainingMs,
    msToNextLife: save.lives < MAX_LIVES && save.nextLifeAt > now ? save.nextLifeAt - now : 0,
    canClaimDailyGift: (save.dailyGiftDate || '') !== todayKeyLocal(now)
  };
}

export function canPlay(save, levelId, now = Date.now()) {
  if (!livesActiveForLevel(levelId)) return true;
  const info = syncLives(save, now);
  return info.isUnlimited || info.lives > 0;
}

export function loseLife(save, now = Date.now()) {
  const info = syncLives(save, now);
  if (info.isUnlimited) return { lost: false, outOfLives: false };
  const wasFull = save.lives >= MAX_LIVES;
  save.lives = Math.max(0, save.lives - 1);
  if (wasFull || save.nextLifeAt <= 0) save.nextLifeAt = now + LIFE_REGEN_MS;
  return { lost: true, outOfLives: save.lives <= 0 };
}

export function addCoins(save, n) {
  save.coins = Math.max(0, (Number(save.coins) || 0) + Math.max(0, Math.round(n)));
}

export function buyLifeWithCoins(save, now = Date.now()) {
  syncLives(save, now);
  if (save.lives >= MAX_LIVES) return { ok: false, reason: 'full' };
  if (save.coins < LIFE_COIN_COST) return { ok: false, reason: 'coins' };
  save.coins -= LIFE_COIN_COST;
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) save.nextLifeAt = 0;
  return { ok: true };
}

export function buyUnlimited2h(save, now = Date.now()) {
  syncLives(save, now);
  if (save.coins < UNLIMITED_2H_COST) return { ok: false, reason: 'coins' };
  save.coins -= UNLIMITED_2H_COST;
  save.unlimitedUntil = Math.max(now, save.unlimitedUntil || 0) + UNLIMITED_2H_MS;
  save.lives = MAX_LIVES;
  save.nextLifeAt = 0;
  return { ok: true };
}

export function claimDailyGift(save, now = Date.now()) {
  const today = todayKeyLocal(now);
  if ((save.dailyGiftDate || '') === today) return { ok: false, reason: 'claimed' };
  save.dailyGiftDate = today;
  save.unlimitedUntil = Math.max(now, save.unlimitedUntil || 0) + DAILY_GIFT_30M_MS;
  save.lives = MAX_LIVES;
  save.nextLifeAt = 0;
  return { ok: true };
}

/** Seconde chance (pub « +30 s O₂ & coque ») : la vie retirée à la défaite est rendue. */
export function refundLife(save, now = Date.now()) {
  syncLives(save, now);
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) save.nextLifeAt = 0;
}

export function grantLifeFromAd(save, now = Date.now()) {
  syncLives(save, now);
  if (save.lives >= MAX_LIVES) return { ok: false, reason: 'full' };
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) save.nextLifeAt = 0;
  return { ok: true };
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
