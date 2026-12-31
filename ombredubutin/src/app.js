// Orchestrateur Principal — L'Ombre du Butin (CONTE GAMES STUDIO)
// com.contegames.ombredubutin · 10 Mondes · 100 Niveaux · 31 Langues · Mobile + PC + GamePix · 60 FPS

import { TOTAL_LEVELS, WORLDS, getWorldForLevel } from './core/constants.js';
import { createStoreReview } from './platform/storeReview.js';
const storeReview = createStoreReview('ombre_du_butin');
if (typeof window !== 'undefined') window.__CONTE_STORE_REVIEW__ = storeReview;
import { SaveManager, MAX_LIVES, LIFE_COIN_COST, UNLIMITED_2H_COST } from './core/saveManager.js';
import { I18nManager, SUPPORTED_LANGUAGES } from './i18n/i18n.js';
import { AudioManager, MUSIC_PLAYLIST } from './audio/audioManager.js';
const WEB_LINKS = { studioAppsUrl: 'https://contegames.com/', localPrivacyPolicyUrl: 'confidentialite.html' };
const webPlatform = {
  isGamePix: () => false, needsAgeGate: () => false, needsConsentGate: () => false,
  isRewardedAvailable: () => false, async initialize() {}, onPauseChange() {},
  async maybeShowInterstitialAfterVictory() {}, notifyGamePixProgress() {},
  async showRewarded() { return { rewarded: false }; }
};
import { LEVELS_100, getLevelById, getDailyChallengeForDate } from './data/levels100.js';
import { StealthEngine } from './engine/stealthEngine.js';
import { StealthRenderer } from './render/stealthRenderer.js';
import { preloadCharacterSprites } from './render/characters.js';
import { svgIcon } from './ui/icons.js';

preloadCharacterSprites();

const save = new SaveManager();
const i18n = new I18nManager(save);
const audio = new AudioManager(save);
const ads = webPlatform;

i18n.applyDocumentDirection();

const appFrame = document.getElementById('app-frame');
const modalLayer = document.getElementById('modal-layer');
const ambientCanvas = document.getElementById('ambient-canvas');

let currentScreen = 'home'; // 'home' | 'map' | 'play'
let selectedWorldId = getWorldForLevel(save.data.highestUnlocked).id;
let engine = null;
let renderer = null;
let rafId = null;
let lastFrameMs = 0;
let activeKeys = new Set();
let lastContextType = '';
let phaseBannerTimer = 0;
let renderQuality = 1;          // 1 = pleine définition de l'écran ; baisse seule si l'appareil passe sous 50 images/s
const fpsStat = { frames: 0, acc: 0, fps: 60, low: 0, min: 999, samples: [] };
const SHOW_FPS = /[?&]fps=1/.test(location.search);

// Blocage strict du clic droit navigateur sur l'ensemble du jeu
window.addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('blur', () => {
  activeKeys.clear();
  if (engine) {
    engine.setMoveInput(0, 0);
    engine.setStealHeld(false);
  }
});

// ==================== HELPERS UI SCULPTÉS 3-TRANCHES ====================

function slBtn({ id = '', cls = 'sl-leather', tag = 'button', href = '', attrs = '', html = '' }) {
  const open = tag === 'a'
    ? `<a ${id ? `id="${id}"` : ''} class="sl-btn ${cls}" href="${href}" target="_blank" rel="noopener noreferrer" ${attrs}>`
    : `<button ${id ? `id="${id}"` : ''} class="sl-btn ${cls}" type="button" ${attrs}>`;
  const close = tag === 'a' ? '</a>' : '</button>';
  return `${open}<span class="sl-bg"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span><span class="sl-content">${html}</span>${close}`;
}

function ornatePanel(innerHtml) {
  return `<div class="ornate-panel"><div class="panel-slice-top"></div><div class="panel-slice-mid"><div class="modal-body">${innerHtml}</div></div><div class="panel-slice-bot"></div></div>`;
}

let confettiRafId = null;
let livesModalInterval = null;
let lastLivesUiSec = -1;

function formatDurationMs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatLivesPillText(info, compact = false) {
  if (info.isUnlimited) return `∞ ${formatDurationMs(info.unlimitedRemainingMs)}`;
  if (!compact && info.lives < info.maxLives && info.msToNextLife > 0) {
    return `${info.lives}/${info.maxLives} · ${formatDurationMs(info.msToNextLife)}`;
  }
  return `${info.lives}/${info.maxLives}`;
}

function renderHeartsStripHtml(info) {
  if (info.isUnlimited) {
    return `<div class="lives-hearts-row">${svgIcon('heart', 'life-heart-lg')}<span class="gold-relief-text lives-inf-sym">∞</span></div>`;
  }
  let html = '<div class="lives-hearts-row">';
  for (let i = 0; i < info.maxLives; i++) {
    html += svgIcon(i < info.lives ? 'heart' : 'heartEmpty', 'life-heart-lg');
  }
  html += '</div>';
  return html;
}

function stopLivesModalTimer() {
  if (livesModalInterval) {
    clearInterval(livesModalInterval);
    livesModalInterval = null;
  }
}

function stopVictoryConfetti() {
  if (confettiRafId) {
    cancelAnimationFrame(confettiRafId);
    confettiRafId = null;
  }
  document.getElementById('victory-confetti-canvas')?.remove();
}

function startVictoryConfetti() {
  stopVictoryConfetti();
  if (save.data.reducedEffects) return;
  const cv = document.createElement('canvas');
  cv.id = 'victory-confetti-canvas';
  cv.className = 'victory-confetti-canvas';
  document.body.appendChild(cv);
  const cctx = cv.getContext('2d');
  const colors = ['#ffe27a', '#32f2a2', '#ff6474', '#ffffff', '#eab43c'];
  const pieces = Array.from({ length: 65 }, (_, i) => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * 0.6,
    vx: (Math.random() - 0.5) * 90,
    vy: 85 + Math.random() * 145,
    w: 6 + (i % 4) * 2.5,
    h: 4 + (i % 3) * 2,
    rot: Math.random() * 6.28,
    vrot: (Math.random() - 0.5) * 6,
    col: colors[i % colors.length]
  }));
  let lastT = performance.now();
  const loop = (now) => {
    if (!document.getElementById('victory-confetti-canvas')) {
      confettiRafId = null;
      return;
    }
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    const W = window.innerWidth;
    const H = window.innerHeight;
    const bw = Math.max(1, Math.round(W * dpr));
    const bh = Math.max(1, Math.round(H * dpr));
    if (cv.width !== bw || cv.height !== bh) {
      cv.width = bw;
      cv.height = bh;
    }
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cctx.clearRect(0, 0, W, H);
    for (const p of pieces) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;
      if (p.y > H + 20) {
        p.y = -18;
        p.x = Math.random() * W;
      }
      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate(p.rot);
      cctx.fillStyle = p.col;
      cctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
      cctx.restore();
    }
    confettiRafId = requestAnimationFrame(loop);
  };
  confettiRafId = requestAnimationFrame(loop);
}

function closeModal() {
  stopVictoryConfetti();
  stopLivesModalTimer();
  modalLayer.classList.add('hidden');
  modalLayer.innerHTML = '';
}

function openModal(innerHtml) {
  stopVictoryConfetti();
  stopLivesModalTimer();
  modalLayer.innerHTML = `<div class="modal-wrap">${ornatePanel(innerHtml)}</div>`;
  modalLayer.classList.remove('hidden');
}

function t(key, params = null) {
  return i18n.t(key, params);
}

// ==================== PARTICULES DOUCES D'ACCUEIL ====================

const homeMotes = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 47) % 100,
  y: (i * 63) % 100,
  r: 1.2 + (i % 3) * 0.9,
  sp: 0.4 + (i % 5) * 0.25,
  ph: i * 0.9
}));

function renderHomeAmbient(nowSec) {
  if (currentScreen === 'play') return;
  const W = window.innerWidth;
  const H = window.innerHeight;
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const bw = Math.max(1, Math.round(W * dpr));
  const bh = Math.max(1, Math.round(H * dpr));
  if (ambientCanvas.width !== bw || ambientCanvas.height !== bh) {
    ambientCanvas.width = bw;
    ambientCanvas.height = bh;
  }
  const actx = ambientCanvas.getContext('2d');
  actx.setTransform(dpr, 0, 0, dpr, 0, 0);
  actx.clearRect(0, 0, W, H);
  if (save.data.reducedEffects) return;

  // Halos dorés vacillants des lanternes du manoir (décor vivant 60 FPS!)
  if (currentScreen === 'home') {
    const isWide = W / Math.max(1, H) >= 1.1;
    const lamps = isWide
      ? [[0.525, 0.61, 46], [0.555, 0.70, 38], [0.625, 0.70, 34]]
      : [[0.55, 0.48, 42], [0.58, 0.56, 36], [0.80, 0.57, 32]];
    for (let i = 0; i < lamps.length; i++) {
      const [u, v, rad] = lamps[i];
      const pulse = 0.72 + 0.28 * Math.sin(nowSec * 5.2 + i * 2.1);
      const lx = u * W;
      const ly = v * H;
      const g = actx.createRadialGradient(lx, ly, 2, lx, ly, rad * pulse);
      g.addColorStop(0, `rgba(255, 224, 130, ${0.32 * pulse})`);
      g.addColorStop(1, 'rgba(255, 190, 80, 0)');
      actx.fillStyle = g;
      actx.beginPath();
      actx.arc(lx, ly, rad * pulse, 0, Math.PI * 2);
      actx.fill();
    }
  }

  // Poussières d'or & lucioles nocturnes vivantes
  actx.fillStyle = 'rgba(255, 228, 146, 0.55)';
  for (const m of homeMotes) {
    const px = ((m.x / 100) * W + Math.sin(nowSec * 0.65 + m.ph) * 16);
    const py = (((m.y / 100) - nowSec * m.sp * 0.015 + 10) % 1) * H;
    actx.globalAlpha = 0.28 + 0.42 * Math.abs(Math.sin(nowSec * 1.9 + m.ph));
    actx.beginPath();
    actx.arc(px, py, m.r, 0, Math.PI * 2);
    actx.fill();
  }
  actx.globalAlpha = 1;
}

