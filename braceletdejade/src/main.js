// Le Bracelet de Jade — Chef d'Orchestre UI & Navigation (Accueil, Carte 5 Mondes, Gameplay, 5 Vies niv. 5+, Modales Maya 3 tranches)
import { CORE_ASSETS, preloadImages } from './core/assetLoader.js';
import { JadeGameEngine } from './core/gameEngine.js';
import {
  buyOneLife,
  buyUnlimitedPass2h,
  canClaimDailyGift,
  canPlayLevel,
  claimDailyGift,
  claimDailyUnlimitedGift,
  consumeLifeOnDefeat,
  DAILY_REWARDS,
  getLifeStatus,
  getState,
  getTodayKey,
  getTotalStars,
  levelUsesLives,
  LIFE_BUY_COST,
  MAX_LIVES,
  PASS_2H_COST,
  recordLevelVictory,
  syncLives,
  unlockOrEquipBracelet,
  updateState,
} from './core/saveStore.js';
import { BRACELETS } from './data/bracelets.js';
import { WORLDS, getWorldForLevel } from './data/worlds5.js';
import { getDailyChallengeLevel, getLevelById, LEVELS } from './levels/levels100.js';
import { audioManager } from './audio/audioManager.js';
import { AVAILABLE_MUSIC_FILES, TRACK_CATALOG } from './audio/musicManifest.js';
import { applyDocumentDirection, getLang, setLang, SUPPORTED_LANGS, t } from './i18n/i18n.js';


const $ = (id) => document.getElementById(id);

const screenTitle = $('screen-title');
const screenMap = $('screen-map');
const screenPlay = $('screen-play');
const modalBackdrop = $('modal-backdrop');
const modalContent = $('modal-content');

let engine = null;
let currentLevel = null;
let livesModalContext = null; // { targetLevel, fromDefeat, feedback } when lives modal is open
let livesTickInterval = null;

function formatDurationMs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (v) => String(v).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

function showScreen(name) {
  screenTitle.classList.toggle('active', name === 'title');
  screenMap.classList.toggle('active', name === 'map');
  screenPlay.classList.toggle('active', name === 'play');
}

function openModal(html, lockBackdrop = false, { isLivesModal = false } = {}) {
  if (!isLivesModal) livesModalContext = null;
  modalContent.innerHTML = html;
  modalBackdrop.classList.remove('hidden');
  modalBackdrop.dataset.locked = lockBackdrop ? '1' : '0';
}

function closeModal() {
  livesModalContext = null;
  modalBackdrop.classList.add('hidden');
  modalContent.innerHTML = '';
  if (engine && engine.mode === 'play' && !engine.finished) {
    engine.setPaused(false);
  }
}

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop && modalBackdrop.dataset.locked !== '1') {
    closeModal();
  }
});

function refreshLivesHud(now = Date.now()) {
  const status = syncLives(now);

  // Plaque Accueil (Vies + Éclats)
  const titleLivesVal = $('title-lives-val');
  const titleLivesTimer = $('title-lives-timer');
  const titleShardsVal = $('title-shards-val');
  if (titleLivesVal && titleLivesTimer && titleShardsVal) {
    if (status.isUnlimited) {
      titleLivesVal.textContent = '∞';
      titleLivesTimer.textContent = formatDurationMs(status.unlimitedRemainingMs);
      titleLivesTimer.classList.remove('hidden');
    } else {
      titleLivesVal.textContent = `${status.lives}/${MAX_LIVES}`;
      if (status.lives < MAX_LIVES && status.nextLifeInMs > 0) {
        titleLivesTimer.textContent = formatDurationMs(status.nextLifeInMs);
        titleLivesTimer.classList.remove('hidden');
      } else {
        titleLivesTimer.textContent = '';
        titleLivesTimer.classList.add('hidden');
      }
    }
    titleShardsVal.textContent = String(status.shards);
  }

  // Plaque HUD Gameplay (uniquement niveaux >= 5)
  const hudLivesPlaque = $('hud-lives-plaque');
  const hudLivesVal = $('hud-lives-val');
  const hudLivesTimer = $('hud-lives-timer');
  if (hudLivesPlaque && hudLivesVal && hudLivesTimer) {
    const showInPlay = Boolean(currentLevel && levelUsesLives(currentLevel));
    hudLivesPlaque.classList.toggle('hidden', !showInPlay);
    if (showInPlay) {
      if (status.isUnlimited) {
        hudLivesVal.textContent = '∞';
        hudLivesTimer.textContent = formatDurationMs(status.unlimitedRemainingMs);
        hudLivesTimer.classList.remove('hidden');
      } else {
        hudLivesVal.textContent = `${status.lives}/${MAX_LIVES}`;
        if (status.lives < MAX_LIVES && status.nextLifeInMs > 0) {
          hudLivesTimer.textContent = formatDurationMs(status.nextLifeInMs);
          hudLivesTimer.classList.remove('hidden');
        } else {
          hudLivesTimer.textContent = '';
          hudLivesTimer.classList.add('hidden');
        }
      }
    }
  }

  // Mise à jour en direct de la modale Vies si ouverte
  if (livesModalContext && !modalBackdrop.classList.contains('hidden')) {
    const timerEl = $('m-lives-timer');
    if (timerEl) {
      if (status.isUnlimited) {
        timerEl.textContent = t('lives_unlimited_active', { t: formatDurationMs(status.unlimitedRemainingMs) });
      } else if (status.lives < MAX_LIVES) {
        timerEl.textContent = t('lives_next_timer', { t: formatDurationMs(status.nextLifeInMs) });
      } else {
        timerEl.textContent = `❤ ${MAX_LIVES}/${MAX_LIVES}`;
      }
    }
    if (livesModalContext.lastRenderedLives !== status.lives || livesModalContext.lastRenderedUnlimited !== status.isUnlimited) {
      openNoLivesModal(livesModalContext.targetLevel, {
        fromDefeat: livesModalContext.fromDefeat,
        feedback: livesModalContext.feedback,
      });
    }
  }
}

