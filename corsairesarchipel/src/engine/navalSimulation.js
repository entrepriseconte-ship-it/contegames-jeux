// Les Corsaires de l'Archipel — Simulation Navale 3D AAA 2026
// Vraie physique navale (sampleWaveSlope, inertie angulaire, dérive, gîte, glissement îles),
// Balistique gravitaire unifiée avec lead 0.85 & collision îles, Vent Portant, 3 Munitions Tactiques,
// Critiques & Combo, Éperonnage, Barils Explosifs, Butins Flottants, Brûlots Kamikazes & Boss 2 Phases !

import { sampleWaveHeight, sampleWaveSlope } from './oceanShader.js';

export const ARENA_RADIUS = 235;
export const GRAVITY = 18.5;

// Profils radiaux exacts à 36 secteurs (tous les 10°, en espace local du .glb)
// mesurés directement sur les géométries réelles à hauteur d'eau (plages de sable, rochers côtiers, cabanes & pontons HD)
// + marge de sécurité +0.55 pour couvrir sculptRock & empêcher 1 cm de pénétration dans le sable/rocher/ponton !
const ISLAND_RADIAL_PROFILES = {
  'island_tropical.glb': [
    17.12, 14.52, 13.06, 12.58, 12.39, 12.63, 14.40, 17.29, 16.97, 16.65, 15.59, 15.74,
    16.33, 16.15, 15.12, 13.53, 13.00, 13.50, 13.61, 14.77, 15.92, 16.28, 15.20, 14.46,
    13.96, 13.74, 13.59, 13.29, 12.26, 12.17, 11.87, 12.71, 14.54, 16.46, 17.75, 17.98,
  ],
  'island_reef.glb': [
    12.52, 13.02, 12.48, 11.98, 12.40, 13.25, 11.91, 10.38, 7.56, 5.29, 5.82, 6.88,
    8.43, 10.47, 12.48, 12.82, 12.28, 12.41, 13.06, 12.44, 11.91, 10.87, 10.67, 8.82,
    6.79, 5.25, 4.20, 4.63, 5.58, 7.21, 8.50, 9.88, 11.25, 11.61, 11.28, 11.46,
  ],
  'island_lighthouse.glb': [
    13.98, 15.77, 17.18, 17.68, 15.62, 13.78, 13.55, 14.38, 14.46, 14.43, 13.25, 13.08,
    13.32, 13.66, 15.07, 16.13, 16.94, 17.06, 16.27, 13.68, 12.16, 11.53, 11.79, 13.31,
    14.66, 15.42, 15.48, 15.03, 13.91, 13.73, 13.77, 13.81, 13.57, 12.18, 11.58, 12.30,
  ],
  'island_volcano.glb': [
    13.52, 14.39, 15.16, 15.42, 13.64, 12.65, 13.21, 15.53, 15.21, 13.35, 12.53, 13.67,
    14.25, 14.27, 13.96, 13.47, 13.48, 13.48, 13.32, 13.32, 12.79, 13.24, 12.89, 13.03,
    14.18, 15.06, 15.11, 14.34, 12.39, 11.39, 10.64, 10.76, 11.89, 12.32, 12.64, 12.59,
  ],
  'fort_coastal.glb': [
    11.69, 11.52, 12.24, 12.31, 11.01, 10.71, 11.82, 14.00, 14.10, 12.26, 10.64, 9.86,
    10.09, 10.70, 12.13, 12.42, 13.66, 12.69, 11.60, 11.41, 11.94, 12.50, 12.34, 10.68,
    10.36, 12.51, 12.55, 12.71, 11.29, 10.74, 10.16, 10.35, 10.99, 12.20, 12.90, 12.38,
  ],
};

// Gabarits réels de coque (3 sphères : poupe, centre, proue le long de fwd) mesurés sur chaque .glb
const SHIP_HULL_PROFILES = {
  'ship_schooner.glb':     { spheres: [[-3.6, 1.85], [0.0, 2.05], [4.3, 1.75]], mass: 0.75 },
  'ship_brigantine.glb':   { spheres: [[-4.5, 2.35], [0.0, 2.60], [5.3, 2.20]], mass: 1.00 },
  'ship_brig_enemy.glb':   { spheres: [[-4.5, 2.40], [0.0, 2.65], [5.3, 2.25]], mass: 1.00 },
  'ship_convoy.glb':       { spheres: [[-4.2, 2.55], [0.0, 2.80], [4.8, 2.40]], mass: 1.35 },
  'ship_frigate.glb':      { spheres: [[-5.2, 2.85], [0.0, 3.15], [6.2, 2.70]], mass: 1.55 },
  'ship_galleon_boss.glb': { spheres: [[-5.8, 3.25], [0.0, 3.60], [6.8, 3.05]], mass: 2.30 },
};

function getShipHullProfile(ship) {
  const base = SHIP_HULL_PROFILES[ship.model || 'ship_brigantine.glb'] || SHIP_HULL_PROFILES['ship_brigantine.glb'];
  const sc = ship.isBoss ? 1.25 : 1.0;
  return {
    mass: base.mass * (ship.isBoss ? 1.4 : 1.0),
    spheres: base.spheres.map(([off, r]) => [off * sc, r * sc]),
  };
}

export function getTerrainMaxRadius(obs, defaultKind = 'island_tropical.glb') {
  const kind = obs.kind || defaultKind;
  const prof = ISLAND_RADIAL_PROFILES[kind] || ISLAND_RADIAL_PROFILES['island_tropical.glb'];
  const sc = obs.scale || (obs.isFortTarget ? 1.85 : 1.8);
  let mx = 0;
  for (let i = 0; i < prof.length; i++) if (prof[i] > mx) mx = prof[i];
  return Math.max(obs.radius || 12, mx * sc);
}

export function getTerrainRadiusAt(obs, worldX, worldZ, defaultKind = 'island_tropical.glb') {
  const kind = obs.kind || defaultKind;
  const prof = ISLAND_RADIAL_PROFILES[kind] || ISLAND_RADIAL_PROFILES['island_tropical.glb'];
  const sc = obs.scale || (obs.isFortTarget ? 1.85 : 1.8);
  const dx = worldX - obs.x;
  const dz = worldZ - obs.z;
  // Rotation inverse autour de Y (Three.js rotation.y : x' = x*cos + z*sin, z' = -x*sin + z*cos)
  const rotY = obs.isFortTarget ? 0 : (obs.rotY || ((obs.x * 0.13) % (Math.PI * 2)));
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  const lx = dx * c - dz * s;
  const lz = dx * s + dz * c;
  let deg = (Math.atan2(lz, lx) * 180) / Math.PI;
  if (deg < 0) deg += 360;
  const f = (deg / 10) % 36;
  const i0 = Math.floor(f);
  const i1 = (i0 + 1) % 36;
  const t = f - i0;
  const localR = prof[i0] * (1 - t) + prof[i1] * t;
  return Math.max(obs.radius || 10, localR * sc);
}

export function normalizeAngle(a) {
  let x = a;
  while (x > Math.PI) x -= Math.PI * 2;
  while (x < -Math.PI) x += Math.PI * 2;
  return x;
}