// ==================== TUNNEL ÂGE + RGPD ====================

function checkComplianceGates() {
  if (ads.needsAgeGate()) {
    openModal(`
      <h2 class="modal-title gold-relief-text">${t('age_title')}</h2>
      <p class="modal-text">${t('age_desc')}</p>
      <div class="modal-btn-col">
        ${slBtn({ cls: 'sl-emerald', attrs: 'data-age="16_plus"', html: t('age_16_plus') })}
        ${slBtn({ cls: 'sl-leather', attrs: 'data-age="13_15"', html: t('age_13_15') })}
        ${slBtn({ cls: 'sl-leather', attrs: 'data-age="under13"', html: t('age_under13') })}
      </div>
    `);
    modalLayer.querySelectorAll('[data-age]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playSfx('click');
        ads.setAgeGroup(btn.dataset.age);
        closeModal();
        checkComplianceGates();
      });
    });
    return true;
  }

  if (ads.needsConsentGate()) {
    openModal(`
      <h2 class="modal-title gold-relief-text">${t('rgpd_title')}</h2>
      <p class="modal-text">${t('rgpd_desc')}</p>
      <div class="modal-btn-col">
        ${slBtn({ cls: 'sl-emerald', attrs: 'data-rgpd="personalized"', html: t('rgpd_ok') })}
        ${slBtn({ cls: 'sl-leather', attrs: 'data-rgpd="non_personalized"', html: t('rgpd_non') })}
      </div>
    `);
    modalLayer.querySelectorAll('[data-rgpd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playSfx('click');
        ads.setAdConsent(btn.dataset.rgpd);
        closeModal();
        ads.initialize();
      });
    });
    return true;
  }

  ads.initialize();
  return false;
}

// ==================== ÉCRAN 1 : ACCUEIL ====================

function renderHome() {
  stopVictoryConfetti();
  currentScreen = 'home';
  document.body.className = 'mode-home';
  const nextLv = Math.min(TOTAL_LEVELS, save.data.highestUnlocked || 1);
  const lifeInfo = save.syncLives();
  const muteIco = save.data.muted ? svgIcon('muted') : svgIcon('speaker');
  const otherAppsHtml = ads.isGamePix()
    ? ''
    : slBtn({
        id: 'btn-other-apps',
        cls: 'sl-ribbon home-other-apps',
        tag: 'a',
        href: WEB_LINKS.studioAppsUrl,
        html: `${svgIcon('apps')}<span>${t('other_apps_btn')}</span>`
      });

  appFrame.innerHTML = `
    <section class="home-screen">
      <header class="home-topbar">
        <div class="home-level-crest" aria-label="${t('level_badge', { n: nextLv, total: TOTAL_LEVELS })}">
          <span class="home-level-crest-lbl">${t('level_badge', { n: nextLv, total: TOTAL_LEVELS }).replace(/\d.*$/, '').trim() || 'LVL'}</span>
          <span class="home-level-crest-val">${nextLv} / ${TOTAL_LEVELS}</span>
        </div>
        <div class="home-topbar-right-col">
          <div class="home-topbar-right">
            <button id="btn-home-playlist" class="sq-gold-btn" title="${t('playlist_btn')}" aria-label="${t('playlist_btn')}">${svgIcon('music')}</button>
            <button id="btn-home-mute" class="sq-gold-btn" aria-label="Son">${muteIco}</button>
            <button id="btn-home-settings" class="sq-gold-btn" title="${t('settings_title')}" aria-label="${t('settings_title')}">${svgIcon('gear')}</button>
          </div>
          <div class="home-status-bar">
            ${slBtn({
              id: 'btn-home-lives',
              cls: 'sl-ribbon status-mini-pill',
              html: `${svgIcon('heart')}<span id="home-lives-txt">${formatLivesPillText(lifeInfo, true)}</span>`
            })}
            ${slBtn({
              id: 'home-coins-pill',
              tag: 'div',
              cls: 'sl-ribbon status-mini-pill',
              html: `${svgIcon('coin')}<span id="home-coins-txt">${lifeInfo.coins}</span>`
            })}
          </div>
        </div>
      </header>

      <div class="home-title-wrap">
        <h1 class="home-title-lines" style="margin:0;">
          <span class="home-title-top gold-relief-text">${t('game_title_top')}</span>
          <span class="home-title-bot gold-relief-text">${t('game_title_bot')}</span>
        </h1>
      </div>

      <div class="home-spacer"></div>

      <div class="home-actions-dock">
        ${slBtn({ id: 'btn-home-play', cls: 'sl-emerald home-btn-play', html: `<span>${t('play')}</span>` })}
        <div class="home-sub-row-pc">
          ${slBtn({ id: 'btn-home-map', cls: 'sl-leather home-btn-sub', html: `${svgIcon('map')}<span>${t('map_btn')}</span>` })}
          ${slBtn({ id: 'btn-home-collection', cls: 'sl-leather home-btn-sub', html: `${svgIcon('vase')}<span>${t('collection_btn')}</span>` })}
          ${slBtn({ id: 'btn-home-daily', cls: 'sl-leather home-btn-sub', html: `${svgIcon('calendar')}<span>${t('daily_btn')}</span>` })}
        </div>
        ${otherAppsHtml}
      </div>
    </section>
  `;

  document.getElementById('btn-home-lives').addEventListener('click', () => {
    audio.playSfx('click');
    openLivesModal({ onClose: () => renderHome() });
  });
  document.getElementById('btn-home-play').addEventListener('click', () => {
    audio.playSfx('click');
    startLevel(nextLv);
  });
  document.getElementById('btn-home-map').addEventListener('click', () => {
    audio.playSfx('click');
    selectedWorldId = getWorldForLevel(nextLv).id;
    renderMap();
  });
  document.getElementById('btn-home-collection').addEventListener('click', () => {
    audio.playSfx('click');
    openCollectionModal();
  });
  document.getElementById('btn-home-daily').addEventListener('click', () => {
    audio.playSfx('click');
    openDailyModal();
  });
  document.getElementById('btn-home-playlist').addEventListener('click', () => {
    audio.playSfx('click');
    openPlaylistModal();
  });
  document.getElementById('btn-home-mute').addEventListener('click', () => {
    audio.toggleMute();
    renderHome();
  });
  document.getElementById('btn-home-settings').addEventListener('click', () => {
    audio.playSfx('click');
    openSettingsModal(() => renderHome());
  });
}

// ==================== ÉCRAN 2 : CARTE DES 10 MONDES & 100 NIVEAUX ====================

