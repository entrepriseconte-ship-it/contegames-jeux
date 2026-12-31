/**
 * Domino Club — Riviera 1962
 * Main Application Controller (ES Modules, 4K HiDPI Canvas 2D, 60 FPS, 100% Offline).
 */

import { createStoreReview } from './platform/storeReview.js';
const storeReview = createStoreReview('domino_club_riviera');
if (typeof window !== 'undefined') window.__CONTE_STORE_REVIEW__ = storeReview;

import {
  createMatchState,
  startNextRound,
  getLegalMoves,
  getLegalSidesForTile,
  getRotatedTileFaces,
  validateManualPlacement,
  applyTileMove,
  drawFromBoneyard,
  passTurn,
  chooseHonestAiMove,
  saveUndoSnapshot,
  restoreUndoSnapshot,
  handPips,
} from './engine/dominoEngine.js';
import { computeChainLayout } from './engine/chainLayout.js';
import { solveEndgame, makeTile } from './engine/puzzleSolver.js';
import {
  drawWoodDomino,
  drawWalnutRack,
  drawTealFeltBackground,
  drawClackRipple,
  preloadTableTexture,
} from './render/woodDominoRenderer.js';
import { renderOpponentAvatar } from './render/portraitRenderer.js';
import { AmbianceRenderer } from './render/ambianceRenderer.js';
import { AudioManager } from './audio/audioManager.js';
import { OPPONENTS_100, getOpponentById, loadPortraitManifest } from './data/opponents100.js';
import { getPlaceById, loadPlaceManifest } from './data/places100.js';
import { CHALLENGES_100, getChallengeById } from './data/challenges100.js';
import { WOOD_CATALOG } from './data/woodCatalog.js';
import { DAILY_PUZZLES, getTodayPuzzleIndex, getDailyPuzzleById } from './data/dailyPuzzles.js';
import { SUPPORTED_LANGUAGES, createTranslator, isRtlLanguage } from './i18n/translations.js';
import { CONTENT_TRANSLATIONS } from './i18n/contentTranslations.js';
import {
  loadSave,
  persistSave,
  recordMatchOutcome,
  MAX_LIVES,
  LIFE_COIN_COST,
  UNLIMITED_2H_COST,
  LIVES_MIN_CHALLENGE,
  challengeUsesLives,
  syncLives,
  loseLifeForChallenge,
  claimDailyGift30m,
  buyLifeWithTokens,
  buyUnlimited2hWithTokens,
  grantLifeFromAd,
} from './state/storage.js';
const ads = { isRewardedAvailable: () => false, tickActiveSeconds() {}, async maybeShowLeaveTableInterstitial() {}, async requestRewardedLife() { return false; }, async requestRewardedWoodTrial() { return false; } };

// ============================================================================
// STATE & SERVICES
// ============================================================================
const save = loadSave();
const audio = new AudioManager();

let t = createTranslator(save.lang);
let portraitManifest = null;
let placeManifest = null;

let activeScreen = 'home'; // 'home' | 'table' | 'puzzle' | 'club' | 'result'
let clubOpponentIndex = 0; // 0..99 (starts on Mireille #1)
let activeMatch = null;
let aiTurnTimer = null;
let toastTimer = null;
let lastMatchEarnedTokens = 0;
let pendingLivesResume = null;
let livesModalOutOfLives = false;
let livesMsgTimer = null;

// Board interaction state (Classic Table — 100% manual, zero hints, 4-way rotation)
const boardState = {
  selectedTileId: null,
  selectedRotation: 0, // 0 | 90 | 180 | 270
  dragging: null, // { tile, x, y, startX, startY, moved, wasAlreadySelected, fromPreview }
  layout: null,
  rackSlots: [], // { tile, x, y, w, h }
  rackY: 320,
  previewRect: null, // { x, y, r }
  shakeAnim: null, // { tileId, startMs, durationMs }
  flyingTile: null, // { tileId, val1, val2, fromX, fromY, toX, toY, w, h, orientation, startMs, durationMs }
  clackRipple: null, // { x, y, startMs, durationMs }
  lastPlayedTileId: null,
};

// Daily Puzzle runtime state (also supports 4-way rotation & zero auto-hints)
const puzzleState = {
  puzzle: DAILY_PUZZLES[getTodayPuzzleIndex()],
  chain: [],
  openLeft: 0,
  openRight: 0,
  playerHand: [],
  opponentHand: [],
  movesUsed: 0,
  status: 'playing', // 'playing' | 'won' | 'lost' | 'replaying'
  selectedTileId: null,
  selectedRotation: 0, // 0 | 90 | 180 | 270
  dragging: null,
  layout: null,
  rackSlots: [],
  rackY: 320,
  previewRect: null,
  shakeAnim: null,
  attemptLog: [],
  replayTimer: null,
};

// ============================================================================
// DOM REFERENCES
// ============================================================================
const el = {
  shell: document.getElementById('app-shell'),
  sceneBg: document.getElementById('scene-bg'),
  sceneTint: document.getElementById('scene-tint'),
  ambianceCanvas: document.getElementById('ambiance-canvas'),
  screens: {
    home: document.getElementById('screen-home'),
    table: document.getElementById('screen-table'),
    puzzle: document.getElementById('screen-puzzle'),
    club: document.getElementById('screen-club'),
    result: document.getElementById('screen-result'),
  },
  // Home
  homePreviewCanvas: document.getElementById('home-preview-canvas'),
  optHelp: document.getElementById('opt-help'),
  homeLivesPill: document.getElementById('home-lives-pill'),
  homeLivesText: document.getElementById('home-lives-text'),
  homeTokensText: document.getElementById('home-tokens-text'),
  homeMusicPill: document.getElementById('home-music-pill'),
  homeMusicTitle: document.getElementById('home-music-title'),
  homeProgressRibbon: document.getElementById('home-progress-ribbon'),
  // Table
  tableChallengeBadge: document.getElementById('table-challenge-badge'),
  tablePlaceName: document.getElementById('table-place-name'),
  tableLivesPill: document.getElementById('table-lives-pill'),
  tableLivesText: document.getElementById('table-lives-text'),
  tableTokensText: document.getElementById('table-tokens-text'),
  scorePlayerVal: document.getElementById('score-player-val'),
  scoreOppVal: document.getElementById('score-opp-val'),
  scoreTargetVal: document.getElementById('score-target-val'),
  scoreRoundLabel: document.getElementById('score-round-label'),
  tableOppName: document.getElementById('table-opp-name'),
  tableOppAvatar: document.getElementById('table-opp-avatar'),
  tablePlayerAvatar: document.getElementById('table-player-avatar'),
  turnPlaqueText: document.getElementById('turn-plaque-text'),
  gameCanvas: document.getElementById('game-canvas'),
  tableToast: document.getElementById('table-toast'),
  boneyardText: document.getElementById('boneyard-text'),
  btnTablePlay: document.getElementById('btn-table-play'),
  btnTablePlayLabel: document.getElementById('btn-table-play-label'),
  btnTableRotate: document.getElementById('btn-table-rotate'),
  btnTableRotateLabel: document.getElementById('btn-table-rotate-label'),
  btnTableDraw: document.getElementById('btn-table-draw'),
  btnTableDrawLabel: document.getElementById('btn-table-draw-label'),
  btnTableUndo: document.getElementById('btn-table-undo'),
  // Puzzle
  puzzleNumBadge: document.getElementById('puzzle-num-badge'),
  puzzleGoalSubtitle: document.getElementById('puzzle-goal-subtitle'),
  puzzleOpenLeft: document.getElementById('puzzle-open-left'),
  puzzleOpenRight: document.getElementById('puzzle-open-right'),
  puzzleCanvas: document.getElementById('puzzle-canvas'),
  puzzleResultCard: document.getElementById('puzzle-result-card'),
  puzzleResultTitle: document.getElementById('puzzle-result-title'),
  puzzleResultExplain: document.getElementById('puzzle-result-explain'),
  puzzleReplaySteps: document.getElementById('puzzle-replay-steps'),
  btnPuzzlePlace: document.getElementById('btn-puzzle-place'),
  btnPuzzleRotate: document.getElementById('btn-puzzle-rotate'),
  // Club
  clubOppPortrait: document.getElementById('club-opp-portrait'),
  clubOppRankBadge: document.getElementById('club-opp-rank-badge'),
  clubOppName: document.getElementById('club-opp-name'),
  clubOppTagline: document.getElementById('club-opp-tagline'),
  clubOppPlace: document.getElementById('club-opp-place'),
  clubOppStats: document.getElementById('club-opp-stats'),
  woodsGrid: document.getElementById('woods-grid'),
  challengesList: document.getElementById('challenges-list'),
  // Result
  resultBanner: document.getElementById('result-banner'),
  resultBannerText: document.getElementById('result-banner-text'),
  resultScorePill: document.getElementById('result-score-pill'),
  resultTokensText: document.getElementById('result-tokens-text'),
  resultOppPortrait: document.getElementById('result-opp-portrait'),
  resultPlaceCaption: document.getElementById('result-place-caption'),
  ticketOppName: document.getElementById('ticket-opp-name'),
  ticketRows: document.getElementById('ticket-rows'),
  btnResultNext: document.getElementById('btn-result-next'),
  // Modals
  modalBackdrop: document.getElementById('modal-backdrop'),
  modalMenu: document.getElementById('modal-menu'),
  modalRules: document.getElementById('modal-rules'),
  modalRound: document.getElementById('modal-round'),
  modalRoundTitle: document.getElementById('modal-round-title'),
  modalRoundDetail: document.getElementById('modal-round-detail'),
  modalRoundScores: document.getElementById('modal-round-scores'),
  modalHistory: document.getElementById('modal-history'),
  puzzleHistoryList: document.getElementById('puzzle-history-list'),
  modalAd: document.getElementById('modal-ad'),
  modalAdTitle: document.getElementById('modal-ad-title'),
  modalAdText: document.getElementById('modal-ad-text'),
  btnAdCancel: document.getElementById('btn-ad-cancel'),
  btnAdConfirm: document.getElementById('btn-ad-confirm'),
  modalLives: document.getElementById('modal-lives'),
  modalLivesTitle: document.getElementById('modal-lives-title'),
  livesHeartsRow: document.getElementById('lives-hearts-row'),
  livesTimerPlaque: document.getElementById('lives-timer-plaque'),
  livesTimerLabel: document.getElementById('lives-timer-label'),
  livesTimerClock: document.getElementById('lives-timer-clock'),
  livesBalanceText: document.getElementById('lives-balance-text'),
  btnLivesGift: document.getElementById('btn-lives-gift'),
  btnLivesGiftText: document.getElementById('btn-lives-gift-text'),
  btnLivesBuy1: document.getElementById('btn-lives-buy-1'),
  btnLivesBuy1Text: document.getElementById('btn-lives-buy-1-text'),
  btnLivesBuy2h: document.getElementById('btn-lives-buy-2h'),
  btnLivesBuy2hText: document.getElementById('btn-lives-buy-2h-text'),
  btnLivesAd: document.getElementById('btn-lives-ad'),
  btnLivesAdText: document.getElementById('btn-lives-ad-text'),
  livesModalMsg: document.getElementById('lives-modal-msg'),
  optMusic: document.getElementById('opt-music'),
  optSfx: document.getElementById('opt-sfx'),
  optDigits: document.getElementById('opt-digits'),
  optLang: document.getElementById('opt-lang'),
};

const ambiance = new AmbianceRenderer(el.ambianceCanvas);

// ============================================================================
// HELPERS: SCENE, TRANSLATION, MODALS, TOAST
// ============================================================================

function applyTranslations() {
  t = createTranslator(save.lang);
  document.documentElement.lang = save.lang;
  document.documentElement.dir = isRtlLanguage(save.lang) ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (key) node.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((node) => {
    node.title = t(node.getAttribute('data-i18n-title'));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    node.setAttribute('aria-label', t(node.getAttribute('data-i18n-aria')));
  });
  if (el.optHelp) el.optHelp.checked = isHelpEnabled();
  const discover = document.getElementById('link-discover-apps');
  const hideExternal = IS_GAMEPIX || Boolean(window.__DOMINO_CLUB_NO_EXTERNAL_LINKS__);
  if (discover) discover.classList.toggle('hidden', hideExternal);
  document.body.classList.toggle('is-gamepix', hideExternal);
  const langRow = el.optLang?.closest('.select-row');
  if (langRow) langRow.classList.toggle('hidden', FORCE_ENGLISH);
  updateHomeProgressRibbon();
  syncLivesUi();
  if (el.homeMusicTitle && audio.availableFiles.size > 0) {
    el.homeMusicTitle.textContent = `${t('music_label')} · 1962`;
  }
  if (activeMatch) syncTableHud();
  if (activeScreen === 'club') {
    renderClubRegular();
    renderWoodsPanel();
    renderChallengesPanel();
  }
  if (activeScreen === 'puzzle') {
    syncPuzzleHud();
  }
}

function isWidescreenViewport() {
  return typeof window !== 'undefined' && window.innerWidth > window.innerHeight;
}

function getHomeBackgroundUrl() {
  return isWidescreenViewport()
    ? 'assets/backgrounds/bg_terrace_riviera_1962_4k.webp'
    : 'assets/backgrounds/bg_accueil.webp';
}

function setScenePlace(placeId, forceEvening = false) {
  const place = getPlaceById(placeId);
  const filesMap = placeManifest?.files || {};
  const availArr = Array.isArray(placeManifest?.available) ? placeManifest.available : [];
  const hasDedicated =
    availArr.includes(place.code) ||
    availArr.includes(`${place.code}.webp`) ||
    Boolean(filesMap[place.code]) ||
    Boolean(filesMap[`${place.code}.webp`]) ||
    (Array.isArray(placeManifest?.places) && placeManifest.places.includes(place.code));

  let bgUrl;
  if (forceEvening) {
    bgUrl = isWidescreenViewport()
      ? 'assets/backgrounds/bg_terrace_riviera_1962_4k.webp'
      : 'assets/backgrounds/bg_soiree.webp';
  } else if (place.id === 1 && isWidescreenViewport()) {
    bgUrl = 'assets/backgrounds/bg_terrace_riviera_1962_4k.webp';
  } else if (hasDedicated) {
    bgUrl = place.imagePath;
  } else {
    bgUrl = isWidescreenViewport()
      ? 'assets/backgrounds/bg_terrace_riviera_1962_4k.webp'
      : place.fallbackImage;
  }

  el.sceneBg.style.backgroundImage = `url("${bgUrl}")`;
  el.sceneTint.style.background = forceEvening ? 'rgba(20, 38, 62, 0.16)' : place.mood.tint;
  ambiance.setMood(forceEvening ? 'sunset' : place.timeOfDay, place.id === 1 ? 'garlands' : place.ambientTag);
}

