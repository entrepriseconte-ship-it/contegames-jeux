// ============================================================================
// TÊTES EN FOLIE ! — Point d'Entrée Principal & Orchestrateur UI PIXAR 4K (V3)
//   - 100 Missions de têtes variées + Chrono strict
//   - 5 Vies dès le niveau 5 + Minuteur 5 min + Cadeau 30 min ∞ + Pièces rares
//   - Lien "Découvrir nos autres applications" → https://contegames.com (31 langues)
// ============================================================================
import { HEADS_100, WORLDS, getHeadById } from './data/heads100.js';
import { createStoreReview } from './platform/storeReview.js';
const storeReview = createStoreReview('tetes_en_folie');
if (typeof window !== 'undefined') window.__CONTE_STORE_REVIEW__ = storeReview;
import { LEVELS_100 } from './data/levels100.js';
import {
  SUPPORTED_LOCALES,
  LOCALE_NAMES,
  getLocale,
  setLocale,
  t,
  headDisplayName
} from './i18n/translations.js';
import { AudioManager } from './audio/audioManager.js';
const ads = { initialize() {}, onLevelFinished() {}, isRewardedAvailable: () => false, async requestRewardedLife() { return false; }, async requestRewardedExtraTime() { return false; } };
import { GameEngine } from './engine/gameEngine.js';
import {
  MAX_LIVES,
  loadSave,
  recordLevelResult,
  syncLives,
  canStartLevel,
  claimDailyGift30m,
  buyLifeWithCoins,
  buyUnlimited2hWithCoins,
  grantLifeFromAd,
  refundLife,
  markRunStarted,
  clearActiveRun,
  abandonActiveRun,
  formatCountdownMs
} from './save.js';

const $ = (id) => document.getElementById(id);

let save = loadSave();
const audio = new AudioManager();

let currentLevel = Math.min(100, save.highestUnlockedLevel || 1);
let lastEndResult = null;
let revivedThisRun = false;
let lastLifeLost = false;
let pendingLevelAfterLives = null;

const canvas = $('game-canvas');
const engine = new GameEngine(canvas, audio, {
  onLevelEnd: handleLevelEnd,
  onHomeClick: showHome,
  getLivesInfo: () => syncLives(save),
  onMuteClick: () => {
    const anyOn = audio.musicEnabled || audio.sfxEnabled;
    audio.setMusicEnabled(!anyOn);
    audio.setSfxEnabled(!anyOn);
    syncAudioButtons();
  }
});

function refreshWalletUi() {
  const info = syncLives(save);
  const lvVal = $('home-lives-val');
  const lvTimer = $('home-lives-timer');
  const coinsVal = $('home-coins-val');
  if (lvVal) {
    lvVal.textContent = info.isUnlimited ? '∞' : `${info.lives}/${info.maxLives}`;
  }
  if (lvTimer) {
    if (info.isUnlimited) {
      lvTimer.textContent = formatCountdownMs(info.unlimitedRemainingMs);
      lvTimer.classList.remove('hidden');
    } else if (info.msToNextLife > 0) {
      lvTimer.textContent = formatCountdownMs(info.msToNextLife);
      lvTimer.classList.remove('hidden');
    } else {
      lvTimer.classList.add('hidden');
    }
  }
  if (coinsVal) coinsVal.textContent = String(info.coins);

  // Met aussi à jour la modale Vies si ouverte
  if (!$('modal-lives').classList.contains('hidden')) {
    renderLivesModal(false);
  }
}