function renderMap() {
  stopVictoryConfetti();
  currentScreen = 'map';
  document.body.className = 'mode-map';
  const world = WORLDS.find((w) => w.id === selectedWorldId) || WORLDS[0];
  const startId = (world.id - 1) * 10 + 1;
  const highest = save.data.highestUnlocked || 1;
  const totalStars = save.getTotalStars();
  const lifeInfo = save.syncLives();

  const tabsHtml = WORLDS.map((w) => {
    const active = w.id === world.id;
    return slBtn({
      cls: `${active ? 'sl-emerald' : 'sl-leather'} world-tab`,
      attrs: `data-world="${w.id}" title="${t(w.key)}" aria-label="${w.id}. ${t(w.key)}"`,
      attrs2: '',
      html: `<span>${w.id}</span>`
    });
  }).join('');

  let nodesHtml = '';
  for (let i = 0; i < 10; i++) {
    const lvId = startId + i;
    const unlocked = lvId <= highest;
    const isCurrent = lvId === highest;
    const stars = save.getStars(lvId);
    let starsHtml = '';
    for (let s = 1; s <= 3; s++) {
      starsHtml += `<img class="map-star-img" src="assets/ui/${s <= stars ? 'star_gold_3d.webp' : 'star_empty_3d.webp'}" alt="" />`;
    }
    nodesHtml += `
      <button class="map-node ${isCurrent ? 'current' : ''} ${unlocked ? '' : 'locked'}" data-start-level="${lvId}" ${unlocked ? '' : 'disabled'}>
        <div class="map-node-orb">
          <span class="map-node-num">${lvId}</span>
        </div>
        <div class="map-node-stars">${starsHtml}</div>
      </button>
    `;
  }

  appFrame.innerHTML = `
    <section class="map-screen">
      <div class="map-inner">
        <header class="map-header">
          <button id="btn-map-back" class="sq-gold-btn" aria-label="${t('back')}">${svgIcon('back')}</button>
          ${slBtn({ tag: 'div', cls: 'sl-ribbon', html: `<span>${t('map_btn')}</span>` })}
          ${slBtn({ tag: 'div', cls: 'sl-ribbon', html: `<span>★ ${totalStars} / 300</span>` })}
        </header>

        <div class="map-status-row">
          ${slBtn({
            id: 'btn-map-lives',
            cls: 'sl-ribbon status-mini-pill',
            html: `${svgIcon('heart')}<span id="map-lives-txt">${formatLivesPillText(lifeInfo)}</span>`
          })}
          ${slBtn({
            id: 'map-coins-pill',
            tag: 'div',
            cls: 'sl-ribbon status-mini-pill',
            html: `${svgIcon('coin')}<span id="map-coins-txt">${lifeInfo.coins}</span>`
          })}
        </div>

        <div class="world-tabs">${tabsHtml}</div>

        <div class="map-world-banner carved-card-sm">
          <img class="map-world-relic" src="assets/relics/relic_${String(world.id).padStart(2, '0')}.webp" alt="" />
          <div style="text-align:left;">
            <div class="gold-relief-text" style="font-size:1.12rem;">${t('world_prefix')} ${world.id} — ${t(world.key)}</div>
            <div style="font-size:0.76rem;color:#dceaff;">${t(world.relicNameKey)} · ${t(world.guardLabelKey)}</div>
          </div>
        </div>

        <div class="map-nodes-wrap carved-card">
          <div class="map-nodes-grid">${nodesHtml}</div>
        </div>
      </div>
    </section>
  `;

  document.getElementById('btn-map-back').addEventListener('click', () => {
    audio.playSfx('click');
    renderHome();
  });
  document.getElementById('btn-map-lives')?.addEventListener('click', () => {
    audio.playSfx('click');
    openLivesModal({ onClose: () => renderMap() });
  });
  appFrame.querySelectorAll('[data-world]').forEach((el) => {
    el.addEventListener('click', () => {
      audio.playSfx('click');
      selectedWorldId = Number(el.dataset.world);
      renderMap();
    });
  });
  appFrame.querySelectorAll('[data-start-level]').forEach((el) => {
    el.addEventListener('click', () => {
      audio.playSfx('click');
      startLevel(Number(el.dataset.startLevel));
    });
  });
}

// ==================== MODALES : COLLECTION, DÉFI, PLAYLIST, PARAMÈTRES ====================

function openCollectionModal() {
  const unlockedSet = new Set(save.data.relicsUnlocked || []);
  const items = WORLDS.map((w) => {
    const owned = unlockedSet.has(w.relicId);
    return `
      <div class="coll-item carved-card-sm ${owned ? '' : 'locked'}">
        <img src="assets/relics/relic_${String(w.id).padStart(2, '0')}.webp" alt="" />
        <div class="coll-item-name">${t(w.relicNameKey)}</div>
        <div style="font-size:0.62rem;color:#c2d4ee;">${t(w.key)}</div>
      </div>
    `;
  }).join('');

  openModal(`
    <h2 class="modal-title gold-relief-text">${t('collection_title')}</h2>
    <p class="modal-text">${t('collection_sub', { n: unlockedSet.size, loot: save.data.totalLootStolen || 0 })}</p>
    <div class="collection-grid">${items}</div>
    ${slBtn({ id: 'btn-coll-close', cls: 'sl-leather', html: `<span>${t('close')}</span>` })}
  `);
  document.getElementById('btn-coll-close').addEventListener('click', () => {
    audio.playSfx('click');
    closeModal();
  });
}

function openDailyModal() {
  const { dateKey, level } = getDailyChallengeForDate();
  const done = save.isDailyDone(dateKey);
  const w = getWorldForLevel(level.worldId * 10);

  openModal(`
    <h2 class="modal-title gold-relief-text">${t('daily_title')}</h2>
    <img style="width:74px;height:74px;object-fit:contain;" src="assets/relics/relic_${String(w.id).padStart(2, '0')}.webp" alt="" />
    <p class="modal-text">${t('daily_desc')}</p>
    <div class="ivory-relief-text" style="font-size:0.9rem;">${dateKey} · ${t(w.key)}</div>
    <div class="modal-btn-col">
      ${slBtn({ id: 'btn-daily-start', cls: 'sl-emerald', html: `<span>${done ? t('daily_done') : t('daily_start')}</span>` })}
      ${slBtn({ id: 'btn-daily-close', cls: 'sl-leather', html: `<span>${t('close')}</span>` })}
    </div>
  `);
  document.getElementById('btn-daily-start').addEventListener('click', () => {
    audio.playSfx('click');
    closeModal();
    startLevelObj(level);
  });
  document.getElementById('btn-daily-close').addEventListener('click', () => {
    audio.playSfx('click');
    closeModal();
  });
}

function openPlaylistModal() {
  audio.loadMusicManifest().then(() => {
    const rows = MUSIC_PLAYLIST.map((tr) => {
      const avail = audio.isTrackAvailable(tr.id);
      const playing = audio.currentTrackId === tr.id && audio.currentAudio && !audio.currentAudio.paused;
      return `
        <div class="track-row carved-card-sm">
          <div>
            <div style="color:#ffeab0;font-weight:700;">${t(tr.titleKey)}</div>
            <div style="font-size:0.64rem;color:${avail ? '#64f0b4' : '#9aa9c4'};">${avail ? 'MP3 Studio' : t('playlist_missing')}</div>
          </div>
          <button class="sq-gold-btn" style="width:34px;height:34px;font-size:14px;" data-play-track="${tr.id}" ${avail ? '' : 'disabled'}>${playing ? '■' : '▶'}</button>
        </div>
      `;
    }).join('');

    openModal(`
      <h2 class="modal-title gold-relief-text">${t('playlist_title')}</h2>
      <p class="modal-text">${t('playlist_sub')}</p>
      <div class="playlist-list">${rows}</div>
      ${slBtn({ id: 'btn-playlist-close', cls: 'sl-leather', html: `<span>${t('close')}</span>` })}
    `);

    modalLayer.querySelectorAll('[data-play-track]').forEach((b) => {
      b.addEventListener('click', async () => {
        await audio.playTrack(b.dataset.playTrack, { loop: true, preview: true });
        openPlaylistModal();
      });
    });
    document.getElementById('btn-playlist-close').addEventListener('click', () => {
      audio.playSfx('click');
      closeModal();
      if (currentScreen === 'home') audio.playHomeMusic();
    });
  });
}

function openSettingsModal(onChanged = null) {
  const langsHtml = SUPPORTED_LANGUAGES.map((l) => `
    <button class="lang-opt ${l.code === i18n.getLang() ? 'active' : ''}" data-lang="${l.code}">${l.nativeName}</button>
  `).join('');

  // Téléphone couché : réglages + boutons à gauche, langues à droite (tout tient sur l'écran, plus de cadre coupé en bas).
  // Téléphone debout : même ordre qu'avant (réglages, langues, boutons) grâce à « order » dans la feuille de style.
  openModal(`
    <div class="modal-land-split settings-split">
      <div class="modal-land-left">
        <h2 class="modal-title gold-relief-text">${t('settings_title')}</h2>
        <div class="setting-row">
          <span>${t('music_vol')}</span>
          <input id="rng-music" type="range" min="0" max="1" step="0.05" value="${save.data.musicVolume}" />
        </div>
        <div class="setting-row">
          <span>${t('sfx_vol')}</span>
          <input id="rng-sfx" type="range" min="0" max="1" step="0.05" value="${save.data.sfxVolume}" />
        </div>
        <label class="setting-row" style="cursor:pointer;">
          <span>${t('reduced_glow')}</span>
          <input id="chk-reduced" type="checkbox" ${save.data.reducedEffects ? 'checked' : ''} />
        </label>
        <div class="modal-btn-col settings-btns">
          ${ads.isGamePix() ? '' : `<a class="sl-btn sl-ribbon" href="${WEB_LINKS.localPrivacyPolicyUrl}" target="_blank" rel="noopener noreferrer"><span class="sl-bg"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span><span class="sl-content">${t('privacy_policy')}</span></a>`}
          ${slBtn({ id: 'btn-settings-close', cls: 'sl-emerald', html: `<span>${t('close')}</span>` })}
        </div>
      </div>
      <div class="modal-land-right settings-lang-col">
        <div class="settings-lang-label">${t('language_label')}</div>
        <div class="lang-grid carved-card-sm">${langsHtml}</div>
      </div>
    </div>
  `);

  document.getElementById('rng-music').addEventListener('input', (e) => audio.setMusicVolume(e.target.value));
  document.getElementById('rng-sfx').addEventListener('input', (e) => audio.setSfxVolume(e.target.value));
  document.getElementById('chk-reduced').addEventListener('change', (e) => {
    save.data.reducedEffects = Boolean(e.target.checked);
    save.save();
  });
  modalLayer.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      i18n.setLang(btn.dataset.lang);
      openSettingsModal(onChanged);
      if (onChanged) onChanged();
    });
  });
  document.getElementById('btn-settings-close').addEventListener('click', () => {
    audio.playSfx('click');
    closeModal();
  });
}

