/**
 * Moteur physique, chorégraphique & gameplay V2.2 — « Le Cirque du Dernier Fil »
 *
 * Nouveautés V2.2 :
 *  - Conservation intégrale de la barre ROUGE — VERT — ROUGE (séries 1..4 curseurs + centre PARFAIT)
 *  - Enjeu réel « 3 Fils d'Or » : 3 ratés dans le rouge = le filet retient le duo -> Écran Défaite !
 *  - 4 Galas / Numéros jouables très variés dès la V2.2 :
 *      1) Gala Classique (« Passe-moi la Lune ») : Étoiles dorées + Salto en vol
 *      2) Cerceaux de Feu (« L'Anneau de Braise ») : Cerceaux enflammés à traverser + Salto de feu
 *      3) Duo Synchronisé (« Le Souffle de Venise ») : Rafales de vent décalant la zone verte + séries 2..4
 *      4) Finale sous Projecteurs (« Grand Gala Royal ») : Projecteur tournant ×2 + Cerceaux + Vent + 4 curseurs
 *  - Vraie animation de salto groupé (tuckAmount) transmise au squelette articulé 14 joints
 *  - Public vivant (audienceExcitement, audienceMood, confettis) synchronisé avec chaque figure !
 */

import { WORLD } from '../core/config.js';
import { soundEngine } from '../audio/soundEngine.js';

export const PLAY_STATE = {
  SUSPENDED: 'SUSPENDED',
  FLYING: 'FLYING',
  TRANSFER: 'TRANSFER',
  ROLE_SWAP: 'ROLE_SWAP',
  NET_FALL: 'NET_FALL',
  SALUT_FINALE: 'SALUT_FINALE',
  DEFEAT: 'DEFEAT',
};

const TRAPEZES_DEF = [
  { id: 'A', anchorX: 145, anchorY: WORLD.anchorY, length: 242, maxAmp: 0.40, freq: 2.55, phase: -0.75 },
  { id: 'B', anchorX: 368, anchorY: WORLD.anchorY, length: 234, maxAmp: 0.40, freq: 2.55, phase: 2.15 },
  { id: 'C', anchorX: 590, anchorY: WORLD.anchorY, length: 242, maxAmp: 0.40, freq: 2.55, phase: -0.75 },
  { id: 'D', anchorX: 812, anchorY: WORLD.anchorY, length: 234, maxAmp: 0.40, freq: 2.55, phase: 2.15 },
];

const PLATFORM_DEF = {
  x: 1004,
  y: 404,
  width: 164,
  catchHandX: 932,
  catchHandY: 326,
  standAlmaX: 974,
  standNinoX: 1030,
};

const BASE_STEPS = [
  {
    index: 0,
    type: 'CATCH_PARTNER',
    figureKey: 'figCatch',
    flyer: 'alma',
    catcher: 'nino',
    flyerTrap: 'A',
    catcherTrap: 'B',
    nextTrapAfterTransfer: 'C',
    flyerFacing: 1,
    catcherFacing: -1,
    camCenter: 268,
    nextCamCenter: 478,
    arcCenterX: 256,
    arcApexY: 224,
  },
  {
    index: 1,
    type: 'CATCH_PARTNER',
    figureKey: 'figTransferAir',
    flyer: 'nino',
    catcher: 'alma',
    flyerTrap: 'B',
    catcherTrap: 'C',
    nextTrapAfterTransfer: 'D',
    flyerFacing: 1,
    catcherFacing: -1,
    camCenter: 478,
    nextCamCenter: 700,
    arcCenterX: 478,
    arcApexY: 205,
  },
  {
    index: 2,
    type: 'CATCH_PARTNER',
    figureKey: 'figInverted',
    flyer: 'alma',
    catcher: 'nino',
    flyerTrap: 'C',
    catcherTrap: 'D',
    nextTrapAfterTransfer: 'PLATFORM',
    flyerFacing: 1,
    catcherFacing: -1,
    camCenter: 700,
    nextCamCenter: 874,
    arcCenterX: 700,
    arcApexY: 196,
  },
  {
    index: 3,
    type: 'CATCH_PLATFORM_PARTNER',
    figureKey: 'figFinalVol',
    flyer: 'nino',
    catcher: 'alma',
    flyerTrap: 'D',
    catcherTrap: 'PLATFORM',
    nextTrapAfterTransfer: 'SALUT',
    flyerFacing: 1,
    catcherFacing: -1,
    camCenter: 874,
    nextCamCenter: 888,
    arcCenterX: 872,
    arcApexY: 208,
  },
];

// Les 4 Galas jouables de la V2.2 (chacun avec sa propre signature visuelle et mécanique !)
export const ACTS_DEF = [
  {
    id: 0,
    slug: 'gala-classique',
    number: 1,
    theme: 'moon',
    titleKey: 'act1Title',
    typeKey: 'act1Type',
    goalKey: 'act1Goal',
    descKey: 'act1Desc',
    hasWind: false,
    hasSpotlight: false,
    hasFireHoops: false,
    steps: [
      { comboSteps: 1, greenWidth: 0.34, cursorSpeed: 0.78, stars: 1, fireHoop: false },
      { comboSteps: 2, greenWidth: 0.27, cursorSpeed: 0.98, stars: 2, fireHoop: false },
      { comboSteps: 3, greenWidth: 0.23, cursorSpeed: 1.18, stars: 2, fireHoop: false },
      { comboSteps: 3, greenWidth: 0.20, cursorSpeed: 1.32, stars: 2, fireHoop: false },
    ],
    goalCheck: (eng) => eng.starsCollected >= 4 || eng.saltosCount >= 1,
  },
  {
    id: 1,
    slug: 'cerceaux-feu',
    number: 2,
    theme: 'fire',
    titleKey: 'act2Title',
    typeKey: 'act2Type',
    goalKey: 'act2Goal',
    descKey: 'act2Desc',
    hasWind: false,
    hasSpotlight: false,
    hasFireHoops: true,
    steps: [
      { comboSteps: 2, greenWidth: 0.30, cursorSpeed: 0.90, stars: 1, fireHoop: true, hoopOsc: 0 },
      { comboSteps: 2, greenWidth: 0.26, cursorSpeed: 1.06, stars: 1, fireHoop: true, hoopOsc: 14 },
      { comboSteps: 3, greenWidth: 0.22, cursorSpeed: 1.24, stars: 2, fireHoop: true, hoopOsc: 18 },
      { comboSteps: 3, greenWidth: 0.19, cursorSpeed: 1.38, stars: 2, fireHoop: true, hoopOsc: 20 },
    ],
    goalCheck: (eng) => eng.hoopsCleared >= 3,
  },
  {
    id: 2,
    slug: 'duo-synchronise',
    number: 3,
    theme: 'wind',
    titleKey: 'act3Title',
    typeKey: 'act3Type',
    goalKey: 'act3Goal',
    descKey: 'act3Desc',
    hasWind: true,
    hasSpotlight: false,
    hasFireHoops: false,
    steps: [
      { comboSteps: 2, greenWidth: 0.28, cursorSpeed: 0.96, stars: 2, fireHoop: false, windAmp: 0.14 },
      { comboSteps: 3, greenWidth: 0.25, cursorSpeed: 1.12, stars: 2, fireHoop: false, windAmp: 0.18 },
      { comboSteps: 3, greenWidth: 0.22, cursorSpeed: 1.26, stars: 2, fireHoop: false, windAmp: 0.20 },
      { comboSteps: 4, greenWidth: 0.19, cursorSpeed: 1.38, stars: 3, fireHoop: false, windAmp: 0.22 },
    ],
    goalCheck: (eng) => eng.saltosCount >= 2 || eng.starsCollected >= 6,
  },
  {
    id: 3,
    slug: 'finale-projecteurs',
    number: 4,
    theme: 'royal',
    titleKey: 'act4Title',
    typeKey: 'act4Type',
    goalKey: 'act4Goal',
    descKey: 'act4Desc',
    hasWind: true,
    hasSpotlight: true,
    hasFireHoops: true,
    steps: [
      { comboSteps: 2, greenWidth: 0.28, cursorSpeed: 1.02, stars: 1, fireHoop: true, hoopOsc: 12, windAmp: 0.10 },
      { comboSteps: 3, greenWidth: 0.24, cursorSpeed: 1.18, stars: 2, fireHoop: true, hoopOsc: 16, windAmp: 0.14 },
      { comboSteps: 4, greenWidth: 0.21, cursorSpeed: 1.30, stars: 2, fireHoop: true, hoopOsc: 18, windAmp: 0.16 },
      { comboSteps: 4, greenWidth: 0.18, cursorSpeed: 1.44, stars: 3, fireHoop: true, hoopOsc: 16, windAmp: 0.18 },
    ],
    goalCheck: (eng) => eng.spotlightBonusCount >= 2 && eng.hoopsCleared >= 2,
  },
];

