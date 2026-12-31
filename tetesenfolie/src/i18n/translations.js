// ============================================================================
// TÊTES EN FOLIE ! — 31 Langues Complètes (Standards Studio + RTL ar / iw-IL)
// Inclut : Missions de têtes V3, 5 Vies dès niveau 5, Découvrir nos autres apps
// ============================================================================

export const SUPPORTED_LOCALES = [
  'fr-FR', 'en-US', 'es-ES', 'ja-JP', 'ko-KR',
  'de-DE', 'it-IT', 'tr-TR', 'pt-BR', 'es-419',
  'ar', 'zh-CN', 'hi-IN', 'ru-RU', 'nl-NL',
  'pl-PL', 'id', 'th', 'vi', 'sv-SE',
  'da-DK', 'no-NO', 'fi-FI', 'cs-CZ', 'hu-HU',
  'ro', 'sk', 'iw-IL', 'uk', 'el-GR', 'zh-TW'
];

export const RTL_LOCALES = new Set(['ar', 'iw-IL']);

export const LOCALE_NAMES = {
  'fr-FR': 'Français',
  'en-US': 'English',
  'es-ES': 'Español',
  'ja-JP': '日本語',
  'ko-KR': '한국어',
  'de-DE': 'Deutsch',
  'it-IT': 'Italiano',
  'tr-TR': 'Türkçe',
  'pt-BR': 'Português (BR)',
  'es-419': 'Español (LatAm)',
  'ar': 'العربية',
  'zh-CN': '简体中文',
  'hi-IN': 'हिन्दी',
  'ru-RU': 'Русский',
  'nl-NL': 'Nederlands',
  'pl-PL': 'Polski',
  'id': 'Bahasa Indonesia',
  'th': 'ไทย',
  'vi': 'Tiếng Việt',
  'sv-SE': 'Svenska',
  'da-DK': 'Dansk',
  'no-NO': 'Norsk',
  'fi-FI': 'Suomi',
  'cs-CZ': 'Čeština',
  'hu-HU': 'Magyar',
  'ro': 'Română',
  'sk': 'Slovenčina',
  'iw-IL': 'עברית',
  'uk': 'Українська',
  'el-GR': 'Ελληνικά',
  'zh-TW': '繁體中文'
};

const BASE_KEYS = [
  'title', 'subtitle', 'play', 'levels', 'album', 'settings', 'continue', 'retry', 'nextLevel', 'menu',
  'score', 'goal', 'combo', 'time', 'level', 'boss', 'bossAlert', 'victory', 'defeat', 'newHead',
  'ruleTap', 'ruleIgnore', 'ruleHold', 'holdNow', 'dontTap', 'shielded', 'rotateWarn', 'swapWarn', 'upsideWarn',
  'taunt1', 'taunt2', 'taunt3', 'taunt4', 'taunt5',
  'world_fairground', 'world_garden', 'world_beach', 'world_circus', 'world_kitchen',
  'world_lab', 'world_pirates', 'world_space', 'world_castle', 'world_finale',
  'music', 'sfx', 'language', 'unlocked', 'locked', 'close', 'fever', 'reviveAd', 'perfect', 'missed'
];

