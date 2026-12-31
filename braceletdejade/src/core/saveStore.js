// Le Bracelet de Jade — Sauvegarde locale robuste (100 niveaux, 5 vies dès niv. 5 + horloge réelle 5 min, Pass 2h ∞, Cadeau 30 min ∞, économie serrée, 31 langues, âge & RGPD)
const STORAGE_KEY = 'cgs_bracelet_de_jade_v1';

export const MAX_LIVES = 5;
export const LIVES_START_LEVEL = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000;          // +1 vie gratuite toutes les 5 minutes réelles
export const LIFE_BUY_COST = 100;                     // +1 vie = 100 éclats de jade
export const PASS_2H_COST = 350;                      // Pass 2 h vies illimitées = 350 éclats
export const PASS_2H_MS = 2 * 60 * 60 * 1000;         // 2 heures
export const DAILY_UNLIMITED_MS = 30 * 60 * 1000;     // Cadeau du jour : 30 min vies illimitées (1x/jour)

const DEFAULT_STATE = {
  version: 2,
  lang: null,
  ageGroup: null,        // 'under13' | '13plus'
  gdprConsent: null,     // 'accepted' | 'essential'
  unlockedLevel: 1,
  selectedLevel: 1,
  stars: {},             // { [levelId]: 1|2|3 }
  bestTimes: {},         // { [levelId]: seconds }
  jadeShards: 0,
  unlockedBracelets: ['jade'],
  equippedBracelet: 'jade',
  dailyCompletedDate: null,
  dailyBestTime: null,
  streakDay: 0,          // 0..7
  lastClaimDate: null,
  // Système 5 vies (dès niveau 5) — horloge réelle Date.now()
  lives: MAX_LIVES,
  lastLifeRegenAt: null,
  unlimitedLivesUntil: 0,
  dailyUnlimitedDate: null,
  musicEnabled: true,
  sfxEnabled: true,
  musicVolume: 0.55,
  sfxVolume: 0.80,
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const merged = {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      stars: { ...(parsed.stars || {}) },
      bestTimes: { ...(parsed.bestTimes || {}) },
      unlockedBracelets: Array.isArray(parsed.unlockedBracelets) && parsed.unlockedBracelets.length
        ? Array.from(new Set(['jade', ...parsed.unlockedBracelets]))
        : ['jade'],
    };
    if (typeof merged.lives !== 'number' || Number.isNaN(merged.lives)) {
      merged.lives = MAX_LIVES;
    } else {
      merged.lives = Math.max(0, Math.min(MAX_LIVES, Math.floor(merged.lives)));
    }
    if (typeof merged.unlimitedLivesUntil !== 'number' || Number.isNaN(merged.unlimitedLivesUntil)) {
      merged.unlimitedLivesUntil = 0;
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function getState() {
  return state;
}

export function updateState(patch) {
  Object.assign(state, patch);
  saveState();
  return state;
}

export function getTodayKey(now = Date.now()) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// ==================== SYSTÈME 5 VIES DÈS LE NIVEAU 5 (HORLOGE RÉELLE) ====================

export function levelUsesLives(levelOrId) {
  if (levelOrId && typeof levelOrId === 'object') {
    if (levelOrId.isDaily) return false;
    return (Number(levelOrId.id) || 1) >= LIVES_START_LEVEL;
  }
  return (Number(levelOrId) || 1) >= LIVES_START_LEVEL;
}

function computeLifeStatus(now = Date.now()) {
  const unlimitedRemainingMs = Math.max(0, (Number(state.unlimitedLivesUntil) || 0) - now);
  const isUnlimited = unlimitedRemainingMs > 0;
  const nextLifeInMs = state.lives < MAX_LIVES && state.lastLifeRegenAt
    ? Math.max(0, LIFE_REGEN_MS - Math.max(0, now - state.lastLifeRegenAt))
    : 0;
  return {
    lives: state.lives,
    maxLives: MAX_LIVES,
    isUnlimited,
    unlimitedRemainingMs,
    nextLifeInMs,
    canClaimDailyUnlimited: state.dailyUnlimitedDate !== getTodayKey(now),
    shards: state.jadeShards,
  };
}

export function syncLives(now = Date.now()) {
  let changed = false;
  if (state.lives >= MAX_LIVES) {
    if (state.lives !== MAX_LIVES || state.lastLifeRegenAt !== null) {
      state.lives = MAX_LIVES;
      state.lastLifeRegenAt = null;
      changed = true;
    }
  } else {
    if (!state.lastLifeRegenAt || typeof state.lastLifeRegenAt !== 'number' || state.lastLifeRegenAt > now) {
      state.lastLifeRegenAt = now;
      changed = true;
    } else {
      const elapsed = now - state.lastLifeRegenAt;
      const gained = Math.floor(elapsed / LIFE_REGEN_MS);
      if (gained > 0) {
        state.lives = Math.min(MAX_LIVES, state.lives + gained);
        state.lastLifeRegenAt = state.lives >= MAX_LIVES
          ? null
          : state.lastLifeRegenAt + gained * LIFE_REGEN_MS;
        changed = true;
      }
    }
  }
  if (changed) saveState();
  return computeLifeStatus(now);
}

export function getLifeStatus(now = Date.now()) {
  return syncLives(now);
}

export function canPlayLevel(levelOrId, now = Date.now()) {
  if (!levelUsesLives(levelOrId)) return true;
  const st = syncLives(now);
  return st.isUnlimited || st.lives > 0;
}

export function consumeLifeOnDefeat(levelOrId, now = Date.now()) {
  if (!levelUsesLives(levelOrId)) {
    return { consumed: false, freeLevel: true, status: syncLives(now) };
  }
  const before = syncLives(now);
  if (before.isUnlimited) {
    return { consumed: false, unlimited: true, status: before };
  }
  if (state.lives > 0) {
    const wasFull = state.lives >= MAX_LIVES;
    state.lives = Math.max(0, state.lives - 1);
    if (wasFull || !state.lastLifeRegenAt) {
      state.lastLifeRegenAt = now;
    }
    saveState();
  }
  return { consumed: true, status: computeLifeStatus(now) };
}

export function buyOneLife(now = Date.now()) {
  syncLives(now);
  if (state.lives >= MAX_LIVES) return { ok: false, reason: 'full', status: computeLifeStatus(now) };
  if (state.jadeShards < LIFE_BUY_COST) return { ok: false, reason: 'shards', status: computeLifeStatus(now) };
  state.jadeShards -= LIFE_BUY_COST;
  state.lives = Math.min(MAX_LIVES, state.lives + 1);
  if (state.lives >= MAX_LIVES) state.lastLifeRegenAt = null;
  saveState();
  return { ok: true, status: computeLifeStatus(now) };
}

export function buyUnlimitedPass2h(now = Date.now()) {
  syncLives(now);
  if (state.jadeShards < PASS_2H_COST) return { ok: false, reason: 'shards', status: computeLifeStatus(now) };
  state.jadeShards -= PASS_2H_COST;
  const base = Math.max(now, Number(state.unlimitedLivesUntil) || 0);
  state.unlimitedLivesUntil = base + PASS_2H_MS;
  saveState();
  return { ok: true, status: computeLifeStatus(now) };
}

export function grantRewardedLife(now = Date.now()) {
  syncLives(now);
  state.lives = Math.min(MAX_LIVES, state.lives + 1);
  if (state.lives >= MAX_LIVES) state.lastLifeRegenAt = null;
  saveState();
  return { ok: true, status: computeLifeStatus(now) };
}

export function claimDailyUnlimitedGift(now = Date.now()) {
  syncLives(now);
  const today = getTodayKey(now);
  if (state.dailyUnlimitedDate === today) {
    return { ok: false, reason: 'claimed', status: computeLifeStatus(now) };
  }
  state.dailyUnlimitedDate = today;
  const base = Math.max(now, Number(state.unlimitedLivesUntil) || 0);
  state.unlimitedLivesUntil = base + DAILY_UNLIMITED_MS;
  saveState();
  return { ok: true, status: computeLifeStatus(now) };
}

// ==================== PROGRESSION & ÉCONOMIE SERRÉE ====================

export function recordLevelVictory(levelId, starsEarned, elapsedSec, isDaily = false) {
  const today = getTodayKey();
  const clampedStars = Math.max(1, Math.min(3, Math.round(Number(starsEarned) || 1)));

  if (isDaily) {
    const firstToday = state.dailyCompletedDate !== today;
    state.dailyCompletedDate = today;
    if (!state.dailyBestTime || elapsedSec < state.dailyBestTime) {
      state.dailyBestTime = Math.round(elapsedSec * 10) / 10;
    }
    // Économie serrée : 30 éclats 1re réussite du jour, 5 en replay
    const reward = firstToday ? 30 : 0; // rejouer le défi déjà réussi aujourd'hui ne rapporte rien
    state.jadeShards += reward;
    saveState();
    return { reward, firstClear: firstToday };
  }

  const prevStars = state.stars[levelId] || 0;
  const firstClear = prevStars === 0;
  if (clampedStars > prevStars) state.stars[levelId] = clampedStars;
  if (!state.bestTimes[levelId] || elapsedSec < state.bestTimes[levelId]) {
    state.bestTimes[levelId] = Math.round(elapsedSec * 10) / 10;
  }
  if (levelId >= state.unlockedLevel && levelId < 100) {
    state.unlockedLevel = levelId + 1;
  }
  state.selectedLevel = Math.min(100, Math.max(state.selectedLevel, levelId + 1));

  // Économie serrée : 20-30 éclats sur 1re victoire (20=1★, 25=2★, 30=3★), 0 sur défaite.
  // Rejouer un niveau déjà fini : 5 éclats SEULEMENT si on améliore ses étoiles (sinon 0 → pas de « ferme à éclats » sur les niveaux 1-4 gratuits).
  const reward = firstClear ? (15 + clampedStars * 5) : (clampedStars > prevStars ? 5 : 0);
  state.jadeShards += reward;
  saveState();
  return { reward, firstClear };
}

export function getTotalStars() {
  return Object.values(state.stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
}

export function canClaimDailyGift() {
  return state.lastClaimDate !== getTodayKey();
}

export const DAILY_REWARDS = [15, 20, 25, 30, 35, 45, 60];

export function claimDailyGift() {
  const today = getTodayKey();
  if (state.lastClaimDate === today) return null;
  const nextDay = (state.streakDay % 7) + 1;
  const amount = DAILY_REWARDS[nextDay - 1] || 15;
  state.streakDay = nextDay;
  state.lastClaimDate = today;
  state.jadeShards += amount;
  saveState();
  return { day: nextDay, amount };
}

export function unlockOrEquipBracelet(bracelet) {
  if (state.unlockedBracelets.includes(bracelet.id)) {
    state.equippedBracelet = bracelet.id;
    saveState();
    return { ok: true, action: 'equipped' };
  }
  if (state.jadeShards < bracelet.cost) {
    return { ok: false, reason: 'shards' };
  }
  state.jadeShards -= bracelet.cost;
  state.unlockedBracelets.push(bracelet.id);
  state.equippedBracelet = bracelet.id;
  saveState();
  return { ok: true, action: 'unlocked' };
}