function applyTranslations() {
  setLocale(getLocale());
  $('ui-title').textContent = t('title');
  $('ui-subtitle').textContent = t('subtitle');
  $('ui-play').textContent = t('play');
  $('ui-levels').textContent = t('levels');
  $('ui-album').textContent = t('album');
  $('ui-settings-btn').textContent = t('settings');
  $('ui-discover-apps').textContent = t('discoverApps');
  $('ui-rule-tap').textContent = t('ruleTap');
  $('ui-rule-ignore').textContent = t('ruleIgnore');
  $('ui-rule-hold').textContent = t('ruleHold');
  $('ui-levels-title').textContent = `${t('levels')} (100)`;
  $('ui-album-title').textContent = t('album');
  $('ui-settings-title').textContent = t('settings');
  $('ui-opt-music').textContent = t('music');
  $('ui-opt-sfx').textContent = t('sfx');
  $('ui-opt-lang').textContent = `${t('language')} (31)`;
  $('ui-close-levels').textContent = t('close');
  $('ui-close-album').textContent = t('close');
  $('ui-close-settings').textContent = t('close');
  $('ui-close-lives').textContent = t('close');
  $('ui-lives-coins-lbl').textContent = t('coins');
  $('ui-buy-life-coins').textContent = t('buyLifeCoins');
  $('ui-buy-unlimited-2h').textContent = t('buyUnlimited2h');
  $('ui-watch-ad-life').textContent = t('watchAdLife');
  $('end-score-lbl').textContent = t('score');
  $('end-time-lbl').textContent = t('time');
  $('end-coins-lbl').textContent = t('coins');
  $('ui-revive').textContent = t('reviveAd');
  $('ui-retry').textContent = t('retry');
  $('ui-menu').textContent = t('menu');
  document.title = `${t('title')} — ${t('subtitle')}`;
  syncAudioButtons();
  refreshWalletUi();
  // Met à jour le HUD du plateau sans jamais redémarrer ni réinitialiser la manche en cours
  if (engine) engine._hudCacheKey = '';
}

// Version GamePix : le lien vers nos autres applications est interdit -> bouton retiré
function isGamePixBuild() {
  try {
    const q = new URLSearchParams(location.search);
    return /gamepix/i.test(location.hostname)
      || /gamepix/i.test(document.referrer || '')
      || (q.get('platform') || '').toLowerCase() === 'gamepix'
      || q.has('gamepix')
      || typeof window.GamePix !== 'undefined'
      || window.__TETES_PLATFORM__ === 'gamepix';
  } catch {
    return false;
  }
}

function applyPlatformRules() {
  const link = $('btn-other-apps');
  if (!link) return;
  const hide = isGamePixBuild();
  link.classList.toggle('hidden', hide);
  link.setAttribute('aria-hidden', hide ? 'true' : 'false');
  if (hide) link.removeAttribute('href');
  else link.setAttribute('href', 'https://contegames.com');
}

const pauseButton = $('btn-pause');
const pauseDialog = $('pause-dialog');
pauseButton.addEventListener('click', () => {
  if (engine.mode !== 'playing') return;
  engine.setPaused(true);
  $('resume-game').textContent = getLocale().startsWith('fr') ? 'Reprendre' : 'Resume';
  pauseDialog.showModal();
});
$('resume-game').addEventListener('click', () => pauseDialog.close());
pauseDialog.addEventListener('close', () => engine.setPaused(false));
function showHome() {
  pauseButton.hidden = true;
  // Quitter une manche en cours (niv. 5+) avant victoire/fin retire 1 vie (système hermétique)
  if (engine.mode === 'playing' && engine.winDelayTimer <= 0 && save.activeRunLevel >= 5) {
    abandonActiveRun(save);
  } else if (save.activeRunLevel) {
    clearActiveRun(save);
  }
  engine.setMenuMode();
  $('screen-home').classList.remove('hidden');
  hideAllModals();
  refreshWalletUi();
}

function hideAllModals() {
  ['modal-levels', 'modal-album', 'modal-settings', 'modal-end', 'modal-lives'].forEach((id) => {
    $(id).classList.add('hidden');
  });
}

