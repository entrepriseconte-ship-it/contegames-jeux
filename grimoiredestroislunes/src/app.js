// Application principale — Le Grimoire des Trois Lunes (CONTE GAMES STUDIO)

import {
  CHAPTERS,
  SYMBOLS,
  TOTAL_LEVELS,
  MAX_LIVES,
  COST_ONE_LIFE,
  COST_PASS_2H
} from './core/constants.js';
import { SaveManager } from './core/saveManager.js';
import { createStoreReview } from './platform/storeReview.js';
const storeReview = createStoreReview('grimoire_trois_lunes');
if (typeof window !== 'undefined') window.__CONTE_STORE_REVIEW__ = storeReview;
import { I18nManager, SUPPORTED_LANGUAGES } from './i18n/i18n.js';
import { AudioManager, MUSIC_PLAYLIST } from './audio/audioManager.js';
const WEB_LINKS = { studioAppsUrl: 'https://contegames.com/', localPrivacyPolicyUrl: 'confidentialite.html' };
const webPlatform = {
  isGamePix: () => false, needsAgeGate: () => false, needsConsentGate: () => false,
  isRewardedAvailable: () => false, async initialize() {}, onPauseChange() {},
  async maybeShowInterstitialAfterVictory() {}, notifyGamePixProgress() {},
  async showRewarded() { return { rewarded: false }; }
};
import { AmbientEffects } from './render/ambientEffects.js';
import { pickScene } from './render/scenes.js';
import { GrimoireGameEngine } from './engine/gameEngine.js';
import { LEVELS_100, getLevelById, buildDailyChallengeLevel } from './data/levels100.js';
import { svgIcon } from './ui/icons.js';

const save = new SaveManager();
const i18n = new I18nManager(save);
const audio = new AudioManager(save);
const ads = webPlatform;

const appFrame = document.getElementById('app-frame');
const modalLayer = document.getElementById('modal-layer');
const ambientCanvas = document.getElementById('ambient-canvas');
const backdropEl = document.getElementById('desktop-backdrop');
const backdropNextEl = document.getElementById('desktop-backdrop-next');
const ambient = new AmbientEffects(ambientCanvas);

const URL_PARAMS = new URLSearchParams(window.location.search);
const SHOW_FPS = URL_PARAMS.get('fps') === '1' || window.location.hash === '#fps';
if (URL_PARAMS.get('notch') === '1') document.documentElement.classList.add('sim-notch');
if (URL_PARAMS.get('notch') === '2') document.documentElement.classList.add('sim-notch-land');

let currentScreen = 'home'; // 'home' | 'map' | 'play'
let activeChapterTab = 1;
let engine = null;
let firstInteractionDone = false;
let currentLevelId = 1;
let dailyModeDate = null;
let kbFocusIdx = -1;
let boardTransposed = false; // plateau affiché tourné d'un quart (lignes <-> colonnes) quand les cartes y gagnent en taille
let remPx = 10;              // 1rem en pixels (échelle de l'écran)
let layoutMode = 'portrait'; // 'portrait' | 'wide' | 'side'
let lastTimeText = '';
let livesModalContext = null; // { pendingLevelId, emptyPrompt, wasPlaying } quand la fenêtre Vies est ouverte
let lastLivesTickTs = 0;
let lastMusicKey = '';
const chrono = { real: 0 };  // temps réel écoulé pendant que le chrono du jeu tourne (contrôle de fluidité)

ads.onPauseChange((paused) => {
  if (currentScreen === 'play' && engine && engine.status === 'playing') {
    engine.setPaused(paused);
  }
});

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/** Texte ajusté automatiquement à sa place (voir fitLabels) */
function fit(text, cls = '', lines = '') {
  return `<span data-fit="${lines}" class="${cls}">${esc(text)}</span>`;
}

/**
 * Bouton sculpté d'origine (turquoise ou violet), toujours à sa proportion exacte : jamais étiré.
 * slim = forme allongée (fenêtres), sinon forme large (JOUER, INDICE, MÉLANGER).
 */
function artBtn({ tag = 'button', color = 'violet', slim = false, extraCls = '', attrs = '', label = '', icon = '', badge = '' }) {
  return `<${tag} class="art-btn ${color} ${slim ? 'slim' : ''} ${extraCls}" ${attrs}><span class="art-lbl">${icon}${fit(label)}</span>${badge}</${tag}>`;
}

/** Bouton de fenêtre (forme allongée) */
function modalBtn(color, attrs, label, icon = '') {
  return artBtn({ color, slim: true, extraCls: 'modal-btn', attrs, label, icon });
}

/**
 * Cadre du plateau (chouettes, dragons, trois lunes, gemmes serties) utilisé aussi pour toutes les fenêtres.
 */
function ornatePanel(innerHtml, extraCls = '') {
  return `
    <div class="ornate-panel ${extraCls}">
      <div class="panel-slice-top" aria-hidden="true"></div>
      <div class="panel-slice-mid">
        <div class="panel-side-gems" aria-hidden="true">
          <img class="board-gem gem-l-em" src="assets/hd/ui/board_gem_em_l.webp" alt="" />
          <img class="board-gem gem-r-em" src="assets/hd/ui/board_gem_em_r.webp" alt="" />
          <img class="board-gem gem-l-am" src="assets/hd/ui/board_gem_am_l.webp" alt="" />
          <img class="board-gem gem-r-am" src="assets/hd/ui/board_gem_am_r.webp" alt="" />
        </div>
        <div class="panel-body-slot">${innerHtml}</div>
      </div>
      <div class="panel-slice-bot" aria-hidden="true"></div>
    </div>
  `;
}

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function formatCountdownMs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function walletPillsHtml() {
  const st = save.getLivesState();
  const heartIco = st.unlimited || st.lives > 0 ? svgIcon('heart') : svgIcon('heart_empty');
  const livesTxt = st.unlimited
    ? `∞ ${formatCountdownMs(st.unlimitedMs)}`
    : (st.lives < st.maxLives ? `${st.lives}/${st.maxLives} · ${formatCountdownMs(st.nextLifeMs)}` : `${st.lives}/${st.maxLives}`);
  const livesCls = st.unlimited ? 'unlimited' : (st.lives === 0 ? 'empty' : '');
  return `
    <div class="wallet-pills">
      <button type="button" class="f52 thin wallet-pill lives-pill ${livesCls}" data-open-lives="1" aria-label="${esc(i18n.t('lives_title'))}">
        ${heartIco}<span class="lbl wallet-val" data-lives-val="1">${esc(livesTxt)}</span>
      </button>
      <button type="button" class="f52 thin wallet-pill coins-pill" data-open-lives="1" aria-label="${esc(i18n.t('lives_coins_label'))}">
        ${svgIcon('coin')}<span class="lbl wallet-val" data-coins-val="1">${st.coins}</span>
      </button>
    </div>
  `;
}

function bindWalletButtons(root = appFrame) {
  root.querySelectorAll('[data-open-lives]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ensureFirstGestureAudio();
      openLivesModal();
    });
  });
}

function syncLivesUi() {
  const st = save.getLivesState();
  const livesTxt = st.unlimited
    ? `∞ ${formatCountdownMs(st.unlimitedMs)}`
    : (st.lives < st.maxLives ? `${st.lives}/${st.maxLives} · ${formatCountdownMs(st.nextLifeMs)}` : `${st.lives}/${st.maxLives}`);
  document.querySelectorAll('[data-lives-val]').forEach((el) => {
    if (el.textContent !== livesTxt) el.textContent = livesTxt;
    const pill = el.closest('.lives-pill');
    if (pill) {
      pill.classList.toggle('unlimited', st.unlimited);
      pill.classList.toggle('empty', !st.unlimited && st.lives === 0);
    }
  });
  document.querySelectorAll('[data-coins-val]').forEach((el) => {
    const cTxt = String(st.coins);
    if (el.textContent !== cTxt) el.textContent = cTxt;
  });
  if (livesModalContext && !modalLayer.classList.contains('hidden')) {
    const timerEl = document.getElementById('lives-modal-timer');
    if (timerEl) {
      const msg = st.unlimited
        ? i18n.t('lives_unlimited_left', { time: formatCountdownMs(st.unlimitedMs) })
        : (st.lives < st.maxLives ? i18n.t('lives_next_in', { time: formatCountdownMs(st.nextLifeMs) }) : i18n.t('lives_full'));
      if (timerEl.textContent !== msg) timerEl.textContent = msg;
    }
    const heartsWrap = document.getElementById('lives-hearts-row');
    const prevKey = heartsWrap?.dataset.stateKey;
    const nextKey = `${st.lives}-${st.unlimited ? 1 : 0}`;
    if (heartsWrap && prevKey !== nextKey) {
      openLivesModal(livesModalContext);
    }
  }
}

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// ==================== ÉCHELLE DE L'ÉCRAN (même dessin net du téléphone au 4K) ====================
function applyLayout() {
  const W = window.innerWidth || 390;
  const H = window.innerHeight || 844;
  const wide = W > H * 1.15;
  let u;
  if (!wide) {
    layoutMode = 'portrait';
    u = Math.min(W / 390, H / 740);
  } else if (H < 600) {
    layoutMode = 'side';
    u = Math.min(H / 430, W / 800);
  } else {
    layoutMode = 'wide';
    u = Math.min(H / 800, W / 560);
  }
  remPx = Math.max(4, u * 10);
  document.documentElement.style.fontSize = `${remPx}px`;
  return wide;
}

/**
 * Passe finale Claude 09/12 : téléphone debout + grand plateau (20 cartes et plus) = barre du haut resserrée
 * (titre retiré, niveau et vies entre les deux boutons ronds, barre de collection décorative cachée) :
 * le plateau gagne ~70 px de haut et les cartes deviennent nettement plus grandes sous le doigt.
 */
function isCompactPlay() {
  if (currentScreen !== 'play' || !engine || layoutMode !== 'portrait') return false;
  if ((window.innerHeight || 844) >= 1000) return false;
  return engine.cards.filter((c) => !c.empty).length >= 20;
}

/**
 * Passe finale Claude 09/12 : téléphone couché (petite hauteur) : les ornements du grand cadre
 * (chouettes en haut, dragons en bas) prenaient 31 % de la hauteur et les cartes tombaient à 26 px de large.
 * Là seulement, le plateau prend le cadre sculpté épais 9 morceaux + couronne des trois lunes + gemmes serties.
 */
function isLiteBoard() {
  return currentScreen === 'play' && Boolean(engine) && layoutMode === 'side';
}

function bodyClasses() {
  document.body.className = [
    `mode-${currentScreen}`,
    `layout-${layoutMode}`,
    isCompactPlay() ? 'compact-play' : '',
    isLiteBoard() ? 'board-lite' : '',
    layoutMode !== 'portrait' ? 'is-landscape' : '',
    save.data.reducedGlow ? 'reduced-glow' : ''
  ].filter(Boolean).join(' ');
}

