// Les Corsaires de l'Archipel — Gestionnaire de Sauvegarde Hors-Ligne, Progression, Saphirs,
// Pouvoirs d'Équipage, Défi du Jour & Contrats Quotidiens (Rétention J1/J7/J30)
// CONTE GAMES STUDIO — Zéro perte de progression, compatibilité web/Android/iOS

export const STORAGE_KEY = 'corsaires_archipel_save_v1';

// Règle permanente 5 Vies dès le niveau 5 + Économie serrée (Conte Games Studio)
export const MAX_LIVES = 5;
export const LIVES_START_MISSION = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000; // +1 vie toutes les 5 min (horloge réelle)
export const LIFE_BUY_ONE_COST = 100;
export const LIFE_PASS_2H_COST = 350;
export const LIFE_PASS_2H_MS = 2 * 60 * 60 * 1000;
export const LIFE_DAILY_FREE_30M_MS = 30 * 60 * 1000;
export const REPLAY_WIN_GOLD = 5;

export const UPGRADE_DEFS = [
  { key: 'cannons', max: 8, baseCost: 120, mult: 1.48, sapphireCostBase: 14, deltaLabel: '+24' },
  { key: 'hull', max: 8, baseCost: 110, mult: 1.45, sapphireCostBase: 12, deltaLabel: '+190 PV' },
  { key: 'sails', max: 8, baseCost: 100, mult: 1.42, sapphireCostBase: 12, deltaLabel: '+9%' },
  { key: 'rudder', max: 8, baseCost: 95, mult: 1.40, sapphireCostBase: 10, deltaLabel: '+10%' },
];

export const CREW_ROSTER = [
  { id: 'quartermaster', roleKey: 'crew_qm', powerKey: 'power_qm', cost: 220, sapphireCost: 18, bonusType: 'reload', bonusVal: 0.14, avatarColor: '#d49a35' },
  { id: 'carpenter', roleKey: 'crew_carp', powerKey: 'power_carp', cost: 280, sapphireCost: 22, bonusType: 'hull', bonusVal: 0.18, avatarColor: '#3aa87c' },
  { id: 'navigator', roleKey: 'crew_nav', powerKey: 'power_nav', cost: 340, sapphireCost: 26, bonusType: 'speed', bonusVal: 0.15, avatarColor: '#37a4e6' },
  { id: 'mastergunner', roleKey: 'crew_gun', powerKey: 'power_gun', cost: 480, sapphireCost: 34, bonusType: 'damage', bonusVal: 0.20, avatarColor: '#e04f3d' },
  { id: 'lookout', roleKey: 'crew_look', powerKey: 'power_look', cost: 420, sapphireCost: 30, bonusType: 'range', bonusVal: 0.16, avatarColor: '#a66de2' },
];

export const HULL_SKINS = [
  { id: 'royal_navy', cost: 0, sapphireCost: 0, hullColor: '#3d210f', stripeColor: '#12366b', trimColor: '#f0b838' },
  { id: 'crimson_corsair', cost: 240, sapphireCost: 18, hullColor: '#2d1510', stripeColor: '#8f1b19', trimColor: '#f2ba49' },
  { id: 'emerald_reef', cost: 360, sapphireCost: 26, hullColor: '#241a10', stripeColor: '#12645a', trimColor: '#ffd466' },
  { id: 'obsidian_gold', cost: 520, sapphireCost: 38, hullColor: '#181920', stripeColor: '#2c3040', trimColor: '#ffca44' },
];

export const SAIL_SKINS = [
  { id: 'cream_gold', cost: 0, sapphireCost: 0, sailColor: '#f2e3bc', emblemColor: '#d49a24' },
  { id: 'scarlet_sun', cost: 200, sapphireCost: 15, sailColor: '#a61c1b', emblemColor: '#f5dc99' },
  { id: 'azure_wind', cost: 320, sapphireCost: 24, sailColor: '#1e5a8c', emblemColor: '#ffdf78' },
  { id: 'storm_midnight', cost: 480, sapphireCost: 35, sailColor: '#262430', emblemColor: '#f8be44' },
];

