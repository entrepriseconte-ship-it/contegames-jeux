/**
 * Contrôleur principal — L'EFFET DOMINO (CONTE GAMES STUDIO)
 * Gère les écrans Accueil, Jeu 2.5D, Carte 100 Niveaux, Atelier, Réglages,
 * Victoire 3 Couronnes, Échec utile, Tutoriels, Indices & Sauvegarde persistante.
 */

import {
  DominoSimulation,
  FIXED_DT,
  PLAY_MIN_X,
  PLAY_MAX_X,
  PLAY_MIN_Y,
  PLAY_MAX_Y,
  pointInsideRect,
  dist2D
} from './sim/dominoPhysics.js';
import { LEVELS_100, WORKSHOPS, getLevelById, getWorkshopForLevel, getRoomForLevel } from './levels/levels100.js';
import { SpriteBank, BoardRenderer } from './render/boardRenderer.js';
import { I18n, SUPPORTED_LANGUAGES } from './i18n/translations31.js';
import { SaveManager, DOMINO_SKINS } from './save/saveManager.js';
import { AudioManager } from './audio/audioManager.js';

import { LivesManager, formatMs } from './save/lives.js';
import { createStoreReview } from './platform/storeReview.js';

const storeReview = createStoreReview('effet_domino');
if (typeof window !== 'undefined') window.__CONTE_STORE_REVIEW__ = storeReview;

const GOAL_ICON_MAP = {
  chest: './assets/sprites/chest_closed.webp',
  bell: './assets/sprites/bell_arch.webp',
  lantern: './assets/sprites/lantern.webp',
  switches: './assets/sprites/magnet.webp',
  key_lock: './assets/sprites/chest_open.webp',
  songbird: './assets/sprites/songbird.webp',
  machine: './assets/ui/crown_on.webp'
};

class DominoApp {
  constructor() {
    this.save = new SaveManager();
    this.i18n = new I18n(this.save.data.settings.lang);
    this.audio = new AudioManager(this.save);
    
    this.lives = new LivesManager(this.save);
    this.livesPending = null; // { levelId, resume } : niveau à lancer / reprendre dès qu'une vie est obtenue
    this.sprites = new SpriteBank();

    this.activeScreen = 'home';
    this.currentLevel = getLevelById(this.save.data.currentLevel || 1);
    this.currentWorkshop = getWorkshopForLevel(this.currentLevel.id);
    this.currentRoom = getRoomForLevel(this.currentLevel.id);
    this.mapWorkshopTab = this.currentWorkshop.id;

    // État préparation / jeu
    this.placedPieces = [];
    this.undoStack = [];
    this.selectedPieceId = null;
    this.activeTrayType = null;
    this.attempts = 0;
    this.movesUsed = 0;
    this.sim = null;
    this.nextPlacedUid = 1;

    // Drag & Drop tactile + souris
    this.dragState = null; // { mode: 'move'|'new', pieceId?, type, x, y, angle, valid, pointerType }

    // Boucle 60 FPS
    this.lastFrame = performance.now();
    this.simAccum = 0;

    // Éléments DOM
    this.homeCanvas = document.getElementById('home-canvas');
    this.gameCanvas = document.getElementById('game-canvas');
    this.homeRenderer = new BoardRenderer(this.homeCanvas, this.sprites);
    this.gameRenderer = new BoardRenderer(this.gameCanvas, this.sprites);

    // Exposition test QA propre (read-only + helper niveau pour vérification automatisée)
    window.__DOMINO_APP__ = this;
  }

  async init() {
    await Promise.all([this.sprites.loadAll(), this.audio.loadManifest()]);
    this._bindEvents();
    this._populateLanguageSelect();
    this._applySettingsToUI();
    this._applyTranslations();
    this._updateHomeUI();


    this._updateLivesUI();
    // Horloge réelle des vies : +1 vie / 5 min, même jeu fermé (recalculé depuis Date.now() à chaque seconde)
    setInterval(() => this._updateLivesUI(), 1000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this._updateLivesUI(); });