const PACKS = {
  'fr-FR': [
    'TÊTES EN FOLIE !', 'Le jeu où les têtes se vengent', 'JOUER', 'NIVEAUX', 'ALBUM 100', 'OPTIONS', 'CONTINUER', 'REJOUER', 'NIVEAU SUIVANT', 'ACCUEIL',
    'SCORE', 'OBJECTIF', 'COMBO', 'TEMPS', 'NIVEAU', 'BOSS GÉANT', 'BOSS 4 TROUS !', 'VICTOIRE !', 'ELLES SE MOQUENT !', 'NOUVELLE TÊTE !',
    'TAPER !', 'NE PAS TAPER !', 'MAINTENIR !', 'TIENS BON !', 'PIÈGE !', 'BOUCLIER !', 'PLATEAU PIVOTE !', 'ÉCHANGE DE TROUS !', 'TÊTES À L’ENVERS !',
    'HAHA RATÉ !', 'TROP LENT !', 'NIARK !', 'OUPS !', 'BYE BYE !',
    'Fête Foraine', 'Jardin Fou', 'Plage Rétro', 'Cirque Magique', 'Cuisine Folle',
    'Laboratoire', 'Île Pirates', 'Espace Fou', 'Château Royal', 'Grand Final',
    'Musique', 'Effets sonores', 'Langue', 'Débloquées', 'Verrouillée', 'FERMER', 'FIÈVRE x2 !', '+10s (PUB)', 'PARFAIT !', 'RATÉ !'
  ],
  'en-US': [
    'CRAZY HEADS!', 'The game where heads fight back', 'PLAY', 'LEVELS', 'ALBUM 100', 'SETTINGS', 'CONTINUE', 'RETRY', 'NEXT LEVEL', 'HOME',
    'SCORE', 'GOAL', 'COMBO', 'TIME', 'LEVEL', 'GIANT BOSS', '4-HOLE BOSS!', 'VICTORY!', 'THEY MOCK YOU!', 'NEW HEAD!',
    'TAP!', 'DON’T TAP!', 'HOLD!', 'HOLD IT!', 'TRAP!', 'SHIELD!', 'BOARD ROTATES!', 'HOLE SWAP!', 'UPSIDE DOWN!',
    'HAHA MISSED!', 'TOO SLOW!', 'BLEH!', 'OOPS!', 'BYE BYE!',
    'Funfair', 'Crazy Garden', 'Retro Beach', 'Magic Circus', 'Mad Kitchen',
    'Crazy Lab', 'Pirate Cove', 'Outer Space', 'Royal Castle', 'Grand Finale',
    'Music', 'Sound FX', 'Language', 'Unlocked', 'Locked', 'CLOSE', 'FEVER x2!', '+10s (AD)', 'PERFECT!', 'MISSED!'
  ],
  'es-ES': [
    '¡CABEZAS LOCAS!', 'Donde las cabezas se vengan', 'JUGAR', 'NIVELES', 'ÁLBUM 100', 'AJUSTES', 'CONTINUAR', 'REINTENTAR', 'SIGUIENTE', 'INICIO',
    'PUNTOS', 'META', 'COMBO', 'TIEMPO', 'NIVEL', 'JEFE GIGANTE', '¡JEFE 4 HOYOS!', '¡VICTORIA!', '¡SE BURLAN DE TI!', '¡NUEVA CABEZA!',
    '¡TOCA!', '¡NO TOQUES!', '¡MANTÉN!', '¡AGUANTA!', '¡TRAMPA!', '¡ESCUDO!', '¡GIRA EL TABLERO!', '¡CAMBIO DE HOYOS!', '¡BOCA ABAJO!',
    '¡JAJA FALLO!', '¡MUY LENTO!', '¡BURLA!', '¡UPS!', '¡ADIÓS!',
    'Feria', 'Jardín Loco', 'Playa Retro', 'Circo Mágico', 'Cocina Loca',
    'Laboratorio', 'Piratas', 'Espacio', 'Castillo', 'Gran Final',
    'Música', 'Sonidos', 'Idioma', 'Desbloqueadas', 'Bloqueada', 'CERRAR', '¡FIEBRE x2!', '+10s (ANUNCIO)', '¡PERFECTO!', '¡FALLO!'
  ],
  'ja-JP': [
    'クレイジーヘッド！', '頭たちが反撃するゲーム', 'プレイ', 'レベル', '図鑑 100', '設定', '続ける', 'リトライ', '次のレベル', 'ホーム',
    'スコア', '目標', 'コンボ', '時間', 'レベル', '巨大ボス', '4穴ボス登場！', 'クリア！', '笑われてる！', '新しい頭！',
    'タップ！', '触るな！', '長押し！', 'そのまま！', 'ワナ！', 'シールド！', '盤面回転！', '穴チェンジ！', 'さかさま！',
    'ハハ外れ！', 'おそいよ！', 'ベーだ！', 'おっと！', 'バイバイ！',
    '遊園地', '不思議な庭', 'レトロビーチ', 'サーカス', 'ハチャメチャ厨房',
    '研究所', '海賊島', '宇宙空間', '王家の城', 'グランドフィナーレ',
    '音楽', '効果音', '言語', '解放済み', '未解放', '閉じる', 'フィーバーx2！', '+10秒 (広告)', 'パーフェクト！', 'ミス！'
  ],
  'ko-KR': [
    '크레이지 헤드!', '머리들이 복수하는 게임', '플레이', '레벨', '도감 100', '설정', '계속하기', '다시하기', '다음 레벨', '홈',
    '점수', '목표', '콤보', '시간', '레벨', '거대 보스', '4칸 보스!', '승리!', '비웃고 있어요!', '새 머리!',
    '탭!', '누르지 마!', '꾹 눌러!', '유지해!', '함정!', '방어막!', '보드 회전!', '구멍 교체!', '거꾸로!',
    '하하 빗나감!', '너무 느려!', '메롱!', '앗!', '바이바이!',
    '놀이공원', '엉뚱 정원', '레트로 해변', '서커스', '정신없는 주방',
    '실험실', '해적 섬', '우주', '왕성', '그랜드 파이널',
    '음악', '효과음', '언어', '해금됨', '잠김', '닫기', '피버 x2!', '+10초 (광고)', '퍼펙트!', '실패!'
  ],
  'de-DE': [
    'VERRÜCKTE KÖPFE!', 'Wo die Köpfe sich rächen', 'SPIELEN', 'LEVEL', 'ALBUM 100', 'OPTIONEN', 'WEITER', 'NOCHMAL', 'NÄCHSTES LEVEL', 'START',
    'PUNKTE', 'ZIEL', 'KOMBO', 'ZEIT', 'LEVEL', 'RIESENBOSS', '4-LOCH-BOSS!', 'SIEG!', 'SIE LACHEN DICH AUS!', 'NEUER KOPF!',
    'TIPPEN!', 'NICHT TIPPEN!', 'HALTEN!', 'HALTEN!', 'FALLE!', 'SCHILD!', 'BRETT DREHT!', 'LOCHTAUSCH!', 'KOPFÜBER!',
    'HAHA DANEBEN!', 'ZU LANGSAM!', 'ÄTSCH!', 'UPS!', 'TSCHÜSS!',
    'Jahrmarkt', 'Verrückter Garten', 'Retro-Strand', 'Zirkus', 'Chaos-Küche',
    'Labor', 'Piratenbucht', 'Weltraum', 'Schloss', 'Großes Finale',
    'Musik', 'Effekte', 'Sprache', 'Freigeschaltet', 'Gesperrt', 'SCHLIESSEN', 'FIEBER x2!', '+10s (WERBUNG)', 'PERFEKT!', 'DANEBEN!'
  ],
  'it-IT': [
    'TESTE MATTE!', 'Il gioco dove le teste si vendicano', 'GIOCA', 'LIVELLI', 'ALBUM 100', 'OPZIONI', 'CONTINUA', 'RIPROVA', 'PROSSIMO', 'HOME',
    'PUNTI', 'OBIETTIVO', 'COMBO', 'TEMPO', 'LIVELLO', 'BOSS GIGANTE', 'BOSS 4 BUCHI!', 'VITTORIA!', 'TI PRENDONO IN GIRO!', 'NUOVA TESTA!',
    'TOCCA!', 'NON TOCCARE!', 'TIENI!', 'TIENI!', 'TRAPPOLA!', 'SCUDO!', 'IL TAVOLO RUOTA!', 'SCAMBIO BUCHI!', 'A TESTA IN GIÙ!',
    'HAHA MANCATO!', 'TROPPO LENTO!', 'PRRR!', 'OPS!', 'CIAO CIAO!',
    'Luna Park', 'Giardino Matto', 'Spiaggia Retrò', 'Circo', 'Cucina Pazza',
    'Laboratorio', 'Pirati', 'Spazio', 'Castello', 'Gran Finale',
    'Musica', 'Suoni', 'Lingua', 'Sbloccate', 'Bloccata', 'CHIUDI', 'FEBBRE x2!', '+10s (SPOT)', 'PERFETTO!', 'MANCATO!'
  ],
  'tr-TR': [
    'ÇILGIN KAFALAR!', 'Kafaların intikam aldığı oyun', 'OYNA', 'SEVİYELER', 'ALBÜM 100', 'AYARLAR', 'DEVAM', 'TEKRAR', 'SONRAKİ', 'ANA MENÜ',
    'SKOR', 'HEDEF', 'KOMBO', 'SÜRE', 'SEVİYE', 'DEV BOSS', '4 DELİKLİ BOSS!', 'ZAFER!', 'SENİNLE ALAY EDİYORLAR!', 'YENİ KAFA!',
    'DOKUN!', 'DOKUNMA!', 'BASILI TUT!', 'TUT!', 'TUZAK!', 'KALKAN!', 'TAHTA DÖNÜYOR!', 'DELİK DEĞİŞİMİ!', 'BAŞ AŞAĞI!',
    'HAHA KAÇIRDIN!', 'ÇOK YAVAŞ!', 'HIH!', 'UPPS!', 'BAY BAY!',
    'Lunapark', 'Çılgın Bahçe', 'Retro Plaj', 'Sirk', 'Deli Mutfak',
    'Laboratuvar', 'Korsanlar', 'Uzay', 'Kale', 'Büyük Final',
    'Müzik', 'Sesler', 'Dil', 'Açıldı', 'Kilitli', 'KAPAT', 'ATEŞ x2!', '+10sn (REKLAM)', 'MÜKEMMEL!', 'KAÇTI!'
  ],
  'pt-BR': [
    'CABEÇAS MALUCAS!', 'O jogo onde as cabeças se vingam', 'JOGAR', 'FASES', 'ÁLBUM 100', 'OPÇÕES', 'CONTINUAR', 'TENTAR', 'PRÓXIMA', 'INÍCIO',
    'PONTOS', 'META', 'COMBO', 'TEMPO', 'FASE', 'CHEFE GIGANTE', 'CHEFE 4 BURACOS!', 'VITÓRIA!', 'ESTÃO RINDO DE VOCÊ!', 'NOVA CABEÇA!',
    'TOQUE!', 'NÃO TOQUE!', 'SEGURE!', 'SEGURE!', 'ARMADILHA!', 'ESCUDO!', 'TABULEIRO GIRA!', 'TROCA DE BURACOS!', 'DE PONTA-CABEÇA!',
    'HAHA ERROU!', 'MUITO LENTO!', 'BLEH!', 'OPS!', 'TCHAU!',
    'Parque', 'Jardim Louco', 'Praia Retrô', 'Circo', 'Cozinha Maluca',
    'Laboratório', 'Piratas', 'Espaço', 'Castelo', 'Grande Final',
    'Música', 'Efeitos', 'Idioma', 'Desbloqueadas', 'Bloqueada', 'FECHAR', 'FEBRE x2!', '+10s (ANÚNCIO)', 'PERFEITO!', 'ERROU!'
  ],
  'es-419': [
    '¡CABEZAS LOCAS!', 'El juego donde las cabezas se vengan', 'JUGAR', 'NIVELES', 'ÁLBUM 100', 'AJUSTES', 'SEGUIR', 'OTRA VEZ', 'SIGUIENTE', 'INICIO',
    'PUNTOS', 'META', 'COMBO', 'TIEMPO', 'NIVEL', 'JEFE GIGANTE', '¡JEFE 4 HOYOS!', '¡GANASTE!', '¡SE BURLAN DE TI!', '¡NUEVA CABEZA!',
    '¡TOCA!', '¡NO TOQUES!', '¡MANTÉN!', '¡SOSTÉN!', '¡TRAMPA!', '¡ESCUDO!', '¡GIRA EL TABLERO!', '¡HOYOS CAMBIAN!', '¡AL REVÉS!',
    '¡JAJA FALLASTE!', '¡MUY LENTO!', '¡ÑAÑA!', '¡UPS!', '¡CHAO!',
    'Feria', 'Jardín Loco', 'Playa Retro', 'Circo', 'Cocina Loca',
    'Laboratorio', 'Piratas', 'Espacio', 'Castillo', 'Gran Final',
    'Música', 'Sonidos', 'Idioma', 'Desbloqueadas', 'Bloqueada', 'CERRAR', '¡FIEBRE x2!', '+10s (VIDEO)', '¡GENIAL!', '¡FALLO!'
  ],
  'ar': [
    'رؤوس مجنونة!', 'اللعبة التي تنتقم فيها الرؤوس', 'العب', 'المستويات', 'ألبوم 100', 'الإعدادات', 'متابعة', 'إعادة', 'التالي', 'الرئيسية',
    'النقاط', 'الهدف', 'كومبو', 'الوقت', 'المستوى', 'الزعيم العملاق', 'زعيم 4 فتحات!', 'انتصار!', 'إنهم يسخرون منك!', 'رأس جديد!',
    'اضغط!', 'لا تضغط!', 'اضغط مطولاً!', 'استمر!', 'فخ!', 'درع!', 'تدوير اللوحة!', 'تبديل الفتحات!', 'بالمقلوب!',
    'هاها أخطأت!', 'بطيء جداً!', 'هيهي!', 'أوبس!', 'وداعاً!',
    'الملاهي', 'الحديقة المجنونة', 'شاطئ ريترو', 'السيرك', 'المطبخ المجنون',
    'المختبر', 'القراصنة', 'الفضاء', 'القلعة', 'النهائي الكبير',
    'الموسيقى', 'المؤثرات', 'اللغة', 'مفتوحة', 'مقفلة', 'إغلاق', 'حماس x2!', '+10ث (إعلان)', 'ممتاز!', 'فاتتك!'
  ],
  'zh-CN': [
    '疯狂大脑袋！', '脑袋们反击的游戏', '开始游戏', '关卡', '100图鉴', '设置', '继续', '重试', '下一关', '主页',
    '分数', '目标', '连击', '时间', '关卡', '巨型首领', '四洞巨型BOSS！', '胜利！', '它们在嘲笑你！', '新脑袋！',
    '快点！', '别碰！', '长按！', '按住！', '陷阱！', '护盾！', '棋盘旋转！', '洞口互换！', '倒立出现！',
    '哈哈没打中！', '太慢啦！', '略略略！', '哎呀！', '拜拜！',
    '游乐场', '疯狂花园', '复古海滩', '魔法马戏团', '疯狂厨房',
    '实验室', '海盗湾', '外太空', '皇家城堡', '终极盛典',
    '音乐', '音效', '语言', '已解锁', '未解锁', '关闭', '狂热x2！', '+10秒(广告)', '完美！', '失误！'
  ],
  'hi-IN': [
    'पागल सिर!', 'जब सिर लेते हैं बदला', 'खेलें', 'स्तर', 'एल्बम 100', 'सेटिंग्स', 'जारी रखें', 'फिर से', 'अगला स्तर', 'होम',
    'स्कोर', 'लक्ष्य', 'कॉम्बो', 'समय', 'स्तर', 'विशाल बॉस', '4-छेद बॉस!', 'जीत!', 'वे चिढ़ा रहे हैं!', 'नया सिर!',
    'टैप करें!', 'मत छूना!', 'दबाए रखें!', 'दबाए रखें!', 'जाल!', 'ढाल!', 'बोर्ड घूमा!', 'छेद बदले!', 'उल्टा!',
    'हाहा चूक गए!', 'बहुत धीमे!', 'चिढ़ाया!', 'उफ़!', 'बाय बाय!',
    'मेला', 'पागल बगीचा', 'रेट्रो बीच', 'सर्कस', 'पागल रसोई',
    'प्रयोगशाला', 'समुद्री डाकू', 'अंतरिक्ष', 'किला', 'ग्रैंड फिनाले',
    'संगीत', 'ध्वनि', 'भाषा', 'अनलॉक', 'लॉक', 'बंद करें', 'फ़ीवर x2!', '+10से (विज्ञापन)', 'बढ़िया!', 'चूक!'
  ],
  'ru-RU': [
    'БЕЗУМНЫЕ ГОЛОВЫ!', 'Игра, где головы мстят', 'ИГРАТЬ', 'УРОВНИ', 'АЛЬБОМ 100', 'НАСТРОЙКИ', 'ДАЛЕЕ', 'ЗАНОВО', 'СЛЕД. УРОВЕНЬ', 'МЕНЮ',
    'СЧЁТ', 'ЦЕЛЬ', 'КОМБО', 'ВРЕМЯ', 'УРОВЕНЬ', 'БОСС-ГИГАНТ', 'БОСС 4 ЛУНКИ!', 'ПОБЕДА!', 'ОНИ ДРАЗНЯТСЯ!', 'НОВАЯ ГОЛОВА!',
    'ЖМИ!', 'НЕ ТРОГАЙ!', 'ДЕРЖИ!', 'ДЕРЖИ!', 'ЛОВУШКА!', 'ЩИТ!', 'ПОВОРОТ ПОЛЯ!', 'ОБМЕН ЛУНОК!', 'ВВЕРХ НОГАМИ!',
    'ХАХА МИМО!', 'МЕДЛЕННО!', 'БЕ-БЕ!', 'УПС!', 'ПОКА!',
    'Ярмарка', 'Безумный сад', 'Ретро-пляж', 'Цирк', 'Бешеная кухня',
    'Лаборатория', 'Пираты', 'Космос', 'Замок', 'Гранд-финал',
    'Музыка', 'Звуки', 'Язык', 'Открыто', 'Закрыто', 'ЗАКРЫТЬ', 'ЛИХОРАДКА x2!', '+10с (РЕКЛАМА)', 'ИДЕАЛЬНО!', 'МИМО!'
  ],
  'nl-NL': [
    'GEKKE KOPPEN!', 'Het spel waar koppen terugslaan', 'SPELEN', 'LEVELS', 'ALBUM 100', 'OPTIES', 'VERDER', 'OPNIEUW', 'VOLGENDE', 'HOME',
    'SCORE', 'DOEL', 'COMBO', 'TIJD', 'LEVEL', 'REUZENBAAS', '4-GATEN BAAS!', 'GEWONNEN!', 'ZE LACHEN JE UIT!', 'NIEUWE KOP!',
    'TIK!', 'NIET TIKKEN!', 'HOUD VAST!', 'HOUD VAST!', 'VAL!', 'SCHILD!', 'BORD DRAAIT!', 'GATEN WISSELEN!', 'ONDERSTEBOVEN!',
    'HAHA MIS!', 'TE TRAAG!', 'PFF!', 'OEPS!', 'DOEI!',
    'Kermis', 'Gekke Tuin', 'Retro Strand', 'Circus', 'Gekke Keuken',
    'Laboratorium', 'Piraten', 'Ruimte', 'Kasteel', 'Grote Finale',
    'Muziek', 'Geluid', 'Taal', 'Ontgrendeld', 'Vergrendeld', 'SLUITEN', 'KOORTS x2!', '+10s (AD)', 'PERFECT!', 'MIS!'
  ],
  'pl-PL': [
    'SZALONE GŁOWY!', 'Gra, w której głowy się mszczą', 'GRAJ', 'POZIOMY', 'ALBUM 100', 'OPCJE', 'DALEJ', 'PONÓW', 'NASTĘPNY', 'START',
    'WYNIK', 'CEL', 'COMBO', 'CZAS', 'POZIOM', 'WIELKI BOSS', 'BOSS 4 DZIURY!', 'WYGRANA!', 'ŚMIEJĄ SIĘ Z CIEBIE!', 'NOWA GŁOWA!',
    'STUKNIJ!', 'NIE DOTYKAJ!', 'TRZYMAJ!', 'TRZYMAJ!', 'PUŁAPKA!', 'TARCZA!', 'OBRÓT PLANSZY!', 'ZAMIANA DZIUR!', 'DO GÓRY NOGAMI!',
    'HAHA PUDŁO!', 'ZA WOLNO!', 'BLE!', 'UPS!', 'PA PA!',
    'Wesołe Miasteczko', 'Szalony Ogród', 'Plaża Retro', 'Cyrk', 'Szalona Kuchnia',
    'Laboratorium', 'Piraci', 'Kosmos', 'Zamek', 'Wielki Finał',
    'Muzyka', 'Dźwięki', 'Język', 'Odblokowane', 'Zablokowane', 'ZAMKNIJ', 'GORĄCZKA x2!', '+10s (REKLAMA)', 'IDEALNIE!', 'PUDŁO!'
  ],
  'id': [
    'KEPALA GILA!', 'Game tempat kepala membalas', 'MAIN', 'LEVEL', 'ALBUM 100', 'PENGATURAN', 'LANJUT', 'ULANGI', 'BERIKUTNYA', 'BERANDA',
    'SKOR', 'TARGET', 'KOMBO', 'WAKTU', 'LEVEL', 'BOS RAKSASA', 'BOS 4 LUBANG!', 'MENANG!', 'MEREKA MENGEJEKMU!', 'KEPALA BARU!',
    'KETUK!', 'JANGAN KETUK!', 'TAHAN!', 'TAHAN!', 'JEBAKAN!', 'PERISAI!', 'PAPAN BERPUTAR!', 'LUBANG TUKAR!', 'TERBALIK!',
    'HAHA MELESET!', 'TERLALU LAMBAT!', 'WLEE!', 'UPS!', 'DADAH!',
    'Pasar Malam', 'Taman Gila', 'Pantai Retro', 'Sirkus', 'Dapur Gila',
    'Laboratorium', 'Bajak Laut', 'Luar Angkasa', 'Kastil', 'Grand Final',
    'Musik', 'Efek Suara', 'Bahasa', 'Terbuka', 'Terkunci', 'TUTUP', 'DEMAM x2!', '+10d (IKLAN)', 'SEMPURNA!', 'MELESET!'
  ],
  'th': [
    'หัวป่วนสุดฮา!', 'เกมที่เหล่าหัวจะเอาคืน', 'เล่น', 'ด่าน', 'อัลบั้ม 100', 'ตั้งค่า', 'ต่อ', 'ลองใหม่', 'ด่านถัดไป', 'หน้าหลัก',
    'คะแนน', 'เป้าหมาย', 'คอมโบ', 'เวลา', 'ด่าน', 'บอสยักษ์', 'บอส 4 หลุม!', 'ชนะแล้ว!', 'พวกมันล้อเลียนคุณ!', 'หัวใหม่!',
    'แตะ!', 'ห้ามแตะ!', 'กดค้าง!', 'ค้างไว้!', 'กับดัก!', 'โล่!', 'กระดานหมุน!', 'สลับหลุม!', 'กลับหัว!',
    'ฮ่าๆ พลาด!', 'ช้าจัง!', 'แบร่!', 'อุ๊ย!', 'บ๊ายบาย!',
    'งานวัดสนุก', 'สวนป่วน', 'ชายหาดย้อนยุค', 'คณะละครสัตว์', 'ครัวสุดป่วน',
    'ห้องทดลอง', 'โจรสลัด', 'อวกาศ', 'ปราสาท', 'รอบชิงสุดยอด',
    'ดนตรี', 'เสียงเอฟเฟกต์', 'ภาษา', 'ปลดล็อกแล้ว', 'ล็อก', 'ปิด', 'ฟีเวอร์ x2!', '+10วิ (โฆษณา)', 'ยอดเยี่ยม!', 'พลาด!'
  ],
  'vi': [
    'ĐẦU ĐIÊN LOẠN!', 'Trò chơi những cái đầu trả đũa', 'CHƠI', 'MÀN CHƠI', 'ALBUM 100', 'CÀI ĐẶT', 'TIẾP TỤC', 'CHƠI LẠI', 'MÀN TIẾP', 'TRANG CHỦ',
    'ĐIỂM', 'MỤC TIÊU', 'COMBO', 'THỜI GIAN', 'MÀN', 'TRÙM KHỔNG LỒ', 'TRÙM 4 LỖ!', 'CHIẾN THẮNG!', 'CHÚNG TRÊU BẠN!', 'ĐẦU MỚI!',
    'CHẠM!', 'ĐỪNG CHẠM!', 'GIỮ!', 'GIỮ CHẶT!', 'BẪY!', 'KHIÊN!', 'XOAY BÀN!', 'ĐỔI LỖ!', 'LỘN NGƯỢC!',
    'HAHA HỤT RỒI!', 'CHẬM QUÁ!', 'LÈO LÈO!', 'Ối!', 'TẠM BIỆT!',
    'Hội Chợ', 'Khu Vườn Điên', 'Bãi Biển Cổ', 'Rạp Xiếc', 'Bếp Náo Loạn',
    'Phòng Thí Nghiệm', 'Cướp Biển', 'Vũ Trụ', 'Lâu Đài', 'Đại Chung Kết',
    'Nhạc', 'Âm thanh', 'Ngôn ngữ', 'Đã mở', 'Chưa mở', 'ĐÓNG', 'SỐT x2!', '+10g (QC)', 'TUYỆT VỜI!', 'HỤT!'
  ],
  'sv-SE': [
    'GALNA HUVUDEN!', 'Spelet där huvudena hämnas', 'SPELA', 'NIVÅER', 'ALBUM 100', 'INSTÄLLNINGAR', 'FORTSÄTT', 'FÖRSÖK IGEN', 'NÄSTA', 'HEM',
    'POÄNG', 'MÅL', 'KOMBO', 'TID', 'NIVÅ', 'JÄTTEBOSS', '4-HÅLSBOSS!', 'SEGER!', 'DE HÅNAR DIG!', 'NYTT HUVUD!',
    'TRYCK!', 'TRYCK INTE!', 'HÅLL!', 'HÅLL KVAR!', 'FÄLLA!', 'SKÖLD!', 'BRÄDET VRIDS!', 'HÅLBYTEN!', 'UPP OCH NER!',
    'HAHA MISS!', 'FÖR LÅNGSAM!', 'BLÄ!', 'OJ!', 'HEJDÅ!',
    'Tivoli', 'Galen Trädgård', 'Retrostrand', 'Cirkus', 'Kaoskök',
    'Labb', 'Pirater', 'Rymden', 'Slott', 'Stor Final',
    'Musik', 'Ljudeffekter', 'Språk', 'Upplåsta', 'Låst', 'STÄNG', 'FEBER x2!', '+10s (ANNONS)', 'PERFEKT!', 'MISS!'
  ],
  'da-DK': [
    'SKØRE HOVEDER!', 'Spillet hvor hovederne tager hævn', 'SPIL', 'BANER', 'ALBUM 100', 'INDSTILLINGER', 'FORTSÆT', 'PRØV IGEN', 'NÆSTE', 'HJEM',
    'POINT', 'MÅL', 'KOMBO', 'TID', 'BANE', 'KÆMPEBOSS', '4-HULS BOSS!', 'SEJR!', 'DE DRILLER DIG!', 'NYT HOVED!',
    'TRYK!', 'TRYK IKKE!', 'HOLD!', 'HOLD FAST!', 'FÆLDE!', 'SKJOLD!', 'BRÆTTET DREJER!', 'HULSKIFT!', 'PÅ HOVEDET!',
    'HAHA FORBI!', 'FOR LANGSOM!', 'BØH!', 'UPS!', 'FARVEL!',
    'Tivoli', 'Skør Have', 'Retro Strand', 'Cirkus', 'Vildt Køkken',
    'Laboratorium', 'Pirater', 'Rummet', 'Slot', 'Stor Finale',
    'Musik', 'Lyde', 'Sprog', 'Låst op', 'Låst', 'LUK', 'FEBER x2!', '+10s (REKLAME)', 'PERFEKT!', 'FORBI!'
  ],
  'no-NO': [
    'GALE HODER!', 'Spillet der hodene tar hevn', 'SPILL', 'NIVÅER', 'ALBUM 100', 'INNSTILLINGER', 'FORTSETT', 'PRØV IGJEN', 'NESTE', 'HJEM',
    'POENG', 'MÅL', 'KOMBO', 'TID', 'NIVÅ', 'KJEMPEBOSS', '4-HULLS BOSS!', 'SEIER!', 'DE ERTER DEG!', 'NYTT HODE!',
    'TRYKK!', 'IKKE TRYKK!', 'HOLD!', 'HOLD!', 'FELLE!', 'SKJOLD!', 'BRETTET SNUR!', 'HULLBYTTE!', 'OPP NED!',
    'HAHA BOM!', 'FOR TREIG!', 'ÆDDA!', 'OPS!', 'HA DET!',
    'Tivoli', 'Gal Hage', 'Retrostrand', 'Sirkus', 'Galt Kjøkken',
    'Lab', 'Pirater', 'Verdensrommet', 'Slott', 'Stor Finale',
    'Musikk', 'Lyder', 'Språk', 'Låst opp', 'Låst', 'LUKK', 'FEBER x2!', '+10s (REKLAME)', 'PERFEKT!', 'BOM!'
  ],
  'fi-FI': [
    'HULLUT PÄÄT!', 'Peli jossa päät kostavat', 'PELAA', 'TASOT', 'ALBUMI 100', 'ASETUKSET', 'JATKA', 'UUDESTAAN', 'SEURAAVA', 'KOTI',
    'PISTEET', 'TAVOITE', 'KOMBO', 'AIKA', 'TASO', 'JÄTTIPOMO', '4-REIKÄPOMO!', 'VOITTO!', 'NE PILKKAAVAT SINUA!', 'UUSI PÄÄ!',
    'NAPAUTA!', 'ÄLÄ KOSKE!', 'PIDÄ!', 'PIDÄ!', 'ANSA!', 'KILPI!', 'LAUTA PYÖRII!', 'REIKÄVAIHTO!', 'YLÖSALAISIN!',
    'HAHA OHI!', 'LIIAN HIDAS!', 'LÄLLÄS!', 'HUPS!', 'HEIPPA!',
    'Huvipuisto', 'Hullu Puutarha', 'Retroranta', 'Sirkus', 'Kaaoskeittiö',
    'Laboratorio', 'Merirosvot', 'Avaruus', 'Linna', 'Suuri Finaali',
    'Musiikki', 'Äänet', 'Kieli', 'Avattu', 'Lukittu', 'SULJE', 'KUUME x2!', '+10s (MAINOS)', 'TÄYDELLINEN!', 'OHI!'
  ],
  'cs-CZ': [
    'ŠÍLENÉ HLAVY!', 'Hra, kde se hlavy mstí', 'HRÁT', 'ÚROVNĚ', 'ALBUM 100', 'NASTAVENÍ', 'POKRAČOVAT', 'ZNOVU', 'DALŠÍ', 'DOMŮ',
    'SKÓRE', 'CÍL', 'KOMBO', 'ČAS', 'ÚROVEŇ', 'OBŘÍ BOSS', 'BOSS 4 DÍRY!', 'VÍTĚZSTVÍ!', 'POSMÍVAJÍ SE TI!', 'NOVÁ HLAVA!',
    'ŤUKNI!', 'NEŤUKEJ!', 'DRŽ!', 'DRŽ!', 'PAST!', 'ŠTÍT!', 'DESKA SE TOČÍ!', 'VÝMĚNA DĚR!', 'VZHŮRU NOHAMA!',
    'HAHA VEDLE!', 'POMALU!', 'HEČ!', 'JÉJE!', 'AHOJ!',
    'Pouť', 'Šílená Zahrada', 'Retro Pláž', 'Cirkus', 'Bláznivá Kuchyně',
    'Laboratoř', 'Piráti', 'Vesmír', 'Hrad', 'Velké Finále',
    'Hudba', 'Zvuky', 'Jazyk', 'Odemčeno', 'Zamčeno', 'ZAVŘÍT', 'HOREČKA x2!', '+10s (REKLAMA)', 'PERFEKTNÍ!', 'VEDLE!'
  ],
  'hu-HU': [
    'ŐRÜLT FEJEK!', 'A játék, ahol a fejek visszavágnak', 'JÁTÉK', 'SZINTEK', 'ALBUM 100', 'BEÁLLÍTÁSOK', 'TOVÁBB', 'ÚJRA', 'KÖVETKEZŐ', 'FŐMENÜ',
    'PONT', 'CÉL', 'KOMBÓ', 'IDŐ', 'SZINT', 'ÓRIÁS FŐNÖK', '4 LYUKÚ FŐNÖK!', 'GYŐZELEM!', 'KINEVETNEK!', 'ÚJ FEJ!',
    'KOPP!', 'NE ÉRINTSD!', 'TARTSD!', 'TARTSD!', 'CSAPDA!', 'PAJZS!', 'TÁBLA FOROG!', 'LYUKCSERE!', 'FEJJEL LEFELÉ!',
    'HAHA MELLÉ!', 'TÚL LASSÚ!', 'BIBI!', 'HOPPÁ!', 'SZIA!',
    'Vidámpark', 'Őrült Kert', 'Retró Part', 'Cirkusz', 'Káosz Konyha',
    'Labor', 'Kalózok', 'Űr', 'Kastély', 'Nagy Finálé',
    'Zene', 'Hangok', 'Nyelv', 'Feloldva', 'Zárolva', 'BEZÁR', 'LÁZ x2!', '+10mp (REKLÁM)', 'TÖKÉLETES!', 'MELLÉ!'
  ],
  'ro': [
    'CAPETE NEBUNE!', 'Jocul unde capetele se răzbună', 'JOACĂ', 'NIVELURI', 'ALBUM 100', 'SETĂRI', 'CONTINUĂ', 'DIN NOU', 'URMĂTORUL', 'ACASĂ',
    'SCOR', 'ȚINTĂ', 'COMBO', 'TIMP', 'NIVEL', 'ȘEF URIAS', 'ȘEF 4 GĂURI!', 'VICTORIE!', 'RÂD DE TINE!', 'CAP NOU!',
    'APASĂ!', 'NU APĂSA!', 'ȚINE!', 'ȚINE!', 'CAPCANĂ!', 'SCUT!', 'TABLA SE ROTEȘTE!', 'SCHIMB DE GĂURI!', 'CU SUSUL ÎN JOS!',
    'HAHA RATAT!', 'PREA ÎNCET!', 'HÎH!', 'UPS!', 'PA PA!',
    'Bâlci', 'Grădina Nebună', 'Plaja Retro', 'Circ', 'Bucătăria Nebună',
    'Laborator', 'Pirați', 'Spațiu', 'Castel', 'Marea Finală',
    'Muzică', 'Sunete', 'Limbă', 'Deblocate', 'Blocat', 'ÎNCHIDE', 'FEBRĂ x2!', '+10s (RECLAMĂ)', 'PERFECT!', 'RATAT!'
  ],
  'sk': [
    'ŠIALENÉ HLAVY!', 'Hra, kde sa hlavy pomstia', 'HRAŤ', 'ÚROVNE', 'ALBUM 100', 'NASTAVENIA', 'POKRAČOVAŤ', 'ZNOVA', 'ĎALŠlogique', 'DOMOV',
    'SKÓRE', 'CIEĽ', 'KOMBO', 'ČAS', 'ÚROVEŇ', 'OBRÍ BOSS', 'BOSS 4 DIERY!', 'VÍŤAZSTVÍ!', 'SMEJÚ SA TI!', 'NOVÁ HLAVA!',
    'ŤUKNI!', 'NEŤUKAJ!', 'DRŽ!', 'DRŽ!', 'PASCA!', 'ŠTÍT!', 'DOSKA SA TOČÍ!', 'VÝMENA DIER!', 'HORE NOHAMI!',
    'HAHA VEDĽA!', 'POMALY!', 'HEČ!', 'OPS!', 'AHOJ!',
    'Jarmok', 'Šialená Záhrada', 'Retro Pláž', 'Cirkus', 'Bláznivá Kuchyňa',
    'Laboratórium', 'Piráti', 'Vesmír', 'Hrad', 'Veľké Finále',
    'Hudba', 'Zvuky', 'Jazyk', 'Odomknuté', 'Zamknuté', 'ZAVRIEŤ', 'HORÚČKA x2!', '+10s (REKLAMA)', 'PERFEKTNÉ!', 'VEDĽA!'
  ],
  'iw-IL': [
    'ראשים מטורפים!', 'המשחק שבו הראשים נוקמים', 'שחק', 'שלבים', 'אלבום 100', 'הגדרות', 'המשך', 'נסה שוב', 'השלב הבא', 'בית',
    'ניקוד', 'יעד', 'קומבו', 'זמן', 'שלב', 'בוס ענק', 'בוס 4 חורים!', 'ניצחון!', 'הם צוחקים עליך!', 'ראש חדש!',
    'הקש!', 'אל תגע!', 'החזק!', 'החזק!', 'מלכודת!', 'מגן!', 'הלוח מסתובב!', 'החלפת חורים!', 'הפוך!',
    'חהחה פספסת!', 'איטי מדי!', 'נה נה!', 'אופס!', 'ביי ביי!',
    'לונה פארק', 'גן משוגע', 'חוף רטרו', 'קרקס', 'מטבח מטורף',
    'מעבדה', 'פיראטים', 'חלל', 'טירה', 'הגמר הגדול',
    'מוזיקה', 'אפקטים', 'שפה', 'פתוחים', 'נעול', 'סגור', 'טירוף x2!', '+10ש (מודעה)', 'מושלם!', 'פספוס!'
  ],
  'uk': [
    'ШАЛЕНІ ГОЛОВИ!', 'Гра, де голови мстяться', 'ГРАТИ', 'РІВНІ', 'АЛЬБОМ 100', 'НАЛАШТУВАННЯ', 'ДАЛІ', 'ЗНОВУ', 'НАСТ. РІВЕНЬ', 'МЕНЮ',
    'РАХУНОК', 'МЕТА', 'КОМБО', 'ЧАС', 'РІВЕНЬ', 'БОС-ГІГАНТ', 'БОС 4 ЛУНКИ!', 'ПЕРЕМОГА!', 'ВОНИ КЕПКУЮТЬ!', 'НОВА ГОЛОВА!',
    'ТИСНИ!', 'НЕ ЧІПАЙ!', 'ТРИМАЙ!', 'ТРИМАЙ!', 'ПАСТКА!', 'ЩИТ!', 'ПОВОРОТ ПОЛЯ!', 'ОБМІН ЛУНОК!', 'ДОГОРИ ДРИҐОМ!',
    'ХАХА МИМО!', 'ПОВІЛЬНО!', 'БЕ-БЕ!', 'ОЙ!', 'БУВАЙ!',
    'Ярмарок', 'Шалений Сад', 'Ретро-Пляж', 'Цирк', 'Шалена Кухня',
    'Лабораторія', 'Пірати', 'Космос', 'Замок', 'Гранд-Фінал',
    'Музика', 'Звуки', 'Мова', 'Відкрито', 'Закрито', 'ЗАКРИТИ', 'ЛИХОМАНКА x2!', '+10с (РЕКЛАМА)', 'ІДЕАЛЬНО!', 'МИМО!'
  ],
  'el-GR': [
    'ΤΡΕΛΑ ΚΕΦΑΛΙΑ!', 'Το παιχνίδι όπου τα κεφάλια εκδικούνται', 'ΠΑΙΞΕ', 'ΕΠΙΠΕΔΑ', 'ΑΛΜΠΟΥΜ 100', 'ΡΥΘΜΙΣΕΙΣ', 'ΣΥΝΕΧΕΙΑ', 'ΞΑΝΑ', 'ΕΠΟΜΕΝΟ', 'ΑΡΧΙΚΗ',
    'ΣΚΟΡ', 'ΣΤΟΧΟΣ', 'ΚΟΜΠΟ', 'ΧΡΟΝΟΣ', 'ΕΠΙΠΕΔΟ', 'ΓΙΓΑΣ BOSS', 'BOSS 4 ΤΡΥΠΕΣ!', 'ΝΙΚΗ!', 'ΣΕ ΚΟΡΟΪΔΕΥΟΥΝ!', 'ΝΕΟ ΚΕΦΑΛΙ!',
    'ΧΤΥΠΑ!', 'ΜΗΝ ΑΓΓΙΞΕΙΣ!', 'ΚΡΑΤΑ!', 'ΚΡΑΤΑ!', 'ΠΑΓΙΔΑ!', 'ΑΣΠΙΔΑ!', 'ΠΕΡΙΣΤΡΟΦΗ!', 'ΑΛΛΑΓΗ ΤΡΥΠΩΝ!', 'ΑΝΑΠΟΔΑ!',
    'ΧΑΧΑ ΑΣΤΟΧΙΑ!', 'ΠΟΛΥ ΑΡΓΟΣ!', 'ΜΠΛΕΧ!', 'ΟΥΨ!', 'ΓΕΙΑ!',
    'Λούνα Παρκ', 'Τρελός Κήπος', 'Ρετρό Παραλία', 'Τσίρκο', 'Τρελή Κουζίνα',
    'Εργαστήριο', 'Πειρατές', 'Διάστημα', 'Κάστρο', 'Μεγάλος Τελικός',
    'Μουσική', 'Ήχοι', 'Γλώσσα', 'Ξεκλείδωτα', 'Κλειδωμένο', 'ΚΛΕΙΣΕ', 'ΠΥΡΕΤΟΣ x2!', '+10δ (ΔΙΑΦΗΜΙΣΗ)', 'ΤΕΛΕΙΑ!', 'ΑΣΤΟΧΙΑ!'
  ],
  'zh-TW': [
    '瘋狂大腦袋！', '腦袋們反擊的遊戲', '開始遊戲', '關卡', '100圖鑑', '設定', '繼續', '重試', '下一關', '首頁',
    '分數', '目標', '連擊', '時間', '關卡', '巨型首領', '四洞巨型BOSS！', '勝利！', '牠們在嘲笑你！', '新腦袋！',
    '快點！', '別碰！', '長按！', '按住！', '陷阱！', '護盾！', '棋盤旋轉！', '洞口互換！', '倒立出現！',
    '哈哈沒打中！', '太慢啦！', '略略略！', '哎呀！', '掰掰！',
    '遊樂園', '瘋狂花園', '復古海灘', '魔法馬戲團', '瘋狂廚房',
    '實驗室', '海盜灣', '外太空', '皇家城堡', '終極盛典',
    '音樂', '音效', '語言', '已解鎖', '未解鎖', '關閉', '狂熱x2！', '+10秒(廣告)', '完美！', '失誤！'
  ]
};

