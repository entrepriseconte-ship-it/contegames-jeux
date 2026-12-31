/**
 * Point d'entrée principal V3.0 Cinéma Pixar — Le Cirque du Dernier Fil
 * 100 Numéros jouables · 31 Langues · Planches multi-poses Pixar HD · Décors peints 16:9 · Cadres royaux 3D
 */

import { GAME_META } from './core/config.js';
import {
  MAX_LIVES,
  LIFE_COIN_COST,
  UNLIMITED_2H_COST,
  loadSave,
  writeSave,
  actUsesLives,
  syncLives,
  loseLifeForAct,
  awardCoinsForVictory,
  buyLifeWithCoins,
  buyUnlimited2hWithCoins,
  claimDailyGift30m,
  
} from './core/storage.js';
import { SUPPORTED_LANGUAGES, getLangMeta, t } from './core/i18n.js';
import { soundEngine } from './audio/soundEngine.js';
import { ACTS_DEF, CirqueActEngine, PLAY_STATE } from './game/physics.js';
import { CirqueRenderer } from './game/renderer.js';
// Langue du téléphone tant que le joueur n'a pas choisi la sienne, anglais si elle n'est pas traduite.
function detectPhoneLang(codes) {
  const nav = typeof navigator !== 'undefined' ? navigator : null;
  const wanted = nav ? (nav.languages?.length ? nav.languages : [nav.language]) : [];
  const alias = { he: 'iw', nb: 'no', nn: 'no', in: 'id' };
  const baseOf = (c) => { const b = String(c).split('-')[0].toLowerCase(); return alias[b] || b; };
  const pick = (...list) => list.find((c) => codes.includes(c));
  for (const raw of wanted) {
    if (!raw) continue;
    const parts = String(raw).replace(/_/g, '-').split('-');
    const base = baseOf(parts[0]);
    const rest = parts.slice(1).map((p) => p.toUpperCase());
    let found;
    if (base === 'zh') found = rest.some((p) => ['TW', 'HK', 'MO', 'HANT'].includes(p)) ? pick('zh-TW', 'zh-Hant', 'zh-CN', 'zh') : pick('zh-CN', 'zh-Hans', 'zh');
    else if (base === 'es' && rest.length && !rest.includes('ES')) found = pick('es-419');
    found = found || codes.find((c) => baseOf(c) === base);
    if (found) return found;
  }
  return pick('en-US', 'en') || codes[0];
}


