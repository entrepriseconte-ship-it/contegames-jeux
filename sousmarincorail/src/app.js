// Le Sous-Marin de Corail — Contrôleur Principal UI + Boucle 60 FPS (CONTE GAMES STUDIO)

import { OCEANS, MISSION_FAMILIES, MISSION_BRIEFING_KEYS, MISSION_ICONS } from './core/constants.js';
import { SaveManager } from './core/saveManager.js';
import { CoralGameEngine } from './core/gameEngine.js';
import { CoralRenderer4K } from './render/renderer4k.js';
import { AudioManager } from './audio/audioManager.js';
const WEB_LINKS = { studioAppsUrl: 'https://contegames.com/', localPrivacyPolicyUrl: 'confidentialite.html' };
const webPlatform = {
  isGamePix: () => false, needsAgeGate: () => false, needsConsentGate: () => false,
  isRewardedAvailable: () => false, async initialize() {}, onPauseChange() {},
  async maybeShowInterstitialAfterVictory() {}, notifyGamePixProgress() {},
  async showRewarded() { return { rewarded: false }; }
};
import { I18nManager } from './i18n/i18n.js';
import { LEVELS_100 } from './data/levels100.js';
import {
  MAX_LIVES, LIFE_COIN_COST, UNLIMITED_2H_COST, loadLivesSave, storeLivesSave, livesActiveForLevel, coinsForVictory,
  syncLives, canPlay, loseLife, addCoins, buyLifeWithCoins, buyUnlimited2h, claimDailyGift, grantLifeFromAd, refundLife, formatMs
} from './core/lives.js';
import { createStoreReview } from './platform/storeReview.js';

const storeReview = createStoreReview('sous_marin_corail');
if (typeof window !== 'undefined') window.__CONTE_STORE_REVIEW__ = storeReview;

const $ = (id) => document.getElementById(id);

class CoralSubApp {
  constructor() {
    this.save = new SaveManager();
    this.i18n = new I18nManager(this.save);
    this.audio = new AudioManager(this.save);
    this.ads = webPlatform;
    this.engine = new CoralGameEngine(this.audio);
    this.canvas = $('game-canvas');
    this.renderer = new CoralRenderer4K(this.canvas, this.engine);

    this.activeScreen = 'home';
    this.selectedOcean = 1;
    this.fpsVisible = new URLSearchParams(window.location.search).get('fps') === '1';
    this._fpsFrames = 0;
    this._fpsAcc = 0;
    this._lastTs = 0;
    this._hudSyncAcc = 0;
    this._briefingTimer = null;

    // Règle des 5 vies dès la mission 5 (06/12) : sauvegarde séparée, horloge réelle
    this.lives = loadLivesSave();
    if (syncLives(this.lives).changed) storeLivesSave(this.lives);
    this._pendingLevel = null;
    this._lifeLostThisDefeat = false;
    this._livesUiKey = '';
    setInterval(() => this._tickLives(), 1000);

    if (this.ads.isGamePix()) {
      document.body.classList.add('mode-gamepix');
    }
    if (this.fpsVisible) {
      $('fps-badge')?.classList.remove('hidden');
    }

    this._bindEngineCallbacks();
    this._bindEvents();
    this._applyStaticTranslations();
    this.audio.loadPlaylistManifest();
    this.ads.initialize();

    this._startLoop();
    this._checkInitialGates();
  }

  _bindEngineCallbacks() {
    this.engine.onHudDirty = () => this._updateGameHud();

    this.engine.onVictory = async (info) => {
      const isReplay = (this.save.data.starsByLevel?.[info.levelId] || 0) > 0;
      this.save.recordVictory(info.levelId, info.stars, info.stats);
      // Économie serrée : 20 à 30 pièces d'or sur 1re victoire, 5 pièces sur replay, jamais rien sur un raté
      info.isReplay = isReplay;
      info.coinsGained = coinsForVictory(info.stars, isReplay);
      addCoins(this.lives, info.coinsGained);
      storeLivesSave(this.lives);
      this._refreshLivesUi(true);
      this._updateGameHud();
      await this.ads.maybeShowInterstitialAfterVictory();
      // Laisser 0.75s pour savourer la fête sous-marine avant la modale Victoire sculptée
      setTimeout(() => {
        if (this.engine.status === 'victory' && this.activeScreen === 'game') {
          this.showVictoryModal(info);
          storeReview.recordVictory().catch(() => {});
        }
      }, 700);
    };

    this.engine.onDefeat = (info) => {
      // Vraie défaite (O₂ épuisé / coque détruite) dès la mission 5 : −1 vie. Quitter ne coûte rien.
      info.lifeLost = false;
      if (livesActiveForLevel(info.levelId)) {
        info.lifeLost = loseLife(this.lives).lost;
        storeLivesSave(this.lives);
      }
      this._lifeLostThisDefeat = info.lifeLost;
      this._refreshLivesUi(true);
      setTimeout(() => {
        if (this.engine.status === 'defeat' && this.activeScreen === 'game') {
          this.showDefeatModal(info);
        }
      }, 260);
    };
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.renderer.resize());
    window.addEventListener('pointerdown', () => this.audio.unlockOnGesture(), { once: true });
    // 06/12 : ouvrir le son aussi à la 1re touche clavier. Sinon un joueur 100 % clavier ouvrait la carte son
    // au 1er choc de méduse, en pleine partie (sur certains PC Windows, Chrome bloque alors jusqu'à 10 s).
    window.addEventListener('keydown', () => this.audio.unlockOnGesture(), { once: true });