function renderLivesModal(clearFeedback = true) {
  const info = syncLives(save);
  $('ui-lives-title').textContent = info.lives <= 0 && !info.isUnlimited ? t('outOfLives') : t('livesTitle');

  const heartsRow = $('lives-hearts-row');
  heartsRow.innerHTML = '';
  for (let i = 0; i < MAX_LIVES; i++) {
    const full = info.isUnlimited || i < info.lives;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', `life-heart-svg${full ? '' : ' empty'}`);
    svg.innerHTML = '<use href="#ico-heart"/>';
    heartsRow.appendChild(svg);
  }

  if (info.isUnlimited) {
    $('lives-status-text').textContent = `${t('unlimitedActive')} • ${formatCountdownMs(info.unlimitedRemainingMs)}`;
  } else if (info.msToNextLife > 0) {
    $('lives-status-text').textContent = `${info.lives}/${info.maxLives} • ${t('nextLifeIn')} : ${formatCountdownMs(info.msToNextLife)}`;
  } else {
    $('lives-status-text').textContent = `${info.lives}/${info.maxLives} • ${t('livesFreeNote')}`;
  }

  $('lives-coins-val').textContent = String(info.coins);

  const giftBtn = $('btn-daily-gift');
  $('ui-daily-gift').textContent = info.canClaimDailyGift ? t('dailyGift30m') : t('dailyGiftClaimed');
  giftBtn.disabled = !info.canClaimDailyGift;

  const buyLifeBtn = $('btn-buy-life-coins');
  buyLifeBtn.disabled = info.isUnlimited || info.lives >= MAX_LIVES;

  // Zéro pub récompensée gratuite sur web pur : bouton masqué si aucun vrai SDK pub actif
  const adLifeBtn = $('btn-watch-ad-life');
  if (adLifeBtn) {
    const hasRewarded = ads.isRewardedAvailable();
    adLifeBtn.classList.toggle('hidden', !hasRewarded);
    adLifeBtn.disabled = !hasRewarded || info.isUnlimited || info.lives >= MAX_LIVES;
  }

  if (clearFeedback) {
    $('lives-feedback').classList.add('hidden');
    $('lives-feedback').textContent = '';
  }
}

function openLivesModal(pendingLv = null) {
  pendingLevelAfterLives = pendingLv;
  renderLivesModal(true);
  $('modal-lives').classList.remove('hidden');
}

function showLivesFeedback(msg) {
  const el = $('lives-feedback');
  el.textContent = msg;
  el.classList.remove('hidden');
}

function launchLevel(levelNum) {
  const targetLv = Math.max(1, Math.min(100, levelNum));
  if (!canStartLevel(save, targetLv)) {
    openLivesModal(targetLv);
    return;
  }
  currentLevel = targetLv;
  revivedThisRun = false;
  lastLifeLost = false;
  markRunStarted(save, currentLevel);
  hideAllModals();
  $('screen-home').classList.add('hidden');
  audio.onLevelStart(currentLevel);
  engine.startLevel(currentLevel);
  pauseButton.hidden = false;
}

function setNicheStars(count) {
  for (let i = 1; i <= 3; i++) {
    const el = $(`end-star-${i}`);
    if (!el) continue;
    el.classList.toggle('on', i <= count);
    el.classList.toggle('off', i > count);
  }
}

function renderEndMissionRecap(res) {
  const row = $('end-mission-row');
  row.innerHTML = '';
  const m = res.mission;
  if (!m) return;

  if (m.bossMaxHp > 0) {
    const chip = document.createElement('div');
    const ok = m.bossHp <= 0;
    chip.className = `end-mission-chip ${ok ? 'ok' : 'fail'}`;
    chip.innerHTML = `<img src="assets/pixar_4k/head_boss_clown.webp" alt="" /><span dir="ltr">${m.bossMaxHp - m.bossHp}/${m.bossMaxHp} ${ok ? '✓' : '✕'}</span>`;
    row.appendChild(chip);
  }

  for (const mt of m.targets || []) {
    const ok = mt.done >= mt.count;
    const chip = document.createElement('div');
    chip.className = `end-mission-chip ${ok ? 'ok' : 'fail'}`;
    chip.innerHTML = `<img src="assets/pixar_4k/${mt.spriteKey}.webp" alt="" /><span dir="ltr">${mt.done}/${mt.count} ${ok ? '✓' : '✕'}</span>`;
    row.appendChild(chip);
  }

  if (m.noBomb) {
    const ok = !m.bombHit;
    const chip = document.createElement('div');
    chip.className = `end-mission-chip ${ok ? 'ok' : 'fail'}`;
    chip.innerHTML = `<img src="assets/pixar_4k/head_bombe.webp" alt="" /><span dir="ltr">${ok ? '0 ✓' : '✕'}</span>`;
    row.appendChild(chip);
  }
}

