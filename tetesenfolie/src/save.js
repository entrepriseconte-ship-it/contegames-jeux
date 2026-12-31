// ============================================================================
// TÊTES EN FOLIE ! — Sauvegarde Locale Persistante (100 Niveaux, 100 Têtes,
//   5 Vies dès le niveau 5 + Minuteur 5 min horloge réelle + Cadeau 30 min ∞
//   + Économie serrée : 0 pièce sur raté, 20–30 par victoire)
// ============================================================================

const SAVE_KEY = 'tetes_en_folie_save_v1';

export const MAX_LIVES = 5;
export const LIVES_MIN_LEVEL = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000;        // +1 vie toutes les 5 min (horloge réelle)
export const LIFE_COIN_COST = 100;                  // 100 pièces = +1 vie
export const UNLIMITED_2H_COST = 350;               // 350 pièces = Pass 2 h ∞
export const UNLIMITED_2H_MS = 2 * 60 * 60 * 1000;  // 2 heures
export const DAILY_GIFT_30M_MS = 30 * 60 * 1000;    // 30 minutes gratuites / jour

function todayKeyLocal(now = Date.now()) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatCountdownMs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const DEFAULT_SAVE = {
  highestUnlockedLevel: 1,
  starsByLevel: {},
  bestScoreByLevel: {},
  unlockedHeads: [1, 2, 3],
  totalHits: 0,
  bestCombo: 0,
  coins: 20,
  lives: MAX_LIVES,
  nextLifeAt: 0,
  unlimitedUntil: 0,
  dailyGiftDate: '',
  activeRunLevel: 0
};

export function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(DEFAULT_SAVE);
    const parsed = JSON.parse(raw);
    const merged = {
      ...structuredClone(DEFAULT_SAVE),
      ...parsed,
      unlockedHeads: Array.isArray(parsed.unlockedHeads) && parsed.unlockedHeads.length
        ? Array.from(new Set(parsed.unlockedHeads))
        : [1, 2, 3]
    };
    if (typeof merged.coins !== 'number' || Number.isNaN(merged.coins)) merged.coins = 20;
    if (typeof merged.lives !== 'number' || Number.isNaN(merged.lives)) merged.lives = MAX_LIVES;
    if (typeof merged.activeRunLevel !== 'number' || Number.isNaN(merged.activeRunLevel)) merged.activeRunLevel = 0;
    // Anti-contournement rechargement / fermeture brutale en pleine manche niveau 5+ :
    if (merged.activeRunLevel >= LIVES_MIN_LEVEL) {
      abandonActiveRun(merged);
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}

export function writeSave(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {}
}

export function levelUsesLives(levelNum) {
  return (Number(levelNum) || 1) >= LIVES_MIN_LEVEL;
}

export function syncLives(save, now = Date.now()) {
  if (typeof save.lives !== 'number' || Number.isNaN(save.lives)) save.lives = MAX_LIVES;
  if (typeof save.nextLifeAt !== 'number' || Number.isNaN(save.nextLifeAt)) save.nextLifeAt = 0;

  let changed = false;
  if (save.lives >= MAX_LIVES) {
    save.lives = MAX_LIVES;
    if (save.nextLifeAt !== 0) {
      save.nextLifeAt = 0;
      changed = true;
    }
  } else {
    if (save.nextLifeAt <= 0) {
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
  }

  if (changed) writeSave(save);

  const unlimitedUntil = typeof save.unlimitedUntil === 'number' ? save.unlimitedUntil : 0;
  const unlimitedRemainingMs = Math.max(0, unlimitedUntil - now);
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
    coins: save.coins || 0
  };
}

export function loseLife(save, levelNum, now = Date.now()) {
  const info = syncLives(save, now);
  if (!levelUsesLives(levelNum) || info.isUnlimited) {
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
    isUnlimited: false
  };
}

export function canStartLevel(save, levelNum, now = Date.now()) {
  const info = syncLives(save, now);
  if (!levelUsesLives(levelNum) || info.isUnlimited) return true;
  return info.lives > 0;
}