function startLivesTicker() {
  if (livesTickInterval) clearInterval(livesTickInterval);
  livesTickInterval = setInterval(() => refreshLivesHud(Date.now()), 1000);
}

function isNoExternalLinksStore() {
  return document.documentElement?.dataset?.noExt === '1';
}

function applyGamePixVisibility() {
  const hideExt = isNoExternalLinksStore();
  const otherApps = $('link-other-apps');
  if (otherApps) {
    otherApps.classList.toggle('hidden', hideExt);
  }
}

function refreshTexts() {
  applyDocumentDirection();
  applyGamePixVisibility();
  document.title = `${t('game_title')} — ${t('game_subtitle')}`;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  const st = getState();
  const nextLvl = Math.min(LEVELS.length, st.unlockedLevel);
  $('play-level-sub').textContent = t('level_short', { n: nextLvl });
  $('gift-dot').classList.toggle('hidden', !canClaimDailyGift());

  const isWide = window.innerWidth >= 900 && window.innerWidth > window.innerHeight;
  $('hud-bottom-hint').textContent = isWide ? t('hud_glide_pc') : t('hud_glide_hint');

  // En pleine épreuve : rafraîchit le titre du niveau SANS jamais redémarrer ni réinitialiser la partie !
  if (screenPlay.classList.contains('active') && currentLevel) {
    $('hud-level-title').textContent = currentLevel.isDaily
      ? t('daily_title')
      : t('level_short', { n: currentLevel.id });
  }

  refreshLivesHud();
  if (screenMap.classList.contains('active')) renderWorldsMap();
}

function startLevelById(levelId) {
  const lvl = getLevelById(levelId);
  startLevelObject(lvl);
}

function startLevelObject(lvl) {
  // Vérification de la règle permanente 5 vies dès le niveau 5 (niveaux 1-4 toujours libres)
  if (!canPlayLevel(lvl)) {
    openNoLivesModal(lvl, { fromDefeat: false });
    return;
  }

  currentLevel = lvl;
  closeModal();
  showScreen('play');
  $('hud-level-title').textContent = lvl.isDaily
    ? t('daily_title')
    : t('level_short', { n: lvl.id });
  const isWide = window.innerWidth >= 900 && window.innerWidth > window.innerHeight;
  $('hud-bottom-hint').textContent = isWide ? t('hud_glide_pc') : t('hud_glide_hint');
  $('hud-objective-text').textContent = t('hud_objective');
  refreshLivesHud();

  const w = getWorldForLevel(lvl.world ? (lvl.world - 1) * 20 + 1 : lvl.id);
  audioManager.playRandomForWorld(w.id);
  engine.startLevel(lvl);
  // Recalcule la zone de jeu après affichage du HUD (notamment plaque vies niv. 5+)
  requestAnimationFrame(() => engine.resize());
}

function updateHudLeaves(leaves) {
  const imgs = document.querySelectorAll('#hud-leaves .calm-leaf');
  imgs.forEach((img, idx) => {
    img.classList.toggle('lost', idx >= leaves);
  });
}

function goHome() {
  currentLevel = null;
  closeModal();
  showScreen('title');
  engine.setMode('title', 'assets/bg/bg_title_hero.webp');
  refreshTexts();
}

function openWorldsMap() {
  closeModal();
  showScreen('map');
  engine.setMode('map', 'assets/bg/bg_world_map.webp');
  refreshLivesHud();
  renderWorldsMap();
}