function showScreen(name) {
  activeScreen = name;
  Object.entries(el.screens).forEach(([k, node]) => {
    node.classList.toggle('active', k === name);
  });
  el.shell.classList.toggle('wide-table-mode', name === 'table' || name === 'puzzle');

  // Audio ducking: softer music at the domino table so real wood clacks shine
  audio.setTableMode(name === 'table' || name === 'puzzle');

  if (name === 'home') {
    el.sceneBg.style.backgroundImage = `url("${getHomeBackgroundUrl()}")`;
    el.sceneTint.style.background = 'rgba(255, 224, 150, 0.04)';
    ambiance.setMood(isWidescreenViewport() ? 'golden' : 'noon', isWidescreenViewport() ? 'garlands' : 'sailboats');
    updateHomeProgressRibbon();
    syncLivesUi();
  } else if (name === 'club') {
    const opp = OPPONENTS_100[clubOpponentIndex];
    setScenePlace(opp.id, false);
    renderClubRegular();
    renderWoodsPanel();
    renderChallengesPanel();
  } else if (name === 'result') {
    setScenePlace(activeMatch?.placeId || 1, true);
  }
  resizeAllCanvases();
}

function allModals() {
  return [el.modalMenu, el.modalRules, el.modalRound, el.modalHistory, el.modalAd, el.modalLives].filter(Boolean);
}

function openModal(modalNode) {
  allModals().forEach((m) => m.classList.add('hidden'));
  modalNode.classList.remove('hidden');
  el.modalBackdrop.classList.remove('hidden');
}

function closeModals() {
  el.modalBackdrop.classList.add('hidden');
  allModals().forEach((m) => m.classList.add('hidden'));
  el.modalMenu.dispatchEvent(new Event("resumeTurn"));
}

function showToast(msg, durationMs = 2400) {
  if (!el.tableToast) return;
  el.tableToast.textContent = msg;
  el.tableToast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.tableToast.classList.add('hidden');
  }, durationMs);
}

function svgIco(id, size = 'xs') {
  return `<svg class="ui-ico ${size}" aria-hidden="true"><use href="#ico-${id}"/></svg>`;
}

