/**
 * Sauvegarde locale robuste V3.1 — Le Cirque du Dernier Fil
 * 100 Numéros, 31 langues, Règle permanente 5 vies dès le N°5 (horloge réelle +5 min,
 * cadeau du jour 30 min ∞, pass 2 h ∞ = 350 pièces, +1 vie = 100 pièces) & économie serrée.
 */

import { DEFAULT_SETTINGS } from './config.js';

const STORAGE_KEY = 'cgs_cirque_dernier_fil_v3';
const LEGACY_KEY = 'cgs_cirque_dernier_fil_v22';
const TOTAL_ACTS = 100;

export const MAX_LIVES = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000; // +1 vie gratuite toutes les 5 minutes
export const LIFE_COIN_COST = 25; // +1 vie = 25 pièces
export const UNLIMITED_2H_COST = 350; // Pass 2 h ∞ = 350 pièces
export const UNLIMITED_2H_MS = 2 * 60 * 60 * 1000; // 2 heures
export const DAILY_GIFT_30M_MS = 30 * 60 * 1000; // Cadeau du jour : 30 min ∞ gratuites
export const LIVES_MIN_ACT = 5; // N°1 à N°4 libres ; 5 vies dès le N°5

export function todayKeyLocal(now = Date.now()) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function safeGetItem(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key, val) {
  try {
    window.localStorage.setItem(key, val);
    return true;
  } catch {
    return false;
  }
}

export function makeActSave() {
  return {
    playedCount: 0,
    completedCount: 0,
    bestScore: 0,
    bestTimeSec: null,
    bestStars: 0,
    lastFalls: 0,
  };
}

export function loadSave() {
  const emptyActs = Array.from({ length: TOTAL_ACTS }, () => makeActSave());
  const base = {
    settings: { ...DEFAULT_SETTINGS },
    currentAct: 0,
    coins: 0,
    lives: MAX_LIVES,
    nextLifeAt: 0,
    unlimitedUntil: 0,
    dailyGiftDate: '',
    acts: emptyActs,
    numero1: emptyActs[0],
  };

  const raw = safeGetItem(STORAGE_KEY) || safeGetItem(LEGACY_KEY);
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw);
    const acts = Array.from({ length: TOTAL_ACTS }, (_, i) => ({
      ...makeActSave(),
      ...(parsed.acts?.[i] || {}),
    }));
    const currentAct = typeof parsed.currentAct === 'number'
      ? Math.max(0, Math.min(TOTAL_ACTS - 1, Math.floor(parsed.currentAct) || 0))
      : 0;
    const coins = typeof parsed.coins === 'number' && Number.isFinite(parsed.coins)
      ? Math.max(0, Math.floor(parsed.coins))
      : 0;
    const lives = typeof parsed.lives === 'number' && Number.isFinite(parsed.lives)
      ? Math.max(0, Math.min(MAX_LIVES, Math.floor(parsed.lives)))
      : MAX_LIVES;
    const nextLifeAt = typeof parsed.nextLifeAt === 'number' && Number.isFinite(parsed.nextLifeAt)
      ? Math.max(0, parsed.nextLifeAt)
      : 0;
    const unlimitedUntil = typeof parsed.unlimitedUntil === 'number' && Number.isFinite(parsed.unlimitedUntil)
      ? Math.max(0, parsed.unlimitedUntil)
      : 0;
    const dailyGiftDate = typeof parsed.dailyGiftDate === 'string' ? parsed.dailyGiftDate : '';

    return {
      settings: { ...base.settings, ...(parsed.settings || {}) },
      currentAct,
      coins,
      lives,
      nextLifeAt,
      unlimitedUntil,
      dailyGiftDate,
      acts,
      numero1: acts[0],
    };
  } catch {
    return base;
  }
}

export function writeSave(state) {
  state.numero1 = state.acts[0];
  return safeSetItem(STORAGE_KEY, JSON.stringify(state));
}

/**
 * Indique si le numéro (index 0-based) applique la règle des 5 vies (N°5 et +).
 * N°1 à N°4 (indices 0..3) sont 100 % libres.
 */
export function actUsesLives(actIndex) {
  return (actIndex + 1) >= LIVES_MIN_ACT;
}

/**
 * Synchronise les vies avec l'horloge réelle (Date.now(), continue même jeu fermé).
 * +1 vie gratuite toutes les 5 minutes jusqu'à 5/5.
 */
