// Les Corsaires de l'Archipel — Gestionnaire i18n Complet 31 Langues Exactes (RTL Arabe/Hébreu géré)
import { LANGS_A } from './langsA.js';
import { LANGS_B } from './langsB.js';
import { LANGS_F52 } from './langsF52.js';
import { LANGS_PIRATE_OPS } from './langsPirateOps.js';
import { LANGS_LIVES } from './langsLives.js';
import { LANGS_CLAUDE09 } from './langsClaude09.js';

export const SUPPORTED_LANGUAGES = [
  'fr-FR', 'en-US', 'es-ES', 'ja-JP', 'ko-KR', 'de-DE', 'it-IT', 'tr-TR', 'pt-BR', 'es-419',
  'ar', 'zh-CN', 'hi-IN', 'ru-RU', 'nl-NL', 'pl-PL', 'id', 'th', 'vi', 'sv-SE',
  'da-DK', 'no-NO', 'fi-FI', 'cs-CZ', 'hu-HU', 'ro', 'sk', 'iw-IL', 'uk', 'el-GR', 'zh-TW',
];

export const RTL_LANGS = new Set(['ar', 'iw-IL']);

export const DICTIONARIES = { ...LANGS_A, ...LANGS_B };
// Compléments Fable 5.2, Nouvelles Missions Pirates & Système 5 Vies (31 langues complètes)
for (const [code, extra] of Object.entries(LANGS_F52)) {
  if (DICTIONARIES[code]) DICTIONARIES[code] = { ...extra, ...DICTIONARIES[code] };
}
for (const [code, extra] of Object.entries(LANGS_PIRATE_OPS)) {
  if (DICTIONARIES[code]) DICTIONARIES[code] = { ...DICTIONARIES[code], ...extra };
}
for (const [code, extra] of Object.entries(LANGS_LIVES)) {
  if (DICTIONARIES[code]) DICTIONARIES[code] = { ...DICTIONARIES[code], ...extra };
}
// Passe finale Claude 09/12 : noms des navires ennemis / forts traduits (31 langues)
for (const [code, extra] of Object.entries(LANGS_CLAUDE09)) {
  if (DICTIONARIES[code]) DICTIONARIES[code] = { ...DICTIONARIES[code], ...extra };
}

// Bouton discret RECULE en bas à gauche (31 langues complètes — retour vrai iPhone 12/12)
const REVERSE_BTN_31 = {
  'fr-FR': 'RECULE', 'en-US': 'REVERSE', 'es-ES': 'ATRÁS', 'es-419': 'ATRÁS',
  'de-DE': 'ZURÜCK', 'it-IT': 'RETRO', 'pt-BR': 'RÉ', 'ja-JP': '後退',
  'ko-KR': '후진', 'tr-TR': 'GERİ', 'ar': 'رجوع', 'zh-CN': '倒船',
  'zh-TW': '倒船', 'hi-IN': 'पीछे', 'ru-RU': 'НАЗАД', 'nl-NL': 'ACHTERUIT',
  'pl-PL': 'WSTECZ', 'id': 'MUNDUR', 'th': 'ถอยหลัง', 'vi': 'LÙI',
  'sv-SE': 'BACKA', 'da-DK': 'BAK', 'no-NO': 'RYGG', 'fi-FI': 'PERUUTA',
  'cs-CZ': 'ZPĚT', 'hu-HU': 'HÁTRA', 'ro': 'ÎNAPOI', 'sk': 'SPÄŤ',
  'iw-IL': 'אחורה', 'uk': 'НАЗАД', 'el-GR': 'ΟΠΙΣΘΕΝ'
};
for (const [code, lbl] of Object.entries(REVERSE_BTN_31)) {
  if (DICTIONARIES[code]) DICTIONARIES[code].reverse_btn = lbl;
}

class I18nManager {
  constructor() {
    this.lang = 'fr-FR';
  }

  setLanguage(code) {
    this.lang = DICTIONARIES[code] ? code : 'fr-FR';
    if (typeof document !== 'undefined') {
      const html = document.documentElement;
      html.lang = this.lang;
      html.dir = RTL_LANGS.has(this.lang) ? 'rtl' : 'ltr';
    }
  }

  t(key) {
    const dict = DICTIONARIES[this.lang] || DICTIONARIES['fr-FR'];
    return dict[key] ?? DICTIONARIES['en-US'][key] ?? DICTIONARIES['fr-FR'][key] ?? key;
  }

  getLanguageList() {
    return SUPPORTED_LANGUAGES.map((code) => ({
      code,
      name: DICTIONARIES[code]?.langName || code,
    }));
  }
}

export const i18n = new I18nManager();
