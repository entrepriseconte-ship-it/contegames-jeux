// Les Corsaires de l'Archipel — Chef d'Orchestre Principal AAA 2026
// CONTE GAMES STUDIO — Double adaptation Mobile 9:16 + PC 16:9, 31 langues, Audio MP3 Studio, mobile prod,
// Contrôles instantanés 0 latence QWERTY+AZERTY, 3 Munitions Tactiques, Vent Portant, Combo/Critiques,
// Dégâts Flottants 2D, Défi du Jour à modificateur, 3 Contrats Quotidiens & Utilité Saphirs.

import { createStoreReview } from './platform/storeReview.js';
const storeReview = createStoreReview('corsaires_archipel');
if (typeof window !== 'undefined') window.__CONTE_STORE_REVIEW__ = storeReview;

import {
  saveManager,
  MAX_LIVES,
  LIVES_START_MISSION,
  LIFE_BUY_ONE_COST,
  LIFE_PASS_2H_COST,
  REPLAY_WIN_GOLD,
  UPGRADE_DEFS,
  CREW_ROSTER,
  HULL_SKINS,
  SAIL_SKINS,
  FLAG_SKINS,
  DAILY_GIFTS,
  DAILY_CONTRACT_DEFS,
  SAPPHIRE_EXCHANGE,
  getTodayDailyModifier,
} from './core/saveManager.js';
const adManager = { async init() {}, canServeAnyAd: () => false, async maybeShowInterstitialAfterWin() {}, showRewardedAd() {} };
import { TRACK_CATALOG, AVAILABLE_MUSIC_FILES } from './audio/musicManifest.js';
import { soundEngine } from './audio/soundEngine.js';
import { i18n } from './i18n/translations.js';
import { getMissionById, getZoneById, getAllMissions } from './levels/missionsData.js';
import './levels/missions100.js';
import { NavalSimulation } from './engine/navalSimulation.js';
import { NavalBattleRenderer, HarborShipPreview3D, modelLibrary } from './engine/navalRenderer3d.js';
import { AmbientCanvasFX } from './ui/ambientEffects.js';
import { ArchipelagoMapUI } from './ui/archipelagoMap.js';
import { NauticalMinimap } from './ui/nauticalMinimap.js';
import { BoardingDuelController } from './ui/boardingDuel.js';
import { getUpgradeIconSvg, getCrewIconSvg, getSkinIconSvg } from './ui/sculptedIcons.js';

const $ = (id) => document.getElementById(id);
// « 3 / 5 » reste dans le bon ordre en arabe et en hébreu (sinon l'écriture de droite à gauche affiche « 5 / 3 »)
const frac = (a, b) => `\u2066${a} / ${b}\u2069`;
// Nom de l'ennemi dans la langue du joueur (les noms propres « HMS … » et les prénoms des capitaines restent tels quels)
const ENEMY_CLASS_KEY = { 'ship_schooner.glb': 'enm_schooner', 'ship_brig_enemy.glb': 'enm_brigantine', 'ship_brigantine.glb': 'enm_brigantine', 'ship_frigate.glb': 'enm_frigate', 'ship_galleon_boss.glb': 'enm_galleon', 'ship_convoy.glb': 'enm_merchant' };
function enemyDisplayName(t) {
  const fr = (t && t.nameFr) || '';
  if (i18n.lang === 'fr-FR') return fr.replace(/^Fortin\b/, i18n.t('fort_word'));
  if (t.isFortTarget || /^(Fort|Fortin)\b/.test(fr)) { const n = (fr.match(/\d+$/) || [''])[0]; return `${i18n.t('fort_word')}${n ? ' ' + n : ''}`; }
  if (/^Citadelle/.test(fr)) return i18n.t('enm_citadel');
  if (/^HMS /.test(fr)) return fr;
  const cap = fr.match(/^(Grand Amiral|Amiral|Capitaine) (\S+)/);
  if (cap) return `${i18n.t(cap[1] === 'Capitaine' ? 'enm_captain' : cap[1] === 'Amiral' ? 'enm_admiral' : 'enm_grand_admiral')} ${cap[2]}`;
  if (t.isFireship) return i18n.t('enm_fireship');
  if (t.isMerchant) return i18n.t('enm_merchant');
  return i18n.t(ENEMY_CLASS_KEY[t.model] || 'enm_brigantine') + (t.faction === 'english' ? ' · Royal Navy' : '');
}

function isGamePixMode() {
  if (typeof window === 'undefined') return false;
  if (typeof window.GamePix !== 'undefined') return true;
  if (window.location.search.includes('gamepix=1')) return true;
  if (/gamepix/i.test(window.location.hostname || '')) return true;
  return false;
}

function formatCountdownMs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

class CorsairesApp {
  constructor() {
    this.activeScreen = 'home'; // 'home' | 'port' | 'battle'
    this.isPaused = false;
    this.isDailyRun = false;
    this.activeDailyModifier = null;

    this.homeFx = new AmbientCanvasFX($('home-fx-canvas'), 'home');
    this.harborFx = new AmbientCanvasFX($('harbor-fx-canvas'), 'harbor');
    this.harborShip3D = new HarborShipPreview3D($('harbor-ship-canvas'));
    this.battleRenderer = new NavalBattleRenderer($('battle-canvas'));
    this.minimap = new NauticalMinimap($('battle-minimap-canvas'));
    this.boardingDuel = new BoardingDuelController({
      overlayEl: $('boarding-duel-overlay'),
      canvas: $('boarding-duel-canvas'),
      soundEngine,
      i18n,
      onComplete: (won) => {
        if (!this.sim) return;
        if (won) this.sim.completeBoardingVictory();
        else this.sim.abortBoardingDefeat();
      },
    });
    this._briefingTimeout = null;
    this.mapUI = new ArchipelagoMapUI(
      $('archipelago-map-container'),
      (mId) => this.selectMission(mId),
      (zId) => this.selectZoneOnPort(zId)
    );

    this.sim = null;
    this.lastTs = performance.now();
    this.elapsed = 0;
    this._endModalShown = false;
    this._victoryWallStart = 0;
    if (this._victoryTimeout) {
      clearTimeout(this._victoryTimeout);
      this._victoryTimeout = null;
    }

    // État des contrôles joueur
    this.keys = new Set();
    this.helmSteer = 0;
    this.helmThrottle = 0.72;
    this.helmDragId = null;
    this.reverseHeld = false;
    this.sailsToggled = false;
    this._lastFirePointerTs = { port: 0, bow: 0, starboard: 0 };
    this.modalOpen = false;
    this.livesModalState = null;
    // Vie mise en jeu au départ d'une mission niv. 5+ (rendue si victoire, perdue si défaite ou abandon)
    this._lifeStake = false;
    this.audioUnlocked = false;
    this._hudTick = 0;
    this._hudCache = {};
  }

