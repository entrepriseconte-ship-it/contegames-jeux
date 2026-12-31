/**
 * 31 langues obligatoires Conte Games Studio — L'EFFET DOMINO
 * FR impeccable par défaut (EN par défaut sur GamePix), RTL automatique pour ar & iw-IL.
 */

import { COMPLETE_06_12 } from './translationsComplete06-12.js';

export const SUPPORTED_LANGUAGES = [
  { code: 'fr-FR', name: 'Français', rtl: false },
  { code: 'en-US', name: 'English', rtl: false },
  { code: 'es-ES', name: 'Español', rtl: false },
  { code: 'ja-JP', name: '日本語', rtl: false },
  { code: 'ko-KR', name: '한국어', rtl: false },
  { code: 'de-DE', name: 'Deutsch', rtl: false },
  { code: 'it-IT', name: 'Italiano', rtl: false },
  { code: 'tr-TR', name: 'Türkçe', rtl: false },
  { code: 'pt-BR', name: 'Português (BR)', rtl: false },
  { code: 'es-419', name: 'Español (LATAM)', rtl: false },
  { code: 'ar', name: 'العربية', rtl: true },
  { code: 'zh-CN', name: '简体中文', rtl: false },
  { code: 'hi-IN', name: 'हिन्दी', rtl: false },
  { code: 'ru-RU', name: 'Русский', rtl: false },
  { code: 'nl-NL', name: 'Nederlands', rtl: false },
  { code: 'pl-PL', name: 'Polski', rtl: false },
  { code: 'id', name: 'Bahasa Indonesia', rtl: false },
  { code: 'th', name: 'ไทย', rtl: false },
  { code: 'vi', name: 'Tiếng Việt', rtl: false },
  { code: 'sv-SE', name: 'Svenska', rtl: false },
  { code: 'da-DK', name: 'Dansk', rtl: false },
  { code: 'no-NO', name: 'Norsk', rtl: false },
  { code: 'fi-FI', name: 'Suomi', rtl: false },
  { code: 'cs-CZ', name: 'Čeština', rtl: false },
  { code: 'hu-HU', name: 'Magyar', rtl: false },
  { code: 'ro', name: 'Română', rtl: false },
  { code: 'sk', name: 'Slovenčina', rtl: false },
  { code: 'iw-IL', name: 'עברית', rtl: true },
  { code: 'uk', name: 'Українська', rtl: false },
  { code: 'el-GR', name: 'Ελληνικά', rtl: false },
  { code: 'zh-TW', name: '繁體中文', rtl: false }
];