export const FLAG_SKINS = [
  { id: 'compass_black', cost: 0, sapphireCost: 0, flagColor: '#15181e', symbolColor: '#f5c044' },
  { id: 'crimson_cross', cost: 180, sapphireCost: 14, flagColor: '#8d1616', symbolColor: '#f8eed8' },
  { id: 'emerald_crown', cost: 290, sapphireCost: 22, flagColor: '#114d47', symbolColor: '#ffd966' },
  { id: 'imperial_gold', cost: 420, sapphireCost: 32, flagColor: '#9f6a12', symbolColor: '#141c2c' },
];

// Économie serrée (règle d'Anthony du 06/12) : les pièces restent rares — +1 vie = 100 pièces, pass 2 h = 350 pièces.
// Les cadeaux du jour, défis et contrats donnent un petit coup de pouce, jamais de quoi acheter des vies en série.
export const DAILY_GIFTS = [
  { day: 1, gold: 20, sapphires: 2 },
  { day: 2, gold: 25, sapphires: 3 },
  { day: 3, gold: 30, sapphires: 4 },
  { day: 4, gold: 35, sapphires: 5 },
  { day: 5, gold: 40, sapphires: 6 },
  { day: 6, gold: 50, sapphires: 8 },
  { day: 7, gold: 80, sapphires: 12 },
];

export const DAILY_MODIFIERS = [
  { id: 'mod_wind', nameKey: 'dmod_wind', descKey: 'dmod_wind_desc', bonusGold: 25, bonusSapphires: 3 },
  { id: 'mod_powder', nameKey: 'dmod_powder', descKey: 'dmod_powder_desc', bonusGold: 30, bonusSapphires: 3 },
  { id: 'mod_treasure', nameKey: 'dmod_treasure', descKey: 'dmod_treasure_desc', bonusGold: 35, bonusSapphires: 4 },
  { id: 'mod_fireship', nameKey: 'dmod_fireship', descKey: 'dmod_fireship_desc', bonusGold: 35, bonusSapphires: 4 },
  { id: 'mod_barrage', nameKey: 'dmod_barrage', descKey: 'dmod_barrage_desc', bonusGold: 30, bonusSapphires: 3 },
];

export const DAILY_CONTRACT_DEFS = [
  { id: 'sink_ships', titleKey: 'contract_sink', target: 2, gold: 20, sapphires: 2 },
  { id: 'land_crits', titleKey: 'contract_crit', target: 3, gold: 25, sapphires: 3 },
  { id: 'collect_loot', titleKey: 'contract_loot', target: 2, gold: 25, sapphires: 3 },
];

// Coffre Royal : 15 saphirs -> 60 pièces (avant 220 : de quoi acheter 2 vies d'un coup)
export const SAPPHIRE_EXCHANGE = { sapphires: 15, gold: 60 };

export function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getTodayDailyModifier() {
  const key = getTodayKey();
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  return DAILY_MODIFIERS[hash % DAILY_MODIFIERS.length];
}

function createFreshContracts(dateKey) {
  return {
    date: dateKey,
    progress: { sink_ships: 0, land_crits: 0, collect_loot: 0 },
    claimed: { sink_ships: false, land_crits: false, collect_loot: false },
  };
}

function createDefaultSave() {
  const defaultLang = /^fr/i.test(navigator.language) ? 'fr-FR' : 'en-US';
  return {
    version: 3,
    language: defaultLang,
    ageGroup: null, // null | 'under13' | 'plus13'
    gdprConsent: null, // null | 'personalized' | 'non_personalized'
    gold: 60,
    sapphires: 25,
    energy: 120,
    maxEnergy: 120,
    lives: MAX_LIVES,
    nextLifeAt: null,
    unlimitedLivesUntil: 0,
    lastFree30mDate: '',
    highestUnlockedMission: 1,
    selectedMission: 1,
    missionStars: {}, // { "1": 3, ... }
    upgrades: { cannons: 1, hull: 1, sails: 1, rudder: 1 },
    crewHired: [], // ['quartermaster', ...]
    unlockedHulls: ['royal_navy'],
    unlockedSails: ['cream_gold'],
    unlockedFlags: ['compass_black'],
    activeHull: 'royal_navy',
    activeSail: 'cream_gold',
    activeFlag: 'compass_black',
    musicVolume: 0.52,
    oceanVolume: 0.45,
    sfxVolume: 0.78,
    musicMuted: false,
    oceanMuted: false,
    sfxMuted: false,
    hasCompletedFirstMission: false,
    missionsSinceAd: 0,
    giftStreak: 0,
    lastGiftDate: '',
    lastDailyDate: '',
    dailyStreak: 0,
    dailyContracts: createFreshContracts(getTodayKey()),
  };
}

