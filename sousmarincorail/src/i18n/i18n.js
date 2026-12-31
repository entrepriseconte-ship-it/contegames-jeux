// Le Sous-Marin de Corail — Gestionnaire i18n 31 langues + RTL (CONTE GAMES STUDIO)

import { LANGUAGES_31, TRANSLATIONS } from './translations.js';

export class I18nManager {
  constructor(saveManager) {
    this.save = saveManager;
    this.lang = this._detectInitialLang();
    this._applyDocumentDir();
  }

  _detectInitialLang() {
    if (typeof window !== 'undefined' && (window.__CORAIL_GAMEPIX__ || window.GamePix)) {
      return 'en-US';
    }
    const saved = this.save?.data?.lang;
    if (saved && TRANSLATIONS[saved]) return saved;
    if (typeof navigator !== 'undefined' && navigator.language) {
      const nav = navigator.language.toLowerCase();
      const exact = LANGUAGES_31.find((l) => l.code.toLowerCase() === nav);
      if (exact) return exact.code;
      const base = nav.split('-')[0];
      if (base === 'he') return 'iw-IL';
      if (base === 'zh') return nav.includes('tw') || nav.includes('hk') ? 'zh-TW' : 'zh-CN';
      const partial = LANGUAGES_31.find((l) => l.code.toLowerCase().startsWith(base));
      if (partial) return partial.code;
    }
    return 'fr-FR';
  }

  _applyDocumentDir() {
    if (typeof document === 'undefined') return;
    const meta = LANGUAGES_31.find((l) => l.code === this.lang) || LANGUAGES_31[0];
    document.documentElement.lang = this.lang;
    document.documentElement.dir = meta.dir;
  }

  setLang(code) {
    if (!TRANSLATIONS[code]) return;
    this.lang = code;
    if (this.save) {
      this.save.data.lang = code;
      this.save.save();
    }
    this._applyDocumentDir();
  }

  getLanguages() {
    return LANGUAGES_31;
  }

  t(key, vars = null) {
    const dict = TRANSLATIONS[this.lang] || TRANSLATIONS['fr-FR'];
    let text = dict[key] ?? TRANSLATIONS['en-US'][key] ?? TRANSLATIONS['fr-FR'][key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        text = text.replaceAll(`{${k}}`, String(v));
      }
    }
    return text;
  }
}