    // Clavier PC : Flèches / ZQSD / WASD / Espace (Pince) / E (Sonar) / Shift (Turbo) / Échap (Pause) / F2 (FPS)
    window.addEventListener('keydown', (e) => {
      if (e.code === 'F2') {
        this.fpsVisible = !this.fpsVisible;
        $('fps-badge')?.classList.toggle('hidden', !this.fpsVisible);
        return;
      }
      if (e.code === 'Escape' && this.activeScreen === 'game') {
        if (this.engine.status === 'playing') this.pauseGame();
        else if (this.engine.status === 'paused') this.resumeGame();
        return;
      }
      if (this.activeScreen !== 'game' || this.engine.status !== 'playing') return;

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      // Si le briefing est ouvert, Espace ou Entrée le ferme proprement (et relance le chrono O2 au 1er geste)
      if (this.engine.briefingPaused) {
        if (e.code === 'Space' || e.code === 'Enter') {
          this.hideMissionBriefing();
          return;
        }
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyZ', 'KeyQ', 'KeyE'].includes(e.code)) {
          this.hideMissionBriefing();
        }
      }
      this.engine.keys.add(e.code);
      if (e.code === 'Space') this.engine.triggerClaw();
      if (e.code === 'KeyE') this.engine.triggerSonar();
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        this.engine.setTurbo(true);
        $('btn-act-turbo')?.classList.add('is-pressed');
      }
    });

    window.addEventListener('keyup', (e) => {
      this.engine.keys.delete(e.code);
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        this.engine.setTurbo(false);
        $('btn-act-turbo')?.classList.remove('is-pressed');
      }
    });

    // Clic / glissé direct sur le Canvas pour piloter le sous-marin ou agripper une cible (multi-touch propre)
    let canvasPointerId = null;
    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.activeScreen !== 'game' || this.engine.status !== 'playing') return;
      this.hideMissionBriefing();
      canvasPointerId = e.pointerId;
      const wp = this.renderer.screenToWorld(e.clientX, e.clientY);
      this.engine.setMoveTarget(wp.x, wp.y);
    });
    window.addEventListener('pointermove', (e) => {
      if (canvasPointerId === null || e.pointerId !== canvasPointerId || this.activeScreen !== 'game' || this.engine.status !== 'playing') return;
      const wp = this.renderer.screenToWorld(e.clientX, e.clientY);
      this.engine.setMoveTarget(wp.x, wp.y);
    });
    const endCanvasDrag = (e) => {
      if (e.pointerId === canvasPointerId) canvasPointerId = null;
    };
    window.addEventListener('pointerup', endCanvasDrag);
    window.addEventListener('pointercancel', endCanvasDrag);

    // Joystick tactile virtuel ergonomique (pouce gauche)
    const joyPad = $('virtual-joy');
    const joyKnob = $('virtual-joy-knob');
    let joyPointerId = null;
    const updateJoy = (clientX, clientY) => {
      const r = joyPad.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const maxR = r.width * 0.34;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const d = Math.hypot(dx, dy);
      if (d > maxR) {
        dx = (dx / d) * maxR;
        dy = (dy / d) * maxR;
      }
      joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      this.engine.setJoystick(dx / maxR, dy / maxR, true);
    };
    joyPad.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      this.hideMissionBriefing();
      joyPointerId = e.pointerId;
      joyPad.setPointerCapture(e.pointerId);
      updateJoy(e.clientX, e.clientY);
    });
    joyPad.addEventListener('pointermove', (e) => {
      if (e.pointerId !== joyPointerId) return;
      e.stopPropagation();
      updateJoy(e.clientX, e.clientY);
    });
    const endJoy = (e) => {
      if (e.pointerId !== joyPointerId) return;
      joyPointerId = null;
      joyKnob.style.transform = 'translate(0px, 0px)';
      this.engine.setJoystick(0, 0, false);
    };
    joyPad.addEventListener('pointerup', endJoy);
    joyPad.addEventListener('pointercancel', endJoy);

    // Boutons d'action Pince / Sonar / Turbo (pouce droit >= 48 px)
    $('btn-act-claw').addEventListener('click', (e) => {
      e.stopPropagation();
      this.engine.triggerClaw();
    });
    $('btn-act-sonar').addEventListener('click', (e) => {
      e.stopPropagation();
      this.engine.triggerSonar();
    });
    const turboBtn = $('btn-act-turbo');
    const startTurbo = (e) => {
      e.stopPropagation();
      this.engine.setTurbo(true);
      turboBtn.classList.add('is-pressed');
    };
    const stopTurbo = () => {
      this.engine.setTurbo(false);
      turboBtn.classList.remove('is-pressed');
    };
    turboBtn.addEventListener('pointerdown', startTurbo);
    turboBtn.addEventListener('pointerup', stopTurbo);
    turboBtn.addEventListener('pointerleave', stopTurbo);
    turboBtn.addEventListener('pointercancel', stopTurbo);

    // Accueil
    $('btn-home-play').addEventListener('click', () => {
      const targetLvl = Math.min(this.save.data.currentLevel || 1, this.save.data.highestUnlocked || 1);
      this.tryStartLevel(targetLvl);
    });
    $('btn-home-lives')?.addEventListener('click', () => this.openLivesModal(null));
    $('btn-home-map').addEventListener('click', () => this.showOceanMapModal());
    $('btn-home-collection').addEventListener('click', () => this.showCollectionModal());
    $('btn-home-music').addEventListener('click', () => this.showPlaylistModal());
    $('btn-home-lang').addEventListener('click', () => this.showLanguageModal());
    $('btn-home-settings').addEventListener('click', () => this.showSettingsModal());

    // HUD Jeu
    $('btn-game-home').addEventListener('click', () => this.showHome());
    $('btn-game-music').addEventListener('click', () => this.showPlaylistModal());
    $('btn-game-help').addEventListener('click', () => this.showTutorialModal(true));
    $('btn-game-pause').addEventListener('click', () => this.pauseGame());
    $('btn-briefing-ok')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.hideMissionBriefing();
    });
    $('mission-briefing')?.addEventListener('click', (e) => {
      if (e.target === $('mission-briefing')) this.hideMissionBriefing();
    });

    // Pause
    $('btn-pause-resume').addEventListener('click', () => this.resumeGame());
    $('btn-pause-restart').addEventListener('click', () => {
      this._hidePause();
      // Rejouer en cours de mission = abandon : aucune vie retirée
      this.tryStartLevel(this.engine.level?.id || 1, { skipTutorial: true });
    });
    $('btn-pause-home').addEventListener('click', () => {
      this._hidePause();
      this.showHome();
    });
  }

  _startLoop() {
    const tick = (ts) => {
      const rawDt = this._lastTs ? (ts - this._lastTs) / 1000 : 1 / 60;
      this._lastTs = ts;
      const dt = Math.min(0.1, Math.max(0.001, rawDt));

      this.engine.update(dt);
      this.renderer.render(dt);

      // Rafraîchir le HUD O2/Sonar à ~10 Hz
      if (this.activeScreen === 'game' && this.engine.status === 'playing') {
        this._hudSyncAcc += dt;
        if (this._hudSyncAcc >= 0.1) {
          this._hudSyncAcc = 0;
          this._updateGameHud();
        }
      }

      // Compteur FPS
      this._fpsFrames++;
      this._fpsAcc += rawDt;
      if (this._fpsAcc >= 0.5) {
        const fps = Math.round(this._fpsFrames / this._fpsAcc);
        this._fpsFrames = 0;
        this._fpsAcc = 0;
        if (this.fpsVisible) {
          const el = $('fps-badge');
          if (el) el.textContent = `${fps} FPS`;
        }
      }

      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  _applyStaticTranslations() {
    const t = (k, v) => this.i18n.t(k, v);
    $('home-title').textContent = t('title');
    $('home-subtitle').textContent = t('subtitle');
    $('lbl-home-play').textContent = t('play');
    $('lbl-home-map').textContent = t('map');
    $('lbl-home-collection').textContent = t('collection');
    $('link-more-apps').textContent = t('link_other_apps');
    if ($('lbl-hud-lives')) $('lbl-hud-lives').textContent = t('hud_lives');
    this.renderer.labels = { sanctuary: t('sanctuary') };
    this._refreshLivesUi(true);

    $('lbl-hud-o2').textContent = t('hud_o2');
    $('lbl-hud-hull').textContent = t('hud_hull');
    $('lbl-hud-goal').textContent = t('hud_goal');

    $('lbl-act-claw').textContent = `⚓ ${t('btn_claw')}`;
    $('lbl-act-sonar').textContent = `◎ ${t('btn_sonar')}`;
    $('lbl-act-turbo').textContent = `⚡ ${t('btn_turbo')}`;

    $('lbl-pause-title').textContent = t('pause');
    $('lbl-pause-resume').textContent = t('resume');
    $('lbl-pause-restart').textContent = t('btn_restart');
    $('lbl-pause-home').textContent = t('home');
    if ($('lbl-briefing-ok')) $('lbl-briefing-ok').textContent = t('btn_briefing_ok');
    if ($('briefing-o2-note')) $('briefing-o2-note').textContent = `⏸ ${t('briefing_o2_paused')}`;

    if (this.activeScreen === 'game') {
      this._updateGameHud();
    }
  }

  showHome() {
    this.closeModal();
    this._hidePause();
    this.hideMissionBriefing();
    this.activeScreen = 'home';
    this.engine.status = 'idle';
    this.renderer.setMode('home');
    $('screen-home').classList.remove('hidden');
    $('screen-game').classList.add('hidden');
    this._applyStaticTranslations();
  }

  startLevel(levelId, opts = {}) {
    const lvl = LEVELS_100.find((l) => l.id === levelId) || LEVELS_100[0];
    this.closeModal();
    this._hidePause();
    this.hideMissionBriefing();
    this.activeScreen = 'game';
    this.renderer.preloadBiomeForLevel(lvl.id);
    this.renderer.setMode('game');
    $('screen-home').classList.add('hidden');
    $('screen-game').classList.remove('hidden');
    this.engine.loadLevel(lvl);
    this.audio.onLevelStart();
    this._applyStaticTranslations();
    this._updateGameHud();

    if (lvl.id === 1 && !this.save.data.tutorialDone && !opts.skipTutorial) {
      this.showTutorialModal(false);
    } else {
      this.showMissionBriefing(lvl);
    }
  }

  showMissionBriefing(lvl = this.engine.level, durationMs = 6500) {
    if (!lvl) return;
    const wrap = $('mission-briefing');
    if (!wrap) return;
    const t = (k, v) => this.i18n.t(k, v);
    const famKey = MISSION_FAMILIES[lvl.family] || 'family_harvest';
    const briefKey = lvl.briefKey || MISSION_BRIEFING_KEYS[lvl.family] || 'brief_harvest';
    const iconSrc = MISSION_ICONS[lvl.family] || './assets/sprites/clam.webp';

    $('briefing-icon').src = iconSrc;
    $('briefing-title').textContent = `${t('level_short', { n: lvl.id })} — ${t(famKey)}`;
    $('briefing-text').textContent = t(briefKey);
    if ($('lbl-briefing-ok')) $('lbl-briefing-ok').textContent = t('btn_briefing_ok');
    if ($('briefing-o2-note')) $('briefing-o2-note').textContent = `⏸ ${t('briefing_o2_paused')}`;

    // Chrono O2 strictement en pause tant que le briefing est affiché !
    this.engine.briefingPaused = true;
    wrap.classList.remove('hidden');
    if (this._briefingTimer) clearTimeout(this._briefingTimer);
    if (durationMs > 0) {
      this._briefingTimer = setTimeout(() => {
        this.hideMissionBriefing();
      }, durationMs);
    }
  }

  hideMissionBriefing() {
    if (this._briefingTimer) {
      clearTimeout(this._briefingTimer);
      this._briefingTimer = null;
    }
    this.engine.briefingPaused = false;
    $('mission-briefing')?.classList.add('hidden');
  }

  pauseGame() {
    if (this.engine.status !== 'playing') return;
    this.engine.status = 'paused';
    this.audio.pauseForGate('pause');
    $('pause-veil').classList.remove('hidden');
  }

  resumeGame() {
    if (this.engine.status !== 'paused') return;
    this._hidePause();
    this.engine.status = 'playing';
    this.audio.resumeFromGate('pause');
  }

  _hidePause() {
    $('pause-veil').classList.add('hidden');
  }

  _updateGameHud() {
    const lvl = this.engine.level;
    if (!lvl) return;
    const t = (k, v) => this.i18n.t(k, v);
    const famKey = MISSION_FAMILIES[lvl.family] || 'family_rescue';

    $('hud-level-txt').textContent = t('level_short', { n: lvl.id });
    $('hud-family-txt').textContent = t(famKey);

    const o2Sec = Math.ceil(this.engine.oxygen);
    const o2Pct = Math.max(0, Math.min(100, (this.engine.oxygen / Math.max(1, this.engine.oxygenMax)) * 100));
    $('val-hud-o2').textContent = `${o2Sec}s`;
    $('o2-bar-fill').style.width = `${o2Pct.toFixed(0)}%`;
    $('pill-o2').classList.toggle('hud-danger', o2Pct < 24);

    const hearts = '❤️'.repeat(this.engine.hull) + '🖤'.repeat(Math.max(0, this.engine.hullMax - this.engine.hull));
    $('val-hud-hull').textContent = hearts;
    $('pill-hull').classList.toggle('hud-danger', this.engine.hull <= 1);

    const { done, total } = this.engine.getObjectiveCounts();
    $('val-hud-goal').textContent = `${done}/${total}`;

    // Bandeau permanent d'étape active sous le HUD (espace insécable avant « ! » pour éviter un « ! » orphelin sur iPhone)
    const stepEl = $('step-banner-text');
    if (stepEl) {
      const stepKey = this.engine.getActiveStepKey();
      stepEl.textContent = t(stepKey).replace(/ !/g, '\u00A0!');
    }

    $('btn-act-sonar').classList.toggle('cooldown', this.engine.sonarCooldown > 0.05);
  }

  // ==================== 5 VIES DÈS LA MISSION 5 (règle d'Anthony du 06/12) ====================

  /** Démarre une mission seulement s'il reste une vie (missions 1 à 4 toujours libres). */
  tryStartLevel(levelId, opts = {}) {
    if (!canPlay(this.lives, levelId)) {
      storeLivesSave(this.lives);
      this.openLivesModal({ levelId, opts });
      return false;
    }
    this.startLevel(levelId, opts);
    return true;
  }

  _livesInfo() {
    const info = syncLives(this.lives);
    if (info.changed) storeLivesSave(this.lives);
    return info;
  }

  _tickLives() {
    this._refreshLivesUi(false);
  }

  /** Met à jour la pastille de l'accueil, le HUD et la fenêtre des vies (seulement si le texte change). */
  _refreshLivesUi(force) {
    const t = (k, v) => this.i18n.t(k, v);
    const L = this._livesInfo();
    const hearts = L.isUnlimited ? '❤️ ∞' : `❤️ ${L.lives}/${MAX_LIVES}`;
    const timer = L.isUnlimited ? `∞ ${formatMs(L.unlimitedRemainingMs)}` : (L.isFull ? '' : `⏳ ${formatMs(L.msToNextLife)}`);
    const key = `${hearts}|${timer}|${L.coins}|${this.i18n.lang}`;
    if (!force && key === this._livesUiKey && !$('lives-status')) return;
    this._livesUiKey = key;

    const hh = $('home-lives-hearts');
    if (hh) {
      hh.textContent = hearts;
      $('home-lives-timer').textContent = timer;
      $('home-lives-timer').classList.toggle('hidden', !timer);
      $('home-coins').textContent = `🪙 ${L.coins}`;
    }
    const hudLives = $('hud-lives');
    if (hudLives) {
      const lvl = this.engine.level;
      hudLives.classList.toggle('hidden', !(this.activeScreen === 'game' && lvl && livesActiveForLevel(lvl.id)));
      $('val-hud-lives').textContent = hearts;
    }

    // Fenêtre « Plus de vies ! » ouverte : minuteur en direct + boutons selon l'état
    const st = $('lives-status');
    if (st) {
      st.textContent = L.isUnlimited ? `∞ ${t('lives_unlimited', { t: formatMs(L.unlimitedRemainingMs) })}`
        : (L.isFull ? t('lives_full') : `⏳ ${t('lives_next', { t: formatMs(L.msToNextLife) })}`);
      $('lives-hearts').textContent = hearts;
      $('lives-coins').textContent = `🪙 ${L.coins}`;
      $('btn-lives-gift').classList.toggle('hidden', !L.canClaimDailyGift);
      const needLife = !L.isFull && !L.isUnlimited;
      $('btn-lives-buy').classList.toggle('hidden', !needLife);
      $('btn-lives-ad').classList.toggle('hidden', !needLife || !this.ads.isRewardedAvailable());
      // Une vie est revenue pendant que la fenêtre est ouverte : la mission demandée repart toute seule
      if (this._pendingLevel && canPlay(this.lives, this._pendingLevel.levelId)) this._launchPending();
    }
  }

  _launchPending() {
    const p = this._pendingLevel;
    this._pendingLevel = null;
    this.closeModal();
    if (p) this.startLevel(p.levelId, p.opts || {});
  }

  /** Fenêtre sculptée « Plus de vies ! » : minuteur 5 min, cadeau du jour, +1 vie, pass 2 h, pub, attendre. */
  openLivesModal(pending = null) {
    const t = (k, v) => this.i18n.t(k, v);
    this._pendingLevel = pending;
    if (this.engine.status === 'playing') this.engine.status = 'paused';
    const nbsp = (s) => String(s).replace(/ ∞/g, '\u00A0∞').replace(/ :/g, '\u00A0:').replace(/ !/g, '\u00A0!');
    const card = this.openModal(`
      <h2 id="lives-title" class="modal-title-3d">${nbsp(t('lives_title'))}</h2>
      <div class="modal-scroll lives-scroll">
      <div class="lives-header-bar">
        <div class="lives-top-row">
          <div id="lives-hearts" class="hud-9slice lives-hearts-chip">❤️ 0/${MAX_LIVES}</div>
          <div id="lives-coins" class="hud-9slice lives-hearts-chip">🪙 0</div>
        </div>
        <div class="lives-loss-row"><div id="lives-status" class="hud-9slice lives-status-chip">⏳</div></div>
      </div>
      <p class="modal-desc lives-desc">${t('lives_desc')}</p>
      <div class="modal-stack lives-actions">
        <button id="btn-lives-gift" class="btn-3slice btn-gold" type="button"><span class="btn-label">🎁 ${nbsp(t('btn_gift'))}</span></button>
        <button id="btn-lives-buy" class="btn-3slice btn-aqua" type="button"><span id="lbl-lives-buy" class="btn-label">${nbsp(t('btn_buy_life'))} · 🪙 ${LIFE_COIN_COST}</span></button>
        <button id="btn-lives-pass" class="btn-3slice btn-coral" type="button"><span id="lbl-lives-pass" class="btn-label">${nbsp(t('btn_buy_pass'))} · 🪙 ${UNLIMITED_2H_COST}</span></button>
        <button id="btn-lives-ad" class="btn-3slice btn-aqua" type="button"><span class="btn-label">📺 ${nbsp(t('btn_ad_life'))}</span></button>
      </div>
      <p id="lives-msg" class="lives-msg" aria-live="polite"></p>
      </div>
      <div class="modal-row">
        <button id="btn-lives-wait" class="btn-3slice btn-coral" type="button"><span class="btn-label">${t('btn_wait')}</span></button>
      </div>
    `);
    card.classList.add('lives-card');
    const after = (res) => {
      storeLivesSave(this.lives);
      const msg = $('lives-msg');
      if (msg) msg.textContent = res.ok ? '' : (res.reason === 'coins' ? t('not_enough_coins') : (res.reason === 'full' ? t('lives_full') : ''));
      this._refreshLivesUi(true);
      if (res.ok && this._pendingLevel && canPlay(this.lives, this._pendingLevel.levelId)) this._launchPending();
    };
    card.querySelector('#btn-lives-gift').addEventListener('click', () => after(claimDailyGift(this.lives)));
    card.querySelector('#btn-lives-buy').addEventListener('click', () => after(buyLifeWithCoins(this.lives)));
    card.querySelector('#btn-lives-pass').addEventListener('click', () => after(buyUnlimited2h(this.lives)));
    card.querySelector('#btn-lives-ad').addEventListener('click', async () => {
      const res = await this.ads.showRewarded('extra_life');
      after(res.rewarded ? grantLifeFromAd(this.lives) : { ok: false });
    });
    card.querySelector('#btn-lives-wait').addEventListener('click', () => {
      this._pendingLevel = null;
      this.closeModal();
      if (this.activeScreen === 'game' && this.engine.status !== 'playing') this.showHome();
    });
    this._refreshLivesUi(true);
  }

  // Petites portes d'accès pour le robot de contrôle (tools/verify_vies_06-12.mjs)
  getLives() { const i = this._livesInfo(); return { ...i, save: { ...this.lives } }; }
  setLivesSave(patch) { Object.assign(this.lives, patch); storeLivesSave(this.lives); this._refreshLivesUi(true); return this.getLives(); }

  // ==================== MODALES 9-SLICE ====================

  openModal(html) {
    const card = $('modal-card');
    card.classList.remove('lives-card');
    card.innerHTML = html;
    $('modal-overlay').classList.remove('hidden');
    return card;
  }

  closeModal() {
    $('modal-overlay').classList.add('hidden');
    $('modal-card').innerHTML = '';
  }

  _checkInitialGates() {
    if (this.ads.needsAgeGate()) {
      this.showAgeGateModal();
    } else if (this.ads.needsConsentGate()) {
      this.showRgpdModal();
    }
  }

  showAgeGateModal() {
    const t = (k) => this.i18n.t(k);
    const card = this.openModal(`
      <h2 class="modal-title-3d">${t('age_title')}</h2>
      <p class="modal-desc">${t('age_desc')}</p>
      <div class="modal-stack">
        <button class="btn-3slice btn-aqua" data-age="under13" type="button"><span class="btn-label">${t('age_under13')}</span></button>
        <button class="btn-3slice btn-aqua" data-age="13_15" type="button"><span class="btn-label">${t('age_13_15')}</span></button>
        <button class="btn-3slice btn-gold" data-age="16_plus" type="button"><span class="btn-label">${t('age_16_plus')}</span></button>
      </div>
    `);
    card.querySelectorAll('[data-age]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.ads.setAgeGroup(btn.dataset.age);
        this.closeModal();
        if (this.ads.needsConsentGate()) this.showRgpdModal();
      });
    });
  }

  showRgpdModal() {
    const t = (k) => this.i18n.t(k);
    const card = this.openModal(`
      <h2 class="modal-title-3d">${t('rgpd_title')}</h2>
      <p class="modal-desc">${t('rgpd_desc')}</p>
      <div class="modal-stack">
        <button id="btn-rgpd-accept" class="btn-3slice btn-gold" type="button"><span class="btn-label">${t('rgpd_accept')}</span></button>
        <button id="btn-rgpd-nonpers" class="btn-3slice btn-aqua" type="button"><span class="btn-label">${t('rgpd_nonpers')}</span></button>
      </div>
      <a class="privacy-link" href="${WEB_LINKS.localPrivacyPolicyUrl}" target="_blank" rel="noopener noreferrer">${t('privacy_policy')}</a>
    `);
    card.querySelector('#btn-rgpd-accept').addEventListener('click', () => {
      this.ads.setAdConsent('personalized');
      this.closeModal();
    });
    card.querySelector('#btn-rgpd-nonpers').addEventListener('click', () => {
      this.ads.setAdConsent('non_personalized');
      this.closeModal();
    });
  }

  showTutorialModal(fromHelpButton = false) {
    const t = (k, v) => this.i18n.t(k, v);
    const wasPlaying = this.engine.status === 'playing';
    if (wasPlaying) this.engine.status = 'paused';
    const lvl = this.engine.level;
    const missionBannerHtml = lvl
      ? `<div class="hud-9slice tuto-item" style="margin-bottom:8px;">
           <img src="${MISSION_ICONS[lvl.family] || './assets/sprites/clam.webp'}" alt="" />
           <p><strong>${t('level_short', { n: lvl.id })} — ${t(MISSION_FAMILIES[lvl.family] || 'family_harvest')}</strong><br/>${t(MISSION_BRIEFING_KEYS[lvl.family] || 'brief_harvest')}</p>
         </div>`
      : '';
    const card = this.openModal(`
      <h2 class="modal-title-3d">${t('tuto_title')}</h2>
      <div class="modal-scroll">
        ${missionBannerHtml}
        <div class="tuto-list">
          <div class="hud-9slice tuto-item">
            <img src="./assets/sprites/submarine.webp" alt="" />
            <p>${t('tuto_1')}</p>
          </div>
          <div class="hud-9slice tuto-item">
            <img src="./assets/sprites/turtle.webp" alt="" />
            <p>${t('tuto_2')}</p>
          </div>
          <div class="hud-9slice tuto-item">
            <img src="./assets/sprites/jellyfish.webp" alt="" />
            <p>${t('tuto_3')}</p>
          </div>
          <div class="hud-9slice tuto-item">
            <img src="./assets/sprites/chest.webp" alt="" />
            <p>${t('tuto_4')}</p>
          </div>
        </div>
      </div>
      <div class="modal-row">
        <button id="btn-tuto-ok" class="btn-3slice btn-gold" type="button"><span class="btn-label">${t('tuto_go')}</span></button>
      </div>
    `);
    card.querySelector('#btn-tuto-ok').addEventListener('click', () => {
      if (!fromHelpButton) {
        this.save.data.tutorialDone = true;
        this.save.save();
      }
      this.closeModal();
      if (wasPlaying) this.engine.status = 'playing';
      if (lvl) this.showMissionBriefing(lvl);
    });
  }

  showVictoryModal(info) {
    const t = (k) => this.i18n.t(k);
    const starsHtml = [1, 2, 3]
      .map((i) => `<img src="./assets/ui/${i <= info.stars ? 'star_3d_gold.webp' : 'star_3d_empty.webp'}" alt="" />`)
      .join('');
    const hasNext = info.levelId < 100;
    const card = this.openModal(`
      <h2 class="modal-title-3d">${t('victory_title')}</h2>
      <div class="victory-stars">${starsHtml}</div>
      <p class="modal-desc">${t('victory_msg')}</p>
      <div class="victory-stats">
        <div class="hud-9slice hud-stat-pill">
          <span class="hud-label">${t('stat_o2_left')}</span>
          <span class="hud-value">${info.oxygenLeft}s</span>
        </div>
        <div class="hud-9slice hud-stat-pill">
          <span class="hud-label">${t('stat_hull_left')}</span>
          <span class="hud-value">${info.hullLeft}/${info.hullMax}</span>
        </div>
        ${info.coinsGained ? `<div id="vic-coins" class="hud-9slice hud-stat-pill coin-gain-pill">
          <span class="hud-value">🪙 ${this.i18n.t('win_coins', { n: info.coinsGained })}</span>
        </div>` : ''}
      </div>
      <div class="modal-row">
        <button id="btn-vic-retry" class="btn-3slice btn-aqua" type="button"><span class="btn-label">${t('retry')}</span></button>
        ${hasNext ? `<button id="btn-vic-next" class="btn-3slice btn-gold" type="button"><span class="btn-label">${t('next')}</span></button>` : ''}
        <button id="btn-vic-home" class="btn-3slice btn-coral" type="button"><span class="btn-label">${t('home')}</span></button>
      </div>
    `);
    card.querySelector('#btn-vic-retry').addEventListener('click', () => this.tryStartLevel(info.levelId, { skipTutorial: true }));
    card.querySelector('#btn-vic-next')?.addEventListener('click', () => this.tryStartLevel(info.levelId + 1, { skipTutorial: true }));
    card.querySelector('#btn-vic-home').addEventListener('click', () => this.showHome());
  }

  showDefeatModal(info) {
    const t = (k) => this.i18n.t(k);
    const titleKey = info.reason === 'hull' ? 'defeat_hull_title' : 'defeat_o2_title';
    const canReward = this.ads.isRewardedAvailable();
    const card = this.openModal(`
      <h2 class="modal-title-3d">${t(titleKey)}</h2>
      <p class="modal-desc">${t('defeat_msg')}</p>
      ${info.lifeLost ? `<div class="lives-loss-row"><div id="def-life-lost" class="hud-9slice lives-status-chip">${t('fail_life_lost')} · ❤️ ${this.lives.lives}/${MAX_LIVES}</div></div>` : ''}
      <div class="modal-stack">
        ${canReward ? `<button id="btn-def-reward" class="btn-3slice btn-gold" type="button"><span class="btn-label keep-case">★ ${t('reward_rescue')}</span></button>` : ''}
        <button id="btn-def-retry" class="btn-3slice btn-aqua" type="button"><span class="btn-label">${t('retry')}</span></button>
        <button id="btn-def-home" class="btn-3slice btn-coral" type="button"><span class="btn-label">${t('home')}</span></button>
      </div>
    `);
    card.querySelector('#btn-def-reward')?.addEventListener('click', async () => {
      const res = await this.ads.showRewarded('oxygen_repair');
      if (res.rewarded) {
        // Seconde chance : la mission continue, donc la vie retirée est rendue
        if (this._lifeLostThisDefeat) {
          refundLife(this.lives);
          storeLivesSave(this.lives);
          this._lifeLostThisDefeat = false;
          this._refreshLivesUi(true);
        }
        this.closeModal();
        this.engine.applyRewardedRescue();
      }
    });
    card.querySelector('#btn-def-retry').addEventListener('click', () => this.tryStartLevel(info.levelId, { skipTutorial: true }));
    card.querySelector('#btn-def-home').addEventListener('click', () => this.showHome());
  }

  showOceanMapModal() {
    const t = (k, v) => this.i18n.t(k, v);
    const renderMap = () => {
      const oc = OCEANS[this.selectedOcean - 1] || OCEANS[0];
      const tabsHtml = OCEANS.map((o) => `
        <button class="btn-3slice ${o.id === this.selectedOcean ? 'btn-gold' : 'btn-aqua'} obs-tab" data-ocean="${o.id}" type="button">
          <span class="btn-label">${o.id}</span>
        </button>
      `).join('');

      const startId = (this.selectedOcean - 1) * 10 + 1;
      const nodesHtml = [];
      for (let id = startId; id < startId + 10; id++) {
        const unlocked = id <= (this.save.data.highestUnlocked || 1);
        const st = this.save.data.starsByLevel[id] || 0;
        const starsTxt = unlocked ? ('★'.repeat(st) + '☆'.repeat(3 - st)) : '🔒';
        nodesHtml.push(`
          <button class="btn-3slice ${unlocked ? (id % 10 === 0 ? 'btn-coral' : 'btn-aqua') : 'btn-aqua locked'} level-node" data-lvl="${id}" ${unlocked ? '' : 'disabled'} type="button">
            <span class="level-node-num">${id}</span>
            <span class="level-node-stars">${starsTxt}</span>
          </button>
        `);
      }

      const card = this.openModal(`
        <h2 class="modal-title-3d">${t('map_title')}</h2>
        <div class="modal-scroll">
          <div class="obs-tabs">${tabsHtml}</div>
          <div class="obs-header-info">${this.selectedOcean}. ${t(oc.key)} — ${t('ocean_progress', { c: this.save.getCompletedInOcean(oc.id) })}</div>
          <div class="level-grid">${nodesHtml.join('')}</div>
        </div>
        <div class="modal-row">
          <button id="btn-map-close" class="btn-3slice btn-gold" type="button"><span class="btn-label">${t('close')}</span></button>
        </div>
      `);

      card.querySelectorAll('[data-ocean]').forEach((b) => {
        b.addEventListener('click', () => {
          this.selectedOcean = Number(b.dataset.ocean);
          renderMap();
        });
      });
      card.querySelectorAll('[data-lvl]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = Number(b.dataset.lvl);
          if (id <= (this.save.data.highestUnlocked || 1)) {
            this.tryStartLevel(id, { skipTutorial: id > 1 });
          }
        });
      });
      card.querySelector('#btn-map-close').addEventListener('click', () => this.closeModal());
    };
    renderMap();
  }

  showCollectionModal() {
    const t = (k, v) => this.i18n.t(k, v);
    const d = this.save.data;
    const summary = `
      <div class="const-grid" style="margin-bottom:10px;">
        <div class="hud-9slice const-card">
          <img class="const-badge" src="./assets/sprites/turtle.webp" alt="" />
          <div class="const-meta"><span class="const-name">${t('col_turtles')}</span><span class="const-status">${d.turtlesSaved || 0}</span></div>
        </div>
        <div class="hud-9slice const-card">
          <img class="const-badge" src="./assets/sprites/chest.webp" alt="" />
          <div class="const-meta"><span class="const-name">${t('col_chests')}</span><span class="const-status">${d.chestsFound || 0}</span></div>
        </div>
        <div class="hud-9slice const-card">
          <img class="const-badge" src="./assets/sprites/clam.webp" alt="" />
          <div class="const-meta"><span class="const-name">${t('col_pearls')}</span><span class="const-status">${d.pearlsCollected || 0}</span></div>
        </div>
        <div class="hud-9slice const-card">
          <img class="const-badge" src="./assets/ui/star_3d_gold.webp" alt="" />
          <div class="const-meta"><span class="const-name">${t('col_stars')}</span><span class="const-status">${this.save.getTotalStars()} / 300</span></div>
        </div>
      </div>
    `;

    const oceansHtml = OCEANS.map((oc) => {
      const done = this.save.getCompletedInOcean(oc.id);
      return `
        <div class="hud-9slice const-card">
          <img class="const-badge" src="./${oc.badge}" alt="" />
          <div class="const-meta">
            <span class="const-name">${oc.id}. ${t(oc.key)}</span>
            <span class="const-status">${t('ocean_progress', { c: done })}</span>
          </div>
        </div>
      `;
    }).join('');

    const card = this.openModal(`
      <h2 class="modal-title-3d">${t('collection_title')}</h2>
      <div class="modal-scroll">
        ${summary}
        <div class="const-grid">${oceansHtml}</div>
      </div>
      <div class="modal-row">
        <button id="btn-col-close" class="btn-3slice btn-gold" type="button"><span class="btn-label">${t('close')}</span></button>
      </div>
    `);
    card.querySelector('#btn-col-close').addEventListener('click', () => this.closeModal());
  }

  showLanguageModal() {
    const t = (k) => this.i18n.t(k);
    const langsHtml = this.i18n.getLanguages().map((l) => `
      <button class="btn-3slice ${l.code === this.i18n.lang ? 'btn-gold' : 'btn-aqua'} lang-btn" data-lang="${l.code}" type="button">
        <span class="btn-label">${l.name}</span>
      </button>
    `).join('');

    const card = this.openModal(`
      <h2 class="modal-title-3d">${t('lang_title')}</h2>
      <div class="modal-scroll">
        <div class="lang-grid">${langsHtml}</div>
      </div>
      <div class="modal-row">
        <button id="btn-lang-close" class="btn-3slice btn-coral" type="button"><span class="btn-label">${t('close')}</span></button>
      </div>
    `);
    card.querySelectorAll('[data-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        this.i18n.setLang(b.dataset.lang);
        this._applyStaticTranslations();
        this.closeModal();
      });
    });
    card.querySelector('#btn-lang-close').addEventListener('click', () => this.closeModal());
  }

  async showPlaylistModal() {
    const t = (k) => this.i18n.t(k);
    await this.audio.loadPlaylistManifest();
    const listHtml = this.audio.tracks.length
      ? this.audio.tracks.map((tr, idx) => `
          <button class="btn-3slice ${idx === this.audio.currentTrackIdx ? 'btn-gold' : 'btn-aqua'}" data-track="${idx}" type="button">
            <span class="btn-label">♪ ${tr.title || tr.file}</span>
          </button>
        `).join('')
      : `<p class="modal-desc">${t('playlist_empty')}</p>`;

    const card = this.openModal(`
      <h2 class="modal-title-3d">${t('playlist_title')}</h2>
      <div class="modal-scroll">
        <div class="modal-stack">${listHtml}</div>
      </div>
      <div class="modal-row">
        <button id="btn-pl-close" class="btn-3slice btn-coral" type="button"><span class="btn-label">${t('close')}</span></button>
      </div>
    `);
    card.querySelectorAll('[data-track]').forEach((b) => {
      b.addEventListener('click', () => {
        this.audio.setMusicEnabled(true);
        this.audio.playTrack(Number(b.dataset.track));
        this.showPlaylistModal();
      });
    });
    card.querySelector('#btn-pl-close').addEventListener('click', () => this.closeModal());
  }

  showSettingsModal() {
    const t = (k) => this.i18n.t(k);
    const d = this.save.data;
    const hideExt = this.ads.isGamePix();
    const card = this.openModal(`
      <h2 class="modal-title-3d">${t('settings_title')}</h2>
      <div class="modal-scroll">
        <div class="hud-9slice setting-row">
          <label for="rng-sfx">${t('sfx_label')}</label>
          <input id="rng-sfx" type="range" min="0" max="1" step="0.05" value="${d.sfxEnabled ? d.sfxVolume : 0}" />
        </div>
        <div class="hud-9slice setting-row">
          <label for="rng-mus">${t('music_label')}</label>
          <input id="rng-mus" type="range" min="0" max="1" step="0.05" value="${d.musicEnabled ? d.musicVolume : 0}" />
        </div>
        ${!hideExt ? `
          <div class="modal-stack">
          </div>
          <a class="privacy-link" href="${WEB_LINKS.localPrivacyPolicyUrl}" target="_blank" rel="noopener noreferrer">${t('privacy_policy')}</a>
        ` : ''}
      </div>
      <div class="modal-row">
        <button id="btn-set-close" class="btn-3slice btn-gold" type="button"><span class="btn-label">${t('close')}</span></button>
      </div>
    `);

    card.querySelector('#rng-sfx').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      this.audio.setSfxEnabled(v > 0);
      this.audio.setSfxVolume(v);
    });
    card.querySelector('#rng-mus').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      this.audio.setMusicEnabled(v > 0);
      this.audio.setMusicVolume(v);
    });
    card.querySelector('#btn-set-close').addEventListener('click', () => this.closeModal());
  }
}

const app = new CoralSubApp();
window.__CORAIL_APP__ = app;
