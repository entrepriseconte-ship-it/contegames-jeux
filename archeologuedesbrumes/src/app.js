// L’Archéologue des Brumes — Contrôleur Principal du Jeu (Accueil, Carte 100 sites, Fouille 60 FPS, Collection, Audio)
// CONTE GAMES STUDIO — com.contegames.archeologuedesbrumes

import {
  CHAPTERS,
  RELICS_CATALOG,
  RELIC_BY_ID,
  EXPEDITION_TOOLS,
  BRUSH_SKINS,
  getChapterForLevel
} from './core/constants.js';
import { SaveManager, LIVES_CONFIG } from './core/saveManager.js';
import { DigEngine } from './core/engine.js';
import { LEVELS_100 } from './data/levels100.js';
import { BoardRenderer, HomeAmbientRenderer, VictoryConfettiRenderer, preloadBoardAssets } from './render/boardRenderer.js';
import { AudioManager, MUSIC_PLAYLIST } from './audio/audioManager.js';
import { I18nManager, SUPPORTED_LANGUAGES } from './i18n/i18n.js';
import { ICONS } from './ui/icons.js';
import { renderCampaignMap } from './ui/mapView.js';
import { installTextFit, fitTexts } from './ui/textFit.js';
import { PerfMeter } from './core/perfMeter.js';


function slBtnHtml(variant, idAttr, innerHtml, extraClass = '') {
  const idPart = idAttr ? `id="${idAttr}"` : '';
  return `<button class="sl-btn ${variant} ${extraClass}" ${idPart}>
    <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
    <span class="sl-content">${innerHtml}</span>
  </button>`;
}

function ornateModalHtml(title, bodyHtml, footerHtml = '') {
  return `<div class="modal-card-wrap">
    <div class="ornate-panel ornate-panel-stone">
      <div class="panel-slice-top" aria-hidden="true"></div>
      <div class="panel-slice-mid">
        <div class="modal-inner-content">
          ${title ? `<h2 class="modal-title gold-relief-text">${title}</h2>` : ''}
          <div class="modal-body-scroll">
            ${bodyHtml}
          </div>
          ${footerHtml ? `<div class="modal-footer-slot">${footerHtml}</div>` : ''}
        </div>
      </div>
      <div class="panel-slice-bot" aria-hidden="true"></div>
    </div>
  </div>`;
}

export class ArcheologueApp {
  constructor() {
    this.save = new SaveManager();
    this.i18n = new I18nManager(this.save);
    this.audio = new AudioManager(this.save);

    this.screenRoot = document.getElementById('screen-root');
    this.modalRoot = document.getElementById('modal-root');
    this.toastRoot = document.getElementById('toast-root');
    this.backdropEl = document.getElementById('desktop-backdrop');

    this.currentView = 'home'; // 'home' | 'map' | 'game'
    this.selectedMapChapterId = null;
    this.activeLevel = null;
    this.isDailyMode = false;
    this.engine = null;
    this.renderer = null;
    this.homeAmbient = null;
    this.victoryConfetti = null;
    this.victoryRafId = null;
    this.rafId = null;
    this._endModalTimer = null;
    this.lastFrameTs = 0;
    this.showKbCursor = false;
    this.fpsSamples = [];
    this.fpsWindowFrames = 0;
    this.fpsWindowStart = 0;
    this.endHandledForSession = false;

    this.perf = new PerfMeter();
    this._hud = {};
    this._lowFpsStreak = 0;
    this._highFpsStreak = 0;
    this._levelBootTs = 0;
    this._resizeRafId = null;
    this._startToken = 0;
    this._assetsReady = true;
    this._livesModalTimer = null;
    this._lastLivesTickSec = -1;
    this._wasLandscape = typeof window !== 'undefined' && window.innerWidth > window.innerHeight;

    this._bindGlobalEvents();
    this._bindAudioLifecycleGates();
    installTextFit([this.screenRoot, this.modalRoot, this.toastRoot]);
    this.i18n.applyDocumentDirection();
  }

