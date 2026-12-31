// Les Colonnes d'Olympe — Contrôleur principal (Accueil, Carte, Épreuve, Pouvoirs, Modales, Sauvegarde, Pub & Clavier PC)
// CONTE GAMES STUDIO — com.contegames.colonnesdolympe

import { REGIONS, getRegionForLevel, POWERS } from './core/constants.js';
import { TempleEngine, ENGINE_STATUS, ENGINE_PHASE } from './core/engine.js';
import { findBestMove } from './core/solver.js';
import {
  SaveManager,
  MARBLE_SKINS,
  SHOP_ITEMS,
  LIVES_START_LEVEL,
  MAX_LIVES,
  LIFE_BUY_COST,
  LIFE_PASS_2H_COST
} from './core/saveManager.js';
import { LEVELS_100, getLevelById } from './levels/levels100.js';
import { I18nManager, SUPPORTED_LANGUAGES } from './i18n/i18n.js';
import { AudioManager, MUSIC_PLAYLIST } from './audio/audioManager.js';
const WEB_LINKS = { studioAppsUrl: 'https://contegames.com/', localPrivacyPolicyUrl: 'confidentialite.html' };
const webPlatform = {
  isGamePix: () => false, needsAgeGate: () => false, needsConsentGate: () => false,
  isRewardedAvailable: () => false, async initialize() {}, onPauseChange() {},
  async maybeShowInterstitialAfterVictory() {}, notifyGamePixProgress() {},
  async showRewarded() { return { rewarded: false }; }
};
import { BoardRenderer, preloadGameAssets } from './render/boardRenderer.js';
import { renderCampaignMap } from './ui/mapView.js';
import { ICONS } from './ui/icons.js';
import { createStoreReview } from './platform/storeReview.js';

const storeReview = createStoreReview('colonnes_olympe');
if (typeof window !== 'undefined') window.__CONTE_STORE_REVIEW__ = storeReview;

const SL_BG = '<span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>';

class ColonnesApp {
  constructor() {
    this.save = new SaveManager();
    this.i18n = new I18nManager(this.save);
    this.audio = new AudioManager(this.save);
    this.ads = webPlatform;

    this.screenRoot = document.getElementById('screen-root');
    this.modalRoot = document.getElementById('modal-root');
    this.toastRoot = document.getElementById('toast-root');

    this.currentScreen = 'home'; // 'home' | 'map' | 'game'
    this.currentLevelDef = null;
    this.isDailyRun = false;
    this.engine = null;
    this.renderer = null;
    this.rafId = null;
    this.lastFrameAt = 0;
    this.isPaused = false;
    this.collectionTab = 'shop';
    this._hudTickAcc = 0;
    this._livesModalCtx = null;
    this._showFpsOverlay = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('fps') === '1';
    this._fpsSamples = [];
    this._fpsBadgeEl = null;

    this.i18n.applyDocumentDirection();
    this._bindGlobalEvents();
    this._startLivesTicker();
    this._initFpsOverlay();
    this._boot();
  }

  _initFpsOverlay() {
    if (!this._showFpsOverlay || typeof document === 'undefined') return;
    let badge = document.getElementById('fps-debug-badge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'fps-debug-badge';
      badge.className = 'fps-debug-badge';
      badge.textContent = 'FPS --';
      document.body.appendChild(badge);
    }
    this._fpsBadgeEl = badge;
  }

  _recordFpsFrame(nowMs, dtSec) {
    if (!this._showFpsOverlay || !this._fpsBadgeEl) return;
    this._fpsSamples.push(nowMs);
    while (this._fpsSamples.length > 0 && nowMs - this._fpsSamples[0] > 1000) {
      this._fpsSamples.shift();
    }
    const fps = this._fpsSamples.length;
    const ms = (dtSec * 1000).toFixed(1);
    this._fpsBadgeEl.textContent = `${fps} FPS · ${ms} ms`;
  }

