/**
 * Le Sous-Marin de Corail — Traductions complétées le 06/12/2026 (Claude Opus 5.5)
 * Avant : 1 540 textes retombaient en anglais dans 29 langues (tutoriel, âge, pubs, océans,
 * bandeaux d'étape…). Ce fichier ne remplace QUE les textes encore identiques à l'anglais.
 * CONTE GAMES STUDIO
 */

// Groupes de clés (l'ordre des tableaux suit exactement ces listes)
export const GROUPS = {
  A: ['step_sonar_find', 'step_mines_defuse', 'step_escort_meet', 'step_escort_portal', 'step_valves_close', 'step_scan_rare', 'step_boss_stun', 'step_harvest_grab'],
  B: ['boss_medusa', 'boss_supreme', 'tuto_1', 'tuto_2', 'tuto_3', 'tuto_4', 'victory_msg', 'stat_o2_left', 'stat_hull_left', 'defeat_msg',
    'age_title', 'age_desc', 'age_under13', 'age_13_15', 'age_16_plus', 'rgpd_title', 'rgpd_desc', 'rgpd_accept', 'rgpd_nonpers',
    'sfx_label', 'music_label', 'ad_choices', 'privacy_policy', 'playlist_title', 'col_turtles', 'col_chests', 'col_pearls', 'col_stars'],
  C: ['ocean_1', 'ocean_2', 'ocean_3', 'ocean_4', 'ocean_5', 'ocean_6', 'ocean_7', 'ocean_8', 'ocean_9', 'ocean_10', 'ocean_progress'],
  D: ['family_treasure', 'family_pearls', 'family_boss', 'tuto_title', 'tuto_go', 'reward_rescue', 'map_title', 'collection_title'],
  E: ['btn_restart', 'brief_runes', 'brief_keylock', 'step_key_grab', 'step_key_bring', 'step_crystal_invert', 'step_rescue_cut'],
  F: ['step_gate_valve', 'step_runes_order'],
  G: ['defeat_o2_title', 'defeat_hull_title'],
  H: ['home']
};

