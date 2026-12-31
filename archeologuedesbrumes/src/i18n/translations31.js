// L’Archéologue des Brumes — Assemblage complet des 31 langues (CONTE GAMES STUDIO)
// Garantit 31 langues exactes (fr-FR, en-US, es-ES, ja-JP, ko-KR + 24 langues Google Play + el-GR + zh-TW), RTL ar & iw-IL.

import { RAW_A, COMPACT_A } from './langsA.js';
import { COMPACT_B } from './langsB.js';

export const SUPPORTED_LANGUAGES = [
  { code: 'fr-FR',  nativeName: 'Français',            rtl: false },
  { code: 'en-US',  nativeName: 'English',             rtl: false },
  { code: 'es-ES',  nativeName: 'Español',             rtl: false },
  { code: 'ja-JP',  nativeName: '日本語',               rtl: false },
  { code: 'ko-KR',  nativeName: '한국어',               rtl: false },
  { code: 'de-DE',  nativeName: 'Deutsch',             rtl: false },
  { code: 'it-IT',  nativeName: 'Italiano',            rtl: false },
  { code: 'tr-TR',  nativeName: 'Türkçe',              rtl: false },
  { code: 'pt-BR',  nativeName: 'Português',           rtl: false },
  { code: 'es-419', nativeName: 'Español Latino',      rtl: false },
  { code: 'ar',     nativeName: 'العربية',             rtl: true  },
  { code: 'zh-CN',  nativeName: '简体中文',             rtl: false },
  { code: 'hi-IN',  nativeName: 'हिन्दी',               rtl: false },
  { code: 'ru-RU',  nativeName: 'Русский',             rtl: false },
  { code: 'nl-NL',  nativeName: 'Nederlands',          rtl: false },
  { code: 'pl-PL',  nativeName: 'Polski',              rtl: false },
  { code: 'id',     nativeName: 'Bahasa Indonesia',    rtl: false },
  { code: 'th',     nativeName: 'ไทย',                 rtl: false },
  { code: 'vi',     nativeName: 'Tiếng Việt',          rtl: false },
  { code: 'sv-SE',  nativeName: 'Svenska',             rtl: false },
  { code: 'da-DK',  nativeName: 'Dansk',               rtl: false },
  { code: 'no-NO',  nativeName: 'Norsk',               rtl: false },
  { code: 'fi-FI',  nativeName: 'Suomi',               rtl: false },
  { code: 'cs-CZ',  nativeName: 'Čeština',             rtl: false },
  { code: 'hu-HU',  nativeName: 'Magyar',              rtl: false },
  { code: 'ro',     nativeName: 'Română',              rtl: false },
  { code: 'sk',     nativeName: 'Slovenčina',          rtl: false },
  { code: 'iw-IL',  nativeName: 'עברית',               rtl: true  },
  { code: 'uk',     nativeName: 'Українська',          rtl: false },
  { code: 'el-GR',  nativeName: 'Ελληνικά',            rtl: false },
  { code: 'zh-TW',  nativeName: '繁體中文',             rtl: false }
];

const RELIC_KEYS = [
  'sun_medallion', 'scarab_emerald', 'quetzal_jade', 'lunar_disc', 'jade_mask',
  'terracotta_urn', 'stone_compass', 'temple_crystal', 'serpent_ring', 'forest_crown',
  'astrolabe', 'oil_lamp', 'obsidian_idol', 'star_tablet', 'trident_shell',
  'pearl_crown', 'eagle_crest', 'sand_sphinx', 'frost_seal', 'lost_chalice'
];

function expandCompact(c) {
  const dict = {
    game_title: c.t,
    game_subtitle: c.sub,
    play: c.p,
    continue_expedition: c.r,
    map_btn: c.m,
    map_title: c.m,
    collection: c.c,
    daily_challenge: c.d,
    chest_btn: c.ch,
    shop_btn: c.sh,
    playlist: c.mu,
    more_apps: c.ap,
    home: c.ho,
    back: c.ba,
    close: c.cl,
    ok: c.ok,
    cancel: c.ca,
    resume_btn: c.r,
    settings: c.se,
    help: c.he,
    level_ratio: c.lr,
    level_n: c.ln,
    chapter_label: c.chl,
    relics_hud: c.rh,
    time_hud: c.th,
    tries_hud: c.tr,
    hint_btn: c.hi,
    retry_btn: c.rt,
    ready_btn: c.cv,
    pause_title: c.pt,
    pause_desc: c.pd,
    phase_observe_banner: c.ob,
    phase_covering_banner: c.cb,
    phase_dig_banner: c.db,
    breather_badge: c.br,
    crust_tip: c.cr,
    tuto_title: c.tuT,
    tuto_body: c.tuB,
    tuto_crust_title: c.tcT,
    tuto_crust_body: c.tcB,
    victory_title: c.vt,
    victory_sub: c.vs,
    next_level: c.nx,
    coins_earned: c.co,
    new_relic_badge: c.nr,
    defeat_title: c.dt,
    defeat_time: c.dtm,
    defeat_tries: c.dtr,
    second_chance_ad: c.sca,
    second_chance_coins: c.scc,
    ad_loading: c.adl,
    collection_title: c.ct,
    tab_relics: c.tabR,
    tab_tools: c.tabT,
    tab_brushes: c.tabB,
    relic_locked_desc: c.rlk,
    tool_hint_name: c.tls[0],
    tool_hint_desc: c.tls[1],
    tool_loupe_name: c.tls[2],
    tool_loupe_desc: c.tls[3],
    tool_trowel_name: c.tls[4],
    tool_trowel_desc: c.tls[5],
    tool_sandglass_name: c.tls[6],
    tool_sandglass_desc: c.tls[7],
    buy_coins: c.buy,
    watch_ad_free: c.wad,
    skin_teak: c.sks[0],
    skin_jade: c.sks[1],
    skin_cobalt: c.sks[2],
    skin_gold: c.sks[3],
    skin_active: c.sks[4],
    skin_select: c.sks[5],
    skin_locked: c.skLock,
    chest_title: c.cht,
    chest_claim: c.chc,
    chest_claimed: c.chd,
    daily_done_note: c.ddn,
    playlist_title: c.plt,
    playlist_empty_note: c.ple,
    playlist_ready: c.plr,
    playlist_playing: c.plp,
    playlist_pending: c.plw,
    track_theme: c.trks[0],
    settings_music: c.sm,
    settings_sfx: c.ss,
    settings_language: c.sl,
    settings_calm: c.sc,
    settings_privacy: c.sp,
    settings_ad_choices: c.sa,
    settings_reset: c.sr,
    settings_reset_confirm: c.src,
    age_title: c.at,
    age_desc: c.ad,
    age_under13: c.au,
    age_13_15: c.am,
    age_16_plus: c.ap2,
    rgpd_title: c.gt,
    rgpd_desc: c.gd,
    rgpd_personalized: c.gp,
    rgpd_non_personalized: c.gn,
    help_title: c.ht,
    help_rule_1: c.hrs[0],
    help_rule_2: c.hrs[1],
    help_rule_3: c.hrs[2],
    help_rule_4: c.hrs[3]
  };

  for (let i = 0; i < 10; i++) {
    dict[`ch${i + 1}_name`] = c.cns[i];
    dict[`track_ch${i + 1}`] = c.trks[i + 1];
  }
  for (let i = 0; i < 20; i++) {
    const rk = RELIC_KEYS[i];
    dict[`relic_${rk}`] = c.rls[i * 2];
    dict[`lore_${rk}`] = c.rls[i * 2 + 1];
  }
  return dict;
}