  async init() {
    i18n.setLanguage(saveManager.data.language);
    this.applyGamePixCompliance();
    this.applyTranslations();
    this.refreshResourceLabels();
    this.refreshLivesUI();
    this.refreshShipCard();
    this.mapUI.syncToMission(saveManager.data.selectedMission);
    this.mapUI.render();

    window.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('blur', () => {
      this.keys.clear();
    });

    this.bindUIEvents();
    this.bindKeyboardAndMouse();
    this.bindTouchHelm();

    this._livesInterval = setInterval(() => this.refreshLivesUI(), 1000);

    modelLibrary.preloadAll().then(() => {
      this.harborShip3D.init(saveManager.data);
    });


    const params = new URLSearchParams(window.location.search);
    const reqScreen = params.get('screen');
    const reqMission = Number(params.get('mission')) || saveManager.data.selectedMission || 1;
    if (reqScreen === 'port') {
      this.goPort();
    } else if (reqScreen === 'battle') {
      await this.startMission(reqMission);
    }

    window.__CORSAIRES_DEBUG__ = {
      getScreen: () => this.activeScreen,
      getSim: () => this.sim,
      getRenderer: () => this.battleRenderer,
      getSave: () => saveManager.data,
      getSaveManager: () => saveManager,
      getLives: (now) => saveManager.syncLives(now),
      openLivesModal: (opts) => this.openLivesModal(opts),
      isGamePixMode: () => isGamePixMode(),
      getI18n: () => i18n,
      goHome: () => this.goHome(),
      goPort: () => this.goPort(),
      startMission: (id, isDaily) => this.startMission(id, isDaily),
      firePort: () => this.sim?.firePlayerBroadside('port'),
      fireBow: () => this.sim?.firePlayerBroadside('bow'),
      fireStbd: () => this.sim?.firePlayerBroadside('starboard'),
      setAmmo: (k) => this.sim?.setAmmoType(k),
      applyTr: () => this.applyTranslations(),
      app: () => this,
    };

    this.lastTs = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  applyGamePixCompliance() {
    const link = $('link-other-apps');
    if (link) {
      link.classList.toggle('hidden', isGamePixMode());
    }
  }

  unlockAudioOnce() {
    if (this.audioUnlocked) return;
    this.audioUnlocked = true;
    const zId = this.sim?.zone?.id || 1;
    soundEngine.unlockAndStart(zId, this.activeScreen !== 'battle');
  }

  onResize() {
    this.homeFx.resize();
    this.harborFx.resize();
    this.harborShip3D.resize();
    this.battleRenderer.resize();
    this.refreshLivesUI();
    if (this.activeScreen === 'port') this.mapUI.render();
  }

  applyTranslations() {
    setTimeout(fitAllLabels, 0);
    $('txt-game-title').textContent = i18n.t('game_title');
    $('txt-game-subtitle').textContent = i18n.t('game_subtitle');
    $('txt-btn-play').textContent = i18n.t('play');
    const selM = getMissionById(saveManager.data.selectedMission);
    $('txt-btn-play-sub').textContent =
      i18n.lang === 'fr-FR' ? `${i18n.t('mission_short')} ${selM.id} — ${selM.nameFr}` : `${i18n.t('mission_short')} ${selM.id}`;

    $('txt-btn-port').textContent = i18n.t('port_map');
    $('txt-btn-shipyard').textContent = i18n.t('shipyard');
    $('txt-btn-daily').textContent = i18n.t('daily_challenge');
    $('txt-btn-skins').textContent = i18n.t('skins_btn');
    const otherAppsEl = $('txt-other-apps');
    if (otherAppsEl) otherAppsEl.textContent = i18n.t('other_apps');
    this.applyGamePixCompliance();

    $('txt-port-home').textContent = i18n.t('home_btn');
    $('txt-map-banner').textContent = i18n.t('map_banner');
    $('txt-ship-name').textContent = i18n.t('ship_name');
    $('txt-stat-fire').textContent = i18n.t('stat_firepower');
    $('txt-stat-armor').textContent = i18n.t('stat_armor');
    $('txt-stat-speed').textContent = i18n.t('stat_speed');
    $('txt-btn-upgrade').textContent = i18n.t('upgrade_btn');
    $('txt-btn-crew').textContent = i18n.t('crew_btn');
    $('txt-set-sail').textContent = i18n.t('set_sail');

    $('txt-hud-ourship').textContent = i18n.t('our_ship');
    $('txt-btn-port-fire').textContent = i18n.t('port_fire');
    $('txt-btn-bow-fire').textContent = i18n.t('bow_fire');
    $('txt-btn-stbd-fire').textContent = i18n.t('stbd_fire');
    $('txt-btn-sails').textContent = i18n.t('sails_btn');
    $('txt-pc-controls').textContent = i18n.t('controls_pc');
    const pcLbl = document.querySelector('.pc-help-lbl');
    if (pcLbl) pcLbl.textContent = i18n.t('controls_label');
    $('txt-ammo-iron').textContent = i18n.t('ammo_iron');
    $('txt-ammo-fire').textContent = i18n.t('ammo_fire');
    $('txt-ammo-chain').textContent = i18n.t('ammo_chain');
    $('hud-wind-txt').textContent = i18n.t('wind_label');
    const revEl = $('txt-reverse-ship');
    if (revEl) revEl.textContent = i18n.t('reverse_btn');

    this.refreshShipCard();
    this.mapUI.render();
    this.refreshLivesUI();
    // Si changement de langue en pleine mission : NE JAMAIS redémarrer la mission, juste rafraîchir le HUD en direct !
    if (this.activeScreen === 'battle' && this.sim) {
      this._hudCache = {};
      if (this.sim.mission) {
        $('hud-mission-title').textContent = i18n.t(this.sim.mission.titleKey || 'm_type_duel');
        const brEl = $('mission-briefing-banner');
        if (brEl && !brEl.classList.contains('hidden')) {
          const head = $('mission-briefing-head');
          const txt = $('mission-briefing-txt');
          if (head) head.textContent = `${i18n.t('mission_short').toUpperCase()} ${this.sim.mission.id} — ${i18n.t(this.sim.mission.titleKey || 'm_type_duel')}`;
          if (txt) txt.textContent = i18n.t(this.getMissionBriefingKey(this.sim.mission.type));
        }
      }
      this._syncBattleHUD();
    }
  }

  refreshResourceLabels() {
    const g = String(saveManager.data.gold);
    const s = String(saveManager.data.sapphires);
    $('home-gold-val').textContent = g;
    $('home-sapph-val').textContent = s;
    $('port-gold-val').textContent = g;
    $('port-sapph-val').textContent = s;
    $('port-stars-val').textContent = String(saveManager.getTotalStars());

    $('home-gift-badge').classList.toggle('hidden', !saveManager.canClaimDailyGift());
    const canUpg = saveManager.canAffordAnyUpgrade();
    $('home-shipyard-badge')?.classList.toggle('hidden', !canUpg);
    $('port-upgrade-badge')?.classList.toggle('hidden', !canUpg);
    $('home-contracts-badge')?.classList.toggle('hidden', !saveManager.hasClaimableContract());
    this.refreshLivesUI();
  }

  refreshLivesUI() {
    const st = saveManager.syncLives();
    const isNarrow = typeof window !== 'undefined' && window.innerWidth <= 440;
    let label = `${st.lives}/${st.maxLives}`;
    if (st.unlimited) {
      if (isNarrow && st.unlimitedInMs >= 3600000) {
        const hrs = Math.floor(st.unlimitedInMs / 3600000);
        const mins = Math.floor((st.unlimitedInMs % 3600000) / 60000);
        label = `∞ ${hrs}h${String(mins).padStart(2, '0')}`;
      } else {
        label = `∞ ${formatCountdownMs(st.unlimitedInMs)}`;
      }
    } else if (st.lives < st.maxLives && st.nextLifeInMs > 0) {
      label = isNarrow
        ? `${st.lives}/${st.maxLives} ${formatCountdownMs(st.nextLifeInMs)}`
        : `${st.lives}/${st.maxLives} · ${formatCountdownMs(st.nextLifeInMs)}`;
    }
    const homeVal = $('home-lives-val');
    const portVal = $('port-lives-val');
    const hudVal = $('hud-lives-txt');
    if (homeVal) homeVal.textContent = label;
    if (portVal) {
      // Téléphone étroit (09/12) : le minuteur passe en petit sous les vies (la barre du port ne déborde plus sur la musique)
      const cut = label.indexOf(' ');
      if (isNarrow && cut > 0) {
        portVal.innerHTML = '';
        const a = document.createElement('span'); a.className = 'lv-main'; a.textContent = label.slice(0, cut);
        const b = document.createElement('span'); b.className = 'lv-sub'; b.textContent = label.slice(cut + 1).replace(/^·\s*/, '');
        portVal.append(a, b);
        portVal.classList.add('lv-stack');
      } else {
        portVal.classList.remove('lv-stack');
        portVal.textContent = label;
      }
    }
    if (hudVal) hudVal.textContent = st.unlimited ? `∞ ${formatCountdownMs(st.unlimitedInMs)}` : `${Math.min(st.maxLives, st.lives + (this._lifeStake ? 1 : 0))}/${st.maxLives}`;

    $('btn-home-lives')?.classList.toggle('unlimited', st.unlimited);
    $('btn-port-lives')?.classList.toggle('unlimited', st.unlimited);
    $('btn-home-lives')?.classList.toggle('empty', !st.unlimited && st.lives <= 0);
    $('btn-port-lives')?.classList.toggle('empty', !st.unlimited && st.lives <= 0);

    // Mise à jour en direct du minuteur si la modale Vies est ouverte
    if (this.modalOpen && this.livesModalState) {
      const cdEl = $('lives-modal-countdown');
      if (cdEl) {
        if (st.unlimited) {
          cdEl.textContent = `${i18n.t('lives_unlimited_active')} · ${formatCountdownMs(st.unlimitedInMs)}`;
        } else if (st.lives < st.maxLives) {
          cdEl.textContent = `${i18n.t('lives_next_in')} ${formatCountdownMs(st.nextLifeInMs)}`;
        } else {
          cdEl.textContent = i18n.t('lives_full');
        }
      }
      if (this.livesModalState.lastLives !== st.lives || this.livesModalState.lastUnlimited !== st.unlimited) {
        const opts = this.livesModalState.opts;
        this.openLivesModal(opts);
      }
    }
  }

  refreshShipCard() {
    const lvl = saveManager.getShipLevel();
    const st = saveManager.getShipStats();
    $('txt-ship-level').textContent = `${i18n.t('level_word')} ${lvl}`;
    $('bar-firepower').style.width = `${st.firepowerBar}%`;
    $('bar-armor').style.width = `${st.armorBar}%`;
    $('bar-speed').style.width = `${st.speedBar}%`;

    const sel = getMissionById(saveManager.data.selectedMission);
    $('harbor-selected-mission-pill').textContent =
      i18n.lang === 'fr-FR' ? `${i18n.t('mission_short')} ${sel.id} · ${sel.nameFr}` : `${i18n.t('mission_short')} ${sel.id}`;
  }

  selectMission(mId) {
    soundEngine.playSfx('click');
    saveManager.data.selectedMission = mId;
    saveManager.save();
    this.mapUI.syncToMission(mId);
    this.mapUI.render();
    this.refreshShipCard();
    this.applyTranslations();
  }

  selectZoneOnPort(zoneId) {
    soundEngine.playSfx('click');
    soundEngine.setContext(zoneId, true);
  }

  showScreen(name) {
    this.activeScreen = name;
    $('screen-home').classList.toggle('active', name === 'home');
    $('screen-port').classList.toggle('active', name === 'port');
    $('screen-battle').classList.toggle('active', name === 'battle');
    this.onResize();
  }

  goHome() {
    this._lifeStake = false;
    this.isPaused = false;
    this.closeModal();
    this.showScreen('home');
    this.refreshResourceLabels();
    soundEngine.setContext(1, true);
    soundEngine.setOceanIntensity(0.25, 0);
  }

  goPort() {
    this._lifeStake = false;
    this.isPaused = false;
    this.closeModal();
    this.showScreen('port');
    this.harborShip3D.refreshCustomization(saveManager.data);
    this.mapUI.syncToMission(saveManager.data.selectedMission);
    this.mapUI.render();
    this.refreshResourceLabels();
    this.refreshShipCard();
    const sel = getMissionById(saveManager.data.selectedMission);
    soundEngine.setContext(sel.zoneId, true);
    soundEngine.setOceanIntensity(0.2, 0);
  }

  async startMission(missionId, isDaily = false) {
    // Règle permanente 5 Vies dès le niveau 5 (niveaux 1 à 4 toujours libres)
    if (!saveManager.canPlayMission(missionId)) {
      this.openLivesModal({ blockedMissionId: missionId, isDaily });
      return false;
    }
    this.closeModal();
    // Règle des 5 vies : la vie est mise en jeu dès le départ (quitter ou recommencer ne la rend pas)
    this._lifeStake = saveManager.stakeLifeOnStart(missionId);
    this.isDailyRun = isDaily;
    this.activeDailyModifier = isDaily ? getTodayDailyModifier() : null;
    this.isPaused = false;
    this.sailsToggled = false;
    this._endModalShown = false;
    this._victoryWallStart = 0;
    this._hudCache = {};
    this._hudTick = 0;
    if (this._victoryTimeout) {
      clearTimeout(this._victoryTimeout);
      this._victoryTimeout = null;
    }
    const floatLayer = $('battle-float-layer');
    if (floatLayer) floatLayer.innerHTML = '';

    const mission = getMissionById(missionId);
    const zone = getZoneById(mission.zoneId);
    const stats = saveManager.getShipStats();

    $('hud-lives-badge')?.classList.toggle('hidden', mission.id < LIVES_START_MISSION);
    this.refreshLivesUI();

    this.sim = new NavalSimulation(mission, zone, stats, this.activeDailyModifier);
    this.sim.onStatusChange = (status) => {
      if (this._endModalShown) return;
      if (status === 'victory') {
        if (!this._victoryTimeout) {
          this._victoryTimeout = setTimeout(() => {
            this._victoryTimeout = null;
            if (this.sim?.status === 'victory' && !this._endModalShown) {
              this._endModalShown = true;
              this.onMissionVictory();
            }
          }, 420);
        }
      } else if (status === 'defeat') {
        this._endModalShown = true;
        this.onMissionDefeat();
      }
    };
    this.showScreen('battle');
    await this.battleRenderer.initScene(this.sim, saveManager.data);

    $('hud-mission-title').textContent = i18n.t(mission.titleKey || 'm_type_duel');
    const tipBanner = $('battle-tip-banner');
    if (isDaily && this.activeDailyModifier) {
      tipBanner.textContent = `${i18n.t(this.activeDailyModifier.nameKey)} — ${i18n.t(this.activeDailyModifier.descKey)}`;
      tipBanner.classList.remove('hidden');
    } else if (mission.tutorTips) {
      tipBanner.textContent = i18n.t('tutor_tip');
      tipBanner.classList.remove('hidden');
    } else {
      tipBanner.classList.add('hidden');
    }

    // Message clair d'ordre de mission dès le départ (refermable en 1 clic, revoyable en cliquant sur le Carnet de Mission)
    this.boardingDuel?.stop();
    $('btn-pirate-action')?.classList.add('hidden');
    $('hud-treasure-badge')?.classList.add('hidden');
    this.showMissionBriefing(mission, 4400);

    this._syncAmmoUI();
    // Lecture TOUJOURS aléatoire & nouvelle piste différente à chaque niveau (jamais 2 fois la même à la suite !)
    soundEngine.setContext(zone.id, Boolean(mission.isBoss), true);
    soundEngine.playSfx('bell');
  }

  getMissionBriefingKey(type) {
    const map = {
      duel: 'brief_duel',
      hunt: 'brief_hunt',
      boarding: 'brief_boarding',
      plunder_bury: 'brief_plunder_bury',
      map_treasure: 'brief_map_treasure',
      rescue: 'brief_rescue',
      fort_treasure: 'brief_fort_treasure',
      escort: 'brief_escort',
      ambush: 'brief_ambush',
      fort: 'brief_fort',
      gauntlet: 'brief_gauntlet',
      boss: 'brief_boss',
    };
    return map[type] || 'brief_duel';
  }

  showMissionBriefing(mission, durationMs = 4400) {
    const el = $('mission-briefing-banner');
    if (!el || !mission) return;
    if (this._briefingTimeout) {
      clearTimeout(this._briefingTimeout);
      this._briefingTimeout = null;
    }
    const head = $('mission-briefing-head');
    const txt = $('mission-briefing-txt');
    if (head) head.textContent = `${i18n.t('mission_short').toUpperCase()} ${mission.id} — ${i18n.t(mission.titleKey || 'm_type_duel')}`;
    if (txt) txt.textContent = i18n.t(this.getMissionBriefingKey(mission.type));
    el.classList.remove('hidden');
    if (durationMs > 0) {
      this._briefingTimeout = setTimeout(() => {
        el.classList.add('hidden');
        this._briefingTimeout = null;
      }, durationMs);
    }
  }

  triggerPirateContextAction() {
    if (!this.sim || this.sim.status !== 'playing' || this.isPaused || this.modalOpen || this.boardingDuel?.active) return false;
    if (this.sim.canBuryTreasure && !this.sim.burying) {
      const ok = this.sim.startBuryingTreasure();
      if (ok) {
        soundEngine.playSfx('bell');
        $('btn-pirate-action')?.classList.add('hidden');
      }
      return ok;
    }
    if (this.sim.boardableTarget && !this.sim.boarding) {
      const b = this.sim.startBoarding();
      if (b) {
        soundEngine.playSfx('bell');
        $('btn-pirate-action')?.classList.add('hidden');
        const crewLevel = (saveManager.data.crewHired || []).length;
        this.boardingDuel.start({
          enemyName: enemyDisplayName(this.sim.enemies.find((x) => x.id === b.enemyId) || { nameFr: b.enemyName }),
          isEnglish: b.isEnglish,
          enemyMaxHp: b.enemyMaxHp,
          crewLevel,
        });
        return true;
      }
    }
    return false;
  }

  _fireFromUI(side, fromPointerDown = false) {
    if (!this.sim || this.isPaused || this.modalOpen) return;
    const now = performance.now();
    if (!fromPointerDown && now - (this._lastFirePointerTs[side] || 0) < 320) return;
    if (fromPointerDown) this._lastFirePointerTs[side] = now;
    this.sim.firePlayerBroadside(side);
  }

  _selectAmmo(kind) {
    if (!this.sim) return;
    if (this.sim.setAmmoType(kind)) {
      soundEngine.playSfx('click');
      this._syncAmmoUI();
    }
  }

  _syncAmmoUI() {
    if (!this.sim) return;
    const active = this.sim.activeAmmo;
    for (const kind of ['iron', 'fire', 'chain']) {
      const btn = $(`btn-ammo-${kind}`);
      const cnt = $(`cnt-ammo-${kind}`);
      if (!btn || !cnt) continue;
      const stock = this.sim.ammoStock[kind];
      cnt.textContent = kind === 'iron' ? '∞' : String(stock);
      btn.classList.toggle('active', active === kind);
      btn.classList.toggle('empty', kind !== 'iron' && stock <= 0);
    }
  }

  bindUIEvents() {
    document.addEventListener('pointerdown', () => this.unlockAudioOnce(), { once: true });
    document.addEventListener('keydown', () => this.unlockAudioOnce(), { once: true });

    $('btn-home-play').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.startMission(saveManager.data.selectedMission || 1);
    });
    $('btn-home-port').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.goPort();
    });
    $('btn-home-shipyard').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openUpgradeModal();
    });
    $('btn-home-daily').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openDailyChallengeModal();
    });
    $('btn-home-contracts').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openContractsModal();
    });
    $('btn-home-skins').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openCrewAndSkinsModal('hulls');
    });
    $('btn-home-gift').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openGiftModal();
    });
    $('btn-home-music').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openPlaylistModal();
    });
    $('btn-home-settings').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openSettingsModal();
    });
    $('btn-home-lives')?.addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openLivesModal();
    });

    // Port
    $('btn-port-home').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.goHome();
    });
    $('btn-port-lives')?.addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openLivesModal();
    });
    $('btn-port-music').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openPlaylistModal();
    });
    $('btn-port-settings').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openSettingsModal();
    });
    $('btn-port-upgrade').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openUpgradeModal();
    });
    $('btn-port-crew').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openCrewAndSkinsModal('crew');
    });
    $('btn-set-sail').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.startMission(saveManager.data.selectedMission || 1);
    });
    $('btn-ship-info').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openModal(i18n.t('ship_name'), `<p style="text-align:center;line-height:1.45;margin:6px 0">${i18n.t('ship_info_txt')}</p>`, [
        { label: i18n.t('close'), cls: 'btn-gold-3s', onClick: () => this.closeModal() },
      ]);
    });

    // Combat : pointerdown 0 latence sur BÂBORD / PROUE / TRIBORD + click fallback propre (0 double-tir)
    $('btn-fire-port').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this._fireFromUI('port', true);
    });
    $('btn-fire-port').addEventListener('click', () => this._fireFromUI('port', false));

    $('btn-fire-bow').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this._fireFromUI('bow', true);
    });
    $('btn-fire-bow').addEventListener('click', () => this._fireFromUI('bow', false));

    $('btn-fire-stbd').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this._fireFromUI('starboard', true);
    });
    $('btn-fire-stbd').addEventListener('click', () => this._fireFromUI('starboard', false));

    // VOILES propre : 1 tap toggle clair sans conflit pointerdown/click, 0 latence !
    $('btn-sails-boost').addEventListener('click', () => {
      this.sailsToggled = !this.sailsToggled;
      if (this.sim && this.sailsToggled && this.sim.player.sailsEnergy <= 6) {
        this.sailsToggled = false;
      }
      if (this.sim) {
        this.sim.setControls(this._collectInputControls());
        $('btn-sails-boost').classList.toggle('active', this.sim.player.sailsActive);
      }
    });

    // Sélecteur 1-2-3 Munitions Tactiques
    for (const kind of ['iron', 'fire', 'chain']) {
      $(`btn-ammo-${kind}`).addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this._selectAmmo(kind);
      });
    }

    $('btn-battle-pause').addEventListener('click', () => {
      soundEngine.playSfx('click');
      this.openPauseModal();
    });
    const pcToggle = $('btn-pc-controls-toggle');
    const pcHint = $('pc-controls-hint');
    if (pcToggle && pcHint) {
      pcToggle.addEventListener('click', () => {
        soundEngine.playSfx('click');
        const opening = pcHint.classList.contains('collapsed');
        pcHint.classList.toggle('collapsed', !opening);
        pcToggle.classList.toggle('open', opening);
        pcToggle.setAttribute('aria-expanded', String(opening));
      });
    }
    $('modal-close-x').addEventListener('click', () => {
      soundEngine.playSfx('click');
      if (this.activeScreen === 'battle' && this.isPaused && this.sim?.status === 'playing') {
        this.isPaused = false;
      }
      this.closeModal();
    });

    // Boutons d'action pirate (Aborder / Enterrer-Déterrer), Duel Épée + Pistolet à silex & Carnet de mission cliquable
    $('btn-pirate-action')?.addEventListener('click', () => {
      this.unlockAudioOnce();
      this.triggerPirateContextAction();
    });
    $('hud-mission-plate')?.addEventListener('click', () => {
      if (this.sim?.mission) this.showMissionBriefing(this.sim.mission, 4500);
    });
    $('mission-briefing-banner')?.addEventListener('click', () => {
      $('mission-briefing-banner')?.classList.add('hidden');
    });
    $('btn-duel-sword')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.boardingDuel?.doSword();
    });
    $('btn-duel-pistol')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.boardingDuel?.doPistol();
    });
    $('boarding-duel-canvas')?.addEventListener('pointerdown', (e) => {
      if (!this.boardingDuel?.active) return;
      if (e.button === 2) this.boardingDuel.doPistol();
      else this.boardingDuel.doSword();
    });
  }

  bindKeyboardAndMouse() {
    window.addEventListener('keydown', (e) => {
      const k = (e.key || '').toLowerCase();
      this.keys.add(e.code);
      if (k) this.keys.add(k);

      if (e.code === 'Escape' && this.activeScreen === 'battle') {
        if (this.modalOpen && this.isPaused) {
          this.isPaused = false;
          this.closeModal();
        } else if (this.sim?.status === 'playing') {
          this.openPauseModal();
        }
      }
      if (this.activeScreen === 'battle' && !this.isPaused && !this.modalOpen && !this.boardingDuel?.active && this.sim?.status === 'playing') {
        if (e.code === 'KeyF' && (this.sim.boardableTarget || this.sim.canBuryTreasure)) {
          e.preventDefault();
          this.triggerPirateContextAction();
        } else if (e.code === 'KeyJ' || e.code === 'KeyQ') this.sim.firePlayerBroadside('port');
        else if (e.code === 'Space' || e.code === 'KeyF') {
          e.preventDefault();
          this.sim.firePlayerBroadside('bow');
        }
        else if (e.code === 'KeyE' || e.code === 'KeyK') this.sim.firePlayerBroadside('starboard');
        else if (e.code === 'Digit1' || k === '1') this._selectAmmo('iron');
        else if (e.code === 'Digit2' || k === '2') this._selectAmmo('fire');
        else if (e.code === 'Digit3' || k === '3') this._selectAmmo('chain');
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      const k = (e.key || '').toLowerCase();
      if (k) this.keys.delete(k);
    });

    // Clic gauche = Bâbord, Clic milieu = Proue (devant), Clic droit = Tribord directement sur le canvas
    const bCanvas = $('battle-canvas');
    bCanvas.addEventListener('pointerdown', (e) => {
      if (this.activeScreen !== 'battle' || this.isPaused || this.modalOpen || !this.sim || this.sim.status !== 'playing') return;
      if (e.pointerType === 'mouse') {
        if (e.button === 0) this.sim.firePlayerBroadside('port');
        else if (e.button === 1) {
          e.preventDefault();
          this.sim.firePlayerBroadside('bow');
        }
        else if (e.button === 2) this.sim.firePlayerBroadside('starboard');
      }
    });
  }

  bindTouchHelm() {
    const pad = $('helm-touch-pad');
    const DEADZONE = 0.12;
    const updateFromPointer = (ev) => {
      const r = pad.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const rawDx = Math.max(-1, Math.min(1, (ev.clientX - cx) / (r.width * 0.45)));
      const dy = (cy - ev.clientY) / (r.height * 0.45);
      // Deadzone 12 % gouvernail tactile pour navigation droite ultra-stable
      if (Math.abs(rawDx) < DEADZONE) {
        this.helmSteer = 0;
      } else {
        this.helmSteer = ((Math.abs(rawDx) - DEADZONE) / (1 - DEADZONE)) * Math.sign(rawDx);
      }
      // Le joystick de barre ne déclenche JAMAIS la marche arrière (manœuvre fluide gauche/droite + avant ; marche arrière uniquement via la touche dédiée RECULE !)
      this.helmThrottle = Math.max(0.62, Math.min(1.0, 0.72 + Math.max(0, dy) * 0.28));
    };

    pad.addEventListener('pointerdown', (e) => {
      this.helmDragId = e.pointerId;
      pad.setPointerCapture(e.pointerId);
      updateFromPointer(e);
    });
    pad.addEventListener('pointermove', (e) => {
      if (this.helmDragId === e.pointerId) updateFromPointer(e);
    });
    const endDrag = (e) => {
      if (this.helmDragId === e.pointerId) {
        this.helmDragId = null;
        this.helmSteer = 0;
        this.helmThrottle = 0.72;
      }
    };
    pad.addEventListener('pointerup', endDrag);
    pad.addEventListener('pointercancel', endDrag);

    // Bouton tactile discret RECULE en bas à gauche (uniquement si coincé contre une île/rocher)
    const revBtn = $('btn-reverse-ship');
    if (revBtn) {
      const startRev = (e) => {
        e.preventDefault();
        this.reverseHeld = true;
        revBtn.classList.add('active');
      };
      const stopRev = (e) => {
        if (e) e.preventDefault();
        this.reverseHeld = false;
        revBtn.classList.remove('active');
      };
      revBtn.addEventListener('pointerdown', startRev);
      revBtn.addEventListener('pointerup', stopRev);
      revBtn.addEventListener('pointercancel', stopRev);
      revBtn.addEventListener('pointerleave', stopRev);
      window.addEventListener('blur', () => {
        this.reverseHeld = false;
        revBtn.classList.remove('active');
      });
    }
  }

  _collectInputControls() {
    let steer = this.helmSteer;
    let throttle = this.helmThrottle;
    let sailsPressed = this.sailsToggled;

    // Compatible QWERTY (KeyA/KeyD/KeyW/KeyS) + AZERTY (Q=KeyA / D=KeyD / Z=KeyW / S=KeyS) + Flèches !
    // Symétrie tir : KeyQ (A AZERTY / Q QWERTY) = Bâbord, KeyE (E) = Tribord !
    const leftPressed = this.keys.has('ArrowLeft') || this.keys.has('KeyA');
    const rightPressed = this.keys.has('ArrowRight') || this.keys.has('KeyD');
    const upPressed = this.keys.has('ArrowUp') || this.keys.has('KeyW') || this.keys.has('z');
    const downPressed = this.keys.has('ArrowDown') || this.keys.has('KeyS') || this.reverseHeld;
    const shiftPressed = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    if (leftPressed) steer -= 1;
    if (rightPressed) steer += 1;
    if (upPressed) throttle = 1.0;
    if (downPressed) {
      throttle = -0.68;
      sailsPressed = false;
      if (this.sailsToggled) this.sailsToggled = false;
    }
    if (shiftPressed && !downPressed) sailsPressed = true;

    return {
      steer: Math.max(-1, Math.min(1, steer)),
      throttle,
      sailsPressed,
    };
  }

  _spawnFloatingText(worldX, worldY, worldZ, text, cls = '') {
    const layer = $('battle-float-layer');
    if (!layer) return;
    const proj = this.battleRenderer.projectToScreen(worldX, worldY, worldZ);
    if (!proj.inFront) return;
    const el = document.createElement('div');
    el.className = `dmg-float ${cls}`;
    el.textContent = text;
    // Toujours lisible : jamais coupé par le bord de l'écran (« CAPTURÉ ! », dégâts, trésor…)
    const edge = Math.min(90, window.innerWidth * 0.2);
    el.style.left = `${Math.round(Math.max(edge, Math.min(window.innerWidth - edge, proj.x)))}px`;
    el.style.top = `${Math.round(proj.y)}px`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 960);
  }

  // Compteur de contrôle (?fps=1) : images/s réelles, pire image, rapport chrono (temps du jeu ÷ temps réel),
  // appels de dessin, triangles et définition réelle du rendu. Sert aux mesures de l'inspecteur Fluidité.
  _updatePerfMeter(now) {
    if (this._perfOn === undefined) {
      const qs = new URLSearchParams(window.location.search);
      this._perfOn = qs.get('fps') === '1';
      this._perf = { t0: now, frames: 0, worst: 0, last: now, simT0: null, wallT0: null, fps: 0, ratio: 1, calls: 0, tris: 0, history: [] };
      window.__CORSAIRES_PERF__ = this._perf;
      if (this._perfOn) {
        const el = document.createElement('div');
        el.id = 'f52-perf';
        el.style.cssText =
          'position:fixed;left:50%;bottom:calc(6px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:9999;pointer-events:none;' +
          'font:700 12px/1.25 ui-monospace,Consolas,monospace;color:#eaffd0;background:rgba(6,14,10,.78);padding:4px 9px;border-radius:6px;white-space:pre;text-align:center';
        document.body.appendChild(el);
        this._perfEl = el;
      }
    }
    const pf = this._perf;
    const ft = now - pf.last;
    pf.last = now;
    pf.frames++;
    if (ft > pf.worst) pf.worst = ft;
    const inBattle = this.activeScreen === 'battle' && this.sim && !this.isPaused && !this.modalOpen && this.sim.status === 'playing';
    if (inBattle) {
      if (pf.simT0 === null) {
        pf.simT0 = this.sim.time;
        pf.wallT0 = now;
      }
    } else {
      pf.simT0 = null;
    }
    const span = now - pf.t0;
    if (span >= 1000) {
      pf.fps = (pf.frames * 1000) / span;
      const info = this.battleRenderer?.renderer?.info?.render;
      pf.calls = info ? info.calls : 0;
      pf.tris = info ? info.triangles : 0;
      if (inBattle && pf.simT0 !== null && now - pf.wallT0 > 500) {
        pf.ratio = (this.sim.time - pf.simT0) / ((now - pf.wallT0) / 1000);
      }
      pf.history.push({ fps: Number(pf.fps.toFixed(1)), worstMs: Number(pf.worst.toFixed(1)), ratio: Number(pf.ratio.toFixed(3)), calls: pf.calls });
      if (pf.history.length > 600) pf.history.shift();
      if (this._perfEl) {
        const cv = this.battleRenderer?.canvas;
        const dpr = this.battleRenderer?.renderer?.getPixelRatio?.() || 1;
        this._perfEl.textContent =
          `${pf.fps.toFixed(0)} i/s · pire image ${pf.worst.toFixed(0)} ms · chrono ×${pf.ratio.toFixed(2)}\n` +
          `${pf.calls} dessins · ${(pf.tris / 1000).toFixed(0)}k triangles · ${cv ? cv.width : 0}×${cv ? cv.height : 0} (×${dpr.toFixed(2)})`;
      }
      pf.t0 = now;
      pf.frames = 0;
      pf.worst = 0;
    }
  }

  loop(now) {
    // Temps plafonné à 0,1 s par image : au-dessus de 10 images/s, 1 s de jeu = 1 s réelle (rapport chrono 1,00)
    const rawDt = Math.min(0.1, Math.max(0.001, (now - this.lastTs) / 1000));
    const dt = Math.min(0.05, rawDt);
    this.lastTs = now;
    this.elapsed += rawDt;

    if (this.activeScreen === 'home') {
      this.homeFx.render(dt);
    } else if (this.activeScreen === 'port') {
      this.harborFx.render(dt);
      this.harborShip3D.render(this.elapsed);
    } else if (this.activeScreen === 'battle' && this.sim) {
      if (!this.isPaused && !this.modalOpen) {
        const ctrl = this._collectInputControls();
        this.sim.setControls(ctrl);
        // Sous-pas physiques propres pour que le chrono avance toujours à 1,0 s / s réelle même sur un bref ralentissement
        let rem = rawDt;
        while (rem > 0.0001) {
          const stepDt = Math.min(0.04, rem);
          this.sim.step(stepDt);
          rem -= stepDt;
        }
        // Désactiver automatiquement le toggle VOILES si l'énergie tombe à 0
        if (this.sailsToggled && !this.sim.player.sailsActive && this.sim.player.sailsEnergy <= 2) {
          this.sailsToggled = false;
        }
        this._processAudioAndFloatEvents();
        this._syncBattleHUD();

        if ((this.sim.status === 'victory' || this.sim.status === 'defeat') && !this._endModalShown) {
          // Ralenti cinématique réel au naufrage final (0.42 s depuis l'instant de victoire), immédiat sur défaite
          if (this.sim.status === 'victory') {
            const vStart = this.sim.victoryAt || this._victoryWallStart || performance.now();
            this._victoryWallStart = vStart;
            const remaining = Math.max(0, 420 - (performance.now() - vStart));
            if (remaining <= 0) {
              this._endModalShown = true;
              this.onMissionVictory();
            } else if (!this._victoryTimeout) {
              this._victoryTimeout = setTimeout(() => {
                this._victoryTimeout = null;
                if (this.sim?.status === 'victory' && !this._endModalShown) {
                  this._endModalShown = true;
                  this.onMissionVictory();
                }
              }, remaining);
            }
          } else {
            this._endModalShown = true;
            this.onMissionDefeat();
          }
        }
      }
      this.battleRenderer.updateAndRender(this.sim, dt);
    }

    this._updatePerfMeter(now);
    // Réajuste les libellés du HUD de combat environ une fois par seconde (changement de langue, d'écran, de cible)
    if (this.activeScreen === 'battle' && now - (this._fitAt || 0) > 900) {
      this._fitAt = now;
      fitAllLabels();
    }
    requestAnimationFrame((t) => this.loop(t));
  }

  _processAudioAndFloatEvents() {
    const p = this.sim.player;
    const storm = this.sim.zone.id === 5 ? 0.85 : this.sim.zone.id === 4 ? 0.45 : 0;
    soundEngine.setOceanIntensity(Math.min(1, p.speed / 20), storm);

    for (const ev of this.sim.events) {
      if (ev.type === 'cannon') {
        soundEngine.playSfx('cannon', ev.side === 'bow' ? 0 : ev.side === 'port' ? -0.45 : 0.45);
        if (ev.owner === 'player') this._syncAmmoUI();
      } else if (ev.type === 'splash' || ev.type === 'mortar_impact') {
        soundEngine.playSfx('splash');
      } else if (ev.type === 'hit_wood') {
        soundEngine.playSfx('hit_wood');
        if (ev.dmg) {
          const lbl = ev.isWeakPoint ? `${ev.dmg} ★` : ev.isCrit ? `${ev.dmg}!` : `-${ev.dmg}`;
          this._spawnFloatingText(ev.x, (ev.y || 2.2) + 1.4, ev.z, lbl, ev.isWeakPoint ? 'weak' : ev.isCrit ? 'crit' : '');
        }
        if (ev.isCrit) saveManager.recordContractProgress('land_crits', 1);
      } else if (ev.type === 'hit_player') {
        soundEngine.playSfx('hit_wood');
        if (ev.dmg) this._spawnFloatingText(ev.x, (ev.y || 2.2) + 1.4, ev.z, `-${ev.dmg}`, 'player-hit');
      } else if (ev.type === 'ram_hit') {
        soundEngine.playSfx('hit_wood');
        soundEngine.playSfx('cannon', 0);
        this._spawnFloatingText(ev.x, 3.0, ev.z, `${i18n.t('ram_word')} -${ev.dmg}!`, 'crit');
      } else if (ev.type === 'scrape') {
        soundEngine.playSfx('hit_wood', 0.45);
      } else if (ev.type === 'barrel_explode') {
        soundEngine.playSfx('cannon', 0);
        soundEngine.playSfx('splash');
        saveManager.recordContractProgress('collect_loot', 1);
        this._spawnFloatingText(ev.x, 3.4, ev.z, 'BOOM!', 'weak');
      } else if (ev.type === 'loot_pickup') {
        soundEngine.playSfx('win');
        saveManager.recordContractProgress('collect_loot', 1);
        if (ev.kind === 'gold_chest') this._spawnFloatingText(ev.x, 2.5, ev.z, `+${ev.amount} 🪙`, 'gold');
        else if (ev.kind === 'repair_crate') this._spawnFloatingText(ev.x, 2.5, ev.z, `+${ev.amount} PV`, 'heal');
        else {
          this._spawnFloatingText(ev.x, 2.5, ev.z, i18n.t('powder_buff'), 'gold');
          this._syncAmmoUI();
        }
      } else if (ev.type === 'boss_phase2') {
        soundEngine.playSfx('bell');
        this._spawnFloatingText(ev.x, 5.2, ev.z, i18n.t('boss_phase2_txt'), 'weak');
      } else if (ev.type === 'sails_up') {
        soundEngine.playSfx('sails');
      } else if (ev.type === 'thunder') {
        soundEngine.playSfx('thunder');
      } else if (ev.type === 'sink') {
        soundEngine.playSfx('bell');
        saveManager.recordContractProgress('sink_ships', 1);
      } else if (ev.type === 'board_captured') {
        soundEngine.playSfx('win');
        saveManager.recordContractProgress('sink_ships', 1);
        this._spawnFloatingText(ev.x, 3.6, ev.z, i18n.t('duel_victory'), 'gold');
      } else if (ev.type === 'treasure_loaded') {
        soundEngine.playSfx('win');
        this._spawnFloatingText(ev.x, 3.4, ev.z, i18n.t('badge_treasure_aboard'), 'gold');
      } else if (ev.type === 'map_stolen') {
        soundEngine.playSfx('win');
        this._spawnFloatingText(ev.x, 3.6, ev.z, i18n.t('badge_map_stolen'), 'gold');
      } else if (ev.type === 'treasure_buried') {
        soundEngine.playSfx('win');
        this._spawnFloatingText(ev.x, 3.8, ev.z, i18n.t('treasure_done_toast'), 'gold');
      } else if (ev.type === 'castaway_rescued') {
        soundEngine.playSfx('win');
        this._spawnFloatingText(ev.x, 3.2, ev.z, `${i18n.t('castaway_saved')} ${ev.count}/${ev.total}`, 'heal');
      }
    }
  }

  _syncBattleHUD() {
    this._hudTick++;
    const c = this._hudCache;
    const setTxt = (id, val) => {
      if (c[id] !== val) {
        c[id] = val;
        const el = $(id);
        if (el) {
          el.textContent = val;
          if (FIT_IDS.has(id)) fitTextToBox(el);
        }
      }
    };
    const p = this.sim.player;
    const pHpRound = Math.round(p.hp);
    if (c.pHp !== pHpRound || c.pMaxHp !== p.maxHp) {
      c.pHp = pHpRound;
      c.pMaxHp = p.maxHp;
      const pPct = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100));
      $('hud-player-hp-fill').style.width = `${pPct.toFixed(1)}%`;
      setTxt('hud-player-hp-txt', frac(pHpRound, p.maxHp));
    }

    // Cible vivante la plus proche pour l'affichage HUD ennemi
    const alivePool = [
      ...this.sim.enemies.filter((e) => e.alive),
      ...this.sim.fortTargets.filter((f) => f.alive),
    ].sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));
    const target = alivePool[0] || this.sim.enemies[0] || this.sim.fortTargets[0];
    if (target) {
      setTxt('hud-enemy-name', target.nameFr ? enemyDisplayName(target) : i18n.t('our_ship'));
      const eHpRound = Math.round(target.hp);
      if (c.eId !== target.id || c.eHp !== eHpRound || c.eMaxHp !== target.maxHp) {
        c.eId = target.id;
        c.eHp = eHpRound;
        c.eMaxHp = target.maxHp;
        const ePct = Math.max(0, Math.min(100, (target.hp / target.maxHp) * 100));
        $('hud-enemy-hp-fill').style.width = `${ePct.toFixed(1)}%`;
        setTxt('hud-enemy-hp-txt', frac(eHpRound, target.maxHp));
      }
    }

    const aliveEnemies = this.sim.enemies.filter((e) => e.alive).length + this.sim.fortTargets.filter((f) => f.alive).length;
    const totalTargets = this.sim.enemies.length + this.sim.fortTargets.length;
    const mType = this.sim.mission.type;
    if (mType === 'gauntlet') {
      const doneCp = this.sim.checkpoints.filter((cp) => cp.passed).length;
      const totalCp = this.sim.checkpoints.length;
      const nextNum = Math.min(totalCp, doneCp + 1);
      setTxt('hud-mission-title', i18n.t('gauntlet_title'));
      setTxt('hud-mission-sub', `${i18n.t('gate_word')} ${frac(nextNum, totalCp)} (${doneCp} ${i18n.t('gauntlet_passed')})`);
    } else if (mType === 'escort' && this.sim.convoy) {
      setTxt('hud-mission-sub', `${Math.round((this.sim.convoy.hp / this.sim.convoy.maxHp) * 100)} %`);
    } else if (mType === 'boarding') {
      setTxt('hud-mission-title', i18n.t('m_type_boarding'));
      setTxt('hud-mission-sub', this.sim.boardableTarget ? i18n.t('step_board_now') : `${i18n.t('step_weaken_board')} (${totalTargets - aliveEnemies}/${totalTargets})`);
    } else if (mType === 'plunder_bury') {
      setTxt('hud-mission-title', i18n.t('m_type_plunder_bury'));
      setTxt('hud-mission-sub', this.sim.treasureOnBoard ? i18n.t('step_2_bury') : i18n.t('step_1_plunder'));
    } else if (mType === 'map_treasure') {
      setTxt('hud-mission-title', i18n.t('m_type_map_treasure'));
      setTxt('hud-mission-sub', this.sim.mapStolen ? i18n.t('step_2_dig') : i18n.t('step_1_steal_map'));
    } else if (mType === 'fort_treasure') {
      setTxt('hud-mission-title', i18n.t('m_type_fort_treasure'));
      setTxt('hud-mission-sub', this.sim.treasureOnBoard ? i18n.t('step_2_bury') : i18n.t('step_1_fort_chest'));
    } else if (mType === 'rescue') {
      const rescued = this.sim.castaways.filter((cw) => cw.rescued).length;
      setTxt('hud-mission-title', i18n.t('m_type_rescue'));
      setTxt('hud-mission-sub', `${i18n.t('castaway_word')} ${frac(rescued, this.sim.castaways.length)}`);
    } else {
      setTxt('hud-mission-sub', frac(totalTargets - aliveEnemies, totalTargets));
    }

    // Badge Trésor / Carte volée à bord
    const trBadge = $('hud-treasure-badge');
    if (trBadge) {
      const badgeTxt = this.sim.mapStolen && !this.sim.treasureBuried
        ? i18n.t('badge_map_stolen')
        : this.sim.treasureOnBoard && !this.sim.treasureBuried
          ? i18n.t('badge_treasure_aboard')
          : '';
      if (c.trBadge !== badgeTxt) {
        c.trBadge = badgeTxt;
        if (badgeTxt) {
          trBadge.textContent = badgeTxt;
          trBadge.classList.remove('hidden');
        } else {
          trBadge.classList.add('hidden');
        }
      }
    }

    // Gros bouton contextuel doré sculpté : ⚔️ ABORDER ! ou ⛏️ ENTERRER / DÉTERRER LE TRÉSOR !
    const actBtn = $('btn-pirate-action');
    if (actBtn) {
      let actMode = '';
      if (!this.boardingDuel?.active && !this.sim.burying && this.sim.status === 'playing') {
        if (this.sim.canBuryTreasure) {
          actMode = mType === 'map_treasure' ? 'dig' : 'bury';
        } else if (this.sim.boardableTarget) {
          actMode = 'board';
        }
      }
      if (c.actMode !== actMode) {
        c.actMode = actMode;
        if (actMode) {
          const lbl =
            actMode === 'dig' ? i18n.t('btn_dig_treasure')
            : actMode === 'bury' ? i18n.t('btn_bury_treasure')
            : i18n.t('btn_board_ship');
          setTxt('txt-pirate-action', window.matchMedia('(pointer: fine)').matches ? lbl : lbl.replace(/\s*\[F\]\s*$/, ''));
          actBtn.classList.remove('hidden');
          fitTextToBox($('txt-pirate-action'));
        } else {
          actBtn.classList.add('hidden');
        }
      }
    }

    const sec = Math.ceil(this.sim.missionTimeLeft);
    if (c.sec !== sec) {
      c.sec = sec;
      const mm = String(Math.floor(sec / 60)).padStart(2, '0');
      const ss = String(sec % 60).padStart(2, '0');
      setTxt('hud-timer-badge', `${mm}:${ss}`);
    }

    // Mini girouette Vent Portant (màj si changement >= 2°)
    const relWindDeg = Math.round(((this.sim.windAngle - p.heading) * 180) / Math.PI);
    if (c.windDeg !== relWindDeg) {
      c.windDeg = relWindDeg;
      $('hud-wind-arrow').style.transform = `rotate(${relWindDeg}deg)`;
    }
    const inTail = Boolean(p.inTailwind);
    if (c.inTail !== inTail) {
      c.inTail = inTail;
      $('hud-wind-vane').classList.toggle('tailwind', inTail);
      const windPct = this.sim.stats?.crewPowers?.windMaster ? '+32%' : '+22%';
      setTxt('hud-wind-txt', inTail ? `${i18n.t('wind_label')} ${windPct}` : i18n.t('wind_label'));
    }

    // Badge Combo de bordées (×2..×4)
    if (c.combo !== this.sim.combo) {
      c.combo = this.sim.combo;
      const comboEl = $('hud-combo-badge');
      if (this.sim.combo >= 2) {
        setTxt('hud-combo-txt', `COMBO ×${this.sim.combo}`);
        comboEl.classList.remove('hidden');
      } else {
        comboEl.classList.add('hidden');
      }
    }

    // Rotation roue du gouvernail UI (si changement >= 1°)
    const wheelDeg = Math.round(p.rudderAngle * 52);
    if (c.wheelDeg !== wheelDeg) {
      c.wheelDeg = wheelDeg;
      $('helm-wheel-img').style.transform = `rotate(${wheelDeg}deg)`;
    }

    // Anneaux circulaires de rechargement + verrouillage cible (toutes les 3 frames = 20 Hz, 0 surcharge DOM!)
    if (this._hudTick % 3 === 1) {
      const circ = 289;
      const portReady = p.portReload <= 0;
      const bowReady = p.bowReload <= 0;
      const stbdReady = p.stbdReload <= 0;
      const portFrac = portReady ? 1 : 1 - p.portReload / p.maxReload;
      const bowFrac = bowReady ? 1 : 1 - p.bowReload / (p.bowMaxReload || p.maxReload);
      const stbdFrac = stbdReady ? 1 : 1 - p.stbdReload / p.maxReload;

      const rP = $('ring-port-prog');
      const rB = $('ring-bow-prog');
      const rS = $('ring-stbd-prog');
      rP.style.strokeDashoffset = String(Math.round(circ * (1 - portFrac)));
      if (rB) rB.style.strokeDashoffset = String(Math.round(circ * (1 - bowFrac)));
      rS.style.strokeDashoffset = String(Math.round(circ * (1 - stbdFrac)));
      rP.classList.toggle('ready', portReady);
      if (rB) rB.classList.toggle('ready', bowReady);
      rS.classList.toggle('ready', stbdReady);

      const portAim = this.sim.computeAimSolution('port');
      const bowAim = this.sim.computeAimSolution('bow');
      const stbdAim = this.sim.computeAimSolution('starboard');
      $('btn-fire-port').classList.toggle('reloading', !portReady);
      $('btn-fire-bow')?.classList.toggle('reloading', !bowReady);
      $('btn-fire-stbd').classList.toggle('reloading', !stbdReady);
      $('btn-fire-port').classList.toggle('target-locked', portReady && portAim.locked);
      $('btn-fire-bow')?.classList.toggle('target-locked', bowReady && bowAim.locked);
      $('btn-fire-stbd').classList.toggle('target-locked', stbdReady && stbdAim.locked);
    }

    const sEn = Math.round(p.sailsEnergy);
    if (c.sailsActive !== p.sailsActive || c.sEn !== sEn) {
      c.sailsActive = p.sailsActive;
      c.sEn = sEn;
      $('btn-sails-boost').classList.toggle('active', p.sailsActive);
      $('sails-energy-fill').style.width = `${sEn}%`;
    }

    // Mini-carte / Radar marin (rafraîchi à 15 Hz pour 0 impact GPU/CPU en 1080p)
    if (this._hudTick % 4 === 1 || this.sim.time < 0.2) {
      this.minimap.render(this.sim);
    }

    // Indicateur directionnel bord d'écran (20 Hz)
    if (this._hudTick % 3 === 2 || this.sim.time < 0.2) {
      const offInd = $('hud-offscreen-ind');
      const ind = this.battleRenderer.getOffscreenTargetIndicator(this.sim);
      if (ind && this.sim.status === 'playing') {
        offInd.classList.remove('hidden');
        offInd.classList.toggle('is-gate', Boolean(ind.isGate));
        // L'indicateur reste entièrement à l'écran (libellé long en turc, grec, indonésien…)
        const halfW = (offInd.offsetWidth || 80) / 2 + 6;
        offInd.style.left = `${Math.round(Math.max(halfW, Math.min(window.innerWidth - halfW, ind.x)))}px`;
        offInd.style.top = `${Math.round(ind.y)}px`;
        $('hud-offscreen-arrow').style.transform = `rotate(${Math.round(ind.angleDeg)}deg)`;
        setTxt('hud-offscreen-dist', ind.isGate ? `${i18n.t('gate_word')} ${ind.dist}m` : `${ind.dist}m`);
      } else {
        offInd.classList.add('hidden');
      }
    }

    if (this.sim.time > 3.2 && !c.tipHidden) {
      c.tipHidden = true;
      $('battle-tip-banner').classList.add('hidden');
    }
  }

  onMissionVictory() {
    soundEngine.playSfx('win');
    if (this._lifeStake) {
      this._lifeStake = false;
      saveManager.refundStakedLife();
    }
    const m = this.sim.mission;
    const hpRatio = this.sim.player.hp / this.sim.player.maxHp;
    const stars = hpRatio >= 0.72 ? 3 : hpRatio >= 0.40 ? 2 : 1;
    const prevStars = saveManager.data.missionStars[String(m.id)] || 0;
    const isReplay = prevStars > 0;
    saveManager.data.missionStars[String(m.id)] = Math.max(prevStars, stars);

    // Économie serrée obligatoire : 20–30 pièces sur 1re victoire (1★=20, 2★=25, 3★=30), 5 pièces sur replay !
    const baseGoldGain = isReplay ? REPLAY_WIN_GOLD : 20 + (stars - 1) * 5;
    const baseSapphGain = isReplay ? 1 : Math.min(5, m.rewardSapphires || 3);

    let dailyBonusGold = 0;
    let dailyBonusSapph = 0;
    let dailyRowHtml = '';
    if (this.isDailyRun) {
      // completeDailyChallenge() crédite déjà bonusGold & bonusSapphires dans saveManager.data !
      const dRes = saveManager.completeDailyChallenge();
      dailyBonusGold = dRes.bonusGold || 0;
      dailyBonusSapph = dRes.bonusSapphires || 0;
      dailyRowHtml = `<div class="modal-row-card"><span class="modal-row-title">${i18n.t('daily_streak_lbl')}</span><strong class="txt-3d-gold-sm">🔥 ${dRes.streak}</strong></div>`;
    }

    saveManager.data.gold += baseGoldGain;
    saveManager.data.sapphires += baseSapphGain;
    const goldGain = baseGoldGain + dailyBonusGold;
    const sapphGain = baseSapphGain + dailyBonusSapph;
    saveManager.data.hasCompletedFirstMission = true;
    saveManager.data.missionsSinceAd = (saveManager.data.missionsSinceAd || 0) + 1;

    const totalMissions = getAllMissions().length;
    if (m.id >= saveManager.data.highestUnlockedMission && m.id < totalMissions) {
      saveManager.data.highestUnlockedMission = m.id + 1;
    }
    if (m.id < totalMissions) {
      saveManager.data.selectedMission = m.id + 1;
    }
    saveManager.save();
    this.refreshResourceLabels();

    const acc = this.sim.shotsFired > 0 ? Math.min(100, Math.round((this.sim.shotsHit / (this.sim.shotsFired * 3)) * 100)) : 100;
    const starsHtml = [1, 2, 3]
      .map((s) => {
        const earned = s <= stars;
        return `<img src="assets/ui/${earned ? 'ico_star_on' : 'ico_star_off'}.webp" class="victory-star ${earned ? 'earned' : 'dim'} star-${s}" alt="" draggable="false" />`;
      })
      .join('');
    let doubledGold = false;

    const dailyBanner = dailyRowHtml
      ? `<div class="victory-daily-ribbon"><img src="assets/ui/ico_swords_gold.webp" alt="" /><span>${i18n.t('daily_streak_lbl')}</span><strong>🔥 ${saveManager.data.dailyStreak || 1}</strong></div>`
      : '';
    const replayBanner = isReplay && !this.isDailyRun
      ? `<div class="lives-info-ribbon">${i18n.t('replay_reward_note')}</div>`
      : '';

    const renderWinBody = (curGold) => `
      <div class="victory-hero-stage">
        <div class="victory-sunburst" aria-hidden="true"></div>
        <div class="victory-stars-arc">${starsHtml}</div>
        <div class="victory-chest-showcase">
          <img src="assets/ui/ico_coin_gold.webp" class="chest-scatter coin-left" alt="" draggable="false" />
          <img src="assets/ui/ico_sapphire.webp" class="chest-scatter gem-left" alt="" draggable="false" />
          <img src="assets/ui/ico_chest_gold.webp" class="victory-chest-art" alt="" draggable="false" />
          <img src="assets/ui/ico_coin_gold.webp" class="chest-scatter coin-right" alt="" draggable="false" />
          <img src="assets/ui/ico_sapphire.webp" class="chest-scatter gem-right" alt="" draggable="false" />
        </div>
      </div>
      <div class="victory-plaques-grid">
        <div class="sculpt-reward-plaque gold-plaque">
          <div class="plaque-medallion"><img src="assets/ui/ico_coin_gold.webp" alt="" draggable="false" /></div>
          <div class="plaque-lbl">${i18n.t('gold_earned')}</div>
          <div id="win-gold-val" class="plaque-val">+${curGold}</div>
        </div>
        <div class="sculpt-reward-plaque sapph-plaque">
          <div class="plaque-medallion"><img src="assets/ui/ico_sapphire.webp" alt="" draggable="false" /></div>
          <div class="plaque-lbl">${i18n.t('sapphires_earned')}</div>
          <div class="plaque-val">+${sapphGain}</div>
        </div>
        <div class="sculpt-reward-plaque acc-plaque">
          <div class="plaque-medallion"><img src="assets/ui/ico_swords_gold.webp" alt="" draggable="false" /></div>
          <div class="plaque-lbl">${i18n.t('accuracy')}</div>
          <div class="plaque-val">${acc} %</div>
        </div>
      </div>
      ${replayBanner}
      ${dailyBanner}
    `;

    const hasNext = m.id < totalMissions;
    const btns = [];
    if (hasNext) {
      btns.push({
        label: i18n.t('next_mission'),
        cls: 'btn-gold-3s modal-hero-btn',
        onClick: async () => {
          await adManager.maybeShowInterstitialAfterWin();
          this.startMission(m.id + 1);
        },
      });
    }
    if (adManager.canServeAnyAd()) {
      btns.push({
        label: i18n.t('double_gold_ad'),
        cls: 'btn-navy-3s modal-hero-btn',
        onClick: () => {
          if (doubledGold) return;
          adManager.showRewardedAd(() => {
            doubledGold = true;
            saveManager.data.gold += goldGain;
            saveManager.save();
            this.refreshResourceLabels();
            const gEl = $('win-gold-val');
            if (gEl) gEl.textContent = `+${goldGain * 2} (×2!)`;
          });
        },
      });
    }
    btns.push({
      label: i18n.t('back_port'),
      cls: 'btn-navy-3s modal-hero-btn',
      onClick: async () => {
        await adManager.maybeShowInterstitialAfterWin();
        this.goPort();
      },
    });
    this.openModal(i18n.t('victory_title'), renderWinBody(goldGain), btns, {
      modalClass: 'modal-victory',
      hideCloseX: true,
    });
    storeReview.recordVictory().catch(() => {});
  }

  onMissionDefeat() {
    soundEngine.playSfx('fail');
    // Économie serrée : 0 pièce sur raté ! + Règle 5 Vies dès le niveau 5 (niveaux 1–4 libres)
    const mId = this.sim.mission.id;
    const wasStaked = this._lifeStake;
    this._lifeStake = false;
    const lifeRes = wasStaked
      ? { lost: true, freeLevel: false, ...saveManager.syncLives() }
      : saveManager.loseLifeOnDefeat(mId);
    this.refreshResourceLabels();

    const rKey =
      this.sim.endReason === 'timeout'
        ? 'reason_timeout'
        : this.sim.endReason === 'convoy_lost'
          ? 'reason_convoy'
          : 'reason_sunk';

    // À 0/5 vie (5 ratés sur niv. 5+) : ouvrir directement la fenêtre 3D sculptée 0/5 vie !
    if (!lifeRes.freeLevel && !lifeRes.unlimited && lifeRes.lives <= 0) {
      this.openLivesModal({
        blockedMissionId: mId,
        isDaily: this.isDailyRun,
        fromDefeat: true,
        defeatReasonKey: rKey,
      });
      return;
    }

    const lifeStatusHtml = lifeRes.freeLevel
      ? `<div class="lives-info-ribbon free">🛡️ ${i18n.t('lives_free_niv14')}</div>`
      : lifeRes.unlimited
        ? `<div class="lives-info-ribbon unlimited">❤️ ∞ ${i18n.t('lives_unlimited_active')} (${formatCountdownMs(lifeRes.unlimitedInMs)})</div>`
        : `<div class="lives-info-ribbon lost">💔 ${i18n.t('lives_lost_one')} · ❤️ ${lifeRes.lives}/${MAX_LIVES}</div>`;

    const bodyHtml = `
      <div class="defeat-hero-stage">
        <div class="defeat-ember-glow" aria-hidden="true"></div>
        <img src="assets/ui/ico_helm_wheel.webp" class="defeat-emblem-art" alt="" draggable="false" />
      </div>
      <div class="defeat-scroll-card">
        <p class="modal-defeat-msg">${i18n.t(rKey)}</p>
      </div>
      ${lifeStatusHtml}
      <div class="lives-info-ribbon subtle">${i18n.t('defeat_no_gold')}</div>
    `;
    const btns = [
      {
        label: i18n.t('retry'),
        cls: 'btn-gold-3s modal-hero-btn',
        onClick: () => this.startMission(mId, this.isDailyRun),
      },
      {
        label: i18n.t('back_port'),
        cls: 'btn-navy-3s modal-hero-btn',
        onClick: () => this.goPort(),
      },
    ];
    if (adManager.canServeAnyAd()) {
      btns.splice(1, 0, {
        label: i18n.t('repair_ad'),
        cls: 'btn-navy-3s modal-hero-btn',
        onClick: () => {
          adManager.showRewardedAd(() => {
            // La partie continue : la vie perdue redevient une mise, rendue si la mission est gagnée
            if (lifeRes.lost) this._lifeStake = true;
            this.sim.repairBonus();
            this._endModalShown = false;
            this._victoryWallStart = 0;
            this.closeModal();
          });
        },
      });
    }
    this.openModal(i18n.t('defeat_title'), bodyHtml, btns, {
      modalClass: 'modal-defeat',
      hideCloseX: true,
    });
  }

  // ==================== MODALES ====================
  openModal(title, bodyHtml, footerButtons = [], opts = {}) {
    this.modalOpen = true;
    if (opts.modalClass !== 'modal-lives') {
      this.livesModalState = null;
    }
    const overlay = $('modal-overlay');
    const box = overlay.querySelector('.modal-box');
    box.classList.remove('modal-victory', 'modal-defeat', 'modal-lives');
    if (opts.modalClass) box.classList.add(opts.modalClass);

    const closeBtn = $('modal-close-x');
    if (closeBtn) closeBtn.classList.toggle('hidden', Boolean(opts.hideCloseX));

    $('modal-title').textContent = title;
    $('modal-body').innerHTML = bodyHtml;
    const foot = $('modal-footer');
    foot.innerHTML = '';
    for (const b of footerButtons) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-3slice ${b.cls || 'btn-navy-3s'}`;
      const isGold = (b.cls || '').includes('btn-gold-3s');
      const txtCls = isGold ? 'txt-3d-dark-lg' : 'txt-3d-gold-sm';
      btn.innerHTML = `<span class="b3-l"></span><span class="b3-m"><span class="${txtCls}">${b.label}</span></span><span class="b3-r"></span>`;
      btn.addEventListener('click', () => {
        soundEngine.playSfx('click');
        b.onClick();
      });
      foot.appendChild(btn);
    }
    overlay.classList.remove('hidden');
  }

  closeModal() {
    this.modalOpen = false;
    this.livesModalState = null;
    $('modal-overlay').classList.add('hidden');
  }

  // ==================== FENÊTRE 3D SCULPTÉE 5 VIES (0/5 VIE + MINUTEUR 5 MIN + PASS 2 H ∞ + CADEAU 30 MIN ∞) ====================
  openLivesModal(opts = {}) {
    const st = saveManager.syncLives();
    const isEmpty = !st.unlimited && st.lives <= 0;
    const heartsHtml = Array.from({ length: MAX_LIVES }, (_, idx) => {
      const full = st.unlimited || idx < st.lives;
      return `<span class="life-heart-slot ${full ? 'full' : 'empty'} ${st.unlimited ? 'inf' : ''}">${st.unlimited ? '💛' : full ? '❤️' : '🖤'}</span>`;
    }).join('');

    const countdownText = st.unlimited
      ? `${i18n.t('lives_unlimited_active')} · ${formatCountdownMs(st.unlimitedInMs)}`
      : st.lives < MAX_LIVES
        ? `${i18n.t('lives_next_in')} ${formatCountdownMs(st.nextLifeInMs)}`
        : i18n.t('lives_full');

    const canBuyOne = !st.unlimited && st.lives < MAX_LIVES && saveManager.data.gold >= LIFE_BUY_ONE_COST;
    const canBuy2h = saveManager.data.gold >= LIFE_PASS_2H_COST;
    const canGift30m = st.canClaimFree30m;
    const canAd = !st.unlimited && st.lives < MAX_LIVES && adManager.canServeAnyAd();
    // (si aucune vraie pub n'est disponible, la ligne Pub n'est pas affichée du tout)

    const reasonBanner = opts.fromDefeat && opts.defeatReasonKey
      ? `<div class="defeat-scroll-card lives-reason-card"><p class="modal-defeat-msg">${i18n.t(opts.defeatReasonKey)} — ${i18n.t('defeat_no_gold')}</p></div>`
      : '';

    const bodyHtml = `
      ${reasonBanner}
      <div class="lives-hearts-stage">
        <div id="lives-modal-hearts-row" class="lives-hearts-row">${heartsHtml}</div>
        <div id="lives-modal-countdown" class="lives-countdown-pill">${countdownText}</div>
        <div class="lives-free-note">🛡️ ${i18n.t('lives_free_niv14')}</div>
      </div>

      <div class="lives-options-list">
        <div class="modal-row-card lives-option-card gift-highlight">
          <div class="modal-row-info">
            <div class="modal-row-title">${i18n.t('lives_gift_30m')}</div>
            <div class="modal-row-sub">${canGift30m ? i18n.t('lives_gift_30m_sub') : i18n.t('lives_gift_claimed')}</div>
          </div>
          <button type="button" id="btn-lives-gift-30m" class="btn-3slice ${canGift30m ? 'btn-gold-3s' : 'btn-navy-3s'} btn-compact-upg" ${canGift30m ? '' : 'disabled style="opacity:0.52"'}>
            <span class="b3-l"></span><span class="b3-m"><span class="${canGift30m ? 'txt-3d-dark-sub' : 'txt-3d-gold-xs'}">${canGift30m ? i18n.t('claim') : '✓'}</span></span><span class="b3-r"></span>
          </button>
        </div>

        <div class="modal-row-card lives-option-card">
          <div class="modal-row-info">
            <div class="modal-row-title">❤️ ${i18n.t('lives_buy_one')}</div>
            <div class="modal-row-sub">${i18n.t('lives_buy_one_sub')} (${saveManager.data.gold} 🪙)</div>
          </div>
          <button type="button" id="btn-lives-buy-one" class="btn-3slice btn-gold-3s btn-compact-upg" ${canBuyOne ? '' : 'disabled style="opacity:0.48"'}>
            <span class="b3-l"></span><span class="b3-m"><span class="txt-3d-dark-sub">${LIFE_BUY_ONE_COST} 🪙</span></span><span class="b3-r"></span>
          </button>
        </div>

        <div class="modal-row-card lives-option-card">
          <div class="modal-row-info">
            <div class="modal-row-title">⚡ ${i18n.t('lives_pass_2h')}</div>
            <div class="modal-row-sub">${i18n.t('lives_pass_2h_sub')} (${saveManager.data.gold} 🪙)</div>
          </div>
          <button type="button" id="btn-lives-pass-2h" class="btn-3slice btn-gold-3s btn-compact-upg" ${canBuy2h ? '' : 'disabled style="opacity:0.48"'}>
            <span class="b3-l"></span><span class="b3-m"><span class="txt-3d-dark-sub">${LIFE_PASS_2H_COST} 🪙</span></span><span class="b3-r"></span>
          </button>
        </div>

        ${canAd ? `
        <div class="modal-row-card lives-option-card">
          <div class="modal-row-info">
            <div class="modal-row-title">🎬 ${i18n.t('lives_ad_btn')}</div>
            <div class="modal-row-sub">${canAd ? i18n.t('lives_ad_sub') : i18n.t('lives_ad_unavail')}</div>
          </div>
          <button type="button" id="btn-lives-ad-one" class="btn-3slice btn-navy-3s btn-compact-upg" ${canAd ? '' : 'disabled style="opacity:0.48"'}>
            <span class="b3-l"></span><span class="b3-m"><span class="txt-3d-gold-xs">+1 ❤️</span></span><span class="b3-r"></span>
          </button>
        </div>
        ` : ''}
      </div>
    `;

    const footerBtns = [];
    if (opts.blockedMissionId && (st.unlimited || st.lives > 0)) {
      footerBtns.push({
        label: i18n.t('set_sail'),
        cls: 'btn-gold-3s modal-hero-btn',
        onClick: () => this.startMission(opts.blockedMissionId, Boolean(opts.isDaily)),
      });
    }
    if (opts.fromDefeat || this.activeScreen === 'battle') {
      footerBtns.push({
        label: i18n.t('back_port'),
        cls: 'btn-navy-3s modal-hero-btn',
        onClick: () => this.goPort(),
      });
    } else {
      footerBtns.push({
        label: i18n.t('close'),
        cls: 'btn-navy-3s modal-hero-btn',
        onClick: () => this.closeModal(),
      });
    }

    this.livesModalState = { opts, lastLives: st.lives, lastUnlimited: st.unlimited };
    this.openModal(
      isEmpty ? i18n.t('lives_empty_title') : i18n.t('lives_title'),
      bodyHtml,
      footerBtns,
      { modalClass: 'modal-lives', hideCloseX: Boolean(opts.fromDefeat) }
    );

    $('btn-lives-gift-30m')?.addEventListener('click', () => {
      if (saveManager.claimDailyFree30m()) {
        soundEngine.playSfx('win');
        this.refreshResourceLabels();
        this.openLivesModal(opts);
      }
    });
    $('btn-lives-buy-one')?.addEventListener('click', () => {
      if (saveManager.buyOneLife()) {
        soundEngine.playSfx('bell');
        this.refreshResourceLabels();
        this.openLivesModal(opts);
      }
    });
    $('btn-lives-pass-2h')?.addEventListener('click', () => {
      if (saveManager.buyUnlimitedPass2h()) {
        soundEngine.playSfx('win');
        this.refreshResourceLabels();
        this.openLivesModal(opts);
      }
    });
    $('btn-lives-ad-one')?.addEventListener('click', () => {
      adManager.showRewardedAd(() => {
        saveManager.grantRewardedAdLife();
        soundEngine.playSfx('win');
        this.refreshResourceLabels();
        this.openLivesModal(opts);
      });
    });
  }

  openPauseModal() {
    this.isPaused = true;
    // Niv. 5+ : abandonner ou recommencer coûte la vie mise en jeu (affiché clairement sur le bouton)
    const lifeCost = this._lifeStake ? ' −1 ❤️' : '';
    this.openModal(i18n.t('pause_title'), '', [
      { label: i18n.t('resume'), cls: 'btn-gold-3s', onClick: () => { this.isPaused = false; this.closeModal(); } },
      { label: i18n.t('restart') + lifeCost, cls: 'btn-navy-3s', onClick: () => { this._lifeStake = false; this.startMission(this.sim.mission.id, this.isDailyRun); } },
      { label: i18n.t('back_port') + lifeCost, cls: 'btn-navy-3s', onClick: () => this.goPort() },
    ]);
  }

  // Chantier Naval : Paliers visibles (■ ■ ■ □ □ □ □ □) + Utilité réelle Saphirs (Amélioration Saphir + Coffre Royal)!
  openUpgradeModal() {
    const renderBody = () => {
      const rows = UPGRADE_DEFS.map((u) => {
        const lvl = saveManager.data.upgrades[u.key] || 1;
        const cost = saveManager.getUpgradeCost(u.key);
        const sCost = saveManager.getUpgradeSapphireCost(u.key);
        const canBuy = cost !== null && saveManager.data.gold >= cost;
        const canBuySapph = sCost !== null && saveManager.data.sapphires >= sCost;
        const label = i18n.t(`upg_${u.key}`);
        const pips = Array.from({ length: u.max }, (_, idx) => {
          const filled = idx < lvl;
          const isMile = idx === 2 || idx === 5 || idx === 7;
          return `<span class="tier-pip ${filled ? 'filled' : ''} ${isMile ? 'milestone' : ''}"></span>`;
        }).join('');

        return `
          <div class="modal-row-card">
            ${getUpgradeIconSvg(u.key)}
            <div class="modal-row-info">
              <div class="modal-row-title">${label}</div>
              <div class="modal-row-sub">${i18n.t('level_word')} ${lvl}/${u.max} · ${cost === null ? i18n.t('maxed') : `${u.deltaLabel} · ${cost} 🪙`}</div>
              <div class="tier-pips">${pips}</div>
            </div>
            <div class="upg-btn-stack">
              <button type="button" class="btn-3slice btn-gold-3s btn-compact-upg" data-upg="${u.key}" ${canBuy ? '' : 'disabled style="opacity:0.48"'}>
                <span class="b3-l"></span><span class="b3-m"><span class="txt-3d-dark-sub">${cost === null ? i18n.t('maxed') : i18n.t('upgrade_btn')}</span></span><span class="b3-r"></span>
              </button>
              ${sCost !== null ? `<button type="button" class="sapph-mini-btn" data-upg-sapph="${u.key}" ${canBuySapph ? '' : 'disabled'}>💎 ${sCost}</button>` : ''}
            </div>
          </div>
        `;
      }).join('');

      const canExchange = saveManager.data.sapphires >= SAPPHIRE_EXCHANGE.sapphires;
      const sapphPack = `
        <div class="modal-row-card" style="border-color:#5ecdf5">
          <div class="modal-row-info">
            <div class="modal-row-title">💎 ${i18n.t('sapph_exchange')}</div>
            <div class="modal-row-sub">${SAPPHIRE_EXCHANGE.sapphires} 💎 → +${SAPPHIRE_EXCHANGE.gold} 🪙</div>
          </div>
          <button type="button" class="sapph-mini-btn" id="btn-sapph-gold" ${canExchange ? '' : 'disabled'}>${SAPPHIRE_EXCHANGE.sapphires} 💎 → ${SAPPHIRE_EXCHANGE.gold} 🪙</button>
        </div>
      `;
      return rows + sapphPack;
    };

    this.openModal(i18n.t('shipyard'), renderBody(), [
      { label: i18n.t('close'), cls: 'btn-navy-3s', onClick: () => this.closeModal() },
    ]);

    const attach = () => {
      $('modal-body').querySelectorAll('[data-upg]').forEach((b) => {
        b.addEventListener('click', () => {
          if (saveManager.buyUpgrade(b.dataset.upg, false)) {
            soundEngine.playSfx('bell');
            this.refreshResourceLabels();
            this.refreshShipCard();
            $('modal-body').innerHTML = renderBody();
            attach();
          }
        });
      });
      $('modal-body').querySelectorAll('[data-upg-sapph]').forEach((b) => {
        b.addEventListener('click', () => {
          if (saveManager.buyUpgrade(b.dataset.upgSapph, true)) {
            soundEngine.playSfx('bell');
            this.refreshResourceLabels();
            this.refreshShipCard();
            $('modal-body').innerHTML = renderBody();
            attach();
          }
        });
      });
      const exBtn = $('btn-sapph-gold');
      if (exBtn) {
        exBtn.addEventListener('click', () => {
          if (saveManager.exchangeSapphiresForGold()) {
            soundEngine.playSfx('win');
            this.refreshResourceLabels();
            $('modal-body').innerHTML = renderBody();
            attach();
          }
        });
      }
    };
    attach();
  }

  // Équipage (avec Pouvoirs Uniques actifs) + Apparences (déblocables en Or OU Saphirs)
  openCrewAndSkinsModal(initialTab = 'crew') {
    let tab = initialTab;
    const render = () => {
      const tabsHtml = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:4px">
          <button type="button" class="zone-tab ${tab === 'crew' ? 'active' : ''}" data-tab="crew">${i18n.t('crew_btn')}</button>
          <button type="button" class="zone-tab ${tab === 'hulls' ? 'active' : ''}" data-tab="hulls">${i18n.t('tab_hulls')}</button>
          <button type="button" class="zone-tab ${tab === 'sails' ? 'active' : ''}" data-tab="sails">${i18n.t('tab_sails')}</button>
          <button type="button" class="zone-tab ${tab === 'flags' ? 'active' : ''}" data-tab="flags">${i18n.t('tab_flags')}</button>
        </div>
      `;

      let listHtml = '';
      if (tab === 'crew') {
        listHtml = CREW_ROSTER.map((c) => {
          const hired = saveManager.data.crewHired.includes(c.id);
          const canBuy = !hired && saveManager.data.gold >= c.cost;
          const canSapph = !hired && saveManager.data.sapphires >= c.sapphireCost;
          return `
            <div class="modal-row-card">
              ${getCrewIconSvg(c.id)}
              <div class="modal-row-info">
                <div class="modal-row-title">${i18n.t(c.roleKey)}</div>
                <div class="crew-power-tag">★ ${i18n.t(c.powerKey)}</div>
                <div class="modal-row-sub">${hired ? i18n.t('hired') : `${c.cost} 🪙 / ${c.sapphireCost} 💎`}</div>
              </div>
              <div class="upg-btn-stack">
                <button type="button" class="btn-3slice ${hired ? 'btn-navy-3s' : 'btn-gold-3s'} btn-compact-upg" data-hire="${c.id}" ${hired || !canBuy ? 'disabled style="opacity:0.65"' : ''}>
                  <span class="b3-l"></span><span class="b3-m"><span class="${hired ? 'txt-3d-gold-xs' : 'txt-3d-dark-sub'}">${hired ? i18n.t('hired') : i18n.t('hire')}</span></span><span class="b3-r"></span>
                </button>
                ${!hired ? `<button type="button" class="sapph-mini-btn" data-hire-sapph="${c.id}" ${canSapph ? '' : 'disabled'}>💎 ${c.sapphireCost}</button>` : ''}
              </div>
            </div>
          `;
        }).join('');
      } else {
        const map = {
          hulls: { list: HULL_SKINS, unlocked: saveManager.data.unlockedHulls, active: saveManager.data.activeHull, field: 'activeHull', uField: 'unlockedHulls', names: { royal_navy: 'skin_royal', crimson_corsair: 'skin_crimson', emerald_reef: 'skin_emerald', obsidian_gold: 'skin_obsidian' } },
          sails: { list: SAIL_SKINS, unlocked: saveManager.data.unlockedSails, active: saveManager.data.activeSail, field: 'activeSail', uField: 'unlockedSails', names: { cream_gold: 'sail_cream', scarlet_sun: 'sail_scarlet', azure_wind: 'sail_azure', storm_midnight: 'sail_storm' } },
          flags: { list: FLAG_SKINS, unlocked: saveManager.data.unlockedFlags, active: saveManager.data.activeFlag, field: 'activeFlag', uField: 'unlockedFlags', names: { compass_black: 'flag_compass', crimson_cross: 'flag_cross', emerald_crown: 'flag_crown', imperial_gold: 'flag_imperial' } },
        }[tab];

        listHtml = map.list.map((sk) => {
          const isUnlocked = map.unlocked.includes(sk.id);
          const isEquipped = map.active === sk.id;
          const canBuy = !isUnlocked && saveManager.data.gold >= sk.cost;
          const canSapph = !isUnlocked && sk.sapphireCost > 0 && saveManager.data.sapphires >= sk.sapphireCost;
          const btnTxt = isEquipped ? i18n.t('equipped') : isUnlocked ? i18n.t('equip') : `${sk.cost} 🪙`;
          return `
            <div class="modal-row-card">
              ${getSkinIconSvg(tab, sk)}
              <div class="modal-row-info">
                <div class="modal-row-title">${i18n.t(map.names[sk.id])}</div>
                <div class="modal-row-sub">${isEquipped ? i18n.t('equipped') : isUnlocked ? i18n.t('equip') : `${sk.cost} 🪙 / ${sk.sapphireCost} 💎`}</div>
              </div>
              <div class="upg-btn-stack">
                <button type="button" class="btn-3slice ${isEquipped ? 'btn-navy-3s' : 'btn-gold-3s'} btn-compact-upg" data-skin-tab="${tab}" data-skin-id="${sk.id}" ${isEquipped || (!isUnlocked && !canBuy) ? 'disabled style="opacity:0.65"' : ''}>
                  <span class="b3-l"></span><span class="b3-m"><span class="${isEquipped ? 'txt-3d-gold-xs' : 'txt-3d-dark-sub'}">${btnTxt}</span></span><span class="b3-r"></span>
                </button>
                ${!isUnlocked && sk.sapphireCost > 0 ? `<button type="button" class="sapph-mini-btn" data-skin-sapph="${sk.id}" ${canSapph ? '' : 'disabled'}>💎 ${sk.sapphireCost}</button>` : ''}
              </div>
            </div>
          `;
        }).join('');
      }
      return tabsHtml + listHtml;
    };

    const mount = () => {
      $('modal-body').innerHTML = render();
      $('modal-body').querySelectorAll('[data-tab]').forEach((t) => {
        t.addEventListener('click', () => { tab = t.dataset.tab; mount(); });
      });
      $('modal-body').querySelectorAll('[data-hire]').forEach((b) => {
        b.addEventListener('click', () => {
          if (saveManager.hireCrew(b.dataset.hire, false)) {
            soundEngine.playSfx('bell');
            this.refreshResourceLabels();
            this.refreshShipCard();
            mount();
          }
        });
      });
      $('modal-body').querySelectorAll('[data-hire-sapph]').forEach((b) => {
        b.addEventListener('click', () => {
          if (saveManager.hireCrew(b.dataset.hireSapph, true)) {
            soundEngine.playSfx('bell');
            this.refreshResourceLabels();
            this.refreshShipCard();
            mount();
          }
        });
      });
      const unlockSkin = (skId, withSapph) => {
        const list = tab === 'hulls' ? HULL_SKINS : tab === 'sails' ? SAIL_SKINS : FLAG_SKINS;
        const uKey = tab === 'hulls' ? 'unlockedHulls' : tab === 'sails' ? 'unlockedSails' : 'unlockedFlags';
        const aKey = tab === 'hulls' ? 'activeHull' : tab === 'sails' ? 'activeSail' : 'activeFlag';
        const item = list.find((x) => x.id === skId);
        if (!item) return;
        if (!saveManager.data[uKey].includes(skId)) {
          if (withSapph) {
            if (saveManager.data.sapphires < item.sapphireCost) return;
            saveManager.data.sapphires -= item.sapphireCost;
          } else {
            if (saveManager.data.gold < item.cost) return;
            saveManager.data.gold -= item.cost;
          }
          saveManager.data[uKey].push(skId);
        }
        saveManager.data[aKey] = skId;
        saveManager.save();
        soundEngine.playSfx('bell');
        this.refreshResourceLabels();
        this.harborShip3D.refreshCustomization(saveManager.data);
        mount();
      };
      $('modal-body').querySelectorAll('[data-skin-id]').forEach((b) => {
        b.addEventListener('click', () => unlockSkin(b.dataset.skinId, false));
      });
      $('modal-body').querySelectorAll('[data-skin-sapph]').forEach((b) => {
        b.addEventListener('click', () => unlockSkin(b.dataset.skinSapph, true));
      });
    };

    this.openModal(i18n.t('crew_btn'), '', [{ label: i18n.t('close'), cls: 'btn-navy-3s', onClick: () => this.closeModal() }]);
    mount();
  }

  // Vrai Défi du Jour à modificateur quotidien & série active (`dailyStreak`)
  openDailyChallengeModal() {
    const mod = getTodayDailyModifier();
    const done = saveManager.hasCompletedDailyToday();
    const streak = saveManager.data.dailyStreak || 0;
    const all = getAllMissions();
    const mIdx = Math.min(all.length - 1, Math.max(0, (saveManager.data.highestUnlockedMission || 1) - 1));
    const targetM = all[mIdx];

    const body = `
      <div class="modal-row-card" style="border-color:#ffd75f">
        <div class="modal-row-info">
          <div class="modal-row-title">⚓ ${i18n.t(mod.nameKey)}</div>
          <div class="modal-row-sub">${i18n.t(mod.descKey)}</div>
        </div>
        <strong class="txt-3d-gold-sm">🔥 ${streak}</strong>
      </div>
      <div class="modal-row-card">
        <span class="modal-row-title">${i18n.t('daily_streak_lbl')}</span>
        <strong class="txt-3d-gold-sm">+${mod.bonusGold} 🪙 · +${mod.bonusSapphires} 💎</strong>
      </div>
      ${done ? `<div class="playlist-subtitle-note"><span>✓ ${i18n.t('claimed')}</span></div>` : ''}
    `;

    this.openModal(i18n.t('daily_challenge'), body, [
      { label: i18n.t('set_sail'), cls: 'btn-gold-3s', onClick: () => this.startMission(targetM.id, true) },
      { label: i18n.t('close'), cls: 'btn-navy-3s', onClick: () => this.closeModal() },
    ]);
  }

  // 3 Contrats Quotidiens avec récompenses Or + Saphirs
  openContractsModal() {
    saveManager.ensureDailyContractsFresh();
    const render = () => {
      const cState = saveManager.data.dailyContracts;
      return DAILY_CONTRACT_DEFS.map((c) => {
        const prog = cState.progress[c.id] || 0;
        const claimed = Boolean(cState.claimed[c.id]);
        const ready = prog >= c.target && !claimed;
        return `
          <div class="modal-row-card" style="${ready ? 'border-color:#ffd75f' : ''}">
            <div class="modal-row-info">
              <div class="modal-row-title">${i18n.t(c.titleKey)}</div>
              <div class="modal-row-sub">${frac(prog, c.target)} · +${c.gold} 🪙 · +${c.sapphires} 💎</div>
            </div>
            <button type="button" class="btn-3slice ${ready ? 'btn-gold-3s' : 'btn-navy-3s'} btn-compact-upg" data-claim-c="${c.id}" ${ready ? '' : 'disabled style="opacity:0.55"'}>
              <span class="b3-l"></span><span class="b3-m"><span class="${ready ? 'txt-3d-dark-sub' : 'txt-3d-gold-xs'}">${claimed ? '✓' : i18n.t('claim')}</span></span><span class="b3-r"></span>
            </button>
          </div>
        `;
      }).join('');
    };

    const mount = () => {
      $('modal-body').innerHTML = render();
      $('modal-body').querySelectorAll('[data-claim-c]').forEach((b) => {
        b.addEventListener('click', () => {
          if (saveManager.claimContract(b.dataset.claimC)) {
            soundEngine.playSfx('win');
            this.refreshResourceLabels();
            mount();
          }
        });
      });
    };
    this.openModal(i18n.t('contracts_title'), '', [{ label: i18n.t('close'), cls: 'btn-navy-3s', onClick: () => this.closeModal() }]);
    mount();
  }

  openPlaylistModal() {
    const availCount = AVAILABLE_MUSIC_FILES.size;
    const isPlayingAudio = soundEngine.audioEl && !soundEngine.audioEl.paused;
    const rows = TRACK_CATALOG.map((t) => {
      const avail = AVAILABLE_MUSIC_FILES.has(t.file);
      const isCur = soundEngine.currentTrack?.id === t.id;
      const title = i18n.lang === 'fr-FR' ? t.titleFr : t.titleEn;
      const actionCtrl = avail
        ? `<button type="button" class="btn-3slice btn-gold-3s btn-compact" style="min-width:54px" data-track="${t.id}" aria-label="${title}">
             <span class="b3-l"></span><span class="b3-m"><span class="txt-3d-dark-sub">${isCur && isPlayingAudio ? '❚❚' : '▶'}</span></span><span class="b3-r"></span>
           </button>`
        : `<span class="playlist-note-badge" aria-hidden="true">♪</span>`;
      return `
        <div class="modal-row-card">
          <div class="modal-row-info">
            <div class="modal-row-title">${t.num}. ${title} ${isCur ? '♪' : ''}</div>
            <div class="modal-row-sub">${t.mood}</div>
          </div>
          ${actionCtrl}
        </div>
      `;
    }).join('');

    const note = `
      <div class="playlist-subtitle-note">
        <span style="color:#ffd866;font-size:16px">♪</span>
        <span>${availCount > 0 ? i18n.t('music_note') : i18n.t('music_pending')}</span>
      </div>
    `;
    this.openModal(i18n.t('playlist'), note + rows, [
      { label: i18n.t('close'), cls: 'btn-navy-3s', onClick: () => this.closeModal() },
    ]);
    $('modal-body').querySelectorAll('[data-track]').forEach((b) => {
      b.addEventListener('click', () => {
        soundEngine.unlockAndStart(1, false);
        if (soundEngine.currentTrack?.id === b.dataset.track && soundEngine.musicEl && !soundEngine.musicEl.paused) {
          soundEngine.musicEl.pause();
        } else {
          soundEngine.playTrackById(b.dataset.track);
        }
        this.openPlaylistModal();
      });
    });
  }

  openGiftModal() {
    const can = saveManager.canClaimDailyGift();
    const curDay = (saveManager.data.giftStreak % 7) + 1;
    const grid = DAILY_GIFTS.map((g) => {
      const active = g.day === curDay && can;
      const done = g.day < curDay || (!can && g.day === curDay);
      return `
        <div class="modal-row-card" style="${active ? 'border-color:#ffd75f' : ''}">
          <span class="modal-row-title">${i18n.t('day_word')} ${g.day}</span>
          <span class="modal-row-sub">+${g.gold} 🪙 · +${g.sapphires} 💎</span>
          <span class="txt-3d-gold-xs">${done ? '✓' : active ? '★' : ''}</span>
        </div>
      `;
    }).join('');

    const btns = [];
    if (can) {
      btns.push({
        label: i18n.t('claim'),
        cls: 'btn-gold-3s',
        onClick: () => {
          saveManager.claimDailyGift();
          soundEngine.playSfx('win');
          this.refreshResourceLabels();
          this.openGiftModal();
        },
      });
    }
    btns.push({ label: i18n.t('close'), cls: 'btn-navy-3s', onClick: () => this.closeModal() });
    this.openModal(i18n.t('gift_title'), grid, btns);
  }

  openSettingsModal() {
    const langs = i18n.getLanguageList();
    const curLangObj = langs.find((l) => l.code === i18n.lang) || langs[0];
    const langGrid = langs.map((l) => `
      <button type="button" class="lang-chip ${l.code === i18n.lang ? 'active' : ''}" data-lang="${l.code}">${l.name}</button>
    `).join('');

    const body = `
      <div class="modal-row-card">
        <span class="modal-row-title">${i18n.t('vol_music')}</span>
        <input id="rng-music" class="custom-range" type="range" min="0" max="100" value="${Math.round((saveManager.data.musicVolume ?? 0.52) * 100)}" />
      </div>
      <div class="modal-row-card">
        <span class="modal-row-title">${i18n.t('vol_ocean')}</span>
        <input id="rng-ocean" class="custom-range" type="range" min="0" max="100" value="${Math.round((saveManager.data.oceanVolume ?? 0.45) * 100)}" />
      </div>
      <div class="modal-row-card">
        <span class="modal-row-title">${i18n.t('vol_sfx')}</span>
        <input id="rng-sfx" class="custom-range" type="range" min="0" max="100" value="${Math.round((saveManager.data.sfxVolume ?? 0.78) * 100)}" />
      </div>
      <div class="lang-dropdown-wrap">
        <div class="lang-dropdown-label">${i18n.t('language_label')}</div>
        <button id="btn-lang-dropdown" class="lang-dropdown-trigger" type="button" aria-expanded="false">
          <span class="lang-trigger-left"><span>🧭</span><span id="lang-active-name">${curLangObj.name}</span></span>
          <span class="lang-trigger-right">
            <span class="lang-count-badge">${langs.length} / ${langs.length}</span>
            <span class="lang-caret">▾</span>
          </span>
        </button>
        <div id="lang-dropdown-panel" class="lang-dropdown-panel collapsed">${langGrid}</div>
      </div>
      ${isGamePixMode() ? '' : `<div style="text-align:center;margin-top:6px"><a href="confidentialite.html" target="_blank" style="color:#ffd875;font-size:12px">${i18n.t('privacy_link')}</a></div>`}
    `;

    this.openModal(i18n.t('settings'), body, [
      { label: i18n.t('close'), cls: 'btn-gold-3s', onClick: () => this.closeModal() },
    ]);

    $('rng-music').addEventListener('input', (e) => {
      saveManager.data.musicVolume = Number(e.target.value) / 100;
      saveManager.data.musicMuted = saveManager.data.musicVolume <= 0.01;
      saveManager.save();
      soundEngine.applyVolumes();
    });
    $('rng-ocean').addEventListener('input', (e) => {
      saveManager.data.oceanVolume = Number(e.target.value) / 100;
      saveManager.data.oceanMuted = saveManager.data.oceanVolume <= 0.01;
      saveManager.save();
      soundEngine.applyVolumes();
    });
    $('rng-sfx').addEventListener('input', (e) => {
      saveManager.data.sfxVolume = Number(e.target.value) / 100;
      saveManager.data.sfxMuted = saveManager.data.sfxVolume <= 0.01;
      saveManager.save();
    });

    const trig = $('btn-lang-dropdown');
    const panel = $('lang-dropdown-panel');
    trig.addEventListener('click', () => {
      soundEngine.playSfx('click');
      const isOpen = !panel.classList.contains('collapsed');
      panel.classList.toggle('collapsed', isOpen);
      trig.classList.toggle('open', !isOpen);
      trig.setAttribute('aria-expanded', String(!isOpen));
    });

    $('modal-body').querySelectorAll('[data-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        soundEngine.playSfx('click');
        saveManager.data.language = b.dataset.lang;
        saveManager.save();
        i18n.setLanguage(b.dataset.lang);
        this.applyTranslations();
        this.openSettingsModal();
      });
    });
  }

  openAgeModal() {
    const body = `<p style="text-align:center;line-height:1.45">${i18n.t('age_desc')}</p>`;
    this.openModal(i18n.t('age_title'), body, [
      {
        label: i18n.t('age_under13'),
        cls: 'btn-navy-3s',
        onClick: async () => {
          saveManager.data.ageGroup = 'under13';
          saveManager.data.gdprConsent = 'non_personalized';
          saveManager.save();
          await adManager.init();
          this.closeModal();
        },
      },
      {
        label: i18n.t('age_plus13'),
        cls: 'btn-gold-3s',
        onClick: () => {
          saveManager.data.ageGroup = 'plus13';
          saveManager.save();
          this.openGdprModal();
        },
      },
    ]);
  }

  openGdprModal() {
    const body = `<p style="text-align:center;line-height:1.45">${i18n.t('gdpr_desc')}</p>`;
    this.openModal(i18n.t('gdpr_title'), body, [
      {
        label: i18n.t('gdpr_pers'),
        cls: 'btn-gold-3s',
        onClick: async () => {
          saveManager.data.gdprConsent = 'personalized';
          saveManager.save();
          await adManager.init();
          this.closeModal();
        },
      },
      {
        label: i18n.t('gdpr_nonpers'),
        cls: 'btn-navy-3s',
        onClick: async () => {
          saveManager.data.gdprConsent = 'non_personalized';
          saveManager.save();
          await adManager.init();
          this.closeModal();
        },
      },
    ]);
  }
}

