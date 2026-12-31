// Le Bracelet de Jade — Gestionnaire multilingue (31 langues complètes Conte Games Studio, RTL Arabe/Hébreu)
import { getState, updateState } from '../core/saveStore.js';
import { LOCALES_CORE } from './locales_core.js';
import { LOCALES_EU } from './locales_eu.js';
import { LOCALES_WORLD } from './locales_world.js';
import { LOCALES_FINITION } from './locales_finition.js';

export const SUPPORTED_LANGS = [
  { code: 'fr-FR', label: 'Français' },
  { code: 'en-US', label: 'English' },
  { code: 'es-ES', label: 'Español (ES)' },
  { code: 'es-419', label: 'Español (LATAM)' },
  { code: 'de-DE', label: 'Deutsch' },
  { code: 'it-IT', label: 'Italiano' },
  { code: 'pt-BR', label: 'Português (BR)' },
  { code: 'nl-NL', label: 'Nederlands' },
  { code: 'pl-PL', label: 'Polski' },
  { code: 'tr-TR', label: 'Türkçe' },
  { code: 'ru-RU', label: 'Русский' },
  { code: 'uk', label: 'Українська' },
  { code: 'el-GR', label: 'Ελληνικά' },
  { code: 'sv-SE', label: 'Svenska' },
  { code: 'da-DK', label: 'Dansk' },
  { code: 'no-NO', label: 'Norsk' },
  { code: 'fi-FI', label: 'Suomi' },
  { code: 'cs-CZ', label: 'Čeština' },
  { code: 'hu-HU', label: 'Magyar' },
  { code: 'ro', label: 'Română' },
  { code: 'sk', label: 'Slovenčina' },
  { code: 'ja-JP', label: '日本語' },
  { code: 'ko-KR', label: '한국어' },
  { code: 'zh-CN', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'hi-IN', label: 'हिन्दी' },
  { code: 'th', label: 'ไทย' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'ar', label: 'العربية', rtl: true },
  { code: 'iw-IL', label: 'עברית', rtl: true },
];

export const ALL_TRANSLATIONS = {
  ...LOCALES_CORE,
  ...LOCALES_EU,
  ...LOCALES_WORLD,
};
// Textes de la passe finale (ajoutés langue par langue, sans écraser les anciens fichiers)
for (const [code, extra] of Object.entries(LOCALES_FINITION)) {
  ALL_TRANSLATIONS[code] = { ...(ALL_TRANSLATIONS[code] || {}), ...extra };
}

let currentLang = detectInitialLang();

function detectInitialLang() {
  const saved = getState().lang;
  if (saved && ALL_TRANSLATIONS[saved]) return saved;
  const forced = typeof document !== 'undefined' ? document.documentElement?.dataset?.forceLang : null;
  if (forced && ALL_TRANSLATIONS[forced]) return forced;
  const nav = (typeof navigator !== 'undefined' && (navigator.language || navigator.userLanguage)) || 'fr-FR';
  const lower = nav.toLowerCase();
  const exact = SUPPORTED_LANGS.find((l) => l.code.toLowerCase() === lower);
  if (exact) return exact.code;
  const prefix = lower.split('-')[0];
  if (prefix === 'he') return 'iw-IL';
  if (prefix === 'nb' || prefix === 'nn') return 'no-NO';
  if (prefix === 'zh') return lower.includes('tw') || lower.includes('hk') ? 'zh-TW' : 'zh-CN';
  const byPrefix = SUPPORTED_LANGS.find((l) => l.code.toLowerCase().startsWith(prefix));
  return byPrefix ? byPrefix.code : 'fr-FR';
}

export function getLang() {
  return currentLang;
}

export function isRtlLang(code = currentLang) {
  return code === 'ar' || code === 'iw-IL';
}

export function setLang(code) {
  if (!ALL_TRANSLATIONS[code]) return;
  currentLang = code;
  updateState({ lang: code });
  applyDocumentDirection();
}

export function applyDocumentDirection() {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = currentLang === 'iw-IL' ? 'he' : currentLang;
  document.documentElement.dir = isRtlLang(currentLang) ? 'rtl' : 'ltr';
}

export function t(key, vars = null) {
  const dict = ALL_TRANSLATIONS[currentLang] || ALL_TRANSLATIONS['fr-FR'];
  let text = dict?.[key] ?? ALL_TRANSLATIONS['en-US']?.[key] ?? ALL_TRANSLATIONS['fr-FR']?.[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}