function formatCountdown(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function showLivesModalMsg(msg) {
  if (!el.livesModalMsg) return;
  el.livesModalMsg.textContent = msg;
  el.livesModalMsg.classList.remove('hidden');
  clearTimeout(livesMsgTimer);
  livesMsgTimer = setTimeout(() => {
    el.livesModalMsg.classList.add('hidden');
  }, 2400);
}

// ---------------------------------------------------------------------------
// Aide « coups jouables » (directive du chef 06/12) : auto pendant les 10 premières
// parties (compteur save.totalMatches), puis coupée ; le choix du joueur (Menu) est sauvegardé.
// save.helpMode : 'auto' | 'on' | 'off'
// ---------------------------------------------------------------------------
const HELP_FREE_MATCHES = 10;
function isHelpEnabled() {
  const mode = save.helpMode || 'auto';
  if (mode === 'on') return true;
  if (mode === 'off') return false;
  return (save.totalMatches || 0) < HELP_FREE_MATCHES;
}

// GamePix : pas de lien sortant vers notre catalogue (règle du studio).
const IS_GAMEPIX = (() => {
  try {
    if (window.__DOMINO_CLUB_GAMEPIX__ || window.GamePix) return true;
    const qs = new URLSearchParams(location.search);
    if (qs.get('gamepix') === '1' || qs.get('platform') === 'gamepix') return true;
    return /gamepix/i.test(location.hostname) || /gamepix/i.test(document.referrer || '');
  } catch {
    return false;
  }
})();
const FORCE_ENGLISH = (() => {
  try {
    return Boolean(window.__DOMINO_CLUB_FORCE_EN__);
  } catch {
    return false;
  }
})();
const SHOW_FPS_HUD = (() => {
  try {
    return new URLSearchParams(location.search).get('fps') === '1';
  } catch {
    return false;
  }
})();

// Textes du contenu (100 habitués, 100 lieux, 24 puzzles, 4 bois) dans la langue du joueur.
function contentFor(lang) {
  return CONTENT_TRANSLATIONS[lang] || null;
}
function oppTagline(opp) {
  const c = contentFor(save.lang);
  return (c && c.taglines && c.taglines[opp.id - 1]) || opp.tagline;
}
function placeName(place) {
  const c = contentFor(save.lang);
  return (c && c.places && c.places[place.id - 1]) || place.name;
}
function puzzleText(p, field) {
  const c = contentFor(save.lang);
  const idx = { title: 0, hint: 1, explanation: 2 }[field];
  return (c && c.puzzles && c.puzzles[p.id - 1] && c.puzzles[p.id - 1][idx]) || p[field];
}

function syncLivesUi() {
  const info = syncLives(save);
  const shortLifeLabel = info.isUnlimited
    ? `∞ ${formatCountdown(info.unlimitedRemainingMs)}`
    : info.lives < info.maxLives && info.msToNextLife > 0
      ? `${info.lives}/${info.maxLives} · ${formatCountdown(info.msToNextLife)}`
      : `${info.lives}/${info.maxLives}`;

  if (el.homeLivesText) el.homeLivesText.textContent = shortLifeLabel;
  if (el.homeTokensText) el.homeTokensText.textContent = String(info.tokens);
  if (el.tableLivesText) el.tableLivesText.textContent = shortLifeLabel;
  if (el.tableTokensText) el.tableTokensText.textContent = String(info.tokens);

  // Live-update Lives Modal if currently open
  if (el.modalLives && !el.modalLives.classList.contains('hidden')) {
    renderLivesModalContents(info);
  }
  return info;
}

function renderLivesModalContents(info = syncLives(save)) {
  if (!el.modalLives) return;
  const isZero = !info.isUnlimited && info.lives <= 0;
  el.modalLivesTitle.textContent =
    isZero || livesModalOutOfLives ? t('lives_title') : t('lives_club_title');

  // 5 sculpted ruby hearts or glowing unlimited pill
  if (info.isUnlimited) {
    el.livesHeartsRow.innerHTML = `<span class="lives-unlimited-pill">${svgIco('heart', 'sm')}<span>∞ ${formatCountdown(info.unlimitedRemainingMs)}</span></span>`;
  } else {
    let heartsHtml = '';
    for (let i = 0; i < MAX_LIVES; i++) {
      heartsHtml += svgIco(i < info.lives ? 'heart' : 'heart-empty', 'md');
    }
    el.livesHeartsRow.innerHTML = heartsHtml;
  }

  // Countdown plaque
  if (info.isUnlimited) {
    el.livesTimerPlaque.classList.remove('hidden');
    el.livesTimerLabel.textContent = t('lives_unlimited_label');
    el.livesTimerClock.textContent = formatCountdown(info.unlimitedRemainingMs);
  } else if (info.lives < info.maxLives) {
    el.livesTimerPlaque.classList.remove('hidden');
    el.livesTimerLabel.textContent = t('lives_wait_label');
    el.livesTimerClock.textContent = formatCountdown(info.msToNextLife);
  } else {
    el.livesTimerPlaque.classList.add('hidden');
  }

  el.livesBalanceText.textContent = t('lives_balance', { have: info.tokens });

  // Buttons
  el.btnLivesGift.disabled = !info.canClaimDailyGift;
  el.btnLivesGiftText.textContent = info.canClaimDailyGift ? t('lives_gift_btn') : t('lives_gift_done');

  el.btnLivesBuy1.disabled = info.isUnlimited || info.lives >= info.maxLives;
  el.btnLivesBuy1Text.textContent = t('lives_buy_1_btn', { cost: LIFE_COIN_COST });

  el.btnLivesBuy2h.disabled = false;
  el.btnLivesBuy2hText.textContent = t('lives_buy_2h_btn', { cost: UNLIMITED_2H_COST });

  const rewardedAvail = ads.isRewardedAvailable();
  el.btnLivesAd.classList.toggle('hidden', !rewardedAvail);
  el.btnLivesAd.disabled = !rewardedAvail || info.isUnlimited || info.lives >= info.maxLives;
  el.btnLivesAdText.textContent = t('lives_ad_btn');
}

function openLivesModal(outOfLives = false, onRecovered = null) {
  livesModalOutOfLives = Boolean(outOfLives);
  pendingLivesResume = typeof onRecovered === 'function' ? onRecovered : null;
  if (el.livesModalMsg) el.livesModalMsg.classList.add('hidden');
  renderLivesModalContents(syncLives(save));
  openModal(el.modalLives);
}

function resumeAfterLifeGain() {
  syncLivesUi();
  const resume = pendingLivesResume;
  if (resume) {
    const info = syncLives(save);
    if (info.isUnlimited || info.lives > 0) {
      pendingLivesResume = null;
      livesModalOutOfLives = false;
      closeModals();
      resume();
    }
  }
}

function updateHomeProgressRibbon() {
  const solvedCount = Object.keys(save.dailySolved || {}).length;
  const doneChallenges = (save.completedChallenges || []).length;
  el.homeProgressRibbon.innerHTML = `<span class="inline-meta">${svgIco('star', 'xs')}<span>${doneChallenges}/100 ${t('challenges_tab')} · ${solvedCount}/${DAILY_PUZZLES.length} ${t('daily_puzzle')}</span></span>`;
}

// ============================================================================
// CLASSIC MATCH FLOW (SCREEN 02 + SCREEN 05)
// ============================================================================

function startMatchForChallenge(challengeId) {
  const ch = getChallengeById(challengeId);
  // Enforce permanent 5-lives rule from Challenge 5 onward (Challenges 1..4 are free)
  if (challengeUsesLives(ch.id)) {
    const lifeInfo = syncLives(save);
    if (!lifeInfo.isUnlimited && lifeInfo.lives <= 0) {
      openLivesModal(true, () => startMatchForChallenge(ch.id));
      return;
    }
  }

  clearTimeout(aiTurnTimer);
  activeMatch = createMatchState({
    opponentId: ch.opponentId,
    placeId: ch.placeId,
    challengeId: ch.id,
    targetScore: ch.targetScore,
  });
  boardState.selectedTileId = null;
  boardState.selectedRotation = 0;
  boardState.dragging = null;
  boardState.flyingTile = null;
  boardState.shakeAnim = null;
  boardState.lastPlayedTileId = null;

  setScenePlace(ch.placeId, false);
  showScreen('table');
  audio.playShuffle();
  syncLivesUi();
  syncTableHud();
  prepareCurrentTurn();
}

function syncTableHud() {
  if (!activeMatch) return;
  const opp = getOpponentById(activeMatch.opponentId);
  const place = getPlaceById(activeMatch.placeId);
  const round = activeMatch.round;

  el.tableChallengeBadge.textContent = t('challenge_label', { n: activeMatch.challengeId });
  el.tablePlaceName.textContent = placeName(place);
  el.scorePlayerVal.textContent = String(activeMatch.playerScore);
  el.scoreOppVal.textContent = String(activeMatch.opponentScore);
  el.scoreTargetVal.textContent = String(activeMatch.targetScore);
  el.scoreRoundLabel.textContent = `M${round.roundNumber}`;
  el.tableOppName.textContent = opp.name;
  renderOpponentAvatar(el.tableOppAvatar, opp, portraitManifest, 'mini');
  if (el.tablePlayerAvatar) {
    // Showcase a crisp Riviera club member portrait for the player (never identical to opponent)
    const playerPortraitOpp = getOpponentById(opp.id === 8 ? 11 : 8);
    renderOpponentAvatar(el.tablePlayerAvatar, playerPortraitOpp, portraitManifest, 'mini');
  }

  el.boneyardText.textContent = t('boneyard_label', { n: round.boneyard.length });

  const isPlayerTurn = round.status === 'playing' && round.currentTurn === 'player';
  el.turnPlaqueText.textContent = isPlayerTurn
    ? t('your_turn')
    : t('opponent_turn', { name: opp.name });

  // ZERO HINTS: Never disable Piocher or Poser based on legal moves, and NEVER pulse Piocher!
  el.btnTableDraw.disabled = !isPlayerTurn;
  el.btnTableDraw.classList.remove('pulse-draw');
  el.btnTableDrawLabel.textContent = round.boneyard.length > 0 ? t('draw') : t('pass');

  el.btnTableRotate.disabled = !isPlayerTurn || !boardState.selectedTileId;
  if (el.btnTableRotateLabel) {
    el.btnTableRotateLabel.textContent = boardState.selectedTileId
      ? `${t('rotate')} ${boardState.selectedRotation}°`
      : t('rotate');
  }

  el.btnTablePlay.disabled = !isPlayerTurn;
  el.btnTablePlayLabel.textContent = t('place');
  el.btnTableUndo.disabled = !isPlayerTurn || round.undoStack.length === 0;
}

function prepareCurrentTurn() {
  if (!activeMatch) return;
  const round = activeMatch.round;
  if (round.status !== 'playing') return;

  if (round.currentTurn === 'player') {
    // ZERO HINTS: never auto-select a tile and never warn the player to draw!
    syncTableHud();
  } else {
    boardState.selectedTileId = null;
    boardState.selectedRotation = 0;
    syncTableHud();
    scheduleOpponentTurn();
  }
}

function rotateSelectedTile(mode = 'classic') {
  const st = mode === 'classic' ? boardState : puzzleState;
  const isPlaying =
    mode === 'classic'
      ? activeMatch && activeMatch.round.status === 'playing' && activeMatch.round.currentTurn === 'player'
      : puzzleState.status === 'playing';
  if (!isPlaying) return false;
  if (!st.selectedTileId) {
    if (mode === 'classic') showToast(t('select_tile_first'), 1500);
    return false;
  }
  st.selectedRotation = (st.selectedRotation + 90) % 360;
  audio.playWoodPick();
  if (mode === 'classic') syncTableHud();
  else syncPuzzleHud();
  return true;
}

function resolveManualDropSide(layout, px, py) {
  if (!layout) return null;
  if (layout.anchors?.center) return 'center';
  const leftAnchor = layout.anchors?.left;
  const rightAnchor = layout.anchors?.right;
  if (!leftAnchor || !rightAnchor) return null;
  const firstTile = layout.items?.[0];
  const lastTile = layout.items?.[layout.items.length - 1];
  const distLeft = Math.min(
    Math.hypot(px - leftAnchor.x, py - leftAnchor.y),
    firstTile ? Math.hypot(px - firstTile.x, py - firstTile.y) : Infinity
  );
  const distRight = Math.min(
    Math.hypot(px - rightAnchor.x, py - rightAnchor.y),
    lastTile ? Math.hypot(px - lastTile.x, py - lastTile.y) : Infinity
  );
  return distLeft <= distRight ? 'left' : 'right';
}

function triggerRejectShake(st, tileId) {
  st.shakeAnim = {
    tileId,
    startMs: performance.now(),
    durationMs: 360,
  };
  audio.playWoodPick();
}

function inferPhysicalAttachEdges(layout, side, targetVal, dropPos) {
  const anchor = side === 'center' ? layout?.anchors?.center : layout?.anchors?.[side];
  const fallbackEdge = anchor?.attachEdge || (side === 'left' ? 'right' : 'left');
  if (side === 'center' || !layout?.items?.length) return [fallbackEdge];

  const endItem = side === 'left' ? layout.items[0] : layout.items[layout.items.length - 1];
  if (!endItem) return [fallbackEdge];

  let openHalfX = endItem.x;
  let openHalfY = endItem.y;
  let allowedEdges;
  if (endItem.orientation === 'horizontal') {
    const leftIsOpen = endItem.val1 === targetVal && endItem.val2 !== targetVal;
    const rightIsOpen = endItem.val2 === targetVal && endItem.val1 !== targetVal;
    if (leftIsOpen) {
      openHalfX = endItem.x - endItem.w * 0.25;
      allowedEdges = ['right', 'top', 'bottom'];
    } else if (rightIsOpen) {
      openHalfX = endItem.x + endItem.w * 0.25;
      allowedEdges = ['left', 'top', 'bottom'];
    } else {
      allowedEdges = ['left', 'right', 'top', 'bottom'];
    }
  } else {
    const topIsOpen = endItem.val1 === targetVal && endItem.val2 !== targetVal;
    const bottomIsOpen = endItem.val2 === targetVal && endItem.val1 !== targetVal;
    if (topIsOpen) {
      openHalfY = endItem.y - endItem.h * 0.25;
      allowedEdges = ['bottom', 'left', 'right'];
    } else if (bottomIsOpen) {
      openHalfY = endItem.y + endItem.h * 0.25;
      allowedEdges = ['top', 'left', 'right'];
    } else {
      allowedEdges = ['left', 'right', 'top', 'bottom'];
    }
  }

  if (dropPos && Number.isFinite(dropPos.x) && Number.isFinite(dropPos.y)) {
    const dx = dropPos.x - openHalfX;
    const dy = dropPos.y - openHalfY;
    const dist = Math.hypot(dx, dy);
    if (dist > 10) {
      const candidateEdges = [];
      if (Math.abs(dy) >= Math.abs(dx) * 0.65) {
        candidateEdges.push(dy > 0 ? 'top' : 'bottom');
      }
      if (Math.abs(dx) >= Math.abs(dy) * 0.65) {
        candidateEdges.push(dx > 0 ? 'left' : 'right');
      }
      const validAtDrop = candidateEdges.filter((e) => allowedEdges.includes(e));
      if (validAtDrop.length > 0) return validAtDrop;
    }
  }

  const buttonEdges = [fallbackEdge];
  if (endItem.orientation === 'horizontal') {
    if (allowedEdges.includes('right') && !buttonEdges.includes('right')) buttonEdges.push('right');
    if (allowedEdges.includes('left') && !buttonEdges.includes('left')) buttonEdges.push('left');
  } else {
    if (allowedEdges.includes('top') && !buttonEdges.includes('top')) buttonEdges.push('top');
    if (allowedEdges.includes('bottom') && !buttonEdges.includes('bottom')) buttonEdges.push('bottom');
  }
  return buttonEdges;
}

function tryManualClassicPlacement(tile, side, originPos = null) {
  if (!activeMatch || !tile) return false;
  const round = activeMatch.round;
  if (round.status !== 'playing' || round.currentTurn !== 'player') return false;

  const targetVal = side === 'left' ? round.openLeft : round.openRight;
  const attachEdges = inferPhysicalAttachEdges(boardState.layout, side, targetVal, originPos);
  const check = validateManualPlacement(
    tile,
    boardState.selectedRotation,
    side,
    round.openLeft,
    round.openRight,
    attachEdges
  );
  if (!check.ok) {
    triggerRejectShake(boardState, tile.id);
    showToast(t('wrong_placement'), 2200);
    return false;
  }

  const openingFlip = boardState.selectedRotation === 180 || boardState.selectedRotation === 270;
  return executePlayerMove(tile.id, check.side, originPos, { openingFlip });
}

function afterTurnDelay(action, delay) {
  function ready() {
    if (!el.modalMenu.classList.contains("hidden")) {
      el.modalMenu.addEventListener("resumeTurn", action, { once: true });
    } else action();
  }
  return setTimeout(ready, delay);
}

function scheduleOpponentTurn() {
  clearTimeout(aiTurnTimer);
  aiTurnTimer = afterTurnDelay(() => {
    if (!activeMatch || activeMatch.round.status !== 'playing') return;
    if (activeMatch.round.currentTurn !== 'opponent') return;

    const round = activeMatch.round;
    const opp = getOpponentById(activeMatch.opponentId);
    const move = chooseHonestAiMove(round, opp);

    if (move) {
      const fromPos = { x: el.gameCanvas.clientWidth / 2, y: 34 };
      const res = applyTileMove(activeMatch, 'opponent', move.tile.id, move.side);
      if (res.ok) {
        triggerTileFlight(res.placed, fromPos.x, fromPos.y);
        audio.playWoodClack(0.95);
        syncTableHud();
        if (res.roundEnded) {
          afterTurnDelay(() => handleRoundEnded(), 520);
        } else {
          prepareCurrentTurn();
        }
      }
      return;
    }

    // No legal move -> draw if boneyard non-empty, else pass
    if (round.boneyard.length > 0) {
      const drawn = drawFromBoneyard(activeMatch, 'opponent');
      if (drawn.ok) {
        audio.playWoodSlide();
        syncTableHud();
        scheduleOpponentTurn();
      }
    } else {
      const passed = passTurn(activeMatch, 'opponent');
      if (passed.ok) {
        showToast(`${opp.name} : ${t('pass')}`, 1600);
        syncTableHud();
        if (passed.roundEnded) {
          afterTurnDelay(() => handleRoundEnded(), 520);
        } else {
          prepareCurrentTurn();
        }
      }
    }
  }, 620);
}

function triggerTileFlight(placedTile, fromX, fromY) {
  boardState.lastPlayedTileId = placedTile.id;
  const w = el.gameCanvas.clientWidth || 360;
  const h = el.gameCanvas.clientHeight || 420;
  const border = Math.round(Math.max(24, Math.min(46, Math.min(w, h) * 0.088)));
  const rackH = Math.min(108, Math.max(84, (h - border * 2) * 0.23));
  const rackY = h - border - rackH - 28;
  const chainTop = border + 52;
  const chainAreaH = Math.max(130, rackY - chainTop - 8);
  const lay = computeChainLayout(activeMatch.round.chain, w - border * 2, chainAreaH, { x: 18, y: 16 });
  const target = lay.items.find((it) => it.tile.id === placedTile.id);
  if (!target) return;
  const tx = target.x + border;
  const ty = target.y + chainTop;
  boardState.flyingTile = {
    tileId: placedTile.id,
    val1: target.val1,
    val2: target.val2,
    fromX,
    fromY,
    toX: tx,
    toY: ty,
    w: target.w,
    h: target.h,
    orientation: target.orientation,
    startMs: performance.now(),
    durationMs: 185,
  };
  boardState.clackRipple = {
    x: tx,
    y: ty,
    startMs: performance.now() + 165,
    durationMs: 360,
  };
}

function executePlayerMove(tileId, side, originPos = null, opts = {}) {
  if (!activeMatch) return false;
  const round = activeMatch.round;
  if (round.status !== 'playing' || round.currentTurn !== 'player') return false;

  saveUndoSnapshot(round);
  const slot = boardState.rackSlots.find((s) => s.tile.id === tileId);
  const fx = originPos ? originPos.x : slot ? slot.x : el.gameCanvas.clientWidth / 2;
  const fy = originPos ? originPos.y : slot ? slot.y : el.gameCanvas.clientHeight - 75;

  const res = applyTileMove(activeMatch, 'player', tileId, side, {
    allowFreeOpening: true,
    openingFlip: Boolean(opts.openingFlip),
  });
  if (!res.ok) {
    round.undoStack.pop();
    return false;
  }

  boardState.selectedTileId = null;
  boardState.selectedRotation = 0;
  triggerTileFlight(res.placed, fx, fy);
  audio.playWoodClack(1.05);
  syncTableHud();

  if (res.roundEnded) {
    afterTurnDelay(() => handleRoundEnded(), 500);
  } else {
    prepareCurrentTurn();
  }
  return true;
}

function handlePlayerDrawOrPass() {
  if (!activeMatch) return;
  const round = activeMatch.round;
  if (round.status !== 'playing' || round.currentTurn !== 'player') return;

  // Player chooses freely when to draw (when boneyard > 0) or pass (when boneyard === 0) — ZERO hints!
  saveUndoSnapshot(round);
  if (round.boneyard.length > 0) {
    const res = drawFromBoneyard(activeMatch, 'player', { voluntary: true });
    if (res.ok) {
      audio.playWoodSlide();
      // NEVER auto-select the drawn tile (would reveal playability!)
      syncTableHud();
    } else {
      round.undoStack.pop();
    }
  } else {
    const res = passTurn(activeMatch, 'player', { voluntary: true });
    if (res.ok) {
      syncTableHud();
      if (res.roundEnded) {
        afterTurnDelay(() => handleRoundEnded(), 450);
      } else {
        prepareCurrentTurn();
      }
    } else {
      round.undoStack.pop();
    }
  }
}

function handlePlayerUndo() {
  if (!activeMatch) return;
  const ok = restoreUndoSnapshot(activeMatch.round);
  if (ok) {
    boardState.selectedTileId = null;
    boardState.selectedRotation = 0;
    audio.playWoodPick();
    syncTableHud();
  }
}

function handleRoundEnded() {
  if (!activeMatch) return;
  const round = activeMatch.round;
  const opp = getOpponentById(activeMatch.opponentId);

  // Permanent 5-Lives Rule from Challenge 5 onward (Claude 06/12) : -1 vie UNIQUEMENT sur une vraie
  // défaite = match perdu. Une manche perdue en cours de match, quitter, la pause : gratuits.
  let lifeLostInfo = { lost: false, lives: save.lives, outOfLives: false };
  if (activeMatch.matchWinner === 'opponent' && challengeUsesLives(activeMatch.challengeId)) {
    lifeLostInfo = loseLifeForChallenge(save, activeMatch.challengeId);
    syncLivesUi();
    if (lifeLostInfo.lost) {
      showToast(t('lives_life_lost', { n: lifeLostInfo.lives }), 2400);
    }
  }

  if (activeMatch.matchWinner) {
    const won = activeMatch.matchWinner === 'player';
    audio.playWarmChord(won);
    lastMatchEarnedTokens = recordMatchOutcome(save, {
      opponentId: activeMatch.opponentId,
      challengeId: activeMatch.challengeId,
      won,
      playerScore: activeMatch.playerScore,
      opponentScore: activeMatch.opponentScore,
    });
    if (won && typeof window !== 'undefined' && window.GamePix) {
      try {
        window.GamePix.updateScore?.(save.tokens || 0);
        window.GamePix.updateLevel?.(activeMatch.challengeId || 1);
        window.GamePix.happyMoment?.();
      } catch { /* ignore SDK errors */ }
    }
    syncLivesUi();
    openResultScreen();
    if (won) {
      storeReview.recordVictory().catch(() => {});
    }
    if (!won && lifeLostInfo.outOfLives) {
      setTimeout(() => openLivesModal(true, null), 360);
    }
    return;
  }

  // Show sculpted intermediate round summary
  const wonRound = round.roundWinner === 'player';
  const drawRound = round.roundWinner === 'draw';
  audio.playWarmChord(wonRound || drawRound);

  el.modalRoundTitle.textContent = drawRound
    ? t('round_draw')
    : wonRound
      ? t('round_won')
      : t('round_lost');

  const reasonLabel = round.status === 'domino' ? t('domino_win') : t('blocked_table');
  const ptsSign = drawRound ? '0 pt' : `+${round.roundPoints} pts`;
  const lifeSuffix = lifeLostInfo.lost ? ` · ${t('lives_life_lost', { n: lifeLostInfo.lives })}` : '';
  const winnerSummary = drawRound
    ? '0 pt'
    : wonRound
      ? `${t('you')} ${ptsSign}`
      : `${opp.name} ${ptsSign}`;
  el.modalRoundDetail.textContent = `${reasonLabel} — ${winnerSummary}${lifeSuffix}`;

  el.modalRoundScores.textContent = `${t('you')} ${activeMatch.playerScore}  •  ${opp.name} ${activeMatch.opponentScore}`;
  openModal(el.modalRound);
}

function openResultScreen() {
  if (!activeMatch) return;
  const opp = getOpponentById(activeMatch.opponentId);
  const place = getPlaceById(activeMatch.placeId);
  const won = activeMatch.matchWinner === 'player';

  el.resultBanner.classList.toggle('lost', !won);
  el.resultBannerText.textContent = won ? t('match_won') : t('match_lost');
  el.resultScorePill.textContent = `${t('you')} ${activeMatch.playerScore} • ${opp.name} ${activeMatch.opponentScore}`;
  if (el.resultTokensText) {
    el.resultTokensText.textContent = won
      ? t('tokens_earned', { n: lastMatchEarnedTokens })
      : t('tokens_zero');
  }
  renderOpponentAvatar(el.resultOppPortrait, opp, portraitManifest, 'result');
  el.resultPlaceCaption.textContent = placeName(place);
  el.ticketOppName.textContent = opp.name;

  // Build authentic paper score ticket rows
  el.ticketRows.innerHTML = '';
  const hist = activeMatch.roundHistory;
  hist.forEach((entry, idx) => {
    const isLast = idx === hist.length - 1;
    const row = document.createElement('div');
    row.className = 'ticket-row';
    const pSpan = document.createElement('span');
    const oSpan = document.createElement('span');
    if (isLast && won) {
      pSpan.innerHTML = `<span class="winner-circled">${entry.playerTotal}</span>`;
      oSpan.textContent = String(entry.opponentTotal);
    } else if (isLast && !won) {
      pSpan.textContent = String(entry.playerTotal);
      oSpan.innerHTML = `<span class="winner-circled">${entry.opponentTotal}</span>`;
    } else {
      pSpan.textContent = String(entry.playerTotal);
      oSpan.textContent = String(entry.opponentTotal);
    }
    row.append(pSpan, oSpan);
    el.ticketRows.appendChild(row);
  });

  // Show Next Challenge CTA when victorious and challenge < 100
  el.btnResultNext.classList.toggle('hidden', !(won && activeMatch.challengeId < 100));
  showScreen('result');
}

// ============================================================================
// DAILY PUZZLE ("LE DERNIER DOMINO" — SCREEN 03)
// ============================================================================

function loadDailyPuzzle(puzzleId) {
  clearTimeout(puzzleState.replayTimer);
  const p = getDailyPuzzleById(puzzleId);
  puzzleState.puzzle = p;
  puzzleState.chain = p.chain.map((c) => ({ ...c }));
  puzzleState.openLeft = p.chain[0].leftVal;
  puzzleState.openRight = p.chain[p.chain.length - 1].rightVal;
  puzzleState.playerHand = p.playerHand.map(([a, b]) => makeTile(a, b));
  puzzleState.opponentHand = p.opponentHand.map(([a, b]) => makeTile(a, b));
  puzzleState.movesUsed = 0;
  puzzleState.status = 'playing';
  puzzleState.selectedTileId = null;
  puzzleState.selectedRotation = 0;
  puzzleState.dragging = null;
  puzzleState.shakeAnim = null;
  puzzleState.attemptLog = [];

  el.puzzleResultCard.classList.add('hidden');
  el.puzzleReplaySteps.classList.add('hidden');
  el.puzzleReplaySteps.innerHTML = '';
  setScenePlace(p.placeId, false);
  syncPuzzleHud();
}

function syncPuzzleHud() {
  const p = puzzleState.puzzle;
  el.puzzleNumBadge.textContent = `#${p.id}`;
  el.puzzleGoalSubtitle.textContent = t(p.goalKey) || p.goalText;
  el.puzzleOpenLeft.textContent = String(puzzleState.openLeft);
  el.puzzleOpenRight.textContent = String(puzzleState.openRight);
  el.btnPuzzlePlace.disabled = puzzleState.status !== 'playing';
  if (el.btnPuzzleRotate) {
    el.btnPuzzleRotate.disabled = puzzleState.status !== 'playing' || !puzzleState.selectedTileId;
  }
}

function tryManualPuzzlePlacement(tile, side, originPos = null) {
  if (puzzleState.status !== 'playing' || !tile) return false;
  const targetVal = side === 'left' ? puzzleState.openLeft : puzzleState.openRight;
  const attachEdges = inferPhysicalAttachEdges(puzzleState.layout, side, targetVal, originPos);
  const check = validateManualPlacement(
    tile,
    puzzleState.selectedRotation,
    side,
    puzzleState.openLeft,
    puzzleState.openRight,
    attachEdges
  );
  if (!check.ok) {
    triggerRejectShake(puzzleState, tile.id);
    return false;
  }
  const ok = applyPuzzlePlayerMove(tile.id, check.side);
  if (ok) puzzleState.selectedRotation = 0;
  return ok;
}

function applyPuzzlePlayerMove(tileId, side) {
  if (puzzleState.status !== 'playing') return false;
  const idx = puzzleState.playerHand.findIndex((x) => x.id === tileId);
  if (idx === -1) return false;
  const tile = puzzleState.playerHand[idx];
  const legalSides = getLegalSidesForTile(tile, puzzleState.openLeft, puzzleState.openRight, null);
  if (!legalSides.includes(side)) return false;

  puzzleState.playerHand.splice(idx, 1);
  puzzleState.movesUsed += 1;

  if (side === 'left') {
    const matchVal = puzzleState.openLeft;
    const leftVal = tile.b === matchVal ? tile.a : tile.b;
    puzzleState.chain.unshift({
      ...tile,
      leftVal,
      rightVal: matchVal,
      owner: 'player',
      moveIndex: puzzleState.chain.length + 1,
    });
    puzzleState.openLeft = leftVal;
  } else {
    const matchVal = puzzleState.openRight;
    const rightVal = tile.a === matchVal ? tile.b : tile.a;
    puzzleState.chain.push({
      ...tile,
      leftVal: matchVal,
      rightVal,
      owner: 'player',
      moveIndex: puzzleState.chain.length + 1,
    });
    puzzleState.openRight = rightVal;
  }

  puzzleState.attemptLog.push({
    actor: 'player',
    text: `${t('you')} : [${tile.a}|${tile.b}] → ${side === 'left' ? '←' : '→'} (${puzzleState.openLeft} / ${puzzleState.openRight})`,
    tile,
    side,
  });

  puzzleState.selectedTileId = null;
  audio.playWoodClack(1.05);
  syncPuzzleHud();

  // Check immediate win by emptying hand
  if (puzzleState.playerHand.length === 0) {
    finishPuzzle(true);
    return true;
  }

  // Opponent responds using exact minimax solver!
  afterTurnDelay(() => runPuzzleOpponentResponse(), 420);
  return true;
}

function runPuzzleOpponentResponse() {
  if (puzzleState.status !== 'playing') return;
  const opp = getOpponentById(puzzleState.puzzle.opponentId);
  const solved = solveEndgame({
    openLeft: puzzleState.openLeft,
    openRight: puzzleState.openRight,
    playerHand: puzzleState.playerHand,
    opponentHand: puzzleState.opponentHand,
    turn: 'opponent',
    consecutivePasses: 0,
    playerMovesLeft: puzzleState.puzzle.maxMoves - puzzleState.movesUsed,
  });

  const best = solved.bestMove;
  if (!best || best.action === 'pass') {
    puzzleState.attemptLog.push({
      actor: 'opponent',
      text: `${opp.name} : ${t('pass')}`,
    });

    // Check if player also has no legal move -> Blocked evaluation!
    const playerLegal = getLegalMoves(
      puzzleState.playerHand,
      puzzleState.openLeft,
      puzzleState.openRight,
      null
    );
    if (playerLegal.length === 0) {
      const pPips = handPips(puzzleState.playerHand);
      const oPips = handPips(puzzleState.opponentHand);
      finishPuzzle(pPips < oPips);
      return;
    }

    if (puzzleState.movesUsed >= puzzleState.puzzle.maxMoves) {
      finishPuzzle(false);
    }
    return;
  }

  // Opponent plays optimal defense tile
  const idx = puzzleState.opponentHand.findIndex((x) => x.id === best.tileId);
  if (idx === -1) return;
  const tile = puzzleState.opponentHand.splice(idx, 1)[0];

  if (best.side === 'left') {
    const matchVal = puzzleState.openLeft;
    const leftVal = tile.b === matchVal ? tile.a : tile.b;
    puzzleState.chain.unshift({
      ...tile,
      leftVal,
      rightVal: matchVal,
      owner: 'opponent',
      moveIndex: puzzleState.chain.length + 1,
    });
    puzzleState.openLeft = leftVal;
  } else {
    const matchVal = puzzleState.openRight;
    const rightVal = tile.a === matchVal ? tile.b : tile.a;
    puzzleState.chain.push({
      ...tile,
      leftVal: matchVal,
      rightVal,
      owner: 'opponent',
      moveIndex: puzzleState.chain.length + 1,
    });
    puzzleState.openRight = rightVal;
  }

  puzzleState.attemptLog.push({
    actor: 'opponent',
    text: `${opp.name} : [${tile.a}|${tile.b}] → ${best.side === 'left' ? '←' : '→'}`,
  });
  audio.playWoodClack(0.95);
  syncPuzzleHud();

  if (puzzleState.opponentHand.length === 0) {
    finishPuzzle(false);
    return;
  }

  // Check if player can still play within move budget
  const pLegal = getLegalMoves(puzzleState.playerHand, puzzleState.openLeft, puzzleState.openRight, null);
  if (pLegal.length === 0) {
    // Player forced pass — check if opponent can still play
    const oLegal = getLegalMoves(puzzleState.opponentHand, puzzleState.openLeft, puzzleState.openRight, null);
    if (oLegal.length === 0) {
      finishPuzzle(handPips(puzzleState.playerHand) < handPips(puzzleState.opponentHand));
    } else {
      afterTurnDelay(() => runPuzzleOpponentResponse(), 420);
    }
    return;
  }

  if (puzzleState.movesUsed >= puzzleState.puzzle.maxMoves) {
    finishPuzzle(false);
  }
}

function finishPuzzle(won) {
  puzzleState.status = won ? 'won' : 'lost';
  audio.playWarmChord(won);

  if (won) {
    const pid = String(puzzleState.puzzle.id);
    if (!save.dailySolved[pid]) {
      save.dailySolved[pid] = { solvedAt: Date.now(), moves: puzzleState.movesUsed };
      save.dailyStreak = (save.dailyStreak || 0) + 1;
      save.tokens = (save.tokens || 0) + 20;
      persistSave(save);
      syncLivesUi();
    }
  }

  el.puzzleResultTitle.textContent = won ? t('puzzle_won') : t('puzzle_lost');
  el.puzzleResultExplain.textContent = puzzleText(puzzleState.puzzle, 'explanation');
  el.puzzleResultCard.classList.remove('hidden');
  syncPuzzleHud();
  if (won) {
    storeReview.recordVictory().catch(() => {});
  }
}

function startPuzzleStepReplay() {
  clearTimeout(puzzleState.replayTimer);
  const p = puzzleState.puzzle;
  // Compute the optimal winning sequence via solver
  const simChain = p.chain.map((c) => ({ ...c }));
  let openL = simChain[0].leftVal;
  let openR = simChain[simChain.length - 1].rightVal;
  let pHand = p.playerHand.map(([a, b]) => makeTile(a, b));
  let oHand = p.opponentHand.map(([a, b]) => makeTile(a, b));
  let turn = 'player';
  let passes = 0;
  const opp = getOpponentById(p.opponentId);
  const steps = [];

  for (let guard = 0; guard < 12; guard++) {
    if (pHand.length === 0 || oHand.length === 0 || passes >= 2) break;
    const res = solveEndgame({
      openLeft: openL,
      openRight: openR,
      playerHand: pHand,
      opponentHand: oHand,
      turn,
      consecutivePasses: passes,
      playerMovesLeft: p.maxMoves,
    });
    const bm = res.bestMove;
    if (!bm || bm.action === 'pass') {
      passes += 1;
      steps.push(`${steps.length + 1}. ${turn === 'player' ? t('you') : opp.name} : ${t('pass')}`);
      turn = turn === 'player' ? 'opponent' : 'player';
      continue;
    }
    passes = 0;
    const hand = turn === 'player' ? pHand : oHand;
    const ti = hand.findIndex((x) => x.id === bm.tileId);
    const tile = hand.splice(ti, 1)[0];
    if (bm.side === 'left') {
      const nv = tile.b === openL ? tile.a : tile.b;
      openL = nv;
    } else {
      const nv = tile.a === openR ? tile.b : tile.a;
      openR = nv;
    }
    steps.push(
      `${steps.length + 1}. ${turn === 'player' ? t('you') : opp.name} : [${tile.a}|${tile.b}] (${bm.side === 'left' ? '←' : '→'}) → ${openL} / ${openR}`
    );
    turn = turn === 'player' ? 'opponent' : 'player';
  }

  el.puzzleReplaySteps.innerHTML = steps.map((s) => `<div>${s}</div>`).join('');
  el.puzzleReplaySteps.classList.remove('hidden');
}

function openPuzzleHistoryModal() {
  el.puzzleHistoryList.innerHTML = '';
  DAILY_PUZZLES.forEach((p) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'puzzle-hist-item';
    const solved = Boolean(save.dailySolved[String(p.id)]);
    if (solved) btn.classList.add('solved');
    if (p.id === puzzleState.puzzle.id) btn.classList.add('current');
    btn.innerHTML = solved ? `#${p.id} ${svgIco('check', 'xs')}` : `#${p.id}`;
    btn.title = puzzleText(p, 'title');
    btn.onclick = () => {
      closeModals();
      loadDailyPuzzle(p.id);
    };
    el.puzzleHistoryList.appendChild(btn);
  });
  openModal(el.modalHistory);
}