const FR = {
  app_title: "L'EFFET DOMINO",
  play: 'JOUER',
  levels: 'NIVEAUX',
  atelier: 'ATELIER',
  settings: 'RÉGLAGES',
  level_badge: 'NIVEAU {n} / 100',
  discover_more: 'Découvrir nos autres applications',
  pieces_left: 'PIÈCES RESTANTES',
  pieces_short: 'PIÈCES',
  chain_label: 'CHAÎNE',
  undo: 'ANNULER',
  reset: 'RECOMMENCER',
  trigger: 'DÉCLENCHER',
  continue_btn: 'CONTINUER',
  replay: 'REJOUER',
  fix_btn: 'CORRIGER',
  home: 'ACCUEIL',
  pause: 'PAUSE',
  resume: 'REPRENDRE',
  back: 'RETOUR',
  close: 'FERMER',
  hint: 'INDICE',
  remove_piece: 'REPRENDRE',
  rotate_left: '↺ -15°',
  rotate_right: '↻ +15°',
  attempts_label: '{n} ESSAIS',
  left_switch: 'GAUCHE',
  right_switch: 'DROITE',
  start_plate: 'DÉPART',
  mech_progress: 'PROGRESSION DU MÉCANISME',
  level_won: 'NIVEAU {n} RÉUSSI',
  perfect_reaction: 'RÉACTION PARFAITE',
  good_reaction: 'BELLE RÉACTION !',
  coins_earned: '+{n} PIÈCES',
  workshop_progress: 'ATELIER {w} : {done}/20',
  crown_c1: 'Objectif atteint',
  crown_c2: 'Pièces maîtrisées',
  crown_c3: 'Gestes maîtrisés (≤ {m})',
  moves_label: 'GESTES',
  moves_left_fmt: 'GESTES : {left} / {max}',
  no_moves_toast: 'Plus de gestes ! Déclenche ta chaîne, Annule ou Recommence.',
  fail_out_of_moves: 'Plus de gestes disponibles ! Recommence pour optimiser ta chaîne !',
  fail_title: 'CHAÎNE INTERROMPUE',
  fail_no_pieces: "Pose d'abord au moins une pièce sur le plateau avant de déclencher !",
  fail_heavy_needed: 'Ce mécanisme lourd demande un domino lourd en bois et laiton ou une bille !',
  fail_wall: 'La chaîne a été bloquée par un obstacle ou une porte fermée.',
  fail_missing_switch: "Un seul interrupteur s'est allumé : il manque l'autre branche !",
  fail_ball_missed: 'La bille chromée a manqué sa cible : vérifie la rampe ou l’aimant.',
  fail_gap: "Un domino n'était pas assez proche ou bien orienté pour atteindre le suivant.",
  goal_chest: 'OUVRIR LE COFFRE',
  goal_bell: 'FAIRE SONNER LA CLOCHE',
  goal_lantern: 'ALLUMER LA LANTERNE',
  goal_switches: 'ACTIVER LES 2 INTERRUPTEURS',
  goal_key_lock: 'FAIRE TOMBER LA CLÉ',
  goal_songbird: "LIBÉRER L'OISEAU AUTOMATE",
  goal_machine: 'LANCER LA GRANDE MACHINE',
  workshop_1: "L'Établi de l'Inventeur",
  workshop_2: "Le Salon de l'Horloger",
  workshop_3: 'La Serre Mécanique',
  workshop_4: 'La Bibliothèque des Secrets',
  workshop_5: 'Le Grand Palais des Automates',
  room_1: "Chambre d'enfant",
  room_2: 'Table de cuisine',
  room_3: "Table d'école",
  room_4: "Établi d'atelier",
  room_5: 'Table de bibliothèque',
  room_6: 'Comptoir de boulangerie',
  room_7: 'Table de jardin',
  room_8: 'Grenier & Train miniature',
  room_9: "Bureau d'artiste",
  room_10: 'Table du château',
  piece_domino: 'Domino',
  piece_heavy_domino: 'Domino lourd',
  piece_split_domino: 'Bifurcation Y',
  piece_ramp: 'Rampe',
  piece_spring: 'Ressort',
  piece_magnet: 'Aimant',
  tut_title: 'NOUVEAU MÉCANISME',
  tut_ok: 'COMPRIS !',
  tut_domino_basic: "Pose tes dominos sur le plateau en suivant la courbe vers la bille, puis appuie sur DÉCLENCHER. Zéro chrono : prends ton temps !",
  tut_rotate_piece: "Touche une pièce posée pour la faire tourner avec ↺ -15° et ↻ +15° (ou la molette sur PC) afin de viser exactement le domino suivant.",
  tut_ramp_ball: "Un domino qui frappe la bille d'acier la fait rouler sur la rampe en bois jusqu'au levier !",
  tut_heavy_domino: "Les leviers renforcés en laiton sont trop lourds pour un domino classique : place un Domino Lourd devant !",
  tut_gears: "Un domino qui pousse le premier engrenage entraîne toute la roue dentée jusqu'à la sortie !",
  tut_spring_jump: "Le Ressort en laiton projette une impulsion en arc de cercle par-dessus les murs en bois !",
  tut_seesaw: "La Bascule pivote dès qu'elle est touchée d'un côté et propulse la suite à l'autre extrémité.",
  tut_split_switches: "La Bifurcation Y envoie deux vagues à ±40° en même temps : parfait pour activer 2 interrupteurs !",
  tut_magnet_curve: "L'Aimant fer à cheval attire la bille chromée et courbe sa trajectoire dans la direction de sa flèche !",
  atelier_title: "ATELIER DE L'INVENTEUR",
  atelier_skins: 'DOMINOS & MATIÈRES',
  atelier_trophies: 'TROPHÉES DES ATELIERS',
  skin_classic: 'Ivoires Classiques',
  skin_ebony: 'Ébène & Or',
  skin_porcelain: 'Porcelaine Bleue',
  skin_walnut: 'Noyer & Laiton',
  skin_ruby: 'Rubis Royal',
  equip: 'ÉQUIPER',
  equipped: 'ÉQUIPÉ',
  unlock_coins: 'DÉBLOQUER ({n})',
  not_enough_coins: 'Pièces insuffisantes',
  trophy_locked: 'Termine cet atelier',
  trophy_unlocked: 'Atelier complété !',
  settings_music: 'Musique',
  settings_sfx: 'Effets sonores',
  settings_lang: 'Langue',
  settings_guides: 'Lignes de portée',
  settings_comfort: 'Mode confort',
  settings_noads: 'Supprimer les pubs (bientôt disponible)',
  settings_privacy: 'Politique de confidentialité',
  playlist_title: 'MUSIQUES D’ATELIER',
  playlist_empty: 'Les musiques de l’atelier arrivent bientôt !',
  playlist_next: 'PISTE SUIVANTE',
  hint_offer: 'Besoin d’un coup de pouce ? Place 1 pièce exacte grâce à un indice facultatif.',
  hint_watch: 'OBTENIR 1 INDICE',
  hint_coins_offer: '+25 PIÈCES BONUS',
  hint_applied: '1 pièce placée à la bonne position !',
  hint_done: 'Toutes les pièces de la solution sont déjà en place !',
  rgpd_title: 'BIENVENUE DANS L’ATELIER',
  rgpd_body: "L'Effet Domino respecte ta tranquillité : zéro pub en pleine réflexion et sauvegarde locale sur ton appareil.",
  rgpd_accept: 'ACCEPTER ET JOUER',
  ad_sim_banner: 'Publicité récompensée (mode aperçu)',
  // --- Ajouts du 06/12 (Claude Opus 5.5) : vies, lien, textes autrefois écrits en dur ---
  attempts_one: '1 ESSAI',
  heavy_tag: 'LOURD',
  music_title: 'Musiques',
  playlist_tracks: '{n} pistes',
  lives_title: 'TES VIES',
  lives_title_empty: 'PLUS DE VIES !',
  lives_next_in: 'Prochaine vie dans {t}',
  lives_full: 'Tes 5 vies sont pleines !',
  lives_unlimited_left: 'Vies illimitées ∞ encore {t}',
  lives_gift: 'Cadeau du jour : 30 min ∞',
  lives_gift_taken: 'Cadeau déjà pris : reviens demain',
  lives_buy_one: '+1 vie',
  lives_pass_2h: 'Pass 2 h ∞',
  lives_ad_one: 'Pub vidéo : +1 vie',
  lives_wait: 'Attendre',
  lives_gift_ok: 'Cadeau ! 30 min de vies illimitées ∞',
  lives_bought_one: '+1 vie ❤️',
  lives_pass_ok: '2 h de vies illimitées ∞ !',
  life_lost_note: '−1 vie ❤️ · ❤️ {n}/{max}'
};