let backdropUrl = '';
let backdropToken = 0;
function updateBackdrop() {
  applyLayout();
  bodyClasses();
  const chapter = currentScreen === 'play' && engine ? engine.level.chapter : 1;
  const scene = pickScene(currentScreen, chapter, window.innerWidth, window.innerHeight, window.devicePixelRatio || 1);
  ambient.setMode(currentScreen);
  ambient.setReducedGlow(Boolean(save.data.reducedGlow));
  ambient.setScene(scene);
  if (scene.url === backdropUrl) return;
  backdropUrl = scene.url;
  const token = ++backdropToken;
  const img = new Image();
  const apply = () => {
    if (token !== backdropToken) return;
    if (!backdropEl.style.backgroundImage) {
      backdropEl.style.backgroundImage = `url('${scene.url}')`;
      return;
    }
    // fondu net entre deux décors (aucun flou)
    backdropNextEl.style.backgroundImage = `url('${scene.url}')`;
    backdropNextEl.classList.add('show');
    setTimeout(() => {
      if (token !== backdropToken) return;
      backdropEl.style.backgroundImage = `url('${scene.url}')`;
      backdropNextEl.classList.remove('show');
    }, 470);
  };
  img.onload = apply;
  img.onerror = apply;
  img.src = scene.url;
}

/**
 * Ajuste chaque texte marqué data-fit à la largeur (et hauteur) de sa place :
 * il rétrécit d'abord, puis passe sur deux lignes si la langue est très longue. Jamais de texte coupé.
 */
function fitLabels(root = document) {
  const nodes = root.querySelectorAll('[data-fit]');
  for (const el of nodes) {
    el.style.fontSize = '';
    el.classList.remove('fit-wrap');
  }
  const jobs = [];
  for (const el of nodes) {
    const box = el.parentElement;
    if (!box) continue;
    const availW = el.clientWidth || box.clientWidth;
    const needW = el.scrollWidth;
    jobs.push({ el, box, availW, needW, base: parseFloat(getComputedStyle(el).fontSize) || 14 });
  }
  const shrinkOneLine = (j) => {
    j.el.classList.remove('fit-wrap');
    let size = j.base * (j.availW / j.needW) * 0.985;
    j.el.style.fontSize = `${size.toFixed(2)}px`;
    for (let n = 0; n < 6 && j.el.scrollWidth > j.el.clientWidth + 0.5; n++) {
      size *= 0.96;
      j.el.style.fontSize = `${size.toFixed(2)}px`;
    }
  };
  for (const j of jobs) {
    if (j.availW <= 0 || j.needW <= j.availW + 0.5) continue;
    const k = j.availW / j.needW;
    const oneWord = !/[\s\u3000-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/.test(j.el.textContent.trim());
    if (oneWord || (k >= 0.7 && j.el.dataset.fit !== '2')) {
      shrinkOneLine(j);
      continue;
    }
    // trop long : deux lignes
    j.el.classList.add('fit-wrap');
    let size = j.base * (j.el.dataset.fit === '2' ? 1 : 0.9);
    j.el.style.fontSize = `${size.toFixed(2)}px`;
    const maxH = j.box.clientHeight || 0;
    let ok = false;
    for (let n = 0; n < 7; n++) {
      const overW = j.el.scrollWidth > j.el.clientWidth + 0.5;
      const overH = maxH > 0 && j.el.offsetHeight > maxH + 0.5;
      if (!overW && !overH) { ok = true; break; }
      size *= 0.92;
      j.el.style.fontSize = `${size.toFixed(2)}px`;
    }
    if (!ok && (j.el.scrollWidth > j.el.clientWidth + 0.5 || (maxH > 0 && j.el.offsetHeight > maxH + 0.5))) shrinkOneLine(j);
  }
  // Passe finale Claude 09/12 : mot très long dans un bouton à icône (ex. russe « ПЕРЕМЕШАТЬ » sur iPhone) :
  // on retire l'icône pour rendre la place au texte plutôt que de l'écrire en tout petit.
  let again = false;
  for (const j of jobs) {
    const lbl = j.box;
    if (!lbl.classList.contains('art-lbl') || lbl.classList.contains('noico') || !lbl.querySelector(':scope > .ico-svg')) continue;
    if ((parseFloat(j.el.style.fontSize) || j.base) < Math.min(10.5, j.base * 0.7)) { lbl.classList.add('noico'); again = true; }
  }
  if (again) fitLabels(root);
}

function ensureFirstGestureAudio() {
  if (firstInteractionDone) return;
  firstInteractionDone = true;
  if (currentScreen === 'home' || currentScreen === 'map') {
    audio.playHomeMusic();
  } else if (currentScreen === 'play') {
    audio.playRandomLevelMusic(false);
  }
}

// ==================== TUNNEL ÂGE & RGPD ====================
function checkStartupGates() {
  if (ads.needsAgeGate()) {
    openAgeModal();
    return true;
  }
  if (ads.needsConsentGate()) {
    openRgpdModal();
    return true;
  }
  return false;
}

const SEAL = '<img src="assets/hd/ui/wax_seal_moon.webp" alt="" class="modal-seal" />';

function sizeModal() {
  const W = window.innerWidth / remPx;
  const H = window.innerHeight / remPx;
  const cs = getComputedStyle(document.documentElement);
  const safeV = ((parseFloat(cs.getPropertyValue('--safe-top')) || 0) + (parseFloat(cs.getPropertyValue('--safe-bottom')) || 0)) / remPx;
  const safeH = ((parseFloat(cs.getPropertyValue('--safe-left')) || 0) + (parseFloat(cs.getPropertyValue('--safe-right')) || 0)) / remPx;
  const availH = H - safeV - 1.6;
  if (layoutMode === 'side') {
    // téléphone couché : fenêtre large dans un cadre sculpté épais (9 morceaux), avec place en haut pour la couronne des trois lunes
    modalLayer.style.setProperty('--modal-w', `${Math.max(30, Math.min(80, W - safeH - 1.6))}rem`);
    modalLayer.style.setProperty('--modal-inner-max', `${Math.max(14, availH - 2 * 5.2 * 0.56 - 3.2)}rem`);
    return;
  }
  const mw = Math.max(20, Math.min(37, W - safeH - 1.6, availH / 1.0));
  modalLayer.style.setProperty('--modal-w', `${mw}rem`);
  // hauteur utile à l'intérieur du cadre (le haut et le bas sculptés prennent 0,374 x la largeur)
  modalLayer.style.setProperty('--modal-inner-max', `${Math.max(mw * 0.6, availH - mw * 0.374 - 0.6)}rem`);
}

/**
 * Cadre de la fenêtre : grand cadre orfèvrerie (chouettes, dragons) partout, SAUF sur téléphone couché où ses
 * ornements prendraient toute la hauteur (boutons de 24 px, textes de 6 px mesurés le 09/12) : là, cadre sculpté
 * épais 9 morceaux du jeu, fenêtre large, contenu à gauche et boutons à droite à hauteur de doigt.
 */
function wrapModal(innerEl, extraPanelCls = '') {
  const side = layoutMode === 'side';
  modalLayer.dataset.extra = extraPanelCls;
  modalLayer.dataset.side = side ? '1' : '0';
  modalLayer.innerHTML = side
    ? `<div class="modal-card side-card ${extraPanelCls}"><div class="f52 side-panel"><img class="side-crest" src="assets/hd/ui/crest_three_moons.webp" alt="" aria-hidden="true" /><img class="board-gem side-gem gem-l-em" src="assets/hd/ui/board_gem_em_l.webp" alt="" aria-hidden="true" /><img class="board-gem side-gem gem-r-em" src="assets/hd/ui/board_gem_em_r.webp" alt="" aria-hidden="true" /><img class="board-gem side-gem gem-l-am" src="assets/hd/ui/board_gem_am_l.webp" alt="" aria-hidden="true" /><img class="board-gem side-gem gem-r-am" src="assets/hd/ui/board_gem_am_r.webp" alt="" aria-hidden="true" /><i data-inner-slot></i></div></div>`
    : `<div class="modal-card">${ornatePanel('<i data-inner-slot></i>', extraPanelCls)}</div>`;
  modalLayer.querySelector('[data-inner-slot]').replaceWith(innerEl);
}

function showModal(htmlContent, extraPanelCls = '') {
  sizeModal();
  const inner = document.createElement('div');
  inner.className = 'modal-inner';
  inner.innerHTML = htmlContent;
  wrapModal(inner, extraPanelCls);
  modalLayer.classList.remove('hidden');
  arrangeModal();
}

/** Téléphone tourné avec une fenêtre ouverte : on change de cadre en gardant la fenêtre telle quelle (boutons actifs). */
function rewrapModalIfNeeded() {
  const inner = modalLayer.querySelector('.modal-inner');
  if (!inner || modalLayer.dataset.side === (layoutMode === 'side' ? '1' : '0')) return;
  wrapModal(inner, modalLayer.dataset.extra || '');
}

/** Petit écran couché : contenu à gauche, boutons à droite ; et jamais de contenu coupé (réduction douce si besoin). */
function arrangeModal() {
  const inner = modalLayer.querySelector('.modal-inner');
  if (!inner) return;
  inner.style.zoom = '';
  // remet le contenu sur une colonne avant de mesurer
  const oldMain = inner.querySelector(':scope > .modal-main');
  if (oldMain) {
    while (oldMain.firstChild) inner.insertBefore(oldMain.firstChild, oldMain);
    oldMain.remove();
    inner.classList.remove('two-col');
  }
  fitLabels(modalLayer);
  const hasScroll = Boolean(inner.querySelector('.scroll-zone'));
  const btns = inner.querySelector(':scope > .modal-btn-col');
  const wideCard = Boolean(inner.closest('.side-card')) && inner.children.length > 1;
  if (!hasScroll && btns && layoutMode === 'side' && (wideCard || inner.scrollHeight > inner.clientHeight + 2)) {
    const main = document.createElement('div');
    main.className = 'modal-main';
    while (inner.firstChild && inner.firstChild !== btns) main.appendChild(inner.firstChild);
    inner.insertBefore(main, btns);
    inner.classList.add('two-col');
    fitLabels(modalLayer);
  }
  if (!hasScroll && inner.scrollHeight > inner.clientHeight + 2) {
    inner.style.zoom = String(Math.max(0.6, (inner.clientHeight - 1) / inner.scrollHeight));
    fitLabels(modalLayer);
  }
}

function closeModal() {
  livesModalContext = null;
  modalLayer.classList.add('hidden');
  modalLayer.innerHTML = '';
}

function openAgeModal() {
  showModal(`
    ${SEAL}
    <h2 class="modal-title">${fit(i18n.t('age_title'), 'gold-relief-text', '2')}</h2>
    <p class="modal-desc">${esc(i18n.t('age_desc'))}</p>
    <div class="modal-btn-col">
      ${modalBtn('violet', 'data-age="under13"', i18n.t('age_u13'))}
      ${modalBtn('violet', 'data-age="13_15"', i18n.t('age_13_15'))}
      ${modalBtn('teal', 'data-age="16_plus"', i18n.t('age_16p'))}
    </div>
  `);
  modalLayer.querySelectorAll('[data-age]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ensureFirstGestureAudio();
      ads.setAgeGroup(btn.dataset.age);
      closeModal();
      if (ads.needsConsentGate()) openRgpdModal();
      else ads.initialize();
    });
  });
}