// ============================================================================
// CLUB SCREEN (100 OPPONENTS, 4 WOODS, 100 CHALLENGES)
// ============================================================================

function renderClubRegular() {
  const opp = OPPONENTS_100[clubOpponentIndex];
  const place = getPlaceById(opp.id);
  const st = save.opponentStats[String(opp.id)] || { wins: 0, losses: 0 };

  renderOpponentAvatar(el.clubOppPortrait, opp, portraitManifest, 'card');
  el.clubOppRankBadge.textContent = `#${opp.id} / 100`;
  el.clubOppName.textContent = opp.name;
  el.clubOppTagline.textContent = oppTagline(opp);
  el.clubOppPlace.innerHTML = `${svgIco('pin', 'xs')}<span>${placeName(place)}</span>`;
  el.clubOppStats.innerHTML = `${svgIco('star', 'xs')}<span>${st.wins} ${t('wins_label').slice(0, 1)} · ${st.losses} ${t('losses_label').slice(0, 1)}</span>`;

  // Sync active chapter jump pill
  document.querySelectorAll('#regulars-chapter-bar .chapter-pill').forEach((btn) => {
    const start = Number(btn.dataset.jump);
    btn.classList.toggle('active', opp.id >= start && opp.id <= start + 19);
  });
}

function renderWoodsPanel() {
  el.woodsGrid.innerHTML = '';
  for (const wood of WOOD_CATALOG) {
    const unlocked =
      save.unlockedWoods.includes(wood.id) ||
      (save.trialWood && save.trialWood.id === wood.id && save.trialWood.remainingMatches > 0);
    const equipped = save.woodId === wood.id;

    const card = document.createElement('div');
    card.className = `wood-card${equipped ? ' equipped' : ''}`;

    const previewCanvas = document.createElement('canvas');
    previewCanvas.className = 'wood-preview-canvas';
    previewCanvas.width = 192;
    previewCanvas.height = 124;
    const pctx = previewCanvas.getContext('2d');
    pctx.fillStyle = '#0e6d5b';
    pctx.fillRect(0, 0, 192, 124);
    drawWoodDomino(pctx, {
      x: 96,
      y: 62,
      w: 138,
      h: 72,
      orientation: 'horizontal',
      val1: 5,
      val2: 6,
      woodId: wood.id,
      seedOffset: wood.id.length * 7,
    });

    const info = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'wood-card-title';
    title.textContent = t(wood.nameKey) || wood.defaultName;

    const desc = document.createElement('div');
    desc.className = 'wood-card-desc';
    desc.textContent = t(wood.descKey) !== wood.descKey ? t(wood.descKey) : wood.defaultDesc;

    const actions = document.createElement('div');
    actions.className = 'wood-card-actions';

    if (equipped) {
      const badge = document.createElement('span');
      badge.className = 'badge-brass-mini';
      badge.innerHTML = `${svgIco('check', 'xs')}<span>${t('equipped')}</span>`;
      actions.appendChild(badge);
    } else if (unlocked) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'riv-btn riv-btn-coral riv-btn-mini';
      btn.innerHTML = `<span class="riv-btn-inner">${t('select_wood')}</span>`;
      btn.onclick = () => {
        save.woodId = wood.id;
        persistSave(save);
        audio.playWoodClack(0.8);
        renderWoodsPanel();
      };
      actions.appendChild(btn);
    } else {
      const lockInfo = document.createElement('span');
      lockInfo.className = 'badge-brass-mini';
      lockInfo.innerHTML = `${svgIco('lock', 'xs')}<span>${t('locked_wins', { n: wood.unlockWins })}</span>`;
      actions.append(lockInfo);
      if (ads.isRewardedAvailable()) {
        const tryBtn = document.createElement('button');
        tryBtn.type = 'button';
        tryBtn.className = 'riv-btn riv-btn-cream riv-btn-mini';
        tryBtn.innerHTML = `<span class="riv-btn-inner">${t('try_wood_ad')}</span>`;
        tryBtn.onclick = async () => {
          const ok = await ads.requestRewardedWoodTrial(wood.id);
          if (ok) {
            audio.playWoodClack(0.95);
            renderWoodsPanel();
          }
        };
        actions.append(tryBtn);
      }
    }

    info.append(title, desc, actions);
    card.append(previewCanvas, info);
    el.woodsGrid.appendChild(card);
  }
}

