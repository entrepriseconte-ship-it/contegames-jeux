// 31 Langues Stores Officielles — Le Grimoire des Trois Lunes (CONTE GAMES STUDIO)
import { LOCALES_WEST } from './locales_west.js';
import { LOCALES_EAST } from './locales_east.js';
import { LOCALES_WORLD } from './locales_world.js';
import { LOCALES_LIVES } from './locales_lives.js';
import { LOCALES_CLAUDE09 } from './locales_claude09.js';

export const SUPPORTED_LANGUAGES = [
  { code: 'fr-FR', nativeName: 'Français', rtl: false },
  { code: 'en-US', nativeName: 'English', rtl: false },
  { code: 'es-ES', nativeName: 'Español (España)', rtl: false },
  { code: 'ja-JP', nativeName: '日本語', rtl: false },
  { code: 'ko-KR', nativeName: '한국어', rtl: false },
  { code: 'de-DE', nativeName: 'Deutsch', rtl: false },
  { code: 'it-IT', nativeName: 'Italiano', rtl: false },
  { code: 'tr-TR', nativeName: 'Türkçe', rtl: false },
  { code: 'pt-BR', nativeName: 'Português (Brasil)', rtl: false },
  { code: 'es-419', nativeName: 'Español (Latinoamérica)', rtl: false },
  { code: 'ar', nativeName: 'العربية', rtl: true },
  { code: 'zh-CN', nativeName: '简体中文', rtl: false },
  { code: 'hi-IN', nativeName: 'हिन्दी', rtl: false },
  { code: 'ru-RU', nativeName: 'Русский', rtl: false },
  { code: 'nl-NL', nativeName: 'Nederlands', rtl: false },
  { code: 'pl-PL', nativeName: 'Polski', rtl: false },
  { code: 'id', nativeName: 'Bahasa Indonesia', rtl: false },
  { code: 'th', nativeName: 'ไทย', rtl: false },
  { code: 'vi', nativeName: 'Tiếng Việt', rtl: false },
  { code: 'sv-SE', nativeName: 'Svenska', rtl: false },
  { code: 'da-DK', nativeName: 'Dansk', rtl: false },
  { code: 'no-NO', nativeName: 'Norsk', rtl: false },
  { code: 'fi-FI', nativeName: 'Suomi', rtl: false },
  { code: 'cs-CZ', nativeName: 'Čeština', rtl: false },
  { code: 'hu-HU', nativeName: 'Magyar', rtl: false },
  { code: 'ro', nativeName: 'Română', rtl: false },
  { code: 'sk', nativeName: 'Slovenčina', rtl: false },
  { code: 'iw-IL', nativeName: 'עברית', rtl: true },
  { code: 'uk', nativeName: 'Українська', rtl: false },
  { code: 'el-GR', nativeName: 'Ελληνικά', rtl: false },
  { code: 'zh-TW', nativeName: '繁體中文', rtl: false }
];

const BASE_TRANSLATIONS = {
  ...LOCALES_WEST,
  ...LOCALES_EAST,
  ...LOCALES_WORLD
};

export const TRANSLATIONS = Object.fromEntries(
  Object.entries(BASE_TRANSLATIONS).map(([code, dict]) => [
    code,
    { ...dict, ...(LOCALES_LIVES[code] || {}), ...(LOCALES_CLAUDE09[code] || {}) }
  ])
);