function openRgpdModal(fromSettings = false) {
  showModal(`
    ${SEAL}
    <h2 class="modal-title">${fit(i18n.t('rgpd_title'), 'gold-relief-text', '2')}</h2>
    <p class="modal-desc">${esc(i18n.t('rgpd_desc'))}</p>
    <div class="modal-btn-col">
      ${modalBtn('teal', 'data-rgpd="personalized"', i18n.t('rgpd_yes'))}
      ${modalBtn('violet', 'data-rgpd="non_personalized"', i18n.t('rgpd_no'))}
      ${fromSettings ? modalBtn('violet', 'data-close-modal="1"', i18n.t('close')) : ''}
    </div>
  `);
  modalLayer.querySelectorAll('[data-rgpd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ads.setAdConsent(btn.dataset.rgpd);
      ads.initialize();
      closeModal();
    });
  });
  modalLayer.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeModal));
}

// ==================== FENÊTRES SECONDAIRES (PARAMÈTRES, MUSIQUES, COLLECTION, AIDE) ====================
function openSettingsModal(fromPause = false) {
  const langButtons = SUPPORTED_LANGUAGES.map((l) => {
    const active = l.code === i18n.getLang();
    return `<button class="f52 ${active ? 'teal' : 'violet'} lang-btn" data-lang="${esc(l.code)}">${fit(l.nativeName, 'lbl', '2')}</button>`;
  }).join('');

  showModal(`
    <h2 class="modal-title">${fit(i18n.t('settings_title'), 'gold-relief-text', '2')}</h2>
    <div class="scroll-zone settings-zone">
      <div class="f52 setting-row">
        <label for="rng-music">${esc(i18n.t('music_vol'))}</label>
        <input id="rng-music" class="range-gold" type="range" min="0" max="100" value="${Math.round((save.data.musicVolume ?? 0.72) * 100)}" />
      </div>
      <div class="f52 setting-row">
        <label for="rng-sfx">${esc(i18n.t('sfx_vol'))}</label>
        <input id="rng-sfx" class="range-gold" type="range" min="0" max="100" value="${Math.round((save.data.sfxVolume ?? 0.85) * 100)}" />
      </div>
      <label class="f52 setting-row-inline">
        <span>${esc(i18n.t('reduced_glow'))}</span>
        <input id="chk-glow" class="chk-orb" type="checkbox" ${save.data.reducedGlow ? 'checked' : ''} />
      </label>
      <div class="f52 setting-row">
        <span>${esc(i18n.t('language_label'))} (${SUPPORTED_LANGUAGES.length})</span>
        <div class="lang-grid">${langButtons}</div>
      </div>
      ${!ads.isGamePix() ? artBtn({ tag: 'a', color: 'violet', slim: true, extraCls: 'modal-btn', attrs: `href="${WEB_LINKS.localPrivacyPolicyUrl}" target="_blank" rel="noopener" style="text-decoration:none"`, label: i18n.t('privacy_policy') }) : ''}
    </div>
    <div class="modal-btn-col">
      ${modalBtn('teal', 'id="btn-settings-close"', i18n.t('close'))}
    </div>
  `);

  document.getElementById('rng-music').addEventListener('input', (e) => {
    audio.setMusicVolume(Number(e.target.value) / 100);
  });
  document.getElementById('rng-sfx').addEventListener('input', (e) => {
    audio.setSfxVolume(Number(e.target.value) / 100);
  });
  document.getElementById('chk-glow').addEventListener('change', (e) => {
    save.data.reducedGlow = Boolean(e.target.checked);
    save.save();
    updateBackdrop();
  });
  modalLayer.querySelectorAll('[data-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      i18n.setLang(b.dataset.lang);
      closeModal();
      renderCurrentScreen();
      openSettingsModal(fromPause);
    });
  });
  document.getElementById('btn-settings-close').addEventListener('click', () => {
    closeModal();
    // ouverts depuis la pause : on revient à la fenêtre Pause (sinon la partie restait figée sans bouton Reprendre)
    if (fromPause && currentScreen === 'play' && engine && engine.status === 'playing') openPauseModal();
  });
}

function openQuickGuideModal() {
  const wasPlaying = currentScreen === 'play' && engine && engine.status === 'playing' && (!engine.paused || pubBonusEnCours);
  if (wasPlaying) engine.setPaused(true);

  const step = (ico, key) => `
      <div class="f52 guide-step">
        <span class="guide-step-ico">${svgIcon(ico)}</span>
        <span>${esc(i18n.t(key))}</span>
      </div>`;
  showModal(`
    <h2 class="modal-title">${fit(i18n.t('tuto_pairs_title'), 'gold-relief-text', '2')}</h2>
    <div class="guide-steps">
      ${step('pairs', 'tuto_pairs_desc')}
      ${step('moon_orb', 'tuto_rune_desc')}
      ${step('lock', 'tuto_chained_desc')}
      ${step('hint', 'tuto_frosted_desc')}
    </div>
    <div class="modal-btn-col">
      ${modalBtn('teal', 'id="btn-guide-ok"', i18n.t('understood'))}
    </div>
  `);
  document.getElementById('btn-guide-ok').addEventListener('click', () => {
    closeModal();
    if (wasPlaying && engine) engine.setPaused(false);
  });
}

async function openPlaylistModal() {
  await audio.loadMusicManifest();
  const rows = MUSIC_PLAYLIST.map((t, idx) => {
    const avail = audio.isTrackAvailable(t.id);
    const playing = audio.currentTrackId === t.id && audio.currentAudio && !audio.currentAudio.paused;
    return `
      <div class="f52 track-row">
        ${fit(`${idx + 1}. ${i18n.t(t.titleKey)}`, 'lbl')}
        <button class="round-btn small" data-play-track="${esc(t.id)}" ${avail ? '' : 'disabled'} aria-label="${esc(i18n.t('play'))}">
          ${playing ? svgIcon('pause') : svgIcon('play')}
        </button>
      </div>
    `;
  }).join('');

  const availableCount = MUSIC_PLAYLIST.filter((t) => audio.isTrackAvailable(t.id)).length;
  showModal(`
    <h2 class="modal-title">${fit(i18n.t('playlist_title'), 'gold-relief-text', '2')}</h2>
    <p class="modal-desc">${esc(availableCount > 0 ? i18n.t('playlist_desc') : i18n.t('playlist_pending'))}</p>
    <div class="scroll-zone playlist-zone">${rows}</div>
    <div class="modal-btn-col">
      ${modalBtn('teal', 'id="btn-playlist-close"', i18n.t('close'))}
    </div>
  `);

  modalLayer.querySelectorAll('[data-play-track]').forEach((b) => {
    b.addEventListener('click', async () => {
      const id = b.dataset.playTrack;
      if (audio.currentTrackId === id && audio.currentAudio && !audio.currentAudio.paused) {
        audio.stopMusic();
      } else {
        await audio.playTrack(id, { loop: true, preview: true });
      }
      openPlaylistModal();
    });
  });
  document.getElementById('btn-playlist-close').addEventListener('click', closeModal);
}

function cardArtUrl(sym, small = true) {
  return `assets/hd/cards/${small ? 's/' : ''}${sym.file.replace(/\.jpg$/, '.webp')}`;
}

function openCollectionModal() {
  const discovered = save.data.discoveredSymbols || {};
  const foundCount = SYMBOLS.filter((s) => (discovered[s.id] || 0) > 0).length;
  const grid = SYMBOLS.map((sym) => {
    const unlocked = (discovered[sym.id] || 0) > 0;
    return `
      <div class="f52 slot coll-item ${unlocked ? '' : 'locked'}" title="${unlocked ? esc(i18n.t(sym.loreKey)) : ''}">
        <img src="${cardArtUrl(sym)}" alt="" loading="lazy" draggable="false" />
        <span class="coll-item-name">${fit(unlocked ? i18n.t(sym.key) : '? ? ?', '', '2')}</span>
      </div>
    `;
  }).join('');

  showModal(`
    <h2 class="modal-title">${fit(i18n.t('collection_title'), 'gold-relief-text', '2')}</h2>
    <p class="modal-desc">${esc(i18n.t('collection_progress', { found: foundCount, total: SYMBOLS.length }))}</p>
    <div class="scroll-zone"><div class="collection-grid">${grid}</div></div>
    <div class="modal-btn-col">
      ${modalBtn('teal', 'id="btn-coll-close"', i18n.t('close'))}
    </div>
  `);
  document.getElementById('btn-coll-close').addEventListener('click', closeModal);
}

function starsRowHtml(n, cls = 'map-star-img') {
  return [1, 2, 3].map((s) => `<img src="assets/hd/ui/star_gold_3d.webp" alt="" class="${cls} ${n >= s ? '' : 'dim'}" />`).join('');
}

function openDailyModal() {
  const today = getTodayStr();
  const done = save.data.dailyDone?.[today];
  showModal(`
    ${SEAL}
    <h2 class="modal-title">${fit(i18n.t('daily_title'), 'gold-relief-text', '2')}</h2>
    <p class="modal-desc">${esc(today)} — ${esc(i18n.t('daily_streak', { n: save.data.dailyStreak || 0 }))}</p>
    ${done ? `<p class="modal-desc accent">${esc(i18n.t('daily_done'))}</p><div class="modal-stars-row">${starsRowHtml(done.stars, 'map-star-img')}</div>` : ''}
    <div class="modal-btn-col">
      ${modalBtn('teal', 'id="btn-daily-start"', i18n.t('play'), svgIcon('play'))}
      ${modalBtn('violet', 'id="btn-daily-close"', i18n.t('close'))}
    </div>
  `);
  document.getElementById('btn-daily-start').addEventListener('click', () => {
    closeModal();
    startDailyChallenge(today);
  });
  document.getElementById('btn-daily-close').addEventListener('click', closeModal);
}