class SaveManager {
  constructor() {
    this.data = this.load();
    this.ensureDailyContractsFresh();
    this.syncLives();
  }

  load() {
    const def = createDefaultSave();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        ...def,
        ...parsed,
        upgrades: { ...def.upgrades, ...(parsed.upgrades || {}) },
        missionStars: { ...(parsed.missionStars || {}) },
        crewHired: Array.isArray(parsed.crewHired) ? parsed.crewHired : [],
        unlockedHulls: Array.isArray(parsed.unlockedHulls) && parsed.unlockedHulls.length ? parsed.unlockedHulls : def.unlockedHulls,
        unlockedSails: Array.isArray(parsed.unlockedSails) && parsed.unlockedSails.length ? parsed.unlockedSails : def.unlockedSails,
        unlockedFlags: Array.isArray(parsed.unlockedFlags) && parsed.unlockedFlags.length ? parsed.unlockedFlags : def.unlockedFlags,
        dailyContracts: parsed.dailyContracts && parsed.dailyContracts.date ? parsed.dailyContracts : def.dailyContracts,
      };
    } catch {
      return def;
    }
  }

  ensureDailyContractsFresh() {
    const today = getTodayKey();
    if (!this.data.dailyContracts || this.data.dailyContracts.date !== today) {
      this.data.dailyContracts = createFreshContracts(today);
      this.save();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore quota errors cleanly
    }
  }

  getShipLevel() {
    const u = this.data.upgrades;
    const sum = (u.cannons || 1) + (u.hull || 1) + (u.sails || 1) + (u.rudder || 1);
    return Math.max(1, Math.round(sum / 4) + Math.floor((sum - 4) / 3));
  }

  getShipStats() {
    const u = this.data.upgrades;
    const hired = new Set(this.data.crewHired || []);
    const crewMap = Object.fromEntries(CREW_ROSTER.map((c) => [c.id, c]));

    const dmgBonus = hired.has('mastergunner') ? crewMap.mastergunner.bonusVal : 0;
    const reloadBonus = hired.has('quartermaster') ? crewMap.quartermaster.bonusVal : 0;
    const hullBonus = hired.has('carpenter') ? crewMap.carpenter.bonusVal : 0;
    const speedBonus = hired.has('navigator') ? crewMap.navigator.bonusVal : 0;
    const rangeBonus = hired.has('lookout') ? crewMap.lookout.bonusVal : 0;

    const cannonsLvl = u.cannons || 1;
    const hullLvl = u.hull || 1;
    const sailsLvl = u.sails || 1;
    const rudderLvl = u.rudder || 1;

    return {
      maxHp: Math.round((1100 + (hullLvl - 1) * 190) * (1 + hullBonus)),
      cannonDamage: Math.round((95 + (cannonsLvl - 1) * 24) * (1 + dmgBonus)),
      reloadSeconds: Math.max(1.25, (2.65 - (cannonsLvl - 1) * 0.14) * (1 - reloadBonus)),
      baseSpeed: (13.5 + (sailsLvl - 1) * 1.15) * (1 + speedBonus),
      boostSpeedMult: 1.62 + (sailsLvl - 1) * 0.03,
      turnRate: 0.85 + (rudderLvl - 1) * 0.085,
      cannonRange: (92 + (cannonsLvl - 1) * 4) * (1 + rangeBonus),
      hullLevel: hullLvl,
      // Pouvoirs uniques d'équipage actifs en bataille
      crewPowers: {
        fastSalvo: hired.has('quartermaster'),
        autoRepair: hired.has('carpenter'),
        windMaster: hired.has('navigator'),
        eagleEye: hired.has('mastergunner'),
        lootMagnet: hired.has('lookout'),
      },
      // Pourcentages d'affichage 0-100 sur la fiche port
      firepowerBar: Math.min(100, Math.round(28 + cannonsLvl * 9 + (hired.has('mastergunner') ? 10 : 0) + (hired.has('quartermaster') ? 7 : 0))),
      armorBar: Math.min(100, Math.round(26 + hullLvl * 9 + (hired.has('carpenter') ? 12 : 0))),
      speedBar: Math.min(100, Math.round(25 + ((sailsLvl + rudderLvl) * 4.5) + (hired.has('navigator') ? 11 : 0))),
    };
  }

  getUpgradeCost(key) {
    const def = UPGRADE_DEFS.find((d) => d.key === key);
    if (!def) return 9999;
    const lvl = this.data.upgrades[key] || 1;
    if (lvl >= def.max) return null;
    return Math.round(def.baseCost * Math.pow(def.mult, lvl - 1));
  }

  getUpgradeSapphireCost(key) {
    const def = UPGRADE_DEFS.find((d) => d.key === key);
    if (!def) return 999;
    const lvl = this.data.upgrades[key] || 1;
    if (lvl >= def.max) return null;
    return Math.round(def.sapphireCostBase + (lvl - 1) * 6);
  }

  canAffordAnyUpgrade() {
    for (const def of UPGRADE_DEFS) {
      const cGold = this.getUpgradeCost(def.key);
      const cSap = this.getUpgradeSapphireCost(def.key);
      if ((cGold !== null && this.data.gold >= cGold) || (cSap !== null && this.data.sapphires >= cSap)) {
        return true;
      }
    }
    return false;
  }

  buyUpgrade(key, useSapphires = false) {
    if (useSapphires) {
      const sCost = this.getUpgradeSapphireCost(key);
      if (sCost === null || this.data.sapphires < sCost) return false;
      this.data.sapphires -= sCost;
      this.data.upgrades[key] = (this.data.upgrades[key] || 1) + 1;
      this.save();
      return true;
    }
    const cost = this.getUpgradeCost(key);
    if (cost === null || this.data.gold < cost) return false;
    this.data.gold -= cost;
    this.data.upgrades[key] = (this.data.upgrades[key] || 1) + 1;
    this.save();
    return true;
  }

  exchangeSapphiresForGold(sapphires = SAPPHIRE_EXCHANGE.sapphires, gold = SAPPHIRE_EXCHANGE.gold) {
    if (this.data.sapphires < sapphires) return false;
    this.data.sapphires -= sapphires;
    this.data.gold += gold;
    this.save();
    return true;
  }

  hireCrew(id, useSapphires = false) {
    const item = CREW_ROSTER.find((c) => c.id === id);
    if (!item || this.data.crewHired.includes(id)) return false;
    if (useSapphires) {
      if (this.data.sapphires < item.sapphireCost) return false;
      this.data.sapphires -= item.sapphireCost;
    } else {
      if (this.data.gold < item.cost) return false;
      this.data.gold -= item.cost;
    }
    this.data.crewHired.push(id);
    this.save();
    return true;
  }

  canClaimDailyGift() {
    return this.data.lastGiftDate !== getTodayKey();
  }

  claimDailyGift() {
    if (!this.canClaimDailyGift()) return null;
    const idx = this.data.giftStreak % DAILY_GIFTS.length;
    const reward = DAILY_GIFTS[idx];
    this.data.gold += reward.gold;
    this.data.sapphires += reward.sapphires;
    this.data.giftStreak += 1;
    this.data.lastGiftDate = getTodayKey();
    this.save();
    return { ...reward, dayIndex: idx + 1 };
  }

  hasCompletedDailyToday() {
    return this.data.lastDailyDate === getTodayKey();
  }

  completeDailyChallenge() {
    const today = getTodayKey();
    const mod = getTodayDailyModifier();
    if (this.data.lastDailyDate === today) {
      return { alreadyDone: true, streak: this.data.dailyStreak || 1, bonusGold: 0, bonusSapphires: 0, mod };
    }
    // Vérifier si hier a été complété pour incrémenter la série
    const yest = new Date();
    yest.setDate(yest.getDate() - 1);
    const yKey = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, '0')}-${String(yest.getDate()).padStart(2, '0')}`;
    this.data.dailyStreak = this.data.lastDailyDate === yKey ? (this.data.dailyStreak || 0) + 1 : 1;
    this.data.lastDailyDate = today;
    const streakMult = 1 + Math.min(0.6, (this.data.dailyStreak - 1) * 0.1);
    const bonusGold = Math.round(mod.bonusGold * streakMult);
    const bonusSapphires = Math.round(mod.bonusSapphires * streakMult);
    this.data.gold += bonusGold;
    this.data.sapphires += bonusSapphires;
    this.save();
    return { alreadyDone: false, streak: this.data.dailyStreak, bonusGold, bonusSapphires, mod };
  }

  recordContractProgress(contractId, delta = 1) {
    this.ensureDailyContractsFresh();
    const cur = this.data.dailyContracts.progress[contractId] || 0;
    const def = DAILY_CONTRACT_DEFS.find((c) => c.id === contractId);
    if (!def) return;
    this.data.dailyContracts.progress[contractId] = Math.min(def.target, cur + delta);
    this.save();
  }

  claimContract(contractId) {
    this.ensureDailyContractsFresh();
    const def = DAILY_CONTRACT_DEFS.find((c) => c.id === contractId);
    if (!def) return false;
    const prog = this.data.dailyContracts.progress[contractId] || 0;
    const claimed = Boolean(this.data.dailyContracts.claimed[contractId]);
    if (claimed || prog < def.target) return false;
    this.data.dailyContracts.claimed[contractId] = true;
    this.data.gold += def.gold;
    this.data.sapphires += def.sapphires;
    this.save();
    return true;
  }

  hasClaimableContract() {
    this.ensureDailyContractsFresh();
    return DAILY_CONTRACT_DEFS.some((c) => {
      const prog = this.data.dailyContracts.progress[c.id] || 0;
      return prog >= c.target && !this.data.dailyContracts.claimed[c.id];
    });
  }

  getTotalStars() {
    return Object.values(this.data.missionStars).reduce((a, b) => a + (Number(b) || 0), 0);
  }

  // ==================== SYSTÈME 5 VIES (NIV. 5+) + HORLOGE RÉELLE +5 MIN ====================
  syncLives(now = Date.now()) {
    let changed = false;
    if (typeof this.data.lives !== 'number' || Number.isNaN(this.data.lives)) {
      this.data.lives = MAX_LIVES;
      changed = true;
    }
    this.data.lives = Math.max(0, Math.min(MAX_LIVES, Math.floor(this.data.lives)));

    if (this.data.lives >= MAX_LIVES) {
      if (this.data.nextLifeAt !== null) {
        this.data.nextLifeAt = null;
        changed = true;
      }
    } else {
      if (!this.data.nextLifeAt || typeof this.data.nextLifeAt !== 'number') {
        this.data.nextLifeAt = now + LIFE_REGEN_MS;
        changed = true;
      } else if (now >= this.data.nextLifeAt) {
        const gained = Math.floor((now - this.data.nextLifeAt) / LIFE_REGEN_MS) + 1;
        this.data.lives = Math.min(MAX_LIVES, this.data.lives + gained);
        if (this.data.lives >= MAX_LIVES) {
          this.data.nextLifeAt = null;
        } else {
          this.data.nextLifeAt += gained * LIFE_REGEN_MS;
        }
        changed = true;
      }
    }

    if (changed) this.save();

    const unlimitedUntil = Number(this.data.unlimitedLivesUntil) || 0;
    const unlimitedInMs = Math.max(0, unlimitedUntil - now);
    const unlimited = unlimitedInMs > 0;
    const nextLifeInMs =
      this.data.lives < MAX_LIVES && this.data.nextLifeAt
        ? Math.max(0, this.data.nextLifeAt - now)
        : 0;

    return {
      lives: this.data.lives,
      maxLives: MAX_LIVES,
      nextLifeAt: this.data.nextLifeAt,
      nextLifeInMs,
      unlimited,
      unlimitedUntil,
      unlimitedInMs,
      canClaimFree30m: this.canClaimDailyFree30m(),
    };
  }

  canPlayMission(missionId, now = Date.now()) {
    const st = this.syncLives(now);
    if (Number(missionId) < LIVES_START_MISSION) return true;
    return st.unlimited || st.lives > 0;
  }

  loseLifeOnDefeat(missionId, now = Date.now()) {
    const st = this.syncLives(now);
    if (Number(missionId) < LIVES_START_MISSION) {
      return { lost: false, freeLevel: true, ...st };
    }
    if (st.unlimited) {
      return { lost: false, freeLevel: false, ...st };
    }
    const before = this.data.lives;
    this.data.lives = Math.max(0, before - 1);
    if (this.data.lives < MAX_LIVES && !this.data.nextLifeAt) {
      this.data.nextLifeAt = now + LIFE_REGEN_MS;
    }
    this.save();
    return { lost: before > this.data.lives, freeLevel: false, ...this.syncLives(now) };
  }

  // Mise d'une vie au départ d'une mission niv. 5+ (rendue en cas de victoire) : abandonner, recommencer
  // ou fermer l'appli en pleine partie coûte la vie, exactement comme une défaite (plus de vies gratuites).
  stakeLifeOnStart(missionId, now = Date.now()) {
    const st = this.syncLives(now);
    if (Number(missionId) < LIVES_START_MISSION || st.unlimited || st.lives <= 0) return false;
    this.data.lives = Math.max(0, this.data.lives - 1);
    if (!this.data.nextLifeAt) this.data.nextLifeAt = now + LIFE_REGEN_MS;
    this.save();
    return true;
  }

  refundStakedLife(now = Date.now()) {
    this.syncLives(now);
    this.data.lives = Math.min(MAX_LIVES, this.data.lives + 1);
    if (this.data.lives >= MAX_LIVES) this.data.nextLifeAt = null;
    this.save();
    return this.syncLives(now);
  }

  buyOneLife(now = Date.now()) {
    const st = this.syncLives(now);
    if (st.lives >= MAX_LIVES || this.data.gold < LIFE_BUY_ONE_COST) return false;
    this.data.gold -= LIFE_BUY_ONE_COST;
    this.data.lives = Math.min(MAX_LIVES, this.data.lives + 1);
    if (this.data.lives >= MAX_LIVES) this.data.nextLifeAt = null;
    this.save();
    return true;
  }

  buyUnlimitedPass2h(now = Date.now()) {
    this.syncLives(now);
    if (this.data.gold < LIFE_PASS_2H_COST) return false;
    this.data.gold -= LIFE_PASS_2H_COST;
    const base = Math.max(now, Number(this.data.unlimitedLivesUntil) || 0);
    this.data.unlimitedLivesUntil = base + LIFE_PASS_2H_MS;
    this.save();
    return true;
  }

  grantRewardedAdLife(now = Date.now()) {
    this.syncLives(now);
    if (this.data.lives < MAX_LIVES) {
      this.data.lives = Math.min(MAX_LIVES, this.data.lives + 1);
      if (this.data.lives >= MAX_LIVES) this.data.nextLifeAt = null;
      this.save();
    }
    return this.syncLives(now);
  }

  canClaimDailyFree30m() {
    return this.data.lastFree30mDate !== getTodayKey();
  }

  claimDailyFree30m(now = Date.now()) {
    if (!this.canClaimDailyFree30m()) return false;
    this.syncLives(now);
    const base = Math.max(now, Number(this.data.unlimitedLivesUntil) || 0);
    this.data.unlimitedLivesUntil = base + LIFE_DAILY_FREE_30M_MS;
    this.data.lastFree30mDate = getTodayKey();
    this.save();
    return true;
  }
}

export const saveManager = new SaveManager();