function renderWorldsMap() {
  const st = getState();
  const curWorld = getWorldForLevel(Math.min(100, st.unlockedLevel));
  const lvlInW = ((Math.min(100, st.unlockedLevel) - 1) % 20) + 1;
  $('map-header-badge').textContent = t('world_level_badge', { w: curWorld.id, n: lvlInW });
  $('map-total-stars').textContent = String(getTotalStars());

  const container = $('worlds-list');
  container.innerHTML = '';

  WORLDS.forEach((w) => {
    const unlocked = st.unlockedLevel >= w.levelStart;
    const card = document.createElement('div');
    card.className = `world-card world-sculpted-row ${unlocked ? '' : 'locked'}`;
    card.dataset.worldId = String(w.id);

    // 20 vraies perles 3D sculptées en vague sinueuse (ZÉRO rond CSS plat !)
    let pearlsHtml = '';
    for (let i = 0; i < 20; i++) {
      const lid = w.levelStart + i;
      const done = (st.stars[lid] || 0) > 0;
      const isCur = lid === st.unlockedLevel;
      const pearlSrc = isCur
        ? 'assets/ui/map_pearl_jade.webp'
        : (done ? 'assets/ui/map_pearl_gold.webp' : 'assets/ui/map_pearl_stone.webp');
      const waveY = Math.round(Math.sin((i / 19) * Math.PI * 2.1 + w.id * 0.9) * 5);
      pearlsHtml += `
        <span class="w-pearl-wrap ${done ? 'done' : isCur ? 'current' : ''}" style="transform: translateY(${waveY}px)">
          <img class="w-pearl-img" src="${pearlSrc}" alt="" />
        </span>`;
    }

    card.innerHTML = `
      <div class="world-top-band">
        <div class="world-medallion-sculpted">
          <div class="world-medallion-viewport">
            <img src="${w.thumbBg}" alt="" />
          </div>
          <img class="world-medallion-ring" src="assets/ui/world_medallion_ring.webp" alt="" />
        </div>
        <div class="world-stone-plaque">
          <span class="world-tag">${t('world_tag', { w: w.id })}</span>
          <span class="world-name">${t(w.nameKey)}</span>
          <span class="world-sub">${t(w.subKey)}</span>
        </div>
      </div>
      <div class="world-pearls-trail" aria-hidden="true">${pearlsHtml}</div>
    `;

    card.addEventListener('click', () => {
      audioManager.playClick();
      openWorldLevelsModal(w);
    });
    container.appendChild(card);
  });
}

function openWorldLevelsModal(world) {
  const st = getState();
  let gridHtml = '';
  for (let i = 0; i < 20; i++) {
    const lid = world.levelStart + i;
    const exists = lid <= LEVELS.length;
    const unlocked = exists && lid <= st.unlockedLevel;
    const stars = st.stars[lid] || 0;
    const isBoss = (i + 1) === 20;
    let starsHtml = '';
    if (stars > 0) {
      for (let s = 0; s < stars; s++) starsHtml += `<img src="assets/ui/icon_star_jade.webp" alt="" />`;
    }
    gridHtml += `
      <button class="lvl-cell ${isBoss ? 'boss-cell' : ''}" data-lid="${lid}" ${unlocked ? '' : 'disabled'}>
        <span class="lvl-cell-num">${lid}</span>
        <span class="lvl-cell-stars">${starsHtml}</span>
      </button>
    `;
  }

  openModal(`
    <h2 class="modal-title">${t('world_levels_title', { w: world.id, name: t(world.nameKey) })}</h2>
    <p class="modal-sub">${st.unlockedLevel < world.levelStart ? t('world_locked') : t(world.subKey)}</p>
    <div class="level-grid-20">${gridHtml}</div>
    <div class="modal-btn-row">
      <button id="m-close" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('close_btn')}</span></button>
    </div>
  `);

  modalContent.querySelectorAll('.lvl-cell:not(:disabled)').forEach((btn) => {
    btn.addEventListener('click', () => {
      audioManager.playClick();
      startLevelById(Number(btn.dataset.lid));
    });
  });
  $('m-close').addEventListener('click', () => { audioManager.playClick(); closeModal(); });
}