function openLivesModal({ pendingLevelId = null, emptyPrompt = false, wasPlaying = null } = {}) {
  const pausedByUs = wasPlaying !== null
    ? wasPlaying
    : (currentScreen === 'play' && engine && engine.status === 'playing' && (!engine.paused || pubBonusEnCours));
  if (pausedByUs && engine && !engine.paused) engine.setPaused(true);

  const st = save.getLivesState();
  const isEmpty = !st.unlimited && st.lives <= 0;
  const titleText = (isEmpty || emptyPrompt) ? i18n.t('lives_empty_title') : i18n.t('lives_title');
  const timerMsg = st.unlimited
    ? i18n.t('lives_unlimited_left', { time: formatCountdownMs(st.unlimitedMs) })
    : (st.lives < st.maxLives
      ? i18n.t('lives_next_in', { time: formatCountdownMs(st.nextLifeMs) })
      : i18n.t('lives_full'));

  const heartsHtml = st.unlimited
    ? `<span class="lives-inf-badge">${svgIcon('heart')}${svgIcon('infinity')}</span>`
    : Array.from({ length: MAX_LIVES }, (_, idx) => `<span class="lives-heart-slot ${idx < st.lives ? 'filled' : 'empty'}">${svgIcon(idx < st.lives ? 'heart' : 'heart_empty')}</span>`).join('');

  const canBuyOne = !st.unlimited && st.lives < st.maxLives && st.coins >= COST_ONE_LIFE;
  const canBuyPass = st.coins >= COST_PASS_2H;
  const canWatchAd = !st.unlimited && st.lives < st.maxLives && ads.isRewardedAvailable();
  const canLaunchPending = pendingLevelId && save.canPlayLevel(pendingLevelId);

  livesModalContext = { pendingLevelId, emptyPrompt: isEmpty, wasPlaying: pausedByUs };

  showModal(`
    <h2 class="modal-title">${fit(titleText, 'gold-relief-text', '2')}</h2>
    <div class="f52 lives-status-box">
      <div class="lives-hearts-row" id="lives-hearts-row" data-state-key="${st.lives}-${st.unlimited ? 1 : 0}">${heartsHtml}</div>
      <div class="lives-timer-line ${st.unlimited ? 'accent' : ''}" id="lives-modal-timer">${esc(timerMsg)}</div>
      <div class="lives-coins-row">${svgIcon('coin')} <strong>${st.coins}</strong> <span>${esc(i18n.t('lives_coins_label'))}</span></div>
      <p class="lives-rule-note">${esc(i18n.t('lives_rule_hint'))}</p>
    </div>
    <div class="modal-btn-col">
      ${modalBtn(
        st.canClaimDailyGift ? 'teal' : 'violet',
        `id="btn-lives-gift" ${st.canClaimDailyGift ? '' : 'disabled'}`,
        st.canClaimDailyGift ? i18n.t('lives_daily_gift') : i18n.t('lives_daily_claimed'),
        svgIcon('gift')
      )}
      ${canWatchAd ? modalBtn('teal', 'id="btn-lives-ad"', i18n.t('lives_watch_ad'), svgIcon('heart')) : ''}
      ${modalBtn(
        'violet',
        `id="btn-lives-buy1" ${canBuyOne ? '' : 'disabled'}`,
        i18n.t('lives_buy_one', { cost: COST_ONE_LIFE }),
        svgIcon('coin')
      )}
      ${modalBtn(
        'violet',
        `id="btn-lives-buy2h" ${canBuyPass ? '' : 'disabled'}`,
        i18n.t('lives_buy_pass', { cost: COST_PASS_2H }),
        svgIcon('infinity')
      )}
      ${modalBtn(
        canLaunchPending ? 'teal' : 'violet',
        'id="btn-lives-close"',
        canLaunchPending ? i18n.t('play') : i18n.t('close'),
        canLaunchPending ? svgIcon('play') : ''
      )}
    </div>
  `, 'panel-lives');

  const ctx = livesModalContext;
  const giftBtn = document.getElementById('btn-lives-gift');
  if (giftBtn && st.canClaimDailyGift) {
    giftBtn.addEventListener('click', () => {
      if (save.claimDailyGift30m()) {
        audio.playSfx('unlock');
        syncLivesUi();
        openLivesModal({ ...ctx, emptyPrompt: false });
      }
    });
  }
  const adBtn = document.getElementById('btn-lives-ad');
  if (adBtn) {
    adBtn.addEventListener('click', async () => {
      adBtn.disabled = true;
      const res = await ads.showRewarded('extra_life');
      if (res.rewarded) {
        save.grantOneLife();
        audio.playSfx('unlock');
        syncLivesUi();
        openLivesModal({ ...ctx, emptyPrompt: false });
      } else {
        adBtn.disabled = false;
      }
    });
  }
  const buy1Btn = document.getElementById('btn-lives-buy1');
  if (buy1Btn && canBuyOne) {
    buy1Btn.addEventListener('click', () => {
      if (save.buyOneLife()) {
        audio.playSfx('unlock');
        syncLivesUi();
        openLivesModal({ ...ctx, emptyPrompt: false });
      }
    });
  }
  const buy2hBtn = document.getElementById('btn-lives-buy2h');
  if (buy2hBtn && canBuyPass) {
    buy2hBtn.addEventListener('click', () => {
      if (save.buyUnlimitedPass2h()) {
        audio.playSfx('unlock');
        syncLivesUi();
        openLivesModal({ ...ctx, emptyPrompt: false });
      }
    });
  }
  document.getElementById('btn-lives-close').addEventListener('click', () => {
    const resumePlay = ctx.wasPlaying;
    const targetLevel = ctx.pendingLevelId;
    closeModal();
    if (targetLevel && save.canPlayLevel(targetLevel)) {
      startLevel(targetLevel);
    } else if (resumePlay && engine && engine.status === 'playing') {
      engine.setPaused(false);
    }
  });
}

// ==================== ÉCRAN ACCUEIL ====================
function renderHome() {
  currentScreen = 'home';
  updateBackdrop();
  const nextLv = Math.min(TOTAL_LEVELS, save.data.highestUnlocked || 1);
  const soundIco = audio.muted ? svgIcon('sound_off') : svgIcon('sound_on');
  const tile = (id, ico, key) => `
          <button class="f52 violet home-sub-tile" id="${id}">
            ${svgIcon(ico)}
            <span class="lbl">${fit(i18n.t(key), '', '2')}</span>
          </button>`;

  appFrame.innerHTML = `
    <section class="home-screen">
      <header class="home-topbar">
        <div class="home-topbar-group">
          <button id="btn-home-settings" class="round-btn" aria-label="${esc(i18n.t('settings_title'))}">${svgIcon('gear')}</button>
          <button id="btn-home-playlist" class="round-btn" aria-label="${esc(i18n.t('playlist_btn'))}">${svgIcon('music')}</button>
        </div>
        ${walletPillsHtml()}
        <div class="home-topbar-group">
          <button id="btn-home-mute" class="round-btn" aria-label="${esc(i18n.t('music_vol'))}">${soundIco}</button>
        </div>
      </header>

      <div class="home-hero-header">
        <img src="assets/hd/ui/crest_three_moons.webp" alt="" class="home-crest" />
        <h1 class="home-title">
          ${fit(i18n.t('game_title_top'), 'home-title-sub gold-relief-text')}
          ${fit(i18n.t('game_title_bot'), 'home-title-main gold-relief-text')}
        </h1>
        <div class="f52 gemmed home-level-ribbon">${fit(i18n.t('level_badge', { n: nextLv, total: TOTAL_LEVELS }), 'lbl')}</div>
      </div>

      <div class="home-spacer"></div>

      <div class="home-actions-dock">
        ${artBtn({ color: 'teal', extraCls: 'home-btn-play', attrs: 'id="btn-home-play"', label: i18n.t('play') })}

        <div class="home-sub-grid">
          ${tile('btn-home-map', 'map', 'map_btn')}
          ${tile('btn-home-collection', 'collection', 'collection_btn')}
          ${tile('btn-home-daily', 'daily', 'daily_btn')}
        </div>

        ${!ads.isGamePix() ? `<a class="f52 home-other-apps" id="btn-other-apps" href="${WEB_LINKS.studioAppsUrl}" target="_blank" rel="noopener">${svgIcon('apps')}${fit(i18n.t('other_apps_btn'), 'lbl')}</a>` : ''}
      </div>
    </section>
  `;

  document.getElementById('btn-home-settings').addEventListener('click', () => {
    ensureFirstGestureAudio();
    openSettingsModal();
  });
  document.getElementById('btn-home-playlist').addEventListener('click', () => {
    ensureFirstGestureAudio();
    openPlaylistModal();
  });
  document.getElementById('btn-home-mute').addEventListener('click', () => {
    ensureFirstGestureAudio();
    audio.toggleMute();
    renderHome();
  });
  document.getElementById('btn-home-play').addEventListener('click', () => {
    ensureFirstGestureAudio();
    startLevel(nextLv);
  });
  document.getElementById('btn-home-map').addEventListener('click', () => {
    ensureFirstGestureAudio();
    activeChapterTab = Math.min(10, Math.ceil(nextLv / 10));
    renderMap();
  });
  document.getElementById('btn-home-collection').addEventListener('click', () => {
    ensureFirstGestureAudio();
    openCollectionModal();
  });
  document.getElementById('btn-home-daily').addEventListener('click', () => {
    ensureFirstGestureAudio();
    openDailyModal();
  });
  bindWalletButtons(appFrame);
  fitLabels(appFrame);
}

// ==================== ÉCRAN CARTE DES NIVEAUX (CHEMIN CONSTELLATION SUR PARCHEMIN) ====================
const MAP_PATH_OFFSETS = [
  'left', 'center', 'right', 'center', 'left',
  'center', 'right', 'center', 'left', 'right'
];