// Clés V3 : Missions de têtes, Chrono strict, 5 Vies dès niveau 5, Découvrir nos autres applications (31 langues complètes)
const V3_KEYS = [
  'discoverApps', 'missionTitle', 'missionComplete', 'missionGo', 'noBombLabel',
  'bombFailed', 'timeUp', 'livesTitle', 'outOfLives', 'nextLifeIn',
  'unlimitedActive', 'dailyGift30m', 'dailyGiftClaimed', 'buyLifeCoins', 'buyUnlimited2h',
  'watchAdLife', 'notEnoughCoins', 'coins', 'livesFreeNote', 'tapToStart'
];

const V3_PACKS = {
  'fr-FR': [
    'Découvrir nos autres applications', 'MISSION DU NIVEAU', 'MISSION RÉUSSIE !', 'C’EST PARTI !', '0 BOMBE',
    'BOMBE TOUCHÉE !', 'TEMPS ÉCOULÉ !', 'VIES', 'PLUS DE VIES !', 'Prochaine vie',
    'VIES INFINIES', 'Cadeau du jour : 30 min ∞', 'Cadeau pris aujourd’hui', '+1 Vie (100 pièces)', 'Pass 2 h ∞ (350 pièces)',
    '+1 Vie (Pub)', 'Pas assez de pièces !', 'PIÈCES', 'Niveaux 1–4 : vies libres', 'TOUCHE POUR JOUER'
  ],
  'en-US': [
    'Discover our other apps', 'LEVEL MISSION', 'MISSION COMPLETE!', 'LET’S GO!', '0 BOMBS',
    'BOMB HIT!', 'TIME’S UP!', 'LIVES', 'OUT OF LIVES!', 'Next life',
    'UNLIMITED LIVES', 'Daily Gift: 30 min ∞', 'Gift claimed today', '+1 Life (100 coins)', '2h ∞ Pass (350 coins)',
    '+1 Life (Ad)', 'Not enough coins!', 'COINS', 'Levels 1–4: free lives', 'TAP TO START'
  ],
  'es-ES': [
    'Descubre nuestras otras apps', 'MISIÓN DEL NIVEL', '¡MISIÓN CUMPLIDA!', '¡VAMOS!', '0 BOMBAS',
    '¡BOMBA TOCADA!', '¡TIEMPO AGOTADO!', 'VIDAS', '¡SIN VIDAS!', 'Próxima vida',
    'VIDAS INFINITAS', 'Regalo diario: 30 min ∞', 'Regalo ya cobrado hoy', '+1 Vida (100 monedas)', 'Pase 2 h ∞ (350 monedas)',
    '+1 Vida (Anuncio)', '¡Faltan monedas!', 'MONEDAS', 'Niveles 1–4: vidas libres', 'TOCA PARA EMPEZAR'
  ],
  'ja-JP': [
    '他のアプリを見る', 'レベルミッション', 'ミッション達成！', 'スタート！', '爆弾 0',
    '爆弾に当たった！', 'タイムアップ！', 'ライフ', 'ライフ切れ！', '次のライフまで',
    'ライフ無限', '本日のギフト：30分 ∞', '本日受取済み', '+1ライフ (100コイン)', '2時間∞パス (350コイン)',
    '+1ライフ (広告)', 'コインが足りません！', 'コイン', 'レベル1–4：ライフ消費なし', 'タップして開始'
  ],
  'ko-KR': [
    '다른 앱 둘러보기', '레벨 미션', '미션 완료!', '출발!', '폭탄 0',
    '폭탄 터짐!', '시간 초과!', '하트', '하트 부족!', '다음 하트',
    '무제한 하트', '오늘의 선물: 30분 ∞', '오늘 수령 완료', '+1 하트 (100 코인)', '2시간 ∞ 패스 (350 코인)',
    '+1 하트 (광고)', '코인이 부족해요!', '코인', '레벨 1–4: 하트 무료', '터치해서 시작'
  ],
  'de-DE': [
    'Weitere Apps entdecken', 'LEVEL-MISSION', 'MISSION ERFÜLLT!', 'LOS GEHT’S!', '0 BOMBEN',
    'BOMBE GETROFFEN!', 'ZEIT ABGELAUFEN!', 'LEBEN', 'KEINE LEBEN MEHR!', 'Nächstes Leben',
    'UNENDLICH LEBEN', 'Tagesgeschenk: 30 Min ∞', 'Heute schon abgeholt', '+1 Leben (100 Münzen)', '2h ∞ Pass (350 Münzen)',
    '+1 Leben (Werbung)', 'Nicht genug Münzen!', 'MÜNZEN', 'Level 1–4: freie Leben', 'TIPPEN ZUM STARTEN'
  ],
  'it-IT': [
    'Scopri le nostre altre app', 'MISSIONE LIVELLO', 'MISSIONE COMPIUTA!', 'SI PARTE!', '0 BOMBE',
    'BOMBA COLPITA!', 'TEMPO SCADUTO!', 'VITE', 'VITE ESAURITE!', 'Prossima vita',
    'VITE INFINITE', 'Regalo del giorno: 30 min ∞', 'Regalo già ritirato oggi', '+1 Vita (100 monete)', 'Pass 2 h ∞ (350 monete)',
    '+1 Vita (Spot)', 'Monete insufficienti!', 'MONETE', 'Livelli 1–4: vite libere', 'TOCCA PER INIZIARE'
  ],
  'tr-TR': [
    'Diğer uygulamalarımızı keşfet', 'SEVİYE GÖREVİ', 'GÖREV TAMAMLANDI!', 'BAŞLA!', '0 BOMBA',
    'BOMBAYA DOKUNDUN!', 'SÜRE DOLDU!', 'CANLAR', 'CANIN BİTTİ!', 'Sonraki can',
    'SINIRSIZ CAN', 'Günlük Hediye: 30 dk ∞', 'Bugün alındı', '+1 Can (100 altın)', '2 sa ∞ Kartı (350 altın)',
    '+1 Can (Reklam)', 'Yeterli altın yok!', 'ALTIN', 'Seviye 1–4: sınırsız', 'BAŞLAMAK İÇİN DOKUN'
  ],
  'pt-BR': [
    'Descubra nossos outros apps', 'MISSÃO DA FASE', 'MISSÃO CONCLUÍDA!', 'VAMOS LÁ!', '0 BOMBAS',
    'BOMBA ATINGIDA!', 'TEMPO ESGOTADO!', 'VIDAS', 'SEM VIDAS!', 'Próxima vida',
    'VIDAS INFINITAS', 'Presente diário: 30 min ∞', 'Presente já resgatado hoje', '+1 Vida (100 moedas)', 'Passe 2 h ∞ (350 moedas)',
    '+1 Vida (Anúncio)', 'Moedas insuficientes!', 'MOEDAS', 'Fases 1–4: vidas livres', 'TOQUE PARA JOGAR'
  ],
  'es-419': [
    'Descubre nuestras otras apps', 'MISIÓN DEL NIVEL', '¡MISIÓN COMPLETA!', '¡A JUGAR!', '0 BOMBAS',
    '¡BOMBA TOCADA!', '¡SE ACABÓ EL TIEMPO!', 'VIDAS', '¡SIN VIDAS!', 'Próxima vida',
    'VIDAS INFINITAS', 'Regalo diario: 30 min ∞', 'Ya reclamado hoy', '+1 Vida (100 monedas)', 'Pase 2 h ∞ (350 monedas)',
    '+1 Vida (Video)', '¡No hay suficientes monedas!', 'MONEDAS', 'Niveles 1–4: vidas libres', 'TOCA PARA EMPEZAR'
  ],
  'ar': [
    'اكتشف تطبيقاتنا الأخرى', 'مهمة المستوى', 'تمت المهمة!', 'هيا بنا!', '0 قنابل',
    'أصبت قنبلة!', 'انتهى الوقت!', 'الأرواح', 'نفدت الأرواح!', 'الروح التالية',
    'أرواح لا نهائية', 'هدية اليوم: 30 د ∞', 'تم استلام الهدية اليوم', '+1 روح (100 عملة)', 'تذكرة 2 س ∞ (350 عملة)',
    '+1 روح (إعلان)', 'العملات غير كافية!', 'عملات', 'المستويات 1–4: لعب حر', 'اضغط للبدء'
  ],
  'zh-CN': [
    '探索我们的其他应用', '关卡任务', '任务完成！', '出发！', '0 炸弹',
    '点到炸弹了！', '时间到！', '生命值', '生命耗尽！', '下一颗心',
    '无限生命', '每日礼物：30分钟 ∞', '今日已领取', '+1生命 (100金币)', '2小时∞通行证 (350金币)',
    '+1生命 (广告)', '金币不足！', '金币', '第1–4关：不扣生命', '点击开始'
  ],
  'hi-IN': [
    'हमारे अन्य ऐप्स देखें', 'स्तर का मिशन', 'मिशन पूरा हुआ!', 'चलो शुरू करें!', '0 बम',
    'बम फट गया!', 'समय समाप्त!', 'जीवन', 'जीवन समाप्त!', 'अगला जीवन',
    'असीमित जीवन', 'दैनिक उपहार: 30 मि ∞', 'आज का उपहार मिल गया', '+1 जीवन (100 सिक्के)', '2 घंटे ∞ पास (350 सिक्के)',
    '+1 जीवन (विज्ञापन)', 'पर्याप्त सिक्के नहीं!', 'सिक्के', 'स्तर 1–4: मुफ़्त जीवन', 'शुरू करने के लिए टैप करें'
  ],
  'ru-RU': [
    'Другие наши приложения', 'МИССИЯ УРОВНЯ', 'МИССИЯ ВЫПОЛНЕНА!', 'ПОЕХАЛИ!', '0 БОМБ',
    'ЗАДЕТА БОМБА!', 'ВРЕМЯ ВЫШЛО!', 'ЖИЗНИ', 'НЕТ ЖИЗНЕЙ!', 'Следующая жизнь',
    'БЕЗЛИМИТ ЖИЗНЕЙ', 'Подарок дня: 30 мин ∞', 'Подарок уже получен', '+1 жизнь (100 монет)', 'Пропуск 2 ч ∞ (350 монет)',
    '+1 жизнь (Реклама)', 'Недостаточно монет!', 'МОНЕТЫ', 'Уровни 1–4: без потери жизней', 'НАЖМИ ДЛЯ СТАРТА'
  ],
  'nl-NL': [
    'Ontdek onze andere apps', 'LEVELMISSIE', 'MISSIE VOLTOOID!', 'DAAR GAAN WE!', '0 BOMMEN',
    'BOM GERAAKT!', 'TIJD IS OP!', 'LEVENS', 'GEEN LEVENS MEER!', 'Volgend leven',
    'ONEINDIG LEVENS', 'Dagcadeau: 30 min ∞', 'Vandaag al geclaimd', '+1 Leven (100 munten)', '2u ∞ Pas (350 munten)',
    '+1 Leven (Ad)', 'Niet genoeg munten!', 'MUNTEN', 'Levels 1–4: gratis levens', 'TIK OM TE STARTEN'
  ],
  'pl-PL': [
    'Odkryj nasze inne aplikacje', 'MISJA POZIOMU', 'MISJA UKOŃCZONA!', 'ZACZYNAMY!', '0 BOMB',
    'TRAFIONA BOMBA!', 'CZAS MINĄŁ!', 'ŻYCIA', 'BRAK ŻYĆ!', 'Następne życie',
    'NIESKOŃCZONE ŻYCIA', 'Prezent dnia: 30 min ∞', 'Odebrano dzisiaj', '+1 Życie (100 monet)', 'Karnet 2h ∞ (350 monet)',
    '+1 Życie (Reklama)', 'Za mało monet!', 'MONETY', 'Poziomy 1–4: darmowe życia', 'STUKNIJ, ABY ZACZĄĆ'
  ],
  'id': [
    'Temukan aplikasi kami lainnya', 'MISI LEVEL', 'MISI SELESAI!', 'AYO MULAI!', '0 BOM',
    'TERKENA BOM!', 'WAKTU HABIS!', 'NYAWA', 'NYAWA HABIS!', 'Nyawa berikutnya',
    'NYAWA TAK TERBATAS', 'Hadiah Harian: 30 mnt ∞', 'Sudah diklaim hari ini', '+1 Nyawa (100 koin)', 'Tiket 2j ∞ (350 koin)',
    '+1 Nyawa (Iklan)', 'Koin tidak cukup!', 'KOIN', 'Level 1–4: nyawa bebas', 'KETUK UNTUK MULAI'
  ],
  'th': [
    'ค้นพบแอปอื่นๆ ของเรา', 'ภารกิจประจำด่าน', 'ภารกิจสำเร็จ!', 'ลุยเลย!', '0 ระเบิด',
    'โดนระเบิด!', 'หมดเวลา!', 'หัวใจ', 'หัวใจหมดแล้ว!', 'หัวใจถัดไป',
    'หัวใจไม่จำกัด', 'ของขวัญวันนี้: 30 นาที ∞', 'รับแล้ววันนี้', '+1 หัวใจ (100 เหรียญ)', 'บัตร 2 ชม. ∞ (350 เหรียญ)',
    '+1 หัวใจ (โฆษณา)', 'เหรียญไม่พอ!', 'เหรียญ', 'ด่าน 1–4: เล่นฟรีไม่เสียหัวใจ', 'แตะเพื่อเริ่ม'
  ],
  'vi': [
    'Khám phá các ứng dụng khác', 'NHIỆM VỤ MÀN CHƠI', 'HOÀN THÀNH NHIỆM VỤ!', 'BẮT ĐẦU THÔI!', '0 BOM',
    'CHẠM PHẢI BOM!', 'HẾT GIỜ!', 'MẠNG', 'HẾT MẠNG!', 'Mạng tiếp theo',
    'MẠNG VÔ HẠN', 'Quà hằng ngày: 30 phút ∞', 'Đã nhận hôm nay', '+1 Mạng (100 xu)', 'Vé 2 giờ ∞ (350 xu)',
    '+1 Mạng (QC)', 'Không đủ xu!', 'XU', 'Màn 1–4: không mất mạng', 'CHẠM ĐỂ BẮT ĐẦU'
  ],
  'sv-SE': [
    'Upptäck våra andra appar', 'NIVÅUPPDRAG', 'UPPDRAG SLUTFÖRT!', 'NU KÖR VI!', '0 BOMBER',
    'BOMB TRÄFFAD!', 'TIDEN ÄR UTE!', 'LIV', 'SLUT PÅ LIV!', 'Nästa liv',
    'OÄNDLIGA LIV', 'Dagens gåva: 30 min ∞', 'Hämtad idag', '+1 Liv (100 mynt)', '2h ∞ Pass (350 mynt)',
    '+1 Liv (Annons)', 'Inte tillräckligt med mynt!', 'MYNT', 'Nivå 1–4: fria liv', 'TRYCK FÖR ATT STARTA'
  ],
  'da-DK': [
    'Opdag vores andre apps', 'BANEMISSION', 'MISSION FULDFØRT!', 'SÅ KØRER VI!', '0 BOMBER',
    'BOMBE RAMT!', 'TIDEN ER UDLØBET!', 'LIV', 'IKKE FLERE LIV!', 'Næste liv',
    'UENDELIGE LIV', 'Dagens gave: 30 min ∞', 'Hentet i dag', '+1 Liv (100 mønter)', '2t ∞ Pas (350 mønter)',
    '+1 Liv (Reklame)', 'Ikke nok mønter!', 'MØNTER', 'Bane 1–4: frie liv', 'TRYK FOR AT STARTE'
  ],
  'no-NO': [
    'Oppdag våre andre apper', 'NIVÅOPPDRAG', 'OPPDRAG FULLFØRT!', 'LA OSS KJØRE!', '0 BOMBER',
    'BOMBE TRUFFET!', 'TIDEN ER UTE!', 'LIV', 'TOM FOR LIV!', 'Neste liv',
    'UENDELIGE LIV', 'Dagens gave: 30 min ∞', 'Hentet i dag', '+1 Liv (100 mynter)', '2t ∞ Pass (350 mynter)',
    '+1 Liv (Reklame)', 'Ikke nok mynter!', 'MYNTER', 'Nivå 1–4: frie liv', 'TRYKK FOR Å STARTE'
  ],
  'fi-FI': [
    'Tutustu muihin sovelluksiimme', 'TASON TEHTÄVÄ', 'TEHTÄVÄ SUORITETTU!', 'MENOKSI!', '0 POMMIA',
    'OSUIT POMMIIN!', 'AIKA LOPPUI!', 'ELÄMÄT', 'ELÄMÄT LOPPU!', 'Seuraava elämä',
    'RAJATTOMAT ELÄMÄT', 'Päivän lahja: 30 min ∞', 'Lunastettu tänään', '+1 Elämä (100 kolikkoa)', '2h ∞ Passi (350 kolikkoa)',
    '+1 Elämä (Mainos)', 'Ei tarpeeksi kolikoita!', 'KOLIKOT', 'Tasot 1–4: vapaat elämät', 'NAPAUTA ALOITTAAKSESI'
  ],
  'cs-CZ': [
    'Objevte naše další aplikace', 'MISE ÚROVNĚ', 'MISE SPLNĚNA!', 'JDEME NA TO!', '0 BOMB',
    'ZÁSAH BOMBY!', 'ČAS VYPRŠEL!', 'ŽIVOTY', 'ŽÁDNÉ ŽIVOTY!', 'Další život',
    'NEKONEČNÉ ŽIVOTY', 'Denní dárek: 30 min ∞', 'Dnes vyzvednuto', '+1 Život (100 mincí)', 'Pass 2 h ∞ (350 mincí)',
    '+1 Život (Reklama)', 'Nedostatek mincí!', 'MINCE', 'Úrovně 1–4: životy zdarma', 'ŤUKNI PRO START'
  ],
  'hu-HU': [
    'Fedezd fel többi alkalmazásunkat', 'SZINT KÜLDETÉS', 'KÜLDETÉS TELJESÍTVE!', 'RAJT!', '0 BOMBA',
    'BOMBA TALÁLAT!', 'LEJÁRT AZ IDŐ!', 'ÉLETEK', 'NINCS TÖBB ÉLET!', 'Következő élet',
    'VÉGTELEN ÉLET', 'Napi ajándék: 30 perc ∞', 'Ma már felvéve', '+1 Élet (100 érme)', '2 óra ∞ Bérlet (350 érme)',
    '+1 Élet (Reklám)', 'Nincs elég érme!', 'ÉRMÉK', '1–4. szint: szabad játék', 'KOPP A KEZDÉSHEZ'
  ],
  'ro': [
    'Descoperă celelalte aplicații ale noastre', 'MISIUNEA NIVELULUI', 'MISIUNE ÎNDEPLINITĂ!', 'SĂ ÎNCEPEM!', '0 BOMBE',
    'BOMBĂ ATINSĂ!', 'TIMPUL A EXPIRAT!', 'VIEȚI', 'FĂRĂ VIEȚI!', 'Următoarea viață',
    'VIEȚI NELIMITATE', 'Cadoul zilei: 30 min ∞', 'Revendicat azi', '+1 Viață (100 monede)', 'Abonament 2 h ∞ (350 monede)',
    '+1 Viață (Reclamă)', 'Monede insuficiente!', 'MONEDE', 'Niveluri 1–4: vieți libere', 'APASĂ PENTRU START'
  ],
  'sk': [
    'Objavte naše ďalšie aplikácie', 'MISIA ÚROVNE', 'MISIA SPLNENÁ!', 'POĎME NA TO!', '0 BÔMB',
    'ZÁSAH BOMBY!', 'ČAS VYPRŠAL!', 'ŽIVOTY', 'ŽIADNE ŽIVOTY!', 'Ďalší život',
    'NEKONEČNÉ ŽIVOTY', 'Denný darček: 30 min ∞', 'Dnes vyzdvihnuté', '+1 Život (100 mincí)', 'Pass 2 h ∞ (350 mincí)',
    '+1 Život (Reklama)', 'Nedostatok mincí!', 'MINCE', 'Úrovne 1–4: životy zadarmo', 'ŤUKNI PRE ŠTART'
  ],
  'iw-IL': [
    'גלו את האפליקציות הנוספות שלנו', 'משימת השלב', 'המשימה הושלמה!', 'קדימה!', '0 פצצות',
    'פגעת בפצצה!', 'נגמר הזמן!', 'חיים', 'נגמרו החיים!', 'החיים הבאים',
    'חיים ללא הגבלה', 'מתנת היום: 30 דק׳ ∞', 'נאספה היום', '+1 חיים (100 מטבעות)', 'כרטיס 2 ש׳ ∞ (350 מטבעות)',
    '+1 חיים (מודעה)', 'אין מספיק מטבעות!', 'מטבעות', 'שלבים 1–4: ללא איבוד חיים', 'הקש להתחלה'
  ],
  'uk': [
    'Відкрийте інші наші додатки', 'МІСІЯ РІВНЯ', 'МІСІЮ ВИКОНАНО!', 'ПОЇХАЛИ!', '0 БОМБ',
    'БОМБУ ЗАЧЕПЛЕНО!', 'ЧАС ВИЧЕРПАНО!', 'ЖИТТЯ', 'НЕМАЄ ЖИТТІВ!', 'Наступне життя',
    'БЕЗЛІМІТ ЖИТТІВ', 'Подарунок дня: 30 хв ∞', 'Уже отримано сьогодні', '+1 життя (100 монет)', 'Перепустка 2 г ∞ (350 монет)',
    '+1 життя (Реклама)', 'Недостатньо монет!', 'МОНЕТИ', 'Рівні 1–4: вільна гра', 'НАТИСНИ ДЛЯ СТАРТУ'
  ],
  'el-GR': [
    'Ανακαλύψτε τις άλλες εφαρμογές μας', 'ΑΠΟΣΤΟΛΗ ΕΠΙΠΕΔΟΥ', 'ΕΠΙΤΥΧΗΣ ΑΠΟΣΤΟΛΗ!', 'ΠΑΜΕ!', '0 ΒΟΜΒΕΣ',
    'ΧΤΥΠΗΣΕΣ ΒΟΜΒΑ!', 'ΤΕΛΟΣ ΧΡΟΝΟΥ!', 'ΖΩΕΣ', 'ΤΕΛΟΣ ΖΩΩΝ!', 'Επόμενη ζωή',
    'ΑΠΕΡΙΟΡΙΣΤΕΣ ΖΩΕΣ', 'Δώρο ημέρας: 30 λ ∞', 'Ελήφθη σήμερα', '+1 Ζωή (100 νομίσματα)', 'Πάσο 2 ώ ∞ (350 νομίσματα)',
    '+1 Ζωή (Διαφήμιση)', 'Δεν φτάνουν τα νομίσματα!', 'ΝΟΜΙΣΜΑΤΑ', 'Επίπεδα 1–4: ελεύθερες ζωές', 'ΠΑΤΑ ΓΙΑ ΕΝΑΡΞΗ'
  ],
  'zh-TW': [
    '探索我們的其他應用程式', '關卡任務', '任務完成！', '出發！', '0 炸彈',
    '點到炸彈了！', '時間到！', '生命值', '生命耗盡！', '下一顆心',
    '無限生命', '每日禮物：30分鐘 ∞', '今日已領取', '+1生命 (100金幣)', '2小時∞通行證 (350金幣)',
    '+1生命 (廣告)', '金幣不足！', '金幣', '第1–4關：不扣生命', '點擊開始'
  ]
};