const EN = {
  app_title: 'THE DOMINO EFFECT',
  play: 'PLAY',
  levels: 'LEVELS',
  atelier: 'WORKSHOP',
  settings: 'SETTINGS',
  level_badge: 'LEVEL {n} / 100',
  discover_more: 'Discover our other apps',
  pieces_left: 'PIECES LEFT',
  pieces_short: 'PIECES',
  chain_label: 'CHAIN',
  undo: 'UNDO',
  reset: 'RESTART',
  trigger: 'TRIGGER',
  continue_btn: 'CONTINUE',
  replay: 'REPLAY',
  fix_btn: 'ADJUST',
  home: 'HOME',
  pause: 'PAUSE',
  resume: 'RESUME',
  back: 'BACK',
  close: 'CLOSE',
  hint: 'HINT',
  remove_piece: 'PICK UP',
  rotate_left: '↺ -15°',
  rotate_right: '↻ +15°',
  attempts_label: '{n} TRIES',
  left_switch: 'LEFT',
  right_switch: 'RIGHT',
  start_plate: 'START',
  mech_progress: 'MECHANISM PROGRESS',
  level_won: 'LEVEL {n} CLEARED',
  perfect_reaction: 'PERFECT REACTION',
  good_reaction: 'GREAT REACTION!',
  coins_earned: '+{n} COINS',
  workshop_progress: 'WORKSHOP {w}: {done}/20',
  crown_c1: 'Goal reached',
  crown_c2: 'Optimal pieces',
  crown_c3: 'Moves mastered (≤ {m})',
  moves_label: 'MOVES',
  moves_left_fmt: 'MOVES: {left} / {max}',
  no_moves_toast: 'No moves left! Trigger your chain, Undo or Restart.',
  fail_out_of_moves: 'No moves left! Restart to optimize your chain!',
  fail_title: 'CHAIN STOPPED',
  fail_no_pieces: 'Place at least one piece on the board before triggering!',
  fail_heavy_needed: 'This heavy brass mechanism needs a Heavy Domino or steel ball!',
  fail_wall: 'The chain was blocked by a wooden wall or locked gate.',
  fail_missing_switch: 'Only one switch lit up: the second branch is still missing!',
  fail_ball_missed: 'The steel ball missed its target: check the ramp or magnet.',
  fail_gap: 'A domino was not close enough or angled properly to hit the next one.',
  goal_chest: 'OPEN THE CHEST',
  goal_bell: 'RING THE BELL',
  goal_lantern: 'LIGHT THE LANTERN',
  goal_switches: 'ACTIVATE BOTH SWITCHES',
  goal_key_lock: 'DROP THE KEY',
  goal_songbird: 'FREE THE CLOCKWORK BIRD',
  goal_machine: 'START THE GRAND MACHINE',
  workshop_1: "The Inventor's Workbench",
  workshop_2: "The Clockmaker's Study",
  workshop_3: 'The Mechanical Greenhouse',
  workshop_4: 'The Library of Secrets',
  workshop_5: 'The Grand Automaton Palace',
  room_1: "Kids' Bedroom",
  room_2: 'Kitchen Table',
  room_3: 'School Desk',
  room_4: 'Workshop Bench',
  room_5: 'Library Table',
  room_6: 'Bakery Counter',
  room_7: 'Garden Table',
  room_8: 'Attic Train Room',
  room_9: "Painter's Desk",
  room_10: 'Castle Table',
  piece_domino: 'Domino',
  piece_heavy_domino: 'Heavy Domino',
  piece_split_domino: 'Y-Splitter',
  piece_ramp: 'Ramp',
  piece_spring: 'Spring',
  piece_magnet: 'Magnet',
  tut_title: 'NEW MECHANISM',
  tut_ok: 'GOT IT!',
  tut_domino_basic: 'Place dominoes on the board along the curve toward the steel ball, then press TRIGGER. No timer: take your time!',
  tut_rotate_piece: 'Tap a placed piece to rotate it with ↺ -15° and ↻ +15° (or mouse wheel on PC) to aim cleanly.',
  tut_ramp_ball: 'A domino knocking the steel ball sends it rolling down the wooden ramp into the lever!',
  tut_heavy_domino: 'Reinforced brass levers are too heavy for regular dominoes: place a Heavy Domino in front!',
  tut_gears: 'Knocking the first brass cog spins the whole gear train to push the next piece!',
  tut_spring_jump: 'The coiled brass Spring vaults an impulse over solid wooden walls in a parabolic arc!',
  tut_seesaw: 'The Seesaw pivots when struck on one end and launches the next piece on the other side.',
  tut_split_switches: 'The Y-Splitter fires two chains at ±40° at once — ideal for hitting 2 switches!',
  tut_magnet_curve: 'The Horseshoe Magnet pulls passing steel balls and curves them toward its arrow!',
  atelier_title: 'INVENTOR WORKSHOP',
  atelier_skins: 'DOMINO STYLES',
  atelier_trophies: 'WORKSHOP TROPHIES',
  skin_classic: 'Classic Ivory',
  skin_ebony: 'Ebony & Gold',
  skin_porcelain: 'Blue Porcelain',
  skin_walnut: 'Walnut & Brass',
  skin_ruby: 'Royal Ruby',
  equip: 'EQUIP',
  equipped: 'EQUIPPED',
  unlock_coins: 'UNLOCK ({n})',
  not_enough_coins: 'Not enough coins',
  trophy_locked: 'Complete this workshop',
  trophy_unlocked: 'Workshop completed!',
  settings_music: 'Music',
  settings_sfx: 'Sound Effects',
  settings_lang: 'Language',
  settings_guides: 'Aim Guides',
  settings_comfort: 'Comfort Mode',
  settings_noads: 'Remove Ads (coming soon)',
  settings_privacy: 'Privacy Policy',
  playlist_title: 'WORKSHOP MUSIC',
  playlist_empty: 'Workshop music is coming soon!',
  playlist_next: 'NEXT TRACK',
  hint_offer: 'Need a hand? Place 1 exact piece with an optional hint.',
  hint_watch: 'GET 1 HINT',
  hint_coins_offer: '+25 BONUS COINS',
  hint_applied: '1 piece placed in the right spot!',
  hint_done: 'All solution pieces are already in place!',
  rgpd_title: 'WELCOME TO THE WORKSHOP',
  rgpd_body: 'The Domino Effect respects your focus: zero ads while thinking and local progress saved on your device.',
  rgpd_accept: 'ACCEPT & PLAY',
  ad_sim_banner: 'Rewarded Ad (preview mode)',
  attempts_one: '1 TRY',
  heavy_tag: 'HEAVY',
  music_title: 'Music',
  playlist_tracks: '{n} tracks',
  lives_title: 'YOUR LIVES',
  lives_title_empty: 'OUT OF LIVES!',
  lives_next_in: 'Next life in {t}',
  lives_full: 'All 5 lives are full!',
  lives_unlimited_left: 'Unlimited lives ∞ for {t}',
  lives_gift: 'Daily gift: 30 min ∞',
  lives_gift_taken: 'Gift claimed: come back tomorrow',
  lives_buy_one: '+1 life',
  lives_pass_2h: '2 h ∞ pass',
  lives_ad_one: 'Video ad: +1 life',
  lives_wait: 'Wait',
  lives_gift_ok: 'Gift! 30 min of unlimited lives ∞',
  lives_bought_one: '+1 life ❤️',
  lives_pass_ok: '2 h of unlimited lives ∞!',
  life_lost_note: '−1 life ❤️ · ❤️ {n}/{max}'
};