// Ajustement automatique : un libellé trop long pour sa plaque réduit sa taille (jamais coupé, jamais « … »),
// dans les 31 langues et sur tous les écrans.
const FIT_IDS = new Set(['hud-enemy-name', 'hud-player-name', 'hud-mission-title', 'hud-mission-sub', 'txt-pirate-action']);
function fitTextToBox(el, minPx = el && el.classList && el.classList.contains('medallion-caption') ? 7.2 : 8) {
  if (!el || !el.isConnected) return;
  // Rien à refaire si le texte et la largeur n'ont pas changé (aucun recalcul de mise en page inutile)
  const sig = `${el.textContent}|${el.clientWidth}`;
  if (el._f52Sig === sig) return;
  el._f52Sig = sig;
  el.style.fontSize = '';
  const w = el.clientWidth;
  if (w < 4) return;
  let size = parseFloat(getComputedStyle(el).fontSize) || 10;
  let guard = 0;
  while (el.scrollWidth > w + 0.5 && size > minPx && guard++ < 40) {
    size -= 0.5;
    el.style.fontSize = `${size}px`;
  }
}
function fitAllLabels() {
  document.querySelectorAll('.hud-plate-lbl, .medallion-caption, .hud-obj-title, .hud-obj-sub, #txt-pirate-action').forEach((el) => fitTextToBox(el));
}
window.addEventListener('resize', () => setTimeout(fitAllLabels, 60));

const app = new CorsairesApp();
app.init();