export class NavalSimulation {
  constructor(mission, zone, shipStats, dailyModifier = null) {
    this.mission = mission;
    this.zone = zone;
    this.stats = shipStats;
    this.dailyModifier = dailyModifier; // null | { id, ... }

    this.time = 0;
    this.missionTimeLeft = mission.timeLimit || 240;
    this.status = 'playing'; // 'playing' | 'victory' | 'defeat'
    this.endReason = '';
    this.weatherProgress = 0;
    this.slowMoTimer = 0;
    this.victoryAt = 0;

    // Vent réel de la mission (utilisé pour Vent Portant + fumées + voiles + girouette HUD)
    this.windAngle = mission.windAngle ?? 0.48;
    this.windStrength = (mission.windStrength || 1.0) * (dailyModifier?.id === 'mod_wind' ? 1.35 : 1.0);
    this.windDirX = Math.sin(this.windAngle);
    this.windDirZ = -Math.cos(this.windAngle);

    const modReload = dailyModifier?.id === 'mod_barrage' ? 0.70 : 1.0;
    const modDmg = dailyModifier?.id === 'mod_powder' ? 1.40 : 1.0;

    // Escalade tactique Zones 3 à 5 : ennemis et fortins plus agressifs & précis tout en restant 100 % finissables !
    const zId = zone?.id || 1;
    this.zoneAggro =
      zId >= 5
        ? { reloadMult: 0.74, dmgMult: 1.52, spread: 4.6, lead: 0.74, range: 110, sideDotMin: 0.50, fortSpread: 4.4, fortLead: 0.62, fortReloadMult: 0.75, fortDmgMult: 1.44, bossMortarCd: 4.4 }
        : zId === 4
          ? { reloadMult: 0.80, dmgMult: 1.38, spread: 5.4, lead: 0.65, range: 104, sideDotMin: 0.54, fortSpread: 5.2, fortLead: 0.52, fortReloadMult: 0.80, fortDmgMult: 1.32, bossMortarCd: 4.8 }
          : zId === 3
            ? { reloadMult: 0.86, dmgMult: 1.24, spread: 6.4, lead: 0.56, range: 98, sideDotMin: 0.58, fortSpread: 6.2, fortLead: 0.40, fortReloadMult: 0.86, fortDmgMult: 1.22, bossMortarCd: 5.4 }
            : { reloadMult: 1.0, dmgMult: 1.0, spread: 9.5, lead: 0.35, range: 90, sideDotMin: 0.66, fortSpread: 8.5, fortLead: 0.0, fortReloadMult: 1.0, fortDmgMult: 1.0, bossMortarCd: 6.2 };

    // État physique du Brigantin joueur
    const pStart = mission.playerStart || { x: 0, z: 32, heading: 0 };
    const startFwd = this.getForward(pStart.heading || 0);
    const startSpeed = shipStats.baseSpeed * 0.72;
    this.player = {
      id: 'player',
      model: 'ship_brigantine.glb',
      x: pStart.x,
      z: pStart.z,
      y: 0,
      vx: startFwd.x * startSpeed,
      vz: startFwd.z * startSpeed,
      heading: pStart.heading || 0,
      angVel: 0,
      speed: startSpeed,
      targetThrottle: 0.72,
      steerInput: 0,
      rudderAngle: 0,
      roll: 0,
      pitch: 0,
      recoilRollImpulse: 0,
      hp: shipStats.maxHp,
      maxHp: shipStats.maxHp,
      portReload: 0,
      stbdReload: 0,
      bowReload: 0,
      maxReload: shipStats.reloadSeconds * modReload,
      bowMaxReload: shipStats.reloadSeconds * modReload * 0.88,
      damageMult: modDmg,
      sailsActive: false,
      sailsEnergy: 100,
      inTailwind: false,
      tailwindRatio: 0,
      portRecoil: 0,
      stbdRecoil: 0,
      bowRecoil: 0,
      hitFlash: 0,
      sinkProgress: 0,
      ramCooldown: 0,
      scrapeCooldown: 0,
      powderBuffTimer: 0,
      burnTimer: 0,
    };

    // 3 Munitions Tactiques (1: Fer illimité, 2: Enflammés, 3: Chaînés) + bonus Quartier-Maître fastSalvo (+3 Feu/Chaîne!)
    const fastSalvoBonus = shipStats?.crewPowers?.fastSalvo ? 3 : 0;
    this.activeAmmo = 'iron';
    this.ammoStock = {
      iron: Infinity,
      fire: 12 + fastSalvoBonus,
      chain: 10 + fastSalvoBonus,
    };

    // Combo de bordées & suivi JDD
    this.combo = 0;
    this.maxCombo = 0;
    this.comboTimer = 0;
    this.critsLanded = 0;
    this.shipsSunk = 0;
    this.lootPickedCount = 0;
    this.barrelsExploded = 0;
    this.collectedLootGold = 0; // Gardé même en défaite !

    // Îles & obstacles physiques (avec rayon réel exact de plage/rocher/ponton)
    const defIslandKind = zone?.islandModel || 'island_tropical.glb';
    this.islands = (mission.islands || []).map((isl, idx) => {
      const kind = isl.kind || defIslandKind;
      const obj = {
        id: `island_${idx}`,
        ...isl,
        kind,
        scale: isl.scale || 1.8,
        isFortTarget: false,
      };
      obj.effectiveMaxRadius = getTerrainMaxRadius(obj, defIslandKind);
      return obj;
    });

    // Navires ennemis avec vraie logique navale + Phase 2 Boss + Brûlots kamikazes dès Z2
    this.enemies = (mission.enemies || []).map((e, idx) => {
      const eFwd = this.getForward(e.heading ?? Math.PI);
      const sp = e.speed || 10;
      const makeFireship =
        !e.isBoss &&
        ((zone.id >= 2 && idx === (mission.enemies.length - 1) && mission.enemies.length >= 2 && e.model === 'ship_schooner.glb') ||
          (dailyModifier?.id === 'mod_fireship' && idx === 0 && !e.isBoss));

      return {
        id: e.id || `enemy_${idx}`,
        nameFr: makeFireship ? 'Brûlot Ardent' : e.nameFr || 'Brigantin Rival',
        model: e.model || 'ship_brig_enemy.glb',
        x: e.x,
        z: e.z,
        y: 0,
        vx: eFwd.x * sp,
        vz: eFwd.z * sp,
        heading: e.heading ?? Math.PI,
        angVel: 0,
        speed: makeFireship ? sp * 1.24 : sp,
        baseSpeed: makeFireship ? sp * 1.24 : sp,
        turnRate: makeFireship ? (e.turnRate || 0.78) * 1.35 : e.turnRate || 0.75,
        hp: makeFireship ? Math.round((e.hp || 600) * 0.62) : e.hp || 760,
        maxHp: makeFireship ? Math.round((e.hp || 600) * 0.62) : e.hp || 760,
        cannonDamage: (e.cannonDamage || 42) * modDmg * this.zoneAggro.dmgMult,
        reloadDuration: (e.reload || 4.0) * modReload * this.zoneAggro.reloadMult,
        portCooldown: 1.5 + idx * 0.8,
        stbdCooldown: 2.0 + idx * 0.6,
        behavior: makeFireship ? 'fireship' : e.behavior || 'orbit_broadside',
        isFireship: makeFireship,
        orbitDir: idx % 2 === 0 ? 1 : -1,
        roll: 0,
        pitch: 0,
        recoilRollImpulse: 0,
        portRecoil: 0,
        stbdRecoil: 0,
        hitFlash: 0,
        burnTimer: 0,
        burnTick: 0,
        chainSlowTimer: 0,
        alive: true,
        sunk: false,
        sinkProgress: 0,
        isBoss: Boolean(e.isBoss),
        faction: e.faction || 'pirate', // 'pirate' | 'english'
        isMerchant: Boolean(e.isMerchant),
        hasTreasure: Boolean(e.hasTreasure),
        captured: false,
        phase: 1,
        weakPointActive: false,
        mortarCooldown: 4.5,
      };
    });

    // Convoi allié optionnel (missions d'escorte)
    this.convoy = mission.convoy
      ? {
          id: 'convoy',
          model: 'ship_convoy.glb',
          x: mission.convoy.x,
          z: mission.convoy.z,
          y: 0,
          vx: 0,
          vz: 0,
          heading: mission.convoy.heading || 0,
          speed: mission.convoy.speed || 8.5,
          hp: mission.convoy.hp || 950,
          maxHp: mission.convoy.hp || 950,
          waypoints: mission.convoy.waypoints || [{ x: 0, z: -155 }],
          wpIndex: 0,
          reachedGoal: false,
          alive: true,
          roll: 0,
          pitch: 0,
          hitFlash: 0,
          scrapeCooldown: 0,
          sinkProgress: 0,
        }
      : null;

    // Fortins côtiers destructibles (aussi obstacles solides infranchissables !)
    this.fortTargets = (mission.fortTargets || []).map((f, idx) => {
      const obj = {
        id: f.id || `fort_${idx}`,
        nameFr: f.nameFr || 'Fortin Côtier',
        kind: 'fort_coastal.glb',
        isFortTarget: true,
        scale: f.scale || 1.85,
        x: f.x,
        z: f.z,
        radius: f.radius || 14,
        hp: f.hp || 1050,
        maxHp: f.hp || 1050,
        cannonDamage: (f.cannonDamage || 52) * this.zoneAggro.fortDmgMult,
        reloadDuration: (f.reload || 3.8) * this.zoneAggro.fortReloadMult,
        cooldown: 2.2,
        alive: true,
        hitFlash: 0,
        burnTimer: 0,
        burnTick: 0,
        smokeLevel: 0,
      };
      obj.effectiveMaxRadius = getTerrainMaxRadius(obj, 'fort_coastal.glb');
      return obj;
    });

    // Anneaux / bouées de passage
    this.checkpoints = (mission.checkpoints || []).map((cp, idx) => ({
      id: `cp_${idx}`,
      x: cp.x,
      z: cp.z,
      radius: cp.radius || 18,
      passed: false,
    }));

    // Naufragés à secourir sur leurs radeaux (missions 'rescue')
    this.castaways = (mission.castaways || []).map((c, idx) => ({
      id: c.id || `castaway_${idx}`,
      x: c.x,
      z: c.z,
      y: 0,
      rescued: false,
      bobPhase: idx * 2.1,
    }));

    // Île Secrète au Trésor (missions 'plunder_bury', 'fort_treasure' & 'map_treasure') :
    // digX/digZ = croix X sur la plage ; shoreX/shoreZ = zone d'ancrage 100% en eau libre devant la collision solide !
    this.treasureSite = null;
    this.treasureOnBoard = false;
    this.mapStolen = false; // true dès qu'on vole la Carte au Trésor sur le navire anglais (mission 'map_treasure')
    this.canBuryTreasure = false;
    this.burying = null; // null | { progress: 0..1, duration: 2.35, startX, startZ, mode: 'bury' | 'dig' }
    this.treasureBuried = false;
    this.shipsBoarded = 0;
    this.castawaysRescued = 0;

    // État d'Abordage (grappins + duel épée/pistolet à silex)
    this.boardableTarget = null;
    this.boarding = null; // null | { enemyId, enemyName, isEnglish }

    if (mission.treasureSite && this.islands.length > 0) {
      const idx = Math.min(this.islands.length - 1, Math.max(0, mission.treasureSite.islandIndex ?? 0));
      const isl = this.islands[idx];
      const toCenterX = (mission.treasureSite.dirX ?? -isl.x);
      const toCenterZ = (mission.treasureSite.dirZ ?? -isl.z);
      const len = Math.max(0.01, Math.hypot(toCenterX, toCenterZ));
      const ux = toCenterX / len;
      const uz = toCenterZ / len;
      const shoreR = getTerrainRadiusAt(isl, isl.x + ux * 35, isl.z + uz * 35);
      this.treasureSite = {
        islandIndex: idx,
        islandX: isl.x,
        islandZ: isl.z,
        digX: isl.x + ux * (shoreR * 0.78),
        digZ: isl.z + uz * (shoreR * 0.78),
        shoreX: isl.x + ux * (shoreR + 10.5),
        shoreZ: isl.z + uz * (shoreR + 10.5),
        dirX: ux,
        dirZ: uz,
        radius: 22,
      };
    }

    // Garantie 100/100 missions : aucun navire, convoi, bouée ni naufragé ne démarre dans une plage, un rocher ou un ponton !
    this._ensureWaterClearance(this.player, 3.0);
    for (const e of this.enemies) {
      e.scrapeCooldown = 0;
      this._ensureWaterClearance(e, 3.0);
    }
    if (this.convoy) this._ensureWaterClearance(this.convoy, 3.0);
    for (const cp of this.checkpoints) this._ensurePointClearOfTerrain(cp, 8.0);
    for (const cw of this.castaways) this._ensurePointClearOfTerrain(cw, 9.0);

    // Barils explosifs flottants (4 par mission placés loin des îles et du spawn)
    this.barrels = [];
    this._spawnInitialBarrels();

    // Butin flottant lumineux à repêcher en mer (Coffres d'Or, Caisses Charpentier, Tonneaux Poudre)
    this.loots = [];
    this._spawnInitialLoots();

    // Zones de barrage de mortiers Boss Phase 2 (cercles rouges télégraphiés 1.9 s)
    this.mortarZones = [];

    this.projectiles = [];
    this.events = [];
    this.aimHintSide = 'starboard';
    this.shotsFired = 0;
    this.shotsHit = 0;
    this.damageTaken = 0;
  }

  _getSolidObstacles() {
    if (!this.fortTargets || this.fortTargets.length === 0) return this.islands;
    return [...this.islands, ...this.fortTargets];
  }

  _ensurePointClearOfTerrain(pt, extraMargin = 4.0) {
    const obstacles = this._getSolidObstacles();
    for (let iter = 0; iter < 4; iter++) {
      let moved = false;
      for (const obs of obstacles) {
        const dx = pt.x - obs.x;
        const dz = pt.z - obs.z;
        const d = Math.hypot(dx, dz);
        const minR = getTerrainRadiusAt(obs, pt.x, pt.z) + extraMargin;
        if (d < minR) {
          const ang = d > 0.01 ? Math.atan2(dz, dx) : 0;
          pt.x = obs.x + Math.cos(ang) * (minR + 0.8);
          pt.z = obs.z + Math.sin(ang) * (minR + 0.8);
          moved = true;
        }
      }
      if (!moved) break;
    }
  }

  _ensureWaterClearance(ship, extraMargin = 2.5) {
    const hull = getShipHullProfile(ship);
    const maxHullExtent = Math.max(...hull.spheres.map(([off, r]) => Math.abs(off) + r));
    this._ensurePointClearOfTerrain(ship, maxHullExtent + extraMargin);
  }

  _isSpotClear(x, z, minClear = 15) {
    if (Math.hypot(x - this.player.x, z - this.player.z) < 22) return false;
    for (const obs of this._getSolidObstacles()) {
      const rExact = getTerrainRadiusAt(obs, x, z);
      if (Math.hypot(x - obs.x, z - obs.z) < rExact + minClear) return false;
    }
    for (const e of this.enemies) {
      if (Math.hypot(x - e.x, z - e.z) < 16) return false;
    }
    return true;
  }

  _spawnInitialBarrels() {
    const seed = (this.mission.id || 1) * 17;
    const count = 4;
    for (let i = 0; i < count; i++) {
      for (let attempt = 0; attempt < 18; attempt++) {
        const ang = ((i + 0.5) / count) * Math.PI * 2 + ((seed + attempt * 1.37) % 6.28);
        const rad = 26 + ((seed * 7 + i * 23 + attempt * 11) % 58);
        const bx = this.player.x * 0.35 + Math.cos(ang) * rad;
        const bz = this.player.z * 0.25 - 24 + Math.sin(ang) * rad;
        if (this._isSpotClear(bx, bz, 12)) {
          this.barrels.push({
            id: `barrel_${i}`,
            x: bx,
            z: bz,
            y: 0,
            alive: true,
          });
          break;
        }
      }
    }
  }

  _spawnInitialLoots() {
    const count = this.dailyModifier?.id === 'mod_treasure' ? 4 : 2;
    const types = ['gold_chest', 'repair_crate', 'powder_keg', 'gold_chest'];
    const seed = (this.mission.id || 1) * 29;
    for (let i = 0; i < count; i++) {
      for (let attempt = 0; attempt < 16; attempt++) {
        const ang = (i * 2.1 + seed * 0.4 + attempt * 0.9) % (Math.PI * 2);
        const rad = 28 + ((seed + i * 19 + attempt * 9) % 44);
        const lx = this.player.x * 0.3 + Math.cos(ang) * rad;
        const lz = this.player.z * 0.3 - 18 + Math.sin(ang) * rad;
        if (this._isSpotClear(lx, lz, 10)) {
          this.loots.push({
            id: `loot_init_${i}`,
            kind: types[i % types.length],
            x: lx,
            z: lz,
            y: 0,
            alive: true,
            age: 0,
          });
          break;
        }
      }
    }
  }

