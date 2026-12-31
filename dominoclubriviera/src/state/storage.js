/**
 * Domino Club — Riviera 1962
 * Local persistence (100% offline, zero account required).
 * Includes Permanent Studio 5-Lives + 5-Min Real-Clock Timer + Tight Coin Economy (active from Challenge 5).
 */

const STORAGE_KEY = 'domino_club_riviera_1962_v1';

export const MAX_LIVES = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000; // +1 vie gratuite toutes les 5 minutes (horloge réelle)
export const LIFE_COIN_COST = 100; // +1 vie immédiate = 100 jetons
export const UNLIMITED_2H_COST = 350; // Pass 2 h vies illimitées = 350 jetons
export const UNLIMITED_2H_MS = 2 * 60 * 60 * 1000; // 2 heures
export const DAILY_GIFT_30M_MS = 30 * 60 * 1000; // Cadeau du jour : 30 min ∞ gratuites (1x/jour)
export const LIVES_MIN_CHALLENGE = 5; // Défis 1 à 4 libres — vies actives à partir du défi 5
export const REPLAY_WIN_TOKENS = 5; // Replay d'un défi déjà gagné = 5 jetons (économie serrée)

function todayKeyLocal(now = Date.now()) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const DEFAULT_SAVE = {
  version: 2,
  lang: /^fr/i.test(navigator.language) ? 'fr-FR' : 'en-US',
  woodId: 'maple',
  unlockedWoods: ['maple'],
  trialWood: null, // { id, remainingMatches }
  musicEnabled: true,
  sfxEnabled: true,
  showDigits: false,
  highestChallengeUnlocked: 1,
  completedChallenges: [],
  opponentStats: {}, // { [id]: { wins, losses, bestMargin } }
  dailySolved: {}, // { [puzzleId]: { solvedAt, moves } }
  dailyStreak: 0,
  totalMatches: 0,
  totalWins: 0,
  sessionsCount: 0,
  activePlaySeconds: 0,
  lastInterstitialAt: 0,
  // Tight economy & 5-lives system (from Challenge 5)
  tokens: 20,
  lives: MAX_LIVES,
  nextLifeAt: 0,
  unlimitedUntil: 0,
  dailyGiftDate: '',
};

export function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_SAVE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_SAVE),
      ...parsed,
      tokens: typeof parsed.tokens === 'number' && !Number.isNaN(parsed.tokens) ? Math.max(0, Math.floor(parsed.tokens)) : DEFAULT_SAVE.tokens,
      lives: typeof parsed.lives === 'number' && !Number.isNaN(parsed.lives) ? Math.max(0, Math.min(MAX_LIVES, Math.floor(parsed.lives))) : MAX_LIVES,
      nextLifeAt: typeof parsed.nextLifeAt === 'number' && !Number.isNaN(parsed.nextLifeAt) ? parsed.nextLifeAt : 0,
      unlimitedUntil: typeof parsed.unlimitedUntil === 'number' && !Number.isNaN(parsed.unlimitedUntil) ? parsed.unlimitedUntil : 0,
      dailyGiftDate: typeof parsed.dailyGiftDate === 'string' ? parsed.dailyGiftDate : '',
      unlockedWoods: Array.isArray(parsed.unlockedWoods) && parsed.unlockedWoods.length
        ? Array.from(new Set(['maple', ...parsed.unlockedWoods]))
        : ['maple'],
      completedChallenges: Array.isArray(parsed.completedChallenges) ? parsed.completedChallenges : [],
      opponentStats: parsed.opponentStats && typeof parsed.opponentStats === 'object' ? parsed.opponentStats : {},
      dailySolved: parsed.dailySolved && typeof parsed.dailySolved === 'object' ? parsed.dailySolved : {},
    };
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}

export function persistSave(save) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore private mode / quota errors
  }
}

/**
 * Tight studio coin economy:
 * - 0 coins on defeat
 * - 20 to 30 coins on 1st genuine victory of a challenge (based on winning margin)
 * - 5 coins on replay victory of an already completed challenge
 */
export function computeMatchWinTokens(won, playerScore, opponentScore, isReplay = false) {
  if (!won) return 0;
  if (isReplay) return REPLAY_WIN_TOKENS;
  const margin = Math.max(0, (playerScore || 0) - (opponentScore || 0));
  return Math.min(30, 20 + Math.floor(margin / 6));
}

