// 31 Langues Stores Officielles — L'Ombre du Butin (CONTE GAMES STUDIO)
import { LOCALES_WEST } from './locales_west.js';
import { LOCALES_EAST } from './locales_east.js';
import { LOCALES_WORLD } from './locales_world.js';
import { LOCALES_NAMES } from './locales_names.js';
import { LOCALES_LIVES } from './locales_lives.js';
import { LOCALES_COMPLEMENT } from './locales_complement.js';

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

export const TRANSLATIONS = {
  ...LOCALES_WEST,
  ...LOCALES_EAST,
  ...LOCALES_WORLD
};

// Complément V3 : noms des mondes, reliques et gardiens traduits dans chaque langue (plus aucun repli anglais).
for (const [lang, names] of Object.entries(LOCALES_NAMES)) {
  if (TRANSLATIONS[lang]) TRANSLATIONS[lang] = { ...TRANSLATIONS[lang], ...names };
}

// Complément V4 : système 5 vies (niv. 5+) & pièces dans les 31 langues.
for (const [lang, livesDict] of Object.entries(LOCALES_LIVES)) {
  if (TRANSLATIONS[lang]) TRANSLATIONS[lang] = { ...TRANSLATIONS[lang], ...livesDict };
}


// Complément V5 (08/12) : textes restés en anglais dans 29 langues (tutoriels, défaite, défi du jour, collection,
// musiques, choix d'âge / publicités, réglages, boutons contextuels). Une traduction déjà faite n'est jamais remplacée :
// le complément ne s'applique que là où le texte était absent ou identique à l'anglais.
const EN_REF = TRANSLATIONS['en-US'];
for (const [lang, extra] of Object.entries(LOCALES_COMPLEMENT)) {
  const cur = TRANSLATIONS[lang];
  if (!cur) continue;
  const out = { ...cur };
  for (const [key, value] of Object.entries(extra)) {
    if (out[key] === undefined || out[key] === EN_REF[key]) out[key] = value;
  }
  TRANSLATIONS[lang] = out;
}
// Retouche : en ukrainien le bouton d'accueil « ЩОДЕННЕ ПОГРАБУВАННЯ » (20 lettres) rétrécissait à 7 px sur téléphone couché.
if (TRANSLATIONS.uk) TRANSLATIONS.uk = { ...TRANSLATIONS.uk, daily_btn: 'ЗАВДАННЯ ДНЯ' };

// Titres des 10 musiques de monde : « Monde 3 — Galerie Historique » construit avec les noms déjà traduits de chaque langue.
for (const { code } of SUPPORTED_LANGUAGES) {
  if (code === 'fr-FR' || code === 'en-US') continue;
  const d = TRANSLATIONS[code];
  if (!d || !d.world_prefix) continue;
  for (let n = 1; n <= 10; n++) {
    const key = `track_${String(n + 1).padStart(2, '0')}`;
    if ((d[key] === undefined || d[key] === EN_REF[key]) && d[`world_${n}`]) {
      d[key] = `${d.world_prefix} ${n} — ${d[`world_${n}`]}`;
    }
  }
}
