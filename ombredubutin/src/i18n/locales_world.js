// Traductions Monde, Asie & RTL (10 langues) — L'Ombre du Butin (CONTE GAMES STUDIO)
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
      const chars = [...overrides.game_title];
      const mid = Math.ceil(chars.length / 2);
      base.game_title_top = chars.slice(0, mid).join('');
      base.game_title_bot = chars.slice(mid).join('');
    }
  }
  return base;
}

export const LOCALES_WORLD = {
  'ar': fromBase({
    game_title: 'ظل الغنيمة', level_badge: 'المستوى {n} / {total}', play: 'العب',
    map_btn: 'خريطة المستويات', collection_btn: 'المجموعة', daily_btn: 'مهمة اليوم', playlist_btn: 'الموسيقى',
    other_apps_btn: 'اكتشف تطبيقاتنا الأخرى', settings_title: 'الإعدادات',
    language_label: 'لغة اللعبة', music_vol: 'الموسيقى', sfx_vol: 'المؤثرات الصوتية', reduced_glow: 'تقليل الإضاءة',
    ad_choices: 'خيارات الإعلانات', privacy_policy: 'سياسة الخصوصية', close: 'إغلاق',
    back: 'رجوع', pause_title: 'إيقاف مؤقت', resume: 'استئناف', restart: 'إعادة المحاولة', quit_to_map: 'الخريطة',
    obj_steal: 'اسرق الأثر', obj_return: 'عد إلى المخرج', alert_label: 'إنذار', bag_label: 'الحقيبة', relic_label: 'الأثر',
    btn_crouch: 'انحنِ', btn_stand: 'انهض', btn_lure: 'تشتيت', btn_steal: 'اسرق', btn_hide: 'اختبئ', btn_leave_hide: 'اخرج',
    hideout_tag: 'مخبأ', phase_return_banner: 'تمت سرقة الأثر! عد سريعاً إلى المخرج!',
    victory_title: 'نجحت المهمة!', defeat_title: 'تم كشفك!', next_level: 'المستوى التالي', tuto_ok: 'مفهوم',
    collection_title: 'قاعة الكنوز', daily_title: 'مهمة اليوم', playlist_title: 'موسيقى الاستوديو',
    age_title: 'مرحباً', rgpd_title: 'خيارات الإعلانات', rgpd_ok: 'موافق', rgpd_non: 'إعلانات غير مخصصة'
  }),
  'iw-IL': fromBase({
    game_title: 'צל השלל', level_badge: 'שלב {n} / {total}', play: 'שחק',
    map_btn: 'מפת שלבים', collection_btn: 'אוסף', daily_btn: 'משימה יומית', playlist_btn: 'מוזיקה',
    other_apps_btn: 'גלה את האפליקציות הנוספות שלנו', settings_title: 'הגדרות',
    language_label: 'שפת המשחק', music_vol: 'מוזיקה', sfx_vol: 'אפקטים', reduced_glow: 'הפחת תאורה',
    ad_choices: 'העדפות מודעות', privacy_policy: 'מדיניות פרטיות', close: 'סגור',
    back: 'חזור', pause_title: 'השהיה', resume: 'המשך', restart: 'התחל מחדש', quit_to_map: 'מפה',
    obj_steal: 'גנוב את השריד', obj_return: 'חזור ליציאה', alert_label: 'אזעקה', bag_label: 'תיק', relic_label: 'שריד',
    btn_crouch: 'התכופף', btn_stand: 'עמוד', btn_lure: 'פיתיון', btn_steal: 'גנוב', btn_hide: 'התחבא', btn_leave_hide: 'צא',
    hideout_tag: 'מסתור', phase_return_banner: 'השריד נגנב! רוץ ליציאה!',
    victory_title: 'השוד הצליח!', defeat_title: 'נתפסת!', next_level: 'השלב הבא', tuto_ok: 'הבנתי',
    collection_title: 'אוצרות', daily_title: 'משימה יומית', playlist_title: 'פסקול הסטודיו',
    age_title: 'ברוך הבא', rgpd_title: 'העדפות מודעות', rgpd_ok: 'אשר', rgpd_non: 'מודעות לא מותאמות אישית'
  }),
  'ja-JP': fromBase({
    game_title: '秘宝の影', level_badge: 'レベル {n} / {total}', play: 'プレイ',
    map_btn: 'マップ', collection_btn: 'コレクション', daily_btn: '本日の指令', playlist_btn: '音楽',
    other_apps_btn: '他のアプリを見る', settings_title: '設定',
    language_label: '言語', music_vol: '音楽', sfx_vol: '効果音', reduced_glow: '照明演出を抑える',
    ad_choices: '広告設定', privacy_policy: 'プライバシーポリシー', close: '閉じる',
    back: '戻る', pause_title: 'ポーズ', resume: '再開', restart: 'やり直す', quit_to_map: 'マップへ',
    obj_steal: '秘宝を盗め', obj_return: '入口へ戻れ', alert_label: '警戒度', bag_label: 'バッグ', relic_label: '秘宝',
    btn_crouch: 'しゃがむ', btn_stand: '立つ', btn_lure: 'おとり', btn_steal: '盗む', btn_hide: '隠れる', btn_leave_hide: '出る',
    hideout_tag: '隠れ場所', phase_return_banner: '秘宝を奪った！入口へ戻れ！',
    victory_title: '潜入成功！', defeat_title: '見つかった！', next_level: '次のレベル', tuto_ok: '了解',
    collection_title: '宝物殿', daily_title: '本日の指令', playlist_title: 'スタジオ音楽'
  }),
  'ko-KR': fromBase({
    game_title: '보물의 그림자', level_badge: '레벨 {n} / {total}', play: '플레이',
    map_btn: '레벨 지도', collection_btn: '수집품', daily_btn: '오늘의 작전', playlist_btn: '음악',
    other_apps_btn: '다른 앱 둘러보기', settings_title: '설정',
    language_label: '언어', music_vol: '음악', sfx_vol: '효과음', reduced_glow: '조명 효과 줄이기',
    ad_choices: '광고 설정', privacy_policy: '개인정보 처리방침', close: '닫기',
    back: '뒤로', pause_title: '일시정지', resume: '계속하기', restart: '다시 시작', quit_to_map: '지도',
    obj_steal: '유물을 훔쳐라', obj_return: '출구로 돌아가라', alert_label: '경보', bag_label: '가방', relic_label: '유물',
    btn_crouch: '웅크리기', btn_stand: '일어서기', btn_lure: '유인', btn_steal: '훔치기', btn_hide: '숨기', btn_leave_hide: '나가기',
    hideout_tag: '은신처', phase_return_banner: '유물 탈취! 출구로 돌아가세요!',
    victory_title: '작전 성공!', defeat_title: '발각됨!', next_level: '다음 레벨', tuto_ok: '확인',
    collection_title: '보물 보관실', daily_title: '오늘의 작전', playlist_title: '스튜디오 사운드트랙'
  }),
  'zh-CN': fromBase({
    game_title: '宝藏之影', level_badge: '第 {n} / {total} 关', play: '开始潜入',
    map_btn: '关卡地图', collection_btn: '珍宝馆', daily_btn: '每日窃案', playlist_btn: '音乐',
    other_apps_btn: '探索我们的其他应用', settings_title: '设置',
    language_label: '语言', music_vol: '音乐', sfx_vol: '音效', reduced_glow: '减弱光效',
    ad_choices: '广告选项', privacy_policy: '隐私政策', close: '关闭',
    back: '返回', pause_title: '暂停', resume: '继续', restart: '重新开始', quit_to_map: '地图',
    obj_steal: '窃取圣物', obj_return: '返回入口逃离', alert_label: '警戒', bag_label: '背包', relic_label: '圣物',
    btn_crouch: '潜行蹲下', btn_stand: '站起', btn_lure: '声东击西', btn_steal: '偷取', btn_hide: '躲藏', btn_leave_hide: '离开',
    hideout_tag: '藏身处', phase_return_banner: '已得手！快返回入口逃离！',
    victory_title: '行动成功！', defeat_title: '已被发现！', next_level: '下一关', tuto_ok: '明白了',
    collection_title: '珍宝馆', daily_title: '每日窃案', playlist_title: '工作室原声'
  }),
  'zh-TW': fromBase({
    game_title: '寶藏之影', level_badge: '第 {n} / {total} 關', play: '開始潛入',
    map_btn: '關卡地圖', collection_btn: '珍寶館', daily_btn: '每日竊案', playlist_btn: '音樂',
    other_apps_btn: '探索我們的其他應用', settings_title: '設定',
    language_label: '語言', music_vol: '音樂', sfx_vol: '音效', reduced_glow: '減弱光效',
    ad_choices: '廣告選項', privacy_policy: '隱私政策', close: '關閉',
    back: '返回', pause_title: '暫停', resume: '繼續', restart: '重新開始', quit_to_map: '地圖',
    obj_steal: '竊取聖物', obj_return: '返回入口逃離', alert_label: '警戒', bag_label: '背包', relic_label: '聖物',
    btn_crouch: '潛行蹲下', btn_stand: '站起', btn_lure: '聲東擊西', btn_steal: '偷取', btn_hide: '躲藏', btn_leave_hide: '離開',
    hideout_tag: '藏身處', phase_return_banner: '已得手！快返回入口逃離！',
    victory_title: '行動成功！', defeat_title: '已被發現！', next_level: '下一關', tuto_ok: '明白了',
    collection_title: '珍寶館', daily_title: '每日竊案', playlist_title: '工作室原聲'
  }),
  'hi-IN': fromBase({
    game_title: 'लूट की परछाईं', level_badge: 'स्तर {n} / {total}', play: 'खेलें',
    map_btn: 'मानचित्र', collection_btn: 'संग्रह', daily_btn: 'दैनिक चुनौती', playlist_btn: 'संगीत',
    other_apps_btn: 'हमारे अन्य ऐप्स देखें', settings_title: 'सेटिंग्स', close: 'बंद करें',
    back: 'वापस', pause_title: 'रोकें', resume: 'जारी रखें', restart: 'पुनः प्रयास', quit_to_map: 'मानचित्र',
    obj_steal: 'अवशेष चुराएं', obj_return: 'बाहर निकलें', alert_label: 'अलर्ट',
    btn_crouch: 'झुकें', btn_lure: 'ध्यान भटकाएं', btn_steal: 'चुराएं', btn_hide: 'छिपें',
    victory_title: 'चोरी सफल!', defeat_title: 'पकड़े गए!', next_level: 'अगला स्तर', tuto_ok: 'समझ गया'
  }),
  'id': fromBase({
    game_title: 'BAYANGAN JARAHAN', level_badge: 'LEVEL {n} / {total}', play: 'MAIN',
    map_btn: 'PETA LEVEL', collection_btn: 'KOLEKSI', daily_btn: 'MISI HARIAN', playlist_btn: 'MUSIK',
    other_apps_btn: 'Temukan aplikasi kami lainnya', settings_title: 'PENGATURAN', close: 'TUTUP',
    back: 'KEMBALI', pause_title: 'JEDA', resume: 'LANJUT', restart: 'ULANGI', quit_to_map: 'PETA',
    obj_steal: 'CURI RELIK', obj_return: 'KEMBALI KE PINTU', alert_label: 'SIAGA',
    btn_crouch: 'MERUNDUK', btn_lure: 'PANCING', btn_steal: 'CURI', btn_hide: 'SEMBUNYI',
    victory_title: 'MISI BERHASIL!', defeat_title: 'TERLIHAT!', next_level: 'LEVEL BERIKUTNYA', tuto_ok: 'MENGERTI'
  }),
  'th': fromBase({
    game_title: 'เงาแห่งทรัพย์สมบัติ', level_badge: 'ด่าน {n} / {total}', play: 'เล่น',
    map_btn: 'แผนที่ด่าน', collection_btn: 'คอลเลกชัน', daily_btn: 'ภารกิจประจำวัน', playlist_btn: 'ดนตรี',
    other_apps_btn: 'ค้นพบแอปอื่นของเรา', settings_title: 'ตั้งค่า', close: 'ปิด',
    back: 'กลับ', pause_title: 'หยุดชั่วคราว', resume: 'เล่นต่อ', restart: 'เริ่มใหม่', quit_to_map: 'แผนที่',
    obj_steal: 'ขโมยวัตถุโบราณ', obj_return: 'กลับไปที่ทางออก', alert_label: 'เตือนภัย',
    btn_crouch: 'ย่อตัว', btn_lure: 'ล่อ', btn_steal: 'ขโมย', btn_hide: 'ซ่อนตัว',
    victory_title: 'สำเร็จ!', defeat_title: 'ถูกพบตัว!', next_level: 'ด่านถัดไป', tuto_ok: 'เข้าใจแล้ว'
  }),
  'vi': fromBase({
    game_title: 'BÓNG TỐI CHIẾN LỢI PHẨM', level_badge: 'CẤP {n} / {total}', play: 'CHƠI',
    map_btn: 'BẢN ĐỒ CẤP ĐỘ', collection_btn: 'BỘ SƯU TẬP', daily_btn: 'NHIỆM VỤ NGÀY', playlist_btn: 'NHẠC',
    other_apps_btn: 'Khám phá ứng dụng khác', settings_title: 'CÀI ĐẶT', close: 'ĐÓNG',
    back: 'QUAY LẠI', pause_title: 'TẠM DỪNG', resume: 'TIẾP TỤC', restart: 'CHƠI LẠI', quit_to_map: 'BẢN ĐỒ',
    obj_steal: 'ĐÁNH CẮP BẢO VẬT', obj_return: 'QUAY LẠI LỐI RA', alert_label: 'BÁO ĐỘNG',
    btn_crouch: 'CÚI THẤP', btn_lure: 'ĐÁNH LẠC HƯỚNG', btn_steal: 'LẤY TRỘM', btn_hide: 'ẨN NẤP',
    victory_title: 'PHI VỤ THÀNH CÔNG!', defeat_title: 'BỊ PHÁT HIỆN!', next_level: 'CẤP TIẾP THEO', tuto_ok: 'ĐÃ HIỂU'
  })
};