function renderChallengesPanel() {
  el.challengesList.innerHTML = '';
  for (const ch of CHALLENGES_100) {
    const opp = getOpponentById(ch.opponentId);
    const place = getPlaceById(ch.placeId);
    const completed = save.completedChallenges.includes(ch.id);

    const row = document.createElement('div');
    row.className = `challenge-row${completed ? ' completed' : ''}`;
    row.innerHTML = `
      <div class="challenge-num">${ch.id}</div>
      <div>
        <div class="challenge-info-title">${opp.name} · ${opp.city}</div>
        <div class="challenge-info-place inline-meta">${svgIco('pin', 'xs')}<span>${placeName(place)}</span></div>
      </div>
      <div class="challenge-status-tag">${completed ? svgIco('check', 'xs') : t('play')}</div>
    `;
    row.onclick = () => {
      audio.unlockFromGesture();
      startMatchForChallenge(ch.id);
    };
    el.challengesList.appendChild(row);
  }
}

// ============================================================================
// 4K HIDPI CANVAS RENDER LOOP (60 FPS)
// ============================================================================

function resizeCanvasHiDpi(canvas, forceMeasure = false) {
  if (!canvas) return null;
  if (!forceMeasure && canvas.__hiDpiCache && canvas.__hiDpiCache.w > 0 && canvas.__hiDpiCache.h > 0) {
    return canvas.__hiDpiCache;
  }
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pw = Math.round(w * dpr);
  const ph = Math.round(h * dpr);
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  canvas.__hiDpiCache = { ctx, w, h, dpr };
  return canvas.__hiDpiCache;
}

function resizeAllCanvases() {
  ambiance.resize(el.shell.clientWidth, el.shell.clientHeight);
  resizeCanvasHiDpi(el.homePreviewCanvas, true);
  resizeCanvasHiDpi(el.gameCanvas, true);
  resizeCanvasHiDpi(el.puzzleCanvas, true);
  // Keep background orientation synced on live portrait <-> landscape rotation
  if (activeScreen === 'home') {
    el.sceneBg.style.backgroundImage = `url("${getHomeBackgroundUrl()}")`;
  } else if (activeScreen === 'table' && activeMatch) {
    setScenePlace(activeMatch.placeId, false);
  }
}

function renderHomeShowcase(timeSec) {
  const info = resizeCanvasHiDpi(el.homePreviewCanvas);
  if (!info) return;
  const { ctx, w, h } = info;
  ctx.clearRect(0, 0, w, h);

  // Foreground varnished walnut rack holding 5 wooden dominos (computed first to guarantee zero overlap)
  const rackW = Math.min(w - 24, 340);
  const rackH = Math.min(86, h * 0.37);
  const rackX = (w - rackW) / 2;
  const rackY = h - rackH - 6;

  const standPairs = [[0, 0], [1, 2], [3, 3], [4, 5], [6, 6]];
  const cardW = Math.min(48, (rackW - 34) / 5 - 4);
  const cardH = Math.min(cardW * 1.66, rackH * 1.0);
  const standTopY = rackY + rackH - cardH * 1.06 - 2;
  const rackSafeTop = Math.min(rackY, standTopY);

  // Authentic Riviera domino chain centered cleanly above the rack — exact bounding-box spacing (ZERO overlap!)
  const gap = 4;
  const maxTileWByWidth = (w - 24 - gap * 4) / 4.52;
  const availChainH = Math.max(40, rackSafeTop - 16);
  const maxTileWByHeight = availChainH - 8; // includes 3D bottom wood edge thickness
  const tileW = Math.max(36, Math.min(70, maxTileWByWidth, maxTileWByHeight));
  const tileH = tileW * 0.52;
  const midY = Math.max(tileW / 2 + 6, (rackSafeTop - 10) * 0.5);
  const cx = w / 2;
  const halfCenterW = tileH / 2;

  const spread = [
    { x: cx - halfCenterW - gap - tileW - gap - tileW / 2, y: midY, o: 'horizontal', v1: 2, v2: 6 },
    { x: cx - halfCenterW - gap - tileW / 2, y: midY, o: 'horizontal', v1: 6, v2: 5 },
    { x: cx, y: midY, o: 'vertical', v1: 5, v2: 5 },
    { x: cx + halfCenterW + gap + tileW / 2, y: midY, o: 'horizontal', v1: 5, v2: 3 },
    { x: cx + halfCenterW + gap + tileW + gap + tileW / 2, y: midY, o: 'horizontal', v1: 3, v2: 4 },
  ];
  spread.forEach((s, idx) => {
    drawWoodDomino(ctx, {
      x: s.x,
      y: s.y,
      w: s.o === 'vertical' ? tileH : tileW,
      h: s.o === 'vertical' ? tileW : tileH,
      orientation: s.o,
      val1: s.v1,
      val2: s.v2,
      woodId: save.woodId,
      seedOffset: idx + 3,
    });
  });

  drawWalnutRack(ctx, rackX, rackY, rackW, rackH);

  const startX = rackX + (rackW - (cardW * 5 + 24)) / 2 + cardW / 2;
  standPairs.forEach(([a, b], i) => {
    const hoverBob = Math.sin(timeSec * 1.8 + i * 0.9) * 1.4;
    drawWoodDomino(ctx, {
      x: startX + i * (cardW + 6),
      y: rackY + rackH - cardH * 0.56 + hoverBob,
      w: cardW,
      h: cardH,
      orientation: 'vertical',
      val1: a,
      val2: b,
      woodId: save.woodId,
      seedOffset: i + 12,
    });
  });
}

function computeShakeOffsetX(st, tileId, nowMs) {
  if (!st.shakeAnim) return 0;
  const p = (nowMs - st.shakeAnim.startMs) / st.shakeAnim.durationMs;
  if (p >= 1) {
    st.shakeAnim = null;
    return 0;
  }
  if (st.shakeAnim.tileId !== tileId) return 0;
  return Math.sin(p * Math.PI * 6) * 7 * (1 - p);
}

/**
 * Draws the sculpted Riviera brass coaster displaying the selected domino
 * in its EXACT manual 4-way orientation (0°, 90°, 180°, 270°).
 * Tap to rotate +90° or drag straight onto the felt!
 */
function drawRotationPreviewCoaster(ctx, st, tile, cx, cy, nowMs) {
  const r = 42;
  st.previewRect = { x: cx, y: cy, r: r + 4 };
  const shakeX = computeShakeOffsetX(st, tile.id, nowMs);
  const faces = getRotatedTileFaces(tile, st.selectedRotation);
  const isHoriz = faces.orientation === 'horizontal';
  const dw = isHoriz ? 66 : 35;
  const dh = isHoriz ? 35 : 66;

  ctx.save();
  ctx.translate(cx + shakeX, cy);

  // Ground shadow
  ctx.beginPath();
  ctx.arc(0, 4, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 14, 12, 0.5)';
  ctx.fill();

  // Emerald glass & engraved brass coaster
  const bg = ctx.createRadialGradient(-8, -10, 4, 0, 0, r);
  bg.addColorStop(0, 'rgba(18, 114, 108, 0.92)');
  bg.addColorStop(1, 'rgba(5, 44, 42, 0.94)');
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = '#dfa94a';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, r - 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255, 241, 184, 0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Draw the selected wood domino at its EXACT 4-way orientation
  drawWoodDomino(ctx, {
    x: 0,
    y: -3,
    w: dw,
    h: dh,
    orientation: faces.orientation,
    val1: faces.val1,
    val2: faces.val2,
    woodId: save.woodId,
    lifted: 0.25,
    selected: false,
    playableHighlight: false,
    dim: false,
    showDigits: save.showDigits,
    seedOffset: tile.a * 7 + tile.b,
  });

  // Tiny brass angle badge at bottom rim (↻ 0° / 90° / 180° / 270°)
  const pillW = 54;
  const pillH = 18;
  const py = r - 6;
  ctx.beginPath();
  ctx.roundRect(-pillW / 2, py - pillH / 2, pillW, pillH, 9);
  ctx.fillStyle = '#09494f';
  ctx.fill();
  ctx.strokeStyle = '#e8ba5e';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.font = '800 11px Georgia, serif';
  ctx.fillStyle = '#fff3cf';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`↻ ${faces.rotDeg}°`, 0, py + 0.5);

  ctx.restore();
}

