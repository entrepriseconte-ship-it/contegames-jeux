/**
 * Nino Skate — Cap sur le Large
 * Contrôleur UI complet : accueil, HUD 60 FPS, carte 100 niveaux, garage SKATE,
 * défis, chapitres narratifs, règle 5 vies dès niveau 5, 31 langues live + RTL,
 * audio, pubs propres et pont QA `window.__NINO_DEBUG__`.
 */

import { createStoreReview } from '../platform/storeReview.js';
const storeReview = createStoreReview('nino_skate');
if (typeof window !== 'undefined') window.__CONTE_STORE_REVIEW__ = storeReview;

import {
  WORLDS,
  getWorld,
  getWorldForLevel,
  getLevel,
  getDailyChallengeLevel,
  verifyAll100Levels,
} from '../data/worldsAndLevels.js';
import {
  SUPPORTED_LOCALES,
  LOCALE_LABELS,
  t,
  setLocale,
  getLocale,
  verifyI18n,
  detectBrowserLocale,
} from '../data/i18n.js';
import { progression, COSMETICS_CATALOG, LIVES_CONFIG, ECONOMY_CONFIG } from '../systems/progression.js';
const adManager = { initialize() {}, isGamePix: () => false, setGameplayActive() {}, async onNaturalPauseAfterRun() {}, openOtherApps() { window.open('https://contegames.com/', '_blank', 'noopener'); }, openPrivacyPolicy() { window.open('confidentialite.html', '_blank', 'noopener'); } };
import { soundEngine } from '../systems/soundEngine.js';
import { NinoEngine, WORLD_BG_FILES } from '../engine/ninoEngine.js';

const $ = (id) => document.getElementById(id);

function formatDurationMs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

class NinoApp {
  constructor() {
    this.canvas = $('game-canvas');
    this.engine = null;
    this.selectedWorldId = 1;
    this.selectedGarageCat = 'boards';
    this.currentLevel = null;
    this.lastRunPayload = null;
    this.lastRunRecord = null;
    this.doubleClaimed = false;
    this.pendingChapterAction = null;
    this.pendingStartLevelId = null;
    this.livesTickInterval = null;
    this.swipeStart = null;
    this._lastHudHeartsKey = '';
  }

  async boot() {
    // 1. Langue sauvegardée, sinon langue de l'appareil (31 langues, anglais pur sur GamePix)
    const savedLocale = progression.state.settings.locale || detectBrowserLocale();
    setLocale(savedLocale);

    // 2. Initialiser Audio & mobile
    soundEngine.setMusicVolume(progression.state.settings.musicVolume ?? 0.72);
    soundEngine.setSfxVolume(progression.state.settings.sfxVolume ?? 0.85);
    adManager.initialize();

    // 3. Initialiser le moteur 2,5D HiDPI
    this.engine = new NinoEngine(this.canvas, {
      translate: (key) => t(key),
      onHudUpdate: (snap) => this._updateHud(snap),
      onTutorialHint: (hint) => this._renderTutorialHint(hint),
      onRunEnd: (payload) => this._handleRunEnd(payload),
    });
    this.engine.setCosmetics(progression.getEquippedCosmetics());

    // 4. Câbler tous les événements UI, clavier et tactiles
    this._populateLocaleSelector();
    this._bindHomeButtons();
    this._bindHudControls();
    this._bindModalEvents();
    this._bindKeyboardAndSwipe();

    // 5. Appliquer les traductions & rafraîchir l'accueil
    this.applyTranslations();
    this.refreshHomeHeader();
    this._applyPlatformVisibility();

    // 6. Démarrer le chargement des sprites Pixar & la boucle 60 FPS
    await this.engine.init();

    // 7. Horloge réelle 1s pour le minuteur des vies / pass illimité
    this.livesTickInterval = setInterval(() => {
      progression.syncLives();
      this.refreshHomeHeader();
      if (!$('modal-lives').classList.contains('hidden')) {
        this._renderLivesModal();
      }
    }, 1000);

    // 8. Exposer le pont QA
    this._exposeDebugBridge();
  }

  // ================= TRADUCTIONS LIVE (31 LANGUES + RTL) =================

  _populateLocaleSelector() {
    const sel = $('set-locale-select');
    sel.innerHTML = '';
    for (const loc of SUPPORTED_LOCALES) {
      const opt = document.createElement('option');
      opt.value = loc;
      opt.textContent = LOCALE_LABELS[loc] || loc;
      sel.appendChild(opt);
    }
    sel.value = getLocale();
  }

  applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.title = `${t('app.title')} — ${t('app.subtitle')}`;
    this.refreshHomeHeader();
    if (!$('modal-levels').classList.contains('hidden')) this._renderLevelsModal();
    if (!$('modal-garage').classList.contains('hidden')) this._renderGarageModal();
    if (!$('modal-lives').classList.contains('hidden')) this._renderLivesModal();
  }

  // ================= ACCUEIL =================

  /** Lien « Découvrir nos autres applications » : visible partout sauf dans GamePix (règle du portail). */
  _applyPlatformVisibility() {
    const hideExternal = adManager.isGamePix();
    $('btn-other-apps').classList.toggle('hidden', hideExternal);
    $('btn-set-other-apps').classList.toggle('hidden', hideExternal);
  }

  refreshHomeHeader() {
    const st = progression.state;
    const livesSnap = progression.getLivesSnapshot();
    const clearedCount = Object.values(st.levels).filter((r) => r.cleared).length;

    $('home-level-label').textContent = t('hud.level', { n: st.highestUnlockedLevel });
    $('home-xp-fill').style.width = `${Math.max(8, Math.min(100, clearedCount))}%`;
    $('home-stars-value').textContent = String(st.totalBadges || 0);
    $('home-coins-value').textContent = String(st.coins || 0);

    if (livesSnap.unlimited) {
      $('home-lives-value').textContent = '∞';
      $('home-lives-timer').textContent = formatDurationMs(livesSnap.unlimitedRemainingMs);
      $('home-lives-timer').classList.remove('hidden');
    } else {
      $('home-lives-value').textContent = `${livesSnap.current}/${livesSnap.max}`;
      if (livesSnap.current < livesSnap.max) {
        $('home-lives-timer').textContent = formatDurationMs(livesSnap.nextLifeInMs);
        $('home-lives-timer').classList.remove('hidden');
      } else {
        $('home-lives-timer').classList.add('hidden');
      }
    }

    $('btn-home-gift').classList.toggle('hidden', !livesSnap.canClaimDailyGift);
  }

  _showScreen(which) {
    $('screen-home').classList.toggle('hidden', which !== 'home');
    $('screen-hud').classList.toggle('hidden', which !== 'hud');
  }

  _openModal(id) {
    $(id).classList.remove('hidden');
  }

  _closeModal(id) {
    $(id).classList.add('hidden');
  }

  _closeAllModals() {
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
  }

  _bindHomeButtons() {
    $('btn-play').addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playUiClick();
      const nextLvl = Math.min(100, Math.max(1, progression.state.highestUnlockedLevel));
      this.requestStartLevel(nextLvl);
    });

    $('btn-levels').addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playUiClick();
      const w = getWorldForLevel(progression.state.highestUnlockedLevel);
      this.selectedWorldId = w.id;
      this._renderLevelsModal();
      this._openModal('modal-levels');
    });

    $('btn-garage').addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playUiClick();
      this._renderGarageModal();
      this._openModal('modal-garage');
    });

    $('btn-daily').addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playUiClick();
      this._renderDailyModal();
      this._openModal('modal-daily');
    });

    $('btn-settings').addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playUiClick();
      this._syncSettingsModal();
      this._openModal('modal-settings');
    });

    $('btn-home-lives').addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playUiClick();
      this._renderLivesModal();
      this._openModal('modal-lives');
    });

    $('btn-home-gift').addEventListener('click', () => {
      soundEngine.unlock();
      const res = progression.claimDailyUnlimitedGift();
      if (res.ok) {
        soundEngine.playLifeGained();
        this.refreshHomeHeader();
      }
      this._renderLivesModal(res.ok ? t('lives.unlimitedStarted') : '');
      this._openModal('modal-lives');
    });

    $('btn-other-apps').addEventListener('click', () => {
      soundEngine.playUiClick();
      adManager.openOtherApps();
    });
  }

  // ================= DÉMARRAGE NIVEAU & CHAPITRES =================

  requestStartLevel(levelId, { skipIntro = false } = {}) {
    if (!progression.canStartLevel(levelId)) {
      this.pendingStartLevelId = levelId;
      this._renderLivesModal();
      this._openModal('modal-lives');
      return;
    }

    const level = getLevel(levelId);
    const world = getWorld(level.worldId);
    if (!skipIntro && level.indexInWorld === 1 && !progression.hasSeenChapterIntro(world.id)) {
      this._showChapterCard(world, 'intro', () => {
        progression.markChapterIntroSeen(world.id);
        this._launchLevel(level);
      });
      return;
    }

    this._launchLevel(level);
  }

  requestStartDaily() {
    const daily = getDailyChallengeLevel();
    this._launchLevel(daily);
  }

  async _launchLevel(level) {
    this._closeAllModals();
    this.currentLevel = level;
    this.lastRunPayload = null;
    this.doubleClaimed = false;
    adManager.setGameplayActive(true);
    soundEngine.startLevelMusic(level.id, level.worldId);

    this._showScreen('hud');
    const world = getWorld(level.worldId);
    $('hud-level-title').textContent = level.isDaily
      ? t('daily.title')
      : `${t('hud.level', { n: level.id }).toUpperCase()}/100`;
    $('hud-world-tag').textContent = world ? t(world.nameKey) : '';
    $('hud-tutorial-banner').classList.add('hidden');

    this.engine.setCosmetics(progression.getEquippedCosmetics());
    await this.engine.startLevel(level);
  }

  _showChapterCard(world, kind, onContinue) {
    this._closeAllModals();
    const bgPath = WORLD_BG_FILES[world.bgKey] || WORLD_BG_FILES.world_01_quartier;
    $('chapter-hero').style.backgroundImage = `url('${bgPath}')`;
    $('chapter-badge').textContent = t('menu.chapter', { n: world.id });
    $('chapter-title').textContent = t(world.nameKey);
    $('chapter-story').textContent = t(kind === 'outro' ? world.outroKey : world.introKey);
    this.pendingChapterAction = onContinue;
    this._openModal('modal-chapter');
  }

  // ================= HUD & CONTRÔLES EN COURSE =================

  _bindHudControls() {
    const jumpBtn = $('btn-ctrl-jump');
    const slideBtn = $('btn-ctrl-slide');

    const onJumpDown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      try { jumpBtn.setPointerCapture(e.pointerId); } catch { /* noop */ }
      jumpBtn.classList.add('charging');
      this.engine.pressJump();
    };
    const onJumpUp = (e) => {
      e.preventDefault();
      try { if (jumpBtn.hasPointerCapture(e.pointerId)) jumpBtn.releasePointerCapture(e.pointerId); } catch { /* noop */ }
      jumpBtn.classList.remove('charging');
      this.engine.releaseJump();
    };

    jumpBtn.addEventListener('pointerdown', onJumpDown);
    jumpBtn.addEventListener('pointerup', onJumpUp);
    jumpBtn.addEventListener('pointercancel', onJumpUp);

    const onSlideDown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      try { slideBtn.setPointerCapture(e.pointerId); } catch { /* noop */ }
      slideBtn.classList.add('active');
      this.engine.pressSlide();
    };
    const onSlideUp = (e) => {
      e.preventDefault();
      try { if (slideBtn.hasPointerCapture(e.pointerId)) slideBtn.releasePointerCapture(e.pointerId); } catch { /* noop */ }
      slideBtn.classList.remove('active');
      this.engine.releaseSlide();
    };

    slideBtn.addEventListener('pointerdown', onSlideDown);
    slideBtn.addEventListener('pointerup', onSlideUp);
    slideBtn.addEventListener('pointercancel', onSlideUp);

    $('btn-pause').addEventListener('click', () => {
      soundEngine.playUiClick();
      this.engine.pause();
      adManager.setGameplayActive(false);
      this._openModal('modal-pause');
    });
  }

  _bindKeyboardAndSwipe() {
    window.addEventListener('keydown', (e) => {
      if (this.engine.mode !== 'playing' && this.engine.mode !== 'paused') return;

      if (e.code === 'Escape' || e.code === 'KeyP') {
        e.preventDefault();
        if (this.engine.mode === 'playing') {
          this.engine.pause();
          adManager.setGameplayActive(false);
          this._openModal('modal-pause');
        } else if (!$('modal-pause').classList.contains('hidden')) {
          this._closeModal('modal-pause');
          adManager.setGameplayActive(true);
          this.engine.resume();
        }
        return;
      }

      if (this.engine.mode !== 'playing') return;

      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (!e.repeat) {
          $('btn-ctrl-jump').classList.add('charging');
          this.engine.pressJump();
        }
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        if (!e.repeat) {
          $('btn-ctrl-slide').classList.add('active');
          this.engine.pressSlide();
        }
      } else if (e.code === 'KeyF' || e.code === 'KeyE' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'ArrowRight') {
        e.preventDefault();
        if (!e.repeat) {
          this.engine.triggerAirTrick();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        $('btn-ctrl-jump').classList.remove('charging');
        this.engine.releaseJump();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        $('btn-ctrl-slide').classList.remove('active');
        this.engine.releaseSlide();
      }
    });

    // Balayage vers le bas directement sur le canvas pour glisser (mobile)
    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.engine.mode !== 'playing') return;
      this.swipeStart = { x: e.clientX, y: e.clientY, triggered: false };
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.swipeStart || this.swipeStart.triggered || this.engine.mode !== 'playing') return;
      const dy = e.clientY - this.swipeStart.y;
      if (dy > 32) {
        this.swipeStart.triggered = true;
        this.engine.pressSlide();
        setTimeout(() => this.engine.releaseSlide(), 260);
      }
    });

    this.canvas.addEventListener('pointerup', () => {
      this.swipeStart = null;
    });

    // Empêcher le pincement/zoom natif iOS Safari/WKWebView pendant le jeu
    window.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
    window.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
  }

  _updateHud(snap) {
    const pct = Math.round(snap.progress * 100);
    $('hud-progress-fill').style.width = `${pct}%`;
    $('hud-nino-marker').style.left = `${pct}%`;

    $('hud-coins').textContent = String(snap.coinsCollected);
    $('hud-score').textContent = snap.score.toLocaleString();

    // Cœurs rubis 3D de course (mis à jour uniquement quand le compteur change)
    const heartsKey = `${snap.hearts}/${snap.maxHearts}`;
    if (heartsKey !== this._lastHudHeartsKey) {
      this._lastHudHeartsKey = heartsKey;
      const row = $('hud-hearts-row');
      let html = '';
      for (let i = 0; i < snap.maxHearts; i++) {
        const cls = i < snap.hearts ? 'hud-ruby-heart' : 'hud-ruby-heart empty';
        html += `<img src="assets/ui/heart_ruby_3d.webp" class="${cls}" alt="❤️" />`;
      }
      row.innerHTML = html;
    }

    // 3 Badges
    let badgeCount = 0;
    for (let i = 0; i < 3; i++) {
      const got = Boolean(snap.badgeMask[i]);
      if (got) badgeCount += 1;
      $(`hud-badge-${i}`).classList.toggle('collected', got);
    }
    $('hud-badges-count').textContent = `${badgeCount}/3`;

    // Combo
    const comboEl = $('hud-combo-badge');
    if (snap.combo >= 2) {
      comboEl.textContent = `${t('hud.combo').toUpperCase()} ×${snap.combo}`;
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }

    // Jauge circulaire + segments de charge de saut en direct
    const ratio = snap.charging ? snap.chargeRatio : 0;
    const chargePct = Math.round(ratio * 100);
    const ring = $('jump-ring-fill');
    const circumference = 327;
    ring.style.strokeDashoffset = String(circumference * (1 - ratio));
    ring.style.stroke = ratio < 0.45 ? '#4ADE80' : ratio < 0.85 ? '#FACC15' : '#FF6B35';

    const meterPanel = $('charge-meter-panel');
    meterPanel.classList.toggle('charging', snap.charging);
    $('charge-meter-pct').textContent = `${chargePct}%`;

    const segs = meterPanel.querySelectorAll('.seg');
    const litCount = Math.ceil(ratio * 6);
    segs.forEach((seg, idx) => {
      seg.classList.remove('on-low', 'on-mid', 'on-high');
      if (idx < litCount) {
        seg.classList.add(idx < 2 ? 'on-low' : idx < 4 ? 'on-mid' : 'on-high');
      }
    });

    // Classement live course en parallèle (🏆 1/4 .. 4/4)
    const rankEl = $('hud-rank-pill');
    if (rankEl && snap.raceRank) {
      rankEl.textContent = `🏆 ${snap.raceRank}/${snap.raceTotal || 4}`;
      rankEl.classList.toggle('is-first', snap.raceRank === 1);
    }

    // Indication Figure quand Nino est en l'air
    const jumpBtnEl = $('btn-ctrl-jump');
    if (!snap.grounded) {
      jumpBtnEl.classList.add('air-trick-ready');
      $('jump-btn-ico').textContent = '✨';
      $('jump-btn-sub').textContent = t('hud.trick');
      $('charge-meter-label').textContent = t('hud.trick');
    } else if (snap.charging) {
      jumpBtnEl.classList.remove('air-trick-ready');
      $('jump-btn-ico').textContent = '⚡';
      $('jump-btn-sub').textContent = `${chargePct}%`;
      $('charge-meter-label').textContent = t('hud.charging');
    } else {
      jumpBtnEl.classList.remove('air-trick-ready');
      $('jump-btn-ico').textContent = '⬆';
      $('jump-btn-sub').textContent = t('hud.jump');
      $('charge-meter-label').textContent = t('hud.jump');
    }
  }

  _renderTutorialHint(hint) {
    const banner = $('hud-tutorial-banner');
    if (!hint) {
      banner.classList.add('hidden');
      return;
    }
    const icons = {
      jump_short: '⬆️',
      jump_charged: '⚡',
      slide: '⬇️',
      ramp_trick: '🛹',
      badge: '⭐',
      friendly: '🐶',
      festival: '🎉',
    };
    $('tuto-icon').textContent = icons[hint.icon] || '🛹';
    $('tuto-title').textContent = t(hint.key);
    $('tuto-body').textContent = t(hint.bodyKey);
    banner.classList.remove('hidden');
  }

  // ================= FIN DE COURSE & BILAN =================

  async _handleRunEnd(payload) {
    adManager.setGameplayActive(false);
    this.lastRunPayload = payload;
    const level = payload.level;

    const recordRes = progression.recordRunResult({
      levelId: level.id,
      worldId: level.worldId,
      victory: payload.victory,
      score: payload.score,
      timeSec: payload.timeSec,
      badgeMask: payload.badgeMask,
      completedChallengeIds: payload.completedChallengeIds,
      isDaily: Boolean(level.isDaily),
      dailyDate: level.dailyDate || null,
    });
    this.lastRunRecord = recordRes;
    this.refreshHomeHeader();

    // Pause naturelle → opportunité interstitielle contrôlée (0 pub pendant le jeu !)
    const adRes = await adManager.onNaturalPauseAfterRun(level.isDaily ? 3 : level.id);
    this.lastAdShown = Boolean(adRes?.shown);

    // Fin de chapitre (niveaux 10, 20, ..., 100) → courte carte joyeuse avant le bilan
    const world = getWorld(level.worldId);
    if (payload.victory && !level.isDaily && level.indexInWorld === 10 && world && !progression.hasSeenChapterOutro(world.id)) {
      this._showChapterCard(world, 'outro', () => {
        progression.markChapterOutroSeen(world.id);
        this._openResultModal(payload, recordRes);
      });
      return;
    }

    this._openResultModal(payload, recordRes);
  }

  _openResultModal(payload, recordRes) {
    const level = payload.level;
    const isVictory = payload.victory;
    const badgeCount = payload.badgeMask.filter(Boolean).length;

    const titleEl = $('result-title');
    titleEl.textContent = isVictory
      ? level.isFestivalFinale
        ? t('result.festivalVictory')
        : t('result.victory')
      : t('result.failed');
    titleEl.classList.toggle('is-victory', isVictory);

    $('result-record-ribbon').classList.toggle('hidden', !recordRes.newRecord);
    const starsCount = isVictory ? recordRes.stars || 1 : 0;
    $('result-stars').textContent = isVictory
      ? '⭐'.repeat(starsCount) + '☆'.repeat(3 - starsCount)
      : '☆☆☆';

    $('res-score').textContent = payload.score.toLocaleString();
    $('res-time').textContent = `${payload.timeSec.toFixed(1)} s`;
    $('res-badges').textContent = `${badgeCount}/3`;
    $('res-coins').textContent = `+${recordRes.coinsEarned}`;

    const chBox = $('res-challenges');
    chBox.innerHTML = '';
    for (const ch of payload.challengeDetails || []) {
      const row = document.createElement('div');
      row.className = `challenge-row${ch.done ? ' done' : ''}`;
      const label = t(ch.labelKey, { n: ch.target });
      row.innerHTML = `<span>${ch.done ? '✅' : '⬜'} ${label}</span><strong>${ch.current}/${ch.target}</strong>`;
      chBox.appendChild(row);
    }

    $('res-fail-note').classList.toggle('hidden', isVictory);
    // Vraie défaite dès le niveau 5 : on montre clairement la vie perdue (ex. « ❤️ −1 · Vies 4/5 »)
    const lifeNote = $('res-life-note');
    if (!isVictory && recordRes.lifeConsumed && recordRes.livesSnapshot) {
      lifeNote.textContent = `❤️ −1 · ${t('lives.title')} ${recordRes.livesSnapshot.current}/${recordRes.livesSnapshot.max}`;
      lifeNote.classList.remove('hidden');
    } else {
      lifeNote.classList.add('hidden');
    }
    $('btn-res-next').classList.toggle('hidden', !isVictory || level.isDaily || level.id >= 100);

    this._openModal('modal-result');
    if (isVictory) {
      storeReview.recordVictory({ adShown: this.lastAdShown }).catch(() => {});
    }
  }

  // ================= MODALES (100 NIVEAUX, GARAGE, VIES, RÉGLAGES) =================

  _renderLevelsModal() {
    const st = progression.state;
    $('map-total-badges').textContent = String(st.totalBadges || 0);
    $('map-coins').textContent = String(st.coins || 0);

    const tabsEl = $('world-tabs');
    tabsEl.innerHTML = '';
    for (const w of WORLDS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `world-tab${w.id === this.selectedWorldId ? ' active' : ''}`;
      const num = document.createElement('span');
      num.className = 'wt-num';
      num.textContent = `${w.id}.`;
      const name = document.createElement('span');
      name.className = 'wt-name';
      name.textContent = ` ${t(w.nameKey)}`;
      btn.append(num, name);
      btn.title = t(w.nameKey);
      btn.setAttribute('aria-label', `${w.id}. ${t(w.nameKey)}`);
      btn.addEventListener('click', () => {
        soundEngine.playUiClick();
        this.selectedWorldId = w.id;
        this._renderLevelsModal();
      });
      tabsEl.appendChild(btn);
    }

    const activeWorld = getWorld(this.selectedWorldId) || WORLDS[0];
    const bgPath = WORLD_BG_FILES[activeWorld.bgKey] || WORLD_BG_FILES.world_01_quartier;
    $('world-banner').style.backgroundImage = `url('${bgPath}')`;
    $('world-banner-chapter').textContent = t('menu.chapter', { n: activeWorld.id });
    $('world-banner-name').textContent = t(activeWorld.nameKey);
    $('world-banner-desc').textContent = t(activeWorld.introKey);

    const grid = $('levels-grid');
    grid.innerHTML = '';
    const [startLvl, endLvl] = activeWorld.levelRange;
    for (let id = startLvl; id <= endLvl; id++) {
      const rec = progression.getLevelRecord(id);
      const unlocked = progression.isLevelUnlocked(id);
      const isCurrent = id === st.highestUnlockedLevel;

      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `level-tile${rec?.cleared ? ' cleared' : ''}${isCurrent ? ' current' : ''}`;
      tile.disabled = !unlocked;

      const stars = rec?.stars ? '⭐'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : unlocked ? '☆☆☆' : '🔒';
      const badgeTxt = rec?.bestBadges ? `★ ${rec.bestBadges}/3` : unlocked ? '★ 0/3' : '';

      tile.innerHTML = `
        <span class="level-num">${id}</span>
        <span class="level-stars">${stars}</span>
        <span class="level-badges-mini">${badgeTxt}</span>
      `;
      if (unlocked) {
        tile.addEventListener('click', () => {
          soundEngine.unlock();
          soundEngine.playUiClick();
          this.requestStartLevel(id);
        });
      }
      grid.appendChild(tile);
    }
  }

  _renderGarageModal() {
    $('garage-coins').textContent = String(progression.state.coins || 0);

    const categories = [
      { key: 'boards', labelKey: 'garage.boards' },
      { key: 'outfits', labelKey: 'garage.outfits' },
      { key: 'helmets', labelKey: 'garage.helmets' },
      { key: 'backpacks', labelKey: 'garage.backpacks' },
      { key: 'trails', labelKey: 'garage.trails' },
    ];

    const tabsEl = $('garage-tabs');
    tabsEl.innerHTML = '';
    for (const cat of categories) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `world-tab${cat.key === this.selectedGarageCat ? ' active' : ''}`;
      btn.textContent = t(cat.labelKey);
      btn.addEventListener('click', () => {
        soundEngine.playUiClick();
        this.selectedGarageCat = cat.key;
        this._renderGarageModal();
      });
      tabsEl.appendChild(btn);
    }

    const eq = progression.getEquippedCosmetics();
    $('garage-trail-preview').innerHTML = `
      <span class="swatch-dot" style="background:${eq.boards.primary}"></span>
      <span class="swatch-dot" style="background:${eq.helmets.shell}"></span>
      <span class="swatch-dot" style="background:${eq.trails.colorA}"></span>
      <span class="swatch-dot" style="background:${eq.trails.colorB}"></span>
    `;
    $('garage-equipped-summary').textContent = `${t(eq.boards.nameKey)} • ${t(eq.trails.nameKey)}`;

    const listEl = $('garage-items');
    listEl.innerHTML = '';
    const items = COSMETICS_CATALOG[this.selectedGarageCat] || [];
    for (const item of items) {
      const owned = progression.isCosmeticUnlocked(this.selectedGarageCat, item.id);
      const equipped = progression.state.equipped[this.selectedGarageCat] === item.id;
      const c1 = item.primary || item.shirt || item.shell || item.body || item.colorA || '#38BDF8';
      const c2 = item.accent || item.sneakers || item.stripe || item.trim || item.colorB || '#FACC15';

      const card = document.createElement('div');
      card.className = `cosmetic-card${equipped ? ' equipped' : ''}`;
      card.innerHTML = `
        <div class="cosmetic-swatch" style="background:linear-gradient(135deg, ${c1}, ${c2})"></div>
        <div class="cosmetic-name">${t(item.nameKey)}</div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cosmetic-btn';
      if (equipped) {
        btn.textContent = t('garage.equipped');
        btn.disabled = true;
      } else if (owned) {
        btn.textContent = t('garage.equip');
        btn.addEventListener('click', () => {
          soundEngine.playUiClick();
          progression.equipCosmetic(this.selectedGarageCat, item.id);
          this.engine.setCosmetics(progression.getEquippedCosmetics());
          this._renderGarageModal();
        });
      } else {
        const canAfford = progression.state.coins >= item.price;
        btn.classList.add('is-buy');
        btn.textContent = `${t('garage.buy')} • ${item.price} 🪙`;
        btn.disabled = !canAfford;
        btn.addEventListener('click', () => {
          const res = progression.buyCosmetic(this.selectedGarageCat, item.id);
          if (res.ok) {
            soundEngine.playPurchase();
            this.engine.setCosmetics(progression.getEquippedCosmetics());
            this.refreshHomeHeader();
            this._renderGarageModal();
          }
        });
      }
      card.appendChild(btn);
      listEl.appendChild(card);
    }
  }

  _renderDailyModal() {
    const daily = getDailyChallengeLevel();
    const world = getWorld(daily.worldId);
    const bgPath = WORLD_BG_FILES[daily.bgKey] || WORLD_BG_FILES.world_01_quartier;
    $('daily-hero').style.backgroundImage = `url('${bgPath}')`;
    $('daily-date-chip').textContent = daily.dailyDate;
    $('daily-world-title').textContent = world ? t(world.nameKey) : '';
    const rec = progression.state.dailyRecords[daily.dailyDate];
    $('daily-reward-val').textContent = `+${rec?.completed ? ECONOMY_CONFIG.dailyChallengeRepeatCoins : ECONOMY_CONFIG.dailyChallengeCoins} 🪙`;
    $('daily-best-val').textContent = rec ? rec.bestScore.toLocaleString() : '0';
  }

  _renderLivesModal(feedbackMsg = '') {
    const snap = progression.getLivesSnapshot();
    const coins = progression.state.coins;

    $('lives-modal-title').textContent = snap.current === 0 && !snap.unlimited ? t('lives.emptyTitle') : t('lives.title');
    const heartsEl = $('lives-hearts-display');
    if (snap.unlimited) {
      let html = '<span>♾️</span>';
      for (let i = 0; i < snap.max; i++) {
        html += '<img src="assets/ui/heart_ruby_3d.webp" class="modal-ruby-heart" alt="❤️" />';
      }
      heartsEl.innerHTML = html;
      $('lives-status-line').textContent = t('lives.unlimitedActive', { t: formatDurationMs(snap.unlimitedRemainingMs) });
    } else {
      let html = '';
      for (let i = 0; i < snap.max; i++) {
        const cls = i < snap.current ? 'modal-ruby-heart' : 'modal-ruby-heart empty';
        html += `<img src="assets/ui/heart_ruby_3d.webp" class="${cls}" alt="❤️" />`;
      }
      heartsEl.innerHTML = html;
      $('lives-status-line').textContent =
        snap.current < snap.max
          ? t('lives.nextIn', { t: formatDurationMs(snap.nextLifeInMs) })
          : t('lives.freeUpTo4');
    }

    const giftBtn = $('btn-lives-gift');
    giftBtn.disabled = !snap.canClaimDailyGift;
    $('lives-gift-label').textContent = snap.canClaimDailyGift ? t('lives.dailyGift30m') : t('lives.dailyGiftClaimed');

    $('btn-lives-buy1').textContent = `❤️ ${t('lives.buyOneLife', { c: LIVES_CONFIG.buyOneLifeCost })}`;
    $('btn-lives-buy1').disabled = coins < LIVES_CONFIG.buyOneLifeCost || snap.current >= snap.max;

    $('btn-lives-pass2h').textContent = `♾️ ${t('lives.buyPass2h', { c: LIVES_CONFIG.buyPass2hCost })}`;
    $('btn-lives-pass2h').disabled = coins < LIVES_CONFIG.buyPass2hCost;

    if (feedbackMsg) $('lives-feedback').textContent = feedbackMsg;
    else $('lives-feedback').textContent = '';
  }

  _syncSettingsModal() {
    const s = progression.state.settings;
    const mPct = Math.round((s.musicVolume ?? 0.72) * 100);
    const sPct = Math.round((s.sfxVolume ?? 0.85) * 100);
    $('set-music-vol').value = String(mPct);
    $('set-music-val').textContent = `${mPct}%`;
    $('set-sfx-vol').value = String(sPct);
    $('set-sfx-val').textContent = `${sPct}%`;
    $('set-locale-select').value = getLocale();
  }

  _bindModalEvents() {
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playUiClick();
        const target = btn.getAttribute('data-close-modal');
        this._closeModal(target);
      });
    });

    // Chapitre Continuer
    $('btn-chapter-continue').addEventListener('click', () => {
      soundEngine.playUiClick();
      this._closeModal('modal-chapter');
      const fn = this.pendingChapterAction;
      this.pendingChapterAction = null;
      if (fn) fn();
    });

    // Défi du jour Jouer
    $('btn-daily-play').addEventListener('click', () => {
      soundEngine.unlock();
      soundEngine.playUiClick();
      this.requestStartDaily();
    });

    // Pause
    $('btn-pause-resume').addEventListener('click', () => {
      soundEngine.playUiClick();
      this._closeModal('modal-pause');
      adManager.setGameplayActive(true);
      this.engine.resume();
    });
    $('btn-pause-restart').addEventListener('click', () => {
      soundEngine.playUiClick();
      if (this.currentLevel?.isDaily) {
        this.requestStartDaily();
      } else if (this.currentLevel) {
        this.requestStartLevel(this.currentLevel.id, { skipIntro: true });
      }
    });
    $('btn-pause-controls').addEventListener('click', () => {
      soundEngine.playUiClick();
      this._openModal('modal-controls');
    });
    $('btn-pause-quit').addEventListener('click', () => {
      soundEngine.playUiClick();
      this._returnHome();
    });

    // Bilan Fin de niveau
    $('btn-res-next').addEventListener('click', () => {
      soundEngine.playUiClick();
      if (this.currentLevel && !this.currentLevel.isDaily && this.currentLevel.id < 100) {
        this.requestStartLevel(this.currentLevel.id + 1);
      }
    });
    $('btn-res-retry').addEventListener('click', () => {
      soundEngine.playUiClick();
      if (this.currentLevel?.isDaily) {
        this.requestStartDaily();
      } else if (this.currentLevel) {
        this.requestStartLevel(this.currentLevel.id, { skipIntro: true });
      }
    });
    $('btn-res-map').addEventListener('click', () => {
      soundEngine.playUiClick();
      this._returnHome();
      const w = getWorldForLevel(this.currentLevel?.id || progression.state.highestUnlockedLevel);
      this.selectedWorldId = w.id;
      this._renderLevelsModal();
      this._openModal('modal-levels');
    });
    $('btn-res-home').addEventListener('click', () => {
      soundEngine.playUiClick();
      this._returnHome();
    });

    // Vies
    $('btn-lives-gift').addEventListener('click', () => {
      const res = progression.claimDailyUnlimitedGift();
      if (res.ok) {
        soundEngine.playLifeGained();
        this.refreshHomeHeader();
        this._renderLivesModal(t('lives.unlimitedStarted'));
        this._resumePendingLevelIfReady();
      }
    });
    $('btn-lives-buy1').addEventListener('click', () => {
      const res = progression.buyOneLife();
      if (res.ok) {
        soundEngine.playLifeGained();
        this.refreshHomeHeader();
        this._renderLivesModal('+1 ❤️');
        this._resumePendingLevelIfReady();
      } else {
        this._renderLivesModal(t('lives.notEnoughCoins'));
      }
    });
    $('btn-lives-pass2h').addEventListener('click', () => {
      const res = progression.buyUnlimitedPass2h();
      if (res.ok) {
        soundEngine.playLifeGained();
        this.refreshHomeHeader();
        this._renderLivesModal(t('lives.unlimitedStarted'));
        this._resumePendingLevelIfReady();
      } else {
        this._renderLivesModal(t('lives.notEnoughCoins'));
      }
    });

    // Réglages
    $('set-music-vol').addEventListener('input', (e) => {
      const val = Number(e.target.value) / 100;
      $('set-music-val').textContent = `${e.target.value}%`;
      soundEngine.setMusicVolume(val);
      progression.updateSettings({ musicVolume: val });
    });
    $('set-sfx-vol').addEventListener('input', (e) => {
      const val = Number(e.target.value) / 100;
      $('set-sfx-val').textContent = `${e.target.value}%`;
      soundEngine.setSfxVolume(val);
      progression.updateSettings({ sfxVolume: val });
    });
    $('set-locale-select').addEventListener('change', (e) => {
      const loc = setLocale(e.target.value);
      progression.updateSettings({ locale: loc });
      this.applyTranslations();
    });
    $('btn-set-controls').addEventListener('click', () => {
      soundEngine.playUiClick();
      this._openModal('modal-controls');
    });
    $('btn-set-other-apps').addEventListener('click', () => {
      soundEngine.playUiClick();
      adManager.openOtherApps();
    });
    $('btn-set-privacy').addEventListener('click', () => {
      soundEngine.playUiClick();
      adManager.openPrivacyPolicy();
    });
  }

  _resumePendingLevelIfReady() {
    if (this.pendingStartLevelId && progression.canStartLevel(this.pendingStartLevelId)) {
      const targetId = this.pendingStartLevelId;
      this.pendingStartLevelId = null;
      setTimeout(() => this.requestStartLevel(targetId), 450);
    }
  }

  _returnHome() {
    this._closeAllModals();
    adManager.setGameplayActive(false);
    this.engine.setModeHome();
    this._showScreen('home');
    this.refreshHomeHeader();
  }


  // ================= PONT QA `window.__NINO_DEBUG__` =================

  _exposeDebugBridge() {
    window.__NINO_DEBUG__ = {
      engine: this.engine,
      progression,
      adManager,
      soundEngine,
      getState: () => ({
        locale: getLocale(),
        engine: this.engine.getDebugSnapshot(),
        save: {
          highestUnlockedLevel: progression.state.highestUnlockedLevel,
          coins: progression.state.coins,
          totalBadges: progression.state.totalBadges,
          lives: progression.getLivesSnapshot(),
        },
      }),
      startLevel: async (id, skipIntro = true) => {
        const level = getLevel(id);
        await this._launchLevel(level);
        return this.engine.getDebugSnapshot();
      },
      startDaily: async () => {
        const daily = getDailyChallengeLevel();
        await this._launchLevel(daily);
        return this.engine.getDebugSnapshot();
      },
      returnHome: () => this._returnHome(),
      setLocale: (loc) => {
        const applied = setLocale(loc);
        progression.updateSettings({ locale: applied });
        this.applyTranslations();
        return applied;
      },
      openModal: (name) => {
        if (name === 'levels') this._renderLevelsModal();
        if (name === 'garage') this._renderGarageModal();
        if (name === 'lives') this._renderLivesModal();
        if (name === 'daily') this._renderDailyModal();
        if (name === 'settings') this._syncSettingsModal();
        this._openModal(`modal-${name}`);
      },
      closeModals: () => this._closeAllModals(),
      pressJump: () => this.engine.pressJump(),
      releaseJump: () => this.engine.releaseJump(),
      pressSlide: () => this.engine.pressSlide(),
      releaseSlide: () => this.engine.releaseSlide(),
      triggerAirTrick: () => this.engine.triggerAirTrick(),
      teleport: (x) => {
        this.engine.player.x = x;
        this.engine.cameraX = Math.max(0, x - this.engine.vw * 0.24);
        this.engine._emitHud(true);
      },
      setChargeDemo: (ratio) => {
        this.engine.input.jumpHeld = true;
        this.engine.player.charging = true;
        this.engine.player.grounded = true;
        this.engine.player.sliding = false;
        this.engine.player.y = 0;
        this.engine.player.vy = 0;
        this.engine.player.chargeRatio = ratio;
        this.engine.player.chargeTime = ratio * 0.42;
        this.engine._emitHud(true);
      },
      verifyAll100Levels,
      verifyI18n,
    };
  }
}

const app = new NinoApp();
app.boot();