// Overrides natifs pour les 29 autres langues obligatoires du studio (clés principales + missions + boutons)
const OVERRIDES = {
  'es-ES': {
    app_title: 'EL EFECTO DOMINÓ', play: 'JUGAR', levels: 'NIVELES', atelier: 'TALLER', settings: 'AJUSTES',
    level_badge: 'NIVEL {n} / 100', pieces_left: 'PIEZAS RESTANTES', undo: 'DESHACER', reset: 'REINICIAR', trigger: 'ACTIVAR',
    continue_btn: 'CONTINUAR', replay: 'REPETIR', fix_btn: 'CORREGIR', home: 'INICIO', level_won: 'NIVEL {n} SUPERADO',
    perfect_reaction: 'REACCIÓN PERFECTA', coins_earned: '+{n} MONEDAS', goal_chest: 'ABRIR EL COFRE',
    goal_bell: 'TOCAR LA CAMPANA', goal_lantern: 'ENCENDER LA LINTERNA', goal_switches: 'ACTIVAR LOS 2 INTERRUPTORES',
    goal_key_lock: 'SOLTAR LA LLAVE', goal_songbird: 'LIBERAR AL PÁJARO AUTÓMATA', goal_machine: 'ARRANCAR LA GRAN MÁQUINA',
    settings_music: 'Música', settings_sfx: 'Efectos', settings_lang: 'Idioma', discover_more: 'Descubre nuestras otras apps'
  },
  'es-419': {
    app_title: 'EL EFECTO DOMINÓ', play: 'JUGAR', levels: 'NIVELES', atelier: 'TALLER', settings: 'AJUSTES',
    level_badge: 'NIVEL {n} / 100', pieces_left: 'PIEZAS RESTANTES', undo: 'DESHACER', reset: 'REINICIAR', trigger: 'ACTIVAR',
    continue_btn: 'CONTINUAR', replay: 'REPETIR', fix_btn: 'CORREGIR', home: 'INICIO', level_won: 'NIVEL {n} COMPLETADO',
    perfect_reaction: 'REACCIÓN PERFECTA', coins_earned: '+{n} MONEDAS', goal_chest: 'ABRIR EL COFRE',
    goal_bell: 'TOCAR LA CAMPANA', goal_lantern: 'ENCENDER LA LINTERNA', goal_switches: 'ACTIVAR LOS 2 INTERRUPTORES',
    goal_key_lock: 'SOLTAR LA LLAVE', goal_songbird: 'LIBERAR AL PÁJARO MECÁNICO', goal_machine: 'ENCENDER LA GRAN MÁQUINA',
    settings_music: 'Música', settings_sfx: 'Sonidos', settings_lang: 'Idioma', discover_more: 'Descubre nuestras otras apps'
  },
  'de-DE': {
    app_title: 'DER DOMINO-EFFEKT', play: 'SPIELEN', levels: 'LEVEL', atelier: 'WERKSTATT', settings: 'OPTIONEN',
    level_badge: 'LEVEL {n} / 100', pieces_left: 'ÜBRIGE TEILE', undo: 'ZURÜCK', reset: 'NEUSTART', trigger: 'AUSLÖSEN',
    continue_btn: 'WEITER', replay: 'NOCHMAL', fix_btn: 'ANPASSEN', home: 'START', level_won: 'LEVEL {n} GESCHAFFT',
    perfect_reaction: 'PERFEKTE REAKTION', coins_earned: '+{n} MÜNZEN', goal_chest: 'TRUHE ÖFFNEN',
    goal_bell: 'GLOCKE LÄUTEN', goal_lantern: 'LATERNE ENTZÜNDEN', goal_switches: 'BEIDE SCHALTER AKTIVIEREN',
    goal_key_lock: 'SCHLÜSSEL AUSLÖSEN', goal_songbird: 'UHRWERKVOGEL BEFREIEN', goal_machine: 'GROSSE MASCHINE STARTEN',
    settings_music: 'Musik', settings_sfx: 'Soundeffekte', settings_lang: 'Sprache', discover_more: 'Entdecke unsere weiteren Apps'
  },
  'it-IT': {
    app_title: 'EFFETTO DOMINO', play: 'GIOCA', levels: 'LIVELLI', atelier: 'BOTTEGA', settings: 'IMPOSTAZIONI',
    level_badge: 'LIVELLO {n} / 100', pieces_left: 'PEZZI RIMASTI', undo: 'ANNULLA', reset: 'RIAVVIA', trigger: 'ATTIVA',
    continue_btn: 'CONTINUA', replay: 'RIGIOCA', fix_btn: 'CORREGGI', home: 'HOME', level_won: 'LIVELLO {n} SUPERATO',
    perfect_reaction: 'REAZIONE PERFETTA', coins_earned: '+{n} MONETE', goal_chest: 'APRI LO SCRIGNO',
    goal_bell: 'SUONA LA CAMPANA', goal_lantern: 'ACCENDI LA LANTERNA', goal_switches: 'ATTIVA I 2 INTERRUTTORI',
    goal_key_lock: 'FAI CADERE LA CHIAVE', goal_songbird: "LIBERA L'UCCELLO AUTOMA", goal_machine: 'AVVIA LA GRANDE MACCHINA',
    settings_music: 'Musica', settings_sfx: 'Effetti', settings_lang: 'Lingua', discover_more: 'Scopri le nostre altre app'
  },
  'pt-BR': {
    app_title: 'EFEITO DOMINÓ', play: 'JOGAR', levels: 'NÍVEIS', atelier: 'OFICINA', settings: 'AJUSTES',
    level_badge: 'NÍVEL {n} / 100', pieces_left: 'PEÇAS RESTANTES', undo: 'DESFAZER', reset: 'REINICIAR', trigger: 'ACIONAR',
    continue_btn: 'CONTINUAR', replay: 'REJOGAR', fix_btn: 'AJUSTAR', home: 'INÍCIO', level_won: 'NÍVEL {n} CONCLUÍDO',
    perfect_reaction: 'REAÇÃO PERFEITA', coins_earned: '+{n} MOEDAS', goal_chest: 'ABRIR O BAÚ',
    goal_bell: 'TOCAR O SINO', goal_lantern: 'ACENDER A LANTERNA', goal_switches: 'ATIVAR OS 2 INTERRUPTORES',
    goal_key_lock: 'SOLTAR A CHAVE', goal_songbird: 'LIBERTAR O PÁSSARO AUTÔMATO', goal_machine: 'LIGAR A GRANDE MÁQUINA',
    settings_music: 'Música', settings_sfx: 'Efeitos', settings_lang: 'Idioma', discover_more: 'Descubra nossos outros apps'
  },
  'ja-JP': {
    app_title: 'ドミノ・エフェクト', play: 'プレイ', levels: 'レベル', atelier: '工房', settings: '設定',
    level_badge: 'レベル {n} / 100', pieces_left: '残りのパーツ', undo: '戻す', reset: 'やり直す', trigger: 'スタート',
    continue_btn: '次へ', replay: 'リプレイ', fix_btn: '調整', home: 'ホーム', level_won: 'レベル {n} クリア',
    perfect_reaction: 'パーフェクト連鎖', coins_earned: '+{n} コイン', goal_chest: '宝箱を開ける',
    goal_bell: '鐘を鳴らす', goal_lantern: 'ランタンを灯す', goal_switches: '2つのスイッチを押す',
    goal_key_lock: '鍵を落とす', goal_songbird: 'からくり鳥を解き放つ', goal_machine: '大装置を起動する',
    settings_music: '音楽', settings_sfx: '効果音', settings_lang: '言語', discover_more: '他のアプリを見る'
  },
  'ko-KR': {
    app_title: '도미노 이펙트', play: '플레이', levels: '레벨', atelier: '공방', settings: '설정',
    level_badge: '레벨 {n} / 100', pieces_left: '남은 조각', undo: '실행 취소', reset: '다시 시작', trigger: '작동',
    continue_btn: '계속', replay: '다시 하기', fix_btn: '수정', home: '홈', level_won: '레벨 {n} 클리어',
    perfect_reaction: '완벽한 연쇄 반응', coins_earned: '+{n} 코인', goal_chest: '보물상자 열기',
    goal_bell: '종 울리기', goal_lantern: '랜턴 켜기', goal_switches: '스위치 2개 작동',
    goal_key_lock: '열쇠 떨어뜨리기', goal_songbird: '태엽 새 해방하기', goal_machine: '거대 장치 가동',
    settings_music: '음악', settings_sfx: '효과음', settings_lang: '언어', discover_more: '다른 앱 둘러보기'
  },
  'tr-TR': {
    app_title: 'DOMİNO ETKİSİ', play: 'OYNA', levels: 'SEVİYELER', atelier: 'ATÖLYE', settings: 'AYARLAR',
    level_badge: 'SEVİYE {n} / 100', pieces_left: 'KALAN PARÇALAR', undo: 'GERİ AL', reset: 'YENİDEN', trigger: 'BAŞLAT',
    continue_btn: 'DEVAM', replay: 'TEKRAR', fix_btn: 'DÜZELT', level_won: 'SEVİYE {n} TAMAMLANDI',
    goal_chest: 'SANDIĞI AÇ', goal_bell: 'ÇANI ÇAL', goal_lantern: 'FENERİ YAK', goal_switches: '2 ANAHTARI AÇ',
    settings_music: 'Müzik', settings_sfx: 'Ses Efektleri', settings_lang: 'Dil'
  },
  'ar': {
    app_title: 'تأثير الدومينو', play: 'العب', levels: 'المستويات', atelier: 'الورشة', settings: 'الإعدادات',
    level_badge: 'المستوى {n} / 100', pieces_left: 'القطع المتبقية', undo: 'تراجع', reset: 'إعادة', trigger: 'تشغيل',
    continue_btn: 'متابعة', replay: 'إعادة اللعب', fix_btn: 'تعديل', home: 'الرئيسية', level_won: 'تم اجتياز المستوى {n}',
    perfect_reaction: 'تفاعل مثالي', coins_earned: '+{n} عملة', goal_chest: 'افتح الصندوق',
    goal_bell: 'اقرع الجرس', goal_lantern: 'أشعل الفانوس', goal_switches: 'فعّل المفتاحين',
    goal_key_lock: 'أسقط المفتاح', goal_songbird: 'أطلق العصفور الآلي', goal_machine: 'شغّل الآلة الكبرى',
    settings_music: 'الموسيقى', settings_sfx: 'المؤثرات الصوتية', settings_lang: 'اللغة', discover_more: 'اكتشف تطبيقاتنا الأخرى'
  },
  'zh-CN': {
    app_title: '多米诺效应', play: '开始', levels: '关卡', atelier: '工坊', settings: '设置',
    level_badge: '第 {n} / 100 关', pieces_left: '剩余零件', undo: '撤销', reset: '重置', trigger: '触发',
    continue_btn: '继续', replay: '重玩', fix_btn: '调整', level_won: '第 {n} 关通过',
    perfect_reaction: '完美连锁反应', coins_earned: '+{n} 金币', goal_chest: '打开宝箱',
    goal_bell: '敲响金钟', goal_lantern: '点亮提灯', goal_switches: '启动两个开关',
    goal_key_lock: '落下钥匙', goal_songbird: '释放发条鸟', goal_machine: '启动大机械',
    settings_music: '音乐', settings_sfx: '音效', settings_lang: '语言'
  },
  'zh-TW': {
    app_title: '骨牌效應', play: '開始', levels: '關卡', atelier: '工坊', settings: '設定',
    level_badge: '第 {n} / 100 關', pieces_left: '剩餘零件', undo: '復原', reset: '重設', trigger: '觸發',
    continue_btn: '繼續', replay: '重玩', fix_btn: '調整', level_won: '第 {n} 關完成',
    perfect_reaction: '完美連鎖反應', coins_earned: '+{n} 金幣', goal_chest: '打開寶箱',
    goal_bell: '敲響金鐘', goal_lantern: '點亮提燈', goal_switches: '啟動兩個開關',
    goal_key_lock: '落下鑰匙', goal_songbird: '釋放發條鳥', goal_machine: '啟動大機械',
    settings_music: '音樂', settings_sfx: '音效', settings_lang: '語言'
  },
  'hi-IN': {
    app_title: 'डोमिनो इफ़ेक्ट', play: 'खेलें', levels: 'स्तर', atelier: 'कार्यशाला', settings: 'सेटिंग्स',
    level_badge: 'स्तर {n} / 100', pieces_left: 'बचे हिस्से', undo: 'पूर्ववत', reset: 'फिर से', trigger: 'चलाएं',
    continue_btn: 'जारी रखें', replay: 'दोबारा', level_won: 'स्तर {n} पूर्ण',
    goal_chest: 'संदूक खोलें', goal_bell: 'घंटी बजाएं', goal_lantern: 'लालटेन जलाएं', goal_switches: 'दोनों स्विच चालू करें',
    settings_music: 'संगीत', settings_sfx: 'ध्वनि प्रभाव', settings_lang: 'भाषा'
  },
  'ru-RU': {
    app_title: 'ЭФФЕКТ ДОМИНО', play: 'ИГРАТЬ', levels: 'УРОВНИ', atelier: 'МАСТЕРСКАЯ', settings: 'НАСТРОЙКИ',
    level_badge: 'УРОВЕНЬ {n} / 100', pieces_left: 'ОСТАЛОСЬ ДЕТАЛЕЙ', undo: 'ОТМЕНА', reset: 'ЗАНОВО', trigger: 'ЗАПУСК',
    continue_btn: 'ДАЛЕЕ', replay: 'ПОВТОР', fix_btn: 'ИСПРАВИТЬ', level_won: 'УРОВЕНЬ {n} ПРОЙДЕН',
    perfect_reaction: 'ИДЕАЛЬНАЯ РЕАКЦИЯ', coins_earned: '+{n} МОНЕТ', goal_chest: 'ОТКРЫТЬ СУНДУК',
    goal_bell: 'ПОЗВОНИТЬ В КОЛОКОЛ', goal_lantern: 'ЗАЖЕЧЬ ФОНАРЬ', goal_switches: 'ВКЛЮЧИТЬ 2 ПЕРЕКЛЮЧАТЕЛЯ',
    settings_music: 'Музыка', settings_sfx: 'Звуки', settings_lang: 'Язык'
  },
  'nl-NL': {
    app_title: 'HET DOMINO-EFFECT', play: 'SPELEN', levels: 'LEVELS', atelier: 'ATELIER', settings: 'INSTELLINGEN',
    level_badge: 'LEVEL {n} / 100', pieces_left: 'STUKKEN OVER', undo: 'ONGEDAAN', reset: 'OPNIEUW', trigger: 'STARTEN',
    continue_btn: 'VERDER', replay: 'HERHALEN', level_won: 'LEVEL {n} VOLTOOID',
    goal_chest: 'OPEN DE KIST', goal_bell: 'LUID DE BEL', goal_lantern: 'STEEK DE LANTAARN AAN', goal_switches: 'ACTIVEER 2 SCHAKELAARS',
    settings_music: 'Muziek', settings_sfx: 'Geluidseffecten', settings_lang: 'Taal'
  },
  'pl-PL': {
    app_title: 'EFEKT DOMINA', play: 'GRAJ', levels: 'POZIOMY', atelier: 'PRACOWNIA', settings: 'USTAWIENIA',
    level_badge: 'POZIOM {n} / 100', pieces_left: 'POZOSTAŁE ELEMENTY', undo: 'COFNIJ', reset: 'OD NOWA', trigger: 'URUCHOM',
    continue_btn: 'DALEJ', replay: 'POWTÓRZ', level_won: 'POZIOM {n} UKOŃCZONY',
    goal_chest: 'OTWÓRZ SKRZYNIĘ', goal_bell: 'ZADZWOŃ DZWONKIEM', goal_lantern: 'ZAPAL LATARNIĘ', goal_switches: 'WŁĄCZ 2 PRZEŁĄCZNIKI',
    settings_music: 'Muzyka', settings_sfx: 'Efekty', settings_lang: 'Język'
  },
  'id': {
    app_title: 'EFEK DOMINO', play: 'MAIN', levels: 'LEVEL', atelier: 'BENGKEL', settings: 'PENGATURAN',
    level_badge: 'LEVEL {n} / 100', pieces_left: 'SISA KEPING', undo: 'URUNG', reset: 'ULANG', trigger: 'PICU',
    continue_btn: 'LANJUT', replay: 'ULANGI', level_won: 'LEVEL {n} SELESAI',
    goal_chest: 'BUKA PETI', goal_bell: 'BUNYIKAN LONCENG', goal_lantern: 'NYALAKAN LENTERA', goal_switches: 'AKTIFKAN 2 SAKELAR',
    settings_music: 'Musik', settings_sfx: 'Efek Suara', settings_lang: 'Bahasa'
  },
  'th': {
    app_title: 'โดมิโนเอฟเฟกต์', play: 'เล่น', levels: 'ด่าน', atelier: 'เวิร์กชอป', settings: 'ตั้งค่า',
    level_badge: 'ด่าน {n} / 100', pieces_left: 'ชิ้นที่เหลือ', undo: 'ย้อนกลับ', reset: 'เริ่มใหม่', trigger: 'ปล่อยกลไก',
    continue_btn: 'ไปต่อ', replay: 'เล่นซ้ำ', level_won: 'ผ่านด่าน {n}',
    goal_chest: 'เปิดหีบสมบัติ', goal_bell: 'สั่นกระดิ่ง', goal_lantern: 'จุดตะเกียง', goal_switches: 'เปิดสวิตช์ทั้ง 2 ตัว',
    settings_music: 'ดนตรี', settings_sfx: 'เสียงเอฟเฟกต์', settings_lang: 'ภาษา'
  },
  'vi': {
    app_title: 'HIỆU ỨNG DOMINO', play: 'CHƠI', levels: 'CẤP ĐỘ', atelier: 'XƯỞNG', settings: 'CÀI ĐẶT',
    level_badge: 'CẤP {n} / 100', pieces_left: 'MẢNH CÒN LẠI', undo: 'HOÀN TÁC', reset: 'LÀM LẠI', trigger: 'KÍCH HOẠT',
    continue_btn: 'TIẾP TỤC', replay: 'CHƠI LẠI', level_won: 'HOÀN THÀNH CẤP {n}',
    goal_chest: 'MỞ RƯƠNG', goal_bell: 'RUNG CHUÔNG', goal_lantern: 'THẮP ĐÈN LỒNG', goal_switches: 'BẬT 2 CÔNG TẮC',
    settings_music: 'Âm nhạc', settings_sfx: 'Hiệu ứng', settings_lang: 'Ngôn ngữ'
  },
  'sv-SE': {
    app_title: 'DOMINOEFFEKTEN', play: 'SPELA', levels: 'NIVÅER', atelier: 'VERKSTAD', settings: 'INSTÄLLNINGAR',
    level_badge: 'NIVÅ {n} / 100', pieces_left: 'BITAR KVAR', undo: 'ÅNGRA', reset: 'BÖRJA OM', trigger: 'UTLÖS',
    continue_btn: 'FORTSÄTT', replay: 'SPELA IGEN', level_won: 'NIVÅ {n} KLARAD',
    goal_chest: 'ÖPPNA KISTAN', goal_bell: 'RING I KLOCKAN', goal_lantern: 'TÄND LYKTAN', goal_switches: 'AKTIVERA 2 BRYTARE',
    settings_music: 'Musik', settings_sfx: 'Ljudeffekter', settings_lang: 'Språk'
  },
  'da-DK': {
    app_title: 'DOMINOEFFEKTER', play: 'SPIL', levels: 'NIVEAUER', atelier: 'VÆRKSTED', settings: 'INDSTILLINGER',
    level_badge: 'NIVEAU {n} / 100', pieces_left: 'BRIKKER TILBAGE', undo: 'FORTRYD', reset: 'GENSTART', trigger: 'UDLØS',
    continue_btn: 'FORTSÆT', replay: 'SPIL IGEN', level_won: 'NIVEAU {n} KLARET',
    goal_chest: 'ÅBN KISTEN', goal_bell: 'RING MED KLOKKEN', goal_lantern: 'TÆND LANTERNEN', goal_switches: 'AKTIVER 2 KONTAKTER',
    settings_music: 'Musik', settings_sfx: 'Lydeffekter', settings_lang: 'Sprog'
  },
  'no-NO': {
    app_title: 'DOMINOEFFEKTEN', play: 'SPILL', levels: 'NIVÅER', atelier: 'VERKSTED', settings: 'INNSTILLINGER',
    level_badge: 'NIVÅ {n} / 100', pieces_left: 'BRIKKER IGJEN', undo: 'ANGRE', reset: 'START PÅ NYTT', trigger: 'UTLØS',
    continue_btn: 'FORTSETT', replay: 'SPILL IGJEN', level_won: 'NIVÅ {n} FULLFØRT',
    goal_chest: 'ÅPNE KISTEN', goal_bell: 'RING I KLOKKEN', goal_lantern: 'TENN LYKTEN', goal_switches: 'AKTIVER 2 BRYTERE',
    settings_music: 'Musikk', settings_sfx: 'Lydeffekter', settings_lang: 'Språk'
  },
  'fi-FI': {
    app_title: 'DOMINOEFEKTI', play: 'PELAA', levels: 'TASOT', atelier: 'PAJA', settings: 'ASETUKSET',
    level_badge: 'TASO {n} / 100', pieces_left: 'PALAA JÄLJELLÄ', undo: 'KUMOA', reset: 'ALOITA ALUSTA', trigger: 'LAUKAISE',
    continue_btn: 'JATKA', replay: 'UUDELLEEN', level_won: 'TASO {n} LÄPÄISTY',
    goal_chest: 'AVAA ARKKU', goal_bell: 'SOITA KELLOA', goal_lantern: 'SYTYTÄ LYHTY', goal_switches: 'AKTIVOI 2 KYTKINTÄ',
    settings_music: 'Musiikki', settings_sfx: 'Äänitehosteet', settings_lang: 'Kieli'
  },
  'cs-CZ': {
    app_title: 'DOMINOVÝ EFEKT', play: 'HRÁT', levels: 'ÚROVNĚ', atelier: 'DÍLNA', settings: 'NASTAVENÍ',
    level_badge: 'ÚROVEŇ {n} / 100', pieces_left: 'ZBÝVAJÍCÍ DÍLKY', undo: 'ZPĚT', reset: 'RESTART', trigger: 'SPUSTIT',
    continue_btn: 'POKRAČOVAT', replay: 'ZNOVU', level_won: 'ÚROVEŇ {n} SPLNĚNA',
    goal_chest: 'OTEVŘÍT TRUHLY', goal_bell: 'ZAZVONIT NA ZVON', goal_lantern: 'ROZSVÍTIT LUCERNU', goal_switches: 'AKTIVOVAT 2 SPÍNAČE',
    settings_music: 'Hudba', settings_sfx: 'Zvuky', settings_lang: 'Jazyk'
  },
  'hu-HU': {
    app_title: 'DOMINÓHATÁS', play: 'JÁTÉK', levels: 'SZINTEK', atelier: 'MŰHELY', settings: 'BEÁLLÍTÁSOK',
    level_badge: 'SZINT {n} / 100', pieces_left: 'MARADÓ ELEMEK', undo: 'VISSZA', reset: 'ÚJRA', trigger: 'INDÍTÁS',
    continue_btn: 'TOVÁBB', replay: 'ÚJRAJÁTSZÁS', level_won: 'SZINT {n} TELJESÍTVE',
    goal_chest: 'NYISD KI A LÁDÁT', goal_bell: 'KONGAST A HARANGOT', goal_lantern: 'GYÚJTSD MEG A LÁMPÁT', goal_switches: 'KAPCSOLD BE A 2 KAPCSOLÓT',
    settings_music: 'Zene', settings_sfx: 'Hangeffektek', settings_lang: 'Nyelv'
  },
  'ro': {
    app_title: 'EFECTUL DOMINO', play: 'JOACĂ', levels: 'NIVELURI', atelier: 'ATELIER', settings: 'SETĂRI',
    level_badge: 'NIVEL {n} / 100', pieces_left: 'PIESE RĂMASE', undo: 'ANULEAZĂ', reset: 'REÎNCEPE', trigger: 'PORNEȘTE',
    continue_btn: 'CONTINUĂ', replay: 'REJOACĂ', level_won: 'NIVEL {n} REUȘIT',
    goal_chest: 'DESCHIDE CUFĂRUL', goal_bell: 'SUNĂ CLOPOTUL', goal_lantern: 'APRINDE FELINARUL', goal_switches: 'ACTIVEAZĂ 2 COMUTATOARE',
    settings_music: 'Muzică', settings_sfx: 'Efecte', settings_lang: 'Limbă'
  },
  'sk': {
    app_title: 'DOMINOVÝ EFEKT', play: 'HRAŤ', levels: 'ÚROVNE', atelier: 'DIELŇA', settings: 'NASTAVENIA',
    level_badge: 'ÚROVEŇ {n} / 100', pieces_left: 'ZOSTÁVAJÚCE DIELIKY', undo: 'SPÄŤ', reset: 'REŠTART', trigger: 'SPUSTIŤ',
    continue_btn: 'POKRAČOVAŤ', replay: 'ZNOVA', level_won: 'ÚROVEŇ {n} SPLNENÁ',
    goal_chest: 'OTVORIŤ TRUHLU', goal_bell: 'ZAZVONIŤ NA ZVON', goal_lantern: 'ROZSVIETIŤ LAMPU', goal_switches: 'AKTIVOVAŤ 2 SPÍNAČE',
    settings_music: 'Hudba', settings_sfx: 'Zvuky', settings_lang: 'Jazyk'
  },
  'iw-IL': {
    app_title: 'אפקט הדומינו', play: 'שחק', levels: 'שלבים', atelier: 'סדנה', settings: 'הגדרות',
    level_badge: 'שלב {n} / 100', pieces_left: 'חלקים שנותרו', undo: 'בטל', reset: 'התחל מחדש', trigger: 'הפעל',
    continue_btn: 'המשך', replay: 'שחק שוב', fix_btn: 'תקן', home: 'בית', level_won: 'שלב {n} הושלם',
    perfect_reaction: 'תגובה מושלמת', coins_earned: '+{n} מטבעות', goal_chest: 'פתח את התיבה',
    goal_bell: 'צלצל בפעמון', goal_lantern: 'הדלק את הפנס', goal_switches: 'הפעל את 2 המתגים',
    settings_music: 'מוזיקה', settings_sfx: 'אפקטים', settings_lang: 'שפה'
  },
  'uk': {
    app_title: 'ЕФЕКТ ДОМІНО', play: 'ГРАТИ', levels: 'РІВНІ', atelier: 'МАЙСТЕРНЯ', settings: 'НАЛАШТУВАННЯ',
    level_badge: 'РІВЕНЬ {n} / 100', pieces_left: 'ЗАЛИШИЛОСЬ ДЕТАЛЕЙ', undo: 'НАЗАД', reset: 'ЗАНОВО', trigger: 'ЗАПУСК',
    continue_btn: 'ДАЛІ', replay: 'ПОВТОР', level_won: 'РІВЕНЬ {n} ПРОЙДЕНО',
    goal_chest: 'ВІДКРИТИ СКРИНЮ', goal_bell: 'ПОДЗВОНИТИ В ДЗВІН', goal_lantern: 'ЗАПАЛИТИ ЛІХТАР', goal_switches: 'УВІМКНУТИ 2 ПЕРЕМИКАЧІ',
    settings_music: 'Музика', settings_sfx: 'Звуки', settings_lang: 'Мова'
  },
  'el-GR': {
    app_title: 'ΤΟ ΦΑΙΝΟΜΕΝΟ ΝΤΟΜΙΝΟ', play: 'ΠΑΙΞΕ', levels: 'ΕΠΙΠΕΔΑ', atelier: 'ΕΡΓΑΣΤΗΡΙΟ', settings: 'ΡΥΘΜΙΣΕΙΣ',
    level_badge: 'ΕΠΙΠΕΔΟ {n} / 100', pieces_left: 'ΥΠΟΛΟΙΠΑ ΚΟΜΜΑΤΙΑ', undo: 'ΑΝΑΙΡΕΣΗ', reset: 'ΕΠΑΝΕΚΚΙΝΗΣΗ', trigger: 'ΕΝΕΡΓΟΠΟΙΗΣΗ',
    continue_btn: 'ΣΥΝΕΧΕΙΑ', replay: 'ΞΑΝΑ', fix_btn: 'ΔΙΟΡΘΩΣΗ', level_won: 'ΕΠΙΠΕΔΟ {n} ΟΛΟΚΛΗΡΩΘΗΚΕ',
    perfect_reaction: 'ΤΕΛΕΙΑ ΑΝΤΙΔΡΑΣΗ', coins_earned: '+{n} ΝΟΜΙΣΜΑΤΑ', goal_chest: 'ΑΝΟΙΞΕ ΤΟ ΣΕΝΤΟΥΚΙ',
    goal_bell: 'ΧΤΥΠΑ ΤΗΝ ΚΑΜΠΑΝΑ', goal_lantern: 'ΑΝΑΨΕ ΤΟ ΦΑΝΑΡΙ', goal_switches: 'ΕΝΕΡΓΟΠΟΙΗΣΕ ΤΟΥΣ 2 ΔΙΑΚΟΠΤΕΣ',
    settings_music: 'Μουσική', settings_sfx: 'Εφέ ήχου', settings_lang: 'Γλώσσα'
  }
};