export function claimDailyGift30m(save, now = Date.now()) {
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

export function buyLifeWithCoins(save, now = Date.now()) {
  syncLives(save, now);
  if (save.lives >= MAX_LIVES) {
    return { ok: false, reason: 'full', lives: save.lives, coins: save.coins };
  }
  if ((save.coins || 0) < LIFE_COIN_COST) {
    return { ok: false, reason: 'insufficient_coins', lives: save.lives, coins: save.coins || 0 };
  }
  save.coins -= LIFE_COIN_COST;
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) save.nextLifeAt = 0;
  writeSave(save);
  return { ok: true, lives: save.lives, coins: save.coins };
}

export function buyUnlimited2hWithCoins(save, now = Date.now()) {
  syncLives(save, now);
  if ((save.coins || 0) < UNLIMITED_2H_COST) {
    return { ok: false, reason: 'insufficient_coins', coins: save.coins || 0 };
  }
  save.coins -= UNLIMITED_2H_COST;
  const base = Math.max(now, save.unlimitedUntil || 0);
  save.unlimitedUntil = base + UNLIMITED_2H_MS;
  save.lives = MAX_LIVES;
  save.nextLifeAt = 0;
  writeSave(save);
  return { ok: true, coins: save.coins, unlimitedUntil: save.unlimitedUntil };
}

export function grantLifeFromAd(save, now = Date.now()) {
  syncLives(save, now);
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) save.nextLifeAt = 0;
  writeSave(save);
  return { ok: true, lives: save.lives };
}

// Rend la vie retirée quand la partie continue grâce à la pub +10 s (ce n'était pas une vraie défaite)
export function refundLife(save, now = Date.now()) {
  syncLives(save, now);
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) save.nextLifeAt = 0;
  writeSave(save);
  return { ok: true, lives: save.lives };
}

export function markRunStarted(save, levelNum, now = Date.now()) {
  const lv = Number(levelNum) || 1;
  const info = syncLives(save, now);
  if (levelUsesLives(lv) && !info.isUnlimited) {
    save.activeRunLevel = lv;
    writeSave(save);
  } else if (save.activeRunLevel) {
    save.activeRunLevel = 0;
    writeSave(save);
  }
}

export function clearActiveRun(save) {
  if (save.activeRunLevel) {
    save.activeRunLevel = 0;
    writeSave(save);
  }
}

// Quitter vers l'accueil ou recharger en pleine partie (niv. 5+) coûte 1 vie (système hermétique)
export function abandonActiveRun(save, now = Date.now()) {
  const lv = Number(save.activeRunLevel) || 0;
  save.activeRunLevel = 0;
  if (lv >= LIVES_MIN_LEVEL) {
    return loseLife(save, lv, now);
  }
  writeSave(save);
  return { lost: false, lives: save.lives, outOfLives: false, isUnlimited: false };
}

export function recordLevelResult(save, result) {
  const next = {
    ...save,
    activeRunLevel: 0,
    starsByLevel: { ...save.starsByLevel },
    bestScoreByLevel: { ...save.bestScoreByLevel },
    unlockedHeads: Array.from(new Set(save.unlockedHeads))
  };
  next.totalHits = (next.totalHits || 0) + (result.hits || 0);
  next.bestCombo = Math.max(next.bestCombo || 0, result.maxCombo || 0);

  const lv = String(result.level);
  next.bestScoreByLevel[lv] = Math.max(next.bestScoreByLevel[lv] || 0, result.score || 0);

  // Économie serrée obligatoire : 0 pièce sur raté, 20–30 par vraie victoire !
  let coinsEarned = 0;
  let lifeLost = false;
  if (result.won) {
    coinsEarned = result.stars >= 3 ? 30 : result.stars === 2 ? 25 : 20;
    next.coins = (next.coins || 0) + coinsEarned;
    next.starsByLevel[lv] = Math.max(next.starsByLevel[lv] || 0, result.stars || 1);
    next.highestUnlockedLevel = Math.min(100, Math.max(next.highestUnlockedLevel || 1, result.level + 1));
    if (result.unlockHeadId && !next.unlockedHeads.includes(result.unlockHeadId)) {
      next.unlockedHeads.push(result.unlockHeadId);
    }
  } else {
    const loss = loseLife(next, result.level);
    lifeLost = loss.lost;
  }

  writeSave(next);
  return { save: next, coinsEarned, lifeLost };
}