function handleLevelEnd(res) {
  pauseButton.hidden = true;
  lastEndResult = res;
  const recorded = recordLevelResult(save, res);
  save = recorded.save;
  lastLifeLost = !!recorded.lifeLost;
  refreshWalletUi();
  ads.onLevelFinished();

  $('end-title').textContent = res.won ? t('missionComplete') : t('defeat');
  $('modal-end').classList.toggle('is-win', !!res.won);
  const reasonEl = $('end-reason');
  if (!res.won && res.failReason === 'bomb') {
    reasonEl.textContent = t('bombFailed');
    reasonEl.classList.remove('hidden');
  } else if (!res.won && res.failReason === 'time') {
    reasonEl.textContent = t('timeUp');
    reasonEl.classList.remove('hidden');
  } else {
    reasonEl.classList.add('hidden');
  }

  setNicheStars(res.won ? res.stars : 0);
  renderEndMissionRecap(res);

  $('end-score-val').textContent = String(res.score);
  $('end-time-val').textContent = `${res.timeLeft ?? 0}s`;
  $('end-coins-val').textContent = recorded.coinsEarned > 0 ? `+${recorded.coinsEarned}` : '0';

  if (res.won && res.unlockHeadId) {
    const head = getHeadById(res.unlockHeadId);
    $('end-unlock-img').src = head.image;
    $('end-unlock-badge').textContent = `${t('newHead')} #${head.id}`;
    $('end-unlock-name').textContent = headDisplayName(head);
    $('end-unlock').classList.remove('hidden');
  } else {
    $('end-unlock').classList.add('hidden');
  }

  // +10s (PUB) uniquement en cas de temps écoulé ET si un vrai SDK de pub récompensée est actif !
  const showRevive = !res.won && res.failReason !== 'bomb' && !revivedThisRun && ads.isRewardedAvailable();
  $('btn-end-revive').classList.toggle('hidden', !showRevive);
  $('btn-end-primary').classList.toggle('hidden', !res.won || res.level >= 100);
  $('ui-end-primary').textContent = t('nextLevel');

  $('modal-end').classList.remove('hidden');
  if (res.won) {
    storeReview.recordVictory().catch(() => {});
  }
}