export const TRANSLATIONS = {};
for (const lang of SUPPORTED_LANGUAGES) {
  if (lang.code === 'fr-FR') {
    TRANSLATIONS[lang.code] = { ...FR };
  } else if (lang.code === 'en-US') {
    TRANSLATIONS[lang.code] = { ...EN };
  } else {
    TRANSLATIONS[lang.code] = { ...EN, ...(OVERRIDES[lang.code] || {}), ...(COMPLETE_06_12[lang.code] || {}) };
  }
}

export function detectDefaultLanguage() {
  if (typeof window !== 'undefined' && window.__DOMINO_GAMEPIX__) return 'en-US';
  if (typeof navigator !== 'undefined' && navigator.language) {
    const raw = navigator.language.toLowerCase();
    const exact = SUPPORTED_LANGUAGES.find((l) => l.code.toLowerCase() === raw);
    if (exact) return exact.code;
    const prefix = raw.split('-')[0];
    if (prefix === 'he') return 'iw-IL';
    if (prefix === 'el') return 'el-GR';
    const partial = SUPPORTED_LANGUAGES.find((l) => l.code.toLowerCase().startsWith(prefix));
    if (partial) return partial.code;
  }
  return 'en-US';
}

export class I18n {
  constructor(initialCode) {
    this.code = TRANSLATIONS[initialCode] ? initialCode : detectDefaultLanguage();
    this.applyDir();
  }

  setLanguage(code) {
    if (!TRANSLATIONS[code]) return;
    this.code = code;
    this.applyDir();
  }

  isRTL() {
    const info = SUPPORTED_LANGUAGES.find((l) => l.code === this.code);
    return !!(info && info.rtl);
  }

  applyDir() {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = this.code;
      document.documentElement.dir = this.isRTL() ? 'rtl' : 'ltr';
    }
  }

  t(key, params = {}) {
    const dict = TRANSLATIONS[this.code] || FR;
    let str = dict[key] ?? EN[key] ?? FR[key] ?? key;
    for (const [k, v] of Object.entries(params)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }
}