  _spawnDropLoot(x, z, guaranteedGold = false) {
    const roll = Math.random();
    const kind = guaranteedGold || roll < 0.48
      ? 'gold_chest'
      : roll < 0.78
        ? 'repair_crate'
        : 'powder_keg';
    this.loots.push({
      id: `loot_${Math.round(this.time * 100)}_${this.loots.length}`,
      kind,
      x: x + (Math.random() - 0.5) * 4,
      z: z + (Math.random() - 0.5) * 4,
      y: 0,
      alive: true,
      age: 0,
    });
  }

  setAmmoType(kind) {
    if (kind !== 'iron' && kind !== 'fire' && kind !== 'chain') return false;
    if (kind !== 'iron' && (this.ammoStock[kind] || 0) <= 0) return false;
    this.activeAmmo = kind;
    return true;
  }

  pushEvent(ev) {
    this.events.push(ev);
  }

  consumeEvents() {
    if (this.events.length === 0) return [];
    const out = this.events;
    this.events = [];
    return out;
  }

  setControls({ steer = 0, throttle = 0.72, sailsPressed = false, aimSide = null }) {
    this.player.steerInput = Math.max(-1, Math.min(1, steer));
    this.player.targetThrottle = Math.max(-0.72, Math.min(1.0, throttle));
    if (aimSide === 'port' || aimSide === 'starboard' || aimSide === 'bow') {
      this.aimHintSide = aimSide;
    }
    // Marche arrière franche : replie immédiatement les voiles pour dégager la proue en < 1 s !
    const wantSails = this.player.targetThrottle >= 0 && Boolean(sailsPressed) && this.player.sailsEnergy > 6;
    if (wantSails && !this.player.sailsActive) {
      this.pushEvent({ type: 'sails_up' });
    }
    this.player.sailsActive = wantSails;
  }

  getForward(heading) {
    return { x: Math.sin(heading), z: -Math.cos(heading) };
  }

  getStarboardRight(heading) {
    return { x: Math.cos(heading), z: Math.sin(heading) };
  }

  // Balistique gravitaire unifiée : y(t) = sy + vy*t - 0.5*GRAVITY*t²
  solveBallistic(sx, sy, sz, tx, ty, tz, horizSpeed = 68) {
    const dx = tx - sx;
    const dz = tz - sz;
    const dist = Math.max(4.0, Math.hypot(dx, dz));
    const duration = Math.max(0.32, Math.min(1.45, dist / horizSpeed));
    const vx = dx / duration;
    const vz = dz / duration;
    const vy = (ty - sy + 0.5 * GRAVITY * duration * duration) / duration;
    return { vx, vy, vz, duration };
  }

  // Vérifier si l'arc balistique percute une île/rocher (ZÉRO tir à travers un rocher !)
  checkIslandArcBlock(sx, sy, sz, vx, vy, vz, duration) {
    if (!this.islands.length) return null;
    const steps = 16;
    for (let s = 1; s < steps; s++) {
      const t = (s / steps) * duration;
      const px = sx + vx * t;
      const pz = sz + vz * t;
      const py = sy + vy * t - 0.5 * GRAVITY * t * t;
      if (py < 0) return null;
      for (const isl of this.islands) {
        const rad = (isl.radius || 14) * 0.90;
        const d = Math.hypot(px - isl.x, pz - isl.z);
        if (d < rad) {
          // Profil conique rocheux de l'île
          const peakH = (isl.scale || 1.8) * 9.5;
          const rimH = 4.2;
          const islH = rimH + (1.0 - d / rad) * peakH;
          if (py < islH) {
            return { x: px, y: Math.max(1.0, py), z: pz, t, u: s / steps };
          }
        }
      }
    }
    return null;
  }

  computeAimSolution(side) {
    const p = this.player;
    const fwd = this.getForward(p.heading);
    const right = this.getStarboardRight(p.heading);
    const isBow = side === 'bow';
    const sideSign = side === 'starboard' ? 1 : -1;
    const baseDirX = isBow ? fwd.x : right.x * sideSign;
    const baseDirZ = isBow ? fwd.z : right.z * sideSign;
    const perpDirX = -baseDirZ;
    const perpDirZ = baseDirX;

    const range = isBow ? this.stats.cannonRange * 1.08 : this.stats.cannonRange;
    const projSpeed = this.activeAmmo === 'chain' ? 62 : isBow ? 74 : 70;
    const originX = isBow ? p.x + fwd.x * 4.45 : p.x + baseDirX * 2.05;
    const originY = isBow ? p.y + 2.08 : p.y + 1.95;
    const originZ = isBow ? p.z + fwd.z * 4.45 : p.z + baseDirZ * 2.05;

    // TIR 100 % DROIT (ZÉRO tête chercheuse / ZÉRO visée automatique !) :
    // PROUE tire strictement tout droit devant ; BÂBORD / TRIBORD tirent strictement perpendiculairement sur le côté.
    const shotDist = range * 0.86;
    let endX = originX + baseDirX * shotDist;
    let endZ = originZ + baseDirZ * shotDist;
    let endY = 0.2;

    // Simple indicateur visuel de réticule rouge SI une cible se trouve réellement dans l'axe droit du tir (sans jamais dévier les boulets !)
    let linedTarget = null;
    let bestAlong = Infinity;
    const candidates = [
      ...this.enemies.filter((e) => e.alive),
      ...this.fortTargets.filter((f) => f.alive),
      ...this.barrels.filter((b) => b.alive).map((b) => ({ ...b, isBarrel: true })),
    ];

    for (const c of candidates) {
      const dx = c.x - originX;
      const dz = c.z - originZ;
      const along = dx * baseDirX + dz * baseDirZ;
      if (along < 4 || along > shotDist + 4) continue;
      const perp = Math.abs(dx * perpDirX + dz * perpDirZ);
      const corridorHalf = c.isBarrel ? 4.2 : (c.isBoss ? 7.2 : (c.isFortTarget ? 6.8 : (isBow ? 4.8 : 5.6)));
      if (perp <= corridorHalf && along < bestAlong) {
        bestAlong = along;
        linedTarget = c;
      }
    }

    const bal = this.solveBallistic(originX, originY, originZ, endX, endY, endZ, projSpeed);
    const block = this.checkIslandArcBlock(originX, originY, originZ, bal.vx, bal.vy, bal.vz, bal.duration);
    let blockedByIsland = false;
    if (block) {
      blockedByIsland = true;
      endX = block.x;
      endY = block.y;
      endZ = block.z;
    }

    return {
      side,
      originX,
      originY,
      originZ,
      endX,
      endY,
      endZ,
      vx: bal.vx,
      vy: bal.vy,
      vz: bal.vz,
      duration: blockedByIsland ? block.t : bal.duration,
      fullDuration: bal.duration,
      locked: Boolean(linedTarget) && !blockedByIsland,
      blockedByIsland,
      target: linedTarget,
    };
  }

  getVisualAimSide() {
    const port = this.computeAimSolution('port');
    const stbd = this.computeAimSolution('starboard');
    const bow = this.computeAimSolution('bow');
    if (bow.locked && !port.locked && !stbd.locked) return bow;
    if (stbd.locked && !port.locked && !bow.locked) return stbd;
    if (port.locked && !stbd.locked && !bow.locked) return port;
    if (bow.locked && this.aimHintSide === 'bow') return bow;
    if (stbd.locked && port.locked) {
      return this.aimHintSide === 'port' ? port : stbd;
    }
    if (bow.locked) return bow;
    if (stbd.locked) return stbd;
    if (port.locked) return port;

    const nearest = this.enemies.find((e) => e.alive) || this.fortTargets.find((f) => f.alive);
    if (nearest) {
      const fwd = this.getForward(this.player.heading);
      const right = this.getStarboardRight(this.player.heading);
      const dx = nearest.x - this.player.x;
      const dz = nearest.z - this.player.z;
      const dist = Math.max(1, Math.hypot(dx, dz));
      const dotFwd = (dx * fwd.x + dz * fwd.z) / dist;
      if (dotFwd > 0.72) return bow;
      return dx * right.x + dz * right.z >= 0 ? stbd : port;
    }
    if (this.aimHintSide === 'bow') return bow;
    return this.aimHintSide === 'port' ? port : stbd;
  }

  firePlayerBroadside(side) {
    if (this.status !== 'playing') return false;
    const p = this.player;
    const isBow = side === 'bow';
    if (side === 'port' && p.portReload > 0) return false;
    if (side === 'starboard' && p.stbdReload > 0) return false;
    if (isBow && p.bowReload > 0) return false;

    this.aimHintSide = side;
    if (side === 'port') {
      p.portReload = p.maxReload;
      p.portRecoil = 1.0;
      p.recoilRollImpulse -= 0.11; // Coup de roulis opposé au tir
    } else if (side === 'starboard') {
      p.stbdReload = p.maxReload;
      p.stbdRecoil = 1.0;
      p.recoilRollImpulse += 0.11;
    } else {
      p.bowReload = p.bowMaxReload;
      p.bowRecoil = 1.0;
      p.pitch = Math.max(-0.14, p.pitch - 0.035); // Légère secousse de tangage au tir de proue
    }

    // Gérer stock munitions tactiques (fallback automatique sur Fer si épuisé)
    let ammo = this.activeAmmo;
    if (ammo !== 'iron') {
      if ((this.ammoStock[ammo] || 0) > 0) {
        this.ammoStock[ammo] -= 1;
        if (this.ammoStock[ammo] <= 0) this.activeAmmo = 'iron';
      } else {
        ammo = 'iron';
        this.activeAmmo = 'iron';
      }
    }

    const sol = this.computeAimSolution(side);
    const right = this.getStarboardRight(p.heading);
    const fwd = this.getForward(p.heading);
    const sideSign = side === 'starboard' ? 1 : -1;

    const powderMult = p.powderBuffTimer > 0 ? 1.25 : 1.0;
    const comboBonus = 1 + Math.min(0.45, Math.max(0, this.combo - 1) * 0.12);
    const salvoStep = this.stats?.crewPowers?.fastSalvo ? 0.02 : 0.04;

    if (isBow) {
      // 2 canons de chasse de proue tirés en rafale droit devant dans l'axe du cap !
      const perBallDmg = this.stats.cannonDamage * p.damageMult * powderMult * comboBonus * 0.38;
      const projSpeed = ammo === 'chain' ? 64 : 74;
      const bowOffsets = [-0.62, 0.62];
      bowOffsets.forEach((off, idx) => {
        const sx = p.x + fwd.x * 4.45 + right.x * off;
        const sy = p.y + 2.08;
        const sz = p.z + fwd.z * 4.45 + right.z * off;
        const tx = sol.endX + right.x * off;
        const tz = sol.endZ + right.z * off;
        const bal = this.solveBallistic(sx, sy, sz, tx, sol.endY, tz, projSpeed);

        this.projectiles.push({
          owner: 'player',
          ammo,
          side: 'bow',
          sx,
          sy,
          sz,
          vx: bal.vx,
          vy: bal.vy,
          vz: bal.vz,
          t: -idx * salvoStep,
          duration: bal.duration,
          damage: perBallDmg,
          salvoId: this.shotsFired,
          barrelIndex: idx,
          curX: sx,
          curY: sy,
          curZ: sz,
          active: idx === 0,
        });
      });

      this.shotsFired += 1;
      this.pushEvent({
        type: 'cannon',
        owner: 'player',
        shipId: 'player',
        side: 'bow',
        ammo,
        salvoDelay: salvoStep,
        x: sol.originX,
        y: p.y + 2.08,
        z: sol.originZ,
        dirX: fwd.x,
        dirZ: fwd.z,
      });
      return true;
    }

    const perBallDmg = (this.stats.cannonDamage * p.damageMult * powderMult * comboBonus) / 3;
    const projSpeed = ammo === 'chain' ? 62 : 70;

    // 3 boulets tirés en feu roulant strictement parallèles perpendiculaires au flanc (0 tête chercheuse !)
    const offsets = [-1.95, 0, 1.95];
    offsets.forEach((off, idx) => {
      const sx = p.x + right.x * sideSign * 2.05 + fwd.x * off;
      const sy = p.y + 1.95;
      const sz = p.z + right.z * sideSign * 2.05 + fwd.z * off;
      const tx = sol.endX + fwd.x * off;
      const tz = sol.endZ + fwd.z * off;
      const bal = this.solveBallistic(sx, sy, sz, tx, sol.endY, tz, projSpeed);

      this.projectiles.push({
        owner: 'player',
        ammo,
        side,
        sx,
        sy,
        sz,
        vx: bal.vx,
        vy: bal.vy,
        vz: bal.vz,
        t: -idx * salvoStep, // Feu roulant 40 ms (20 ms avec fastSalvo) !
        duration: bal.duration,
        damage: perBallDmg,
        salvoId: this.shotsFired,
        barrelIndex: idx,
        curX: sx,
        curY: sy,
        curZ: sz,
        active: idx === 0,
      });
    });

    this.shotsFired += 1;
    this.pushEvent({
      type: 'cannon',
      owner: 'player',
      shipId: 'player',
      side,
      ammo,
      salvoDelay: salvoStep,
      x: sol.originX,
      y: p.y + 2.0,
      z: sol.originZ,
      dirX: right.x * sideSign,
      dirZ: right.z * sideSign,
    });
    return true;
  }