// ==================== FENÊTRE SCULPTÉE 3D : 5 VIES & RECHARGES (NIV. 5+) ====================

function openLivesModal({ pendingLevel = null, toastMsg = '', toastError = false, onClose = null } = {}) {
  const info = save.syncLives();
  const isOut = !info.isUnlimited && info.lives <= 0;
  const titleCls = isOut ? 'crimson-relief-text' : 'gold-relief-text';
  const titleTxt = isOut ? t('lives_title') : t('lives_panel_title');
  const subTxt = isOut
    ? t('lives_sub')
    : info.isUnlimited
      ? t('lives_from_lvl5') // « Vies illimitées actives : » est déjà écrit dans la carte du minuteur juste dessous (plus de phrase en double)
      : info.lives >= MAX_LIVES
        ? t('lives_full_msg')
        : t('lives_from_lvl5');

  let timerHtml = '';
  if (info.isUnlimited) {
    timerHtml = `
      <div class="lives-timer-card carved-card-sm">
        <span class="lives-timer-lbl">${t('lives_unlimited_label')}</span>
        <span id="lives-timer-val" class="gold-relief-text lives-timer-val">∞ ${formatDurationMs(info.unlimitedRemainingMs)}</span>
      </div>
    `;
  } else if (info.lives < MAX_LIVES) {
    timerHtml = `
      <div class="lives-timer-card carved-card-sm">
        <span class="lives-timer-lbl">${t('lives_wait_label')}</span>
        <span id="lives-timer-val" class="gold-relief-text lives-timer-val">${formatDurationMs(info.msToNextLife)}</span>
      </div>
    `;
  }

  const toastHtml = toastMsg
    ? `<div class="lives-toast ${toastError ? 'err' : 'ok'}">${toastMsg}</div>`
    : '';

  const giftBtnHtml = info.canClaimDailyGift
    ? slBtn({
        id: 'btn-lives-gift',
        cls: 'sl-emerald',
        html: `${svgIcon('gift')}<span>${t('lives_gift_btn')}</span>`
      })
    : slBtn({
        id: 'btn-lives-gift',
        cls: 'sl-leather',
        attrs: 'disabled',
        html: `${svgIcon('gift')}<span>${t('lives_gift_used')}</span>`
      });

  const canBuyOne = !info.isUnlimited && info.lives < MAX_LIVES;
  const adBtnHtml = canBuyOne && ads.isRewardedAvailable()
    ? slBtn({
        id: 'btn-lives-ad',
        cls: info.canClaimDailyGift ? 'sl-leather' : 'sl-emerald',
        html: `${svgIcon('heart')}<span>${t('lives_ad_btn')}</span>`
      })
    : '';

  const buy1BtnHtml = canBuyOne
    ? slBtn({
        id: 'btn-lives-buy1',
        cls: 'sl-leather',
        html: `${svgIcon('coin')}<span>${t('lives_buy_btn', { cost: LIFE_COIN_COST })}</span>`
      })
    : '';

  const buy2hBtnHtml = slBtn({
    id: 'btn-lives-buy2h',
    cls: 'sl-leather',
    html: `${svgIcon('coin')}<span>${t('lives_buy_2h_btn', { cost: UNLIMITED_2H_COST })}</span>`
  });

  const canPlayNow = Boolean(pendingLevel && (info.isUnlimited || info.lives > 0));
  const closeLabel = canPlayNow ? t('play') : (pendingLevel && isOut ? t('quit_to_map') : t('close'));

  openModal(`
    <div class="modal-land-split">
      <div class="modal-land-left">
        <h2 class="modal-title ${titleCls}">${titleTxt}</h2>
        ${renderHeartsStripHtml(info)}
        <p class="modal-text">${subTxt}</p>
        ${timerHtml}
        <div class="lives-balance-row carved-card-sm">
          ${svgIcon('coin')}<span>${t('lives_balance', { have: info.coins })}</span>
        </div>
        ${toastHtml}
      </div>
      <div class="modal-land-right modal-btn-col">
        ${giftBtnHtml}
        ${adBtnHtml}
        ${buy1BtnHtml}
        ${buy2hBtnHtml}
        ${slBtn({ id: 'btn-lives-close', cls: canPlayNow ? 'sl-emerald' : 'sl-leather', html: `<span>${closeLabel}</span>` })}
      </div>
    </div>
  `);

  document.getElementById('btn-lives-gift')?.addEventListener('click', () => {
    const res = save.claimDailyGift30m();
    audio.playSfx('click');
    if (res.ok) {
      openLivesModal({ pendingLevel, toastMsg: t('lives_gift_claimed'), onClose });
    }
  });

  document.getElementById('btn-lives-ad')?.addEventListener('click', async () => {
    audio.playSfx('click');
    const res = await ads.showRewarded('extra_life');
    if (res.rewarded) {
      save.grantLifeFromAd();
      openLivesModal({ pendingLevel, toastMsg: t('lives_unlocked_toast'), onClose });
    }
  });

  document.getElementById('btn-lives-buy1')?.addEventListener('click', () => {
    audio.playSfx('click');
    const res = save.buyLifeWithCoins();
    if (res.ok) {
      openLivesModal({ pendingLevel, toastMsg: t('lives_unlocked_toast'), onClose });
    } else {
      openLivesModal({
        pendingLevel,
        toastMsg: t('lives_not_enough', { have: save.getCoins(), cost: LIFE_COIN_COST }),
        toastError: true,
        onClose
      });
    }
  });

  document.getElementById('btn-lives-buy2h')?.addEventListener('click', () => {
    audio.playSfx('click');
    const res = save.buyUnlimited2hWithCoins();
    if (res.ok) {
      openLivesModal({ pendingLevel, toastMsg: t('lives_2h_unlocked'), onClose });
    } else {
      openLivesModal({
        pendingLevel,
        toastMsg: t('lives_not_enough', { have: save.getCoins(), cost: UNLIMITED_2H_COST }),
        toastError: true,
        onClose
      });
    }
  });

  document.getElementById('btn-lives-close')?.addEventListener('click', () => {
    audio.playSfx('click');
    const latest = save.syncLives();
    closeModal();
    if (pendingLevel && (latest.isUnlimited || latest.lives > 0)) {
      startLevelObj(pendingLevel);
    } else if (typeof onClose === 'function') {
      onClose();
    } else if (pendingLevel && isOut) {
      stopLoop();
      selectedWorldId = pendingLevel.worldId || selectedWorldId;
      renderMap();
    }
  });

  if (info.isUnlimited || info.lives < MAX_LIVES) {
    const prevLives = info.lives;
    const prevUnlim = info.isUnlimited;
    livesModalInterval = setInterval(() => {
      const cur = save.syncLives();
      if (cur.lives !== prevLives || cur.isUnlimited !== prevUnlim) {
        openLivesModal({ pendingLevel, onClose });
        return;
      }
      const el = document.getElementById('lives-timer-val');
      if (el) {
        el.textContent = cur.isUnlimited
          ? `∞ ${formatDurationMs(cur.unlimitedRemainingMs)}`
          : formatDurationMs(cur.msToNextLife);
      }
    }, 1000);
  }
}

// ==================== ÉCRAN 3 : JEU D'INFILTRATION ====================

function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function startLevel(id) {
  startLevelObj(getLevelById(id));
}