const MISSION_LABELS_31 = {
  'fr-FR': ['Fouille Classique', 'Dalles Scellées · 1er coup gratuit', 'Relique Dorée · +4s & +5 Or', 'Expédition Éclair · +5 Or', 'Sanctuaire Calme', 'Série ×{n}'],
  'en-US': ['Classic Dig', 'Sealed Slabs · Free 1st Tap', 'Golden Relic · +4s & +5 Gold', 'Blitz Dig · +5 Gold', 'Calm Sanctuary', 'Streak ×{n}'],
  'es-ES': ['Excavación Clásica', 'Losas Selladas · 1.er golpe gratis', 'Reliquia Dorada · +4s y +5 Oro', 'Excavación Relámpago · +5 Oro', 'Santuario Tranquilo', 'Racha ×{n}'],
  'ja-JP': ['クラシック発掘', '封印石板・初撃無料', '黄金の遺物・+4秒＆+5金貨', '電光発掘・+5金貨', '静寂の聖域', '連続 ×{n}'],
  'ko-KR': ['클래식 발굴', '봉인 석판 · 첫 타격 무료', '황금 유물 · +4초 & +5골드', '스피드 발굴 · +5골드', '평온한 성소', '연속 ×{n}'],
  'de-DE': ['Klassische Grabung', 'Versiegelte Platten · 1. Schlag frei', 'Goldrelikt · +4s & +5 Gold', 'Blitz-Grabung · +5 Gold', 'Ruhiges Heiligtum', 'Serie ×{n}'],
  'it-IT': ['Scavo Classico', 'Lastre Sigillate · 1° colpo gratis', 'Reliquia d’Oro · +4s e +5 Oro', 'Scavo Lampo · +5 Oro', 'Santuario Calmo', 'Serie ×{n}'],
  'tr-TR': ['Klasik Kazı', 'Mühürlü Taşlar · İlk vuruş bedava', 'Altın Kalıntı · +4sn & +5 Altın', 'Hızlı Kazı · +5 Altın', 'Sakin Tapınak', 'Seri ×{n}'],
  'pt-BR': ['Escavação Clássica', 'Lajes Seladas · 1º toque grátis', 'Relíquia Dourada · +4s e +5 Ouro', 'Escavação Relâmpago · +5 Ouro', 'Santuário Calmo', 'Sequência ×{n}'],
  'es-419': ['Excavación Clásica', 'Losas Selladas · 1er toque gratis', 'Reliquia de Oro · +4s y +5 Oro', 'Excavación Rápida · +5 Oro', 'Santuario Sereno', 'Racha ×{n}'],
  'ar': ['تنقيب كلاسيكي', 'ألواح مختومة · الضربة الأولى مجانية', 'أثر ذهبي · +4 ثوانٍ و+5 ذهب', 'تنقيب خاطف · +5 ذهب', 'ملاذ هادئ', 'سلسلة ×{n}'],
  'zh-CN': ['经典发掘', '封印石板·首次敲击免费', '黄金遗物·+4秒与+5金币', '极速发掘·+5金币', '宁静圣殿', '连击 ×{n}'],
  'hi-IN': ['क्लासिक खुदाई', 'सीलबंद पट्टियां · पहला वार मुफ्त', 'स्वर्ण अवशेष · +4सेकंड और +5 स्वर्ण', 'त्वरित खुदाई · +5 स्वर्ण', 'शांत अभयारण्य', 'श्रृंखला ×{n}'],
  'ru-RU': ['Классические раскопки', 'Запечатанные плиты · 1-й удар бесплатно', 'Золотая реликвия · +4с и +5 золота', 'Блиц-раскопки · +5 золота', 'Тихое святилище', 'Серия ×{n}'],
  'nl-NL': ['Klassieke Opgraving', 'Verzegelde Platen · 1e tik gratis', 'Gouden Relikwie · +4s & +5 Goud', 'Bliksemopgraving · +5 Goud', 'Rustig Heiligdom', 'Reeks ×{n}'],
  'pl-PL': ['Klasyczne Wykopaliska', 'Zapieczętowane Płyty · 1. cios gratis', 'Złoty Relikt · +4s i +5 Złota', 'Błyskawiczne Wykopaliska · +5 Złota', 'Spokojne Sanktuarium', 'Seria ×{n}'],
  'id': ['Penggalian Klasik', 'Lempeng Tersegel · Ketukan 1 gratis', 'Relik Emas · +4d & +5 Emas', 'Penggalian Kilat · +5 Emas', 'Kuil Tenang', 'Beruntun ×{n}'],
  'th': ['ขุดค้นคลาสสิก', 'แผ่นหินปิดผนึก · แตะครั้งแรกฟรี', 'โบราณวัตถุทองคำ · +4วิ และ +5ทอง', 'ขุดค้นสายฟ้า · +5ทอง', 'วิหารอันสงบ', 'ต่อเนื่อง ×{n}'],
  'vi': ['Khai Quật Cổ Điển', 'Phiến Đá Niêm Phong · Chạm đầu miễn phí', 'Di Vật Vàng · +4g & +5 Vàng', 'Khai Quật Chớp Nhoáng · +5 Vàng', 'Thánh Địa Yên Bình', 'Chuỗi ×{n}'],
  'sv-SE': ['Klassisk Utgrävning', 'Förseglade Plattor · 1:a tryck gratis', 'Gyllene Relik · +4s & +5 Guld', 'Blixtutgrävning · +5 Guld', 'Lugn Helgedom', 'Svit ×{n}'],
  'da-DK': ['Klassisk Udgravning', 'Forseglede Plader · 1. slag gratis', 'Gylden Relikvie · +4s & +5 Guld', 'Lynudgravning · +5 Guld', 'Rolig Helligdom', 'Stime ×{n}'],
  'no-NO': ['Klassisk Utgraving', 'Forseglede Plater · 1. trykk gratis', 'Gyllen Relikvie · +4s & +5 Gull', 'Lynutgraving · +5 Gull', 'Rolig Helligdom', 'Rekke ×{n}'],
  'fi-FI': ['Klassinen Kaivaus', 'Sinetöidyt Laatat · 1. isku ilmainen', 'Kultainen Muinaisjäännös · +4s & +5 Kultaa', 'Pikakaivaus · +5 Kultaa', 'Rauhallinen Pyhäkkö', 'Putki ×{n}'],
  'cs-CZ': ['Klasický Vykop', 'Zapečetěné Desky · 1. klepnutí zdarma', 'Zlatá Relikvie · +4s a +5 Zlata', 'Bleskový Vykop · +5 Zlata', 'Klidná Svatyně', 'Série ×{n}'],
  'hu-HU': ['Klasszikus Ásatás', 'Lepecsételt Lapok · 1. érintés ingyen', 'Arany Ereklye · +4mp és +5 Arany', 'Villámásatás · +5 Arany', 'Nyugodt Szentély', 'Sorozat ×{n}'],
  'ro': ['Săpătură Clasică', 'Lespezi Sigilate · Prima atingere gratis', 'Relicvă de Aur · +4s și +5 Aur', 'Săpătură Fulger · +5 Aur', 'Sanctuar Liniștit', 'Serie ×{n}'],
  'sk': ['Klasický Výkop', 'Zapečatené Dosky · 1. ťuknutie zadarmo', 'Zlatá Relikvia · +4s a +5 Zlata', 'Bleskový Výkop · +5 Zlata', 'Pokojná Svätyňa', 'Séria ×{n}'],
  'iw-IL': ['חפירה קלאסית', 'לוחות חתומים · הקשה ראשונה חינם', 'שריד זהב · +4 שניות ו-+5 זהב', 'חפירת בזק · +5 זהב', 'מקדש שליו', 'רצף ×{n}'],
  'uk': ['Класичні розкопки', 'Запечатані плити · 1-й удар безкоштовно', 'Золота реліквія · +4с і +5 золота', 'Бліц-розкопки · +5 золота', 'Спокійне святилище', 'Серія ×{n}'],
  'el-GR': ['Κλασική Ανασκαφή', 'Σφραγισμένες Πλάκες · 1ο χτύπημα δωρεάν', 'Χρυσό Κειμήλιο · +4δ & +5 Χρυσός', 'Αστραπιαία Ανασκαφή · +5 Χρυσός', 'Ήρεμο Ιερό', 'Σερί ×{n}'],
  'zh-TW': ['經典發掘', '封印石板・首次敲擊免費', '黃金遺物・+4秒與+5金幣', '極速發掘・+5金幣', '寧靜聖殿', '連擊 ×{n}']
};