function renderMap() {
  currentScreen = 'map';
  updateBackdrop();

  const totalStars = save.getTotalStars();
  const maxAvailableLevel = LEVELS_100[LEVELS_100.length - 1]?.id || 1;
  const highest = save.data.highestUnlocked || 1;

  const tabsHtml = CHAPTERS.map((ch) => {
    const active = ch.id === activeChapterTab;
    const reachable = (ch.id - 1) * 10 + 1 <= highest;
    return `<button class="f52 ${active ? 'teal' : 'violet'} chap-tab ${reachable ? '' : 'locked'}" data-chap="${ch.id}"><span class="lbl">${ch.id}</span></button>`;
  }).join('');

  const chInfo = CHAPTERS.find((c) => c.id === activeChapterTab) || CHAPTERS[0];
  const startId = (activeChapterTab - 1) * 10 + 1;
  const nodesHtml = Array.from({ length: 10 }, (_, idx) => {
    const lvId = startId + idx;
    const exists = lvId <= maxAvailableLevel;
    const unlocked = exists && lvId <= highest;
    const isCurrent = unlocked && lvId === highest;
    const stars = save.getStars(lvId);
    const lvObj = LEVELS_100.find((l) => l.id === lvId);
    const modeLbl = lvObj ? (lvObj.mode === 'trios' ? '3×' : '2×') : '2×';
    const starsHtml = unlocked ? starsRowHtml(stars) : `${svgIcon('lock')}`;
    const posCls = `pos-${MAP_PATH_OFFSETS[idx] || 'center'}`;
    return `
      <div class="map-node-slot ${posCls}">
        <button class="map-node ${isCurrent ? 'current' : ''} ${unlocked ? '' : 'locked'}" data-start-level="${lvId}" ${unlocked ? '' : 'disabled'}>
          <div class="map-node-orb">
            <span class="map-node-num">${lvId}</span>
            <span class="map-node-mode">${esc(modeLbl)}</span>
          </div>
          <span class="map-node-stars">${starsHtml}</span>
        </button>
      </div>
    `;
  }).join('');

  appFrame.innerHTML = `
    <section class="map-screen">
      <header class="map-header">
        <button id="btn-map-back" class="round-btn" aria-label="${esc(i18n.t('back'))}">${svgIcon('back')}</button>
        <div class="f52 gemmed map-title-ribbon">${fit(i18n.t('map_btn'), 'lbl')}</div>
        <div class="f52 map-stars-pill"><img src="assets/hd/ui/star_gold_3d.webp" alt="" /><span class="lbl">${totalStars}</span></div>
      </header>
      <div class="map-wallet-bar">${walletPillsHtml()}</div>

      <div class="chapter-tabs">${tabsHtml}</div>
      <h2 class="map-chapter-title">${fit(`${activeChapterTab}. ${i18n.t(chInfo.key)}`, 'gold-relief-text')}</h2>

      <div class="map-nodes-wrap" id="map-nodes-wrap">
        <div class="map-nodes-grid">${nodesHtml}</div>
      </div>
    </section>
  `;

  document.getElementById('btn-map-back').addEventListener('click', () => renderHome());
  appFrame.querySelectorAll('[data-chap]').forEach((b) => {
    b.addEventListener('click', () => {
      activeChapterTab = Number(b.dataset.chap);
      renderMap();
    });
  });
  appFrame.querySelectorAll('[data-start-level]').forEach((b) => {
    b.addEventListener('click', () => {
      const lv = Number(b.dataset.startLevel);
      startLevel(lv);
    });
  });
  bindWalletButtons(appFrame);
  fitMapLayout();
  fitLabels(appFrame);
}

function fitMapLayout() {
  const wrap = document.getElementById('map-nodes-wrap');
  if (!wrap) return;
  const rows = layoutMode === 'side' ? 2 : 5;
  // taille des médaillons selon la place disponible (médaillon + étoiles)
  const perRow = (wrap.clientHeight / remPx) / rows;
  // (téléphone couché : les médaillons sont décalés en zigzag de ±0,8 rem, on garde la place pour ne pas les chevaucher)
  const node = Math.max(3.6, Math.min(8.2, perRow - (layoutMode === 'side' ? 4.2 : 2.4)));
  wrap.style.setProperty('--node', `${node.toFixed(2)}rem`);
}

// ==================== ÉCRAN JEU ====================
function startLevel(levelId) {
  if (!save.canPlayLevel(levelId)) {
    openLivesModal({ pendingLevelId: levelId, emptyPrompt: true });
    return false;
  }
  if (engine) engine.dispose();
  dailyModeDate = null;
  currentLevelId = levelId;
  kbFocusIdx = -1;
  const level = getLevelById(levelId);
  launchEngine(level);
  return true;
}

function startDailyChallenge(dateStr) {
  if (engine) engine.dispose();
  dailyModeDate = dateStr;
  currentLevelId = 0;
  kbFocusIdx = -1;
  const level = buildDailyChallengeLevel(dateStr);
  launchEngine(level);
}

function launchEngine(level) {
  currentScreen = 'play';
  chrono.real = 0;
  lastTimeText = '';
  save.clearStake(); // partie précédente abandonnée : sa vie mise en jeu reste perdue
  engine = new GrimoireGameEngine({
    level,
    randomLayout: !level.isDaily,
    onStateChange: () => syncPlayDom(),
    onEvent: (ev) => handleGameEvent(ev),
    onTick: () => syncClock()
  });
  updateBackdrop();
  // règle d'Anthony du 03/12 : jamais la même musique sur 2 niveaux à la suite (on garde la musique si on recommence le même niveau)
  const musicKey = level.isDaily ? `daily-${level.dateStr}` : `lv-${level.id}`;
  audio.playRandomLevelMusic(musicKey !== lastMusicKey);
  lastMusicKey = musicKey;
  renderPlay(true);
  maybeShowTutorial(level);
}

// Le chrono avance à chaque image avec le temps réel (plafonné à 0,25 s) : il reste exact même si l'écran ralentit.
let lastFrameTs = 0;
ambient.onFrame((dt, ts) => {
  const rawMs = lastFrameTs ? ts - lastFrameTs : 0;
  lastFrameTs = ts;
  if (currentScreen === 'play' && engine && engine.status === 'playing' && engine.hasStarted && !engine.paused) {
    chrono.real += Math.min(rawMs, 1000) / 1000;
    // vrai temps écoulé (jusqu'à 0,25 s) : le chrono reste juste même si le téléphone saccade (avant : 0,1 s max = chrono ralenti)
    engine.tick(Math.min(rawMs, 250) / 1000);
  }
  if (ts - lastLivesTickTs >= 500) {
    lastLivesTickTs = ts;
    syncLivesUi();
  }
  if (SHOW_FPS) updateFpsMeter(ts);
});

function syncClock() {
  if (currentScreen !== 'play' || !engine) return;
  const txt = formatTime(engine.timeLeft);
  if (txt === lastTimeText) return;
  lastTimeText = txt;
  const valTime = document.getElementById('val-time');
  const hudTime = document.getElementById('hud-time');
  if (valTime) valTime.textContent = txt;
  if (hudTime) hudTime.classList.toggle('danger', engine.timeLeft <= 15);
}

let fpsEl = null;
let fpsNext = 0;
function updateFpsMeter(ts) {
  if (ts < fpsNext) return;
  fpsNext = ts + 250;
  if (!fpsEl) {
    fpsEl = document.createElement('div');
    fpsEl.id = 'fps-meter';
    document.body.appendChild(fpsEl);
  }
  const ratio = engine && chrono.real > 1 ? (engine.clockElapsed / chrono.real).toFixed(3) : '—';
  const dpr = window.devicePixelRatio || 1;
  fpsEl.textContent = `FPS ${ambient.currentFps}  min ${ambient.minFps}\nchrono jeu/réel ${ratio}\n${Math.round(window.innerWidth * dpr)}×${Math.round(window.innerHeight * dpr)} px  lum ${ambient.quality}`;
  fpsEl.classList.toggle('low', ambient.currentFps < 50);
}

function maybeShowTutorial(level) {
  let tutKey = null;
  if (level.tutorial === 'pairs' && !save.data.tutorialsSeen.pairs) tutKey = 'pairs';
  else if (level.mode === 'trios' && !save.data.tutorialsSeen.trios) tutKey = 'trios';
  else if ((level.chainedIndices?.length || 0) > 0 && !save.data.tutorialsSeen.chained) tutKey = 'chained';
  else if ((level.frostedIndices?.length || 0) > 0 && !save.data.tutorialsSeen.frosted) tutKey = 'frosted';
  else if ((level.starRuneSymbols?.length || 0) > 0 && level.id > 1 && !save.data.tutorialsSeen.starRune) tutKey = 'starRune';

  if (!tutKey) return;
  showTutorial(tutKey);
}

function showTutorial(tutKey) {
  const mapTitle = {
    pairs: 'tuto_pairs_title',
    trios: 'tuto_trios_title',
    chained: 'tuto_chained_title',
    starRune: 'tuto_rune_title',
    frosted: 'tuto_frosted_title'
  };
  const mapDesc = {
    pairs: 'tuto_pairs_desc',
    trios: 'tuto_trios_desc',
    chained: 'tuto_chained_desc',
    starRune: 'tuto_rune_desc',
    frosted: 'tuto_frosted_desc'
  };

  showModal(`
    ${SEAL}
    <h2 class="modal-title">${fit(i18n.t(mapTitle[tutKey]), 'gold-relief-text', '2')}</h2>
    <p class="modal-desc">${esc(i18n.t(mapDesc[tutKey]))}</p>
    <div class="modal-btn-col">
      ${modalBtn('teal', 'id="btn-tuto-ok"', i18n.t('understood'))}
    </div>
  `);
  document.getElementById('btn-tuto-ok').addEventListener('click', () => {
    save.data.tutorialsSeen[tutKey] = true;
    save.save();
    closeModal();
  });
}

function cardEl(id) {
  return appFrame.querySelector(`[data-card-id="${id}"]`);
}

function pulseClass(el, cls, ms) {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), ms);
}

function handleGameEvent(ev) {
  if (ev.type === 'clock_started') {
    // 1re carte touchée : dès le niveau 5, la vie est mise en jeu (rendue si victoire)
    if (engine && !engine.level.isDaily && save.stakeLifeOnStart(engine.level.id)) syncLivesUi();
    return;
  }
  if (ev.type === 'card_flipped') audio.playSfx('flip');
  else if (ev.type === 'frost_broken') {
    audio.playSfx('frost');
    const el = cardEl(ev.card.id);
    if (el) {
      const r = el.getBoundingClientRect();
      ambient.spawnBurst(r.left + r.width / 2, r.top + r.height / 2, '#bfefff', 12);
    }
  } else if (ev.type === 'blocked_chain') {
    audio.playSfx('mismatch');
    pulseClass(cardEl(ev.card.id), 'shake', 420);
  } else if (ev.type === 'cards_unlocked') audio.playSfx('unlock');
  else if (ev.type === 'match_fail_preview') {
    audio.playSfx('mismatch');
    for (const c of ev.cards) pulseClass(cardEl(c.id), 'shake', 420);
  } else if (ev.type === 'hint_used' || ev.type === 'moon_power_unlock' || ev.type === 'moon_power_vision') audio.playSfx('hint');
  else if (ev.type === 'match_success') {
    audio.playSfx('match');
    save.recordDiscoveredSymbol(ev.symbolId, 1);
    save.save();
    for (const c of ev.cards) {
      const el = cardEl(c.id);
      if (el) {
        const r = el.getBoundingClientRect();
        ambient.spawnBurst(r.left + r.width / 2, r.top + r.height / 2, ev.hasStarRune ? '#d488ff' : '#4bf5de', 18);
        pulseClass(el, 'just-matched', 520);
      }
    }
    if (ev.streak >= 2) pulseClass(document.getElementById('streak-badge'), 'hot', 1500);
  } else if (ev.type === 'victory') {
    audio.playSfx('victory');
    ambient.spawnVictoryCelebration();
    setTimeout(() => openVictoryModal(ev), 380);
  } else if (ev.type === 'defeat') {
    audio.playSfx('defeat');
    const lvId = engine && !engine.level.isDaily ? engine.level.id : 0;
    // vie déjà mise en jeu au 1er coup : elle est perdue (pas de 2e retrait) ; sinon règle normale
    const lifeRes = save.clearStake()
      ? { lost: true, lives: save.getLivesState().lives }
      : save.consumeLifeOnDefeat(lvId);
    viePriseSurDefaite = Boolean(lifeRes.lost);
    syncLivesUi();
    setTimeout(() => openDefeatModal({ ...ev, lifeLost: lifeRes.lost, livesLeft: lifeRes.lives }), 260);
  }
}