export const COMPLETE_RAW = {
  'es-ES': {
    A: ['¡Envía el SONAR para revelar las reliquias y tómalas con la PINZA!', '¡Neutraliza todas las minas a distancia con el SONAR!', '¡Acércate al compañero marino para que te siga!', '¡Escolta a tu compañero hasta el santuario luminoso!', '¡Cierra todas las válvulas termales luminosas con la PINZA!', '¡Escanea las criaturas raras en movimiento con tu SONAR!', '¡Aturde a la Gran Medusa con el SONAR y toma sus núcleos con la PINZA!', '¡Atrapa los cofres y las perlas abiertas con la PINZA antes de quedarte sin O₂!']
  },
  'es-419': {
    A: ['¡Envía el SONAR para revelar las reliquias y tómalas con la PINZA!', '¡Neutraliza todas las minas a distancia con el SONAR!', '¡Acércate al compañero marino para que te siga!', '¡Escolta a tu compañero hasta el santuario luminoso!', '¡Cierra todas las válvulas termales luminosas con la PINZA!', '¡Escanea las criaturas raras en movimiento con tu SONAR!', '¡Aturde a la Gran Medusa con el SONAR y atrapa sus núcleos con la PINZA!', '¡Atrapa los cofres y las perlas abiertas con la PINZA antes de quedarte sin O₂!'],
    B: ['Gran Medusa', 'Reina del Abismo', 'Pilotea libremente el submarino (joystick táctil, toque o flechas/WASD).', 'Brazo-pinza (Espacio / PINZA): libera a las tortugas, toma cofres y perlas abiertas.', 'Sonar (E / SONAR): revela tesoros ocultos y aleja a las medusas eléctricas.', 'Oxígeno y Turbo (Mayús / TURBO): pasa por los géiseres de burbujas para recargar aire.', '¡El arrecife brilla gracias a ti, Capitán!', 'O₂ restante', 'Casco', '¡Sin pánico! Recarga tus tanques o vuelve a intentar la inmersión.',
      'BIENVENIDO A BORDO', 'Indica tu rango de edad para ajustar el juego:', 'Menos de 13 años', 'De 13 a 15 años', '16 años o más', 'OPCIONES DE ANUNCIOS', 'Este juego gratuito funciona sin conexión. Elige tu opción de anuncios:', 'Anuncios personalizados', 'Anuncios no personalizados',
      'Efectos acuáticos', 'Música oceánica', 'Mis opciones de anuncios', 'Política de privacidad', 'MÚSICA DEL ARRECIFE', 'Tortugas rescatadas', 'Cofres encontrados', 'Perlas recolectadas', 'Estrellas totales']
  },
  'de-DE': {
    A: ['Sende das SONAR, um die Relikte aufzuspüren, und hol sie mit dem GREIFER!', 'Entschärfe alle Minen aus der Ferne mit dem SONAR!', 'Schwimm zu deinem Meeresfreund, damit er dir folgt!', 'Begleite deinen Freund bis zum leuchtenden Heiligtum!', 'Schließe alle leuchtenden Thermalventile mit dem GREIFER!', 'Scanne die seltenen Meerestiere mit deinem SONAR!', 'Betäube die Riesenqualle mit dem SONAR und schnapp ihre Kerne mit dem GREIFER!', 'Schnapp Truhen und offene Perlen mit dem GREIFER, bevor der O₂ ausgeht!']
  },
  'it-IT': {
    A: ['Invia il SONAR per rivelare le reliquie, poi prendile con la PINZA!', 'Disinnesca tutte le mine a distanza con il SONAR!', 'Avvicinati al compagno marino perché ti segua!', 'Scorta il tuo compagno fino al santuario luminoso!', 'Chiudi tutte le valvole termali luminose con la PINZA!', 'Scansiona le creature rare in movimento con il SONAR!', 'Stordisci la Grande Medusa con il SONAR, poi prendi i nuclei con la PINZA!', 'Afferra forzieri e perle aperte con la PINZA prima che finisca l’O₂!'],
    B: ['Grande Medusa', 'Regina degli Abissi', 'Guida liberamente il sottomarino (joystick touch, tocco o frecce/WASD).', 'Braccio-pinza (Spazio / PINZA): libera le tartarughe, prendi forzieri e perle aperte.', 'Sonar (E / SONAR): rivela i tesori nascosti e respinge le meduse elettriche.', 'Ossigeno e Turbo (Maiusc / TURBO): passa sui geyser di bolle per ricaricare l’aria!', 'La barriera brilla grazie a te, Capitano!', 'O₂ rimasto', 'Scafo', 'Niente panico! Ricarica le bombole o riprova l’immersione.',
      'BENVENUTO A BORDO', 'Indica la tua fascia d’età per adattare le impostazioni:', 'Meno di 13 anni', 'Da 13 a 15 anni', '16 anni e più', 'SCELTE PUBBLICITARIE', 'Questo gioco gratuito funziona offline. Scegli l’impostazione per la pubblicità:', 'Pubblicità personalizzata', 'Pubblicità non personalizzata',
      'Effetti acquatici', 'Musica oceanica', 'Le mie scelte pubblicitarie', 'Informativa sulla privacy', 'MUSICHE DELLA BARRIERA', 'Tartarughe salvate', 'Forzieri trovati', 'Perle raccolte', 'Stelle totali'],
    H: ['INIZIO']
  },
  'pt-BR': {
    A: ['Envie o SONAR para revelar as relíquias e pegue-as com a GARRA!', 'Desative todas as minas à distância com o SONAR!', 'Aproxime-se do companheiro marinho para que ele te siga!', 'Escolte seu companheiro até o santuário luminoso!', 'Feche todas as válvulas termais luminosas com a GARRA!', 'Escaneie as criaturas raras em movimento com o SONAR!', 'Atordoe a Grande Água-Viva com o SONAR e pegue os núcleos com a GARRA!', 'Pegue os baús e as pérolas abertas com a GARRA antes que o O₂ acabe!'],
    B: ['Grande Água-Viva', 'Rainha do Abismo', 'Pilote o submarino livremente (joystick de toque, toque ou setas/WASD).', 'Braço-garra (Espaço / GARRA): liberte as tartarugas, pegue baús e pérolas abertas.', 'Sonar (E / SONAR): revela tesouros escondidos e afasta as águas-vivas elétricas.', 'Oxigênio e Turbo (Shift / TURBO): passe pelos gêiseres de bolhas para recarregar o ar!', 'O recife brilha graças a você, Capitão!', 'O₂ restante', 'Casco', 'Calma! Recarregue os cilindros ou tente o mergulho de novo.',
      'BEM-VINDO A BORDO', 'Informe sua faixa etária para ajustar o jogo:', 'Menos de 13 anos', 'De 13 a 15 anos', '16 anos ou mais', 'ESCOLHAS DE ANÚNCIOS', 'Este jogo gratuito funciona sem internet. Escolha sua opção de anúncios:', 'Anúncios personalizados', 'Anúncios não personalizados',
      'Efeitos aquáticos', 'Música oceânica', 'Minhas escolhas de anúncios', 'Política de privacidade', 'MÚSICAS DO RECIFE', 'Tartarugas salvas', 'Baús encontrados', 'Pérolas coletadas', 'Total de estrelas']
  },
  'ja-JP': {
    A: ['ソナーで遺物を見つけて、アームでつかもう！', 'ソナーで機雷をすべて遠くから無力化しよう！', '海の仲間に近づいて、ついてきてもらおう！', '仲間を光る聖域まで護衛しよう！', '光る熱水バルブをアームで全部閉めよう！', '動き回る珍しい生き物をソナーでスキャンしよう！', 'ソナーで巨大クラゲをひるませ、アームでコアを奪おう！', 'O₂がなくなる前に、宝箱と開いた真珠をアームでつかもう！'],
    B: ['巨大クラゲ', '深海の女王', '潜水艦を自由に操縦（タッチ式スティック、タップ、矢印キー/WASD）。', 'アーム（スペース / アーム）：カメを助け、宝箱と開いた真珠を取ろう。', 'ソナー（E / ソナー）：隠れた宝を見つけ、電気クラゲを追い払う。', '酸素とターボ（Shift / ターボ）：泡の噴き出し口を通って空気を補充しよう！', 'キャプテン、きみのおかげでサンゴ礁が輝いている！', '残りO₂', '船体', 'あわてないで！ボンベを補充するか、もう一度潜ろう。',
      'ようこそ乗船へ', 'ゲーム設定を合わせるため、年齢層を選んでください：', '13歳未満', '13〜15歳', '16歳以上', '広告の設定', 'この無料ゲームはオフラインで遊べます。広告の設定を選んでください：', 'パーソナライズ広告', '非パーソナライズ広告',
      '水中の効果音', '海の音楽', '広告の設定を変更', 'プライバシーポリシー', 'サンゴ礁の音楽', '助けたカメ', '見つけた宝箱', '集めた真珠', '星の合計']
  },
  'ko-KR': {
    A: ['소나를 보내 유물을 찾고 집게로 잡으세요!', '소나로 멀리서 모든 기뢰를 해제하세요!', '바다 친구에게 다가가 따라오게 하세요!', '친구를 빛나는 성소까지 호위하세요!', '빛나는 열수 밸브를 집게로 모두 잠그세요!', '움직이는 희귀 생물을 소나로 스캔하세요!', '소나로 거대 해파리를 기절시키고 집게로 코어를 잡으세요!', 'O₂가 떨어지기 전에 집게로 보물상자와 열린 진주를 잡으세요!'],
    B: ['거대 해파리', '심연의 여왕', '잠수함을 자유롭게 조종하세요 (터치 조이스틱, 탭 또는 방향키/WASD).', '집게 팔 (스페이스 / 집게): 거북이를 구하고 보물상자와 열린 진주를 잡아요.', '소나 (E / 소나): 숨겨진 보물을 드러내고 전기 해파리를 밀어내요.', '산소와 터보 (Shift / 터보): 거품 간헐천 위를 지나 공기를 채우세요!', '선장님 덕분에 산호초가 빛나요!', '남은 O₂', '선체', '걱정 마세요! 산소통을 채우거나 다시 잠수해 보세요.',
      '승선을 환영합니다', '게임 설정을 맞추기 위해 연령대를 선택하세요:', '13세 미만', '13~15세', '16세 이상', '광고 설정', '이 무료 게임은 오프라인으로 작동합니다. 광고 설정을 선택하세요:', '맞춤형 광고', '비맞춤형 광고',
      '수중 효과음', '바다 음악', '내 광고 설정', '개인정보처리방침', '산호초 음악', '구한 거북이', '찾은 보물상자', '모은 진주', '총 별 개수']
  },
  'ru-RU': {
    A: ['Отправь СОНАР, чтобы найти реликвии, и хватай их КЛЕШНЁЙ!', 'Обезвредь все мины на расстоянии СОНАРОМ!', 'Подплыви к морскому другу, чтобы он поплыл за тобой!', 'Проводи друга до сияющего святилища!', 'Закрой все светящиеся термальные клапаны КЛЕШНЁЙ!', 'Просканируй редких подвижных существ СОНАРОМ!', 'Оглуши Гигантскую Медузу СОНАРОМ и хватай её ядра КЛЕШНЁЙ!', 'Хватай сундуки и открытые жемчужины КЛЕШНЁЙ, пока не кончился O₂!'],
    B: ['Гигантская Медуза', 'Королева Бездны', 'Свободно управляй подлодкой (сенсорный джойстик, касание или стрелки/WASD).', 'Клешня (Пробел / КЛЕШНЯ): освобождай черепах, хватай сундуки и открытые жемчужины.', 'Сонар (E / СОНАР): открывает спрятанные сокровища и отгоняет электрических медуз.', 'Кислород и турбо (Shift / ТУРБО): проплывай над гейзерами пузырей, чтобы пополнить воздух!', 'Риф сияет благодаря тебе, капитан!', 'Осталось O₂', 'Корпус', 'Без паники! Пополни баллоны или нырни ещё раз.',
      'ДОБРО ПОЖАЛОВАТЬ НА БОРТ', 'Укажи свой возраст, чтобы настроить игру:', 'Младше 13 лет', 'От 13 до 15 лет', '16 лет и старше', 'НАСТРОЙКИ РЕКЛАМЫ', 'Эта бесплатная игра работает без интернета. Выбери настройку рекламы:', 'Персонализированная реклама', 'Неперсонализированная реклама',
      'Подводные звуки', 'Музыка океана', 'Мои настройки рекламы', 'Политика конфиденциальности', 'МУЗЫКА РИФА', 'Спасено черепах', 'Найдено сундуков', 'Собрано жемчужин', 'Всего звёзд']
  },
  'ar': {
    A: ['أرسل السونار لكشف الآثار، ثم التقطها بالذراع!', 'عطّل كل الألغام عن بُعد بالسونار!', 'اقترب من صديقك البحري ليتبعك!', 'رافق صديقك حتى المعبد المضيء!', 'أغلق كل الصمامات الحرارية المضيئة بالذراع!', 'امسح المخلوقات النادرة المتحركة بالسونار!', 'أذهل القنديل العملاق بالسونار ثم التقط نواته بالذراع!', 'التقط الصناديق واللآلئ المفتوحة بالذراع قبل نفاد O₂!'],
    B: ['القنديل العملاق', 'ملكة الأعماق', 'قُد الغواصة بحرية (عصا تحكم باللمس أو النقر أو الأسهم/WASD).', 'الذراع (مسافة / الذراع): حرّر السلاحف والتقط الصناديق واللآلئ المفتوحة.', 'السونار (E / السونار): يكشف الكنوز المخفية ويبعد قناديل البحر الكهربائية.', 'الأكسجين والتيربو (Shift / تيربو): مُرّ فوق ينابيع الفقاعات لتعبئة الهواء!', 'الشعاب تتألق بفضلك أيها القبطان!', 'O₂ المتبقي', 'الهيكل', 'لا تقلق! أعد تعبئة الخزانات أو حاول الغوص مجددًا.',
      'مرحبًا بك على متن الغواصة', 'اختر فئتك العمرية لضبط إعدادات اللعبة:', 'أقل من 13 سنة', 'من 13 إلى 15 سنة', '16 سنة فأكثر', 'خيارات الإعلانات', 'هذه اللعبة المجانية تعمل دون اتصال. اختر إعداد الإعلانات:', 'إعلانات مخصصة', 'إعلانات غير مخصصة',
      'المؤثرات الصوتية المائية', 'موسيقى المحيط', 'خياراتي للإعلانات', 'سياسة الخصوصية', 'موسيقى الشعاب', 'سلاحف تم إنقاذها', 'صناديق تم العثور عليها', 'لآلئ تم جمعها', 'مجموع النجوم']
  },
  'iw-IL': {
    A: ['שלח את הסונאר כדי לחשוף את השרידים, ואז תפוס אותם בצבת!', 'נטרל את כל המוקשים מרחוק עם הסונאר!', 'התקרב לחבר הימי כדי שילך אחריך!', 'לווה את החבר שלך עד המקדש הזוהר!', 'סגור את כל השסתומים התרמיים הזוהרים בצבת!', 'סרוק את היצורים הנדירים הנעים עם הסונאר!', 'המם את המדוזה הענקית בסונאר ואז קח את הליבות בצבת!', 'תפוס את התיבות והפנינים הפתוחות בצבת לפני שה־O₂ נגמר!'],
    B: ['המדוזה הענקית', 'מלכת התהום', 'נווט את הצוללת בחופשיות (ג׳ויסטיק מגע, הקשה או חיצים/WASD).', 'זרוע הצבת (רווח / צבת): שחרר את הצבים, קח תיבות ופנינים פתוחות.', 'סונאר (E / סונאר): חושף אוצרות נסתרים ודוחה מדוזות חשמליות.', 'חמצן וטורבו (Shift / טורבו): עבור מעל גייזרי הבועות כדי למלא אוויר!', 'השונית זוהרת בזכותך, קפטן!', 'O₂ שנותר', 'גוף', 'בלי פאניקה! מלא את המכלים או נסה לצלול שוב.',
      'ברוך הבא לסיפון', 'בחר את קבוצת הגיל שלך כדי להתאים את הגדרות המשחק:', 'מתחת לגיל 13', 'גיל 13 עד 15', 'גיל 16 ומעלה', 'בחירות פרסום', 'המשחק החינמי הזה עובד ללא חיבור. בחר את הגדרת הפרסומות:', 'פרסומות מותאמות אישית', 'פרסומות לא מותאמות אישית',
      'אפקטים תת־ימיים', 'מוזיקת האוקיינוס', 'הבחירות שלי לפרסומות', 'מדיניות פרטיות', 'מוזיקת השונית', 'צבים שחולצו', 'תיבות שנמצאו', 'פנינים שנאספו', 'סך הכוכבים'],
    C: ['לגונת האלמוגים', 'מפרץ הצבים', 'גני הפנינה', 'ספינות האזמרגד הטרופות', 'קניון הזרמים', 'המערות הזוהרות', 'שונית הפנינים', 'ספינות שקועות', 'תהום האמתיסט', 'מקדש אטלנטיס', '{c}/10 משימות']
  },
  'tr-TR': {
    A: ['Kalıntıları bulmak için SONAR gönder, sonra KISKAÇ ile al!', 'Tüm mayınları uzaktan SONAR ile etkisiz hale getir!', 'Deniz arkadaşına yaklaş ki seni takip etsin!', 'Arkadaşını ışıldayan tapınağa kadar götür!', 'Parlayan tüm termal vanaları KISKAÇ ile kapat!', 'Hareket eden nadir canlıları SONAR ile tara!', 'Dev Denizanası’nı SONAR ile sersemlet, sonra çekirdeklerini KISKAÇ ile al!', 'O₂ bitmeden sandıkları ve açık incileri KISKAÇ ile kap!'],
    B: ['Dev Denizanası', 'Derinliklerin Kraliçesi', 'Denizaltıyı serbestçe yönet (dokunmatik kumanda, dokunma veya ok tuşları/WASD).', 'Kıskaç kol (Boşluk / KISKAÇ): kaplumbağaları kurtar, sandıkları ve açık incileri al.', 'Sonar (E / SONAR): gizli hazineleri ortaya çıkarır ve elektrikli denizanalarını uzaklaştırır.', 'Oksijen ve Turbo (Shift / TURBO): havanı doldurmak için kabarcık gayzerlerinin üzerinden geç!', 'Resif senin sayende parlıyor, Kaptan!', 'Kalan O₂', 'Gövde', 'Panik yok! Tüplerini doldur ya da dalışı yeniden dene.',
      'GEMİYE HOŞ GELDİN', 'Oyun ayarlarını uyarlamak için yaş grubunu seç:', '13 yaş altı', '13–15 yaş', '16 yaş ve üzeri', 'REKLAM TERCİHLERİ', 'Bu ücretsiz oyun internetsiz çalışır. Reklam ayarını seç:', 'Kişiselleştirilmiş reklamlar', 'Kişiselleştirilmemiş reklamlar',
      'Su altı efektleri', 'Okyanus müziği', 'Reklam tercihlerim', 'Gizlilik politikası', 'RESİF MÜZİKLERİ', 'Kurtarılan kaplumbağalar', 'Bulunan sandıklar', 'Toplanan inciler', 'Toplam yıldız'],
    C: ['Mercan Lagünü', 'Kaplumbağa Koyu', 'Sedef Bahçeleri', 'Zümrüt Batıkları', 'Akıntılar Kanyonu', 'Işıltılı Mağaralar', 'İnci Resifi', 'Batık Kalyonlar', 'Ametist Çukuru', 'Atlantis Tapınağı', '{c}/10 görev'],
    D: ['Sandık Avı', 'İnci Hasadı', 'Son Düello: Dev Denizanası', 'KAPTANIN REHBERİ', 'HADİ BAŞLAYALIM!', '+30 sn O₂ ve GÖVDE', '10 OKYANUS HARİTASI', 'HAZİNE GÜNLÜĞÜ'],
    E: ['YENİDEN BAŞLA', 'Korunan sandığı açmak için numaralı incileri KISKAÇ ile 1 → 2 → 3 sırasıyla etkinleştir!', 'Altın anahtarı KISKAÇ ile al ve kalkanı kırmak için kilide götür!', 'Adım 1/2: Kilidi açmak için altın anahtarı al (KISKAÇ)', 'Adım 1/2: Altın anahtarı parlayan kilide götür!', 'İpucu: Akıntıyı tersine çevirmek için kristale SONAR gönder (8 sn)!', 'Arkadaşlarını kurtarmak için halat ağları KISKAÇ ile kes!']
  },
  'zh-CN': {
    A: ['发出声纳找出遗物，再用机械爪抓取！', '用声纳远距离解除所有水雷！', '靠近海洋伙伴，让它跟着你！', '护送伙伴到发光的圣殿！', '用机械爪关闭所有发光的热泉阀门！', '用声纳扫描游动的稀有生物！', '先用声纳击晕巨型水母，再用机械爪夺取核心！', '在O₂耗尽前，用机械爪抓取宝箱和打开的珍珠！'],
    B: ['巨型水母', '深渊女王', '自由驾驶潜水艇（触控摇杆、点按或方向键/WASD）。', '机械爪（空格键 / 机械爪）：解救海龟，抓取宝箱和打开的珍珠。', '声纳（E / 声纳）：发现隐藏的宝藏，并击退电水母。', '氧气和加速（Shift / 加速）：穿过气泡泉来补充空气！', '船长，珊瑚礁因你而闪耀！', '剩余O₂', '艇体', '别慌！补充气瓶，或者再潜一次。',
      '欢迎登艇', '请选择你的年龄段，以调整游戏设置：', '13岁以下', '13至15岁', '16岁及以上', '广告选项', '这款免费游戏可离线游玩。请选择广告设置：', '个性化广告', '非个性化广告',
      '水下音效', '海洋音乐', '我的广告选项', '隐私政策', '珊瑚礁音乐', '救出的海龟', '找到的宝箱', '收集的珍珠', '星星总数'],
    C: ['珊瑚泻湖', '海龟湾', '珍珠母花园', '翡翠沉船', '洋流峡谷', '发光洞穴', '珍珠礁', '沉没的大帆船', '紫晶海沟', '亚特兰蒂斯圣殿', '{c}/10 个任务'],
    D: ['寻宝箱', '采珍珠', '首领战：巨型水母', '船长指南', '出发！', '+30秒 O₂ 和艇体', '10大海洋地图', '宝藏日志']
  },
  'zh-TW': {
    A: ['發出聲納找出遺物，再用機械爪抓取！', '用聲納遠距離解除所有水雷！', '靠近海洋夥伴，讓牠跟著你！', '護送夥伴到發光的聖殿！', '用機械爪關閉所有發光的熱泉閥門！', '用聲納掃描游動的稀有生物！', '先用聲納擊暈巨型水母，再用機械爪奪取核心！', '在O₂耗盡前，用機械爪抓取寶箱和打開的珍珠！'],
    B: ['巨型水母', '深淵女王', '自由駕駛潛水艇（觸控搖桿、點按或方向鍵/WASD）。', '機械爪（空白鍵 / 機械爪）：解救海龜，抓取寶箱和打開的珍珠。', '聲納（E / 聲納）：發現隱藏的寶藏，並擊退電水母。', '氧氣和加速（Shift / 加速）：穿過氣泡泉來補充空氣！', '船長，珊瑚礁因你而閃耀！', '剩餘O₂', '艇體', '別慌！補充氣瓶，或者再潛一次。',
      '歡迎登艇', '請選擇你的年齡層，以調整遊戲設定：', '未滿13歲', '13至15歲', '16歲以上', '廣告選項', '這款免費遊戲可離線遊玩。請選擇廣告設定：', '個人化廣告', '非個人化廣告',
      '水下音效', '海洋音樂', '我的廣告選項', '隱私權政策', '珊瑚礁音樂', '救出的海龜', '找到的寶箱', '收集的珍珠', '星星總數'],
    C: ['珊瑚潟湖', '海龜灣', '珍珠母花園', '翡翠沉船', '洋流峽谷', '發光洞穴', '珍珠礁', '沉沒的大帆船', '紫晶海溝', '亞特蘭提斯聖殿', '{c}/10 個任務'],
    D: ['尋寶箱', '採珍珠', '首領戰：巨型水母', '船長指南', '出發！', '+30秒 O₂ 和艇體', '10大海洋地圖', '寶藏日誌']
  },
  'hi-IN': {
    A: ['अवशेष खोजने के लिए सोनार भेजें, फिर पंजे से उठाएँ!', 'सोनार से दूर से ही सारी माइनें निष्क्रिय करें!', 'समुद्री साथी के पास जाएँ ताकि वह आपके पीछे आए!', 'अपने साथी को चमकते मंदिर तक पहुँचाएँ!', 'सारे चमकते गर्म-पानी वाल्व पंजे से बंद करें!', 'चलते-फिरते दुर्लभ जीवों को सोनार से स्कैन करें!', 'सोनार से विशाल जेलीफ़िश को सुन्न करें, फिर पंजे से उसके कोर पकड़ें!', 'O₂ खत्म होने से पहले पंजे से संदूक और खुले मोती पकड़ें!'],
    B: ['विशाल जेलीफ़िश', 'गहराइयों की रानी', 'पनडुब्बी को आज़ादी से चलाएँ (टच जॉयस्टिक, टैप या तीर कुंजियाँ/WASD)।', 'पंजा (स्पेस / पंजा): कछुओं को आज़ाद करें, संदूक और खुले मोती उठाएँ।', 'सोनार (E / सोनार): छिपे खज़ाने दिखाता है और बिजली वाली जेलीफ़िश को दूर भगाता है।', 'ऑक्सीजन और टर्बो (Shift / टर्बो): हवा भरने के लिए बुलबुलों के फव्वारों के ऊपर से गुज़रें!', 'कप्तान, आपकी वजह से चट्टान चमक रही है!', 'बची O₂', 'कवच', 'घबराएँ नहीं! टैंक भरें या फिर से गोता लगाएँ।',
      'जहाज़ पर स्वागत है', 'गेम सेटिंग्स के लिए अपना आयु वर्ग चुनें:', '13 साल से कम', '13 से 15 साल', '16 साल या अधिक', 'विज्ञापन विकल्प', 'यह मुफ़्त गेम बिना इंटरनेट चलता है। विज्ञापन सेटिंग चुनें:', 'निजीकृत विज्ञापन', 'गैर-निजीकृत विज्ञापन',
      'पानी के अंदर की आवाज़ें', 'समुद्री संगीत', 'मेरे विज्ञापन विकल्प', 'गोपनीयता नीति', 'मूंगा चट्टान का संगीत', 'बचाए गए कछुए', 'मिले संदूक', 'इकट्ठे मोती', 'कुल सितारे'],
    C: ['मूंगा लैगून', 'कछुआ खाड़ी', 'सीप के बाग़', 'पन्ना मलबे', 'धाराओं की घाटी', 'चमकती गुफाएँ', 'मोती चट्टान', 'डूबे जहाज़', 'जमुनिया खाई', 'अटलांटिस मंदिर', '{c}/10 मिशन'],
    D: ['संदूक की खोज', 'मोती चुनाई', 'महा-मुकाबला: विशाल जेलीफ़िश', 'कप्तान की मार्गदर्शिका', 'चलो चलें!', '+30 से. O₂ और कवच', '10 महासागरों का नक्शा', 'खज़ाना डायरी'],
    E: ['फिर से शुरू', 'सुरक्षित संदूक खोलने के लिए पंजे से गिनती वाले मोती 1 → 2 → 3 क्रम में चालू करें!', 'पंजे से सुनहरी चाबी उठाएँ और ढाल तोड़ने के लिए उसे ताले तक ले जाएँ!', 'चरण 1/2: ताला खोलने के लिए सुनहरी चाबी उठाएँ (पंजा)', 'चरण 1/2: सुनहरी चाबी को चमकते ताले तक ले जाएँ!', 'सुझाव: धारा उलटने के लिए क्रिस्टल पर सोनार भेजें (8 से.)!', 'दोस्तों को आज़ाद करने के लिए पंजे से रस्सी के जाल काटें!'],
    G: ['ऑक्सीजन खत्म!', 'कवच टूट गया!']
  },
  'nl-NL': {
    A: ['Stuur de SONAR om de relikwieën te vinden en pak ze met de GRIJPER!', 'Maak alle mijnen op afstand onschadelijk met de SONAR!', 'Zwem naar je zeevriend zodat hij je volgt!', 'Begeleid je vriend naar het lichtende heiligdom!', 'Sluit alle lichtende thermale kleppen met de GRIJPER!', 'Scan de bewegende zeldzame wezens met je SONAR!', 'Verdoof de Reuzenkwal met de SONAR en pak zijn kernen met de GRIJPER!', 'Pak de kisten en open parels met de GRIJPER voordat je O₂ op is!'],
    B: ['Reuzenkwal', 'Koningin van de Diepte', 'Bestuur de onderzeeër vrij (aanraakjoystick, tikken of pijltjes/WASD).', 'Grijparm (Spatie / GRIJPER): bevrijd de schildpadden, pak kisten en open parels.', 'Sonar (E / SONAR): onthult verborgen schatten en drijft elektrische kwallen terug.', 'Zuurstof en turbo (Shift / TURBO): zwem over de bellengeisers om lucht bij te tanken!', 'Het rif straalt dankzij jou, kapitein!', 'O₂ over', 'Romp', 'Geen paniek! Vul je flessen bij of probeer de duik opnieuw.',
      'WELKOM AAN BOORD', 'Kies je leeftijdsgroep om het spel aan te passen:', 'Jonger dan 13', '13 tot 15 jaar', '16 jaar en ouder', 'ADVERTENTIEKEUZES', 'Dit gratis spel werkt zonder internet. Kies je advertentie-instelling:', 'Gepersonaliseerde advertenties', 'Niet-gepersonaliseerde advertenties',
      'Onderwatergeluiden', 'Oceaanmuziek', 'Mijn advertentiekeuzes', 'Privacybeleid', 'MUZIEK VAN HET RIF', 'Geredde schildpadden', 'Gevonden kisten', 'Verzamelde parels', 'Totaal sterren'],
    C: ['Koraallagune', 'Schildpaddenbaai', 'Parelmoertuinen', 'Smaragdgroene wrakken', 'Kloof der stromingen', 'Lichtende grotten', 'Parelrif', 'Gezonken galjoenen', 'Amethisttrog', 'Heiligdom van Atlantis', '{c}/10 missies'],
    D: ['Kistenjacht', 'Parels oogsten', 'Eindbaas: Reuzenkwal', 'GIDS VAN DE KAPITEIN', 'DAAR GAAN WE!', '+30 s O₂ & ROMP', 'KAART VAN DE 10 OCEANEN', 'SCHATTENLOGBOEK'],
    E: ['HERSTARTEN', 'Activeer de genummerde parels in de volgorde 1 → 2 → 3 met de GRIJPER om de beschermde kist te openen!', 'Pak de gouden sleutel met de GRIJPER en breng hem naar het slot om het schild te breken!', 'Stap 1/2: Pak de gouden sleutel (GRIJPER) om het slot te openen', 'Stap 1/2: Breng de gouden sleutel naar het lichtende slot!', 'Tip: stuur de SONAR naar het kristal om de stroming om te keren (8 s)!', 'Knip de touwnetten door met de GRIJPER om je vrienden te bevrijden!'],
    G: ['ZUURSTOF OP!', 'ROMP BESCHADIGD!']
  },
  'pl-PL': {
    A: ['Wyślij SONAR, by odkryć relikwie, a potem złap je CHWYTAKIEM!', 'Rozbrój wszystkie miny z daleka SONAREM!', 'Podpłyń do morskiego przyjaciela, żeby za tobą płynął!', 'Odprowadź przyjaciela do świecącego sanktuarium!', 'Zamknij CHWYTAKIEM wszystkie świecące zawory termalne!', 'Zeskanuj SONAREM rzadkie, ruchliwe stworzenia!', 'Ogłusz Wielką Meduzę SONAREM, a potem złap jej rdzenie CHWYTAKIEM!', 'Łap skrzynie i otwarte perły CHWYTAKIEM, zanim skończy się O₂!'],
    B: ['Wielka Meduza', 'Królowa Głębin', 'Steruj łodzią podwodną swobodnie (dotykowy joystick, dotknięcie lub strzałki/WASD).', 'Ramię-chwytak (Spacja / CHWYTAK): uwalniaj żółwie, zbieraj skrzynie i otwarte perły.', 'Sonar (E / SONAR): odkrywa ukryte skarby i odpycha elektryczne meduzy.', 'Tlen i turbo (Shift / TURBO): przepływaj nad gejzerami bąbelków, by uzupełnić powietrze!', 'Rafa lśni dzięki tobie, kapitanie!', 'Pozostały O₂', 'Kadłub', 'Bez paniki! Napełnij butle albo zanurkuj jeszcze raz.',
      'WITAJ NA POKŁADZIE', 'Wybierz swoją grupę wiekową, aby dopasować ustawienia gry:', 'Poniżej 13 lat', 'Od 13 do 15 lat', '16 lat i więcej', 'WYBÓR REKLAM', 'Ta darmowa gra działa bez internetu. Wybierz ustawienie reklam:', 'Reklamy spersonalizowane', 'Reklamy niespersonalizowane',
      'Odgłosy podwodne', 'Muzyka oceanu', 'Moje wybory reklam', 'Polityka prywatności', 'MUZYKA RAFY', 'Uratowane żółwie', 'Znalezione skrzynie', 'Zebrane perły', 'Wszystkie gwiazdki'],
    C: ['Koralowa Laguna', 'Zatoka Żółwi', 'Ogrody Masy Perłowej', 'Szmaragdowe Wraki', 'Kanion Prądów', 'Świecące Groty', 'Rafa Pereł', 'Zatopione Galeony', 'Ametystowy Rów', 'Sanktuarium Atlantydy', '{c}/10 misji'],
    D: ['Polowanie na skrzynie', 'Zbiór pereł', 'Starcie: Wielka Meduza', 'PRZEWODNIK KAPITANA', 'RUSZAMY!', '+30 s O₂ i KADŁUB', 'MAPA 10 OCEANÓW', 'DZIENNIK SKARBÓW'],
    E: ['OD NOWA', 'Aktywuj CHWYTAKIEM ponumerowane perły w kolejności 1 → 2 → 3, by otworzyć chronioną skrzynię!', 'Złap CHWYTAKIEM złoty klucz i zanieś go do zamka, by rozbić tarczę!', 'Krok 1/2: Złap złoty klucz (CHWYTAK), by otworzyć zamek', 'Krok 1/2: Zanieś złoty klucz do świecącego zamka!', 'Wskazówka: wyślij SONAR w kryształ, by odwrócić prąd (8 s)!', 'Przetnij CHWYTAKIEM liny sieci, by uwolnić przyjaciół!'],
    G: ['BRAK TLENU!', 'KADŁUB USZKODZONY!']
  },
  'id': {
    A: ['Kirim SONAR untuk menemukan relik, lalu ambil dengan CAPIT!', 'Jinakkan semua ranjau dari jauh dengan SONAR!', 'Dekati teman lautmu agar ia mengikutimu!', 'Kawal temanmu sampai ke tempat suci yang bercahaya!', 'Tutup semua katup panas yang bercahaya dengan CAPIT!', 'Pindai makhluk langka yang bergerak dengan SONAR!', 'Setrum Ubur-Ubur Raksasa dengan SONAR, lalu ambil intinya dengan CAPIT!', 'Ambil peti dan mutiara terbuka dengan CAPIT sebelum O₂ habis!'],
    B: ['Ubur-Ubur Raksasa', 'Ratu Samudra Dalam', 'Kemudikan kapal selam dengan bebas (tuas sentuh, ketuk, atau tombol panah/WASD).', 'Lengan capit (Spasi / CAPIT): bebaskan penyu, ambil peti dan mutiara terbuka.', 'Sonar (E / SONAR): mengungkap harta tersembunyi dan mengusir ubur-ubur listrik.', 'Oksigen & Turbo (Shift / TURBO): lewati semburan gelembung untuk mengisi udara!', 'Terumbu bersinar berkatmu, Kapten!', 'Sisa O₂', 'Lambung', 'Jangan panik! Isi ulang tabungmu atau coba menyelam lagi.',
      'SELAMAT DATANG DI KAPAL', 'Pilih kelompok usiamu untuk menyesuaikan pengaturan permainan:', 'Di bawah 13 tahun', '13 sampai 15 tahun', '16 tahun ke atas', 'PILIHAN IKLAN', 'Permainan gratis ini bisa dimainkan tanpa internet. Pilih pengaturan iklanmu:', 'Iklan yang dipersonalisasi', 'Iklan yang tidak dipersonalisasi',
      'Efek suara bawah air', 'Musik samudra', 'Pilihan iklanku', 'Kebijakan privasi', 'MUSIK TERUMBU', 'Penyu diselamatkan', 'Peti ditemukan', 'Mutiara dikumpulkan', 'Total bintang'],
    C: ['Laguna Karang', 'Teluk Penyu', 'Taman Mutiara', 'Bangkai Kapal Zamrud', 'Ngarai Arus', 'Gua Bercahaya', 'Terumbu Mutiara', 'Kapal Galiung Karam', 'Palung Kecubung', 'Tempat Suci Atlantis', '{c}/10 misi'],
    D: ['Berburu Peti', 'Panen Mutiara', 'Lawan Akhir: Ubur-Ubur Raksasa', 'PANDUAN KAPTEN', 'AYO BERANGKAT!', '+30 dtk O₂ & LAMBUNG', 'PETA 10 SAMUDRA', 'CATATAN HARTA'],
    E: ['MULAI ULANG', 'Aktifkan mutiara bernomor dengan urutan 1 → 2 → 3 memakai CAPIT untuk membuka peti yang terlindung!', 'Ambil kunci emas dengan CAPIT lalu bawa ke gembok untuk memecahkan perisai!', 'Langkah 1/2: Ambil kunci emas (CAPIT) untuk membuka gembok', 'Langkah 1/2: Bawa kunci emas ke gembok yang bercahaya!', 'Kiat: kirim SONAR ke kristal untuk membalik arus (8 dtk)!', 'Potong jaring tali dengan CAPIT untuk membebaskan teman-temanmu!'],
    G: ['OKSIGEN HABIS!', 'LAMBUNG RUSAK!']
  },
  'th': {
    A: ['ส่งโซนาร์เพื่อค้นหาโบราณวัตถุ แล้วใช้คีมจับเก็บ!', 'ใช้โซนาร์ปลดทุ่นระเบิดทั้งหมดจากระยะไกล!', 'เข้าใกล้เพื่อนทะเลเพื่อให้มันว่ายตามคุณ!', 'คุ้มกันเพื่อนของคุณไปยังวิหารเรืองแสง!', 'ใช้คีมจับปิดวาล์วน้ำร้อนเรืองแสงทั้งหมด!', 'ใช้โซนาร์สแกนสัตว์หายากที่เคลื่อนที่!', 'ใช้โซนาร์ทำให้แมงกะพรุนยักษ์มึนงง แล้วใช้คีมจับคว้าแกนของมัน!', 'ใช้คีมจับเก็บหีบและไข่มุกที่เปิดอยู่ก่อนที่ O₂ จะหมด!'],
    B: ['แมงกะพรุนยักษ์', 'ราชินีแห่งห้วงลึก', 'บังคับเรือดำน้ำได้อย่างอิสระ (จอยสติ๊กสัมผัส แตะ หรือปุ่มลูกศร/WASD)', 'แขนคีมจับ (สเปซบาร์ / คีมจับ): ปล่อยเต่า เก็บหีบและไข่มุกที่เปิดอยู่', 'โซนาร์ (E / โซนาร์): เผยสมบัติที่ซ่อนอยู่และไล่แมงกะพรุนไฟฟ้า', 'ออกซิเจนและเทอร์โบ (Shift / เทอร์โบ): ว่ายผ่านน้ำพุฟองอากาศเพื่อเติมอากาศ!', 'แนวปะการังเปล่งประกายเพราะคุณ กัปตัน!', 'O₂ ที่เหลือ', 'ตัวเรือ', 'ไม่ต้องตกใจ! เติมถังอากาศหรือดำน้ำใหม่อีกครั้ง',
      'ยินดีต้อนรับสู่เรือ', 'เลือกช่วงอายุของคุณเพื่อปรับการตั้งค่าเกม:', 'ต่ำกว่า 13 ปี', '13 ถึง 15 ปี', '16 ปีขึ้นไป', 'ตัวเลือกโฆษณา', 'เกมฟรีนี้เล่นได้โดยไม่ต้องใช้อินเทอร์เน็ต เลือกการตั้งค่าโฆษณา:', 'โฆษณาที่ปรับให้เหมาะกับคุณ', 'โฆษณาที่ไม่ได้ปรับให้เหมาะกับคุณ',
      'เสียงเอฟเฟกต์ใต้น้ำ', 'ดนตรีมหาสมุทร', 'ตัวเลือกโฆษณาของฉัน', 'นโยบายความเป็นส่วนตัว', 'ดนตรีแนวปะการัง', 'เต่าที่ช่วยไว้', 'หีบที่พบ', 'ไข่มุกที่เก็บได้', 'ดาวทั้งหมด'],
    C: ['ลากูนปะการัง', 'อ่าวเต่า', 'สวนมุก', 'ซากเรือมรกต', 'หุบเขากระแสน้ำ', 'ถ้ำเรืองแสง', 'แนวไข่มุก', 'เรือใบจม', 'ร่องลึกอเมทิสต์', 'วิหารแอตแลนติส', '{c}/10 ภารกิจ'],
    D: ['ล่าหีบสมบัติ', 'เก็บไข่มุก', 'บอส: แมงกะพรุนยักษ์', 'คู่มือกัปตัน', 'ไปกันเลย!', '+30 วิ O₂ และตัวเรือ', 'แผนที่ 10 มหาสมุทร', 'บันทึกสมบัติ'],
    E: ['เริ่มใหม่', 'ใช้คีมจับกดไข่มุกตามลำดับ 1 → 2 → 3 เพื่อเปิดหีบที่มีเกราะ!', 'ใช้คีมจับคว้ากุญแจทองแล้วนำไปที่แม่กุญแจเพื่อทำลายเกราะ!', 'ขั้นที่ 1/2: คว้ากุญแจทอง (คีมจับ) เพื่อเปิดแม่กุญแจ', 'ขั้นที่ 1/2: นำกุญแจทองไปที่แม่กุญแจเรืองแสง!', 'เคล็ดลับ: ส่งโซนาร์ไปที่คริสตัลเพื่อกลับทิศกระแสน้ำ (8 วิ)!', 'ใช้คีมจับตัดตาข่ายเชือกเพื่อปล่อยเพื่อนๆ!'],
    G: ['ออกซิเจนหมด!', 'ตัวเรือเสียหาย!']
  },
  'vi': {
    A: ['Phát SONAR để tìm cổ vật, rồi gắp bằng CÀNG GẮP!', 'Vô hiệu hóa mọi quả mìn từ xa bằng SONAR!', 'Bơi lại gần bạn biển để bạn ấy đi theo!', 'Hộ tống bạn mình đến thánh địa phát sáng!', 'Đóng tất cả van nhiệt phát sáng bằng CÀNG GẮP!', 'Quét các sinh vật hiếm đang di chuyển bằng SONAR!', 'Làm choáng Sứa Khổng Lồ bằng SONAR, rồi gắp lõi bằng CÀNG GẮP!', 'Gắp rương và ngọc trai mở bằng CÀNG GẮP trước khi hết O₂!'],
    B: ['Sứa Khổng Lồ', 'Nữ Hoàng Vực Thẳm', 'Lái tàu ngầm tự do (cần điều khiển cảm ứng, chạm hoặc phím mũi tên/WASD).', 'Càng gắp (Phím cách / CÀNG GẮP): giải cứu rùa, lấy rương và ngọc trai mở.', 'Sonar (E / SONAR): làm lộ kho báu ẩn và đẩy lùi sứa điện.', 'Oxy và Turbo (Shift / TURBO): bơi qua mạch phun bong bóng để nạp lại không khí!', 'Rạn san hô tỏa sáng nhờ bạn, Thuyền trưởng!', 'O₂ còn lại', 'Vỏ tàu', 'Đừng hoảng! Nạp lại bình hoặc lặn lại lần nữa.',
      'CHÀO MỪNG LÊN TÀU', 'Chọn nhóm tuổi của bạn để điều chỉnh trò chơi:', 'Dưới 13 tuổi', 'Từ 13 đến 15 tuổi', 'Từ 16 tuổi trở lên', 'LỰA CHỌN QUẢNG CÁO', 'Trò chơi miễn phí này chơi được không cần mạng. Chọn cài đặt quảng cáo:', 'Quảng cáo cá nhân hóa', 'Quảng cáo không cá nhân hóa',
      'Hiệu ứng âm thanh dưới nước', 'Nhạc đại dương', 'Lựa chọn quảng cáo của tôi', 'Chính sách quyền riêng tư', 'NHẠC RẠN SAN HÔ', 'Rùa đã cứu', 'Rương đã tìm', 'Ngọc trai đã nhặt', 'Tổng số sao'],
    C: ['Phá San Hô', 'Vịnh Rùa', 'Vườn Xà Cừ', 'Xác Tàu Ngọc Lục Bảo', 'Hẻm Núi Hải Lưu', 'Hang Động Phát Sáng', 'Rạn Ngọc Trai', 'Thuyền Buồm Chìm', 'Rãnh Thạch Anh Tím', 'Thánh Địa Atlantis', '{c}/10 nhiệm vụ'],
    D: ['Săn Rương Báu', 'Thu Hoạch Ngọc Trai', 'Trùm: Sứa Khổng Lồ', 'CẨM NANG THUYỀN TRƯỞNG', 'XUẤT PHÁT!', '+30 giây O₂ & VỎ TÀU', 'BẢN ĐỒ 10 ĐẠI DƯƠNG', 'NHẬT KÝ KHO BÁU'],
    E: ['CHƠI LẠI TỪ ĐẦU', 'Kích hoạt các viên ngọc đánh số theo thứ tự 1 → 2 → 3 bằng CÀNG GẮP để mở rương được bảo vệ!', 'Gắp chìa khóa vàng bằng CÀNG GẮP rồi mang đến ổ khóa để phá khiên!', 'Bước 1/2: Gắp chìa khóa vàng (CÀNG GẮP) để mở ổ khóa', 'Bước 1/2: Mang chìa khóa vàng đến ổ khóa phát sáng!', 'Mẹo: phát SONAR vào tinh thể để đảo chiều dòng chảy (8 giây)!', 'Cắt lưới dây thừng bằng CÀNG GẮP để giải cứu bạn bè!'],
    G: ['HẾT OXY!', 'VỎ TÀU HƯ HỎNG!']
  },
  'sv-SE': {
    A: ['Skicka SONAREN för att hitta relikerna och ta dem med GRIPKLON!', 'Desarmera alla minor på avstånd med SONAREN!', 'Simma fram till din havsvän så att den följer dig!', 'Eskortera din vän till den lysande helgedomen!', 'Stäng alla lysande termiska ventiler med GRIPKLON!', 'Skanna de sällsynta, rörliga varelserna med SONAREN!', 'Bedöva Jättemaneten med SONAREN och ta dess kärnor med GRIPKLON!', 'Ta kistorna och de öppna pärlorna med GRIPKLON innan O₂ tar slut!'],
    B: ['Jättemaneten', 'Djupets drottning', 'Styr ubåten fritt (pekspak, tryck eller piltangenter/WASD).', 'Gripklo (Mellanslag / GRIPKLO): befria sköldpaddorna, ta kistor och öppna pärlor.', 'Sonar (E / SONAR): avslöjar gömda skatter och driver bort elektriska maneter.', 'Syre och turbo (Skift / TURBO): simma över bubbelgejsrarna för att fylla på luften!', 'Revet lyser tack vare dig, kapten!', 'O₂ kvar', 'Skrov', 'Ingen panik! Fyll på tuberna eller försök dyka igen.',
      'VÄLKOMMEN OMBORD', 'Välj din åldersgrupp för att anpassa spelet:', 'Under 13 år', '13 till 15 år', '16 år och äldre', 'ANNONSVAL', 'Det här gratisspelet fungerar utan internet. Välj din annonsinställning:', 'Personanpassade annonser', 'Icke-personanpassade annonser',
      'Undervattensljud', 'Havsmusik', 'Mina annonsval', 'Integritetspolicy', 'REVETS MUSIK', 'Räddade sköldpaddor', 'Hittade kistor', 'Samlade pärlor', 'Stjärnor totalt'],
    C: ['Korallagunen', 'Sköldpaddsbukten', 'Pärlemorträdgårdarna', 'Smaragdvraken', 'Strömmarnas kanjon', 'De lysande grottorna', 'Pärlrevet', 'Sjunkna galeoner', 'Ametistgraven', 'Atlantis helgedom', '{c}/10 uppdrag'],
    D: ['Skattkistjakt', 'Pärlskörd', 'Slutstrid: Jättemaneten', 'KAPTENENS GUIDE', 'NU KÖR VI!', '+30 s O₂ & SKROV', 'KARTA ÖVER 10 HAV', 'SKATTLOGG'],
    E: ['BÖRJA OM', 'Aktivera de numrerade pärlorna i ordningen 1 → 2 → 3 med GRIPKLON för att öppna den skyddade kistan!', 'Ta den gyllene nyckeln med GRIPKLON och bär den till låset för att bryta skölden!', 'Steg 1/2: Ta den gyllene nyckeln (GRIPKLO) för att öppna låset', 'Steg 1/2: Bär den gyllene nyckeln till det lysande låset!', 'Tips: skicka SONAREN mot kristallen för att vända strömmen (8 s)!', 'Klipp av repnäten med GRIPKLON för att befria dina vänner!'],
    F: ['Steg 1/2: Vrid den gyllene ventilen (GRIPKLO / SONAR) → Öppna grinden', 'Steg 1/2: Aktivera pärlorna i ordningen 1 → 2 → 3 (GRIPKLO)'],
    G: ['SLUT PÅ SYRE!', 'SKROVET ÄR SKADAT!']
  },
  'da-DK': {
    A: ['Send SONAREN ud for at finde relikvierne, og tag dem med GRIBEKLOEN!', 'Uskadeliggør alle miner på afstand med SONAREN!', 'Svøm hen til din havven, så den følger efter dig!', 'Eskortér din ven til den lysende helligdom!', 'Luk alle lysende termiske ventiler med GRIBEKLOEN!', 'Scan de sjældne, bevægelige væsner med din SONAR!', 'Bedøv Kæmpegoplen med SONAREN, og snup dens kerner med GRIBEKLOEN!', 'Snup kisterne og de åbne perler med GRIBEKLOEN, før O₂ slipper op!'],
    B: ['Kæmpegoplen', 'Dybets dronning', 'Styr ubåden frit (berøringsstyr, tryk eller piletaster/WASD).', 'Gribeklo (Mellemrum / GRIBEKLO): befri skildpadderne, tag kister og åbne perler.', 'Sonar (E / SONAR): afslører skjulte skatte og driver elektriske gopler væk.', 'Ilt og turbo (Skift / TURBO): svøm over boblegejserne for at fylde luft på!', 'Revet stråler takket være dig, kaptajn!', 'O₂ tilbage', 'Skrog', 'Ingen panik! Fyld flaskerne op, eller prøv dykket igen.',
      'VELKOMMEN OM BORD', 'Vælg din aldersgruppe for at tilpasse spillet:', 'Under 13 år', '13 til 15 år', '16 år og derover', 'ANNONCEVALG', 'Dette gratis spil virker uden internet. Vælg din annonceindstilling:', 'Personlige annoncer', 'Ikke-personlige annoncer',
      'Undervandslyde', 'Havmusik', 'Mine annoncevalg', 'Privatlivspolitik', 'REVETS MUSIK', 'Reddede skildpadder', 'Fundne kister', 'Indsamlede perler', 'Stjerner i alt'],
    C: ['Korallagunen', 'Skildpaddebugten', 'Perlemorhaverne', 'Smaragdvragene', 'Strømmenes kløft', 'De lysende grotter', 'Perlerevet', 'Sunkne galeoner', 'Ametystgraven', 'Atlantis’ helligdom', '{c}/10 missioner'],
    D: ['Skattejagt', 'Perlehøst', 'Slutkamp: Kæmpegoplen', 'KAPTAJNENS GUIDE', 'AFSTED!', '+30 s O₂ & SKROG', 'KORT OVER DE 10 HAVE', 'SKATTELOGBOG'],
    E: ['START FORFRA', 'Aktivér de nummererede perler i rækkefølgen 1 → 2 → 3 med GRIBEKLOEN for at åbne den beskyttede kiste!', 'Tag den gyldne nøgle med GRIBEKLOEN, og bær den hen til låsen for at bryde skjoldet!', 'Trin 1/2: Tag den gyldne nøgle (GRIBEKLO) for at åbne låsen', 'Trin 1/2: Bær den gyldne nøgle hen til den lysende lås!', 'Tip: send SONAREN mod krystallen for at vende strømmen (8 s)!', 'Klip rebnettene over med GRIBEKLOEN for at befri dine venner!'],
    F: ['Trin 1/2: Drej den gyldne ventil (GRIBEKLO / SONAR) → Åbn lågen', 'Trin 1/2: Aktivér perlerne i rækkefølgen 1 → 2 → 3 (GRIBEKLO)'],
    G: ['TOM FOR ILT!', 'SKROGET ER SKADET!']
  },
  'no-NO': {
    A: ['Send SONAREN for å finne relikviene, og ta dem med KLOEN!', 'Uskadeliggjør alle minene på avstand med SONAREN!', 'Svøm bort til havvennen din så den følger deg!', 'Eskorter vennen din til den lysende helligdommen!', 'Steng alle de lysende termiske ventilene med KLOEN!', 'Skann de sjeldne, bevegelige skapningene med SONAREN!', 'Bedøv Kjempemaneten med SONAREN, og grip kjernene med KLOEN!', 'Grip kistene og de åpne perlene med KLOEN før O₂ tar slutt!'],
    B: ['Kjempemaneten', 'Dypets dronning', 'Styr ubåten fritt (berøringsstikke, trykk eller piltaster/WASD).', 'Griperarm (Mellomrom / KLO): befri skilpaddene, ta kister og åpne perler.', 'Sonar (E / SONAR): avslører skjulte skatter og skremmer bort elektriske maneter.', 'Oksygen og turbo (Skift / TURBO): svøm over boblegeysirene for å fylle på luft!', 'Revet skinner takket være deg, kaptein!', 'O₂ igjen', 'Skrog', 'Ingen panikk! Fyll flaskene eller prøv dykket på nytt.',
      'VELKOMMEN OM BORD', 'Velg aldersgruppen din for å tilpasse spillet:', 'Under 13 år', '13 til 15 år', '16 år og eldre', 'ANNONSEVALG', 'Dette gratisspillet fungerer uten internett. Velg annonseinnstillingen din:', 'Personlig tilpassede annonser', 'Ikke-personlig tilpassede annonser',
      'Undervannslyder', 'Havmusikk', 'Mine annonsevalg', 'Personvernerklæring', 'REVETS MUSIKK', 'Reddede skilpadder', 'Funne kister', 'Innsamlede perler', 'Stjerner totalt'],
    C: ['Korallagunen', 'Skilpaddebukta', 'Perlemorhagene', 'Smaragdvrakene', 'Strømmenes kløft', 'De lysende grottene', 'Perlerevet', 'Sunkne galeoner', 'Ametystgropa', 'Atlantis’ helligdom', '{c}/10 oppdrag'],
    D: ['Skattejakt', 'Perlehøsting', 'Sluttkamp: Kjempemaneten', 'KAPTEINENS GUIDE', 'AV GÅRDE!', '+30 s O₂ og SKROG', 'KART OVER 10 HAV', 'SKATTELOGG'],
    E: ['START PÅ NYTT', 'Aktiver de nummererte perlene i rekkefølgen 1 → 2 → 3 med KLOEN for å åpne den beskyttede kisten!', 'Ta den gylne nøkkelen med KLOEN og bær den til låsen for å knuse skjoldet!', 'Trinn 1/2: Ta den gylne nøkkelen (KLO) for å åpne låsen', 'Trinn 1/2: Bær den gylne nøkkelen til den lysende låsen!', 'Tips: send SONAREN mot krystallen for å snu strømmen (8 s)!', 'Klipp over taunettene med KLOEN for å befri vennene dine!'],
    F: ['Trinn 1/2: Vri den gylne ventilen (KLO / SONAR) → Åpne porten', 'Trinn 1/2: Aktiver perlene i rekkefølgen 1 → 2 → 3 (KLO)'],
    G: ['TOM FOR OKSYGEN!', 'SKROGET ER SKADET!']
  },
  'fi-FI': {
    A: ['Lähetä KAIKU löytämään jäänteet ja nappaa ne KOURALLA!', 'Tee kaikki miinat vaarattomiksi kaukaa KAIULLA!', 'Ui merikaverin luo, niin se seuraa sinua!', 'Saata kaverisi hohtavaan pyhäkköön!', 'Sulje kaikki hohtavat lämpöventtiilit KOURALLA!', 'Skannaa liikkuvat harvinaiset olennot KAIULLA!', 'Tainnuta Jättimeduusa KAIULLA ja nappaa sen ytimet KOURALLA!', 'Nappaa arkut ja avoimet helmet KOURALLA ennen kuin O₂ loppuu!'],
    B: ['Jättimeduusa', 'Syvyyksien kuningatar', 'Ohjaa sukellusvenettä vapaasti (kosketusohjain, napautus tai nuolinäppäimet/WASD).', 'Kourakäsi (Välilyönti / KOURA): vapauta kilpikonnat, ota arkut ja avoimet helmet.', 'Kaikuluotain (E / KAIKU): paljastaa piilotetut aarteet ja karkottaa sähkömeduusat.', 'Happi ja turbo (Vaihto / TURBO): ui kuplageysirien yli täyttääksesi ilmasi!', 'Riutta loistaa ansiostasi, kapteeni!', 'O₂ jäljellä', 'Runko', 'Ei hätää! Täytä säiliöt tai yritä sukellusta uudelleen.',
      'TERVETULOA KYYTIIN', 'Valitse ikäryhmäsi pelin asetusten sovittamiseksi:', 'Alle 13-vuotias', '13–15-vuotias', '16-vuotias tai vanhempi', 'MAINOSVALINNAT', 'Tämä ilmainen peli toimii ilman verkkoyhteyttä. Valitse mainosasetuksesi:', 'Personoidut mainokset', 'Personoimattomat mainokset',
      'Vedenalaiset äänet', 'Meren musiikki', 'Omat mainosvalintani', 'Tietosuojakäytäntö', 'RIUTAN MUSIIKKI', 'Pelastetut kilpikonnat', 'Löydetyt arkut', 'Kerätyt helmet', 'Tähdet yhteensä'],
    C: ['Korallilaguuni', 'Kilpikonnalahti', 'Helmiäispuutarhat', 'Smaragdihylyt', 'Virtausten kanjoni', 'Hohtavat luolat', 'Helmiriutta', 'Upponeet kaleonit', 'Ametistihauta', 'Atlantiksen pyhäkkö', '{c}/10 tehtävää'],
    D: ['Aarrearkkujen metsästys', 'Helmisato', 'Loppuvastus: Jättimeduusa', 'KAPTEENIN OPAS', 'MENNÄÄN!', '+30 s O₂ & RUNKO', '10 MEREN KARTTA', 'AARRELOKI'],
    E: ['ALOITA ALUSTA', 'Aktivoi numeroidut helmet järjestyksessä 1 → 2 → 3 KOURALLA avataksesi suojatun arkun!', 'Nappaa kultainen avain KOURALLA ja vie se lukkoon rikkoaksesi kilven!', 'Vaihe 1/2: Nappaa kultainen avain (KOURA) avataksesi lukon', 'Vaihe 1/2: Vie kultainen avain hohtavaan lukkoon!', 'Vinkki: lähetä KAIKU kristalliin kääntääksesi virran (8 s)!', 'Leikkaa köysiverkot KOURALLA vapauttaaksesi ystäväsi!'],
    F: ['Vaihe 1/2: Käännä kultaista venttiiliä (KOURA / KAIKU) → Avaa portti', 'Vaihe 1/2: Aktivoi helmet järjestyksessä 1 → 2 → 3 (KOURA)'],
    G: ['HAPPI LOPPUI!', 'RUNKO VAURIOITUI!']
  },
  'cs-CZ': {
    A: ['Vyšli SONAR, abys odhalil relikvie, a pak je seber KLEŠTĚMI!', 'Zneškodni všechny miny na dálku SONAREM!', 'Připluj k mořskému příteli, aby tě následoval!', 'Doprovoď přítele až do zářící svatyně!', 'Zavři KLEŠTĚMI všechny zářící termální ventily!', 'Naskenuj SONAREM vzácné pohyblivé tvory!', 'Omrač Obří Medúzu SONAREM a pak jí KLEŠTĚMI vezmi jádra!', 'Seber KLEŠTĚMI truhly a otevřené perly, než dojde O₂!'],
    B: ['Obří Medúza', 'Královna Hlubin', 'Ovládej ponorku volně (dotykový ovladač, klepnutí nebo šipky/WASD).', 'Klešťové rameno (Mezerník / KLEŠTĚ): osvoboď želvy, seber truhly a otevřené perly.', 'Sonar (E / SONAR): odhalí skryté poklady a odežene elektrické medúzy.', 'Kyslík a turbo (Shift / TURBO): proplouvej nad bublinovými gejzíry a doplň vzduch!', 'Korálový útes září díky tobě, kapitáne!', 'Zbývající O₂', 'Trup', 'Žádná panika! Doplň lahve, nebo se zkus potopit znovu.',
      'VÍTEJ NA PALUBĚ', 'Vyber svou věkovou skupinu pro nastavení hry:', 'Méně než 13 let', '13 až 15 let', '16 let a více', 'VOLBA REKLAM', 'Tato hra zdarma funguje bez internetu. Vyber nastavení reklam:', 'Personalizované reklamy', 'Nepersonalizované reklamy',
      'Podvodní zvuky', 'Hudba oceánu', 'Moje volba reklam', 'Zásady ochrany soukromí', 'HUDBA ÚTESU', 'Zachráněné želvy', 'Nalezené truhly', 'Sebrané perly', 'Hvězd celkem'],
    C: ['Korálová laguna', 'Želví zátoka', 'Perleťové zahrady', 'Smaragdové vraky', 'Kaňon proudů', 'Zářící jeskyně', 'Perlový útes', 'Potopené galeony', 'Ametystový příkop', 'Svatyně Atlantidy', '{c}/10 misí'],
    D: ['Lov na truhly', 'Sklizeň perel', 'Závěrečný souboj: Obří Medúza', 'KAPITÁNŮV PRŮVODCE', 'JEDEME!', '+30 s O₂ a TRUP', 'MAPA 10 OCEÁNŮ', 'DENÍK POKLADŮ'],
    E: ['ZAČÍT ZNOVU', 'Aktivuj KLEŠTĚMI očíslované perly v pořadí 1 → 2 → 3 a otevři chráněnou truhlu!', 'Seber KLEŠTĚMI zlatý klíč a dones ho k zámku, abys rozbil štít!', 'Krok 1/2: Seber zlatý klíč (KLEŠTĚ) a otevři zámek', 'Krok 1/2: Dones zlatý klíč k zářícímu zámku!', 'Tip: vyšli SONAR na krystal a otoč proud (8 s)!', 'Přestřihni KLEŠTĚMI provazové sítě a osvoboď přátele!'],
    F: ['Krok 1/2: Otoč zlatým ventilem (KLEŠTĚ / SONAR) → Otevři mříž', 'Krok 1/2: Aktivuj perly v pořadí 1 → 2 → 3 (KLEŠTĚ)'],
    G: ['DOŠEL KYSLÍK!', 'TRUP POŠKOZEN!']
  },
  'hu-HU': {
    A: ['Küldd ki a SZONÁRT, hogy megtaláld az ereklyéket, aztán fogd meg őket a KAROMMAL!', 'Hatástalanítsd az összes aknát távolról a SZONÁRRAL!', 'Ússz a tengeri társadhoz, hogy kövessen!', 'Kísérd el a társadat a ragyogó szentélyig!', 'Zárd el a KAROMMAL az összes világító hőforrás-szelepet!', 'Szkenneld be a SZONÁRRAL a mozgó ritka lényeket!', 'Kábítsd el az Óriás Medúzát a SZONÁRRAL, aztán vedd el a magjait a KAROMMAL!', 'Kapd el a ládákat és a nyitott gyöngyöket a KAROMMAL, mielőtt elfogy az O₂!'],
    B: ['Óriás Medúza', 'A Mélység Királynője', 'Irányítsd szabadon a tengeralattjárót (érintős kar, koppintás vagy nyilak/WASD).', 'Karom (Szóköz / KAROM): szabadítsd ki a teknősöket, szedd fel a ládákat és a nyitott gyöngyöket.', 'Szonár (E / SZONÁR): felfedi a rejtett kincseket és elriasztja az elektromos medúzákat.', 'Oxigén és turbó (Shift / TURBÓ): ússz át a buborékgejzírek fölött, hogy feltöltsd a levegőt!', 'A zátony miattad ragyog, kapitány!', 'Maradék O₂', 'Törzs', 'Semmi pánik! Töltsd fel a palackokat, vagy merülj újra.',
      'ÜDV A FEDÉLZETEN', 'Válaszd ki a korcsoportodat a játék beállításaihoz:', '13 évesnél fiatalabb', '13–15 éves', '16 éves vagy idősebb', 'HIRDETÉSI BEÁLLÍTÁSOK', 'Ez az ingyenes játék internet nélkül is működik. Válaszd ki a hirdetési beállítást:', 'Személyre szabott hirdetések', 'Nem személyre szabott hirdetések',
      'Víz alatti hangok', 'Óceáni zene', 'Hirdetési beállításaim', 'Adatvédelmi szabályzat', 'A ZÁTONY ZENÉI', 'Megmentett teknősök', 'Megtalált ládák', 'Összegyűjtött gyöngyök', 'Összes csillag'],
    C: ['Korall-lagúna', 'Teknős-öböl', 'Gyöngyházkertek', 'Smaragd roncsok', 'Áramlatok kanyonja', 'Világító barlangok', 'Gyöngyzátony', 'Elsüllyedt gályák', 'Ametiszt-árok', 'Atlantisz szentélye', '{c}/10 küldetés'],
    D: ['Ládavadászat', 'Gyöngyszüret', 'Főellenség: Óriás Medúza', 'A KAPITÁNY KALAUZA', 'INDULÁS!', '+30 mp O₂ és TÖRZS', 'A 10 ÓCEÁN TÉRKÉPE', 'KINCSNAPLÓ'],
    E: ['ÚJRAKEZDÉS', 'Aktiváld a KAROMMAL a számozott gyöngyöket 1 → 2 → 3 sorrendben, hogy kinyisd a védett ládát!', 'Fogd meg a KAROMMAL az aranykulcsot, és vidd a zárhoz, hogy összetörd a pajzsot!', '1/2. lépés: Fogd meg az aranykulcsot (KAROM) a zár kinyitásához', '1/2. lépés: Vidd az aranykulcsot a világító zárhoz!', 'Tipp: küldd a SZONÁRT a kristályra, hogy megfordítsd az áramlatot (8 mp)!', 'Vágd el a KAROMMAL a kötélhálókat, hogy kiszabadítsd a barátaidat!'],
    F: ['1/2. lépés: Fordítsd el az aranyszelepet (KAROM / SZONÁR) → Nyisd ki a rácsot', '1/2. lépés: Aktiváld a gyöngyöket 1 → 2 → 3 sorrendben (KAROM)'],
    G: ['ELFOGYOTT AZ OXIGÉN!', 'MEGSÉRÜLT A TÖRZS!']
  },
  'ro': {
    A: ['Trimite SONARUL ca să descoperi relicvele, apoi ia-le cu CLEȘTELE!', 'Dezamorsează toate minele de la distanță cu SONARUL!', 'Apropie-te de prietenul marin ca să te urmeze!', 'Escortează-ți prietenul până la sanctuarul luminos!', 'Închide toate supapele termale luminoase cu CLEȘTELE!', 'Scanează creaturile rare care se mișcă cu SONARUL!', 'Amețește Meduza Uriașă cu SONARUL, apoi ia-i nucleele cu CLEȘTELE!', 'Prinde cuferele și perlele deschise cu CLEȘTELE înainte să se termine O₂!'],
    B: ['Meduza Uriașă', 'Regina Abisului', 'Pilotează liber submarinul (manetă tactilă, atingere sau săgeți/WASD).', 'Brațul cu clește (Spațiu / CLEȘTE): eliberează țestoasele, ia cuferele și perlele deschise.', 'Sonar (E / SONAR): dezvăluie comorile ascunse și alungă meduzele electrice.', 'Oxigen și turbo (Shift / TURBO): treci peste gheizerele de bule ca să-ți reîncarci aerul!', 'Reciful strălucește datorită ție, căpitane!', 'O₂ rămas', 'Carcasă', 'Fără panică! Reumple buteliile sau încearcă din nou scufundarea.',
      'BINE AI VENIT LA BORD', 'Alege-ți grupa de vârstă pentru a adapta setările jocului:', 'Sub 13 ani', 'Între 13 și 15 ani', '16 ani și peste', 'OPȚIUNI DE RECLAME', 'Acest joc gratuit funcționează fără internet. Alege setarea pentru reclame:', 'Reclame personalizate', 'Reclame nepersonalizate',
      'Efecte sonore subacvatice', 'Muzica oceanului', 'Opțiunile mele de reclame', 'Politica de confidențialitate', 'MUZICA RECIFULUI', 'Țestoase salvate', 'Cufere găsite', 'Perle adunate', 'Total stele'],
    C: ['Laguna de Corali', 'Golful Țestoaselor', 'Grădinile de Sidef', 'Epavele de Smarald', 'Canionul Curenților', 'Peșterile Luminoase', 'Reciful Perlelor', 'Galioane Scufundate', 'Groapa de Ametist', 'Sanctuarul Atlantidei', '{c}/10 misiuni'],
    D: ['Vânătoarea de cufere', 'Recolta de perle', 'Lupta finală: Meduza Uriașă', 'GHIDUL CĂPITANULUI', 'HAI SĂ PORNIM!', '+30 s O₂ și CARCASĂ', 'HARTA CELOR 10 OCEANE', 'JURNALUL COMORILOR'],
    E: ['ÎNCEPE DIN NOU', 'Activează cu CLEȘTELE perlele numerotate în ordinea 1 → 2 → 3 ca să deschizi cufărul protejat!', 'Ia cheia de aur cu CLEȘTELE și du-o la lacăt ca să spargi scutul!', 'Pasul 1/2: Ia cheia de aur (CLEȘTE) ca să deschizi lacătul', 'Pasul 1/2: Du cheia de aur la lacătul luminos!', 'Sfat: trimite SONARUL spre cristal ca să inversezi curentul (8 s)!', 'Taie plasele de frânghie cu CLEȘTELE ca să-ți eliberezi prietenii!'],
    F: ['Pasul 1/2: Rotește supapa aurie (CLEȘTE / SONAR) → Deschide grilajul', 'Pasul 1/2: Activează perlele în ordinea 1 → 2 → 3 (CLEȘTE)'],
    G: ['S-A TERMINAT OXIGENUL!', 'CARCASĂ AVARIATĂ!']
  },
  'sk': {
    A: ['Vyšli SONAR, aby si odhalil relikvie, a potom ich vezmi KLIEŠŤAMI!', 'Zneškodni všetky míny na diaľku SONAROM!', 'Priplávaj k morskému priateľovi, aby ťa nasledoval!', 'Odprevaď priateľa až do žiariacej svätyne!', 'Zatvor KLIEŠŤAMI všetky žiariace termálne ventily!', 'Naskenuj SONAROM vzácne pohyblivé tvory!', 'Omráč Obriu Medúzu SONAROM a potom jej KLIEŠŤAMI vezmi jadrá!', 'Chyť KLIEŠŤAMI truhlice a otvorené perly, kým nedôjde O₂!'],
    B: ['Obria Medúza', 'Kráľovná Hlbín', 'Ovládaj ponorku voľne (dotykový ovládač, ťuknutie alebo šípky/WASD).', 'Kliešťové rameno (Medzerník / KLIEŠTE): oslobodzuj korytnačky, ber truhlice a otvorené perly.', 'Sonar (E / SONAR): odhalí skryté poklady a odoženie elektrické medúzy.', 'Kyslík a turbo (Shift / TURBO): preplávaj nad bublinkovými gejzírmi a doplň vzduch!', 'Koralový útes žiari vďaka tebe, kapitán!', 'Zostávajúci O₂', 'Trup', 'Žiadna panika! Doplň fľaše alebo sa skús ponoriť znova.',
      'VITAJ NA PALUBE', 'Vyber svoju vekovú skupinu na nastavenie hry:', 'Menej ako 13 rokov', '13 až 15 rokov', '16 rokov a viac', 'VOĽBA REKLÁM', 'Táto bezplatná hra funguje bez internetu. Vyber nastavenie reklám:', 'Prispôsobené reklamy', 'Neprispôsobené reklamy',
      'Podvodné zvuky', 'Hudba oceánu', 'Moja voľba reklám', 'Zásady ochrany súkromia', 'HUDBA ÚTESU', 'Zachránené korytnačky', 'Nájdené truhlice', 'Zozbierané perly', 'Hviezd spolu'],
    C: ['Koralová lagúna', 'Korytnačia zátoka', 'Perleťové záhrady', 'Smaragdové vraky', 'Kaňon prúdov', 'Žiariace jaskyne', 'Perlový útes', 'Potopené galeóny', 'Ametystová priekopa', 'Svätyňa Atlantídy', '{c}/10 misií'],
    D: ['Lov na truhlice', 'Zber perál', 'Záverečný súboj: Obria Medúza', 'KAPITÁNOV SPRIEVODCA', 'IDEME NA TO!', '+30 s O₂ a TRUP', 'MAPA 10 OCEÁNOV', 'DENNÍK POKLADOV'],
    E: ['ZAČAŤ ZNOVA', 'Aktivuj KLIEŠŤAMI očíslované perly v poradí 1 → 2 → 3 a otvor chránenú truhlicu!', 'Vezmi KLIEŠŤAMI zlatý kľúč a dones ho k zámke, aby si rozbil štít!', 'Krok 1/2: Vezmi zlatý kľúč (KLIEŠTE) a otvor zámku', 'Krok 1/2: Dones zlatý kľúč k žiariacej zámke!', 'Tip: vyšli SONAR na kryštál a otoč prúd (8 s)!', 'Prestrihni KLIEŠŤAMI povrazové siete a osloboď priateľov!'],
    F: ['Krok 1/2: Otoč zlatým ventilom (KLIEŠTE / SONAR) → Otvor mrežu', 'Krok 1/2: Aktivuj perly v poradí 1 → 2 → 3 (KLIEŠTE)'],
    G: ['DOŠIEL KYSLÍK!', 'TRUP POŠKODENÝ!']
  },
  'uk': {
    A: ['Надішли СОНАР, щоб знайти реліквії, а потім хапай їх КЛЕШНЕЮ!', 'Знешкодь усі міни на відстані СОНАРОМ!', 'Підпливи до морського друга, щоб він плив за тобою!', 'Супроводь друга до сяючого святилища!', 'Закрий КЛЕШНЕЮ всі сяючі термальні клапани!', 'Проскануй СОНАРОМ рідкісних рухливих істот!', 'Приголомш Гігантську Медузу СОНАРОМ, а потім хапай її ядра КЛЕШНЕЮ!', 'Хапай скрині й відкриті перли КЛЕШНЕЮ, поки не скінчився O₂!'],
    B: ['Гігантська Медуза', 'Королева Безодні', 'Вільно керуй підводним човном (сенсорний джойстик, дотик або стрілки/WASD).', 'Клешня (Пробіл / КЛЕШНЯ): звільняй черепах, бери скрині та відкриті перли.', 'Сонар (E / СОНАР): виявляє сховані скарби й відганяє електричних медуз.', 'Кисень і турбо (Shift / ТУРБО): пропливай над гейзерами бульбашок, щоб поповнити повітря!', 'Риф сяє завдяки тобі, капітане!', 'Залишилось O₂', 'Корпус', 'Без паніки! Наповни балони або пірни ще раз.',
      'ЛАСКАВО ПРОСИМО НА БОРТ', 'Обери свою вікову групу, щоб налаштувати гру:', 'До 13 років', 'Від 13 до 15 років', '16 років і більше', 'НАЛАШТУВАННЯ РЕКЛАМИ', 'Ця безкоштовна гра працює без інтернету. Обери налаштування реклами:', 'Персоналізована реклама', 'Неперсоналізована реклама',
      'Підводні звуки', 'Музика океану', 'Мої налаштування реклами', 'Політика конфіденційності', 'МУЗИКА РИФУ', 'Врятовано черепах', 'Знайдено скринь', 'Зібрано перлин', 'Усього зірок'],
    C: ['Коралова лагуна', 'Черепахова затока', 'Перламутрові сади', 'Смарагдові уламки', 'Каньйон течій', 'Сяючі печери', 'Перлинний риф', 'Затонулі галеони', 'Аметистова западина', 'Святилище Атлантиди', '{c}/10 місій'],
    D: ['Полювання на скрині', 'Збір перлин', 'Бос: Гігантська Медуза', 'ПОСІБНИК КАПІТАНА', 'ВПЕРЕД!', '+30 с O₂ і КОРПУС', 'МАПА 10 ОКЕАНІВ', 'ЖУРНАЛ СКАРБІВ'],
    E: ['ПОЧАТИ ЗНОВУ', 'Активуй КЛЕШНЕЮ пронумеровані перлини в порядку 1 → 2 → 3, щоб відкрити захищену скриню!', 'Схопи КЛЕШНЕЮ золотий ключ і віднеси його до замка, щоб зламати щит!', 'Крок 1/2: Схопи золотий ключ (КЛЕШНЯ), щоб відкрити замок', 'Крок 1/2: Віднеси золотий ключ до сяючого замка!', 'Порада: надішли СОНАР на кристал, щоб змінити напрям течії (8 с)!', 'Переріж КЛЕШНЕЮ мотузяні сітки, щоб звільнити друзів!'],
    G: ['КИСЕНЬ СКІНЧИВСЯ!', 'КОРПУС ПОШКОДЖЕНО!']
  },
  'el-GR': {
    A: ['Στείλε το ΣΟΝΑΡ για να βρεις τα κειμήλια και πιάσ’ τα με τη ΔΑΓΚΑΝΑ!', 'Εξουδετέρωσε όλες τις νάρκες από απόσταση με το ΣΟΝΑΡ!', 'Πλησίασε τον θαλάσσιο φίλο σου για να σε ακολουθήσει!', 'Συνόδευσε τον φίλο σου ως το φωτεινό ιερό!', 'Κλείσε όλες τις φωτεινές θερμικές βαλβίδες με τη ΔΑΓΚΑΝΑ!', 'Σάρωσε με το ΣΟΝΑΡ τα σπάνια πλάσματα που κινούνται!', 'Ζάλισε τη Γιγάντια Μέδουσα με το ΣΟΝΑΡ και πάρε τους πυρήνες της με τη ΔΑΓΚΑΝΑ!', 'Πιάσε τα σεντούκια και τα ανοιχτά μαργαριτάρια με τη ΔΑΓΚΑΝΑ πριν τελειώσει το O₂!'],
    B: ['Γιγάντια Μέδουσα', 'Βασίλισσα της Αβύσσου', 'Οδήγησε ελεύθερα το υποβρύχιο (χειριστήριο αφής, πάτημα ή βελάκια/WASD).', 'Δαγκάνα (Διάστημα / ΔΑΓΚΑΝΑ): ελευθέρωσε τις χελώνες, πάρε σεντούκια και ανοιχτά μαργαριτάρια.', 'Σόναρ (E / ΣΟΝΑΡ): αποκαλύπτει κρυμμένους θησαυρούς και διώχνει τις ηλεκτρικές μέδουσες.', 'Οξυγόνο και τούρμπο (Shift / ΤΟΥΡΜΠΟ): πέρνα πάνω από τους πίδακες φυσαλίδων για να γεμίσεις αέρα!', 'Ο ύφαλος λάμπει χάρη σε σένα, καπετάνιε!', 'O₂ που απομένει', 'Σκάφος', 'Μην πανικοβάλλεσαι! Γέμισε τις φιάλες ή δοκίμασε ξανά την κατάδυση.',
      'ΚΑΛΩΣ ΗΡΘΕΣ ΣΤΟ ΣΚΑΦΟΣ', 'Επίλεξε την ηλικιακή σου ομάδα για να προσαρμοστεί το παιχνίδι:', 'Κάτω από 13 ετών', '13 έως 15 ετών', '16 ετών και άνω', 'ΕΠΙΛΟΓΕΣ ΔΙΑΦΗΜΙΣΕΩΝ', 'Αυτό το δωρεάν παιχνίδι λειτουργεί χωρίς ίντερνετ. Επίλεξε ρύθμιση διαφημίσεων:', 'Εξατομικευμένες διαφημίσεις', 'Μη εξατομικευμένες διαφημίσεις',
      'Υποβρύχιοι ήχοι', 'Μουσική του ωκεανού', 'Οι επιλογές μου για διαφημίσεις', 'Πολιτική απορρήτου', 'ΜΟΥΣΙΚΗ ΤΟΥ ΥΦΑΛΟΥ', 'Χελώνες που σώθηκαν', 'Σεντούκια που βρέθηκαν', 'Μαργαριτάρια που μαζεύτηκαν', 'Σύνολο αστεριών'],
    C: ['Λιμνοθάλασσα των Κοραλλιών', 'Κόλπος των Χελωνών', 'Κήποι του Σεντεφιού', 'Σμαραγδένια Ναυάγια', 'Φαράγγι των Ρευμάτων', 'Φωτεινές Σπηλιές', 'Ύφαλος των Μαργαριταριών', 'Βυθισμένες Γαλέρες', 'Τάφρος του Αμέθυστου', 'Ιερό της Ατλαντίδας', '{c}/10 αποστολές'],
    D: ['Κυνήγι σεντουκιών', 'Συγκομιδή μαργαριταριών', 'Τελική μάχη: Γιγάντια Μέδουσα', 'ΟΔΗΓΟΣ ΤΟΥ ΚΑΠΕΤΑΝΙΟΥ', 'ΠΑΜΕ!', '+30 δλ O₂ και ΣΚΑΦΟΣ', 'ΧΑΡΤΗΣ ΤΩΝ 10 ΩΚΕΑΝΩΝ', 'ΗΜΕΡΟΛΟΓΙΟ ΘΗΣΑΥΡΩΝ'],
    E: ['ΑΠΟ ΤΗΝ ΑΡΧΗ', 'Ενεργοποίησε με τη ΔΑΓΚΑΝΑ τα αριθμημένα μαργαριτάρια με σειρά 1 → 2 → 3 για να ανοίξεις το προστατευμένο σεντούκι!', 'Πιάσε το χρυσό κλειδί με τη ΔΑΓΚΑΝΑ και πήγαινέ το στην κλειδαριά για να σπάσεις την ασπίδα!', 'Βήμα 1/2: Πιάσε το χρυσό κλειδί (ΔΑΓΚΑΝΑ) για να ανοίξεις την κλειδαριά', 'Βήμα 1/2: Πήγαινε το χρυσό κλειδί στη φωτεινή κλειδαριά!', 'Συμβουλή: στείλε ΣΟΝΑΡ στον κρύσταλλο για να αντιστρέψεις το ρεύμα (8 δλ)!', 'Κόψε τα σχοινένια δίχτυα με τη ΔΑΓΚΑΝΑ για να ελευθερώσεις τους φίλους σου!'],
    F: ['Βήμα 1/2: Γύρισε τη χρυσή βαλβίδα (ΔΑΓΚΑΝΑ / ΣΟΝΑΡ) → Άνοιξε την πύλη', 'Βήμα 1/2: Ενεργοποίησε τα μαργαριτάρια με σειρά 1 → 2 → 3 (ΔΑΓΚΑΝΑ)'],
    G: ['ΤΕΛΕΙΩΣΕ ΤΟ ΟΞΥΓΟΝΟ!', 'ΖΗΜΙΑ ΣΤΟ ΣΚΑΦΟΣ!']
  }
};

/** Applique les compléments : seulement là où le texte est encore l'anglais d'origine (ou absent). */
export function applyCompleteTranslations(TRANSLATIONS) {
  const EN = TRANSLATIONS['en-US'];
  for (const [code, groups] of Object.entries(COMPLETE_RAW)) {
    const dict = TRANSLATIONS[code];
    if (!dict) continue;
    for (const [g, values] of Object.entries(groups)) {
      const keys = GROUPS[g];
      if (!keys || keys.length !== values.length) continue; // sécurité : jamais de décalage
      keys.forEach((k, i) => {
        if (dict[k] === undefined || dict[k] === EN[k]) dict[k] = values[i];
      });
    }
  }
}