// V4 (passe Claude 07/12) : interrupteurs Options + rareté des têtes (l'Album ne montre plus de nom anglais)
const V4_KEYS = ['optOn', 'optOff', 'rarity_common', 'rarity_rare', 'rarity_epic', 'rarity_legendary', 'rarity_boss'];
const V4_PACKS = {
  'fr-FR': ['OUI', 'NON', 'Commune', 'Rare', 'Épique', 'Légendaire', 'Boss'],
  'en-US': ['ON', 'OFF', 'Common', 'Rare', 'Epic', 'Legendary', 'Boss'],
  'es-ES': ['SÍ', 'NO', 'Común', 'Rara', 'Épica', 'Legendaria', 'Jefe'],
  'ja-JP': ['オン', 'オフ', 'ノーマル', 'レア', 'エピック', 'レジェンド', 'ボス'],
  'ko-KR': ['켜짐', '꺼짐', '일반', '레어', '에픽', '전설', '보스'],
  'de-DE': ['AN', 'AUS', 'Gewöhnlich', 'Selten', 'Episch', 'Legendär', 'Boss'],
  'it-IT': ['SÌ', 'NO', 'Comune', 'Rara', 'Epica', 'Leggendaria', 'Boss'],
  'tr-TR': ['AÇIK', 'KAPALI', 'Sıradan', 'Nadir', 'Destansı', 'Efsanevi', 'Boss'],
  'pt-BR': ['SIM', 'NÃO', 'Comum', 'Rara', 'Épica', 'Lendária', 'Chefe'],
  'es-419': ['SÍ', 'NO', 'Común', 'Rara', 'Épica', 'Legendaria', 'Jefe'],
  'ar': ['تشغيل', 'إيقاف', 'عادية', 'نادرة', 'ملحمية', 'أسطورية', 'زعيم'],
  'zh-CN': ['开', '关', '普通', '稀有', '史诗', '传说', '首领'],
  'hi-IN': ['चालू', 'बंद', 'सामान्य', 'दुर्लभ', 'महाकाव्य', 'पौराणिक', 'बॉस'],
  'ru-RU': ['ВКЛ', 'ВЫКЛ', 'Обычная', 'Редкая', 'Эпическая', 'Легендарная', 'Босс'],
  'nl-NL': ['AAN', 'UIT', 'Gewoon', 'Zeldzaam', 'Episch', 'Legendarisch', 'Baas'],
  'pl-PL': ['WŁ.', 'WYŁ.', 'Zwykła', 'Rzadka', 'Epicka', 'Legendarna', 'Boss'],
  'id': ['NYALA', 'MATI', 'Biasa', 'Langka', 'Epik', 'Legendaris', 'Bos'],
  'th': ['เปิด', 'ปิด', 'ธรรมดา', 'หายาก', 'มหากาพย์', 'ตำนาน', 'บอส'],
  'vi': ['BẬT', 'TẮT', 'Thường', 'Hiếm', 'Sử thi', 'Huyền thoại', 'Trùm'],
  'sv-SE': ['PÅ', 'AV', 'Vanlig', 'Sällsynt', 'Episk', 'Legendarisk', 'Boss'],
  'da-DK': ['TIL', 'FRA', 'Almindelig', 'Sjælden', 'Episk', 'Legendarisk', 'Boss'],
  'no-NO': ['PÅ', 'AV', 'Vanlig', 'Sjelden', 'Episk', 'Legendarisk', 'Boss'],
  'fi-FI': ['PÄÄLLÄ', 'POIS', 'Tavallinen', 'Harvinainen', 'Eeppinen', 'Legendaarinen', 'Pomo'],
  'cs-CZ': ['ZAP', 'VYP', 'Běžná', 'Vzácná', 'Epická', 'Legendární', 'Boss'],
  'hu-HU': ['BE', 'KI', 'Közönséges', 'Ritka', 'Epikus', 'Legendás', 'Főnök'],
  'ro': ['PORNIT', 'OPRIT', 'Comună', 'Rară', 'Epică', 'Legendară', 'Boss'],
  'sk': ['ZAP', 'VYP', 'Bežná', 'Vzácna', 'Epická', 'Legendárna', 'Boss'],
  'iw-IL': ['פועל', 'כבוי', 'רגילה', 'נדירה', 'אפית', 'אגדית', 'בוס'],
  'uk': ['УВІМК', 'ВИМК', 'Звичайна', 'Рідкісна', 'Епічна', 'Легендарна', 'Бос'],
  'el-GR': ['ΝΑΙ', 'ΟΧΙ', 'Κοινή', 'Σπάνια', 'Επική', 'Θρυλική', 'Αρχηγός'],
  'zh-TW': ['開', '關', '普通', '稀有', '史詩', '傳說', '首領']
};