// Système permanent 5 vies dès le niveau 5 (façon Candy Crush) — 31 langues complètes
const LIVES_LABELS_31 = {
  'fr-FR': [
    'PLUS DE VIES !', 'VIES D’EXPÉDITION',
    'Les 5 vies s’activent dès le niveau 5. Attendez la recharge ou rechargez immédiatement !',
    'Niveaux 1 à 4 libres. Dès le niveau 5, chaque défaite coûte 1 vie (+1 vie toutes les 5 min).',
    'Prochaine vie dans {time}', 'Vos 5 vies sont pleines !', 'Vies illimitées ∞ · {time}',
    'Cadeau du jour : 30 min ∞ (Gratuit)', 'Cadeau 30 min ∞ déjà pris aujourd’hui',
    '+1 Vie · {cost} Or', 'Pass 2 h ∞ · {cost} Or', '+1 Vie gratuite (Pub)',
    'Vies restantes : {cur} / {max}', 'Vies illimitées actives (∞)', 'Niveaux 1–4 : aucune vie perdue',
    '+1 Vie ajoutée !', 'Vies illimitées ∞ activées !'
  ],
  'en-US': [
    'OUT OF LIVES!', 'EXPEDITION LIVES',
    '5 lives apply from level 5. Wait for refill or recharge right away!',
    'Levels 1–4 are free. From level 5, each defeat costs 1 life (+1 life every 5 min).',
    'Next life in {time}', 'Your 5 lives are full!', 'Unlimited lives ∞ · {time}',
    'Daily Gift: 30 min ∞ (Free)', '30 min ∞ gift already claimed today',
    '+1 Life · {cost} Gold', '2h Pass ∞ · {cost} Gold', '+1 Free Life (Ad)',
    'Lives left: {cur} / {max}', 'Unlimited lives active (∞)', 'Levels 1–4: no life lost',
    '+1 Life added!', 'Unlimited lives ∞ active!'
  ],
  'es-ES': [
    '¡SIN VIDAS!', 'VIDAS DE EXPEDICIÓN',
    'Las 5 vidas se activan desde el nivel 5. ¡Espera o recarga ahora!',
    'Niveles 1–4 libres. Desde el nivel 5, cada derrota cuesta 1 vida (+1 cada 5 min).',
    'Próxima vida en {time}', '¡Tus 5 vidas están llenas!', 'Vidas ilimitadas ∞ · {time}',
    'Regalo del día: 30 min ∞ (Gratis)', 'Regalo de 30 min ∞ ya recogido hoy',
    '+1 Vida · {cost} Oro', 'Pase 2 h ∞ · {cost} Oro', '+1 Vida gratis (Anuncio)',
    'Vidas restantes: {cur} / {max}', 'Vidas ilimitadas activas (∞)', 'Niveles 1–4: sin pérdida de vida',
    '¡+1 Vida añadida!', '¡Vidas ilimitadas ∞ activadas!'
  ],
  'ja-JP': [
    'ライフがありません！', '探検ライフ',
    'レベル5から5ライフ制です。回復を待つか今すぐ補充しましょう！',
    'レベル1〜4は自由。レベル5からは敗北ごとに1消費（5分で+1回復）。',
    '次のライフまで {time}', 'ライフは満タン（5/5）です！', '無制限ライフ ∞ · {time}',
    '本日のギフト：30分 ∞（無料）', '本日の30分 ∞ ギフトは受取済み',
    '+1 ライフ · {cost} 金貨', '2時間パス ∞ · {cost} 金貨', '+1 ライフ無料（広告）',
    '残りライフ：{cur} / {max}', '無制限ライフ有効（∞）', 'レベル1〜4：ライフ消費なし',
    'ライフ +1！', '無制限ライフ ∞ が有効です！'
  ],
  'ko-KR': [
    '하트가 없습니다!', '탐험 하트',
    '레벨 5부터 5하트가 적용됩니다. 충전을 기다리거나 바로 채우세요!',
    '레벨 1~4는 자유. 레벨 5부터 패배 시 1개 소모 (5분마다 +1 회복).',
    '다음 하트까지 {time}', '하트 5개가 가득 찼습니다!', '무제한 하트 ∞ · {time}',
    '일일 선물: 30분 ∞ (무료)', '오늘 30분 ∞ 선물을 이미 받았습니다',
    '+1 하트 · {cost} 골드', '2시간 패스 ∞ · {cost} 골드', '+1 무료 하트 (광고)',
    '남은 하트: {cur} / {max}', '무제한 하트 적용 중 (∞)', '레벨 1~4: 하트 소모 없음',
    '하트 +1 충전!', '무제한 하트 ∞ 활성화!'
  ],
  'de-DE': [
    'KEINE LEBEN MEHR!', 'EXPEDITIONSLEBEN',
    'Ab Level 5 gelten 5 Leben. Warte auf Nachschub oder lade sofort auf!',
    'Level 1–4 frei. Ab Level 5 kostet jede Niederlage 1 Leben (+1 alle 5 Min.).',
    'Nächstes Leben in {time}', 'Alle 5 Leben sind voll!', 'Unbegrenzte Leben ∞ · {time}',
    'Tagesgeschenk: 30 Min. ∞ (Gratis)', '30-Min.-∞-Geschenk heute schon abgeholt',
    '+1 Leben · {cost} Gold', '2h-Pass ∞ · {cost} Gold', '+1 Gratis-Leben (Werbung)',
    'Verbleibende Leben: {cur} / {max}', 'Unbegrenzte Leben aktiv (∞)', 'Level 1–4: kein Lebensverlust',
    '+1 Leben erhalten!', 'Unbegrenzte Leben ∞ aktiv!'
  ],
  'it-IT': [
    'VITE ESAURITE!', 'VITE SPEDIZIONE',
    'Le 5 vite si attivano dal livello 5. Attendi o ricarica subito!',
    'Livelli 1–4 liberi. Dal livello 5 ogni sconfitta costa 1 vita (+1 ogni 5 min).',
    'Prossima vita tra {time}', 'Le tue 5 vite sono al massimo!', 'Vite illimitate ∞ · {time}',
    'Regalo del giorno: 30 min ∞ (Gratis)', 'Regalo 30 min ∞ già riscattato oggi',
    '+1 Vita · {cost} Oro', 'Pass 2 h ∞ · {cost} Oro', '+1 Vita gratis (Pubblicità)',
    'Vite rimaste: {cur} / {max}', 'Vite illimitate attive (∞)', 'Livelli 1–4: nessuna vita persa',
    '+1 Vita aggiunta!', 'Vite illimitate ∞ attive!'
  ],
  'tr-TR': [
    'CAN KALMADI!', 'KEŞİF CANLARI',
    '5. seviyeden itibaren 5 can geçerlidir. Bekleyin veya hemen doldurun!',
    '1–4. seviyeler serbest. 5. seviyeden sonra her yenilgi 1 can harcar (5 dk’da +1).',
    'Sonraki can: {time}', '5 canın tamamı dolu!', 'Sınırsız can ∞ · {time}',
    'Günlük Hediye: 30 dk ∞ (Ücretsiz)', '30 dk ∞ hediyesi bugün alındı',
    '+1 Can · {cost} Altın', '2 Saatlik ∞ · {cost} Altın', '+1 Ücretsiz Can (Reklam)',
    'Kalan can: {cur} / {max}', 'Sınırsız can aktif (∞)', 'Seviye 1–4: can kaybı yok',
    '+1 Can eklendi!', 'Sınırsız can ∞ aktif!'
  ],
  'pt-BR': [
    'SEM VIDAS!', 'VIDAS DA EXPEDIÇÃO',
    'As 5 vidas valem a partir do nível 5. Aguarde ou recarregue agora!',
    'Níveis 1–4 livres. Do nível 5 em diante, cada derrota custa 1 vida (+1 a cada 5 min).',
    'Próxima vida em {time}', 'Suas 5 vidas estão cheias!', 'Vidas ilimitadas ∞ · {time}',
    'Presente do dia: 30 min ∞ (Grátis)', 'Presente de 30 min ∞ já resgatado hoje',
    '+1 Vida · {cost} Ouro', 'Passe 2 h ∞ · {cost} Ouro', '+1 Vida grátis (Anúncio)',
    'Vidas restantes: {cur} / {max}', 'Vidas ilimitadas ativas (∞)', 'Níveis 1–4: sem perda de vida',
    '+1 Vida adicionada!', 'Vidas ilimitadas ∞ ativadas!'
  ],
  'es-419': [
    '¡SIN VIDAS!', 'VIDAS DE EXPEDICIÓN',
    'Las 5 vidas aplican desde el nivel 5. ¡Espera o recarga al instante!',
    'Niveles 1–4 gratis. Desde el nivel 5, cada derrota cuesta 1 vida (+1 cada 5 min).',
    'Siguiente vida en {time}', '¡Tus 5 vidas están completas!', 'Vidas ilimitadas ∞ · {time}',
    'Regalo diario: 30 min ∞ (Gratis)', 'Regalo de 30 min ∞ ya reclamado hoy',
    '+1 Vida · {cost} Oro', 'Pase 2 h ∞ · {cost} Oro', '+1 Vida gratis (Anuncio)',
    'Vidas restantes: {cur} / {max}', 'Vidas ilimitadas activas (∞)', 'Niveles 1–4: no pierdes vida',
    '¡+1 Vida agregada!', '¡Vidas ilimitadas ∞ activadas!'
  ],
  'ar': [
    'نفدت الأرواح!', 'أرواح الاستكشاف',
    'تُفعّل 5 أرواح بدءًا من المستوى 5. انتظر الشحن أو أعد التعبئة الآن!',
    'المستويات 1–4 حرة. من المستوى 5، كل خسارة تكلف روحًا واحدة (+1 كل 5 دقائق).',
    'الروح التالية خلال {time}', 'أرواحك الخمس ممتلئة!', 'أرواح غير محدودة ∞ · {time}',
    'هدية اليوم: 30 دقيقة ∞ (مجاني)', 'تم استلام هدية 30 دقيقة ∞ اليوم',
    '+1 روح · {cost} ذهب', 'تذكرة ساعتين ∞ · {cost} ذهب', '+1 روح مجانية (إعلان)',
    'الأرواح المتبقية: {cur} / {max}', 'أرواح غير محدودة مفعّلة (∞)', 'المستويات 1–4: بدون فقدان روح',
    'تمت إضافة +1 روح!', 'تم تفعيل الأرواح غير المحدودة ∞!'
  ],
  'zh-CN': [
    '生命值已耗尽！', '探险生命',
    '第5关起启用5点生命。请等待恢复或立即补充！',
    '第1–4关免费畅玩。第5关起每次失败消耗1点生命（每5分钟恢复+1）。',
    '下次恢复：{time}', '5点生命已满！', '无限生命 ∞ · {time}',
    '每日赠礼：30分钟 ∞（免费）', '今日30分钟 ∞ 赠礼已领取',
    '+1 生命 · {cost} 金币', '2小时无限 ∞ · {cost} 金币', '+1 免费生命（广告）',
    '剩余生命：{cur} / {max}', '无限生命生效中（∞）', '第1–4关：不扣生命',
    '生命 +1！', '无限生命 ∞ 已开启！'
  ],
  'hi-IN': [
    'कोई जीवन शेष नहीं!', 'अभियान जीवन',
    'स्तर 5 से 5 जीवन लागू होते हैं। प्रतीक्षा करें या तुरंत भरें!',
    'स्तर 1–4 मुक्त हैं। स्तर 5 से हर हार पर 1 जीवन कम होता है (हर 5 मिनट में +1)।',
    'अगला जीवन {time} में', 'आपके सभी 5 जीवन पूरे हैं!', 'असीमित जीवन ∞ · {time}',
    'दैनिक उपहार: 30 मिनट ∞ (मुफ्त)', 'आज का 30 मिनट ∞ उपहार ले लिया गया',
    '+1 जीवन · {cost} स्वर्ण', '2 घंटे पास ∞ · {cost} स्वर्ण', '+1 मुफ्त जीवन (विज्ञापन)',
    'शेष जीवन: {cur} / {max}', 'असीमित जीवन सक्रिय (∞)', 'स्तर 1–4: कोई जीवन नहीं कटता',
    '+1 जीवन मिला!', 'असीमित जीवन ∞ सक्रिय!'
  ],
  'ru-RU': [
    'ЖИЗНИ ЗАКОНЧИЛИСЬ!', 'ЖИЗНИ ЭКСПЕДИЦИИ',
    'С 5-го уровня действуют 5 жизней. Подождите или пополните прямо сейчас!',
    'Уровни 1–4 свободны. С 5-го уровня поражение стоит 1 жизнь (+1 каждые 5 мин).',
    'Следующая жизнь через {time}', 'Все 5 жизней полны!', 'Безлимит жизней ∞ · {time}',
    'Подарок дня: 30 мин ∞ (Бесплатно)', 'Подарок 30 мин ∞ уже получен сегодня',
    '+1 Жизнь · {cost} золота', 'Пропуск 2 ч ∞ · {cost} золота', '+1 Жизнь бесплатно (Реклама)',
    'Осталось жизней: {cur} / {max}', 'Безлимитные жизни активны (∞)', 'Уровни 1–4: жизни не тратятся',
    '+1 Жизнь получена!', 'Безлимитные жизни ∞ активны!'
  ],
  'nl-NL': [
    'GEEN LEVENS MEER!', 'EXPEDITIELEVENS',
    'Vanaf level 5 gelden 5 levens. Wacht op herstel of vul direct aan!',
    'Levels 1–4 zijn vrij. Vanaf level 5 kost elk verlies 1 leven (+1 per 5 min).',
    'Volgend leven over {time}', 'Je 5 levens zijn vol!', 'Onbeperkte levens ∞ · {time}',
    'Dagcadeau: 30 min ∞ (Gratis)', 'Cadeau van 30 min ∞ vandaag al gepakt',
    '+1 Leven · {cost} Goud', '2u-Pas ∞ · {cost} Goud', '+1 Gratis Leven (Advertentie)',
    'Resterende levens: {cur} / {max}', 'Onbeperkte levens actief (∞)', 'Levels 1–4: geen levensverlies',
    '+1 Leven toegevoegd!', 'Onbeperkte levens ∞ actief!'
  ],
  'pl-PL': [
    'BRAK ŻYĆ!', 'ŻYCIA EKSPEDYCJI',
    'Od poziomu 5 obowiązuje 5 żyć. Poczekaj lub odnów je od razu!',
    'Poziomy 1–4 są wolne. Od poziomu 5 porażka kosztuje 1 życie (+1 co 5 min).',
    'Następne życie za {time}', 'Masz pełne 5 żyć!', 'Nielimitowane życia ∞ · {time}',
    'Prezent dnia: 30 min ∞ (Gratis)', 'Prezent 30 min ∞ odebrany dzisiaj',
    '+1 Życie · {cost} Złota', 'Karnet 2 h ∞ · {cost} Złota', '+1 Darmowe Życie (Reklama)',
    'Pozostałe życia: {cur} / {max}', 'Nielimitowane życia aktywne (∞)', 'Poziomy 1–4: bez utraty życia',
    'Dodano +1 życie!', 'Nielimitowane życia ∞ aktywne!'
  ],
  'id': [
    'NYAWA HABIS!', 'NYAWA EKSPEDISI',
    '5 nyawa berlaku mulai level 5. Tunggu isi ulang atau isi sekarang!',
    'Level 1–4 bebas. Mulai level 5, setiap kekalahan -1 nyawa (+1 tiap 5 mnt).',
    'Nyawa berikutnya dalam {time}', '5 nyawa kamu sudah penuh!', 'Nyawa tak terbatas ∞ · {time}',
    'Hadiah Harian: 30 mnt ∞ (Gratis)', 'Hadiah 30 mnt ∞ sudah diklaim hari ini',
    '+1 Nyawa · {cost} Emas', 'Tiket 2 jam ∞ · {cost} Emas', '+1 Nyawa Gratis (Iklan)',
    'Sisa nyawa: {cur} / {max}', 'Nyawa tak terbatas aktif (∞)', 'Level 1–4: tidak kurangi nyawa',
    '+1 Nyawa ditambahkan!', 'Nyawa tak terbatas ∞ aktif!'
  ],
  'th': [
    'พลังชีวิตหมดแล้ว!', 'พลังชีวิตสำรวจ',
    'เริ่มใช้ 5 พลังชีวิตตั้งแต่ด่าน 5 รอฟื้นฟูหรือเติมทันทีได้เลย!',
    'ด่าน 1–4 เล่นฟรี ตั้งแต่ด่าน 5 แพ้เสีย 1 พลังชีวิต (+1 ทุก 5 นาที)',
    'พลังชีวิตถัดไปใน {time}', 'พลังชีวิตทั้ง 5 เต็มแล้ว!', 'พลังชีวิตไม่จำกัด ∞ · {time}',
    'ของขวัญวันนี้: 30 นาที ∞ (ฟรี)', 'รับของขวัญ 30 นาที ∞ วันนี้แล้ว',
    '+1 ชีวิต · {cost} ทอง', 'บัตร 2 ชม. ∞ · {cost} ทอง', '+1 ชีวิตฟรี (โฆษณา)',
    'พลังชีวิตคงเหลือ: {cur} / {max}', 'เปิดใช้พลังชีวิตไม่จำกัด (∞)', 'ด่าน 1–4: ไม่เสียพลังชีวิต',
    'เพิ่ม +1 พลังชีวิตแล้ว!', 'เปิดใช้พลังชีวิตไม่จำกัด ∞ แล้ว!'
  ],
  'vi': [
    'HẾT MẠNG RỒI!', 'MẠNG THÁM HIỂM',
    'Từ màn 5 áp dụng 5 mạng. Chờ hồi phục hoặc nạp ngay!',
    'Màn 1–4 tự do. Từ màn 5, mỗi lần thua mất 1 mạng (+1 mỗi 5 phút).',
    'Mạng tiếp theo sau {time}', 'Đã đầy 5 mạng!', 'Vô hạn mạng ∞ · {time}',
    'Quà mỗi ngày: 30 phút ∞ (Miễn phí)', 'Đã nhận quà 30 phút ∞ hôm nay',
    '+1 Mạng · {cost} Vàng', 'Vé 2 giờ ∞ · {cost} Vàng', '+1 Mạng miễn phí (Quảng cáo)',
    'Mạng còn lại: {cur} / {max}', 'Đang bật vô hạn mạng (∞)', 'Màn 1–4: không mất mạng',
    'Đã thêm +1 mạng!', 'Đã kích hoạt vô hạn mạng ∞!'
  ],
  'sv-SE': [
    'SLUT PÅ LIV!', 'EXPEDITIONSLIV',
    'Från nivå 5 gäller 5 liv. Vänta på påfyllning eller fyll på direkt!',
    'Nivå 1–4 är fria. Från nivå 5 kostar varje förlust 1 liv (+1 var 5:e min).',
    'Nästa liv om {time}', 'Alla 5 liv är fulla!', 'Obegränsade liv ∞ · {time}',
    'Dagens gåva: 30 min ∞ (Gratis)', '30 min ∞-gåva redan hämtad idag',
    '+1 Liv · {cost} Guld', '2h-pass ∞ · {cost} Guld', '+1 Gratis liv (Annons)',
    'Liv kvar: {cur} / {max}', 'Obegränsade liv aktiva (∞)', 'Nivå 1–4: inget liv förloras',
    '+1 Liv tillagt!', 'Obegränsade liv ∞ aktiverade!'
  ],
  'da-DK': [
    'INGEN LIV TILBAGE!', 'EKSPEDITIONSLIV',
    'Fra niveau 5 gælder 5 liv. Vent på genopfyldning eller fyld op nu!',
    'Niveau 1–4 er frie. Fra niveau 5 koster hvert nederlag 1 liv (+1 hvert 5. min).',
    'Næste liv om {time}', 'Alle 5 liv er fulde!', 'Ubegrænsede liv ∞ · {time}',
    'Dagens gave: 30 min ∞ (Gratis)', '30 min ∞-gave allerede hentet i dag',
    '+1 Liv · {cost} Guld', '2t-pas ∞ · {cost} Guld', '+1 Gratis liv (Reklame)',
    'Liv tilbage: {cur} / {max}', 'Ubegrænsede liv aktive (∞)', 'Niveau 1–4: intet liv tabt',
    '+1 Liv tilføjet!', 'Ubegrænsede liv ∞ aktiveret!'
  ],
  'no-NO': [
    'TOM FOR LIV!', 'EKSPEDISJONSLIV',
    'Fra nivå 5 gjelder 5 liv. Vent på påfyll eller fyll på med en gang!',
    'Nivå 1–4 er frie. Fra nivå 5 koster hvert tap 1 liv (+1 hvert 5. min).',
    'Neste liv om {time}', 'Alle 5 liv er fulle!', 'Ubegrensede liv ∞ · {time}',
    'Dagens gave: 30 min ∞ (Gratis)', '30 min ∞-gave allerede hentet i dag',
    '+1 Liv · {cost} Gull', '2t-pass ∞ · {cost} Gull', '+1 Gratis liv (Reklame)',
    'Liv igjen: {cur} / {max}', 'Ubegrensede liv aktive (∞)', 'Nivå 1–4: ingen liv tapt',
    '+1 Liv lagt til!', 'Ubegrensede liv ∞ aktivert!'
  ],
  'fi-FI': [
    'ELÄMÄT LOPPU!', 'RETKIELÄMÄT',
    'Tasosta 5 alkaen käytössä on 5 elämää. Odota tai täydennä heti!',
    'Tasot 1–4 ovat vapaita. Tasosta 5 häviö vie 1 elämän (+1 joka 5. min).',
    'Seuraava elämä: {time}', 'Kaikki 5 elämää täynnä!', 'Rajattomat elämät ∞ · {time}',
    'Päivän lahja: 30 min ∞ (Ilmainen)', '30 min ∞ -lahja lunastettu tänään',
    '+1 Elämä · {cost} Kultaa', '2 h passi ∞ · {cost} Kultaa', '+1 Ilmainen elämä (Mainos)',
    'Elämiä jäljellä: {cur} / {max}', 'Rajattomat elämät käytössä (∞)', 'Tasot 1–4: ei elämien menetystä',
    '+1 Elämä lisätty!', 'Rajattomat elämät ∞ käytössä!'
  ],
  'cs-CZ': [
    'DOŠLY ŽIVOTY!', 'ŽIVOTY EXPEDICE',
    'Od úrovně 5 platí 5 životů. Počkejte na dobití nebo doplňte hned!',
    'Úrovně 1–4 jsou volné. Od úrovně 5 každá prohra stojí 1 život (+1 každých 5 min).',
    'Další život za {time}', 'Všech 5 životů je plných!', 'Neomezené životy ∞ · {time}',
    'Dárek dne: 30 min ∞ (Zdarma)', 'Dárek 30 min ∞ už dnes vyzvednut',
    '+1 Život · {cost} Zlata', 'Pas 2 h ∞ · {cost} Zlata', '+1 Život zdarma (Reklama)',
    'Zbývající životy: {cur} / {max}', 'Neomezené životy aktivní (∞)', 'Úrovně 1–4: bez ztráty života',
    '+1 Život přidán!', 'Neomezené životy ∞ aktivovány!'
  ],
  'hu-HU': [
    'ELFOGYOTT AZ ÉLETED!', 'EXPEDÍCIÓS ÉLETEK',
    'Az 5. szinttől 5 élet érvényes. Várj a töltésre vagy töltsd fel most!',
    'Az 1–4. szint szabad. Az 5. szinttől minden vereség 1 életbe kerül (5 percenként +1).',
    'Következő élet: {time}', 'Mind az 5 életed teljes!', 'Végtelen élet ∞ · {time}',
    'Napi ajándék: 30 perc ∞ (Ingyen)', 'A mai 30 perc ∞ ajándék már kiváltva',
    '+1 Élet · {cost} Arany', '2 órás bérlet ∞ · {cost} Arany', '+1 Ingyen élet (Reklám)',
    'Hátralévő életek: {cur} / {max}', 'Végtelen élet aktív (∞)', '1–4. szint: nincs életvesztés',
    '+1 Élet hozzáadva!', 'Végtelen élet ∞ aktiválva!'
  ],
  'ro': [
    'NU MAI AI VIEȚI!', 'VIEȚILE EXPEDIȚIEI',
    'De la nivelul 5 se aplică 5 vieți. Așteaptă reîncărcarea sau reumple acum!',
    'Nivelurile 1–4 sunt libere. De la nivelul 5, fiecare înfrângere costă 1 viață (+1 la 5 min).',
    'Următoarea viață în {time}', 'Toate cele 5 vieți sunt pline!', 'Vieți nelimitate ∞ · {time}',
    'Cadoul zilei: 30 min ∞ (Gratuit)', 'Cadoul de 30 min ∞ a fost luat azi',
    '+1 Viață · {cost} Aur', 'Abonament 2 h ∞ · {cost} Aur', '+1 Viață gratuită (Reclamă)',
    'Vieți rămase: {cur} / {max}', 'Vieți nelimitate active (∞)', 'Nivelurile 1–4: fără pierdere de viață',
    '+1 Viață adăugată!', 'Vieți nelimitate ∞ activate!'
  ],
  'sk': [
    'DOŠLI ŽIVOTY!', 'ŽIVOTY EXPEDÍCIE',
    'Od úrovne 5 platí 5 životov. Počkajte na dobitie alebo doplňte hneď!',
    'Úrovne 1–4 sú voľné. Od úrovne 5 každá prehra stojí 1 život (+1 každých 5 min).',
    'Ďalší život o {time}', 'Všetkých 5 životov je plných!', 'Neobmedzené životy ∞ · {time}',
    'Darček dňa: 30 min ∞ (Zadarmo)', 'Darček 30 min ∞ už dnes vyzdvihnutý',
    '+1 Život · {cost} Zlata', 'Pas 2 h ∞ · {cost} Zlata', '+1 Život zadarmo (Reklama)',
    'Zostávajúce životy: {cur} / {max}', 'Neobmedzené životy aktívne (∞)', 'Úrovne 1–4: bez straty života',
    '+1 Život pridaný!', 'Neobmedzené životy ∞ aktivované!'
  ],
  'iw-IL': [
    'נגמרו החיים!', 'חיי משלחת',
    'החל משלב 5 חלים 5 חיים. המתן לטעינה או מלא מיד!',
    'שלבים 1–4 חופשיים. משלב 5 כל הפסד עולה חיים אחד (+1 כל 5 דקות).',
    'החיים הבאים בעוד {time}', 'כל 5 החיים מלאים!', 'חיים ללא הגבלה ∞ · {time}',
    'מתנת היום: 30 דקות ∞ (חינם)', 'מתנת 30 דקות ∞ כבר נאספה היום',
    '+1 חיים · {cost} זהב', 'כרטיס שעתיים ∞ · {cost} זהב', '+1 חיים בחינם (פרסומת)',
    'חיים שנותרו: {cur} / {max}', 'חיים ללא הגבלה פעילים (∞)', 'שלבים 1–4: ללא איבוד חיים',
    'נוספו +1 חיים!', 'חיים ללא הגבלה ∞ הופעלו!'
  ],
  'uk': [
    'ЖИТТЯ ЗАКІНЧИЛИСЯ!', 'ЖИТТЯ ЕКСПЕДИЦІЇ',
    'З 5-го рівня діють 5 життів. Зачекайте або поповніть просто зараз!',
    'Рівні 1–4 вільні. З 5-го рівня поразка коштує 1 життя (+1 кожні 5 хв).',
    'Наступне життя через {time}', 'Усі 5 життів повні!', 'Безліміт життів ∞ · {time}',
    'Подарунок дня: 30 хв ∞ (Безкоштовно)', 'Подарунок 30 хв ∞ сьогодні вже отримано',
    '+1 Життя · {cost} золота', 'Перепустка 2 год ∞ · {cost} золота', '+1 Життя безкоштовно (Реклама)',
    'Залишилось життів: {cur} / {max}', 'Безлімітні життя активні (∞)', 'Рівні 1–4: життя не витрачаються',
    '+1 Життя додано!', 'Безлімітні життя ∞ активовано!'
  ],
  'el-GR': [
    'ΤΕΛΕΙΩΣΑΝ ΟΙ ΖΩΕΣ!', 'ΖΩΕΣ ΑΠΟΣΤΟΛΗΣ',
    'Από το επίπεδο 5 ισχύουν 5 ζωές. Περιμένετε ή ανανεώστε αμέσως!',
    'Επίπεδα 1–4 ελεύθερα. Από το επίπεδο 5 κάθε ήττα κοστίζει 1 ζωή (+1 ανά 5 λεπτά).',
    'Επόμενη ζωή σε {time}', 'Και οι 5 ζωές είναι γεμάτες!', 'Απεριόριστες ζωές ∞ · {time}',
    'Δώρο ημέρας: 30 λεπτά ∞ (Δωρεάν)', 'Το δώρο 30 λεπτών ∞ ελήφθη σήμερα',
    '+1 Ζωή · {cost} Χρυσός', 'Πάσο 2 ωρών ∞ · {cost} Χρυσός', '+1 Δωρεάν Ζωή (Διαφήμιση)',
    'Ζωές που απομένουν: {cur} / {max}', 'Απεριόριστες ζωές ενεργές (∞)', 'Επίπεδα 1–4: χωρίς απώλεια ζωής',
    'Προστέθηκε +1 ζωή!', 'Απεριόριστες ζωές ∞ ενεργοποιήθηκαν!'
  ],
  'zh-TW': [
    '生命值已耗盡！', '探險生命',
    '第5關起啟用5點生命。請等待恢復或立即補充！',
    '第1–4關免費暢玩。第5關起每次失敗消耗1點生命（每5分鐘恢復+1）。',
    '下次恢復：{time}', '5點生命已滿！', '無限生命 ∞ · {time}',
    '每日贈禮：30分鐘 ∞（免費）', '今日30分鐘 ∞ 贈禮已領取',
    '+1 生命 · {cost} 金幣', '2小時無限 ∞ · {cost} 金幣', '+1 免費生命（廣告）',
    '剩餘生命：{cur} / {max}', '無限生命生效中（∞）', '第1–4關：不扣生命',
    '生命 +1！', '無限生命 ∞ 已開啟！'
  ]
};

