// Le Sous-Marin de Corail — Moteur Temps Réel 60 FPS V3 (CONTE GAMES STUDIO)
// 100 missions <= 60s, méduse chasseuse logique, 4 vrais casse-tête sous-marins (Grilles/Valves,
// Runes 1->2->3, Clé & Serrure, Cristal Inverseur), rochers obstacles, filet corde déchirable.

import { WORLD_W, WORLD_H, getBiomeForLevel } from './constants.js';

const CLAW_RANGE = 235;
const SONAR_COOLDOWN = 2.0;
const SONAR_MAX_R = 590;

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export class CoralGameEngine {
  constructor(audioManager) {
    this.audio = audioManager;
    this.level = null;
    this.biome = getBiomeForLevel(1);
    this.status = 'idle'; // 'idle' | 'playing' | 'paused' | 'victory' | 'defeat'
    this.defeatReason = null; // 'oxygen' | 'hull'
    this.time = 0;
    this.hasMoved = false;
    this.briefingPaused = false;

    this.sub = this._makeSub(260, 450);
    this.oxygen = 54;
    this.oxygenMax = 54;
    this.hull = 3;
    this.hullMax = 3;

    // Entités de missions
    this.turtles = [];       // Sauvetage filets en corde 3D
    this.chests = [];        // Coffres & reliques
    this.clams = [];         // Palourdes / Perles
    this.mines = [];         // Mines anciennes (neutralisées au SONAR)
    this.escorts = [];       // Compagnons marins à escorter vers le sanctuaire
    this.sanctuary = null;   // Arche sanctuaire pour l'escorte
    this.valves = [];        // Valves thermales à fermer à la PINCE
    this.rareCreatures = []; // Créatures rares mobiles à scanner au SONAR
    this.geysers = [];
    this.jellyfish = [];
    this.currents = [];
    this.rocks = [];         // Rochers / piliers coralliens obstacles & abris
    this.boss = null;

    // 4 Mécaniques Casse-Tête Sous-Marins
    this.coralGates = [];       // A) Grilles/barrières de corail protégeant une cible
    this.gateValves = [];       // A) Valves dorées qui ouvrent une grille (parfois temporisées)
    this.runes = [];            // B) Perles/cloches numérotées 1 -> 2 -> 3
    this.runeNextOrder = 1;
    this.runesSolved = false;
    this.puzzleKeys = [];       // C) Clés dorées transportables à la pince
    this.locks = [];            // C) Serrures / socles désactivant les boucliers
    this.inverterCrystals = []; // D) Cristaux résonateurs inversant un courant au SONAR

    // logique Méduse Chasseuse
    this.hunterCooldown = 6.0;
    this.activeHunter = null;

    this.sonarWaves = [];
    this.sonarCooldown = 0;
    this.claw = null;

    this.particles = [];
    this.bubbles = [];
    this.ambientFish = [];
    this.seaweeds = [];
    this.ambientMotes = [];

    // Entrées joueur
    this.keysDown = new Set();
    this.keys_legacy = this.keysDown; // alias sécurité
    this.joy = { x: 0, y: 0, active: false };
    this.moveTarget = null;
    this.turboHeld = false;

    this.victoryTime = 0;
    this.lastStars = 3;
    this.statsCollected = { turtles: 0, chests: 0, pearls: 0 };
    this.onVictory = null;
    this.onDefeat = null;
    this.onHudDirty = null;
    this._geyserSoundCd = 0;
    this._bubbleEmitAcc = 0;

    this._initAmbientScene(101, 7, this.biome);
  }

  // Compatibilité avec app.js (this.engine.keys)
  get keys() {
    return this.keysDown;
  }

  _makeSub(x, y) {
    return {
      x,
      y,
      vx: 0,
      vy: 0,
      facing: 1,
      turnTimer: 0,
      turnDur: 0.24,
      tilt: 0,
      propAngle: 0,
      invuln: 0,
      hurtFlash: 0,
      boostTimer: 0,
      turboFuel: 1.0,
      headlightPulse: 0,
      carriedKeyId: null
    };
  }

  _setSubFacing(newFacing) {
    const f = newFacing >= 0 ? 1 : -1;
    if (f !== this.sub.facing) {
      this.sub.facing = f;
      this.sub.turnTimer = this.sub.turnDur;
      for (let i = 0; i < 7; i++) {
        this.bubbles.push({
          x: this.sub.x - f * (48 + Math.random() * 24),
          y: this.sub.y + (Math.random() - 0.5) * 28,
          r: 3 + Math.random() * 4.5,
          vy: -(38 + Math.random() * 52),
          wobble: Math.random() * Math.PI * 2,
          alpha: 0.72
        });
      }
      if (this.bubbles.length > 105) {
        this.bubbles.splice(0, this.bubbles.length - 105);
      }
    }
  }

  _initAmbientScene(seed = 101, fishCount = 6, biome = null) {
    const activeBiome = biome || getBiomeForLevel(1);
    let s = seed >>> 0;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };

    const roster = activeBiome.fauna || ['angelfish', 'dolphin', 'manta', 'seahorse', 'butterflyfish'];
    const count = Math.max(5, Math.min(8, fishCount || 6));
    this.ambientFish = [];
    for (let i = 0; i < count; i++) {
      const species = roster[i % roster.length];
      const dir = i % 2 === 0 ? 1 : -1;
      let baseY = 165 + rand() * 490;
      let speed = 44 + rand() * 44;
      let amp = 14 + rand() * 24;
      let freq = 1.1 + rand() * 1.2;
      let scale = 0.62 + rand() * 0.22;

      if (species === 'hermitcrab') {
        baseY = 748 + rand() * 34; speed = 24 + rand() * 16; amp = 4; freq = 5.5; scale = 0.56 + rand() * 0.14;
      } else if (species === 'seahorse') {
        baseY = 270 + rand() * 380; speed = 24 + rand() * 18; amp = 22 + rand() * 16; freq = 1.6 + rand() * 0.7; scale = 0.54 + rand() * 0.16;
      } else if (species === 'manta') {
        baseY = 155 + rand() * 260; speed = 56 + rand() * 32; amp = 26 + rand() * 22; freq = 0.85 + rand() * 0.5; scale = 0.84 + rand() * 0.22;
      } else if (species === 'dolphin') {
        baseY = 160 + rand() * 240; speed = 74 + rand() * 36; amp = 32 + rand() * 20; freq = 1.0 + rand() * 0.5; scale = 0.78 + rand() * 0.18;
      } else if (species === 'octopus') {
        baseY = 480 + rand() * 220; speed = 32 + rand() * 22; amp = 18 + rand() * 18; freq = 1.8 + rand() * 0.8; scale = 0.64 + rand() * 0.16;
      } else if (species === 'lanternfish') {
        baseY = 260 + rand() * 400; speed = 38 + rand() * 24; amp = 14 + rand() * 14; freq = 1.2 + rand() * 0.7; scale = 0.64 + rand() * 0.18;
      }

      this.ambientFish.push({
        species,
        x: 100 + ((i + 0.5) / count) * (WORLD_W - 200) + (rand() - 0.5) * 90,
        y: baseY,
        vx: dir * speed,
        baseY,
        amp,
        freq,
        phase: rand() * Math.PI * 2,
        scale
      });
    }

    this.bubbles = [];
    for (let i = 0; i < 42; i++) {
      this.bubbles.push({
        x: rand() * WORLD_W,
        y: rand() * WORLD_H,
        r: 2.2 + rand() * 6.0,
        vy: -(24 + rand() * 46),
        wobble: rand() * Math.PI * 2,
        alpha: 0.28 + rand() * 0.42
      });
    }

    this.ambientMotes = [];
    for (let i = 0; i < 34; i++) {
      this.ambientMotes.push({
        x: rand() * WORLD_W,
        y: rand() * WORLD_H,
        r: 1.8 + rand() * 4.2,
        vx: (rand() - 0.5) * 24,
        vy: activeBiome.ambientEffect === 'arctic_snow' ? (16 + rand() * 26) : -(8 + rand() * 22),
        phase: rand() * Math.PI * 2,
        alpha: 0.35 + rand() * 0.5
      });
    }

    const baseHue = activeBiome.weedHue || 142;
    this.seaweeds = [];
    const weedXs = [75, 165, 260, 420, 575, 745, 920, 1105, 1285, 1425, 1525];
    weedXs.forEach((wx, i) => {
      this.seaweeds.push({
        x: wx + (rand() - 0.5) * 32,
        h: 92 + rand() * 115,
        blades: 3 + (i % 3),
        phase: rand() * Math.PI * 2,
        hue: baseHue + Math.round((rand() - 0.5) * 28)
      });
    });
  }

  loadLevel(levelData) {
    this.level = levelData;
    this.biome = getBiomeForLevel(levelData.id);
    this.status = 'playing';
    this.defeatReason = null;
    this.time = 0;
    this.victoryTime = 0;
    this.hasMoved = false;

    this.sub = this._makeSub(levelData.spawn.x, levelData.spawn.y);
    this.sub.facing = levelData.spawn.x < WORLD_W * 0.5 ? 1 : -1;

    // Plafond strict <= 60s !
    this.oxygenMax = Math.min(60, Math.max(30, levelData.oxygenMax));
    this.oxygen = this.oxygenMax;
    this.hullMax = levelData.hullMax || 3;
    this.hull = this.hullMax;

    this.turtles = (levelData.turtles || []).map((t, i) => ({
      ...t,
      species: t.species || (i % 2 === 1 ? 'dolphin' : 'turtle'),
      rescued: false,
      netTearTimer: 0,
      revealed: !t.hidden,
      revealTimer: 0,
      phase: i * 1.4,
      vx: 0,
      vy: 0
    }));

    this.chests = (levelData.chests || []).map((c, i) => ({
      ...c,
      collected: false,
      revealed: !c.hidden,
      revealTimer: 0,
      phase: i * 1.2
    }));

    this.clams = (levelData.clams || []).map((p) => ({
      ...p,
      collected: false,
      revealed: !p.hidden,
      revealTimer: 0,
      openAmount: 1,
      isOpen: true,
      rejectedFlash: 0
    }));

    this.mines = (levelData.mines || []).map((m, i) => ({
      ...m,
      defused: false,
      phase: m.phase ?? i * 1.3,
      baseY: m.y,
      radius: m.radius || 46,
      defuseFlash: 0
    }));

    this.escorts = (levelData.escorts || []).map((e, i) => ({
      ...e,
      species: e.species || (i % 2 === 0 ? 'dolphin' : 'turtle'),
      vx: 0,
      vy: 0,
      facing: 1,
      following: false,
      arrived: false,
      phase: i * 1.7
    }));
    this.sanctuary = levelData.sanctuary ? { ...levelData.sanctuary } : null;

    this.currents = (levelData.currents || []).map((c, idx) => ({
      ...c,
      id: c.id || `cur_${idx}`,
      baseVx: c.vx,
      baseVy: c.vy || 0,
      invertedTimer: 0,
      active: true
    }));

    this.valves = (levelData.valves || []).map((v, i) => ({
      ...v,
      closed: false,
      spinAngle: i * 0.9,
      phase: i * 1.4
    }));

    this.rareCreatures = (levelData.rareCreatures || []).map((r, i) => ({
      ...r,
      species: r.species || ['manta', 'lanternfish', 'seahorse'][i % 3],
      homeX: r.x,
      homeY: r.y,
      vx: (i % 2 === 0 ? 1 : -1) * 58,
      vy: 0,
      facing: i % 2 === 0 ? 1 : -1,
      scanned: false,
      scanFlash: 0,
      phase: i * 1.9
    }));

    this.rocks = (levelData.rocks || []).map((rk, i) => ({
      ...rk,
      seed: rk.seed ?? (levelData.id * 17 + i * 31)
    }));

    // 4 Mécaniques Casse-Tête
    this.coralGates = (levelData.coralGates || []).map((g) => ({
      ...g,
      open: false,
      openAnim: 0,
      bounceFlash: 0
    }));

    this.gateValves = (levelData.gateValves || []).map((gv, i) => ({
      ...gv,
      activated: false,
      timerLeft: 0,
      spinAngle: i * 0.8,
      phase: i * 1.2
    }));

    this.runes = (levelData.runes || []).map((rn, i) => ({
      ...rn,
      lit: false,
      wrongFlash: 0,
      phase: i * 1.1
    }));
    this.runeNextOrder = 1;
    this.runesSolved = this.runes.length === 0;

    this.puzzleKeys = (levelData.puzzleKeys || []).map((k, i) => ({
      ...k,
      carried: false,
      used: false,
      revealed: !k.hidden,
      revealTimer: 0,
      phase: i * 1.5
    }));

    this.locks = (levelData.locks || []).map((lk, i) => ({
      ...lk,
      unlocked: false,
      flash: 0,
      phase: i * 1.2
    }));

    this.inverterCrystals = (levelData.inverterCrystals || []).map((ic, i) => ({
      ...ic,
      duration: ic.duration || 8.0,
      invertedTimer: 0,
      phase: i * 1.3
    }));

    this.geysers = (levelData.geysers || []).map((g, i) => ({
      ...g,
      phase: i * 1.3
    }));

    // Méduses (avec capacité de chasse active dès le niveau 2 !)
    this.jellyfish = (levelData.jellyfish || []).map((j) => ({
      ...j,
      cx: j.x,
      cy: j.y,
      x: j.x,
      y: j.y,
      stunTimer: 0,
      pushVx: 0,
      pushVy: 0,
      huntState: 'patrol', // 'patrol' | 'telegraph' | 'chasing'
      huntTimer: 0
    }));
    this.activeHunter = null;
    // Premier déclenchement de méduse chasseuse ~5.5s après le 1er mouvement dès le Niveau 2
    this.hunterCooldown = levelData.id >= 2 ? Math.max(3.8, 6.2 - (levelData.ocean || 1) * 0.22) : 9999;

    this.boss = levelData.boss
      ? {
          ...levelData.boss,
          cx: levelData.boss.x,
          cy: levelData.boss.y,
          x: levelData.boss.x,
          y: levelData.boss.y,
          coresLeft: levelData.boss.coresMax,
          stunTimer: 0,
          hurtFlash: 0,
          phase: 0
        }
      : null;

    this.sonarWaves = [];
    this.sonarCooldown = 0;
    this.claw = null;
    this.particles = [];
    this.moveTarget = null;
    this.turboHeld = false;
    this.statsCollected = { turtles: 0, chests: 0, pearls: 0 };

    this._initAmbientScene(levelData.decorSeed || levelData.id * 97, levelData.fishCount || 6, this.biome);
    this._emitHud();
  }

  // Vérifie si un objectif est actuellement verrouillé par une grille, des runes ou une serrure
  isTargetLocked(obj) {
    if (!obj) return false;
    if (obj.gateId) {
      const gate = this.coralGates.find((g) => g.id === obj.gateId);
      if (gate && !gate.open) return true;
    }
    if (obj.shieldedBy === 'runes' && !this.runesSolved) return true;
    if (obj.lockId) {
      const lk = this.locks.find((l) => l.id === obj.lockId);
      if (lk && !lk.unlocked) return true;
    }
    return false;
  }

  // Retourne la clé i18n de l'étape active pour le bandeau permanent sous le HUD
  getActiveStepKey() {
    // 1) Casse-tête Grille + Valve dorée
    if (this.coralGates.some((g) => !g.open)) {
      return 'step_gate_valve';
    }
    // 2) Casse-tête Runes numérotées 1 -> 2 -> 3
    if (this.runes.length > 0 && !this.runesSolved) {
      return 'step_runes_order';
    }
    // 3) Casse-tête Clé & Serrure
    if (this.locks.some((l) => !l.unlocked)) {
      if (this.sub.carriedKeyId) return 'step_key_bring';
      return 'step_key_grab';
    }
    // 4) Cristal Inverseur de Courant (si présent et non inversé)
    if (this.inverterCrystals.length > 0 && this.inverterCrystals.every((ic) => ic.invertedTimer <= 0)) {
      return 'step_crystal_invert';
    }
    // Étapes finales par famille de mission
    const fam = this.level?.family || 'harvest';
    if (fam === 'rescue') return 'step_rescue_cut';
    if (fam === 'sonar') return 'step_sonar_find';
    if (fam === 'mines') return 'step_mines_defuse';
    if (fam === 'escort') {
      const anyFollow = this.escorts.some((e) => e.following && !e.arrived);
      return anyFollow ? 'step_escort_portal' : 'step_escort_meet';
    }
    if (fam === 'valves') return 'step_valves_close';
    if (fam === 'scan') return 'step_scan_rare';
    if (fam === 'boss') return 'step_boss_stun';
    return 'step_harvest_grab';
  }

  getObjectiveCounts() {
    let total =
      this.turtles.length +
      this.chests.length +
      this.clams.length +
      this.mines.length +
      this.escorts.length +
      this.valves.length +
      this.rareCreatures.length;
    let done =
      this.turtles.filter((t) => t.rescued).length +
      this.chests.filter((c) => c.collected).length +
      this.clams.filter((p) => p.collected).length +
      this.mines.filter((m) => m.defused).length +
      this.escorts.filter((e) => e.arrived).length +
      this.valves.filter((v) => v.closed).length +
      this.rareCreatures.filter((r) => r.scanned).length;
    if (this.boss) {
      total += this.boss.coresMax;
      done += this.boss.coresMax - this.boss.coresLeft;
    }
    return { done, total };
  }

  getNearestInteractable(maxDist = CLAW_RANGE) {
    let best = null;
    let bestD = maxDist;

    const consider = (kind, ref, ready = true) => {
      const d = Math.hypot(ref.x - this.sub.x, ref.y - this.sub.y);
      if (d < bestD) {
        bestD = d;
        best = { kind, ref, dist: d, ready };
      }
    };

    // Priorité aux mécaniques casse-tête à portée
    for (const gv of this.gateValves) {
      if (!gv.activated) consider('gateValve', gv, true);
    }
    for (const rn of this.runes) {
      if (!rn.lit) consider('rune', rn, rn.order === this.runeNextOrder);
    }
    for (const pk of this.puzzleKeys) {
      if (!pk.carried && !pk.used && pk.revealed) consider('key', pk, true);
    }
    for (const v of this.valves) {
      if (!v.closed) consider('valve', v, true);
    }
    for (const t of this.turtles) {
      if (!t.rescued && t.revealed) consider('turtle', t, !this.isTargetLocked(t));
    }
    for (const c of this.chests) {
      if (!c.collected && c.revealed) consider('chest', c, !this.isTargetLocked(c));
    }
    for (const p of this.clams) {
      if (!p.collected && p.revealed) consider('clam', p, p.isOpen && !this.isTargetLocked(p));
    }
    if (this.boss && this.boss.coresLeft > 0) {
      consider('boss', this.boss, this.boss.stunTimer > 0);
    }
    return best;
  }

  getFirstActiveObjective() {
    for (const gv of this.gateValves) if (!gv.activated) return gv;
    for (const rn of this.runes) if (!rn.lit && rn.order === this.runeNextOrder) return rn;
    for (const pk of this.puzzleKeys) if (!pk.carried && !pk.used) return pk;
    if (this.sub.carriedKeyId) {
      const lk = this.locks.find((l) => !l.unlocked);
      if (lk) return lk;
    }
    for (const t of this.turtles) if (!t.rescued) return t;
    for (const c of this.chests) if (!c.collected) return c;
    for (const p of this.clams) if (!p.collected) return p;
    for (const m of this.mines) if (!m.defused) return m;
    for (const e of this.escorts) if (!e.arrived) return e.following && this.sanctuary ? this.sanctuary : e;
    for (const v of this.valves) if (!v.closed) return v;
    for (const r of this.rareCreatures) if (!r.scanned) return r;
    if (this.boss && this.boss.coresLeft > 0) return this.boss;
    return null;
  }

  setJoystick(x, y, active) {
    this.joy.x = clamp(x, -1, 1);
    this.joy.y = clamp(y, -1, 1);
    this.joy.active = Boolean(active);
    if (active && Math.hypot(x, y) > 0.12) {
      this.moveTarget = null;
      this.hasMoved = true;
    }
  }

  setMoveTarget(wx, wy) {
    if (this.status !== 'playing') return;
    this.hasMoved = true;

    const clickedObj = this._findObjectAtPoint(wx, wy, 82);
    if (clickedObj) {
      const d = Math.hypot(clickedObj.ref.x - this.sub.x, clickedObj.ref.y - this.sub.y);
      if (d <= CLAW_RANGE) {
        this.triggerClaw(clickedObj);
        return;
      }
      this.moveTarget = { x: clickedObj.ref.x, y: clickedObj.ref.y, autoGrab: clickedObj };
      return;
    }

    this.moveTarget = {
      x: clamp(wx, 95, WORLD_W - 95),
      y: clamp(wy, 115, WORLD_H - 105),
      autoGrab: null
    };
  }

  _findObjectAtPoint(wx, wy, rad = 80) {
    for (const gv of this.gateValves) {
      if (!gv.activated && Math.hypot(gv.x - wx, gv.y - wy) < rad) return { kind: 'gateValve', ref: gv, ready: true };
    }
    for (const rn of this.runes) {
      if (!rn.lit && Math.hypot(rn.x - wx, rn.y - wy) < rad) return { kind: 'rune', ref: rn, ready: rn.order === this.runeNextOrder };
    }
    for (const pk of this.puzzleKeys) {
      if (!pk.carried && !pk.used && pk.revealed && Math.hypot(pk.x - wx, pk.y - wy) < rad) return { kind: 'key', ref: pk, ready: true };
    }
    for (const v of this.valves) {
      if (!v.closed && Math.hypot(v.x - wx, v.y - wy) < rad) return { kind: 'valve', ref: v, ready: true };
    }
    for (const t of this.turtles) {
      if (!t.rescued && t.revealed && Math.hypot(t.x - wx, t.y - wy) < rad) return { kind: 'turtle', ref: t, ready: !this.isTargetLocked(t) };
    }
    for (const c of this.chests) {
      if (!c.collected && c.revealed && Math.hypot(c.x - wx, c.y - wy) < rad) return { kind: 'chest', ref: c, ready: !this.isTargetLocked(c) };
    }
    for (const p of this.clams) {
      if (!p.collected && p.revealed && Math.hypot(p.x - wx, p.y - wy) < rad) return { kind: 'clam', ref: p, ready: p.isOpen && !this.isTargetLocked(p) };
    }
    if (this.boss && this.boss.coresLeft > 0 && Math.hypot(this.boss.x - wx, this.boss.y - wy) < this.boss.radius + 45) {
      return { kind: 'boss', ref: this.boss, ready: this.boss.stunTimer > 0 };
    }
    return null;
  }

  setTurbo(active) {
    this.turboHeld = Boolean(active);
    if (active && this.status === 'playing' && this.sub.turboFuel > 0.1) {
      this.hasMoved = true;
      this.audio?.playBubbleBurst(false);
    }
  }

  triggerSonar() {
    if (this.status !== 'playing') return false;
    if (this.sonarCooldown > 0) return false;
    this.hasMoved = true;
    this.sonarCooldown = SONAR_COOLDOWN;
    this.sonarWaves.push({
      x: this.sub.x,
      y: this.sub.y,
      r: 36,
      maxR: SONAR_MAX_R,
      alpha: 1.0
    });
    this.audio?.playSonarPing();
    this._spawnSparkles(this.sub.x, this.sub.y, '#56f2ff', 14);
    this._emitHud();
    return true;
  }

  triggerClaw(forcedTarget = null) {
    if (this.status !== 'playing') return false;
    if (this.claw) return false;
    this.hasMoved = true;

    const target = forcedTarget || this.getNearestInteractable(CLAW_RANGE);
    if (!target) {
      this.audio?.playClawClick();
      this.claw = {
        t: 0,
        dur: 0.34,
        tx: this.sub.x + this.sub.facing * 125,
        ty: this.sub.y + 38,
        kind: 'empty',
        ref: null,
        grabbed: true
      };
      return true;
    }

    if (Math.abs(target.ref.x - this.sub.x) > 12) {
      this._setSubFacing(target.ref.x >= this.sub.x ? 1 : -1);
    }

    // Bloqué par grille/bouclier casse-tête ? Flash visuel explicite !
    if ((target.kind === 'turtle' || target.kind === 'chest' || target.kind === 'clam') && this.isTargetLocked(target.ref)) {
      this.audio?.playWrongOrder();
      if (target.ref.gateId) {
        const g = this.coralGates.find((gt) => gt.id === target.ref.gateId);
        if (g) g.bounceFlash = 0.7;
      }
      this._spawnSparkles(target.ref.x, target.ref.y, '#ff7b82', 14);
      this.claw = {
        t: 0,
        dur: 0.34,
        tx: target.ref.x,
        ty: target.ref.y,
        kind: 'blocked',
        ref: target.ref,
        grabbed: true
      };
      return false;
    }

    if (target.kind === 'clam' && !target.ref.isOpen) {
      target.ref.rejectedFlash = 0.65;
      this.audio?.playClawClick();
      this.claw = {
        t: 0,
        dur: 0.36,
        tx: target.ref.x,
        ty: target.ref.y,
        kind: 'closed_clam',
        ref: target.ref,
        grabbed: true
      };
      return false;
    }

    if (target.kind === 'boss' && target.ref.stunTimer <= 0) {
      this.audio?.playClawClick();
      this._spawnSparkles(target.ref.x, target.ref.y, '#c978ff', 10);
      return false;
    }

    this.audio?.playClawClick();
    this.claw = {
      t: 0,
      dur: 0.42,
      tx: target.ref.x,
      ty: target.ref.y,
      kind: target.kind,
      ref: target.ref,
      grabbed: false
    };
    return true;
  }

  applyRewardedRescue() {
    if (this.status !== 'defeat') return;
    this.oxygen = Math.min(this.oxygenMax, Math.max(28, this.oxygen + 28));
    this.hull = this.hullMax;
    this.sub.invuln = 2.6;
    this.status = 'playing';
    this.defeatReason = null;
    this.audio?.playBubbleBurst(true);
    this._spawnSparkles(this.sub.x, this.sub.y, '#64f8ff', 24);
    this._emitHud();
  }

  _activateGateValve(gv) {
    if (gv.activated) return;
    gv.activated = true;
    gv.timerLeft = gv.timerMax || 0;
    this.audio?.playCollectChime();
    this._spawnSparkles(gv.x, gv.y, '#ffe46e', 22);
    this._spawnSparkles(gv.x, gv.y, '#64ffb8', 14);
    this._recomputeCoralGates();
    this._emitHud();
  }

  _recomputeCoralGates() {
    for (const gate of this.coralGates) {
      const req = this.gateValves.filter((v) => v.gateId === gate.id);
      const allOn = req.length > 0 && req.every((v) => v.activated);
      if (allOn && !gate.open) {
        gate.open = true;
        this._spawnSparkles(gate.x, gate.y, '#66ffdc', 28);
        this._spawnSparkles(gate.x, gate.y, '#ffe066', 20);
      } else if (!allOn && gate.open) {
        gate.open = false;
      }
    }
  }

  _activateRune(rn) {
    if (rn.lit || this.runesSolved) return;
    if (rn.order === this.runeNextOrder) {
      rn.lit = true;
      this.runeNextOrder++;
      this.audio?.playCollectChime();
      this._spawnSparkles(rn.x, rn.y, '#ffe878', 20);
      this._spawnSparkles(rn.x, rn.y, '#72faff', 14);
      if (this.runes.every((r) => r.lit)) {
        this.runesSolved = true;
        this.audio?.playVictoryFanfare();
        for (const c of this.chests) {
          if (c.shieldedBy === 'runes') this._spawnSparkles(c.x, c.y, '#ffe066', 32);
        }
      }
    } else {
      // Mauvais ordre : flash rouge + réinitialisation claire !
      this.audio?.playWrongOrder();
      for (const r of this.runes) {
        r.lit = false;
        r.wrongFlash = 0.75;
      }
      this.runeNextOrder = 1;
      this._spawnSparkles(rn.x, rn.y, '#ff5c6c', 18);
    }
    this._emitHud();
  }

  _completeClawGrab(claw) {
    const ref = claw.ref;
    if (!ref) return;
    if (claw.kind === 'gateValve') {
      this._activateGateValve(ref);
      return;
    }
    if (claw.kind === 'rune') {
      this._activateRune(ref);
      return;
    }
    if (claw.kind === 'key' && !ref.carried && !ref.used) {
      ref.carried = true;
      this.sub.carriedKeyId = ref.id;
      this.audio?.playCollectChime();
      this._spawnSparkles(ref.x, ref.y, '#ffe46e', 24);
      this._emitHud();
      return;
    }

    if (claw.kind === 'turtle' && !ref.rescued) {
      ref.rescued = true;
      ref.netTearTimer = 0.68; // Animation de déchirure du vrai filet en corde 3D !
      ref.vx = (ref.x > this.sub.x ? 1 : -1) * 95;
      ref.vy = -52;
      this.statsCollected.turtles++;
      this.audio?.playCollectChime();
      this._spawnSparkles(ref.x, ref.y, '#ffe875', 22);
      this._spawnSparkles(ref.x, ref.y, '#d6a45c', 18); // Fibres de corde qui volent !
      this._spawnSparkles(ref.x, ref.y, '#56f5cc', 12);
    } else if (claw.kind === 'chest' && !ref.collected) {
      ref.collected = true;
      this.statsCollected.chests++;
      this.audio?.playCollectChime();
      this._spawnSparkles(ref.x, ref.y, '#ffd852', 26);
    } else if (claw.kind === 'clam' && !ref.collected) {
      ref.collected = true;
      this.statsCollected.pearls++;
      this.audio?.playCollectChime();
      this._spawnSparkles(ref.x, ref.y, '#e8fbff', 24);
    } else if (claw.kind === 'valve' && !ref.closed) {
      ref.closed = true;
      if (typeof ref.currentIdx === 'number' && this.currents[ref.currentIdx]) {
        this.currents[ref.currentIdx].active = false;
      }
      this.statsCollected.chests++;
      this.audio?.playCollectChime();
      this._spawnSparkles(ref.x, ref.y, '#62ffb8', 24);
      this._spawnSparkles(ref.x, ref.y, '#ffe066', 14);
    } else if (claw.kind === 'boss' && ref.coresLeft > 0) {
      ref.coresLeft--;
      ref.hurtFlash = 0.6;
      ref.stunTimer = Math.max(0, ref.stunTimer - 1.5);
      this.statsCollected.pearls++;
      this.audio?.playCollectChime();
      this._spawnSparkles(ref.x, ref.y, '#ff9af2', 28);
      this._spawnSparkles(ref.x, ref.y, '#62f6ff', 18);
    }
    this._emitHud();
    this._checkVictory();
  }

  _checkVictory() {
    if (this.status !== 'playing') return;
    const { done, total } = this.getObjectiveCounts();
    if (total > 0 && done >= total) {
      this.status = 'victory';
      this.victoryTime = 0;
      const th = this.level?.starThresholds || { s3: 20, s2: 9 };
      let stars = 1;
      if (this.oxygen >= th.s3 && this.hull >= this.hullMax - 1) stars = 3;
      else if (this.oxygen >= th.s2) stars = 2;
      this.lastStars = stars;
      this.audio?.playVictoryFanfare();
      for (let i = 0; i < 45; i++) {
        this._spawnSparkles(
          this.sub.x + (Math.random() - 0.5) * 320,
          this.sub.y + (Math.random() - 0.5) * 200,
          i % 2 === 0 ? '#ffe066' : '#64f6ff',
          1
        );
      }
      if (typeof this.onVictory === 'function') {
        this.onVictory({
          levelId: this.level.id,
          stars,
          oxygenLeft: Math.ceil(this.oxygen),
          hullLeft: this.hull,
          hullMax: this.hullMax,
          stats: { ...this.statsCollected }
        });
      }
    }
  }

  _triggerDefeat(reason) {
    if (this.status !== 'playing') return;
    this.status = 'defeat';
    this.defeatReason = reason;
    this.audio?.playDefeatTone();
    this._emitHud();
    if (typeof this.onDefeat === 'function') {
      this.onDefeat({ reason, levelId: this.level?.id || 1 });
    }
  }

  _spawnSparkles(x, y, color, count = 12) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 175;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 22,
        r: 3 + Math.random() * 5.5,
        color,
        life: 0.55 + Math.random() * 0.55,
        maxLife: 1.1
      });
    }
  }

  _emitHud() {
    if (typeof this.onHudDirty === 'function') {
      this.onHudDirty();
    }
  }

  update(rawDt) {
    const dt = Math.min(0.1, Math.max(0.001, rawDt));
    this.time += dt;

    this._updateAmbient(dt);

    if (this.status === 'victory') {
      this.victoryTime += dt;
      this._updateVictoryCelebration(dt);
      this._updateParticles(dt);
      return;
    }

    if (this.status !== 'playing') {
      this._updateParticles(dt);
      return;
    }

    // 1) Contrôles de direction
    let ix = 0;
    let iy = 0;
    if (this.keysDown.has('ArrowLeft') || this.keysDown.has('KeyA') || this.keysDown.has('KeyQ')) ix -= 1;
    if (this.keysDown.has('ArrowRight') || this.keysDown.has('KeyD')) ix += 1;
    if (this.keysDown.has('ArrowUp') || this.keysDown.has('KeyW') || this.keysDown.has('KeyZ')) iy -= 1;
    if (this.keysDown.has('ArrowDown') || this.keysDown.has('KeyS')) iy += 1;

    if (ix !== 0 || iy !== 0) {
      this.moveTarget = null;
      this.hasMoved = true;
    } else if (this.joy.active && Math.hypot(this.joy.x, this.joy.y) > 0.08) {
      ix = this.joy.x;
      iy = this.joy.y;
    } else if (this.moveTarget) {
      const dx = this.moveTarget.x - this.sub.x;
      const dy = this.moveTarget.y - this.sub.y;
      const d = Math.hypot(dx, dy);
      if (this.moveTarget.autoGrab && d <= CLAW_RANGE * 0.86) {
        const tg = this.moveTarget.autoGrab;
        this.moveTarget = null;
        this.triggerClaw(tg);
      } else if (d < 22) {
        this.moveTarget = null;
      } else {
        const gain = clamp(d / 110, 0.35, 1.0);
        ix = (dx / d) * gain;
        iy = (dy / d) * gain;
      }
    }

    const mag = Math.hypot(ix, iy);
    if (mag > 1) {
      ix /= mag;
      iy /= mag;
    }

    // 2) Turbo & physique fluide
    const turboOn = this.turboHeld && this.sub.turboFuel > 0.03 && mag > 0.08;
    if (turboOn) {
      this.sub.turboFuel = Math.max(0, this.sub.turboFuel - dt * 0.42);
    } else {
      this.sub.turboFuel = Math.min(1, this.sub.turboFuel + dt * 0.24);
    }

    const boostMul = (turboOn ? 1.58 : 1.0) * (this.sub.boostTimer > 0 ? 1.24 : 1.0);
    const accel = 1160 * boostMul;
    this.sub.vx += ix * accel * dt;
    this.sub.vy += iy * accel * dt;

    // Courants marins directionnels actifs (inversibles par cristal résonateur !)
    for (const cur of this.currents) {
      if (cur.invertedTimer > 0) {
        cur.invertedTimer = Math.max(0, cur.invertedTimer - dt);
        cur.vx = -cur.baseVx;
        cur.vy = -cur.baseVy;
      } else {
        cur.vx = cur.baseVx;
        cur.vy = cur.baseVy;
      }
      if (!cur.active) continue;
      if (
        this.sub.x >= cur.x &&
        this.sub.x <= cur.x + cur.w &&
        this.sub.y >= cur.y &&
        this.sub.y <= cur.y + cur.h
      ) {
        this.sub.vx += cur.vx * 3.2 * dt;
        this.sub.vy += cur.vy * 3.2 * dt;
      }
    }

    const drag = Math.exp(-3.4 * dt);
    this.sub.vx *= drag;
    this.sub.vy *= drag;

    this.sub.x = clamp(this.sub.x + this.sub.vx * dt, 95, WORLD_W - 95);
    this.sub.y = clamp(this.sub.y + this.sub.vy * dt, 118, WORLD_H - 105);

    // Collisions douces avec les rochers obstacles (qui servent aussi d'abris contre la méduse chasseuse !)
    for (const rk of this.rocks) {
      const dx = this.sub.x - rk.x;
      const dy = this.sub.y - rk.y;
      const d = Math.hypot(dx, dy);
      const minD = rk.r + 48;
      if (d < minD && d > 0.01) {
        const nx = dx / d;
        const ny = dy / d;
        this.sub.x = rk.x + nx * minD;
        this.sub.y = rk.y + ny * minD;
        // Glisser le long du rocher sans rester collé
        const vn = this.sub.vx * nx + this.sub.vy * ny;
        if (vn < 0) {
          this.sub.vx -= nx * vn * 1.15;
          this.sub.vy -= ny * vn * 1.15;
        }
      }
    }

    // Collision physique avec une grille de corail fermée
    for (const gate of this.coralGates) {
      if (gate.bounceFlash > 0) gate.bounceFlash = Math.max(0, gate.bounceFlash - dt);
      gate.openAnim += ((gate.open ? 1 : 0) - gate.openAnim) * Math.min(1, dt * 6);
      if (!gate.open) {
        const dx = this.sub.x - gate.x;
        const dy = this.sub.y - gate.y;
        const d = Math.hypot(dx, dy);
        const minD = (gate.r || 88) + 42;
        if (d < minD && d > 0.01) {
          const nx = dx / d;
          const ny = dy / d;
          this.sub.x = gate.x + nx * minD;
          this.sub.y = gate.y + ny * minD;
          gate.bounceFlash = 0.45;
        }
      }
    }

    const speed = Math.hypot(this.sub.vx, this.sub.vy);
    if (Math.abs(this.sub.vx) > 20) {
      this._setSubFacing(this.sub.vx >= 0 ? 1 : -1);
    }
    if (this.sub.turnTimer > 0) {
      this.sub.turnTimer = Math.max(0, this.sub.turnTimer - dt);
    }
    const targetTilt = clamp((this.sub.vy / 340) * 0.26 * this.sub.facing, -0.28, 0.28);
    this.sub.tilt += (targetTilt - this.sub.tilt) * Math.min(1, dt * 9);
    this.sub.propAngle += dt * (8 + speed * 0.055 + (turboOn ? 18 : 0));
    this.sub.headlightPulse = Math.sin(this.time * 2.4) * 0.5 + 0.5;
    if (this.sub.invuln > 0) this.sub.invuln = Math.max(0, this.sub.invuln - dt);
    if (this.sub.hurtFlash > 0) this.sub.hurtFlash = Math.max(0, this.sub.hurtFlash - dt);
    if (this.sub.boostTimer > 0) this.sub.boostTimer = Math.max(0, this.sub.boostTimer - dt);

    // Bulles d'hélice
    this._bubbleEmitAcc += dt * (turboOn ? 36 : speed > 45 ? 14 : 4);
    while (this._bubbleEmitAcc >= 1) {
      this._bubbleEmitAcc -= 1;
      const tailX = this.sub.x - this.sub.facing * 64;
      const tailY = this.sub.y + (Math.random() - 0.5) * 18;
      this.bubbles.push({
        x: tailX,
        y: tailY,
        r: turboOn ? 4 + Math.random() * 5.5 : 2.5 + Math.random() * 4,
        vy: -(38 + Math.random() * 55),
        wobble: Math.random() * Math.PI * 2,
        alpha: turboOn ? 0.78 : 0.52
      });
      if (this.bubbles.length > 105) this.bubbles.shift();
    }

    // 3) Oxygène (STRICTEMENT en pause pendant le briefing ET avant le 1er mouvement !) + Geysers
    if (this._geyserSoundCd > 0) this._geyserSoundCd -= dt;
    let inGeyser = false;
    for (const g of this.geysers) {
      const dx = Math.abs(this.sub.x - g.x);
      const inColumn = dx < g.r + 14 && this.sub.y > g.y - 260 && this.sub.y < g.y + 45;
      if (inColumn) {
        inGeyser = true;
        this.oxygen = Math.min(this.oxygenMax, this.oxygen + dt * 34);
        this.sub.turboFuel = Math.min(1, this.sub.turboFuel + dt * 0.9);
        this.sub.boostTimer = Math.max(this.sub.boostTimer, 1.4);
        if (this._geyserSoundCd <= 0) {
          this.audio?.playBubbleBurst(true);
          this._spawnSparkles(this.sub.x, this.sub.y, '#78fbff', 10);
          this._geyserSoundCd = 0.85;
        }
      }
    }

    if (this.hasMoved && !this.briefingPaused && !inGeyser) {
      const drain = (this.level?.oxygenDrain || 1.0) + (turboOn ? 0.30 : 0);
      this.oxygen = Math.max(0, this.oxygen - drain * dt);
      if (this.oxygen <= 0) {
        this._triggerDefeat('oxygen');
        return;
      }
    }

    // 4) Animation Bras-Pince Articulé
    if (this.claw) {
      this.claw.t += dt;
      if (this.claw.ref && (this.claw.kind === 'boss' || this.claw.kind === 'turtle')) {
        this.claw.tx = this.claw.ref.x;
        this.claw.ty = this.claw.ref.y;
      }
      if (!this.claw.grabbed && this.claw.t >= this.claw.dur * 0.5) {
        this.claw.grabbed = true;
        this._completeClawGrab(this.claw);
      }
      if (this.claw.t >= this.claw.dur) {
        this.claw = null;
      }
    }

    // 5) Ondes Sonar (trésors, mines, rares, compagnons, cristaux inverseurs, valves de grille, méduses & boss)
    if (this.sonarCooldown > 0) {
      this.sonarCooldown = Math.max(0, this.sonarCooldown - dt);
    }
    for (let i = this.sonarWaves.length - 1; i >= 0; i--) {
      const w = this.sonarWaves[i];
      w.r += dt * 780;
      w.alpha = Math.max(0, 1 - w.r / w.maxR);

      const revealIfHit = (arr) => {
        for (const o of arr) {
          if (!o.revealed && Math.hypot(o.x - w.x, o.y - w.y) <= w.r + 36) {
            o.revealed = true;
            o.revealTimer = 16.0;
            this._spawnSparkles(o.x, o.y, '#64f6ff', 14);
          } else if (o.hidden && o.revealed && Math.hypot(o.x - w.x, o.y - w.y) <= w.r + 36) {
            o.revealTimer = 16.0;
          }
        }
      };
      revealIfHit(this.turtles);
      revealIfHit(this.chests);
      revealIfHit(this.clams);
      revealIfHit(this.puzzleKeys);

      // Cristaux Inverseurs de Courant touchés par le SONAR -> inversent le courant pendant 8s !
      for (const ic of this.inverterCrystals) {
        if (Math.hypot(ic.x - w.x, ic.y - w.y) <= w.r + 42 && ic.invertedTimer < ic.duration - 0.5) {
          ic.invertedTimer = ic.duration;
          if (typeof ic.currentIdx === 'number' && this.currents[ic.currentIdx]) {
            this.currents[ic.currentIdx].invertedTimer = ic.duration;
          }
          this.audio?.playCollectChime();
          this._spawnSparkles(ic.x, ic.y, '#78ffea', 24);
          this._spawnSparkles(ic.x, ic.y, '#ffe066', 16);
          this._emitHud();
        }
      }

      // Valves de grille aussi activables au SONAR si proches !
      for (const gv of this.gateValves) {
        if (!gv.activated && Math.hypot(gv.x - w.x, gv.y - w.y) <= w.r + 38) {
          this._activateGateValve(gv);
        }
      }

      // Mines anciennes
      for (const m of this.mines) {
        if (!m.defused && Math.hypot(m.x - w.x, m.y - w.y) <= w.r + m.radius) {
          m.defused = true;
          m.defuseFlash = 0.8;
          this.statsCollected.chests++;
          this.audio?.playCollectChime();
          this._spawnSparkles(m.x, m.y, '#66ffdc', 22);
          this._spawnSparkles(m.x, m.y, '#ffe066', 14);
          this._emitHud();
          this._checkVictory();
        }
      }

      // Créatures rares mobiles
      for (const r of this.rareCreatures) {
        if (!r.scanned && Math.hypot(r.x - w.x, r.y - w.y) <= w.r + 48) {
          r.scanned = true;
          r.scanFlash = 1.0;
          this.statsCollected.pearls++;
          this.audio?.playCollectChime();
          this._spawnSparkles(r.x, r.y, '#fff5a0', 26);
          this._spawnSparkles(r.x, r.y, '#66f8ff', 18);
          this._emitHud();
          this._checkVictory();
        }
      }

      // Appeler compagnons
      for (const e of this.escorts) {
        if (!e.arrived && !e.following && Math.hypot(e.x - w.x, e.y - w.y) <= w.r + 40) {
          e.following = true;
          this._spawnSparkles(e.x, e.y, '#78ffea', 14);
        }
      }

      // Repousser & étourdir les méduses (y compris annuler une chasse active !)
      for (const j of this.jellyfish) {
        const d = Math.hypot(j.x - w.x, j.y - w.y);
        if (d <= w.r + j.radius && j.stunTimer < 3.6) {
          j.stunTimer = 4.6;
          if (j.huntState !== 'patrol') {
            j.huntState = 'patrol';
            j.huntTimer = 0;
            if (this.activeHunter === j) this.activeHunter = null;
          }
          const nx = (j.x - w.x) / Math.max(1, d);
          const ny = (j.y - w.y) / Math.max(1, d);
          j.pushVx = nx * 260;
          j.pushVy = ny * 260;
          this._spawnSparkles(j.x, j.y, '#7cf4ff', 12);
        }
      }

      if (this.boss && this.boss.coresLeft > 0) {
        const db = Math.hypot(this.boss.x - w.x, this.boss.y - w.y);
        if (db <= w.r + this.boss.radius && this.boss.stunTimer < 4.5) {
          this.boss.stunTimer = 5.6;
          this._spawnSparkles(this.boss.x, this.boss.y, '#66f8ff', 22);
        }
      }

      if (w.r >= w.maxR) {
        this.sonarWaves.splice(i, 1);
      }
    }

    // 6) Mise à jour des 4 Casse-Tête (Valves temporisées, Runes, Clé & Serrure, Cristaux)
    for (const gv of this.gateValves) {
      gv.phase += dt * 3.0;
      if (gv.activated) {
        gv.spinAngle += dt * 1.2;
        if (gv.timerMax && gv.timerLeft > 0) {
          gv.timerLeft -= dt;
          if (gv.timerLeft <= 0) {
            gv.activated = false;
            gv.timerLeft = 0;
            this._recomputeCoralGates();
            this._emitHud();
          }
        }
      } else {
        gv.spinAngle += dt * 3.2;
      }
    }

    for (const rn of this.runes) {
      rn.phase += dt * 3.2;
      if (rn.wrongFlash > 0) rn.wrongFlash = Math.max(0, rn.wrongFlash - dt);
    }

    // Clé dorée portée sous le sous-marin & déverrouillage automatique à l'approche de la serrure
    for (const pk of this.puzzleKeys) {
      pk.phase += dt * 3.4;
      if (!pk.carried && !pk.used && pk.revealed) {
        // Saisie auto si le sous-marin passe directement dessus
        if (Math.hypot(pk.x - this.sub.x, pk.y - this.sub.y) < 74) {
          pk.carried = true;
          this.sub.carriedKeyId = pk.id;
          this.audio?.playCollectChime();
          this._spawnSparkles(pk.x, pk.y, '#ffe46e', 20);
          this._emitHud();
        }
      } else if (pk.carried && !pk.used) {
        const tx = this.sub.x + this.sub.facing * 56;
        const ty = this.sub.y + 58;
        pk.x += (tx - pk.x) * Math.min(1, dt * 16);
        pk.y += (ty - pk.y) * Math.min(1, dt * 16);
        const lk = this.locks.find((l) => l.id === pk.lockId && !l.unlocked);
        if (lk && Math.hypot(this.sub.x - lk.x, this.sub.y - lk.y) < 110) {
          lk.unlocked = true;
          lk.flash = 0.8;
          pk.used = true;
          pk.carried = false;
          this.sub.carriedKeyId = null;
          this.audio?.playVictoryFanfare();
          this._spawnSparkles(lk.x, lk.y, '#ffe066', 32);
          this._spawnSparkles(lk.x, lk.y, '#64ffdc', 20);
          this._emitHud();
        }
      }
    }
    for (const lk of this.locks) {
      lk.phase += dt * 2.6;
      if (lk.flash > 0) lk.flash = Math.max(0, lk.flash - dt);
    }
    for (const ic of this.inverterCrystals) {
      ic.phase += dt * 3.0;
      if (ic.invertedTimer > 0) {
        ic.invertedTimer = Math.max(0, ic.invertedTimer - dt);
      }
    }

    // 7) Palourdes géantes
    for (const p of this.clams) {
      if (p.rejectedFlash > 0) p.rejectedFlash = Math.max(0, p.rejectedFlash - dt);
      if (p.collected) continue;
      if (p.hidden && p.revealed && p.revealTimer > 0) {
        p.revealTimer -= dt;
        if (p.revealTimer <= 0) p.revealed = false;
      }
      const cyc = ((this.time / p.period) + p.phase / (Math.PI * 2)) % 1;
      const openWave = cyc < p.openRatio ? Math.sin((cyc / p.openRatio) * Math.PI) : 0;
      p.openAmount = clamp(openWave * 1.45, 0, 1);
      p.isOpen = p.openAmount > 0.35;
    }

    // 8) Animaux sauvés (avec déchirure du filet en corde 3D !) & coffres
    for (const t of this.turtles) {
      t.phase += dt * 3.4;
      if (t.netTearTimer > 0) {
        t.netTearTimer = Math.max(0, t.netTearTimer - dt);
      }
      if (t.rescued) {
        t.x += t.vx * dt;
        t.y += (t.vy + Math.sin(t.phase) * 28) * dt;
        if (t.x < 120 || t.x > WORLD_W - 120) t.vx *= -1;
        if (t.y < 140 || t.y > WORLD_H - 180) t.vy *= -1;
      } else if (t.hidden && t.revealed && t.revealTimer > 0) {
        t.revealTimer -= dt;
        if (t.revealTimer <= 0) t.revealed = false;
      }
    }
    for (const c of this.chests) {
      c.phase += dt * 2.5;
      if (!c.collected && c.hidden && c.revealed && c.revealTimer > 0) {
        c.revealTimer -= dt;
        if (c.revealTimer <= 0) c.revealed = false;
      }
    }

    // 9) Mines anciennes
    for (const m of this.mines) {
      m.phase += dt * 2.1;
      m.y = m.baseY + Math.sin(m.phase) * 14;
      if (m.defuseFlash > 0) m.defuseFlash = Math.max(0, m.defuseFlash - dt);
      if (!m.defused && this.sub.invuln <= 0) {
        if (Math.hypot(m.x - this.sub.x, m.y - this.sub.y) < m.radius + 34) {
          this._damageSub(m.x, m.y);
        }
      }
    }

    // 10) Escorte
    for (let idx = 0; idx < this.escorts.length; idx++) {
      const e = this.escorts[idx];
      e.phase += dt * 3.2;
      if (e.arrived) {
        if (this.sanctuary) {
          const ang = this.time * 1.4 + idx * 2.2;
          e.x += (this.sanctuary.x + Math.cos(ang) * 48 - e.x) * Math.min(1, dt * 3);
          e.y += (this.sanctuary.y + Math.sin(ang) * 32 - e.y) * Math.min(1, dt * 3);
          e.facing = Math.cos(ang) >= 0 ? -1 : 1;
        }
        continue;
      }
      const dSub = Math.hypot(e.x - this.sub.x, e.y - this.sub.y);
      if (!e.following && dSub < 230) {
        e.following = true;
        this.audio?.playBubbleBurst(false);
        this._spawnSparkles(e.x, e.y, '#78ffea', 16);
        this._emitHud();
      }
      if (e.following) {
        const targetX = this.sub.x - this.sub.facing * (115 + idx * 55);
        const targetY = this.sub.y + Math.sin(e.phase) * 18 + (idx % 2 === 0 ? -16 : 22);
        const dx = targetX - e.x;
        const dy = targetY - e.y;
        e.vx += (dx * 3.8 - e.vx) * Math.min(1, dt * 5.2);
        e.vy += (dy * 3.8 - e.vy) * Math.min(1, dt * 5.2);
        e.x = clamp(e.x + e.vx * dt, 90, WORLD_W - 90);
        e.y = clamp(e.y + e.vy * dt, 120, WORLD_H - 120);
        if (Math.abs(e.vx) > 15) e.facing = e.vx >= 0 ? 1 : -1;

        if (this.sanctuary && Math.hypot(e.x - this.sanctuary.x, e.y - this.sanctuary.y) < this.sanctuary.r + 36) {
          e.arrived = true;
          this.statsCollected.turtles++;
          this.audio?.playCollectChime();
          this._spawnSparkles(this.sanctuary.x, this.sanctuary.y, '#74ffec', 28);
          this._spawnSparkles(this.sanctuary.x, this.sanctuary.y, '#ffe066', 18);
          this._emitHud();
          this._checkVictory();
        }
      }
    }

    // 11) Valves thermales
    for (const v of this.valves) {
      v.phase += dt * 3.0;
      if (!v.closed) v.spinAngle += dt * 2.8;
    }

    // 12) Créatures rares mobiles
    for (const r of this.rareCreatures) {
      r.phase += dt * 2.6;
      if (r.scanFlash > 0) r.scanFlash = Math.max(0, r.scanFlash - dt);

      const dxSub = r.x - this.sub.x;
      const dySub = r.y - this.sub.y;
      const dSub = Math.hypot(dxSub, dySub);
      if (!r.scanned && dSub < 250 && dSub > 1) {
        r.vx += (dxSub / dSub) * 260 * dt;
        r.vy += (dySub / dSub) * 220 * dt;
      } else {
        const tx = r.homeX + Math.sin(r.phase * 0.55) * 180;
        const ty = r.homeY + Math.cos(r.phase * 0.85) * 95;
        r.vx += (tx - r.x) * 1.1 * dt;
        r.vy += (ty - r.y) * 1.1 * dt;
      }
      const spd = Math.hypot(r.vx, r.vy);
      const maxSpd = r.scanned ? 110 : 185;
      if (spd > maxSpd) {
        r.vx = (r.vx / spd) * maxSpd;
        r.vy = (r.vy / spd) * maxSpd;
      }
      r.vx *= Math.exp(-1.2 * dt);
      r.vy *= Math.exp(-1.2 * dt);
      r.x = clamp(r.x + r.vx * dt, 150, WORLD_W - 150);
      r.y = clamp(r.y + r.vy * dt, 165, WORLD_H - 180);
      if (Math.abs(r.vx) > 12) r.facing = r.vx >= 0 ? 1 : -1;
    }

    // 13) Méduses électriques + logique MÉDUSE CHASSEUSE (suit & attaque de temps en temps dès N2 !)
    if (this.hasMoved && !this.briefingPaused && (this.level?.id || 1) >= 2 && this.jellyfish.length > 0 && !this.activeHunter) {
      this.hunterCooldown -= dt;
      if (this.hunterCooldown <= 0) {
        // Choisir la méduse disponible la plus proche du sous-marin (pas trop collée pour rester juste)
        let chosen = null;
        let bestD = Infinity;
        for (const j of this.jellyfish) {
          if (j.stunTimer > 0) continue;
          const d = Math.hypot(j.x - this.sub.x, j.y - this.sub.y);
          if (d < bestD && d > 130) {
            bestD = d;
            chosen = j;
          }
        }
        if (chosen) {
          chosen.huntState = 'telegraph';
          chosen.huntTimer = 0.78; // 0.78s d'alerte rouge-magenta avant de foncer !
          this.activeHunter = chosen;
          this.audio?.playHunterAlert();
          this._spawnSparkles(chosen.x, chosen.y, '#ff3a7a', 18);
        }
        const ocean = this.level?.ocean || 1;
        this.hunterCooldown = Math.max(7.8, 12.2 - ocean * 0.35 + Math.random() * 2.2);
      }
    }

    const huntSpeed = 188 + Math.min(62, (this.level?.ocean || 1) * 6.5);
    const huntDuration = Math.min(5.0, 3.6 + (this.level?.ocean || 1) * 0.14);

    for (const j of this.jellyfish) {
      if (j.stunTimer > 0) {
        j.stunTimer = Math.max(0, j.stunTimer - dt);
        j.x = clamp(j.x + j.pushVx * dt, 120, WORLD_W - 120);
        j.y = clamp(j.y + j.pushVy * dt, 140, WORLD_H - 150);
        j.pushVx *= Math.exp(-3.5 * dt);
        j.pushVy *= Math.exp(-3.5 * dt);
        continue;
      }

      if (j.huntState === 'telegraph') {
        j.huntTimer -= dt;
        if (j.huntTimer <= 0) {
          j.huntState = 'chasing';
          j.huntTimer = huntDuration;
        }
      } else if (j.huntState === 'chasing') {
        j.huntTimer -= dt;
        const dx = this.sub.x - j.x;
        const dy = this.sub.y - j.y;
        const d = Math.max(1, Math.hypot(dx, dy));
        j.x = clamp(j.x + (dx / d) * huntSpeed * dt, 115, WORLD_W - 115);
        j.y = clamp(j.y + (dy / d) * huntSpeed * dt, 130, WORLD_H - 140);

        // Les rochers repoussent aussi la méduse chasseuse (le joueur peut s'abriter derrière un rocher !)
        for (const rk of this.rocks) {
          const rdx = j.x - rk.x;
          const rdy = j.y - rk.y;
          const rd = Math.hypot(rdx, rdy);
          const minRd = rk.r + j.radius + 6;
          if (rd < minRd && rd > 0.01) {
            j.x = rk.x + (rdx / rd) * minRd;
            j.y = rk.y + (rdy / rd) * minRd;
          }
        }

        if (Math.random() < dt * 16) {
          this._spawnSparkles(j.x, j.y, '#ff3a8c', 1);
        }

        if (j.huntTimer <= 0) {
          j.huntState = 'patrol';
          if (this.activeHunter === j) this.activeHunter = null;
        }
      } else {
        // Patrouille normale
        const ph = this.time * j.speed + j.phase;
        let tx = j.cx;
        let ty = j.cy;
        if (j.pattern === 'vertical') {
          ty = j.cy + Math.sin(ph) * j.ampY;
          tx = j.cx + Math.cos(ph * 0.5) * j.ampX;
        } else if (j.pattern === 'horizontal') {
          tx = j.cx + Math.sin(ph) * j.ampX;
          ty = j.cy + Math.cos(ph * 1.3) * j.ampY;
        } else if (j.pattern === 'circle') {
          tx = j.cx + Math.cos(ph) * j.ampX;
          ty = j.cy + Math.sin(ph) * j.ampY;
        } else {
          tx = j.cx + Math.sin(ph) * j.ampX;
          ty = j.cy + Math.sin(ph * 2) * j.ampY * 0.72;
        }
        j.x += (tx - j.x) * Math.min(1, dt * 4.2);
        j.y += (ty - j.y) * Math.min(1, dt * 4.2);
      }

      if (this.sub.invuln <= 0 && Math.hypot(j.x - this.sub.x, j.y - this.sub.y) < j.radius + 36) {
        this._damageSub(j.x, j.y);
        if (j.huntState === 'chasing') {
          j.huntState = 'patrol';
          j.huntTimer = 0;
          if (this.activeHunter === j) this.activeHunter = null;
        }
      }
    }

    if (this.boss && this.boss.coresLeft > 0) {
      if (this.boss.hurtFlash > 0) this.boss.hurtFlash = Math.max(0, this.boss.hurtFlash - dt);
      if (this.boss.stunTimer > 0) {
        this.boss.stunTimer = Math.max(0, this.boss.stunTimer - dt);
      } else {
        this.boss.phase += dt * this.boss.speed;
        const tx = this.boss.cx + Math.sin(this.boss.phase) * this.boss.ampX;
        const ty = this.boss.cy + Math.sin(this.boss.phase * 1.7) * this.boss.ampY;
        this.boss.x += (tx - this.boss.x) * Math.min(1, dt * 3.2);
        this.boss.y += (ty - this.boss.y) * Math.min(1, dt * 3.2);
        if (this.sub.invuln <= 0 && Math.hypot(this.boss.x - this.sub.x, this.boss.y - this.sub.y) < this.boss.radius + 42) {
          this._damageSub(this.boss.x, this.boss.y);
        }
      }
    }

    this._updateParticles(dt);
  }

  _damageSub(fromX, fromY) {
    this.hull = Math.max(0, this.hull - 1);
    this.sub.invuln = 1.65;
    this.sub.hurtFlash = 0.55;
    const dx = this.sub.x - fromX;
    const dy = this.sub.y - fromY;
    const d = Math.max(1, Math.hypot(dx, dy));
    this.sub.vx = (dx / d) * 340;
    this.sub.vy = (dy / d) * 340;
    this.audio?.playHullHit();
    this._spawnSparkles(this.sub.x, this.sub.y, '#ff7878', 18);
    this._emitHud();
    if (this.hull <= 0) {
      this._triggerDefeat('hull');
    }
  }

  _updateAmbient(dt) {
    for (const f of this.ambientFish) {
      f.x += f.vx * dt;
      f.y = f.baseY + Math.sin(this.time * f.freq + f.phase) * f.amp;
      if (f.vx > 0 && f.x > WORLD_W + 110) f.x = -110;
      if (f.vx < 0 && f.x < -110) f.x = WORLD_W + 110;
    }
    for (const b of this.bubbles) {
      b.y += b.vy * dt;
      b.x += Math.sin(this.time * 2.2 + b.wobble) * 14 * dt;
      if (b.y < -20) {
        b.y = WORLD_H + 10 + Math.random() * 40;
        b.x = Math.random() * WORLD_W;
      }
    }
    for (const m of this.ambientMotes) {
      m.x += (m.vx + Math.sin(this.time * 1.4 + m.phase) * 12) * dt;
      m.y += m.vy * dt;
      if (m.y < -20) { m.y = WORLD_H + 15; m.x = Math.random() * WORLD_W; }
      if (m.y > WORLD_H + 20) { m.y = -15; m.x = Math.random() * WORLD_W; }
      if (m.x < -20) m.x = WORLD_W + 15;
      if (m.x > WORLD_W + 20) m.x = -15;
    }
  }

  _updateVictoryCelebration(dt) {
    const cx = WORLD_W * 0.5;
    const cy = WORLD_H * 0.45;
    this.sub.x += (cx - this.sub.x) * Math.min(1, dt * 3.0);
    this.sub.y += (cy + Math.sin(this.victoryTime * 2.5) * 18 - this.sub.y) * Math.min(1, dt * 3.0);
    this.sub.facing = 1;
    this.sub.turnTimer = 0;
    this.sub.tilt = Math.sin(this.victoryTime * 2.5) * 0.08;
    this.sub.propAngle += dt * 16;

    this.turtles.forEach((t, i) => {
      const ang = this.victoryTime * 1.4 + (i * Math.PI * 2) / Math.max(1, this.turtles.length);
      t.x += (cx + Math.cos(ang) * 235 - t.x) * Math.min(1, dt * 3.5);
      t.y += (cy + Math.sin(ang) * 120 - t.y) * Math.min(1, dt * 3.5);
      t.phase += dt * 4.5;
    });

    if (Math.random() < dt * 14) {
      this._spawnSparkles(
        cx + (Math.random() - 0.5) * 340,
        cy + 140,
        Math.random() > 0.4 ? '#ffe066' : '#7ef8ff',
        1
      );
    }
  }

  _updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy -= 18 * dt;
      p.vx *= Math.exp(-1.8 * dt);
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }
}