function startLevelObj(levelObj) {
  const lifeInfo = save.syncLives();
  if (save.levelUsesLives(levelObj) && !lifeInfo.isUnlimited && lifeInfo.lives <= 0) {
    openLivesModal({ pendingLevel: levelObj });
    return;
  }

  stopVictoryConfetti();
  stopLivesModalTimer();
  currentScreen = 'play';
  document.body.className = 'mode-play';
  activeKeys.clear();
  lastContextType = '';
  lastHudState = {};
  minimapBgKey = '';
  phaseBannerTimer = 0;
  fpsStat.min = 999; fpsStat.samples.length = 0; fpsStat.low = 0; fpsStat.settle = 0; fpsStat.trial = null;

  audio.playWorldMusic(levelObj.worldId);
  if (ads.isGamePix() && window.GamePix?.updateLevel) {
    try { window.GamePix.updateLevel(levelObj.id); } catch {}
  }

  engine = new StealthEngine(levelObj, {
    onSfx: (name) => audio.playSfx(name),
    onPhaseReturn: () => {
      phaseBannerTimer = 4.2;
      updatePlayHud();
    },
    onVictory: (info) => handleVictory(info),
    onDefeat: (info) => handleDefeat(info)
  });
  engine.onStepSfx = (surf, crouched) => audio.playStep(surf, crouched);

  const usesLives = save.levelUsesLives(levelObj);
  const hudLivesHtml = usesLives
    ? slBtn({
        id: 'btn-hud-lives',
        cls: 'sl-ribbon hud-pill hud-lives-pill',
        html: `${svgIcon('heart')}<span id="hud-lives-txt">${formatLivesPillText(lifeInfo, true)}</span>`
      })
    : '';

  appFrame.innerHTML = `
    <section class="play-screen">
      <canvas id="game-canvas"></canvas>

      <header class="play-hud-top">
        <div class="hud-center-cluster">
          ${slBtn({ tag: 'div', cls: 'sl-ribbon hud-pill', html: `<span id="hud-level">${levelObj.isDaily ? t('daily_title') : t('level_badge', { n: levelObj.id, total: TOTAL_LEVELS })}</span>` })}
          ${hudLivesHtml}
          ${slBtn({ tag: 'div', cls: 'sl-ribbon hud-pill', html: `<span id="hud-obj" style="color:#ffe285;">${t('obj_steal')}</span>` })}
          ${slBtn({ tag: 'div', cls: 'sl-ribbon hud-pill', html: `${svgIcon('clock')}<span id="hud-time">${formatClock(engine.timeLeft)}</span>` })}
          ${slBtn({ tag: 'div', cls: 'sl-ribbon hud-pill', html: `${svgIcon('bag')}<span id="hud-bag">${t('bag_label')} 0/${engine.bonusLoots.length}</span>` })}
          ${slBtn({
            tag: 'div',
            cls: 'sl-ribbon hud-pill',
            html: `<span class="alert-meter"><span>${t('alert_label')} <b id="hud-alert-pct">0%</b></span><span class="alert-bar-track"><span id="hud-alert-fill" class="alert-bar-fill" style="width:0%"></span></span></span>`
          })}
        </div>
        <div class="hud-right-btns">
          <button id="btn-help" class="sq-gold-btn" aria-label="?" title="?">?</button>
          <button id="btn-pause" class="sq-gold-btn" aria-label="${t('pause_title')}">${svgIcon('pause')}</button>
        </div>
      </header>

      <div class="play-sub-row">
        <div class="minimap-frame">
          <canvas id="minimap-canvas" width="252" height="312"></canvas>
        </div>
        <div id="exit-badge" class="exit-badge-wrap">
          ${slBtn({ tag: 'div', cls: 'sl-emerald exit-badge-btn', html: `${svgIcon('door')}<span id="exit-dist-txt">${t('exit_dist', { m: 12 })}</span>` })}
        </div>
      </div>

      <div id="phase-banner" class="phase-banner" style="display:none;">
        ${slBtn({ tag: 'div', cls: 'sl-emerald', html: `<span>${t('phase_return_banner')}</span>` })}
      </div>

      <div class="play-controls-bottom">
        <div class="joystick-col">
          <div id="bag-tip-box" style="display:none;">
            ${slBtn({ tag: 'div', cls: 'sl-ribbon bag-tip-ribbon', html: `<span id="bag-tip-txt"></span>` })}
          </div>
          <div id="joystick-base" class="joystick-base" role="application" aria-label="Joystick">
            <div id="joystick-knob" class="joystick-knob"></div>
          </div>
        </div>

        <div class="action-btns-col">
          <div id="ctx-btn-wrap" class="tactile-btn" style="display:none;">
            <button id="btn-context" class="round-emerald-btn" aria-label="${t('btn_steal')}">
              ${svgIcon('hand')}
            </button>
            ${slBtn({ tag: 'div', cls: 'sl-ribbon tactile-lbl-ribbon', html: `<span id="btn-context-lbl">${t('btn_steal')}</span>` })}
          </div>
          <div class="action-btns-row">
            <div id="crouch-wrap" class="tactile-btn">
              <button id="btn-crouch" class="round-gold-btn" aria-label="${t('btn_crouch')}">${svgIcon('crouch')}</button>
              ${slBtn({ tag: 'div', cls: 'sl-ribbon tactile-lbl-ribbon', html: `<span id="btn-crouch-lbl">${t('btn_crouch')}</span>` })}
            </div>
            <div class="tactile-btn">
              <button id="btn-lure" class="round-gold-btn" aria-label="${t('btn_lure')}">${svgIcon('bell')}</button>
              ${slBtn({ tag: 'div', cls: 'sl-ribbon tactile-lbl-ribbon', html: `<span id="btn-lure-lbl">${t('btn_lure')} (${engine.luresLeft})</span>` })}
            </div>
          </div>
        </div>
      </div>

      <div class="pc-hint-wrap">
        ${slBtn({ tag: 'div', cls: 'sl-ribbon pc-hint-ribbon', html: `<span>${t('pc_controls_hint')}</span>` })}
      </div>
      <div id="pause-veil" class="pause-veil hidden"></div>
    </section>
  `;

  const canvas = document.getElementById('game-canvas');
  renderer = new StealthRenderer(canvas, save);
  resizeCanvas();

  bindPlayControls();
  showTutorialIfNeeded(levelObj.tutorialId);
  startLoop();
}

// Marges sûres de l'appareil (encoche, coins arrondis, barre du bas) lues une fois par redimensionnement :
// le cadrage de la salle en tient compte, pour que la barre du haut décalée par l'encoche ne recouvre pas la salle.
function readSafeInsets() {
  let probe = document.getElementById('safe-area-probe');
  if (!probe) {
    probe = document.createElement('div');
    probe.id = 'safe-area-probe';
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;'
      + 'padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);';
    document.body.appendChild(probe);
  }
  const cs = getComputedStyle(probe);
  return {
    top: parseFloat(cs.paddingTop) || 0,
    right: parseFloat(cs.paddingRight) || 0,
    bottom: parseFloat(cs.paddingBottom) || 0,
    left: parseFloat(cs.paddingLeft) || 0
  };
}

function resizeCanvas() {
  if (!renderer) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const baseDpr = Math.min(3, window.devicePixelRatio || 1);
  renderer.safe = readSafeInsets();
  renderer.resize(w, h, baseDpr * renderQuality, baseDpr);
}
window.addEventListener('resize', resizeCanvas);

function bindPlayControls() {
  document.getElementById('btn-pause').addEventListener('click', () => togglePause(true));
  document.getElementById('btn-help')?.addEventListener('click', () => openGuideModal());
  document.getElementById('btn-hud-lives')?.addEventListener('click', () => {
    if (!engine || engine.status !== 'playing') return;
    const wasPaused = engine.paused;
    engine.paused = true;
    audio.setPausedDuck(true);
    openLivesModal({
      onClose: () => {
        if (engine) engine.paused = wasPaused;
        audio.setPausedDuck(wasPaused);
      }
    });
  });

  // Bouton Accroupir
  document.getElementById('btn-crouch').addEventListener('click', () => {
    if (!engine) return;
    const c = engine.toggleCrouch();
    document.getElementById('crouch-wrap').classList.toggle('active', c);
    document.getElementById('btn-crouch-lbl').textContent = c ? t('btn_stand') : t('btn_crouch');
  });

  // Bouton Leurre
  document.getElementById('btn-lure').addEventListener('click', () => {
    if (!engine) return;
    engine.triggerLure();
    document.getElementById('btn-lure-lbl').textContent = `${t('btn_lure')} (${engine.luresLeft})`;
  });

  // Bouton Contextuel (Voler maintenu OU Cacher/Levier/Clochette au clic)
  const ctxBtn = document.getElementById('btn-context');
  ctxBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (!engine) return;
    const act = engine.getContextAction();
    if (act && act.type === 'steal') {
      engine.setStealHeld(true);
      engine.performContextAction();
    } else {
      engine.performContextAction();
    }
  });
  const releaseSteal = () => {
    if (engine) engine.setStealHeld(false);
  };
  ctxBtn.addEventListener('pointerup', releaseSteal);
  ctxBtn.addEventListener('pointercancel', releaseSteal);

  // Joystick Virtuel Multi-Touch fluide
  const joyBase = document.getElementById('joystick-base');
  const joyKnob = document.getElementById('joystick-knob');
  let joyPointerId = null;

  const updateJoy = (clientX, clientY) => {
    const rect = joyBase.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const d = Math.hypot(dx, dy);
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
    }
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    if (engine) engine.setMoveInput(dx / maxR, dy / maxR);
  };

  joyBase.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    joyPointerId = e.pointerId;
    try { joyBase.setPointerCapture(e.pointerId); } catch {}
    updateJoy(e.clientX, e.clientY);
  });
  joyBase.addEventListener('pointermove', (e) => {
    if (e.pointerId === joyPointerId) updateJoy(e.clientX, e.clientY);
  });
  const stopJoy = (e) => {
    if (e.pointerId === joyPointerId) {
      joyPointerId = null;
      joyKnob.style.transform = 'translate(0px, 0px)';
      if (engine) engine.setMoveInput(0, 0);
    }
  };
  joyBase.addEventListener('pointerup', stopJoy);
  joyBase.addEventListener('pointercancel', stopJoy);
}

