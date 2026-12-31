// L’Archéologue des Brumes — Gestionnaire multilingue 31 langues + RTL (ar & iw-IL)
// CONTE GAMES STUDIO

import { SUPPORTED_LANGUAGES, TRANSLATIONS } from './translations31.js';

export { SUPPORTED_LANGUAGES };
export const RTL_LANGS = new Set(['ar', 'iw-IL']);

// Langue du téléphone tant que le joueur n'a pas choisi la sienne, anglais si elle n'est pas traduite.
function detectPhoneLang(codes) {
  const nav = typeof navigator !== 'undefined' ? navigator : null;
  const wanted = nav ? (nav.languages?.length ? nav.languages : [nav.language]) : [];
  const alias = { he: 'iw', nb: 'no', nn: 'no', in: 'id' };
  const baseOf = (c) => { const b = String(c).split('-')[0].toLowerCase(); return alias[b] || b; };
  const pick = (...list) => list.find((c) => codes.includes(c));
  for (const raw of wanted) {
    if (!raw) continue;
    const parts = String(raw).replace(/_/g, '-').split('-');
    const base = baseOf(parts[0]);
    const rest = parts.slice(1).map((p) => p.toUpperCase());
    let found;
    if (base === 'zh') found = rest.some((p) => ['TW', 'HK', 'MO', 'HANT'].includes(p)) ? pick('zh-TW', 'zh-Hant', 'zh-CN', 'zh') : pick('zh-CN', 'zh-Hans', 'zh');
    else if (base === 'es' && rest.length && !rest.includes('ES')) found = pick('es-419');
    found = found || codes.find((c) => baseOf(c) === base);
    if (found) return found;
  }
  return pick('en-US', 'en') || codes[0];
}

export class I18nManager {
  constructor(saveManager) {
    this.save = saveManager;
    const isGamePix = typeof window !== 'undefined' && Boolean(window.__ARCHEOLOGUE_GAMEPIX__ || window.GamePix);
    const saved = saveManager?.data?.lang;
    const chosen = Boolean(saveManager?.data?.langPicked) || saved !== 'fr-FR';
    this.lang = chosen && TRANSLATIONS[saved] ? saved : (isGamePix ? 'en-US' : detectPhoneLang(Object.keys(TRANSLATIONS)));
  }

  getLang() {
    return this.lang;
  }

  isRtl(code = this.lang) {
    return RTL_LANGS.has(code);
  }

  setLang(code) {
    if (!TRANSLATIONS[code]) return false;
    this.lang = code;
    if (this.save) {
      this.save.data.lang = code;
      this.save.data.langPicked = true;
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
