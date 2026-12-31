// Le Sous-Marin de Corail — Sauvegarde locale persistante (CONTE GAMES STUDIO)

import { SAVE_KEY } from './constants.js';

function defaultData() {
  return {
    version: 1,
    highestUnlocked: 1,
    currentLevel: 1,
    starsByLevel: {},
    turtlesSaved: 0,
    chestsFound: 0,
    pearlsCollected: 0,
    tutorialDone: false,
    lang: null,
    ageGroup: null,
    adConsent: null,
    sfxEnabled: true,
    musicEnabled: true,
    sfxVolume: 0.75,
    musicVolume: 0.55,
    currentTrackIdx: 0,
    completedSinceAd: 0
  };
}

export class SaveManager {
  constructor() {
    this.data = this._load();
  }

  _load() {
    const base = defaultData();
    try {
      if (typeof localStorage === 'undefined') return base;
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return {
        ...base,
        ...parsed,
        starsByLevel: { ...(parsed.starsByLevel || {}) }
      };
    } catch {
      return base;
    }
  }

  save() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
      }
    } catch {
      // Stockage indisponible (mode privé strict)
    }
  }

  recordVictory(levelId, stars, stats = {}) {
    const prev = this.data.starsByLevel[levelId] || 0;
    if (stars > prev) {
      this.data.starsByLevel[levelId] = stars;
    }
    if (levelId + 1 > this.data.highestUnlocked && levelId < 100) {
      this.data.highestUnlocked = levelId + 1;
    }
    this.data.currentLevel = Math.min(100, levelId + 1);
    this.data.turtlesSaved = (this.data.turtlesSaved || 0) + (stats.turtles || 0);
    this.data.chestsFound = (this.data.chestsFound || 0) + (stats.chests || 0);
    this.data.pearlsCollected = (this.data.pearlsCollected || 0) + (stats.pearls || 0);
    this.data.completedSinceAd = (this.data.completedSinceAd || 0) + 1;
    this.save();
  }

  getTotalStars() {
    return Object.values(this.data.starsByLevel || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);
  }

  getCompletedInOcean(oceanId) {
    const start = (oceanId - 1) * 10 + 1;
    let count = 0;
    for (let id = start; id < start + 10; id++) {
      if ((this.data.starsByLevel[id] || 0) > 0) count++;
    }
    return count;
  }
}