// Clavier PC (ZQSD / WASD / Flèches / C / E / F / Échap)
window.addEventListener('keydown', (e) => {
  if (currentScreen !== 'play' || !engine) return;
  const k = e.key.toLowerCase();
  if (k === 'escape' || k === 'p') {
    if (engine.status === 'playing') togglePause(!engine.paused);
    return;
  }
  if (engine.paused || engine.status !== 'playing') return;

  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd', 'z', 'q'].includes(k)) {
    e.preventDefault();
    activeKeys.add(k);
    syncKeyboardVec();
  } else if (k === 'c' && !e.repeat) {
    const c = engine.toggleCrouch();
    document.getElementById('crouch-wrap')?.classList.toggle('active', c);
    const lbl = document.getElementById('btn-crouch-lbl');
    if (lbl) lbl.textContent = c ? t('btn_stand') : t('btn_crouch');
  } else if (k === 'f' && !e.repeat) {
    engine.triggerLure();
    const lbl = document.getElementById('btn-lure-lbl');
    if (lbl) lbl.textContent = `${t('btn_lure')} (${engine.luresLeft})`;
  } else if ((k === 'e' || k === ' ') && !e.repeat) {
    e.preventDefault();
    const act = engine.getContextAction();
    if (act && act.type === 'steal') engine.setStealHeld(true);
    engine.performContextAction();
  }
});

window.addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  if (activeKeys.delete(k)) syncKeyboardVec();
  if (k === 'e' || k === ' ') {
    if (engine) engine.setStealHeld(false);
  }
});

function syncKeyboardVec() {
  if (!engine) return;
  let dx = 0;
  let dy = 0;
  if (activeKeys.has('arrowleft') || activeKeys.has('a') || activeKeys.has('q')) dx -= 1;
  if (activeKeys.has('arrowright') || activeKeys.has('d')) dx += 1;
  if (activeKeys.has('arrowup') || activeKeys.has('w') || activeKeys.has('z')) dy -= 1;
  if (activeKeys.has('arrowdown') || activeKeys.has('s')) dy += 1;
  engine.setMoveInput(dx, dy);
}

function togglePause(pauseState) {
  if (!engine || engine.status !== 'playing') return;
  engine.paused = pauseState;
  audio.setPausedDuck(pauseState);
  const veil = document.getElementById('pause-veil');
  if (pauseState) {
    veil?.classList.remove('hidden');
    openModal(`
      <h2 class="modal-title gold-relief-text">${t('pause_title')}</h2>
      <div class="modal-btn-col">
        ${slBtn({ id: 'btn-pause-resume', cls: 'sl-emerald', html: `<span>${t('resume')}</span>` })}
        ${slBtn({ id: 'btn-pause-restart', cls: 'sl-leather', html: `<span>${t('restart')}</span>` })}
        ${slBtn({ id: 'btn-pause-map', cls: 'sl-leather', html: `<span>${t('quit_to_map')}</span>` })}
      </div>
    `);
    document.getElementById('btn-pause-resume').addEventListener('click', () => togglePause(false));
    document.getElementById('btn-pause-restart').addEventListener('click', () => {
      closeModal();
      startLevelObj(engine.level);
    });
    document.getElementById('btn-pause-map').addEventListener('click', () => {
      closeModal();
      stopLoop();
      selectedWorldId = engine.level.worldId;
      renderMap();
    });
  } else {
    veil?.classList.add('hidden');
    closeModal();
  }
}

function openGuideModal(tutoId = 'manor') {
  if (!engine) return;
  const wasPaused = engine.paused;
  engine.paused = true;
  const keyMap = {
    manor: 'tuto_manor',
    crouch: 'tuto_crouch',
    hide: 'tuto_hide',
    lure: 'tuto_lure',
    bag: 'tuto_bag',
    return: 'tuto_return',
    lever: 'tuto_lever'
  };
  const msgKey = keyMap[tutoId] || 'tuto_manor';
  const show4Steps = tutoId === 'manor';

  const stepsHtml = show4Steps
    ? `
      <div class="tuto-grid">
        <div class="tuto-step-card carved-card-sm">
          <div class="tuto-step-ico">${svgIcon('crouch')}</div>
          <div><b>1.</b> ${t('btn_crouch')}</div>
        </div>
        <div class="tuto-step-card carved-card-sm">
          <div class="tuto-step-ico">${svgIcon('hide')}</div>
          <div><b>2.</b> ${t('btn_hide')}</div>
        </div>
        <div class="tuto-step-card carved-card-sm">
          <div class="tuto-step-ico">${svgIcon('bell')}</div>
          <div><b>3.</b> ${t('btn_lure')}</div>
        </div>
        <div class="tuto-step-card carved-card-sm">
          <div class="tuto-step-ico">${svgIcon('door')}</div>
          <div><b>4.</b> ${t('obj_return')}</div>
        </div>
      </div>
    `
    : '';

  openModal(`
    <h2 class="modal-title gold-relief-text">${t('game_title')}</h2>
    <p class="modal-text">${t(msgKey)}</p>
    ${stepsHtml}
    <div class="modal-btn-col">
      ${slBtn({ id: 'btn-tuto-ok', cls: 'sl-emerald', html: `<span>${t('tuto_ok')}</span>` })}
    </div>
  `);
  document.getElementById('btn-tuto-ok').addEventListener('click', () => {
    audio.playSfx('click');
    if (tutoId) save.markTutorialSeen(tutoId);
    closeModal();
    if (engine) engine.paused = wasPaused;
  });
}

function showTutorialIfNeeded(tutoId) {
  if (!tutoId || save.hasSeenTutorial(tutoId)) return;
  openGuideModal(tutoId);
}

let lastHudState = {};