// Extension V3 — 100 Numéros jouables de la Grande Tournée Mondiale (N°5 à N°100)
const TOUR_CITIES = [
  'Montmartre', 'Venise', 'Prague', 'Vienne', 'Florence',
  'Lyon', 'Séville', 'Budapest', 'Bruges', 'Monte-Carlo',
];
const TOUR_THEMES = ['moon', 'fire', 'wind', 'royal'];
const TOUR_ADJECTIVES = [
  'Étoile', 'Flamme', 'Brise', 'Couronne', 'Velours',
  'Lanterne', 'Aurore', 'Mirage', 'Saphir', 'Apothéose',
];

for (let i = 4; i < 100; i++) {
  const num = i + 1;
  const city = TOUR_CITIES[Math.floor(i / 10) % TOUR_CITIES.length];
  const adj = TOUR_ADJECTIVES[i % TOUR_ADJECTIVES.length];
  const theme = TOUR_THEMES[i % TOUR_THEMES.length];
  const tier = Math.floor(i / 10); // 0..9 progression douce en dents de scie
  const saw = i % 4; // respiration rythmique
  const hasFireHoops = theme === 'fire' || theme === 'royal' || (num % 3 === 0);
  const hasWind = theme === 'wind' || theme === 'royal' || (num % 4 === 2);
  const hasSpotlight = theme === 'royal' || (num % 5 === 0);

  const baseSpeed = Math.min(1.52, 0.86 + tier * 0.055 + saw * 0.04);
  const baseGreen = Math.max(0.15, 0.30 - tier * 0.012 - saw * 0.008);
  const steps = [0, 1, 2, 3].map((sIdx) => ({
    comboSteps: Math.min(4, 1 + Math.floor((sIdx + (tier >= 2 ? 1 : 0) + (saw >= 2 ? 1 : 0)) / 1.5)),
    greenWidth: Math.max(0.14, +(baseGreen - sIdx * 0.025).toFixed(3)),
    cursorSpeed: +(baseSpeed + sIdx * 0.13).toFixed(2),
    stars: sIdx < 2 ? 2 : 3,
    fireHoop: hasFireHoops && (sIdx >= (theme === 'fire' ? 0 : 1)),
    hoopOsc: hasFireHoops ? Math.min(24, 8 + tier * 1.4 + sIdx * 3) : 0,
    windAmp: hasWind ? Math.min(0.24, 0.10 + tier * 0.012 + sIdx * 0.02) : 0,
  }));

  const goalType = hasSpotlight && hasFireHoops ? 'royal' : (hasFireHoops ? 'fire' : (hasWind ? 'wind' : 'moon'));
  ACTS_DEF.push({
    id: i,
    slug: `gala-${num}-${city.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
    number: num,
    theme,
    city,
    titleKey: goalType === 'fire' ? 'act2Title' : (goalType === 'wind' ? 'act3Title' : (goalType === 'royal' ? 'act4Title' : 'act1Title')),
    typeKey: goalType === 'fire' ? 'act2Type' : (goalType === 'wind' ? 'act3Type' : (goalType === 'royal' ? 'act4Type' : 'act1Type')),
    goalKey: goalType === 'fire' ? 'act2Goal' : (goalType === 'wind' ? 'act3Goal' : (goalType === 'royal' ? 'act4Goal' : 'act1Goal')),
    descKey: goalType === 'fire' ? 'act2Desc' : (goalType === 'wind' ? 'act3Desc' : (goalType === 'royal' ? 'act4Desc' : 'act1Desc')),
    hasWind,
    hasSpotlight,
    hasFireHoops,
    steps,
    goalCheck:
      goalType === 'royal'
        ? (eng) => eng.spotlightBonusCount >= 2 && eng.hoopsCleared >= 2
        : goalType === 'fire'
          ? (eng) => eng.hoopsCleared >= 2
          : goalType === 'wind'
            ? (eng) => eng.saltosCount >= 1 || eng.starsCollected >= 5
            : (eng) => eng.starsCollected >= 4 || eng.saltosCount >= 1,
  });
}

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export class CirqueActEngine {
  constructor(settings, actIndex = 0) {
    this.settings = settings;
    this.actIndex = clamp(actIndex, 0, ACTS_DEF.length - 1);
    this.reset(this.actIndex);
  }

  updateSettings(settings) {
    this.settings = settings;
  }

  getActDef() {
    return ACTS_DEF[this.actIndex] || ACTS_DEF[0];
  }

  reset(actIndex = this.actIndex) {
    this.actIndex = clamp(actIndex, 0, ACTS_DEF.length - 1);
    const act = this.getActDef();

    this.time = 0;
    this.actElapsed = 0;
    this.stepIndex = 0;
    this.state = PLAY_STATE.SUSPENDED;
    this.pointerHeld = false;

    // Enjeu réel V2.2 : 3 Fils d'Or !
    this.maxThreads = 3;
    this.goldenThreads = 3;
    this.threadBreakTimer = 0;

    // Barre de timing Rouge — Vert — Rouge + séries de N curseurs
    this.gaugePos = 0.12;
    this.gaugeDir = 1;
    this.greenCenter = 0.5;
    this.comboDone = 0;
    this.comboPerfects = 0;
    this.comboInputCooldown = 0;
    this.gaugeFlash = { type: null, timer: 0 };

    // Vent dynamique & Projecteur tournant (selon le gala)
    this.windStrength = 0;
    this.spotlightX = 280;
    this.spotlightOnFlyer = false;
    this.spotlightBonusCount = 0;

    // Vol guidé / salto / cerceaux de feu / étoiles dorées
    this.flightOutcome = null;
    this.flightT = 0;
    this.flightDuration = 0.68;
    this.flightStartPos = { x: 0, y: 0 };
    this.flightArcHeight = 110;
    this.flightSpins = 0;
    this.flightWasPerfect = false;
    this.flightWasCombo = false;
    this.saltoWindowActive = false;
    this.saltoPerformed = false;
    this.saltoTriggerT = 0;
    this.missSide = null;
    this.comboBoostTimer = 0;

    // Statistiques & objectifs du numéro
    this.score = 0;
    this.fallsCount = 0;
    this.catchesCount = 0;
    this.perfectCount = 0;
    this.saltosCount = 0;
    this.starsCollected = 0;
    this.hoopsCleared = 0;

    // Objets interactifs de la piste courante
    this.aerialStars = [];
    this.fireHoop = null;

    // Réactions du public vivant + confettis
    this.audienceExcitement = 0.25;
    this.audienceMood = 'WATCH'; // WATCH | CHEER | GASP | OVATION
    this.audienceWaveTimer = 0;
    this.confetti = [];

    this.trapezes = {};
    for (const def of TRAPEZES_DEF) {
      this.trapezes[def.id] = {
        ...def,
        angle: 0,
        angVel: 0,
        ropeStretch: 0,
        stretchVel: 0,
        barX: def.anchorX,
        barY: def.anchorY + def.length,
        extraWeight: 0,
      };
    }

    this.platform = { ...PLATFORM_DEF };
    this.alma = this._createArtist('alma', 1);
    this.nino = this._createArtist('nino', -1);

    this.activeFlyerId = 'alma';
    this.ribbonFrom = null;
    this.ribbonTo = null;
    this.ribbonAnimT = 1;

    this.cameraX = 268;
    this.targetCameraX = 268;
    this.cameraShake = 0;

    this.transferTimer = 0;
    this.transferDuration = 1.42;
    this.transferPhase = 'SWING_TO_TARGET';

    this.roleSwapTimer = 0;
    this.roleSwapDuration = 0.85;

    this.netFallTimer = 0;
    this.netImpactX = 320;
    this.netDeflect = 0;
    this.netDeflectVel = 0;
    this.canResumeFromNet = false;

    this.salutTimer = 0;
    this.salutDone = false;
    this.defeatDone = false;

    this.feedback = { textKey: null, tone: 'gold', timer: 0 };
    this.chalkBurst = [];
    this.moonSway = 0;
    this.theme = act.theme;

    this._setupStep(0, true);
  }

  _createArtist(id, facing) {
    const scarfNodes = [];
    for (let i = 0; i < 9; i++) {
      scarfNodes.push({ x: 140 - i * 8, y: 280 + i * 2, ox: 140 - i * 8, oy: 280 + i * 2 });
    }
    return {
      id,
      facing,
      mode: 'BAR_HOLD',
      trapId: null,
      x: 138,
      y: 300,
      vx: 0,
      vy: 0,
      rot: 0,
      angVel: 0,
      flipAngle: 0,
      tuckAmount: 0,
      reachExtend: 0,
      gripClosed: 1,
      scarfNodes,
      handL: { x: 130, y: 284 },
      handR: { x: 146, y: 284 },
      shoulderMid: { x: 138, y: 318 },
      hipMid: { x: 138, y: 356 },
    };
  }

  getCurrentStep() {
    const idx = Math.min(this.stepIndex, BASE_STEPS.length - 1);
    const base = BASE_STEPS[idx];
    const act = this.getActDef();
    const actStep = act.steps[idx] || act.steps[act.steps.length - 1];
    return { ...base, ...actStep };
  }

  getTotalSteps() {
    return BASE_STEPS.length;
  }

  _setupStep(idx, initial = false) {
    this.stepIndex = idx;
    const step = this.getCurrentStep();
    this.activeFlyerId = step.flyer;
    const flyer = this[step.flyer];
    const catcher = this[step.catcher];

    this.state = PLAY_STATE.SUSPENDED;
    this.comboDone = 0;
    this.comboPerfects = 0;
    this.comboInputCooldown = 0.08;
    this.comboBoostTimer = 0;
    this.gaugePos = 0.10;
    this.gaugeDir = 1;
    this.flightOutcome = null;
    this.flightT = 0;
    this.saltoWindowActive = false;
    this.saltoPerformed = false;
    this.missSide = null;

    flyer.mode = 'BAR_HOLD';
    flyer.trapId = step.flyerTrap;
    flyer.facing = step.flyerFacing;
    flyer.reachExtend = 0;
    flyer.gripClosed = 1;
    flyer.vx = 0;
    flyer.vy = 0;
    flyer.flipAngle = 0;
    flyer.tuckAmount = 0;

    if (step.catcherTrap === 'PLATFORM') {
      catcher.mode = 'PLATFORM_CATCHER';
      catcher.trapId = null;
      catcher.facing = step.catcherFacing;
      catcher.reachExtend = 0.85;
      catcher.gripClosed = 0;
      catcher.flipAngle = 0;
      catcher.tuckAmount = 0;
    } else {
      catcher.mode = 'CATCHER_HANG';
      catcher.trapId = step.catcherTrap;
      catcher.facing = step.catcherFacing;
      catcher.reachExtend = 0.9;
      catcher.gripClosed = 0;
      catcher.flipAngle = 0;
      catcher.tuckAmount = 0;
    }

    const fTrap = this.trapezes[step.flyerTrap];
    if (initial) {
      fTrap.phase = -0.65;
    }
    if (step.catcherTrap !== 'PLATFORM') {
      const cTrap = this.trapezes[step.catcherTrap];
      cTrap.extraWeight = 0;
      cTrap.phase = fTrap.phase + Math.PI - 0.24;
    }

    this.targetCameraX = step.camCenter;
    if (initial) {
      this.cameraX = step.camCenter;
    }

    // Générer les étoiles dorées & le cerceau enflammé pour ce saut !
    this._spawnStepProps(step);
    this._syncPositions();
  }

  _spawnStepProps(step) {
    this.aerialStars = [];
    const starCount = step.stars || 1;
    for (let i = 0; i < starCount; i++) {
      const u = starCount === 1 ? 0.5 : (starCount === 2 ? (i === 0 ? 0.36 : 0.64) : (0.28 + i * 0.22));
      this.aerialStars.push({
        u,
        x: step.arcCenterX + (u - 0.5) * 140,
        y: step.arcApexY + Math.abs(u - 0.5) * 44,
        collected: false,
        pulsePhase: i * 1.4,
      });
    }

    if (step.fireHoop) {
      this.fireHoop = {
        x: step.arcCenterX,
        baseY: step.arcApexY + 12,
        y: step.arcApexY + 12,
        radius: 46,
        oscAmp: step.hoopOsc || 0,
        cleared: false,
        igniteTimer: 0,
      };
    } else {
      this.fireHoop = null;
    }
  }

  getTimingGaugeInfo() {
    const step = this.getCurrentStep();
    const comfort = Boolean(this.settings?.comfortMode);
    const baseGreen = step.greenWidth;
    const greenWidth = clamp(comfort ? baseGreen * 1.30 : baseGreen, 0.14, 0.58);
    const greenHalf = greenWidth * 0.5;

    // Centre dynamique (se déplace avec les rafales de vent sur les Galas Vent/Royal !)
    const center = clamp(this.greenCenter, greenHalf + 0.08, 1 - greenHalf - 0.08);
    const greenMin = center - greenHalf;
    const greenMax = center + greenHalf;
    const perfectHalf = greenHalf * 0.30;
    const perfectMin = center - perfectHalf;
    const perfectMax = center + perfectHalf;

    const comboAccel = 1 + this.comboDone * 0.08;
    const speed = step.cursorSpeed * (comfort ? 0.80 : 1.0) * comboAccel;

    const pos = this.gaugePos;
    const inGreen = pos >= greenMin && pos <= greenMax;
    const inPerfect = Math.abs(pos - center) <= perfectHalf;
    const side = pos < greenMin ? 'LEFT_RED' : (pos > greenMax ? 'RIGHT_RED' : (inPerfect ? 'PERFECT' : 'GREEN'));

    return {
      pos,
      dir: this.gaugeDir,
      speed,
      center,
      greenWidth,
      greenMin,
      greenMax,
      perfectMin,
      perfectMax,
      inGreen,
      inPerfect,
      side,
      comboDone: this.comboDone,
      comboTotal: step.comboSteps || 1,
      active: this.state === PLAY_STATE.SUSPENDED,
      flashType: this.gaugeFlash.timer > 0 ? this.gaugeFlash.type : null,
      windShift: center - 0.5,
    };
  }

  getCatchDistanceInfo() {
    const step = this.getCurrentStep();
    const flyer = this[step.flyer];
    const catcher = this[step.catcher];
    const fHand = flyer.handR;
    const cHand = catcher.handL;
    const dist = Math.hypot(cHand.x - fHand.x, cHand.y - fHand.y);
    const radius = 64;
    const inRange = this.state === PLAY_STATE.FLYING
      && this.flightOutcome === 'CATCH'
      && (this.flightT >= 0.68 || dist <= radius);
    return { dist, radius, inRange, fHand, cHand };
  }

  getActivePromptKey(isTouch = false) {
    if (this.state === PLAY_STATE.SUSPENDED) {
      const g = this.getTimingGaugeInfo();
      if (g.comboTotal > 1 && g.comboDone > 0) {
        return g.comboDone === g.comboTotal - 1 ? 'hintComboLast' : 'hintComboNext';
      }
      if (this.getActDef().hasWind) {
        return isTouch ? 'hintTapGreenWind' : 'hintClickGreenWind';
      }
      return isTouch ? 'hintTapGreen' : 'hintClickGreen';
    }
    if (this.state === PLAY_STATE.FLYING) {
      if (this.flightOutcome === 'CATCH') {
        return this.saltoWindowActive && !this.saltoPerformed
          ? (isTouch ? 'hintTapSaltoNow' : 'hintSaltoNow')
          : 'hintFlyingCatch';
      }
      return 'fbNetSave';
    }
    if (this.state === PLAY_STATE.TRANSFER) return 'hintTransferring';
    if (this.state === PLAY_STATE.ROLE_SWAP) return 'hintRoleSwap';
    if (this.state === PLAY_STATE.NET_FALL) {
      if (this.goldenThreads <= 0) return 'fbThreadBrokenFinal';
      return this.canResumeFromNet ? 'hintTapContinue' : 'fbNetSave';
    }
    if (this.state === PLAY_STATE.DEFEAT) return 'defeatSub';
    return 'figSalut';
  }

  getActiveFigureKey() {
    if (this.state === PLAY_STATE.TRANSFER) return 'figTransfer';
    if (this.state === PLAY_STATE.SALUT_FINALE) return 'figSalut';
    return this.getCurrentStep().figureKey;
  }

  /**
   * Action principale :
   *  - En SUSPENDED : clique/tape dans le VERT sur la barre Rouge-Vert-Rouge !
   *  - En FLYING (vol réussi) : déclenche un SALTO AÉRIEN GROUPÉ spectaculaire !
   *  - En NET_FALL (s'il reste des Fils d'Or) : reprise immédiate !
   */
  onPointerDown() {
    this.pointerHeld = true;

    if (this.state === PLAY_STATE.NET_FALL && this.canResumeFromNet && this.goldenThreads > 0) {
      this._resumeFromNet();
      return;
    }

    if (this.state === PLAY_STATE.FLYING && this.flightOutcome === 'CATCH') {
      this.triggerMidairSalto();
      return;
    }

    if (this.state !== PLAY_STATE.SUSPENDED) return;
    if (this.comboInputCooldown > 0) return;

    const step = this.getCurrentStep();
    const flyer = this[step.flyer];
    const g = this.getTimingGaugeInfo();

    if (g.inGreen) {
      this.comboDone += 1;
      if (g.inPerfect) this.comboPerfects += 1;
      this.gaugeFlash = { type: g.inPerfect ? 'perfect' : 'good', timer: 0.45 };
      this._exciteAudience(0.68, 'CHEER', 1.1);

      if (this.comboDone < g.comboTotal) {
        this.score += g.inPerfect ? 400 : 250;
        this.comboBoostTimer = 0.55;
        this._spawnGoldBurst(flyer.x, flyer.y, g.inPerfect ? 18 : 11);
        this._spawnChalk(flyer.handR.x, flyer.handR.y, 8);
        this._setFeedback(g.inPerfect ? 'fbComboPerfect' : 'fbComboGood', 'gold', 0.72);
        soundEngine.playComboStep(this.comboDone, g.comboTotal, g.inPerfect);

        const fromRight = this.comboDone % 2 === 1;
        this.gaugePos = fromRight ? 0.94 : 0.06;
        this.gaugeDir = fromRight ? -1 : 1;
        this.comboInputCooldown = 0.14;
      } else {
        const allPerfect = g.inPerfect || this.comboPerfects >= Math.ceil(g.comboTotal * 0.65);
        this._launchGuidedCatchFlight(allPerfect, g.comboTotal);
      }
    } else {
      // CLIC DANS LE ROUGE -> 1 FIL D'OR SE ROMPT !
      const isEarly = g.side === 'LEFT_RED';
      this.gaugeFlash = { type: 'miss', timer: 0.55 };
      this.missSide = isEarly ? 'EARLY' : 'LATE';
      soundEngine.playMissClick();
      this._launchMissedFlight(isEarly);
    }
  }

  onPointerUp() {
    this.pointerHeld = false;
  }

  /**
   * Geste 2 : SALTO AÉRIEN GROUPÉ en plein vol (bouton tactile SALTO ou clic/Espace pendant l'envol) !
   */
  triggerMidairSalto() {
    if (this.state !== PLAY_STATE.FLYING || this.flightOutcome !== 'CATCH') return false;
    if (!this.saltoWindowActive || this.saltoPerformed) return false;

    const step = this.getCurrentStep();
    const flyer = this[step.flyer];
    this.saltoPerformed = true;
    this.saltoTriggerT = this.flightT;
    this.saltosCount += 1;
    this.flightSpins = Math.max(1, this.flightSpins) + 1;

    const inFire = Boolean(this.fireHoop && Math.abs(flyer.x - this.fireHoop.x) < 95);
    const pts = inFire ? 700 : 500;
    this.score += pts;

    this._spawnGoldBurst(flyer.x, flyer.y, 26);
    this._spawnConfetti(flyer.x, flyer.y - 20, 22);
    this._exciteAudience(0.98, 'OVATION', 2.2);
    this._setFeedback(inFire ? 'fbSaltoFire' : 'fbSaltoBravo', 'gold', 1.25);
    soundEngine.playSalto();
    return true;
  }

  _launchGuidedCatchFlight(isPerfect, comboTotal) {
    const step = this.getCurrentStep();
    const flyer = this[step.flyer];

    this.flightOutcome = 'CATCH';
    this.flightT = 0;
    this.flightDuration = comboTotal >= 3 ? 0.88 : (comboTotal === 2 ? 0.78 : 0.70);
    this.flightStartPos = { x: flyer.x, y: flyer.y };
    this.flightArcHeight = comboTotal >= 3 ? 138 : (comboTotal === 2 ? 120 : 102);
    this.flightSpins = comboTotal >= 2 ? 1 : 0;
    this.flightWasPerfect = isPerfect;
    this.flightWasCombo = comboTotal >= 3;
    this.saltoPerformed = false;
    this.saltoWindowActive = true;

    // Bonus Projecteur Tournant sur le Grand Gala Royal !
    if (this.getActDef().hasSpotlight && this.spotlightOnFlyer) {
      this.spotlightBonusCount += 1;
      this.score += 650;
      this._spawnGoldBurst(flyer.x, flyer.y, 22);
      this._setFeedback('fbSpotlightBonus', 'gold', 1.15);
    }

    flyer.mode = 'FLYING';
    flyer.trapId = null;
    flyer.flipAngle = 0;
    flyer.tuckAmount = 0;
    flyer.reachExtend = 0.65;
    flyer.gripClosed = 0;

    this.state = PLAY_STATE.FLYING;
    this._spawnChalk(flyer.handR.x, flyer.handR.y, 12);
    if (comboTotal >= 2) {
      this._spawnGoldBurst(flyer.x, flyer.y, 16);
    }
    soundEngine.playWhoosh(comboTotal >= 3 ? 1.25 : 1.0);
  }

  _launchMissedFlight(isEarly) {
    const step = this.getCurrentStep();
    const flyer = this[step.flyer];

    this.flightOutcome = isEarly ? 'MISS_EARLY' : 'MISS_LATE';
    this.flightT = 0;
    this.saltoWindowActive = false;
    this.saltoPerformed = false;

    // Rupture d'un Fil d'Or !
    this.goldenThreads = Math.max(0, this.goldenThreads - 1);
    this.threadBreakTimer = 0.90;
    soundEngine.playThreadSnap();

    flyer.mode = 'FLYING';
    flyer.trapId = null;
    flyer.flipAngle = 0;
    flyer.tuckAmount = 0;
    flyer.reachExtend = 0.35;
    flyer.gripClosed = 0;

    if (isEarly) {
      flyer.vx = 92;
      flyer.vy = -82;
      flyer.rot = -0.18;
      flyer.angVel = 0.35;
      this._setFeedback('fbTooEarly', 'ivory', 1.4);
    } else {
      flyer.vx = 305;
      flyer.vy = 68;
      flyer.rot = 0.24;
      flyer.angVel = 0.72;
      this._setFeedback('fbTooLate', 'ivory', 1.4);
    }

    this.state = PLAY_STATE.FLYING;
    this._spawnChalk(flyer.handR.x, flyer.handR.y, 9);
    soundEngine.playWhoosh(0.85);
  }

  _executeCatch(isPerfect, isBigCombo = false) {
    const step = this.getCurrentStep();
    const flyer = this[step.flyer];
    const catcher = this[step.catcher];

    this.catchesCount += 1;
    if (isPerfect) this.perfectCount += 1;
    const basePts = isPerfect ? 1200 : 850;
    const comboBonus = isBigCombo ? 650 : (step.comboSteps === 2 ? 250 : 0);
    this.score += basePts + comboBonus;

    flyer.flipAngle = 0;
    flyer.tuckAmount = 0;
    flyer.gripClosed = 1;
    catcher.gripClosed = 1;
    this.saltoWindowActive = false;

    const contactX = (flyer.handR.x + catcher.handL.x) * 0.5;
    const contactY = (flyer.handR.y + catcher.handL.y) * 0.5;
    this._spawnGoldBurst(contactX, contactY, isBigCombo ? 34 : (isPerfect ? 24 : 16));
    this._spawnChalk(contactX, contactY, 12);
    this._spawnConfetti(contactX, contactY - 30, isBigCombo ? 34 : 18);
    soundEngine.playCatch(isPerfect);

    if (isBigCombo || this.saltoPerformed) {
      this._setFeedback('fbOvation', 'gold', 1.75);
      this._exciteAudience(1.0, 'OVATION', 2.8);
      soundEngine.playAudienceOvation(3.5);
    } else {
      this._setFeedback(isPerfect ? 'fbPerfect' : 'fbGood', 'gold', 1.45);
      this._exciteAudience(0.84, 'CHEER', 1.8);
      soundEngine.playAudienceClap(isPerfect ? 1.15 : 0.92);
    }

    if (step.type === 'CATCH_PLATFORM_PARTNER') {
      this.state = PLAY_STATE.TRANSFER;
      this.transferTimer = 0;
      this.transferDuration = 1.05;
      this.transferPhase = 'PLATFORM_PULL';
      flyer.mode = 'HELD_BY_PARTNER';
      return;
    }

    const cTrap = this.trapezes[step.catcherTrap];
    cTrap.extraWeight = 1.0;
    cTrap.stretchVel = 52;
    cTrap.phase = Math.min(cTrap.phase, 0.25);
    cTrap.angle = cTrap.maxAmp * Math.sin(cTrap.phase);

    flyer.mode = 'HELD_BY_PARTNER';
    this.state = PLAY_STATE.TRANSFER;
    this.transferTimer = 0;
    this.transferDuration = 1.38;
    this.transferPhase = 'SWING_TO_TARGET';
    this.targetCameraX = step.nextCamCenter;
    soundEngine.playRopeTension();
  }

  _finishTransferToNextStep() {
    const step = this.getCurrentStep();
    const flyer = this[step.flyer];
    const catcher = this[step.catcher];
    const cTrap = step.catcherTrap !== 'PLATFORM' ? this.trapezes[step.catcherTrap] : null;
    if (cTrap) {
      cTrap.extraWeight = 0;
      cTrap.phase = Math.PI * 0.5;
      cTrap.angle = cTrap.maxAmp;
      cTrap.angVel = 0;
    }

    if (step.nextTrapAfterTransfer === 'SALUT') {
      this.alma.mode = 'SALUT';
      this.nino.mode = 'SALUT';
      this.alma.flipAngle = 0;
      this.nino.flipAngle = 0;
      this.alma.tuckAmount = 0;
      this.nino.tuckAmount = 0;
      this.alma.x = this.platform.standAlmaX;
      this.alma.y = this.platform.y;
      this.nino.x = this.platform.standNinoX;
      this.nino.y = this.platform.y;
      this.state = PLAY_STATE.SALUT_FINALE;
      this.salutTimer = 0;
      this.score += 2000 + this.goldenThreads * 400;
      this._spawnGoldBurst(this.platform.x, this.platform.y - 80, 52);
      this._spawnConfetti(this.platform.x - 120, 120, 60);
      this._exciteAudience(1.0, 'OVATION', 5.0);
      soundEngine.playApplauseFinale();
      return;
    }

    if (step.nextTrapAfterTransfer === 'PLATFORM') {
      flyer.mode = 'PLATFORM_CATCHER';
      flyer.trapId = null;
      flyer.facing = -1;
      flyer.x = this.platform.standAlmaX;
      flyer.y = this.platform.y;
      flyer.reachExtend = 0.9;
      flyer.gripClosed = 0;

      catcher.mode = 'BAR_HOLD';
      catcher.trapId = step.catcherTrap;
      catcher.facing = 1;
      catcher.reachExtend = 0;
      catcher.gripClosed = 1;

      const nextIdx = this.stepIndex + 1;
      this.stepIndex = nextIdx;
      const nextStep = this.getCurrentStep();
      this.activeFlyerId = nextStep.flyer;
      this.comboDone = 0;
      this.comboPerfects = 0;
      this.gaugePos = 0.10;
      this.gaugeDir = 1;
      this.ribbonFrom = step.flyer;
      this.ribbonTo = nextStep.flyer;
      this.ribbonAnimT = 0;
      this.state = PLAY_STATE.ROLE_SWAP;
      this.roleSwapTimer = 0;
      this.targetCameraX = nextStep.camCenter;
      this._spawnStepProps(nextStep);
      soundEngine.playRoleSwap();
      return;
    }

    const targetTrapId = step.nextTrapAfterTransfer;
    flyer.mode = 'CATCHER_HANG';
    flyer.trapId = targetTrapId;
    flyer.facing = -1;
    flyer.reachExtend = 0.85;
    flyer.gripClosed = 0;

    catcher.mode = 'BAR_HOLD';
    catcher.trapId = step.catcherTrap;
    catcher.facing = 1;
    catcher.reachExtend = 0;
    catcher.gripClosed = 1;

    const nextIdx = this.stepIndex + 1;
    this.stepIndex = nextIdx;
    const nextStep = this.getCurrentStep();
    this.activeFlyerId = nextStep.flyer;
    this.comboDone = 0;
    this.comboPerfects = 0;
    this.gaugePos = 0.10;
    this.gaugeDir = 1;

    const newFTrap = this.trapezes[nextStep.flyerTrap];
    const newCTrap = nextStep.catcherTrap !== 'PLATFORM' ? this.trapezes[nextStep.catcherTrap] : null;
    if (newFTrap && newCTrap) {
      newFTrap.phase = newCTrap.phase - Math.PI + 0.24;
    }
    this.ribbonFrom = step.flyer;
    this.ribbonTo = nextStep.flyer;
    this.ribbonAnimT = 0;
    this.state = PLAY_STATE.ROLE_SWAP;
    this.roleSwapTimer = 0;
    this.targetCameraX = nextStep.camCenter;
    this._spawnStepProps(nextStep);
    soundEngine.playRoleSwap();
  }

  _triggerNetFall(flyer) {
    this.fallsCount += 1;
    this.netImpactX = clamp(flyer.x, 80, WORLD.width - 80);
    this.netDeflect = 36;
    this.netDeflectVel = 240;
    this.state = PLAY_STATE.NET_FALL;
    this.netFallTimer = 0;
    this.canResumeFromNet = false;
    this.targetCameraX = clamp((this.netImpactX + this.getCurrentStep().camCenter) * 0.5, 245, WORLD.width - 245);
    flyer.mode = 'NET_REST';
    flyer.flipAngle = 0;
    flyer.tuckAmount = 0;
    flyer.y = WORLD.netY + 8;
    flyer.vx = 0;
    flyer.vy = 0;

    if (!this.settings.reducedMotion) {
      this.cameraShake = 5.5;
    }
    this._spawnChalk(this.netImpactX, WORLD.netY, 18);
    this._exciteAudience(0.15, 'GASP', 1.6);

    if (this.goldenThreads <= 0) {
      this._setFeedback('fbThreadBrokenFinal', 'ivory', 2.2);
    } else if (this.missSide === 'EARLY') {
      this._setFeedback('fbTooEarly', 'ivory', 1.6);
    } else if (this.missSide === 'LATE') {
      this._setFeedback('fbTooLate', 'ivory', 1.6);
    } else {
      this._setFeedback('fbMissed', 'ivory', 1.6);
    }
    soundEngine.playNetBounce();
  }

  _resumeFromNet() {
    // Si on tombe, on recommence le numéro depuis le tout début (trapèze 1/4) !
    this.score = 0;
    this.catchesCount = 0;
    this.perfectCount = 0;
    this.saltosCount = 0;
    this.starsCollected = 0;
    this.hoopsCleared = 0;
    this.spotlightBonusCount = 0;
    this.ribbonFrom = null;
    this.ribbonTo = null;
    this.ribbonAnimT = 1;
    this._setupStep(0, true);
  }

  _exciteAudience(level, mood, duration) {
    this.audienceExcitement = Math.max(this.audienceExcitement, level);
    this.audienceMood = mood;
    this.audienceWaveTimer = Math.max(this.audienceWaveTimer, duration);
  }

  _setFeedback(textKey, tone, duration) {
    this.feedback = { textKey, tone, timer: duration };
  }

  computeEarnedStars() {
    if (this.state !== PLAY_STATE.SALUT_FINALE) return 0;
    let stars = 1;
    if (this.goldenThreads >= 2) stars += 1;
    if (this.getActDef().goalCheck(this)) stars += 1;
    return clamp(stars, 1, 3);
  }

  _spawnChalk(x, y, count) {
    const cap = this.settings.reducedMotion ? Math.ceil(count * 0.4) : count;
    for (let i = 0; i < cap; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 25 + Math.random() * 85;
      this.chalkBurst.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 20,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.45,
        r: 1.8 + Math.random() * 2.8,
        gold: false,
      });
    }
  }

  _spawnGoldBurst(x, y, count, isFire = false) {
    const cap = this.settings.reducedMotion ? Math.ceil(count * 0.4) : count;
    for (let i = 0; i < cap; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 42 + Math.random() * 155;
      this.chalkBurst.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 45,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.72,
        r: 2.0 + Math.random() * 3.4,
        gold: true,
        fire: isFire,
      });
    }
  }

  _spawnConfetti(cx, cy, count) {
    if (this.settings.reducedMotion) return;
    const colors = ['#FFE184', '#E63946', '#FFF6DC', '#F4A261', '#D90429', '#FFD166'];
    for (let i = 0; i < count; i++) {
      this.confetti.push({
        x: cx + (Math.random() - 0.5) * 320,
        y: cy + (Math.random() - 0.5) * 120,
        vx: (Math.random() - 0.5) * 140,
        vy: -70 - Math.random() * 120,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 9,
        w: 5 + Math.random() * 5,
        h: 3 + Math.random() * 3.5,
        color: colors[i % colors.length],
        life: 0,
        maxLife: 2.2 + Math.random() * 1.6,
      });
    }
  }

  /**
   * Avance le jeu du temps réellement écoulé (plafonné à 0,1 s).
   * Finition Fable 5.2 : même si l'appareil tombe à 10 images/s, 1 s réelle = 1 s de jeu
   * (rapport chrono 0,98–1,02). Le temps est découpé en petits pas (<= 1/30 s) pour que
   * trapèzes, filet et vols restent stables : à 60 images/s, il y a toujours 1 seul pas.
   */
  update(dtRaw) {
    const total = Math.max(0, Math.min(dtRaw, 0.1));
    if (total <= 0) return;
    const steps = Math.max(1, Math.ceil(total / (1 / 30) - 1e-6));
    const h = total / steps;
    for (let i = 0; i < steps; i++) this._step(h);
  }

  _step(dt) {
    this.time += dt;
    if (this.state !== PLAY_STATE.SALUT_FINALE && this.state !== PLAY_STATE.DEFEAT) {
      this.actElapsed += dt;
    }

    if (this.comboInputCooldown > 0) this.comboInputCooldown = Math.max(0, this.comboInputCooldown - dt);
    if (this.gaugeFlash.timer > 0) this.gaugeFlash.timer = Math.max(0, this.gaugeFlash.timer - dt);
    if (this.comboBoostTimer > 0) this.comboBoostTimer = Math.max(0, this.comboBoostTimer - dt);
    if (this.threadBreakTimer > 0) this.threadBreakTimer = Math.max(0, this.threadBreakTimer - dt);

    // Public : décroissance douce de l'enthousiasme
    if (this.audienceWaveTimer > 0) {
      this.audienceWaveTimer = Math.max(0, this.audienceWaveTimer - dt);
      if (this.audienceWaveTimer === 0) this.audienceMood = 'WATCH';
    }
    const targetExcite = this.state === PLAY_STATE.SALUT_FINALE ? 1.0 : (this.audienceWaveTimer > 0 ? 0.85 : 0.24);
    this.audienceExcitement = lerp(this.audienceExcitement, targetExcite, dt * 2.4);

    // Vent dynamique + décalage de la zone verte sur les galas concernés
    const act = this.getActDef();
    const step = this.getCurrentStep();
    if (act.hasWind && step.windAmp) {
      const windWave = Math.sin(this.time * 1.15) * step.windAmp;
      this.windStrength = windWave * 6.0;
      this.greenCenter = 0.5 + windWave;
    } else {
      this.windStrength = 0;
      this.greenCenter = 0.5;
    }

    // Projecteur tournant interactif sur la Finale Royale
    if (act.hasSpotlight) {
      const fTrap = this.trapezes[step.flyerTrap];
      const baseX = fTrap ? fTrap.anchorX : 480;
      this.spotlightX = baseX + Math.sin(this.time * 1.75) * 145;
      const flyer = this[step.flyer];
      this.spotlightOnFlyer = Math.abs(this.spotlightX - flyer.x) <= 78;
    } else {
      this.spotlightOnFlyer = false;
    }

    // Oscillation du cerceau de feu
    if (this.fireHoop) {
      this.fireHoop.y = this.fireHoop.baseY + Math.sin(this.time * 2.3) * this.fireHoop.oscAmp;
      if (this.fireHoop.igniteTimer > 0) {
        this.fireHoop.igniteTimer = Math.max(0, this.fireHoop.igniteTimer - dt);
      }
    }

    const comfortScale = this.settings.comfortMode ? 0.86 : 1.0;
    const swayMult = this.settings.reducedMotion ? 0.2 : 1.0;
    this.moonSway = Math.sin(this.time * 0.72) * 0.024 * swayMult;

    // Mise à jour des 4 trapèzes
    const activeTrapId = step.flyerTrap;
    for (const id of Object.keys(this.trapezes)) {
      const tr = this.trapezes[id];
      const boostAmp = (id === activeTrapId && this.comboBoostTimer > 0)
        ? 1 + Math.sin((this.comboBoostTimer / 0.55) * Math.PI) * 0.22
        : 1.0;
      const freq = tr.freq * comfortScale;
      tr.phase += freq * dt;
      tr.angle = tr.maxAmp * boostAmp * Math.sin(tr.phase);
      tr.angVel = tr.maxAmp * boostAmp * freq * Math.cos(tr.phase);

      const targetStretch = tr.extraWeight * 9.5;
      const acc = (targetStretch - tr.ropeStretch) * 140 - tr.stretchVel * 11;
      tr.stretchVel += acc * dt;
      tr.ropeStretch += tr.stretchVel * dt;

      const curLen = tr.length + tr.ropeStretch;
      tr.barX = tr.anchorX + Math.sin(tr.angle) * curLen;
      tr.barY = tr.anchorY + Math.cos(tr.angle) * curLen;
    }

    // Élasticité du filet miel
    const netAcc = (0 - this.netDeflect) * 95 - this.netDeflectVel * 6.5;
    this.netDeflectVel += netAcc * dt;
    this.netDeflect += this.netDeflectVel * dt;

    // Machine à états principale
    if (this.state === PLAY_STATE.SUSPENDED) {
      const g = this.getTimingGaugeInfo();
      this.gaugePos += this.gaugeDir * g.speed * dt;
      if (this.gaugePos >= 1) {
        this.gaugePos = 1 - (this.gaugePos - 1);
        this.gaugeDir = -1;
      } else if (this.gaugePos <= 0) {
        this.gaugePos = -this.gaugePos;
        this.gaugeDir = 1;
      }
      this.gaugePos = clamp(this.gaugePos, 0, 1);
    } else if (this.state === PLAY_STATE.FLYING) {
      const flyer = this[step.flyer];
      const catcher = this[step.catcher];

      if (this.flightOutcome === 'CATCH') {
        const prevX = flyer.x;
        const prevY = flyer.y;
        this.flightT = clamp(this.flightT + dt / this.flightDuration, 0, 1);
        const t = this.flightT;
        this.saltoWindowActive = t >= 0.12 && t <= 0.74 && !this.saltoPerformed;

        const targetX = catcher.handL.x - 42 * flyer.facing;
        const targetY = catcher.handL.y + 12;

        flyer.x = lerp(this.flightStartPos.x, targetX, t);
        flyer.y = lerp(this.flightStartPos.y, targetY, t) - Math.sin(t * Math.PI) * this.flightArcHeight;
        flyer.vx = (flyer.x - prevX) / Math.max(dt, 0.001);
        flyer.vy = (flyer.y - prevY) / Math.max(dt, 0.001);
        flyer.rot = clamp(Math.atan2(flyer.vy, Math.max(80, Math.abs(flyer.vx))) * 0.35, -0.45, 0.45);
        flyer.reachExtend = clamp(0.55 + t * 0.5, 0, 1);

        // Vraie rotation & groupage des genoux (tuckAmount) pendant les saltos & pirouettes !
        if (this.flightSpins > 0 && t > 0.12 && t < 0.82) {
          const spinU = smoothstep((t - 0.12) / 0.70);
          flyer.flipAngle = spinU * Math.PI * 2 * this.flightSpins;
          // Groupage fort des genoux au milieu du salto puis dépliement gracieux vers les mains du porteur !
          flyer.tuckAmount = Math.sin(spinU * Math.PI) * (this.saltoPerformed ? 1.0 : 0.78);
          if (!this.settings.reducedMotion && Math.random() < 0.6) {
            this._spawnGoldBurst(flyer.x, flyer.y, 1);
          }
        } else {
          flyer.flipAngle = 0;
          flyer.tuckAmount = 0;
        }

        // Collecte des Étoiles Dorées sur la trajectoire !
        for (const st of this.aerialStars) {
          if (!st.collected && Math.hypot(flyer.x - st.x, flyer.y - st.y) < 62) {
            st.collected = true;
            this.starsCollected += 1;
            this.score += 300;
            this._spawnGoldBurst(st.x, st.y, 16);
            soundEngine.playStarCollect();
          }
        }

        // Traversée du Cerceau Enflammé !
        if (this.fireHoop && !this.fireHoop.cleared) {
          const distHoop = Math.hypot(flyer.x - this.fireHoop.x, flyer.y - this.fireHoop.y);
          if (distHoop < this.fireHoop.radius + 36) {
            this.fireHoop.cleared = true;
            this.fireHoop.igniteTimer = 0.85;
            this.hoopsCleared += 1;
            this.score += 450;
            this._spawnGoldBurst(this.fireHoop.x, this.fireHoop.y, 28, true);
            this._spawnConfetti(this.fireHoop.x, this.fireHoop.y - 20, 16);
            this._exciteAudience(0.95, 'CHEER', 1.8);
            this._setFeedback('fbFireHoop', 'gold', 1.1);
            soundEngine.playFireHoop();
          }
        }

        if (this.flightT >= 1.0) {
          this._syncPositions();
          this._executeCatch(this.flightWasPerfect, this.flightWasCombo);
        }
      } else {
        flyer.vx *= 1 - 0.12 * dt;
        flyer.vy += WORLD.gravity * dt;
        flyer.x += flyer.vx * dt;
        flyer.y += flyer.vy * dt;
        flyer.rot = clamp(flyer.rot + flyer.angVel * dt, -0.75, 0.95);
        flyer.flipAngle = 0;
        flyer.tuckAmount = 0;

        if (flyer.y + 42 >= WORLD.netY) {
          this._triggerNetFall(flyer);
        }
      }
    } else if (this.state === PLAY_STATE.TRANSFER) {
      this.transferTimer += dt;
      if (this.transferTimer >= this.transferDuration) {
        this._finishTransferToNextStep();
      }
    } else if (this.state === PLAY_STATE.ROLE_SWAP) {
      this.roleSwapTimer += dt;
      this.ribbonAnimT = smoothstep(this.roleSwapTimer / (this.roleSwapDuration * 0.72));
      if (this.roleSwapTimer >= this.roleSwapDuration) {
        this.state = PLAY_STATE.SUSPENDED;
        this.ribbonFrom = null;
        this.ribbonTo = null;
        this.ribbonAnimT = 1;
        this.comboInputCooldown = 0.12;
      }
    } else if (this.state === PLAY_STATE.NET_FALL) {
      this.netFallTimer += dt;
      const flyer = this[step.flyer];
      flyer.x = this.netImpactX;
      flyer.y = WORLD.netY - 10 + this.netDeflect * 0.85;

      if (this.goldenThreads <= 0) {
        if (this.netFallTimer > 1.05 && !this.defeatDone) {
          this.state = PLAY_STATE.DEFEAT;
          this.defeatDone = true;
          soundEngine.playDefeatChord();
        }
      } else {
        if (this.netFallTimer > 0.32) {
          this.canResumeFromNet = true;
        }
        if (this.netFallTimer > 1.85) {
          this._resumeFromNet();
        }
      }
    } else if (this.state === PLAY_STATE.SALUT_FINALE) {
      this.salutTimer += dt;
      if (!this.settings.reducedMotion && Math.random() < 0.25) {
        this._spawnConfetti(this.platform.x - 160 + Math.random() * 260, 80, 2);
      }
      if (this.salutTimer > 2.2 && !this.salutDone) {
        this.salutDone = true;
      }
    }

    const camSpeed = this.settings.reducedMotion ? 5.5 : 3.8;
    this.cameraX = lerp(this.cameraX, this.targetCameraX, Math.min(1, dt * camSpeed));
    this.cameraShake = Math.max(0, this.cameraShake - dt * 18);

    if (this.feedback.timer > 0) {
      this.feedback.timer = Math.max(0, this.feedback.timer - dt);
    }

    this._syncPositions();
    this._updateScarfVerlet(this.alma, dt);
    this._updateParticles(dt);
  }

  _syncPositions() {
    const step = this.getCurrentStep();
    const progTransfer = this.state === PLAY_STATE.TRANSFER
      ? smoothstep(this.transferTimer / this.transferDuration)
      : 0;

    for (const artist of [this.alma, this.nino]) {
      if (artist.mode === 'BAR_HOLD' && artist.trapId) {
        const tr = this.trapezes[artist.trapId];
        const spread = 11;
        artist.handL = { x: tr.barX - spread, y: tr.barY };
        artist.handR = { x: tr.barX + spread, y: tr.barY };
        const bodyAngle = tr.angle * 0.88 + tr.angVel * 0.08 * artist.facing;
        artist.shoulderMid = {
          x: tr.barX + Math.sin(bodyAngle) * 36,
          y: tr.barY + Math.cos(bodyAngle) * 36,
        };
        artist.hipMid = {
          x: artist.shoulderMid.x + Math.sin(bodyAngle * 1.15) * 42,
          y: artist.shoulderMid.y + Math.cos(bodyAngle * 1.15) * 42,
        };
        artist.x = artist.shoulderMid.x;
        artist.y = artist.shoulderMid.y;
        artist.rot = bodyAngle;
      } else if (artist.mode === 'CATCHER_HANG' && artist.trapId) {
        const tr = this.trapezes[artist.trapId];
        const sway = tr.angle * 0.72;
        artist.hipMid = {
          x: tr.barX + artist.facing * 8 + Math.sin(sway) * 26,
          y: tr.barY + Math.cos(sway) * 26,
        };
        artist.shoulderMid = {
          x: artist.hipMid.x + artist.facing * 12 + Math.sin(sway * 1.15) * 24,
          y: artist.hipMid.y + 38,
        };
        const targetHandX = artist.shoulderMid.x + artist.facing * 40 + Math.sin(sway) * 16;
        const targetHandY = artist.shoulderMid.y + 18;
        artist.handL = { x: targetHandX, y: targetHandY - 3 };
        artist.handR = { x: targetHandX + artist.facing * 3, y: targetHandY + 4 };
        artist.x = artist.shoulderMid.x;
        artist.y = artist.shoulderMid.y;
        artist.rot = sway;
      } else if (artist.mode === 'PLATFORM_CATCHER') {
        const p = this.platform;
        artist.hipMid = { x: p.standAlmaX, y: p.y - 46 };
        artist.shoulderMid = { x: p.standAlmaX - 10, y: p.y - 82 };
        artist.handL = { x: p.catchHandX, y: p.catchHandY - 2 };
        artist.handR = { x: p.catchHandX + 5, y: p.catchHandY + 4 };
        artist.x = artist.shoulderMid.x;
        artist.y = artist.shoulderMid.y;
        artist.rot = -0.14;
      } else if (artist.mode === 'FLYING') {
        const reachBias = 0.38 + artist.reachExtend * 0.35;
        artist.shoulderMid = { x: artist.x, y: artist.y };
        artist.hipMid = {
          x: artist.x - Math.cos(artist.rot) * 38,
          y: artist.y - Math.sin(artist.rot) * 20 + 18,
        };
        const reachDist = 42 + artist.reachExtend * 8;
        const aimAngle = artist.rot * 0.45 - 0.32;
        artist.handR = {
          x: artist.shoulderMid.x + Math.cos(aimAngle) * reachDist * artist.facing,
          y: artist.shoulderMid.y + Math.sin(aimAngle) * reachDist,
        };
        artist.handL = {
          x: artist.handR.x - artist.facing * 5 * (1 - reachBias),
          y: artist.handR.y + 4,
        };
      } else if (artist.mode === 'HELD_BY_PARTNER') {
        const catcher = this[step.catcher];
        if (this.transferPhase === 'PLATFORM_PULL') {
          const endX = this.platform.standNinoX;
          const endY = this.platform.y - 84;
          const cHand = catcher.handL;
          const sx = cHand.x - 16;
          const sy = cHand.y + 18;
          artist.shoulderMid = {
            x: lerp(sx, endX, progTransfer),
            y: lerp(sy, endY, progTransfer) - Math.sin(progTransfer * Math.PI) * 34,
          };
          const handTargetX = endX - 6;
          const handTargetY = endY + 26;
          artist.handR = {
            x: lerp(cHand.x, handTargetX, Math.max(0, (progTransfer - 0.55) / 0.45)),
            y: lerp(cHand.y, handTargetY, Math.max(0, (progTransfer - 0.55) / 0.45)),
          };
          artist.handL = { x: artist.handR.x - 4, y: artist.handR.y + 3 };
          artist.hipMid = {
            x: lerp(artist.shoulderMid.x - 22, endX, progTransfer),
            y: lerp(artist.shoulderMid.y + 22, this.platform.y - 46, progTransfer),
          };
          artist.x = artist.shoulderMid.x;
          artist.y = artist.shoulderMid.y;
          artist.rot = lerp(-0.28, 0, progTransfer);
        } else {
          const cTrap = this.trapezes[step.catcherTrap];
          const swingArc = lerp(-0.38, cTrap.maxAmp, progTransfer);
          cTrap.angle = swingArc;
          cTrap.barX = cTrap.anchorX + Math.sin(swingArc) * (cTrap.length + cTrap.ropeStretch);
          cTrap.barY = cTrap.anchorY + Math.cos(swingArc) * (cTrap.length + cTrap.ropeStretch);

          catcher.hipMid = {
            x: cTrap.barX + Math.sin(swingArc) * 18,
            y: cTrap.barY + Math.cos(swingArc) * 18 + 10,
          };
          catcher.shoulderMid = {
            x: catcher.hipMid.x + Math.sin(swingArc * 1.1) * 32,
            y: catcher.hipMid.y + 36,
          };
          catcher.handL = {
            x: catcher.shoulderMid.x + Math.sin(swingArc * 1.25) * 36,
            y: catcher.shoulderMid.y + Math.cos(swingArc * 0.9) * 30,
          };
          catcher.handR = { x: catcher.handL.x + 3, y: catcher.handL.y + 3 };
          catcher.x = catcher.shoulderMid.x;
          catcher.y = catcher.shoulderMid.y;
          catcher.rot = swingArc;

          artist.handR = { ...catcher.handL };
          artist.handL = { x: catcher.handL.x - 4, y: catcher.handL.y + 2 };
          const bodyHang = swingArc * 0.85;
          artist.shoulderMid = {
            x: artist.handR.x + Math.sin(bodyHang) * 38,
            y: artist.handR.y + Math.cos(bodyHang) * 38,
          };
          artist.hipMid = {
            x: artist.shoulderMid.x + Math.sin(bodyHang * 1.1) * 40,
            y: artist.shoulderMid.y + Math.cos(bodyHang * 1.1) * 40,
          };
          artist.x = artist.shoulderMid.x;
          artist.y = artist.shoulderMid.y;
          artist.rot = bodyHang;
        }
      } else if (artist.mode === 'SALUT') {
        const bow = Math.sin(Math.min(Math.PI, this.salutTimer * 2.2)) * 0.24;
        const bx = artist.id === 'alma' ? this.platform.standAlmaX : this.platform.standNinoX;
        artist.hipMid = { x: bx, y: this.platform.y - 46 };
        artist.shoulderMid = { x: bx + bow * 16, y: this.platform.y - 84 + bow * 12 };
        artist.handL = { x: bx - 18, y: this.platform.y - 118 };
        artist.handR = { x: bx + 20, y: this.platform.y - 118 };
        artist.x = artist.shoulderMid.x;
        artist.y = artist.shoulderMid.y;
        artist.rot = bow;
      } else if (artist.mode === 'NET_REST') {
        artist.shoulderMid = { x: artist.x, y: artist.y - 16 };
        artist.hipMid = { x: artist.x - artist.facing * 24, y: artist.y - 6 };
        artist.handR = { x: artist.x + artist.facing * 24, y: artist.y - 26 };
        artist.handL = { x: artist.x - artist.facing * 12, y: artist.y - 22 };
        artist.rot = 0.2;
      }
    }
  }

  _updateScarfVerlet(alma, dt) {
    const nodes = alma.scarfNodes;
    const anchorX = alma.shoulderMid.x - alma.facing * 4;
    const anchorY = alma.shoulderMid.y - 4;
    nodes[0].x = anchorX;
    nodes[0].y = anchorY;
    nodes[0].ox = anchorX;
    nodes[0].oy = anchorY;

    const windX = -alma.vx * 0.022 - 22 * alma.facing + this.windStrength * 28 + Math.sin(this.time * 4.2) * 16;
    const gravY = 140 + Math.cos(this.time * 3.1) * 18;
    const segLen = 12.0;

    for (let i = 1; i < nodes.length; i++) {
      const n = nodes[i];
      const vx = (n.x - n.ox) * 0.90;
      const vy = (n.y - n.oy) * 0.90;
      n.ox = n.x;
      n.oy = n.y;
      n.x += vx + windX * dt * 2.1;
      n.y += vy + gravY * dt * 0.08;
    }

    for (let iter = 0; iter < 4; iter++) {
      for (let i = 1; i < nodes.length; i++) {
        const a = nodes[i - 1];
        const b = nodes[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const diff = (dist - segLen) / dist;
        if (i === 1) {
          b.x -= dx * diff;
          b.y -= dy * diff;
        } else {
          a.x += dx * diff * 0.35;
          a.y += dy * diff * 0.35;
          b.x -= dx * diff * 0.65;
          b.y -= dy * diff * 0.65;
        }
      }
    }
  }

  _updateParticles(dt) {
    for (let i = this.chalkBurst.length - 1; i >= 0; i--) {
      const p = this.chalkBurst[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.chalkBurst.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += (p.fire ? -35 : (p.gold ? 48 : 120)) * dt;
      p.vx *= 1 - 1.8 * dt;
    }

    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.life += dt;
      if (c.life >= c.maxLife) {
        this.confetti.splice(i, 1);
        continue;
      }
      c.x += (c.vx + Math.sin(this.time * 5 + i) * 26) * dt;
      c.y += c.vy * dt;
      c.vy = Math.min(130, c.vy + 185 * dt);
      c.vx *= 1 - 1.1 * dt;
      c.rot += c.vrot * dt;
    }
  }
}