    this._handleResize();
    window.addEventListener('resize', () => this._handleResize());
    requestAnimationFrame((t) => this._loop(t));
  }

  // ==================== 5 VIES DÈS LE NIVEAU 5 (règle d'Anthony du 06/12) ====================
  getLives() {
    return this.lives.sync();
  }

  _updateLivesUI() {
    const info = this.lives.sync();
    const t = (k, p) => this.i18n.t(k, p);
    const heartsTxt = info.isUnlimited ? '❤️ ∞' : `❤️ ${info.lives}/${info.maxLives}`;
    const homeHearts = document.getElementById('home-lives-hearts');
    if (homeHearts) homeHearts.textContent = heartsTxt;
    const homeTimer = document.getElementById('home-lives-timer');
    if (homeTimer) {
      let tt = '';
      if (info.isUnlimited) tt = formatMs(info.unlimitedRemainingMs);
      else if (!info.isFull) tt = formatMs(info.msToNextLife);
      homeTimer.textContent = tt ? `⏳ ${tt}` : '';
      homeTimer.classList.toggle('hidden', !tt);
    }
    // Pastille du HUD en jeu : seulement à partir du niveau 5
    const hud = document.getElementById('hud-lives');
    if (hud) {
      const active = this.activeScreen === 'game' && LivesManager.activeForLevel(this.currentLevel.id);
      hud.classList.toggle('hidden', !active);
      document.getElementById('hud-lives-val').textContent = info.isUnlimited ? '∞' : `${info.lives}/${info.maxLives}`;
      hud.classList.toggle('empty', !info.isUnlimited && info.lives <= 0);
    }
    this._updateCoinsUI();
    if (!document.getElementById('modal-lives').classList.contains('hidden')) this._renderLivesModal(info);
  }

  openLivesModal(levelId = null, resume = false) {
    this.livesPending = levelId ? { levelId, resume } : null;
    this._renderLivesModal(this.lives.sync());
    this.openModal('modal-lives');
  }

  _renderLivesModal(info) {
    const t = (k, p) => this.i18n.t(k, p);
    const empty = !info.isUnlimited && info.lives <= 0;
    document.getElementById('lives-title').textContent = t(empty ? 'lives_title_empty' : 'lives_title');
    document.querySelectorAll('#lives-hearts-row .lv-heart').forEach((el, i) => {
      el.classList.toggle('on', info.isUnlimited || i < info.lives);
    });
    document.getElementById('lives-count').textContent = info.isUnlimited ? '❤️ ∞' : `❤️ ${info.lives}/${info.maxLives}`;
    document.getElementById('lives-coins-val').textContent = String(info.coins);
    let timer;
    if (info.isUnlimited) timer = t('lives_unlimited_left', { t: formatMs(info.unlimitedRemainingMs) });
    else if (info.isFull) timer = t('lives_full');
    else timer = t('lives_next_in', { t: formatMs(info.msToNextLife) });
    document.getElementById('lives-timer-text').textContent = timer;

    document.getElementById('lives-gift-label').textContent = info.canClaimDailyGift ? t('lives_gift') : t('lives_gift_taken');
    document.getElementById('btn-lives-gift').disabled = !info.canClaimDailyGift;
    document.getElementById('lives-buy-label').textContent = t('lives_buy_one');
    document.getElementById('btn-lives-buy').disabled = info.isFull || info.isUnlimited;
    document.getElementById('lives-pass-label').textContent = t('lives_pass_2h');
    document.getElementById('lives-wait-label').textContent = t(empty ? 'lives_wait' : 'close');
  }

  /** Une vie (ou l'illimité) vient d'être obtenue : on relance / reprend le niveau demandé. */
  _afterLifeGained() {
    this._updateLivesUI();
    const p = this.livesPending;
    if (!p || !this.lives.canPlay(p.levelId)) return;
    this.livesPending = null;
    this.closeModal('modal-lives');
    if (!p.resume) this.startLevel(p.levelId);
  }

  _bindLivesEvents() {
    document.getElementById('btn-home-lives').addEventListener('click', () => {
      this.audio.playUiClick();
      this.openLivesModal(null);
    });
    document.getElementById('hud-lives').addEventListener('click', () => {
      this.audio.playUiClick();
      this.openLivesModal(this.currentLevel.id, true);
    });
    const closeLives = () => {
      this.audio.playUiClick();
      this.livesPending = null;
      this.closeModal('modal-lives');
    };
    document.getElementById('btn-lives-close').addEventListener('click', closeLives);
    document.getElementById('btn-lives-wait').addEventListener('click', closeLives);
    document.getElementById('btn-lives-gift').addEventListener('click', () => {
      const r = this.lives.claimDailyGift();
      if (r.ok) {
        this.audio.playGoal('chest');
        this.showToast(this.i18n.t('lives_gift_ok'));
        this._afterLifeGained();
      } else {
        this.audio.playFailSoft();
        this._updateLivesUI();
      }
    });
    document.getElementById('btn-lives-buy').addEventListener('click', () => {
      const r = this.lives.buyLifeWithCoins();
      if (r.ok) {
        this.audio.playGoal('chest');
        this.showToast(this.i18n.t('lives_bought_one'));
        this._afterLifeGained();
      } else {
        this.audio.playFailSoft();
        if (r.reason === 'coins') this.showToast(this.i18n.t('not_enough_coins'));
        this._updateLivesUI();
      }
    });
    document.getElementById('btn-lives-pass').addEventListener('click', () => {
      const r = this.lives.buyUnlimited2h();
      if (r.ok) {
        this.audio.playGoal('chest');
        this.showToast(this.i18n.t('lives_pass_ok'));
        this._afterLifeGained();
      } else {
        this.audio.playFailSoft();
        this.showToast(this.i18n.t('not_enough_coins'));
        this._updateLivesUI();
      }
    });
  }

  _handleResize() {
    this.homeRenderer.resize();
    this.gameRenderer.resize();
  }

  _bindEvents() {
    const unlock = () => this.audio.unlock();
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    this._bindLivesEvents();

    // Accueil
    document.getElementById('btn-play').addEventListener('click', () => {
      this.audio.playUiClick();
      this.startLevel(this.save.data.currentLevel || 1);
    });
    document.getElementById('btn-levels').addEventListener('click', () => {
      this.audio.playUiClick();
      this.openLevelsModal();
    });
    document.getElementById('btn-atelier').addEventListener('click', () => {
      this.audio.playUiClick();
      this.openAtelierModal();
    });
    document.getElementById('btn-settings').addEventListener('click', () => {
      this.audio.playUiClick();
      this.openModal('modal-settings');
    });
    document.getElementById('btn-home-music').addEventListener('click', () => {
      this.audio.playUiClick();
      this.openPlaylistModal();
    });

    // HUD Jeu
    document.getElementById('btn-game-home').addEventListener('click', () => {
      this.audio.playUiClick();
      this.showScreen('home');
    });
    document.getElementById('btn-game-pause').addEventListener('click', () => {
      this.audio.playUiClick();
      this.openModal('modal-pause');
    });
    document.getElementById('btn-game-hint').addEventListener('click', () => {
      this.audio.playUiClick();
      this.openModal('modal-hint');
    });

    // Actions préparation / déclenchement
    document.getElementById('btn-undo').addEventListener('click', () => this.undoLast());
    document.getElementById('btn-reset').addEventListener('click', () => this.resetLevel());
    document.getElementById('btn-trigger').addEventListener('click', () => this.triggerChain());

    // Contrôles de rotation pièce sélectionnée
    document.getElementById('btn-rot-left').addEventListener('click', () => this.rotateSelected(-15));
    document.getElementById('btn-rot-right').addEventListener('click', () => this.rotateSelected(15));
    document.getElementById('btn-pickup').addEventListener('click', () => this.removeSelectedPiece());

    // Modale Victoire
    document.getElementById('btn-vic-next').addEventListener('click', async () => {
      this.audio.playUiClick();
      this.closeModal('modal-victory');

      const nextId = Math.min(100, this.currentLevel.id + 1);
      this.startLevel(nextId);
    });
    document.getElementById('btn-vic-replay').addEventListener('click', () => {
      this.audio.playUiClick();
      this.closeModal('modal-victory');
      this.startLevel(this.currentLevel.id);
    });

    // Modale Échec (JAMAIS de pub imposée après échec ! La fenêtre des vies ne s'ouvre qu'à 0 vie)
    document.getElementById('btn-fail-fix').addEventListener('click', () => {
      this.audio.playUiClick();
      this.closeModal('modal-fail');
      this.stopSimulationKeepPieces();
      if (!this.lives.canPlay(this.currentLevel.id)) this.openLivesModal(this.currentLevel.id, true);
    });
    document.getElementById('btn-fail-reset').addEventListener('click', () => {
      this.audio.playUiClick();
      this.closeModal('modal-fail');
      this.resetLevel();
      if (!this.lives.canPlay(this.currentLevel.id)) this.openLivesModal(this.currentLevel.id, true);
    });

    // Tutoriel
    document.getElementById('btn-tut-ok').addEventListener('click', () => {
      this.audio.playUiClick();
      this.save.markTutorialSeen(this.currentLevel.tutorialKey);
      this.closeModal('modal-tutorial');
    });

    document.getElementById('btn-watch-hint').addEventListener('click', async () => {
      this.audio.playUiClick();
      this.closeModal('modal-hint');
      this.applyOneHintPiece();
    });

    // Pause
    document.getElementById('btn-pause-resume').addEventListener('click', () => {
      this.audio.playUiClick();
      this.closeModal('modal-pause');
    });
    document.getElementById('btn-pause-levels').addEventListener('click', () => {
      this.audio.playUiClick();
      this.closeModal('modal-pause');
      this.openLevelsModal();
    });
    document.getElementById('btn-pause-settings').addEventListener('click', () => {
      this.audio.playUiClick();
      this.closeModal('modal-pause');
      this.openModal('modal-settings');
    });
    document.getElementById('btn-pause-home').addEventListener('click', () => {
      this.audio.playUiClick();
      this.closeModal('modal-pause');
      this.showScreen('home');
    });

    // Playlist
    document.getElementById('btn-playlist-next').addEventListener('click', () => {
      this.audio.playUiClick();
      const tr = this.audio.playNextRandomTrack(false);
      this._refreshPlaylistModal(tr);
    });


    // Boutons fermeture génériques
    document.querySelectorAll('.btn-close-modal').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.audio.playUiClick();
        this.closeModal(btn.dataset.close);
      });
    });

    // Réglages
    document.getElementById('slider-music').addEventListener('input', (e) => {
      this.audio.setMusicVolume(Number(e.target.value) / 100);
    });
    document.getElementById('slider-sfx').addEventListener('input', (e) => {
      this.audio.setSfxVolume(Number(e.target.value) / 100);
      this.audio.playRotateTick();
    });
    document.getElementById('select-lang').addEventListener('change', (e) => {
      this.i18n.setLanguage(e.target.value);
      this.save.data.settings.lang = e.target.value;
      this.save.save();
      this._applyTranslations();
      this._updateHomeUI();
      this._updateGameHUD();
      this._renderTray();
    });
    document.getElementById('toggle-guides').addEventListener('change', (e) => {
      this.save.data.settings.showGuides = e.target.checked;
      this.save.save();
    });
    document.getElementById('toggle-comfort').addEventListener('change', (e) => {
      this.save.data.settings.comfortMode = e.target.checked;
      this.save.save();
      document.body.classList.toggle('comfort-mode', e.target.checked);
    });

    // Interactions plateau tactile + souris
    this._bindBoardPointerEvents();

    // Raccourcis clavier PC
    window.addEventListener('keydown', (e) => {
      if (this.activeScreen !== 'game' || this.sim) return;
      if (e.key === 'ArrowLeft' || e.key === 'q' || e.key === 'Q') this.rotateSelected(-15);
      else if (e.key === 'ArrowRight' || e.key === 'e' || e.key === 'E') this.rotateSelected(15);
      else if (e.key === 'Backspace' || e.key === 'Delete') this.removeSelectedPiece();
      else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        this.triggerChain();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        this.undoLast();
      }
    });
  }

  _bindBoardPointerEvents() {
    const canvas = this.gameCanvas;

    canvas.addEventListener('pointerdown', (e) => {
      if (this.activeScreen !== 'game' || this.sim) return;
      canvas.setPointerCapture(e.pointerId);
      const pt = this.gameRenderer.screenToBoard(e.clientX, e.clientY);

      // 1) Vérifie si on touche une pièce déjà posée par le joueur
      const hit = this._findPlacedPieceAt(pt.x, pt.y);
      if (hit) {
        this.selectedPieceId = hit.id;
        this._updatePieceControls();
        this.dragState = {
          mode: 'move',
          pieceId: hit.id,
          type: hit.type,
          x: hit.x,
          y: hit.y,
          origX: hit.x,
          origY: hit.y,
          angle: hit.angle,
          valid: true,
          moved: false,
          pointerType: e.pointerType
        };
        return;
      }

      // 2) Sinon, si un type est sélectionné dans le plateau PIÈCES RESTANTES et qu'il en reste : pose ou drag !
      const typeToPlace = this.activeTrayType || this._firstAvailableTrayType();
      if (typeToPlace && this.getRemainingCount(typeToPlace) > 0) {
        if (!this._hasMovesLeft()) {
          this.audio.playFailSoft();
          this.showToast(this.i18n.t('no_moves_toast'));
          return;
        }
        const snapped = this._snapToGuideIfClose(pt.x, pt.y, typeToPlace);
        const angle = snapped.snapped ? snapped.angle : this._suggestSmartAngle(snapped.x, snapped.y);
        const valid = this._isValidPlacement(snapped.x, snapped.y, null, typeToPlace);
        this.dragState = {
          mode: 'new',
          type: typeToPlace,
          x: snapped.x,
          y: snapped.y,
          angle,
          valid,
          moved: false,
          pointerType: e.pointerType
        };
      } else {
        this.selectedPieceId = null;
        this._updatePieceControls();
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!this.dragState || this.sim) return;
      if (this.dragState.mode === 'move' && !this._hasMovesLeft()) return;
      const pt = this.gameRenderer.screenToBoard(e.clientX, e.clientY);
      // Légère compensation verticale au doigt tactile pour voir sous le pouce
      const offsetY = this.dragState.pointerType === 'touch' ? -24 : 0;
      const bx = Math.max(PLAY_MIN_X + 16, Math.min(PLAY_MAX_X - 16, pt.x));
      const by = Math.max(PLAY_MIN_Y + 16, Math.min(PLAY_MAX_Y - 16, pt.y + offsetY));

      const snapped = this._snapToGuideIfClose(bx, by, this.dragState.type);
      this.dragState.x = snapped.x;
      this.dragState.y = snapped.y;
      if (snapped.snapped) this.dragState.angle = snapped.angle;
      this.dragState.valid = this._isValidPlacement(snapped.x, snapped.y, this.dragState.pieceId || null, this.dragState.type);
      this.dragState.moved = true;

      if (this.dragState.mode === 'move' && this.dragState.valid) {
        const piece = this.placedPieces.find((p) => p.id === this.dragState.pieceId);
        if (piece) {
          piece.x = Math.round(this.dragState.x);
          piece.y = Math.round(this.dragState.y);
          if (snapped.snapped) piece.angle = snapped.angle;
        }
      }
    });

    const finishDrag = () => {
      if (!this.dragState) return;
      const ds = this.dragState;
      this.dragState = null;

      if (ds.mode === 'new') {
        if (ds.valid && this.getRemainingCount(ds.type) > 0 && this._hasMovesLeft()) {
          this._pushUndo();
          const newPiece = {
            id: `u_${this.nextPlacedUid++}`,
            type: ds.type,
            x: Math.round(ds.x),
            y: Math.round(ds.y),
            angle: Math.round(ds.angle),
            steerAngle: ds.type === 'magnet' ? Math.round(ds.angle) : undefined,
            isPlayer: true,
            colorIndex: this.placedPieces.length % 3
          };
          this.placedPieces.push(newPiece);
          this.movesUsed++;
          this.selectedPieceId = newPiece.id;
          this.audio.playPlaceWood();
          this.gameRenderer.spawnSparks(newPiece.x, newPiece.y, '#ffe494', 8);
          this._renderTray();
          this._updateGameHUD();
          this._updatePieceControls();
        }
      } else if (ds.mode === 'move') {
        if (ds.moved) {
          const p = this.placedPieces.find((item) => item.id === ds.pieceId);
          if (!ds.valid || !this._hasMovesLeft()) {
            if (p) { p.x = ds.origX; p.y = ds.origY; }
            if (!this._hasMovesLeft()) this.showToast(this.i18n.t('no_moves_toast'));
          } else if (p && dist2D(p.x, p.y, ds.origX, ds.origY) > 6) {
            const snapBefore = this.placedPieces.map((it) =>
              it.id === p.id ? { ...it, x: ds.origX, y: ds.origY } : { ...it }
            );
            this.undoStack.push(JSON.stringify({ pieces: snapBefore, movesUsed: this.movesUsed }));
            this.movesUsed++;
            this.audio.playPlaceWood();
            this._updateGameHUD();
          }
        }
      }
    };

    canvas.addEventListener('pointerup', finishDrag);
    canvas.addEventListener('pointercancel', finishDrag);

    // Molette souris sur PC pour tourner la pièce sélectionnée
    canvas.addEventListener('wheel', (e) => {
      if (this.activeScreen !== 'game' || this.sim || !this.selectedPieceId) return;
      e.preventDefault();
      this.rotateSelected(e.deltaY > 0 ? 15 : -15);
    }, { passive: false });
  }

  _findPlacedPieceAt(x, y) {
    let best = null;
    let bestD = 32;
    for (const p of this.placedPieces) {
      const d = dist2D(x, y, p.x, p.y);
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    }
    return best;
  }

  _snapToGuideIfClose(x, y, type) {
    const slots = this.currentLevel.guidedSlots || [];
    for (const s of slots) {
      if (s.type === type && dist2D(x, y, s.x, s.y) < 34) {
        return { x: s.x, y: s.y, angle: s.angle, snapped: true };
      }
    }
    return { x, y, angle: 0, snapped: false };
  }

  _suggestSmartAngle(x, y) {
    // 06/12 (Claude Opus 5.5) : la pièce posée regarde dans le SENS DE LA CHAÎNE, vers l'élément proche qui
    // rapproche le plus de l'objectif (avant : vers l'élément le plus proche, souvent celui de DERRIÈRE →
    // en moyenne 9,5 clics de rotation par pièce ; maintenant 1,5).
    const lvl = this.currentLevel;
    const goal = lvl.goal;
    const dHere = dist2D(x, y, goal.x, goal.y);
    let best = null;
    let bestScore = -Infinity;
    const objs = [...lvl.fixed.filter((o) => o.type !== 'ramp' && o.type !== 'start'), ...this.placedPieces, goal];
    for (const o of objs) {
      const d = dist2D(x, y, o.x, o.y);
      if (d < 20 || d > 140) continue;
      const score = (dHere - dist2D(o.x, o.y, goal.x, goal.y)) - d * 0.3;
      if (score > bestScore) {
        bestScore = score;
        best = o;
      }
    }
    if (best) return Math.round((Math.atan2(best.y - y, best.x - x) * 180) / Math.PI / 15) * 15;
    // Rien d'utile autour : ancien comportement (vers l'élément le plus proche)
    let bestAng = -90;
    let bestDist = Infinity;
    for (const o of [...lvl.fixed, ...this.placedPieces, goal]) {
      const d = dist2D(x, y, o.x, o.y);
      if (d > 26 && d < bestDist) {
        bestDist = d;
        bestAng = Math.round((Math.atan2(o.y - y, o.x - x) * 180) / Math.PI / 15) * 15;
      }
    }
    return bestAng;
  }

  _isValidPlacement(x, y, excludeId, type = null) {
    // 06/12 : marges ajustées pour que la solution prévue soit TOUJOURS posable à la main
    // (avant : 9 niveaux refusaient une pièce de leur propre solution — rampe sous une porte, dominos à 25 px).
    const gatePad = type === 'ramp' ? 4 : 18;
    const minGap = 24;
    if (x < PLAY_MIN_X + 12 || x > PLAY_MAX_X - 12 || y < PLAY_MIN_Y + 12 || y > PLAY_MAX_Y - 12) return false;
    for (const w of this.currentLevel.walls || []) {
      if (pointInsideRect(x, y, w, 16)) return false;
    }
    for (const g of this.currentLevel.gates || []) {
      if (pointInsideRect(x, y, g, gatePad)) return false;
    }
    for (const f of this.currentLevel.fixed || []) {
      if (f.type === 'ramp') continue;
      if (dist2D(x, y, f.x, f.y) < minGap) return false;
    }
    for (const p of this.placedPieces) {
      if (p.id === excludeId) continue;
      if (dist2D(x, y, p.x, p.y) < minGap) return false;
    }
    if (dist2D(x, y, this.currentLevel.goal.x, this.currentLevel.goal.y) < 38) return false;
    return true;
  }

  _hasMovesLeft() {
    const maxM = this.currentLevel.maxMoves || 16;
    return this.movesUsed < maxM;
  }

  _pushUndo() {
    this.undoStack.push(JSON.stringify({ pieces: this.placedPieces, movesUsed: this.movesUsed }));
    if (this.undoStack.length > 30) this.undoStack.shift();
  }

  undoLast() {
    if (this.sim) return;
    if (!this.undoStack.length) {
      if (this.placedPieces.length > 0) {
        this.placedPieces.pop();
        this.movesUsed = Math.max(0, this.movesUsed - 1);
        this.selectedPieceId = null;
        this.audio.playUiClick();
        this._renderTray();
        this._updateGameHUD();
        this._updatePieceControls();
      }
      return;
    }
    this.audio.playUiClick();
    const snap = JSON.parse(this.undoStack.pop());
    if (Array.isArray(snap)) {
      this.placedPieces = snap;
      this.movesUsed = Math.max(0, this.movesUsed - 1);
    } else {
      this.placedPieces = snap.pieces || [];
      this.movesUsed = snap.movesUsed ?? Math.max(0, this.movesUsed - 1);
    }
    this.selectedPieceId = null;
    this._renderTray();
    this._updateGameHUD();
    this._updatePieceControls();
  }

  rotateSelected(deltaDeg) {
    if (this.sim || !this.selectedPieceId) return;
    // 06/12 : tourner une pièce ne coûte PLUS de geste (un geste = poser ou déplacer une pièce).
    // Avant, chaque cran de 15° coûtait 1 geste : 93 niveaux sur 100 étaient impossibles à finir à la main
    // (ex. niveau 6 : 48 gestes nécessaires pour 16 autorisés).
    const p = this.placedPieces.find((item) => item.id === this.selectedPieceId);
    if (!p) return;
    this._pushUndo();
    p.angle = ((p.angle + deltaDeg + 180) % 360 + 360) % 360 - 180;
    if (p.type === 'magnet') p.steerAngle = p.angle;
    this.audio.playRotateTick();
    this._updateGameHUD();
  }

  removeSelectedPiece() {
    if (this.sim || !this.selectedPieceId) return;
    const idx = this.placedPieces.findIndex((item) => item.id === this.selectedPieceId);
    if (idx < 0) return;
    this._pushUndo();
    this.placedPieces.splice(idx, 1);
    this.selectedPieceId = null;
    this.audio.playUiClick();
    this._renderTray();
    this._updateGameHUD();
    this._updatePieceControls();
  }

  resetLevel() {
    this.audio.playUiClick();
    this.sim = null;
    this.placedPieces = [];
    this.undoStack = [];
    this.movesUsed = 0;
    this.selectedPieceId = null;
    this.dragState = null;
    this.activeTrayType = this._firstAvailableTrayType();
    this._setRunningUI(false);
    this._renderTray();
    this._updateGameHUD();
    this._updatePieceControls();
  }

  stopSimulationKeepPieces() {
    this.sim = null;
    this._setRunningUI(false);
    this._updateGameHUD();
    this._updatePieceControls();
  }

  getRemainingCount(type) {
    const total = this.currentLevel.inventory[type] || 0;
    const used = this.placedPieces.filter((p) => p.type === type).length;
    return Math.max(0, total - used);
  }

  _firstAvailableTrayType() {
    for (const type of Object.keys(this.currentLevel.inventory)) {
      if (this.getRemainingCount(type) > 0) return type;
    }
    return null;
  }

  /** Place 1 pièce exacte de la solution (indice facultatif) */
  applyOneHintPiece() {
    if (this.sim) this.stopSimulationKeepPieces();
    for (const sol of this.currentLevel.solution) {
      const already = this.placedPieces.some(
        (p) => p.type === sol.type && dist2D(p.x, p.y, sol.x, sol.y) < 16
      );
      if (!already) {
        if (this.getRemainingCount(sol.type) <= 0) {
          // Retire une pièce mal placée du même type pour la repositionner proprement
          const badIdx = this.placedPieces.findIndex(
            (p) => p.type === sol.type && !this.currentLevel.solution.some((s) => dist2D(p.x, p.y, s.x, s.y) < 16)
          );
          if (badIdx >= 0) this.placedPieces.splice(badIdx, 1);
        }
        this._pushUndo();
        const piece = {
          id: `h_${this.nextPlacedUid++}`,
          type: sol.type,
          x: sol.x,
          y: sol.y,
          angle: sol.angle,
          steerAngle: sol.steerAngle,
          isPlayer: true,
          colorIndex: this.placedPieces.length % 3
        };
        this.placedPieces.push(piece);
        this.selectedPieceId = piece.id;
        this.audio.playPlaceWood();
        this.gameRenderer.spawnSparks(piece.x, piece.y, '#ffe47a', 14);
        this._renderTray();
        this._updateGameHUD();
        this._updatePieceControls();
        this.showToast(this.i18n.t('hint_applied'));
        return true;
      }
    }
    this.showToast(this.i18n.t('hint_done'));
    return false;
  }

  /** Lancement de la réaction en chaîne 100 % causale ! */
  triggerChain() {
    if (this.sim) return;
    // Dès le niveau 5 : il faut au moins 1 vie (ou l'illimité) pour lancer la chaîne
    if (!this.lives.canPlay(this.currentLevel.id)) {
      this.audio.playFailSoft();
      this.openLivesModal(this.currentLevel.id, true);
      return;
    }
    this.audio.unlock();
    this.audio.playUiClick();
    this.selectedPieceId = null;
    this._updatePieceControls();
    this.attempts++;

    this.sim = new DominoSimulation(this.currentLevel, this.placedPieces, {
      onEvent: (ev) => this._handleSimEvent(ev)
    });
    this._setRunningUI(true);
    this._updateChainPearls();
    this.sim.start();
  }

  _handleSimEvent(ev) {
    if (ev.type === 'domino_hit') {
      this.audio.playDominoClack(ev.order);
      this.gameRenderer.spawnSparks(ev.x, ev.y - 12, '#ffe79c', 5);
    } else if (ev.type === 'ball_launch') {
      this.audio.playBallRoll();
      this.gameRenderer.spawnSparks(ev.x, ev.y, '#ffffff', 8);
    } else if (ev.type === 'spring_boing') {
      this.audio.playSpringBoing();
      this.gameRenderer.spawnSparks(ev.x, ev.y - 10, '#ffcb6b', 12);
    } else if (ev.type === 'lever_flip' || ev.type === 'seesaw_tip') {
      this.audio.playLeverClick();
      this.gameRenderer.spawnSparks(ev.x, ev.y, '#ffd873', 9);
    } else if (ev.type === 'magnet_hum') {
      this.audio.playMagnetHum();
    } else if (ev.type === 'switch_on') {
      this.audio.playSwitchOn();
      this.gameRenderer.spawnSparks(ev.x, ev.y - 8, '#fff29c', 16);
      this._updateSwitchesHUD();
    } else if (ev.type === 'gear_spin') {
      this.audio.playGearSpin();
    } else if (ev.type === 'goal_reached') {
      this.audio.playGoal(ev.goalType);
      this.gameRenderer.spawnSparks(ev.x, ev.y - 10, '#ffe275', 28);
    } else if (ev.type === 'finish') {
      if (ev.won) {
        this._onVictory();
      } else {
        this._onFailure(ev.failReason);
      }
    }
    this._updateChainPearls();
  }

  _onVictory() {
    const cr = this.sim.computeCrowns(this.attempts, this.movesUsed);
    const rec = this.save.recordVictory(this.currentLevel.id, cr.crowns, this.currentLevel.rewardCoins);
    this.audio.playVictoryFanfare(cr.crowns);
    this._updateCoinsUI();

    document.getElementById('vic-ribbon').textContent = this.i18n.t('level_won', { n: this.currentLevel.id });
    document.getElementById('vic-banner-title').textContent = this.i18n.t(
      cr.crowns === 3 ? 'perfect_reaction' : 'good_reaction'
    );
    document.getElementById('vic-crown-1').src = cr.c1 ? './assets/ui/crown_on.webp' : './assets/ui/crown_off.webp';
    document.getElementById('vic-crown-2').src = cr.c2 ? './assets/ui/crown_on.webp' : './assets/ui/crown_off.webp';
    document.getElementById('vic-crown-3').src = cr.c3 ? './assets/ui/crown_on.webp' : './assets/ui/crown_off.webp';

    const ul = document.getElementById('vic-criteria');
    ul.innerHTML = `
      <li class="${cr.c1 ? 'ok' : 'ko'}">${cr.c1 ? '✓' : '○'} ${this.i18n.t('crown_c1')}</li>
      <li class="${cr.c2 ? 'ok' : 'ko'}">${cr.c2 ? '✓' : '○'} ${this.i18n.t('crown_c2')} (${this.placedPieces.length}/${this.currentLevel.parPieces})</li>
      <li class="${cr.c3 ? 'ok' : 'ko'}">${cr.c3 ? '✓' : '○'} ${this.i18n.t('crown_c3', { m: cr.parMoves })} (${this.movesUsed})</li>
    `;

    document.getElementById('vic-coins').textContent = this.i18n.t('coins_earned', { n: rec.earned });
    const wsDone = this.save.getWorkshopCompletedCount(this.currentWorkshop.id);
    document.getElementById('vic-ws-label').textContent = this.i18n.t('workshop_progress', {
      w: this.currentWorkshop.id,
      done: wsDone
    });
    document.getElementById('vic-ws-fill').style.width = `${(wsDone / 20) * 100}%`;

    this.openModal('modal-victory');
    storeReview.recordVictory().catch(() => {});
    this._etoiles = [3, 20, 50].includes(storeReview.getState().wins); // étoiles ce tour-ci : pas de pub, elle attend la partie suivante
  }

  _onFailure(reasonKey) {
    this.audio.playFailSoft();
    const outOfMoves = !this._hasMovesLeft();
    document.getElementById('fail-reason-text').textContent = this.i18n.t(
      outOfMoves ? 'fail_out_of_moves' : (reasonKey || 'fail_gap')
    );
    const fixBtn = document.getElementById('btn-fail-fix');
    if (fixBtn) fixBtn.classList.toggle('hidden', outOfMoves);

    // Vraie défaite (chaîne lancée qui échoue) dès le niveau 5 : -1 vie, 0 pièce.
    // Déclencher sans avoir posé la moindre pièce n'est pas un vrai essai : pas de vie retirée.
    const note = document.getElementById('fail-life-lost');
    note.classList.add('hidden');
    if (LivesManager.activeForLevel(this.currentLevel.id) && reasonKey !== 'fail_no_pieces') {
      const r = this.lives.loseLife();
      const info = this.lives.sync();
      if (r.lost) {
        note.textContent = this.i18n.t('life_lost_note', { n: info.lives, max: info.maxLives });
        note.classList.remove('hidden');
      }
      this._updateLivesUI();
    }
    this.openModal('modal-fail');
  }

  /** Lance un niveau ; dès le niveau 5, sans vie on ouvre la fenêtre « Plus de vies ! » à la place. */
  startLevel(levelId) {
    const id = getLevelById(levelId).id;
    if (!this.lives.canPlay(id)) {
      this.openLivesModal(id, false);
      return false;
    }
    this._startLevelNow(id);
    return true;
  }

  _startLevelNow(levelId) {
    this.closeModal('modal-lives');
    this.currentLevel = getLevelById(levelId);
    this.currentWorkshop = getWorkshopForLevel(this.currentLevel.id);
    this.currentRoom = getRoomForLevel(this.currentLevel.id);
    this.save.data.currentLevel = this.currentLevel.id;
    this.save.save();

    this.placedPieces = [];
    this.undoStack = [];
    this.selectedPieceId = null;
    this.attempts = 0;
    this.movesUsed = 0;
    this.sim = null;
    this.dragState = null;
    this.activeTrayType = this._firstAvailableTrayType();

    // Décor Pixar 4K unique qui change à CHAQUE niveau (10 lieux différents !)
    document.getElementById('bg-layer').style.backgroundImage = `url('./${this.currentRoom.bg}')`;

    // Changement de piste aléatoire sans répétition entre 2 niveaux
    if (this.audio.tracks.length > 0) {
      this.audio.playNextRandomTrack(true);
    }

    this.showScreen('game');
    this._setRunningUI(false);
    this._renderTray();
    this._updateGameHUD();
    this._updatePieceControls();
    this._handleResize();

    // Tutoriel contextuel à la 1re apparition d'un nouveau mécanisme
    const tutKey = this.currentLevel.tutorialKey;
    if (tutKey && !this.save.data.seenTutorials[tutKey] && !window.__DOMINO_SKIP_TUTORIALS__) {
      document.getElementById('tut-body-text').textContent = this.i18n.t(tutKey);
      this.openModal('modal-tutorial');
    }
  }

  showScreen(name) {
    this.activeScreen = name;
    document.getElementById('screen-home').classList.toggle('active', name === 'home');
    document.getElementById('screen-game').classList.toggle('active', name === 'game');
    if (name === 'home') {
      document.getElementById('bg-layer').style.backgroundImage = "url('./assets/bg/atelier_1.webp')";
      this._updateHomeUI();
    }
    this._updateLivesUI();
    this._handleResize();
  }

  openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }

  closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  _updateHomeUI() {
    document.getElementById('home-level-badge').textContent = this.i18n.t('level_badge', {
      n: this.save.data.currentLevel || 1
    });
    this._updateCoinsUI();
  }

  _updateCoinsUI() {
    const c = this.save.data.coins;
    document.getElementById('home-coins-val').textContent = String(c);
    const ac = document.getElementById('atelier-coins-val');
    if (ac) ac.textContent = String(c);
  }

  _updateGameHUD() {
    const lvl = this.currentLevel;
    const roomName = this.i18n.t(this.currentRoom.key);
    // Plaque sur 2 lignes (numéro + lieu) : plus jamais coupée « … » sur téléphone debout
    const base = this.i18n.t('level_badge', { n: lvl.id }).replace(/\s*\/\s*100/, '');
    const badge = document.getElementById('hud-level-badge');
    badge.textContent = '';
    const num = document.createElement('span');
    num.className = 'lvl-num';
    num.textContent = base;
    const room = document.createElement('span');
    room.className = 'lvl-room';
    room.textContent = roomName.toLocaleUpperCase(this.i18n.code);
    badge.append(num, room);
    document.getElementById('hud-mission-text').textContent = this.i18n.t(lvl.missionKey);
    document.getElementById('hud-mission-icon').src = GOAL_ICON_MAP[lvl.goalType] || GOAL_ICON_MAP.chest;

    const maxMoves = lvl.maxMoves || 16;
    const movesLeft = Math.max(0, maxMoves - this.movesUsed);
    const movesBadge = document.getElementById('hud-moves-badge');
    document.getElementById('hud-moves-label').textContent = this.i18n.t('moves_label');
    document.getElementById('hud-moves-count').textContent = `${movesLeft}/${maxMoves}`;
    movesBadge.classList.toggle('low', movesLeft <= 2);

    const totalInv = Object.values(lvl.inventory).reduce((a, b) => a + b, 0);
    document.getElementById('hud-pieces-label').textContent = this.i18n.t('pieces_short');
    document.getElementById('hud-pieces-count').textContent = `${this.placedPieces.length}/${totalInv}`;

    const isSwitches = lvl.goal.type === 'switches';
    document.getElementById('hud-switches-bar').classList.toggle('hidden', !isSwitches);
    if (isSwitches) this._updateSwitchesHUD();
  }

  _updateSwitchesHUD() {
    const items = this.sim ? this.sim.items : this.currentLevel.fixed;
    const swL = items.find((i) => i.type === 'switch' && i.side === 'left');
    const swR = items.find((i) => i.type === 'switch' && i.side === 'right');
    const lOn = !!(swL && swL.triggered);
    const rOn = !!(swR && swR.triggered);
    document.getElementById('sw-left-val').textContent = lOn ? '1/1' : '0/1';
    document.getElementById('sw-right-val').textContent = rOn ? '1/1' : '0/1';
    document.getElementById('sw-badge-left').classList.toggle('lit', lOn);
    document.getElementById('sw-badge-right').classList.toggle('lit', rOn);
  }

  _setRunningUI(running) {
    document.getElementById('tray-bar').classList.toggle('hidden', running);
    document.getElementById('run-progress-bar').classList.toggle('hidden', !running);
    document.getElementById('hud-chain-bar').classList.toggle('hidden', !running);
    document.getElementById('btn-trigger').disabled = running;
    document.getElementById('btn-undo').disabled = running;
    if (running) {
      const lbl = this.attempts === 1
        ? this.i18n.t('attempts_one')
        : this.i18n.t('attempts_label', { n: this.attempts });
      document.getElementById('hud-attempts-pill').textContent = lbl;
    }
  }

  _updateChainPearls() {
    if (!this.sim) return;
    const cur = this.sim.chainCount;
    const tot = Math.max(1, this.sim.chainTotal);
    document.getElementById('hud-chain-num').textContent = `${cur}/${tot}`;
    const wrap = document.getElementById('hud-chain-pearls');
    const pearlCount = Math.min(9, tot);
    const litCount = Math.round((cur / tot) * pearlCount);
    if (wrap.childElementCount !== pearlCount) {
      wrap.innerHTML = Array.from({ length: pearlCount }, () => '<span class="chain-pearl"></span>').join('');
    }
    Array.from(wrap.children).forEach((el, idx) => {
      el.classList.toggle('lit', idx < litCount);
    });
    document.getElementById('run-progress-fill').style.width = `${Math.min(100, Math.round((cur / tot) * 100))}%`;
  }

  _renderTray() {
    const wrap = document.getElementById('tray-items');
    wrap.innerHTML = '';
    const entries = Object.entries(this.currentLevel.inventory);
    if (!this.activeTrayType || this.getRemainingCount(this.activeTrayType) === 0) {
      this.activeTrayType = this._firstAvailableTrayType();
    }
    for (const [type] of entries) {
      const rem = this.getRemainingCount(type);
      const btn = document.createElement('button');
      btn.className = `tray-piece-btn${this.activeTrayType === type && rem > 0 ? ' selected' : ''}${rem === 0 ? ' empty' : ''}`;
      btn.dataset.pieceType = type;
      btn.innerHTML = `
        <span class="tray-swatch sw-${type}"></span>
        <span>${this.i18n.t('piece_' + type)}</span>
        <span class="tray-count">×${rem}</span>
      `;
      btn.addEventListener('click', () => {
        if (rem <= 0 || this.sim) return;
        this.audio.playUiClick();
        this.activeTrayType = type;
        this._renderTray();
      });
      wrap.appendChild(btn);
    }
  }

  _updatePieceControls() {
    const bar = document.getElementById('piece-controls');
    bar.classList.toggle('hidden', !this.selectedPieceId || !!this.sim);
  }

  // ==================== CARTE DES 100 NIVEAUX ====================
  openLevelsModal() {
    document.getElementById('map-total-crowns').textContent = `${this.save.getTotalCrowns()} / 300`;
    this._renderWorkshopTabs();
    this._renderLevelsGrid();
    this.openModal('modal-levels');
  }

  _renderWorkshopTabs() {
    const wrap = document.getElementById('workshop-tabs');
    wrap.innerHTML = '';
    for (const ws of WORKSHOPS) {
      const btn = document.createElement('button');
      btn.className = `ws-tab${this.mapWorkshopTab === ws.id ? ' active' : ''}`;
      btn.textContent = `A${ws.id} (${ws.start}-${ws.end})`;
      btn.addEventListener('click', () => {
        this.audio.playUiClick();
        this.mapWorkshopTab = ws.id;
        this._renderWorkshopTabs();
        this._renderLevelsGrid();
      });
      wrap.appendChild(btn);
    }
  }

  _renderLevelsGrid() {
    const ws = WORKSHOPS[this.mapWorkshopTab - 1];
    const done = this.save.getWorkshopCompletedCount(ws.id);
    document.getElementById('workshop-subtitle').textContent = `${this.i18n.t(ws.key)} — ${done}/20`;
    const grid = document.getElementById('levels-grid');
    grid.innerHTML = '';

    for (let id = ws.start; id <= ws.end; id++) {
      const unlocked = id <= this.save.data.unlockedLevel;
      const crowns = this.save.getBestCrowns(id);
      const tile = document.createElement('button');
      tile.className = `lvl-tile${unlocked ? '' : ' locked'}${id === this.save.data.currentLevel ? ' current' : ''}`;
      tile.dataset.levelId = String(id);
      tile.innerHTML = `
        <span>${unlocked ? id : '🔒'}</span>
        <div class="lvl-crowns">
          ${[1, 2, 3].map((c) => `<img src="./assets/ui/${crowns >= c ? 'crown_on' : 'crown_off'}.webp" alt="" />`).join('')}
        </div>
      `;
      if (unlocked) {
        tile.addEventListener('click', () => {
          this.audio.playUiClick();
          this.closeModal('modal-levels');
          this.startLevel(id);
        });
      }
      grid.appendChild(tile);
    }
  }

  // ==================== ATELIER (5 SKINS & 5 TROPHÉES) ====================
  openAtelierModal() {
    this._updateCoinsUI();
    const grid = document.getElementById('skins-grid');
    grid.innerHTML = '';

    for (const skin of DOMINO_SKINS) {
      const owned = this.save.data.unlockedSkins.includes(skin.id);
      const equipped = this.save.data.equippedSkin === skin.id;
      const card = document.createElement('div');
      card.className = `skin-card${equipped ? ' equipped' : ''}`;
      card.innerHTML = `
        <div class="skin-preview">
          ${[0, 1, 2].map(() => {
            const c = skin.colors[0];
            return `<span class="skin-dom" style="background:
              radial-gradient(circle at 50% 24%, ${c.pip} 2.2px, transparent 2.6px),
              radial-gradient(circle at 34% 72%, ${c.pip} 2px, transparent 2.4px),
              radial-gradient(circle at 66% 80%, ${c.pip} 2px, transparent 2.4px),
              linear-gradient(180deg, transparent 47%, ${c.divider} 47%, ${c.divider} 53%, transparent 53%),
              linear-gradient(180deg, ${c.top}, ${c.front});border-color:${c.shade}"></span>`;
          }).join('')}
        </div>
        <div class="skin-name">${this.i18n.t(skin.nameKey)}</div>
        <button class="btn-sculpt ${equipped ? 'btn-teal' : owned ? 'btn-teal' : 'btn-coral'} skin-btn" data-skin="${skin.id}">
          ${equipped ? this.i18n.t('equipped') : owned ? this.i18n.t('equip') : this.i18n.t('unlock_coins', { n: skin.price })}
        </button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        const res = this.save.buyOrEquipSkin(skin.id);
        if (res.ok) {
          this.audio.playGoal('chest');
          this.openAtelierModal();
        } else {
          this.audio.playFailSoft();
          this.showToast(this.i18n.t('not_enough_coins'));
        }
      });
      grid.appendChild(card);
    }

    // 5 Trophées d'ateliers
    const trophies = [
      './assets/sprites/chest_open.webp',
      './assets/sprites/bell_arch.webp',
      './assets/sprites/songbird.webp',
      './assets/sprites/lantern.webp',
      './assets/ui/crown_on.webp'
    ];
    const tRow = document.getElementById('trophies-row');
    tRow.innerHTML = '';
    WORKSHOPS.forEach((ws, idx) => {
      const unlocked = this.save.getWorkshopCompletedCount(ws.id) >= 20;
      const card = document.createElement('div');
      card.className = `trophy-card${unlocked ? '' : ' locked'}`;
      card.innerHTML = `
        <img src="${trophies[idx]}" alt="" />
        <span>A${ws.id}</span>
      `;
      tRow.appendChild(card);
    });

    this.openModal('modal-atelier');
  }

  openPlaylistModal() {
    this._refreshPlaylistModal(null);
    this.openModal('modal-playlist');
  }

  _refreshPlaylistModal(track) {
    const el = document.getElementById('playlist-status');
    const title = track?.title || this.audio.getCurrentTrackTitle();
    if (!this.audio.tracks.length) {
      el.textContent = this.i18n.t('playlist_empty');
      document.getElementById('btn-playlist-next').disabled = true;
    } else {
      el.textContent = `♪ ${title || this.audio.tracks[0].file} (${this.i18n.t('playlist_tracks', { n: this.audio.tracks.length })})`;
      document.getElementById('btn-playlist-next').disabled = false;
    }
  }

  _populateLanguageSelect() {
    const sel = document.getElementById('select-lang');
    sel.innerHTML = '';
    for (const lang of SUPPORTED_LANGUAGES) {
      const opt = document.createElement('option');
      opt.value = lang.code;
      opt.textContent = lang.name;
      sel.appendChild(opt);
    }
    sel.value = this.i18n.code;
  }

  _applySettingsToUI() {
    const s = this.save.data.settings;
    document.getElementById('slider-music').value = Math.round((s.musicVol ?? 0.72) * 100);
    document.getElementById('slider-sfx').value = Math.round((s.sfxVol ?? 0.85) * 100);
    document.getElementById('toggle-guides').checked = s.showGuides !== false;
    document.getElementById('toggle-comfort').checked = !!s.comfortMode;
    document.body.classList.toggle('comfort-mode', !!s.comfortMode);
  }

  _applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = this.i18n.t(el.dataset.i18n);
    });
    // Bulles d'aide au survol (PC) et libellés lus par les lecteurs d'écran
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const txt = this.i18n.t(el.dataset.i18nTitle);
      el.title = txt;
      el.setAttribute('aria-label', txt);
    });
    document.title = `${this.i18n.t('app_title')} — Conte Games Studio`;
    this._updateLivesUI && this.lives && this._updateLivesUI();
  }

  /** Boucle 60 FPS réelle avec pas physique fixe déterministe */
  _loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000));
    this.lastFrame = now;
    const skin = this.save.getEquippedSkin();

    if (this.activeScreen === 'home') {
      this.homeRenderer.renderHomeDiorama(dt, skin);
    } else if (this.activeScreen === 'game') {
      if (this.sim && !this.sim.finished) {
        this.simAccum += dt;
        while (this.simAccum >= FIXED_DT && !this.sim.finished) {
          this.sim.step(FIXED_DT);
          this.simAccum -= FIXED_DT;
        }
      } else {
        this.simAccum = 0;
      }
      this.gameRenderer.renderGame(dt, {
        level: this.currentLevel,
        workshop: this.currentWorkshop,
        sim: this.sim,
        placedPieces: this.placedPieces,
        selectedId: this.selectedPieceId,
        dragPreview: this.dragState && this.dragState.mode === 'new' ? this.dragState : null,
        showGuides: this.save.data.settings.showGuides !== false,
        skin,
        i18n: this.i18n
      });
    }
    requestAnimationFrame((t) => this._loop(t));
  }
}

const app = new DominoApp();
app.init();