/** Libellé seul du compteur « Paires 1/8 » (le nombre est affiché à part, en gros) */
function progressLabel() {
  const key = engine.mode === 'trios' ? 'trios_found' : 'pairs_found';
  const raw = i18n.t(key, { done: '\u0001', total: '\u0001' });
  const lbl = raw.replace(/\u0001\s*[\/／]\s*\u0001/, '').replace(/\u0001/g, '').replace(/[:：\s]+$/, '').trim();
  return lbl || i18n.t(engine.mode === 'trios' ? 'mode_trios' : 'mode_pairs');
}

function renderPlay(deal = false) {
  if (!engine) return;
  const lv = engine.level;
  const ch = CHAPTERS.find((c) => c.id === lv.chapter) || CHAPTERS[0];
  // images des cartes : grande définition sur grand écran, moitié sur téléphone (mémoire)
  const dpr = window.devicePixelRatio || 1;
  const approxCardPx = (Math.min(window.innerWidth, window.innerHeight * 0.62) * 0.67 / Math.min(engine.cols, engine.rows)) * dpr;
  const small = approxCardPx <= 400;
  const dir = `assets/hd/cards/${small ? 's/' : ''}`;
  const cardBackImg = `${dir}card_back_${ch.cardBack || 1}.webp`;
  const modeLabel = lv.mode === 'trios' ? i18n.t('mode_trios') : i18n.t('mode_pairs');
  const titleTag = lv.isDaily
    ? i18n.t('daily_title')
    : `${i18n.t('level_badge', { n: lv.id, total: TOTAL_LEVELS })} · ${lv.mode === 'trios' ? '3×' : '2×'}`;

  let dealIdx = 0;
  const cardsHtml = engine.cards.map((c) => {
    if (c.empty) return `<div class="card-cell empty" data-r="${c.r}" data-c="${c.c}"></div>`;
    const symObj = SYMBOLS.find((s) => s.id === c.symbolId) || SYMBOLS[0];
    const delay = deal ? `animation-delay:${(dealIdx++ * 0.022).toFixed(3)}s` : '';
    return `
      <div role="button" tabindex="0" class="card-cell ${c.starRune ? 'star-rune' : ''} ${deal ? 'deal' : ''}" style="${delay}" data-card-id="${esc(c.id)}" data-grid-idx="${c.gridIdx}" data-r="${c.r}" data-c="${c.c}" aria-label="${esc(modeLabel)}">
        <div class="card-inner">
          <div class="card-face card-back"><img src="${cardBackImg}" alt="" draggable="false" decoding="async" /></div>
          <div class="card-face card-front">
            <i class="card-orn top"></i>
            <div class="card-art-win"><img class="card-art" src="${dir}${symObj.file.replace(/\.jpg$/, '.webp')}" alt="" draggable="false" decoding="async" /></div>
            <i class="card-orn bot"></i>
            <div class="card-rim"></div>
          </div>
        </div>
        <div class="card-frost-veil" style="${c.frosted ? '' : 'display:none'}"></div>
        <img class="card-overlay frost" src="${dir}overlay_frost.webp" alt="" draggable="false" decoding="async" style="${c.frosted ? '' : 'display:none'}" />
        <img class="card-overlay chains" src="${dir}overlay_chains.webp" alt="" draggable="false" decoding="async" style="${c.chained ? '' : 'display:none'}" />
      </div>
    `;
  }).join('');

  const showTray = lv.mode === 'trios' || lv.id >= 21;
  const gems = ['em_l', 'em_r', 'am_l', 'am_r'].map((g) => `<img class="board-gem gem-${g[3]}-${g.slice(0, 2)}" src="assets/hd/ui/board_gem_${g}.webp" alt="" />`).join('');

  appFrame.innerHTML = `
    <section class="play-screen">
      <div class="play-top-cluster">
        <div class="play-brand-row">
          <button id="btn-help" class="round-btn" aria-label="${esc(i18n.t('tuto_pairs_title'))}">${svgIcon('help')}</button>
          <div class="play-brand-mid">
            <img src="assets/hd/ui/crest_three_moons.webp" alt="" class="play-mini-crest" />
            ${fit(i18n.t('game_title'), 'play-mini-brand gold-relief-text')}
          </div>
          <button id="btn-pause" class="round-btn" aria-label="${esc(i18n.t('pause_title'))}">${svgIcon('pause')}</button>
        </div>

        <div class="play-meta-row">
          <div class="f52 gemmed play-level-tag">${fit(titleTag, 'lbl')}</div>
          ${walletPillsHtml()}
        </div>

        <div class="f52 hud-banner">
          <div class="hud-stat" id="hud-time">${svgIcon('clock')}<div class="hud-stat-txt"><span class="hud-stat-val" id="val-time">${formatTime(engine.timeLeft)}</span></div></div>
          <div class="hud-stat" id="hud-tries">${svgIcon('tries')}<div class="hud-stat-txt">${fit(i18n.t('tries_label'), 'hud-stat-lbl')}<span class="hud-stat-val" id="val-tries">${engine.triesLeft}</span></div></div>
          <div class="hud-stat" id="hud-progress">${svgIcon('pairs')}<div class="hud-stat-txt">${fit(progressLabel(), 'hud-stat-lbl')}<span class="hud-stat-val" id="val-progress"></span></div></div>
        </div>

        ${showTray ? `<div class="f52 collection-tray" id="tray-slots"></div>` : ''}
      </div>

      <div class="board-stage" id="board-stage">
        <div class="board-frame-shell" id="board-frame-shell">
          <div class="board-frame">
            <img class="board-lite-crest" src="assets/hd/ui/crest_three_moons.webp" alt="" aria-hidden="true" />
            <div class="board-slice-top" aria-hidden="true"></div>
            <div class="board-slice-mid">
              <div class="board-side-gems" aria-hidden="true">${gems}</div>
              <div class="board-grid" id="board-grid">
                ${cardsHtml}
              </div>
            </div>
            <div class="board-slice-bot" aria-hidden="true"></div>
            <div id="pause-veil" class="board-paused-veil" style="display:none;">
              <h2 class="gold-relief-text">${esc(i18n.t('pause_title'))}</h2>
            </div>
          </div>
        </div>
      </div>

      <div class="play-bottom-cluster">
        <button class="f52 moon-power-bar" id="btn-moon-power">
          <span class="lbl" id="val-moon-lbl" data-fit>${esc(i18n.t('moon_power_label'))}</span>
          <span class="moon-orbs" id="moon-orbs"></span>
        </button>

        <div class="play-actions-row">
          ${artBtn({ color: 'teal', extraCls: 'play-btn-act', attrs: 'id="btn-hint"', label: i18n.t('hint_btn'), icon: svgIcon('hint'), badge: `<span class="count-badge" id="val-hints">${save.data.hints > 0 ? save.data.hints : (ads.isRewardedAvailable() ? '▶' : 0)}</span>` })}
          <div class="f52 streak-badge" id="streak-badge">
            ${fit(i18n.t('streak_label'), 'hud-stat-lbl')}
            <span class="streak-val">${svgIcon('flame')}<strong id="val-streak">0</strong></span>
          </div>
          ${artBtn({ color: 'violet', extraCls: 'play-btn-act', attrs: 'id="btn-shuffle"', label: i18n.t('shuffle_btn'), icon: svgIcon('shuffle'), badge: `<span class="count-badge" id="val-shuffles">${save.data.shuffles > 0 ? save.data.shuffles : (ads.isRewardedAvailable() ? '▶' : 0)}</span>` })}
        </div>
      </div>
    </section>
  `;

  appFrame.querySelectorAll('[data-card-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ensureFirstGestureAudio();
      kbFocusIdx = -1;
      if (engine) engine.clickCard(btn.dataset.cardId);
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        ensureFirstGestureAudio();
        if (engine) engine.clickCard(btn.dataset.cardId);
      }
    });
  });

  document.getElementById('btn-help').addEventListener('click', () => openQuickGuideModal());
  document.getElementById('btn-pause').addEventListener('click', () => openPauseModal());
  document.getElementById('btn-hint').addEventListener('click', () => handleHintClick());
  document.getElementById('btn-shuffle').addEventListener('click', () => handleShuffleClick());
  document.getElementById('btn-moon-power').addEventListener('click', () => {
    if (engine) engine.useMoonPower();
  });
  bindWalletButtons(appFrame);

  bodyClasses();
  lastTimeText = '';
  syncPlayDom();
  fitLabels(appFrame);
  fitBoardLayout();
  requestAnimationFrame(() => { if (currentScreen === 'play') fitBoardLayout(); });
}

/**
 * Taille du plateau : il remplit la place disponible. On essaie les deux sens (tel quel, ou tourné d'un quart)
 * et on garde celui qui donne les plus grandes cartes — le jeu et les niveaux ne changent pas.
 */
function fitBoardLayout() {
  const stage = document.getElementById('board-stage');
  const shell = document.getElementById('board-frame-shell');
  const grid = document.getElementById('board-grid');
  if (!stage || !shell || !grid || !engine) return;
  const stageCs = getComputedStyle(stage);
  const sw = stage.clientWidth - (parseFloat(stageCs.paddingLeft) || 0) - (parseFloat(stageCs.paddingRight) || 0);
  const sh = stage.clientHeight - (parseFloat(stageCs.paddingTop) || 0) - (parseFloat(stageCs.paddingBottom) || 0);
  const CARD_H = 439 / 304;
  const GAP = 0.012;
  const lite = document.body.classList.contains('board-lite');
  const calc = lite
    ? (cols, rows) => {
      // cadre sculpté 9 morceaux (téléphone couché, grand plateau) : bordure fixe autour des cartes
      const b = parseFloat(getComputedStyle(shell.querySelector('.board-frame')).borderTopWidth) || 20;
      const pad = 2 * (b + 6);
      const g = Math.max(3, Math.round(sh * 0.012));
      const cw = Math.min((sw - pad - (cols - 1) * g) / cols, (sh - 4 - pad - (rows - 1) * g) / (rows * CARD_H));
      const wfL = cols * cw + (cols - 1) * g + pad;
      return { wf: wfL, cardPx: cw, gapPx: g };
    }
    : (cols, rows) => {
      const cardW = (0.672 - (cols - 1) * GAP) / cols;                 // en fraction de la largeur du cadre
      const gridH = rows * cardW * CARD_H + (rows - 1) * GAP;
      const ratioH = 0.6261 + Math.max(gridH - 0.252, 0.36);
      const wf = Math.min(sw, ((sh - 4) / ratioH) * 0.985);
      return { wf, cardPx: cardW * wf };
    };
  const a = calc(engine.cols, engine.rows);
  const b = calc(engine.rows, engine.cols);
  boardTransposed = b.cardPx > a.cardPx * 1.04;
  const best = boardTransposed ? b : a;
  const wf = Math.floor(best.wf);
  shell.style.setProperty('--board-w', `${wf}px`);
  shell.style.setProperty('--card-gap', `${best.gapPx || Math.max(2, Math.round(wf * GAP))}px`);
  const visCols = boardTransposed ? engine.rows : engine.cols;
  grid.style.gridTemplateColumns = `repeat(${visCols}, minmax(0, 1fr))`;
  grid.style.setProperty('--rim', `${Math.max(2, best.cardPx * 0.085).toFixed(1)}px`);
  grid.querySelectorAll('.card-cell').forEach((el) => {
    const r = Number(el.dataset.r) + 1;
    const c = Number(el.dataset.c) + 1;
    el.style.gridRow = String(boardTransposed ? c : r);
    el.style.gridColumn = String(boardTransposed ? r : c);
  });
}