function renderClassicTableCanvas(timeSec) {
  if (!activeMatch) return;
  const info = resizeCanvasHiDpi(el.gameCanvas);
  if (!info) return;
  const { ctx, w, h } = info;
  const round = activeMatch.round;

  const felt = drawTealFeltBackground(ctx, w, h, timeSec);
  const border = felt.border;

  // 1. Opponent hidden wood tiles strictly inside top emerald felt
  const oppCount = round.opponentHand.length;
  const oppTileW = Math.min(25, (felt.width - 28) / Math.max(7, oppCount) - 5);
  const oppTileH = oppTileW * 1.5;
  const oppTotalW = oppCount * (oppTileW + 5) - 5;
  const oppStartX = felt.left + (felt.width - oppTotalW) / 2 + oppTileW / 2;
  for (let i = 0; i < oppCount; i++) {
    drawWoodDomino(ctx, {
      x: oppStartX + i * (oppTileW + 5),
      y: felt.top + 24,
      w: oppTileW,
      h: oppTileH,
      orientation: 'vertical',
      woodId: save.woodId,
      faceDown: true,
      seedOffset: 77,
    });
  }

  // 2. Chain Layout Area strictly inside emerald felt
  const rackH = Math.min(108, Math.max(84, felt.height * 0.23));
  const rackY = h - border - rackH - 28; // clean clearance above boneyard pill & lower rail
  boardState.rackY = rackY;
  const chainTop = felt.top + 52;
  const chainAreaH = Math.max(130, rackY - chainTop - 8);

  const chainKey = `${round.roundNumber}|${round.chain.length}|${felt.width}|${Math.round(chainAreaH)}|${round.openLeft}|${round.openRight}`;
  let layout;
  if (boardState._layoutKey === chainKey && boardState.layout) {
    layout = boardState.layout;
  } else {
    layout = computeChainLayout(round.chain, felt.width, chainAreaH, { x: 18, y: 16 });
    for (const it of layout.items) {
      it.x += felt.left;
      it.y += chainTop;
    }
    if (layout.anchors.center) {
      layout.anchors.center.x += felt.left;
      layout.anchors.center.y += chainTop;
    }
    if (layout.anchors.left) {
      layout.anchors.left.x += felt.left;
      layout.anchors.left.y += chainTop;
    }
    if (layout.anchors.right) {
      layout.anchors.right.x += felt.left;
      layout.anchors.right.y += chainTop;
    }
    boardState.layout = layout;
    boardState._layoutKey = chainKey;
  }

  // ZERO AUTOMATIC HINTS: No glowing drop anchors on the table!
  const isPlayerTurn = round.status === 'playing' && round.currentTurn === 'player';

  // Landing golden clack ripple
  const nowMs = performance.now();
  if (boardState.clackRipple) {
    const cr = boardState.clackRipple;
    const p = (nowMs - cr.startMs) / cr.durationMs;
    if (p >= 1) boardState.clackRipple = null;
    else if (p > 0) drawClackRipple(ctx, cr.x, cr.y, p);
  }

  let flyingActive = false;
  if (boardState.flyingTile) {
    const prog = (nowMs - boardState.flyingTile.startMs) / boardState.flyingTile.durationMs;
    if (prog < 1) flyingActive = true;
    else boardState.flyingTile = null;
  }

  for (const it of layout.items) {
    if (flyingActive && it.tile.id === boardState.flyingTile.tileId) continue;
    drawWoodDomino(ctx, {
      x: it.x,
      y: it.y,
      w: it.w,
      h: it.h,
      orientation: it.orientation,
      val1: it.val1,
      val2: it.val2,
      woodId: save.woodId,
      showDigits: save.showDigits,
      seedOffset: it.tile.a * 7 + it.tile.b,
    });
  }

  if (flyingActive && boardState.flyingTile) {
    const ft = boardState.flyingTile;
    const rawT = Math.min(1, (nowMs - ft.startMs) / ft.durationMs);
    const ease = 1 - Math.pow(1 - rawT, 3);
    const cx = ft.fromX + (ft.toX - ft.fromX) * ease;
    const cy = ft.fromY + (ft.toY - ft.fromY) * ease - Math.sin(rawT * Math.PI) * 24;
    drawWoodDomino(ctx, {
      x: cx,
      y: cy,
      w: ft.w,
      h: ft.h,
      orientation: ft.orientation,
      val1: ft.val1,
      val2: ft.val2,
      woodId: save.woodId,
      lifted: Math.sin(rawT * Math.PI) * 0.9,
      showDigits: save.showDigits,
      seedOffset: ft.val1 * 7 + ft.val2,
    });
  }

  // 3. Player Sculpted Varnished Walnut Rack strictly inside felt
  const rackW = Math.min(felt.width - 14, 780);
  const rackX = felt.left + (felt.width - rackW) / 2;
  drawWalnutRack(ctx, rackX, rackY, rackW, rackH);

  const hand = round.playerHand;
  const n = hand.length;
  const maxSlotW = Math.min(68, (rackW - 26) / Math.max(1, n) - 5);
  const tileW = Math.max(30, maxSlotW);
  const tileH = Math.min(rackH - 14, tileW * 1.72);
  const adjustedW = tileH / 1.72;
  const gap = Math.min(8, Math.max(3, (rackW - 24 - adjustedW * n) / Math.max(1, n - 1)));
  const totalHandW = n * adjustedW + Math.max(0, n - 1) * gap;
  const handStartX = rackX + (rackW - totalHandW) / 2 + adjustedW / 2;

  boardState.rackSlots = [];
  // Aide (directive du chef du 06/12, décision d'Anthony) : surlignage des dominos jouables pendant les
  // 10 premières parties, puis coupé automatiquement ; réactivable/désactivable dans le Menu (« Aide »).
  const helpOn = isPlayerTurn && isHelpEnabled();
  const playableIds = helpOn
    ? new Set(getLegalMoves(hand, round.openLeft, round.openRight, round.forcedTileId).map((m) => m.tile.id))
    : null;
  for (let i = 0; i < n; i++) {
    const tile = hand[i];
    const sx = handStartX + i * (adjustedW + gap);
    const sy = rackY + rackH / 2 - 2;
    const isSelected = boardState.selectedTileId === tile.id;
    const isBeingDragged = boardState.dragging?.tile?.id === tile.id && boardState.dragging.moved;
    const shakeX = computeShakeOffsetX(boardState, tile.id, nowMs);

    boardState.rackSlots.push({
      tile,
      x: sx,
      y: sy,
      w: adjustedW,
      h: tileH,
    });

    if (isBeingDragged) continue;

    // Surlignage seulement si l'Aide est active (10 premières parties ou choix du joueur).
    const isPlayable = Boolean(playableIds && playableIds.has(tile.id));
    drawWoodDomino(ctx, {
      x: sx + shakeX,
      y: sy,
      w: adjustedW,
      h: tileH,
      orientation: 'vertical',
      val1: tile.a,
      val2: tile.b,
      woodId: save.woodId,
      lifted: isSelected ? 0.85 : 0,
      selected: isSelected,
      playableHighlight: isPlayable && !isSelected,
      dim: Boolean(playableIds) && !isPlayable && !isSelected,
      showDigits: save.showDigits,
      seedOffset: tile.a * 7 + tile.b,
    });
  }

  // 4. Selected Domino 4-Way Rotation Preview Coaster (lower-right above rack)
  boardState.previewRect = null;
  const selectedTile =
    isPlayerTurn && boardState.selectedTileId
      ? hand.find((x) => x.id === boardState.selectedTileId)
      : null;
  if (selectedTile && !(boardState.dragging && boardState.dragging.moved)) {
    const previewX = felt.left + felt.width - 52;
    const previewY = Math.max(felt.top + 86, rackY - 48);
    drawRotationPreviewCoaster(ctx, boardState, selectedTile, previewX, previewY, nowMs);
  }

  // 5. Dragged tile floating above everything in its EXACT manual 4-way orientation
  if (boardState.dragging && boardState.dragging.moved) {
    const d = boardState.dragging;
    const faces = getRotatedTileFaces(d.tile, boardState.selectedRotation);
    const isHoriz = faces.orientation === 'horizontal';
    drawWoodDomino(ctx, {
      x: d.x,
      y: d.y,
      w: isHoriz ? 94 : 50,
      h: isHoriz ? 50 : 94,
      orientation: faces.orientation,
      val1: faces.val1,
      val2: faces.val2,
      woodId: save.woodId,
      lifted: 1.0,
      selected: true,
      playableHighlight: false,
      dim: false,
      showDigits: save.showDigits,
      seedOffset: d.tile.a * 7 + d.tile.b,
      rotation: -0.03,
    });
  }
}

function renderPuzzleCanvas(timeSec) {
  const info = resizeCanvasHiDpi(el.puzzleCanvas);
  if (!info) return;
  const { ctx, w, h } = info;
  const felt = drawTealFeltBackground(ctx, w, h, timeSec);
  const nowMs = performance.now();

  const oppCount = puzzleState.opponentHand.length;
  const oppTileW = 25;
  const oppTileH = 38;
  const oppSpan = oppCount * (oppTileW + 6) - 6;
  const oppX0 = felt.left + (felt.width - oppSpan) / 2 + oppTileW / 2;
  for (let i = 0; i < oppCount; i++) {
    drawWoodDomino(ctx, {
      x: oppX0 + i * (oppTileW + 6),
      y: felt.top + 24,
      w: oppTileW,
      h: oppTileH,
      orientation: 'vertical',
      woodId: save.woodId,
      faceDown: true,
      seedOffset: 77,
    });
  }

  const rackH = Math.min(110, Math.max(88, felt.height * 0.25));
  const rackY = h - felt.border - rackH - 12;
  puzzleState.rackY = rackY;
  const chainTop = felt.top + 52;
  const chainH = Math.max(130, rackY - chainTop - 10);

  const layout = computeChainLayout(puzzleState.chain, felt.width, chainH, { x: 64, y: 16 });
  for (const it of layout.items) {
    it.x += felt.left;
    it.y += chainTop;
  }
  if (layout.anchors.left) {
    layout.anchors.left.x += felt.left;
    layout.anchors.left.y += chainTop;
  }
  if (layout.anchors.right) {
    layout.anchors.right.x += felt.left;
    layout.anchors.right.y += chainTop;
  }
  puzzleState.layout = layout;

  const isPlaying = puzzleState.status === 'playing';

  // ZERO automatic glowing drop anchors
  for (const it of layout.items) {
    drawWoodDomino(ctx, {
      x: it.x,
      y: it.y,
      w: it.w,
      h: it.h,
      orientation: it.orientation,
      val1: it.val1,
      val2: it.val2,
      woodId: save.woodId,
      showDigits: save.showDigits,
      seedOffset: it.tile.a * 7 + it.tile.b,
    });
  }

  const rackW = Math.min(felt.width - 18, 440);
  const rackX = felt.left + (felt.width - rackW) / 2;
  drawWalnutRack(ctx, rackX, rackY, rackW, rackH);

  const hand = puzzleState.playerHand;
  const n = hand.length;
  const tw = Math.min(118, (rackW - 28) / Math.max(2, n) - 10);
  const th = tw * 0.54;
  const gap = 14;
  const totalW = n * tw + Math.max(0, n - 1) * gap;
  const x0 = rackX + (rackW - totalW) / 2 + tw / 2;

  puzzleState.rackSlots = [];
  for (let i = 0; i < n; i++) {
    const tile = hand[i];
    const sx = x0 + i * (tw + gap);
    const sy = rackY + rackH / 2 - 2;
    const isSelected = puzzleState.selectedTileId === tile.id;
    const isDragged = puzzleState.dragging?.tile?.id === tile.id && puzzleState.dragging.moved;
    const shakeX = computeShakeOffsetX(puzzleState, tile.id, nowMs);

    puzzleState.rackSlots.push({ tile, x: sx, y: sy, w: tw, h: th });
    if (isDragged) continue;

    drawWoodDomino(ctx, {
      x: sx + shakeX,
      y: sy,
      w: tw,
      h: th,
      orientation: 'horizontal',
      val1: tile.a,
      val2: tile.b,
      woodId: save.woodId,
      lifted: isSelected ? 0.85 : 0,
      selected: isSelected,
      playableHighlight: false,
      dim: false,
      showDigits: save.showDigits,
      seedOffset: tile.a * 7 + tile.b,
    });
  }

  puzzleState.previewRect = null;
  const selectedTile =
    isPlaying && puzzleState.selectedTileId
      ? hand.find((x) => x.id === puzzleState.selectedTileId)
      : null;
  if (selectedTile && !(puzzleState.dragging && puzzleState.dragging.moved)) {
    const previewX = felt.left + felt.width - 52;
    const previewY = Math.max(felt.top + 86, rackY - 48);
    drawRotationPreviewCoaster(ctx, puzzleState, selectedTile, previewX, previewY, nowMs);
  }

  if (puzzleState.dragging && puzzleState.dragging.moved) {
    const d = puzzleState.dragging;
    const faces = getRotatedTileFaces(d.tile, puzzleState.selectedRotation);
    const isHoriz = faces.orientation === 'horizontal';
    drawWoodDomino(ctx, {
      x: d.x,
      y: d.y,
      w: isHoriz ? 102 : 54,
      h: isHoriz ? 54 : 102,
      orientation: faces.orientation,
      val1: faces.val1,
      val2: faces.val2,
      woodId: save.woodId,
      lifted: 1.0,
      selected: true,
      playableHighlight: false,
      dim: false,
      showDigits: save.showDigits,
      seedOffset: d.tile.a * 7 + d.tile.b,
      rotation: -0.03,
    });
  }
}

let lastFrameMs = performance.now();
const fpsState = {
  frames: 0,
  windowStartMs: performance.now(),
  windowWallMs: Date.now(),
  windowGameSec: 0,
  currentFps: 60,
  lastDtMs: 16.67,
  chronoRatio: 1,
  el: null,
};

function initFpsOverlay() {
  if (!SHOW_FPS_HUD || fpsState.el) return;
  const pill = document.createElement('div');
  pill.id = 'fps-qa-overlay';
  pill.className = 'fps-qa-overlay';
  pill.textContent = '60.0 FPS · 1.00x';
  document.body.appendChild(pill);
  fpsState.el = pill;
}

function mainLoop(nowMs) {
  const rawDtMs = Math.max(0, nowMs - lastFrameMs);
  const dtSec = Math.min(0.1, rawDtMs / 1000);
  lastFrameMs = nowMs;
  const timeSec = nowMs / 1000;

  fpsState.frames += 1;
  fpsState.lastDtMs = rawDtMs;
  fpsState.windowGameSec += dtSec;
  const winElapsed = nowMs - fpsState.windowStartMs;
  if (winElapsed >= 500) {
    fpsState.currentFps = (fpsState.frames * 1000) / winElapsed;
    const wallSec = Math.max(0.001, (Date.now() - fpsState.windowWallMs) / 1000);
    fpsState.chronoRatio = fpsState.windowGameSec / wallSec;
    fpsState.frames = 0;
    fpsState.windowStartMs = nowMs;
    fpsState.windowWallMs = Date.now();
    fpsState.windowGameSec = 0;
    if (fpsState.el) {
      fpsState.el.textContent = `${fpsState.currentFps.toFixed(1)} FPS · ${fpsState.chronoRatio.toFixed(2)}x`;
    }
  }

  if (activeScreen === 'table' || activeScreen === 'puzzle') {
    ads.tickActiveSeconds(dtSec);
  }

  ambiance.render(timeSec);

  if (activeScreen === 'home') renderHomeShowcase(timeSec);
  else if (activeScreen === 'table') renderClassicTableCanvas(timeSec);
  else if (activeScreen === 'puzzle') renderPuzzleCanvas(timeSec);

  requestAnimationFrame(mainLoop);
}

// ============================================================================
// POINTER (TOUCH + MOUSE DRAG/DROP, 4-WAY ROTATE & FREE PLACEMENT) HANDLERS
// ============================================================================

function getCanvasPoint(canvas, evt) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: evt.clientX - rect.left,
    y: evt.clientY - rect.top,
  };
}

function hitTestRack(slots, px, py) {
  for (const s of slots) {
    if (Math.abs(px - s.x) <= s.w / 2 + 8 && Math.abs(py - s.y) <= s.h / 2 + 12) {
      return s;
    }
  }
  return null;
}

function hitTestPreview(previewRect, px, py) {
  if (!previewRect) return false;
  return Math.hypot(px - previewRect.x, py - previewRect.y) <= previewRect.r;
}