export const TRANSLATIONS = {};
for (const loc of SUPPORTED_LOCALES) {
  const arr = PACKS[loc];
  const v3 = V3_PACKS[loc];
  const v4 = V4_PACKS[loc];
  const map = {};
  for (let i = 0; i < BASE_KEYS.length; i++) {
    map[BASE_KEYS[i]] = arr[i];
  }
  for (let i = 0; i < V3_KEYS.length; i++) {
    map[V3_KEYS[i]] = v3[i];
  }
  for (let i = 0; i < V4_KEYS.length; i++) {
    map[V4_KEYS[i]] = v4[i];
  }
  TRANSLATIONS[loc] = map;
}

// Nom d'une tête dans la langue du joueur : vrai nom en français / anglais,
// sinon « Rareté » traduite (jamais de nom anglais ou français oublié dans les 29 autres langues).
export function headDisplayName(head) {
  if (currentLocale === 'fr-FR') return head.nameFr;
  if (currentLocale === 'en-US') return head.nameEn;
  return t(`rarity_${head.rarity}`) || '';
}

const STORAGE_KEY = 'tetes_en_folie_locale';

export function detectLocale() {
  if (typeof window !== 'undefined' && window.__TETES_PLATFORM__ === 'gamepix') {
    return 'en-US';
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {}
  const nav = (typeof navigator !== 'undefined' && navigator.language) ? navigator.language : 'fr-FR';
  if (TRANSLATIONS[nav]) return nav;
  const short = nav.split('-')[0].toLowerCase();
  if (short === 'he' || short === 'iw') return 'iw-IL';
  const found = SUPPORTED_LOCALES.find((l) => l.toLowerCase().startsWith(short));
  return found || 'fr-FR';
}

let currentLocale = detectLocale();

export function getLocale() {
  return currentLocale;
}

export function setLocale(loc) {
  if (!TRANSLATIONS[loc]) return;
  currentLocale = loc;
  try {
    localStorage.setItem(STORAGE_KEY, loc);
  } catch {}
  if (typeof document !== 'undefined') {
    document.documentElement.lang = loc;
    document.documentElement.dir = RTL_LOCALES.has(loc) ? 'rtl' : 'ltr';
  }
}

export function t(key) {
  const pack = TRANSLATIONS[currentLocale] || TRANSLATIONS['fr-FR'];
  const s = pack[key] || TRANSLATIONS['fr-FR'][key] || key;
  // Typographie française : espace insécable avant ! ? : ; (jamais un « ! » seul sur une ligne)
  return currentLocale === 'fr-FR' ? s.replace(/ ([!?:;])/g, ' $1') : s;
}

export function getTaunts() {
  return [t('taunt1'), t('taunt2'), t('taunt3'), t('taunt4'), t('taunt5')];
}
