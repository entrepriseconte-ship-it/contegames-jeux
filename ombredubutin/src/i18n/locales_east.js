// Traductions Europe Centrale, Est & Méditerranée (10 langues) — L'Ombre du Butin (CONTE GAMES STUDIO)
import { LOCALES_WEST } from './locales_west.js';

function fromBase(overrides) {
  const base = { ...LOCALES_WEST['en-US'], ...overrides };
  if (overrides.game_title && !overrides.game_title_top) {
    const words = overrides.game_title.trim().split(/\s+/);
    if (words.length >= 2) {
      const mid = Math.ceil(words.length / 2);
      base.game_title_top = words.slice(0, mid).join(' ');
      base.game_title_bot = words.slice(mid).join(' ');
    } else {
      base.game_title_top = overrides.game_title;
      base.game_title_bot = '';
    }
  }
  return base;
}

export const LOCALES_EAST = {
  'pl-PL': fromBase({
    game_title: 'CIEŃ ŁUPU', level_badge: 'POZIOM {n} / {total}', play: 'GRAJ',
    map_btn: 'MAPA POZIOMÓW', collection_btn: 'KOLEKCJA', daily_btn: 'DZIENNY SKOK', playlist_btn: 'MUZYKA',
    other_apps_btn: 'Odkryj nasze inne aplikacje', settings_title: 'USTAWIENIA', close: 'ZAMKNIJ',
    back: 'WRÓĆ', pause_title: 'PAUZA', resume: 'WZNÓW', restart: 'OD NOWA', quit_to_map: 'MAPA',
    obj_steal: 'UKRADNIJ RELIKWIĘ', obj_return: 'WRÓĆ DO WYJŚCIA', alert_label: 'ALARM',
    btn_crouch: 'KUCNIJ', btn_lure: 'WABIK', btn_steal: 'UKRADNIJ', btn_hide: 'SCHOWAJ SIĘ',
    victory_title: 'SKOK UDANY!', defeat_title: 'WYKRYTO!', next_level: 'NASTĘPNY POZIOM', tuto_ok: 'ZROZUMIANO'
  }),
  'cs-CZ': fromBase({
    game_title: 'STÍN KOŘISTI', level_badge: 'ÚROVEŇ {n} / {total}', play: 'HRÁT',
    map_btn: 'MAPA ÚROVNÍ', collection_btn: 'SBÍRKA', daily_btn: 'DENNÍ LOUPEŽ', playlist_btn: 'HUDBA',
    other_apps_btn: 'Objevte naše další aplikace', settings_title: 'NASTAVENÍ', close: 'ZAVŘÍT',
    back: 'ZPĚT', pause_title: 'PAUZA', resume: 'POKRAČOVAT', restart: 'ZNOVU', quit_to_map: 'MAPA',
    obj_steal: 'UKRADNI RELIKVII', obj_return: 'ZPĚT K VÝCHODU', alert_label: 'POPLACH',
    btn_crouch: 'PŘIKRČIT SE', btn_lure: 'NÁVNADA', btn_steal: 'UKRÁST', btn_hide: 'SCHOVAT SE',
    victory_title: 'LOUPEŽ ÚSPĚŠNÁ!', defeat_title: 'ODHALENA!', next_level: 'DALŠÍ ÚROVEŇ', tuto_ok: 'ROZUMÍM'
  }),
  'sk': fromBase({
    game_title: 'TIEŇ KORISTI', level_badge: 'ÚROVEŇ {n} / {total}', play: 'HRAŤ',
    map_btn: 'MAPA ÚROVNÍ', collection_btn: 'ZBIERKA', daily_btn: 'DENNÁ LÚPEŽ', playlist_btn: 'HUDBA',
    other_apps_btn: 'Objavte naše ďalšie aplikácie', settings_title: 'NASTAVENIA', close: 'ZAVRIEŤ',
    back: 'SPÄŤ', pause_title: 'PAUZA', resume: 'POKRAČOVAŤ', restart: 'ZNOVA', quit_to_map: 'MAPA',
    obj_steal: 'UKRADNI RELIKVIU', obj_return: 'SPÄŤ K VÝCHODU', alert_label: 'POPLACH',
    btn_crouch: 'PRIČUPIŤ SA', btn_lure: 'NÁVNADA', btn_steal: 'UKRADNÚŤ', btn_hide: 'SKRYŤ SA',
    victory_title: 'LÚPEŽ ÚSPEŠNÁ!', defeat_title: 'ODHALENÁ!', next_level: 'ĎALŠlogique ÚROVEŇ', tuto_ok: 'ROZUMIEM'
  }),
  'hu-HU': fromBase({
    game_title: 'A ZSÁKMÁNY ÁRNYÉKA', level_badge: 'SZINT {n} / {total}', play: 'JÁTÉK',
    map_btn: 'SZINTTÉRKÉP', collection_btn: 'GYŰJTEMÉNY', daily_btn: 'NAPI RABLÁS', playlist_btn: 'ZENE',
    other_apps_btn: 'Fedezd fel többi alkalmazásunkat', settings_title: 'BEÁLLÍTÁSOK', close: 'BEZÁRÁS',
    back: 'VISSZA', pause_title: 'SZÜNET', resume: 'FOLYTATÁS', restart: 'ÚJRA', quit_to_map: 'TÉRKÉP',
    obj_steal: 'SZEREZD MEG AZ EREKLYÉT', obj_return: 'VISSZA A KIJÁRATHOZ', alert_label: 'RIADÓ',
    btn_crouch: 'GUGGOLÁS', btn_lure: 'CSALI', btn_steal: 'ELLOP', btn_hide: 'ELBÚJÁS',
    victory_title: 'SIKERES RABLÁS!', defeat_title: 'LEBUKTÁL!', next_level: 'KÖVETKEZŐ SZINT', tuto_ok: 'ÉRTETTEM'
  }),
  'ro': fromBase({
    game_title: 'UMBRA PRĂZII', level_badge: 'NIVEL {n} / {total}', play: 'JOACĂ',
    map_btn: 'HARTĂ NIVELURI', collection_btn: 'COLECȚIE', daily_btn: 'JAFUL ZILEI', playlist_btn: 'MUZICĂ',
    other_apps_btn: 'Descoperă celelalte aplicații', settings_title: 'SETĂRI', close: 'ÎNCHIDE',
    back: 'ÎNAPOI', pause_title: 'PAUZĂ', resume: 'CONTINUĂ', restart: 'REÎNCEPE', quit_to_map: 'HARTĂ',
    obj_steal: 'FURĂ RELICVA', obj_return: 'ÎNAPOI LA IEȘIRE', alert_label: 'ALERTĂ',
    btn_crouch: 'GHEMUIT', btn_lure: 'MOMEALĂ', btn_steal: 'FURĂ', btn_hide: 'ASCUNDE-TE',
    victory_title: 'JAF REUȘIT!', defeat_title: 'DESCOPERITĂ!', next_level: 'NIVELUL URMĂTOR', tuto_ok: 'AM ÎNȚELES'
  }),
  'ru-RU': fromBase({
    game_title: 'ТЕНЬ ДОБЫЧИ', level_badge: 'УРОВЕНЬ {n} / {total}', play: 'ИГРАТЬ',
    map_btn: 'КАРТА УРОВНЕЙ', collection_btn: 'КОЛЛЕКЦИЯ', daily_btn: 'ОГРАБЛЕНИЕ ДНЯ', playlist_btn: 'МУЗЫКА',
    other_apps_btn: 'Откройте другие наши игры', settings_title: 'НАСТРОЙКИ', close: 'ЗАКРЫТЬ',
    back: 'НАЗАД', pause_title: 'ПАУЗА', resume: 'ПРОДОЛЖИТЬ', restart: 'ЗАНОВО', quit_to_map: 'КАРТА',
    obj_steal: 'ПОХИТИТЬ РЕЛИКВИЮ', obj_return: 'НАЗАД К ВЫХОДУ', alert_label: 'ТРЕВОГА',
    btn_crouch: 'ПРИГНУТЬСЯ', btn_lure: 'ПРИМАНКА', btn_steal: 'УКРАСТЬ', btn_hide: 'СПРЯТАТЬСЯ',
    victory_title: 'ОГРАБЛЕНИЕ УДАЛОСЬ!', defeat_title: 'ЗАМЕЧЕНА!', next_level: 'СЛЕД. УРОВЕНЬ', tuto_ok: 'ПОНЯТНО'
  }),
  'uk': fromBase({
    game_title: 'ТІНЬ ЗДОБИЧІ', level_badge: 'РІВЕНЬ {n} / {total}', play: 'ГРАТИ',
    map_btn: 'МАПА РІВНІВ', collection_btn: 'КОЛЕКЦІЯ', daily_btn: 'ЩОДЕННЕ ПОГРАБУВАННЯ', playlist_btn: 'МУЗИКА',
    other_apps_btn: 'Інші наші додатки', settings_title: 'НАЛАШТУВАННЯ', close: 'ЗАКРИТИ',
    back: 'НАЗАД', pause_title: 'ПАУЗА', resume: 'ПРОДОВЖИТИ', restart: 'ЗАНОВО', quit_to_map: 'МАПА',
    obj_steal: 'ВИКРАСТИ РЕЛІКВІЮ', obj_return: 'НАЗАД ДО ВИХОДУ', alert_label: 'ТРИВОГА',
    btn_crouch: 'ПРИГНУТИСЯ', btn_lure: 'ПРИМАНКА', btn_steal: 'ВКРАСТИ', btn_hide: 'СХОВАТИСЯ',
    victory_title: 'СПРАВУ ВИКОНАНО!', defeat_title: 'ПОМІЧЕНО!', next_level: 'НАСТ. РІВЕНЬ', tuto_ok: 'ЗРОЗУМІЛО'
  }),
  'el-GR': fromBase({
    game_title: 'Η ΣΚΙΑ ΤΗΣ ΛΕΙΑΣ', level_badge: 'ΕΠΙΠΕΔΟ {n} / {total}', play: 'ΠΑΙΞΕ',
    map_btn: 'ΧΑΡΤΗΣ ΕΠΙΠΕΔΩΝ', collection_btn: 'ΣΥΛΛΟΓΗ', daily_btn: 'ΗΜΕΡΗΣΙΑ ΛΗΣΤΕΙΑ', playlist_btn: 'ΜΟΥΣΙΚΗ',
    other_apps_btn: 'Ανακαλύψτε τις άλλες εφαρμογές μας', settings_title: 'ΡΥΘΜΙΣΕΙΣ', close: 'ΚΛΕΙΣΙΜΟ',
    back: 'ΠΙΣΩ', pause_title: 'ΠΑΥΣΗ', resume: 'ΣΥΝΕΧΕΙΑ', restart: 'ΕΠΑΝΕΚΚΙΝΗΣΗ', quit_to_map: 'ΧΑΡΤΗΣ',
    obj_steal: 'ΚΛΕΨΕ ΤΟ ΚΕΙΜΗΛΙΟ', obj_return: 'ΕΠΙΣΤΡΟΦΗ ΣΤΗΝ ΕΞΟΔΟ', alert_label: 'ΣΥΝΑΓΕΡΜΟΣ',
    btn_crouch: 'ΣΚΥΨΕ', btn_lure: 'ΔΟΛΩΜΑ', btn_steal: 'ΚΛΕΨΕ', btn_hide: 'ΚΡΥΨΟΥ',
    victory_title: 'ΕΠΙΤΥΧΗΣ ΛΗΣΤΕΙΑ!', defeat_title: 'ΕΝΤΟΠΙΣΤΗΚΕΣ!', next_level: 'ΕΠΟΜΕΝΟ ΕΠΙΠΕΔΟ', tuto_ok: 'ΚΑΤΑΝΟΗΤΟ'
  }),
  'tr-TR': fromBase({
    game_title: 'GANİMETİN GÖLGESİ', level_badge: 'SEVİYE {n} / {total}', play: 'OYNA',
    map_btn: 'SEVİYE HARİTASI', collection_btn: 'KOLEKSİYON', daily_btn: 'GÜNÜN SOYGUNU', playlist_btn: 'MÜZİK',
    other_apps_btn: 'Diğer uygulamalarımızı keşfet', settings_title: 'AYARLAR', close: 'KAPAT',
    back: 'GERİ', pause_title: 'DURAKLAT', resume: 'DEVAM ET', restart: 'YENİDEN', quit_to_map: 'HARİTA',
    obj_steal: 'ESERİ ÇAL', obj_return: 'ÇIKIŞA DÖN', alert_label: 'ALARM',
    btn_crouch: 'EĞİL', btn_lure: 'TUZAK', btn_steal: 'ÇAL', btn_hide: 'SAKLAN',
    victory_title: 'SOYGUN TAMAM!', defeat_title: 'YAKALANDIN!', next_level: 'SONRAKİ SEVİYE', tuto_ok: 'ANLADIM'
  })
};