function bindBoardCanvasPointer(canvas, mode) {
  const getState = () => (mode === 'classic' ? boardState : puzzleState);

  // Right-click on canvas rotates the selected domino +90° (0° -> 90° -> 180° -> 270°)
  canvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    audio.unlockFromGesture();
    rotateSelectedTile(mode);
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button === 2) return; // handled by contextmenu
    audio.unlockFromGesture();
    const st = getState();
    const isPlaying =
      mode === 'classic'
        ? activeMatch && activeMatch.round.status === 'playing' && activeMatch.round.currentTurn === 'player'
        : puzzleState.status === 'playing';
    if (!isPlaying) return;

    const pt = getCanvasPoint(canvas, e);
    const hand = mode === 'classic' ? activeMatch.round.playerHand : puzzleState.playerHand;

    // 1. Check floating 4-way preview coaster (tap to rotate +90°, or drag onto felt!)
    if (st.selectedTileId && hitTestPreview(st.previewRect, pt.x, pt.y)) {
      const tile = hand.find((x) => x.id === st.selectedTileId);
      if (tile) {
        canvas.setPointerCapture(e.pointerId);
        st.dragging = {
          tile,
          x: pt.x,
          y: pt.y,
          startX: pt.x,
          startY: pt.y,
          moved: false,
          wasAlreadySelected: true,
          fromPreview: true,
        };
        return;
      }
    }

    // 2. Check rack tile (ALL tiles selectable — ZERO hints!)
    const hitSlot = hitTestRack(st.rackSlots, pt.x, pt.y);
    if (hitSlot) {
      canvas.setPointerCapture(e.pointerId);
      const wasAlreadySelected = st.selectedTileId === hitSlot.tile.id;
      if (!wasAlreadySelected) {
        st.selectedTileId = hitSlot.tile.id;
        st.selectedRotation = 0;
        audio.playWoodPick();
        if (mode === 'classic') syncTableHud();
        else syncPuzzleHud();
      }
      st.dragging = {
        tile: hitSlot.tile,
        x: pt.x,
        y: pt.y,
        startX: pt.x,
        startY: pt.y,
        moved: false,
        wasAlreadySelected,
        fromPreview: false,
      };
      return;
    }

    // 3. Free tap on the felt table when a domino is selected -> place at chosen left/right end (strict 4-way validation!)
    if (st.selectedTileId && st.layout && pt.y < st.rackY) {
      const tile = hand.find((x) => x.id === st.selectedTileId);
      if (tile) {
        const chosenSide = resolveManualDropSide(st.layout, pt.x, pt.y);
        if (chosenSide) {
          if (mode === 'classic') tryManualClassicPlacement(tile, chosenSide, { x: pt.x, y: pt.y });
          else tryManualPuzzlePlacement(tile, chosenSide, { x: pt.x, y: pt.y });
        }
      }
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    const st = getState();
    if (!st.dragging) return;
    const pt = getCanvasPoint(canvas, e);
    st.dragging.x = pt.x;
    st.dragging.y = pt.y;
    if (Math.hypot(pt.x - st.dragging.startX, pt.y - st.dragging.startY) > 10) {
      st.dragging.moved = true;
    }
  });

  const finishDrag = () => {
    const st = getState();
    if (!st.dragging) return;
    const drag = st.dragging;
    st.dragging = null;

    if (!drag.moved) {
      // Quick re-click on already-selected domino (or preview coaster) rotates +90°!
      if (drag.wasAlreadySelected || drag.fromPreview) {
        rotateSelectedTile(mode);
      }
      return;
    }

    // Dragged onto the felt above the walnut rack -> choose closest end & validate strictly!
    if (drag.y < st.rackY + 6 && st.layout) {
      const chosenSide = resolveManualDropSide(st.layout, drag.x, drag.y);
      if (chosenSide) {
        if (mode === 'classic') {
          tryManualClassicPlacement(drag.tile, chosenSide, { x: drag.x, y: drag.y });
        } else {
          tryManualPuzzlePlacement(drag.tile, chosenSide, { x: drag.x, y: drag.y });
        }
      }
    }
  };

  canvas.addEventListener('pointerup', finishDrag);
  canvas.addEventListener('pointercancel', finishDrag);
}

// ============================================================================
// KEYBOARD CONTROLS FOR PC (ZERO HINTS + 4-WAY ROTATION WITH 'R')
// ============================================================================

window.addEventListener('keydown', (e) => {
  if (!el.modalBackdrop.classList.contains('hidden')) {
    if (e.key === 'Escape' && el.modalRound.classList.contains('hidden')) closeModals();
    return;
  }

  if (activeScreen === 'club') {
    if (e.key === 'ArrowLeft') {
      clubOpponentIndex = (clubOpponentIndex + 99) % 100;
      setScenePlace(OPPONENTS_100[clubOpponentIndex].id, false);
      renderClubRegular();
    } else if (e.key === 'ArrowRight') {
      clubOpponentIndex = (clubOpponentIndex + 1) % 100;
      setScenePlace(OPPONENTS_100[clubOpponentIndex].id, false);
      renderClubRegular();
    }
    return;
  }

  if (activeScreen === 'puzzle' && puzzleState.status === 'playing') {
    if (e.key.toLowerCase() === 'r') {
      rotateSelectedTile('puzzle');
    } else if (e.key === '1' || e.key.toLowerCase() === 'l') {
      const tile = puzzleState.playerHand.find((x) => x.id === puzzleState.selectedTileId);
      if (tile) tryManualPuzzlePlacement(tile, 'left');
    } else if (e.key === '2') {
      const tile = puzzleState.playerHand.find((x) => x.id === puzzleState.selectedTileId);
      if (tile) tryManualPuzzlePlacement(tile, 'right');
    }
    return;
  }

  if (activeScreen === 'table' && activeMatch && activeMatch.round.currentTurn === 'player') {
    const round = activeMatch.round;
    const allTileIds = round.playerHand.map((x) => x.id);

    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      if (allTileIds.length === 0) return;
      const curIdx = allTileIds.indexOf(boardState.selectedTileId);
      const step = e.key === 'ArrowRight' ? 1 : -1;
      const nextIdx = curIdx === -1 ? 0 : (curIdx + step + allTileIds.length) % allTileIds.length;
      boardState.selectedTileId = allTileIds[nextIdx];
      boardState.selectedRotation = 0;
      audio.playWoodPick();
      syncTableHud();
    } else if (e.key.toLowerCase() === 'r') {
      rotateSelectedTile('classic');
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      playSelectedClassicTile();
    } else if (e.key.toLowerCase() === 'l' || e.key === '1') {
      const tile = round.playerHand.find((x) => x.id === boardState.selectedTileId);
      if (tile) tryManualClassicPlacement(tile, round.chain.length === 0 ? 'center' : 'left');
    } else if (e.key === '2') {
      const tile = round.playerHand.find((x) => x.id === boardState.selectedTileId);
      if (tile) tryManualClassicPlacement(tile, round.chain.length === 0 ? 'center' : 'right');
    } else if (e.key.toLowerCase() === 'd') {
      handlePlayerDrawOrPass();
    } else if (e.key.toLowerCase() === 'u' || e.key.toLowerCase() === 'z') {
      handlePlayerUndo();
    }
  }
});

function playSelectedClassicTile() {
  if (!activeMatch || activeMatch.round.currentTurn !== 'player') return;
  const round = activeMatch.round;
  const tile = round.playerHand.find((x) => x.id === boardState.selectedTileId);
  if (!tile) {
    showToast(t('select_tile_first'), 1600);
    return;
  }
  if (round.chain.length === 0) {
    tryManualClassicPlacement(tile, 'center');
    return;
  }
  // Never auto-pick a side for the player — ask them to tap/drop on left or right end!
  showToast(t('tap_end_to_place'), 2000);
}

// ============================================================================
// WIRE UI BUTTONS & INITIALIZE
// ============================================================================

function populateLanguageSelector() {
  el.optLang.innerHTML = '';
  for (const lang of SUPPORTED_LANGUAGES) {
    const opt = document.createElement('option');
    opt.value = lang.code;
    opt.textContent = lang.name;
    if (lang.code === save.lang) opt.selected = true;
    el.optLang.appendChild(opt);
  }
}

function wireEvents() {
  // Home
  document.getElementById('btn-home-play').onclick = () => {
    audio.unlockFromGesture();
    startMatchForChallenge(save.highestChallengeUnlocked || 1);
  };
  document.getElementById('btn-home-puzzle').onclick = () => {
    audio.unlockFromGesture();
    loadDailyPuzzle(DAILY_PUZZLES[getTodayPuzzleIndex()].id);
    showScreen('puzzle');
  };
  document.getElementById('btn-home-club').onclick = () => {
    audio.unlockFromGesture();
    showScreen('club');
  };
  document.getElementById('btn-home-menu').onclick = () => openModal(el.modalMenu);
  document.getElementById('btn-home-help').onclick = () => openModal(el.modalRules);
  if (el.homeLivesPill) {
    el.homeLivesPill.onclick = () => openLivesModal(false, null);
  }

  // Table dock
  document.getElementById('btn-table-menu').onclick = () => openModal(el.modalMenu);
  if (el.tableLivesPill) {
    el.tableLivesPill.onclick = () => openLivesModal(false, null);
  }
  document.getElementById('btn-table-club').onclick = () => {
    if (activeMatch) clubOpponentIndex = activeMatch.opponentId - 1;
    showScreen('club');
  };
  el.btnTablePlay.onclick = () => {
    audio.unlockFromGesture();
    playSelectedClassicTile();
  };
  if (el.btnTableRotate) {
    el.btnTableRotate.onclick = () => {
      audio.unlockFromGesture();
      rotateSelectedTile('classic');
    };
  }
  el.btnTableDraw.onclick = () => {
    audio.unlockFromGesture();
    handlePlayerDrawOrPass();
  };
  el.btnTableUndo.onclick = () => handlePlayerUndo();

  // Puzzle screen
  document.getElementById('btn-puzzle-back').onclick = () => showScreen('home');
  document.getElementById('btn-puzzle-menu').onclick = () => openModal(el.modalMenu);
  document.getElementById('btn-puzzle-history').onclick = () => openPuzzleHistoryModal();
  if (el.btnPuzzleRotate) {
    el.btnPuzzleRotate.onclick = () => {
      audio.unlockFromGesture();
      rotateSelectedTile('puzzle');
    };
  }
  document.getElementById('btn-puzzle-hint').onclick = () => {
    el.puzzleResultExplain.textContent = puzzleText(puzzleState.puzzle, 'hint');
    el.puzzleResultTitle.innerHTML = `<span class="inline-meta">${svgIco('bulb', 'sm')}<span>${t('hint')}</span></span>`;
    el.puzzleResultCard.classList.remove('hidden');
  };
  el.btnPuzzlePlace.onclick = () => {
    if (puzzleState.status !== 'playing') return;
    const tile = puzzleState.playerHand.find((x) => x.id === puzzleState.selectedTileId);
    if (!tile) {
      el.puzzleResultTitle.textContent = t('select_tile_first');
      el.puzzleResultExplain.textContent = t('tap_end_to_place');
      el.puzzleResultCard.classList.remove('hidden');
      return;
    }
    el.puzzleResultTitle.textContent = t('choose_side');
    el.puzzleResultExplain.textContent = t('tap_end_to_place');
    el.puzzleResultCard.classList.remove('hidden');
  };
  document.getElementById('btn-puzzle-replay').onclick = () => startPuzzleStepReplay();
  document.getElementById('btn-puzzle-retry').onclick = () => loadDailyPuzzle(puzzleState.puzzle.id);
  document.getElementById('btn-puzzle-next').onclick = () => {
    const nextId = (puzzleState.puzzle.id % DAILY_PUZZLES.length) + 1;
    loadDailyPuzzle(nextId);
  };

  // Club tabs & carousel
  document.getElementById('btn-club-back').onclick = () => showScreen('home');
  document.getElementById('btn-club-menu').onclick = () => openModal(el.modalMenu);
  document.querySelectorAll('.club-tab-v2').forEach((btn) => {
    btn.onclick = () => {
      const tab = btn.dataset.clubTab;
      if (tab === 'home') {
        showScreen('home');
        return;
      }
      document.querySelectorAll('.club-tab-v2').forEach((b) => b.classList.toggle('active', b === btn));
      ['regulars', 'woods', 'challenges'].forEach((p) => {
        document.getElementById(`club-panel-${p}`).classList.toggle('active', p === tab);
      });
    };
  });
  document.getElementById('btn-opp-prev').onclick = () => {
    clubOpponentIndex = (clubOpponentIndex + 99) % 100;
    setScenePlace(OPPONENTS_100[clubOpponentIndex].id, false);
    audio.playWoodPick();
    renderClubRegular();
  };
  document.getElementById('btn-opp-next').onclick = () => {
    clubOpponentIndex = (clubOpponentIndex + 1) % 100;
    setScenePlace(OPPONENTS_100[clubOpponentIndex].id, false);
    audio.playWoodPick();
    renderClubRegular();
  };
  document.querySelectorAll('#regulars-chapter-bar .chapter-pill').forEach((btn) => {
    btn.onclick = () => {
      clubOpponentIndex = Math.max(0, Number(btn.dataset.jump) - 1);
      setScenePlace(OPPONENTS_100[clubOpponentIndex].id, false);
      renderClubRegular();
    };
  });
  document.getElementById('btn-sit-at-table').onclick = () => {
    audio.unlockFromGesture();
    startMatchForChallenge(OPPONENTS_100[clubOpponentIndex].id);
  };

  // Result screen
  document.getElementById('btn-result-menu').onclick = () => openModal(el.modalMenu);
  document.getElementById('btn-result-settings').onclick = () => openModal(el.modalMenu);
  document.getElementById('btn-result-rematch').onclick = () => {
    audio.unlockFromGesture();
    startMatchForChallenge(activeMatch?.challengeId || 1);
  };
  el.btnResultNext.onclick = () => {
    const next = Math.min(100, (activeMatch?.challengeId || 1) + 1);
    startMatchForChallenge(next);
  };
  document.getElementById('btn-result-leave').onclick = async () => {
    await ads.maybeShowLeaveTableInterstitial();
    showScreen('home');
  };

  // 5-Lives Modal Actions
  el.btnLivesGift.onclick = () => {
    const res = claimDailyGift30m(save);
    if (res.ok) {
      audio.playWarmChord(true);
      showLivesModalMsg(t('lives_unlimited_on'));
      resumeAfterLifeGain();
    }
  };
  el.btnLivesBuy1.onclick = () => {
    const res = buyLifeWithTokens(save);
    if (res.ok) {
      audio.playWarmChord(true);
      showLivesModalMsg(t('lives_gained'));
      resumeAfterLifeGain();
    } else if (res.reason === 'insufficient_tokens') {
      showLivesModalMsg(t('lives_not_enough', { have: res.tokens, cost: LIFE_COIN_COST }));
    }
  };
  el.btnLivesBuy2h.onclick = () => {
    const res = buyUnlimited2hWithTokens(save);
    if (res.ok) {
      audio.playWarmChord(true);
      showLivesModalMsg(t('lives_unlimited_on'));
      resumeAfterLifeGain();
    } else if (res.reason === 'insufficient_tokens') {
      showLivesModalMsg(t('lives_not_enough', { have: res.tokens, cost: UNLIMITED_2H_COST }));
    }
  };
  el.btnLivesAd.onclick = async () => {
    if (!ads.isRewardedAvailable()) return;
    const ok = await ads.requestRewardedLife();
    if (ok) {
      grantLifeFromAd(save);
      audio.playWarmChord(true);
      syncLivesUi();
      if (pendingLivesResume) {
        resumeAfterLifeGain();
      } else {
        openLivesModal(false, null);
        showLivesModalMsg(t('lives_gained'));
      }
    } else {
      openLivesModal(livesModalOutOfLives, pendingLivesResume);
    }
  };
  document.getElementById('btn-close-lives').onclick = () => {
    pendingLivesResume = null;
    livesModalOutOfLives = false;
    closeModals();
  };

  // Modals
  el.optMusic.checked = save.musicEnabled;
  el.optSfx.checked = save.sfxEnabled;
  el.optDigits.checked = save.showDigits;
  el.optMusic.onchange = () => {
    save.musicEnabled = el.optMusic.checked;
    audio.setMusicEnabled(save.musicEnabled);
    persistSave(save);
  };
  el.optSfx.onchange = () => {
    save.sfxEnabled = el.optSfx.checked;
    audio.setSfxEnabled(save.sfxEnabled);
    persistSave(save);
  };
  el.optDigits.onchange = () => {
    save.showDigits = el.optDigits.checked;
    persistSave(save);
  };
  if (el.optHelp) {
    el.optHelp.checked = isHelpEnabled();
    el.optHelp.onchange = () => {
      save.helpMode = el.optHelp.checked ? 'on' : 'off';
      persistSave(save);
    };
  }
  el.optLang.onchange = () => {
    save.lang = el.optLang.value;
    persistSave(save);
    applyTranslations();
  };
  document.getElementById('btn-open-rules').onclick = () => openModal(el.modalRules);
  document.getElementById('btn-menu-home').onclick = () => {
    closeModals();
    showScreen('home');
  };
  document.getElementById('btn-close-menu').onclick = () => closeModals();
  document.getElementById('btn-close-rules').onclick = () => closeModals();
  document.getElementById('btn-close-history').onclick = () => closeModals();
  document.getElementById('btn-continue-round').onclick = () => {
    closeModals();
    if (activeMatch) {
      // Une manche suivante dans un match commencé est toujours gratuite (la vie ne se joue qu'au match).
      startNextRound(activeMatch);
      boardState.selectedTileId = null;
      boardState.selectedRotation = 0;
      audio.playShuffle();
      syncTableHud();
      prepareCurrentTurn();
    }
  };
  el.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === el.modalBackdrop && el.modalRound.classList.contains('hidden')) {
      pendingLivesResume = null;
      livesModalOutOfLives = false;
      closeModals();
    }
  });

  bindBoardCanvasPointer(el.gameCanvas, 'classic');
  bindBoardCanvasPointer(el.puzzleCanvas, 'puzzle');
  window.addEventListener('resize', resizeAllCanvases);
}

