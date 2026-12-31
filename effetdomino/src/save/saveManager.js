/**
 * Sauvegarde locale persistante — L'EFFET DOMINO (CONTE GAMES STUDIO)
 * 5 thèmes de dominos 100 % OPAQUES — Classique = Vrais dominos blanc ivoire à points noirs !
 */

const STORAGE_KEY = 'conte_leffet_domino_save_v1';

export const DOMINO_SKINS = [
  {
    id: 'classic',
    nameKey: 'skin_classic',
    price: 0,
    colors: [
      { front: '#fcf9f0', side: '#dfd6c4', top: '#ffffff', shade: '#cdc2ac', pip: '#18181b', pipHighlight: '#ffffff', divider: '#3a342c' }
    ]
  },
  {
    id: 'ebony',
    nameKey: 'skin_ebony',
    price: 180,
    colors: [
      { front: '#242329', side: '#111014', top: '#403e47', shade: '#09090c', pip: '#f5cc62', pipHighlight: '#fff6d1', divider: '#d4a348' }
    ]
  },
  {
    id: 'porcelain',
    nameKey: 'skin_porcelain',
    price: 320,
    colors: [
      { front: '#f6f9fc', side: '#c6d6e6', top: '#ffffff', shade: '#9db4cc', pip: '#114b7a', pipHighlight: '#ffffff', divider: '#1c5f94' }
    ]
  },
  {
    id: 'walnut',
    nameKey: 'skin_walnut',
    price: 480,
    colors: [
      { front: '#754422', side: '#47250f', top: '#a6683c', shade: '#331908', pip: '#f7d472', pipHighlight: '#fff6d6', divider: '#e5b34f' }
    ]
  },
  {
    id: 'ruby',
    nameKey: 'skin_ruby',
    price: 680,
    colors: [
      { front: '#9c1f22', side: '#590d10', top: '#cf4240', shade: '#40080a', pip: '#fff2cf', pipHighlight: '#ffffff', divider: '#f0c45d' }
    ]
  }
];

const LEGACY_SKIN_MAP = {
  royal: 'walnut',
  amber: 'ruby',
  brass: 'ebony'
};

function createDefaultSave() {
  return {
    version: 2,
    unlockedLevel: 1,
    currentLevel: 1,
    crowns: {},
    coins: 0,
    unlockedSkins: ['classic'],
    equippedSkin: 'classic',
    seenTutorials: {},
    settings: {
      musicVol: 0.72,
      sfxVol: 0.85,
      lang: null,
      showGuides: true,
      comfortMode: false
    },
    noAds: false,
    rgpdAccepted: false,
    winsSinceLastAd: 0
  };
}

export class SaveManager {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultSave();
      const parsed = JSON.parse(raw);
      const def = createDefaultSave();
      const mappedUnlocked = (Array.isArray(parsed.unlockedSkins) ? parsed.unlockedSkins : ['classic'])
        .map((id) => LEGACY_SKIN_MAP[id] || id)
        .filter((id) => DOMINO_SKINS.some((s) => s.id === id));
      const eq = LEGACY_SKIN_MAP[parsed.equippedSkin] || parsed.equippedSkin;
      return {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) },
        crowns: { ...(parsed.crowns || {}) },
        seenTutorials: { ...(parsed.seenTutorials || {}) },
        unlockedSkins: Array.from(new Set(['classic', ...mappedUnlocked])),
        equippedSkin: DOMINO_SKINS.some((s) => s.id === eq) ? eq : 'classic'
      };
    } catch {
      return createDefaultSave();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {}
  }

  getBestCrowns(levelId) {
    return this.data.crowns[String(levelId)] || 0;
  }

  getTotalCrowns() {
    return Object.values(this.data.crowns).reduce((a, b) => a + (Number(b) || 0), 0);
  }

  getWorkshopCompletedCount(workshopId) {
    const start = (workshopId - 1) * 20 + 1;
    const end = workshopId * 20;
    let count = 0;
    for (let i = start; i <= end; i++) {
      if ((this.data.crowns[String(i)] || 0) > 0) count++;
    }
    return count;
  }

  recordVictory(levelId, crowns, rewardCoins) {
    const key = String(levelId);
    const prev = this.data.crowns[key] || 0;
    const isFirstClear = prev === 0;
    if (crowns > prev) this.data.crowns[key] = crowns;
    // Économie serrée (règle d'Anthony du 06/12) : 1re victoire = 20 / 25 / 30 pièces (1 / 2 / 3 couronnes) ;
    // rejouer un niveau déjà fini ne rapporte que 5 pièces par nouvelle couronne gagnée (pas de « ferme » à pièces).
    const c = Math.max(1, Math.min(3, Number(crowns) || 1));
    const earned = isFirstClear ? 15 + c * 5 : Math.max(0, c - prev) * 5;
    void rewardCoins;
    this.data.coins += earned;
    if (levelId >= this.data.unlockedLevel && levelId < 100) {
      this.data.unlockedLevel = levelId + 1;
    }
    this.data.currentLevel = Math.min(100, levelId + 1);
    this.data.winsSinceLastAd = (this.data.winsSinceLastAd || 0) + 1;
    this.save();
    return { earned, isFirstClear, totalCrowns: this.getTotalCrowns() };
  }

  getEquippedSkin() {
    return DOMINO_SKINS.find((s) => s.id === this.data.equippedSkin) || DOMINO_SKINS[0];
  }

  buyOrEquipSkin(skinId) {
    const mapped = LEGACY_SKIN_MAP[skinId] || skinId;
    const skin = DOMINO_SKINS.find((s) => s.id === mapped);
    if (!skin) return { ok: false };
    if (this.data.unlockedSkins.includes(skin.id)) {
      this.data.equippedSkin = skin.id;
      this.save();
      return { ok: true, bought: false };
    }
    if (this.data.coins < skin.price) {
      return { ok: false, reason: 'coins' };
    }
    this.data.coins -= skin.price;
    this.data.unlockedSkins.push(skin.id);
    this.data.equippedSkin = skin.id;
    this.save();
    return { ok: true, bought: true };
  }

  markTutorialSeen(key) {
    if (!key) return;
    this.data.seenTutorials[key] = true;
    this.save();
  }
}