function syncPlayDom() {
  if (currentScreen !== 'play' || !engine) return;
  const valTries = document.getElementById('val-tries');
  const hudTries = document.getElementById('hud-tries');
  const valProg = document.getElementById('val-progress');
  const valStreak = document.getElementById('val-streak');
  const valHints = document.getElementById('val-hints');
  const valShuffles = document.getElementById('val-shuffles');
  const pauseVeil = document.getElementById('pause-veil');

  lastTimeText = '';
  syncClock();
  if (valTries) valTries.textContent = String(engine.triesLeft);
  if (hudTries) hudTries.classList.toggle('danger', engine.triesLeft <= 2);
  if (valProg) valProg.textContent = `${engine.matchedGroups}/${engine.totalGroups}`;
  if (valStreak) valStreak.textContent = String(engine.streak);
  const stock = (n) => (n > 0 ? String(n) : (ads.isRewardedAvailable() ? '▶' : '0'));
  if (valHints) valHints.textContent = stock(save.data.hints || 0);
  if (valShuffles) valShuffles.textContent = stock(save.data.shuffles || 0);
  // stock vide sans vraie pub (web) : bouton éteint, on voit tout de suite qu'il n'y a plus rien
  const noAd = !ads.isRewardedAvailable();
  document.getElementById('btn-hint')?.classList.toggle('is-empty', noAd && !(save.data.hints > 0));
  document.getElementById('btn-shuffle')?.classList.toggle('is-empty', noAd && !(save.data.shuffles > 0));
  if (pauseVeil) pauseVeil.style.display = engine.paused ? 'flex' : 'none';

  // Orbes du Pouvoir des Lunes
  const orbs = document.getElementById('moon-orbs');
  const mpBtn = document.getElementById('btn-moon-power');
  const mpLbl = document.getElementById('val-moon-lbl');
  const powerReady = engine.moonPower >= engine.maxMoonPower;
  if (orbs) {
    const key = `${engine.moonPower}/${engine.maxMoonPower}`;
    if (orbs.dataset.key !== key) {
      orbs.dataset.key = key;
      orbs.innerHTML = Array.from({ length: engine.maxMoonPower }, (_, i) => `<span class="moon-orb ${i < engine.moonPower ? 'lit' : ''}"></span>`).join('');
    }
  }
  if (mpBtn) mpBtn.classList.toggle('ready', powerReady);
  if (mpLbl) {
    const txt = powerReady ? i18n.t('moon_power_ready') : i18n.t('moon_power_label');
    if (mpLbl.textContent !== txt) {
      mpLbl.textContent = txt;
      fitLabels(mpBtn);
    }
  }

  // Barre de collection (dernier groupe trouvé)
  const tray = document.getElementById('tray-slots');
  if (tray) {
    const latest = engine.collectedHistory[0];
    const key = latest ? `${latest.symbolId}x${latest.count}x${engine.matchedGroups}` : 'empty';
    if (tray.dataset.key !== key) {
      tray.dataset.key = key;
      if (latest) {
        const sym = SYMBOLS.find((s) => s.id === latest.symbolId) || SYMBOLS[0];
        tray.innerHTML = Array.from({ length: latest.count }, () => `<span class="f52 slot tray-slot"><img src="${cardArtUrl(sym)}" alt="" draggable="false" decoding="async"/></span>`).join('');
      } else {
        const n = engine.groupSize;
        tray.innerHTML = Array.from({ length: n }, () => '<span class="f52 slot tray-slot"></span>').join('');
      }
    }
  }

  // États des cartes
  for (const c of engine.cards) {
    if (c.empty) continue;
    const el = cardEl(c.id);
    if (!el) continue;
    el.classList.toggle('flipped', c.faceUp);
    el.classList.toggle('matched', c.matched);
    el.classList.toggle('peeked', engine.peekedIds.has(c.id));
    el.classList.toggle('kb-focus', c.gridIdx === kbFocusIdx);
    const chainImg = el.querySelector('.card-overlay.chains');
    const frostImg = el.querySelector('.card-overlay.frost');
    const frostVeil = el.querySelector('.card-frost-veil');
    if (chainImg) chainImg.style.display = c.chained ? 'block' : 'none';
    if (frostImg) frostImg.style.display = c.frosted ? 'block' : 'none';
    if (frostVeil) frostVeil.style.display = c.frosted ? 'block' : 'none';
  }
}

function moveKbCursor(dr, dc) {
  if (!engine || engine.status !== 'playing' || engine.paused) return;
  const active = engine.cards.filter((c) => !c.empty);
  if (active.length === 0) return;
  // le plateau peut être affiché tourné d'un quart : les flèches suivent ce que l'on voit
  if (boardTransposed) [dr, dc] = [dc, dr];

  if (kbFocusIdx < 0 || !engine.cards[kbFocusIdx] || engine.cards[kbFocusIdx].empty) {
    kbFocusIdx = active[0].gridIdx;
    syncPlayDom();
    return;
  }
  let r = Math.floor(kbFocusIdx / engine.cols);
  let c = kbFocusIdx % engine.cols;
  for (let step = 0; step < engine.rows * engine.cols; step++) {
    r = (r + dr + engine.rows) % engine.rows;
    c = (c + dc + engine.cols) % engine.cols;
    const idx = r * engine.cols + c;
    if (engine.cards[idx] && !engine.cards[idx].empty) {
      kbFocusIdx = idx;
      break;
    }
  }
  syncPlayDom();
}

let pubBonusEnCours = false;
let viePriseSurDefaite = false;
// On ne relance pas la partie si une fenêtre (pause, aide, vies) est ouverte : sa fermeture le fera.
function reprendre(partie) {
  if (partie.paused && modalLayer.classList.contains('hidden')) partie.setPaused(false);
}

// Stock vide : partie en pause pendant le chargement ; le bonus est gardé en stock s'il ne peut pas servir.
async function bonusParPub(placement, cle, utiliser, rafraichir) {
  if (pubBonusEnCours) return;
  pubBonusEnCours = true;
  const partie = engine;
  partie.setPaused(true);
  try {
    const res = await ads.showRewarded(placement);
    reprendre(partie);
    if (res.rewarded) {
      save.data[cle] = (save.data[cle] || 0) + 1;
      if (engine === partie && partie.status === 'playing' && utiliser()) save.data[cle] -= 1;
      save.save();
      rafraichir();
    }
  } finally {
    reprendre(partie);
    pubBonusEnCours = false;
  }
}

async function handleHintClick() {
  if (!engine || engine.status !== 'playing' || pubBonusEnCours) return;
  if ((save.data.hints || 0) > 0) {
    if (engine.useHint()) {
      save.data.hints -= 1;
      save.save();
      syncPlayDom();
    }
  } else if (!ads.isRewardedAvailable()) {
    pulseClass(document.getElementById('btn-hint'), 'shake', 420); // stock vide et pas de vraie pub : rien de gratuit
  } else {
    await bonusParPub('bonus_hint', 'hints', () => engine.useHint(), () => syncPlayDom());
  }
}

async function handleShuffleClick() {
  if (!engine || engine.status !== 'playing' || pubBonusEnCours) return;
  if ((save.data.shuffles || 0) > 0) {
    if (engine.useShuffle()) {
      save.data.shuffles -= 1;
      save.save();
      renderPlay(true);
    }
  } else if (!ads.isRewardedAvailable()) {
    pulseClass(document.getElementById('btn-shuffle'), 'shake', 420);
  } else {
    await bonusParPub('bonus_shuffle', 'shuffles', () => engine.useShuffle(), () => renderPlay(true));
  }
}

function openPauseModal() {
  if (!engine || engine.status !== 'playing') return;
  engine.setPaused(true);
  showModal(`
    ${SEAL}
    <h2 class="modal-title">${fit(i18n.t('pause_title'), 'gold-relief-text', '2')}</h2>
    ${save.hasStakedLife() ? `<div class="f52 thin defeat-life-note pause-life-note">${svgIcon('heart')} <span>${esc(i18n.t('lives_abandon_note'))}</span></div>` : ''}
    <div class="modal-btn-col">
      ${modalBtn('teal', 'id="btn-pause-resume"', i18n.t('resume'), svgIcon('play'))}
      ${modalBtn('violet', 'id="btn-pause-restart"', i18n.t('restart'), svgIcon('restart'))}
      ${modalBtn('violet', 'id="btn-pause-settings"', i18n.t('settings_title'), svgIcon('gear'))}
      ${modalBtn('violet', 'id="btn-pause-map"', i18n.t('quit_to_map'), svgIcon('map'))}
    </div>
  `);
  document.getElementById('btn-pause-resume').addEventListener('click', () => {
    closeModal();
    if (engine) engine.setPaused(false);
  });
  document.getElementById('btn-pause-restart').addEventListener('click', () => {
    closeModal();
    if (dailyModeDate) startDailyChallenge(dailyModeDate);
    else startLevel(currentLevelId);
  });
  document.getElementById('btn-pause-settings').addEventListener('click', () => openSettingsModal(true));
  document.getElementById('btn-pause-map').addEventListener('click', () => {
    closeModal();
    if (engine) engine.dispose();
    save.clearStake(); // abandon : la vie mise en jeu reste perdue
    renderMap();
  });
}