// Read-only QA inspection bridge for automated Chrome verification (zero effect on gameplay)
window.__DOMINO_QA__ = {
  getState: () => ({
    activeScreen,
    save: {
      tokens: save.tokens,
      lives: save.lives,
      nextLifeAt: save.nextLifeAt,
      unlimitedUntil: save.unlimitedUntil,
      dailyGiftDate: save.dailyGiftDate,
      lang: save.lang,
      completedChallenges: [...(save.completedChallenges || [])],
      lastMatchEarnedTokens,
    },
    match: activeMatch
      ? {
          challengeId: activeMatch.challengeId,
          playerScore: activeMatch.playerScore,
          opponentScore: activeMatch.opponentScore,
          roundStatus: activeMatch.round.status,
          currentTurn: activeMatch.round.currentTurn,
          openLeft: activeMatch.round.openLeft,
          openRight: activeMatch.round.openRight,
          chainLen: activeMatch.round.chain.length,
          boneyardLen: activeMatch.round.boneyard.length,
          playerHand: activeMatch.round.playerHand.map((x) => ({ id: x.id, a: x.a, b: x.b })),
        }
      : null,
    board: {
      selectedTileId: boardState.selectedTileId,
      selectedRotation: boardState.selectedRotation,
      rackSlots: boardState.rackSlots.map((s) => ({ id: s.tile.id, x: s.x, y: s.y })),
      items: (boardState.layout?.items || []).map((it) => ({
        x: it.x,
        y: it.y,
        w: it.w,
        h: it.h,
        orientation: it.orientation,
        val1: it.val1,
        val2: it.val2,
      })),
      anchors: boardState.layout?.anchors || null,
      previewRect: boardState.previewRect,
    },
  }),
  startChallenge: (id) => startMatchForChallenge(id),
  helpEnabled: () => isHelpEnabled(),
  // Affichage seul pour le contrôle des textes (n'enregistre rien dans la sauvegarde)
  previewResult: (won = true) => {
    if (!activeMatch) return false;
    activeMatch.matchWinner = won ? 'player' : 'opponent';
    if (!activeMatch.roundHistory.length) {
      activeMatch.roundHistory.push({ playerTotal: activeMatch.playerScore, opponentTotal: activeMatch.opponentScore });
    }
    lastMatchEarnedTokens = won ? 24 : 0;
    openResultScreen();
    return true;
  },
  openPuzzle: (id = 1) => { showScreen('puzzle'); loadDailyPuzzle(id); return true; },
  isGamePix: () => IS_GAMEPIX,
  isRewardedAvailable: () => ads.isRewardedAvailable(),
  getFpsStats: () => ({
    fps: Number(fpsState.currentFps.toFixed(1)),
    chronoRatio: Number(fpsState.chronoRatio.toFixed(3)),
    overlayVisible: Boolean(fpsState.el),
  }),
  setLang: (code) => { save.lang = code; persistSave(save); applyTranslations(); if (activeScreen === 'club') { renderClubRegular(); renderWoodsPanel(); renderChallengesPanel(); } },
  showScreen: (name) => showScreen(name),
  setTotalMatches: (n, mode = 'auto') => { save.totalMatches = n; save.helpMode = mode; persistSave(save); applyTranslations(); },
  simulateRoundLossOnCurrentChallenge: () => {
    if (!activeMatch) return null;
    activeMatch.round.roundWinner = 'opponent';
    activeMatch.round.roundPoints = 12;
    activeMatch.opponentScore += 12;
    activeMatch.round.status = 'domino';
    if (activeMatch.opponentScore >= activeMatch.targetScore) {
      activeMatch.matchWinner = 'opponent';
    }
    handleRoundEnded();
    return syncLives(save);
  },
  openLivesModal: (outOfLives = true) => openLivesModal(outOfLives, null),
  setSaveTokensAndLives: (tokens, lives, nextLifeAt = 0) => {
    save.tokens = tokens;
    save.lives = lives;
    save.nextLifeAt = nextLifeAt;
    save.unlimitedUntil = 0;
    persistSave(save);
    syncLivesUi();
  },
};

// ============================================================================
// FINITION 31 LANGUES + TÉLÉPHONE COUCHÉ (Claude, 06/12)
// ============================================================================
// 1) Ajustement automatique des libellés : un texte trop long pour son bouton ou sa
//    plaque est réduit (jusqu'à 62 %), puis passe sur 2 lignes — jamais coupé par « … ».
const FIT_SELECTOR = [
  '.riv-btn-inner', '.table-place-name', '.score-who', '.badge-brass-mini', '.challenge-info-title',
  '.challenge-info-place', '.table-toast', '.club-tab-v2 span', '.lives-action-plaque span',
  '.discover-apps-link span', '.mini-sign-top', '.turn-plaque-v2 span', '.result-title-v2 span',
  '.signboard-main-title', '.toggle-row > span', '.select-row > span', '.boneyard-pill span',
].join(',');
function fitOne(node) {
  node.style.fontSize = '';
  node.style.whiteSpace = '';
  node.style.lineHeight = '';
  if (!node.isConnected || !node.offsetParent) return;
  const box = node.matches('.riv-btn-inner, .table-place-name, .score-who, .challenge-info-title, .challenge-info-place, .table-toast')
    ? node
    : node.parentElement;
  const inline = getComputedStyle(node).display === 'inline';
  const overflowing = () => (!inline && node.scrollWidth > node.clientWidth + 0.5) || (box !== node && box.scrollWidth > box.clientWidth + 0.5);
  if (!overflowing()) return;
  const base = parseFloat(getComputedStyle(node).fontSize) || 12;
  let size = base;
  while (overflowing() && size > base * 0.62) {
    size -= 0.5;
    node.style.fontSize = `${size}px`;
  }
  if (overflowing()) {
    node.style.whiteSpace = 'normal';
    node.style.lineHeight = '1.05';
  }
}
let fitPending = false;
function fitTexts() {
  if (fitPending) return;
  fitPending = true;
  requestAnimationFrame(() => {
    fitPending = false;
    document.querySelectorAll(FIT_SELECTOR).forEach(fitOne);
    document.querySelectorAll('.riviera-frame-box').forEach((box) => {
      if (box.offsetParent) layoutFrameBox(box);
    });
  });
}

// 2) Grand cadre sculpté en paysage : la vraie peinture (792×1108) découpée en 5 bandes
//    verticales — gauche, remplissage, centre avec la coquille, remplissage, droite.
//    Hauteur à l'échelle exacte ; seules les 2 bandes unies de bois/lin s'allongent.
const LANDSCAPE_MQ = window.matchMedia('(orientation: landscape) and (max-height: 600px)');
const FRAME_W = 792;
const FRAME_H = 1108;
// Découpe horizontale (cadre plus large que la peinture) : 5 colonnes, la coquille reste entière au centre.
const COLS = [[0, 170, 'fixed'], [170, 230, 'fill'], [230, 562, 'fixed'], [562, 622, 'fill'], [622, 792, 'fixed']];
// Découpe verticale (cadre plus haut que la peinture) : haut avec coquille et coins, côtés unis, bas avec coins.
const ROWS = [[0, 240, 'fixed'], [240, 940, 'fill'], [940, 1108, 'fixed']];
function layoutFrameBox(box) {
  const content = box.querySelector('.riviera-frame-content');
  box.classList.add('is-sliced');
  let holder = box.querySelector(':scope > .frame-slices');
  if (!holder) {
    holder = document.createElement('div');
    holder.className = 'frame-slices';
    holder.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 5; i++) holder.appendChild(document.createElement('div'));
    box.insertBefore(holder, box.firstChild);
  }
  const W = box.clientWidth;
  const parentH = box.parentElement ? box.parentElement.clientHeight : 0;
  if (W < 10 || parentH < 10) return;
  // Hauteur : la proportion d'origine de la peinture si le contenu y tient, sinon juste ce qu'il faut
  // (jamais plus que la place disponible ; le reste défile à l'intérieur).
  if (W / parentH < FRAME_W / FRAME_H && content) {
    const kk = W / FRAME_W;
    const natural = FRAME_H * kk;
    const prevBottom = content.style.bottom;
    content.style.top = `${216 * kk + 2}px`;
    content.style.bottom = 'auto';
    const need = content.scrollHeight + (216 + 161) * kk + 8;
    content.style.bottom = prevBottom;
    const target = Math.round(Math.min(parentH, Math.max(natural, need)));
    if (Math.abs(box.clientHeight - target) > 1) box.style.height = `${target}px`;
  } else if (box.style.height) {
    box.style.height = '';
  }
  const H = box.clientHeight;
  if (H < 10) return;
  const parts = [...holder.children];
  parts.forEach((p) => { p.style.display = 'none'; });
  let k;
  if (W / H >= FRAME_W / FRAME_H) {
    k = H / FRAME_H;
    const fillEach = Math.max(0, (W - (170 + 332 + 170) * k) / 2);
    let x = 0;
    COLS.forEach(([x0, x1, kind], i) => {
      const node = parts[i];
      const destW = kind === 'fixed' ? (x1 - x0) * k : fillEach;
      const sx = destW / (x1 - x0);
      Object.assign(node.style, {
        display: 'block', left: `${x}px`, top: '0px', width: `${destW + (i < 4 ? 0.6 : 0)}px`, height: `${H}px`,
        backgroundSize: `${FRAME_W * sx}px ${H}px`, backgroundPosition: `${-x0 * sx}px 0px`,
      });
      x += destW;
    });
  } else {
    k = W / FRAME_W;
    const fill = Math.max(0, H - (240 + 168) * k);
    let y = 0;
    ROWS.forEach(([y0, y1, kind], i) => {
      const node = parts[i];
      const destH = kind === 'fixed' ? (y1 - y0) * k : fill;
      const sy = destH / (y1 - y0);
      Object.assign(node.style, {
        display: 'block', left: '0px', top: `${y}px`, width: `${W}px`, height: `${destH + (i < 2 ? 0.6 : 0)}px`,
        backgroundSize: `${W}px ${FRAME_H * sy}px`, backgroundPosition: `0px ${-y0 * sy}px`,
      });
      y += destH;
    });
  }
  if (content) {
    content.style.left = `${162 * k + 4}px`;
    content.style.right = `${162 * k + 4}px`;
    content.style.top = `${216 * k + 2}px`;
    content.style.bottom = `${161 * k + 2}px`;
  }
}
const frameObserver = new ResizeObserver((entries) => {
  entries.forEach((e) => layoutFrameBox(e.target));
  fitTexts();
});
function initResponsiveFinish() {
  document.querySelectorAll('.riviera-frame-box').forEach((box) => {
    frameObserver.observe(box);
    layoutFrameBox(box);
  });
  LANDSCAPE_MQ.addEventListener('change', () => {
    document.querySelectorAll('.riviera-frame-box').forEach(layoutFrameBox);
    fitTexts();
  });
  new MutationObserver((mutations) => {
    if (fpsState.el && mutations.every((m) => m.target === fpsState.el || fpsState.el.contains(m.target))) {
      return;
    }
    fitTexts();
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['class'],
  });
  window.addEventListener('resize', fitTexts);
  fitTexts();
}

async function boot() {
  if (FORCE_ENGLISH) {
    save.lang = 'en-US';
    persistSave(save);
  }
  preloadTableTexture();
  initFpsOverlay();
  audio.setMusicEnabled(save.musicEnabled);
  audio.setSfxEnabled(save.sfxEnabled);
  populateLanguageSelector();
  wireEvents();
  applyTranslations();
  syncLivesUi();
  showScreen('home');
  initResponsiveFinish();

  // Tick real-clock 5-minute life timer every second
  setInterval(syncLivesUi, 1000);

  // Load optional painted manifests & Cuban music manifest asynchronously
  const [pMan, plMan] = await Promise.all([
    loadPortraitManifest(),
    loadPlaceManifest(),
    audio.initManifest(),
  ]);
  portraitManifest = pMan;
  placeManifest = plMan;

  if (audio.availableFiles.size > 0) {
    el.homeMusicPill.classList.remove('hidden');
    el.homeMusicTitle.textContent = `${t('music_label')} · 1962`;
  }

  resizeAllCanvases();
  lastFrameMs = performance.now();
  fpsState.windowStartMs = lastFrameMs;
  fpsState.windowWallMs = Date.now();
  fpsState.windowGameSec = 0;
  requestAnimationFrame(mainLoop);
}

boot();