function updatePlayHud() {
  if (!engine) return;
  const timeEl = document.getElementById('hud-time');
  const bagEl = document.getElementById('hud-bag');
  const objEl = document.getElementById('hud-obj');
  const pctEl = document.getElementById('hud-alert-pct');
  const fillEl = document.getElementById('hud-alert-fill');
  const exitBadge = document.getElementById('exit-badge');
  const exitTxt = document.getElementById('exit-dist-txt');
  const bagTip = document.getElementById('bag-tip-box');
  const banner = document.getElementById('phase-banner');
  const lureLbl = document.getElementById('btn-lure-lbl');
  const hudLivesEl = document.getElementById('hud-lives-txt');

  if (hudLivesEl) {
    const lInfo = save.syncLives();
    const lTxt = formatLivesPillText(lInfo, true);
    if (lastHudState.lives !== lTxt) {
      lastHudState.lives = lTxt;
      hudLivesEl.textContent = lTxt;
    }
  }

  const clockStr = formatClock(engine.timeLeft);
  if (timeEl && lastHudState.clock !== clockStr) {
    lastHudState.clock = clockStr;
    timeEl.textContent = clockStr;
    timeEl.style.color = engine.timeLeft <= 15 ? '#ff7c8a' : '#fff5d8';
  }
  if (bagEl && lastHudState.bag !== engine.player.bagCount) {
    lastHudState.bag = engine.player.bagCount;
    bagEl.textContent = `${t('bag_label')} ${Math.min(engine.player.bagCount, engine.bonusLoots.length)}/${engine.bonusLoots.length}`;
  }
  if (objEl && lastHudState.taken !== engine.relic.taken) {
    lastHudState.taken = engine.relic.taken;
    objEl.textContent = engine.relic.taken ? t('obj_return') : t('obj_steal');
    objEl.style.color = engine.relic.taken ? '#38ff9c' : '#ffe285';
  }
  const pct = Math.round(engine.alert);
  if (pctEl && lastHudState.pct !== pct) {
    lastHudState.pct = pct;
    pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  const meters = engine.relic.taken ? engine.getDistanceToExitMeters() : -1;
  if (exitBadge && lastHudState.meters !== meters) {
    lastHudState.meters = meters;
    exitBadge.style.display = engine.relic.taken ? 'inline-flex' : 'none';
    if (exitTxt && engine.relic.taken) {
      exitTxt.textContent = t('exit_dist', { m: meters });
    }
  }
  if (bagTip && lastHudState.bagTip !== engine.player.bagCount) {
    lastHudState.bagTip = engine.player.bagCount;
    const bagTipTxt = document.getElementById('bag-tip-txt');
    if (engine.player.bagCount > 0) {
      bagTip.style.display = 'block';
      if (bagTipTxt) bagTipTxt.textContent = t('bag_weight_tip', { n: engine.player.bagCount });
    } else {
      bagTip.style.display = 'none';
    }
  }
  const showBanner = phaseBannerTimer > 0;
  if (banner && lastHudState.showBanner !== showBanner) {
    lastHudState.showBanner = showBanner;
    banner.style.display = showBanner ? 'block' : 'none';
  }
  if (lureLbl && lastHudState.lures !== engine.luresLeft) {
    lastHudState.lures = engine.luresLeft;
    lureLbl.textContent = `${t('btn_lure')} (${engine.luresLeft})`;
  }

  // Bouton contextuel dynamique
  const ctxWrap = document.getElementById('ctx-btn-wrap');
  const ctxLbl = document.getElementById('btn-context-lbl');
  const ctxBtn = document.getElementById('btn-context');
  const act = engine.getContextAction();
  if (ctxWrap && ctxLbl && ctxBtn) {
    if (act) {
      if (lastHudState.ctxVisible !== true) {
        lastHudState.ctxVisible = true;
        ctxWrap.style.display = 'flex';
      }
      if (lastContextType !== act.type) {
        lastContextType = act.type;
        ctxLbl.textContent = t(act.labelKey);
        ctxBtn.innerHTML = act.type === 'hide' || act.type === 'leave_hide'
          ? svgIcon('hide')
          : act.type === 'bell' ? svgIcon('bell') : svgIcon('hand');
      }
    } else if (lastHudState.ctxVisible !== false) {
      lastHudState.ctxVisible = false;
      ctxWrap.style.display = 'none';
      lastContextType = '';
    }
  }

  drawMinimap();
}

let minimapBgCanvas = null;
let minimapBgKey = '';

let minimapFrameTick = 0;

function drawMinimap() {
  if ((minimapFrameTick++ % 3) !== 0 && minimapBgKey) return;
  const mc = document.getElementById('minimap-canvas');
  if (!mc || !engine) return;
  const mctx = mc.getContext('2d');
  const mw = mc.width;
  const mh = mc.height;
  const cw = mw / engine.width;
  const ch = mh / engine.height;

  const bgKey = `${engine.level.id}_${engine.relic.taken}_${mw}x${mh}`;
  if (!minimapBgCanvas || minimapBgKey !== bgKey) {
    minimapBgCanvas = document.createElement('canvas');
    minimapBgCanvas.width = mw;
    minimapBgCanvas.height = mh;
    const bctx = minimapBgCanvas.getContext('2d');
    for (let y = 0; y < engine.height; y++) {
      for (let x = 0; x < engine.width; x++) {
        const c = engine.grid[y][x];
        if (c === ' ') continue;
        if (c === '#' || c === 'W') bctx.fillStyle = '#485a7a';
        else if (c === 'D') bctx.fillStyle = engine.relic.taken ? '#2be89e' : '#b89448';
        else bctx.fillStyle = '#152238';
        bctx.fillRect(x * cw, y * ch, Math.ceil(cw), Math.ceil(ch));
      }
    }
    minimapBgKey = bgKey;
  }

  mctx.clearRect(0, 0, mw, mh);
  mctx.drawImage(minimapBgCanvas, 0, 0);
  const mk = mw / 84;

  // Relique (losange or) si non encore prise
  if (!engine.relic.taken) {
    mctx.fillStyle = '#ffda5c';
    mctx.beginPath();
    mctx.arc((engine.relic.x + 0.5) * cw, (engine.relic.y + 0.5) * ch, 3.2 * mk, 0, Math.PI * 2);
    mctx.fill();
  }

  // Gardes (points rouges)
  for (const gd of engine.guards) {
    mctx.fillStyle = gd.state === 'chase' ? '#ff2a3c' : '#e85864';
    mctx.beginPath();
    mctx.arc(gd.x * cw, gd.y * ch, 2.5 * mk, 0, Math.PI * 2);
    mctx.fill();
  }

  // Joueuse (point vert lumineux)
  mctx.fillStyle = '#38ff9c';
  mctx.beginPath();
  mctx.arc(engine.player.x * cw, engine.player.y * ch, 3.0 * mk, 0, Math.PI * 2);
  mctx.fill();
}

async function handleVictory(info) {
  const world = getWorldForLevel(engine.level.worldId * 10);
  const isWorldFinal = !info.isDaily && info.levelId % 10 === 0;
  const vicRes = save.recordVictory({
    levelId: info.levelId,
    starsEarned: info.starsEarned,
    elapsedSec: info.elapsedSec,
    bonusLootsCount: info.bonusLootsCount,
    relicId: isWorldFinal || info.levelId === 1 ? world.relicId : null,
    isDaily: info.isDaily,
    dailyDateKey: info.dailyDateKey
  });
  // Débloquer aussi la relique du monde dès que le 1er niveau du monde ou boss du monde est fini pour récompenser visuellement la collection!
  if (!save.data.relicsUnlocked.includes(world.relicId)) {
    save.data.relicsUnlocked.push(world.relicId);
    save.save();
  }

  if (ads.isGamePix()) {
    try {
      window.GamePix?.updateScore?.(save.getTotalStars() * 100);
      window.GamePix?.happyMoment?.();
    } catch {}
  }

  const adRes = await ads.maybeShowInterstitialAfterVictory();

  let starsHtml = '';
  for (let s = 1; s <= 3; s++) {
    starsHtml += `<img class="victory-star" src="assets/ui/${s <= info.starsEarned ? 'star_gold_3d.webp' : 'star_empty_3d.webp'}" alt="" />`;
  }
  const hasNext = !info.isDaily && info.levelId < TOTAL_LEVELS;

  openModal(`
    <div class="modal-land-split">
      <div class="modal-land-left">
        <h2 class="modal-title gold-relief-text">${t('victory_title')}</h2>
        <div class="victory-stars-row">${starsHtml}</div>
        <div class="victory-stage">
          <div class="victory-sunburst"></div>
          <div class="victory-pedestal"></div>
          <img class="victory-relic-hero" src="assets/relics/relic_${String(world.id).padStart(2, '0')}.webp" alt="" />
        </div>
        <div class="gold-relief-text" style="font-size:0.96rem;">${t(world.relicNameKey)}</div>
        <div class="victory-stats-row">
          <div class="vic-stat-card carved-card-sm">${t('time_stat')} : <b>${info.elapsedSec.toFixed(1)}s</b></div>
          <div class="vic-stat-card carved-card-sm">${t('loot_stat')} : <b>${Math.min(info.bonusLootsCount, info.maxBonusLoots)}/${info.maxBonusLoots}</b></div>
          <div class="vic-stat-card carved-card-sm">${svgIcon('coin')} ${t('coins_stat')} : <b>+${vicRes.coinsEarned}</b></div>
        </div>
      </div>
      <div class="modal-land-right modal-btn-col">
        ${hasNext ? slBtn({ id: 'btn-vic-next', cls: 'sl-emerald', html: `<span>${t('next_level')}</span>` }) : ''}
        ${slBtn({ id: 'btn-vic-replay', cls: 'sl-leather', html: `<span>${t('restart')}</span>` })}
        ${slBtn({ id: 'btn-vic-map', cls: 'sl-leather', html: `<span>${t('quit_to_map')}</span>` })}
      </div>
    </div>
  `);
  startVictoryConfetti();
  storeReview.recordVictory({ adShown: Boolean(adRes?.shown) }).catch(() => {});

  document.getElementById('btn-vic-next')?.addEventListener('click', () => {
    closeModal();
    startLevel(info.levelId + 1);
  });
  document.getElementById('btn-vic-replay').addEventListener('click', () => {
    closeModal();
    startLevelObj(engine.level);
  });
  document.getElementById('btn-vic-map').addEventListener('click', () => {
    closeModal();
    stopLoop();
    selectedWorldId = engine.level.worldId;
    renderMap();
  });
}

function handleDefeat(info) {
  const isTimeout = info.reason === 'timeout';
  const usesLives = save.levelUsesLives(engine.level);
  const lifeRes = save.loseLife(engine.level);
  let lifeRefunded = false;
  const lifeInfo = save.syncLives();

  // Mettre à jour le compteur de vies HUD immédiatement
  const hudLivesEl = document.getElementById('hud-lives-txt');
  if (hudLivesEl) hudLivesEl.textContent = formatLivesPillText(lifeInfo, true);

  // Si 0/5 vie restante dès le niveau 5 : ouvrir directement la fenêtre sculptée 3D « Plus de vies ! »
  if (usesLives && lifeRes.outOfLives) {
    openLivesModal({ pendingLevel: engine.level });
    return;
  }

  const livesStripHtml = usesLives
    ? `<div class="defeat-lives-strip carved-card-sm">${renderHeartsStripHtml(lifeInfo)}<div class="defeat-lives-note">${lifeRes.isUnlimited ? `${t('lives_unlimited_label')} ∞ ${formatDurationMs(lifeInfo.unlimitedRemainingMs)}` : t('lives_lost_note', { n: lifeInfo.lives })}</div></div>`
    : '';

  const canReward = !engine.secondChanceUsed && ads.isRewardedAvailable();
  openModal(`
    <div class="modal-land-split">
      <div class="modal-land-left">
        <div class="defeat-medallion">${isTimeout ? svgIcon('clock') : '!'}</div>
        <h2 class="modal-title crimson-relief-text">${isTimeout ? t('defeat_time_title') : t('defeat_title')}</h2>
        <p class="modal-text">${isTimeout ? t('defeat_time_desc') : t('defeat_desc')}</p>
        ${livesStripHtml}
      </div>
      <div class="modal-land-right modal-btn-col">
        ${canReward ? slBtn({ id: 'btn-def-chance', cls: 'sl-emerald', html: `<span>${t('second_chance_ad')}</span>` }) : ''}
        ${slBtn({ id: 'btn-def-restart', cls: 'sl-leather', html: `<span>${t('restart')}</span>` })}
        ${slBtn({ id: 'btn-def-map', cls: 'sl-leather', html: `<span>${t('quit_to_map')}</span>` })}
      </div>
    </div>
  `);

  document.getElementById('btn-def-chance')?.addEventListener('click', async () => {
    const res = await ads.showRewarded('second_chance');
    if (res.rewarded) {
      if (lifeRes.lost && !lifeRefunded) {
        save.restoreOneLife();
        lifeRefunded = true;
      }
      closeModal();
      engine.applySecondChance();
    }
  });
  document.getElementById('btn-def-restart').addEventListener('click', () => {
    closeModal();
    startLevelObj(engine.level);
  });
  document.getElementById('btn-def-map').addEventListener('click', () => {
    closeModal();
    stopLoop();
    selectedWorldId = engine.level.worldId;
    renderMap();
  });
}

// ==================== BOUCLE PRINCIPALE 60 FPS ====================

function startLoop() {
  stopLoop();
  lastFrameMs = performance.now();
  const tick = (nowMs) => {
    const rawDt = (nowMs - lastFrameMs) / 1000;
    const dt = Math.min(0.1, Math.max(0, rawDt)); // temps réel, plafonné à 0,1 s (onglet en arrière-plan, gros à-coup)
    lastFrameMs = nowMs;
    const nowSec = nowMs / 1000;
    measureFps(rawDt);

    if (currentScreen === 'play' && engine && renderer) {
      if (phaseBannerTimer > 0 && !engine.paused) {
        phaseBannerTimer = Math.max(0, phaseBannerTimer - dt);
      }
      engine.update(dt);
      renderer.render(engine, nowSec, t);
      updatePlayHud();
    } else {
      renderHomeAmbient(nowSec);
      const secInt = Math.floor(nowSec);
      if (secInt !== lastLivesUiSec) {
        lastLivesUiSec = secInt;
        const hEl = document.getElementById('home-lives-txt');
        const mEl = document.getElementById('map-lives-txt');
        if (hEl || mEl) {
          const li = save.syncLives();
          if (hEl) hEl.textContent = formatLivesPillText(li, true);
          if (mEl) mEl.textContent = formatLivesPillText(li);
          const hcEl = document.getElementById('home-coins-txt');
          const mcEl = document.getElementById('map-coins-txt');
          if (hcEl) hcEl.textContent = String(li.coins);
          if (mcEl) mcEl.textContent = String(li.coins);
        }
      }
    }

    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
}

function measureFps(rawDt) {
  if (rawDt <= 0 || rawDt > 0.5) return;
  fpsStat.frames++; fpsStat.acc += rawDt;
  if (fpsStat.acc < 1) return;
  fpsStat.fps = fpsStat.frames / fpsStat.acc;
  fpsStat.frames = 0; fpsStat.acc = 0;
  if (currentScreen === 'play') {
    fpsStat.samples.push(fpsStat.fps);
    if (fpsStat.samples.length > 600) fpsStat.samples.shift();
    fpsStat.min = Math.min(fpsStat.min, fpsStat.fps);
    // Qualité adaptative : 3 secondes de suite sous 50 images/s -> on allège la définition d'un cran (jamais sous 60 %).
    // Si l'allègement n'apporte rien (appareil sans accélération graphique), on revient à la pleine définition et on n'y touche plus.
    fpsStat.settle = (fpsStat.settle || 0) + 1;
    if (fpsStat.settle > 2 && !fpsStat.locked) {
      if (fpsStat.trial) {
        fpsStat.trial.n++; fpsStat.trial.sum += fpsStat.fps;
        if (fpsStat.trial.n >= 3) {
          if (fpsStat.trial.sum / 3 < fpsStat.trial.before * 1.12) { renderQuality = 1; fpsStat.locked = true; resizeCanvas(); }
          fpsStat.trial = null; fpsStat.low = 0;
        }
      } else {
        fpsStat.low = fpsStat.fps < 50 ? fpsStat.low + 1 : 0;
        if (fpsStat.low >= 3 && renderQuality > 0.6) {
          fpsStat.trial = { before: fpsStat.fps, n: 0, sum: 0 };
          renderQuality = Math.max(0.6, renderQuality - 0.2);
          fpsStat.low = 0;
          resizeCanvas();
        }
      }
    }
  }
  if (SHOW_FPS) {
    let el = document.getElementById('fps-meter');
    if (!el) { el = document.createElement('div'); el.id = 'fps-meter'; el.className = 'fps-meter'; document.body.appendChild(el); }
    el.textContent = `${fpsStat.fps.toFixed(1)} FPS`;
  }
}

// ==================== TEXTES TOUJOURS ENTIERS (31 LANGUES) ====================
// Chaque libellé de bouton, ruban ou titre est mesuré : s'il dépasse, sa taille diminue jusqu'à tenir
// (jamais de « … », jamais de mot coupé), puis il passe sur deux lignes si la langue est vraiment longue.
const FIT_SELECTOR = '.sl-content, .home-title-top, .home-title-bot, .modal-title, .home-level-crest-lbl, .home-level-crest-val, .coll-item-name, .lang-opt';
function fitOne(el) {
  el.style.fontSize = '';
  el.style.whiteSpace = '';
  el.style.lineHeight = '';
  const box = el.classList.contains('sl-content') || el.classList.contains('lang-opt') ? el : el.parentElement;
  const cs = getComputedStyle(el);
  const base = parseFloat(cs.fontSize);
  if (!base || !el.offsetParent) return;
  const padX = el === box ? parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) : 0;
  const avail = ((el === box ? el.clientWidth : box.clientWidth) - padX) * (el === box ? 1 : 0.95);
  if (avail <= 8) return;
  const need = () => {
    const r = document.createRange(); r.selectNodeContents(el);
    return r.getBoundingClientRect().width / (el.getBoundingClientRect().width / el.offsetWidth || 1);
  };
  let size = base, n = need();
  let guard = 0;
  while (n > avail + 0.5 && size > base * 0.62 && guard++ < 14) {
    size = Math.max(base * 0.62, size * Math.max(0.8, (avail / n) * 0.985));
    el.style.fontSize = `${size}px`;
    n = need();
  }
  if (n > avail + 0.5 && cs.whiteSpace === 'nowrap') {
    el.style.whiteSpace = 'normal';
    el.style.lineHeight = '1.02';
    el.style.fontSize = `${Math.max(base * 0.58, size * 0.9)}px`;
  }
  if (el.classList.contains('lang-opt')) {
    let hGuard = 0;
    let curSz = parseFloat(el.style.fontSize) || base;
    while ((el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) && curSz > 8.5 && hGuard++ < 10) {
      curSz = Math.max(8.5, curSz * 0.92);
      el.style.fontSize = `${curSz}px`;
      el.style.lineHeight = '1.02';
    }
  }
}
let fitQueued = false;
function fitAllTexts() {
  fitQueued = false;
  document.querySelectorAll(FIT_SELECTOR).forEach(fitOne);
}
function queueFit() {
  if (fitQueued) return;
  fitQueued = true;
  requestAnimationFrame(fitAllTexts);
}
const SKIP_FIT_IDS = new Set([
  'hud-time', 'hud-alert-pct', 'hud-bag', 'hud-lives-txt',
  'home-lives-txt', 'home-coins-txt', 'map-lives-txt', 'map-coins-txt',
  'lives-timer-val', 'fps-meter'
]);
new MutationObserver((mutations) => {
  for (const m of mutations) {
    const tEl = m.target.nodeType === 1 ? m.target : m.target.parentElement;
    if (tEl && (SKIP_FIT_IDS.has(tEl.id) || (tEl.parentElement && SKIP_FIT_IDS.has(tEl.parentElement.id)))) {
      continue;
    }
    queueFit();
    return;
  }
}).observe(document.body, { childList: true, subtree: true, characterData: true });
window.addEventListener('resize', queueFit);
if (document.fonts?.ready) document.fonts.ready.then(queueFit);

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

// ==================== DÉMARRAGE & DEBUG QA HOOK ====================

window.__OMBRE_DEBUG__ = {
  getScreen: () => currentScreen,
  getEngine: () => engine,
  getSave: () => save,
  getI18n: () => i18n,
  getAudio: () => audio,
  getAds: () => ads,
  getFps: () => ({ fps: fpsStat.fps, min: fpsStat.min, samples: fpsStat.samples.slice(), quality: renderQuality }),
  getRenderer: () => renderer,
  fitAllTexts: () => fitAllTexts(),
  startLevel: (id) => startLevel(id),
  openLivesModal: (opts) => openLivesModal(opts),
  renderHome: () => renderHome(),
  renderMap: () => renderMap()
};

renderHome();
startLoop();
checkComplianceGates();