  _fireEnemyBroadside(ship, sideSign, target) {
    const right = this.getStarboardRight(ship.heading);
    const fwd = this.getForward(ship.heading);
    const dx = target.x - ship.x;
    const dz = target.z - ship.z;
    const dist = Math.max(12, Math.hypot(dx, dz));
    const estT = Math.min(1.25, dist / 62);

    // Anticipation & précision renforcées en Zones 3-5 (toujours esquivable avec VOILES ; convoi allié préservé)
    const isConvoyTarget = this.convoy && target === this.convoy;
    const spreadSpan = isConvoyTarget ? 9.5 : this.zoneAggro.spread;
    const leadK = isConvoyTarget ? 0.35 : this.zoneAggro.lead;
    const spread = (Math.random() - 0.5) * spreadSpan;
    const tx = target.x + (target.vx || 0) * estT * leadK + fwd.x * spread;
    const tz = target.z + (target.vz || 0) * estT * leadK + fwd.z * spread;

    ship.recoilRollImpulse += sideSign * 0.09;

    const offsets = ship.isBoss ? [-2.2, 0, 2.2] : [-1.5, 1.5];
    const perDmg = ship.cannonDamage / offsets.length;
    offsets.forEach((off, idx) => {
      const sx = ship.x + right.x * sideSign * 1.9 + fwd.x * off;
      const sy = ship.y + 1.95;
      const sz = ship.z + right.z * sideSign * 1.9 + fwd.z * off;
      const bal = this.solveBallistic(sx, sy, sz, tx + fwd.x * off * 0.7, 0.5, tz + fwd.z * off * 0.7, 62);
      this.projectiles.push({
        owner: 'enemy',
        ammo: 'iron',
        sx,
        sy,
        sz,
        vx: bal.vx,
        vy: bal.vy,
        vz: bal.vz,
        t: -idx * 0.045,
        duration: bal.duration,
        damage: perDmg,
        curX: sx,
        curY: sy,
        curZ: sz,
        active: idx === 0,
      });
    });

    this.pushEvent({
      type: 'cannon',
      owner: 'enemy',
      shipId: ship.id,
      side: sideSign > 0 ? 'starboard' : 'port',
      x: ship.x + right.x * sideSign * 1.9,
      y: ship.y + 2.0,
      z: ship.z + right.z * sideSign * 1.9,
      dirX: right.x * sideSign,
      dirZ: right.z * sideSign,
    });
  }

  _detonateBarrel(barrel) {
    if (!barrel.alive) return;
    barrel.alive = false;
    this.barrelsExploded += 1;
    const blastR = 18.0;

    // Dégâts de zone 18 m aux ennemis & forts
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d = Math.hypot(e.x - barrel.x, e.z - barrel.z);
      if (d <= blastR) {
        const falloff = 1 - (d / blastR) * 0.45;
        const dmg = Math.round(260 * falloff);
        e.hp = Math.max(0, e.hp - dmg);
        e.hitFlash = 1.0;
        e.burnTimer = Math.max(e.burnTimer, 4.0);
        this.pushEvent({ type: 'hit_wood', x: e.x, y: e.y + 2.4, z: e.z, dmg, isCrit: true, fromBarrel: true });
        if (e.hp <= 0) this._killEnemy(e);
      }
    }
    for (const ft of this.fortTargets) {
      if (!ft.alive) continue;
      const d = Math.hypot(ft.x - barrel.x, ft.z - barrel.z);
      if (d <= blastR + (ft.radius || 12) * 0.5) {
        const dmg = 260;
        ft.hp = Math.max(0, ft.hp - dmg);
        ft.hitFlash = 1.0;
        ft.smokeLevel = 1 - ft.hp / ft.maxHp;
        this.pushEvent({ type: 'hit_wood', x: ft.x, y: 4.0, z: ft.z, dmg, isCrit: true });
        if (ft.hp <= 0) {
          ft.alive = false;
          this.pushEvent({ type: 'sink', x: ft.x, z: ft.z, name: ft.nameFr });
        }
      }
    }
    // Léger risque si le joueur est collé au baril (< 11 m)
    const dp = Math.hypot(this.player.x - barrel.x, this.player.z - barrel.z);
    if (dp < 11.0) {
      const pDmg = Math.round(65 * (1 - dp / 11.0));
      this.player.hp = Math.max(1, this.player.hp - pDmg);
      this.player.hitFlash = 1.0;
      this.pushEvent({ type: 'hit_player', x: this.player.x, y: 2.0, z: this.player.z, dmg: pDmg });
    }
    // Chaîne explosive si un autre baril est proche !
    for (const other of this.barrels) {
      if (other.alive && Math.hypot(other.x - barrel.x, other.z - barrel.z) <= blastR) {
        this._detonateBarrel(other);
      }
    }

