// Bille d'Évasion — Orchestrateur Principal (Conte Games Studio)
// Réunit le moteur 3D PBR 4K, la physique 240 Hz, les 100 niveaux / 100 décors uniques,
// les commandes téléphone posé à plat + calibrage + secours tactile/clavier,
// les 31 langues (RTL), le système 5 vies dès niveau 5, l'audio studio.
import { WORLD_THEMES } from './engine/marbleTextures.js';
import { getLevel, findGridPath } from './data/worlds100.js';
import { MarblePhysics } from './engine/marblePhysics.js';
import { MarbleScene3D } from './engine/marbleScene3D.js';
import { TiltControls } from './engine/tiltControls.js';
import { SaveManager, MAX_LIVES } from './data/saveManager.js';
import { AudioEngine, MUSIC_PLAYLIST } from './audio/audioEngine.js';
import { I18n, SUPPORTED_LANGS } from './i18n/locales31.js';


const $ = (id) => document.getElementById(id);

const ICO_PHONE_TILT = `<svg class="gold-ico" viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="currentColor" d="M16.5 3h-9A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5v-13A2.5 2.5 0 0 0 16.5 3Zm.5 14.5h-10v-11h10v11ZM10.5 19h3v1h-3v-1Z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M2.5 9.5c-.8 1.5-.8 3.5 0 5M21.5 9.5c.8 1.5.8 3.5 0 5"/></svg>`;
const ICO_TOUCH_PAD = `<svg class="gold-ico" viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.4" fill="currentColor"/><path fill="currentColor" d="M12 1.5 14 4.2h-4L12 1.5Zm0 21L10 19.8h4L12 22.5ZM1.5 12 4.2 10v4L1.5 12Zm21 0-2.7 2v-4L22.5 12Z"/></svg>`;

class BilleEvasionApp {
  constructor() {
    this.save = new SaveManager();
    this.i18n = new I18n(this.save.data.settings.lang);
    this.audio = new AudioEngine(this.save.data.settings);
    this.controls = new TiltControls(this.save.data.settings);
    this.scene3d = new MarbleScene3D($('game-canvas'));
    this.scene3d.reduceMotion = Boolean(this.save.data.settings.reduceMotion);

    this.mode = 'home'; // 'home' | 'playing' | 'paused' | 'calibrating' | 'won'
    this.currentLevelNum = Math.min(100, this.save.data.unlockedLevel || 1);
    this.currentLevel = null;
    this.physics = null;
    this.elapsedSec = 0;
    this.timeRemaining = 45;
    this._lastTickSec = -1;
    this.fallsInRun = 0;
    this.activeMapWorld = Math.ceil(this.currentLevelNum / 20);
    this.toastTimer = 0;
    this.lastFrameTime = performance.now();
    this.fpsFrames = 0;
    this.fpsAccum = 0;
    this.showFps = new URLSearchParams(window.location.search).get('fps') === '1';
    if (this.showFps) $('fps-counter').classList.remove('hidden');

    // URL param ?level=N pour tester rapidement n'importe quel niveau (ex. 1, 25, 60, 100)
    const urlLvl = parseInt(new URLSearchParams(window.location.search).get('level') || '0', 10);

    this._populateLangSelect();
    this._bindEvents();
    this._applyI18n();
    this._syncControlUI();
    this._loadShowcaseHome();

    // Support accès direct ?level=N (pratique QA & tests rapides)
    if (urlLvl >= 1 && urlLvl <= 100) {
      this.save.data.tutorialSeen = true;
      this.startLevel(urlLvl, true);
    }

    // Exposition propre pour robots QA automatiques (lecture & test)
    window.__BILLE_APP__ = this;
    requestAnimationFrame((t) => this._loop(t));
  }

  _loadShowcaseHome() {
    this.mode = 'home';
    $('screen-home').classList.add('active');
    $('hud-game').classList.remove('active');
    this.currentLevel = getLevel(1);
    this.physics = new MarblePhysics(this.currentLevel);
    this.scene3d.setViewMode('home');
    this.scene3d.loadLevel(this.currentLevel);
    this._refreshHomeStats();
  }

  _refreshHomeStats() {
    this.save.tickLives();
    const inf = this.save.isInfiniteLives();
    $('home-lives-text').textContent = inf ? '∞' : `${this.save.data.lives}/${MAX_LIVES}`;
    $('home-coins-text').textContent = String(this.save.data.coins);
    $('btn-home-gift').classList.toggle('hidden', !this.save.canClaimDailyGift());
  }