function openNoLivesModal(targetLevel = null, { fromDefeat = false, feedback = '' } = {}) {
  const status = syncLives();
  if (engine && engine.mode === 'play' && !engine.finished) {
    engine.setPaused(true);
  }

  const isEmpty = !status.isUnlimited && status.lives <= 0;
  const canLaunch = Boolean(targetLevel && (status.isUnlimited || status.lives > 0));

  let heartsHtml = '';
  for (let i = 0; i < MAX_LIVES; i++) {
    const active = status.isUnlimited || i < status.lives;
    heartsHtml += `<span class="life-heart-orb ${active ? 'full' : 'empty'} ${status.isUnlimited ? 'unlimited' : ''}" aria-hidden="true">${status.isUnlimited ? '∞' : '❤'}</span>`;
  }

  let timerText;
  const livesFull = !status.isUnlimited && status.lives >= MAX_LIVES;
  if (status.isUnlimited) {
    timerText = t('lives_unlimited_active', { t: formatDurationMs(status.unlimitedRemainingMs) });
  } else if (status.lives < MAX_LIVES) {
    timerText = t('lives_next_timer', { t: formatDurationMs(status.nextLifeInMs) });
  } else {
    // Vies pleines : la plaque reste courte (❤ 5/5) et la phrase longue passe en dessous (0 texte qui déborde)
    timerText = `❤ ${MAX_LIVES}/${MAX_LIVES}`;
  }

  const canBuyOne = status.lives < MAX_LIVES;
  const hasEnoughOne = status.shards >= LIFE_BUY_COST;
  const hasEnough2h = status.shards >= PASS_2H_COST;

  livesModalContext = {
    targetLevel,
    fromDefeat,
    feedback,
    lastRenderedLives: status.lives,
    lastRenderedUnlimited: status.isUnlimited,
  };

  openModal(`
    <h2 class="modal-title">${isEmpty ? t('lives_modal_title_empty') : t('lives_modal_title')}</h2>
    <div class="lives-hearts-row">${heartsHtml}</div>
    <div class="lives-timer-plaque h-frame-jade">
      <span class="hf-layers" aria-hidden="true"><span class="hf-l"></span><span class="hf-m"></span><span class="hf-r"></span></span>
      <span id="m-lives-timer" class="engraved-gold-text lives-timer-text">${timerText}</span>
    </div>
    ${livesFull ? `<p class="modal-sub lives-meta-line">${t('lives_modal_sub_full')}</p>` : ''}
    <p class="modal-sub lives-meta-line">
      <strong>${t('bracelets_shards', { n: status.shards })}</strong> · ${t('lives_free_levels_note')}
    </p>
    ${isEmpty ? `<p class="modal-sub lives-empty-sub">${t('lives_modal_sub_empty')}</p>` : ''}
    ${feedback ? `<p class="lives-feedback">${feedback}</p>` : ''}
    <div class="modal-btn-stack lives-actions-stack">
      <div class="modal-btn-row lives-primary-row">
        ${canLaunch ? `<button id="m-lives-play" class="maya-btn maya-btn-primary lives-main-btn" type="button"><span class="btn-label-main">${t('lives_play_now_btn')}</span></button>` : ''}
      </div>
      <div class="modal-btn-row lives-buy-row">
        <button id="m-buy-life" class="maya-btn maya-btn-stone lives-opt-btn ${!canBuyOne || !hasEnoughOne ? 'is-dimmed' : ''}" type="button" ${canBuyOne ? '' : 'disabled'}>
          <span class="btn-label-stone">${t('lives_buy_one_btn', { n: LIFE_BUY_COST })}</span>
        </button>
        <button id="m-buy-pass2h" class="maya-btn maya-btn-stone lives-opt-btn ${!hasEnough2h ? 'is-dimmed' : ''}" type="button">
          <span class="btn-label-stone">${t('lives_pass_2h_btn', { n: PASS_2H_COST })}</span>
        </button>
      </div>
      <div class="modal-btn-row lives-gift-row">
        <button id="m-claim-free30" class="maya-btn maya-btn-stone lives-wide-btn ${status.canClaimDailyUnlimited ? '' : 'is-dimmed'}" type="button" ${status.canClaimDailyUnlimited ? '' : 'disabled'}>
          <span class="btn-label-stone">${status.canClaimDailyUnlimited ? t('lives_daily_free_btn') : t('lives_daily_claimed')}</span>
        </button>
        <button id="m-close" class="maya-btn maya-btn-stone lives-close-btn" type="button"><span class="btn-label-stone">${fromDefeat && isEmpty ? t('map_btn') : t('close_btn')}</span></button>
      </div>
    </div>
  `, fromDefeat, { isLivesModal: true });

  if ($('m-lives-play')) {
    $('m-lives-play').addEventListener('click', () => {
      audioManager.playClick();
      startLevelObject(targetLevel);
    });
  }


  if ($('m-buy-life')) {
    $('m-buy-life').addEventListener('click', () => {
      const res = buyOneLife();
      if (res.ok) {
        audioManager.playCheckpoint();
        refreshLivesHud();
        openNoLivesModal(targetLevel, { fromDefeat });
      } else {
        audioManager.playSnakeStartle();
        const fb = res.reason === 'shards'
          ? t('lives_not_enough_shards', { have: res.status.shards, need: LIFE_BUY_COST })
          : '';
        openNoLivesModal(targetLevel, { fromDefeat, feedback: fb });
      }
    });
  }

  if ($('m-buy-pass2h')) {
    $('m-buy-pass2h').addEventListener('click', () => {
      const res = buyUnlimitedPass2h();
      if (res.ok) {
        audioManager.playVictory();
        refreshLivesHud();
        openNoLivesModal(targetLevel, { fromDefeat });
      } else {
        audioManager.playSnakeStartle();
        const fb = t('lives_not_enough_shards', { have: res.status.shards, need: PASS_2H_COST });
        openNoLivesModal(targetLevel, { fromDefeat, feedback: fb });
      }
    });
  }

  if ($('m-claim-free30')) {
    $('m-claim-free30').addEventListener('click', () => {
      const res = claimDailyUnlimitedGift();
      if (res.ok) {
        audioManager.playVictory();
        refreshLivesHud();
        openNoLivesModal(targetLevel, { fromDefeat });
      }
    });
  }

  if ($('m-map')) {
    $('m-map').addEventListener('click', () => { audioManager.playClick(); openWorldsMap(); });
  }
  $('m-close').addEventListener('click', () => {
    audioManager.playClick();
    if (fromDefeat && isEmpty) openWorldsMap();
    else closeModal();
  });
}