    this.pushEvent({ type: 'barrel_explode', x: barrel.x, y: barrel.y + 0.8, z: barrel.z, radius: blastR });
  }

  _killEnemy(e, captured = false) {
    if (!e.alive) return;
    e.alive = false;
    e.captured = Boolean(captured);
    e.sunk = !captured;
    this.shipsSunk += 1;
    if (captured) this.shipsBoarded += 1;

    // Si ce navire portait le Trésor ou la Carte au Trésor de la mission :
    if (e.hasTreasure && !this.treasureOnBoard && !this.mapStolen) {
      if (this.mission.type === 'map_treasure') {
        // Carte au Trésor volée sur le navire anglais -> révèle l'Île Secrète X !
        this.mapStolen = true;
        this.collectedLootGold += 85;
        this.pushEvent({ type: 'map_stolen', x: this.player.x, y: 2.4, z: this.player.z });
      } else {
        const distP = Math.hypot(this.player.x - e.x, this.player.z - e.z);
        if (captured || distP < 24) {
          this.treasureOnBoard = true;
          this.collectedLootGold += 95;
          this.pushEvent({ type: 'treasure_loaded', x: this.player.x, y: 2.2, z: this.player.z });
        } else {
          this.loots.push({
            id: `royal_treasure_${Math.round(this.time * 100)}`,
            kind: 'royal_treasure',
            x: e.x,
            z: e.z,
            y: 0,
            alive: true,
            age: 0,
          });
          this.pushEvent({ type: 'treasure_dropped', x: e.x, z: e.z });
        }
      }
    }

    this._spawnDropLoot(e.x, e.z, e.isBoss || e.isFireship || e.faction === 'english');
    this.pushEvent({ type: captured ? 'board_captured' : 'sink', x: e.x, z: e.z, name: e.nameFr, isBoss: e.isBoss });
  }

  // Démarrer un abordage (lance les grappins entre les deux navires & ouvre le duel épée + pistolet à silex)
  startBoarding() {
    if (this.status !== 'playing' || this.boarding || this.burying) return null;
    const e = this.boardableTarget;
    if (!e || !e.alive) return null;
    this.boarding = {
      enemyId: e.id,
      enemyName: e.nameFr,
      isEnglish: e.faction === 'english',
      isBoss: Boolean(e.isBoss),
      enemyMaxHp: e.isBoss ? 140 : e.faction === 'english' ? 115 : 100,
    };
    this.player.vx *= 0.2;
    this.player.vz *= 0.2;
    this.player.speed = 1.5;
    e.vx *= 0.2;
    e.vz *= 0.2;
    e.speed = 1.5;
    this.pushEvent({ type: 'boarding_start', x: (this.player.x + e.x) * 0.5, z: (this.player.z + e.z) * 0.5, enemyId: e.id });
    return this.boarding;
  }

  completeBoardingVictory() {
    if (!this.boarding) return false;
    const e = this.enemies.find((x) => x.id === this.boarding.enemyId);
    this.boarding = null;
    this.boardableTarget = null;
    if (e && e.alive) {
      e.hp = 0;
      this.collectedLootGold += e.faction === 'english' ? 90 : 65;
      this._killEnemy(e, true);
    }
    return true;
  }

  abortBoardingDefeat() {
    if (!this.boarding) return false;
    const e = this.enemies.find((x) => x.id === this.boarding.enemyId);
    this.boarding = null;
    // Les grappins cèdent : recul de séparation + léger dégât sans bloquer le joueur
    if (e && e.alive) {
      const dx = this.player.x - e.x;
      const dz = this.player.z - e.z;
      const d = Math.max(0.1, Math.hypot(dx, dz));
      this.player.x += (dx / d) * 6;
      this.player.z += (dz / d) * 6;
      this.player.hp = Math.max(80, this.player.hp - 110);
      this.player.hitFlash = 1.0;
    }
    return true;
  }

  // Lancer la séquence d'enterrement ou de déterrage du trésor sur l'Île Secrète (chaloupe + sable + drapeau X!)
  startBuryingTreasure() {
    const ready = this.mission.type === 'map_treasure' ? this.mapStolen : this.treasureOnBoard;
    if (this.status !== 'playing' || !ready || !this.canBuryTreasure || this.burying || !this.treasureSite) {
      return false;
    }
    this.burying = {
      progress: 0,
      duration: 2.35,
      mode: this.mission.type === 'map_treasure' ? 'dig' : 'bury',
      startX: this.player.x,
      startZ: this.player.z,
      digX: this.treasureSite.digX,
      digZ: this.treasureSite.digZ,
    };
    this.player.vx *= 0.15;
    this.player.vz *= 0.15;
    this.player.speed = 0.8;
    this.pushEvent({ type: 'bury_start', mode: this.burying.mode, x: this.treasureSite.digX, z: this.treasureSite.digZ });
    return true;
  }

  // Collisions solides 3 sphères (poupe / centre / proue) contre TOUTES les îles (plages, rochers, pontons) & fortins
  // 2 itérations pour garantir 0 cm de traversée même plein gaz sous voiles,
  // + glissement naturel le long du rivage + répulsion douce vers le large + garde-fou anti-blocage > 0,45 s !
  _resolveIslandCollisions(ship, _legacyRadius = 4.2, isPlayer = false, dt = 0) {
    const obstacles = this._getSolidObstacles();
    const hull = getShipHullProfile(ship);
    const maxHullExtent = Math.max(...hull.spheres.map(([off, r]) => Math.abs(off) + r));
    const startX = ship.x;
    const startZ = ship.z;
    let anyHit = false;
    let hitX = ship.x;
    let hitZ = ship.z;
    let maxPush = 0;
    let sumNx = 0;
    let sumNz = 0;
    let hitCount = 0;

    for (let pass = 0; pass < 2; pass++) {
      const fwd = this.getForward(ship.heading);
      for (const obs of obstacles) {
        // Rejet rapide broad-phase
        const cdx = ship.x - obs.x;
        const cdz = ship.z - obs.z;
        const maxObsR = obs.effectiveMaxRadius || getTerrainMaxRadius(obs);
        if (cdx * cdx + cdz * cdz > (maxObsR + maxHullExtent + 2.0) * (maxObsR + maxHullExtent + 2.0)) {
          continue;
        }

        for (const [off, sr] of hull.spheres) {
          const sx = ship.x + fwd.x * off;
          const sz = ship.z + fwd.z * off;
          const dx = sx - obs.x;
          const dz = sz - obs.z;
          const d = Math.hypot(dx, dz);
          const shoreR = getTerrainRadiusAt(obs, sx, sz);
          const minD = shoreR + sr;
          if (d < minD) {
            const nx = d > 0.001 ? dx / d : 1;
            const nz = d > 0.001 ? dz / d : 0;
            const push = minD - d;
            ship.x += nx * (push + 0.03);
            ship.z += nz * (push + 0.03);
            anyHit = true;
            sumNx += nx;
            sumNz += nz;
            hitCount++;
            if (push > maxPush) {
              maxPush = push;
              hitX = sx - nx * sr;
              hitZ = sz - nz * sr;
            }

            // Annuler fermement la composante qui entre dans l'île + répulsion douce vers le large
            const isReversing = (ship.targetThrottle ?? 1) < -0.05 || (ship.speed || 0) < -0.2;
            if (ship.vx !== undefined && ship.vz !== undefined) {
              const vDotN = ship.vx * nx + ship.vz * nz;
              if (vDotN < 0) {
                ship.vx -= vDotN * nx * 1.28;
                ship.vz -= vDotN * nz * 1.28;
              }
              // Légère poussée sortante vers le large pour décoller immédiatement la coque du rocher
              ship.vx += nx * 1.65;
              ship.vz += nz * 1.65;
              ship.vx *= 0.94;
              ship.vz *= 0.94;
            }
            if (!isReversing && (ship.speed || 0) > 0) {
              ship.speed = Math.max(2.0, ship.speed * 0.91);
            }

            // Couple automatique de dégagement le long de la tangente du rivage (VERS LE LARGE, jamais vers la falaise!)
            // Rappel géométrique : forward = (sin h, -cos h), right = (cos h, sin h)
            // => right · normal = cos(h)*nx + sin(h)*nz = fNow.x * nz - fNow.z * nx
            // Si right · normal >= 0, la mer libre est à TRIBORD (+heading) -> tangSign = +1 !
            if (!isReversing) {
              const fNow = this.getForward(ship.heading);
              const rightDotN = fNow.x * nz - fNow.z * nx;
              const fwdDotN = fNow.x * nx + fNow.z * nz; // < 0 si la proue pointe dans l'île
              let tangSign = rightDotN >= 0 ? 1 : -1;
              // Si le joueur braque déjà clairement le gouvernail, favoriser son côté s'il ne fonce pas plein mur
              if (isPlayer && Math.abs(ship.steerInput || 0) > 0.35 && Math.abs(rightDotN) < 0.25) {
                tangSign = Math.sign(ship.steerInput);
              }
              const bowFactor = off > 0 ? 1.45 : 0.72;
              const headOnBoost = fwdDotN < -0.15 ? 1.45 : 0.9;
              const turnDelta = tangSign * 0.068 * bowFactor * headOnBoost;
              ship.heading = normalizeAngle(ship.heading + turnDelta);
              if (ship.angVel !== undefined) {
                ship.angVel = ship.angVel * 0.8 + tangSign * 0.45;
              }
            }
          }
        }
      }
    }

    // Garde-fou anti-blocage absolu (vague de ressac douce si bloqué contre un angle de falaise/plage > 0,45 s !)
    if (dt > 0) {
      const prevX = ship._lastFreeX ?? startX;
      const prevZ = ship._lastFreeZ ?? startZ;
      const movedDist = Math.hypot(ship.x - prevX, ship.z - prevZ);
      const isReversing = (ship.targetThrottle ?? 1) < -0.05;

      if (anyHit && hitCount > 0) {
        const nLen = Math.max(0.001, Math.hypot(sumNx, sumNz));
        const anx = sumNx / nLen;
        const anz = sumNz / nLen;
        const fNow = this.getForward(ship.heading);
        const fwdDotN = fNow.x * anx + fNow.z * anz;
        const stuckMotion = movedDist < Math.max(0.18, 4.2 * dt) || fwdDotN < -0.32;

        if (!isReversing && stuckMotion) {
          ship._shoreStuckTimer = (ship._shoreStuckTimer || 0) + dt;
          if (ship._shoreStuckTimer > 0.45) {
            // Vague de ressac : dégage proprement la coque vers le large libre et l'aligne parallèlement à la côte !
            ship.x += anx * 3.1;
            ship.z += anz * 3.1;

            const rightDotN = fNow.x * anz - fNow.z * anx;
            let tangSign = rightDotN >= 0 ? 1 : -1;
            if (isPlayer && Math.abs(ship.steerInput || 0) > 0.3) {
              tangSign = Math.sign(ship.steerInput);
            }
            // Tangente côtière légèrement ouverte vers le large (+22° vers la mer libre)
            const outAngle = Math.atan2(anx, -anz);
            const targetHeading = normalizeAngle(outAngle - tangSign * (Math.PI * 0.36));
            const hDiff = normalizeAngle(targetHeading - ship.heading);
            ship.heading = normalizeAngle(ship.heading + Math.max(-0.95, Math.min(0.95, hDiff * 0.85)));

            const newFwd = this.getForward(ship.heading);
            const freeSpeed = Math.max(6.5, (ship.speed || 5.0));
            ship.speed = freeSpeed;
            if (ship.vx !== undefined && ship.vz !== undefined) {
              ship.vx = newFwd.x * freeSpeed * 0.72 + anx * 4.8;
              ship.vz = newFwd.z * freeSpeed * 0.72 + anz * 4.8;
            }
            ship._shoreStuckTimer = 0;

            // Passe de sécurité post-ressac pour ne jamais pousser dans une seconde île voisine
            for (const obs of obstacles) {
              const fwdPost = this.getForward(ship.heading);
              for (const [off, sr] of hull.spheres) {
                const sx = ship.x + fwdPost.x * off;
                const sz = ship.z + fwdPost.z * off;
                const dx = sx - obs.x;
                const dz = sz - obs.z;
                const d = Math.hypot(dx, dz);
                const minD = getTerrainRadiusAt(obs, sx, sz) + sr;
                if (d < minD) {
                  const nx = d > 0.001 ? dx / d : 1;
                  const nz = d > 0.001 ? dz / d : 0;
                  ship.x += nx * (minD - d + 0.05);
                  ship.z += nz * (minD - d + 0.05);
                }
              }
            }
          }
        } else {
          ship._shoreStuckTimer = Math.max(0, (ship._shoreStuckTimer || 0) - dt * 1.5);
        }
      } else {
        ship._shoreStuckTimer = Math.max(0, (ship._shoreStuckTimer || 0) - dt * 2.5);
      }
      ship._lastFreeX = ship.x;
      ship._lastFreeZ = ship.z;
    }

    if (anyHit && isPlayer && maxPush > 0.08 && (ship.scrapeCooldown || 0) <= 0) {
      ship.scrapeCooldown = 0.55;
      ship.recoilRollImpulse = (ship.recoilRollImpulse || 0) + (Math.random() > 0.5 ? 0.045 : -0.045);
      this.pushEvent({ type: 'scrape', x: hitX, z: hitZ, kind: 'shore' });
    }

    const r = Math.hypot(ship.x, ship.z);
    if (r > ARENA_RADIUS) {
      const k = ARENA_RADIUS / r;
      ship.x *= k;
      ship.z *= k;
      const toCenter = Math.atan2(-ship.x, ship.z);
      ship.heading += normalizeAngle(toCenter - ship.heading) * 0.10;
    }
  }

  // Collisions solides coque-contre-coque (3 sphères avant/centre/arrière) entre deux navires — 0 traversée possible !
  _resolveShipPairCollision(a, b, isPlayerPair = false) {
    const hullA = getShipHullProfile(a);
    const hullB = getShipHullProfile(b);
    const extA = Math.max(...hullA.spheres.map(([o, r]) => Math.abs(o) + r));
    const extB = Math.max(...hullB.spheres.map(([o, r]) => Math.abs(o) + r));
    const cdx = a.x - b.x;
    const cdz = a.z - b.z;
    const broad = extA + extB + 1.5;
    if (cdx * cdx + cdz * cdz > broad * broad) return null;

    const invMA = 1 / hullA.mass;
    const invMB = 1 / hullB.mass;
    const invSum = invMA + invMB;
    const wA = invMA / invSum;
    const wB = invMB / invSum;

    let hitInfo = null;
    for (let pass = 0; pass < 2; pass++) {
      const fwdA = this.getForward(a.heading);
      const fwdB = this.getForward(b.heading);
      for (const [offA, rA] of hullA.spheres) {
        const ax = a.x + fwdA.x * offA;
        const az = a.z + fwdA.z * offA;
        for (const [offB, rB] of hullB.spheres) {
          const bx = b.x + fwdB.x * offB;
          const bz = b.z + fwdB.z * offB;
          const dx = ax - bx;
          const dz = az - bz;
          const d = Math.hypot(dx, dz);
          const minD = rA + rB;
          if (d < minD) {
            const nx = d > 0.001 ? dx / d : (cdx >= 0 ? 1 : -1);
            const nz = d > 0.001 ? dz / d : 0;
            const pen = minD - d;
            // Séparation ferme 100 % (légèrement majorée pour ne jamais recoller au même tick)
            const sep = pen + 0.04;
            a.x += nx * sep * wA;
            a.z += nz * sep * wA;
            b.x -= nx * sep * wB;
            b.z -= nz * sep * wB;

            // Impulsion de vitesse + rebond doux + glissement coque-contre-coque
            const avx = a.vx || 0, avz = a.vz || 0;
            const bvx = b.vx || 0, bvz = b.vz || 0;
            const rvx = avx - bvx;
            const rvz = avz - bvz;
            const relNorm = rvx * nx + rvz * nz;
            if (relNorm < 0) {
              const restitution = 0.30;
              const j = -(1 + restitution) * relNorm;
              if (a.vx !== undefined) {
                a.vx += nx * j * wA;
                a.vz += nz * j * wA;
              }
              if (b.vx !== undefined) {
                b.vx -= nx * j * wB;
                b.vz -= nz * j * wB;
              }
            }
            a.speed = Math.max(2.0, (a.speed || 0) * 0.92);
            b.speed = Math.max(2.0, (b.speed || 0) * 0.92);

            // Léger couple naturel pour faire glisser les deux coques sans s'encastrer (vers l'extérieur de l'autre coque!)
            const tangA = fwdA.x * nz - fwdA.z * nx >= 0 ? 1 : -1;
            const tangB = fwdB.x * (-nz) - fwdB.z * (-nx) >= 0 ? 1 : -1;
            a.heading = normalizeAngle(a.heading + tangA * 0.025 * wA);
            b.heading = normalizeAngle(b.heading + tangB * 0.025 * wB);

            if (!hitInfo || pen > hitInfo.pen) {
              hitInfo = {
                nx, nz, pen,
                cx: (ax + bx) * 0.5,
                cz: (az + bz) * 0.5,
                isPlayerPair,
              };
            }
          }
        }
      }
    }
    return hitInfo;
  }

  _updateShipWavesAndAttitude(ship, dt, waveAmp, steerFactor = 0, extraRoll = 0) {
    ship.y = sampleWaveHeight(ship.x, ship.z, this.time, waveAmp) * 0.78;
    const slope = sampleWaveSlope(ship.x, ship.z, this.time, waveAmp);
    const fwd = this.getForward(ship.heading);
    const right = this.getStarboardRight(ship.heading);

    // Projeter le gradient des vagues sur tangage (±7° = ±0.122 rad) et roulis (±10° = ±0.175 rad)
    const slopeFwd = slope.dhdx * fwd.x + slope.dhdz * fwd.z;
    const slopeSide = slope.dhdx * right.x + slope.dhdz * right.z;

    const wavePitch = Math.max(-0.122, Math.min(0.122, slopeFwd * 0.82));
    // Gîte réaliste vers l'extérieur du virage + roulis des vagues + recul de bordée
    const turnHeel = steerFactor * 0.115;
    ship.recoilRollImpulse = (ship.recoilRollImpulse || 0) * Math.exp(-5.2 * dt);
    const targetRoll = Math.max(-0.175, Math.min(0.175, -slopeSide * 0.92 + turnHeel + extraRoll + ship.recoilRollImpulse));

    const kAtt = 1 - Math.exp(-5.8 * dt);
    ship.pitch += (wavePitch - ship.pitch) * kAtt;
    ship.roll += (targetRoll - ship.roll) * kAtt;
  }

  step(dt) {
    if (this.status !== 'playing') {
      if (this.slowMoTimer > 0) this.slowMoTimer = Math.max(0, this.slowMoTimer - dt);
      const effDt = this.slowMoTimer > 0 ? dt * 0.25 : dt;
      this.time += effDt;
      for (const e of this.enemies) {
        if (!e.alive && e.sinkProgress < 1) e.sinkProgress = Math.min(1, e.sinkProgress + effDt * 0.45);
      }
      if (this.player.hp <= 0 && this.player.sinkProgress < 1) {
        this.player.sinkProgress = Math.min(1, this.player.sinkProgress + effDt * 0.45);
      }
      return;
    }

    if (this.boarding) {
      // Pendant le duel d'abordage Épée + Pistolet à silex : les 2 navires tanguent doucement bord à bord sous grappins !
      this.time += dt;
      const waveAmpB = (this.zone.waveAmp || 0.44);
      this._updateShipWavesAndAttitude(this.player, dt, waveAmpB, 0, 0);
      const be = this.enemies.find((x) => x.id === this.boarding.enemyId);
      if (be && be.alive) this._updateShipWavesAndAttitude(be, dt, waveAmpB, 0, 0);
      return;
    }

    if (this.burying) {
      // Séquence cinématique d'enterrement du trésor (chaloupe + sable doré + drapeau X!)
      this.time += dt;
      const waveAmpD = (this.zone.waveAmp || 0.44);
      this._updateShipWavesAndAttitude(this.player, dt, waveAmpD, 0, 0);
      this.burying.progress = Math.min(1, this.burying.progress + dt / this.burying.duration);
      if (this.burying.progress >= 1) {
        this.burying = null;
        this.treasureOnBoard = false;
        this.treasureBuried = true;
        this.canBuryTreasure = false;
        this.collectedLootGold += 120;
        this.pushEvent({ type: 'treasure_buried', x: this.treasureSite.digX, z: this.treasureSite.digZ });
      }
      return;
    }

    this.time += dt;
    this.missionTimeLeft = Math.max(0, this.missionTimeLeft - dt);
    this.weatherProgress = Math.min(1, this.time / 95);

    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer <= 0) this.combo = 0;
    }

    const waveAmp = (this.zone.waveAmp || 0.44) * (this.dailyModifier?.id === 'mod_wind' ? 1.2 : 1.0);
    const p = this.player;
    const powers = this.stats.crewPowers || {};

    // 1) Physique du Brigantin Joueur (inertie angulaire, dérive navale, vent portant, auto-réparation)
    p.portReload = Math.max(0, p.portReload - dt);
    p.stbdReload = Math.max(0, p.stbdReload - dt);
    p.bowReload = Math.max(0, p.bowReload - dt);
    p.portRecoil = Math.max(0, p.portRecoil - dt * 3.5);
    p.stbdRecoil = Math.max(0, p.stbdRecoil - dt * 3.5);
    p.bowRecoil = Math.max(0, p.bowRecoil - dt * 3.5);
    p.hitFlash = Math.max(0, p.hitFlash - dt * 4.5);
    p.ramCooldown = Math.max(0, p.ramCooldown - dt);
    p.scrapeCooldown = Math.max(0, (p.scrapeCooldown || 0) - dt);
    p.powderBuffTimer = Math.max(0, p.powderBuffTimer - dt);

    // Pouvoir Charpentier : auto-réparation douce
    if (powers.autoRepair && p.hp > 0 && p.hp < p.maxHp) {
      p.hp = Math.min(p.maxHp, p.hp + 2.8 * dt);
    }

    // Vent Portant : +22 % vitesse (+32 % avec Navigateur) & recharge voiles ×1.8
    const fwdNow = this.getForward(p.heading);
    const windDot = fwdNow.x * this.windDirX + fwdNow.z * this.windDirZ;
    p.inTailwind = windDot > 0.45;
    p.tailwindRatio = Math.max(0, Math.min(1, (windDot - 0.35) / 0.65));
    const tailwindSpeedMult = p.inTailwind ? (powers.windMaster ? 1.32 : 1.22) : 1.0;
    const tailwindRechMult = p.inTailwind ? 1.8 : 1.0;

    if (p.sailsActive) {
      p.sailsEnergy = Math.max(0, p.sailsEnergy - dt * 23);
      if (p.sailsEnergy <= 0.5) p.sailsActive = false;
    } else {
      p.sailsEnergy = Math.min(100, p.sailsEnergy + dt * 13 * tailwindRechMult);
    }

    const isReversing = p.targetThrottle < 0;
    const boostMult = !isReversing && p.sailsActive ? this.stats.boostSpeedMult : 1.0;
    const desiredSpeed = isReversing
      ? this.stats.baseSpeed * p.targetThrottle
      : this.stats.baseSpeed * p.targetThrottle * boostMult * tailwindSpeedMult;
    const accelRate = isReversing ? 9.2 : 2.9;
    p.speed += (desiredSpeed - p.speed) * (1 - Math.exp(-accelRate * dt));

    // Inertie angulaire connectée à rudderAngle (toujours réactif même en marche arrière ou proche de l'arrêt!)
    p.rudderAngle += (p.steerInput - p.rudderAngle) * (1 - Math.exp(-8.5 * dt));
    const speedRatio = Math.min(1.4, Math.abs(p.speed) / Math.max(1, this.stats.baseSpeed));
    const turnRate = this.stats.turnRate * (0.76 + 0.28 * speedRatio);
    const targetAngVel = p.rudderAngle * turnRate;
    p.angVel += (targetAngVel - p.angVel) * (1 - Math.exp(-5.4 * dt));
    p.heading = normalizeAngle(p.heading + p.angVel * dt);

    // Légère dérive navale (leeway) : réponse vive en marche arrière pour dégager immédiatement la proue !
    const fwd = this.getForward(p.heading);
    const grip = 1 - Math.exp(-(isReversing ? 8.8 : 3.6) * dt);
    p.vx += (fwd.x * p.speed - p.vx) * grip;
    p.vz += (fwd.z * p.speed - p.vz) * grip;
    p.x += p.vx * dt;
    p.z += p.vz * dt;
    this._resolveIslandCollisions(p, 4.4, true, dt);

    this._updateShipWavesAndAttitude(p, dt, waveAmp, p.angVel / Math.max(0.5, this.stats.turnRate), 0);

    // 2) Checkpoints maritimes
    for (const cp of this.checkpoints) {
      if (!cp.passed && Math.hypot(p.x - cp.x, p.z - cp.z) < cp.radius) {
        cp.passed = true;
        this.pushEvent({ type: 'checkpoint', x: cp.x, z: cp.z });
      }
    }

    // 3) Barils explosifs flottants & Butin flottant à repêcher en mer
    for (const br of this.barrels) {
      if (!br.alive) continue;
      br.y = sampleWaveHeight(br.x, br.z, this.time, waveAmp) * 0.75;
    }

    const pickupRadius = powers.lootMagnet ? 11.4 : 8.2;
    for (const lt of this.loots) {
      if (!lt.alive) continue;
      lt.age += dt;
      lt.y = sampleWaveHeight(lt.x, lt.z, this.time, waveAmp) * 0.78;
      const d = Math.hypot(p.x - lt.x, p.z - lt.z);
      const effR = lt.kind === 'royal_treasure' ? 16.5 : pickupRadius;
      if (d < effR) {
        lt.alive = false;
        this.lootPickedCount += 1;
        if (lt.kind === 'royal_treasure') {
          this.treasureOnBoard = true;
          this.collectedLootGold += 95;
          this.pushEvent({ type: 'treasure_loaded', x: lt.x, y: lt.y + 1.8, z: lt.z, amount: 95 });
        } else if (lt.kind === 'gold_chest') {
          const goldBonus = Math.round(45 * (powers.lootMagnet ? 1.25 : 1.0) * (this.dailyModifier?.id === 'mod_treasure' ? 1.8 : 1.0));
          this.collectedLootGold += goldBonus;
          this.pushEvent({ type: 'loot_pickup', kind: 'gold_chest', x: lt.x, y: lt.y + 1.5, z: lt.z, amount: goldBonus });
        } else if (lt.kind === 'repair_crate') {
          const heal = Math.round(p.maxHp * 0.22);
          p.hp = Math.min(p.maxHp, p.hp + heal);
          this.pushEvent({ type: 'loot_pickup', kind: 'repair_crate', x: lt.x, y: lt.y + 1.5, z: lt.z, amount: heal });
        } else {
          p.portReload = 0;
          p.stbdReload = 0;
          p.bowReload = 0;
          p.powderBuffTimer = 6.5;
          this.ammoStock.fire += 3;
          this.ammoStock.chain += 3;
          this.pushEvent({ type: 'loot_pickup', kind: 'powder_keg', x: lt.x, y: lt.y + 1.5, z: lt.z, amount: 25 });
        }
      }
    }

    // 3b) Naufragés sur radeaux (missions 'rescue') : approche < 14.5 m -> sauvetage immédiat avec vivats !
    for (const cw of this.castaways) {
      if (cw.rescued) continue;
      cw.y = sampleWaveHeight(cw.x, cw.z, this.time, waveAmp) * 0.78;
      if (Math.hypot(p.x - cw.x, p.z - cw.z) < 14.5) {
        cw.rescued = true;
        this.castawaysRescued += 1;
        this.collectedLootGold += 45;
        this.pushEvent({ type: 'castaway_rescued', x: cw.x, y: cw.y + 1.6, z: cw.z, count: this.castawaysRescued, total: this.castaways.length });
      }
    }

    // 3c) Détection dynamique d'Abordage possible (< 30 m d'un navire affaibli ou Galion/Marchand Anglais)
    this.boardableTarget = null;
    let bestBoardDist = 30.0;
    for (const e of this.enemies) {
      if (!e.alive || e.isFireship) continue;
      const hpRatio = e.hp / Math.max(1, e.maxHp);
      const maxHpRatio = e.isMerchant ? 1.0 : (e.faction === 'english' || this.mission.type === 'boarding') ? 0.80 : 0.56;
      if (hpRatio <= maxHpRatio) {
        const d = Math.hypot(p.x - e.x, p.z - e.z);
        if (d < bestBoardDist) {
          bestBoardDist = d;
          this.boardableTarget = e;
        }
      }
    }

    // 3d) Détection de la zone d'enterrement / déterrage du Trésor devant la plage de l'Île Secrète
    this.canBuryTreasure = false;
    const siteUnlocked = this.mission.type === 'map_treasure' ? this.mapStolen : this.treasureOnBoard;
    if (siteUnlocked && this.treasureSite && !this.treasureBuried) {
      const ds = Math.hypot(p.x - this.treasureSite.shoreX, p.z - this.treasureSite.shoreZ);
      const dd = Math.hypot(p.x - this.treasureSite.digX, p.z - this.treasureSite.digZ);
      if (ds <= this.treasureSite.radius || dd <= this.treasureSite.radius + 11) {
        this.canBuryTreasure = true;
      }
    }

    // 4) Convoi allié
    if (this.convoy && this.convoy.alive && !this.convoy.reachedGoal) {
      const cv = this.convoy;
      cv.hitFlash = Math.max(0, cv.hitFlash - dt * 4.0);
      const wp = cv.waypoints[cv.wpIndex] || { x: 0, z: -160 };
      const dx = wp.x - cv.x;
      const dz = wp.z - cv.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 14) {
        if (cv.wpIndex < cv.waypoints.length - 1) cv.wpIndex += 1;
        else cv.reachedGoal = true;
      } else {
        const desired = Math.atan2(dx, -dz);
        const diff = normalizeAngle(desired - cv.heading);
        cv.heading = normalizeAngle(cv.heading + Math.max(-0.6, Math.min(0.6, diff)) * dt);
        const cfwd = this.getForward(cv.heading);
        cv.vx = cfwd.x * cv.speed;
        cv.vz = cfwd.z * cv.speed;
        cv.x += cv.vx * dt;
        cv.z += cv.vz * dt;
        this._resolveIslandCollisions(cv, 4.4, false);
        this._updateShipWavesAndAttitude(cv, dt, waveAmp, 0, 0);
      }
    }

    // 5) logique Navale Ennemie + Phase 2 Boss (Mortiers + Point Faible) + Brûlots Kamikazes
    for (const e of this.enemies) {
      if (!e.alive) {
        if (e.sinkProgress < 1) e.sinkProgress = Math.min(1, e.sinkProgress + dt * 0.45);
        continue;
      }
      e.portRecoil = Math.max(0, e.portRecoil - dt * 3.5);
      e.stbdRecoil = Math.max(0, e.stbdRecoil - dt * 3.5);
      e.hitFlash = Math.max(0, e.hitFlash - dt * 4.5);
      e.portCooldown = Math.max(0, e.portCooldown - dt);
      e.stbdCooldown = Math.max(0, e.stbdCooldown - dt);
      e.chainSlowTimer = Math.max(0, e.chainSlowTimer - dt);

      // Brûlure des boulets enflammés (5 s DoT)
      if (e.burnTimer > 0) {
        e.burnTimer = Math.max(0, e.burnTimer - dt);
        e.burnTick += dt;
        if (e.burnTick >= 0.85) {
          e.burnTick -= 0.85;
          const bDmg = 18;
          e.hp = Math.max(0, e.hp - bDmg);
          this.pushEvent({ type: 'burn_tick', x: e.x, y: e.y + 2.4, z: e.z, dmg: bDmg });
          if (e.hp <= 0) {
            this._killEnemy(e);
            continue;
          }
        }
      }

      // Boss Phase 2 sous 55 % PV : Point Faible doré ×2.2 + Barrage de Mortiers télégraphié 1.9 s
      if (e.isBoss && e.phase === 1 && e.hp / e.maxHp <= 0.55) {
        e.phase = 2;
        e.weakPointActive = true;
        e.mortarCooldown = 1.6;
        this.pushEvent({ type: 'boss_phase2', x: e.x, z: e.z, name: e.nameFr });
      }
      if (e.isBoss && e.phase === 2) {
        e.mortarCooldown -= dt;
        if (e.mortarCooldown <= 0) {
          e.mortarCooldown = this.zoneAggro.bossMortarCd;
          for (let m = 0; m < 3; m++) {
            const leadT = 0.8 + m * 0.65;
            const mx = p.x + p.vx * leadT + (Math.random() - 0.5) * 14;
            const mz = p.z + p.vz * leadT + (Math.random() - 0.5) * 14;
            this.mortarZones.push({
              id: `mortar_${Math.round(this.time * 100)}_${m}`,
              x: mx,
              z: mz,
              radius: 6.8,
              timer: 1.9,
              maxTimer: 1.9,
              damage: 110,
            });
          }
          this.pushEvent({ type: 'boss_mortar_launch', x: e.x, z: e.z });
        }
      }

      const target = this.convoy && this.convoy.alive && e.behavior === 'hunt_convoy' ? this.convoy : p;
      const dx = target.x - e.x;
      const dz = target.z - e.z;
      const dist = Math.max(1, Math.hypot(dx, dz));
      const angleToTarget = Math.atan2(dx, -dz);

      // Ralentissement par boulets chaînés (-55 % vitesse)
      const slowMult = e.chainSlowTimer > 0 ? 0.45 : 1.0;
      const targetSpeed = e.baseSpeed * slowMult;
      e.speed += (targetSpeed - e.speed) * (1 - Math.exp(-3.2 * dt));

      let desiredHeading;
      if (e.isFireship) {
        // Brûlot kamikaze : fonce droit sur le joueur !
        desiredHeading = angleToTarget;
      } else {
        const desiredOrbitDist = e.isBoss ? 52 : 42;
        if (dist > desiredOrbitDist + 24) desiredHeading = angleToTarget;
        else if (dist < desiredOrbitDist - 12) desiredHeading = normalizeAngle(angleToTarget + Math.PI * 0.72 * e.orbitDir);
        else desiredHeading = normalizeAngle(angleToTarget + Math.PI * 0.50 * e.orbitDir);
      }

      // Évitement actif des îles & fortins (basé sur le vrai rayon de plage/rocher/ponton!)
      for (const obs of this._getSolidObstacles()) {
        const ix = e.x - obs.x;
        const iz = e.z - obs.z;
        const idist = Math.hypot(ix, iz);
        const safeR = getTerrainRadiusAt(obs, e.x, e.z) + 20;
        if (idist < safeR && idist > 0.1) {
          const awayAngle = Math.atan2(ix, -iz);
          const blend = 1 - idist / safeR;
          desiredHeading = normalizeAngle(desiredHeading + normalizeAngle(awayAngle - desiredHeading) * blend * 0.90);
        }
      }

      const diff = normalizeAngle(desiredHeading - e.heading);
      const steer = Math.max(-1, Math.min(1, diff * 1.4));
      e.angVel += (steer * e.turnRate - e.angVel) * (1 - Math.exp(-5.0 * dt));
      e.heading = normalizeAngle(e.heading + e.angVel * dt);

      const efwd = this.getForward(e.heading);
      const egrip = 1 - Math.exp(-3.8 * dt);
      e.vx += (efwd.x * e.speed - e.vx) * egrip;
      e.vz += (efwd.z * e.speed - e.vz) * egrip;
      e.x += e.vx * dt;
      e.z += e.vz * dt;
      this._resolveIslandCollisions(e, 4.3, false, dt);

      const damageList = (1 - e.hp / e.maxHp) * 0.12 * e.orbitDir;
      this._updateShipWavesAndAttitude(e, dt, waveAmp, steer, damageList);

      // Ennemi percute un baril explosif !
      for (const br of this.barrels) {
        if (br.alive && Math.hypot(e.x - br.x, e.z - br.z) < 4.5) {
          this._detonateBarrel(br);
          break;
        }
      }
      if (!e.alive) continue;

      // Bordée ennemie (hors brûlot kamikaze) — portée & angle d'engagement renforcés en Zones 3-5
      if (!e.isFireship && dist <= this.zoneAggro.range) {
        const eright = this.getStarboardRight(e.heading);
        const sideDot = (dx * eright.x + dz * eright.z) / dist;
        if (sideDot > this.zoneAggro.sideDotMin && e.stbdCooldown <= 0) {
          e.stbdCooldown = e.reloadDuration;
          e.stbdRecoil = 1.0;
          this._fireEnemyBroadside(e, 1, target);
        } else if (sideDot < -this.zoneAggro.sideDotMin && e.portCooldown <= 0) {
          e.portCooldown = e.reloadDuration;
          e.portRecoil = 1.0;
          this._fireEnemyBroadside(e, -1, target);
        }
      }
    }

    // 6) Collisions solides BATEAU ↔ BATEAU (coque 3 sphères contre 3 sphères : ennemis ↔ ennemis, joueur ↔ ennemis, convoi ↔ tous)
    for (let i = 0; i < this.enemies.length; i++) {
      const a = this.enemies[i];
      if (!a.alive) continue;
      for (let j = i + 1; j < this.enemies.length; j++) {
        const b = this.enemies[j];
        if (!b.alive) continue;
        this._resolveShipPairCollision(a, b, false);
      }
    }

    // 7) Collisions joueur ↔ ennemis (coque solide 3 sphères) + ÉPERONNAGE SOUS VOILES + BRÛLOT KAMIKAZE
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const hit = this._resolveShipPairCollision(p, e, true);
      if (hit) {
        if (e.isFireship) {
          // Explosion du brûlot kamikaze au contact (dégâts scalés par zone : 150 + zone * 45) !
          const fDmg = 150 + (this.zone?.id || 1) * 45;
          p.hp = Math.max(0, p.hp - fDmg);
          p.hitFlash = 1.0;
          this.damageTaken += fDmg;
          this.pushEvent({ type: 'barrel_explode', x: e.x, y: 1.5, z: e.z, radius: 14 });
          this.pushEvent({ type: 'hit_player', x: p.x, y: 2.0, z: p.z, dmg: fDmg });
          e.hp = 0;
          this._killEnemy(e);
          continue;
        }

        // Vrai Éperonnage sous VOILES si la proue frappe l'ennemi !
        const toEnemyX = -hit.nx;
        const toEnemyZ = -hit.nz;
        const bowAlign = fwd.x * toEnemyX + fwd.z * toEnemyZ;
        if (p.sailsActive && p.speed > this.stats.baseSpeed * 1.12 && bowAlign > 0.45 && p.ramCooldown <= 0) {
          p.ramCooldown = 2.0;
          const ramDmg = Math.round((185 + ((this.stats.hullLevel || 1) - 1) * 28) * p.damageMult);
          e.hp = Math.max(0, e.hp - ramDmg);
          e.hitFlash = 1.0;
          e.vx += toEnemyX * 14;
          e.vz += toEnemyZ * 14;
          this.pushEvent({ type: 'ram_hit', x: hit.cx, y: 1.8, z: hit.cz, dmg: ramDmg });
          if (e.hp <= 0) this._killEnemy(e);
        } else if ((p.scrapeCooldown || 0) <= 0) {
          p.scrapeCooldown = 0.50;
          p.recoilRollImpulse = (p.recoilRollImpulse || 0) + (hit.nx * fwd.z - hit.nz * fwd.x >= 0 ? 0.06 : -0.06);
          e.recoilRollImpulse = (e.recoilRollImpulse || 0) - (hit.nx * fwd.z - hit.nz * fwd.x >= 0 ? 0.06 : -0.06);
          this.pushEvent({ type: 'scrape', x: hit.cx, z: hit.cz, kind: 'ship' });
        }
      }
    }

    // Collisions solides Convoi ↔ Joueur et Convoi ↔ Ennemis
    if (this.convoy && this.convoy.alive && !this.convoy.reachedGoal) {
      this._resolveShipPairCollision(p, this.convoy, true);
      for (const e of this.enemies) {
        if (e.alive) this._resolveShipPairCollision(e, this.convoy, false);
      }
      this._resolveIslandCollisions(this.convoy, 4.4, false);
    }

    // Passe finale anti-pénétration îles après séparation bateau ↔ bateau (impossible de pousser un navire sur la plage!)
    this._resolveIslandCollisions(p, 4.4, true);
    for (const e of this.enemies) {
      if (e.alive) this._resolveIslandCollisions(e, 4.3, false);
    }

    // 8) Barrage de mortiers Boss Phase 2 (décompte 1.9 s -> explosion)
    for (let i = this.mortarZones.length - 1; i >= 0; i--) {
      const mz = this.mortarZones[i];
      mz.timer -= dt;
      if (mz.timer <= 0) {
        const dp = Math.hypot(p.x - mz.x, p.z - mz.z);
        if (dp <= mz.radius) {
          const fall = 1 - (dp / mz.radius) * 0.35;
          const dmg = Math.round(mz.damage * fall);
          p.hp = Math.max(0, p.hp - dmg);
          p.hitFlash = 1.0;
          this.damageTaken += dmg;
          this.pushEvent({ type: 'hit_player', x: p.x, y: 2.0, z: p.z, dmg });
        }
        this.pushEvent({ type: 'mortar_impact', x: mz.x, z: mz.z });
        this.mortarZones.splice(i, 1);
      }
    }

    // 9) Fortins côtiers hostiles
    for (const ft of this.fortTargets) {
      if (!ft.alive) continue;
      ft.hitFlash = Math.max(0, ft.hitFlash - dt * 4.5);
      ft.cooldown = Math.max(0, ft.cooldown - dt);
      if (ft.burnTimer > 0) {
        ft.burnTimer = Math.max(0, ft.burnTimer - dt);
        ft.burnTick += dt;
        if (ft.burnTick >= 0.85) {
          ft.burnTick -= 0.85;
          ft.hp = Math.max(0, ft.hp - 24);
          ft.smokeLevel = 1 - ft.hp / ft.maxHp;
          if (ft.hp <= 0) {
            ft.alive = false;
            this.pushEvent({ type: 'sink', x: ft.x, z: ft.z, name: ft.nameFr });
            if (this.mission.type === 'fort_treasure' && !this.treasureOnBoard && this.fortTargets.every((f) => !f.alive)) {
              this.treasureOnBoard = true;
              this.collectedLootGold += 100;
              this.pushEvent({ type: 'treasure_loaded', x: this.player.x, y: 2.4, z: this.player.z, amount: 100 });
            }
            continue;
          }
        }
      }
      const dist = Math.hypot(p.x - ft.x, p.z - ft.z);
      if (dist <= 106 && ft.cooldown <= 0) {
        ft.cooldown = ft.reloadDuration;
        const estT = Math.min(1.4, dist / 60);
        const spread = (Math.random() - 0.5) * this.zoneAggro.fortSpread;
        const leadX = (p.vx || 0) * estT * this.zoneAggro.fortLead;
        const leadZ = (p.vz || 0) * estT * this.zoneAggro.fortLead;
        const bal = this.solveBallistic(ft.x, 6.2, ft.z, p.x + leadX + spread, 0.4, p.z + leadZ + spread, 60);
        this.projectiles.push({
          owner: 'enemy',
          ammo: 'iron',
          sx: ft.x,
          sy: 6.2,
          sz: ft.z,
          vx: bal.vx,
          vy: bal.vy,
          vz: bal.vz,
          t: 0,
          duration: bal.duration,
          damage: ft.cannonDamage,
          curX: ft.x,
          curY: 6.2,
          curZ: ft.z,
          active: true,
        });
        this.pushEvent({ type: 'cannon', owner: 'fort', x: ft.x, y: 6.0, z: ft.z, dirX: (p.x - ft.x) / dist, dirZ: (p.z - ft.z) / dist });
      }
    }

    // 10) Trajectoires balistiques gravitaires unifiées & impacts (Îles + Barils + Navires + Forts)
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const b = this.projectiles[i];
      b.t += dt;
      if (b.t < 0) continue; // En attente du décalage 40 ms feu roulant
      b.active = true;

      const t = b.t;
      const bx = b.sx + b.vx * t;
      const bz = b.sz + b.vz * t;
      const by = b.sy + b.vy * t - 0.5 * GRAVITY * t * t;
      b.curX = bx;
      b.curY = by;
      b.curZ = bz;

      // Collision boulet contre îles/rochers (ZÉRO tir à travers un rocher !)
      let hitIsland = false;
      for (const isl of this.islands) {
        const rad = (isl.radius || 14) * 0.90;
        const d = Math.hypot(bx - isl.x, bz - isl.z);
        if (d < rad) {
          const peakH = (isl.scale || 1.8) * 9.5;
          const islH = 4.2 + (1.0 - d / rad) * peakH;
          if (by < islH) {
            this.pushEvent({ type: 'hit_rock', x: bx, y: Math.max(1.0, by), z: bz });
            hitIsland = true;
            break;
          }
        }
      }
      if (hitIsland) {
        this.projectiles.splice(i, 1);
        continue;
      }

      if (b.owner === 'player') {
        let hit = false;

        // Toucher un baril explosif flottant !
        for (const br of this.barrels) {
          if (br.alive && Math.hypot(bx - br.x, bz - br.z) < 4.6 && by < 4.2) {
            this._detonateBarrel(br);
            this.shotsHit += 1;
            hit = true;
            break;
          }
        }

        // Toucher un navire ennemi (Critiques ×1.6, Point Faible Boss ×2.2, Combo ×2..×4, Munitions Tactiques)
        if (!hit) {
          for (const e of this.enemies) {
            if (!e.alive) continue;
            if (Math.hypot(bx - e.x, bz - e.z) < (e.isBoss ? 7.4 : 5.6) && by < 6.2) {
              // Calcul Critique / Point Faible
              let isCrit = false;
              let isWeakPoint = false;
              let dmg = b.damage;
              const distToE = Math.hypot(p.x - e.x, p.z - e.z);
              const eFwd = this.getForward(e.heading);
              const dirLen = Math.max(0.1, Math.hypot(b.vx, b.vz));
              const rakeDot = Math.abs((b.vx / dirLen) * eFwd.x + (b.vz / dirLen) * eFwd.z);

              if (e.isBoss && e.weakPointActive && rakeDot > 0.55 && by > 1.2) {
                isWeakPoint = true;
                isCrit = true;
                dmg *= 2.2;
              } else if (rakeDot > 0.74 || distToE < 34 || (powers.eagleEye && Math.random() < 0.28) || Math.random() < 0.14) {
                isCrit = true;
                dmg *= 1.6;
              }

              // Effets Munitions Tactiques
              if (b.ammo === 'fire') {
                e.burnTimer = 5.0;
              } else if (b.ammo === 'chain') {
                e.chainSlowTimer = 5.0;
              }

              dmg = Math.round(dmg);
              e.hp = Math.max(0, e.hp - dmg);
              e.hitFlash = 1.0;
              this.shotsHit += 1;
              if (isCrit) this.critsLanded += 1;

              // Combo de bordées (1 incrément par salve réussie, jusqu'à ×4)
              if (this._lastComboSalvo !== b.salvoId) {
                this._lastComboSalvo = b.salvoId;
                this.combo = Math.min(4, this.combo + 1);
                if (this.combo > this.maxCombo) this.maxCombo = this.combo;
                this.comboTimer = 8.0;
              }

              this.pushEvent({
                type: 'hit_wood',
                x: bx,
                y: Math.max(1.5, by),
                z: bz,
                dmg,
                isCrit,
                isWeakPoint,
                combo: this.combo,
                ammo: b.ammo,
              });

              if (e.hp <= 0) this._killEnemy(e);
              hit = true;
              break;
            }
          }
        }

        // Toucher un fortin côtier (×1.5 avec Boulets Enflammés !)
        if (!hit) {
          for (const ft of this.fortTargets) {
            if (!ft.alive) continue;
            if (Math.hypot(bx - ft.x, bz - ft.z) < (ft.radius || 14) * 0.85 && by < 10.5) {
              let dmg = b.damage * (b.ammo === 'fire' ? 1.5 : 1.0);
              const isCrit = b.ammo === 'fire';
              if (b.ammo === 'fire') ft.burnTimer = 5.0;
              dmg = Math.round(dmg);
              ft.hp = Math.max(0, ft.hp - dmg);
              ft.hitFlash = 1.0;
              ft.smokeLevel = 1 - ft.hp / ft.maxHp;
              this.shotsHit += 1;
              this.pushEvent({ type: 'hit_wood', x: bx, y: Math.max(2.5, by), z: bz, dmg, isCrit, ammo: b.ammo });
              if (ft.hp <= 0) {
                ft.alive = false;
                this.pushEvent({ type: 'sink', x: ft.x, z: ft.z, name: ft.nameFr });
                if (this.mission.type === 'fort_treasure' && !this.treasureOnBoard && this.fortTargets.every((f) => !f.alive)) {
                  this.treasureOnBoard = true;
                  this.collectedLootGold += 100;
                  this.pushEvent({ type: 'treasure_loaded', x: this.player.x, y: 2.4, z: this.player.z, amount: 100 });
                }
              }
              hit = true;
              break;
            }
          }
        }

        if (hit) {
          this.projectiles.splice(i, 1);
          continue;
        }
      } else {
        // Boulet ennemi sur joueur ou convoi
        if (Math.hypot(bx - p.x, bz - p.z) < 5.0 && by < 5.5) {
          const dmg = Math.round(b.damage);
          p.hp = Math.max(0, p.hp - dmg);
          p.hitFlash = 1.0;
          this.damageTaken += dmg;
          this.pushEvent({ type: 'hit_player', x: bx, y: Math.max(1.5, by), z: bz, dmg });
          this.projectiles.splice(i, 1);
          continue;
        }
        if (this.convoy && this.convoy.alive && Math.hypot(bx - this.convoy.x, bz - this.convoy.z) < 5.4 && by < 5.5) {
          this.convoy.hp = Math.max(0, this.convoy.hp - b.damage);
          this.convoy.hitFlash = 1.0;
          this.pushEvent({ type: 'hit_wood', x: bx, y: Math.max(1.5, by), z: bz });
          if (this.convoy.hp <= 0) this.convoy.alive = false;
          this.projectiles.splice(i, 1);
          continue;
        }
      }

      if (by <= 0.05 || t >= b.duration + 0.18) {
        this.pushEvent({ type: 'splash', x: bx, z: bz });
        this.projectiles.splice(i, 1);
      }
    }

    // 11) Conditions de Victoire / Défaite réelles (+ ralenti cinématique 0.45 s au naufrage final!)
    const triggerDefeat = (reason) => {
      this.status = 'defeat';
      this.endReason = reason;
      this.pushEvent({ type: 'defeat' });
      if (typeof this.onStatusChange === 'function') this.onStatusChange('defeat');
    };

    if (p.hp <= 0) {
      triggerDefeat('sunk');
      return;
    }
    if (this.convoy && !this.convoy.alive) {
      triggerDefeat('convoy_lost');
      return;
    }

    const allEnemiesDown = this.enemies.every((e) => !e.alive);
    const allFortsDown = this.fortTargets.every((f) => !f.alive);

    const triggerVictory = () => {
      this.status = 'victory';
      this.slowMoTimer = 0.45;
      this.victoryAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
      this.pushEvent({ type: 'victory' });
      if (typeof this.onStatusChange === 'function') this.onStatusChange('victory');
    };

    if (this.mission.type === 'escort') {
      if (this.convoy && this.convoy.reachedGoal) {
        triggerVictory();
        return;
      }
    } else if (this.mission.type === 'gauntlet') {
      if (this.checkpoints.every((c) => c.passed)) {
        triggerVictory();
        return;
      }
    } else if (this.mission.type === 'rescue') {
      if (this.castaways.length > 0 && this.castaways.every((c) => c.rescued)) {
        triggerVictory();
        return;
      }
    } else if (this.mission.type === 'plunder_bury' || this.mission.type === 'fort_treasure' || this.mission.type === 'map_treasure') {
      if (this.treasureBuried) {
        triggerVictory();
        return;
      }
    } else if (this.mission.type === 'ambush') {
      if (allEnemiesDown || this.missionTimeLeft <= 0) {
        triggerVictory();
        return;
      }
    } else if (allEnemiesDown && allFortsDown) {
      triggerVictory();
      return;
    }

    if (this.missionTimeLeft <= 0 && this.status === 'playing') {
      triggerDefeat('timeout');
    }
  }

  repairBonus() {
    this.player.hp = Math.min(this.player.maxHp, Math.round(this.player.maxHp * 0.45));
    this.missionTimeLeft = Math.max(this.missionTimeLeft, 90);
    this.status = 'playing';
  }
}
