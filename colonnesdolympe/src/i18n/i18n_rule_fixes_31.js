// Les Colonnes d'Olympe — Corrections de textes de règles (contre-signature Opus 5.5, 11/12/2026)
// Les anciens textes promettaient « 3 cœurs » (le moteur n'autorise qu'UNE erreur), des pouvoirs
// Athéna/Poséidon/Hermès/Zeus sans aucun bouton dans l'interface, et Voir le plan / Ralenti « gratuits ».
// {peek} {slow} {shield} {auto} sont remplacés par les vrais libellés des boutons de chaque langue.

export const RULE_TEXT_FIXES = {
  'fr-FR': {
    tuto_basics_body: 'Mémorisez le temple pendant 5 secondes ! Dès que le plan disparaît, guidez les pierres qui tombent et posez-les au bon endroit : une seule erreur arrête le chantier !',
    help_rule_3: 'Une seule erreur de mémoire effrite la pierre et arrête le chantier ({shield} l’absorbe une fois). Le plan réapparaît une seule fois, brièvement, au bout de 20 s.',
    help_rule_4: 'Gagnez des Drachmes d’or pour acheter {peek}, {slow}, {shield} et {auto} dans la Boutique. Sur mobile, {peek} et {slow} s’obtiennent aussi avec une courte vidéo.',
    tuto_athena_body: 'Bloqué ? Touche {peek} : le plan du temple réapparaît 5 secondes et la pierre s’arrête pendant ce temps !',
    tuto_motifs_poseidon_title: 'MOTIFS SACRÉS',
    tuto_motifs_poseidon_body: 'Aligne les symboles gravés aux rangs demandés : un mauvais motif effrite la pierre ! {slow} t’aide à viser calmement.',
    tuto_hermes_body: 'Hermès t’offre son agilité : {auto} pose la pierre actuelle au meilleur endroit, sans risque d’erreur !',
    tuto_zeus_ruins_title: 'RUINES ANCIENNES',
    tuto_zeus_ruins_body: 'Des pierres anciennes occupent déjà le parvis : construis tes colonnes autour d’elles, seules les colonnes du plan comptent !',
    tuto_hades_obsidian_body: 'Les blocs d’obsidienne sont scellés pour toujours : contourne-les et garde ton {shield} pour une erreur de mémoire !'
  },
  'en-US': {
    tuto_basics_body: 'Memorize the temple for 5 seconds! Once the plan vanishes, guide the falling stones and place them correctly: a single mistake stops the construction!',
    help_rule_3: 'A single memory mistake crumbles the stone and stops the construction ({shield} absorbs it once). The plan flashes back only once, briefly, after 20 s.',
    help_rule_4: 'Earn golden Drachmas to buy {peek}, {slow}, {shield} and {auto} in the Shop. On mobile, {peek} and {slow} can also be unlocked with a short video.',
    tuto_athena_body: 'Stuck? Tap {peek}: the temple plan reappears for 5 seconds and the stone stops falling meanwhile!',
    tuto_motifs_poseidon_title: 'SACRED MOTIFS',
    tuto_motifs_poseidon_body: 'Align the carved symbols at the required heights: a wrong motif crumbles the stone! {slow} helps you aim calmly.',
    tuto_hermes_body: 'Hermes lends you his agility: {auto} drops the current stone in the best spot, with no risk of mistake!',
    tuto_zeus_ruins_title: 'ANCIENT RUINS',
    tuto_zeus_ruins_body: 'Ancient stones already lie across the courtyard: build your columns around them, only the plan’s columns count!',
    tuto_hades_obsidian_body: 'Obsidian blocks are sealed forever: build around them and keep your {shield} for a memory mistake!'
  },
  'es-ES': {
    tuto_basics_body: '¡Memoriza el templo durante 5 segundos! Cuando el plano desaparezca, guía las piedras que caen y colócalas en su sitio: ¡un solo error detiene la obra!',
    help_rule_3: 'Un solo error de memoria desmorona la piedra y detiene la obra ({shield} lo absorbe una vez). El plano reaparece una sola vez, brevemente, a los 20 s.',
    help_rule_4: 'Gana Dracmas de oro para comprar {peek}, {slow}, {shield} y {auto} en la Tienda. En el móvil, {peek} y {slow} también se obtienen con un vídeo corto.',
    tuto_athena_body: '¿Atascado? Toca {peek}: el plano del templo reaparece 5 segundos y la piedra se detiene mientras tanto.',
    tuto_motifs_poseidon_title: 'MOTIVOS SAGRADOS',
    tuto_motifs_poseidon_body: 'Alinea los símbolos tallados a la altura pedida: ¡un motivo incorrecto desmorona la piedra! {slow} te ayuda a apuntar con calma.',
    tuto_hermes_body: 'Hermes te presta su agilidad: {auto} coloca la piedra actual en el mejor sitio, ¡sin riesgo de error!',
    tuto_zeus_ruins_title: 'RUINAS ANTIGUAS',
    tuto_zeus_ruins_body: 'Piedras antiguas ocupan ya el atrio: construye tus columnas a su alrededor, ¡solo cuentan las columnas del plano!',
    tuto_hades_obsidian_body: 'Los bloques de obsidiana están sellados para siempre: rodéalos y guarda tu {shield} para un error de memoria.'
  },
  'es-419': {
    tuto_basics_body: '¡Memoriza el templo durante 5 segundos! Cuando el plano desaparezca, guía las piedras que caen y colócalas en su lugar: ¡un solo error detiene la obra!',
    help_rule_3: 'Un solo error de memoria desmorona la piedra y detiene la obra ({shield} lo absorbe una vez). El plano reaparece una sola vez, brevemente, a los 20 s.',
    help_rule_4: 'Gana Dracmas de oro para comprar {peek}, {slow}, {shield} y {auto} en la Tienda. En el celular, {peek} y {slow} también se obtienen con un video corto.',
    tuto_athena_body: '¿Te trabaste? Toca {peek}: el plano del templo reaparece 5 segundos y la piedra se detiene mientras tanto.',
    tuto_motifs_poseidon_title: 'MOTIVOS SAGRADOS',
    tuto_motifs_poseidon_body: 'Alinea los símbolos tallados a la altura pedida: ¡un motivo incorrecto desmorona la piedra! {slow} te ayuda a apuntar con calma.',
    tuto_hermes_body: 'Hermes te presta su agilidad: {auto} coloca la piedra actual en el mejor lugar, ¡sin riesgo de error!',
    tuto_zeus_ruins_title: 'RUINAS ANTIGUAS',
    tuto_zeus_ruins_body: 'Piedras antiguas ya ocupan el atrio: construye tus columnas a su alrededor, ¡solo cuentan las columnas del plano!',
    tuto_hades_obsidian_body: 'Los bloques de obsidiana están sellados para siempre: rodéalos y guarda tu {shield} para un error de memoria.'
  },
  'ja-JP': {
    tuto_basics_body: '神殿を5秒間おぼえよう！設計図が消えたら、落ちてくる石を導いて正しい場所に置こう。ミスは1回で工事ストップ！',
    help_rule_3: '記憶ミスは1回で石が崩れ、工事がストップします（「{shield}」で1回だけ防げます）。設計図は20秒後に一度だけ短く再表示されます。',
    help_rule_4: '黄金のドラクマを貯めて、ショップで「{peek}」「{slow}」「{shield}」「{auto}」を買おう。スマホでは短い動画で「{peek}」と「{slow}」も使えます。',
    tuto_athena_body: '困ったら「{peek}」をタップ！神殿の設計図が5秒間再表示され、その間は石が止まります。',
    tuto_motifs_poseidon_title: '神聖な彫刻模様',
    tuto_motifs_poseidon_body: '彫刻された模様を指定の段にそろえよう。模様を間違えると石が崩れます！「{slow}」で落ち着いて狙えます。',
    tuto_hermes_body: 'ヘルメスの俊敏さ：「{auto}」で今の石をミスなく最適な場所に置けます！',
    tuto_zeus_ruins_title: '古代の遺跡',
    tuto_zeus_ruins_body: '古い石がすでに広場に置かれています。その周りに柱を建てよう。数えるのは設計図の柱だけ！',
    tuto_hades_obsidian_body: '黒曜石のブロックは永遠に封印されています。避けて建て、「{shield}」は記憶ミスのために取っておこう！'
  },
  'ko-KR': {
    tuto_basics_body: '신전을 5초 동안 기억하세요! 설계도가 사라지면 떨어지는 돌을 이끌어 올바른 자리에 놓으세요. 단 한 번의 실수로 공사가 멈춥니다!',
    help_rule_3: '기억 실수 한 번이면 돌이 부서지고 공사가 멈춥니다({shield}로 한 번 막을 수 있어요). 설계도는 20초 후 딱 한 번 잠깐 다시 보입니다.',
    help_rule_4: '황금 드라크마를 모아 상점에서 {peek}, {slow}, {shield}, {auto} 아이템을 구매하세요. 모바일에서는 짧은 영상으로 {peek}와 {slow}도 받을 수 있어요.',
    tuto_athena_body: '막혔나요? {peek} 버튼을 누르면 신전 설계도가 5초간 다시 보이고 그동안 돌이 멈춥니다!',
    tuto_motifs_poseidon_title: '신성한 문양',
    tuto_motifs_poseidon_body: '새겨진 문양을 정해진 높이에 맞추세요. 문양이 틀리면 돌이 부서집니다! {slow}로 차분하게 조준하세요.',
    tuto_hermes_body: '헤르메스의 민첩함: {auto} 버튼이 현재 돌을 실수 없이 가장 좋은 자리에 놓아 줍니다!',
    tuto_zeus_ruins_title: '고대 유적',
    tuto_zeus_ruins_body: '오래된 돌들이 이미 광장에 놓여 있어요. 그 주위로 기둥을 세우세요. 설계도의 기둥만 인정됩니다!',
    tuto_hades_obsidian_body: '흑요석 블록은 영원히 봉인되어 있어요. 피해서 짓고 {shield}는 기억 실수에 대비해 아껴 두세요!'
  },
  'de-DE': {
    tuto_basics_body: 'Präge dir den Tempel 5 Sekunden lang ein! Sobald der Plan verschwindet, lenke die fallenden Steine an die richtige Stelle: Ein einziger Fehler stoppt den Bau!',
    help_rule_3: 'Ein einziger Gedächtnisfehler lässt den Stein zerbröckeln und stoppt den Bau ({shield} fängt ihn einmal ab). Der Plan blitzt nur einmal kurz nach 20 s wieder auf.',
    help_rule_4: 'Verdiene Golddrachmen und kaufe {peek}, {slow}, {shield} und {auto} im Laden. Auf dem Handy gibt es {peek} und {slow} auch per kurzem Video.',
    tuto_athena_body: 'Festgefahren? Tippe auf {peek}: Der Tempelplan erscheint 5 Sekunden lang und der Stein hält solange an!',
    tuto_motifs_poseidon_title: 'HEILIGE MOTIVE',
    tuto_motifs_poseidon_body: 'Richte die gemeißelten Symbole auf der verlangten Höhe aus: Ein falsches Motiv lässt den Stein zerbröckeln! {slow} hilft dir, ruhig zu zielen.',
    tuto_hermes_body: 'Hermes leiht dir seine Gewandtheit: {auto} setzt den aktuellen Stein fehlerfrei an die beste Stelle!',
    tuto_zeus_ruins_title: 'ANTIKE RUINEN',
    tuto_zeus_ruins_body: 'Alte Steine liegen bereits auf dem Vorplatz: Baue deine Säulen um sie herum, nur die Säulen des Plans zählen!',
    tuto_hades_obsidian_body: 'Obsidianblöcke sind für immer versiegelt: Baue um sie herum und spare {shield} für einen Gedächtnisfehler auf!'
  },
  'it-IT': {
    tuto_basics_body: 'Memorizza il tempio per 5 secondi! Quando il piano scompare, guida le pietre che cadono e posale al posto giusto: un solo errore ferma il cantiere!',
    help_rule_3: 'Un solo errore di memoria sbriciola la pietra e ferma il cantiere ({shield} lo assorbe una volta). Il piano ricompare una sola volta, brevemente, dopo 20 s.',
    help_rule_4: 'Guadagna Dracme d’oro per comprare {peek}, {slow}, {shield} e {auto} nella Bottega. Su mobile, {peek} e {slow} si ottengono anche con un breve video.',
    tuto_athena_body: 'Bloccato? Tocca {peek}: il piano del tempio ricompare per 5 secondi e la pietra si ferma nel frattempo!',
    tuto_motifs_poseidon_title: 'MOTIVI SACRI',
    tuto_motifs_poseidon_body: 'Allinea i simboli scolpiti all’altezza richiesta: un motivo sbagliato sbriciola la pietra! {slow} ti aiuta a mirare con calma.',
    tuto_hermes_body: 'Ermes ti presta la sua agilità: {auto} posa la pietra attuale nel punto migliore, senza rischio di errore!',
    tuto_zeus_ruins_title: 'ROVINE ANTICHE',
    tuto_zeus_ruins_body: 'Pietre antiche occupano già il sagrato: costruisci le tue colonne intorno, contano solo le colonne del piano!',
    tuto_hades_obsidian_body: 'I blocchi di ossidiana sono sigillati per sempre: costruisci intorno e conserva {shield} per un errore di memoria!'
  },
  'tr-TR': {
    tuto_basics_body: 'Tapınağı 5 saniye boyunca ezberle! Plan kaybolunca düşen taşları yönlendir ve doğru yere koy: tek bir hata inşaatı durdurur!',
    help_rule_3: 'Tek bir hafıza hatası taşı ufalar ve inşaatı durdurur ({shield} bunu bir kez engeller). Plan 20 sn sonra yalnızca bir kez kısa süre yeniden görünür.',
    help_rule_4: 'Altın Drahmi kazanıp Mağaza’dan {peek}, {slow}, {shield} ve {auto} satın al. Mobilde {peek} ve {slow} kısa bir videoyla da açılabilir.',
    tuto_athena_body: 'Takıldın mı? {peek} düğmesine dokun: tapınak planı 5 saniye görünür ve bu sırada taş durur!',
    tuto_motifs_poseidon_title: 'KUTSAL MOTİFLER',
    tuto_motifs_poseidon_body: 'Oyma sembolleri istenen yüksekliğe hizala: yanlış motif taşı ufalar! {slow} sakin nişan almana yardım eder.',
    tuto_hermes_body: 'Hermes çevikliğini sunar: {auto} mevcut taşı hatasız şekilde en iyi yere koyar!',
    tuto_zeus_ruins_title: 'ANTİK HARABELER',
    tuto_zeus_ruins_body: 'Avluda zaten eski taşlar var: sütunlarını onların etrafına kur, yalnızca plandaki sütunlar sayılır!',
    tuto_hades_obsidian_body: 'Obsidyen bloklar sonsuza dek mühürlü: etraflarından dolaş ve {shield} hakkını bir hafıza hatası için sakla!'
  },
  'pt-BR': {
    tuto_basics_body: 'Memorize o templo por 5 segundos! Quando o plano sumir, guie as pedras que caem e coloque-as no lugar certo: um único erro para a obra!',
    help_rule_3: 'Um único erro de memória esfarela a pedra e para a obra ({shield} absorve uma vez). O plano reaparece uma única vez, rapidamente, após 20 s.',
    help_rule_4: 'Ganhe Dracmas de ouro para comprar {peek}, {slow}, {shield} e {auto} na Loja. No celular, {peek} e {slow} também podem ser liberados com um vídeo curto.',
    tuto_athena_body: 'Travou? Toque em {peek}: o plano do templo reaparece por 5 segundos e a pedra para enquanto isso!',
    tuto_motifs_poseidon_title: 'MOTIVOS SAGRADOS',
    tuto_motifs_poseidon_body: 'Alinhe os símbolos entalhados na altura pedida: um motivo errado esfarela a pedra! {slow} ajuda você a mirar com calma.',
    tuto_hermes_body: 'Hermes empresta sua agilidade: {auto} coloca a pedra atual no melhor lugar, sem risco de erro!',
    tuto_zeus_ruins_title: 'RUÍNAS ANTIGAS',
    tuto_zeus_ruins_body: 'Pedras antigas já ocupam o pátio: construa suas colunas ao redor delas, só as colunas do plano contam!',
    tuto_hades_obsidian_body: 'Os blocos de obsidiana estão selados para sempre: construa ao redor e guarde {shield} para um erro de memória!'
  },
  ar: {
    tuto_basics_body: 'احفظ المعبد لمدة 5 ثوانٍ! عندما يختفي المخطط، وجّه الأحجار المتساقطة وضعها في مكانها الصحيح: خطأ واحد فقط يوقف البناء!',
    help_rule_3: 'خطأ واحد في الذاكرة يفتّت الحجر ويوقف البناء ({shield} يمتصه مرة واحدة). يظهر المخطط مجدداً مرة واحدة فقط ولفترة قصيرة بعد 20 ثانية.',
    help_rule_4: 'اجمع الدراخما الذهبية لشراء {peek} و{slow} و{shield} و{auto} من المتجر. على الهاتف، يمكن الحصول على {peek} و{slow} أيضاً بمشاهدة فيديو قصير.',
    tuto_athena_body: 'عالق؟ اضغط «{peek}»: يظهر مخطط المعبد لمدة 5 ثوانٍ ويتوقف الحجر خلالها!',
    tuto_motifs_poseidon_title: 'النقوش المقدسة',
    tuto_motifs_poseidon_body: 'طابق الرموز المنقوشة مع الارتفاع المطلوب: النقش الخاطئ يفتّت الحجر! {slow} يساعدك على التصويب بهدوء.',
    tuto_hermes_body: 'يمنحك هرمس رشاقته: {auto} يضع الحجر الحالي في أفضل مكان دون أي خطأ!',
    tuto_zeus_ruins_title: 'أطلال قديمة',
    tuto_zeus_ruins_body: 'أحجار قديمة تشغل الساحة بالفعل: ابنِ أعمدتك حولها، فلا تُحتسب إلا أعمدة المخطط!',
    tuto_hades_obsidian_body: 'كتل السبج مختومة إلى الأبد: ابنِ حولها واحتفظ بـ{shield} لخطأ في الذاكرة!'
  },
  'zh-CN': {
    tuto_basics_body: '记住神殿蓝图5秒！蓝图消失后，引导下落的石块放到正确位置：只要出错一次，工程就会停止！',
    help_rule_3: '只要一次记忆失误，石块就会碎裂，工程停止（{shield}可抵挡一次）。蓝图会在20秒后仅短暂重现一次。',
    help_rule_4: '赚取金币德拉克马，在商店购买{peek}、{slow}、{shield}和{auto}。在手机上，也可以观看短视频获得{peek}和{slow}。',
    tuto_athena_body: '卡住了？点击{peek}：神殿蓝图重现5秒，期间石块暂停下落！',
    tuto_motifs_poseidon_title: '神圣纹饰',
    tuto_motifs_poseidon_body: '将雕刻的纹饰对准要求的层数：纹饰放错，石块就会碎裂！{slow}帮你从容瞄准。',
    tuto_hermes_body: '赫尔墨斯赐你敏捷：{auto}会把当前石块零失误地放到最佳位置！',
    tuto_zeus_ruins_title: '古代遗迹',
    tuto_zeus_ruins_body: '广场上已经有古老的石块：在它们周围建造你的石柱，只有蓝图中的石柱才算数！',
    tuto_hades_obsidian_body: '黑曜石方块被永久封印：绕开它们建造，并把{shield}留给记忆失误！'
  },
  'zh-TW': {
    tuto_basics_body: '記住神殿藍圖5秒！藍圖消失後，引導落下的石塊放到正確位置：只要出錯一次，工程就會停止！',
    help_rule_3: '只要一次記憶失誤，石塊就會碎裂，工程停止（{shield}可抵擋一次）。藍圖會在20秒後僅短暫重現一次。',
    help_rule_4: '賺取金幣德拉克馬，在商店購買{peek}、{slow}、{shield}和{auto}。在手機上，也可以觀看短影片獲得{peek}和{slow}。',
    tuto_athena_body: '卡住了？點擊{peek}：神殿藍圖重現5秒，期間石塊暫停落下！',
    tuto_motifs_poseidon_title: '神聖紋飾',
    tuto_motifs_poseidon_body: '將雕刻的紋飾對準要求的層數：紋飾放錯，石塊就會碎裂！{slow}幫你從容瞄準。',
    tuto_hermes_body: '荷米斯賜你敏捷：{auto}會把目前的石塊零失誤地放到最佳位置！',
    tuto_zeus_ruins_title: '古代遺跡',
    tuto_zeus_ruins_body: '廣場上已經有古老的石塊：在它們周圍建造你的石柱，只有藍圖中的石柱才算數！',
    tuto_hades_obsidian_body: '黑曜石方塊被永久封印：繞開它們建造，並把{shield}留給記憶失誤！'
  },
  'hi-IN': {
    tuto_basics_body: 'मंदिर को 5 सेकंड तक याद करें! नक्शा गायब होते ही गिरते पत्थरों को सही जगह रखें: एक भी गलती से निर्माण रुक जाता है!',
    help_rule_3: 'याददाश्त की एक भी गलती पत्थर को चूर कर देती है और निर्माण रुक जाता है ({shield} इसे एक बार रोकती है)। नक्शा 20 सेकंड बाद सिर्फ़ एक बार थोड़ी देर दिखता है।',
    help_rule_4: 'सोने के द्रख्म कमाकर दुकान से {peek}, {slow}, {shield} और {auto} खरीदें। मोबाइल पर {peek} और {slow} एक छोटे वीडियो से भी मिल सकते हैं।',
    tuto_athena_body: 'अटक गए? {peek} दबाएँ: मंदिर का नक्शा 5 सेकंड दिखेगा और तब तक पत्थर रुका रहेगा!',
    tuto_motifs_poseidon_title: 'पवित्र नक्काशी',
    tuto_motifs_poseidon_body: 'नक्काशीदार चिह्नों को माँगी गई ऊँचाई पर मिलाएँ: गलत चिह्न पत्थर को चूर कर देता है! {slow} आराम से निशाना लगाने में मदद करता है।',
    tuto_hermes_body: 'हर्मीस की फुर्ती: {auto} मौजूदा पत्थर को बिना गलती के सबसे अच्छी जगह रख देता है!',
    tuto_zeus_ruins_title: 'प्राचीन खंडहर',
    tuto_zeus_ruins_body: 'आँगन में पहले से पुराने पत्थर पड़े हैं: उनके चारों ओर स्तंभ बनाएँ, सिर्फ़ नक्शे के स्तंभ गिने जाते हैं!',
    tuto_hades_obsidian_body: 'ओब्सीडियन के ब्लॉक हमेशा के लिए बंद हैं: उनके आसपास बनाएँ और {shield} को याददाश्त की गलती के लिए बचाकर रखें!'
  },
  'ru-RU': {
    tuto_basics_body: 'Запомните храм за 5 секунд! Когда план исчезнет, направляйте падающие камни и ставьте их на место: одна-единственная ошибка останавливает стройку!',
    help_rule_3: 'Одна ошибка памяти разрушает камень и останавливает стройку (ЩИТ спасает один раз). План вспыхивает снова лишь однажды и ненадолго — через 20 с.',
    help_rule_4: 'Зарабатывайте золотые драхмы и покупайте в Лавке План, Замедление, Щит и Автоход. На телефоне План и Замедление можно получить и за короткое видео.',
    tuto_athena_body: 'Застряли? Нажмите «{peek}»: план храма появится на 5 секунд, а камень пока остановится!',
    tuto_motifs_poseidon_title: 'СВЯЩЕННЫЕ УЗОРЫ',
    tuto_motifs_poseidon_body: 'Совмещайте резные символы с нужной высотой: неверный узор разрушает камень! Замедление поможет целиться спокойно.',
    tuto_hermes_body: 'Гермес дарит ловкость: «{auto}» без ошибки ставит текущий камень в лучшее место!',
    tuto_zeus_ruins_title: 'ДРЕВНИЕ РУИНЫ',
    tuto_zeus_ruins_body: 'На площади уже лежат древние камни: стройте колонны вокруг них — засчитываются только колонны плана!',
    tuto_hades_obsidian_body: 'Обсидиановые блоки запечатаны навсегда: стройте вокруг и берегите ЩИТ для ошибки памяти!'
  },
  uk: {
    tuto_basics_body: 'Запам’ятайте храм за 5 секунд! Коли план зникне, спрямовуйте камені, що падають, і ставте їх на місце: одна-єдина помилка зупиняє будівництво!',
    help_rule_3: 'Одна помилка пам’яті кришить камінь і зупиняє будівництво (ЩИТ рятує один раз). План з’являється знову лише раз і ненадовго — через 20 с.',
    help_rule_4: 'Заробляйте золоті драхми й купуйте в Крамниці План, Сповільнення, Щит і Автохід. На телефоні План і Сповільнення можна отримати й за коротке відео.',
    tuto_athena_body: 'Застрягли? Торкніться «{peek}»: план храму з’явиться на 5 секунд, а камінь тим часом зупиниться!',
    tuto_motifs_poseidon_title: 'СВЯЩЕННІ ОРНАМЕНТИ',
    tuto_motifs_poseidon_body: 'Суміщайте різьблені символи з потрібною висотою: хибний орнамент кришить камінь! Сповільнення допоможе цілитися спокійно.',
    tuto_hermes_body: 'Гермес дарує спритність: «{auto}» без помилки ставить поточний камінь у найкраще місце!',
    tuto_zeus_ruins_title: 'ДАВНІ РУЇНИ',
    tuto_zeus_ruins_body: 'На площі вже лежать давні камені: будуйте колони навколо них — зараховуються лише колони плану!',
    tuto_hades_obsidian_body: 'Обсидіанові блоки запечатані назавжди: будуйте навколо й бережіть ЩИТ для помилки пам’яті!'
  },
  'nl-NL': {
    tuto_basics_body: 'Onthoud de tempel 5 seconden lang! Zodra het plan verdwijnt, stuur je de vallende stenen naar de juiste plek: één enkele fout stopt de bouw!',
    help_rule_3: 'Eén geheugenfout laat de steen verbrokkelen en stopt de bouw ({shield} vangt hem één keer op). Het plan flitst maar één keer kort terug, na 20 s.',
    help_rule_4: 'Verdien gouden Drachmen om {peek}, {slow}, {shield} en {auto} in de Winkel te kopen. Op mobiel krijg je {peek} en {slow} ook via een korte video.',
    tuto_athena_body: 'Vast? Tik op {peek}: het tempelplan verschijnt 5 seconden en de steen staat zolang stil!',
    tuto_motifs_poseidon_title: 'HEILIGE MOTIEVEN',
    tuto_motifs_poseidon_body: 'Lijn de gebeitelde symbolen uit op de gevraagde hoogte: een verkeerd motief laat de steen verbrokkelen! {slow} helpt je rustig te mikken.',
    tuto_hermes_body: 'Hermes leent je zijn behendigheid: {auto} zet de huidige steen foutloos op de beste plek!',
    tuto_zeus_ruins_title: 'OUDE RUÏNES',
    tuto_zeus_ruins_body: 'Er liggen al oude stenen op het voorplein: bouw je zuilen eromheen, alleen de zuilen van het plan tellen!',
    tuto_hades_obsidian_body: 'Obsidiaanblokken zijn voor altijd verzegeld: bouw eromheen en bewaar {shield} voor een geheugenfout!'
  },
  'pl-PL': {
    tuto_basics_body: 'Zapamiętaj świątynię przez 5 sekund! Gdy plan zniknie, prowadź spadające kamienie na właściwe miejsce: jeden błąd zatrzymuje budowę!',
    help_rule_3: 'Jeden błąd pamięci kruszy kamień i zatrzymuje budowę ({shield} pochłania go raz). Plan pojawia się ponownie tylko raz, na chwilę, po 20 s.',
    help_rule_4: 'Zdobywaj złote Drachmy i kupuj w Sklepie {peek}, {slow}, {shield} i {auto}. Na telefonie {peek} i {slow} odblokujesz też krótkim filmem.',
    tuto_athena_body: 'Utknąłeś? Dotknij {peek}: plan świątyni pojawi się na 5 sekund, a kamień w tym czasie się zatrzyma!',
    tuto_motifs_poseidon_title: 'ŚWIĘTE MOTYWY',
    tuto_motifs_poseidon_body: 'Wyrównaj rzeźbione symbole na wymaganej wysokości: zły motyw kruszy kamień! {slow} pomaga spokojnie celować.',
    tuto_hermes_body: 'Hermes użycza ci zwinności: {auto} bezbłędnie kładzie obecny kamień w najlepszym miejscu!',
    tuto_zeus_ruins_title: 'STAROŻYTNE RUINY',
    tuto_zeus_ruins_body: 'Na dziedzińcu leżą już stare kamienie: buduj kolumny wokół nich, liczą się tylko kolumny z planu!',
    tuto_hades_obsidian_body: 'Bloki obsydianu są zapieczętowane na zawsze: buduj wokół nich i zachowaj {shield} na błąd pamięci!'
  },
  id: {
    tuto_basics_body: 'Hafalkan kuil selama 5 detik! Begitu denah hilang, arahkan batu yang jatuh dan letakkan di tempat yang tepat: satu kesalahan saja menghentikan pembangunan!',
    help_rule_3: 'Satu kesalahan ingatan menghancurkan batu dan menghentikan pembangunan ({shield} menahannya sekali). Denah muncul lagi hanya sekali, sebentar, setelah 20 dtk.',
    help_rule_4: 'Kumpulkan Drachma emas untuk membeli {peek}, {slow}, {shield}, dan {auto} di Toko. Di ponsel, {peek} dan {slow} juga bisa didapat lewat video singkat.',
    tuto_athena_body: 'Buntu? Ketuk {peek}: denah kuil muncul 5 detik dan batu berhenti selama itu!',
    tuto_motifs_poseidon_title: 'MOTIF SUCI',
    tuto_motifs_poseidon_body: 'Sejajarkan simbol pahatan pada ketinggian yang diminta: motif yang salah menghancurkan batu! {slow} membantumu membidik dengan tenang.',
    tuto_hermes_body: 'Hermes meminjamkan kelincahannya: {auto} meletakkan batu saat ini di tempat terbaik tanpa salah!',
    tuto_zeus_ruins_title: 'RERUNTUHAN KUNO',
    tuto_zeus_ruins_body: 'Batu-batu kuno sudah ada di pelataran: bangun pilarmu di sekitarnya, hanya pilar pada denah yang dihitung!',
    tuto_hades_obsidian_body: 'Balok obsidian tersegel selamanya: bangun di sekitarnya dan simpan {shield} untuk kesalahan ingatan!'
  },
  th: {
    tuto_basics_body: 'จำวิหารไว้ 5 วินาที! เมื่อแปลนหายไป ให้นำก้อนหินที่ตกลงมาไปวางให้ถูกที่: ผิดเพียงครั้งเดียว การก่อสร้างจะหยุดทันที!',
    help_rule_3: 'ความจำผิดพลาดเพียงครั้งเดียวทำให้หินแตกและการก่อสร้างหยุด ({shield} ป้องกันได้หนึ่งครั้ง) แปลนจะปรากฏอีกเพียงครั้งเดียวสั้น ๆ หลังผ่านไป 20 วินาที',
    help_rule_4: 'สะสมดรักมาทองเพื่อซื้อ {peek}, {slow}, {shield} และ {auto} ในร้านค้า บนมือถือ สามารถรับ {peek} และ {slow} ได้ด้วยการดูวิดีโอสั้น',
    tuto_athena_body: 'ติดอยู่ใช่ไหม? แตะ {peek}: แปลนวิหารจะปรากฏ 5 วินาที และหินจะหยุดนิ่งระหว่างนั้น!',
    tuto_motifs_poseidon_title: 'ลวดลายศักดิ์สิทธิ์',
    tuto_motifs_poseidon_body: 'จัดสัญลักษณ์ที่สลักไว้ให้ตรงกับความสูงที่กำหนด: ลวดลายผิดทำให้หินแตก! {slow} ช่วยให้เล็งได้อย่างใจเย็น',
    tuto_hermes_body: 'เฮอร์มีสมอบความว่องไว: {auto} วางหินก้อนปัจจุบันในตำแหน่งที่ดีที่สุดโดยไม่ผิดพลาด!',
    tuto_zeus_ruins_title: 'ซากโบราณ',
    tuto_zeus_ruins_body: 'มีหินโบราณวางอยู่ในลานแล้ว: สร้างเสาของคุณรอบ ๆ มัน นับเฉพาะเสาในแปลนเท่านั้น!',
    tuto_hades_obsidian_body: 'บล็อกออบซิเดียนถูกผนึกไว้ตลอดกาล: สร้างอ้อมมันและเก็บ {shield} ไว้ใช้เมื่อความจำผิดพลาด!'
  },
  vi: {
    tuto_basics_body: 'Hãy ghi nhớ ngôi đền trong 5 giây! Khi bản vẽ biến mất, hãy dẫn những viên đá đang rơi vào đúng chỗ: chỉ một lỗi là công trình dừng lại!',
    help_rule_3: 'Chỉ một lỗi trí nhớ cũng làm viên đá vỡ vụn và công trình dừng lại ({shield} chặn được một lần). Bản vẽ chỉ hiện lại một lần, rất ngắn, sau 20 giây.',
    help_rule_4: 'Kiếm Drachma vàng để mua {peek}, {slow}, {shield} và {auto} trong Cửa hàng. Trên điện thoại, {peek} và {slow} cũng có thể nhận qua một video ngắn.',
    tuto_athena_body: 'Bí rồi? Chạm {peek}: bản vẽ ngôi đền hiện lại 5 giây và viên đá dừng lại trong lúc đó!',
    tuto_motifs_poseidon_title: 'HOA VĂN THIÊNG',
    tuto_motifs_poseidon_body: 'Căn các biểu tượng chạm khắc đúng độ cao yêu cầu: sai hoa văn là đá vỡ vụn! {slow} giúp bạn ngắm thật bình tĩnh.',
    tuto_hermes_body: 'Hermes trao bạn sự nhanh nhẹn: {auto} đặt viên đá hiện tại vào vị trí tốt nhất mà không hề sai!',
    tuto_zeus_ruins_title: 'PHẾ TÍCH CỔ',
    tuto_zeus_ruins_body: 'Những viên đá cổ đã nằm sẵn trên sân: hãy xây cột quanh chúng, chỉ các cột trong bản vẽ mới được tính!',
    tuto_hades_obsidian_body: 'Khối đá vỏ chai bị phong ấn mãi mãi: hãy xây vòng quanh và giữ {shield} cho một lỗi trí nhớ!'
  },
  'sv-SE': {
    tuto_basics_body: 'Memorera templet i 5 sekunder! När planen försvinner styr du de fallande stenarna till rätt plats: ett enda misstag stoppar bygget!',
    help_rule_3: 'Ett enda minnesfel får stenen att smulas sönder och stoppar bygget ({shield} fångar upp det en gång). Planen blinkar fram bara en gång, kort, efter 20 s.',
    help_rule_4: 'Tjäna gulddrakmer och köp {peek}, {slow}, {shield} och {auto} i Butiken. På mobilen kan {peek} och {slow} även låsas upp med en kort video.',
    tuto_athena_body: 'Fastnat? Tryck på {peek}: tempelplanen visas i 5 sekunder och stenen stannar under tiden!',
    tuto_motifs_poseidon_title: 'HELIGA MOTIV',
    tuto_motifs_poseidon_body: 'Rikta in de huggna symbolerna på rätt höjd: fel motiv får stenen att smulas sönder! {slow} hjälper dig att sikta lugnt.',
    tuto_hermes_body: 'Hermes lånar ut sin smidighet: {auto} lägger den aktuella stenen på bästa plats utan risk för misstag!',
    tuto_zeus_ruins_title: 'ANTIKA RUINER',
    tuto_zeus_ruins_body: 'Gamla stenar ligger redan på förgården: bygg dina pelare runt dem, bara planens pelare räknas!',
    tuto_hades_obsidian_body: 'Obsidianblocken är förseglade för alltid: bygg runt dem och spara {shield} till ett minnesfel!'
  },
  'da-DK': {
    tuto_basics_body: 'Husk templet i 5 sekunder! Når planen forsvinder, styrer du de faldende sten på plads: én eneste fejl stopper byggeriet!',
    help_rule_3: 'Én hukommelsesfejl får stenen til at smuldre og stopper byggeriet ({shield} opfanger den én gang). Planen blinker kun frem én gang, kort, efter 20 s.',
    help_rule_4: 'Tjen gyldne drakmer og køb {peek}, {slow}, {shield} og {auto} i Butikken. På mobilen kan {peek} og {slow} også låses op med en kort video.',
    tuto_athena_body: 'Kørt fast? Tryk på {peek}: tempelplanen vises i 5 sekunder, og stenen stopper imens!',
    tuto_motifs_poseidon_title: 'HELLIGE MOTIVER',
    tuto_motifs_poseidon_body: 'Placer de udhuggede symboler i den krævede højde: et forkert motiv får stenen til at smuldre! {slow} hjælper dig med at sigte roligt.',
    tuto_hermes_body: 'Hermes låner dig sin smidighed: {auto} lægger den aktuelle sten på det bedste sted uden risiko for fejl!',
    tuto_zeus_ruins_title: 'OLDTIDSRUINER',
    tuto_zeus_ruins_body: 'Gamle sten ligger allerede på forpladsen: byg dine søjler omkring dem, kun planens søjler tæller!',
    tuto_hades_obsidian_body: 'Obsidianblokkene er forseglet for evigt: byg uden om dem, og gem {shield} til en hukommelsesfejl!'
  },
  'no-NO': {
    tuto_basics_body: 'Husk tempelet i 5 sekunder! Når planen forsvinner, styrer du de fallende steinene på plass: én eneste feil stopper byggingen!',
    help_rule_3: 'Én hukommelsesfeil får steinen til å smuldre og stopper byggingen ({shield} fanger den opp én gang). Planen blinker frem bare én gang, kort, etter 20 s.',
    help_rule_4: 'Tjen gylne drakmer og kjøp {peek}, {slow}, {shield} og {auto} i Butikken. På mobil kan {peek} og {slow} også låses opp med en kort video.',
    tuto_athena_body: 'Står du fast? Trykk på {peek}: tempelplanen vises i 5 sekunder, og steinen stopper i mellomtiden!',
    tuto_motifs_poseidon_title: 'HELLIGE MOTIVER',
    tuto_motifs_poseidon_body: 'Plasser de uthuggede symbolene i riktig høyde: feil motiv får steinen til å smuldre! {slow} hjelper deg å sikte rolig.',
    tuto_hermes_body: 'Hermes låner deg sin smidighet: {auto} legger den nåværende steinen på beste sted uten risiko for feil!',
    tuto_zeus_ruins_title: 'OLDTIDSRUINER',
    tuto_zeus_ruins_body: 'Gamle steiner ligger allerede på forplassen: bygg søylene dine rundt dem, bare planens søyler teller!',
    tuto_hades_obsidian_body: 'Obsidianblokkene er forseglet for alltid: bygg rundt dem og spar {shield} til en hukommelsesfeil!'
  },
  'fi-FI': {
    tuto_basics_body: 'Painaa temppeli mieleesi 5 sekunnissa! Kun suunnitelma katoaa, ohjaa putoavat kivet oikeille paikoilleen: yksikin virhe pysäyttää rakennustyön!',
    help_rule_3: 'Yksikin muistivirhe murentaa kiven ja pysäyttää rakennustyön ({shield} torjuu sen kerran). Suunnitelma välähtää uudelleen vain kerran, lyhyesti, 20 s kohdalla.',
    help_rule_4: 'Ansaitse kultadrakmoja ja osta Kaupasta {peek}, {slow}, {shield} ja {auto}. Mobiilissa {peek} ja {slow} saa myös lyhyellä videolla.',
    tuto_athena_body: 'Jumissa? Napauta {peek}: temppelin suunnitelma näkyy 5 sekuntia ja kivi pysähtyy sillä aikaa!',
    tuto_motifs_poseidon_title: 'PYHÄT KUVIOT',
    tuto_motifs_poseidon_body: 'Kohdista kaiverretut symbolit vaaditulle korkeudelle: väärä kuvio murentaa kiven! {slow} auttaa tähtäämään rauhassa.',
    tuto_hermes_body: 'Hermes lainaa ketteryytensä: {auto} asettaa nykyisen kiven parhaaseen kohtaan ilman virheen vaaraa!',
    tuto_zeus_ruins_title: 'MUINAISET RAUNIOT',
    tuto_zeus_ruins_body: 'Pihalla on jo muinaisia kiviä: rakenna pylväät niiden ympärille, vain suunnitelman pylväät lasketaan!',
    tuto_hades_obsidian_body: 'Obsidiaanilohkot on sinetöity ikuisiksi ajoiksi: rakenna niiden ympärille ja säästä {shield} muistivirhettä varten!'
  },
  'cs-CZ': {
    tuto_basics_body: 'Zapamatuj si chrám na 5 sekund! Jakmile plán zmizí, naváděj padající kameny na správné místo: jediná chyba zastaví stavbu!',
    help_rule_3: 'Jediná chyba paměti rozdrolí kámen a zastaví stavbu ({shield} ji jednou pohltí). Plán se znovu ukáže jen jednou, krátce, po 20 s.',
    help_rule_4: 'Získávej zlaté drachmy a kupuj v Obchodě {peek}, {slow}, {shield} a {auto}. V mobilu lze {peek} a {slow} získat i za krátké video.',
    tuto_athena_body: 'Nevíš kudy kam? Klepni na {peek}: plán chrámu se ukáže na 5 sekund a kámen mezitím stojí!',
    tuto_motifs_poseidon_title: 'POSVÁTNÉ MOTIVY',
    tuto_motifs_poseidon_body: 'Srovnej vytesané symboly do požadované výšky: špatný motiv kámen rozdrolí! {slow} ti pomůže klidně mířit.',
    tuto_hermes_body: 'Hermés ti propůjčí svou hbitost: {auto} položí aktuální kámen na nejlepší místo bez rizika chyby!',
    tuto_zeus_ruins_title: 'STAROVĚKÉ RUINY',
    tuto_zeus_ruins_body: 'Na nádvoří už leží staré kameny: stav sloupy kolem nich, počítají se jen sloupy z plánu!',
    tuto_hades_obsidian_body: 'Obsidiánové bloky jsou navždy zapečetěné: stav kolem nich a šetři si {shield} na chybu paměti!'
  },
  sk: {
    tuto_basics_body: 'Zapamätaj si chrám na 5 sekúnd! Keď plán zmizne, naváďaj padajúce kamene na správne miesto: jediná chyba zastaví stavbu!',
    help_rule_3: 'Jediná chyba pamäti rozdrobí kameň a zastaví stavbu ({shield} ju raz pohltí). Plán sa znova ukáže iba raz, krátko, po 20 s.',
    help_rule_4: 'Získavaj zlaté drachmy a kupuj v Obchode {peek}, {slow}, {shield} a {auto}. V mobile môžeš {peek} a {slow} získať aj za krátke video.',
    tuto_athena_body: 'Zasekol si sa? Ťukni na {peek}: plán chrámu sa ukáže na 5 sekúnd a kameň medzitým stojí!',
    tuto_motifs_poseidon_title: 'POSVÄTNÉ MOTÍVY',
    tuto_motifs_poseidon_body: 'Zarovnaj vytesané symboly do požadovanej výšky: zlý motív kameň rozdrobí! {slow} ti pomôže pokojne mieriť.',
    tuto_hermes_body: 'Hermes ti požičia svoju obratnosť: {auto} položí aktuálny kameň na najlepšie miesto bez rizika chyby!',
    tuto_zeus_ruins_title: 'STAROVEKÉ RUINY',
    tuto_zeus_ruins_body: 'Na nádvorí už ležia staré kamene: stavaj stĺpy okolo nich, rátajú sa iba stĺpy z plánu!',
    tuto_hades_obsidian_body: 'Obsidiánové bloky sú navždy zapečatené: stavaj okolo nich a šetri si {shield} na chybu pamäti!'
  },
  'hu-HU': {
    tuto_basics_body: 'Jegyezd meg a templomot 5 másodperc alatt! Amint a terv eltűnik, irányítsd a lehulló köveket a helyükre: egyetlen hiba is leállítja az építkezést!',
    help_rule_3: 'Egyetlen emlékezési hiba szétmorzsolja a követ és leállítja az építkezést ({shield}: egyszeri védelem). A terv csak egyszer, röviden villan fel újra 20 mp után.',
    help_rule_4: 'Gyűjts arany drachmát, és vásárolj a Boltban: {peek}, {slow}, {shield}, {auto}. Mobilon a {peek} és a {slow} bónusz egy rövid videóval is megszerezhető.',
    tuto_athena_body: 'Elakadtál? Koppints erre: {peek} – a templom terve 5 másodpercre megjelenik, és közben a kő megáll!',
    tuto_motifs_poseidon_title: 'SZENT MOTÍVUMOK',
    tuto_motifs_poseidon_body: 'Igazítsd a faragott jeleket a kért magasságra: a rossz motívum szétmorzsolja a követ! A {slow} bónusz segít nyugodtan célozni.',
    tuto_hermes_body: 'Hermész kölcsönadja fürgeségét: {auto} – a jelenlegi kő hibátlanul a legjobb helyre kerül!',
    tuto_zeus_ruins_title: 'ŐSI ROMOK',
    tuto_zeus_ruins_body: 'Az udvaron már ősi kövek hevernek: építsd köréjük az oszlopaidat, csak a terv oszlopai számítanak!',
    tuto_hades_obsidian_body: 'Az obszidiánblokkok örökre le vannak pecsételve: építs köréjük, és tartogasd a védelmet ({shield}) egy emlékezési hibára!'
  },
  ro: {
    tuto_basics_body: 'Memorează templul timp de 5 secunde! Când planul dispare, ghidează pietrele care cad și așază-le la locul potrivit: o singură greșeală oprește șantierul!',
    help_rule_3: 'O singură greșeală de memorie sfărâmă piatra și oprește șantierul ({shield} o absoarbe o dată). Planul reapare o singură dată, pe scurt, după 20 s.',
    help_rule_4: 'Câștigă Drahme de aur ca să cumperi {peek}, {slow}, {shield} și {auto} din Magazin. Pe mobil, {peek} și {slow} se pot obține și cu un videoclip scurt.',
    tuto_athena_body: 'Te-ai blocat? Atinge {peek}: planul templului reapare 5 secunde, iar piatra se oprește între timp!',
    tuto_motifs_poseidon_title: 'MOTIVE SACRE',
    tuto_motifs_poseidon_body: 'Aliniază simbolurile sculptate la înălțimea cerută: un motiv greșit sfărâmă piatra! {slow} te ajută să țintești calm.',
    tuto_hermes_body: 'Hermes îți împrumută agilitatea: {auto} așază piatra curentă în cel mai bun loc, fără risc de greșeală!',
    tuto_zeus_ruins_title: 'RUINE ANTICE',
    tuto_zeus_ruins_body: 'Pietre vechi ocupă deja curtea: construiește-ți coloanele în jurul lor, contează doar coloanele din plan!',
    tuto_hades_obsidian_body: 'Blocurile de obsidian sunt sigilate pentru totdeauna: construiește în jurul lor și păstrează {shield} pentru o greșeală de memorie!'
  },
  'iw-IL': {
    tuto_basics_body: 'שננו את המקדש במשך 5 שניות! כשהתוכנית נעלמת, הנחו את האבנים הנופלות למקומן הנכון: טעות אחת בלבד עוצרת את הבנייה!',
    help_rule_3: 'טעות זיכרון אחת מפוררת את האבן ועוצרת את הבנייה ({shield} בולם אותה פעם אחת). התוכנית מופיעה שוב רק פעם אחת, לרגע, אחרי 20 שניות.',
    help_rule_4: 'צברו דרכמות זהב כדי לקנות בחנות {peek}, {slow}, {shield} ו{auto}. בנייד אפשר לקבל {peek} ו{slow} גם בצפייה בסרטון קצר.',
    tuto_athena_body: 'נתקעתם? הקישו על {peek}: תוכנית המקדש מופיעה ל-5 שניות והאבן נעצרת בינתיים!',
    tuto_motifs_poseidon_title: 'עיטורים קדושים',
    tuto_motifs_poseidon_body: 'יישרו את הסמלים החקוקים לגובה הנדרש: עיטור שגוי מפורר את האבן! {slow} עוזר לכוון ברוגע.',
    tuto_hermes_body: 'הרמס מעניק לכם זריזות: {auto} מניח את האבן הנוכחית במקום הטוב ביותר ללא טעות!',
    tuto_zeus_ruins_title: 'חורבות עתיקות',
    tuto_zeus_ruins_body: 'אבנים עתיקות כבר מונחות ברחבה: בנו את העמודים סביבן, רק עמודי התוכנית נחשבים!',
    tuto_hades_obsidian_body: 'גושי האובסידיאן חתומים לנצח: בנו סביבם ושמרו את ה{shield} לטעות זיכרון!'
  },
  'el-GR': {
    tuto_basics_body: 'Απομνημόνευσε τον ναό για 5 δευτερόλεπτα! Μόλις χαθεί το σχέδιο, οδήγησε τις πέτρες που πέφτουν στη σωστή θέση: ένα μόνο λάθος σταματά το χτίσιμο!',
    help_rule_3: 'Ένα μόνο λάθος μνήμης θρυμματίζει την πέτρα και σταματά το χτίσιμο (η ΑΣΠΙΔΑ το απορροφά μία φορά). Το σχέδιο ξαναεμφανίζεται μόνο μία φορά, για λίγο, μετά από 20 δ.',
    help_rule_4: 'Κέρδισε χρυσές Δραχμές για να αγοράσεις Δες Σχέδιο, Αργή Κίνηση, Ασπίδα και Αυτόματο στο Κατάστημα. Στο κινητό, το Δες Σχέδιο και η Αργή Κίνηση ξεκλειδώνουν και με ένα σύντομο βίντεο.',
    tuto_athena_body: 'Κόλλησες; Πάτα {peek}: το σχέδιο του ναού εμφανίζεται για 5 δευτερόλεπτα και η πέτρα σταματά στο μεταξύ!',
    tuto_motifs_poseidon_title: 'ΙΕΡΑ ΜΟΤΙΒΑ',
    tuto_motifs_poseidon_body: 'Ευθυγράμμισε τα σκαλιστά σύμβολα στο ζητούμενο ύψος: λάθος μοτίβο θρυμματίζει την πέτρα! Η Αργή Κίνηση σε βοηθά να σημαδέψεις ήρεμα.',
    tuto_hermes_body: 'Ο Ερμής σού δανείζει την ευκινησία του: το {auto} τοποθετεί την τρέχουσα πέτρα στην καλύτερη θέση χωρίς λάθος!',
    tuto_zeus_ruins_title: 'ΑΡΧΑΙΑ ΕΡΕΙΠΙΑ',
    tuto_zeus_ruins_body: 'Αρχαίες πέτρες βρίσκονται ήδη στον περίβολο: χτίσε τους κίονές σου γύρω τους, μετράνε μόνο οι κίονες του σχεδίου!',
    tuto_hades_obsidian_body: 'Οι όγκοι οψιανού είναι σφραγισμένοι για πάντα: χτίσε γύρω τους και κράτα την ΑΣΠΙΔΑ για ένα λάθος μνήμης!'
  }
};

/**
 * Applique les corrections dans le dictionnaire, en injectant les vrais libellés de boutons de chaque langue.
 */
export function applyRuleTextFixes(TRANSLATIONS) {
  for (const [code, fixes] of Object.entries(RULE_TEXT_FIXES)) {
    const dict = TRANSLATIONS[code];
    if (!dict) continue;
    const labels = {
      peek: dict.bonus_peek,
      slow: dict.bonus_slow,
      shield: dict.bonus_shield,
      auto: dict.bonus_auto
    };
    for (const [key, raw] of Object.entries(fixes)) {
      if (!(key in dict)) continue;
      dict[key] = raw.replace(/\{(peek|slow|shield|auto)\}/g, (_, k) => labels[k] || '');
    }
  }
  return TRANSLATIONS;
}