// Quitter / recommencer une épreuve à vies (niveau 5+) après avoir déjà perdu une feuille = abandon → -1 vie
// (sinon le joueur pourrait toujours « recommencer » juste avant la défaite et ne jamais perdre de vie).
// Avant le premier contact, quitter ou recommencer reste 100 % gratuit.
function abandonCostsLife() {
  if (!engine || engine.mode !== 'play' || engine.finished || !currentLevel) return false;
  if (!levelUsesLives(currentLevel) || engine.hitsTaken <= 0) return false;
  return !syncLives().isUnlimited;
}

function guardedLeave(action) {
  if (!abandonCostsLife()) { action(); return; }
  engine.setPaused(true);
  const lvl = currentLevel;
  openModal(`
    <h2 class="modal-title">${t('abandon_title')}</h2>
    <p class="modal-sub">${t('abandon_sub')}</p>
    <div class="modal-btn-stack">
      <button id="m-resume" class="maya-btn maya-btn-primary" type="button"><span class="btn-label-main">${t('resume_btn')}</span></button>
      <button id="m-abandon" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('abandon_btn')}</span></button>
    </div>
  `);
  $('m-resume').addEventListener('click', () => { audioManager.playClick(); closeModal(); });
  $('m-abandon').addEventListener('click', () => {
    audioManager.playClick();
    engine.finished = true;
    consumeLifeOnDefeat(lvl);
    refreshLivesHud();
    action();
  });
}

function openPauseModal() {
  if (!engine || engine.mode !== 'play') return;
  // Pause / quitter / recommencer AVANT tout contact = gratuit ; après une feuille perdue (niv. 5+) = abandon -1 vie
  engine.setPaused(true);
  openModal(`
    <h2 class="modal-title">${t('pause_title')}</h2>
    <div class="modal-btn-stack">
      <button id="m-resume" class="maya-btn maya-btn-primary" type="button"><span class="btn-label-main">${t('resume_btn')}</span></button>
      <div class="modal-btn-row">
        <button id="m-restart" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('restart_btn')}</span></button>
        <button id="m-map" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('map_btn')}</span></button>
      </div>
      <button id="m-home" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('home_btn')}</span></button>
    </div>
  `);
  $('m-resume').addEventListener('click', () => { audioManager.playClick(); closeModal(); });
  $('m-restart').addEventListener('click', () => { audioManager.playClick(); const lvl = currentLevel; guardedLeave(() => startLevelObject(lvl)); });
  $('m-map').addEventListener('click', () => { audioManager.playClick(); guardedLeave(() => openWorldsMap()); });
  $('m-home').addEventListener('click', () => { audioManager.playClick(); guardedLeave(() => goHome()); });
}

function openVictoryModal({ level, stars, elapsedSec }) {
  const res = recordLevelVictory(level.id, stars, elapsedSec, Boolean(level.isDaily));
  refreshLivesHud();

  let starsHtml = '';
  for (let i = 1; i <= 3; i++) {
    starsHtml += `<img class="victory-star ${i <= stars ? '' : 'off'}" src="assets/ui/icon_star_jade.webp" alt="" />`;
  }
  const hasNext = !level.isDaily && level.id < LEVELS.length;

  openModal(`
    <h2 class="modal-title">${t('victory_title')}</h2>
    <div class="victory-stars-row">${starsHtml}</div>
    <p class="modal-sub">${t('victory_sub')}</p>
    <p class="modal-sub"><strong>${t('time_label')} : ${elapsedSec.toFixed(1)} s</strong> · <strong>${t('shards_earned', { n: res.reward })}</strong></p>
    <div class="modal-btn-stack">
      ${hasNext ? `<button id="m-next" class="maya-btn maya-btn-primary" type="button"><span class="btn-label-main">${t('next_level_btn')}</span></button>` : ''}
      <div class="modal-btn-row">
        <button id="m-replay" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('restart_btn')}</span></button>
        <button id="m-map" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('map_btn')}</span></button>
      </div>
    </div>
  `, true);

  if (hasNext) {
    $('m-next').addEventListener('click', () => { audioManager.playClick(); startLevelById(level.id + 1); });
  }
  $('m-replay').addEventListener('click', () => { audioManager.playClick(); startLevelObject(level); });
  $('m-map').addEventListener('click', () => { audioManager.playClick(); openWorldsMap(); });
}