function renderLevelsModal() {
  const container = $('levels-list');
  container.innerHTML = '';
  WORLDS.forEach((world, wIdx) => {
    const sec = document.createElement('div');
    sec.className = 'world-sec';
    const title = document.createElement('h3');
    title.className = 'world-sec-title';
    title.textContent = `${wIdx + 1}. ${t(world.key)}`;
    sec.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'levels-grid';
    for (let i = 0; i < 10; i++) {
      const lv = wIdx * 10 + i + 1;
      const cfg = LEVELS_100[lv - 1];
      const unlocked = lv <= (save.highestUnlockedLevel || 1);
      const stars = save.starsByLevel[String(lv)] || 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lv-tile${cfg.isBoss ? ' boss' : ''}${unlocked ? '' : ' locked'}`;
      const crownSvg = cfg.isBoss ? `<svg class="ico-svg" style="width:12px;height:12px;vertical-align:-1px"><use href="#ico-crown"/></svg>` : '';
      const starsSvg = Array.from({ length: 3 }, (_, s) => `<svg style="width:10px;height:10px;opacity:${s < stars ? 1 : 0.28}"><use href="#ico-star"/></svg>`).join('');
      btn.innerHTML = `<span class="lv-num">${crownSvg}${lv}</span><span class="lv-stars">${starsSvg}</span>`;
      btn.addEventListener('click', () => {
        if (!unlocked) return;
        launchLevel(lv);
      });
      grid.appendChild(btn);
    }
    sec.appendChild(grid);
    container.appendChild(sec);
  });
}

function renderAlbumModal() {
  const grid = $('album-grid');
  grid.innerHTML = '';
  const unlockedSet = new Set(save.unlockedHeads || [1, 2, 3]);
  $('album-counter').textContent = `${unlockedSet.size} / 100`;

  for (const head of HEADS_100) {
    const isOpen = unlockedSet.has(head.id);
    const card = document.createElement('div');
    card.className = `album-card${isOpen ? '' : ' locked'}`;
    const img = document.createElement('img');
    img.src = head.image;
    img.alt = '';
    img.loading = 'lazy';
    const name = document.createElement('div');
    name.className = 'ac-name';
    name.textContent = isOpen ? `#${head.id} ${headDisplayName(head)}` : `#${head.id} ???`;
    card.append(img, name);
    grid.appendChild(card);
  }
}

function populateLanguages() {
  const sel = $('lang-select');
  sel.innerHTML = '';
  for (const loc of SUPPORTED_LOCALES) {
    const opt = document.createElement('option');
    opt.value = loc;
    opt.textContent = LOCALE_NAMES[loc];
    if (loc === getLocale()) opt.selected = true;
    sel.appendChild(opt);
  }
}

function syncAudioButtons() {
  $('btn-toggle-music').textContent = audio.musicEnabled ? t('optOn') : t('optOff');
  $('btn-toggle-sfx').textContent = audio.sfxEnabled ? t('optOn') : t('optOff');
}

// ==================== ÉVÉNEMENTS UI ====================
$('btn-play').addEventListener('click', () => launchLevel(save.highestUnlockedLevel || 1));

$('btn-open-lives').addEventListener('click', () => openLivesModal(null));

$('btn-levels').addEventListener('click', () => {
  renderLevelsModal();
  $('modal-levels').classList.remove('hidden');
});

$('btn-album').addEventListener('click', () => {
  renderAlbumModal();
  $('modal-album').classList.remove('hidden');
});

$('btn-settings').addEventListener('click', () => {
  syncAudioButtons();
  populateLanguages();
  $('modal-settings').classList.remove('hidden');
});

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => {
    $(btn.getAttribute('data-close')).classList.add('hidden');
  });
});

// Actions Modale Vies (5 vies dès niveau 5)
$('btn-daily-gift').addEventListener('click', () => {
  const r = claimDailyGift30m(save);
  if (r.ok) {
    refreshWalletUi();
    renderLivesModal(true);
    if (pendingLevelAfterLives) {
      const lv = pendingLevelAfterLives;
      pendingLevelAfterLives = null;
      launchLevel(lv);
    }
  }
});

$('btn-buy-life-coins').addEventListener('click', () => {
  const r = buyLifeWithCoins(save);
  if (r.ok) {
    refreshWalletUi();
    renderLivesModal(true);
    if (pendingLevelAfterLives && canStartLevel(save, pendingLevelAfterLives)) {
      const lv = pendingLevelAfterLives;
      pendingLevelAfterLives = null;
      launchLevel(lv);
    }
  } else if (r.reason === 'insufficient_coins') {
    showLivesFeedback(t('notEnoughCoins'));
  }
});

$('btn-buy-unlimited-2h').addEventListener('click', () => {
  const r = buyUnlimited2hWithCoins(save);
  if (r.ok) {
    refreshWalletUi();
    renderLivesModal(true);
    if (pendingLevelAfterLives) {
      const lv = pendingLevelAfterLives;
      pendingLevelAfterLives = null;
      launchLevel(lv);
    }
  } else if (r.reason === 'insufficient_coins') {
    showLivesFeedback(t('notEnoughCoins'));
  }
});

$('btn-watch-ad-life').addEventListener('click', async () => {
  const ok = await ads.requestRewardedLife();
  if (ok) {
    grantLifeFromAd(save);
    refreshWalletUi();
    renderLivesModal(true);
    if (pendingLevelAfterLives && canStartLevel(save, pendingLevelAfterLives)) {
      const lv = pendingLevelAfterLives;
      pendingLevelAfterLives = null;
      launchLevel(lv);
    }
  }
});

$('btn-toggle-music').addEventListener('click', () => {
  audio.setMusicEnabled(!audio.musicEnabled);
  syncAudioButtons();
});
$('btn-toggle-sfx').addEventListener('click', () => {
  audio.setSfxEnabled(!audio.sfxEnabled);
  syncAudioButtons();
});
$('lang-select').addEventListener('change', (e) => {
  setLocale(e.target.value);
  applyTranslations();
});