function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function boot() {
  const save = loadSave();
  if (!save.settings.langPicked && (!save.settings.lang || save.settings.lang === 'fr')) {
    save.settings.lang = detectPhoneLang(SUPPORTED_LANGUAGES.map((l) => l.code));
  }
  soundEngine.setMuted(save.settings.muted);
  soundEngine.setVolume(save.settings.sfxVolume);

  const canvas = document.getElementById('stage-canvas');
  const bgLayerEl = document.getElementById('stage-bg-layer');
  const [
    accueilBg,
    bgMoon,
    bgVenise,
    bgRoyal,
    rideauGauche,
    rideauDroite,
    starGold,
    almaBar, almaFly, almaTuck, almaCatcher, almaPlatform, almaSalut,
    ninoBar, ninoFly, ninoTuck, ninoCatcher, ninoPlatform, ninoSalut,
  ] = await Promise.all([
    loadImage('assets/bg/accueil_cirque_hd.webp'),
    loadImage('assets/bg/bg_chapiteau_moon_v3.webp'),
    loadImage('assets/bg/bg_venise_nuit_v3.webp'),
    loadImage('assets/bg/bg_gala_royal_v3.webp'),
    loadImage('assets/art/rideau_gauche.webp'),
    loadImage('assets/art/rideau_droite.webp'),
    loadImage('assets/ui/v3_star_gold.webp'),
    loadImage('assets/sprites_v3/alma_bar.webp'),
    loadImage('assets/sprites_v3/alma_fly.webp'),
    loadImage('assets/sprites_v3/alma_tuck.webp'),
    loadImage('assets/sprites_v3/alma_catcher.webp'),
    loadImage('assets/sprites_v3/alma_platform.webp'),
    loadImage('assets/sprites_v3/alma_salut.webp'),
    loadImage('assets/sprites_v3/nino_bar.webp'),
    loadImage('assets/sprites_v3/nino_fly.webp'),
    loadImage('assets/sprites_v3/nino_tuck.webp'),
    loadImage('assets/sprites_v3/nino_catcher.webp'),
    loadImage('assets/sprites_v3/nino_platform.webp'),
    loadImage('assets/sprites_v3/nino_salut.webp'),
  ]);

  const assets = {
    accueilBg,
    bgMoon,
    bgVenise,
    bgRoyal,
    pisteBg: bgMoon,
    rideauGauche,
    rideauDroite,
    starGold,
    poses: {
      alma: {
        bar: almaBar,
        fly: almaFly,
        tuck: almaTuck,
        catcher: almaCatcher,
        platform: almaPlatform,
        salut: almaSalut,
      },
      nino: {
        bar: ninoBar,
        fly: ninoFly,
        tuck: ninoTuck,
        catcher: ninoCatcher,
        platform: ninoPlatform,
        salut: ninoSalut,
      },
    },
  };

  const renderer = new CirqueRenderer(canvas, assets, bgLayerEl, document.getElementById('stage-fx-layer'));
  const engine = new CirqueActEngine(save.settings, save.currentAct || 0);

  // Éléments UI
  const screenHome = document.getElementById('screen-home');
  const screenPlay = document.getElementById('screen-play');
  const touchSurface = document.getElementById('play-touch-surface');

  const modalPosters = document.getElementById('modal-posters');
  const modalSettings = document.getElementById('modal-settings');
  const modalPlaylist = document.getElementById('modal-playlist');
  const modalPause = document.getElementById('modal-pause');
  const modalVictory = document.getElementById('modal-victory');
  const modalDefeat = document.getElementById('modal-defeat');
  const modalLives = document.getElementById('modal-lives');
  const linkOtherApps = document.getElementById('link-other-apps');
  const btnHomeLives = document.getElementById('btn-home-lives');
  const homeLivesCount = document.getElementById('home-lives-count');
  const homeLivesTimer = document.getElementById('home-lives-timer');
  const homeCoinsCount = document.getElementById('home-coins-count');
  const hudLivesPill = document.getElementById('hud-lives-pill');
  const hudLivesText = document.getElementById('hud-lives-text');
  const livesHeartsEls = [...document.querySelectorAll('#lives-hearts-row .life-heart-3d')];
  const livesStatusMsg = document.getElementById('lives-status-msg');
  const btnLivesGift = document.getElementById('btn-lives-gift');
  const btnLivesBuy1 = document.getElementById('btn-lives-buy1');
  const btnLivesBuy2h = document.getElementById('btn-lives-buy2h');
  const postersTabs = document.getElementById('posters-tabs');
  const postersGrid = document.getElementById('posters-grid');
  const selLang = document.getElementById('sel-lang');


  let livesModalOutOfLives = false;
  let pendingRetryActIndex = null;
  let livesStatusTimer = null;

  // Remplir le sélecteur des 31 langues officielles
  selLang.innerHTML = '';
  for (const l of SUPPORTED_LANGUAGES) {
    const opt = document.createElement('option');
    opt.value = l.code;
    opt.textContent = l.name;
    selLang.appendChild(opt);
  }

  const hudActTitle = document.getElementById('hud-act-title');
  const hudScoreValue = document.getElementById('hud-score-value');
  const hudThreadsBox = document.getElementById('hud-threads-box');
  const hudThreadSpools = [...document.querySelectorAll('#hud-threads-icons .thread-spool')];
  const hudActiveWho = document.getElementById('hud-active-who-text');
  const hudGoalText = document.getElementById('hud-goal-text');
  const hudFigureName = document.getElementById('hud-figure-name');
  const hudControlHint = document.getElementById('hud-control-hint');
  const hudFeedbackBanner = document.getElementById('hud-feedback-banner');
  const hudFeedbackText = document.getElementById('hud-feedback-text');
  const hudTrackFill = document.getElementById('hud-track-fill');
  const hudNodes = [...document.querySelectorAll('#hud-nodes .hud-node')];
  const hudComboLabel = document.getElementById('hud-combo-label');
  const hudComboDots = document.getElementById('hud-combo-dots');
  const timingGaugeShell = document.getElementById('timing-gauge-shell');
  const timingGaugeGreen = document.getElementById('timing-gauge-green');
  const timingGaugeCursor = document.getElementById('timing-gauge-cursor');
  const btnSaltoAir = document.getElementById('btn-salto-air');

  const SVG_NS = 'http://www.w3.org/2000/svg';
  function makeGiftSvg() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'btn-icon-gift');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML =
      '<rect x="3" y="10" width="18" height="11" rx="2" fill="#B51D36" stroke="#FFE69A" stroke-width="1.6"/>' +
      '<rect x="2" y="7" width="20" height="4" rx="1.2" fill="#D42844" stroke="#FFE69A" stroke-width="1.5"/>' +
      '<rect x="10.4" y="7" width="3.2" height="14" fill="#FFD873"/>' +
      '<path d="M12 7 C9.2 7 6.8 5.2 7.5 3.6 C8.2 2.1 10.6 3.2 12 7 Z" fill="#FFE69A"/>' +
      '<path d="M12 7 C14.8 7 17.2 5.2 16.5 3.6 C15.8 2.1 13.4 3.2 12 7 Z" fill="#FFE69A"/>';
    return svg;
  }

  function setRichLabel(el, text, heartClass = 'btn-icon-heart') {
    if (!el) return;
    const str = String(text ?? '');
    if (!str.includes('🎁') && !str.includes('❤')) {
      el.textContent = str;
      return;
    }
    el.textContent = '';
    const parts = str.split(/(🎁|❤)/u);
    for (const part of parts) {
      if (!part) continue;
      if (part === '🎁') {
        el.appendChild(makeGiftSvg());
      } else if (part === '❤') {
        const sp = document.createElement('span');
        sp.className = heartClass;
        sp.setAttribute('aria-hidden', 'true');
        sp.textContent = '❤';
        el.appendChild(sp);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    }
  }

  let renderedComboTotal = -1;
  let cachedGaugeWidth = 320;
  const hudCache = {};
  const setTextCached = (key, el, val, richHeartClass = null) => {
    if (hudCache[key] !== val) {
      hudCache[key] = val;
      if (richHeartClass) setRichLabel(el, val, richHeartClass);
      else el.textContent = val;
      fitLabels();
    }
  };
  // Zéro texte coupé (31 langues) : tout libellé plus large que sa place rétrécit jusqu'à tenir.
  const FIT_SELECTOR = [
    '.btn-label', '.hud-pill-text', '.studio-badge-text', '.figure-title', '.figure-kicker', '.hud-act-title',
    '.control-hint', '.combo-steps-label', '.home-act-badge', '.hud-mini-label', '.hud-score-value',
    '.modal-title', '.modal-subtitle', '.stat-line span', '.stat-line strong', '.poster-title', '.poster-type',
    '.poster-goal', '.poster-play-tag', '.setting-name', '.playlist-track-name',
  ].join(',');
  // Libellés qui ont la place de passer sur deux lignes : jamais sous 9,5 px (illisible sur téléphone)
  const WRAP_OK = '.stat-line span, .poster-type, .poster-goal, .setting-name, .modal-subtitle';
  function fitOne(el) {
    el.style.fontSize = '';
    el.style.letterSpacing = '';
    el.classList.remove('fit-wrap');
    let box = el.parentElement;
    if (box && box.classList.contains('figure-cartouche-inner')) box = box.parentElement;
    if (!box || el.offsetParent === null) return;
    const cs = getComputedStyle(box);
    let avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 2;
    // Dans une ligne à deux textes (libellé + valeur), chacun garde sa part
    if (box.classList.contains('stat-line')) {
      avail = (avail - 8) * (el.tagName === 'STRONG' ? 0.42 : 0.58);
    } else if (box.classList.contains('poster-card-top') || box.classList.contains('poster-footer')) {
      avail = (avail - 6) * 0.62;
    }
    if (avail <= 8) return;
    const need = Math.max(el.scrollWidth, el.offsetWidth);
    if (need <= avail) return;
    const base = parseFloat(getComputedStyle(el).fontSize) || 14;
    let size = Math.max(base * 0.5, Math.floor(base * (avail / need) * 20) / 20);
    if (size < 9.5 && el.matches(WRAP_OK)) {
      size = Math.max(9.5, Math.min(base, 10.5));
      el.classList.add('fit-wrap');
    }
    el.style.fontSize = `${size}px`;
    el.style.letterSpacing = size < base * 0.85 ? '0' : '';
    if (!el.classList.contains('fit-wrap')) {
      for (let step = 0; step < 6 && el.scrollWidth > avail && size > 8; step++) {
        size = Math.max(8, Math.floor(size * 0.94 * 20) / 20);
        el.style.fontSize = `${size}px`;
        el.style.letterSpacing = '0';
      }
    }
  }
  const playHudHeaderEl = document.querySelector('.play-hud-header-stack');
  const playHudBottomEl = document.querySelector('.play-hud-bottom');
  function updateHudClearance() {
    if (mode === 'PLAY' && playHudHeaderEl && playHudBottomEl) {
      const topR = playHudHeaderEl.getBoundingClientRect();
      const botR = playHudBottomEl.getBoundingClientRect();
      renderer.hudClearance = {
        top: Math.max(0, Math.round(topR.bottom)),
        bottom: Math.max(0, Math.round(window.innerHeight - botR.top)),
      };
      const gw = timingGaugeCursor.parentElement?.clientWidth || 0;
      if (gw > 40) cachedGaugeWidth = gw;
    }
  }

  let fitQueued = false;
  function fitLabels() {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(() => {
      fitQueued = false;
      const els = document.querySelectorAll(FIT_SELECTOR);
      els.forEach(fitOne);
      els.forEach(fitOne);
      updateHudClearance();
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLabels);

  let activePosterChapter = 0; // 0..9 (chaque chapitre = 10 numéros -> 100 numéros)
  const isTouchPrimary = () =>
    Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || window.innerWidth <= 560;

  let mode = 'HOME';
  let paused = false;
  let victoryShown = false;
  let defeatShown = false;
  let curtainOpenT = 1.0;
  let curtainDirection = 1;
  let pendingStartAct = false;
  let pendingActIndex = save.currentAct || 0;
  let globalTime = 0;

  window.addEventListener('contextmenu', (e) => e.preventDefault());
  const unlockMusicOnce = () => {
    soundEngine.startMusic(false);
    window.removeEventListener('pointerdown', unlockMusicOnce);
    window.removeEventListener('keydown', unlockMusicOnce);
  };
  window.addEventListener('pointerdown', unlockMusicOnce, { passive: true });
  window.addEventListener('keydown', unlockMusicOnce, { passive: true });

  // Chaque fois qu'une fenêtre ou un écran apparaît, on revérifie que tous ses textes tiennent
  // Fenêtre ouverte = scène figée dessous (le flou d'arrière-plan n'est calculé qu'une fois : fluide sur téléphone)
  const appShell = document.getElementById('app');
  let modalOpen = false;
  let redrawOnce = false; // après un changement de taille, on redessine une image même fenêtre ouverte
  const refreshModalOpen = () => {
    modalOpen = Boolean(document.querySelector('.modal-backdrop:not(.hidden)'));
    appShell.classList.toggle('is-frozen', modalOpen);
  };
  const fitObserver = new MutationObserver(() => { refreshModalOpen(); fitLabels(); });
  for (const el of document.querySelectorAll('.modal-backdrop, .screen, #btn-salto-air, #hud-lives-pill')) {
    fitObserver.observe(el, { attributes: true, attributeFilter: ['class'] });
  }

  function getActDisplayTitle(act, L) {
    return act.customTitle ? act.customTitle : t(L, act.titleKey);
  }

  // Passe finale 08/12 : « N° » est une écriture française — chaque langue a son signe de numéro
  const NUM_SIGNS = {
    fr: 'N°', ru: '№', uk: '№', de: 'Nr. ', nl: 'Nr. ', da: 'Nr. ', no: 'Nr. ', ro: 'Nr. ', sv: 'Nr ', pl: 'Nr ',
    es: 'N.º ', 'es-419': 'N.º ', 'pt-BR': 'N.º ', it: 'N. ', en: 'No. ', tr: 'No. ', id: 'No. ',
    ja: '第', 'zh-CN': '第', 'zh-TW': '第', ko: '제',
  };
  function actNumLabel(L, n) {
    const sign = NUM_SIGNS[getLangMeta(L).code];
    return sign ? `${sign}${n}` : `#${n}`;
  }

  function closeAllModals() {
    for (const m of [modalPosters, modalSettings, modalPlaylist, modalPause, modalVictory, modalDefeat, modalLives]) {
      m.classList.add('hidden');
    }
  }

  function formatCountdownMs(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return h > 0 ? `${h}h${mm}:${ss}` : `${mm}:${ss}`;
  }

  function showLivesStatus(msg) {
    if (!livesStatusMsg) return;
    livesStatusMsg.textContent = msg;
    livesStatusMsg.classList.remove('hidden');
    if (livesStatusTimer) clearTimeout(livesStatusTimer);
    livesStatusTimer = setTimeout(() => {
      livesStatusMsg.classList.add('hidden');
    }, 2600);
  }

  function refreshLivesUI(now = Date.now()) {
    const L = save.settings.lang;
    const info = syncLives(save, now);
    const countTxt = info.isUnlimited ? '∞' : `${info.lives}/${info.maxLives}`;
    const timerTxt = info.isUnlimited
      ? formatCountdownMs(info.unlimitedRemainingMs)
      : formatCountdownMs(info.msToNextLife);
    const showTimer = info.isUnlimited || !info.isFull;

    if (homeLivesCount) homeLivesCount.textContent = countTxt;
    if (homeLivesTimer) {
      homeLivesTimer.textContent = timerTxt;
      homeLivesTimer.classList.toggle('hidden', !showTimer);
    }
    if (homeCoinsCount) homeCoinsCount.textContent = String(info.coins);
    if (btnHomeLives) {
      btnHomeLives.classList.toggle('unlimited-active', info.isUnlimited);
      btnHomeLives.classList.toggle('low-lives', !info.isUnlimited && info.lives <= 1);
    }

    if (hudLivesPill && hudLivesText) {
      const showHudLives = mode === 'PLAY' && (actUsesLives(engine.actIndex) || info.isUnlimited);
      const wasHidden = hudLivesPill.classList.contains('hidden');
      hudLivesPill.classList.toggle('hidden', !showHudLives);
      hudLivesPill.classList.toggle('unlimited-active', info.isUnlimited);
      hudLivesPill.classList.toggle('low-lives', !info.isUnlimited && info.lives <= 1);
      if (showHudLives) {
        const hudStr = showTimer
          ? `❤ ${countTxt} (${timerTxt}) · ${info.coins}`
          : `❤ ${countTxt} · ${info.coins}`;
        setTextCached('hudLives', hudLivesText, hudStr, 'hud-heart-ruby');
      }
      if (wasHidden !== !showHudLives) fitLabels();
    }

    if (modalLives && !modalLives.classList.contains('hidden')) {
      const titleEl = document.getElementById('lives-title');
      const subEl = document.getElementById('lives-sub');
      const timerLbl = document.getElementById('lives-timer-label');
      const timerVal = document.getElementById('lives-timer-value');
      const coinsVal = document.getElementById('lives-coins-value');

      if (titleEl) titleEl.textContent = livesModalOutOfLives && !info.isUnlimited && info.lives <= 0
        ? t(L, 'livesTitle')
        : t(L, 'livesTitleManage');
      if (subEl) subEl.textContent = livesModalOutOfLives && !info.isUnlimited && info.lives <= 0
        ? t(L, 'livesSub')
        : t(L, 'livesSubManage');

      livesHeartsEls.forEach((el, idx) => {
        el.classList.toggle('unlimited', info.isUnlimited);
        el.classList.toggle('alive', info.isUnlimited || idx < info.lives);
        el.classList.toggle('empty', !info.isUnlimited && idx >= info.lives);
      });

      if (info.isUnlimited) {
        if (timerLbl) timerLbl.textContent = t(L, 'livesUnlimitedActive');
        if (timerVal) timerVal.textContent = formatCountdownMs(info.unlimitedRemainingMs);
      } else if (info.isFull) {
        if (timerLbl) timerLbl.textContent = t(L, 'livesFull');
        if (timerVal) timerVal.textContent = `${info.lives}/${info.maxLives}`;
      } else {
        if (timerLbl) timerLbl.textContent = t(L, 'livesNextIn');
        if (timerVal) timerVal.textContent = formatCountdownMs(info.msToNextLife);
      }
      if (coinsVal) coinsVal.textContent = String(info.coins);

      const giftTxt = document.getElementById('txt-lives-gift');
      if (giftTxt) setRichLabel(giftTxt, info.canClaimDailyGift ? t(L, 'livesGiftBtn') : t(L, 'livesGiftDone'));
      if (btnLivesGift) btnLivesGift.classList.toggle('is-disabled', !info.canClaimDailyGift);
      if (btnLivesBuy1) btnLivesBuy1.classList.toggle('is-disabled', info.isUnlimited || info.isFull || info.coins < LIFE_COIN_COST);
      if (btnLivesBuy2h) btnLivesBuy2h.classList.toggle('is-disabled', info.coins < UNLIMITED_2H_COST);
      fitLabels();
    }
    return info;
  }

  function openLivesModal(outOfLives = false, retryActIdx = null) {
    livesModalOutOfLives = Boolean(outOfLives);
    pendingRetryActIndex = retryActIdx;
    if (livesStatusMsg) livesStatusMsg.classList.add('hidden');
    closeAllModals();
    modalLives.classList.remove('hidden');
    refreshLivesUI();
  }

  function hasLifeForAct(actIdx) {
    if (!actUsesLives(actIdx)) return true;
    const info = syncLives(save);
    return info.isUnlimited || info.lives > 0;
  }

  function renderPostersGrid() {
    const L = save.settings.lang;
    postersTabs.innerHTML = '';
    for (let ch = 0; ch < 10; ch++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `poster-tab-btn${ch === activePosterChapter ? ' active' : ''}`;
      btn.textContent = `${ch * 10 + 1}–${(ch + 1) * 10}`;
      btn.addEventListener('click', () => {
        activePosterChapter = ch;
        renderPostersGrid();
      });
      postersTabs.appendChild(btn);
    }

    postersGrid.innerHTML = '';
    const start = activePosterChapter * 10;
    const slice = ACTS_DEF.slice(start, start + 10);
    for (const act of slice) {
      const actSave = save.acts[act.id] || { bestScore: 0, bestStars: 0 };
      const card = document.createElement('div');
      card.className = 'plaque-3d poster-card poster-card-interactive';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.dataset.actId = String(act.id);

      const nb = Math.max(0, Math.min(3, Math.floor(actSave.bestStars) || 0));
      const starsTxt = '★'.repeat(nb) + '☆'.repeat(3 - nb);
      card.innerHTML = `
        <div class="poster-card-top">
          <span class="poster-type">${t(L, act.typeKey)} · ${actNumLabel(L, act.number)}</span>
          <span class="poster-stars">${starsTxt}</span>
        </div>
        <h3 class="poster-title">${getActDisplayTitle(act, L)}</h3>
        <div class="poster-goal">${t(L, act.goalKey)}</div>
        <div class="poster-footer">
          <span>${t(L, 'bestShort')}&nbsp;: ${actSave.bestScore}</span>
          <span class="poster-play-tag">${t(L, 'playActBtn')}</span>
        </div>
      `;
      const launch = () => triggerEnterRing(act.id);
      card.addEventListener('click', launch);
      card.addEventListener('keydown', (e) => {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          launch();
        }
      });
      postersGrid.appendChild(card);
    }
  }

  function applyTranslations() {
    const L = save.settings.lang;
    const meta = getLangMeta(L);
    document.documentElement.lang = L;
    document.documentElement.dir = meta.rtl ? 'rtl' : 'ltr';

    document.getElementById('home-act-badge').textContent = t(L, 'actBadge');
    document.getElementById('home-title').innerHTML = t(L, 'gameTitleHtml');
    document.getElementById('txt-enter-ring').textContent = t(L, 'enterRing');
    document.getElementById('txt-tour-posters').textContent = t(L, 'tourPosters');
    document.getElementById('txt-other-apps').textContent = t(L, 'otherApps');
    const langGlyph = document.querySelector('#btn-home-lang .glyph-lang');
    if (langGlyph) langGlyph.textContent = meta.label;

    document.getElementById('hud-score-label').textContent = t(L, 'scoreLabel');
    document.getElementById('hud-threads-label').textContent = t(L, 'threadsLabel');
    document.getElementById('hud-next-figure-label').textContent = t(L, 'nextFigure');
    document.getElementById('txt-salto-btn').textContent = `★ ${t(L, 'saltoBtn')} ★`;

    document.getElementById('posters-title').textContent = t(L, 'postersTitle');
    document.getElementById('posters-subtitle').textContent = t(L, 'postersSubtitle');
    document.getElementById('txt-posters-close').textContent = t(L, 'close');
    renderPostersGrid();

    document.getElementById('settings-title').textContent = t(L, 'settingsTitle');
    document.getElementById('lbl-comfort').textContent = t(L, 'comfortMode');
    document.getElementById('desc-comfort').textContent = t(L, 'comfortDesc');
    document.getElementById('lbl-reduced').textContent = t(L, 'reducedMotion');
    document.getElementById('desc-reduced').textContent = t(L, 'reducedDesc');
    document.getElementById('lbl-mute').textContent = t(L, 'muteMode');
    document.getElementById('desc-mute').textContent = t(L, 'muteDesc');
    document.getElementById('lbl-lang').textContent = t(L, 'languageLabel');
    document.getElementById('txt-settings-close').textContent = t(L, 'close');
    selLang.value = meta.code;

    document.getElementById('playlist-title').textContent = t(L, 'playlistTitle');
    document.getElementById('playlist-track-name').textContent = t(L, 'track1Name');
    document.getElementById('playlist-track-state').textContent = save.settings.muted
      ? t(L, 'trackStateMuted')
      : t(L, 'trackStateReady');
    document.getElementById('playlist-note').textContent = t(L, 'playlistNote');
    document.getElementById('txt-playlist-close').textContent = t(L, 'close');

    document.getElementById('pause-title').textContent = t(L, 'pauseTitle');
    document.getElementById('txt-pause-resume').textContent = t(L, 'resume');
    document.getElementById('txt-pause-restart').textContent = t(L, 'restartAct');
    document.getElementById('txt-pause-settings').textContent = t(L, 'settings');
    document.getElementById('txt-pause-home').textContent = t(L, 'backHome');

    document.getElementById('victory-title').textContent = t(L, 'victoryTitle');
    document.getElementById('lbl-stat-score').textContent = t(L, 'statScore');
    document.getElementById('lbl-stat-time').textContent = t(L, 'statTime');
    document.getElementById('lbl-stat-catches').textContent = t(L, 'statCatches');
    document.getElementById('lbl-stat-falls').textContent = t(L, 'statFalls');
    document.getElementById('lbl-stat-goal').textContent = t(L, 'statGoal');
    document.getElementById('lbl-stat-coins').textContent = t(L, 'statCoins');
    document.getElementById('txt-victory-next').textContent = t(L, 'nextAct');
    document.getElementById('txt-victory-replay').textContent = t(L, 'replay');
    document.getElementById('txt-victory-home').textContent = t(L, 'backHome');

    document.getElementById('defeat-title').textContent = t(L, 'defeatTitle');
    document.getElementById('defeat-sub').textContent = t(L, 'defeatSub');
    document.getElementById('lbl-def-score').textContent = t(L, 'statScore');
    document.getElementById('lbl-def-catches').textContent = t(L, 'statCatches');
    document.getElementById('lbl-def-falls').textContent = t(L, 'statFalls');
    document.getElementById('lbl-def-lives').textContent = t(L, 'statLives');
    document.getElementById('lbl-def-coins').textContent = t(L, 'statCoins');
    document.getElementById('txt-defeat-replay').textContent = t(L, 'replay');
    document.getElementById('txt-defeat-home').textContent = t(L, 'backHome');

    document.getElementById('lives-coins-label').textContent = t(L, 'livesCoinsLabel');
    setRichLabel(document.getElementById('txt-lives-buy1'), t(L, 'livesBuy1Btn'));
    document.getElementById('txt-lives-buy2h').textContent = t(L, 'livesBuy2hBtn');
    document.getElementById('txt-lives-close').textContent = t(L, 'close');

    document.getElementById('chk-comfort').checked = save.settings.comfortMode;
    document.getElementById('chk-reduced').checked = save.settings.reducedMotion;
    document.getElementById('chk-mute').checked = save.settings.muted;
    if (linkOtherApps) {
    }
    refreshLivesUI();
    fitLabels();
  }

  function startActImmediately(actIdx = engine.actIndex, { bypassLivesCheck = false } = {}) {
    if (!bypassLivesCheck && !hasLifeForAct(actIdx)) {
      openLivesModal(true, actIdx);
      return false;
    }
    closeAllModals();
    paused = false;
    victoryShown = false;
    defeatShown = false;
    pendingStartAct = false;
    mode = 'PLAY';
    save.currentAct = actIdx;
    engine.reset(actIdx);
    soundEngine.startMusic(true);
    if (save.acts[engine.actIndex]) {
      save.acts[engine.actIndex].playedCount += 1;
    }
    writeSave(save);
    screenHome.classList.add('hidden');
    screenPlay.classList.remove('hidden');
    cachedGaugeWidth = timingGaugeCursor.parentElement?.clientWidth || cachedGaugeWidth;
    refreshLivesUI();
    syncHud();
    fitLabels();
    return true;
  }

  function triggerEnterRing(actIdx = save.currentAct || 0) {
    if (pendingStartAct) return;
    if (!hasLifeForAct(actIdx)) {
      openLivesModal(true, actIdx);
      return;
    }
    pendingActIndex = actIdx;
    closeAllModals();
    if (save.settings.reducedMotion) {
      startActImmediately(pendingActIndex);
      return;
    }
    pendingStartAct = true;
    curtainDirection = -1;
    soundEngine.playWhoosh(0.75);
    setTimeout(() => {
      if (pendingStartAct && mode === 'HOME') {
        startActImmediately(pendingActIndex);
      }
    }, 520);
  }

  function returnHome() {
    closeAllModals();
    paused = false;
    victoryShown = false;
    defeatShown = false;
    pendingStartAct = false;
    mode = 'HOME';
    curtainOpenT = 1.0;
    curtainDirection = 1;
    screenPlay.classList.add('hidden');
    screenHome.classList.remove('hidden');
    applyTranslations();
  }

  function syncHud() {
    const L = save.settings.lang;
    const act = engine.getActDef();
    setTextCached('title', hudActTitle, `${actNumLabel(L, act.number)} · ${getActDisplayTitle(act, L)}`);
    setTextCached('score', hudScoreValue, String(engine.score));

    // 3 Fils d'Or (bobines sculptées 3D)
    if (hudCache.threads !== engine.goldenThreads) {
      hudCache.threads = engine.goldenThreads;
      hudThreadSpools.forEach((el, idx) => {
        const alive = idx < engine.goldenThreads;
        el.classList.toggle('alive', alive);
        el.classList.toggle('broken', !alive);
      });
    }
    const snapOn = engine.threadBreakTimer > 0;
    if (hudCache.snapOn !== snapOn) {
      hudCache.snapOn = snapOn;
      hudThreadsBox.classList.toggle('snap-flash', snapOn);
    }

    const whoKey = engine.activeFlyerId === 'alma' ? 'activeWhoAlma' : 'activeWhoNino';
    setTextCached('who', hudActiveWho, t(L, whoKey));
    setTextCached('goal', hudGoalText, t(L, act.goalKey));
    setTextCached('fig', hudFigureName, t(L, engine.getActiveFigureKey()));
    setTextCached('hint', hudControlHint, t(L, engine.getActivePromptKey(isTouchPrimary())));

    // Bouton tactile SALTO en plein vol !
    const showSalto = engine.state === PLAY_STATE.FLYING && engine.flightOutcome === 'CATCH' && engine.saltoWindowActive && !engine.saltoPerformed;
    if (hudCache.showSalto !== showSalto) {
      hudCache.showSalto = showSalto;
      btnSaltoAir.classList.toggle('hidden', !showSalto);
    }

    const stepIdx = engine.stepIndex;
    const isSalut = engine.state === PLAY_STATE.SALUT_FINALE;
    if (hudCache.stepIdx !== stepIdx || hudCache.isSalut !== isSalut) {
      hudCache.stepIdx = stepIdx;
      hudCache.isSalut = isSalut;
      const total = engine.getTotalSteps();
      const frac = isSalut ? 1 : stepIdx / total;
      hudTrackFill.style.width = `${Math.round(frac * 90)}%`;
      hudNodes.forEach((n, idx) => {
        n.classList.toggle('done', idx < stepIdx || isSalut);
        n.classList.toggle('active', idx === stepIdx && !isSalut);
      });
    }

    const g = engine.getTimingGaugeInfo();
    const gMinStr = `${(g.greenMin * 100).toFixed(1)}%`;
    const gWidStr = `${(g.greenWidth * 100).toFixed(1)}%`;
    if (hudCache.gMin !== gMinStr) {
      hudCache.gMin = gMinStr;
      timingGaugeGreen.style.left = gMinStr;
    }
    if (hudCache.gWid !== gWidStr) {
      hudCache.gWid = gWidStr;
      timingGaugeGreen.style.width = gWidStr;
    }
    const cursorPx = g.pos * cachedGaugeWidth;
    timingGaugeCursor.style.transform = `translate3d(${(cursorPx - 4.5).toFixed(1)}px, -50%, 0)`;

    const shellState = `${!g.active && !g.flashType ? 'I' : ''}_${g.flashType || ''}`;
    if (hudCache.shellState !== shellState) {
      hudCache.shellState = shellState;
      timingGaugeShell.classList.toggle('inactive', !g.active && !g.flashType);
      timingGaugeShell.classList.toggle('flash-perfect', g.flashType === 'perfect');
      timingGaugeShell.classList.toggle('flash-good', g.flashType === 'good');
      timingGaugeShell.classList.toggle('flash-miss', g.flashType === 'miss');
    }

    if (renderedComboTotal !== g.comboTotal) {
      renderedComboTotal = g.comboTotal;
      hudComboDots.innerHTML = '';
      for (let i = 0; i < g.comboTotal; i++) {
        const dot = document.createElement('span');
        dot.className = 'combo-dot';
        hudComboDots.appendChild(dot);
      }
      hudCache.comboSig = '';
    }

    const currentShown = Math.min(g.comboDone + 1, g.comboTotal);
    const completedAll = g.comboDone >= g.comboTotal;
    setTextCached(
      'comboLbl',
      hudComboLabel,
      completedAll
        ? `${t(L, 'comboFigureLabel')} ${g.comboTotal}/${g.comboTotal}`
        : `${t(L, 'comboFigureLabel')} ${currentShown}/${g.comboTotal}`
    );

    const comboSig = `${g.comboDone}_${g.active}`;
    if (hudCache.comboSig !== comboSig) {
      hudCache.comboSig = comboSig;
      const dotEls = hudComboDots.children;
      for (let i = 0; i < dotEls.length; i++) {
        dotEls[i].classList.toggle('done', i < g.comboDone);
        dotEls[i].classList.toggle('current', i === g.comboDone && g.active);
      }
    }

    let fbText = '';
    if (engine.feedback.timer > 0 && engine.feedback.textKey) {
      fbText = t(L, engine.feedback.textKey);
    } else if (engine.state === PLAY_STATE.ROLE_SWAP) {
      const nextName = engine.activeFlyerId === 'alma' ? 'Alma' : 'Nino';
      fbText = `${t(L, 'roleSwitchBanner')} ${nextName}`;
    }
    if (hudCache.fbText !== fbText) {
      hudCache.fbText = fbText;
      if (fbText) {
        hudFeedbackBanner.classList.remove('hidden');
        hudFeedbackText.textContent = fbText;
        fitLabels();
      } else {
        hudFeedbackBanner.classList.add('hidden');
      }
    }
  }

  function showVictoryModal() {
    victoryShown = true;
    const L = save.settings.lang;
    const act = engine.getActDef();
    const actSave = save.acts[act.id];
    const elapsed = Math.round(engine.actElapsed);
    const stars = engine.computeEarnedStars();
    const goalOk = act.goalCheck(engine);

    // Économie serrée : 20–30 pièces sur 1re victoire, 5 pièces sur replay
    const coinRes = awardCoinsForVictory(save, act.id, stars);

    if (actSave) {
      actSave.completedCount += 1;
      actSave.lastFalls = engine.fallsCount;
      if (engine.score > actSave.bestScore) actSave.bestScore = engine.score;
      if (stars > actSave.bestStars) actSave.bestStars = stars;
      if (actSave.bestTimeSec === null || elapsed < actSave.bestTimeSec) actSave.bestTimeSec = elapsed;
    }
    writeSave(save);

    document.getElementById('victory-sub').textContent = `${actNumLabel(L, act.number)} «\u00A0${getActDisplayTitle(act, L)}\u00A0»`;
    const starEls = document.querySelectorAll('#victory-stars .star-medal-3d');
    starEls.forEach((el, idx) => el.classList.toggle('earned', idx < stars));

    document.getElementById('val-stat-score').textContent = String(engine.score);
    document.getElementById('val-stat-time').textContent = `${elapsed} s`;
    document.getElementById('val-stat-catches').textContent = `${engine.catchesCount} · ${engine.saltosCount} ${t(L, 'saltoUnit')}`;
    document.getElementById('val-stat-falls').textContent = `${engine.fallsCount} / ${engine.maxThreads}`;
    document.getElementById('val-stat-goal').textContent = goalOk ? t(L, 'goalDone') : t(L, 'goalMissed');
    document.getElementById('val-stat-coins').textContent = `+${coinRes.earned} (${coinRes.totalCoins})`;

    const btnNext = document.getElementById('btn-victory-next');
    btnNext.classList.toggle('hidden', engine.actIndex >= ACTS_DEF.length - 1);

    applyTranslations();
    modalVictory.classList.remove('hidden');
  }

  function showDefeatModal() {
    defeatShown = true;
    const L = save.settings.lang;
    const lifeRes = loseLifeForAct(save, engine.actIndex);
    document.getElementById('val-def-score').textContent = String(engine.score);
    document.getElementById('val-def-catches').textContent = `${engine.catchesCount} · ${engine.saltosCount} ${t(L, 'saltoUnit')}`;
    document.getElementById('val-def-falls').textContent = `${engine.maxThreads} / ${engine.maxThreads}`;
    document.getElementById('val-def-coins').textContent = `0 (${save.coins})`;
    document.getElementById('val-def-lives').textContent = !actUsesLives(engine.actIndex)
      ? t(L, 'livesFreeAct')
      : (lifeRes.isUnlimited ? '❤ ∞' : `❤ ${lifeRes.lives}/${MAX_LIVES}`);
    applyTranslations();

    // À 0/5 vie dès le N°5 -> ouverture directe de la fenêtre 3D sculptée « Plus de vies ! »
    if (lifeRes.outOfLives) {
      openLivesModal(true, engine.actIndex);
      return;
    }
    modalDefeat.classList.remove('hidden');
  }

  // Événements Accueil & Modales
  if (btnHomeLives) {
    btnHomeLives.addEventListener('click', () => openLivesModal(false, null));
  }
  if (btnLivesGift) {
    btnLivesGift.addEventListener('click', () => {
      const res = claimDailyGift30m(save);
      if (res.ok) {
        showLivesStatus(t(save.settings.lang, 'livesGiftGranted'));
        refreshLivesUI();
      } else {
        showLivesStatus(t(save.settings.lang, 'livesGiftDone'));
      }
    });
  }
  if (btnLivesBuy1) {
    btnLivesBuy1.addEventListener('click', () => {
      const res = buyLifeWithCoins(save);
      if (res.ok) {
        showLivesStatus(t(save.settings.lang, 'livesRefilled'));
        refreshLivesUI();
      } else if (res.reason === 'insufficient_coins') {
        showLivesStatus(t(save.settings.lang, 'livesNotEnoughCoins'));
      }
    });
  }
  if (btnLivesBuy2h) {
    btnLivesBuy2h.addEventListener('click', () => {
      const res = buyUnlimited2hWithCoins(save);
      if (res.ok) {
        showLivesStatus(t(save.settings.lang, 'lives2hGranted'));
        refreshLivesUI();
      } else {
        showLivesStatus(t(save.settings.lang, 'livesNotEnoughCoins'));
      }
    });
  }
  document.getElementById('btn-lives-close').addEventListener('click', () => {
    const info = syncLives(save);
    const retryIdx = pendingRetryActIndex;
    pendingRetryActIndex = null;
    modalLives.classList.add('hidden');
    if (retryIdx !== null && (info.isUnlimited || info.lives > 0 || !actUsesLives(retryIdx))) {
      startActImmediately(retryIdx);
    } else if (mode === 'PLAY' && (defeatShown || victoryShown)) {
      // Passe finale 08/12 : sans vie, après une défaite OU après « Numéro suivant » (n°4 gagné puis n°5 sans vie),
      // on revient au programme — avant, l'écran restait figé sur la piste, sans aucun bouton.
      returnHome();
    }
  });
  document.getElementById('btn-enter-ring').addEventListener('click', () => triggerEnterRing(save.currentAct || 0));
  document.getElementById('btn-tour-posters').addEventListener('click', () => {
    activePosterChapter = Math.floor((save.currentAct || 0) / 10);
    applyTranslations();
    modalPosters.classList.remove('hidden');
  });
  document.getElementById('btn-posters-close').addEventListener('click', () => modalPosters.classList.add('hidden'));

  document.getElementById('btn-home-settings').addEventListener('click', () => {
    applyTranslations();
    modalSettings.classList.remove('hidden');
  });
  document.getElementById('btn-settings-close').addEventListener('click', () => {
    modalSettings.classList.add('hidden');
    // Réglages ouverts depuis l'entracte : on revient à l'entracte (avant, la piste restait figée sans fenêtre)
    if (mode === 'PLAY' && paused && !victoryShown && !defeatShown) modalPause.classList.remove('hidden');
  });

  document.getElementById('btn-home-playlist').addEventListener('click', () => {
    applyTranslations();
    modalPlaylist.classList.remove('hidden');
  });
  document.getElementById('btn-playlist-close').addEventListener('click', () => modalPlaylist.classList.add('hidden'));

  document.getElementById('btn-home-lang').addEventListener('click', () => {
    const idx = SUPPORTED_LANGUAGES.findIndex((l) => l.code === save.settings.lang);
    const next = SUPPORTED_LANGUAGES[(idx + 1) % SUPPORTED_LANGUAGES.length];
    save.settings.lang = next.code;
    save.settings.langPicked = true;
    writeSave(save);
    applyTranslations();
  });

  selLang.addEventListener('change', (e) => {
    save.settings.lang = e.target.value;
    save.settings.langPicked = true;
    writeSave(save);
    applyTranslations();
  });

  document.getElementById('chk-comfort').addEventListener('change', (e) => {
    save.settings.comfortMode = e.target.checked;
    engine.updateSettings(save.settings);
    writeSave(save);
  });
  document.getElementById('chk-reduced').addEventListener('change', (e) => {
    save.settings.reducedMotion = e.target.checked;
    engine.updateSettings(save.settings);
    writeSave(save);
  });
  document.getElementById('chk-mute').addEventListener('change', (e) => {
    save.settings.muted = e.target.checked;
    soundEngine.setMuted(save.settings.muted);
    engine.updateSettings(save.settings);
    writeSave(save);
    applyTranslations();
  });

  // Pause, Victoire, Défaite & Bouton SALTO
  document.getElementById('btn-pause').addEventListener('click', () => {
    // Plus de fil : la chute est en cours, la pause permettrait d'éviter la perte de vie.
    if (mode !== 'PLAY' || victoryShown || defeatShown || engine.goldenThreads <= 0) return;
    paused = true;
    modalPause.classList.remove('hidden');
  });
  document.getElementById('btn-pause-resume').addEventListener('click', () => {
    paused = false;
    modalPause.classList.add('hidden');
  });
  document.getElementById('btn-pause-restart').addEventListener('click', () => startActImmediately(engine.actIndex, { bypassLivesCheck: true }));
  document.getElementById('btn-pause-settings').addEventListener('click', () => {
    modalPause.classList.add('hidden');
    applyTranslations();
    modalSettings.classList.remove('hidden');
  });
  document.getElementById('btn-pause-home').addEventListener('click', returnHome);

  document.getElementById('btn-victory-next').addEventListener('click', () => {
    startActImmediately(Math.min(ACTS_DEF.length - 1, engine.actIndex + 1));
  });
  document.getElementById('btn-victory-replay').addEventListener('click', () => startActImmediately(engine.actIndex));
  document.getElementById('btn-victory-home').addEventListener('click', returnHome);

  document.getElementById('btn-defeat-replay').addEventListener('click', () => startActImmediately(engine.actIndex));
  document.getElementById('btn-defeat-home').addEventListener('click', returnHome);

  btnSaltoAir.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (mode === 'PLAY' && !paused && !victoryShown && !defeatShown) {
      engine.triggerMidairSalto();
    }
  });

  // Contrôle tactile & souris + clavier (Espace / Entrée / Flèche Haut)
  let activePointerId = null;
  touchSurface.addEventListener('pointerdown', (e) => {
    if (mode !== 'PLAY' || paused || victoryShown || defeatShown) return;
    if (e.button === 2) return;
    e.preventDefault();
    activePointerId = e.pointerId;
    try { touchSurface.setPointerCapture(e.pointerId); } catch {}
    engine.onPointerDown();
  });

  const handleUp = (e) => {
    if (activePointerId !== null && e.pointerId !== activePointerId) return;
    activePointerId = null;
    if (mode === 'PLAY' && !paused) engine.onPointerUp();
  };
  touchSurface.addEventListener('pointerup', handleUp);
  touchSurface.addEventListener('pointercancel', handleUp);

  let keyDown = false;
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && mode === 'PLAY' && !victoryShown && !defeatShown && engine.goldenThreads > 0) {
      if (!modalSettings.classList.contains('hidden')) return; // réglages ouverts depuis l'entracte : Échap ne relance pas la piste derrière
      paused = !paused;
      modalPause.classList.toggle('hidden', !paused);
      return;
    }
    if ((e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp') && mode === 'PLAY' && !paused && !victoryShown && !defeatShown) {
      e.preventDefault();
      if (!keyDown) {
        keyDown = true;
        engine.onPointerDown();
      }
    }
  });
  window.addEventListener('keyup', (e) => {
    if ((e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp') && keyDown) {
      keyDown = false;
      if (mode === 'PLAY' && !paused) engine.onPointerUp();
    }
  });

  // Finition Fable 5.2 : la piste se dessine à la PLEINE définition de l'écran (plus d'image étirée
  // depuis 1280 px). Seul garde-fou : un plafond de pixels pour les très grands écrans 4K/5K, et une
  // baisse automatique d'un cran si l'appareil ne tient pas 50 images/s (jamais sous la définition CSS).
  const MAX_BACKING_PIXELS = 3840 * 2160;
  const lockQuality = /[?&]quality=max/.test(window.location.search); // captures de contrôle : pleine qualité forcée

  // Paliers d'allègement automatique : zéro déformation du décor/balcon (crowd toujours désactivé).
  const FX_TIERS = [
    { beams: true, crowd: false, bulbs: true, warp: true, scale: 1.0 },
    { beams: false, crowd: false, bulbs: true, warp: true, scale: 1.0 },
    { beams: false, crowd: false, bulbs: true, warp: true, scale: 1.0 },
    { beams: false, crowd: false, bulbs: true, warp: true, scale: 0.8 },
    { beams: false, crowd: false, bulbs: false, warp: true, scale: 0.64 },
    { beams: false, crowd: false, bulbs: false, warp: false, scale: 0.5 },
  ];
  let fxTier = 0;
  let tierLocked = false;
  let tierDropFps = 0;
  if (!lockQuality) {
    try {
      // On retente un palier au-dessus à chaque lancement : si l'appareil suit, il y reste
      fxTier = Math.max(0, Math.min(FX_TIERS.length - 1, (parseInt(localStorage.getItem('cirque_fx_tier') || '0', 10) || 0) - 1));
    } catch { fxTier = 0; }
  }
  function applyFxTier() {
    const tier = FX_TIERS[fxTier];
    renderer.fx.beams = tier.beams;
    renderer.fx.crowd = tier.crowd;
    renderer.fx.bulbs = tier.bulbs;
    renderer.fx.warp = tier.warp;
    try { localStorage.setItem('cirque_fx_tier', String(fxTier)); } catch {}
  }
  function handleResize() {
    const rawDpr = Math.min(window.devicePixelRatio || 1, 3);
    const cssPixels = Math.max(1, window.innerWidth * window.innerHeight);
    const capDpr = Math.sqrt(MAX_BACKING_PIXELS / cssPixels);
    const backingDpr = Math.max(1, Math.min(rawDpr, capDpr) * FX_TIERS[fxTier].scale);
    renderer.resize(window.innerWidth, window.innerHeight, backingDpr);
    redrawOnce = true;
    const gw = timingGaugeCursor.parentElement?.clientWidth || 0;
    if (gw > 40) cachedGaugeWidth = gw;
    fitLabels();
  }
  applyFxTier();
  window.addEventListener('resize', handleResize);
  handleResize();
  applyTranslations();
  setInterval(() => refreshLivesUI(), 500);

  // Pont QA télémétrie V3.1
  window.__CIRQUE_QA__ = {
    meta: GAME_META,
    totalActs: ACTS_DEF.length,
    totalLanguages: SUPPORTED_LANGUAGES.length,
    getState: () => {
      const lifeInfo = syncLives(save);
      return {
        mode,
        paused,
        victoryShown,
        defeatShown,
        livesModalOpen: !modalLives.classList.contains('hidden'),
        otherAppsVisible: Boolean(linkOtherApps && !linkOtherApps.classList.contains('hidden')),
        lives: lifeInfo.lives,
        maxLives: lifeInfo.maxLives,
        msToNextLife: lifeInfo.msToNextLife,
        isUnlimited: lifeInfo.isUnlimited,
        unlimitedRemainingMs: lifeInfo.unlimitedRemainingMs,
        canClaimDailyGift: lifeInfo.canClaimDailyGift,
        coins: lifeInfo.coins,
        fps: renderer.fpsEma,
        fps1s: perf.fps1s,
        worstFrameMs: Math.round(perf.worstDt * 1000),
        gameClock: perf.gameClock,
        wallClock: (performance.now() - perf.wallStart) / 1000,
        engineTime: engine.time,
        actElapsed: engine.actElapsed,
        backing: { w: canvas.width, h: canvas.height, dpr: renderer.dpr, fxTier },
        actIndex: engine.actIndex,
        playState: engine.state,
        stepIndex: engine.stepIndex,
        activeFlyer: engine.activeFlyerId,
        score: engine.score,
        goldenThreads: engine.goldenThreads,
        fallsCount: engine.fallsCount,
        catchesCount: engine.catchesCount,
        saltosCount: engine.saltosCount,
        starsCollected: engine.starsCollected,
        hoopsCleared: engine.hoopsCleared,
        saltoWindowActive: engine.saltoWindowActive,
        flightT: engine.flightT,
        audienceMood: engine.audienceMood,
        audienceExcitement: engine.audienceExcitement,
        timingGauge: engine.getTimingGaugeInfo(),
        almaPose: engine.alma._poseName || null,
        ninoPose: engine.nino._poseName || null,
        almaJoints: engine.alma._joints || null,
        ninoJoints: engine.nino._joints || null,
        audio: {
          lastAudienceEvent: soundEngine.lastAudienceEvent,
          audienceEventsCount: soundEngine.audienceEventsCount,
          audioErrors: soundEngine.audioErrors,
        },
      };
    },
    renderer,
    engine,
    save,
    forceStartAct: (idx = 0) => startActImmediately(idx),
    openLivesModal: (outOfLives = true) => openLivesModal(outOfLives, engine.actIndex),
    syncLivesAt: (tsMs) => refreshLivesUI(tsMs),
    triggerSalto: () => engine.triggerMidairSalto(),
    setLang: (code) => {
      const meta = getLangMeta(code);
      save.settings.lang = meta.code;
      writeSave(save);
      applyTranslations();
    },
  };

  // Compteur d'images/s du mode test (ajouter ?fps=1 à l'adresse) — demandé par l'inspecteur n°3
  const fpsBadge = document.getElementById('fps-test-badge');
  const showFps = /[?&]fps=1/.test(window.location.search);
  if (fpsBadge && showFps) fpsBadge.classList.remove('hidden');
  const perf = { frames: 0, t0: performance.now(), fps1s: 60, lowSince: 0, worstDt: 0, gameClock: 0, wallStart: performance.now() };

  let lastTs = performance.now();
  let timeDebt = 0;
  function frame(now) {
    // dt plafonné à 0,1 s : 1 s réelle = 1 s de jeu tant que l'appareil tient 10 images/s
    // Le temps qui dépasse 0,1 s lors d'un à-coup isolé est rattrapé sur les images suivantes (réserve bornée à
    // 0,25 s) : le chrono du jeu reste calé sur le temps réel. Après une vraie coupure (onglet caché, veille),
    // rien n'est rattrapé : le numéro reprend là où il en était.
    const rawDt = (now - lastTs) / 1000;
    lastTs = now;
    if (rawDt > 1 || document.hidden) timeDebt = 0;
    else timeDebt = Math.min(0.25, timeDebt + Math.max(0, rawDt));
    const dt = Math.max(0, Math.min(timeDebt, 0.1));
    timeDebt -= dt;
    globalTime += dt;
    renderer.measureFps(now);

    perf.frames += 1;
    perf.gameClock += dt;
    if (rawDt > perf.worstDt) perf.worstDt = rawDt;
    if (now - perf.t0 >= 1000) {
      perf.fps1s = (perf.frames * 1000) / (now - perf.t0);
      perf.frames = 0;
      perf.t0 = now;
      if (fpsBadge && showFps) {
        fpsBadge.textContent = `${Math.round(perf.fps1s)} FPS · ${canvas.width}×${canvas.height} · P${fxTier}`;
      }
      // Garde-fou : sous 52 images/s pendant 3 s de jeu d'affilée, on passe au palier d'allègement suivant.
      // Si alléger ne change rien (écran 50 Hz, économie d'énergie : la limite vient de l'écran, pas du jeu),
      // on revient au palier précédent et on n'y touche plus.
      if (!lockQuality && !tierLocked && mode === 'PLAY' && !paused && !modalOpen && !document.hidden && perf.fps1s < 52) {
        perf.lowSince += 1;
        if (perf.lowSince >= 3) {
          if (tierDropFps > 0 && perf.fps1s >= 45 && perf.fps1s - tierDropFps < 2.5) {
            fxTier = Math.max(0, fxTier - 1);
            tierLocked = true;
            applyFxTier();
            handleResize();
          } else if (fxTier < FX_TIERS.length - 1) {
            tierDropFps = perf.fps1s;
            fxTier += 1;
            applyFxTier();
            handleResize();
          }
          perf.lowSince = 0;
        }
      } else {
        perf.lowSince = 0;
      }
    }

    if (mode === 'HOME') {
      if (curtainDirection > 0) {
        curtainOpenT = Math.min(1, curtainOpenT + dt * 0.95);
      } else {
        curtainOpenT = Math.max(0, curtainOpenT - dt * 2.2);
        if (curtainOpenT <= 0.02 && pendingStartAct) {
          startActImmediately(pendingActIndex);
        }
      }
      if (!modalOpen || redrawOnce) renderer.renderHomeScene(globalTime, curtainOpenT, save.settings);
    } else {
      if (!paused) {
        engine.update(dt);
        if (engine.salutDone && !victoryShown) {
          showVictoryModal();
        } else if (engine.defeatDone && !defeatShown) {
          showDefeatModal();
        }
      }
      if (!modalOpen || redrawOnce) {
        renderer.renderStage(engine, globalTime);
        syncHud();
      }
    }

    redrawOnce = false;
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

boot();