function attachMissionLabels(code, dict) {
  const arr = MISSION_LABELS_31[code] || MISSION_LABELS_31['en-US'];
  const lv = LIVES_LABELS_31[code] || LIVES_LABELS_31['en-US'];
  return {
    ...dict,
    mission_classic: arr[0],
    mission_crust_break: arr[1],
    mission_golden_relic: arr[2],
    mission_blitz: arr[3],
    mission_sanctuary: arr[4],
    combo_streak: arr[5],
    lives_modal_title: lv[0],
    lives_status_title: lv[1],
    lives_desc_zero: lv[2],
    lives_desc_active: lv[3],
    lives_next_in: lv[4],
    lives_full_note: lv[5],
    lives_unlimited_active: lv[6],
    lives_gift_btn: lv[7],
    lives_gift_claimed: lv[8],
    lives_buy_one: lv[9],
    lives_buy_pass2h: lv[10],
    lives_watch_ad: lv[11],
    lives_remaining_line: lv[12],
    lives_unlimited_line: lv[13],
    lives_free_lvl_line: lv[14],
    lives_refilled_toast: lv[15],
    lives_unlimited_toast: lv[16]
  };
}

export const TRANSLATIONS = {
  'fr-FR': attachMissionLabels('fr-FR', RAW_A['fr-FR']),
  'en-US': attachMissionLabels('en-US', RAW_A['en-US'])
};

for (const [code, comp] of Object.entries(COMPACT_A)) {
  TRANSLATIONS[code] = attachMissionLabels(code, expandCompact(comp));
}
for (const [code, comp] of Object.entries(COMPACT_B)) {
  TRANSLATIONS[code] = attachMissionLabels(code, expandCompact(comp));
}