export function recordMatchOutcome(save, { opponentId, challengeId, won, playerScore, opponentScore }) {
  save.totalMatches += 1;
  if (won) save.totalWins += 1;

  const isReplay = Boolean(challengeId && save.completedChallenges.includes(challengeId));
  const earnedTokens = computeMatchWinTokens(won, playerScore, opponentScore, isReplay);
  save.tokens = (save.tokens || 0) + earnedTokens;

  const key = String(opponentId);
  if (!save.opponentStats[key]) {
    save.opponentStats[key] = { wins: 0, losses: 0, bestMargin: 0 };
  }
  const st = save.opponentStats[key];
  if (won) {
    st.wins += 1;
    st.bestMargin = Math.max(st.bestMargin, playerScore - opponentScore);
    if (challengeId && !save.completedChallenges.includes(challengeId)) {
      save.completedChallenges.push(challengeId);
    }
    if (challengeId && challengeId >= save.highestChallengeUnlocked && challengeId < 100) {
      save.highestChallengeUnlocked = challengeId + 1;
    }
  } else {
    st.losses += 1;
  }

  // Unlock wood essences progressively through wins (100% cosmetic, zero pay-to-win)
  if (save.totalWins >= 3 && !save.unlockedWoods.includes('beech')) {
    save.unlockedWoods.push('beech');
  }
  if (save.totalWins >= 10 && !save.unlockedWoods.includes('cherry')) {
    save.unlockedWoods.push('cherry');
  }
  if (save.totalWins >= 25 && !save.unlockedWoods.includes('walnut')) {
    save.unlockedWoods.push('walnut');
  }

  // Decrement rewarded trial if active
  if (save.trialWood && save.trialWood.remainingMatches > 0) {
    save.trialWood.remainingMatches -= 1;
    if (save.trialWood.remainingMatches <= 0) {
      if (!save.unlockedWoods.includes(save.woodId)) {
        save.woodId = 'maple';
      }
      save.trialWood = null;
    }
  }

  persistSave(save);
  return earnedTokens;
}

// ============================================================================
// 5 LIVES + 5-MINUTE REAL-CLOCK TIMER (ACTIVE FROM CHALLENGE 5)
// ============================================================================

export function challengeUsesLives(challengeId) {
  return Number(challengeId || 1) >= LIVES_MIN_CHALLENGE;
}

export function syncLives(save, now = Date.now()) {
  if (typeof save.lives !== 'number' || Number.isNaN(save.lives)) {
    save.lives = MAX_LIVES;
  }
  if (typeof save.nextLifeAt !== 'number' || Number.isNaN(save.nextLifeAt)) {
    save.nextLifeAt = 0;
  }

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

  if (changed) persistSave(save);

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
    tokens: save.tokens || 0,
  };
}

export function loseLifeForChallenge(save, challengeId, now = Date.now()) {
  const info = syncLives(save, now);
  if (!challengeUsesLives(challengeId) || info.isUnlimited) {
    return {
      lost: false,
      lives: info.lives,
      outOfLives: false,
      isUnlimited: info.isUnlimited,
    };
  }
  const wasFull = save.lives >= MAX_LIVES;
  save.lives = Math.max(0, save.lives - 1);
  if (wasFull || save.nextLifeAt <= 0) {
    save.nextLifeAt = now + LIFE_REGEN_MS;
  }
  persistSave(save);
  return {
    lost: true,
    lives: save.lives,
    outOfLives: save.lives <= 0,
    isUnlimited: false,
  };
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
  persistSave(save);
  return { ok: true, unlimitedUntil: save.unlimitedUntil };
}

export function buyLifeWithTokens(save, now = Date.now()) {
  syncLives(save, now);
  if (save.lives >= MAX_LIVES) {
    return { ok: false, reason: 'full', lives: save.lives, tokens: save.tokens || 0 };
  }
  if ((save.tokens || 0) < LIFE_COIN_COST) {
    return { ok: false, reason: 'insufficient_tokens', lives: save.lives, tokens: save.tokens || 0 };
  }
  save.tokens -= LIFE_COIN_COST;
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) {
    save.nextLifeAt = 0;
  }
  persistSave(save);
  return { ok: true, lives: save.lives, tokens: save.tokens };
}

export function buyUnlimited2hWithTokens(save, now = Date.now()) {
  syncLives(save, now);
  if ((save.tokens || 0) < UNLIMITED_2H_COST) {
    return { ok: false, reason: 'insufficient_tokens', tokens: save.tokens || 0 };
  }
  save.tokens -= UNLIMITED_2H_COST;
  const base = Math.max(now, save.unlimitedUntil || 0);
  save.unlimitedUntil = base + UNLIMITED_2H_MS;
  save.lives = MAX_LIVES;
  save.nextLifeAt = 0;
  persistSave(save);
  return { ok: true, tokens: save.tokens, unlimitedUntil: save.unlimitedUntil };
}

export function grantLifeFromAd(save, now = Date.now()) {
  syncLives(save, now);
  save.lives = Math.min(MAX_LIVES, save.lives + 1);
  if (save.lives >= MAX_LIVES) {
    save.nextLifeAt = 0;
  }
  persistSave(save);
  return { ok: true, lives: save.lives };
}