async function openVictoryModal(ev) {
  const lv = engine.level;
  const runScore = ev.timeLeft * 10 + ev.triesLeft * 50 + ev.stars * 200;
  let reward = { coinsEarned: 0 };
  save.refundStakedLife(); // victoire : la vie mise en jeu est rendue
  if (lv.isDaily) {
    reward = save.recordDailyVictory(lv.dateStr, ev.stars, runScore);
  } else {
    reward = save.recordVictory(lv.id, ev.stars, ev.timeLeft);
  }
  syncLivesUi();
  ads.notifyGamePixProgress(lv.id || 1, runScore);
  if (!([2, 19, 49].includes(storeReview.getState().wins)) /* étoiles ce tour-ci : pas de pub */) await ads.maybeShowInterstitialAfterVictory();

  const maxLoadedId = LEVELS_100[LEVELS_100.length - 1]?.id || 1;
  const hasNext = !lv.isDaily && lv.id < maxLoadedId;
  const starsHtml = [1, 2, 3].map((s) => `<img src="assets/hd/ui/star_gold_3d.webp" alt="" class="modal-star victory-star-pop ${ev.stars >= s ? 'earned' : 'dim'}" style="animation-delay:${(s - 1) * 0.14}s" />`).join('');

  // Carte trophée : dernier symbole restauré du niveau
  const heroSymId = engine.collectedHistory[0]?.symbolId || lv.symbols?.[0] || 'fox';
  const heroSym = SYMBOLS.find((s) => s.id === heroSymId) || SYMBOLS[0];

  showModal(`
    <div class="victory-hero-showcase">
      <div class="victory-aura" aria-hidden="true"></div>
      <div class="victory-trophy-card">
        <i class="card-orn top"></i>
        <div class="card-art-win"><img class="card-art" src="${cardArtUrl(heroSym, false)}" alt="" draggable="false" decoding="async" /></div>
        <i class="card-orn bot"></i>
        <div class="card-rim"></div>
      </div>
      <img src="assets/hd/ui/wax_seal_moon.webp" alt="" class="victory-mini-seal" />
    </div>
    <h2 class="modal-title">${fit(i18n.t('victory_title'), 'gold-relief-text', '2')}</h2>
    <div class="modal-stars-row">${starsHtml}</div>
    <p class="modal-desc">${esc(i18n.t('victory_sub'))}</p>
    <div class="victory-stats-row victory-stats-4">
      <div class="f52 victory-stat-pill">${svgIcon('clock')} <strong>${formatTime(ev.timeLeft)}</strong></div>
      <div class="f52 victory-stat-pill">${svgIcon('tries')} <strong>${ev.triesLeft}</strong></div>
      <div class="f52 victory-stat-pill">${svgIcon('flame')} <strong>×${Math.max(1, ev.bestStreak || 1)}</strong></div>
      <div class="f52 victory-stat-pill coin-gain">${svgIcon('coin')} <strong>+${reward.coinsEarned}</strong></div>
    </div>
    <div class="modal-btn-col">
      ${hasNext ? modalBtn('teal', 'id="btn-vic-next"', i18n.t('next_level')) : ''}
      ${modalBtn(hasNext ? 'violet' : 'teal', 'id="btn-vic-replay"', i18n.t('replay'), svgIcon('restart'))}
      ${modalBtn('violet', 'id="btn-vic-map"', i18n.t('quit_to_map'), svgIcon('map'))}
    </div>
  `, 'panel-victory');
  storeReview.recordVictory().catch(() => {});

  const nextBtn = document.getElementById('btn-vic-next');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      closeModal();
      startLevel(lv.id + 1);
    });
  }
  document.getElementById('btn-vic-replay').addEventListener('click', () => {
    closeModal();
    if (lv.isDaily) startDailyChallenge(lv.dateStr);
    else startLevel(lv.id);
  });
  document.getElementById('btn-vic-map').addEventListener('click', () => {
    closeModal();
    renderMap();
  });
}

function openDefeatModal(ev) {
  const canSecondChance = !engine.secondChanceUsed && ads.isRewardedAvailable();
  const reasonText = ev.reason === 'timeout' ? i18n.t('defeat_timeout') : i18n.t('defeat_tries');
  const st = save.getLivesState();
  const isOut = !dailyModeDate && !save.canPlayLevel(currentLevelId);
  const lifeBadge = ev.lifeLost
    ? `<div class="f52 thin defeat-life-note">${svgIcon(st.lives > 0 ? 'heart' : 'heart_empty')} <span>${esc(i18n.t('lives_lost_note'))} (${st.lives}/${st.maxLives})</span></div>`
    : '';

  showModal(`
    <img src="assets/hd/ui/wax_seal_moon.webp" alt="" class="modal-seal defeat-seal" />
    <h2 class="modal-title">${fit(i18n.t('defeat_title'), 'gold-relief-text', '2')}</h2>
    <p class="modal-desc">${esc(reasonText)}</p>
    ${lifeBadge}
    <div class="modal-btn-col">
      ${isOut
        ? modalBtn('teal', 'id="btn-def-lives"', i18n.t('lives_empty_title'), svgIcon('heart'))
        : modalBtn('teal', 'id="btn-def-restart"', i18n.t('restart'), svgIcon('restart'))}
      ${canSecondChance ? modalBtn('violet', 'id="btn-def-ad"', i18n.t('second_chance_ad')) : ''}
      ${modalBtn('violet', 'id="btn-def-map"', i18n.t('quit_to_map'), svgIcon('map'))}
    </div>
  `, 'panel-defeat');

  const restartBtn = document.getElementById('btn-def-restart');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      closeModal();
      if (dailyModeDate) startDailyChallenge(dailyModeDate);
      else startLevel(currentLevelId);
    });
  }
  const livesBtn = document.getElementById('btn-def-lives');
  if (livesBtn) {
    livesBtn.addEventListener('click', () => {
      openLivesModal({ pendingLevelId: currentLevelId, emptyPrompt: true, wasPlaying: false });
    });
  }
  const adBtn = document.getElementById('btn-def-ad');
  if (adBtn) {
    adBtn.addEventListener('click', async () => {
      adBtn.disabled = true;
      const res = await ads.showRewarded('second_chance');
      if (res.rewarded && engine && engine.grantSecondChance()) {
        if (viePriseSurDefaite) {
          save.data.stakedLevel = engine.level.id;
          save.save();
        }
        closeModal();
      } else {
        adBtn.disabled = false;
      }
    });
  }
  document.getElementById('btn-def-map').addEventListener('click', () => {
    closeModal();
    renderMap();
  });
}

function renderCurrentScreen() {
  if (currentScreen === 'home') renderHome();
  else if (currentScreen === 'map') renderMap();
  else if (currentScreen === 'play') renderPlay();
}

// ==================== INITIALISATION & ÉCOUTEURS CLAVIER PC + TACTILE ====================
window.addEventListener('contextmenu', (e) => e.preventDefault());
let resizeRaf = 0;
function onViewportChange() {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    const before = layoutMode;
    updateBackdrop();
    if (before !== layoutMode && currentScreen === 'play') {
      renderPlay();
    } else {
      if (currentScreen === 'play') fitBoardLayout();
      if (currentScreen === 'map') fitMapLayout();
      fitLabels(appFrame);
    }
    if (!modalLayer.classList.contains('hidden')) {
      sizeModal();
      rewrapModalIfNeeded();
      arrangeModal();
    }
  });
}
window.addEventListener('resize', onViewportChange);
window.addEventListener('orientationchange', () => {
  onViewportChange();
  setTimeout(onViewportChange, 180);
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    fitLabels(appFrame);
    if (currentScreen === 'play') fitBoardLayout();
    if (currentScreen === 'map') fitMapLayout();
    if (!modalLayer.classList.contains('hidden')) fitLabels(modalLayer);
  });
}
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!modalLayer.classList.contains('hidden')) {
      if (ads.needsAgeGate() || ads.needsConsentGate()) return;
      if (engine && engine.status !== 'playing') return; // fenêtres Victoire / Défaite : on choisit un bouton
      if (engine && engine.paused) engine.setPaused(false);
      closeModal();
    } else if (currentScreen === 'play') {
      openPauseModal();
    }
    return;
  }
  if (!modalLayer.classList.contains('hidden')) return;
  if (currentScreen !== 'play' || !engine || engine.status !== 'playing') return;

  const k = e.key.toLowerCase();
  if (k === 'arrowup' || k === 'w' || k === 'z') { e.preventDefault(); moveKbCursor(-1, 0); }
  else if (k === 'arrowdown' || k === 's') { e.preventDefault(); moveKbCursor(1, 0); }
  else if (k === 'arrowleft' || k === 'a' || k === 'q') { e.preventDefault(); moveKbCursor(0, -1); }
  else if (k === 'arrowright' || k === 'd') { e.preventDefault(); moveKbCursor(0, 1); }
  else if ((k === 'enter' || k === ' ') && kbFocusIdx >= 0) {
    const card = engine.cards[kbFocusIdx];
    if (card && !card.empty) {
      e.preventDefault();
      ensureFirstGestureAudio();
      engine.clickCard(card.id);
    }
  } else if (k === 'h') { handleHintClick(); }
  else if (k === 'm') { engine.useMoonPower(); }
  else if (k === 'r') { handleShuffleClick(); }
  else if (k === 'p') { openPauseModal(); }
});

// Accesseurs pour le robot de contrôle
window.__GRIMOIRE_DEBUG__ = {
  getEngine: () => engine,
  getSave: () => save,
  getAudio: () => audio,
  getI18n: () => i18n,
  getAds: () => ads,
  getScreen: () => currentScreen,
  getFps: () => ambient.currentFps,
  getMinFps: () => ambient.minFps,
  getLives: () => save.getLivesState(),
  getChrono: () => ({ game: engine ? engine.clockElapsed : 0, real: chrono.real, ratio: engine && chrono.real > 0 ? engine.clockElapsed / chrono.real : null }),
  getLayout: () => ({ layoutMode, remPx, boardTransposed }),
  startLevel: (id) => startLevel(id),
  renderHome: () => renderHome(),
  renderMap: () => renderMap(),
  setLang: (code) => { i18n.setLang(code); closeModal(); renderCurrentScreen(); },
  open: (name) => ({
    victory: () => openVictoryModal({ stars: 3, timeLeft: 92, triesLeft: 11, bestStreak: 4 }),
    defeat: () => openDefeatModal({ reason: 'timeout' }),
    defeat_tries: () => openDefeatModal({ reason: 'out_of_tries' }),
    lives: () => openLivesModal(),
    lives_empty: () => openLivesModal({ emptyPrompt: true }),
    tuto_pairs: () => showTutorial('pairs'), tuto_trios: () => showTutorial('trios'), tuto_chained: () => showTutorial('chained'),
    tuto_rune: () => showTutorial('starRune'), tuto_frosted: () => showTutorial('frosted'),
    settings: openSettingsModal, guide: openQuickGuideModal, playlist: openPlaylistModal, collection: openCollectionModal, daily: openDailyModal, pause: openPauseModal, age: openAgeModal, rgpd: openRgpdModal }[name] || (() => {}))(),
  closeModal: () => closeModal(),
  fitLabels: () => { fitLabels(appFrame); fitLabels(modalLayer); }
};

i18n.applyDocumentDirection();
ambient.start();
renderHome();
if (!checkStartupGates()) {
  ads.initialize();
}
