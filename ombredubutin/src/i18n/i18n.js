// Système multilingue 31 langues — L'Ombre du Butin (CONTE GAMES STUDIO)

import { SUPPORTED_LANGUAGES, TRANSLATIONS } from './translations31.js';

export { SUPPORTED_LANGUAGES };

export const RTL_LANGS = new Set(['ar', 'iw-IL']);

// Langue du telephone, sinon anglais (jamais le francais par defaut).
export function detecterLangue(liste) {
  const cles = Object.keys(TRANSLATIONS);
  for (const tag of liste || []) {
    const t = String(tag || '').toLowerCase();
    if (!t) continue;
    const exact = cles.find((k) => k.toLowerCase() === t);
    if (exact) return exact;
    let base = t.split('-')[0];
    if (base === 'zh') return /tw|hk|mo|hant/.test(t) ? 'zh-TW' : 'zh-CN';
    if (base === 'es' && t !== 'es') return 'es-419';
    if (base === 'he') base = 'iw';
    if (base === 'nb' || base === 'nn') base = 'no';
    if (base === 'in') base = 'id';
    const k = cles.find((c) => c.toLowerCase().split('-')[0] === base);
    if (k) return k;
  }
  return 'en-US';
}

export class I18nManager {
  constructor(saveManager) {
    this.save = saveManager;
    const saved = saveManager?.data?.lang;
    const isGamePix = typeof window !== 'undefined' && Boolean(window.__OMBRE_GAMEPIX__ || window.GamePix);
    if (saved && TRANSLATIONS[saved]) {
      this.lang = saved;
    } else if (isGamePix) {
      this.lang = 'en-US';
    } else {
      this.lang = detecterLangue(typeof navigator !== 'undefined' ? (navigator.languages?.length ? navigator.languages : [navigator.language]) : []);
    }
  }

  getLang() {
    return this.lang;
  }

  isRtl(langCode = this.lang) {
    return RTL_LANGS.has(langCode);
  }

  setLang(code) {
    if (!TRANSLATIONS[code]) return false;
    this.lang = code;
    if (this.save) {
      this.save.data.lang = code;
      this.save.save();
    }
    this.applyDocumentDirection();
    return true;
  }

  applyDocumentDirection() {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = this.lang;
    document.documentElement.dir = this.isRtl() ? 'rtl' : 'ltr';
  }

  t(key, params = null) {
    const dict = TRANSLATIONS[this.lang] || TRANSLATIONS['fr-FR'];
    let text = dict[key];
    if (text === undefined) {
      text = TRANSLATIONS['en-US']?.[key] ?? TRANSLATIONS['fr-FR']?.[key] ?? key;
    }
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replaceAll(`{${k}}`, String(v));
      }
    }
    return text;
  }
}