  _formatDurationMs(ms) {
    const totalSec = Math.max(0, Math.ceil((ms || 0) / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  _startLivesTicker() {
    if (this._livesInterval) clearInterval(this._livesInterval);
    this._livesInterval = setInterval(() => {
      this._tickLivesUI();
    }, 1000);
  }

  _renderHomeLivesText(st) {
    if (st.isUnlimited) {
      return `∞ ${this._formatDurationMs(st.unlimitedRemainingMs)}`;
    }
    if (st.lives < st.maxLives && st.msUntilNextLife > 0) {
      return `${st.lives}/${st.maxLives} · ${this._formatDurationMs(st.msUntilNextLife)}`;
    }
    return `${st.lives}/${st.maxLives}`;
  }

  _renderGameLivesHtml(st) {
    const lvlId = this.currentLevelDef ? this.currentLevelDef.id : 1;
    const shieldPip = this.engine && this.engine.shieldCharges > 0
      ? `<span class="shield-mini-pip">${ICONS.shield}</span>`
      : '';
    if (lvlId < LIVES_START_LEVEL) {
      return `${ICONS.heart}<span class="lives-text lives-free-text">∞</span>${shieldPip}`;
    }
    if (st.isUnlimited) {
      return `${ICONS.heart}<span class="lives-text lives-inf-text">∞ ${this._formatDurationMs(st.unlimitedRemainingMs)}</span>${shieldPip}`;
    }
    const timer = (st.lives < st.maxLives && st.msUntilNextLife > 0)
      ? ` <small class="lives-timer-inline">${this._formatDurationMs(st.msUntilNextLife)}</small>`
      : '';
    return `${ICONS.heart}<span class="lives-text">${st.lives}/${st.maxLives}${timer}</span>${shieldPip}`;
  }

  _tickLivesUI() {
    const st = this.save.syncLives();
    // 1) Home ribbon
    const homeLivesVal = this.screenRoot?.querySelector('#home-lives-val');
    if (homeLivesVal) {
      homeLivesVal.textContent = this._renderHomeLivesText(st);
    }
    // 2) Game HUD
    if (this.currentScreen === 'game' && this.engine) {
      const html = this._renderGameLivesHtml(st);
      for (const sel of ['#hud-hearts .hearts-row', '#hud-hearts-pc .hearts-row']) {
        const el = this.screenRoot.querySelector(sel);
        if (el && el.innerHTML !== html) el.innerHTML = html;
      }
    }
    // 3) Open Lives modal
    if (this._livesModalCtx && this.modalRoot && !this.modalRoot.classList.contains('hidden')) {
      const timerEl = this.modalRoot.querySelector('#lives-modal-countdown');
      if (timerEl) {
        if (st.isUnlimited) {
          timerEl.textContent = this.i18n.t('lives_unlimited_active', { t: this._formatDurationMs(st.unlimitedRemainingMs) });
        } else if (st.lives >= st.maxLives) {
          timerEl.textContent = this.i18n.t('lives_full_status');
        } else {
          timerEl.textContent = this.i18n.t('lives_next_in', { t: this._formatDurationMs(st.msUntilNextLife) });
        }
      }
      const heartsRow = this.modalRoot.querySelector('#lives-modal-hearts');
      if (heartsRow && Number(heartsRow.getAttribute('data-lives')) !== st.lives) {
        this.openLivesModal(this._livesModalCtx);
      }
    }
  }

  async _boot() {
    preloadGameAssets();
    await this.audio.loadMusicManifest();
    // Fin de niveau en cours d'affichage : aucun bouton de la partie ne répond (sinon vie ou victoire détournée).
    this.screenRoot.addEventListener('click', (e) => {
      if (this._fin) { e.stopPropagation(); e.preventDefault(); }
    }, true);
    // La régie attend la réponse sur l'âge (et ne bloque jamais l'accueil).
    this.ads.initialize().catch(() => {});
    this.showHome();

    // Écran d'âge + consentement RGPD au tout premier lancement
    if (this.ads.needsAgeGate()) {
      this.openAgeGateModal();
    } else if (this.ads.needsConsentGate()) {
      this.openRgpdModal();
    }
  }

  _bindGlobalEvents() {
    // Bloquer le clic droit navigateur (règle studio PC)
    window.addEventListener('contextmenu', (e) => e.preventDefault());

    // Sauvegarde de sûreté + pause auto en arrière-plan + resynchro horloge réelle des vies au retour
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.save.save();
        if (this.currentScreen === 'game' && this.engine && this.engine.status === ENGINE_STATUS.PLAYING && !this.isPaused) {
          this.openPauseModal();
        }
      } else {
        this.lastFrameAt = performance.now();
        this._tickLivesUI();
      }
    });

    // Réadaptation immédiate lors d'une rotation téléphone en pleine partie ou sur la carte
    const onViewportResize = () => {
      if (this.currentScreen === 'game' && this.renderer) {
        this.renderer.resize();
        this.renderer.render();
      }
    };
    window.addEventListener('resize', onViewportResize);
    window.addEventListener('orientationchange', () => setTimeout(onViewportResize, 80));

    // Raccourcis clavier PC 16:9 complets
    window.addEventListener('keydown', (e) => {
      if (this.currentScreen !== 'game' || !this.engine) return;
      if (!this.modalRoot.classList.contains('hidden')) {
        if (e.key === 'Escape') this.closeModal();
        return;
      }
      if (this.isPaused) return;

      const k = e.key.toLowerCase();
      if (e.key === 'ArrowLeft' || k === 'a' || k === 'q') {
        e.preventDefault();
        if (this.engine.moveHorizontal(-1)) this.audio.playSfx('move');
      } else if (e.key === 'ArrowRight' || k === 'd') {
        e.preventDefault();
        if (this.engine.moveHorizontal(1)) this.audio.playSfx('move');
      } else if (e.key === 'ArrowUp' || k === 'w' || k === 'r') {
        e.preventDefault();
        if (this.engine.rotate(1)) this.audio.playSfx('rotate');
      } else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') {
        e.preventDefault();
        this._handleDrop();
      } else if (k === 'z') {
        e.preventDefault();
        this._handleUndo();
      } else if (k === 'h') {
        e.preventDefault();
        this._handleHint();
      } else if (k === '1') {
        this._handleShopBonus('peek');
      } else if (k === '2') {
        this._handleShopBonus('slow');
      } else if (k === '3') {
        this._handleShopBonus('shield');
      } else if (k === '4') {
        this._handleShopBonus('auto');
      } else if (e.key === 'Escape') {
        this.openPauseModal();
      }
    });
  }

  showToast(msg) {
    const el = document.createElement('div');
    el.className = 'toast-pill';
    el.textContent = msg;
    this.toastRoot.innerHTML = '';
    this.toastRoot.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 2600);
  }

  closeModal() {
    this._livesModalCtx = null;
    this.modalRoot.classList.add('hidden');
    this.modalRoot.innerHTML = '';
    this.isPaused = false;
  }

  openModal(html) {
    this.isPaused = true;
    if (this.toastRoot) this.toastRoot.innerHTML = '';
    this.modalRoot.innerHTML = `
      <div class="ornate-panel ornate-panel-lapis modal-card">
        <div class="panel-slice-top" aria-hidden="true"></div>
        <div class="panel-slice-mid modal-inner">${html}</div>
        <div class="panel-slice-bot" aria-hidden="true"></div>
      </div>
    `;
    this.modalRoot.classList.remove('hidden');
  }

  _stopLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  _setBackdropImage(imgPath, isStorm = false) {
    const bd = document.getElementById('desktop-backdrop');
    if (bd && imgPath) {
      bd.style.setProperty('--active-bg', `url('${imgPath}')`);
    }
    document.body.classList.toggle('is-storm-theme', Boolean(isStorm));
  }

  _setScreenModeClass(mode) {
    document.body.classList.remove('mode-home', 'mode-map', 'mode-game');
    document.body.classList.add(`mode-${mode}`);
  }

  _getLocalizedLevelTitle(lvl, reg) {
    if (lvl.isDivineTrial && reg?.trialKey) {
      return this.i18n.t(reg.trialKey);
    }
    const lang = this.i18n.getLang();
    if (lang.startsWith('fr')) return lvl.title.fr;
    if (lang.startsWith('en')) return lvl.title.en;
    return this.i18n.t('level_n_title', { n: lvl.id });
  }

  // ==================== ÉCRAN 1 : ACCUEIL ====================
  showHome() {
    this._stopLoop();
    this.currentScreen = 'home';
    this._setScreenModeClass('home');
    this._setBackdropImage('assets/backgrounds/bg_home_olympus_wide.webp', false);
    this.closeModal();
    this.audio.playTrack('menu_olympe');

    const totalStars = this.save.getTotalStars();
    const doneLevels = this.save.getCompletedLevelsCount();
    const drachmas = this.save.getDrachmas();
    const livesStatus = this.save.syncLives();
    const curLvl = Math.min(100, this.save.data.currentLevel || 1);
    const hasOffering = this.save.canClaimDailyOffering();
    const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === this.i18n.getLang());
    const langShort = !langObj ? 'FR' : (langObj.code === 'iw-IL' ? 'HE' : (langObj.code === 'zh-TW' ? 'TW' : langObj.code.split('-')[0].toUpperCase()));

    this.screenRoot.innerHTML = `
      <section class="home-screen">
        <div class="home-top-bar">
          <button class="marble-icon-btn" id="btn-home-music" title="${this.i18n.t('playlist')}" aria-label="${this.i18n.t('playlist')}">
            ${ICONS.music}
          </button>
          <div class="home-top-right">
            <button class="lang-pill-btn" id="btn-home-lang" title="${this.i18n.t('settings_language')}">
              ${ICONS.globe}
              <span>${langShort}</span>
            </button>
            <button class="marble-icon-btn" id="btn-home-help" title="${this.i18n.t('help')}" aria-label="${this.i18n.t('help')}">
              ${ICONS.help}
            </button>
            <button class="marble-icon-btn" id="btn-home-settings" title="${this.i18n.t('settings')}" aria-label="${this.i18n.t('settings')}">
              ${ICONS.settings}
            </button>
          </div>
        </div>

        <div class="home-hero-crest">
          <div class="home-title-cartouche">
            <img class="cartouche-art" src="assets/ui/title_cartouche_olympe.webp" alt="" aria-hidden="true" />
            <div class="cartouche-overlay">
              <h1 class="home-title-h1 gold-relief-text">${this.i18n.t('game_title')}</h1>
              <div class="home-subtitle-line">
                <span class="sub-rule" aria-hidden="true"></span>
                <p class="home-subtitle">${this.i18n.t('game_subtitle')}</p>
                <span class="sub-rule" aria-hidden="true"></span>
              </div>
            </div>
          </div>

          <div class="home-stats-ribbon sl-btn sl-ribbon">
            ${SL_BG}
            <span class="sl-content">
              <span class="stat-chunk">${ICONS.column}<span>${doneLevels}/100</span></span>
              <span class="stat-sep" aria-hidden="true">|</span>
              <span class="stat-chunk">${ICONS.star}<span>${totalStars}</span></span>
              <span class="stat-sep" aria-hidden="true">|</span>
              <span class="stat-chunk">${ICONS.coin}<span>${drachmas}</span></span>
              <span class="stat-sep" aria-hidden="true">|</span>
              <button class="stat-chunk stat-lives-btn" id="btn-home-lives" type="button" title="${this.i18n.t('lives_modal_info_title')}">
                ${ICONS.heart}<span id="home-lives-val">${this._renderHomeLivesText(livesStatus)}</span>
              </button>
            </span>
          </div>
        </div>

        <div class="ornate-panel ornate-panel-marble home-actions-panel">
          <div class="panel-slice-top" aria-hidden="true"></div>
          <div class="panel-slice-mid home-panel-body">
            <button class="gold-cta-btn sl-btn sl-play" id="btn-home-play">
              ${SL_BG}
              <span class="sl-content">${this.i18n.t('play')} • ${curLvl}</span>
            </button>

            <button class="hero-cta-btn sl-btn sl-lapis" id="btn-home-map">
              ${SL_BG}
              <span class="sl-content">${ICONS.map}<span>${this.i18n.t('campaign_map')}</span></span>
            </button>

            <div class="home-secondary-grid">
              <button class="marble-nav-btn sl-btn sl-lapis sl-compact" id="btn-home-daily">
                ${SL_BG}
                <span class="sl-content">${ICONS.trophy}<span>${this.i18n.t('daily_challenge')}</span></span>
              </button>
              <button class="marble-nav-btn sl-btn sl-lapis sl-compact" id="btn-home-offering">
                ${SL_BG}
                <span class="sl-content">${ICONS.gift}<span>${this.i18n.t('daily_offering')}</span></span>
                ${hasOffering ? '<span class="notif-pip"></span>' : ''}
              </button>
              <button class="marble-nav-btn sl-btn sl-lapis sl-compact" id="btn-home-collection">
                ${SL_BG}
                <span class="sl-content">${ICONS.star}<span>${this.i18n.t('collection')}</span></span>
              </button>
              <button class="marble-nav-btn sl-btn sl-lapis sl-compact" id="btn-home-playlist">
                ${SL_BG}
                <span class="sl-content">${ICONS.music}<span>${this.i18n.t('playlist')}</span></span>
              </button>
            </div>
          </div>
          <div class="panel-slice-bot" aria-hidden="true"></div>
        </div>

        <div class="home-bottom-strip">
          ${!this.ads.isGamePix() ? `
            <a class="more-apps-btn sl-btn sl-ribbon" id="link-more-apps" href="${WEB_LINKS.studioAppsUrl}" target="_blank" rel="noopener noreferrer">
              ${SL_BG}
              <span class="sl-content">${ICONS.column}<span>${this.i18n.t('more_apps')}</span></span>
            </a>
          ` : ''}
        </div>
      </section>
    `;

    this.screenRoot.querySelector('#btn-home-play').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.startLevel(curLvl, { daily: false });
    });
    this.screenRoot.querySelector('#btn-home-map').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.showMap();
    });
    this.screenRoot.querySelector('#btn-home-daily').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      const dailyId = this.save.getDailyChallengeLevelId();
      this.startLevel(dailyId, { daily: true });
    });
    this.screenRoot.querySelector('#btn-home-offering').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openOfferingModal();
    });
    this.screenRoot.querySelector('#btn-home-collection').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openCollectionModal();
    });
    this.screenRoot.querySelector('#btn-home-music').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openPlaylistModal();
    });
    this.screenRoot.querySelector('#btn-home-playlist').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openPlaylistModal();
    });
    this.screenRoot.querySelector('#btn-home-help').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openHelpModal();
    });
    this.screenRoot.querySelector('#btn-home-settings').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openSettingsModal();
    });
    this.screenRoot.querySelector('#btn-home-lang').addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openSettingsModal(true);
    });
    this.screenRoot.querySelector('#btn-home-lives')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openLivesModal({ forced: false });
    });
  }

  // ==================== ÉCRAN 2 : CARTE GRECQUE ====================
  showMap() {
    this._stopLoop();
    this.currentScreen = 'map';
    this._setScreenModeClass('map');
    this._setBackdropImage('assets/backgrounds/bg_home_olympus_wide.webp', false);
    this.closeModal();
    this.audio.playTrack('carte_grece');

    renderCampaignMap(this.screenRoot, {
      save: this.save,
      i18n: this.i18n,
      onSelectLevel: (id) => {
        this.audio.playSfx('ui_click');
        this.startLevel(id, { daily: false });
      },
      onBack: () => {
        this.audio.playSfx('ui_click');
        this.showHome();
      }
    });
  }

  // ==================== ÉCRAN 3 : ÉPREUVE / CONSTRUCTION DU TEMPLE ====================
  startLevel(levelId, { daily = false, keepEngine = false } = {}) {
    // keepEngine : reconstruit seulement l'écran (changement de langue en pleine partie) SANS relancer le niveau
    // → impossible de « recommencer gratuitement » en changeant de langue (règle 5 vies hermétique)
    const reuse = Boolean(
      keepEngine && this.engine && this.currentLevelDef && this.currentLevelDef.id === Number(levelId)
    );
    if (!reuse && !this.save.canStartLevel(levelId)) {
      this.openLivesModal({ pendingLevelId: levelId, pendingDaily: daily, forced: true });
      return false;
    }

    this._stopLoop();
    this.currentScreen = 'game';
    this._setScreenModeClass('game');
    this.isDailyRun = daily;
    this.closeModal();
    this._perfWin = { sum: 0, n: 0, warm: 0, slow: 0 };

    const lvl = reuse ? this.currentLevelDef : getLevelById(levelId);
    this.currentLevelDef = lvl;
    if (!reuse) {
      this.save.beginLevelRun(lvl.id);
      this.engine = new TempleEngine(lvl, { calmMode: this.save.data.calmMode });
    }

    const reg = getRegionForLevel(lvl.id);
    const stormTrial = Boolean(lvl.isDivineTrial && (reg.id === 2 || reg.id === 5));
    const levelTitle = this._getLocalizedLevelTitle(lvl, reg);
    // Sur PC 16:9, le fond panoramique ambiant n'a AUCUNE statue/colonne dupliquée (le canvas central affiche le temple !)
    const desktopBg = stormTrial
      ? 'assets/backgrounds/bg_pc_ambient_storm.webp'
      : 'assets/backgrounds/bg_pc_ambient_day.webp';
    this._setBackdropImage(desktopBg, stormTrial);

    // Lecture aléatoire studio (12 pistes uniques, jamais 2 fois la même piste sur 2 niveaux à la suite)
    const preferredTrack = stormTrial
      ? 'epreuve_poseidon'
      : (lvl.isDivineTrial ? 'epreuve_divine' : reg.musicTrack);
    if (!reuse) this.audio.playRandomLevelTrack(preferredTrack);

    const hudSubTag = lvl.isDivineTrial
      ? this.i18n.t('divine_trial_badge')
      : this.i18n.t(`r${reg.id}_name`);
    const hudMainTitle = lvl.isDivineTrial ? levelTitle : `${lvl.id}. ${levelTitle}`;
    const medallionHtml = stormTrial
      ? `<span class="hud-medallion hud-trident-crest">${ICONS.trident}</span>`
      : `<img class="hud-medallion" src="assets/ui/athena_medallion.webp" alt="" />`;

    this.screenRoot.innerHTML = `
      <section class="game-screen ${stormTrial ? 'is-storm-screen' : ''}">
        <header class="game-hud-top ${stormTrial ? 'storm-hud' : ''}">
          <div class="hud-row-main">
            <button class="marble-icon-btn" id="btn-game-pause" aria-label="${this.i18n.t('pause')}">
              ${ICONS.pause}
            </button>
            <div class="hud-title-banner">
              ${medallionHtml}
              <div class="hud-trial-text">
                <div class="hud-region-tag">${hudSubTag}</div>
                <div class="hud-level-name">${hudMainTitle}</div>
              </div>
            </div>
            <button class="marble-icon-btn" id="btn-game-settings" aria-label="${this.i18n.t('settings')}">
              ${ICONS.settings}
            </button>
          </div>

          <div class="hud-row-counters hud-row-counters-v4">
            <div class="hud-counter-plaque hud-hearts-plaque" id="hud-hearts">
              <span class="hearts-row"></span>
            </div>
            <div class="hud-counter-plaque" id="hud-cols-counter">
              ${ICONS.column}
              <strong>0/${lvl.columns.length}</strong>
            </div>
            <div class="hud-counter-plaque hud-plan-plaque" id="hud-plan-timer">
              ${ICONS.hourglass}
              <strong>${this.i18n.t('plan_timer', { s: this.engine.flashInterval })}</strong>
            </div>
          </div>

          <div class="hud-tools-row">
            <button class="hud-tool-btn" id="btn-undo" title="${this.i18n.t('undo')}">
              ${ICONS.undo}<span>${this.i18n.t('undo')}</span>
              <span class="tool-count-badge" id="cnt-undo">${this.engine.getUndosRemaining()}</span>
            </button>
            <button class="hud-tool-btn" id="btn-restart" title="${this.i18n.t('restart')}">
              ${ICONS.restart}<span>${this.i18n.t('restart')}</span>
            </button>
            <button class="hud-tool-btn hud-drachmas-btn" id="btn-hud-shop" title="${this.i18n.t('shop_tab')}">
              ${ICONS.coin}<strong id="hud-drachmas">${this.save.getDrachmas()}</strong>
            </button>
          </div>

          <div id="athena-preview" class="athena-preview-bar" style="display:none;"></div>
        </header>

        <div class="game-stage-shell">
          <aside class="pc-side-panel pc-side-left ${stormTrial ? 'is-storm-panel' : ''}">
            <div class="ornate-panel ornate-panel-lapis pc-panel-card">
              <div class="panel-slice-top" aria-hidden="true"></div>
              <div class="panel-slice-mid pc-panel-body">
                <div class="pc-panel-head">
                  <button class="marble-icon-btn" id="btn-pc-pause" aria-label="${this.i18n.t('pause')}">${ICONS.pause}</button>
                  <div class="pc-panel-head-title">
                    <div class="hud-region-tag">${hudSubTag}</div>
                    <div class="hud-level-name">${hudMainTitle}</div>
                  </div>
                  <button class="marble-icon-btn" id="btn-pc-settings" aria-label="${this.i18n.t('settings')}">${ICONS.settings}</button>
                </div>
                <div class="pc-section-label">${this.i18n.t('objective_title')}</div>
                <div class="pc-counters-stack">
                  <div class="hud-counter-plaque hud-hearts-plaque" id="hud-hearts-pc">
                    <span class="hearts-row"></span>
                  </div>
                  <div class="hud-counter-plaque" id="hud-cols-counter-pc">
                    ${ICONS.column}<span>${this.i18n.t('columns_label')}</span><strong>0/${lvl.columns.length}</strong>
                  </div>
                  <div class="hud-counter-plaque hud-plan-plaque" id="hud-plan-timer-pc">
                    ${ICONS.hourglass}<strong>${this.i18n.t('plan_timer', { s: this.engine.flashInterval })}</strong>
                  </div>
                </div>
                <div class="pc-tools-stack">
                  <button class="hud-tool-btn" id="btn-undo-pc">
                    ${ICONS.undo}<span>${this.i18n.t('undo')}</span>
                    <span class="tool-count-badge" id="cnt-undo-pc">${this.engine.getUndosRemaining()}</span>
                  </button>
                  <button class="hud-tool-btn" id="btn-restart-pc">
                    ${ICONS.restart}<span>${this.i18n.t('restart')}</span>
                  </button>
                  <button class="hud-tool-btn hud-drachmas-btn" id="btn-hud-shop-pc">
                    ${ICONS.coin}<span>${this.i18n.t('shop_tab')}</span>
                    <strong id="hud-drachmas-pc">${this.save.getDrachmas()}</strong>
                  </button>
                </div>
                <div class="pc-caption-note">${this.i18n.t('build_hint_footer')}</div>
              </div>
              <div class="panel-slice-bot" aria-hidden="true"></div>
            </div>
          </aside>

          <div class="board-stage" id="board-stage">
            <canvas id="temple-canvas"></canvas>
            <div id="memorize-banner" class="memorize-banner-float">
              <div class="memorize-banner-row">
                ${ICONS.eye}
                <strong id="memorize-countdown-text">${this.i18n.t('memorize_banner', { s: 5 })}</strong>
              </div>
              <button class="memorize-ready-btn" id="btn-memorize-ready">${this.i18n.t('ready_btn')}</button>
            </div>
            <div id="board-status-banner" class="board-banner-float" style="display:none;"></div>
          </div>

          <aside class="pc-side-panel pc-side-right ${stormTrial ? 'is-storm-panel' : ''}">
            <div class="ornate-panel ornate-panel-lapis pc-panel-card">
              <div class="panel-slice-top" aria-hidden="true"></div>
              <div class="panel-slice-mid pc-panel-body">
                <div class="pc-section-label">${this.i18n.t('powers_title')}</div>
                <div class="pc-powers-stack">
                  <button class="power-chip-btn p-peek" data-bonus="peek" id="btn-bonus-peek-pc">
                    ${ICONS.eye}
                    <span class="pow-label">${this.i18n.t('bonus_peek')}</span>
                    <span class="power-count-badge" id="cnt-bonus-peek-pc">0</span>
                  </button>
                  <button class="power-chip-btn p-slow ${stormTrial ? 'is-storm-wave' : ''}" data-bonus="slow" id="btn-bonus-slow-pc">
                    ${ICONS.hourglass}
                    <span class="pow-label">${this.i18n.t('bonus_slow')}</span>
                    <span class="power-count-badge" id="cnt-bonus-slow-pc">0</span>
                  </button>
                  <button class="power-chip-btn p-shield" data-bonus="shield" id="btn-bonus-shield-pc">
                    ${ICONS.shield}
                    <span class="pow-label">${this.i18n.t('bonus_shield')}</span>
                    <span class="power-count-badge" id="cnt-bonus-shield-pc">0</span>
                  </button>
                  <button class="power-chip-btn p-auto" data-bonus="auto" id="btn-bonus-auto-pc">
                    ${ICONS.autoPlace}
                    <span class="pow-label">${this.i18n.t('bonus_auto')}</span>
                    <span class="power-count-badge" id="cnt-bonus-auto-pc">0</span>
                  </button>
                </div>
                <div id="athena-preview-pc" class="athena-preview-pc" style="display:none;"></div>
                <div class="landscape-thumb-pad" aria-label="${this.i18n.t('move')}">
                  <div class="landscape-thumb-top">
                    <button class="thumb-btn ls-thumb-btn" id="btn-ctrl-rotate-ls" aria-label="${this.i18n.t('rotate')}">
                      ${ICONS.rotate}<span>${this.i18n.t('rotate')}</span>
                    </button>
                    <button class="thumb-btn ls-thumb-btn" id="btn-ctrl-left-ls" aria-label="${this.i18n.t('move')}">
                      ${ICONS.left}
                    </button>
                    <button class="thumb-btn ls-thumb-btn" id="btn-ctrl-right-ls" aria-label="${this.i18n.t('move')}">
                      ${ICONS.right}
                    </button>
                  </div>
                  <button class="thumb-btn thumb-btn-place ls-thumb-place" id="btn-ctrl-place-ls">
                    ${ICONS.down}<span>${this.i18n.t('place')}</span>
                  </button>
                </div>
                <div class="pc-section-label pc-only-label">${this.i18n.t('pc_controls_title')}</div>
                <div class="pc-keys-legend pc-only-label">${this.i18n.t('help_controls_pc')}</div>
              </div>
              <div class="panel-slice-bot" aria-hidden="true"></div>
            </div>
          </aside>
        </div>

        <footer class="game-controls-dock ${stormTrial ? 'storm-dock' : ''}">
          <div class="powers-strip" id="powers-strip">
            <button class="power-chip-btn p-peek" data-bonus="peek" id="btn-bonus-peek">
              <span class="pow-top">${ICONS.eye}<span class="power-count-badge" id="cnt-bonus-peek">0</span></span>
              <span class="pow-label">${this.i18n.t('bonus_peek')}</span>
            </button>
            <button class="power-chip-btn p-slow ${stormTrial ? 'is-storm-wave' : ''}" data-bonus="slow" id="btn-bonus-slow">
              <span class="pow-top">${ICONS.hourglass}<span class="power-count-badge" id="cnt-bonus-slow">0</span></span>
              <span class="pow-label">${this.i18n.t('bonus_slow')}</span>
            </button>
            <button class="power-chip-btn p-shield" data-bonus="shield" id="btn-bonus-shield">
              <span class="pow-top">${ICONS.shield}<span class="power-count-badge" id="cnt-bonus-shield">0</span></span>
              <span class="pow-label">${this.i18n.t('bonus_shield')}</span>
            </button>
            <button class="power-chip-btn p-auto" data-bonus="auto" id="btn-bonus-auto">
              <span class="pow-top">${ICONS.autoPlace}<span class="power-count-badge" id="cnt-bonus-auto">0</span></span>
              <span class="pow-label">${this.i18n.t('bonus_auto')}</span>
            </button>
          </div>

          <div class="thumb-controls-row">
            <button class="thumb-btn" id="btn-ctrl-rotate" aria-label="${this.i18n.t('rotate')}">
              ${ICONS.rotate}
              <span>${this.i18n.t('rotate')}</span>
            </button>
            <button class="thumb-btn" id="btn-ctrl-left" aria-label="${this.i18n.t('move')}">
              ${ICONS.left}
              <span>${this.i18n.t('move')}</span>
            </button>
            <button class="thumb-btn thumb-btn-place" id="btn-ctrl-place">
              ${ICONS.down}
              <span>${this.i18n.t('place')}</span>
            </button>
            <button class="thumb-btn" id="btn-ctrl-right" aria-label="${this.i18n.t('move')}">
              ${ICONS.right}
              <span>${this.i18n.t('move')}</span>
            </button>
          </div>

          <div class="dock-footer-caption">
            <span class="laurel-mini">${ICONS.laurelLeft}</span>
            <span>${this.i18n.t('build_hint_footer')}</span>
            <span class="laurel-mini">${ICONS.laurelRight}</span>
          </div>
        </footer>
      </section>
    `;

    const canvas = this.screenRoot.querySelector('#temple-canvas');
    this.renderer = new BoardRenderer(canvas, this.engine, {
      skinId: this.save.data.selectedSkin,
      maxDpr: this._dprCap || 3
    });

    this._bindGameControls(canvas);
    this._syncHud();

    // Boucle 60 FPS fluide (V4 Mémoire : sous-pas temps réel 1,00 s = 1,00 s exact + chute fluide + zéro reflow)
    this.lastFrameAt = performance.now();
    this._hudTickAcc = 0;
    const tickFrame = (now) => {
      const rawDt = Math.max(0.001, (now - this.lastFrameAt) / 1000);
      const renderDt = Math.min(0.05, rawDt);
      this.lastFrameAt = now;
      this._recordFpsFrame(now, rawDt);
      if (this.currentScreen === 'game' && this.engine && this.renderer) {
        if (!this.isPaused) {
          let rem = Math.min(1.0, rawDt);
          while (rem > 0 && !this.isPaused && this.engine.status === ENGINE_STATUS.PLAYING) {
            const step = Math.min(0.05, rem);
            this.engine.tick(step);
            rem -= step;
            if (this.engine.lastEvents && this.engine.lastEvents.length > 0) {
              this._afterEngineEvents();
            }
          }
          this._hudTickAcc += rawDt;
          if (this._hudTickAcc >= 0.12) {
            this._hudTickAcc = 0;
            this._syncLiveTimers();
          }
          this._watchFrameBudget(rawDt);
        }
        this.renderer.update(renderDt);
        this.renderer.render();
      }
      this.rafId = requestAnimationFrame(tickFrame);
    };
    this.rafId = requestAnimationFrame(tickFrame);

    // Tutoriel contextuel avant première utilisation d'une nouvelle règle ou pouvoir
    if (!reuse && lvl.tutorialId && !this.save.hasSeenTutorial(lvl.tutorialId)) {
      this.openTutorialModal(lvl.tutorialId);
    }
  }

  /**
   * Régulateur de définition : si un téléphone modeste tombe sous ~49 i/s sur 90 images,
   * la définition du canvas baisse par paliers (3× → 2× → 1,5×) pour garder la fluidité.
   */
  _watchFrameBudget(rawDt) {
    if (typeof document !== 'undefined' && document.hidden) return;
    if (!this._perfWin) this._perfWin = { sum: 0, n: 0, warm: 0, slow: 0 };
    // Ignore la 1re seconde de chaque niveau (décodage des images) pour ne jamais baisser la définition à tort
    if ((this._perfWin.warm || 0) < 60) {
      this._perfWin.warm = (this._perfWin.warm || 0) + 1;
      return;
    }
    this._perfWin.sum += Math.min(0.25, rawDt);
    this._perfWin.n++;
    if (this._perfWin.n < 90) return;
    const avg = this._perfWin.sum / this._perfWin.n;
    const slow = avg > 0.0205 ? (this._perfWin.slow || 0) + 1 : 0;
    this._perfWin = { sum: 0, n: 0, warm: 60, slow };
    // 2 fenêtres lentes consécutives (~3 s sous 49 i/s) avant de baisser d'un palier
    if (slow >= 2 && this.renderer && this.renderer.lowerQuality()) {
      this._dprCap = this.renderer.maxDpr;
      this._perfWin.slow = 0;
    }
  }

  _bindGameControls(canvas) {
    for (const id of ['#btn-game-pause', '#btn-pc-pause']) {
      this.screenRoot.querySelector(id)?.addEventListener('click', () => {
        this.audio.playSfx('ui_click');
        this.openPauseModal();
      });
    }
    for (const id of ['#btn-game-settings', '#btn-pc-settings']) {
      this.screenRoot.querySelector(id)?.addEventListener('click', () => {
        this.audio.playSfx('ui_click');
        this.openSettingsModal();
      });
    }
    for (const id of ['#btn-undo', '#btn-undo-pc']) {
      this.screenRoot.querySelector(id)?.addEventListener('click', () => this._handleUndo());
    }
    for (const id of ['#btn-restart', '#btn-restart-pc']) {
      this.screenRoot.querySelector(id)?.addEventListener('click', () => this._handleRestart());
    }
    for (const id of ['#btn-hud-shop', '#btn-hud-shop-pc']) {
      this.screenRoot.querySelector(id)?.addEventListener('click', () => {
        this.audio.playSfx('ui_click');
        this.collectionTab = 'shop';
        this.openCollectionModal();
      });
    }
    this.screenRoot.querySelector('#btn-memorize-ready')?.addEventListener('click', () => {
      if (this.engine && this.engine.skipMemorize()) {
        this.audio.playSfx('ui_click');
        this._afterEngineEvents();
      }
    });

    for (const id of ['#hud-hearts', '#hud-hearts-pc']) {
      const hEl = this.screenRoot.querySelector(id);
      if (hEl) {
        hEl.style.cursor = 'pointer';
        hEl.addEventListener('click', () => {
          this.audio.playSfx('ui_click');
          this.openLivesModal({ forced: false });
        });
      }
    }

    for (const id of ['#btn-ctrl-rotate', '#btn-ctrl-rotate-ls']) {
      this.screenRoot.querySelector(id)?.addEventListener('click', () => {
        if (this.engine.rotate(1)) {
          this.audio.playSfx('rotate');
          this._syncHud();
        }
      });
    }
    for (const id of ['#btn-ctrl-left', '#btn-ctrl-left-ls']) {
      this.screenRoot.querySelector(id)?.addEventListener('click', () => {
        if (this.engine.moveHorizontal(-1)) {
          this.audio.playSfx('move');
          this._syncHud();
        }
      });
    }
    for (const id of ['#btn-ctrl-right', '#btn-ctrl-right-ls']) {
      this.screenRoot.querySelector(id)?.addEventListener('click', () => {
        if (this.engine.moveHorizontal(1)) {
          this.audio.playSfx('move');
          this._syncHud();
        }
      });
    }
    for (const id of ['#btn-ctrl-place', '#btn-ctrl-place-ls']) {
      this.screenRoot.querySelector(id)?.addEventListener('click', () => this._handleDrop());
    }

    for (const bid of ['peek', 'slow', 'shield', 'auto']) {
      this.screenRoot.querySelector(`#btn-bonus-${bid}`)?.addEventListener('click', () => this._handleShopBonus(bid));
      this.screenRoot.querySelector(`#btn-bonus-${bid}-pc`)?.addEventListener('click', () => this._handleShopBonus(bid));
    }

    // Manipulation directe sur le plateau (tactile / souris) : cliquer une baie déplace la pierre,
    // ou choisit la cible si Poséidon / Zeus est actif !
    let dragging = false;
    canvas.addEventListener('pointerdown', (e) => {
      if (!this.engine || !this.renderer || this.isPaused) return;
      const cell = this.renderer.pixelToCell(e.clientX, e.clientY);
      if (this.engine.activePowerMode) {
        if (cell.inGridExact && this.engine.applyTargetedPower(cell.x, cell.y)) {
          this._afterEngineEvents();
        }
        return;
      }
      if (cell.inBoard) {
        dragging = true;
        if (this.engine.setHorizontalPosition(cell.x)) {
          this.audio.playSfx('move');
        }
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!dragging || !this.engine || !this.renderer || this.engine.activePowerMode) return;
      const cell = this.renderer.pixelToCell(e.clientX, e.clientY);
      if (cell.inBoard) {
        this.engine.setHorizontalPosition(cell.x);
      }
    });

    const stopDrag = () => { dragging = false; };
    canvas.addEventListener('pointerup', stopDrag);
    canvas.addEventListener('pointercancel', stopDrag);
  }

  _handleDrop() {
    if (!this.engine || this.isPaused) return;
    if (this.engine.dropActivePiece()) {
      this._afterEngineEvents();
    }
  }

  _handleUndo() {
    if (!this.engine) return;
    if (this.engine.undoStack.length > 0 && this.engine.getUndosRemaining() <= 0) {
      this.showToast(this.i18n.t('no_undos_left'));
      return;
    }
    if (this.engine.undo()) {
      this.closeModal();
      this.audio.playSfx('ui_click');
      this._syncHud();
    }
  }

  _abandonActiveRunIfPlaying() {
    if (
      this.currentScreen === 'game' &&
      this.engine &&
      this.engine.status === ENGINE_STATUS.PLAYING &&
      this.currentLevelDef
    ) {
      const res = this.save.consumeLifeForAbandon(this.currentLevelDef.id);
      if (res.consumed) {
        this.showToast(this.i18n.t('lives_lost_toast', { n: res.status.lives }));
      }
      return res;
    }
    this.save.clearLevelRun();
    return { consumed: false, status: this.save.syncLives() };
  }

  _handleRestart() {
    if (this._fin || !this.engine || !this.currentLevelDef) return;
    const lvlId = this.currentLevelDef.id;
    // Règle studio 5 vies dès le niveau 5 : Recommencer en cours de partie consomme aussi 1 vie (zéro contournement)
    if (this.engine.status === ENGINE_STATUS.PLAYING) {
      this._abandonActiveRunIfPlaying();
    }
    if (!this.save.canStartLevel(lvlId)) {
      this._syncHud();
      this.openLivesModal({ pendingLevelId: lvlId, pendingDaily: this.isDailyRun, forced: true, fromDefeat: true });
      return;
    }
    this.closeModal();
    this.save.beginLevelRun(lvlId);
    this.engine.reset();
    if (this.renderer) this.renderer.setEngine(this.engine, this.save.data.selectedSkin);
    this.audio.playSfx('ui_click');
    this._syncHud();
  }

  _handleHint() {
    if (!this.engine || this.engine.status !== ENGINE_STATUS.PLAYING) return;
    // Évite de consommer un 2e indice si un indice est déjà affiché pour cette pierre
    if (this.engine.hintGhost) {
      this.audio.playSfx('power_athena');
      return;
    }
    const reserve = this.save.data.bonusHints || 0;
    if (reserve <= 0) {
      this.showToast(this.i18n.t('no_hints_left'));
      return;
    }
    const best = findBestMove(this.engine);
    if (best) {
      this.save.data.bonusHints = Math.max(0, reserve - 1);
      this.save.save();
      this.engine.hintGhost = best;
      this.engine.hintsUsed++;
      this.audio.playSfx('power_athena');
      this._syncHud();
    }
  }

  _handlePower(powerId) {
    if (!this.engine || this.engine.status !== ENGINE_STATUS.PLAYING) return;
    const res = this.engine.triggerPower(powerId);
    if (!res.ok) {
      if (res.reason === 'no_targets') {
        this.showToast(this.i18n.t('power_no_targets'));
      }
      return;
    }
    if (res.cancelled) {
      this._syncHud();
      return;
    }
    if (powerId === 'athena') {
      this.audio.playSfx('power_athena');
      const best = findBestMove(this.engine);
      if (best) this.engine.hintGhost = best;
    } else if (powerId === 'hermes') {
      this.audio.playSfx('power_hermes');
    } else {
      this.audio.playSfx('ui_click');
    }
    this._syncHud();
  }

  /**
   * Flux publicité récompensée STRICT : vrai SDK mobile Prod (Android/iOS, npa: true) ou GamePix SDK v3 uniquement.
   * ZÉRO récompense gratuite simulée sur la version Web !
   */
  async _runRewardedAdFlow(placement) {
    if (!this.ads.isRewardedAvailable()) {
      return { rewarded: false, reason: 'sdk_unavailable', placement };
    }
    const prevPaused = this.isPaused;
    this.isPaused = true;
    const res = await this.ads.showRewarded(placement);
    if (!this.modalRoot.classList.contains('hidden') && res.rewarded) {
      this.closeModal();
    }
    this.isPaused = prevPaused && !this.modalRoot.classList.contains('hidden');
    return res;
  }

  /**
   * 4 Aides V4 en partie (stock acheté en Drachmes OU pub récompensée gratuite pour Voir le plan / Ralenti).
   */
  async _handleShopBonus(bonusId) {
    if (!this.engine || this.engine.status !== ENGINE_STATUS.PLAYING) return;
    const item = SHOP_ITEMS.find((s) => s.id === bonusId);
    if (!item) return;

    const owned = this.save.getItemCount(bonusId);

    const applyEffect = () => {
      if (bonusId === 'peek') {
        this.engine.activatePeekBlueprint(5);
        this.audio.playSfx('power_athena');
        this.showToast(this.i18n.t('plan_visible'));
      } else if (bonusId === 'slow') {
        this.engine.activateSlowMotion(20);
        this.audio.playSfx('power_hermes');
        this.showToast(this.i18n.t('slowmo_active', { s: 20 }));
      } else if (bonusId === 'shield') {
        this.engine.activateHeraShield();
        this.audio.playSfx('column_complete');
      } else if (bonusId === 'auto') {
        const best = findBestMove(this.engine);
        if (best) {
          this.engine.activateHermesAutoPlace(best);
          this._afterEngineEvents();
          return;
        }
      }
      this._afterEngineEvents();
    };

    // 1) Stock déjà possédé -> utilisation instantanée
    if (owned > 0) {
      this.save.consumeItem(bonusId);
      applyEffect();
      return;
    }

    // 2) VOIR LE PLAN ou RALENTI -> Pub récompensée (uniquement si vrai SDK dispo) OU payer avec les Drachmes du jeu
    if (item.canWatchAd && this.ads.isRewardedAvailable()) {
      const drachmas = this.save.getDrachmas();
      const canBuy = drachmas >= item.price;
      const placement = bonusId === 'peek' ? 'peek_blueprint' : 'slow_motion';
      this.openModal(`
        <div class="modal-header">
          <h2 class="modal-title">${this.i18n.t(item.titleKey)}</h2>
          <button class="marble-icon-btn modal-close-btn" id="btn-bonus-close" aria-label="${this.i18n.t('close')}">${ICONS.close}</button>
        </div>
        <div class="modal-body" style="text-align:center;">
          <p style="margin:0;">${this.i18n.t(item.descKey)}</p>
          <p style="margin:6px 0 0;font-weight:700;color:#ffe17d;">${ICONS.coin} ${drachmas} ${this.i18n.t('drachmas_label')}</p>
        </div>
        <div class="modal-actions">
          <button class="gold-cta-btn sl-btn sl-play" id="btn-bonus-buy-coins" ${canBuy ? '' : 'disabled'}>${SL_BG}<span class="sl-content">${ICONS.coin}<span>${item.price} ${this.i18n.t('drachmas_label')}</span></span></button>
          <button class="hero-cta-btn sl-btn sl-lapis" id="btn-bonus-watch-ad">${SL_BG}<span class="sl-content">${ICONS.film}<span>${this.i18n.t('second_chance_ad')}</span></span></button>
          <button class="marble-nav-btn sl-btn sl-lapis" id="btn-bonus-cancel">${SL_BG}<span class="sl-content"><span>${this.i18n.t('close')}</span></span></button>
        </div>
      `);
      this.modalRoot.querySelector('#btn-bonus-close')?.addEventListener('click', () => this.closeModal());
      this.modalRoot.querySelector('#btn-bonus-cancel')?.addEventListener('click', () => this.closeModal());
      this.modalRoot.querySelector('#btn-bonus-buy-coins')?.addEventListener('click', () => {
        const bought = this.save.buyShopItem(bonusId);
        if (bought.ok) {
          this.save.consumeItem(bonusId);
          this.closeModal();
          applyEffect();
        } else {
          this.showToast(`${this.i18n.t('shop_not_enough')} (${item.price} ${this.i18n.t('drachmas_label')})`);
        }
      });
      this.modalRoot.querySelector('#btn-bonus-watch-ad')?.addEventListener('click', async () => {
        const r = await this._runRewardedAdFlow(placement);
        if (r.rewarded) {
          this.closeModal();
          applyEffect();
        } else {
          this.showToast(this.i18n.t('ad_unavailable_notice'));
        }
      });
      return;
    }

    // 3) BOUCLIER ou POSE AUTO -> achat direct en Drachmes si solde suffisant
    const bought = this.save.buyShopItem(bonusId);
    if (bought.ok) {
      this.save.consumeItem(bonusId);
      applyEffect();
    } else {
      this.showToast(`${this.i18n.t('shop_not_enough')} (${item.price} ${this.i18n.t('drachmas_label')})`);
    }
  }

  _afterEngineEvents() {
    const events = [...(this.engine.lastEvents || [])];
    this.engine.lastEvents = [];
    if (this.renderer) this.renderer.consumeEngineEvents(events);

    for (const ev of events) {
      if (ev.type === 'drop') this.audio.playSfx('drop');
      else if (ev.type === 'motif_aligned') this.audio.playSfx('motif_aligned');
      else if (ev.type === 'column_complete') this.audio.playSfx('column_complete');
      else if (ev.type === 'power_poseidon_hit') this.audio.playSfx('power_poseidon');
      else if (ev.type === 'power_zeus_hit') this.audio.playSfx('power_zeus');
      else if (ev.type === 'blueprint_flash') this.audio.playSfx('power_athena');
      else if (ev.type === 'memory_error') {
        this.audio.playSfx('power_zeus');
        if (ev.shielded) {
          this.showToast(this.i18n.t('error_shielded'));
        } else {
          const errKey = ev.reason === 'too_high'
            ? 'error_too_high'
            : (ev.reason === 'wrong_motif' ? 'error_wrong_motif' : 'error_off_plan');
          this.showToast(this.i18n.t(errKey));
        }
      } else if (ev.type === 'victory') {
        this.audio.playSfx('victory');
        this.audio.playTrack('victoire_temple', { loop: false });
        this._fin = true;
        setTimeout(() => this._onVictory(ev.stars), 680);
      } else if (ev.type === 'defeat') {
        this._fin = true;
        setTimeout(() => this._onDefeat(ev.reason), 460);
      }
    }
    this._syncHud();
  }

  _syncLiveTimers() {
    if (!this.engine || this.currentScreen !== 'game') return;

    // 1) Bandeau flottant Phase 1 : "MÉMORISE LE PLAN · 5s"
    const memBanner = this.screenRoot.querySelector('#memorize-banner');
    if (memBanner) {
      if (this.engine.phase === ENGINE_PHASE.MEMORIZE) {
        memBanner.style.display = 'flex';
        const sec = Math.max(1, Math.ceil(this.engine.memorizeRemaining));
        const txt = this.screenRoot.querySelector('#memorize-countdown-text');
        if (txt) txt.textContent = this.i18n.t('memorize_banner', { s: sec });
      } else {
        memBanner.style.display = 'none';
      }
    }

    // 2) Indicateur PLAN : Xs / PLAN VISIBLE / RALENTI Xs
    let timerText;
    let isGoldGlow = false;
    if (this.engine.slowMoRemaining > 0) {
      timerText = this.i18n.t('slowmo_active', { s: Math.ceil(this.engine.slowMoRemaining) });
      isGoldGlow = true;
    } else if (this.engine.getBlueprintAlpha() > 0.1) {
      timerText = this.i18n.t('plan_visible');
      isGoldGlow = true;
    } else if (this.engine.autoRecallDone) {
      timerText = this.i18n.t('plan_timer', { s: '—' }).replace(/—\s*s\b/i, '—');
    } else {
      timerText = this.i18n.t('plan_timer', { s: Math.max(1, Math.ceil(this.engine.flashCountdown)) });
    }
    for (const sel of ['#hud-plan-timer', '#hud-plan-timer-pc']) {
      const box = this.screenRoot.querySelector(sel);
      if (!box) continue;
      box.classList.toggle('is-glow-active', isGoldGlow);
      const st = box.querySelector('strong');
      if (st && st.textContent !== timerText) st.textContent = timerText;
    }

    // Met en valeur les boutons bonus actifs (VOIR LE PLAN / RALENTI)
    for (const suffix of ['', '-pc']) {
      this.screenRoot.querySelector(`#btn-bonus-peek${suffix}`)?.classList.toggle('is-active', this.engine.peekRemaining > 0);
      this.screenRoot.querySelector(`#btn-bonus-slow${suffix}`)?.classList.toggle('is-active', this.engine.slowMoRemaining > 0);
    }
  }

  _syncHud() {
    if (!this.engine || this.currentScreen !== 'game') return;
    const colsDone = this.engine.getCompletedColumnsCount();
    const colsTotal = this.engine.columns.length;
    const undosRem = this.engine.getUndosRemaining();
    const drachmas = this.save.getDrachmas();

    // Règle studio 5 vies dès niveau 5 (horloge réelle) + bouclier doré d'Héra si actif
    const livesStatus = this.save.syncLives();
    const heartsHtml = this._renderGameLivesHtml(livesStatus);
    for (const sel of ['#hud-hearts .hearts-row', '#hud-hearts-pc .hearts-row']) {
      const el = this.screenRoot.querySelector(sel);
      if (el) el.innerHTML = heartsHtml;
    }

    for (const sel of ['#hud-cols-counter strong', '#hud-cols-counter-pc strong']) {
      const el = this.screenRoot.querySelector(sel);
      if (el) el.textContent = `${colsDone}/${colsTotal}`;
    }

    for (const sel of ['#hud-drachmas', '#hud-drachmas-pc']) {
      const el = this.screenRoot.querySelector(sel);
      if (el) el.textContent = String(drachmas);
    }

    for (const [btnSel, cntSel] of [['#btn-undo', '#cnt-undo'], ['#btn-undo-pc', '#cnt-undo-pc']]) {
      const undoBtn = this.screenRoot.querySelector(btnSel);
      const cntEl = this.screenRoot.querySelector(cntSel);
      if (cntEl) cntEl.textContent = String(undosRem);
      if (undoBtn) undoBtn.disabled = !this.engine.canUndo();
    }

    // 4 Aides V4 : stock possédé OU badge PUB (si vrai SDK dispo uniquement) / prix Drachmes
    const rewardedAvail = this.ads.isRewardedAvailable();
    for (const item of SHOP_ITEMS) {
      const owned = this.save.getItemCount(item.id);
      const canAd = item.canWatchAd && rewardedAvail;
      const badgeLabel = owned > 0
        ? String(owned)
        : (canAd ? `🎬 ${this.i18n.t('ad_tag')}` : `${item.price}`);
      const isAdBadge = owned <= 0 && canAd;
      const affordable = owned > 0 || canAd || drachmas >= item.price;

      for (const suffix of ['', '-pc']) {
        const btn = this.screenRoot.querySelector(`#btn-bonus-${item.id}${suffix}`);
        const cnt = this.screenRoot.querySelector(`#cnt-bonus-${item.id}${suffix}`);
        if (cnt) {
          cnt.textContent = badgeLabel;
          cnt.classList.toggle('is-ad-badge', isAdBadge);
        }
        if (btn) {
          btn.disabled = !affordable;
        }
      }
    }

    this._syncLiveTimers();
  }

  // ==================== ÉCRANS RÉSULTAT (VICTOIRE / DÉFAITE) ====================
  async _onVictory(stars) {
    const lvl = this.currentLevelDef;
    const { unlockedSeal, earnedDrachmas } = this.save.recordVictory(lvl, stars, {
      mistakes: this.engine ? this.engine.mistakesCount : 0,
      isDaily: this.isDailyRun,
    });
    if (this.isDailyRun) {
      this.save.markDailyChallengeDone();
    }
    this._syncHud();

    // Interstitielle éventuelle uniquement entre niveaux et au max après 3 niveaux terminés
    if (!([2, 19, 49].includes(storeReview.getState().wins)) /* étoiles ce tour-ci : pas de pub */) await this.ads.maybeShowInterstitialAfterVictory();

    const hasNext = !this.isDailyRun && lvl.id < 100;
    this._fin = false;
    this.openModal(`
      <div class="modal-header modal-header-victory">
        <span class="laurel-svg">${ICONS.laurelLeft}</span>
        <h2 class="modal-title gold-relief-text">${this.i18n.t('victory_title')}</h2>
        <span class="laurel-svg">${ICONS.laurelRight}</span>
      </div>
      <div class="modal-body" style="text-align:center;">
        <div class="stars-display">
          ${[1, 2, 3].map((n) => `
            <span class="star-slot ${n <= stars ? 'is-lit' : 'is-dim'}">
              <img class="star-3d-img" src="assets/sprites/star_gold_3d.webp" alt="★" />
            </span>
          `).join('')}
        </div>
        <p style="margin:0;">${this.i18n.t('victory_sub')}</p>
        <div class="reward-banner drachmas-earned-banner">
          ${ICONS.coin}
          <span>${this.i18n.t('drachmas_earned', { n: earnedDrachmas })}</span>
        </div>
        ${unlockedSeal ? `<div class="reward-banner">${this.i18n.t('seal_unlocked')} • ${this.i18n.t('story_unlocked')}</div>` : ''}
      </div>
      <div class="modal-actions">
        ${hasNext ? `<button class="gold-cta-btn sl-btn sl-play" id="btn-vic-next">${SL_BG}<span class="sl-content">${this.i18n.t('next_level')} (${lvl.id + 1})</span></button>` : ''}
        <div class="modal-actions-row">
          <button class="marble-nav-btn sl-btn sl-lapis sl-compact" id="btn-vic-replay">${SL_BG}<span class="sl-content">${ICONS.restart}<span>${this.i18n.t('retry')}</span></span></button>
          <button class="marble-nav-btn sl-btn sl-lapis sl-compact" id="btn-vic-map">${SL_BG}<span class="sl-content">${ICONS.map}<span>${this.i18n.t('map_btn')}</span></span></button>
        </div>
      </div>
    `);

    this.modalRoot.querySelector('#btn-vic-next')?.addEventListener('click', () => {
      this.startLevel(lvl.id + 1, { daily: false });
    });
    this.modalRoot.querySelector('#btn-vic-replay')?.addEventListener('click', () => {
      this.startLevel(lvl.id, { daily: this.isDailyRun });
    });
    this.modalRoot.querySelector('#btn-vic-map')?.addEventListener('click', () => this.showMap());
    storeReview.recordVictory().catch(() => {});
  }

  _onDefeat(reason) {
    this._fin = false;
    const lvlId = this.currentLevelDef ? this.currentLevelDef.id : 1;
    // Règle permanente 5 vies dès niveau 5 : -1 vie sur vraie défaite uniquement (niv 1-4 libres, pause/quitter gratuit, 0 Drachme sur défaite)
    const lifeRes = this.save.consumeLifeForDefeat(lvlId);
    this._syncHud();

    const isWrongPlacement = reason === 'wrong_placement';
    const wrongErr = this.engine?.lastWrongPlacementError || 'off_plan';
    const msgKey = isWrongPlacement
      ? (wrongErr === 'too_high' ? 'error_too_high' : (wrongErr === 'wrong_motif' ? 'error_wrong_motif' : 'error_off_plan'))
      : (reason === 'no_hearts'
        ? 'defeat_no_hearts'
        : (reason === 'ceiling_blocked' ? 'defeat_ceiling' : 'defeat_out_of_stones'));

    // À 0/5 vie (niveau >= 5 et pas de pass illimité) -> fenêtre 3D sculptée 0/5 vies !
    if (lvlId >= LIVES_START_LEVEL && !lifeRes.status.isUnlimited && lifeRes.status.lives <= 0) {
      this.openLivesModal({
        pendingLevelId: lvlId,
        pendingDaily: this.isDailyRun,
        forced: true,
        fromDefeat: true,
        defeatMsgKey: msgKey
      });
      return;
    }

    const pierre = this.engine.activePiece || this.engine.queue[0];
    const jouable = !isWrongPlacement || this.engine.getAllLegalPlacements(pierre)
      .some((p) => !this.engine.evaluateMemoryError(p.cells));
    const rewardedAvail = jouable && this.ads.isRewardedAvailable();
    const drachmas = this.save.getDrachmas();
    const retryCost = 60;
    const canBuyRetry = drachmas >= retryCost;
    const canUndoNow = this.engine.canUndo() && !isWrongPlacement && reason !== 'no_hearts';
    const undosLeft = this.engine.getUndosRemaining();
    const lifeNoteHtml = lifeRes.consumed
      ? `<div class="reward-banner lives-lost-banner">${ICONS.heart}<span>${this.i18n.t('lives_lost_toast', { n: lifeRes.status.lives })}</span></div>`
      : '';
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('defeat_title')}</h2>
      </div>
      <div class="modal-body" style="text-align:center;">
        <p style="margin:0;">${this.i18n.t(msgKey)}</p>
        ${lifeNoteHtml}
      </div>
      <div class="modal-actions">
        ${isWrongPlacement && rewardedAvail ? `<button class="gold-cta-btn sl-btn sl-play" id="btn-def-ad">${SL_BG}<span class="sl-content">${ICONS.film}<span>${this.i18n.t('second_chance_ad')}</span></span></button>` : ''}
        ${isWrongPlacement && jouable ? `<button class="hero-cta-btn sl-btn sl-lapis" id="btn-def-buy-retry" ${canBuyRetry ? '' : 'disabled'}>${SL_BG}<span class="sl-content">${ICONS.coin}<span>${this.i18n.t('retry')} • ${retryCost} ${this.i18n.t('drachmas_label')}</span></span></button>` : ''}
        <button class="${isWrongPlacement ? 'marble-nav-btn sl-btn sl-lapis' : 'gold-cta-btn sl-btn sl-play'}" id="btn-def-retry">${SL_BG}<span class="sl-content">${ICONS.restart}<span>${this.i18n.t('restart')}</span></span></button>
        ${canUndoNow ? `<button class="marble-nav-btn sl-btn sl-lapis" id="btn-def-undo">${SL_BG}<span class="sl-content">${ICONS.undo}<span>${this.i18n.t('undo')} (${undosLeft})</span></span></button>` : ''}
        ${!isWrongPlacement && rewardedAvail ? `<button class="hero-cta-btn sl-btn sl-lapis" id="btn-def-ad">${SL_BG}<span class="sl-content">${ICONS.film}<span>${this.i18n.t('second_chance_ad')}</span></span></button>` : ''}
        <button class="marble-nav-btn sl-btn sl-lapis" id="btn-def-map">${SL_BG}<span class="sl-content">${ICONS.map}<span>${this.i18n.t('map_btn')}</span></span></button>
      </div>
    `);

    this.modalRoot.querySelector('#btn-def-retry')?.addEventListener('click', () => this._handleRestart());
    this.modalRoot.querySelector('#btn-def-undo')?.addEventListener('click', () => this._handleUndo());
    this.modalRoot.querySelector('#btn-def-map')?.addEventListener('click', () => this.showMap());
    this.modalRoot.querySelector('#btn-def-buy-retry')?.addEventListener('click', () => {
      if (this.save.getDrachmas() < retryCost) {
        this.showToast(`${this.i18n.t('shop_not_enough')} (${retryCost} ${this.i18n.t('drachmas_label')})`);
        return;
      }
      this.save.addDrachmas(-retryCost);
      this.audio.playSfx('ui_click');
      this.engine.retryActivePieceFromTop();
      this.closeModal();
      this._syncHud();
      this.showToast(this.i18n.t('plan_visible'));
    });
    this.modalRoot.querySelector('#btn-def-ad')?.addEventListener('click', async () => {
      const r = await this._runRewardedAdFlow('second_chance');
      if (r.rewarded) {
        this.engine.retryActivePieceFromTop();
        this.closeModal();
        this._syncHud();
        this.showToast(this.i18n.t('plan_visible'));
      } else {
        this.showToast(this.i18n.t('ad_unavailable_notice'));
      }
    });
  }

  // ==================== FENÊTRE 3D SCULPTÉE VIES (5 VIES / 0/5 VIE) ====================
  openLivesModal(ctx = {}) {
    const {
      pendingLevelId = null,
      pendingDaily = false,
      forced = false,
      fromDefeat = false,
      defeatMsgKey = null
    } = ctx;
    const st = this.save.syncLives();
    const drachmas = this.save.getDrachmas();
    const rewardedAvail = this.ads.isRewardedAvailable();
    const isEmpty = !st.isUnlimited && st.lives <= 0;
    const canBuyOne = !st.isUnlimited && st.lives < st.maxLives && drachmas >= LIFE_BUY_COST;
    const canBuyPass = drachmas >= LIFE_PASS_2H_COST;
    const canGift = st.canClaimDailyGift;
    const canWatchAd = !st.isUnlimited && st.lives < st.maxLives && rewardedAvail;

    const heartsIconsHtml = Array.from({ length: st.maxLives }, (_, i) =>
      `<span class="lives-modal-heart ${st.isUnlimited || i < st.lives ? 'is-full' : 'is-empty'}">${st.isUnlimited || i < st.lives ? ICONS.heart : ICONS.heartEmpty}</span>`
    ).join('');

    let countdownText;
    if (st.isUnlimited) {
      countdownText = this.i18n.t('lives_unlimited_active', { t: this._formatDurationMs(st.unlimitedRemainingMs) });
    } else if (st.lives >= st.maxLives) {
      countdownText = this.i18n.t('lives_full_status');
    } else {
      countdownText = this.i18n.t('lives_next_in', { t: this._formatDurationMs(st.msUntilNextLife) });
    }

    const titleText = isEmpty ? this.i18n.t('lives_modal_title') : this.i18n.t('lives_modal_info_title');

    this.openModal(`
      <div class="modal-header modal-header-lives">
        <h2 class="modal-title gold-relief-text">${titleText}</h2>
        ${!fromDefeat ? `<button class="marble-icon-btn" id="btn-lives-close" style="width:34px;height:34px;" aria-label="${this.i18n.t('close')}">${ICONS.close}</button>` : ''}
      </div>
      <div class="modal-body lives-modal-body" data-modal="lives">
        ${defeatMsgKey ? `<p class="lives-defeat-reason">${this.i18n.t(defeatMsgKey)}</p>` : ''}
        <div class="lives-modal-hearts-row" id="lives-modal-hearts" data-lives="${st.lives}">
          ${heartsIconsHtml}
          <strong class="lives-modal-ratio">${st.isUnlimited ? '∞' : `${st.lives}/${st.maxLives}`}</strong>
        </div>
        <div class="reward-banner lives-timer-banner">
          ${ICONS.hourglass}
          <span id="lives-modal-countdown">${countdownText}</span>
        </div>
        <div class="lives-balance-line">
          <span>${ICONS.coin}<strong>${drachmas}</strong> ${this.i18n.t('drachmas_label')}</span>
        </div>
        <p class="lives-rule-note">${this.i18n.t('lives_modal_desc')}</p>
      </div>
      <div class="modal-actions lives-modal-actions">
        <button class="gold-cta-btn sl-btn sl-play lives-action-btn" id="btn-lives-gift" ${canGift ? '' : 'disabled'}>
          ${SL_BG}
          <span class="sl-content">${ICONS.gift}<span>${canGift ? this.i18n.t('lives_gift_btn') : this.i18n.t('lives_gift_claimed')}</span></span>
        </button>
        ${canWatchAd ? `
          <button class="hero-cta-btn sl-btn sl-lapis lives-action-btn" id="btn-lives-ad">
            ${SL_BG}
            <span class="sl-content">${ICONS.film}<span>${this.i18n.t('lives_ad_btn')}</span></span>
          </button>
        ` : ''}
        <div class="modal-actions-row">
          <button class="marble-nav-btn sl-btn sl-lapis sl-compact" id="btn-lives-buy-1" ${canBuyOne ? '' : 'disabled'}>
            ${SL_BG}
            <span class="sl-content">${ICONS.coin}<span>${this.i18n.t('lives_buy_one_btn')}</span></span>
          </button>
          <button class="marble-nav-btn sl-btn sl-lapis sl-compact" id="btn-lives-buy-pass" ${canBuyPass ? '' : 'disabled'}>
            ${SL_BG}
            <span class="sl-content">${ICONS.coin}<span>${this.i18n.t('lives_buy_pass_btn')}</span></span>
          </button>
        </div>
        ${fromDefeat || (forced && pendingLevelId) ? `
          <button class="marble-nav-btn sl-btn sl-lapis" id="btn-lives-map">
            ${SL_BG}
            <span class="sl-content">${ICONS.map}<span>${this.i18n.t('map_btn')}</span></span>
          </button>
        ` : ''}
      </div>
    `);

    this._livesModalCtx = { pendingLevelId, pendingDaily, forced, fromDefeat, defeatMsgKey };

    const afterLifeAcquired = (toastMsg) => {
      this.audio.playSfx('column_complete');
      this.closeModal();
      if (pendingLevelId && this.save.canStartLevel(pendingLevelId)) {
        this.startLevel(pendingLevelId, { daily: pendingDaily });
        this.showToast(toastMsg);
      } else {
        if (this.currentScreen === 'game') this._syncHud();
        else if (this.currentScreen === 'home') this.showHome();
        this.showToast(toastMsg);
      }
    };

    this.modalRoot.querySelector('#btn-lives-close')?.addEventListener('click', () => this.closeModal());
    this.modalRoot.querySelector('#btn-lives-map')?.addEventListener('click', () => {
      this.closeModal();
      this.showMap();
    });

    this.modalRoot.querySelector('#btn-lives-gift')?.addEventListener('click', () => {
      const res = this.save.claimDailyLivesGift();
      if (res.ok) {
        afterLifeAcquired(this.i18n.t('lives_unlimited_toast', { m: 30 }));
      }
    });

    this.modalRoot.querySelector('#btn-lives-ad')?.addEventListener('click', async () => {
      const savedCtx = { ...this._livesModalCtx };
      const r = await this._runRewardedAdFlow('life_refill');
      if (r.rewarded) {
        this.save.addLife(1);
        afterLifeAcquired(this.i18n.t('lives_gained_toast'));
      } else {
        this.showToast(this.i18n.t('ad_unavailable_notice'));
        this.openLivesModal(savedCtx);
      }
    });

    this.modalRoot.querySelector('#btn-lives-buy-1')?.addEventListener('click', () => {
      const res = this.save.buyOneLife();
      if (res.ok) {
        afterLifeAcquired(this.i18n.t('lives_gained_toast'));
      } else if (res.reason === 'not_enough') {
        this.showToast(`${this.i18n.t('shop_not_enough')} (${LIFE_BUY_COST} ${this.i18n.t('drachmas_label')})`);
      }
    });

    this.modalRoot.querySelector('#btn-lives-buy-pass')?.addEventListener('click', () => {
      const res = this.save.buyUnlimitedPass2h();
      if (res.ok) {
        afterLifeAcquired(this.i18n.t('lives_unlimited_toast', { m: 120 }));
      } else if (res.reason === 'not_enough') {
        this.showToast(`${this.i18n.t('shop_not_enough')} (${LIFE_PASS_2H_COST} ${this.i18n.t('drachmas_label')})`);
      }
    });
  }

  // ==================== MODALES : PAUSE, TUTORIEL, AIDE, PARAMÈTRES, PLAYLIST, TRÉSORS, ÂGE/RGPD ====================
  openPauseModal() {
    if (this._fin) return;
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('pause')}</h2>
      </div>
      <div class="modal-actions">
        <button class="gold-cta-btn sl-btn sl-play" id="btn-p-resume">${SL_BG}<span class="sl-content">${this.i18n.t('resume')}</span></button>
        <button class="marble-nav-btn sl-btn sl-lapis" id="btn-p-restart">${SL_BG}<span class="sl-content">${ICONS.restart}<span>${this.i18n.t('restart')}</span></span></button>
        <button class="marble-nav-btn sl-btn sl-lapis" id="btn-p-help">${SL_BG}<span class="sl-content">${ICONS.help}<span>${this.i18n.t('help')}</span></span></button>
        <button class="marble-nav-btn sl-btn sl-lapis" id="btn-p-map">${SL_BG}<span class="sl-content">${ICONS.map}<span>${this.i18n.t('map_btn')}</span></span></button>
        <button class="marble-nav-btn sl-btn sl-lapis" id="btn-p-home">${SL_BG}<span class="sl-content"><span>${this.i18n.t('back')}</span></span></button>
      </div>
    `);
    this.modalRoot.querySelector('#btn-p-resume').addEventListener('click', () => this.closeModal());
    this.modalRoot.querySelector('#btn-p-restart').addEventListener('click', () => this._handleRestart());
    this.modalRoot.querySelector('#btn-p-help').addEventListener('click', () => this.openHelpModal());
    this.modalRoot.querySelector('#btn-p-map').addEventListener('click', () => {
      this._abandonActiveRunIfPlaying();
      this.showMap();
    });
    this.modalRoot.querySelector('#btn-p-home').addEventListener('click', () => {
      this._abandonActiveRunIfPlaying();
      this.showHome();
    });
  }

  openTutorialModal(tutoId) {
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t(`${tutoId}_title`)}</h2>
      </div>
      <div class="modal-body">
        <p style="margin:0;">${this.i18n.t(`${tutoId}_body`)}</p>
      </div>
      <div class="modal-actions">
        <button class="gold-cta-btn sl-btn sl-play" id="btn-tuto-ok">${SL_BG}<span class="sl-content">${this.i18n.t('ok')}</span></button>
      </div>
    `);
    this.modalRoot.querySelector('#btn-tuto-ok').addEventListener('click', () => {
      this.save.markTutorialSeen(tutoId);
      this.closeModal();
    });
  }

  openHelpModal() {
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('help_title')}</h2>
        <button class="marble-icon-btn" id="btn-help-close" style="width:34px;height:34px;">✕</button>
      </div>
      <div class="modal-body">
        <div class="list-card-item"><span>1. ${this.i18n.t('help_rule_1')}</span></div>
        <div class="list-card-item"><span>2. ${this.i18n.t('help_rule_2')}</span></div>
        <div class="list-card-item"><span>3. ${this.i18n.t('help_rule_3')}</span></div>
        <div class="list-card-item"><span>4. ${this.i18n.t('help_rule_4')}</span></div>
        <div class="reward-banner" style="font-size:0.74rem;">${this.i18n.t('help_controls_pc')}</div>
      </div>
      <div class="modal-actions">
        <button class="gold-cta-btn sl-btn sl-play" id="btn-help-ok">${SL_BG}<span class="sl-content">${this.i18n.t('ok')}</span></button>
      </div>
    `);
    this.modalRoot.querySelector('#btn-help-close').addEventListener('click', () => this.closeModal());
    this.modalRoot.querySelector('#btn-help-ok').addEventListener('click', () => this.closeModal());
  }

  openSettingsModal(focusLang = false) {
    const curLang = this.i18n.getLang();
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('settings')}</h2>
        <button class="marble-icon-btn" id="btn-set-close" style="width:34px;height:34px;">✕</button>
      </div>
      <div class="modal-body">
        <div class="setting-row">
          <div class="setting-row-inline">
            <span>${this.i18n.t('settings_music')}</span>
            <strong id="val-music">${Math.round(this.audio.musicVolume * 100)}%</strong>
          </div>
          <input type="range" id="rng-music" min="0" max="100" value="${Math.round(this.audio.musicVolume * 100)}" />
        </div>
        <div class="setting-row">
          <div class="setting-row-inline">
            <span>${this.i18n.t('settings_sfx')}</span>
            <strong id="val-sfx">${Math.round(this.audio.sfxVolume * 100)}%</strong>
          </div>
          <input type="range" id="rng-sfx" min="0" max="100" value="${Math.round(this.audio.sfxVolume * 100)}" />
        </div>
        <label class="setting-row setting-row-inline" style="cursor:pointer;">
          <span>${this.i18n.t('settings_calm_mode')}</span>
          <input type="checkbox" id="chk-calm" ${this.save.data.calmMode ? 'checked' : ''} />
        </label>
        <div class="setting-row">
          <span>${this.i18n.t('settings_language')} (${SUPPORTED_LANGUAGES.length})</span>
          <div class="lang-grid" id="lang-grid">
            ${SUPPORTED_LANGUAGES.map((l) => `
              <button class="lang-option-btn ${l.code === curLang ? 'is-selected' : ''}" data-lang="${l.code}">
                ${l.nativeName}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="modal-actions-row">
          ${!this.ads.isGamePix() ? `
            <a class="marble-nav-btn sl-btn sl-lapis sl-compact" href="${WEB_LINKS.localPrivacyPolicyUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
              ${SL_BG}<span class="sl-content"><span>${this.i18n.t('settings_privacy')}</span></span>
            </a>
          ` : ''}
        </div>
        <button class="marble-nav-btn sl-btn sl-lapis" id="btn-set-reset" style="color:#ffb4a8;">
          ${SL_BG}<span class="sl-content"><span>${this.i18n.t('settings_reset')}</span></span>
        </button>
      </div>
    `);

    this.modalRoot.querySelector('#btn-set-close').addEventListener('click', () => this.closeModal());
    this.modalRoot.querySelector('#rng-music').addEventListener('input', (e) => {
      const v = Number(e.target.value) / 100;
      this.audio.setMusicVolume(v);
      this.modalRoot.querySelector('#val-music').textContent = `${e.target.value}%`;
    });
    this.modalRoot.querySelector('#rng-sfx').addEventListener('input', (e) => {
      const v = Number(e.target.value) / 100;
      this.audio.setSfxVolume(v);
      this.modalRoot.querySelector('#val-sfx').textContent = `${e.target.value}%`;
    });
    this.modalRoot.querySelector('#chk-calm').addEventListener('change', (e) => {
      this.save.data.calmMode = e.target.checked;
      this.save.save();
      if (this.engine) this.engine.setCalmMode(e.target.checked);
    });
    this.modalRoot.querySelectorAll('.lang-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-lang');
        this.i18n.setLang(code);
        this.closeModal();
        if (this.currentScreen === 'home') this.showHome();
        else if (this.currentScreen === 'map') this.showMap();
        else if (this.currentLevelDef) {
          // Changer de langue reconstruit l'écran SANS relancer le niveau (ni vie perdue, ni recommencer gratuit)
          this.startLevel(this.currentLevelDef.id, { daily: this.isDailyRun, keepEngine: true });
        }
      });
    });
    this.modalRoot.querySelector('#btn-set-reset').addEventListener('click', () => {
      this.openResetConfirmModal();
    });
    if (focusLang) {
      this.modalRoot.querySelector('#lang-grid')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  openResetConfirmModal() {
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('settings_reset')}</h2>
        <button class="marble-icon-btn modal-close-btn" id="btn-rst-close" aria-label="${this.i18n.t('close')}">${ICONS.close}</button>
      </div>
      <div class="modal-body" style="text-align:center;">
        <p style="margin:0;">${this.i18n.t('settings_reset_confirm')}</p>
      </div>
      <div class="modal-actions">
        <div class="modal-actions-row">
          <button class="marble-nav-btn sl-btn sl-lapis sl-compact" id="btn-rst-cancel">${SL_BG}<span class="sl-content"><span>${this.i18n.t('back')}</span></span></button>
          <button class="gold-cta-btn sl-btn sl-play" id="btn-rst-ok">${SL_BG}<span class="sl-content"><span>${this.i18n.t('ok')}</span></span></button>
        </div>
      </div>
    `);
    this.modalRoot.querySelector('#btn-rst-close')?.addEventListener('click', () => this.openSettingsModal());
    this.modalRoot.querySelector('#btn-rst-cancel')?.addEventListener('click', () => this.openSettingsModal());
    this.modalRoot.querySelector('#btn-rst-ok')?.addEventListener('click', () => {
      this.save.resetProgress();
      this.showHome();
    });
  }

  openPlaylistModal() {
    const anyAvailable = MUSIC_PLAYLIST.some((t) => this.audio.isTrackAvailable(t.id));
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('playlist_title')}</h2>
        <button class="marble-icon-btn" id="btn-pl-close" style="width:34px;height:34px;">✕</button>
      </div>
      <div class="modal-body">
        ${!anyAvailable ? `<div class="reward-banner">${this.i18n.t('playlist_empty_note')}</div>` : ''}
        ${MUSIC_PLAYLIST.map((t, i) => {
          const ready = this.audio.isTrackAvailable(t.id);
          const playing = ready && this.audio.currentTrackId === t.id && this.audio.currentAudio && !this.audio.currentAudio.paused;
          return `
            <div class="list-card-item">
              <span>${i + 1}. ${this.i18n.t(t.titleKey)}</span>
              <button class="hud-tool-btn" data-track="${t.id}" ${!ready ? 'disabled' : ''}>
                ${playing ? this.i18n.t('playlist_playing') : (ready ? this.i18n.t('playlist_ready') : this.i18n.t('playlist_pending'))}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `);
    this.modalRoot.querySelector('#btn-pl-close').addEventListener('click', () => this.closeModal());
    this.modalRoot.querySelectorAll('[data-track]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await this.audio.playTrack(btn.getAttribute('data-track'));
        this.openPlaylistModal();
      });
    });
  }

  openCollectionModal(initialTab = null) {
    if (initialTab) this.collectionTab = initialTab;
    const tab = this.collectionTab || 'shop';
    const totalStars = this.save.getTotalStars();
    const drachmas = this.save.getDrachmas();
    let contentHtml = '';

    if (tab === 'shop') {
      contentHtml = `
        <div class="shop-balance-bar">
          <span class="shop-balance-left">${ICONS.coin}<strong>${drachmas}</strong><span>${this.i18n.t('drachmas_label')}</span></span>
          <span class="shop-balance-stars">${totalStars} ★</span>
        </div>
        ${SHOP_ITEMS.map((item) => {
          const owned = this.save.getItemCount(item.id);
          const canBuy = drachmas >= item.price;
          return `
            <div class="shop-item-card">
              <div class="shop-item-main">
                <div class="shop-item-icon">${ICONS[item.icon] || ICONS.eye}</div>
                <div class="shop-item-info">
                  <div class="shop-item-title-row">
                    <strong>${this.i18n.t(item.titleKey)}</strong>
                    <span class="shop-owned-pill">${this.i18n.t('shop_owned', { n: owned })}</span>
                  </div>
                  <div class="shop-item-desc">${this.i18n.t(item.descKey)}</div>
                </div>
              </div>
              <div class="shop-item-actions">
                <button class="hud-tool-btn shop-buy-btn" data-shop-buy="${item.id}" ${!canBuy ? 'disabled' : ''}>
                  ${ICONS.coin}<span>${this.i18n.t('shop_buy', { price: item.price })}</span>
                </button>
                ${item.canWatchAd && this.ads.isRewardedAvailable() ? `
                  <button class="hud-tool-btn shop-ad-btn" data-shop-ad="${item.id}">
                    ${ICONS.film}<span>+1 ${this.i18n.t('ad_tag')}</span>
                  </button>
                ` : ''}
              </div>
            </div>
          `;
        }).join('')}
      `;
    } else if (tab === 'seals') {
      contentHtml = REGIONS.map((r) => {
        const has = this.save.data.seals.includes(`seal_region_${r.id}`);
        return `
          <div class="list-card-item">
            <span>${r.id}. ${this.i18n.t(`r${r.id}_name`)}</span>
            <strong style="color:${has ? '#ffd966' : '#8598b0'}">${has ? '✓' : '—'}</strong>
          </div>
        `;
      }).join('');
    } else if (tab === 'stories') {
      contentHtml = [0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
        const unlocked = idx === 0 || this.save.data.storiesUnlocked.includes(idx);
        return `
          <div class="list-card-item" style="flex-direction:column;align-items:flex-start;">
            <strong style="color:#ffd86b;">${idx === 0 ? this.i18n.t('game_title') : this.i18n.t(`r${idx}_name`)}</strong>
            <span style="font-size:0.78rem;opacity:${unlocked ? 1 : 0.55};">
              ${unlocked ? this.i18n.t(`story_${idx}`) : '•••'}
            </span>
          </div>
        `;
      }).join('');
    } else {
      contentHtml = MARBLE_SKINS.map((s) => {
        const unlocked = this.save.isSkinUnlocked(s.id);
        const active = this.save.data.selectedSkin === s.id;
        return `
          <div class="list-card-item">
            <span style="display:flex;align-items:center;gap:8px;">
              <i style="width:18px;height:18px;border-radius:50%;background:${s.accent};display:inline-block;border:1.5px solid #fff;"></i>
              <span>${this.i18n.t(`skin_${s.id}`)}</span>
            </span>
            <button class="hud-tool-btn" data-skin="${s.id}" ${!unlocked ? 'disabled' : ''}>
              ${active ? this.i18n.t('skin_active') : (unlocked ? this.i18n.t('skin_select') : this.i18n.t('skin_locked', { stars: s.unlockStars }))}
            </button>
          </div>
        `;
      }).join('');
    }

    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('collection_title')}</h2>
        <button class="marble-icon-btn" id="btn-col-close" style="width:34px;height:34px;">✕</button>
      </div>
      <div class="tabs-row tabs-row-4">
        <button class="tab-btn ${tab === 'shop' ? 'is-active' : ''}" data-tab="shop">${this.i18n.t('shop_tab')}</button>
        <button class="tab-btn ${tab === 'seals' ? 'is-active' : ''}" data-tab="seals">${this.i18n.t('seals_tab')}</button>
        <button class="tab-btn ${tab === 'stories' ? 'is-active' : ''}" data-tab="stories">${this.i18n.t('stories_tab')}</button>
        <button class="tab-btn ${tab === 'skins' ? 'is-active' : ''}" data-tab="skins">${this.i18n.t('skins_tab')}</button>
      </div>
      <div class="modal-body">${contentHtml}</div>
    `);

    const syncAfterClose = () => {
      this.closeModal();
      if (this.currentScreen === 'game') this._syncHud();
      else if (this.currentScreen === 'home') this.showHome();
    };
    this.modalRoot.querySelector('#btn-col-close').addEventListener('click', syncAfterClose);

    this.modalRoot.querySelectorAll('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        this.collectionTab = b.getAttribute('data-tab');
        this.openCollectionModal();
      });
    });

    this.modalRoot.querySelectorAll('[data-shop-buy]').forEach((b) => {
      b.addEventListener('click', () => {
        const sid = b.getAttribute('data-shop-buy');
        const res = this.save.buyShopItem(sid);
        if (res.ok) {
          this.audio.playSfx('column_complete');
          if (this.currentScreen === 'game') this._syncHud();
          this.openCollectionModal('shop');
        } else {
          this.showToast(this.i18n.t('shop_not_enough'));
        }
      });
    });

    this.modalRoot.querySelectorAll('[data-shop-ad]').forEach((b) => {
      b.addEventListener('click', async () => {
        const sid = b.getAttribute('data-shop-ad');
        const r = await this._runRewardedAdFlow(`shop_${sid}`);
        if (r.rewarded) {
          this.save.addItem(sid, 1);
          this.audio.playSfx('column_complete');
          if (this.currentScreen === 'game') this._syncHud();
          this.openCollectionModal('shop');
        } else {
          this.showToast(this.i18n.t('ad_unavailable_notice'));
        }
      });
    });

    this.modalRoot.querySelectorAll('[data-skin]').forEach((b) => {
      b.addEventListener('click', () => {
        const sid = b.getAttribute('data-skin');
        if (this.save.isSkinUnlocked(sid)) {
          this.save.data.selectedSkin = sid;
          this.save.save();
          if (this.renderer) this.renderer.setSkin(sid);
          this.openCollectionModal('skins');
        }
      });
    });
  }

  openOfferingModal() {
    const canClaim = this.save.canClaimDailyOffering();
    const curStreak = this.save.data.dailyStreakDay || 0;
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('offering_title')}</h2>
        <button class="marble-icon-btn" id="btn-off-close" style="width:34px;height:34px;">✕</button>
      </div>
      <div class="modal-body">
        <div class="offering-days-grid">
          ${[1, 2, 3, 4, 5, 6, 7].map((d) => {
            const coins = d === 7 ? 60 : (15 + d * 5);
            return `
              <div class="offering-day-card ${d <= curStreak ? 'is-claimed' : ''}">
                <div>${this.i18n.t('offering_day', { day: d })}</div>
                <strong style="color:#ffd86b;">+${coins}</strong>
                <div style="font-size:0.62rem;color:#c9d9ee;">${d === 7 ? '+1 ×4' : '+1 ★'}</div>
              </div>
            `;
          }).join('')}
        </div>
        ${!canClaim ? `<div class="reward-banner">${this.i18n.t('offering_claimed')}</div>` : ''}
      </div>
      <div class="modal-actions">
        ${canClaim ? `<button class="gold-cta-btn sl-btn sl-play" id="btn-off-claim">${SL_BG}<span class="sl-content">${this.i18n.t('offering_claim')}</span></button>` : ''}
      </div>
    `);
    this.modalRoot.querySelector('#btn-off-close').addEventListener('click', () => {
      this.closeModal();
      if (this.currentScreen === 'home') this.showHome();
    });
    this.modalRoot.querySelector('#btn-off-claim')?.addEventListener('click', () => {
      const reward = this.save.claimDailyOffering();
      this.audio.playSfx('column_complete');
      this.openOfferingModal();
      if (reward) {
        this.showToast(this.i18n.t('drachmas_earned', { n: reward.rewardDrachmas }));
      }
    });
  }

  openAgeGateModal() {
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('age_title')}</h2>
      </div>
      <div class="modal-body">
        <p style="margin:0;">${this.i18n.t('age_desc')}</p>
      </div>
      <div class="modal-actions">
        <button class="marble-nav-btn sl-btn sl-lapis" data-age="under13">${SL_BG}<span class="sl-content"><span>${this.i18n.t('age_under13')}</span></span></button>
        <button class="marble-nav-btn sl-btn sl-lapis" data-age="13_15">${SL_BG}<span class="sl-content"><span>${this.i18n.t('age_13_15')}</span></span></button>
        <button class="gold-cta-btn sl-btn sl-play" data-age="16_plus">${SL_BG}<span class="sl-content">${this.i18n.t('age_16_plus')}</span></button>
      </div>
    `);
    this.modalRoot.querySelectorAll('[data-age]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = btn.getAttribute('data-age');
        this.ads.setAgeGroup(g);
        if (this.ads.needsConsentGate()) this.openRgpdModal();
        else this.closeModal();
      });
    });
  }

  openRgpdModal() {
    this.openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${this.i18n.t('rgpd_title')}</h2>
      </div>
      <div class="modal-body">
        <p style="margin:0;">${this.i18n.t('rgpd_desc')}</p>
      </div>
      <div class="modal-actions">
        <button class="gold-cta-btn sl-btn sl-play" id="btn-rgpd-pers">${SL_BG}<span class="sl-content">${this.i18n.t('rgpd_personalized')}</span></button>
        <button class="marble-nav-btn sl-btn sl-lapis" id="btn-rgpd-nonpers">${SL_BG}<span class="sl-content"><span>${this.i18n.t('rgpd_non_personalized')}</span></span></button>
      </div>
    `);
    this.modalRoot.querySelector('#btn-rgpd-pers').addEventListener('click', () => {
      this.ads.setAdConsent('personalized');
      this.closeModal();
    });
    this.modalRoot.querySelector('#btn-rgpd-nonpers').addEventListener('click', () => {
      this.ads.setAdConsent('non_personalized');
      this.closeModal();
    });
  }
}

// Exposé proprement pour notre robot de test Chrome headless
window.__COLONNES_APP__ = new ColonnesApp();