  _bindAudioLifecycleGates() {
    if (typeof window === 'undefined') return;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.audio.pauseForGate('visibility');
      else this.audio.resumeFromGate('visibility');
    });
    window.addEventListener('pagehide', () => this.audio.pauseForGate('pagehide'));
    window.addEventListener('pageshow', () => this.audio.resumeFromGate('pagehide'));
    window.addEventListener('blur', () => this.audio.pauseForGate('blur'));
    window.addEventListener('focus', () => this.audio.resumeFromGate('blur'));

    // Master Audio Gate GamePix SDK v3 (soundOff / soundOn / pause / resume)
    const gateApi = {
      pause: () => {
        this.audio.pauseForGate('gamepix_pause');
        if (this.currentView === 'game' && this.engine && !this.engine.paused) {
          this.engine.setPaused(true);
        }
      },
      resume: () => {
        this.audio.resumeFromGate('gamepix_pause');
      },
      soundOff: () => this.audio.pauseForGate('gamepix_sound'),
      soundOn: () => this.audio.resumeFromGate('gamepix_sound'),
      isGated: () => this.audio.isGated()
    };
    window.__ARCHEOLOGUE_AUDIO_GATE__ = gateApi;
    window.addEventListener('gamepix:pause', gateApi.pause);
    window.addEventListener('gamepix:resume', gateApi.resume);
    window.addEventListener('gamepix:soundOff', gateApi.soundOff);
    window.addEventListener('gamepix:soundOn', gateApi.soundOn);
    if (window.GamePix) {
      try {
        if (typeof window.GamePix.onPause === 'function') window.GamePix.onPause(gateApi.pause);
        if (typeof window.GamePix.onResume === 'function') window.GamePix.onResume(gateApi.resume);
        if (typeof window.GamePix.onSoundOff === 'function') window.GamePix.onSoundOff(gateApi.soundOff);
        if (typeof window.GamePix.onSoundOn === 'function') window.GamePix.onSoundOn(gateApi.soundOn);
      } catch {}
    }
  }

  _bindGlobalEvents() {
    window.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });

    window.addEventListener('keydown', (e) => {
      if (this.currentView !== 'game' || !this.engine) return;
      const modalOpen = !this.modalRoot.classList.contains('hidden');
      if (modalOpen) return;

      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        e.preventDefault();
        this._togglePause();
        return;
      }
      if (this.engine.paused) return;

      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        this.showKbCursor = true;
        this.engine.moveCursor(-1, 0);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        this.showKbCursor = true;
        this.engine.moveCursor(1, 0);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === 'q' || e.key === 'Q') {
        e.preventDefault();
        this.showKbCursor = true;
        this.engine.moveCursor(0, -1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        this.showKbCursor = true;
        this.engine.moveCursor(0, 1);
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (this.engine.phase === 'observe') {
          this.engine.skipObserve();
        } else if (this.engine.phase === 'dig') {
          this._performDig(this.engine.cursor.r, this.engine.cursor.c);
        }
      }
    });

    window.addEventListener('resize', () => {
      if (this.currentView === 'game' && this.renderer) {
        this._resizeGameCanvas();
      } else if (this.currentView === 'home' && this.homeAmbient) {
        const hr = this.screenRoot.getBoundingClientRect();
        this.homeAmbient.resize(hr.width, hr.height);
      }
      // Téléphone tourné (debout ↔ couché) : la carte est reposée pour le nouveau format
      // (médaillons et plaques sans chevauchement). Un simple changement de hauteur ne la redessine pas.
      const landscapeNow = window.innerWidth > window.innerHeight;
      if (landscapeNow !== this._wasLandscape) {
        this._wasLandscape = landscapeNow;
        if (this.currentView === 'map' && this.modalRoot.classList.contains('hidden')) this.showMap();
      }
      fitTexts(document.body);
      if (this.victoryConfetti) {
        this.victoryConfetti.resize(window.innerWidth, window.innerHeight);
      }
    });
  }

  async init() {
    await this.audio.loadMusicManifest();
    this.showHome();
    // Préchargement silencieux des textures du plateau, des reliques du niveau courant et de son décor (0 flash au 1er niveau)
    const curLvlId = Math.min(this.save.data.highestUnlocked || 1, this.save.data.currentLevel || 1);
    const curLvl = LEVELS_100.find((l) => l.id === curLvlId) || LEVELS_100[0];
    const curCh = getChapterForLevel(curLvl.id);
    preloadBoardAssets(curLvl.relicIds, curCh.bgFile).catch(() => {});
  }

  showToast(msg) {
    if (!this.toastRoot) return;
    this.toastRoot.innerHTML = `<div class="sl-btn sl-ribbon toast-ribbon"><span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span><span class="sl-content"><span>${msg}</span></span></div>`;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      if (this.toastRoot) this.toastRoot.innerHTML = '';
    }, 2400);
  }

  _setBackdrop(bgPath, isHome = false) {
    document.body.classList.toggle('mode-home', isHome);
    document.documentElement.style.setProperty('--active-bg', `url('${bgPath}')`);
  }

  _stopLoop() {
    if (this._endModalTimer) {
      clearTimeout(this._endModalTimer);
      this._endModalTimer = null;
    }
    if (this._resizeRafId) {
      cancelAnimationFrame(this._resizeRafId);
      this._resizeRafId = null;
    }
    if (this._boardObserver) {
      this._boardObserver.disconnect();
      this._boardObserver = null;
    }
    this.endModalPending = null;
    this._resumeAfterShop = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.homeAmbient = null;
  }

  _stopVictoryConfetti() {
    if (this.victoryRafId) {
      cancelAnimationFrame(this.victoryRafId);
      this.victoryRafId = null;
    }
    this.victoryConfetti = null;
  }

  _clearLivesModalTimer() {
    if (this._livesModalTimer) {
      clearInterval(this._livesModalTimer);
      this._livesModalTimer = null;
    }
  }

  closeModal() {
    this._stopVictoryConfetti();
    this._clearLivesModalTimer();
    this.modalRoot.classList.add('hidden');
    this.modalRoot.innerHTML = '';
  }

  _formatMsClock(ms) {
    const totalSec = Math.max(0, Math.ceil((ms || 0) / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // compact = barre du haut en jeu : pendant les vies illimitées on n'affiche que « ∞ » (le temps restant se lit
  // sur l'accueil et dans la fenêtre des vies). Avec « ∞ 1:58:15 » la barre débordait et coupait le bouton pause.
  _livesBadgeText(compact = false) {
    const now = Date.now();
    if (this.save.isUnlimitedLives(now)) {
      if (compact) return '∞';
      const ms = this.save.getUnlimitedRemainingMs(now);
      if (ms >= 3600000) {
        const totalMin = Math.ceil(ms / 60000);
        return `∞ ${Math.floor(totalMin / 60)}h${String(totalMin % 60).padStart(2, '0')}`;
      }
      return `∞ ${this._formatMsClock(ms)}`;
    }
    const cur = this.save.getLives(now);
    return `${cur}/${LIVES_CONFIG.maxLives}`;
  }

  _syncLivesDisplays() {
    const text = this._livesBadgeText();
    const homeVal = this.screenRoot.querySelector('#home-lives-val');
    if (homeVal && homeVal.textContent !== text) homeVal.textContent = text;
    const hudVal = this._hudEl('hud-lives-val');
    const hudText = this._livesBadgeText(true);
    if (hudVal && hudVal.textContent !== hudText) hudVal.textContent = hudText;
    const hudCoin = this._hudEl('hud-coins');
    const cStr = String(this.save.getCoins());
    if (hudCoin && hudCoin.textContent !== cStr) hudCoin.textContent = cStr;
  }

  // ==================== ÉCRAN D’ACCUEIL ====================

  showHome() {
    this._stopLoop();
    this.currentView = 'home';
    this.closeModal();
    this._setBackdrop('assets/backgrounds/bg_home_portrait.webp', true);
    this.audio.playTrack('theme_expedition', { loop: true });

    const curLvl = Math.min(this.save.data.highestUnlocked || 1, this.save.data.currentLevel || 1);
    const stars = this.save.getTotalStars();
    const coins = this.save.getCoins();
    const langCodeShort = this.i18n.getLang().split('-')[0].toUpperCase();
    const hasUnseen = (this.save.data.unseenRelics || []).length > 0;
    const chestReady = this.save.canClaimDailyChest();
    const hideExternal = false;

    this.screenRoot.innerHTML = `
      <div class="home-shell">
        <canvas id="home-ambient-canvas" class="home-ambient-canvas" aria-hidden="true"></canvas>
        <header class="home-topbar">
          <div class="home-topbar-group">
            <button class="sq-icon-btn" id="btn-home-music" aria-label="${this.i18n.t('playlist')}">${ICONS.playlist}</button>
            <button class="sq-icon-btn" id="btn-home-mute" aria-label="Mute">${this.audio.muted ? ICONS.muted : ICONS.music}</button>
          </div>
          <div class="home-topbar-group">
            <button class="sl-btn sl-stone home-lang-pill" id="btn-home-lang">
              <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
              <span class="sl-content">${ICONS.globe}<span>${langCodeShort}</span></span>
            </button>
            <button class="sq-icon-btn" id="btn-home-help" aria-label="${this.i18n.t('help')}">${ICONS.help}</button>
            <button class="sq-icon-btn" id="btn-home-settings" aria-label="${this.i18n.t('settings')}">${ICONS.settings}</button>
          </div>
        </header>

        <div class="home-main-grid">
          <div class="home-right-col">
            <div class="home-hero-zone">
              <div class="title-cartouche-box">
                <img class="title-cartouche-bg" src="assets/ui/title_cartouche_brumes.webp" alt="" draggable="false" />
                <h1 class="home-title-h1 gold-relief-text">${this.i18n.t('game_title')}</h1>
                <div class="home-subtitle">${this.i18n.t('game_subtitle')}</div>
              </div>
              <div class="sl-btn sl-ribbon home-stats-ribbon">
                <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
                <span class="sl-content">
                  <span class="home-stat-item">${this.i18n.t('level_ratio', { cur: curLvl, max: 100 })}</span>
                  <span class="home-stat-item">${ICONS.starFull} ${stars}</span>
                  <span class="home-stat-item">${ICONS.coin} ${coins}</span>
                  <button class="home-stat-item home-lives-trigger" id="btn-home-lives" type="button" aria-label="${this.i18n.t('lives_status_title')}">${ICONS.heart}<span id="home-lives-val">${this._livesBadgeText()}</span></button>
                </span>
              </div>
            </div>

            <div class="home-actions-zone">
              ${slBtnHtml(
                'sl-jade',
                'btn-home-play',
                `${ICONS.play}<span class="gold-relief-text">${this.i18n.t('play')} · ${curLvl}</span>`,
                'home-play-btn'
              )}
            <div class="home-sec-row">
              ${slBtnHtml('sl-stone', 'btn-home-map', `${ICONS.map}<span>${this.i18n.t('map_btn')}</span>`, 'home-sec-btn')}
              ${slBtnHtml('sl-stone', 'btn-home-collection', `${ICONS.collection}<span>${this.i18n.t('collection')}</span>${hasUnseen ? '<span class="notif-dot"></span>' : ''}`, 'home-sec-btn')}
              ${slBtnHtml('sl-stone', 'btn-home-daily', `${ICONS.daily}<span>${this.i18n.t('daily_challenge')}</span>`, 'home-sec-btn')}
            </div>
            <div class="home-extra-row">
              ${slBtnHtml('sl-stone', 'btn-home-chest', `${ICONS.chest}<span>${this.i18n.t('chest_btn')}</span>${chestReady ? '<span class="notif-dot"></span>' : ''}`, 'home-mini-btn')}
              ${slBtnHtml('sl-stone', 'btn-home-shop', `${ICONS.compass}<span>${this.i18n.t('shop_btn')}</span>`, 'home-mini-btn')}
            </div>
          </div>
          </div>
        </div>

        ${hideExternal ? '' : `
          <footer class="home-footer-apps">
            <a class="sl-btn sl-ribbon more-apps-link" id="link-more-apps" href="https://contegames.com/" target="_blank" rel="noopener noreferrer">
              <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
              <span class="sl-content">${ICONS.apps}<span>${this.i18n.t('more_apps')}</span></span>
            </a>
          </footer>
        `}
      </div>
    `;

    this.screenRoot.querySelector('#btn-home-play')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.startLevel(curLvl, false);
    });
    this.screenRoot.querySelector('#btn-home-lives')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openNoLivesModal();
    });
    this.screenRoot.querySelector('#btn-home-map')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.showMap();
    });
    this.screenRoot.querySelector('#btn-home-collection')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openCollectionModal('relics');
    });
    this.screenRoot.querySelector('#btn-home-shop')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openCollectionModal('tools');
    });
    this.screenRoot.querySelector('#btn-home-daily')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      if (this.save.isDailyChallengeDoneToday()) {
        this.showToast(this.i18n.t('daily_done_note'));
      }
      this.startLevel(this.save.getDailyChallengeLevelId(), true);
    });
    this.screenRoot.querySelector('#btn-home-chest')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openChestModal();
    });
    this.screenRoot.querySelector('#btn-home-music')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openPlaylistModal();
    });
    this.screenRoot.querySelector('#btn-home-mute')?.addEventListener('click', () => {
      this.audio.toggleMute();
      this.showHome();
    });
    this.screenRoot.querySelector('#btn-home-lang')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openLanguagePickerModal();
    });
    this.screenRoot.querySelector('#btn-home-help')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openHelpModal();
    });
    this.screenRoot.querySelector('#btn-home-settings')?.addEventListener('click', () => {
      this.audio.playSfx('ui_click');
      this.openSettingsModal();
    });

    // Lancer l'ambiance vivante 60 FPS sur l'écran d'accueil (torche/lanterne, lucioles, oiseaux)
    const ambCanvas = this.screenRoot.querySelector('#home-ambient-canvas');
    if (ambCanvas) {
      this.homeAmbient = new HomeAmbientRenderer(ambCanvas, this.save);
      const hr0 = this.screenRoot.getBoundingClientRect();
      this.homeAmbient.resize(hr0.width, hr0.height);
      let lastTs = performance.now();
      this.perf.reset('home');
      const ambTick = (now) => {
        if (this.currentView !== 'home' || !this.homeAmbient) return;
        const rawDt = (now - lastTs) / 1000;
        const dt = Math.min(0.1, Math.max(0, rawDt)); // temps plafonné à 0,1 s
        lastTs = now;
        this.perf.frame(now, rawDt, dt, false);
        const secNow = Math.floor(Date.now() / 1000);
        if (secNow !== this._lastLivesTickSec) {
          this._lastLivesTickSec = secNow;
          this._syncLivesDisplays();
        }
        this.homeAmbient.stepAndRender(dt);
        this.rafId = requestAnimationFrame(ambTick);
      };
      this.rafId = requestAnimationFrame(ambTick);
    }
  }

  // ==================== CARTE DES 100 NIVEAUX ====================

  showMap(chapterId = null) {
    this._stopLoop();
    this.currentView = 'map';
    this.closeModal();
    if (chapterId !== null) this.selectedMapChapterId = chapterId;
    this._setBackdrop('assets/backgrounds/bg_home_portrait.webp', false);

    renderCampaignMap(this.screenRoot, {
      save: this.save,
      i18n: this.i18n,
      selectedChapterId: this.selectedMapChapterId,
      onSelectChapter: (chId) => {
        this.audio.playSfx('ui_click');
        this.showMap(chId);
      },
      onSelectLevel: (lvlId) => {
        this.audio.playSfx('ui_click');
        this.startLevel(lvlId, false);
      },
      onOpenSettings: () => this.openSettingsModal(),
      onOpenHelp: () => this.openHelpModal(),
      onOpenCollection: () => this.openCollectionModal('relics'),
      onBackHome: () => this.showHome()
    });
  }

  // ==================== ÉCRAN DE FOUILLE ACTIF ====================

  startLevel(levelId, isDaily = false) {
    const lvl = LEVELS_100.find((l) => l.id === levelId) || LEVELS_100[0];
    if (!this.save.canPlayLevel(lvl.id)) {
      this.openNoLivesModal({ pendingLevelId: lvl.id, pendingIsDaily: Boolean(isDaily) });
      return false;
    }
    this._stopLoop();
    this.activeLevel = lvl;
    this.isDailyMode = Boolean(isDaily);
    this.currentView = 'game';
    this.endHandledForSession = false;
    this.endModalPending = null; // { type: 'victory' | 'defeat', delay: number }
    this._hud = {};
    this._lastHudSec = null;
    this._lastObsSec = null;
    this.showKbCursor = false;
    this.closeModal();

    const ch = getChapterForLevel(lvl.id);
    this._setBackdrop(ch.bgFile, false);
    this.audio.playRandomEnvironmentTrack(ch.musicId);

    this.engine = null;
    this.engine = new DigEngine(lvl, {
      onSfx: (name) => this.audio.playSfx(name),
      onStateChange: (eng) => {
        if (eng === this.engine) this._syncHudAndState();
      }
    });

    const showLivesHud = lvl.id >= LIVES_CONFIG.unlockLevel;
    this.screenRoot.innerHTML = `
      <div class="game-shell">
        <header class="game-top-bar">
          <div class="sl-btn sl-ribbon hud-level-pill">
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content"><span>${this.i18n.t('level_ratio', { cur: lvl.id, max: 100 })}</span></span>
          </div>
          <div class="hud-right-group">
            ${showLivesHud ? `
              <button class="sl-btn sl-ribbon hud-lives-pill" id="btn-hud-lives" type="button" aria-label="${this.i18n.t('lives_status_title')}">
                <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
                <span class="sl-content">${ICONS.heart}<span id="hud-lives-val">${this._livesBadgeText(true)}</span></span>
              </button>
            ` : ''}
            <div class="sl-btn sl-ribbon hud-coins-pill">
              <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
              <span class="sl-content">${ICONS.coin}<span id="hud-coins">${this.save.getCoins()}</span></span>
            </div>
            <button class="sq-icon-btn" id="btn-game-pause" aria-label="Pause">${ICONS.pause}</button>
          </div>
        </header>

        <div class="game-stats-row">
          <div class="sl-btn sl-stone hud-stat-box">
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content">
              <img src="assets/sprites/relic_${lvl.relicIds[0]}.webp" class="hud-stat-ico" alt="" draggable="false" />
              <span class="hud-stat-meta">
                <span class="hud-stat-lbl">${this.i18n.t('relics_hud')}</span>
                <span class="hud-stat-val" id="hud-relics">0 / ${lvl.relicPositions.length}</span>
              </span>
            </span>
          </div>
          <div class="sl-btn sl-stone hud-stat-box">
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content">
              ${ICONS.hourglass}
              <span class="hud-stat-meta">
                <span class="hud-stat-lbl">${this.i18n.t('time_hud')}</span>
                <span class="hud-stat-val" id="hud-time">${String(Math.floor(lvl.timeLimitSec / 60)).padStart(2, '0')}:${String(lvl.timeLimitSec % 60).padStart(2, '0')}</span>
              </span>
            </span>
          </div>
          <div class="sl-btn sl-stone hud-stat-box">
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content">
              ${ICONS.trowel}
              <span class="hud-stat-meta">
                <span class="hud-stat-lbl">${this.i18n.t('tries_hud')}</span>
                <span class="hud-stat-val" id="hud-tries">${lvl.maxTries}</span>
              </span>
            </span>
          </div>
        </div>

        <div class="game-main-area">
          <div class="sl-btn sl-ribbon phase-banner-box">
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content phase-banner-stack">
              <span id="hud-phase-text"></span>
              ${lvl.missionType && lvl.missionType !== 'classic' ? `<span class="phase-mission-sub mission-${lvl.missionType}">✦ ${this.i18n.t(`mission_${lvl.missionType}`)}</span>` : ''}
            </span>
          </div>

          <div class="sl-btn sl-tray relic-tray-shelf" id="relic-tray-shelf">
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content" id="relic-tray-slots">
              ${lvl.relicPositions.map((rp, idx) => `
                <span class="tray-slot is-hidden" data-tray-idx="${idx}">
                  <img src="assets/sprites/relic_${rp.relicId}.webp" alt="" draggable="false" />
                </span>
              `).join('')}
            </span>
          </div>

          <div class="board-stage-wrap" id="board-stage-wrap">
            <canvas id="board-canvas"></canvas>
            <div class="pause-veil hidden" id="pause-veil">
              <div class="pause-veil-card">
                ${ornateModalHtml(
                  this.i18n.t('pause_title'),
                  `<p>${this.i18n.t('pause_desc')}</p>`,
                  `<div class="modal-btn-col">
                    ${slBtnHtml('sl-jade', 'btn-pause-resume', `<span class="gold-relief-text">${this.i18n.t('resume_btn')}</span>`, 'modal-cta')}
                    <div class="modal-btn-row">
                      ${slBtnHtml('sl-stone', 'btn-pause-map', `<span>${this.i18n.t('map_btn')}</span>`, 'modal-cta-sm')}
                      ${slBtnHtml('sl-stone', 'btn-pause-home', `<span>${this.i18n.t('home')}</span>`, 'modal-cta-sm')}
                    </div>
                  </div>`
                )}
              </div>
            </div>
          </div>

          <div class="game-controls-col">
            <div class="game-bottom-actions">
              ${slBtnHtml('sl-teal', 'btn-game-primary-act', `${ICONS.hint}<span id="lbl-primary-act">${this.i18n.t('ready_btn')}</span>`, 'game-act-btn')}
              ${slBtnHtml('sl-terra', 'btn-game-retry', `${ICONS.retry}<span>${this.i18n.t('retry_btn')}</span>`, 'game-act-btn')}
            </div>
            <div class="game-tools-bar">
              ${slBtnHtml('sl-stone', 'btn-tool-loupe', `${ICONS.loupe}<span>+2s (${this.save.getToolCount('loupe')})</span>`, 'tool-chip-btn')}
              ${slBtnHtml('sl-stone', 'btn-tool-trowel', `${ICONS.trowel}<span>+1 (${this.save.getToolCount('trowel')})</span>`, 'tool-chip-btn')}
              ${slBtnHtml('sl-stone', 'btn-tool-sandglass', `${ICONS.hourglass}<span>+10s (${this.save.getToolCount('sandglass')})</span>`, 'tool-chip-btn')}
            </div>
            <div class="pc-side-only">
              <div class="expedition-journal-head">
                <span class="expedition-site-title gold-relief-text">${i18nSiteTitle(this.i18n, lvl, ch)}</span>
                <span class="mission-badge-pill mission-${lvl.missionType || 'classic'}">${this.i18n.t(`mission_${lvl.missionType || 'classic'}`)}</span>
              </div>
              <div class="combo-live-pill hidden" id="hud-combo-badge"></div>
              <div class="expedition-pc-tip">${this.i18n.t('help_rule_4')}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = this.screenRoot.querySelector('#board-canvas');
    this.renderer = new BoardRenderer(canvas, this.save);
    this.renderer.quality = 0;
    this._levelBootTs = performance.now();
    this._lowFpsStreak = 0;
    this._highFpsStreak = 0;
    this._resizeGameCanvas();

    // Empêcher tout défilement / rebond tactile involontaire pendant le brossage sur iPhone
    canvas.addEventListener('touchmove', (e) => {
      if (e.cancelable) e.preventDefault();
    }, { passive: false });

    canvas.addEventListener('pointerdown', (e) => {
      if (e.button === 2) return;
      if (!this.engine || this.engine.paused) return;
      const hit = this.renderer.hitTest(e.clientX, e.clientY);
      if (hit) {
        if (this.engine.phase === 'dig') {
          this._performDig(hit.r, hit.c);
        }
      }
    });

    this.screenRoot.querySelector('#btn-game-pause')?.addEventListener('click', () => this._togglePause());
    this.screenRoot.querySelector('#btn-hud-lives')?.addEventListener('click', () => {
      if (this._finie()) return;
      this.audio.playSfx('ui_click');
      if (this.engine && !this.engine.paused && this.engine.phase !== 'victory' && this.engine.phase !== 'defeat') {
        this.engine.setPaused(true);
        this.openNoLivesModal({ resumeEngineOnClose: true });
      } else {
        this.openNoLivesModal();
      }
    });
    this.screenRoot.querySelector('#btn-pause-resume')?.addEventListener('click', () => this._togglePause());
    this.screenRoot.querySelector('#btn-pause-map')?.addEventListener('click', () => this.showMap(ch.id));
    this.screenRoot.querySelector('#btn-pause-home')?.addEventListener('click', () => this.showHome());

    this.screenRoot.querySelector('#btn-game-retry')?.addEventListener('click', () => {
      // Niveau fini : le résultat (vie perdue, pièces) doit d'abord être enregistré.
      if (this._finie()) return;
      this.audio.playSfx('ui_click');
      this.startLevel(lvl.id, this.isDailyMode);
    });

    this.screenRoot.querySelector('#btn-game-primary-act')?.addEventListener('click', () => {
      if (!this.engine || this.engine.paused) return;
      if (this.engine.phase === 'observe') {
        this.engine.skipObserve();
      } else if (this.engine.phase === 'dig') {
        this._useHint();
      }
    });

    this.screenRoot.querySelector('#btn-tool-loupe')?.addEventListener('click', () => {
      if (this.engine?.phase !== 'observe' || this.engine.paused) return;
      if (this.save.consumeTool('loupe')) {
        this.engine.extendObserve(2.0);
        this._refreshToolChips();
      } else {
        this.openCollectionModal('tools');
      }
    });
    this.screenRoot.querySelector('#btn-tool-trowel')?.addEventListener('click', () => {
      if (this.engine?.phase !== 'dig' || this.engine.paused) return;
      if (this.save.consumeTool('trowel')) {
        this.engine.addTry(1);
        this._refreshToolChips();
      } else {
        this.openCollectionModal('tools');
      }
    });
    this.screenRoot.querySelector('#btn-tool-sandglass')?.addEventListener('click', () => {
      if (this.engine?.phase !== 'dig' || this.engine.paused) return;
      if (this.save.consumeTool('sandglass')) {
        this.engine.addTime(10);
        this._refreshToolChips();
      } else {
        this.openCollectionModal('tools');
      }
    });

    this._syncHudAndState();

    // Tutoriel niveau 1 (avant que l'observation ne commence à décompter)
    if (lvl.id === 1 && !this.save.hasSeenTutorial('basics')) {
      this.engine.setPaused(true);
      this._openTutorialModal('basics', this.i18n.t('tuto_title'), this.i18n.t('tuto_body'));
    } else if (lvl.crusts?.length > 0 && !this.save.hasSeenTutorial('crust')) {
      this.engine.setPaused(true);
      this._openTutorialModal('crust', this.i18n.t('tuto_crust_title'), this.i18n.t('tuto_crust_body'));
    }

    const hasAllCore = Boolean(
      this.renderer.assets.frame_stone &&
      this.renderer.assets.tile_alcove &&
      this.renderer.assets.tile_sand &&
      lvl.relicIds.every((id) => this.renderer.assets[`relic_${id}`])
    );
    const startToken = ++this._startToken;
    this._assetsReady = hasAllCore;
    if (!hasAllCore) {
      this.renderer.whenCoreReady(lvl.relicIds, ch.bgFile, 800).then(() => {
        if (this._startToken === startToken) {
          this._assetsReady = true;
          this.lastFrameTs = performance.now();
          this._levelBootTs = this.lastFrameTs;
        }
      });
    }

    this._startLoop(ch);

    // Si la place du plateau change en cours de niveau (bandeau de consigne qui passe sur deux lignes,
    // téléphone tourné), le plateau est remesuré au prochain cadre (zéro boucle ResizeObserver).
    if (typeof ResizeObserver !== 'undefined') {
      const wrapEl = this.screenRoot.querySelector('#board-stage-wrap');
      this._boardObserver = new ResizeObserver(() => {
        if (this._resizeRafId) return;
        this._resizeRafId = requestAnimationFrame(() => {
          this._resizeRafId = null;
          if (this.currentView === 'game' && this.renderer) this._resizeGameCanvas();
        });
      });
      if (wrapEl) this._boardObserver.observe(wrapEl);
    }
  }

  _resizeGameCanvas() {
    const wrap = this.screenRoot.querySelector('#board-stage-wrap');
    if (!wrap || !this.renderer) return;
    const rect = wrap.getBoundingClientRect();
    this.renderer.resize(rect.width, rect.height, window.devicePixelRatio || 1);
    this.perf.canvasInfo = `${this.renderer.canvas.width}x${this.renderer.canvas.height}`;
  }

  _startLoop(chapter) {
    this._stopLoop();
    this.perf.reset('game');
    this._lowFpsStreak = 0;
    this.lastFrameTs = performance.now();

    const tick = (now) => {
      const rawDt = (now - this.lastFrameTs) / 1000;
      // Temps plafonné à 0,25 s : après un blocage (onglet caché, pub), le jeu reprend sans bond,
      // mais un simple à-coup de l'appareil (jusqu'à un quart de seconde) ne fait plus perdre de temps au chrono.
      const dt = Math.min(0.25, Math.max(0, rawDt));
      this.lastFrameTs = now;

      if (this.engine && this.renderer) {
        const chronoRunning = this._assetsReady && this.engine.phase === 'dig' && !this.engine.paused;
        const sample = this.perf.frame(now, rawDt, dt, chronoRunning);
        if (sample !== null) this._autoQuality(sample);

        const tWork = performance.now();
        if (this._assetsReady) {
          this.engine.step(dt);
        }
        this.renderer.update(dt, chapter);
        if (this._assetsReady) {
          this.renderer.render(this.engine, chapter, this.showKbCursor);
        }
        this._syncHudTimeOnly();
        this.perf.work(performance.now() - tWork);
        if (this.endModalPending) {
          this.endModalPending.delay -= dt;
          if (this.endModalPending.delay <= 0) {
            const kind = this.endModalPending.type;
            this.endModalPending = null;
            if (kind === 'victory') this._handleVictory();
            else if (kind === 'defeat') this._handleDefeat();
          }
        }
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  // Palier d'allègement automatique intelligent :
  // - ignore les fenêtres modales, la pause, l'onglet caché et la 1re seconde de chargement
  // - baisse uniquement si le jeu passe durablement sous 42 images/s (3 s d'affilée)
  // - remonte automatiquement en pleine définition 4K HiDPI dès que la fluidité repasse >= 55 images/s
  _autoQuality(fps) {
    if (!this.renderer || document.hidden) return;
    if (this.engine?.paused) return;
    if (this.modalRoot && !this.modalRoot.classList.contains('hidden')) return;
    if (performance.now() - (this._levelBootTs || 0) < 2500) return;

    if (fps < 40) {
      this._lowFpsStreak += 1;
      this._highFpsStreak = 0;
      if (this._lowFpsStreak >= 8) {
        this._lowFpsStreak = 0;
        if (this.renderer.lowerQuality()) {
          this.perf.note(`allègement ${this.renderer.quality}`);
          this.perf.canvasInfo = `${this.renderer.canvas.width}x${this.renderer.canvas.height}`;
        }
      }
    } else if (fps >= 55) {
      this._lowFpsStreak = 0;
      if (this.renderer.quality > 0) {
        this._highFpsStreak += 1;
        if (this._highFpsStreak >= 4) {
          this._highFpsStreak = 0;
          if (this.renderer.raiseQuality()) {
            this.perf.note(`restauration ${this.renderer.quality}`);
            this.perf.canvasInfo = `${this.renderer.canvas.width}x${this.renderer.canvas.height}`;
          }
        }
      }
    } else {
      this._lowFpsStreak = 0;
      this._highFpsStreak = 0;
    }
  }

  _performDig(r, c) {
    if (!this.engine) return;
    const res = this.engine.digCell(r, c);
    if (res.ok && this.renderer) {
      this.renderer.spawnDigBurst(r, c, res.action === 'found_relic', res.action === 'cracked_crust', {
        isGolden: Boolean(res.isGolden),
        combo: res.combo || 0
      });
    }
  }

  async _useHint() {
    if (!this.engine || this.engine.phase !== 'dig') return;
    if (this.save.consumeTool('hint')) {
      this.engine.triggerHint();
      this._refreshToolChips();
      return;
    }
    this.openCollectionModal('tools');
  }

  _finie() {
    return Boolean(this.engine && (this.engine.phase === 'victory' || this.engine.phase === 'defeat'));
  }

  _togglePause() {
    if (!this.engine || this.engine.phase === 'victory' || this.engine.phase === 'defeat') return;
    this.engine.setPaused(!this.engine.paused);
    const veil = this.screenRoot.querySelector('#pause-veil');
    if (veil) veil.classList.toggle('hidden', !this.engine.paused);
  }

  _refreshToolChips() {
    const l = this.screenRoot.querySelector('#btn-tool-loupe span:last-child');
    const t = this.screenRoot.querySelector('#btn-tool-trowel span:last-child');
    const s = this.screenRoot.querySelector('#btn-tool-sandglass span:last-child');
    if (l) l.textContent = `+2s (${this.save.getToolCount('loupe')})`;
    if (t) t.textContent = `+1 (${this.save.getToolCount('trowel')})`;
    if (s) s.textContent = `+10s (${this.save.getToolCount('sandglass')})`;
    const c = this.screenRoot.querySelector('#hud-coins');
    if (c) c.textContent = String(this.save.getCoins());
  }

  _hudEl(id) {
    let el = this._hud[id];
    if (!el || !el.isConnected) {
      el = this.screenRoot.querySelector('#' + id);
      this._hud[id] = el;
    }
    return el;
  }

  _setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  _syncHudTimeOnly() {
    if (!this.engine) return;
    const tEl = this._hudEl('hud-time');
    if (tEl) {
      const sec = Math.max(0, Math.ceil(this.engine.timeRemaining));
      if (sec !== this._lastHudSec || this.engine.phase !== this._lastHudPhase) {
        this._lastHudSec = sec;
        this._lastHudPhase = this.engine.phase;
        const mm = String(Math.floor(sec / 60)).padStart(2, '0');
        const ss = String(sec % 60).padStart(2, '0');
        this._setText(tEl, `${mm}:${ss}`);
        tEl.classList.toggle('is-warn', this.engine.phase === 'dig' && sec <= 10);
      }
    }
    if (this.engine.phase === 'observe') {
      const s = Math.ceil(this.engine.observeRemaining);
      if (s !== this._lastObsSec) {
        this._lastObsSec = s;
        this._setText(this._hudEl('hud-phase-text'), this.i18n.t('phase_observe_banner', { s }));
      }
    }
    const secNow = Math.floor(Date.now() / 1000);
    if (secNow !== this._lastLivesTickSec) {
      this._lastLivesTickSec = secNow;
      this._syncLivesDisplays();
    }
  }

  _syncHudAndState() {
    if (!this.engine) return;
    const rEl = this.screenRoot.querySelector('#hud-relics');
    const trEl = this.screenRoot.querySelector('#hud-tries');
    const pTxt = this.screenRoot.querySelector('#hud-phase-text');
    const actLbl = this.screenRoot.querySelector('#lbl-primary-act');

    this._setText(rEl, `${this.engine.foundRelicIndices.length} / ${this.engine.totalRelics}`);
    if (trEl) {
      this._setText(trEl, String(this.engine.triesRemaining));
      trEl.classList.toggle('is-warn', this.engine.triesRemaining <= 1);
    }

    if (pTxt) {
      this._lastObsSec = null;
      this._lastHudSec = null;
      if (this.engine.phase === 'observe') {
        this._setText(pTxt, this.i18n.t('phase_observe_banner', { s: Math.ceil(this.engine.observeRemaining) }));
      } else if (this.engine.phase === 'covering') {
        this._setText(pTxt, this.i18n.t('phase_covering_banner'));
      } else {
        this._setText(pTxt, this.i18n.t('phase_dig_banner', { n: this.engine.totalRelics }));
      }
    }

    if (actLbl) {
      if (this.engine.phase === 'observe') {
        this._setText(actLbl, this.i18n.t('ready_btn'));
      } else {
        const hCount = this.save.getToolCount('hint');
        this._setText(actLbl, `${this.i18n.t('hint_btn')} (${hCount})`);
      }
    }

    // Illuminer les emplacements de reliques trouvés dans le plateau
    this.screenRoot.querySelectorAll('[data-tray-idx]').forEach((slot) => {
      const idx = Number(slot.dataset.trayIdx);
      const found = this.engine.foundRelicIndices.includes(idx);
      slot.classList.toggle('is-found', found);
      slot.classList.toggle('is-hidden', !found);
    });

    const comboEl = this.screenRoot.querySelector('#hud-combo-badge');
    if (comboEl) {
      if (this.engine.combo >= 2) {
        comboEl.textContent = this.i18n.t('combo_streak', { n: this.engine.combo });
        comboEl.classList.remove('hidden');
      } else {
        comboEl.classList.add('hidden');
      }
    }

    this._syncHudTimeOnly();

    if (this.engine.phase === 'victory' && !this.endHandledForSession) {
      this.endHandledForSession = true;
      this.endModalPending = { type: 'victory', delay: 0.36 };
    } else if (this.engine.phase === 'defeat' && !this.endHandledForSession) {
      this.endHandledForSession = true;
      this.endModalPending = { type: 'defeat', delay: 0.36 };
    }
  }

  async _handleVictory() {
    if (!this.engine || this.engine.phase !== 'victory') return;
    this._clearLivesModalTimer();
    const stars = this.engine.computeStars();
    const res = this.save.recordVictory(this.activeLevel, stars, {
      mistakes: this.engine.mistakes,
      isDaily: this.isDailyMode,
      extraBonusCoins: this.engine.bonusCoins || 0
    });


    const firstNewRelic = res.newlyDiscovered.length ? RELIC_BY_ID[res.newlyDiscovered[0]] : null;
    const showcaseRelic = firstNewRelic || RELIC_BY_ID[this.activeLevel.relicIds[0]] || RELICS_CATALOG[0];
    const isNewBadge = Boolean(firstNewRelic);
    const body = `
      <div class="stars-row stars-celebrate">
        ${[1, 2, 3].map((s, idx) => `<span class="star-slot ${s <= stars ? 'is-earned' : 'is-dim'}" style="--star-delay:${idx * 110}ms">${s <= stars ? ICONS.starFull : ICONS.starEmpty}</span>`).join('')}
      </div>
      <p class="modal-sub">${this.i18n.t('victory_sub')}</p>
      <div class="victory-rewards-strip">
        <span class="sl-btn sl-ribbon victory-coin-ribbon">
          <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
          <span class="sl-content">${ICONS.coin}<span class="gold-relief-text">${this.i18n.t('coins_earned', { n: res.earnedCoins })}</span></span>
        </span>
        ${this.engine.bestCombo >= 2 ? `<span class="victory-combo-chip">${this.i18n.t('combo_streak', { n: this.engine.bestCombo })}</span>` : ''}
      </div>
      <div class="new-relic-showcase">
        <div class="relic-pedestal-3d">
          <div class="relic-pedestal-glow"></div>
          <img class="relic-spin-3d" src="${showcaseRelic.file}" alt="" />
        </div>
        <div class="relic-showcase-text">
          <div class="relic-showcase-tag">${isNewBadge ? this.i18n.t('new_relic_badge') : this.i18n.t(`mission_${this.activeLevel.missionType || 'classic'}`)}</div>
          <div class="relic-showcase-name gold-relief-text">${this.i18n.t(showcaseRelic.nameKey)}</div>
          <div class="relic-showcase-lore">${this.i18n.t(showcaseRelic.loreKey)}</div>
        </div>
      </div>
    `;

    const hasNext = !this.isDailyMode && this.activeLevel.id < 100;
    const footer = `
      <div class="modal-btn-col">
        ${hasNext ? slBtnHtml('sl-jade', 'btn-vic-next', `${ICONS.play}<span class="gold-relief-text">${this.i18n.t('next_level')}</span>`, 'modal-cta') : ''}
        <div class="modal-btn-row">
          ${slBtnHtml('sl-stone', 'btn-vic-replay', `${ICONS.retry}<span>${this.i18n.t('retry_btn')}</span>`, 'modal-cta-sm modal-half-btn')}
          ${slBtnHtml('sl-stone', 'btn-vic-map', `${ICONS.map}<span>${this.i18n.t('map_btn')}</span>`, 'modal-cta-sm modal-half-btn')}
        </div>
      </div>
    `;

    this.modalRoot.innerHTML = `<canvas id="victory-confetti-canvas" class="victory-confetti-canvas" aria-hidden="true"></canvas>${ornateModalHtml(this.i18n.t('victory_title'), body, footer)}`;
    this.modalRoot.classList.remove('hidden');

    const confCanvas = this.modalRoot.querySelector('#victory-confetti-canvas');
    if (confCanvas && !this.save.data.calmMode) {
      this._stopVictoryConfetti();
      this.victoryConfetti = new VictoryConfettiRenderer(confCanvas);
      this.victoryConfetti.resize(window.innerWidth, window.innerHeight);
      let prevTs = performance.now();
      const confLoop = (now) => {
        if (!this.victoryConfetti) return;
        const dt = Math.min(0.1, Math.max(0, (now - prevTs) / 1000));
        prevTs = now;
        this.victoryConfetti.stepAndRender(dt);
        this.victoryRafId = requestAnimationFrame(confLoop);
      };
      this.victoryRafId = requestAnimationFrame(confLoop);
    }

    this.modalRoot.querySelector('#btn-vic-next')?.addEventListener('click', () => {
      this.startLevel(this.activeLevel.id + 1, false);
    });
    this.modalRoot.querySelector('#btn-vic-replay')?.addEventListener('click', () => {
      this.startLevel(this.activeLevel.id, this.isDailyMode);
    });
    this.modalRoot.querySelector('#btn-vic-map')?.addEventListener('click', () => {
      this.showMap(this.activeLevel.chapterId);
    });
  }

  _handleDefeat() {
    if (!this.engine || this.engine.phase !== 'defeat') return;
    this._clearLivesModalTimer();
    const lifeRes = this.save.loseLifeOnDefeat(this.activeLevel.id);
    this._syncLivesDisplays();
    // Seconde chance (pièces ou publicité) : la partie continue, donc la vie retirée par cette défaite est rendue.
    // Si le joueur perd encore ensuite, il la reperd : une seule vie par niveau raté, jamais deux.
    let lifeGivenBack = false;
    const giveBackLife = () => {
      if (lifeRes.lost && !lifeGivenBack) {
        lifeGivenBack = true;
        this.save.addLife(1);
        this._syncLivesDisplays();
      }
    };

    const reasonText = this.engine.defeatReason === 'time'
      ? this.i18n.t('defeat_time')
      : this.i18n.t('defeat_tries');
    const coinCost = 60;
    const canCoinRevive = this.save.getCoins() >= coinCost;
    const isUnlimited = this.save.isUnlimitedLives();
    const curLives = this.save.getLives();
    let livesNoteHtml = '';
    if (this.activeLevel.id < LIVES_CONFIG.unlockLevel) {
      livesNoteHtml = `<div class="defeat-lives-note">${ICONS.heart}<span>${this.i18n.t('lives_free_lvl_line')}</span></div>`;
    } else if (isUnlimited) {
      livesNoteHtml = `<div class="defeat-lives-note is-unlimited">${ICONS.heart}<span>${this.i18n.t('lives_unlimited_line')}</span></div>`;
    } else {
      livesNoteHtml = `<div class="defeat-lives-note ${curLives === 0 ? 'is-zero' : ''}">${ICONS.heart}<span>${this.i18n.t('lives_remaining_line', { cur: curLives, max: LIVES_CONFIG.maxLives })}</span></div>`;
    }

    const body = `
      <div class="defeat-summary-plaque">
        <p class="modal-sub">${reasonText}</p>
        <div class="defeat-relic-count">
          <span>${this.i18n.t('relics_hud')} : <strong>${this.engine.foundRelicIndices.length} / ${this.engine.totalRelics}</strong></span>
        </div>
        ${livesNoteHtml}
      </div>
    `;
    const noLivesNow = this.activeLevel.id >= LIVES_CONFIG.unlockLevel && !isUnlimited && curLives <= 0;
    const footer = `
      <div class="modal-btn-col">
        ${slBtnHtml(
          'sl-jade',
          'btn-def-retry',
          `${noLivesNow ? ICONS.heart : ICONS.retry}<span class="gold-relief-text">${noLivesNow ? this.i18n.t('lives_modal_title') : this.i18n.t('retry_btn')}</span>`,
          'modal-cta'
        )}
        ${canCoinRevive
          ? slBtnHtml('sl-stone', 'btn-def-coins', `${ICONS.coin}<span>${this.i18n.t('second_chance_coins', { cost: coinCost })}</span>`, 'modal-cta-sm')
          : ''}
        ${slBtnHtml('sl-stone', 'btn-def-map', `${ICONS.map}<span>${this.i18n.t('map_btn')}</span>`, 'modal-cta-sm')}
      </div>
    `;

    this.modalRoot.innerHTML = ornateModalHtml(this.i18n.t('defeat_title'), body, footer);
    this.modalRoot.classList.remove('hidden');

    this.modalRoot.querySelector('#btn-def-retry')?.addEventListener('click', () => {
      this.startLevel(this.activeLevel.id, this.isDailyMode);
    });
    this.modalRoot.querySelector('#btn-def-map')?.addEventListener('click', () => {
      this.showMap(this.activeLevel.chapterId);
    });
    this.modalRoot.querySelector('#btn-def-coins')?.addEventListener('click', () => {
      if (this.save.getCoins() >= coinCost) {
        this.save.addCoins(-coinCost);
        giveBackLife();
        this.endHandledForSession = false;
        this.closeModal();
        this.engine.grantSecondChance();
        this._refreshToolChips();
      }
    });
  }

  // ==================== FENÊTRE SCULPTÉE 3D : 5 VIES / PLUS DE VIES ! ====================

  openNoLivesModal({ pendingLevelId = null, pendingIsDaily = false, resumeEngineOnClose = false } = {}) {
    let shownLives = -1;
    let shownUnlimited = false;
    const renderContent = () => {
      const now = Date.now();
      const lives = this.save.getLives(now);
      const isUnlimited = this.save.isUnlimitedLives(now);
      shownLives = lives;
      shownUnlimited = isUnlimited;
      const nextMs = this.save.getNextLifeMs(now);
      const unlimMs = this.save.getUnlimitedRemainingMs(now);
      const coins = this.save.getCoins();
      const canGift = this.save.canClaimDailyLivesGift();
      const isZero = !isUnlimited && lives <= 0;

      const title = isZero ? this.i18n.t('lives_modal_title') : this.i18n.t('lives_status_title');
      const heartsHtml = isUnlimited
        ? `<div class="lives-hearts-row is-unlimited">${ICONS.heart}<span class="gold-relief-text lives-inf-symbol">∞</span></div>`
        : `<div class="lives-hearts-row">${Array.from({ length: LIVES_CONFIG.maxLives }, (_, i) => `<span class="life-heart-slot ${i < lives ? 'is-full' : 'is-empty'}">${i < lives ? ICONS.heart : ICONS.heartEmpty}</span>`).join('')}</div>`;

      let timerLine = '';
      if (isUnlimited) {
        timerLine = this.i18n.t('lives_unlimited_active', { time: this._formatMsClock(unlimMs) });
      } else if (lives < LIVES_CONFIG.maxLives) {
        timerLine = this.i18n.t('lives_next_in', { time: this._formatMsClock(nextMs) });
      } else {
        timerLine = this.i18n.t('lives_full_note');
      }

      const body = `
        <div class="lives-status-plaque">
          ${heartsHtml}
          <div class="lives-timer-line" id="lives-modal-timer-txt">${timerLine}</div>
          <div class="shop-coins-line">${ICONS.coin} <span id="lives-modal-coins">${coins}</span></div>
          <p class="modal-sub">${isZero ? this.i18n.t('lives_desc_zero') : this.i18n.t('lives_desc_active')}</p>
        </div>
      `;

      const giftBtn = canGift
        ? slBtnHtml('sl-jade', 'btn-lives-gift', `${ICONS.gift}<span class="gold-relief-text">${this.i18n.t('lives_gift_btn')}</span>`, 'modal-cta modal-wrap-btn')
        : `<button class="sl-btn sl-stone modal-cta-sm modal-wrap-btn" id="btn-lives-gift" disabled><span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span><span class="sl-content">${ICONS.gift}<span>${this.i18n.t('lives_gift_claimed')}</span></span></button>`;

      const buyOneDisabled = isUnlimited || lives >= LIVES_CONFIG.maxLives;
      const buyOneBtn = `<button class="sl-btn sl-stone modal-cta-sm" id="btn-lives-buy1" ${buyOneDisabled ? 'disabled' : ''}><span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span><span class="sl-content">${ICONS.heart}<span>${this.i18n.t('lives_buy_one', { cost: LIVES_CONFIG.buyOneCost })}</span></span></button>`;
      const buyPassBtn = slBtnHtml('sl-terra', 'btn-lives-buy2h', `${ICONS.coin}<span>${this.i18n.t('lives_buy_pass2h', { cost: LIVES_CONFIG.pass2hCost })}</span>`, 'modal-cta-sm');

      const footer = `
        <div class="modal-btn-col lives-modal-footer">
          ${giftBtn}
          <div class="modal-btn-row">
            ${buyOneBtn}
            ${buyPassBtn}
          </div>
          ${slBtnHtml('sl-stone', 'btn-lives-close', `<span>${this.i18n.t('close')}</span>`, 'modal-cta-sm')}
        </div>
      `;

      this.modalRoot.innerHTML = ornateModalHtml(title, body, footer);
      this.modalRoot.classList.remove('hidden');

      const finishOrRefresh = (toastMsg) => {
        this._syncLivesDisplays();
        if (toastMsg) this.showToast(toastMsg);
        if (pendingLevelId && this.save.canPlayLevel(pendingLevelId)) {
          this.closeModal();
          this.startLevel(pendingLevelId, pendingIsDaily);
          return;
        }
        renderContent();
      };

      this.modalRoot.querySelector('#btn-lives-gift')?.addEventListener('click', () => {
        const r = this.save.claimDailyLivesGift();
        if (r.ok) {
          this.audio.playSfx('victory');
          finishOrRefresh(this.i18n.t('lives_unlimited_toast'));
        }
      });

      this.modalRoot.querySelector('#btn-lives-buy1')?.addEventListener('click', () => {
        const r = this.save.buyOneLife();
        if (r.ok) {
          this.audio.playSfx('relic');
          finishOrRefresh(this.i18n.t('lives_refilled_toast'));
        } else if (r.reason === 'not_enough') {
          this.audio.playSfx('miss');
          this.showToast(`${this.save.getCoins()} / ${LIVES_CONFIG.buyOneCost}`);
        }
      });

      this.modalRoot.querySelector('#btn-lives-buy2h')?.addEventListener('click', () => {
        const r = this.save.buyUnlimitedPass2h();
        if (r.ok) {
          this.audio.playSfx('victory');
          finishOrRefresh(this.i18n.t('lives_unlimited_toast'));
        } else if (r.reason === 'not_enough') {
          this.audio.playSfx('miss');
          this.showToast(`${this.save.getCoins()} / ${LIVES_CONFIG.pass2hCost}`);
        }
      });


      this.modalRoot.querySelector('#btn-lives-close')?.addEventListener('click', () => {
        this.closeModal();
        if (resumeEngineOnClose && this.engine) {
          this.engine.setPaused(false);
          return;
        }
        // Fenêtre ouverte depuis un niveau déjà terminé (défaite ou victoire) : on ne laisse jamais le joueur
        // devant un plateau fini sans issue, on le ramène à la carte de son chapitre.
        if (this.currentView === 'game' && this.engine && (this.engine.phase === 'defeat' || this.engine.phase === 'victory')) {
          this.showMap(this.activeLevel ? this.activeLevel.chapterId : null);
        }
      });
    };

    this._clearLivesModalTimer();
    renderContent();

    this._livesModalTimer = setInterval(() => {
      if (this.modalRoot.classList.contains('hidden') || !this.modalRoot.querySelector('#lives-modal-timer-txt')) {
        this._clearLivesModalTimer();
        return;
      }
      const now = Date.now();
      const curLives = this.save.getLives(now);
      const isUnlim = this.save.isUnlimitedLives(now);
      this._syncLivesDisplays();
      // On compare à ce qui est AFFICHÉ dans la fenêtre (et non à la sauvegarde, déjà mise à jour par le
      // compteur de l'accueil) : dès qu'une vie revient ou que l'illimité se termine, les cœurs se redessinent.
      if (curLives !== shownLives || isUnlim !== shownUnlimited) {
        renderContent();
        return;
      }
      const timerEl = this.modalRoot.querySelector('#lives-modal-timer-txt');
      if (timerEl) {
        if (isUnlim) {
          timerEl.textContent = this.i18n.t('lives_unlimited_active', { time: this._formatMsClock(this.save.getUnlimitedRemainingMs(now)) });
        } else if (curLives < LIVES_CONFIG.maxLives) {
          timerEl.textContent = this.i18n.t('lives_next_in', { time: this._formatMsClock(this.save.getNextLifeMs(now)) });
        } else {
          timerEl.textContent = this.i18n.t('lives_full_note');
        }
      }
    }, 1000);
  }

  // ==================== MODALES : TUTO, COLLECTION, COFFRE, PLAYLIST, RÉGLAGES, RGPD ====================

  _openTutorialModal(tutoKey, title, text) {
    this._clearLivesModalTimer();
    const body = `<p class="modal-sub">${text}</p>`;
    const footer = slBtnHtml('sl-jade', 'btn-tuto-ok', `<span class="gold-relief-text">${this.i18n.t('ok')}</span>`, 'modal-cta');
    this.modalRoot.innerHTML = ornateModalHtml(title, body, footer);
    this.modalRoot.classList.remove('hidden');
    this.modalRoot.querySelector('#btn-tuto-ok')?.addEventListener('click', () => {
      this.save.markTutorialSeen(tutoKey);
      this.closeModal();
      if (this.engine) this.engine.setPaused(false);
    });
  }

  openCollectionModal(activeTab = 'relics') {
    this._clearLivesModalTimer();
    // Ouverte pendant une fouille (boutique d'outils) : le chrono s'arrête tant que la fenêtre est affichée.
    if (this.currentView === 'game' && this.engine && !this.engine.paused && this.engine.phase !== 'victory' && this.engine.phase !== 'defeat') {
      this.engine.setPaused(true);
      this._resumeAfterShop = true;
    }
    this.save.markCollectionViewed();
    const discovered = this.save.data.discoveredRelics || [];

    let tabBody = '';
    if (activeTab === 'relics') {
      tabBody = `<div class="relics-grid">
        ${RELICS_CATALOG.map((rel) => {
          const ok = discovered.includes(rel.id);
          return `
            <div class="relic-card ${ok ? '' : 'is-locked'}">
              <img src="${rel.file}" alt="" />
              <div class="relic-card-name">${ok ? this.i18n.t(rel.nameKey) : '???'}</div>
              <div class="relic-card-lore">${ok ? this.i18n.t(rel.loreKey) : this.i18n.t('relic_locked_desc', { ch: rel.chapter })}</div>
            </div>
          `;
        }).join('')}
      </div>`;
    } else if (activeTab === 'tools') {
      tabBody = `
        <div class="shop-coins-line">
          ${ICONS.coin} ${this.save.getCoins()}
        </div>
        ${EXPEDITION_TOOLS.map((item) => `
          <div class="shop-row-card">
            <div class="shop-info">
              <div class="shop-name">${this.i18n.t(item.nameKey)} (${this.save.getToolCount(item.id)})</div>
              <div class="shop-desc">${this.i18n.t(item.descKey)}</div>
            </div>
            ${slBtnHtml('sl-jade', '', `<span>${this.i18n.t('buy_coins', { price: item.price })}</span>`, `shop-buy-btn`)}
          </div>
        `).join('')}
      `;
    } else {
      const count = discovered.length;
      tabBody = BRUSH_SKINS.map((sk) => {
        const unlocked = count >= sk.unlockRelics;
        const active = this.save.data.selectedBrush === sk.id;
        return `
          <div class="shop-row-card">
            <div class="shop-info">
              <div class="shop-name">${this.i18n.t(sk.nameKey)}</div>
              <div class="shop-desc">${unlocked ? '' : this.i18n.t('skin_locked', { n: sk.unlockRelics })}</div>
            </div>
            <button class="sl-btn ${active ? 'sl-jade' : 'sl-stone'} shop-buy-btn" data-brush-id="${sk.id}" ${!unlocked ? 'disabled' : ''}>
              <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
              <span class="sl-content"><span>${active ? this.i18n.t('skin_active') : this.i18n.t('skin_select')}</span></span>
            </button>
          </div>
        `;
      }).join('');
    }

    const tabsHtml = `
      <div class="tabs-row">
        ${slBtnHtml('sl-stone', 'tab-relics', `<span>${this.i18n.t('tab_relics', { cur: discovered.length, max: RELICS_CATALOG.length })}</span>`, `tab-btn ${activeTab === 'relics' ? 'is-active' : ''}`)}
        ${slBtnHtml('sl-stone', 'tab-tools', `<span>${this.i18n.t('tab_tools')}</span>`, `tab-btn ${activeTab === 'tools' ? 'is-active' : ''}`)}
        ${slBtnHtml('sl-stone', 'tab-brushes', `<span>${this.i18n.t('tab_brushes')}</span>`, `tab-btn ${activeTab === 'brushes' ? 'is-active' : ''}`)}
      </div>
      ${tabBody}
    `;
    const footer = slBtnHtml('sl-stone', 'btn-col-close', `<span>${this.i18n.t('close')}</span>`, 'modal-cta-sm');

    this.modalRoot.innerHTML = ornateModalHtml(this.i18n.t('collection_title'), tabsHtml, footer);
    this.modalRoot.classList.remove('hidden');

    this.modalRoot.querySelector('#tab-relics')?.addEventListener('click', () => this.openCollectionModal('relics'));
    this.modalRoot.querySelector('#tab-tools')?.addEventListener('click', () => this.openCollectionModal('tools'));
    this.modalRoot.querySelector('#tab-brushes')?.addEventListener('click', () => this.openCollectionModal('brushes'));
    this.modalRoot.querySelector('#btn-col-close')?.addEventListener('click', () => {
      this.closeModal();
      if (this.currentView === 'home') this.showHome();
      if (this._resumeAfterShop) {
        this._resumeAfterShop = false;
        if (this.currentView === 'game' && this.engine) {
          this.engine.setPaused(false);
          this._refreshToolChips();
          this._syncHudAndState();
        }
      }
    });

    if (activeTab === 'tools') {
      const btns = this.modalRoot.querySelectorAll('.shop-buy-btn');
      btns.forEach((b, idx) => {
        b.addEventListener('click', () => {
          const item = EXPEDITION_TOOLS[idx];
          const res = this.save.buyTool(item.id);
          if (res.ok) {
            this.audio.playSfx('relic');
            this.openCollectionModal('tools');
            if (this.currentView === 'game') this._refreshToolChips();
          } else {
            this.audio.playSfx('miss');
            this.showToast(`${this.save.getCoins()} / ${item.price}`);
          }
        });
      });
    } else if (activeTab === 'brushes') {
      this.modalRoot.querySelectorAll('[data-brush-id]').forEach((b) => {
        b.addEventListener('click', () => {
          this.save.data.selectedBrush = b.dataset.brushId;
          this.save.save();
          this.openCollectionModal('brushes');
        });
      });
    }
  }

  openChestModal() {
    this._clearLivesModalTimer();
    const canClaim = this.save.canClaimDailyChest();
    const nextDay = (this.save.data.dailyStreakDay % 7) + 1;
    const body = `<p class="modal-sub">${canClaim ? this.i18n.t('chest_claim', { day: nextDay }) : this.i18n.t('chest_claimed')}</p>`;
    const footer = `
      <div class="modal-btn-col">
        ${canClaim ? slBtnHtml('sl-jade', 'btn-chest-open', `${ICONS.chest}<span class="gold-relief-text">${this.i18n.t('chest_claim', { day: nextDay })}</span>`, 'modal-cta') : ''}
        ${slBtnHtml('sl-stone', 'btn-chest-close', `<span>${this.i18n.t('close')}</span>`, 'modal-cta-sm')}
      </div>
    `;
    this.modalRoot.innerHTML = ornateModalHtml(this.i18n.t('chest_title'), body, footer);
    this.modalRoot.classList.remove('hidden');

    this.modalRoot.querySelector('#btn-chest-open')?.addEventListener('click', () => {
      const rw = this.save.claimDailyChest();
      if (rw) {
        this.audio.playSfx('victory');
        this.showToast(`+${rw.coins}`);
        this.closeModal();
        this.showHome();
      }
    });
    this.modalRoot.querySelector('#btn-chest-close')?.addEventListener('click', () => this.closeModal());
  }

  openPlaylistModal() {
    this._clearLivesModalTimer();
    const rows = MUSIC_PLAYLIST.map((tr) => {
      const avail = this.audio.isTrackAvailable(tr.id);
      const isPlaying = this.audio.currentTrackId === tr.id && this.audio.currentAudio && !this.audio.currentAudio.paused;
      const lbl = isPlaying ? this.i18n.t('playlist_playing') : (avail ? this.i18n.t('playlist_ready') : this.i18n.t('playlist_pending'));
      return `
        <div class="playlist-row">
          <span class="playlist-row-title">${this.i18n.t(tr.titleKey)}</span>
          <button class="sl-btn ${isPlaying ? 'sl-jade' : 'sl-stone'} playlist-play-btn" data-track-id="${tr.id}" ${!avail ? 'disabled' : ''}>
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content"><span>${lbl}</span></span>
          </button>
        </div>
      `;
    }).join('');
    const body = `<p class="modal-sub">${this.i18n.t('playlist_empty_note')}</p>${rows}`;
    const footer = slBtnHtml('sl-stone', 'btn-pl-close', `<span>${this.i18n.t('close')}</span>`, 'modal-cta-sm');
    this.modalRoot.innerHTML = ornateModalHtml(this.i18n.t('playlist_title'), body, footer);
    this.modalRoot.classList.remove('hidden');

    this.modalRoot.querySelectorAll('[data-track-id]').forEach((b) => {
      b.addEventListener('click', async () => {
        await this.audio.playTrack(b.dataset.trackId, { loop: true });
        this.openPlaylistModal();
      });
    });
    this.modalRoot.querySelector('#btn-pl-close')?.addEventListener('click', () => this.closeModal());
  }

  openLanguagePickerModal() {
    this._clearLivesModalTimer();
    const cur = this.i18n.getLang();
    const body = `<div class="lang-grid-modal">
      ${SUPPORTED_LANGUAGES.map((l) => `
        <button class="sl-btn ${l.code === cur ? 'sl-jade is-current' : 'sl-stone'} lang-opt-btn" data-lang-pick="${l.code}">
          <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
          <span class="sl-content"><span>${l.nativeName}</span></span>
        </button>
      `).join('')}
    </div>`;
    const footer = slBtnHtml('sl-stone', 'btn-lang-close', `<span>${this.i18n.t('close')}</span>`, 'modal-cta-sm');
    this.modalRoot.innerHTML = ornateModalHtml(this.i18n.t('settings_language'), body, footer);
    this.modalRoot.classList.remove('hidden');

    this.modalRoot.querySelectorAll('[data-lang-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        this.i18n.setLang(b.dataset.langPick);
        this.closeModal();
        if (this.currentView === 'home') this.showHome();
        else if (this.currentView === 'map') this.showMap();
        else if (this.currentView === 'game' && this.activeLevel) this.startLevel(this.activeLevel.id, this.isDailyMode);
      });
    });
    this.modalRoot.querySelector('#btn-lang-close')?.addEventListener('click', () => this.closeModal());
  }

  openSettingsModal() {
    this._clearLivesModalTimer();
    const hideExt = false;
    const body = `
      <div class="setting-row">
        <span>${this.i18n.t('settings_music')}</span>
        <input type="range" id="rng-music" min="0" max="1" step="0.05" value="${this.save.data.musicVolume}" />
      </div>
      <div class="setting-row">
        <span>${this.i18n.t('settings_sfx')}</span>
        <input type="range" id="rng-sfx" min="0" max="1" step="0.05" value="${this.save.data.sfxVolume}" />
      </div>
      <div class="setting-row">
        <span>${this.i18n.t('settings_calm')}</span>
        <input type="checkbox" id="chk-calm" ${this.save.data.calmMode ? 'checked' : ''} />
      </div>
      <div class="settings-actions-grid">
        ${slBtnHtml('sl-stone', 'btn-set-lang', `${ICONS.globe}<span>${this.i18n.t('settings_language')}</span>`, 'modal-cta-sm')}
        ${hideExt ? '' : `
          <a class="sl-btn sl-stone modal-cta-sm" href="confidentialite.html" target="_blank" rel="noopener noreferrer">
            <span class="sl-bg" aria-hidden="true"><span class="sl-l"></span><span class="sl-m"></span><span class="sl-r"></span></span>
            <span class="sl-content"><span>${this.i18n.t('settings_privacy')}</span></span>
          </a>
        `}
        ${slBtnHtml('sl-terra', 'btn-set-reset', `<span>${this.i18n.t('settings_reset')}</span>`, 'modal-cta-sm')}
      </div>
    `;
    const footer = slBtnHtml('sl-stone', 'btn-set-close', `<span>${this.i18n.t('close')}</span>`, 'modal-cta-sm');
    this.modalRoot.innerHTML = ornateModalHtml(this.i18n.t('settings'), body, footer);
    this.modalRoot.classList.remove('hidden');

    this.modalRoot.querySelector('#rng-music')?.addEventListener('input', (e) => {
      this.audio.setMusicVolume(Number(e.target.value));
    });
    this.modalRoot.querySelector('#rng-sfx')?.addEventListener('input', (e) => {
      this.audio.setSfxVolume(Number(e.target.value));
    });
    this.modalRoot.querySelector('#chk-calm')?.addEventListener('change', (e) => {
      this.save.data.calmMode = Boolean(e.target.checked);
      this.save.save();
    });
    this.modalRoot.querySelector('#btn-set-lang')?.addEventListener('click', () => this.openLanguagePickerModal());
    this.modalRoot.querySelector('#btn-set-reset')?.addEventListener('click', () => this._openResetConfirmModal());
    this.modalRoot.querySelector('#btn-set-close')?.addEventListener('click', () => this.closeModal());
  }

  // Confirmation dans le cadre sculpté du jeu (plus de petite fenêtre grise du navigateur, non traduite)
  _openResetConfirmModal() {
    this._clearLivesModalTimer();
    const body = `<p class="modal-sub">${this.i18n.t('settings_reset_confirm')}</p>`;
    const footer = `
      <div class="modal-btn-col">
        ${slBtnHtml('sl-jade', 'btn-reset-cancel', `<span class="gold-relief-text">${this.i18n.t('cancel')}</span>`, 'modal-cta')}
        ${slBtnHtml('sl-terra', 'btn-reset-yes', `<span>${this.i18n.t('settings_reset')}</span>`, 'modal-cta-sm')}
      </div>
    `;
    this.modalRoot.innerHTML = ornateModalHtml(this.i18n.t('settings'), body, footer);
    this.modalRoot.classList.remove('hidden');
    this.modalRoot.querySelector('#btn-reset-cancel')?.addEventListener('click', () => this.openSettingsModal());
    this.modalRoot.querySelector('#btn-reset-yes')?.addEventListener('click', () => {
      this.save.resetAll();
      this.closeModal();
      this.showHome();
    });
  }

  openHelpModal() {
    this._clearLivesModalTimer();
    const body = `
      <p class="modal-sub" style="text-align:start;">${this.i18n.t('help_rule_1')}</p>
      <p class="modal-sub" style="text-align:start;">${this.i18n.t('help_rule_2')}</p>
      <p class="modal-sub" style="text-align:start;">${this.i18n.t('help_rule_3')}</p>
      <p class="modal-sub" style="text-align:start;">${this.i18n.t('help_rule_4')}</p>
    `;
    const footer = slBtnHtml('sl-jade', 'btn-help-close', `<span class="gold-relief-text">${this.i18n.t('ok')}</span>`, 'modal-cta-sm');
    this.modalRoot.innerHTML = ornateModalHtml(this.i18n.t('help_title'), body, footer);
    this.modalRoot.classList.remove('hidden');
    this.modalRoot.querySelector('#btn-help-close')?.addEventListener('click', () => this.closeModal());
  }

}

function i18nSiteTitle(i18n, lvl, ch) {
  return `${i18n.t(ch.key)} · ${i18n.t('level_n', { n: lvl.id })}`;
}

if (typeof window !== 'undefined') {
  const start = () => {
    const app = new ArcheologueApp();
    window.__ARCHEOLOGUE_APP__ = app;
    const ready = app.init();
    if (/[?&]demo=1\b/.test(location.search)) {
      // Mesure automatique de fluidité (voir src/core/autoDemo.js) — jamais chargée pour les joueurs
      Promise.resolve(ready).then(() => import('./core/autoDemo.js')).then((m) => m.runAutoDemo(app)).catch(() => {});
    }
  };
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
}