function openDefeatModal({ level }) {
  // Vraie défaite : 0 éclat gagné, -1 vie uniquement dès le niveau 5 (niveaux 1-4 libres, illimité protégé)
  const lifeResult = consumeLifeOnDefeat(level);
  refreshLivesHud();

  const usesLives = levelUsesLives(level);
  if (usesLives && !lifeResult.status.isUnlimited && lifeResult.status.lives <= 0) {
    openNoLivesModal(level, { fromDefeat: true });
    return;
  }

  const livesNote = usesLives
    ? (lifeResult.status.isUnlimited
        ? `<p class="modal-sub"><strong>❤ ${t('lives_unlimited_active', { t: formatDurationMs(lifeResult.status.unlimitedRemainingMs) })}</strong></p>`
        : `<p class="modal-sub"><strong>❤ ${t('lives_remaining_badge', { n: lifeResult.status.lives })}</strong></p>`)
    : '';

  openModal(`
    <h2 class="modal-title">${t('defeat_title')}</h2>
    <p class="modal-sub">${t('defeat_sub')}</p>
    ${livesNote}
    <div class="modal-btn-stack">
      <button id="m-retry" class="maya-btn maya-btn-primary" type="button"><span class="btn-label-main">${t('restart_btn')}</span></button>
      <div class="modal-btn-row">
        <button id="m-map" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('map_btn')}</span></button>
      </div>
    </div>
  `, true);

  $('m-retry').addEventListener('click', () => { audioManager.playClick(); startLevelObject(level); });
  $('m-map').addEventListener('click', () => { audioManager.playClick(); openWorldsMap(); });
}