$('btn-end-primary').addEventListener('click', () => {
  if (lastEndResult?.won) launchLevel(Math.min(100, lastEndResult.level + 1));
});
$('btn-end-retry').addEventListener('click', () => launchLevel(currentLevel));
$('btn-end-home').addEventListener('click', showHome);
$('btn-end-revive').addEventListener('click', async () => {
  if (!ads.isRewardedAvailable()) return;
  const ok = await ads.requestRewardedExtraTime();
  if (ok) {
    revivedThisRun = true;
    // La partie continue : ce n'était pas une vraie défaite -> la vie retirée est rendue
    if (lastLifeLost) {
      refundLife(save);
      lastLifeLost = false;
      refreshWalletUi();
    }
    markRunStarted(save, currentLevel);
    $('modal-end').classList.add('hidden');
    engine.addExtraTime(10);
    pauseButton.hidden = false;
  }
});

// Anti-contournement rechargement / fermeture onglet en pleine partie (niv. 5+)
const handleAbandonUnload = () => {
  if (engine.mode === 'playing' && engine.winDelayTimer <= 0 && save.activeRunLevel >= 5) {
    abandonActiveRun(save);
  }
};
window.addEventListener('pagehide', handleAbandonUnload);
window.addEventListener('beforeunload', handleAbandonUnload);

// Horloge temps réel (1s) pour le décompte des vies & pass illimité
setInterval(refreshWalletUi, 1000);

// ==================== AJUSTEMENT DES TEXTES (31 langues, zéro texte coupé) ====================
// Si un libellé est plus large que son bouton / sa pastille / son cadre, sa police rétrécit
// (au plus jusqu'à 55 %) au lieu de déborder ou d'être coupé.
const FIT_SELECTOR = [
  '.btn-pixar', '.lives-opt-btn', '.discover-apps-ribbon', '.wallet-chip', '.end-mission-chip',
  '.carnival-title', '.carnival-subtitle', '.mini-rule span', '.end-stat .lbl', '.end-stat .val',
  '.ac-name', '.world-sec-title', '.opt-lbl', '#end-unlock-badge', '#end-unlock-name', '.lives-feedback'
].join(',');

function fitTexts() {
  // Lectures et écritures groupées (pas de recalcul de mise en page élément par élément)
  const all = [...document.querySelectorAll(FIT_SELECTOR)];
  for (const el of all) {
    // Taille d'origine écrite dans le HTML (style="font-size:...") conservée comme référence
    if (el.dataset.fitOrig === undefined) el.dataset.fitOrig = el.style.fontSize || '';
    if (el.style.fontSize !== el.dataset.fitOrig) el.style.fontSize = el.dataset.fitOrig;
  }
  // Largeur réellement occupée par le texte (des deux côtés, même centré) / largeur utile sans les bords sculptés
  const rg = document.createRange();
  const ratioOf = (el) => {
    const box = el.getBoundingClientRect();
    if (!box.width) return 1;
    const cs = getComputedStyle(el);
    const k = box.width / Math.max(1, el.offsetWidth); // zoom éventuel (grand écran PC)
    const avail = (el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) * k;
    rg.selectNodeContents(el);
    const used = rg.getBoundingClientRect().width;
    return used > avail + 1 ? avail / used : 1;
  };
  let todo = all.filter((el) => el.offsetWidth > 0)
    .map((el) => ({ el, r: ratioOf(el) }))
    .filter((it) => it.r < 1)
    .map((it) => {
      const base = parseFloat(getComputedStyle(it.el).fontSize) || 12;
      return { el: it.el, base, size: base, r: it.r };
    });
  for (let pass = 0; pass < 6 && todo.length; pass++) {
    todo.forEach((it) => {
      it.size = Math.max(it.base * 0.45, it.size * Math.min(0.96, it.r * 0.99));
      it.el.style.fontSize = `${it.size.toFixed(2)}px`;
    });
    todo = todo.filter((it) => it.size > it.base * 0.45 && (it.r = ratioOf(it.el)) < 1);
  }
}