export function syncLives(save, now = Date.now()) {
  if (typeof save.lives !== 'number' || Number.isNaN(save.lives)) save.lives = MAX_LIVES;
  if (typeof save.nextLifeAt !== 'number' || Number.isNaN(save.nextLifeAt)) save.nextLifeAt = 0;
  if (typeof save.unlimitedUntil !== 'number' || Number.isNaN(save.unlimitedUntil)) save.unlimitedUntil = 0;
  if (typeof save.coins !== 'number' || Number.isNaN(save.coins)) save.coins = 0;

  let changed = false;
  if (save.lives >= MAX_LIVES) {
    save.lives = MAX_LIVES;
    if (save.nextLifeAt !== 0) {
      save.nextLifeAt = 0;
      changed = true;
    }
  } else if (save.nextLifeAt <= 0) {
    save.nextLifeAt = now + LIFE_REGEN_MS;
    changed = true;
  } else if (now >= save.nextLifeAt) {
    const gained = 1 + Math.floor((now - save.nextLifeAt) / LIFE_REGEN_MS);
    save.lives = Math.min(MAX_LIVES, save.lives + gained);
    if (save.lives >= MAX_LIVES) {
      save.nextLifeAt = 0;
    } else {
      save.nextLifeAt = save.nextLifeAt + gained * LIFE_REGEN_MS;
    }
    changed = true;
  }

  if (changed) writeSave(save);

  const unlimitedRemainingMs = Math.max(0, save.unlimitedUntil - now);
  const isUnlimited = unlimitedRemainingMs > 0;
  const canClaimDailyGift = (save.dailyGiftDate || '') !== todayKeyLocal(now);
  const msToNextLife = save.lives < MAX_LIVES && save.nextLifeAt > now
    ? Math.max(0, save.nextLifeAt - now)
    : 0;

  return {
    lives: save.lives,
    maxLives: MAX_LIVES,
    msToNextLife,
    isFull: save.lives >= MAX_LIVES,
    isUnlimited,
    unlimitedRemainingMs,
    canClaimDailyGift,
    coins: save.coins,
  };
}

/**
 * Retire 1 vie UNIQUEMENT sur une vraie défaite à partir du numéro 5 (hors pass illimité).
 * Quitter / pause / recommencer depuis la pause ne retire jamais de vie.
 */
export function loseLifeForAct(save, actIndex, now = Date.now()) {
  const info = syncLives(save, now);
  if (!actUsesLives(actIndex) || info.isUnlimited) {
    return { lost: false, lives: info.lives, outOfLives: false, isUnlimited: info.isUnlimited };
  }
  const wasFull = save.lives >= MAX_LIVES;
  save.lives = Math.max(0, save.lives - 1);
  if (wasFull || save.nextLifeAt <= 0) {
    save.nextLifeAt = now + LIFE_REGEN_MS;
  }
  writeSave(save);
  return {
    lost: true,
    lives: save.lives,
    outOfLives: save.lives <= 0,
    isUnlimited: false,
  };
}

/**
 * Économie serrée obligatoire :
 * - 0 pièce sur raté / défaite
 * - 20–30 pièces sur 1re victoire (20 pour 1★, 25 pour 2★, 30 pour 3★)
 * - 5 pièces sur replay (numéro déjà complété)
 */
export function awardCoinsForVictory(save, actIndex, stars) {
  const actSave = save.acts?.[actIndex];
  const isFirstWin = !actSave || actSave.completedCount === 0;
  const clampedStars = Math.max(1, Math.min(3, stars || 1));
  const earned = isFirstWin ? (15 + clampedStars * 5) : 5;
  save.coins = Math.max(0, (save.coins || 0) + earned);
  writeSave(save);
  return { earned, isFirstWin, totalCoins: save.coins };
}

export function buyLifeWithCoins(save, now = Date.now()) {
  syncLives(save, now);
  if (save.lives >= MAX_LIVES) {
    return { ok: false, reason: 'full', lives: save.lives, coins: save.coins };
  }
  if (save.coins < LIFE_COIN_COST) {
    return { ok: false, reason: 'insufficient_coins', lives: save.lives, coins: save.coins };
  }
  save.coins -= LIFE_COIN_COST;
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) save.nextLifeAt = 0;
  writeSave(save);
  return { ok: true, lives: save.lives, coins: save.coins };
}

export function buyUnlimited2hWithCoins(save, now = Date.now()) {
  syncLives(save, now);
  if (save.coins < UNLIMITED_2H_COST) {
    return { ok: false, reason: 'insufficient_coins', coins: save.coins };
  }
  save.coins -= UNLIMITED_2H_COST;
  const base = Math.max(now, save.unlimitedUntil || 0);
  save.unlimitedUntil = base + UNLIMITED_2H_MS;
  save.lives = MAX_LIVES;
  save.nextLifeAt = 0;
  writeSave(save);
  return { ok: true, coins: save.coins, unlimitedUntil: save.unlimitedUntil };
}

export function claimDailyGift30m(save, now = Date.now()) {
  syncLives(save, now);
  const today = todayKeyLocal(now);
  if ((save.dailyGiftDate || '') === today) {
    return { ok: false, reason: 'already_claimed' };
  }
  save.dailyGiftDate = today;
  const base = Math.max(now, save.unlimitedUntil || 0);
  save.unlimitedUntil = base + DAILY_GIFT_30M_MS;
  save.lives = MAX_LIVES;
  save.nextLifeAt = 0;
  writeSave(save);
  return { ok: true, unlimitedUntil: save.unlimitedUntil };
}

export function grantLifeFromAd(save, now = Date.now()) {
  syncLives(save, now);
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) save.nextLifeAt = 0;
  writeSave(save);
  return { ok: true, lives: save.lives };
}
