// AéroPistils : Brigade des Nuages — Gestionnaire Multilingue 31 Langues (RTL Arabe & Hébreu inclus)
import { LOCALES_CORE } from './locales_core.js';
import { LOCALES_EU } from './locales_eu.js';
import { LOCALES_WORLD } from './locales_world.js';
import { MUSIC_TRACK_LOCALES } from './locales_music.js';

export const SUPPORTED_LOCALES = [
  { code: 'fr-FR', label: 'Français', rtl: false },
  { code: 'en-US', label: 'English', rtl: false },
  { code: 'es-ES', label: 'Español (ES)', rtl: false },
  { code: 'es-419', label: 'Español (LATAM)', rtl: false },
  { code: 'de-DE', label: 'Deutsch', rtl: false },
  { code: 'it-IT', label: 'Italiano', rtl: false },
  { code: 'pt-BR', label: 'Português (BR)', rtl: false },
  { code: 'nl-NL', label: 'Nederlands', rtl: false },
  { code: 'pl-PL', label: 'Polski', rtl: false },
  { code: 'tr-TR', label: 'Türkçe', rtl: false },
  { code: 'ru-RU', label: 'Русский', rtl: false },
  { code: 'uk', label: 'Українська', rtl: false },
  { code: 'el-GR', label: 'Ελληνικά', rtl: false },
  { code: 'sv-SE', label: 'Svenska', rtl: false },
  { code: 'da-DK', label: 'Dansk', rtl: false },
  { code: 'no-NO', label: 'Norsk', rtl: false },
  { code: 'fi-FI', label: 'Suomi', rtl: false },
  { code: 'cs-CZ', label: 'Čeština', rtl: false },
  { code: 'hu-HU', label: 'Magyar', rtl: false },
  { code: 'ro', label: 'Română', rtl: false },
  { code: 'sk', label: 'Slovenčina', rtl: false },
  { code: 'ja-JP', label: '日本語', rtl: false },
  { code: 'ko-KR', label: '한국어', rtl: false },
  { code: 'zh-CN', label: '简体中文', rtl: false },
  { code: 'zh-TW', label: '繁體中文', rtl: false },
  { code: 'ar', label: 'العربية', rtl: true },
  { code: 'iw-IL', label: 'עברית', rtl: true },
  { code: 'hi-IN', label: 'हिन्दी', rtl: false },
  { code: 'id', label: 'Bahasa Indonesia', rtl: false },
  { code: 'th', label: 'ไทย', rtl: false },
  { code: 'vi', label: 'Tiếng Việt', rtl: false },
];

const RAW_LOCALE_MAPS = {
  ...LOCALES_CORE,
  ...LOCALES_EU,
  ...LOCALES_WORLD,
};

export const ALL_LOCALE_MAPS = Object.fromEntries(
  Object.entries(RAW_LOCALE_MAPS).map(([code, dict]) => [
    code,
    { ...dict, ...(MUSIC_TRACK_LOCALES[code] || MUSIC_TRACK_LOCALES['en-US']) },
  ])
);

let currentLang = 'fr-FR';

export function detectBrowserLocale() {
  if (typeof document !== 'undefined') {
    const storeDefault = document.documentElement?.dataset?.storeLang;
    if (storeDefault && ALL_LOCALE_MAPS[storeDefault]) return storeDefault;
  }
  const nav = (typeof navigator !== 'undefined' ? (navigator.language || 'fr-FR') : 'fr-FR').toLowerCase();
  if (ALL_LOCALE_MAPS[nav]) return nav;
  for (const loc of SUPPORTED_LOCALES) {
    if (loc.code.toLowerCase() === nav) return loc.code;
  }
  const short = nav.split('-')[0];
  if (short === 'he') return 'iw-IL';
  if (short === 'nb' || short === 'nn') return 'no-NO';
  if (short === 'zh') return nav.includes('tw') || nav.includes('hk') ? 'zh-TW' : 'zh-CN';
  const match = SUPPORTED_LOCALES.find((l) => l.code.toLowerCase().startsWith(short));
  return match ? match.code : 'en-US';
}

export function setLocale(code) {
  const target = code === 'auto' ? detectBrowserLocale() : (ALL_LOCALE_MAPS[code] ? code : 'fr-FR');
  currentLang = target;
  const meta = SUPPORTED_LOCALES.find((l) => l.code === currentLang);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = meta?.rtl ? 'rtl' : 'ltr';
  }
  return currentLang;
}

export function getLocale() {
  return currentLang;
}

export function t(key, vars = {}) {
  const dict = ALL_LOCALE_MAPS[currentLang] || ALL_LOCALE_MAPS['en-US'] || ALL_LOCALE_MAPS['fr-FR'];
  let str = dict[key] ?? ALL_LOCALE_MAPS['en-US']?.[key] ?? ALL_LOCALE_MAPS['fr-FR']?.[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}