let fitQueued = false;
function queueFitTexts() {
  if (fitQueued) return;
  fitQueued = true;
  requestAnimationFrame(() => {
    fitQueued = false;
    fitTexts();
  });
}

// Les compteurs qui changent chaque seconde (minuteur des vies, pièces) ne relancent pas l'ajustement
const FIT_IGNORE = '#home-lives-timer, #home-lives-val, #home-coins-val, #lives-status-text, #lives-coins-val';
const fitObserver = new MutationObserver((list) => {
  for (const m of list) {
    const el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
    if (el && el.closest && el.closest(FIT_IGNORE)) continue;
    queueFitTexts();
    return;
  }
});
['screen-home', 'modal-lives', 'modal-levels', 'modal-album', 'modal-settings', 'modal-end'].forEach((id) => {
  fitObserver.observe($(id), { attributes: true, attributeFilter: ['class'], subtree: true, childList: true, characterData: true });
});
window.addEventListener('resize', queueFitTexts);
if (document.fonts?.ready) document.fonts.ready.then(queueFitTexts);

// Hook QA V3 pour robot joueur réel + inspection visuelle
window.__TETES_DEBUG__ = {
  engine,
  audio,
  ads,
  HEADS_100,
  LEVELS_100,
  SUPPORTED_LOCALES,
  getSave: () => save,
  syncLives: () => syncLives(save),
  launchLevel,
  showHome,
  openLivesModal,
  openAlbum: () => {
    renderAlbumModal();
    $('modal-album').classList.remove('hidden');
  },
  openLevels: () => {
    renderLevelsModal();
    $('modal-levels').classList.remove('hidden');
  },
  setLocale: (loc) => {
    setLocale(loc);
    applyTranslations();
  },
  spawnShowcaseMission: () => {
    engine.briefingTimer = 0;
    engine.entities = [];
    engine.score = 1680;
    engine.combo = 5;
    engine.timeLeft = 18.4;
    if (engine.mission.targets[0]) engine.mission.targets[0].done = 2;
    if (engine.mission.targets[1]) engine.mission.targets[1].done = 1;
    const e1 = engine._makeEntity(0, getHeadById(2), 'normal', 8); // Léo le Garçon !
    e1.isMissionTarget = true;
    e1.state = 'up'; e1.pop = 1; e1.age = 0.02; e1.squashX = 1.32; e1.squashY = 0.70;
    const e2 = engine._makeEntity(2, getHeadById(8), 'trap', 8); // Bombe !
    e2.state = 'up'; e2.pop = 1;
    const e3 = engine._makeEntity(4, getHeadById(9), 'hold', 8); // Roi en Or !
    e3.isMissionTarget = true;
    e3.state = 'holding'; e3.pop = 1; e3.holdProgress = 0.68;
    const e4 = engine._makeEntity(7, getHeadById(4), 'normal', 8); // Diva
    e4.state = 'up'; e4.pop = 1;
    engine.entities.push(e1, e2, e3, e4);

    const h0 = engine.holes[0];
    const hitY = h0.curY - h0.ry * 1.45;
    engine.mallet.visible = true;
    engine.mallet.x = h0.curX;
    engine.mallet.y = hitY;
    engine.mallet.swingX = h0.curX;
    engine.mallet.swingY = hitY;
    engine.mallet.holding = true;
    engine.mallet.swingTimer = engine.mallet.swingDur * 0.58;
    engine.shockwaves.push({ x: h0.curX, y: hitY + 6, r: 14, maxR: h0.rx * 2.1, life: 0.20, maxLife: 0.28, color: '#ffe45e' });
    engine._spawnBurst(h0.curX, hitY, '#ffd166', 24);
    engine._spawnFloatingText(h0.curX, hitY - 26, '2/3', '#ffe45e', 1.18);
  }
};

applyTranslations();
syncAudioButtons();
applyPlatformRules();
window.addEventListener('load', applyPlatformRules);
populateLanguages();
ads.initialize();
audio.initManifest();
engine.startLoop();