  _populateLangSelect() {
    const sel = $('set-lang');
    sel.innerHTML = '';
    for (const l of SUPPORTED_LANGS) {
      const opt = document.createElement('option');
      opt.value = l.code;
      opt.textContent = l.label;
      if (l.code === this.i18n.code) opt.selected = true;
      sel.appendChild(opt);
    }
  }

  _applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      el.textContent = this.i18n.t(k);
    });
    this._refreshToggles();
    if (this.currentLevel && this.mode !== 'home') {
      $('hud-level-label').textContent = `${this.i18n.t('level')} ${this.currentLevel.id}`;
      $('hud-decor-name').textContent = `${this.i18n.t(`world_${this.currentLevel.worldId}`)}${this.i18n.code.startsWith('fr') ? ' · ' + this.currentLevel.decor.name : ''}`;
    }
    this._renderWorldMap();
    this._renderPlaylist();
  }

  _refreshToggles() {
    const s = this.save.data.settings;
    const onOff = (b) => b ? this.i18n.t('on') : this.i18n.t('off');
    const setBtn = (id, label, state) => {
      const el = $(id); if (!el) return;
      el.textContent = `${label}: ${onOff(state)}`;
      el.classList.toggle('off', !state);
    };
    $('set-touch').textContent = onOff(s.touchMode);
    $('set-touch').classList.toggle('off', !s.touchMode);
    $('set-reduce').textContent = onOff(s.reduceMotion);
    $('set-reduce').classList.toggle('off', !s.reduceMotion);
    $('set-music').textContent = onOff(s.musicOn);
    $('set-music').classList.toggle('off', !s.musicOn);
    $('set-sfx').textContent = onOff(s.sfxOn);
    $('set-sfx').classList.toggle('off', !s.sfxOn);

    setBtn('btn-pause-touch', this.i18n.t('touch_hint'), s.touchMode);
    setBtn('btn-pause-music', this.i18n.t('music'), s.musicOn);
    setBtn('btn-pause-sfx', this.i18n.t('sfx'), s.sfxOn);
  }

  _syncControlUI() {
    const touch = Boolean(this.save.data.settings.touchMode);
    this.controls.touchMode = touch;
    document.body.classList.toggle('touch-active', touch);
    $('touch-pad').classList.toggle('hidden', !touch);
    $('tilt-indicator').classList.toggle('hidden', touch);
    $('btn-hud-toggle-ctrl').innerHTML = touch ? ICO_PHONE_TILT : ICO_TOUCH_PAD;
    this._refreshToggles();
  }

  // Bascule propre Tilt <-> Tactile avec demande permission iOS 13+ sur geste utilisateur + secours automatique !
  async _setTouchMode(enableTouch) {
    if (!enableTouch) {
      const granted = await this.controls.requestPermissionIfNeeded();
      if (!granted) {
        this.save.data.settings.touchMode = true;
        this.save.save();
        this._syncControlUI();
        this.showToast(this.i18n.t('tilt_fallback_toast'), 2500);
        return false;
      }
      // Recentre doucement le neutre à l'angle actuel si capteur déjà actif
      if (this.controls.hasSensorData) {
        this.controls.neutralGamma = this.controls.rawGamma;
        this.controls.neutralBeta = this.controls.rawBeta;
      }
    }
    this.save.data.settings.touchMode = Boolean(enableTouch);
    this.save.save();
    this._syncControlUI();
    return true;
  }

  _missionText() {
    const key = this.currentLevel.missionKey;
    if (key === 'mission_tilt_intro' && this.save.data.settings.touchMode) {
      if (this.i18n.code.startsWith('fr')) return 'Glisse le joystick vers la sortie dorée.';
      if (this.i18n.code.startsWith('en')) return 'Drag the joystick to reach the golden exit.';
    }
    return this.i18n.t(key);
  }

  showToast(text, durationMs = 2300) {
    const el = $('hud-toast');
    el.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.add('hidden'), durationMs);
  }

  async startLevel(levelNum, skipCalibration = false) {
    this.audio.unlock(false);
    this.save.tickLives();
    if (levelNum >= 5 && !this.save.isInfiniteLives() && this.save.data.lives <= 0) {
      this._openLivesModal(levelNum);
      return;
    }

    this.currentLevelNum = Math.max(1, Math.min(100, levelNum));
    this.currentLevel = getLevel(this.currentLevelNum);
    this.elapsedSec = 0;
    this.timeRemaining = this.currentLevel.timeLimit || 60;
    this._lastTickSec = Math.ceil(this.timeRemaining);
    this.fallsInRun = 0;

    this.physics = new MarblePhysics(this.currentLevel, {
      reduceMotion: this.save.data.settings.reduceMotion,
      onWallHit: (str) => this.audio.playWallHit(str),
      onSwitch: () => {
        this.audio.playSwitch();
        this.showToast(this.i18n.t('switch_open'), 1900);
      },
      onCheckpoint: () => {
        this.audio.playCheckpoint();
        this.showToast(this.i18n.t('cp_saved'), 1900);
      },
      onFallStart: () => {
        this.audio.playFall();
        this.audio.updateRollSound(0);
      },
      onFallComplete: () => this._handleFallComplete(),
      onElectricStart: () => {
        this.audio.playElectricShock();
        this.audio.updateRollSound(0);
        this.showToast(this.i18n.t('electric_hit'), 1700);
      },
      onElectricHit: () => this._handleElectricRestart(),
      onWin: () => this._handleWin(),
    });

    this.scene3d.setViewMode('game');
    this.scene3d.loadLevel(this.currentLevel);
    $('screen-home').classList.remove('active');
    $('hud-game').classList.add('active');
    this._hideAllModals();

    $('hud-level-label').textContent = `${this.i18n.t('level')} ${this.currentLevel.id}`;
    $('hud-progress-txt').textContent = `${this.currentLevel.id}/100`;
    $('hud-decor-name').textContent = `${this.i18n.t(`world_${this.currentLevel.worldId}`)}${this.i18n.code.startsWith('fr') ? ' · ' + this.currentLevel.decor.name : ''}`;
    this._refreshHudTimer();
    this._refreshHudLives();

    // Change de musique aléatoirement (sans jamais répéter 2 niveaux d'affilée)
    this.audio.playRandomTrack(this.currentLevel.worldId);

    // Calibrage à plat au 1er lancement (si mode inclinaison actif)
    if (!skipCalibration && !this.save.data.settings.touchMode && !this.save.data.tutorialSeen) {
      this.mode = 'calibrating';
      $('calib-status').textContent = '';
      $('modal-calibrate').classList.remove('hidden');
    } else {
      this.mode = 'playing';
      this.showToast(this._missionText(), 2800);
    }
  }

  _refreshHudLives() {
    this.save.tickLives();
    const row = $('hud-hearts-row');
    const sub = $('hud-lives-badge');
    row.innerHTML = '';
    if (this.currentLevelNum < 5) {
      // Niveaux 1 à 4 libres (pas de perte de vie)
      for (let i = 0; i < 3; i++) {
        const img = document.createElement('img');
        img.src = 'assets/ui/heart_ruby.png';
        img.alt = '';
        row.appendChild(img);
      }
      sub.textContent = '';
      return;
    }
    const inf = this.save.isInfiniteLives();
    const lives = inf ? MAX_LIVES : this.save.data.lives;
    for (let i = 0; i < MAX_LIVES; i++) {
      const img = document.createElement('img');
      img.src = 'assets/ui/heart_ruby.png';
      img.alt = '';
      if (i >= lives) img.classList.add('lost');
      row.appendChild(img);
    }
    if (inf) {
      const min = Math.ceil(this.save.getInfiniteRemainingMs() / 60000);
      sub.textContent = `∞ ${min}m`;
    } else if (lives < MAX_LIVES) {
      const rem = this.save.getNextLifeCountdownMs();
      sub.textContent = this._fmtTime(Math.ceil(rem / 1000));
    } else {
      sub.textContent = '';
    }
  }

  _refreshHudTimer() {
    const pill = $('hud-timer-pill');
    const txt = $('hud-timer-txt');
    if (!pill || !txt) return;
    const sec = Math.max(0, Math.ceil(this.timeRemaining));
    txt.textContent = this._fmtTime(sec);
    pill.classList.toggle('urgent', sec <= 10);
  }

  _handleElectricRestart() {
    this.fallsInRun++;
    const res = this.save.loseLife(this.currentLevelNum);
    this._refreshHudLives();
    if (res.depleted) {
      this.mode = 'paused';
      this._openLivesModal(this.currentLevelNum);
    } else {
      // Mur électrique touché : on recommence le niveau proprement depuis le départ avec chrono réinitialisé !
      this.timeRemaining = this.currentLevel.timeLimit || 60;
      this._lastTickSec = Math.ceil(this.timeRemaining);
      this._refreshHudTimer();
      this.physics.reset(true);
    }
  }

  _handleTimeOut() {
    this.mode = 'paused';
    this.audio.updateRollSound(0);
    this.audio.playFall();
    this.fallsInRun++;
    const res = this.save.loseLife(this.currentLevelNum);
    this._refreshHudLives();
    if (res.depleted) {
      this._openLivesModal(this.currentLevelNum);
    } else {
      $('modal-timeout')?.classList.remove('hidden');
    }
  }

  _handleFallComplete() {
    this.fallsInRun++;
    const res = this.save.loseLife(this.currentLevelNum);
    this._refreshHudLives();
    if (res.depleted) {
      this.mode = 'paused';
      this._openLivesModal(this.currentLevelNum);
    } else {
      this.physics.respawnAtCheckpoint();
    }
  }

  _handleWin() {
    this.mode = 'won';
    this.audio.updateRollSound(0);
    this.audio.playWin();
    const res = this.save.recordWin(this.currentLevelNum, this.elapsedSec, this.currentLevel.parTime, this.fallsInRun);
    this._refreshHomeStats();

    const isFinal = this.currentLevelNum === 100;
    $('win-title').textContent = this.i18n.t(isFinal ? 'win_100_title' : 'win_title');
    $('win-stars').textContent = '★'.repeat(res.stars) + '☆'.repeat(3 - res.stars);
    $('win-time').textContent = this._fmtTime(Math.round(this.elapsedSec));
    $('win-coins').textContent = `+${res.earnedCoins} ${this.i18n.t('coins_unit')}`;
    const sp = $('win-special-msg');
    if (isFinal) {
      sp.textContent = this.i18n.t('win_100_desc');
      sp.classList.remove('hidden');
      $('btn-win-next').classList.add('hidden');
    } else {
      sp.classList.add('hidden');
      $('btn-win-next').classList.remove('hidden');
    }
    $('modal-win').classList.remove('hidden');
  }

  _openLivesModal(pendingLevel) {
    this._pendingLevelAfterLives = pendingLevel;
    this._updateLivesModalView();
    $('modal-lives').classList.remove('hidden');
  }

  _updateLivesModalView() {
    this.save.tickLives();
    const inf = this.save.isInfiniteLives();
    const lives = this.save.data.lives;
    const titleEl = $('lives-modal-title');
    const descEl = $('lives-modal-desc');
    const cdEl = $('lives-countdown');

    if (inf) {
      titleEl.textContent = `${this.i18n.t('lives_status_title')} ∞`;
      descEl.textContent = this.i18n.t('lives_inf_active');
      cdEl.textContent = this._fmtTime(Math.ceil(this.save.getInfiniteRemainingMs() / 1000));
    } else if (lives <= 0) {
      titleEl.textContent = this.i18n.t('lives_title');
      descEl.textContent = this.i18n.t('lives_desc');
      cdEl.textContent = this._fmtTime(Math.ceil(this.save.getNextLifeCountdownMs() / 1000));
    } else if (lives >= MAX_LIVES) {
      titleEl.textContent = `${this.i18n.t('lives_status_title')} (${lives}/${MAX_LIVES})`;
      descEl.textContent = this.i18n.t('lives_full');
      cdEl.textContent = `♥ ${lives}/${MAX_LIVES}`;
    } else {
      titleEl.textContent = `${this.i18n.t('lives_status_title')} (${lives}/${MAX_LIVES})`;
      descEl.textContent = this.i18n.t('lives_desc');
      cdEl.textContent = this._fmtTime(Math.ceil(this.save.getNextLifeCountdownMs() / 1000));
    }

    $('btn-lives-gift').classList.toggle('hidden', !this.save.canClaimDailyGift());
    $('btn-lives-restart').classList.toggle('hidden', this.mode === 'home');
    $('btn-lives-buy1').style.opacity = (this.save.data.coins >= 100 && lives < MAX_LIVES && !inf) ? '1' : '0.5';
    $('btn-lives-buy2h').style.opacity = this.save.data.coins >= 350 ? '1' : '0.5';
  }

  _renderWorldMap() {
    const tabs = $('world-tabs');
    tabs.innerHTML = '';
    for (const w of WORLD_THEMES) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'world-tab' + (w.id === this.activeMapWorld ? ' active' : '');
      b.textContent = `${w.id}`;
      b.title = this.i18n.t(w.key);
      b.addEventListener('click', () => {
        this.activeMapWorld = w.id;
        this._renderWorldMap();
      });
      tabs.appendChild(b);
    }
    $('world-banner-name').textContent = `${this.activeMapWorld}. ${this.i18n.t(`world_${this.activeMapWorld}`)}`;

    const grid = $('levels-grid');
    grid.innerHTML = '';
    const startLvl = (this.activeMapWorld - 1) * 20 + 1;
    for (let i = 0; i < 20; i++) {
      const num = startLvl + i;
      const unlocked = num <= this.save.data.unlockedLevel;
      const rec = this.save.data.completed[num];
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'lvl-tile' + (!unlocked ? ' locked' : '') + (rec ? ' cleared' : '');
      tile.innerHTML = `<span>${num}</span><span class="lvl-stars">${rec ? '★'.repeat(rec.stars) : ''}</span>`;
      if (unlocked) {
        tile.addEventListener('click', () => this.startLevel(num));
      }
      grid.appendChild(tile);
    }
  }

  _renderPlaylist() {
    const wrap = $('playlist-items');
    wrap.innerHTML = '';
    MUSIC_PLAYLIST.forEach((tr, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'track-btn' + (idx === this.audio.currentTrackIdx ? ' playing' : '');
      b.innerHTML = `<span>♪ ${tr.title}</span><span>${this.i18n.t(`world_${tr.world}`)}</span>`;
      b.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.setMusicEnabled(true);
        this.save.data.settings.musicOn = true;
        this.save.save();
        this.audio.playTrackByIndex(idx);
        this._renderPlaylist();
      });
      wrap.appendChild(b);
    });
  }

  _hideAllModals() {
    ['modal-calibrate','modal-map','modal-pause','modal-settings','modal-playlist','modal-win','modal-timeout','modal-lives']
      .forEach(id => $(id)?.classList.add('hidden'));
  }

  _fmtTime(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(s / 60);
    return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.scene3d.resize());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.audio.setGateMuted(true);
        if (this.mode === 'playing') this._openPause();
      } else {
        this.audio.setGateMuted(false);
      }
    });

    // Accueil
    $('btn-play').addEventListener('click', () => {
      this.audio.unlock(false);
      this.startLevel(this.save.data.unlockedLevel || 1);
    });
    $('btn-open-map').addEventListener('click', () => {
      this.audio.unlock();
      this.activeMapWorld = Math.ceil((this.save.data.unlockedLevel || 1) / 20);
      this._renderWorldMap();
      $('modal-map').classList.remove('hidden');
    });
    $('btn-close-map').addEventListener('click', () => $('modal-map').classList.add('hidden'));
    $('btn-home-settings').addEventListener('click', () => {
      this._syncSettingsInputs();
      $('modal-settings').classList.remove('hidden');
    });
    $('btn-close-settings').addEventListener('click', () => $('modal-settings').classList.add('hidden'));
    $('btn-home-playlist').addEventListener('click', () => {
      this._renderPlaylist();
      $('modal-playlist').classList.remove('hidden');
    });
    $('btn-close-playlist').addEventListener('click', () => $('modal-playlist').classList.add('hidden'));
    $('btn-home-lives').addEventListener('click', () => this._openLivesModal(this.save.data.unlockedLevel));
    $('btn-home-gift').addEventListener('click', () => {
      if (this.save.claimDailyGift()) {
        this._refreshHomeStats();
        this.showToast(this.i18n.t('daily_gift'));
      }
    });

    // Calibrage à plat (iOS 13+ DeviceOrientationEvent.requestPermission sur geste + secours tactile fluide !)
    $('btn-do-calibrate').addEventListener('click', async () => {
      this.audio.unlock(false);
      const granted = await this.controls.requestPermissionIfNeeded();
      if (!granted) {
        this.save.data.tutorialSeen = true;
        this.save.data.settings.touchMode = true;
        this.save.save();
        this._syncControlUI();
        $('modal-calibrate').classList.add('hidden');
        if (this.mode === 'calibrating') {
          this.mode = 'playing';
          this.showToast(this.i18n.t('tilt_fallback_toast'), 2600);
        }
        return;
      }
      $('calib-status').textContent = this.i18n.t('calib_wait');
      this.controls.startCalibration((res) => {
        this.save.data.tutorialSeen = true;
        if (!res?.hasSensor) {
          // Aucun capteur d'inclinaison détecté (ex. navigateur PC / refus OS) : bascule fluide sur tactile/clavier !
          this.save.data.settings.touchMode = true;
          this.save.save();
          this._syncControlUI();
          $('modal-calibrate').classList.add('hidden');
          if (this.mode === 'calibrating') {
            this.mode = 'playing';
            this.showToast(this.i18n.t('tilt_fallback_toast'), 2600);
          }
          return;
        }
        this.save.data.settings.touchMode = false;
        this.save.save();
        this._syncControlUI();
        $('calib-status').textContent = this.i18n.t('calib_ok');
        setTimeout(() => {
          $('modal-calibrate').classList.add('hidden');
          if (this.mode === 'calibrating') {
            this.mode = 'playing';
            this.showToast(this._missionText(), 2500);
          }
        }, 420);
      }, 650);
    });
    $('btn-calib-touch').addEventListener('click', () => {
      this.save.data.tutorialSeen = true;
      this.save.data.settings.touchMode = true;
      this.save.save();
      this._syncControlUI();
      $('modal-calibrate').classList.add('hidden');
      this.mode = 'playing';
      this.showToast(this._missionText(), 2500);
    });

    // HUD en jeu
    $('btn-hud-pause').addEventListener('click', () => this._openPause());
    $('btn-hud-lives').addEventListener('click', () => {
      if (this.currentLevelNum >= 5) {
        this.mode = 'paused';
        this._openLivesModal(this.currentLevelNum);
      }
    });
    $('btn-hud-reset').addEventListener('click', () => {
      if (this.mode === 'playing') this.startLevel(this.currentLevelNum, true);
    });
    $('btn-hud-toggle-ctrl').addEventListener('click', async () => {
      await this._setTouchMode(!this.save.data.settings.touchMode);
    });
    $('btn-hud-hint').addEventListener('click', async () => {
      if (!this.currentLevel || this.mode !== 'playing') return;
      const curCell = { c: Math.max(0, Math.min(this.currentLevel.cols - 1, Math.floor(this.physics.x))), r: Math.max(0, Math.min(this.currentLevel.rows - 1, Math.floor(this.physics.y))) };
      // Si un interrupteur non activé existe, guide vers l'interrupteur, sinon vers la sortie !
      const pendingSw = this.currentLevel.switches.find(sw => !this.physics.activatedSwitches.has(sw.target));
      const target = pendingSw ? { c: pendingSw.c, r: pendingSw.r } : this.currentLevel.exit;
      const path = findGridPath(this.currentLevel.cols, this.currentLevel.rows, this.currentLevel.walls, curCell, target);
      if (path) this.scene3d.showHintPath(path);
    });

    // Pause
    $('btn-pause-resume').addEventListener('click', () => {
      $('modal-pause').classList.add('hidden');
      this.mode = 'playing';
    });
    $('btn-pause-restart').addEventListener('click', () => this.startLevel(this.currentLevelNum, true));
    $('btn-pause-map').addEventListener('click', () => {
      $('modal-pause').classList.add('hidden');
      this._loadShowcaseHome();
      this._renderWorldMap();
      $('modal-map').classList.remove('hidden');
    });
    $('btn-pause-recal').addEventListener('click', () => {
      $('modal-pause').classList.add('hidden');
      this.mode = 'calibrating';
      $('calib-status').textContent = '';
      $('modal-calibrate').classList.remove('hidden');
    });
    $('pause-sens').addEventListener('input', (e) => {
      const v = parseFloat(e.target.value);
      this.save.data.settings.sensitivity = v; this.controls.sensitivity = v;
      $('set-sens').value = String(v); this.save.save();
    });
    $('btn-pause-touch').addEventListener('click', async () => {
      await this._setTouchMode(!this.save.data.settings.touchMode);
    });
    $('btn-pause-music').addEventListener('click', () => {
      this.save.data.settings.musicOn = !this.save.data.settings.musicOn;
      this.audio.setMusicEnabled(this.save.data.settings.musicOn);
      this.save.save(); this._refreshToggles();
    });
    $('btn-pause-sfx').addEventListener('click', () => {
      this.save.data.settings.sfxOn = !this.save.data.settings.sfxOn;
      this.audio.setSfxEnabled(this.save.data.settings.sfxOn);
      this.save.save(); this._refreshToggles();
    });

    // Réglages complets
    $('set-sens').addEventListener('input', (e) => {
      const v = parseFloat(e.target.value);
      this.save.data.settings.sensitivity = v; this.controls.sensitivity = v;
      $('pause-sens').value = String(v); this.save.save();
    });
    $('set-deadzone').addEventListener('input', (e) => {
      const v = parseFloat(e.target.value);
      this.save.data.settings.deadzoneDeg = v; this.controls.deadzoneDeg = v; this.save.save();
    });
    $('set-touch').addEventListener('click', async () => {
      await this._setTouchMode(!this.save.data.settings.touchMode);
    });
    $('set-reduce').addEventListener('click', () => {
      this.save.data.settings.reduceMotion = !this.save.data.settings.reduceMotion;
      this.scene3d.reduceMotion = this.save.data.settings.reduceMotion;
      if (this.physics) this.physics.cb.reduceMotion = this.save.data.settings.reduceMotion;
      this.save.save(); this._refreshToggles();
    });
    $('set-music').addEventListener('click', () => {
      this.save.data.settings.musicOn = !this.save.data.settings.musicOn;
      this.audio.setMusicEnabled(this.save.data.settings.musicOn);
      this.save.save(); this._refreshToggles();
    });
    $('set-sfx').addEventListener('click', () => {
      this.save.data.settings.sfxOn = !this.save.data.settings.sfxOn;
      this.audio.setSfxEnabled(this.save.data.settings.sfxOn);
      this.save.save(); this._refreshToggles();
    });
    $('set-lang').addEventListener('change', (e) => {
      this.save.data.settings.lang = e.target.value;
      this.i18n.setLang(e.target.value);
      this.save.save();
      this._applyI18n();
    });
    $('btn-set-recal').addEventListener('click', () => {
      $('modal-settings').classList.add('hidden');
      $('calib-status').textContent = '';
      $('modal-calibrate').classList.remove('hidden');
    });

    // Victoire
    $('btn-win-next').addEventListener('click', async () => {
      $('modal-win').classList.add('hidden');
      this.startLevel(Math.min(100, this.currentLevelNum + 1), true);
    });
    $('btn-win-replay').addEventListener('click', () => this.startLevel(this.currentLevelNum, true));
    $('btn-win-map').addEventListener('click', () => {
      $('modal-win').classList.add('hidden');
      this._loadShowcaseHome();
      this._renderWorldMap();
      $('modal-map').classList.remove('hidden');
    });

    // Modale Temps écoulé
    $('btn-timeout-retry')?.addEventListener('click', () => {
      $('modal-timeout')?.classList.add('hidden');
      this.startLevel(this.currentLevelNum, true);
    });
    $('btn-timeout-map')?.addEventListener('click', () => {
      $('modal-timeout')?.classList.add('hidden');
      this._loadShowcaseHome();
      this._renderWorldMap();
      $('modal-map').classList.remove('hidden');
    });

    // Modale 5 vies
    $('btn-close-lives').addEventListener('click', () => {
      $('modal-lives').classList.add('hidden');
      if (this.mode === 'paused') {
        if (this.save.data.lives > 0 || this.save.isInfiniteLives()) {
          this.mode = 'playing';
        } else {
          this._loadShowcaseHome();
        }
      }
    });
    $('btn-lives-gift').addEventListener('click', () => {
      if (this.save.claimDailyGift()) {
        $('modal-lives').classList.add('hidden');
        this._refreshHomeStats();
        this._refreshHudLives();
        if (this.physics && this.mode === 'paused') { this.physics.respawnAtCheckpoint(); this.mode = 'playing'; }
      }
    });
    $('btn-lives-buy1').addEventListener('click', () => {
      if (this.save.data.lives < MAX_LIVES && !this.save.isInfiniteLives() && this.save.buyOneLife()) {
        $('modal-lives').classList.add('hidden');
        this._refreshHomeStats();
        this._refreshHudLives();
        if (this.physics && this.mode === 'paused') { this.physics.respawnAtCheckpoint(); this.mode = 'playing'; }
      }
    });
    $('btn-lives-buy2h').addEventListener('click', () => {
      if (this.save.buyInfinite2h()) {
        $('modal-lives').classList.add('hidden');
        this._refreshHomeStats();
        this._refreshHudLives();
        if (this.physics && this.mode === 'paused') { this.physics.respawnAtCheckpoint(); this.mode = 'playing'; }
      }
    });
    $('btn-lives-restart').addEventListener('click', () => {
      // Ne bloque jamais la progression par une attente obligatoire : recommencer le niveau depuis le départ donne une nouvelle tentative !
      this.save.addLife(1);
      $('modal-lives').classList.add('hidden');
      this.startLevel(this._pendingLevelAfterLives || this.currentLevelNum, true);
    });

    // Pad tactile virtuel (Pointer Events multi-plateforme iPhone / Android / PC souris)
    this._bindTouchPad();
  }

  _syncSettingsInputs() {
    const s = this.save.data.settings;
    $('set-sens').value = String(s.sensitivity);
    $('pause-sens').value = String(s.sensitivity);
    $('set-deadzone').value = String(s.deadzoneDeg);
    this._refreshToggles();
  }

  _openPause() {
    if (this.mode !== 'playing') return;
    this.mode = 'paused';
    this.audio.updateRollSound(0);
    this._syncSettingsInputs();
    $('modal-pause').classList.remove('hidden');
  }

  _bindTouchPad() {
    const pad = $('touch-pad');
    const knob = $('touch-knob');
    let pointerId = null;

    const updateStick = (clientX, clientY) => {
      const rect = pad.getBoundingClientRect();
      const maxR = Math.max(24, rect.width * 0.34);
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
      knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      this.controls.setTouchVector(dx / maxR, dy / maxR, true);
    };

    pad.addEventListener('pointerdown', (e) => {
      pointerId = e.pointerId;
      pad.setPointerCapture(pointerId);
      this.audio.unlock();
      updateStick(e.clientX, e.clientY);
    });
    pad.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pointerId) return;
      updateStick(e.clientX, e.clientY);
    });
    const end = (e) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      knob.style.transform = 'translate(0px, 0px)';
      this.controls.setTouchVector(0, 0, false);
    };
    pad.addEventListener('pointerup', end);
    pad.addEventListener('pointercancel', end);
  }

  _loop(now) {
    requestAnimationFrame((t) => this._loop(t));
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;
    const nowSec = now / 1000;

    if (this.showFps) {
      this.fpsFrames++;
      this.fpsAccum += dt;
      if (this.fpsAccum >= 0.5) {
        $('fps-counter').textContent = `${Math.round(this.fpsFrames / this.fpsAccum)} FPS`;
        this.fpsFrames = 0; this.fpsAccum = 0;
      }
    }

    let tiltX = 0, tiltY = 0;
    if (this.mode === 'playing' && this.physics) {
      const v = this.controls.update(dt);
      tiltX = v.x; tiltY = v.y;
      this.elapsedSec += dt;
      this.timeRemaining = Math.max(0, this.timeRemaining - dt);
      const secCeil = Math.ceil(this.timeRemaining);
      if (secCeil !== this._lastTickSec) {
        this._lastTickSec = secCeil;
        this._refreshHudTimer();
        if (secCeil > 0 && secCeil <= 5) this.audio.playTimerTick();
      }
      if (this.timeRemaining <= 0) {
        this._handleTimeOut();
      } else {
        this.physics.step(dt, tiltX, tiltY);
      }
      this.audio.updateRollSound(Math.min(1, this.physics.speed / 3.5));

      // Bulle visuelle d'inclinaison en temps réel
      $('tilt-bubble').style.transform = `translate(${(tiltX * 14).toFixed(1)}px, ${(tiltY * 14).toFixed(1)}px)`;

      // Barre de progression vers la sortie
      const ex = this.currentLevel.exit.c + 0.5, ey = this.currentLevel.exit.r + 0.5;
      const sx = this.currentLevel.start.c + 0.5, sy = this.currentLevel.start.r + 0.5;
      const totD = Math.max(1, Math.hypot(ex - sx, ey - sy));
      const remD = Math.hypot(ex - this.physics.x, ey - this.physics.y);
      const pct = Math.max(6, Math.min(100, Math.round((1 - remD / totD) * 100)));
      $('hud-progress-fill').style.width = `${pct}%`;

      // Rafraîchit le minuteur de vie 1×/seconde
      if (Math.floor(nowSec) !== Math.floor(nowSec - dt)) this._refreshHudLives();
    } else if (this.mode === 'home' && this.physics) {
      // Démo douce vivante sur l'écran d'accueil (la bille respire doucement sous la lumière chaude)
      tiltX = Math.sin(nowSec * 0.7) * 0.14;
      tiltY = Math.cos(nowSec * 0.5) * 0.10;
    } else if (this.mode === 'calibrating') {
      const dx = Math.max(-1, Math.min(1, (this.controls.rawGamma - this.controls.neutralGamma) / 15));
      const dy = Math.max(-1, Math.min(1, (this.controls.rawBeta - this.controls.neutralBeta) / 15));
      $('calib-bubble').style.transform = `translate(${(dx * 20).toFixed(1)}px, ${(dy * 20).toFixed(1)}px)`;
    } else if (!$('modal-lives').classList.contains('hidden')) {
      if (Math.floor(nowSec) !== Math.floor(nowSec - dt)) this._updateLivesModalView();
    }

    if (this.physics) {
      this.scene3d.syncAndRender(this.physics, tiltX, tiltY, dt, nowSec);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new BilleEvasionApp();
  if (location.search.includes('fps=1') || location.search.includes('qa=1')) {
    window.__BILLE_APP = app;
  }
});