function openBraceletsModal() {
  const st = getState();
  const cards = BRACELETS.map((b) => {
    const owned = st.unlockedBracelets.includes(b.id);
    const equipped = st.equippedBracelet === b.id;
    const rawBtnText = equipped ? t('equipped_badge') : owned ? t('equip_btn') : t('unlock_btn', { n: b.cost });
    const btnHtml = rawBtnText.replace(/\s+(\([^)]+\))$/, '<br>$1');
    return `
      <div class="bracelet-card">
        <div class="bcard-frame-layers" aria-hidden="true">
          <div class="bcard-frame-top"></div>
          <div class="bcard-frame-mid"></div>
          <div class="bcard-frame-bot"></div>
        </div>
        <div class="bracelet-card-inner">
          <img src="${b.sprite}" alt="" />
          <h4>${t(b.nameKey)}</h4>
          <p>${t(b.descKey)}</p>
          <button class="maya-btn maya-btn-stone bcard-btn" data-bid="${b.id}" ${equipped ? 'disabled' : ''}>
            <span class="btn-label-stone">${btnHtml}</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  openModal(`
    <h2 class="modal-title">${t('bracelets_title')}</h2>
    <p class="modal-sub"><strong>${t('bracelets_shards', { n: st.jadeShards })}</strong></p>
    <div class="bracelets-grid">${cards}</div>
    <div class="modal-btn-row">
      <button id="m-close" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('close_btn')}</span></button>
    </div>
  `);

  modalContent.querySelectorAll('[data-bid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = BRACELETS.find((x) => x.id === btn.dataset.bid);
      if (!b) return;
      const res = unlockOrEquipBracelet(b);
      if (res.ok) {
        audioManager.playCheckpoint();
        refreshLivesHud();
        openBraceletsModal();
      } else {
        audioManager.playSnakeStartle();
      }
    });
  });
  $('m-close').addEventListener('click', () => { audioManager.playClick(); closeModal(); });
}

function openDailyModal() {
  const today = getTodayKey();
  const st = getState();
  const done = st.dailyCompletedDate === today;
  openModal(`
    <h2 class="modal-title">${t('daily_title')}</h2>
    <p class="modal-sub">${done ? t('daily_done') : t('daily_sub')}</p>
    <p class="modal-sub"><strong>${today}</strong></p>
    <div class="modal-btn-stack">
      <button id="m-start-daily" class="maya-btn maya-btn-primary" type="button"><span class="btn-label-main">${t('play')}</span></button>
      <button id="m-close" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('close_btn')}</span></button>
    </div>
  `);
  $('m-start-daily').addEventListener('click', () => {
    audioManager.playClick();
    startLevelObject(getDailyChallengeLevel(today));
  });
  $('m-close').addEventListener('click', () => { audioManager.playClick(); closeModal(); });
}

function openGiftModal() {
  const st = getState();
  const canClaim = canClaimDailyGift();
  const nextDayIdx = st.streakDay % 7;
  const amount = DAILY_REWARDS[nextDayIdx] || 15;

  const boxes = DAILY_REWARDS.map((val, idx) => {
    const claimed = idx < st.streakDay;
    return `<div class="gift-day-box ${claimed ? 'claimed' : ''}"><div>${t('day_label', { n: idx + 1 })}</div><strong>+${val}</strong></div>`;
  }).join('');

  openModal(`
    <h2 class="modal-title">${t('gift_title')}</h2>
    <p class="modal-sub">${canClaim ? t('gift_sub') : t('gift_claimed')}</p>
    <div class="gift-days-grid">${boxes}</div>
    <div class="modal-btn-stack">
      ${canClaim ? `<button id="m-claim" class="maya-btn maya-btn-primary" type="button"><span class="btn-label-main">${t('gift_claim_btn', { n: amount })}</span></button>` : ''}
      <button id="m-close" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('close_btn')}</span></button>
    </div>
  `);

  if (canClaim) {
    $('m-claim').addEventListener('click', () => {
      claimDailyGift();
      audioManager.playVictory();
      refreshTexts();
      openGiftModal();
    });
  }
  $('m-close').addEventListener('click', () => { audioManager.playClick(); closeModal(); });
}

function openPlaylistModal() {
  const curId = audioManager.currentTrack?.id || null;
  const isFr = getLang().startsWith('fr');
  const items = TRACK_CATALOG.map((tr) => {
    const ready = AVAILABLE_MUSIC_FILES.has(tr.file);
    return `
      <button class="playlist-item ${curId === tr.id ? 'active-track' : ''}" data-tid="${tr.id}" ${ready ? '' : 'disabled'}>
        <span>${tr.num}. ${isFr ? tr.titleFr : tr.titleEn}</span>
        <span>${ready ? (curId === tr.id ? '♪' : '▶') : '…'}</span>
      </button>
    `;
  }).join('');

  openModal(`
    <h2 class="modal-title">${t('playlist_title')}</h2>
    <p class="modal-sub">${AVAILABLE_MUSIC_FILES.size > 0 ? t('playlist_sub') : t('playlist_pending')}</p>
    <div class="playlist-list">${items}</div>
    <div class="modal-btn-row">
      <button id="m-rand" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('playlist_random')}</span></button>
      <button id="m-close" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('close_btn')}</span></button>
    </div>
  `);

  modalContent.querySelectorAll('[data-tid]:not(:disabled)').forEach((btn) => {
    btn.addEventListener('click', () => {
      audioManager.playTrackById(btn.dataset.tid);
      openPlaylistModal();
    });
  });
  $('m-rand').addEventListener('click', () => {
    audioManager.playClick();
    audioManager.playRandomForWorld(0);
    openPlaylistModal();
  });
  $('m-close').addEventListener('click', () => { audioManager.playClick(); closeModal(); });
}

function openSettingsModal() {
  const st = getState();
  const hideExt = isNoExternalLinksStore();
  if (engine && engine.mode === 'play' && !engine.finished) {
    engine.setPaused(true);
  }
  const options = SUPPORTED_LANGS.map((l) =>
    `<option value="${l.code}" ${l.code === getLang() ? 'selected' : ''}>${l.label}</option>`
  ).join('');

  openModal(`
    <h2 class="modal-title">${t('settings_title')}</h2>
    <div class="setting-row">
      <label for="opt-music">${t('music_label')}</label>
      <input id="opt-music" type="checkbox" ${st.musicEnabled ? 'checked' : ''} />
    </div>
    <div class="setting-row">
      <label for="opt-sfx">${t('sfx_label')}</label>
      <input id="opt-sfx" type="checkbox" ${st.sfxEnabled ? 'checked' : ''} />
    </div>
    <div class="setting-row">
      <label for="opt-lang">${t('language_label')}</label>
      <select id="opt-lang" class="lang-select">${options}</select>
    </div>
    ${hideExt ? '' : `<a class="privacy-anchor" href="confidentialite.html" target="_blank" rel="noopener noreferrer">${t('privacy_link')}</a>`}
    <div class="modal-btn-row">
      <button id="m-close" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('close_btn')}</span></button>
    </div>
  `);

  $('opt-music').addEventListener('change', (e) => audioManager.setMusicEnabled(e.target.checked));
  $('opt-sfx').addEventListener('change', (e) => audioManager.setSfxEnabled(e.target.checked));
  $('opt-lang').addEventListener('change', (e) => {
    setLang(e.target.value);
    refreshTexts();
    openSettingsModal();
  });
  $('m-close').addEventListener('click', () => { audioManager.playClick(); closeModal(); });
}

function openHelpModal() {
  openModal(`
    <h2 class="modal-title">${t('help_title')}</h2>
    <div class="help-list">
      <div>1. ${t('help_step_1')}</div>
      <div>2. ${t('help_step_2')}</div>
      <div>3. ${t('help_step_3')}</div>
      <div>• ${t('lives_free_levels_note')}</div>
      <div>• ${t('help_controls_pc')}</div>
    </div>
    <div class="modal-btn-row">
      <button id="m-close" class="maya-btn maya-btn-stone" type="button"><span class="btn-label-stone">${t('close_btn')}</span></button>
    </div>
  `);
  $('m-close').addEventListener('click', () => { audioManager.playClick(); closeModal(); });
}

async function boot() {
  await preloadImages(CORE_ASSETS);

  engine = new JadeGameEngine($('game-canvas'), {
    onHudUpdate: ({ leaves }) => updateHudLeaves(leaves),
    onVictory: (info) => openVictoryModal(info),
    onDefeat: (info) => openDefeatModal(info),
  });

  // Expose une interface propre pour le robot QA automatisé
  window.__JADE_APP__ = {
    getEngine: () => engine,
    getState,
    updateState,
    getLifeStatus,
    syncLives: (now) => { const s = syncLives(now); refreshLivesHud(now); return s; },
    refreshLivesHud,
    setLang: (code) => { setLang(code); refreshTexts(); },
    startLevel: (id) => startLevelById(id),
    openMap: () => openWorldsMap(),
    goHome: () => goHome(),
    openBracelets: () => openBraceletsModal(),
    openSettings: () => openSettingsModal(),
    openPlaylist: () => openPlaylistModal(),
    openDaily: () => openDailyModal(),
    openGift: () => openGiftModal(),
    openLivesModal: (lvlId = null) => openNoLivesModal(lvlId ? getLevelById(lvlId) : currentLevel, { fromDefeat: false }),
    closeModal: () => closeModal(),
    getLevelCount: () => LEVELS.length,
  };

  $('btn-play-main').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    startLevelById(Math.min(LEVELS.length, getState().unlockedLevel));
  });
  $('btn-title-lives').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    openNoLivesModal(null, { fromDefeat: false });
  });
  $('hud-lives-plaque').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    openNoLivesModal(currentLevel, { fromDefeat: false });
  });
  $('btn-open-map').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    openWorldsMap();
  });
  $('btn-open-bracelets').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    openBraceletsModal();
  });
  $('btn-open-daily').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    openDailyModal();
  });
  $('btn-open-gift').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    openGiftModal();
  });
  $('btn-playlist-open').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    openPlaylistModal();
  });
  $('btn-settings-open').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    openSettingsModal();
  });
  $('btn-help-open').addEventListener('click', () => {
    audioManager.unlockFromGesture();
    audioManager.playClick();
    openHelpModal();
  });

  $('btn-map-back').addEventListener('click', () => { audioManager.playClick(); goHome(); });
  $('btn-map-continue').addEventListener('click', () => {
    audioManager.playClick();
    startLevelById(Math.min(LEVELS.length, getState().unlockedLevel));
  });

  $('btn-play-back').addEventListener('click', () => { audioManager.playClick(); guardedLeave(() => openWorldsMap()); });
  $('btn-play-pause').addEventListener('click', () => { audioManager.playClick(); openPauseModal(); });

  window.addEventListener('resize', () => {
    refreshTexts();
    if (engine) engine.resize();
  });
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // Appli en arrière-plan (appel, autre appli, onglet caché) : musique coupée + partie mise en pause, reprise propre au retour
  document.addEventListener('visibilitychange', () => {
    const el = audioManager.audioEl;
    if (document.hidden) {
      if (el && !el.paused) { el.pause(); audioManager._pausedByHide = true; }
      if (engine && engine.mode === 'play' && !engine.finished && modalBackdrop.classList.contains('hidden')) openPauseModal();
    } else if (audioManager._pausedByHide) {
      audioManager._pausedByHide = false;
      if (el && getState().musicEnabled) el.play().catch(() => {});
    }
  });

  // Mode test (?fps=1) : compteur d'images par seconde réel affiché dans le jeu (preuve inspecteur n°3)
  try {
    if (new URLSearchParams(location.search).get('fps') === '1') {
      const badge = document.createElement('div');
      badge.id = 'fps-badge';
      badge.style.cssText = 'position:fixed;left:50%;bottom:calc(4px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:99;padding:2px 8px;border-radius:6px;background:rgba(0,0,0,.6);color:#7dffb8;font:700 12px monospace;pointer-events:none';
      document.body.appendChild(badge);
      let n = 0; let t0 = performance.now();
      const tick = (now) => { n++; if (now - t0 >= 1000) { badge.textContent = `${Math.round((n * 1000) / (now - t0))} FPS`; n = 0; t0 = now; } requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }
  } catch {}

  startLivesTicker();
  refreshTexts();
  goHome();
}

boot();
