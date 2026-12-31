// Les Corsaires de l'Archipel — Compléments de traduction (finition Fable 5.2)
// Textes qui restaient écrits en français dans le code (pastille « Commandes », balises, fortins)
// et noms des 5 mers qui n'existaient qu'en français et en anglais. 10 libellés × 31 langues.
// Ordre des colonnes : controls_label, gate_word, gauntlet_title, gauntlet_passed, fort_word, zone_1..zone_5
const T = {
  'fr-FR': ['Commandes', 'BALISE', 'PASSE ENTRE LES BALISES', 'PASSÉES', 'Fortin', 'Lagon de Corail', 'Îles de Braise', 'Passe des Écueils', 'Côte des Brumes', 'Bastion de l’Orage'],
  'en-US': ['Controls', 'BUOY', 'SAIL BETWEEN THE BUOYS', 'PASSED', 'Fort', 'Coral Lagoon', 'Ember Isles', 'Shoal Passage', 'Misty Coast', 'Storm Bastion'],
  'es-ES': ['Controles', 'BALIZA', 'PASA ENTRE LAS BALIZAS', 'SUPERADAS', 'Fortín', 'Laguna de Coral', 'Islas de Brasa', 'Paso de los Escollos', 'Costa de las Brumas', 'Bastión de la Tormenta'],
  'ja-JP': ['操作方法', 'ブイ', 'ブイの間を通り抜けろ', '通過', '砦', 'サンゴの入り江', '燃えさしの島々', '岩礁の水路', '霧の海岸', '嵐の砦'],
  'ko-KR': ['조작법', '부표', '부표 사이를 통과하라', '통과', '요새', '산호 석호', '불씨 군도', '암초 해협', '안개 해안', '폭풍의 보루'],
  'de-DE': ['Steuerung', 'BOJE', 'ZWISCHEN DEN BOJEN HINDURCH', 'PASSIERT', 'Fort', 'Korallenlagune', 'Glutinseln', 'Riffpassage', 'Nebelküste', 'Sturmbastion'],
  'it-IT': ['Comandi', 'BOA', 'PASSA TRA LE BOE', 'SUPERATE', 'Fortino', 'Laguna di Corallo', 'Isole di Brace', 'Passo degli Scogli', 'Costa delle Nebbie', 'Bastione della Tempesta'],
  'tr-TR': ['Kontroller', 'ŞAMANDIRA', 'ŞAMANDIRALARIN ARASINDAN GEÇ', 'GEÇİLDİ', 'Kale', 'Mercan Lagünü', 'Kor Adaları', 'Kayalık Geçidi', 'Sisli Kıyı', 'Fırtına Burcu'],
  'pt-BR': ['Controles', 'BOIA', 'PASSE ENTRE AS BOIAS', 'PASSADAS', 'Fortim', 'Lagoa de Coral', 'Ilhas de Brasa', 'Passagem dos Recifes', 'Costa das Brumas', 'Bastião da Tempestade'],
  'es-419': ['Controles', 'BOYA', 'PASA ENTRE LAS BOYAS', 'SUPERADAS', 'Fortín', 'Laguna de Coral', 'Islas de Brasa', 'Paso de los Arrecifes', 'Costa de las Brumas', 'Bastión de la Tormenta'],
  ar: ['التحكم', 'عوّامة', 'اعبر بين العوّامات', 'تم عبورها', 'حصن', 'بحيرة المرجان', 'جزر الجمر', 'ممر الشعاب', 'ساحل الضباب', 'معقل العاصفة'],
  'zh-CN': ['操作说明', '浮标', '从浮标之间穿过', '已通过', '堡垒', '珊瑚泻湖', '余烬群岛', '暗礁水道', '迷雾海岸', '风暴堡垒'],
  'hi-IN': ['नियंत्रण', 'बोया', 'बोयों के बीच से गुज़रें', 'पार किए', 'किला', 'मूंगा लैगून', 'अंगार द्वीप', 'चट्टानी जलमार्ग', 'धुंध तट', 'तूफ़ान गढ़'],
  'ru-RU': ['Управление', 'БУЙ', 'ПРОЙДИ МЕЖДУ БУЯМИ', 'ПРОЙДЕНО', 'Форт', 'Коралловая лагуна', 'Острова Углей', 'Рифовый проход', 'Туманный берег', 'Бастион Бури'],
  'nl-NL': ['Besturing', 'BOEI', 'VAAR TUSSEN DE BOEIEN DOOR', 'GEPASSEERD', 'Fort', 'Koraallagune', 'Gloedeilanden', 'Rifpassage', 'Mistkust', 'Stormbastion'],
  'pl-PL': ['Sterowanie', 'BOJA', 'PRZEPŁYŃ MIĘDZY BOJAMI', 'MINIĘTE', 'Fort', 'Koralowa Laguna', 'Wyspy Żaru', 'Przesmyk Raf', 'Mgliste Wybrzeże', 'Bastion Burzy'],
  id: ['Kontrol', 'PELAMPUNG', 'LEWATI DI ANTARA PELAMPUNG', 'TERLEWATI', 'Benteng', 'Laguna Karang', 'Kepulauan Bara', 'Selat Karang', 'Pantai Kabut', 'Benteng Badai'],
  th: ['การควบคุม', 'ทุ่น', 'แล่นผ่านระหว่างทุ่น', 'ผ่านแล้ว', 'ป้อม', 'ลากูนปะการัง', 'หมู่เกาะถ่านไฟ', 'ช่องแคบโขดหิน', 'ชายฝั่งหมอก', 'ป้อมปราการพายุ'],
  vi: ['Điều khiển', 'PHAO', 'ĐI QUA GIỮA CÁC PHAO', 'ĐÃ QUA', 'Pháo đài', 'Đầm San Hô', 'Quần đảo Than Hồng', 'Lối qua Đá Ngầm', 'Bờ Sương Mù', 'Thành lũy Bão Tố'],
  'sv-SE': ['Kontroller', 'BOJ', 'SEGLA MELLAN BOJARNA', 'PASSERADE', 'Fort', 'Korallagunen', 'Glödöarna', 'Revpassagen', 'Dimkusten', 'Stormbastionen'],
  'da-DK': ['Styring', 'BØJE', 'SEJL MELLEM BØJERNE', 'PASSERET', 'Fort', 'Korallagunen', 'Glødøerne', 'Revpassagen', 'Tågekysten', 'Stormbastionen'],
  'no-NO': ['Styring', 'BØYE', 'SEIL MELLOM BØYENE', 'PASSERT', 'Fort', 'Korallagunen', 'Glødøyene', 'Revpassasjen', 'Tåkekysten', 'Stormbastionen'],
  'fi-FI': ['Ohjaus', 'POIJU', 'PURJEHDI POIJUJEN VÄLISTÄ', 'OHITETTU', 'Linnake', 'Korallilaguuni', 'Hiillossaaret', 'Karikkosalmi', 'Sumurannikko', 'Myrskylinnake'],
  'cs-CZ': ['Ovládání', 'BÓJE', 'PROPLUJ MEZI BÓJEMI', 'PROJETO', 'Pevnůstka', 'Korálová laguna', 'Ostrovy žáru', 'Průliv útesů', 'Mlžné pobřeží', 'Bašta bouře'],
  'hu-HU': ['Irányítás', 'BÓJA', 'HAJÓZZ ÁT A BÓJÁK KÖZÖTT', 'TELJESÍTVE', 'Erőd', 'Korall-lagúna', 'Parázs-szigetek', 'Zátony-átjáró', 'Ködös part', 'Vihar-bástya'],
  ro: ['Comenzi', 'BALIZĂ', 'TRECI PRINTRE BALIZE', 'TRECUTE', 'Fort', 'Laguna de Corali', 'Insulele Jarului', 'Trecătoarea Recifelor', 'Coasta Ceților', 'Bastionul Furtunii'],
  sk: ['Ovládanie', 'BÓJA', 'PREPLÁVAJ MEDZI BÓJAMI', 'PREJDENÉ', 'Pevnôstka', 'Koralová lagúna', 'Ostrovy žiaru', 'Prieliv útesov', 'Hmlisté pobrežie', 'Bašta búrky'],
  'iw-IL': ['פקדים', 'מצוף', 'שוט בין המצופים', 'עברת', 'מבצר', 'לגונת האלמוגים', 'איי הגחלים', 'מעבר השוניות', 'חוף הערפילים', 'מעוז הסערה'],
  uk: ['Керування', 'БУЙ', 'ПРОЙДИ МІЖ БУЯМИ', 'ПРОЙДЕНО', 'Форт', 'Коралова лагуна', 'Острови Жару', 'Рифовий прохід', 'Туманний берег', 'Бастіон Бурі'],
  'el-GR': ['Χειρισμός', 'ΣΗΜΑΔΟΥΡΑ', 'ΠΕΡΑΣΕ ΑΝΑΜΕΣΑ ΣΤΙΣ ΣΗΜΑΔΟΥΡΕΣ', 'ΠΕΡΑΣΜΕΝΕΣ', 'Οχυρό', 'Λιμνοθάλασσα των Κοραλλιών', 'Νησιά της Θράκας', 'Πέρασμα των Υφάλων', 'Ακτή της Ομίχλης', 'Προμαχώνας της Καταιγίδας'],
  'zh-TW': ['操作說明', '浮標', '從浮標之間穿過', '已通過', '堡壘', '珊瑚潟湖', '餘燼群島', '暗礁水道', '迷霧海岸', '風暴堡壘'],
};

const KEYS = ['controls_label', 'gate_word', 'gauntlet_title', 'gauntlet_passed', 'fort_word', 'zone_1', 'zone_2', 'zone_3', 'zone_4', 'zone_5'];

export const LANGS_F52 = {};
for (const [code, row] of Object.entries(T)) {
  LANGS_F52[code] = {};
  KEYS.forEach((k, i) => {
    LANGS_F52[code][k] = row[i];
  });
}
