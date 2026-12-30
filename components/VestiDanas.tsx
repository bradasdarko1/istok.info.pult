'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/components/LanguageProvider'

type VestiDanasProps = {
  homepage?: boolean
}

export default function VestiDanas({ homepage = false }: VestiDanasProps) {
  const { t, language, script } = useLanguage()

  const danasnjeVesti = [
{
  href: '/vesti/goran-kuzmanovic-tuf',
  slug: 'goran-kuzmanovic-tuf',

  category:
    language === 'ru'
      ? 'Новости - 30.12.2026.'
      : script === 'cyr'
        ? 'Вести - 30.12.2026.'
        : 'Vesti - 30.12.2026.',

  title:
    language === 'ru'
      ? 'ГОРАН КУЗМАНОВИЧ — ТУФ: ОТДАЛ ЖИЗНЬ ЗА 15 БОЕВЫХ ТОВАРИЩЕЙ, А ЕГО БОЛЬНОЙ ОТЕЦ СЕГОДНЯ СИДИТ В ТЕМНОТЕ'
      : script === 'cyr'
        ? 'ГОРАН КУЗМАНОВИЋ – ТУФ: ДАО ЖИВОТ ЗА 15 САБОРАЦА, А ЊЕГОВ БОЛЕСНИ ОТАЦ ДАНАС СЕДИ У МРАКУ'
        : 'GORAN KUZMANOVIĆ – TUF: DAO ŽIVOT ZA 15 SABORACA, A NJEGOV BOLESNI OTAC DANAS SEDI U MRAKU',

  excerpt:
    language === 'ru'
      ? 'Жарко Павлович рассказал о подвиге Горана Кузмановича — Туфа, который, согласно свидетельствам, пожертвовал собой ради спасения 15 боевых товарищей, и обратил внимание на тяжёлые условия жизни его больного отца.'
      : script === 'cyr'
        ? 'Жарко Павловић говорио је о херојској жртви Горана Кузмановића – Туфа, који је према сведочењима жртвовао свој живот да би спасао 15 сабораца, указујући на тешке животне услове његовог болесног оца.'
        : 'Žarko Pavlović govorio je o herojskoj žrtvi Gorana Kuzmanovića – Tufa, koji je prema svedočenjima žrtvovao svoj život da bi spasao 15 saboraca, ukazujući na teške životne uslove njegovog bolesnog oca.',

  image:
    '/static/images/goran-kuzmanovic-tuf.jpg',

  date: '2026-12-30',
},
{
  href: '/vesti/razgovori-u-istoku-010-miodrag-jevtic',
  slug: 'razgovori-u-istoku-010-miodrag-jevtic',

  category:
    language === 'ru'
      ? 'Новости - 30.12.2026.'
      : script === 'cyr'
        ? 'Вести - 30.12.2026.'
        : 'Vesti - 30.12.2026.',

  title:
    language === 'ru'
      ? 'РАЗГОВОРЫ В «ИСТОКЕ» С МИОДРАГОМ ЕВТИЧЕМ — ВЫПУСК 010: ЧТО НА САМОМ ДЕЛЕ ПРОИЗОШЛО В БАРИЧЕ?'
      : script === 'cyr'
        ? 'РАЗГОВОРИ У ИСТОКУ СА МИОДРАГОМ ЈЕВТИЋЕМ - ЕПИЗОДА 010: ШТА СЕ ЗАИСТА ДОГОДИЛО У БАРИЧУ?'
        : 'RAZGOVORI U ISTOKU SA MIODRAGOM JEVTIĆEM - EPIZODA 010: ŠTA SE ZAISTA DOGODILO U BARIČU?',

  excerpt:
    language === 'ru'
      ? 'Гость юбилейного, десятого выпуска передачи «Разговоры в Истоке» — Миодраг Евтич. В центре беседы — события в Бариче, открытые вопросы и стремление выяснить, что произошло на самом деле.'
      : script === 'cyr'
        ? 'Гост јубиларне, десете епизоде емисије „Разговори у Истоку“ је Миодраг Јевтић. У средишту разговора су догађаји у Баричу, отворена питања и настојање да се расветли шта се заиста догодило.'
        : 'Gost jubilarne, desete epizode emisije „Razgovori u Istoku“ je Miodrag Jevtić. U središtu razgovora su događaji u Bariču, otvorena pitanja i nastojanje da se rasvetli šta se zaista dogodilo.',

  image:
    '/static/images/miodrag-jevtic.jpg',

  date: '2026-12-30',
},
{
  href: '/vesti/dane-cankovic-ratni-veterani',
  slug: 'dane-cankovic-ratni-veterani',

  category:
    language === 'ru'
      ? 'Новости - 28.12.2026.'
      : script === 'cyr'
        ? 'Вести - 28.12.2026.'
        : 'Vesti - 28.12.2026.',

  title:
    language === 'ru'
      ? 'ДАНЕ ЧАНКОВИЧ: ОТВЕТСТВЕННОСТЬ ВЕТЕРАНОВ ВОЙНЫ СОХРАНЯЕТСЯ И В МИРНОЕ ВРЕМЯ'
      : script === 'cyr'
        ? 'ДАНЕ ЧАНКОВИЋ: ОДГОВОРНОСТ РАТНИХ ВЕТЕРАНА НЕ ПРЕСТАЈЕ У МИРУ'
        : 'DANE ČANKOVIĆ: ODGOVORNOST RATNIH VETERANA NE PRESTAJE U MIRU',

  excerpt:
    language === 'ru'
      ? 'На встрече «Сербский воин — вчера, сегодня, завтра», состоявшейся в Нови-Саде, Дане Чанкович рассказал о роли ветеранов войны в мирное время, сохранении нравственных ценностей, ответственности перед будущими поколениями и предотвращении новых конфликтов на Балканах.'
      : script === 'cyr'
        ? 'На скупу „Српски ратник – јуче, данас, сутра“, одржаном у Новом Саду, Дане Чанковић говорио је о улози ратних ветерана у миру, очувању моралних вредности, одговорности према будућим генерацијама и спречавању нових сукоба на Балкану.'
        : 'Na skupu „Srpski ratnik – juče, danas, sutra“, održanom u Novom Sadu, Dane Čanković govorio je o ulozi ratnih veterana u miru, očuvanju moralnih vrednosti, odgovornosti prema budućim generacijama i sprečavanju novih sukoba na Balkanu.',

  image:
    '/static/images/dane-cankovic-veterani.jpg',

  date: '2026-12-28',
},
{
  href: '/vesti/rusija-ocekuje-poziv-za-ucesce-u-istrazi-u-baricu',
  slug: 'rusija-ocekuje-poziv-za-ucesce-u-istrazi-u-baricu',

  category:
    language === 'ru'
      ? 'Новости - 21.12.2026.'
      : script === 'cyr'
        ? 'Вести - 21.12.2026.'
        : 'Vesti - 21.12.2026.',

  title:
    language === 'ru'
      ? 'РОССИЙСКАЯ КОМАНДА ВХОДИТ В ЭКСПЕРТНУЮ ГРУППУ ПО РАССЕЧЕНИЮ ТРАГЕДИИ В БАРИЧЕ'
      : script === 'cyr'
        ? 'РУСКИ ТИМ У ЕКСПЕРТСКОМ ТИМУ ЗА УТВРЂИВАЊЕ ТРАГЕДИЈЕ У БАРИЧУ'
        : 'RUSKI TIM U EKSPERTSKOM TIMU ZA UTVRĐIVANJE TRAGEDIJE U BARIČU',

  excerpt:
    language === 'ru'
      ? 'Министр экономического развития России Максим Решетников заявил, что Москва рассчитывает на объективное расследование трагедии в Бариче. В случае привлечения представителей третьих стран Россия ожидает приглашения к участию в расследовании и готова предложить меры помощи Сербии.'
      : script === 'cyr'
        ? 'Руски министар економског развоја Максим Решетњиков изјавио је да Москва очекује објективну истрагу трагедије у Баричу. Уколико у истрагу буду укључени представници трећих земаља, Русија очекује позив за учешће и спремна је да предложи мере помоћи Србији.'
        : 'Ruski ministar ekonomskog razvoja Maksim Rešetnjikov izjavio je da Moskva očekuje objektivnu istragu tragedije u Bariču. Ukoliko u istragu budu uključeni predstavnici trećih zemalja, Rusija očekuje poziv za učešće i spremna je da predloži mere pomoći Srbiji.',

  image:
    '/static/images/rusija-ocekuje-poziv-za-ucesce-u-istrazi-u-baricu.jpg',

  date: '2026-12-21',
},
{
  href: '/vesti/baric-izmedju-beograda-i-moskve',
  slug: 'baric-izmedju-beograda-i-moskve',

  category:
    language === 'ru'
      ? 'Новости - 21.12.2026.'
      : script === 'cyr'
        ? 'Вести - 21.12.2026.'
        : 'Vesti - 21.12.2026.',

  title:
    language === 'ru'
      ? 'КОМУ ВЫГОДНО, ЧТОБЫ БАРИЧ СТАЛ КАМНЕМ ПРЕТКНОВЕНИЯ МЕЖДУ БЕЛГРАДОМ И МОСКВОЙ?'
      : script === 'cyr'
        ? 'КОМЕ ОДГОВАРА ДА БАРИЧ ПОСТАНЕ КАМЕН СПОТИЦАЊА ИЗМЕЂУ БЕОГРАДА И МОСКВЕ?'
        : 'KOME ODGOVARA DA BARIČ POSTANE KAMEN SPOTICANJA IZMEĐU BEOGRADA I MOSKVE?',

  excerpt:
    language === 'ru'
      ? 'Пока Сербия скорбит по погибшим в Бариче, в СМИ уже появляются спекуляции о предполагаемой причастности России. На основе анализа Милана Петровича рассматривается политический контекст трагедии и вопрос о том, кому могло бы быть выгодно ухудшение отношений между Белградом и Москвой.'
      : script === 'cyr'
        ? 'Док Србија тугује за страдалима у Баричу, у медијима се већ појављују спекулације о наводној умешаности Русије. На основу анализе Милана Петровића разматрамо политички контекст трагедије и постављамо питање коме би одговарало нарушавање односа Београда и Москве.'
        : 'Dok Srbija tuguje za stradalima u Bariču, u medijima se već pojavljuju spekulacije o navodnoj umešanosti Rusije. Na osnovu analize Milana Petrovića razmatramo politički kontekst tragedije i postavljamo pitanje kome bi odgovaralo narušavanje odnosa Beograda i Moskve.',

  image:
    '/static/images/baric-beograd-moskva.jpg',

  date: '2026-12-21',
},
{
  href: '/vesti/da-li-monstruoznost-ima-granicu',
  slug: 'da-li-monstruoznost-ima-granicu',

  category:
    language === 'ru'
      ? 'Новости - 21.12.2026.'
      : script === 'cyr'
        ? 'Вести - 21.12.2026.'
        : 'Vesti - 21.12.2026.',

  title:
    language === 'ru'
      ? 'Есть ли предел чудовищной жестокости!?'
      : script === 'cyr'
        ? 'Да ли монструозност има границу!?'
        : 'Da li monstruoznost ima granicu!?',

  excerpt:
    language === 'ru'
      ? 'Авторский комментарий Милана Петровича: безумный план европейских лидеров искусственно продлить выдуманную войну, чтобы пострадало как можно больше народов и чтобы нанести новый удар по православию. Анализ предполагаемой стенограммы, подлинность которой не подтверждена независимыми источниками.'
      : script === 'cyr'
        ? 'Ауторски коментар Милана Петровића: болесни план европских лидера да вештачки продужи измишљени рат како би што више народа страдало, како би учинили нови напад на православље. Анализа наводног стенограма чија аутентичност није независно потврђена.'
        : 'Autorski komentar Milana Petrovića: bolesni plan evropskih lidera da veštački produži izmišljeni rat kako bi što više naroda stradalo, kako bi učinili novi napad na pravoslavlje. Analiza navodnog stenograma čija autentičnost nije nezavisno potvrđena.',

  image:
    '/static/images/da-li-monstruoznost-ima-granicu.jpg',

  date: '2026-12-21',
},
{
  href: '/vesti/razgovori-u-istoku-009-zeljko-curovic',
  slug: 'razgovori-u-istoku-009-zeljko-curovic',

  category:
    language === 'ru'
      ? 'Новости - 14.12.2026.'
      : script === 'cyr'
        ? 'Вести - 14.12.2026.'
        : 'Vesti - 14.12.2026.',

  title:
    language === 'ru'
      ? 'Разговоры в «Истоке» с Желько Чуровичем — выпуск 009: Правда о сербской идентичности в Черногории'
      : script === 'cyr'
        ? 'Разговори у Истоку са Жељком Чуровићем - епизода 009: Истина о српском идентитету у Црној Гори'
        : 'Razgovori u Istoku sa Željkom Čurovićem - epizoda 009: Istina o srpskom identitetu u Crnoj Gori',

  excerpt:
    language === 'ru'
      ? 'Гостем девятого выпуска передачи «Разговоры в Истоке» на канале «Исток Инфо Пулт» стал Желько Чурович — народный гусляр, писатель и председатель Союза сербов родом из Черногории в Белграде. В открытой и содержательной беседе Желько Чурович рассказывает о своём детстве в Черногории, первом знакомстве с гуслями и роли гуслей и Сербской православной церкви в сохранении сербского народа на протяжении веков. Он вспоминает возрождение публичного обряда сожжения бадняка в Биело-Поле в 1988 году, политическую борьбу в девяностые годы и давление, из-за которого в 2003 году он вместе с семьёй переехал в Белград. Особая часть передачи посвящена деятельности Союза сербов родом из Черногории, защите сербской национальной идентичности, языка, письменности и веры, документальным фильмам и 110-летию Мойковацкой битвы, а также историческим событиям 1918 и 1948 годов, наследию Негоша и судьбе его заветной часовни на горе Ловчен.'
      : script === 'cyr'
        ? 'У 9. епизоди емисије „Разговори у Истоку“ на каналу Исток Инфо Пулт, наш гост је Жељко Чуровић – народни гуслар, књижевник и председник Савеза Срба пореклом из Црне Горе у Београду. У отвореном и садржајном разговору, Жељко Чуровић говори о свом одрастању у Црној Гори, првом сусрету са гуслама и улози коју су гусле и Српска православна црква имале у очувању српског народа кроз векове. Присећа се обнове јавног налагања бадњака у Бијелом Пољу 1988. године, политичке борбе током деведесетих и притисака због којих је 2003. године са породицом дошао у Београд. Посебан део емисије посвећен је раду Савеза Срба пореклом из Црне Горе на заштити српског националног идентитета, језика, писма и вере, документарним филмовима и обележавању 110 година Мојковачке битке, као и историјским темама – догађајима из 1918. и 1948. године, Његошевом наслеђу и судбини Његошеве заветне капеле на Ловћену.'
        : 'U 9. epizodi emisije „Razgovori u Istoku“ na kanalu Istok Info Pult, naš gost je Željko Čurović – narodni guslar, književnik i predsednik Saveza Srba poreklom iz Crne Gore u Beogradu. U otvorenom i sadržajnom razgovoru, Željko Čurović govori o svom odrastanju u Crnoj Gori, prvom susretu sa guslama i ulozi koju su gusle i Srpska pravoslavna crkva imale u očuvanju srpskog naroda kroz vekove. Priseća se obnove javnog nalaganja badnjaka u Bijelom Polju 1988. godine, političke borbe tokom devedesetih i pritisaka zbog kojih je 2003. godine sa porodicom došao u Beograd. Poseban deo emisije posvećen je radu Saveza Srba poreklom iz Crne Gore na zaštiti srpskog nacionalnog identiteta, jezika, pisma i vere, dokumentarnim filmovima i obeležavanju 110 godina Mojkovačke bitke, kao i istorijskim temama – događajima iz 1918. i 1948. godine, Njegoševom nasleđu i sudbini Njegoševe zavetne kapele na Lovćenu.',

  image:
    '/static/images/zeljko-curovic.jpg',

  date: '2026-12-14',
},
{
  href: '/vesti/duhovni-razgovor-sa-ocem-simeonom-krsna-slava',
  slug: 'duhovni-razgovor-sa-ocem-simeonom-krsna-slava',

  category:
    language === 'ru'
      ? 'Новости - 11.12.2026.'
      : script === 'cyr'
        ? 'Вести - 11.12.2026.'
        : 'Vesti - 11.12.2026.',

  title:
    language === 'ru'
      ? 'ДУХОВНАЯ БЕСЕДА С ОТЦОМ СИМЕОНОМ РУКУМИЙСКИМ: ВСЁ О КРЕСТНОЙ СЛАВЕ И ПОДГОТОВКЕ К НЕЙ'
      : script === 'cyr'
        ? 'ДУХОВНИ РАЗГОВОР СА ОЦЕМ СИМЕОНОМ РУКУМИЈСКИМ: СВЕ О КРСНОЈ СЛАВИ И ПРИПРЕМИ'
        : 'DUHOVNI RAZGOVOR SA OCEM SIMEONOM RUKUMIJSKIM: SVE O KRSNOJ SLAVI I PRIPREMI',

  excerpt:
    language === 'ru'
      ? 'В новой духовной беседе на канале «Исток Инфо Пульт» отец Симеон Рукумийский рассказывает о происхождении крестной славы — сербской православной традиции почитания небесного покровителя семьи, её глубоком духовном значении и правильном праздновании. Отец Симеон подробно объясняет, как подготовить праздничную икону, лампаду, свечу из чистого пчелиного воска, славский хлеб, коливо и вино, а также раскрывает различия между постной и скоромной славой, особенно в период Рождественского поста. Особое внимание уделяется духовной подготовке на протяжении всего года, молитве, чтению канонов и акафистов, роли хозяина дома и сохранению мира и достоинства за праздничным столом. В беседе также представлена «Славарица» — народная традиция преломления славского хлеба и совершения славского обряда в отсутствие священника в отдалённых краях, а также рассказ о вере сербского хозяина дома, почитавшего святого Архангела Михаила.'
      : script === 'cyr'
        ? 'У новом духовном разговору на каналу Исток Инфо Пулт, отац Симеон Рукумијски говори о настанку крсне славе, њеном дубоком духовном значењу и правилном обележавању у православном дому. Отац Симеон детаљно објашњава припрему славске иконе, кандила, свеће од чистог пчелињег воска, освећење славске водице, мешење и украшавање славског колача, припрему жита и вина, као и разлику између посне и мрсне славе, посебно у периоду Божићног поста. Посебан акценат стављен је на духовну припрему током целе године, молитву, читање канона и акатиста, улогу домаћина и очување мира и достојанства за славском трпезом. У разговору је представљена и „Славарица“ – народни обичај ломљења славског колача и дизања славе без свештеника у удаљеним крајевима, уз причу о вери српског домаћина који је славио Светог архангела Михаила.'
        : 'U novom duhovnom razgovoru na kanalu Istok Info Pult, otac Simeon Rukumijski govori o nastanku krsne slave, njenom dubokom duhovnom značenju i pravilnom obeležavanju u pravoslavnom domu. Otac Simeon detaljno objašnjava pripremu slavske ikone, kandila, sveće od čistog pčelinjeg voska, osvećenje slavske vodice, mešenje i ukrašavanje slavskog kolača, pripremu žita i vina, kao i razliku između posne i mrsne slave, posebno u periodu Božićnog posta. Poseban akcenat stavljen je na duhovnu pripremu tokom cele godine, molitvu, čitanje kanona i akatista, ulogu domaćina i očuvanje mira i dostojanstva za slavskom trpezom. U razgovoru je predstavljena i „Slavarica“ – narodni običaj lomljenja slavskog kolača i dizanja slave bez sveštenika u udaljenim krajevima, uz priču o veri srpskog domaćina koji je slavio Svetog arhangela Mihaila.',

  image:
    '/static/images/krsna-slava.jpg',

  date: '2026-12-11',
},
{
  href: '/vesti/heroj-koji-je-dao-zivot-za-druge',
  slug: 'heroj-koji-je-dao-zivot-za-druge',

  category:
    language === 'ru'
      ? 'Новости - 12.12.2026.'
      : script === 'cyr'
        ? 'Вести - 12.12.2026.'
        : 'Vesti - 12.12.2026.',

  title:
    language === 'ru'
      ? 'ГЕРОЙ, ОТДАВШИЙ ЖИЗНЬ РАДИ ДРУГИХ, — В БАРИЧЕ ПОГИБ ПОЖАРНЫЙ ВЛАДИМИР ГАРИЧ'
      : script === 'cyr'
        ? 'ХЕРОЈ КОЈИ ЈЕ ДАО ЖИВОТ ЗА ДРУГЕ – ВАТРОГАСАЦ ВЛАДИМИР ГАРИЋ СТРАДАО У БАРИЧУ'
        : 'HEROJ KOJI JE DAO ŽIVOT ZA DRUGE – VATROGASAC VLADIMIR GARIĆ STRADAO U BARIČU',

  excerpt:
    language === 'ru'
      ? 'Трагедия в Бариче близ Обреноваца унесла жизнь пожарного-спасателя Владимира Гарича, 1985 года рождения, сотрудника Сектора по чрезвычайным ситуациям МВД Республики Сербия. Владимир погиб при исполнении служебного долга во время ликвидации пожара на предприятии оборонной промышленности «Прва искра». Его имя навсегда останется символом мужества, самоотверженности и преданности своему долгу. Сегодня Сербия потеряла одного из своих героев. Редакция «Исток Инфо Пульт» выражает глубочайшие соболезнования семье, друзьям и коллегам погибшего пожарного. Владимир, вечная тебе слава и благодарность!'
      : script === 'cyr'
        ? 'Трагедија у Баричу код Обреновца однела је живот ватрогасца-спасиоца Владимира Гарића, рођеног 1985. године, припадника Сектора за ванредне ситуације Министарства унутрашњих послова Републике Србије. Владимир је изгубио живот обављајући своју дужност током гашења пожара у фабрици наменске индустрије „Прва искра“. Његово име остаће симбол храбрости, несебичности, пожртвованости и преданости дужности. Србија је данас изгубила једног од својих хероја. Редакција Исток Инфо Пулта изражава најискреније саучешће породици, пријатељима и колегама страдалог ватрогасца. Владимире, нека ти је вечна слава и хвала!'
        : 'Tragedija u Bariču kod Obrenovca odnela je život vatrogasca-spasioca Vladimira Garića, rođenog 1985. godine, pripadnika Sektora za vanredne situacije Ministarstva unutrašnjih poslova Republike Srbije. Vladimir je izgubio život obavljajući svoju dužnost tokom gašenja požara u fabrici namenske industrije „Prva iskra“. Njegovo ime ostaće simbol hrabrosti, nesebičnosti, požrtvovanosti i predanosti dužnosti. Srbija je danas izgubila jednog od svojih heroja. Redakcija Istok Info Pulta izražava najiskrenije saučešće porodici, prijateljima i kolegama stradalog vatrogasca. Vladimire, neka ti je večna slava i hvala!',

  image:
    '/static/images/vladimir-garic.jpg',

  date: '2026-12-12',
},
{
  href: '/vesti/velika-tragedija-kod-obrenovca',
  slug: 'velika-tragedija-kod-obrenovca',

  category:
    language === 'ru'
      ? 'Новости - 12.12.2026.'
      : script === 'cyr'
        ? 'Вести - 12.12.2026.'
        : 'Vesti - 12.12.2026.',

  title:
    language === 'ru'
      ? 'ТРАГЕДИЯ ПОД ОБРЕНОВАЦЕМ — НЕ МЕНЕЕ 11 ЧЕЛОВЕК ПОГИБЛИ В РЕЗУЛЬТАТЕ МОЩНЫХ ВЗРЫВОВ В БАРИЧЕ'
      : script === 'cyr'
        ? 'ВЕЛИКА ТРАГЕДИЈА КОД ОБРЕНОВЦА – НАЈМАЊЕ 11 ПОГИНУЛИХ У РАЗОРНИМ ЕКСПЛОЗИЈАМА У БАРИЧУ'
        : 'VELIKA TRAGEDIJA KOD OBRENOVCA – NAJMANJE 11 POGINULIH U RAZORNIM EKSPLOZIJAMA U BARIČU',

  excerpt:
    language === 'ru'
      ? 'Сербию потрясла страшная трагедия после серии мощных взрывов на предприятии оборонной промышленности «Прва Искра — Наменска» в Бариче под Обреновацем. Согласно данным, приведённым в публикации, не менее 11 человек погибли, а 1 642 человека обратились за медицинской помощью. Среди погибших — пожарный-спасатель, отдавший жизнь при исполнении служебного долга. Взрывы привели к серьёзным повреждениям жилых домов и промышленных объектов. На территории Обреноваца объявлен режим чрезвычайной ситуации и принято решение об эвакуации жителей Барича. Спасательные подразделения продолжают обследование повреждённых зданий. Причины взрывов пока не установлены. Редакция «Исток Инфо Пульт» выражает глубочайшие соболезнования семьям погибших и желает скорейшего выздоровления всем пострадавшим.'
      : script === 'cyr'
        ? 'Србију је потресла велика трагедија након серије разорних експлозија у фабрици наменске индустрије „Прва искра – Наменска“ у Баричу код Обреновца. Према подацима наведеним у вести, најмање 11 особа изгубило је живот, док су 1.642 особе затражиле медицинску помоћ. Међу страдалима је и ватрогасац-спасилац који је изгубио живот обављајући своју дужност. Експлозије су изазвале велика оштећења стамбених и индустријских објеката. На територији Обреновца проглашена је ванредна ситуација и донета одлука о евакуацији становништва Барича. Спасилачке екипе настављају претрагу оштећених објеката, док узрок експлозија још није утврђен. Редакција Исток Инфо Пулта изражава најдубље саучешће породицама настрадалих и жели брз и успешан опоравак свим повређенима.'
        : 'Srbiju je potresla velika tragedija nakon serije razornih eksplozija u fabrici namenske industrije „Prva iskra – Namenska“ u Bariču kod Obrenovca. Prema podacima navedenim u vesti, najmanje 11 osoba izgubilo je život, dok su 1.642 osobe zatražile medicinsku pomoć. Među stradalima je i vatrogasac-spasilac koji je izgubio život obavljajući svoju dužnost. Eksplozije su izazvale velika oštećenja stambenih i industrijskih objekata. Na teritoriji Obrenovca proglašena je vanredna situacija i doneta odluka o evakuaciji stanovništva Bariča. Spasilačke ekipe nastavljaju pretragu oštećenih objekata, dok uzrok eksplozija još nije utvrđen. Redakcija Istok Info Pulta izražava najdublje saučešće porodicama nastradalih i želi brz i uspešan oporavak svim povređenima.',

  image:
    '/static/images/velika-tragedija-kod-obrenovca.jpg',

  date: '2026-12-12',
},
{
  href: '/vesti/35-godina-od-zlocina-u-paulin-dvoru',
  slug: '35-godina-od-zlocina-u-paulin-dvoru',

  category:
    language === 'ru'
      ? 'Новости - 11.12.2026.'
      : script === 'cyr'
        ? 'Вести - 11.12.2026.'
        : 'Vesti - 11.12.2026.',

  title:
    language === 'ru'
      ? '35 ЛЕТ СО ДНЯ ПРЕСТУПЛЕНИЯ В ПАУЛИН-ДВОРЕ — ПАМЯТЬ О 19 НЕВИННО ПОГИБШИХ МИРНЫХ ЖИТЕЛЯХ'
      : script === 'cyr'
        ? '35 ГОДИНА ОД ЗЛОЧИНА У ПАУЛИН ДВОРУ – СЕЋАЊЕ НА 19 НЕВИНО СТРАДАЛИХ ЦИВИЛА'
        : '35 GODINA OD ZLOČINA U PAULIN DVORU – SEĆANJE NA 19 NEVINO STRADALIH CIVILA',

  excerpt:
    language === 'ru'
      ? 'В этот день, 11 декабря 1991 года, в селе Паулин-Двор близ Осиека было совершено военное преступление против мирного населения, жертвами которого стали 19 невинных мирных жителей — 18 сербов и один венгр. Спустя 35 лет информационный портал «Исток Инфо Пульт» напоминает о трагической судьбе погибших, организованном сокрытии преступления, обнаружении останков жертв и судебных процессах над непосредственными исполнителями. Сохранение исторической памяти, установление всей правды и восстановление справедливости остаются нашим нравственным долгом перед жертвами, их семьями и будущими поколениями. Чтобы не забыть и никогда не допустить повторения подобного.'
      : script === 'cyr'
        ? 'На данашњи дан, 11. децембра 1991. године, у селу Паулин Двор код Осијека почињен је ратни злочин над цивилним становништвом, у којем је страдало 19 недужних цивила – 18 Срба и један Мађар. Поводом 35. годишњице злочина, Исток Инфо Пулт подсећа на трагичну судбину страдалих, организовано прикривање злочина, проналазак посмртних остатака жртава и судске процесе против непосредних извршилаца. Очување историјског памћења, утврђивање пуне истине и остваривање правде остају наша морална обавеза према жртвама, њиховим породицама и будућим генерацијама. Да се не заборави и никада не понови.'
        : 'Na današnji dan, 11. decembra 1991. godine, u selu Paulin Dvor kod Osijeka počinjen je ratni zločin nad civilnim stanovništvom, u kojem je stradalo 19 nedužnih civila – 18 Srba i jedan Mađar. Povodom 35. godišnjice zločina, Istok Info Pult podseća na tragičnu sudbinu stradalih, organizovano prikrivanje zločina, pronalazak posmrtnih ostataka žrtava i sudske procese protiv neposrednih izvršilaca. Očuvanje istorijskog pamćenja, utvrđivanje pune istine i ostvarivanje pravde ostaju naša moralna obaveza prema žrtvama, njihovim porodicama i budućim generacijama. Da se ne zaboravi i nikada ne ponovi.',

  image:
    '/static/images/paulin-dvor.jpg',

  date: '2026-12-11',
},
{
  href: '/vesti/podsetnik-za-ispovest',
  slug: 'podsetnik-za-ispovest',

  category:
    language === 'ru'
      ? 'Новости - 11.12.2026.'
      : script === 'cyr'
        ? 'Вести - 11.12.2026.'
        : 'Vesti - 11.12.2026.',

  title:
    language === 'ru'
      ? 'ПАМЯТКА К ИСПОВЕДИ — ПОКАЯНИЕ КАК ПУТЬ ДУХОВНОГО ОБНОВЛЕНИЯ'
      : script === 'cyr'
        ? 'ПОДСЕТНИК ЗА ИСПОВЕСТ – ПОКАЈАЊЕ КАО ПУТ ДУХОВНЕ ОБНОВЕ'
        : 'PODSETNIK ZA ISPOVEST – POKAJANJE KAO PUT DUHOVNE OBNOVE',

  excerpt:
    language === 'ru'
      ? 'В дни Рождественского поста — времени молитвы, воздержания, покаяния и духовной подготовки к празднику Рождества Христова — информационный портал «Исток Инфо Пульт» публикует «Памятку к исповеди» из духовных листков «Духовные соты». Памятка призвана помочь православным верующим в испытании собственной совести и подготовке к Святому Таинству Исповеди. Особое внимание уделяется значению искреннего покаяния, молитвы, прощения, смирения и духовного обновления. Представляем вашему вниманию все четыре страницы памятки, включая молитву ежедневного исповедания грехов.'
      : script === 'cyr'
        ? 'У данима Божићног поста, времену молитве, уздржања, покајања и духовне припреме за празник Рођења Христовог, Исток Инфо Пулт доноси „Подсетник за исповест“ из духовних листића „Духовно саће“. Подсетник је намењен православним верницима као помоћ у преиспитивању сопствене савести и припреми за Свету тајну исповести. Посебна пажња посвећена је значају искреног покајања, молитве, праштања, смирења и духовне обнове. Погледајте све четири странице подсетника, укључујући молитву свакодневног исповедања грехова.'
        : 'U danima Božićnog posta, vremenu molitve, uzdržanja, pokajanja i duhovne pripreme za praznik Rođenja Hristovog, Istok Info Pult donosi „Podsetnik za ispovest“ iz duhovnih listića „Duhovno saće“. Podsetnik je namenjen pravoslavnim vernicima kao pomoć u preispitivanju sopstvene savesti i pripremi za Svetu tajnu ispovesti. Posebna pažnja posvećena je značaju iskrenog pokajanja, molitve, praštanja, smirenja i duhovne obnove. Pogledajte sve četiri stranice podsetnika, uključujući molitvu svakodnevnog ispovedanja grehova.',

  image:
    '/static/images/podsetnik.jpg',

  date: '2026-12-11',
},
{
  href: '/vesti/100-godina-od-rodjenja-steve-zigona',
  slug: '100-godina-od-rodjenja-steve-zigona',

  category:
    language === 'ru'
      ? 'Новости - 11.12.2026.'
      : script === 'cyr'
        ? 'Вести - 11.12.2026.'
        : 'Vesti - 11.12.2026.',

  title:
    language === 'ru'
      ? 'ВЕК СО ДНЯ РОЖДЕНИЯ ВЕЛИКОГО АРТИСТА — В БЕЛГРАДЕ ОТМЕТИЛИ 100-ЛЕТИЕ СТЕВО ЖИГОНА'
      : script === 'cyr'
        ? 'ВЕК ОД РОЂЕЊА ВЕЛИКАНА – У БЕОГРАДУ ОБЕЛЕЖЕНО 100 ГОДИНА ОД РОЂЕЊА СТЕВЕ ЖИГОНА'
        : 'VEK OD ROĐENJA VELIKANA – U BEOGRADU OBELEŽENO 100 GODINA OD ROĐENJA STEVE ŽIGONA',

  excerpt:
    language === 'ru'
      ? 'Команда информационного портала «Исток Инфо Пульт» имела особую честь присутствовать на торжественных мероприятиях, посвящённых столетию со дня рождения Стево Жигона, состоявшихся 8 декабря 2026 года в Музее Национального театра и Югославской кинотеке в Белграде. Юбилей объединил деятелей искусства и почитателей творческого наследия великого артиста. Особое признание заслуживает Ивана Жигон, сохраняющая память об отце и его вклад в развитие сербско-русских культурных связей. Представляем вашему вниманию фотогалерею с мероприятий. Видеорепортаж скоро будет опубликован на нашем официальном YouTube-канале.'
      : script === 'cyr'
        ? 'Екипа Исток Инфо Пулта имала је посебну част да присуствује обележавању стогодишњице рођења Стеве Жигона, одржаном 8. децембра 2026. године у Музеју Народног позоришта и Југословенској кинотеци у Београду. Јубилеј је окупио бројне уметнике и поштоваоце стваралаштва великана српског и југословенског глумишта. Посебно признање заслужује Ивана Жигон, која чува успомену на свог оца и његов допринос српско-руским културним везама. Погледајте фото-галерију са догађаја, док ће видео-репортажа ускоро бити доступна на нашем званичном YouTube каналу.'
        : 'Ekipa Istok Info Pulta imala je posebnu čast da prisustvuje obeležavanju stogodišnjice rođenja Steve Žigona, održanom 8. decembra 2026. godine u Muzeju Narodnog pozorišta i Jugoslovenskoj kinoteci u Beogradu. Jubilej je okupio brojne umetnike i poštovaoce stvaralaštva velikana srpskog i jugoslovenskog glumišta. Posebno priznanje zaslužuje Ivana Žigon, koja čuva uspomenu na svog oca i njegov doprinos srpsko-ruskim kulturnim vezama. Pogledajte foto-galeriju sa događaja, dok će video-reportaža uskoro biti dostupna na našem zvaničnom YouTube kanalu.',

  image:
    '/static/images/stevo-zigon.jpg',

  date: '2026-12-11',
},
{
  href: '/vesti/fijasko-ekumenisticke-avanture-vartolomeja',
  slug: 'fijasko-ekumenisticke-avanture-vartolomeja',

  category:
    language === 'ru'
      ? 'Новости - 09.12.2026.'
      : script === 'cyr'
        ? 'Вести - 09.12.2026.'
        : 'Vesti - 09.12.2026.',

  title:
    language === 'ru'
      ? 'Фиаско экуменической авантюры Варфоломея'
      : script === 'cyr'
        ? 'Фијаско екуменистичке авантуре Вартоломеја'
        : 'Fijasko ekumenističke avanture Vartolomeja',

  excerpt:
    language === 'ru'
      ? 'Текст выступления Дане Чанковича на международной конференции «Каноническое единство и расколы в православном мире», состоявшейся 8 декабря 2026 года в Пресс-центре Союза журналистов Сербии в Белграде. Автор анализирует неудачу инициативы патриарха Варфоломея, украинский церковный раскол, отношения Константинопольского и Московского Патриархатов, вопросы автокефалии, экуменические амбиции Фанара и необходимость созыва Собора Поместных Православных Церквей. Материал опубликован по источнику «Седма сила».'
      : script === 'cyr'
        ? 'Текст говора Данета Чанковића на међународној конференцији „Канонско јединство и расколи у православном свету“, одржаној 8. децембра 2026. године у Прес центру Удружења новинара Србије у Београду. Аутор анализира неуспех иницијативе патријарха Вартоломеја, украјински црквени раскол, односе Цариградске и Московске патријаршије, питање аутокефалности, екуменистичке амбиције Фанара и потребу за сазивањем сабора помесних православних Цркава. Текст је пренет са портала Седма сила.'
        : 'Tekst govora Daneta Čankovića na međunarodnoj konferenciji „Kanonsko jedinstvo i raskoli u pravoslavnom svetu“, održanoj 8. decembra 2026. godine u Pres centru Udruženja novinara Srbije u Beogradu. Autor analizira neuspeh inicijative patrijarha Vartolomeja, ukrajinski crkveni raskol, odnose Carigradske i Moskovske patrijaršije, pitanje autokefalnosti, ekumenističke ambicije Fanara i potrebu za sazivanjem sabora pomesnih pravoslavnih Crkava. Tekst je prenet sa portala Sedma sila.',

  image:
    '/static/images/fijasko.jpg',

  date: '2026-12-09',
},
{
  href: '/vesti/razgovori-u-istoku-008-miladin-sevarlic',
  slug: 'razgovori-u-istoku-008-miladin-sevarlic',

  category:
    language === 'ru'
      ? 'Новости - 08.12.2026.'
      : script === 'cyr'
        ? 'Вести - 08.12.2026.'
        : 'Vesti - 08.12.2026.',

  title:
    language === 'ru'
      ? 'Разговоры в «Истоке» с Миладином Шеварличем — выпуск 008: Правда о пище, которую мы едим'
      : script === 'cyr'
        ? 'Разговори у Истоку са Миладином Шеварлићем - епизода 008: Истина о храни коју једемо'
        : 'Razgovori u Istoku sa Miladinom Ševarlićem - epizoda 008: Istina o hrani koju jedemo',

  excerpt:
    language === 'ru'
      ? 'Гостем восьмого выпуска передачи и подкаста «Разговоры в Истоке» стал профессор, доктор наук Миладин Шеварлич — агроэкономист, профессор университета на пенсии и бывший депутат Народной скупщины Республики Сербия. В открытой беседе обсуждаем состояние сербского сельского хозяйства, качество продуктов питания, продовольственный суверенитет, ГМО, импорт продовольствия, государственный долг Сербии, сокращение поголовья скота, будущее сербского села, аграрную политику и актуальные общественно-политические вопросы. Смотрите полный выпуск на сайте и официальном YouTube-канале Istok Info Pult.'
      : script === 'cyr'
        ? 'Гост осме епизоде емисије и подкаста „Разговори у Истоку“ је проф. др Миладин Шеварлић – агроекономиста, универзитетски професор у пензији и бивши народни посланик. У отвореном разговору анализирамо стање српске пољопривреде, квалитет хране коју свакодневно једемо, прехрамбени суверенитет, ГМО, увоз прехрамбених производа, јавни дуг Србије, уништавање сточног фонда и задругарства, будућност српског села, аграрну политику и актуелна друштвено-политичка питања. Погледајте комплетну епизоду на сајту и званичном YouTube каналу Исток Инфо Пулт.'
        : 'Gost osme epizode emisije i podkasta „Razgovori u Istoku“ je prof. dr Miladin Ševarlić – agroekonomista, univerzitetski profesor u penziji i bivši narodni poslanik. U otvorenom razgovoru analiziramo stanje srpske poljoprivrede, kvalitet hrane koju svakodnevno jedemo, prehrambeni suverenitet, GMO, uvoz prehrambenih proizvoda, javni dug Srbije, uništavanje stočnog fonda i zadrugarstva, budućnost srpskog sela, agrarnu politiku i aktuelna društveno-politička pitanja. Pogledajte kompletnu epizodu na sajtu i zvaničnom YouTube kanalu Istok Info Pult.',

  image:
    '/static/images/miladin-sevarlic.jpg',

  date: '2026-12-08',
},
{
  href: '/vesti/najava-emisije-sa-miladinom-sevarlicem',
  slug: 'najava-emisije-sa-miladinom-sevarlicem',

  category:
    language === 'ru'
      ? 'Новости - 07.12.2026.'
      : script === 'cyr'
        ? 'Вести - 07.12.2026.'
        : 'Vesti - 07.12.2026.',

  title:
    language === 'ru'
      ? 'АНОНС — БЕСЕДЫ В «ИСТОКЕ» С ПРОФЕССОРОМ, ДОКТОРОМ НАУК МИЛАДИНОМ ШЕВАРЛИЧЕМ'
      : script === 'cyr'
        ? 'НАЈАВА – РАЗГОВОРИ У ИСТОКУ СА ПРОФ. ДР МИЛАДИНОМ ШЕВАРЛИЋЕМ'
        : 'NAJAVA – RAZGOVORI U ISTOKU SA PROF. DR MILADINOM ŠEVARLIĆEM',

  excerpt:
    language === 'ru'
      ? 'Гостем нового выпуска передачи и подкаста «Разговоры в Истоке» стал профессор, доктор наук Миладин Шеварлич. В беседе мы обсуждаем будущее сербского сельского хозяйства, сохранение сербского села, генетически модифицированные продукты (ГМО), производство продуктов питания, экономику и влияние политических решений на развитие сельского хозяйства в Сербии. Премьера состоится во вторник, 8 декабря 2026 года, в 18:00 по сербскому времени (20:00 по московскому времени) на официальном YouTube-канале Istok Info Pult.'
      : script === 'cyr'
        ? 'Гост нове епизоде емисије и подкаста „Разговори у Истоку“ је проф. др Миладин Шеварлић. У разговору отварамо питања будућности српске пољопривреде, опстанка српског села, ГМО хране, производње хране, економије и утицаја политичких одлука на развој пољопривреде у Србији. Премијера емисије заказана је за уторак, 8. децембар 2026. године, у 18.00 часова, на званичном YouTube каналу Исток Инфо Пулт.'
        : 'Gost nove epizode emisije i podkasta „Razgovori u Istoku“ je prof. dr Miladin Ševarlić. U razgovoru otvaramo pitanja budućnosti srpske poljoprivrede, opstanka srpskog sela, GMO hrane, proizvodnje hrane, ekonomije i uticaja političkih odluka na razvoj poljoprivrede u Srbiji. Premijera emisije zakazana je za utorak, 8. decembar 2026. godine, u 18.00 časova, na zvaničnom YouTube kanalu Istok Info Pult.',

  image:
    '/static/images/najava.jpg',

  date: '2026-12-07',
},
{
  href: '/vesti/balkanski-diplomata-most-izmedju-rusije-i-balkana',
  slug: 'balkanski-diplomata-most-izmedju-rusije-i-balkana',

  category:
    language === 'ru'
      ? 'Новости - 07.12.2026.'
      : script === 'cyr'
        ? 'Вести - 07.12.2026.'
        : 'Vesti - 07.12.2026.',

  title:
    language === 'ru'
      ? '«БАЛКАНСКИЙ ДИПЛОМАТ» — МОСТ МЕЖДУ РОССИЕЙ И БАЛКАНАМИ'
      : script === 'cyr'
        ? 'БАЛКАНСКИ ДИПЛОМАТА – МОСТ ИЗМЕЂУ РУСИЈЕ И БАЛКАНА'
        : 'BALKANSKI DIPLOMATA – MOST IZMEĐU RUSIJE I BALKANA',

  excerpt:
    language === 'ru'
      ? 'Международный журнал «Балканский дипломат», основанный в 2023 году, посвящён развитию дипломатических, деловых, научных и культурных связей между Россией и Балканами. Журнал издаётся на русском, сербском и английском языках. Теперь все желающие смогут ознакомиться с его содержанием в клубе «Исток» по адресу: улица Максима Горького, 2а, Нови-Сад.'
      : script === 'cyr'
        ? 'Међународни часопис „Балкански дипломата“, основан 2023. године, посвећен је развоју дипломатских, пословних, научних и културних веза између Русије и Балкана. Часопис се објављује на руском, српском и енглеском језику, а сви заинтересовани имаће прилику да га прочитају у просторијама Исток клуба, на адреси Максима Горког 2а у Новом Саду.'
        : 'Međunarodni časopis „Balkanski diplomata“, osnovan 2023. godine, posvećen je razvoju diplomatskih, poslovnih, naučnih i kulturnih veza između Rusije i Balkana. Časopis se objavljuje na ruskom, srpskom i engleskom jeziku, a svi zainteresovani imaće priliku da ga pročitaju u prostorijama Istok kluba, na adresi Maksima Gorkog 2a u Novom Sadu.',

  image:
    '/static/images/balkanski-diplomata.jpg',

  date: '2026-12-07',
},
{
  href: '/vesti/sahrana-blagoja-jovovica',
  slug: 'sahrana-blagoja-jovovica',

  category:
    language === 'ru'
      ? 'Новости - 07.12.2026.'
      : script === 'cyr'
        ? 'Вести - 07.12.2026.'
        : 'Vesti - 07.12.2026.',

  title:
    language === 'ru'
      ? 'ПОХОРОНЫ БЛАГОЯ ЙОВОВИЧА — ПРИЗЫВ ПОЧТИТЬ ЕГО ПАМЯТЬ'
      : script === 'cyr'
        ? 'САХРАНА БЛАГОЈА ЈОВОВИЋА – ПОЗИВ НА ОДАВАЊЕ ПОСЛЕДЊЕ ПОЧАСТИ'
        : 'SAHRANA BLAGOJA JOVOVIĆA – POZIV NA ODAVANJE POSLEDNJE POČASTI',

  excerpt:
    language === 'ru'
      ? 'Останки Благоя Йововича, которого многие помнят как сербского героя и человека, чьё имя связано с покушением на главу усташского режима Анте Павелича в 1957 году, возвращены на родину. Похороны состоятся в субботу, 12 декабря, в 12:00 на Новом кладбище в Белграде, у храма Святителя Николая. Приглашаем всех желающих отдать ему последние почести.'
      : script === 'cyr'
        ? 'Посмртни остаци Благоја Јововића, кога многи памте као српског јунака и човека чије се име везује за атентат на усташког поглавника Анту Павелића 1957. године, враћени су у отаџбину. Сахрана ће бити одржана у суботу, 12. децембра, у 12 часова на Новом гробљу у Београду, код Цркве Светог Николе. Позивамо све грађане да му одају последњу почаст.'
        : 'Posmrtni ostaci Blagoja Jovovića, koga mnogi pamte kao srpskog junaka i čoveka čije se ime vezuje za atentat na ustaškog poglavnika Antu Pavelića 1957. godine, vraćeni su u otadžbinu. Sahrana će biti održana u subotu, 12. decembra, u 12 časova na Novom groblju u Beogradu, kod Crkve Svetog Nikole. Pozivamo sve građane da mu odaju poslednju počast.',

  image:
    '/static/images/sahrana-blagoja-jovovica.jpg',

  date: '2026-12-07',
},
{
  href: '/vesti/razgovori-u-istoku-007-nenad-lalatovic',
  slug: 'razgovori-u-istoku-007-nenad-lalatovic',

  category:
    language === 'ru'
      ? 'Новости - 06.12.2026.'
      : script === 'cyr'
        ? 'Вести - 06.12.2026.'
        : 'Vesti - 06.12.2026.',

  title:
    language === 'ru'
      ? 'Разговоры в «Истоке» с Ненадом Лалатовичем — выпуск 007: Без обиняков'
      : script === 'cyr'
        ? 'Разговори у Истоку са Ненадом Лалатовићем - епизода 007: Без длаке на језику'
        : 'Razgovori u Istoku sa Nenadom Lalatovićem - epizoda 007: Bez dlake na jeziku',

  excerpt:
    language === 'ru'
      ? 'Гость седьмого выпуска передачи и подкаста «Разговоры в Истоке» — известный сербский футбольный тренер Ненад Лалатович. В эксклюзивном интервью для «Исток Инфо Пулт» он без обиняков говорит об актуальных темах сербского и регионального футбола, своей игровой и тренерской карьере, работе в отечественных и зарубежных клубах, отношениях в спорте и давлении, связанном с профессией тренера, а также о семье, жизненных уроках и ценностях за пределами футбольного поля.'
      : script === 'cyr'
        ? 'Гост седме епизоде емисије и подкаста „Разговори у Истоку“ је познати српски фудбалски тренер Ненад Лалатовић. У ексклузивном интервјуу за Исток Инфо Пулт, Лалатовић без длаке на језику говори о актуелним темама у српском и регионалном фудбалу, својој играчкој и тренерској каријери, раду у домаћим и страним клубовима, односима у спорту и притисцима које носи тренерски посао, али и о породици, животним лекцијама и вредностима ван фудбалског терена.'
        : 'Gost sedme epizode emisije i podkasta „Razgovori u Istoku“ je poznati srpski fudbalski trener Nenad Lalatović. U ekskluzivnom intervjuu za Istok Info Pult, Lalatović bez dlake na jeziku govori o aktuelnim temama u srpskom i regionalnom fudbalu, svojoj igračkoj i trenerskoj karijeri, radu u domaćim i stranim klubovima, odnosima u sportu i pritiscima koje nosi trenerski posao, ali i o porodici, životnim lekcijama i vrednostima van fudbalskog terena.',

  image:
    '/static/images/nenad-lalatovic.jpg',

  date: '2026-12-06',
},
{
  href: '/vesti/ekskluzivni-intervju-marija-jovovic',
  slug: 'ekskluzivni-intervju-marija-jovovic',

  category:
    language === 'ru'
      ? 'Новости - 06.12.2026.'
      : script === 'cyr'
        ? 'Вести - 06.12.2026.'
        : 'Vesti - 06.12.2026.',

  title:
    language === 'ru'
      ? 'ЭКСКЛЮЗИВНОЕ интервью с Марией Йовович: Возвращение сербского героя на Родину'
      : script === 'cyr'
        ? 'ЕКСКЛУЗИВНИ интервју са Маријом Јововић: Повратак српског јунака у отаџбину'
        : 'EKSKLUZIVNI intervju sa Marijom Jovović: Povratak srpskog junaka u otadžbinu',

  excerpt:
    language === 'ru'
      ? 'Эксклюзивная беседа из Белграда с Марией Йовович, дочерью Благоя Йововича, по случаю возвращения его останков в Сербию спустя 27 лет. В эмоциональном интервью для «Исток Инфо Пулт» Мария рассказывает о многолетней борьбе за исполнение последней воли её отца — покоиться на Родине, о значении его деяния для сербского народа и сохранения памяти о жертвах НГХ, а также о предстоящих похоронах и призыве к гражданам отдать дань уважения сербскому герою.'
      : script === 'cyr'
        ? 'Ексклузиван разговор из Београда са Маријом Јововић, ћерком Благоја Јововића, поводом повратка његових посмртних остатака у Србију након 27 година. У емотивном интервјуу за Исток Инфо Пулт, Марија говори о дугогодишњој борби да се испуни последња жеља њеног оца да почива у отаџбини, значају његовог дела за српски народ и сећање на жртве НДХ, као и о предстојећој сахрани и позиву грађанима да одају почаст српском јунаку.'
        : 'Ekskluzivan razgovor iz Beograda sa Marijom Jovović, ćerkom Blagoja Jovovića, povodom povratka njegovih posmrtnih ostataka u Srbiju nakon 27 godina. U emotivnom intervjuu za Istok Info Pult, Marija govori o dugogodišnjoj borbi da se ispuni poslednja želja njenog oca da počiva u otadžbini, značaju njegovog dela za srpski narod i sećanje na žrtve NDH, kao i o predstojećoj sahrani i pozivu građanima da odaju počast srpskom junaku.',

  image:
    '/static/images/ekskluzivni-intervju-marija-jovovic.jpg',

  date: '2026-12-06',
},
{
  href: '/vesti/helena-miljkovic-nagrada-za-najbolju-doktorsku-disertaciju',
  slug: 'helena-miljkovic-nagrada-za-najbolju-doktorsku-disertaciju',

  category:
    language === 'ru'
      ? 'Новости - 05.12.2026.'
      : script === 'cyr'
        ? 'Вести - 05.12.2026.'
        : 'Vesti - 05.12.2026.',

  title:
    language === 'ru'
      ? 'ВЫСОКОЕ НАУЧНОЕ ПРИЗНАНИЕ — ХЕЛЕНА МИЛЬКОВИЧ УДОСТОЕНА ПРЕМИИ ЗА ЛУЧШУЮ ДОКТОРСКУЮ ДИССЕРТАЦИЮ В ЛОЗАННЕ'
      : script === 'cyr'
        ? 'ВЕЛИКО НАУЧНО ПРИЗНАЊЕ – ХЕЛЕНА МИЉКОВИЋ ДОБИТНИЦА НАГРАДЕ ЗА НАЈБОЉУ ДОКТОРСКУ ДИСЕРТАЦИЈУ У ЛОЗАНИ'
        : 'VELIKO NAUČNO PRIZNANJE – HELENA MILJKOVIĆ DOBITNICA NAGRADE ZA NAJBOLJU DOKTORSKU DISERTACIJU U LOZANI',

  excerpt:
    language === 'ru'
      ? 'Хелена Милькович удостоена премии за лучшую докторскую диссертацию в области микросистем и микроэлектроники за 2026 год в Федеральной политехнической школе Лозанны (EPFL). Её исследование, проведённое под научным руководством профессора Александры Раденович, посвящено разработке передовых методов изучения биомолекул и способствует развитию нанотехнологий, молекулярной биологии и биомедицинской диагностики.'
      : script === 'cyr'
        ? 'Хелена Миљковић добитница је награде за најбољу докторску дисертацију у области микросистема и микроелектронике за 2026. годину на Швајцарском федералном институту за технологију у Лозани (EPFL). Њено истраживање, спроведено под менторством професорке Александре Раденовић, посвећено је развоју напредних метода за проучавање биомолекула и доприноси развоју нанотехнологије, молекуларне биологије и биомедицинске дијагностике.'
        : 'Helena Miljković dobitnica je nagrade za najbolju doktorsku disertaciju u oblasti mikrosistema i mikroelektronike za 2026. godinu na Švajcarskom federalnom institutu za tehnologiju u Lozani (EPFL). Njeno istraživanje, sprovedeno pod mentorstvom profesorke Aleksandre Radenović, posvećeno je razvoju naprednih metoda za proučavanje biomolekula i doprinosi razvoju nanotehnologije, molekularne biologije i biomedicinske dijagnostike.',

  image:
    '/static/images/helena-miljkovic.jpg',

  date: '2026-12-05',
},
{
  href: '/vesti/os-pale-za-vrsnjake-na-kosovu-i-metohiji',
  slug: 'os-pale-za-vrsnjake-na-kosovu-i-metohiji',

  category:
    language === 'ru'
      ? 'Новости - 03.12.2026.'
      : script === 'cyr'
        ? 'Вести - 03.12.2026.'
        : 'Vesti - 03.12.2026.',

  title:
    language === 'ru'
      ? 'ШКОЛЬНИКИ ИЗ ПАЛЕ — СВОИМ СВЕРСТНИКАМ В КОСОВО И МЕТОХИИ: СОБРАНО ОКОЛО 11 500 МАРОК'
      : script === 'cyr'
        ? 'ЂАЦИ СА ПАЛА ЗА ВРШЊАКЕ НА КОСОВУ И МЕТОХИЈИ: ПРИКУПЉЕНО ОКО 11.500 МАРАКА'
        : 'ĐACI SA PALA ZA VRŠNJAKE NA KOSOVU I METOHIJI: PRIKUPLJENO OKO 11.500 MARAKA',

  excerpt:
    language === 'ru'
      ? 'Около 950 учащихся основной школы «Пале» и их учителя собрали около 11 500 конвертируемых марок для сербских детей в Косово и Метохии. По данным РТРС и агентства «Срна», это крупнейшее пожертвование от одной школы в рамках нынешней благотворительной акции «Порадуем сверстников в Косово и Метохии», которую поддержали 70 школ Республики Сербской.'
      : script === 'cyr'
        ? 'Око 950 ученика Основне школе „Пале“ и њихови наставници прикупили су око 11.500 конвертибилних марака за српску децу на Косову и Метохији. Према наводима РТРС-а и Срне, реч је о највећој појединачној донацији једне школе у досадашњем току хуманитарне акције „Обрадујмо вршњаке на Косову и Метохији“, коју је подржало 70 школа из Републике Српске.'
        : 'Oko 950 učenika Osnovne škole „Pale“ i njihovi nastavnici prikupili su oko 11.500 konvertibilnih maraka za srpsku decu na Kosovu i Metohiji. Prema navodima RTRS-a i Srne, reč je o najvećoj pojedinačnoj donaciji jedne škole u dosadašnjem toku humanitarne akcije „Obradujmo vršnjake na Kosovu i Metohiji“, koju je podržalo 70 škola iz Republike Srpske.',

  image:
    '/static/images/os-pale-za-vrsnjake-na-kosovu-i-metohiji.jpg',

  date: '2026-12-03',
},
{
  href: '/vesti/jedan-pogled-iz-srpske-na-predsednicke-izbore-u-srbiji',
  slug: 'jedan-pogled-iz-srpske-na-predsednicke-izbore-u-srbiji',

  category:
    language === 'ru'
      ? 'Новости - 03.12.2026.'
      : script === 'cyr'
        ? 'Вести - 03.12.2026.'
        : 'Vesti - 03.12.2026.',

  title:
    language === 'ru'
      ? 'ВЗГЛЯД ИЗ РЕСПУБЛИКИ СЕРБСКОЙ НА ПРЕЗИДЕНТСКИЕ ВЫБОРЫ В СЕРБИИ'
      : script === 'cyr'
        ? 'ЈЕДАН ПОГЛЕД ИЗ СРПСКЕ НА ПРЕДСЕДНИЧКЕ ИЗБОРЕ У СРБИЈИ'
        : 'JEDAN POGLED IZ SRPSKE NA PREDSEDNIČKE IZBORE U SRBIJI',

  excerpt:
    language === 'ru'
      ? 'Предстоящие президентские выборы в Сербии вновь могут пройти в атмосфере референдума. В авторском аналитическом материале рассматриваются возможная предвыборная стратегия Сербской прогрессивной партии и Александра Вучича, перспективы Радомира Саичича, отношения Сербской православной церкви с будущей властью, а также значение государственной стабильности и национального единства.'
      : script === 'cyr'
        ? 'Предстојећи председнички избори у Србији поново би могли протећи у референдумској атмосфери. У ауторској политичкој анализи разматрају се могућа изборна стратегија СНС-а и Александра Вучића, изгледи Радомира Саичића, однос Српске православне цркве и будуће власти, као и значај очувања државне стабилности и националног јединства.'
        : 'Predstojeći predsednički izbori u Srbiji ponovo bi mogli proteći u referendumskoj atmosferi. U autorskoj političkoj analizi razmatraju se moguća izborna strategija SNS-a i Aleksandra Vučića, izgledi Radomira Saičića, odnos Srpske pravoslavne crkve i buduće vlasti, kao i značaj očuvanja državne stabilnosti i nacionalnog jedinstva.',

  image:
    '/static/images/jedan-pogled-iz-srpske-na-predsednicke-izbore-u-srbiji.jpg',

  date: '2026-12-03',
},
{
  href: '/vesti/istok-info-pult-pokrenuo-muzej-genocida',
  slug: 'istok-info-pult-pokrenuo-muzej-genocida',

  category:
    language === 'ru'
      ? 'Новости - 01.12.2026.'
      : script === 'cyr'
        ? 'Вести - 01.12.2026.'
        : 'Vesti - 01.12.2026.',

  title:
    language === 'ru'
      ? 'ЧТОБЫ ПРАВДА НЕ БЫЛА ЗАБЫТА — ISTOK INFO PULT ЗАПУСТИЛ ЦИФРОВОЙ МУЗЕЙ ГЕНОЦИДА'
      : script === 'cyr'
        ? 'ДА ИСТИНА НЕ БУДЕ ЗАБОРАВЉЕНА – ИСТОК ИНФО ПУЛТ ПОКРЕНУО ДИГИТАЛНИ МУЗЕЈ ГЕНОЦИДА'
        : 'DA ISTINA NE BUDE ZABORAVLJENA – ISTOK INFO PULT POKRENUO DIGITALNI MUZEJ GENOCIDA',

  excerpt:
    language === 'ru'
      ? 'Команда Istok Info Pult запустила новый интернет-сайт genocidmuzej.com, посвящённый сохранению исторической правды, документированию геноцида сербского народа в Независимом государстве Хорватия (НГХ) и сохранению памяти о невинных жертвах. Мы призываем всех, кто располагает историческими фотографиями, документами, письмами и семейными свидетельствами, внести свой вклад в сохранение исторической памяти для будущих поколений.'
      : script === 'cyr'
        ? 'Тим Исток Инфо Пулта покренуо је нови интернет сајт genocidmuzej.com, посвећен очувању историјске истине, документовању геноцида над српским народом у Независној Држави Хрватској (НДХ) и чувању сећања на невине жртве. Позивамо све који поседују историјске фотографије, документе, писма и породична сведочења да допринесу очувању историјског памћења за будуће генерације.'
        : 'Tim Istok Info Pulta pokrenuo je novi internet sajt genocidmuzej.com, posvećen očuvanju istorijske istine, dokumentovanju genocida nad srpskim narodom u Nezavisnoj Državi Hrvatskoj (NDH) i čuvanju sećanja na nevine žrtve. Pozivamo sve koji poseduju istorijske fotografije, dokumente, pisma i porodična svedočenja da doprinesu očuvanju istorijskog pamćenja za buduće generacije.',

  image:
    '/static/images/istok-info-pult-muzej-genocida.jpg',

  date: '2026-12-01',
},
{
  href: '/vesti/razgovori-u-istoku-006-mile-bosnic-treci-deo',
  slug: 'razgovori-u-istoku-006-mile-bosnic-treci-deo',

  category:
    language === 'ru'
      ? 'Новости - 30.11.2026.'
      : script === 'cyr'
        ? 'Вести - 30.11.2026.'
        : 'Vesti - 30.11.2026.',

  title:
    language === 'ru'
      ? 'РАЗГОВОРЫ В «ИСТОКЕ» 006 — МИЛЕ БОСНИЧ: ЛАГЕРЯ, МЕСТА МАССОВЫХ КАЗНЕЙ И ГЕНОЦИД СЕРБОВ В НГХ (ТРЕТЬЯ ЧАСТЬ)'
      : script === 'cyr'
        ? 'РАЗГОВОРИ У ИСТОКУ 006 — МИЛЕ БОСНИЋ: ЛОГОРИ, СТРАТИШТА И ГЕНОЦИД НАД СРБИМА У НДХ (ТРЕЋИ ДЕО)'
        : 'RAZGOVORI U ISTOKU 006 — MILE BOSNIĆ: LOGORI, STRATIŠTA I GENOCID NAD SRBIMA U NDH (TREĆI DEO)',

  excerpt:
    language === 'ru'
      ? 'В третьей и заключительной части беседы в «Истоке» Миле Боснич подробно рассказывает о системе лагерей, местах массовых казней и геноциде сербского народа в Независимом государстве Хорватия (НГХ). Особое внимание уделяется лагерям Ядовно и Ясеновац, детским лагерям в Сисаке, Ястребарско и Горня-Риеке, насильственному обращению в католицизм, а также необходимости принятия резолюции о геноциде и создания мемориального центра.'
      : script === 'cyr'
        ? 'У трећем и завршном делу разговора у Истоку, Миле Боснић детаљно говори о системима логора, стратиштима и геноциду над српским народом у Независној Држави Хрватској (НДХ). Посебна пажња посвећена је логорима Јадовно и Јасеновац, логорима за децу у Сиску, Јастребарском и Горњој Ријеци, насилном покатоличавању, као и неопходности доношења Резолуције о геноциду и изградње меморијалног центра.'
        : 'U trećem i završnom delu razgovora u Istoku, Mile Bosnić detaljno govori o sistemima logora, stratištima i genocidu nad srpskim narodom u Nezavisnoj Državi Hrvatskoj (NDH). Posebna pažnja posvećena je logorima Jadovno i Jasenovac, logorima za decu u Sisku, Jastrebarskom i Gornjoj Rijeci, nasilnom pokatoličavanju, kao i neophodnosti donošenja Rezolucije o genocidu i izgradnje memorijalnog centra.',

  image:
    '/static/images/mile-bosnic-treci-deo.jpg',

  date: '2026-11-30',
},

{
  href: '/vesti/julija-savcenko-mvp-finala-kupa-srbije',
  slug: 'julija-savcenko-mvp-finala-kupa-srbije',

  category:
    language === 'ru'
      ? 'Новости - 30.11.2026.'
      : script === 'cyr'
        ? 'Вести - 30.11.2026.'
        : 'Vesti - 30.11.2026.',

  title:
    language === 'ru'
      ? 'Юлия Савченко — самый ценный игрок финала Кубка Сербии: «Я благодарна и горжусь»'
      : script === 'cyr'
        ? 'Јулија Савченко најкориснија играчица финала Купа Србије: „Захвална сам и поносна“'
        : 'Julija Savčenko najkorisnija igračica finala Kupa Srbije: „Zahvalna sam i ponosna“',

  excerpt:
    language === 'ru'
      ? '«Войводина» обыграла «Партизан» в Футоге со счётом 24:6, а самым ценным игроком финала признана Юлия Савченко.'
      : script === 'cyr'
        ? 'Војводина је у Футогу победила Партизан 24:6, а за најкориснију играчицу финала изабрана је Јулија Савченко.'
        : 'Vojvodina je u Futogu pobedila Partizan 24:6, a za najkorisniju igračicu finala izabrana je Julija Savčenko.',

  image:
    '/static/images/julija-savcenko-mvp-finala-kupa-srbije.jpg',

  date: '2026-11-30',
},
{
  href: '/vesti/patrijarh-porfirije-administrator-eparhije-backe',
  slug: 'patrijarh-porfirije-administrator-eparhije-backe',

  category:
    language === 'ru'
      ? 'Новости - 30.11.2026.'
      : script === 'cyr'
        ? 'Вести - 30.11.2026.'
        : 'Vesti - 30.11.2026.',

  title:
    language === 'ru'
      ? 'ПАТРИАРХ ПОРФИРИЙ — АДМИНИСТРАТОР БАЧСКОЙ ЕПАРХИИ: В НОВИ-САДЕ ЕЖЕДНЕВНО СЛУЖАТ ЛИТУРГИЮ ПО МИТРОПОЛИТУ ИРИНЕЮ'
      : script === 'cyr'
        ? 'ПАТРИЈАРХ ПОРФИРИЈЕ АДМИНИСТРАТОР ЕПАРХИЈЕ БАЧКЕ — У НОВОМ САДУ СВАКОДНЕВНЕ ЛИТУРГИЈЕ ЗА МИТРОПОЛИТА ИРИНЕЈА'
        : 'PATRIJARH PORFIRIJE ADMINISTRATOR EPARHIJE BAČKE — U NOVOM SADU SVAKODNEVNE LITURGIJE ZA MITROPOLITA IRINEJA',

  excerpt:
    language === 'ru'
      ? 'Бачская епархия сообщила, что по благословению Патриарха Сербского Порфирия, администратора Бачской епархии, в кафедральном соборе Нови-Сада до сорокового дня будет ежедневно совершаться Божественная литургия по митрополиту Иринею.'
      : script === 'cyr'
        ? 'Епархија бачка објавила је да ће се, са благословом патријарха српског Порфирија, администратора Епархије бачке, у Саборном храму у Новом Саду свакодневно служити света Литургија до четрдесетодневног помена митрополиту Иринеју.'
        : 'Eparhija bačka objavila je da će se, sa blagoslovom patrijarha srpskog Porfirija, administratora Eparhije bačke, u Sabornom hramu u Novom Sadu svakodnevno služiti sveta Liturgija do četrdesetodnevnog pomena mitropolitu Irineju.',

  image:
    '/static/images/patrijarh-porfirije-administrator-eparhije-backe.jpg',

  date: '2026-11-30',
},
{
  href: '/vesti/rusi-zrtve-ustaskih-zlocina',
  slug: 'rusi-zrtve-ustaskih-zlocina',

  category:
    language === 'ru'
      ? 'Новости - 28.11.2026.'
      : script === 'cyr'
        ? 'Вести - 28.11.2026.'
        : 'Vesti - 28.11.2026.',

  title:
    language === 'ru'
      ? 'РУССКИЕ — ЖЕРТВЫ ПРЕСТУПЛЕНИЙ УСТАШЕЙ'
      : script === 'cyr'
        ? 'РУСИ – ЖРТВЕ УСТАШКИХ ЗЛОЧИНА'
        : 'RUSI – ŽRTVE USTAŠKIH ZLOČINA',

  excerpt:
    language === 'ru'
      ? 'Исторические свидетельства о страданиях русских в годы Второй мировой войны при режиме усташей Независимого государства Хорватия. В статье рассматриваются преследования русского населения, судьбы узников лагерей Ясеновац и Стара-Градишка, события на Восточном фронте, а также свидетельства о трагической судьбе русских монахинь в монастырях Фрушка-Горы.'
      : script === 'cyr'
        ? 'Историјска сведочења о страдању Руса током Другог светског рата под усташким режимом Независне Државе Хрватске. Текст говори о прогону руског становништва, судбинама заточеника логора Јасеновац и Стара Градишка, догађајима на Источном фронту, као и сведочењима о трагичној судбини руских монахиња у манастирима Фрушке горе.'
        : 'Istorijska svedočenja o stradanju Rusa tokom Drugog svetskog rata pod ustaškim režimom Nezavisne Države Hrvatske. Tekst govori o progonu ruskog stanovništva, sudbinama zatočenika logora Jasenovac i Stara Gradiška, događajima na Istočnom frontu, kao i svedočenjima o tragičnoj sudbini ruskih monahinja u manastirima Fruške gore.',

  image:
    '/static/images/rusi-zrtve-ustaskih-zlocina.jpg',

  date: '2026-11-28',
},
{
  href: '/vesti/radnik-vojvodina-najava-surdulica',
  slug: 'radnik-vojvodina-najava-surdulica',

  category:
    language === 'ru'
      ? 'Новости - 27.11.2026.'
      : script === 'cyr'
        ? 'Вести - 27.11.2026.'
        : 'Vesti - 27.11.2026.',

  title:
    language === 'ru'
      ? '«Войводина» в гостях у «Радника» в Сурдулице: «Нас ждёт настоящее испытание»'
      : script === 'cyr'
        ? 'Војводина гостује Раднику у Сурдулици: „Прави тест је пред нама“'
        : 'Vojvodina gostuje Radniku u Surdulici: „Pravi test je pred nama“',

  excerpt:
    language === 'ru'
      ? 'Вторая команда Суперлиги Сербии в субботу в 14:00 сыграет на поле «Радника», который в этом сезоне дома не проигрывал.'
      : script === 'cyr'
        ? 'Друга екипа Суперлиге Србије у суботу од 14 часова игра на терену Радника, који ове сезоне код куће није поражен.'
        : 'Druga ekipa Superlige Srbije u subotu od 14 časova igra na terenu Radnika, koji ove sezone kod kuće nije poražen.',

  image:
    '/static/images/radnik-vojvodina-najava-surdulica.jpg',

  date: '2026-11-27',
},
{
  href: '/vesti/sahrana-mitropolita-backog-irineja',
  slug: 'sahrana-mitropolita-backog-irineja',

  category:
    language === 'ru'
      ? 'Новости - 27.11.2026.'
      : script === 'cyr'
        ? 'Вести - 27.11.2026.'
        : 'Vesti - 27.11.2026.',

  title:
    language === 'ru'
      ? 'ПОГРЕБЕНИЕ МИТРОПОЛИТА БАЧСКОГО ИРИНЕЯ В НОВИ-САДЕ — ОТПЕВАНИЕ СОВЕРШАЕТ ПАТРИАРХ ПОРФИРИЙ'
      : script === 'cyr'
        ? 'САХРАНА МИТРОПОЛИТА БАЧКОГ ИРИНЕЈА У НОВОМ САДУ — ОПЕЛО СЛУЖИ ПАТРИЈАРХ ПОРФИРИЈЕ'
        : 'SAHRANA MITROPOLITA BAČKOG IRINEJA U NOVOM SADU — OPELO SLUŽI PATRIJARH PORFIRIJE',

  excerpt:
    language === 'ru'
      ? 'Архиепископ Нови-Садский и митрополит Бачский Ириней будет сегодня погребён в крипте кафедрального собора святого великомученика Георгия в Нови-Саде. Заупокойная литургия совершается в 9 часов, отпевание — в 12 часов в Алмашском храме, при сослужении архиереев Сербской и братских Православных Церквей.'
      : script === 'cyr'
        ? 'Архиепископ новосадски и митрополит бачки Иринеј биће данас сахрањен у крипти Саборног храма Светог великомученика Георгија у Новом Саду. Заупокојна литургија служи се у 9, а опело у 12 часова у Алмашком храму, уз саслужење архијереја Српске и сестринских православних цркава.'
        : 'Arhiepiskop novosadski i mitropolit bački Irinej biće danas sahranjen u kripti Sabornog hrama Svetog velikomučenika Georgija u Novom Sadu. Zaupokojna liturgija služi se u 9, a opelo u 12 časova u Almaškom hramu, uz sasluženje arhijereja Srpske i sestrinskih pravoslavnih crkava.',

  image:
    '/static/images/mitropolit-backi-irinej-sahrana.jpg',

  date: '2026-11-27',
},
{
  href: '/vesti/razgovori-u-istoku-006-mile-bosnic-drugi-deo',
  slug: 'razgovori-u-istoku-006-mile-bosnic-drugi-deo',

  category:
    language === 'ru'
      ? 'Новости - 25.11.2026.'
      : script === 'cyr'
        ? 'Вести - 25.11.2026.'
        : 'Vesti - 25.11.2026.',

  title:
    language === 'ru'
      ? 'РАЗГОВОРЫ В «ИСТОКЕ» 006 — МИЛЕ БОСНИЧ: МАСШТАБЫ ГЕНОЦИДА СЕРБОВ В НГХ И КУЛЬТУРА ПАМЯТИ (ВТОРАЯ ЧАСТЬ)'
      : script === 'cyr'
        ? 'РАЗГОВОРИ У ИСТОКУ 006 — МИЛЕ БОСНИЋ: РАЗМЕРЕ ГЕНОЦИДА НАД СРБИМА У НДХ И КУЛТУРА СЕЋАЊА (ДРУГИ ДЕО)'
        : 'RAZGOVORI U ISTOKU 006 — MILE BOSNIĆ: RAZMERE GENOCIDA NAD SRBIMA U NDH I KULTURA SEĆANJA (DRUGI DEO)',

  excerpt:
    language === 'ru'
      ? 'Вышла вторая часть беседы с Миле Босничем в рамках серии передач «Разговоры в Истоке». В новом выпуске обсуждаются масштабы геноцида сербов на всей территории НГХ, проблемы установления числа жертв, деятельность послевоенных комиссий, влияние политики «братства и единства», а также значение сохранения исторической правды и культуры памяти для будущих поколений.'
      : script === 'cyr'
        ? 'Објављен је други део разговора са Милетом Боснићем у оквиру серијала „Разговори у Истоку“. У наставку емисије говоримо о размерама геноцида над Србима широм НДХ, проблемима утврђивања броја жртава, раду послератних комисија, утицају политике „братства и јединства“, као и значају очувања историјске истине и културе сећања за будуће генерације.'
        : 'Objavljen je drugi deo razgovora sa Miletom Bosnićem u okviru serijala „Razgovori u Istoku“. U nastavku emisije govorimo o razmerama genocida nad Srbima širom NDH, problemima utvrđivanja broja žrtava, radu posleratnih komisija, uticaju politike „bratstva i jedinstva“, kao i značaju očuvanja istorijske istine i kulture sećanja za buduće generacije.',

  image:
    '/static/images/mile-bosnic-drugi-deo.jpg',

  date: '2026-11-25',
},
    {
  href: '/vesti/upokojio-se-mitropolit-backi-irinej',
  slug: 'upokojio-se-mitropolit-backi-irinej',

  category:
    language === 'ru'
      ? 'Новости - 24.11.2026.'
      : script === 'cyr'
        ? 'Вести - 24.11.2026.'
        : 'Vesti - 24.11.2026.',

  title:
    language === 'ru'
      ? 'ПОЧИЛ О ГОСПОДЕ МИТРОПОЛИТ БАЧСКИЙ ИРИНЕЙ — СЕРБСКАЯ ПРАВОСЛАВНАЯ ЦЕРКОВЬ ПОТЕРЯЛА ВЫДАЮЩЕГОСЯ АРХИПАСТЫРЯ'
      : script === 'cyr'
        ? 'УПОКОЈИО СЕ МИТРОПОЛИТ БАЧКИ ИРИНЕЈ — СРПСКА ПРАВОСЛАВНА ЦРКВА ОСТАЛА БЕЗ ИСТАКНУТОГ АРХИЈЕРЕЈА'
        : 'UPOKOJIO SE MITROPOLIT BAČKI IRINEJ — SRPSKA PRAVOSLAVNA CRKVA OSTALA BEZ ISTAKNUTOG ARHIJEREJA',

  excerpt:
    language === 'ru'
      ? 'Архиепископ Новисадский и Митрополит Бачский Ириней (Булович) почил о Господе 24 ноября 2026 года, в день памяти святого короля Стефана Дечанского. Более трёх с половиной десятилетий он возглавлял Бачскую епархию, оставив глубокий след в духовной, богословской и церковной жизни сербского народа. Вечная память!'
      : script === 'cyr'
        ? 'Архиепископ новосадски и митрополит бачки Иринеј (Буловић) упокојио се у Господу 24. новембра 2026. године, на празник Светог краља Стефана Дечанског. Више од три и по деценије налазио се на челу Епархије бачке, оставивши дубок траг у духовном, богословском и црквеном животу српског народа. Вечан му спомен!'
        : 'Arhiepiskop novosadski i mitropolit bački Irinej (Bulović) upokojio se u Gospodu 24. novembra 2026. godine, na praznik Svetog kralja Stefana Dečanskog. Više od tri i po decenije nalazio se na čelu Eparhije bačke, ostavivši dubok trag u duhovnom, bogoslovskom i crkvenom životu srpskog naroda. Večan mu spomen!',

  image:
    '/static/images/mitropolit-backi-irinej.jpg',

  date: '2026-11-24',
},
{
  href: '/vesti/zaharova-srbija-ne-uvodi-sankcije-rusiji',
  slug: 'zaharova-srbija-ne-uvodi-sankcije-rusiji',

  category:
    language === 'ru'
      ? 'Новости - 20.11.2026.'
      : script === 'cyr'
        ? 'Вести - 20.11.2026.'
        : 'Vesti - 20.11.2026.',

  title:
    language === 'ru'
      ? 'ЗАХАРОВА: СЕРБИЯ НЕ ХОЧЕТ ПРЕДАВАТЬ СТРАНУ, КОТОРАЯ ВСЕГДА ОТСТАИВАЛА ЕЁ ИНТЕРЕСЫ'
      : script === 'cyr'
        ? 'ЗАХАРОВА: СРБИЈА НЕ ЖЕЛИ ДА ИЗДА ЗЕМЉУ КОЈА СЕ УВЕК ЗАЛАГАЛА ЗА ЊЕНЕ ИНТЕРЕСЕ'
        : 'ZAHAROVA: SRBIJA NE ŽELI DA IZDA ZEMLJU KOJA SE UVEK ZALAGALA ZA NJENE INTERESE',

  excerpt:
    language === 'ru'
      ? 'Официальный представитель МИД России Мария Захарова заявила, что ЕС пытается вбить клин между Россией и Сербией и принудить Белград к антироссийскому курсу. По её словам, Сербия не вводит санкции против России, потому что не хочет предавать страну, которая всегда отстаивала сербские интересы.'
      : script === 'cyr'
        ? 'Портпаролка руског МСП-а Марија Захарова оценила је да ЕУ покушава да „забије клин“ између Русије и Србије и да Београд примора на антируски курс. Према њеним речима, Србија не уводи санкције Русији јер не жели да изда земљу која се увек залагала за српске интересе.'
        : 'Portparolka ruskog MSP-a Marija Zaharova ocenila je da EU pokušava da „zabije klin“ između Rusije i Srbije i da Beograd primora na antiruski kurs. Prema njenim rečima, Srbija ne uvodi sankcije Rusiji jer ne želi da izda zemlju koja se uvek zalagala za srpske interese.',

  image:
    '/static/images/zaharova-srbija-ne-uvodi-sankcije-rusiji.jpg',

  date: '2026-11-20',
},

{

  href: '/vesti/ruska-ambasada-o-gasu-i-novoj-vlasti-srbije',
  slug: 'ruska-ambasada-o-gasu-i-novoj-vlasti-srbije',

  category:
    language === 'ru'
      ? 'Новости - 18.11.2026.'
      : script === 'cyr'
        ? 'Вести - 18.11.2026.'
        : 'Vesti - 18.11.2026.',

  title:
    language === 'ru'
      ? 'ПОСОЛЬСТВО РОССИИ: КОНКРЕТНЫЕ ПЕРЕГОВОРЫ О ГАЗЕ — ПОСЛЕ ФОРМИРОВАНИЯ НОВОЙ ВЛАСТИ'
      : script === 'cyr'
        ? 'РУСКА АМБАСАДА: КОНКРЕТНИ РАЗГОВОРИ О ГАСУ ПОСЛЕ ФОРМИРАЊА НОВЕ ВЛАСТИ'
        : 'RUSKA AMBASADA: KONKRETNI RAZGOVORI O GASU POSLE FORMIRANJA NOVE VLASTI',

  excerpt:
    language === 'ru'
      ? 'Посольство России в Белграде заявило, что конкретные вопросы сотрудничества, включая поставки газа, будут обсуждаться после формирования новых органов власти Сербии. 12 ноября посол Александр Боцан-Харченко встретился с представителями «Студенческого списка» Деяном Шошкичем и Миодрагом Крмаром. Действующее газовое соглашение истекает 31 декабря, а «Студенческий список» добивается долгосрочного контракта вместо трёхмесячных продлений.'
      : script === 'cyr'
        ? 'Амбасада Русије у Београду саопштила је да ће се о конкретним питањима сарадње, укључујући испоруке руског гаса, разговарати после формирања нових органа власти у Србији. Амбасадор Александар Боцан-Харченко састао се 12. новембра са представницима Студентске листе Дејаном Шошкићем и Миодрагом Крмаром. Важећи гасни аранжман истиче 31. децембра, а Студентска листа тражи дугорочни уговор уместо тромесечних продужења.'
        : 'Ambasada Rusije u Beogradu saopštila je da će se o konkretnim pitanjima saradnje, uključujući isporuke ruskog gasa, razgovarati posle formiranja novih organa vlasti u Srbiji. Ambasador Aleksandar Bocan-Harčenko sastao se 12. novembra sa predstavnicima Studentske liste Dejanom Šoškićem i Miodragom Krmarom. Važeći gasni aranžman ističe 31. decembra, a Studentska lista traži dugoročni ugovor umesto tromesečnih produženja.',

  image:
    '/static/images/ruska-ambasada-o-gasu-i-novoj-vlasti-srbije.jpg',

  date: '2026-11-18',
},
{
  href: '/vesti/dragana-trifkovic-rusofobija-pod-maskom-patriotizma',
  slug: 'dragana-trifkovic-rusofobija-pod-maskom-patriotizma',

  category:
    language === 'ru'
      ? 'Общество - 19.11.2026.'
      : script === 'cyr'
        ? 'Друштво - 19.11.2026.'
        : 'Društvo - 19.11.2026.',

  title:
    language === 'ru'
      ? 'ДРАГАНА ТРИФКОВИЧ: РУСОФОБИЯ ПОД МАСКОЙ ПАТРИОТИЗМА — КТО ПЫТАЕТСЯ НАСТРОИТЬ СЕРБОВ ПРОТИВ РОССИИ?'
      : script === 'cyr'
        ? 'ДРАГАНА ТРИФКОВИЋ: РУСОФОБИЈА ПОД МАСКОМ ПАТРИОТИЗМА — КО ПОКУШАВА ДА ОКРЕНЕ СРБЕ ПРОТИВ РУСИЈЕ?'
        : 'DRAGANA TRIFKOVIĆ: RUSOFOBIJA POD MASKOM PATRIOTIZMA — KO POKUŠAVA DA OKRENE SRBE PROTIV RUSIJE?',

  excerpt:
    language === 'ru'
      ? 'После того как «Исток Инфо Пулт» открыл общественную дискуссию об отношении к Российской Федерации и российским гражданам в Сербии, свою позицию представила Драгана Трифкович, генеральный директор Центра геостратегических исследований. В своём анализе она рассматривает антироссийские нарративы, иностранное финансирование исследований российского влияния и роль СМИ в формировании общественного мнения. Особое внимание уделяется тому, как критика России может преподноситься под видом сербского патриотизма, где проходит граница между политической критикой и русофобией и каким образом информационные кампании способны влиять на внешнеполитический курс Сербии. Материал продолжает дискуссию, начатую редакцией «Исток Инфо Пулт», и поднимает важные вопросы национального суверенитета, прозрачности финансирования и независимости общественного мнения.'
      : script === 'cyr'
        ? 'Након што је Исток Инфо Пулт покренуо јавну дебату о односу према Руској Федерацији и руским држављанима у Србији, своје мишљење изнела је Драгана Трифковић, генерална директорка Центра за геостратешке студије. У својој анализи она разматра антируске наративе, страно финансирање истраживања руског утицаја и улогу медија у обликовању јавног мњења. Посебну пажњу посвећује питању како се критика Русије може представљати као српски патриотизам, где престаје политичка критика, а почиње русофобија и на који начин информационе кампање могу утицати на спољнополитички правац Србије. Текст наставља дебату коју је покренуо Исток Инфо Пулт и отвара важна питања националног суверенитета, транспарентности финансирања и независности јавног мњења.'
        : 'Nakon što je Istok Info Pult pokrenuo javnu debatu o odnosu prema Ruskoj Federaciji i ruskim državljanima u Srbiji, svoje mišljenje iznela je Dragana Trifković, generalna direktorka Centra za geostrateške studije. U svojoj analizi ona razmatra antiruske narative, strano finansiranje istraživanja ruskog uticaja i ulogu medija u oblikovanju javnog mnjenja. Posebnu pažnju posvećuje pitanju kako se kritika Rusije može predstavljati kao srpski patriotizam, gde prestaje politička kritika, a počinje rusofobija i na koji način informacione kampanje mogu uticati na spoljnopolitički pravac Srbije. Tekst nastavlja debatu koju je pokrenuo Istok Info Pult i otvara važna pitanja nacionalnog suvereniteta, transparentnosti finansiranja i nezavisnosti javnog mnjenja.',

  image:
    '/static/images/dragana-trifkovic-rusofobija-pod-maskom-patriotizma.jpg',

  date: '2026-11-19',
},
{
  href: '/vesti/od-san-stefana-do-berlina',
  slug: 'od-san-stefana-do-berlina',

  category:
    language === 'ru'
      ? 'История - 18.11.2026.'
      : script === 'cyr'
        ? 'Историја - 18.11.2026.'
        : 'Istorija - 18.11.2026.',

  title:
    language === 'ru'
      ? 'ОТ САН-СТЕФАНО ДО БЕРЛИНА — РОССИЯ, СЕРБИЯ И ГРАНИЦЫ БАЛКАН'
      : script === 'cyr'
        ? 'ОД САН СТЕФАНА ДО БЕРЛИНА — РУСИЈА, СРБИЈА И ГРАНИЦЕ БАЛКАНА'
        : 'OD SAN STEFANA DO BERLINA — RUSIJA, SRBIJA I GRANICE BALKANA',

  excerpt:
    language === 'ru'
      ? 'Русско-турецкая война 1877–1878 годов, Сан-Стефанский мир и Берлинский конгресс навсегда изменили политическую карту Балкан. Несмотря на военные победы и исторические связи с Россией, Сербия столкнулась с расхождением государственных интересов двух стран. Сан-Стефанский договор предусматривал создание Великой Болгарии, включая некоторые территории, освобождённые сербской армией. Однако решения Берлинского конгресса 1878 года принесли Сербии международное признание независимости и территориальное расширение. Эти события показали, что судьба балканских народов зависела не только от их борьбы за свободу, но и от стратегических интересов великих европейских держав.'
      : script === 'cyr'
        ? 'Руско-османски рат 1877–1878. године, Санстефански мир и Берлински конгрес трајно су променили политичку карту Балкана. Упркос ратним победама и историјским везама са Русијом, Србија се суочила са разликама у државним интересима две земље. Санстефански мир предвиђао је стварање велике Бугарске, која би обухватила и поједине територије ослобођене од стране српске војске. Међутим, одлуке Берлинског конгреса 1878. године донеле су Србији међународно признату независност и територијално проширење. Ови догађаји показали су да судбину балканских народа нису одређивале само њихове борбе за слободу, већ и интереси великих европских сила.'
        : 'Rusko-osmanski rat 1877–1878. godine, Sanstefanski mir i Berlinski kongres trajno su promenili političku kartu Balkana. Uprkos ratnim pobedama i istorijskim vezama sa Rusijom, Srbija se suočila sa razlikama u državnim interesima dve zemlje. Sanstefanski mir predviđao je stvaranje velike Bugarske, koja bi obuhvatila i pojedine teritorije oslobođene od strane srpske vojske. Međutim, odluke Berlinskog kongresa 1878. godine donele su Srbiji međunarodno priznatu nezavisnost i teritorijalno proširenje. Ovi događaji pokazali su da sudbinu balkanskih naroda nisu određivale samo njihove borbe za slobodu, već i interesi velikih evropskih sila.',

  image:
    '/static/images/od-san-stefana-do-berlina.jpg',

  date: '2026-11-18',
},
{
  href: '/vesti/istorija-uz-kafu-knjige-blagoja-jovovica',
  slug: 'istorija-uz-kafu-knjige-blagoja-jovovica',

  category:
    language === 'ru'
      ? 'Культура - 17.11.2026.'
      : script === 'cyr'
        ? 'Култура - 17.11.2026.'
        : 'Kultura - 17.11.2026.',

  title:
    language === 'ru'
      ? 'ИСТОРИЯ ЗА ЧАШКОЙ КОФЕ — ВСЕ ТРИ ИЗДАНИЯ КНИГИ О БЛАГОЕ ЙОВОВИЧЕ ДОСТУПНЫ В «ИСТОК КЛУБЕ»'
      : script === 'cyr'
        ? 'ИСТОРИЈА УЗ КАФУ — СВА ТРИ ИЗДАЊА КЊИГЕ О БЛАГОЈУ ЈОВОВИЋУ ДОСТУПНА У ИСТОК КЛУБУ'
        : 'ISTORIJA UZ KAFU — SVA TRI IZDANJA KNJIGE O BLAGOJU JOVOVIĆU DOSTUPNA U ISTOK KLUBU',

  excerpt:
    language === 'ru'
      ? 'В самом сердце Нови-Сада, в «Исток Клубе» по адресу Максима Горького, 2а, посетители могут бесплатно прочитать за чашкой кофе все три издания книг Марии Йовович о Благое Йововиче. Эти книги рассказывают о жизни сербского эмигранта, который в 1957 году в Аргентине совершил покушение на Анте Павелича, главу Независимого государства Хорватия. «Исток Клуб» приглашает всех желающих познакомиться с историей сербского народа, сохранить историческую память и провести время в приятной атмосфере за чашкой любимого кофе.'
      : script === 'cyr'
        ? 'У самом срцу Новог Сада, у Исток Клубу на адреси Максима Горког 2а, посетиоци могу потпуно бесплатно да прочитају сва три издања књига Марије Јововић о Благоју Јововићу, уз шољицу омиљене кафе. Књиге доносе причу о животу српског емигранта који је 1957. године у Аргентини извршио атентат на Анту Павелића, поглавника Независне Државе Хрватске. Исток Клуб позива све заинтересоване да у пријатној атмосфери упознају историју српског народа и допринесу очувању културе сећања.'
        : 'U samom srcu Novog Sada, u Istok Klubu na adresi Maksima Gorkog 2a, posetioci mogu potpuno besplatno da pročitaju sva tri izdanja knjiga Marije Jovović o Blagoju Jovoviću, uz šoljicu omiljene kafe. Knjige donose priču o životu srpskog emigranta koji je 1957. godine u Argentini izvršio atentat na Antu Pavelića, poglavnika Nezavisne Države Hrvatske. Istok Klub poziva sve zainteresovane da u prijatnoj atmosferi upoznaju istoriju srpskog naroda i doprinesu očuvanju kulture sećanja.',

  image:
    '/static/images/knjige-blagoja-jovovica.jpg',

  date: '2026-11-17',
},
{
  href: '/vesti/peticija-za-osudu-genocida-nad-srbima-u-ndh',
  slug: 'peticija-za-osudu-genocida-nad-srbima-u-ndh',

  category:
    language === 'ru'
      ? 'Общество - 17.11.2026.'
      : script === 'cyr'
        ? 'Друштво - 17.11.2026.'
        : 'Društvo - 17.11.2026.',

  title:
    language === 'ru'
      ? 'НАЧАТ СБОР ПОДПИСЕЙ ЗА ПРИНЯТИЕ ДЕКЛАРАЦИИ ОБ ОСУЖДЕНИИ ГЕНОЦИДА СЕРБОВ В НГХ'
      : script === 'cyr'
        ? 'ПОКРЕНУТА ПЕТИЦИЈА ЗА УСВАЈАЊЕ ДЕКЛАРАЦИЈЕ О ОСУДИ ГЕНОЦИДА НАД СРБИМА У НДХ'
        : 'POKRENUTA PETICIJA ZA USVAJANJE DEKLARACIJE O OSUDI GENOCIDA NAD SRBIMA U NDH',

  excerpt:
    language === 'ru'
      ? 'Движение сербов Краины («Покрет Срба Крајишника») начало сбор подписей в поддержку инициативы по принятию Народной скупщиной Республики Сербии декларации об осуждении геноцида сербов в Независимом государстве Хорватия (НГХ) в период с 1941 по 1945 год. Цель инициативы — почтить память жертв и сохранить историческую память о страданиях сербского народа. Граждане, желающие поддержать петицию, могут подписать её в «ИСТОК КЛУБЕ» (ISTOK KLUB) в Нови-Саде по адресу: улица Максима Горького, 2а.'
      : script === 'cyr'
        ? 'Покрет Срба Крајишника покренуо је петицију подршке иницијативи да Народна скупштина Републике Србије усвоји декларацију о осуди геноцида над Србима у Независној Држави Хрватској (НДХ) у периоду од 1941. до 1945. године. Циљ иницијативе је одавање поштовања жртвама и очување сећања на страдање српског народа. Грађани који желе да подрже петицију могу је потписати у ИСТОК КЛУБУ у Новом Саду, на адреси Максима Горког 2а.'
        : 'Pokret Srba Krajišnika pokrenuo je peticiju podrške inicijativi da Narodna skupština Republike Srbije usvoji deklaraciju o osudi genocida nad Srbima u Nezavisnoj Državi Hrvatskoj (NDH) u periodu od 1941. do 1945. godine. Cilj inicijative je odavanje poštovanja žrtvama i očuvanje sećanja na stradanje srpskog naroda. Građani koji žele da podrže peticiju mogu je potpisati u ISTOK KLUBU u Novom Sadu, na adresi Maksima Gorkog 2a.',

  image:
    '/static/images/peticija-za-genocid.jpg',

  date: '2026-11-17',
},
{
  href: '/vesti/ruski-oficir-koji-je-poginuo-za-srbiju',
  slug: 'ruski-oficir-koji-je-poginuo-za-srbiju',

  category:
    language === 'ru'
      ? 'История - 17.11.2026.'
      : script === 'cyr'
        ? 'Историја - 17.11.2026.'
        : 'Istorija - 17.11.2026.',

  title:
    language === 'ru'
      ? 'РУССКИЙ ОФИЦЕР, ПОГИБШИЙ ЗА СЕРБИЮ — НИКОЛАЙ РАЕВСКИЙ'
      : script === 'cyr'
        ? 'РУСКИ ОФИЦИР КОЈИ ЈЕ ПОГИНУО ЗА СРБИЈУ — НИКОЛАЈ РАЈЕВСКИ'
        : 'RUSKI OFICIR KOJI JE POGINUO ZA SRBIJU — NIKOLAJ RAJEVSKI',

  excerpt:
    language === 'ru'
      ? 'В 1876 году тысячи русских добровольцев отправились в Сербию, чтобы помочь сербскому народу в борьбе против Османской империи. Среди них был полковник Николай Николаевич Раевский, погибший 1 сентября в сражении у села Горни-Адровац. На месте его гибели в 1903 году была возведена мемориальная церковь Святой Троицы. Судьбу Раевского также связывают с образом графа Вронского из романа Льва Толстого «Анна Каренина». Его история стала символом исторических связей и дружбы сербского и русского народов.'
      : script === 'cyr'
        ? 'Године 1876. хиљаде руских добровољаца дошле су у Србију како би помогле српском народу у борби против Османског царства. Међу њима био је пуковник Николај Николајевич Рајевски, који је 1. септембра погинуо у бици код Горњег Адровца. На месту његове погибије 1903. године подигнута је спомен-црква Свете Тројице. Судбина Рајевског повезује се и са ликом грофа Вронског из романа Лава Толстоја „Ана Карењина“. Његова прича остала је симбол историјских веза и пријатељства српског и руског народа.'
        : 'Godine 1876. hiljade ruskih dobrovoljaca došle su u Srbiju kako bi pomogle srpskom narodu u borbi protiv Osmanskog carstva. Među njima bio je pukovnik Nikolaj Nikolajevič Rajevski, koji je 1. septembra poginuo u bici kod Gornjeg Adrovca. Na mestu njegove pogibije 1903. godine podignuta je spomen-crkva Svete Trojice. Sudbina Rajevskog povezuje se i sa likom grofa Vronskog iz romana Lava Tolstoja „Ana Karenjina“. Njegova priča ostala je simbol istorijskih veza i prijateljstva srpskog i ruskog naroda.',

  image:
    '/static/images/ruski-oficir.jpg',

  date: '2026-11-17',
},
{
  href: '/vesti/razgovori-u-istoku-006-mile-bosnic',
  slug: 'razgovori-u-istoku-006-mile-bosnic',

  category:
    language === 'ru'
      ? 'Новости - 16.11.2026.'
      : script === 'cyr'
        ? 'Вести - 16.11.2026.'
        : 'Vesti - 16.11.2026.',

  title:
    language === 'ru'
      ? 'МИЛЕ БОСНИЧ О ГЕНОЦИДЕ СЕРБОВ В НГХ, СЕКРЕТНЫХ АРХИВАХ И ИСТОРИЧЕСКОЙ ПРАВДЕ — РАЗГОВОРЫ В ИСТОКЕ 006'
      : script === 'cyr'
        ? 'МИЛЕ БОСНИЋ О ГЕНОЦИДУ НАД СРБИМА У НДХ, ТАЈНИМ АРХИВАМА И ИСТОРИЈСКОЈ ИСТИНИ — РАЗГОВОРИ У ИСТОКУ 006'
        : 'MILE BOSNIĆ O GENOCIDU NAD SRBIMA U NDH, TAJNIM ARHIVAMA I ISTORIJSKOJ ISTINI — RAZGOVORI U ISTOKU 006',

  excerpt:
    language === 'ru'
      ? 'В седьмом выпуске программы «Разговоры в Истоке» гостем стал Миле Боснич — политолог, председатель Движения сербов Краины и бывший министр в Правительстве Республики Сербская Краина. После 40 лет исследований и подготовки фундаментального труда в десяти томах он представляет ранее неизвестные архивные документы, фотографии и свидетельства о геноциде сербского народа в Независимом государстве Хорватия (НГХ). В беседе обсуждаются масштабы преступлений, замалчивание исторических документов, связь событий Второй мировой войны с распадом Югославии в 1990-х годах, а также важность сохранения исторической памяти.'
      : script === 'cyr'
        ? 'У седмој епизоди емисије „Разговори у Истоку“ гост је Миле Боснић — политиколог, председник Покрета Срба Крајишника и некадашњи министар у Влади Републике Српске Крајине. Након 40 година истраживања и припреме капиталног дела у десет томова, представља до сада непозната архивска документа, фотографије и сведочанства о геноциду над српским народом у Независној Држави Хрватској (НДХ). У разговору се отварају питања размера злочина, прећуткивања историјских докумената, повезаности догађаја из Другог светског рата са распадом Југославије деведесетих година, као и значаја очувања историјског памћења.'
        : 'U sedmoj epizodi emisije „Razgovori u Istoku“ gost je Mile Bosnić — politikolog, predsednik Pokreta Srba Krajišnika i nekadašnji ministar u Vladi Republike Srpske Krajine. Nakon 40 godina istraživanja i pripreme kapitalnog dela u deset tomova, predstavlja do sada nepoznata arhivska dokumenta, fotografije i svedočanstva o genocidu nad srpskim narodom u Nezavisnoj Državi Hrvatskoj (NDH). U razgovoru se otvaraju pitanja razmera zločina, prećutkivanja istorijskih dokumenata, povezanosti događaja iz Drugog svetskog rata sa raspadom Jugoslavije devedesetih godina, kao i značaja očuvanja istorijskog pamćenja.',

  image:
    '/static/images/mile-bosnic.jpg',

  date: '2026-11-16',
},
{
  href: '/vesti/duhovni-razgovori-sa-ocem-simeonom',
  slug: 'duhovni-razgovori-sa-ocem-simeonom',

  category:
    language === 'ru'
      ? 'Духовные беседы - 13.11.2026.'
      : script === 'cyr'
        ? 'Духовни разговори - 13.11.2026.'
        : 'Duhovni razgovori - 13.11.2026.',

  title:
    language === 'ru'
      ? 'ДУХОВНАЯ БЕСЕДА С ОТЦОМ СИМЕОНОМ РУКУМИЙСКИМ — СЛОВА, КОТОРЫЕ ДОЛЖЕН УСЛЫШАТЬ КАЖДЫЙ ПРАВОСЛАВНЫЙ ХРИСТИАНИН'
      : script === 'cyr'
        ? 'ДУХОВНИ РАЗГОВОР СА ОЦЕМ СИМЕОНОМ РУКУМИЈСКИМ — РЕЧИ КОЈЕ СВАКИ ПРАВОСЛАВНИ ХРИШЋАНИН МОРА ДА ЧУЈЕ'
        : 'DUHOVNI RAZGOVOR SA OCEM SIMEONOM RUKUMIJSKIM — REČI KOJE SVAKI PRAVOSLAVNI HRIŠĆANIN MORA DA ČUJE',

  excerpt:
    language === 'ru'
      ? 'В первом выпуске нового цикла «Духовные беседы» Небойша Живоинович посещает монастырь Рукумия, где беседует с архимандритом отцом Симеоном. В ходе разговора обсуждаются православная вера, значение поста, подготовка к Святому Причащению, Благодатный огонь в Иерусалиме и духовная сила Честного Креста. Отец Симеон делится наставлениями о том, как сохранить душевный мир, семью и жить с Богом в современном мире.'
      : script === 'cyr'
        ? 'У првој епизоди новог серијала „Духовни разговори“, Небојша Живојиновић борави у манастиру Рукумија, где разговара са игуманом, архимандритом оцем Симеоном. Кроз искрен и дубок разговор, отац Симеон говори о православној вери, значају поста, припреми за Свето причешће, Благодатном огњу у Јерусалиму и духовној снази Часног Крста. Посебну пажњу посвећује очувању породице, духовног мира и животу у складу са Божјим заповестима.'
        : 'U prvoj epizodi novog serijala „Duhovni razgovori“, Nebojša Živojinović boravi u manastiru Rukumija, gde razgovara sa igumanom, arhimandritom ocem Simeonom. Kroz iskren i dubok razgovor, otac Simeon govori o pravoslavnoj veri, značaju posta, pripremi za Sveto pričešće, Blagodatnom ognju u Jerusalimu i duhovnoj snazi Časnog Krsta. Posebnu pažnju posvećuje očuvanju porodice, duhovnog mira i životu u skladu sa Božjim zapovestima.',

  image:
    '/static/images/otac-simeon.jpg',

  date: '2026-11-13',
},
{
  href: '/vesti/bukureski-mir',
  slug: 'bukureski-mir',

  category:
    language === 'ru'
      ? 'История - 13.11.2026.'
      : script === 'cyr'
        ? 'Историја - 13.11.2026.'
        : 'Istorija - 13.11.2026.',

  title:
    language === 'ru'
      ? 'БУХАРЕСТСКИЙ МИР — КОГДА СУДЬБУ СЕРБИИ РЕШАЛИ ВЕЛИКИЕ ДЕРЖАВЫ'
      : script === 'cyr'
        ? 'БУКУРЕШКИ МИР — КАДА СУ СУДБИНУ СРБИЈЕ ОДЛУЧИВАЛЕ ВЕЛИКЕ СИЛЕ'
        : 'BUKUREŠKI MIR — KADA SU SUDBINU SRBIJE ODLUČIVALE VELIKE SILE',

  excerpt:
    language === 'ru'
      ? 'В 1812 году Россия и Османская империя заключили Бухарестский мир, определивший судьбу Первого сербского восстания. Договор предусматривал амнистию и самоуправление для сербов, но также возвращение османских гарнизонов. Поход Наполеона на Россию лишил сербских повстанцев непосредственной военной поддержки главного союзника, а в 1813 году восстание потерпело поражение.'
      : script === 'cyr'
        ? 'Године 1812. Русија и Османско царство потписали су Букурешки мир, који је пресудно утицао на судбину Првог српског устанка. Споразум је предвиђао амнестију и самоуправу за Србе, али и повратак османских гарнизона. Наполеонов поход на Русију оставио је устанике без непосредне војне подршке главног савезника, а 1813. године уследио је слом устанка.'
        : 'Godine 1812. Rusija i Osmansko carstvo potpisali su Bukureški mir, koji je presudno uticao na sudbinu Prvog srpskog ustanka. Sporazum je predviđao amnestiju i samoupravu za Srbe, ali i povratak osmanskih garnizona. Napoleonov pohod na Rusiju ostavio je ustanike bez neposredne vojne podrške glavnog saveznika, a 1813. godine usledio je slom ustanka.',

  image:
    '/static/images/bukureski-mir.jpg',

  date: '2026-11-13',
},
{
  href: '/vesti/karadjordjev-poziv-ruskom-caru',
  slug: 'karadjordjev-poziv-ruskom-caru',

  category:
    language === 'ru'
      ? 'История - 12.11.2026.'
      : script === 'cyr'
        ? 'Историја - 12.11.2026.'
        : 'Istorija - 12.11.2026.',

  title:
    language === 'ru'
      ? 'ОБРАЩЕНИЕ КАРАГЕОРГИЯ К РУССКОМУ ИМПЕРАТОРУ — СЕРБИЯ В ПОИСКАХ СОЮЗНИКА'
      : script === 'cyr'
        ? 'КАРАЂОРЂЕВ ПОЗИВ РУСКОМ ЦАРУ — СРБИЈА У ПОТРАЗИ ЗА САВЕЗНИКОМ'
        : 'KARAĐORĐEV POZIV RUSKOM CARU — SRBIJA U POTRAZI ZA SAVEZNIKOM',

  excerpt:
    language === 'ru'
      ? 'В 1804 году Карагеоргий обратился к России за поддержкой в борьбе против Османской империи. Сербские дипломатические миссии, российская военная помощь и совместные победы укрепили союз двух народов, однако Бухарестский мир 1812 года показал, насколько сложными могут быть политические интересы союзников.'
      : script === 'cyr'
        ? 'Године 1804. Карађорђе је затражио подршку Русије у борби против Османског царства. Српске дипломатске мисије, руска војна помоћ и заједничке победе учврстиле су савезништво два народа, али је Букурешки мир 1812. године показао сложеност политичких интереса савезника.'
        : 'Godine 1804. Karađorđe je zatražio podršku Rusije u borbi protiv Osmanskog carstva. Srpske diplomatske misije, ruska vojna pomoć i zajedničke pobede učvrstile su savezništvo dva naroda, ali je Bukureški mir 1812. godine pokazao složenost političkih interesa saveznika.',

  image:
    '/static/images/karadjordjev-poziv-ruskom-caru.jpg',

  date: '2026-11-12',
},
{
  href: '/vesti/knjige-koje-su-stizale-iz-rusije',
  slug: 'knjige-koje-su-stizale-iz-rusije',

  category:
    language === 'ru'
      ? 'История - 11.11.2026.'
      : script === 'cyr'
        ? 'Историја - 11.11.2026.'
        : 'Istorija - 11.11.2026.',

  title:
    language === 'ru'
      ? 'КНИГИ, ПРИХОДИВШИЕ ИЗ РОССИИ — КАК РУССКИЕ УЧИТЕЛЯ МЕНЯЛИ СЕРБСКОЕ ОБРАЗОВАНИЕ'
      : script === 'cyr'
        ? 'КЊИГЕ КОЈЕ СУ СТИЗАЛЕ ИЗ РУСИЈЕ — КАКО СУ РУСКИ УЧИТЕЉИ МЕЊАЛИ СРПСКО ШКОЛСТВО'
        : 'KNJIGE KOJE SU STIZALE IZ RUSIJE — KAKO SU RUSKI UČITELJI MENJALI SRPSKO ŠKOLSTVO',

  excerpt:
    language === 'ru'
      ? 'В XVIII веке русские учителя и книги сыграли важную роль в развитии сербского образования. Максим Суворов и Эммануил Козачинский внесли значительный вклад в становление школ в Сремски-Карловци, помогая сербам сохранять веру, язык и культурную самобытность.'
      : script === 'cyr'
        ? 'У XVIII веку руски учитељи и књиге одиграли су важну улогу у развоју српског школства. Максим Суворов и Емануил Козачински допринели су оснивању и развоју школа у Сремским Карловцима, помажући Србима да сачувају веру, језик и културни идентитет.'
        : 'U XVIII veku ruski učitelji i knjige odigrali su važnu ulogu u razvoju srpskog školstva. Maksim Suvorov i Emanuil Kozačinski doprineli su osnivanju i razvoju škola u Sremskim Karlovcima, pomažući Srbima da sačuvaju veru, jezik i kulturni identitet.',

  image:
    '/static/images/knjige-koje-su-iz-rusije.jpg',

  date: '2026-11-11',
},
{
  href: '/vesti/kome-i-zasto-smeta-ruska-federacija-i-drzavljani-rusije-u-srbiji',
  slug: 'kome-i-zasto-smeta-ruska-federacija-i-drzavljani-rusije-u-srbiji',

  category:
    language === 'ru'
      ? 'Общество - 11.11.2026.'
      : script === 'cyr'
        ? 'Друштво - 11.11.2026.'
        : 'Društvo - 11.11.2026.',

  title:
    language === 'ru'
      ? 'КОМУ И ПОЧЕМУ МЕШАЮТ РОССИЙСКАЯ ФЕДЕРАЦИЯ И ГРАЖДАНЕ РОССИИ В СЕРБИИ?'
      : script === 'cyr'
        ? 'КОМЕ И ЗАШТО СМЕТАЈУ РУСКА ФЕДЕРАЦИЈА И РУСКИ ДРЖАВЉАНИ У СРБИЈИ?'
        : 'KOME I ZAŠTO SMETAJU RUSKA FEDERACIJA I RUSKI DRŽAVLJANI U SRBIJI?',

  excerpt:
    language === 'ru'
      ? 'Кому и почему мешают Россия и российские граждане в Сербии? Связано ли это с политикой, геополитикой или предубеждениями? «Исток Инфо Пулт» открывает общественную дискуссию и приглашает читателей поделиться своим мнением и личным опытом в комментариях.'
      : script === 'cyr'
        ? 'Коме и зашто сметају Русија и руски држављани у Србији? Да ли је реч о политици, геополитици или предрасудама? Исток Инфо Пулт отвара јавну дебату и позива читаоце да изнесу своје ставове и искуства у коментарима.'
        : 'Kome i zašto smetaju Rusija i ruski državljani u Srbiji? Da li je reč o politici, geopolitici ili predrasudama? Istok Info Pult otvara javnu debatu i poziva čitaoce da iznesu svoje stavove i iskustva u komentarima.',

  image:
    '/static/images/ruska-federacija.jpg',

  date: '2026-11-11',
},
{
  href: '/vesti/dan-kada-je-utihnulo-oruzje-a-srbija-ostala-na-nogama',
  slug: 'dan-kada-je-utihnulo-oruzje-a-srbija-ostala-na-nogama',

  category:
    language === 'ru'
      ? 'История - 11.11.2026.'
      : script === 'cyr'
        ? 'Истorија - 11.11.2026.'
        : 'Istorija - 11.11.2026.',

  title:
    language === 'ru'
      ? '11 НОЯБРЯ — ДЕНЬ, КОГДА ЗАМОЛЧАЛО ОРУЖИЕ, А СЕРБИЯ ВЫСТОЯЛА'
      : script === 'cyr'
        ? '11. НОВЕМБАР — ДАН КАДА ЈЕ УТИХНУЛО ОРУЖЈЕ, А СРБИЈА ОСТАЛА НА НОГАМА'
        : '11. NOVEMBAR — DAN KADA JE UTIHNULO ORUŽJE, A SRBIJA OSTALA NA NOGAMA',

  excerpt:
    language === 'ru'
      ? '11 ноября 1918 года вступило в силу перемирие, положившее конец боевым действиям на Западном фронте Первой мировой войны. Вспоминаем сербских героев, прорыв Салоникского фронта и освобождение Сербии, заплатившей огромную цену за свою свободу.'
      : script === 'cyr'
        ? '11. новембра 1918. године ступило је на снагу примирје којим су окончане борбе на Западном фронту Првог светског рата. Сећамо се српских јунака, пробоја Солунског фронта и ослобођења Србије, која је своју слободу платила огромном жртвом.'
        : '11. novembra 1918. godine stupilo je na snagu primirje kojim su okončane borbe na Zapadnom frontu Prvog svetskog rata. Sećamo se srpskih junaka, proboja Solunskog fronta i oslobođenja Srbije, koja je svoju slobodu platila ogromnom žrtvom.',

  image:
    '/static/images/11-novembar.jpg',

  date: '2026-11-11',
},
{
  href: '/vesti/zaboravljena-srpska-zemlja-u-ruskom-carstvu',
  slug: 'zaboravljena-srpska-zemlja-u-ruskom-carstvu',

  category:
    language === 'ru'
      ? 'История - 09.11.2026.'
      : script === 'cyr'
        ? 'Историја - 09.11.2026.'
        : 'Istorija - 09.11.2026.',

  title:
    language === 'ru'
      ? 'ЗАБЫТАЯ СЕРБСКАЯ ЗЕМЛЯ В РОССИЙСКОЙ ИМПЕРИИ — НОВАЯ СЕРБИЯ И СЛАВЯНОСЕРБИЯ'
      : script === 'cyr'
        ? 'ЗАБОРАВЉЕНА СРПСКА ЗЕМЉА У РУСКОМ ЦАРСТВУ — НОВА СРБИЈА И СЛАВЕНОСРБИЈА'
        : 'ZABORAVLJENA SRPSKA ZEMLJA U RUSKOM CARSTVU — NOVA SRBIJA I SLAVENOSRBIJA',

  excerpt:
    language === 'ru'
      ? 'В середине XVIII века сербские переселенцы основали Новую Сербию и Славяносербию на территории современной Украины. Как возникли эти военные поселения в Российской империи и что стало с потомками сербов?'
      : script === 'cyr'
        ? 'Средином XVIII века српски досељеници основали су Нову Србију и Славеносрбију на простору данашње Украјине. Како су настала ова војна насеља у Руском царству и шта се догодило са потомцима Срба?'
        : 'Sredinom XVIII veka srpski doseljenici osnovali su Novu Srbiju i Slavenosrbiju na prostoru današnje Ukrajine. Kako su nastala ova vojna naselja u Ruskom carstvu i šta se dogodilo sa potomcima Srba?',

  image:
    '/static/images/zaboravljena-srpska-zemlja.jpg',

  date: '2026-11-09',
},
{
  href: '/vesti/razgovori-u-istoku-005-dane-cankovic',
  slug: 'razgovori-u-istoku-005-dane-cankovic',

  category:
    language === 'ru'
      ? 'Новости - 09.11.2026.'
      : script === 'cyr'
        ? 'Вести - 09.11.2026.'
        : 'Vesti - 09.11.2026.',

  title:
    language === 'ru'
      ? 'ДАНЕ ЧАНКОВИЧ О РЕСПУБЛИКЕ СЕРБСКОЙ, СУВЕРЕНИТЕТЕ И СЕРБСКОМ ЕДИНСТВЕ — РАЗГОВОРЫ В ИСТОКЕ 005'
      : script === 'cyr'
        ? 'ДАНЕ ЧАНКОВИЋ О РЕПУБЛИЦИ СРПСКОЈ, СУВЕРЕНИТЕТУ И СРПСКОМ ЈЕДИНСТВУ — РАЗГОВОРИ У ИСТОКУ 005'
        : 'DANE ČANKOVIĆ O REPUBLICI SRPSKOJ, SUVERENITETU I SRPSKOM JEDINSTVU — RAZGOVORI U ISTOKU 005',

  excerpt:
    language === 'ru'
      ? 'В пятом выпуске программы «Разговоры в Истоке» Дане Чанкович рассказывает о борьбе за суверенитет Республики Сербской, Дейтонских соглашениях, отношениях Баня-Луки и Белграда, сербском единстве и противостоянии суверенизма и глобализма.'
      : script === 'cyr'
        ? 'У петој епизоди емисије „Разговори у Истоку“ Дане Чанковић говори о борби за суверенитет Републике Српске, Дејтонском споразуму, односима Бањалуке и Београда, српском јединству и сукобу суверенизма и глобализма.'
        : 'U petoj epizodi emisije „Razgovori u Istoku“ Dane Čanković govori o borbi za suverenitet Republike Srpske, Dejtonskom sporazumu, odnosima Banjaluke i Beograda, srpskom jedinstvu i sukobu suverenizma i globalizma.',

  image:
    '/static/images/razgovori-u-istoku-005-dane-cankovic.jpg',

  date: '2026-11-09',
},
{
  href: '/vesti/srbin-koji-je-sluzio-petru-velikom',
  slug: 'srbin-koji-je-sluzio-petru-velikom',

  category:
    language === 'ru'
      ? 'История - 08.11.2026.'
      : script === 'cyr'
        ? 'Историја - 08.11.2026.'
        : 'Istorija - 08.11.2026.',

  title:
    language === 'ru'
      ? 'СЕРБ НА СЛУЖБЕ ПЕТРА ВЕЛИКОГО — САВВА ВЛАДИСЛАВИЧ И ТАЙНЫ РУССКОЙ ДИПЛОМАТИИ'
      : script === 'cyr'
        ? 'СРБИН КОЈИ ЈЕ СЛУЖИО ПЕТРУ ВЕЛИКОМ — САВА ВЛАДИСЛАВИЋ И ТАЈНЕ РУСКЕ ДИПЛОМАТИЈЕ'
        : 'SRBIN KOJI JE SLUŽIO PETRU VELIKOM — SAVA VLADISLAVIĆ I TAJNE RUSKE DIPLOMATIJE',

  excerpt:
    language === 'ru'
      ? 'Савва Владиславич-Рагузинский, серб из Герцеговины, стал доверенным дипломатом Петра Великого. В 1727 году он сыграл ключевую роль в заключении исторического договора между Россией и Китаем.'
      : script === 'cyr'
        ? 'Сава Владиславић Рагузински, Србин из Херцеговине, постао је поверљиви дипломата Петра Великог. Године 1727. одиграо је кључну улогу у склапању историјског споразума између Русије и Кине.'
        : 'Sava Vladislavić Raguzinski, Srbin iz Hercegovine, postao je poverljivi diplomata Petra Velikog. Godine 1727. odigrao je ključnu ulogu u sklapanju istorijskog sporazuma između Rusije i Kine.',

  image:
    '/static/images/srbin-koji-je-sluzio-petru-velikom.jpg',

  date: '2026-11-08',
},    
{
  href: '/vesti/ruski-monah-koji-je-promenio-srpsku-istoriju',
  slug: 'ruski-monah-koji-je-promenio-srpsku-istoriju',

  category:
    language === 'ru'
      ? 'История - 07.11.2026.'
      : script === 'cyr'
        ? 'Историја - 07.11.2026.'
        : 'Istorija - 07.11.2026.',

  title:
    language === 'ru'
      ? 'РУССКИЙ МОНАХ, ИЗМЕНИВШИЙ СЕРБСКУЮ ИСТОРИЮ — КАК НАЧИНАЛИСЬ СВЯЗИ ДВУХ НАРОДОВ'
      : script === 'cyr'
        ? 'РУСКИ МОНАХ КОЈИ ЈЕ ПРОМЕНИО СРПСКУ ИСТОРИЈУ — КАКО ЈЕ ПОЧЕЛА ВЕЗА ДВА НАРОДА'
        : 'RUSKI MONAH KOJI JE PROMENIO SRPSKU ISTORIJU — KAKO JE POČELA VEZA DVA NARODA',

  excerpt:
    language === 'ru'
      ? 'Более восьми веков назад встреча юного Растко Неманича с афонским монахом стала началом его духовного пути. История святого Саввы и первых сербско-русских связей.'
      : script === 'cyr'
        ? 'Пре више од осам векова сусрет младог Растка Немањића са светогорским монахом означио је почетак његовог духовног пута. Прича о Светом Сави и првим српско-руским везама.'
        : 'Pre više od osam vekova susret mladog Rastka Nemanjića sa svetogorskim monahom označio je početak njegovog duhovnog puta. Priča o Svetom Savi i prvim srpsko-ruskim vezama.',

  image:
    '/static/images/ruski-monah-koji-je-promenio-srpsku-istoriju.jpg',

  date: '2026-11-07',
},
    {
      href: '/vesti/istok-klub-stigao-u-novi-sad',
      slug: 'istok-klub-stigao-u-novi-sad',
      category:
        language === 'ru'
          ? 'Новости - 05.11.2026.'
          : script === 'cyr'
            ? 'Вести - 05.11.2026.'
            : 'Vesti - 05.11.2026.',
      title:
        language === 'ru'
          ? 'В Нови-Саде открылось новое место для встреч — «Исток клуб»'
          : script === 'cyr'
            ? 'Нови Сад богатији за ново место сусрета – отворен „Исток клуб“'
            : 'Novi Sad bogatiji za novo mesto susreta – otvoren „Istok klub“',
      excerpt:
        language === 'ru'
          ? 'По адресу Максима Горког, 2а, в Нови-Саде открылся «Исток клуб» — новое место для хорошего кофе, приятной атмосферы и общения.'
          : script === 'cyr'
            ? 'На адреси Максима Горког 2а у Новом Саду отворен је „Исток клуб“, ново место за добру кафу, пријатну атмосферу и дружење.'
            : 'Na adresi Maksima Gorkog 2a u Novom Sadu otvoren je „Istok klub“, novo mesto za dobru kafu, prijatnu atmosferu i druženje.',
      image: '/static/images/istok-klub-stigao-u-novi-sad.jpg',
      date: '2026-11-05',
    },
    {
      href: '/vesti/mladi-istrazivaci-iz-srbije-dobili-priliku-da-predstave-svoje-radove-u-rusiji',
      category:
        language === 'ru'
          ? 'Новости - 04.11.2026.'
          : script === 'cyr'
            ? 'Вести - 04.11.2026.'
            : 'Vesti - 04.11.2026.',
      title:
        language === 'ru'
          ? 'Молодые исследователи из Сербии — международный научный конкурс в России'
          : script === 'cyr'
            ? 'Млади истраживачи из Србије – отворен међународни научни конкурс у Русији'
            : 'Mladi istraživači iz Srbije – otvoren međunarodni naučni konkurs u Rusiji',
      excerpt:
        language === 'ru'
          ? 'Центр геостратегических исследований приглашает молодых политологов и исследователей из Сербии принять участие в международном научном конкурсе в России. Приём заявок — с 10 ноября по 10 декабря 2026 года.'
          : script === 'cyr'
            ? 'Центар за геостратешке студије позива младе политикологе и истраживаче из Србије да учествују на међународном научном конкурсу у Русији. Пријаве трају од 10. новембра до 10. децембра 2026.'
            : 'Centar za geostrateške studije poziva mlade politikologe i istraživače iz Srbije da učestvuju na međunarodnom naučnom konkursu u Rusiji. Prijave traju od 10. novembra do 10. decembra 2026.',
      image: '/static/images/mladi-istrazivaci.jpg',
      date: '2026-11-04',
    },
    {
      href: '/vesti/razgovori-u-istoku-004-mica-zivojinovic',
      category:
        language === 'ru'
          ? 'Новости - 03.11.2026.'
          : script === 'cyr'
            ? 'Вести - 03.11.2026.'
            : 'Vesti - 03.11.2026.',
      title:
        language === 'ru'
          ? 'РАЗГОВОРЫ В ИСТОКЕ 004 – Мича Живоинович о Драже Михайловиче'
          : script === 'cyr'
            ? 'РАЗГОВОРИ У ИСТОКУ 004 – Мића Живојиновић о Дражи Михаиловићу'
            : 'RAZGOVORI U ISTOKU 004 – Mića Živojinović o Draži Mihailoviću',
      excerpt:
        language === 'ru'
          ? 'Полковник, профессор, доктор Мича Живоинович рассказывает о Драже Михайловиче, советских архивах, Николе Калабиче, британских спецслужбах и процессе 1946 года.'
          : script === 'cyr'
            ? 'Пуковник проф. др Мића Живојиновић о Дражи Михаиловићу, совјетским архивима, Николи Калабићу, британским службама и суђењу 1946. године.'
            : 'Pukovnik prof. dr Mića Živojinović o Draži Mihailoviću, sovjetskim arhivima, Nikoli Kalabiću, britanskim službama i suđenju 1946. godine.',
      image: '/static/images/razgovori-u-istoku-004-mica-zivojinovic.jpg',
      date: '2026-11-03',
    },
{
  href: '/vesti/teska-sudbina-nikole-simica-nakon-crkvenog-postupka',
  slug: 'teska-sudbina-nikole-simica-nakon-crkvenog-postupka',

  category:
    language === 'ru'
      ? 'Новости - 31.10.2026.'
      : script === 'cyr'
        ? 'Вести - 31.10.2026.'
        : 'Vesti - 31.10.2026.',

  title:
    language === 'ru'
      ? 'ОТ АЛТАРЯ ДО СТРОЙКИ НА ЧУЖБИНЕ: ТЯЖЁЛАЯ СУДЬБА НИКОЛЫ СИМИЧА'
      : script === 'cyr'
        ? 'ОД ОЛТАРА ДО ГРАЂЕВИНЕ У ТУЂИНИ: ТЕШКА СУДБИНА НИКОЛЕ СИМИЋА'
        : 'OD OLTARA DO GRAĐEVINE U TUĐINI: TEŠKA SUDBINA NIKOLE SIMIĆA',

  excerpt:
    language === 'ru'
      ? 'После церковного разбирательства и лишения священного сана Никола Симич, согласно имеющимся сведениям, работает на стройке за границей, чтобы содержать супругу и троих детей. Его история поднимает вопросы о церковной дисциплине, свободе совести и милосердии.'
      : script === 'cyr'
        ? 'Након црквеног поступка и лишења свештеничког чина, Никола Симић, према доступним наводима, ради на грађевини у иностранству како би издржавао супругу и троје деце. Његова судбина отвара питања црквене дисциплине, слободе савести и милосрђа.'
        : 'Nakon crkvenog postupka i lišenja svešteničkog čina, Nikola Simić, prema dostupnim navodima, radi na građevini u inostranstvu kako bi izdržavao suprugu i troje dece. Njegova sudbina otvara pitanja crkvene discipline, slobode savesti i milosrđa.',

  image: '/static/images/nikola-simic.jpg',
},
{
  href: '/vesti/mica-zivojinovic-o-drazi-mihajlovicu',
  slug: 'mica-zivojinovic-o-drazi-mihajlovicu',

  category:
    language === 'ru'
      ? 'Новости - 29.10.2026.'
      : script === 'cyr'
        ? 'Вести - 29.10.2026.'
        : 'Vesti - 29.10.2026.',

  title:
    language === 'ru'
      ? 'МИЧА ЖИВОИНОВИЧ — ТАЙНЫ О ДРАЖЕ МИХАЙЛОВИЧЕ, О КОТОРЫХ ОБЩЕСТВЕННОСТЬ НЕ СЛЫШАЛА'
      : script === 'cyr'
        ? 'МИЋА ЖИВОЈИНОВИЋ — ТАЈНЕ О ДРАЖИ МИХАИЛОВИЋУ КОЈЕ ЈАВНОСТ ДО САДА НИЈЕ ЧУЛА'
        : 'MIĆA ŽIVOJINOVIĆ — TAJNE O DRAŽI MIHAILOVIĆU KOJE JAVNOST DO SADA NIJE ČULA',

  excerpt:
    language === 'ru'
      ? 'Мича Живоинович в новом выпуске подкаста «Разговоры на Востоке» обещает раскрыть ранее не обнародованные сведения о генерале Драже Михайловиче. Какие тайны хранит история?'
      : script === 'cyr'
        ? 'Мића Живојиновић у новој епизоди подкаста „Разговори у Истоку“ најављује до сада јавно неизнета сазнања о генералу Дражи Михаиловићу. Које тајне крије историја?'
        : 'Mića Živojinović u novoj epizodi podkasta „Razgovori u Istoku“ najavljuje do sada javno neizneta saznanja o generalu Draži Mihailoviću. Koje tajne krije istorija?',

  image:
    '/static/images/mica-zivojinovic-o-drazi-mihajlovicu.jpg',
},
{
  href: '/vesti/novak-djokovic-o-izborima-u-srbiji',
  slug: 'novak-djokovic-o-izborima-u-srbiji',

  category:
    language === 'ru'
      ? 'Новости - 28.10.2026.'
      : script === 'cyr'
        ? 'Вести - 28.10.2026.'
        : 'Vesti - 28.10.2026.',

  title:
    language === 'ru'
      ? 'НОВАК ДЖОКОВИЧ ПОСЛЕ ВЫБОРОВ В СЕРБИИ: «СТУДЕНТЫ ПРОБУДИЛИ В ЛЮДЯХ НАДЕЖДУ»'
      : script === 'cyr'
        ? 'НОВАК ЂОКОВИЋ НАКОН ИЗБОРА У СРБИЈИ: „СТУДЕНТИ СУ ПРОБУДИЛИ НАДУ У ЉУДИМА“'
        : 'NOVAK ĐOKOVIĆ NAKON IZBORA U SRBIJI: „STUDENTI SU PROBUDILI NADU U LJUDIMA“',

  excerpt:
    language === 'ru'
      ? 'Новак Джокович выразил удовлетворение победой студенческого списка на выборах в Сербии, отметив стойкость молодых людей и надежду на лучшее будущее страны.'
      : script === 'cyr'
        ? 'Новак Ђоковић изразио је задовољство победом Студентске листе на изборима у Србији, истичући истрајност младих и наду у бољу будућност земље.'
        : 'Novak Đoković izrazio je zadovoljstvo pobedom Studentske liste na izborima u Srbiji, ističući istrajnost mladih i nadu u bolju budućnost zemlje.',

  image: '/static/images/novak-djokovic.jpg',

  date: '2026-10-28',
},

{
  href: '/vesti/razgovori-u-istoku-003-marija-jovovic',
  slug: 'razgovori-u-istoku-003-marija-jovovic',

  category:
    language === 'ru'
      ? 'Новости - 26.10.2026.'
      : script === 'cyr'
        ? 'Вести - 26.10.2026.'
        : 'Vesti - 26.10.2026.',

  title:
    language === 'ru'
      ? 'РАЗГОВОРЫ В «ИСТОКЕ» | ЭПИЗОД 003 — МАРИЯ ЙОВОВИЧ'
      : script === 'cyr'
        ? 'РАЗГОВОРИ У ИСТОКУ | ЕПИЗОДА 003 — МАРИЈА ЈОВОВИЋ'
        : 'RAZGOVORI U ISTOKU | EPIZODA 003 — MARIJA JOVOVIĆ',

  excerpt:
    language === 'ru'
      ? 'Мария Йовович, дочь Благоя Йововича, рассказывает о жизни своего отца, покушении на Анте Павелича, семейной истории в Аргентине и наследии, которое десятилетиями оставалось малоизвестным широкой общественности.'
      : script === 'cyr'
        ? 'Марија Јововић, ћерка Благоја Јововића, открива мало познате детаље о животу свог оца, атентату на Анту Павелића, породичној историји у Аргентини и наслеђу које је оставило дубок траг.'
        : 'Marija Jovović, ćerka Blagoja Jovovića, otkriva malo poznate detalje o životu svog oca, atentatu na Antu Pavelića, porodičnoj istoriji u Argentini i nasleđu koje je ostavilo dubok trag.',

  image:
    '/static/images/razgovori-u-istoku-003-marija-jovovic.jpg',

  imageAlt:
    language === 'ru'
      ? 'Мария Йовович — Разговоры в Истоке, выпуск 003'
      : script === 'cyr'
        ? 'Марија Јововић — Разговори у Истоку, епизода 003'
        : 'Marija Jovović — Razgovori u Istoku, epizoda 003',
},
{
  href: '/vesti/marija-jovovic-razgovori-u-istoku-price-koje-do-sada-niste-culi',
  slug: 'marija-jovovic-razgovori-u-istoku-price-koje-do-sada-niste-culi',

  category:
    language === 'ru'
      ? 'Новости - 26.10.2026.'
      : script === 'cyr'
        ? 'Вести - 26.10.2026.'
        : 'Vesti - 26.10.2026.',

  title:
    language === 'ru'
      ? 'МАРИЯ ЙОВОВИЧ В «РАЗГОВОРАХ В ИСТОКЕ» — НЕРАССКАЗАННЫЕ ИСТОРИИ'
      : script === 'cyr'
        ? 'МАРИЈА ЈОВОВИЋ У „РАЗГОВОРИМА У ИСТОКУ“ – ПРИЧЕ КОЈЕ ДО САДА НИСТЕ ЧУЛИ'
        : 'MARIJA JOVOVIĆ U „RAZGOVORIMA U ISTOKU“ – PRIČE KOJE DO SADA NISTE ČULI',

  excerpt:
    language === 'ru'
      ? 'Мария Йовович, дочь Благоя Йововича, делится ранее нерассказанными историями о своём отце, семейной истории и наследии в подкасте «Разговоры в Истоке».'
      : script === 'cyr'
        ? 'Марија Јововић, ћерка Благоја Јововића, открива неиспричане приче о свом оцу, породичној историји и наслеђу у подкасту „Разговори у Истоку“.'
        : 'Marija Jovović, ćerka Blagoja Jovovića, otkriva neispričane priče o svom ocu, porodičnoj istoriji i nasleđu u podkastu „Razgovori u Istoku“.',

  image: '/static/images/istina-o-blagoju-jovovicu.jpg',
},
    
{
  href: '/vesti/novi-sad-je-sinoc-disao-slobodu-ponovo-ce-procvetati-bozur',
  slug: 'novi-sad-je-sinoc-disao-slobodu-ponovo-ce-procvetati-bozur',

  category:
    language === 'ru'
      ? 'Новости - 26.10.2026.'
      : script === 'cyr'
        ? 'Вести - 26.10.2026.'
        : 'Vesti - 26.10.2026.',

  title:
    language === 'ru'
      ? 'НОВИ-САД ВЧЕРА ДЫШАЛ СВОБОДОЙ — И ВНОВЬ РАСЦВЕТЁТ ПИОН'
      : script === 'cyr'
        ? 'НОВИ САД ЈЕ СИНОЋ ДИСАО СЛОБОДУ – ПОНОВО ЋЕ ПРОЦВЕТАТИ БОЖУР'
        : 'NOVI SAD JE SINOĆ DISAO SLOBODU – PONOVO ĆE PROCVETATI BOŽUR',

  excerpt:
    language === 'ru'
      ? 'Площадь Свободы в Нови-Саде наполнилась песнями, сербскими флагами и радостью по случаю победы Студенческого списка. Шестнадцать минут молчания были посвящены памяти погибших при обрушении навеса железнодорожного вокзала.'
      : script === 'cyr'
        ? 'Трг слободе у Новом Саду био је испуњен песмом, српским заставама и радошћу поводом победе Студентске листе. Шеснаест минута тишине посвећено је жртвама пада надстрешнице.'
        : 'Trg slobode u Novom Sadu bio je ispunjen pesmom, srpskim zastavama i radošću povodom pobede Studentske liste. Šesnaest minuta tišine posvećeno je žrtvama pada nadstrešnice.',

  image: '/static/images/srbija-je-slobodna.jpg',
},
{
  href: '/vesti/srbija-je-slobodna-studenska-lista-odnela-pobedu',
  slug: 'srbija-je-slobodna-studenska-lista-odnela-pobedu',

  category:
    language === 'ru'
      ? 'Новости - 25.10.2026.'
      : script === 'cyr'
        ? 'Вести - 25.10.2026.'
        : 'Vesti - 25.10.2026.',

  title:
    language === 'ru'
      ? 'СТУДЕНЧЕСКИЙ СПИСОК ПОБЕДИЛ НА ВЫБОРАХ В СЕРБИИ — ВУЧИЧ ПРИЗНАЛ ПОРАЖЕНИЕ'
      : script === 'cyr'
        ? 'СТУДЕНТСКА ЛИСТА ПОБЕДИЛА НА ИЗБОРИМА У СРБИЈИ – ВУЧИЋ ПРИЗНАО ПОРАЗ'
        : 'STUDENTSKA LISTA POBEDILA NA IZBORIMA U SRBIJI – VUČIĆ PRIZNAO PORAZ',

  excerpt:
    language === 'ru'
      ? 'Студенческий список одержал победу на парламентских выборах в Сербии, получив около 52% голосов по первым прогнозам CeSID. Александар Вучич признал поражение.'
      : script === 'cyr'
        ? 'Студентска листа победила је на парламентарним изборима у Србији, освојивши око 52 одсто гласова према првим пројекцијама ЦеСИД-а. Александар Вучић признао је пораз.'
        : 'Studentska lista pobedila je na parlamentarnim izborima u Srbiji, osvojivši oko 52 odsto glasova prema prvim projekcijama CeSID-a. Aleksandar Vučić priznao je poraz.',

  image: '/static/images/studentska-lista-odnela-pobedu.jpg',
},
{
  href: '/vesti/intervju-u-istoku-mirko-poledica',
  slug: 'intervju-u-istoku-mirko-poledica',

  category:
    language === 'ru'
      ? 'Новости - 24.10.2026.'
      : script === 'cyr'
        ? 'Вести - 24.10.2026.'
        : 'Vesti - 24.10.2026.',

  title:
    language === 'ru'
      ? 'ИНТЕРВЬЮ В «ИСТОКЕ» | МИРКО ПОЛЕДИЦА — СОСТОЯНИЕ СЕРБСКОГО ФУТБОЛА'
      : script === 'cyr'
        ? 'ИНТЕРВЈУ У ИСТОКУ | МИРКО ПОЛЕДИЦА – СТАЊЕ У СРПСКОМ ФУДБАЛУ'
        : 'INTERVJU U ISTOKU | MIRKO POLEDICA – STANJE U SRPSKOM FUDBALU',

  excerpt:
    language === 'ru'
      ? 'Мирко Поледица, председатель Профсоюза профессиональных футболистов «Независимость», рассказывает о состоянии сербского футбола, правах игроков и проблемах футбольной системы.'
      : script === 'cyr'
        ? 'Мирко Поледица, председник Синдиката професионалних фудбалера „Независност“, говори о стању у српском фудбалу, правима играча и проблемима фудбалског система.'
        : 'Mirko Poledica, predsednik Sindikata profesionalnih fudbalera „Nezavisnost“, govori o stanju u srpskom fudbalu, pravima igrača i problemima fudbalskog sistema.',

  image: '/static/images/mirko-poledica.jpg',
},
{
  href: '/vesti/istok-info-pult-i-srpsko-ruski-centar-majak-ozvanicili-saradnju',

  slug: 'istok-info-pult-i-srpsko-ruski-centar-majak-ozvanicili-saradnju',

  category:
    language === 'ru'
      ? 'Новости - 23.10.2026.'
      : script === 'cyr'
        ? 'Вести - 23.10.2026.'
        : 'Vesti - 23.10.2026.',

  title:
    language === 'ru'
      ? '«ИСТОК ИНФО ПУЛТ» И СЕРБСКО-РУССКИЙ ЦЕНТР «МАЯК» ОФИЦИАЛЬНО ЗАКРЕПИЛИ СОТРУДНИЧЕСТВО'
      : script === 'cyr'
        ? 'ИСТОК ИНФО ПУЛТ И СРПСКО-РУСКИ ЦЕНТАР „МАЈАК“ ОЗВАНИЧИЛИ САРАДЊУ'
        : 'ISTOK INFO PULT I SRPSKO-RUSKI CENTAR „MAJAK“ OZVANIČILI SARADNJU',

  excerpt:
    language === 'ru'
      ? '«Исток Инфо Пулт» и Сербско-русский центр «Маяк» подписали протокол о сотрудничестве, открыв новые возможности для совместных культурных проектов, сохранения традиций и укрепления сербско-русской дружбы.'
      : script === 'cyr'
        ? 'Исток Инфо Пулт и Српско-руски центар „Мајак“ потписали су протокол о сарадњи, отварајући нове могућности за заједничке културне пројекте, очување традиције и јачање српско-руског пријатељства.'
        : 'Istok Info Pult i Srpsko-ruski centar „Majak“ potpisali su protokol o saradnji, otvarajući nove mogućnosti za zajedničke kulturne projekte, očuvanje tradicije i jačanje srpsko-ruskog prijateljstva.',

  image: '/static/images/potpisan-protokol-o-saradnji.jpeg',
},

{
  href: '/vesti/zaboravljena-cast-iz-1941',
  slug: 'zaboravljena-cast-iz-1941',

  category:
    language === 'ru'
      ? 'Новости - 23.10.2026.'
      : script === 'cyr'
        ? 'Вести - 23.10.2026.'
        : 'Vesti - 23.10.2026.',

  title:
    language === 'ru'
      ? 'ВЕНГЕРСКИЙ ПРЕМЬЕР, ЗАЩИТИВШИЙ ДАННОЕ СЛОВО ЦЕНОЙ ЖИЗНИ'
      : script === 'cyr'
        ? 'МАЂАРСКИ ПРЕМИЈЕР КОЈИ ЈЕ ЖИВОТОМ БРАНИО ДАТУ РЕЧ'
        : 'MAĐARSKI PREMIJER KOJI JE ŽIVOTOM BRANIO DATU REČ',

  excerpt:
    language === 'ru'
      ? 'История о чести, верности слову и жертве. Премьер-министр Венгрии Пал Телеки покончил с собой 3 апреля 1941 года, столкнувшись с решением своей страны нарушить Договор о вечной дружбе с Королевством Югославия.'
      : script === 'cyr'
        ? 'Прича о части, датој речи и жртви. Мађарски премијер Пал Телеки одузео је себи живот 3. априла 1941. године, суочен са одлуком своје земље да прекрши Споразум о вечном пријатељству са Краљевином Југославијом.'
        : 'Priča o časti, datoj reči i žrtvi. Mađarski premijer Pal Teleki oduzeo je sebi život 3. aprila 1941. godine, suočen sa odlukom svoje zemlje da prekrši Sporazum o večnom prijateljstvu sa Kraljevinom Jugoslavijom.',

  image: '/static/images/zaboravljena-cast-iz-1941.jpg',
},
{
  href: '/vesti/razgovori-u-istoku-gost-marija-jovovic',
  slug: 'razgovori-u-istoku-gost-marija-jovovic',

  category:
    language === 'ru'
      ? 'Новости - 22.10.2026.'
      : script === 'cyr'
        ? 'Вести - 22.10.2026.'
        : 'Vesti - 22.10.2026.',

  title:
    language === 'ru'
      ? 'РАЗГОВОРЫ В «ИСТОКЕ» | ЭПИЗОД 003 — МАРИЯ ЙОВОВИЧ'
      : script === 'cyr'
        ? 'РАЗГОВОРИ У ИСТОКУ | ЕПИЗОДА 003 — МАРИЈА ЈОВОВИЋ'
        : 'RAZGOVORI U ISTOKU | EPIZODA 003 — MARIJA JOVOVIĆ',

  excerpt:
    language === 'ru'
      ? 'В третьем выпуске подкаста «Разговоры в Истоке» нашей гостьей станет Мария Йовович, дочь Благое Йововича. Мы поговорим о её книге, жизни и историческом наследии отца, сохранении семейной памяти, а также о чести, ответственности и значении фамилии Йовович.'
      : script === 'cyr'
        ? 'У трећој епизоди подкаста „Разговори у Истоку“ угостићемо Марију Јововић, ћерку Благоја Јововића. Разговараћемо о њеној књизи, животу и историјском наслеђу њеног оца, очувању породичног сећања, као и о части, одговорности и тежини коју носи презиме Јововић.'
        : 'U trećoj epizodi podkasta „Razgovori u Istoku“ ugostićemo Mariju Jovović, ćerku Blagoja Jovovića. Razgovaraćemo o njenoj knjizi, životu i istorijskom nasleđu njenog oca, očuvanju porodičnog sećanja, kao i o časti, odgovornosti i težini koju nosi prezime Jovović.',

  image: '/static/images/marija-jovovic.jpeg',
},
{
  href: '/vesti/razgovori-u-istoku-002',
  slug: 'razgovori-u-istoku-002',

  category:
    language === 'ru'
      ? 'Новости - 21.10.2026.'
      : script === 'cyr'
        ? 'Вести - 21.10.2026.'
        : 'Vesti - 21.10.2026.',

  title:
    language === 'ru'
      ? 'РАЗГОВОРЫ В «ИСТОКЕ» | ЭПИЗОД 002 — КАРЛО ДУЛОВИЧ И МИЛАН ГЛАМОЧАНИН'
      : script === 'cyr'
        ? 'РАЗГОВОРИ У ИСТОКУ | ЕПИЗОДА 002 — КАРЛО ДУЛОВИЋ И МИЛАН ГЛАМОЧАНИН'
        : 'RAZGOVORI U ISTOKU | EPIZODA 002 — KARLO DULOVIĆ I MILAN GLAMOČANIN',

  excerpt:
    language === 'ru'
      ? 'Во втором выпуске подкаста «Разговоры в Истоке» Карло Дулович и Милан Гламочанин рассказывают о секретной разведывательной операции 1987 года в Швейцарии, документах, связанных с планами по развалу Югославии, и последствиях, с которыми столкнулись участники операции.'
      : script === 'cyr'
        ? 'У другој епизоди подкаста „Разговори у Истоку“ Карло Дуловић и Милан Гламочанин откривају детаље тајне обавештајне операције из 1987. године у Швајцарској, говоре о документима који су, према њиховим сведочењима, указивали на планове за разбијање Југославије, као и о последицама које су учесници операције трпели.'
        : 'U drugoj epizodi podkasta „Razgovori u Istoku“ Karlo Dulović i Milan Glamočanin otkrivaju detalje tajne obaveštajne operacije iz 1987. godine u Švajcarskoj, govore o dokumentima koji su, prema njihovim svedočenjima, ukazivali na planove za razbijanje Jugoslavije, kao i o posledicama koje su učesnici operacije trpeli.',

  image: '/static/images/razgovori-u-istoku-002.jpeg',
},

{
  href: '/vesti/razgovori-u-istoku',
  slug: 'razgovori-u-istoku',

  category:
    language === 'ru'
      ? 'Новости - 21.10.2026.'
      : script === 'cyr'
        ? 'Вести - 21.10.2026.'
        : 'Vesti - 21.10.2026.',

  title:
    language === 'ru'
      ? 'ДРАГАНА ТРИФКОВИЧ — ПЕРВАЯ ГОСТЬЯ ПОДКАСТА «РАЗГОВОРЫ НА ВОСТОКЕ»'
      : script === 'cyr'
        ? 'ДРАГАНА ТРИФКОВИЋ ПРВА ГОШЋА ПОДКАСТА „РАЗГОВОРИ У ИСТОКУ“'
        : 'DRAGANA TRIFKOVIĆ PRVA GOŠĆA PODKASTA „RAZGOVORI U ISTOKU“',

  excerpt:
    language === 'ru'
      ? 'Клуб «Исток» в Нови-Саде открыл новую главу своей деятельности первым выпуском подкаста «Разговоры на Востоке». Первой гостьей стала Драгана Трифкович, с которой мы обсудили геополитику, международные отношения и вызовы современного мира.'
      : script === 'cyr'
        ? 'Исток клуб у Новом Саду започео је ново поглавље свог рада првом епизодом подкаста „Разговори у Истоку“. Прва гошћа била је Драгана Трифковић, са којом смо разговарали о геополитици, међународним односима и изазовима савременог света.'
        : 'Istok klub u Novom Sadu započeo je novo poglavlje svog rada prvom epizodom podkasta „Razgovori u Istoku“. Prva gošća bila je Dragana Trifković, sa kojom smo razgovarali o geopolitici, međunarodnim odnosima i izazovima savremenog sveta.',

  image: '/static/images/dragana-trifkovic.jpeg',
},

{
  href: '/vesti/madjarski-premijer-izvrsio-samoubistvo-i-time-usao-u-legendu',
  slug: 'madjarski-premijer-izvrsio-samoubistvo-i-time-usao-u-legendu',

  category:
    language === 'ru'
      ? 'Новости - 20.10.2026.'
      : script === 'cyr'
        ? 'Вести - 20.10.2026.'
        : 'Vesti - 20.10.2026.',

  title:
    language === 'ru'
      ? 'ВЕНГЕРСКИЙ ПРЕМЬЕР-МИНИСТР ПОКОНЧИЛ С СОБОЙ И ТЕМ САМЫМ ВОШЁЛ В ЛЕГЕНДУ'
      : script === 'cyr'
        ? 'МАЂАРСКИ ПРЕМИЈЕР ИЗВРШИО САМОУБИСТВО И ТИМЕ УШАО У ЛЕГЕНДУ'
        : 'MAĐARSKI PREMIJER IZVRŠIO SAMOUBISTVO I TIME UŠAO U LEGENDU',

  excerpt:
    language === 'ru'
      ? '3 апреля 1941 года премьер-министр Венгрии Пал Телеки покончил с собой, столкнувшись с требованием Гитлера участвовать в нападении на Югославию и нарушить договор о вечной дружбе.'
      : script === 'cyr'
        ? 'Мађарски премијер Пал Телеки одузео је себи живот 3. априла 1941. године, суочен са Хитлеровим захтевом да Мађарска учествује у нападу на Југославију и погази уговор о вечном пријатељству.'
        : 'Mađarski premijer Pal Teleki oduzeo je sebi život 3. aprila 1941. godine, suočen sa Hitlerovim zahtevom da Mađarska učestvuje u napadu na Jugoslaviju i pogazi ugovor o večnom prijateljstvu.',

  image: '/static/images/pal-teleki.jpg',
},
{
  href: '/vesti/istok-klub-stize-u-novi-sad',
  slug: 'istok-klub-stize-u-novi-sad',

  category:
    language === 'ru'
      ? 'Новости - 12.10.2026.'
      : script === 'cyr'
        ? 'Вести - 12.10.2026.'
        : 'Vesti - 12.10.2026.',

  title:
    language === 'ru'
      ? 'ИСТОК КЛУБ ОТКРЫВАЕТСЯ В НОВИ-САДЕ – БОЛЬШЕ, ЧЕМ КОФЕ, БОЛЬШЕ, ЧЕМ ОБЩЕНИЕ!'
      : script === 'cyr'
        ? 'ИСТОК КЛУБ СТИЖЕ У НОВИ САД – ВИШЕ ОД КАФЕ, ВИШЕ ОД ДРУЖЕЊА!'
        : 'ISTOK KLUB STIŽE U NOVI SAD – VIŠE OD KAFE, VIŠE OD DRUŽENJA!',

  excerpt:
    language === 'ru'
      ? 'Скоро в Нови-Саде по адресу Максима Горького, 2А откроется ИСТОК КЛУБ – место встреч, культуры и общения. Превосходный кофе, подкасты, викторины, караоке и незабываемая атмосфера!'
      : script === 'cyr'
        ? 'Нови Сад ускоро добија ново место сусрета, културе и дружења! ИСТОК КЛУБ на адреси Максима Горког 2А доноси врхунску кафу, подкасте, квизове, караоке и незаборавну атмосферу!'
        : 'Novi Sad uskoro dobija novo mesto susreta, kulture i druženja! ISTOK KLUB na adresi Maksima Gorkog 2A donosi vrhunsku kafu, podkaste, kvizove, karaoke i nezaboravnu atmosferu!',

  image: '/static/images/istok-klub.jpg',
},
{
  href: '/vesti/vas-proizvod-na-putu-ka-rusiji',
  slug: 'vas-proizvod-na-putu-ka-rusiji',

  category:
    language === 'ru'
      ? 'Новости - 22.05.2026.'
      : script === 'cyr'
        ? 'Вести - 22.05.2026.'
        : 'Vesti - 22.05.2026.',

  title:
    language === 'ru'
      ? 'ВАШ ПРОДУКТ НА ПУТИ В РОССИЮ — ОТКРЫТ КОНКУРС ДЛЯ БИЗНЕСА И ИНОВАТОРОВ'
      : script === 'cyr'
        ? 'ВАШ ПРОИЗВОД НА ПУТУ КА РУСИЈИ — ОТВОРЕН КОНКУРС ЗА БИЗНИС И ИНОВАТОРЕ'
        : 'VAŠ PROIZVOD NA PUTU KA RUSIJI — OTVOREN KONKURS ZA BIZNIS I INOVATORE',

  excerpt:
    language === 'ru'
      ? 'Открыт конкурс для компаний, стартапов и частных лиц, желающих представить свои продукты и идеи партнёрам из России и выйти на новое рынок.'
      : script === 'cyr'
        ? 'Отворен је конкурс за компаније, стартапове и појединце који желе да представе своје производе и идеје партнерима из Русије и изађу на ново тржиште.'
        : 'Otvoren je konkurs za kompanije, startapove i pojedince koji žele da predstave svoje proizvode i ideje partnerima iz Rusije i izađu na novo tržište.',

  image: '/static/images/saradnja-sa-rusijom.jpeg',
},
{
  href: '/vesti/otkazan-humanitarni-dogadjaj-u-kuli',
  slug: 'otkazan-humanitarni-dogadjaj-u-kuli',

  category:
    language === 'ru'
      ? 'Новости - 26.08.2026.'
      : script === 'cyr'
        ? 'Вести - 26.08.2026.'
        : 'Vesti - 26.08.2026.',

  title:
    language === 'ru'
      ? 'В КУЛЕ ОТМЕНЕНО ГУМАНИТАРНОЕ МЕРОПРИЯТИЕ В ПОДДЕРЖКУ КОСОВО И МЕТОХИИ'
      : script === 'cyr'
        ? 'ОТКАЗАН ХУМАНИТАРНИ ДОГАЂАЈ У КУЛИ ЗА КОСОВО И МЕТОХИЈУ'
        : 'OTKAZAN HUMANITARNI DOGAĐAJ U KULI ZA KOSOVO I METOHIJU',

  excerpt:
    language === 'ru'
      ? 'Полиция разрешила — муниципальные власти запретили! Гуманитарное мероприятие по сбору помощи для сербских детей в Косово и Метохии отменено всего за четыре дня до его проведения.'
      : script === 'cyr'
        ? 'Полиција одобрила — Општина забранила! Хуманитарни догађај за прикупљање помоћи за српску децу на Косову и Метохији отказан је свега четири дана пред одржавање.'
        : 'Policija odobrila — Opština zabranila! Humanitarni događaj za prikupljanje pomoći za srpsku decu na Kosovu i Metohiji otkazan je svega četiri dana pred održavanje.',

  image: '/static/images/saopstenje.jpg',
},
{
  href: '/vesti/vece-za-kosovo-i-metohiju',
  slug: 'vece-za-kosovo-i-metohiju',

  category:
    language === 'ru'
      ? 'Новости - 18.08.2026.'
      : script === 'cyr'
        ? 'Вести - 18.08.2026.'
        : 'Vesti - 18.08.2026.',

  title:
    language === 'ru'
      ? 'ВЕЧЕР, ПОСВЯЩЁННЫЙ КОСОВО И МЕТОХИИ В КУЛЕ — МУЗЫКА, ИСТОРИЯ И МИЛОСЕРДИЕ В ОДНОМ МЕСТЕ'
      : script === 'cyr'
        ? 'ВЕЧЕ ЗА КОСОВО И МЕТОХИЈУ У КУЛИ — ПЕСМА, ИСТОРИЈА И ХУМАНОСТ НА ЈЕДНОМ МЕСТУ'
        : 'VEČE ZA KOSOVO I METOHIJU U KULI — PESMA, ISTORIJA I HUMANOST NA JEDNOM MESTU',

  excerpt:
    language === 'ru'
      ? '29 августа 2026 года на открытых бассейнах города Кула состоится особый вечер, посвящённый Косово и Метохии, сербской истории, культуре и милосердию. Начало программы — в 15:00.'
      : script === 'cyr'
        ? 'На отвореним базенима у Кули 29. августа 2026. године биће одржано посебно вече посвећено Косову и Метохији, српској историји, култури и хуманости. Почетак програма је у 15 часова.'
        : 'Na otvorenim bazenima u Kuli 29. avgusta 2026. godine biće održano posebno veče posvećeno Kosovu i Metohiji, srpskoj istoriji, kulturi i humanosti. Početak programa je u 15 časova.',

  image: '/static/images/kosovo-i-metohija.jpg',
},
{
  href: '/vesti/odlazi-zelenski',
  slug: 'odlazi-zelenski',

  category:
    language === 'ru'
      ? 'Новости - 12.08.2026.'
      : script === 'cyr'
        ? 'Вести - 12.08.2026.'
        : 'Vesti - 12.08.2026.',

  title:
    language === 'ru'
      ? 'УХОДИ, ЗЕЛЕНСКИЙ: КАК В БЕЛГРАДЕ ВСТРЕТИЛИ КОРТЕЖ УКРАИНСКОГО ПРЕЗИДЕНТА'
      : script === 'cyr'
        ? 'ОДЛАЗИ, ЗЕЛЕНСКИ: КАКО ЈЕ У БЕОГРАДУ ДОЧЕКАНА КОЛОНА УКРАЈИНСКОГ ПРЕДСЕДНИКА'
        : 'ODLAZI, ZELENSKI: KAKO JE U BEOGRADU DOČEKANA KOLONA UKRAJINSKOG PREDSEDNIKA',

  excerpt:
    language === 'ru'
      ? 'Активисты движения «Выбор Наш!» встретили кортеж Владимира Зеленского в Белграде баннерами с призывом покинуть Сербию, а Дане Чанкович прокомментировал его визит и отношения Сербии и России.'
      : script === 'cyr'
        ? 'Активисти покрета „Избор Наш!“ дочекали су колону Владимира Зеленског у Београду транспарентима са поруком да напусти Србију, док је Дане Чанковић говорио о његовој посети и односима Србије и Русије.'
        : 'Aktivisti pokreta „Izbor Naš!“ dočekali su kolonu Vladimira Zelenskog u Beogradu transparentima sa porukom da napusti Srbiju, dok je Dane Čanković govorio o njegovoj poseti i odnosima Srbije i Rusije.',

  image: '/static/images/odlazi-zelenski.jpeg',
},
{
  href: '/vesti/ko-je-nacisticko-kopile-mihael-martens',
  slug: 'ko-je-nacisticko-kopile-mihael-martens',

  category:
    language === 'ru'
      ? 'Новости - 11.08.2026.'
      : script === 'cyr'
        ? 'Вести - 11.08.2026.'
        : 'Vesti - 11.08.2026.',

  title:
    language === 'ru'
      ? 'ПОСРЕДИ БЕЛГРАДА СПРОСИЛ, КАК «УБИТЬ БОЛЬШЕ РУССКИХ» — КТО ТАКОЙ МИХАЭЛЬ МАРТЕНС?'
      : script === 'cyr'
        ? 'УСРЕД БЕОГРАДА ПИТАО КАКО „УБИТИ ВИШЕ РУСА“ — КО ЈЕ МИХАЕЛ МАРТЕНС?'
        : 'USRED BEOGRADA PITAO KAKO „UBITI VIŠE RUSA“ — KO JE MIHAEL MARTENS?',

  excerpt:
    language === 'ru'
      ? 'Немецкий журналист Михаэль Мартенс вызвал бурные реакции после того, как в Белграде спросил, что европейцы могут сделать, чтобы помочь Украине «убить больше русских», уточнив затем — «больше российских солдат».'
      : script === 'cyr'
        ? 'Немачки новинар Михаел Мартенс изазвао је бурне реакције након што је у Београду питао шта Европљани могу да учине како би помогли Украјини да „убије више Руса“, а затим прецизирао — „више руских војника“.'
        : 'Nemački novinar Mihael Martens izazvao je burne reakcije nakon što je u Beogradu pitao šta Evropljani mogu da učine kako bi pomogli Ukrajini da „ubije više Rusa“, a zatim precizirao — „više ruskih vojnika“.',

  image: '/static/images/mihael-martens.jpeg',
},
{
  href: '/vesti/sest-godina-zajednicke-borbe',
  slug: 'sest-godina-zajednicke-borbe',

  category:
    language === 'ru'
      ? 'Новости - 04.08.2026.'
      : script === 'cyr'
        ? 'Вести - 04.08.2026.'
        : 'Vesti - 04.08.2026.',

  title:
    language === 'ru'
      ? 'СМОГЛО БЫ ПЕРВОЕ СЕРБСКОЕ ВОССТАНИЕ ВЫСТОЯТЬ БЕЗ РОССИИ? ШЕСТЬ ЛЕТ СОВМЕСТНОЙ БОРЬБЫ'
      : script === 'cyr'
        ? 'ДА ЛИ БИ ПРВИ СРПСКИ УСТАНАК ОПСТАО БЕЗ РУСИЈЕ? ШЕСТ ГОДИНА ЗАЈЕДНИЧКЕ БОРБЕ'
        : 'DA LI BI PRVI SRPSKI USTANAK OPSTAO BEZ RUSIJE? ŠEST GODINA ZAJEDNIČKE BORBE',

  excerpt:
    language === 'ru'
      ? 'Российская военная, дипломатическая и финансовая поддержка помогла сербским повстанцам продолжить борьбу против Османской империи. Совместные победы при Варварине, Лознице, Штубике и Малайнице навсегда связали историю двух народов.'
      : script === 'cyr'
        ? 'Руска војна, дипломатска и финансијска подршка помогла је српским устаницима да наставе борбу против Османског царства. Заједничке победе код Варварина, Лознице, Штубика и Малајнице заувек су повезале историју два народа.'
        : 'Ruska vojna, diplomatska i finansijska podrška pomogla je srpskim ustanicima da nastave borbu protiv Osmanskog carstva. Zajedničke pobede kod Varvarina, Loznice, Štubika i Malajnice zauvek su povezale istoriju dva naroda.',

  image: '/static/images/bratski-narod.jpg',
},
{
  href: '/vesti/vece-za-kosovo-i-metohiju-u-kuli',
  slug: 'vece-za-kosovo-i-metohiju-u-kuli',

  category:
    language === 'ru'
      ? 'Новости - 31.07.2026.'
      : script === 'cyr'
        ? 'Вести - 31.07.2026.'
        : 'Vesti - 31.07.2026.',

  title:
    language === 'ru'
      ? 'ВЕЧЕР, ПОСВЯЩЁННЫЙ КОСОВО И МЕТОХИИ В КУЛЕ — МУЗЫКА, ИСТОРИЯ И МИЛОСЕРДИЕ В ОДНОМ МЕСТЕ'
      : script === 'cyr'
        ? 'ВЕЧЕ ЗА КОСОВО И МЕТОХИЈУ У КУЛИ — ПЕСМА, ИСТОРИЈА И ХУМАНОСТ НА ЈЕДНОМ МЕСТУ'
        : 'VEČE ZA KOSOVO I METOHIJU U KULI — PESMA, ISTORIJA I HUMANOST NA JEDNOM MESTU',

  excerpt:
    language === 'ru'
      ? '29 августа 2026 года на открытых бассейнах города Кула состоится особый вечер, посвящённый Косово и Метохии, сербской истории, культуре и милосердию. Начало программы — в 15:00.'
      : script === 'cyr'
        ? 'На отвореним базенима у Кули 29. августа 2026. године биће одржано посебно вече посвећено Косову и Метохији, српској историји, култури и хуманости. Почетак програма је у 15 часова.'
        : 'Na otvorenim bazenima u Kuli 29. avgusta 2026. godine biće održano posebno veče posvećeno Kosovu i Metohiji, srpskoj istoriji, kulturi i humanosti. Početak programa je u 15 časova.',

  image: '/static/images/vece-za-kosovo.jpg',
},
{
  href: '/vesti/rusi-koji-su-gradili-novi-sad',
  slug: 'rusi-koji-su-gradili-novi-sad',

  category:
    language === 'ru'
      ? 'Новости - 30.07.2026.'
      : script === 'cyr'
        ? 'Вести - 30.07.2026.'
        : 'Vesti - 30.07.2026.',

  title:
    language === 'ru'
      ? 'ВЫ КАЖДЫЙ ДЕНЬ ПРОХОДИТЕ МИМО ЭТИХ ЗДАНИЙ, НО ПОЧТИ НИКТО НЕ ЗНАЕТ, ЧТО ИХ СПРОЕКТИРОВАЛИ РУССКИЕ, ПОТЕРЯВШИЕ СВОЮ РОДИНУ'
      : script === 'cyr'
        ? 'ШЕТАТЕ ПОРЕД ЊИХОВИХ ЗГРАДА СВАКИ ДАН, А ГОТОВО НИКО НЕ ЗНА ДА СУ ИХ ПРОЈЕКТОВАЛИ РУСИ КОЈИ СУ ИЗГУБИЛИ СВОЈУ ДОМОВИНУ'
        : 'ŠETATE PORED NJIHOVIH ZGRADA SVAKI DAN, A GOTOVO NIKO NE ZNA DA SU IH PROJEKTOVALI RUSI KOJI SU IZGUBILI SVOJU DOMOVINU',

  excerpt:
    language === 'ru'
      ? 'После Октябрьской революции тысячи русских эмигрантов нашли новый дом в Сербии. Их знания, культура и архитектура навсегда изменили облик Нового Сада.'
      : script === 'cyr'
        ? 'После Октобарске револуције хиљаде руских емиграната пронашле су нови дом у Србији. Њихово знање, култура и архитектура заувек су променили изглед Новог Сада.'
        : 'Posle Oktobarske revolucije hiljade ruskih emigranata pronašle su novi dom u Srbiji. Njihovo znanje, kultura i arhitektura zauvek su promenili izgled Novog Sada.',

  image: '/static/images/rusi-koji-su-gradili-novi-sad.jpg',
},
{
  href: '/vesti/dan-kada-se-srpska-zastava-zavijorila-iznad-bele-kuce',
  slug: 'dan-kada-se-srpska-zastava-zavijorila-iznad-bele-kuce',

  category:
    language === 'ru'
      ? 'Новости - 30.07.2026.'
      : script === 'cyr'
        ? 'Вести - 30.07.2026.'
        : 'Vesti - 30.07.2026.',

  title:
    language === 'ru'
      ? 'ДЕНЬ, КОГДА СЕРБСКИЙ ФЛАГ ПОДНЯЛСЯ НАД БЕЛЫМ ДОМОМ'
      : script === 'cyr'
        ? 'ДАН КАДА СЕ СРПСКА ЗАСТАВА ЗАВИЈОРИЛА ИЗНАД БЕЛЕ КУЋЕ'
        : 'DAN KADA SE SRPSKA ZASTAVA ZAVIJORILA IZNAD BELE KUĆE',

  excerpt:
    language === 'ru'
      ? '28 июля 1918 года в Соединённых Штатах был отмечен «Сербский день», а флаг Королевства Сербия был поднят над Белым домом в знак уважения к мужеству и жертвам сербского народа.'
      : script === 'cyr'
        ? 'Дана 28. јула 1918. године у Сједињеним Америчким Државама обележен је „Српски дан“, а застава Краљевине Србије подигнута је изнад Беле куће у знак поштовања према храбрости и жртвама српског народа.'
        : 'Dana 28. jula 1918. godine u Sjedinjenim Američkim Državama obeležen je „Srpski dan“, a zastava Kraljevine Srbije podignuta je iznad Bele kuće u znak poštovanja prema hrabrosti i žrtvama srpskog naroda.',

  image: '/static/images/srpska-zastava.jpg',
},
{
  href: '/vesti/sestorica-mornara-koji-su-zauvek-ostali-u-novom-sadu',
  slug: 'sestorica-mornara-koji-su-zauvek-ostali-u-novom-sadu',

  category:
    language === 'ru'
      ? 'Новости - 25.07.2026.'
      : script === 'cyr'
        ? 'Вести - 25.07.2026.'
        : 'Vesti - 25.07.2026.',

  title:
    language === 'ru'
      ? 'ШЕСТЬ МОРЯКОВ, НАВСЕГДА ОСТАВШИХСЯ В НОВИ-САДЕ'
      : script === 'cyr'
        ? 'ШЕСТОРИЦА МОРНАРА КОЈИ СУ ЗАУВЕК ОСТАЛИ У НОВОМ САДУ'
        : 'ŠESTORICA MORNARA KOJI SU ZAUVEK OSTALI U NOVOM SADU',

  excerpt:
    language === 'ru'
      ? 'За стенами бывшей казармы «Александар Берич» находится небольшое военное кладбище, где уже более восьмидесяти лет покоятся шестеро советских моряков — четверо с известными именами и двое неизвестных.'
      : script === 'cyr'
        ? 'Иза зидина некадашње касарне „Александар Берић“ налази се мало војно гробље на коме већ више од осам деценија почива шесторица совјетских морнара – четворица са сачуваним именима и двојица непознатих.'
        : 'Iza zidina nekadašnje kasarne „Aleksandar Berić“ nalazi se malo vojno groblje na kome već više od osam decenija počiva šestorica sovjetskih mornara – četvorica sa sačuvanim imenima i dvojica nepoznatih.',

  image: '/static/images/sestorica-mornara.jpg',
},
{
  href: '/vesti/gavrilo-princip',
  slug: 'gavrilo-princip',

  category:
    language === 'ru'
      ? 'Новости - 25.07.2026.'
      : script === 'cyr'
        ? 'Вести - 25.07.2026.'
        : 'Vesti - 25.07.2026.',

  title:
    language === 'ru'
      ? 'ГАВРИЛО ПРИНЦИП — ВЫСТРЕЛ, ИЗМЕНИВШИЙ ХОД ИСТОРИИ'
      : script === 'cyr'
        ? 'ГАВРИЛО ПРИНЦИП — МЕТАК КОЈИ ЈЕ ПРОМЕНИО ТОК ИСТОРИЈЕ'
        : 'GAVRILO PRINCIP — METAK KOJI JE PROMENIO TOK ISTORIJE',

  excerpt:
    language === 'ru'
      ? '25 июля 1894 года родился Гаврило Принцип — человек, чьё имя навсегда осталось связано с борьбой за свободу и событием, изменившим судьбу Европы.'
      : script === 'cyr'
        ? 'На данашњи дан, 25. јула 1894. године, рођен је Гаврило Принцип — човек чије је име заувек остало повезано са борбом за слободу и догађајем који је променио судбину Европе.'
        : 'Na današnji dan, 25. jula 1894. godine, rođen je Gavrilo Princip — čovek čije je ime zauvek ostalo povezano sa borbom za slobodu i događajem koji je promenio sudbinu Evrope.',

  image: '/static/images/gavrilo-princip.jpg',
},
{
  href: '/vesti/junaci-koje-je-grad-gotovo-zaboravio',
  slug: 'junaci-koje-je-grad-gotovo-zaboravio',

  category:
    language === 'ru'
      ? 'Новости - 24.07.2026.'
      : script === 'cyr'
        ? 'Вести - 24.07.2026.'
        : 'Vesti - 24.07.2026.',

  title:
    language === 'ru'
      ? 'РУССКИЙ СЛЕД В НОВИ-САДЕ — ГЕРОИ, КОТОРЫХ ГОРОД ПОЧТИ ЗАБЫЛ'
      : script === 'cyr'
        ? 'РУСКИ ТРАГ У НОВОМ САДУ — ЈУНАЦИ КОЈЕ ЈЕ ГРАД ГОТОВО ЗАБОРАВИО'
        : 'RUSKI TRAG U NOVOM SADU — JUNACI KOJE JE GRAD GOTOVO ZABORAVIO',

  excerpt:
    language === 'ru'
      ? '«Исток Инфо» начинает цикл публикаций о русских офицерах, инженерах, врачах, преподавателях, эмигрантах и моряках, которые своим трудом, знаниями и подвигом оставили глубокий след в истории Нови-Сада.'
      : script === 'cyr'
        ? '„Исток Инфо“ покреће серијал текстова о руским официрима, инжењерима, лекарима, професорима, емигрантима и морнарима који су својим радом, знањем и жртвом оставили дубок траг у историји Новог Сада.'
        : 'Istok Info pokreće serijal tekstova o ruskim oficirima, inženjerima, lekarima, profesorima, emigrantima i mornarima koji su svojim radom, znanjem i žrtvom ostavili dubok trag u istoriji Novog Sada.',

  image: '/static/images/ruski-trag-u-novom-sadu.jpg',
},
{
  href: '/vesti/srpska-pravoslavna-crkva-danas-proslavlja-ivanjdan',
  slug: 'srpska-pravoslavna-crkva-danas-proslavlja-ivanjdan',

  category:
    language === 'ru'
      ? 'Новости - 07.07.2026.'
      : script === 'cyr'
        ? 'Вести - 07.07.2026.'
        : 'Vesti - 07.07.2026.',

  title:
    language === 'ru'
      ? 'СЕРБСКАЯ ПРАВОСЛАВНАЯ ЦЕРКОВЬ ОТМЕЧАЕТ ИВАНОВ ДЕНЬ — РОЖДЕСТВО СВЯТОГО ИОАННА ПРЕДТЕЧИ'
      : script === 'cyr'
        ? 'СРПСКА ПРАВОСЛАВНА ЦРКВА ДАНАС ПРОСЛАВЉА ИВАЊДАН – РОЂЕЊЕ СВЕТОГ ЈОВАНА ПРЕТЕЧЕ'
        : 'SRPSKA PRAVOSLAVNA CRKVA DANAS PROSLAVLJA IVANJDAN – ROĐENJE SVETOG JOVANA PRETEČE',

  excerpt:
    language === 'ru'
      ? 'Сегодня Сербская Православная Церковь празднует Иванов день — Рождество святого Иоанна Предтечи, великого пророка, крестившего Иисуса Христа в реке Иордан и возвестившего Его пришествие.'
      : script === 'cyr'
        ? 'Српска православна црква и верници данас прослављају Ивањдан, празник посвећен Рођењу Светог Јована Претече, великог пророка који је крстио Исуса Христа у реци Јордан.'
        : 'Srpska pravoslavna crkva i vernici danas proslavljaju Ivanjdan, praznik posvećen Rođenju Svetog Jovana Preteče, velikog proroka koji je krstio Isusa Hrista u reci Jordan.',

  image: '/static/images/sveti-jovan.jpeg',
},
{
  href: '/vesti/crkva-samodreza',
  slug: 'crkva-samodreza',

  category:
    language === 'ru'
      ? 'Новости - 30.06.2026.'
      : script === 'cyr'
        ? 'Вести - 30.06.2026.'
        : 'Vesti - 30.06.2026.',

  title:
    language === 'ru'
      ? 'ЦЕРКОВЬ САМОДРЕЖА — СВЯТЫНЯ, ГДЕ, СОГЛАСНО ПРЕДАНИЮ, КНЯЗЬ ЛАЗАРЬ ПРИЧАСТИЛСЯ ПЕРЕД КОСОВСКОЙ БИТВОЙ'
      : script === 'cyr'
        ? 'ЦРКВА САМОДРЕЖА – СВЕТИЊА У КОЈОЈ СЕ, ПРЕМА ПРЕДАЊУ, КНЕЗ ЛАЗАР ПРИЧЕСТИО ПРЕД КОСОВСКИ БОЈ'
        : 'CRKVA SAMODREŽA – SVETINJA U KOJOJ SE, PREMA PREDANJU, KNEZ LAZAR PRIČESTIO PRED KOSOVSKI BOJ',

  excerpt:
    language === 'ru'
      ? 'Церковь Самодрежа возле Вучитрна считается одной из важнейших сербских святынь, связанных с Косовской битвой 1389 года. Согласно преданию, здесь князь Лазарь вместе со своим войском причастился перед битвой.'
      : script === 'cyr'
        ? 'Црква Самодрежа код Вучитрна сматра се једном од најзначајнијих српских светиња повезаних са Косовским бојем 1389. године. Према предању, управо овде кнез Лазар се причестио са својом војском пред полазак у бој.'
        : 'Crkva Samodreža kod Vučitrna smatra se jednom od najznačajnijih srpskih svetinja povezanih sa Kosovskim bojem 1389. godine. Prema predanju, upravo ovde knez Lazar se pričestio sa svojom vojskom pred polazak u boj.',

  image: '/static/images/crkva-samodrez.jpeg',
},
{
  href: '/vesti/masakr-u-dojinci',
  slug: 'masakr-u-dojinci',

  category:
    language === 'ru'
      ? 'Новости - 26.06.2026.'
      : script === 'cyr'
        ? 'Вести - 26.06.2026.'
        : 'Vesti - 26.06.2026.',

  title:
    language === 'ru'
      ? '26 ИЮНЯ 1999 ГОДА: МАССОВОЕ УБИЙСТВО В ДОЙИНЦЕ — ПРЕСТУПЛЕНИЕ, КОТОРОЕ НЕЛЬЗЯ ЗАБЫТЬ'
      : script === 'cyr'
        ? '26. ЈУН 1999: МАСАКР У ДОЈИНЦУ – ЗЛОЧИН НАД СРПСКИМ ЦИВИЛИМА КОЈИ НЕ СМЕ БИТИ ЗАБОРАВЉЕН'
        : '26. JUN 1999: MASAKR U DOJINCU – ZLOČIN NAD SRPSKIM CIVILIMA KOJI NE SME BITI ZABORAVLJEN',

  excerpt:
    language === 'ru'
      ? '26 июня 1999 года в селе Дойинце близ Призрена были убиты 16 сербских мирных жителей, после чего село было полностью сожжено, а выжившие жители были вынуждены покинуть свои дома.'
      : script === 'cyr'
        ? 'На данашњи дан 1999. године у селу Дојинце код Призрена убијено је 16 српских цивила, након чега је село спаљено, а преживели мештани приморани да напусте своје домове.'
        : 'Na današnji dan 1999. godine u selu Dojince kod Prizrena ubijeno je 16 srpskih civila, nakon čega je selo spaljeno, a preživeli meštani primorani da napuste svoje domove.',

  image: '/static/images/dojince.jpeg',
},
{
  href: '/vesti/nevesinjska-puska-1875',
  slug: 'nevesinjska-puska-1875',

  category:
    language === 'ru'
      ? 'Новости - 09.07.2026.'
      : script === 'cyr'
        ? 'Вести - 09.07.2026.'
        : 'Vesti - 09.07.2026.',

  title:
    language === 'ru'
      ? 'НЕВЕСИНСКОЕ ВОССТАНИЕ 1875 ГОДА: ИСКРА СВОБОДЫ, ПОЛОЖИВШАЯ НАЧАЛО ОСВОБОЖДЕНИЮ СЕРБСКОГО НАРОДА'
      : script === 'cyr'
        ? 'НЕВЕСИЊСКА ПУШКА 1875: ИСКРА СЛОБОДЕ КОЈА ЈЕ ПОКРЕНУЛА ОСЛОБОЂЕЊЕ СРПСКОГ НАРОДА'
        : 'NEVESINJSKA PUŠKA 1875: ISKRA SLOBODE KOJA JE POKRENULA OSLOBOĐENJE SRPSKOG NARODA',

  excerpt:
    language === 'ru'
      ? '9 июля 1875 года в Герцеговине вспыхнуло Невесинское восстание. Событие открыло Восточный вопрос и стало важным шагом на пути освобождения сербского народа от османского господства.'
      : script === 'cyr'
        ? 'На данашњи дан 1875. године избио је Невесињски устанак, познат као Невесињска пушка. Догађај је отворио Источно питање и најавио ослобођење српског народа од османске власти.'
        : 'Na današnji dan 1875. godine izbio je Nevesinjski ustanak, poznat kao Nevesinjska puška. Događaj je otvorio Istočno pitanje i najavio oslobođenje srpskog naroda od osmanske vlasti.',

  image: '/static/images/nevesinjska-bitka.jpeg',
},
{
  href: '/vesti/obustavljena-nastava-ruskog-jezika',
  slug: 'obustavljena-nastava-ruskog-jezika',

  category:
    language === 'ru'
      ? 'Новости - 18.06.2026.'
      : script === 'cyr'
        ? 'Вести - 18.06.2026.'
        : 'Vesti - 18.06.2026.',

  title:
    language === 'ru'
      ? 'БЫЛ ЛИ РУССКИЙ ЯЗЫК В 1990-Е ГОДЫ СИСТЕМАТИЧЕСКИ ВЫТЕСНЕН И ПОЧЕМУ?'
      : script === 'cyr'
        ? 'ДА ЛИ ЈЕ РУСКИ ЈЕЗИК ДЕВЕДЕСЕТИХ БИО СИСТЕМСКИ ПОТИСНУТ И ЗАШТО?'
        : 'DA LI JE RUSKI JEZIK DEVEDESETIH BIO SISTEMSKI POTISNUT I ZAŠTO?',

  excerpt:
    language === 'ru'
      ? 'В 1993–1996 годах во многих школах значительно сократилось преподавание русского языка. Бывшие ученики, преподаватели и исследователи приглашаются поделиться своими свидетельствами и документами.'
      : script === 'cyr'
        ? 'Током периода 1993–1996. године у бројним школама дошло је до наглог смањења наставе руског језика. Позивају се бивши ученици, професори и истраживачи да поделе своја сведочанства и документа.'
        : 'Tokom perioda 1993–1996. godine u brojnim školama došlo je do naglog smanjenja nastave ruskog jezika. Pozivaju se bivši učenici, profesori i istraživači da podele svoja svedočenja i dokumenta.',

  image: '/static/images/obustavljena-nastava-ruskog-jezika.jpeg',
},
{
  href: '/vesti/besplatna-prilika-za-ucenje-ruskog-jezika',
  slug: 'besplatna-prilika-za-ucenje-ruskog-jezika',

  category:
    language === 'ru'
      ? 'Новости - 17.06.2026.'
      : script === 'cyr'
        ? 'Вести - 17.06.2026.'
        : 'Vesti - 17.06.2026.',

  title:
    language === 'ru'
      ? 'НИУ ВШЭ ПРИГЛАШАЕТ НА БЕСПЛАТНЫЙ РАЗГОВОРНЫЙ КЛУБ ДЛЯ ИЗУЧАЮЩИХ РУССКИЙ ЯЗЫК'
      : script === 'cyr'
        ? 'БЕСПЛАТНА ПРИЛИКА ЗА УЧЕЊЕ РУСКОГ ЈЕЗИКА: ХСЕ САНКТ ПЕТЕРБУРГ ПОЗИВА НА ОНЛАЈН РАЗГОВОРНИ КЛУБ'
        : 'BESPLATNA PRILIKA ZA UČENJE RUSKOG JEZIKA: HSE SANKT PETERBURG POZIVA NA ONLAJN RAZGOVORNI KLUB',

  excerpt:
    language === 'ru'
      ? '19 июня Национальный исследовательский университет «Высшая школа экономики» приглашает начинающих изучать русский язык на бесплатную онлайн-встречу разговорного клуба.'
      : script === 'cyr'
        ? 'Национални истраживачки универзитет „Висока школа економије“ из Санкт Петербурга 19. јуна организује бесплатан онлајн Разговорни клуб за све који желе да уче руски језик.'
        : 'Nacionalni istraživački univerzitet „Visoka škola ekonomije“ iz Sankt Peterburga 19. juna organizuje besplatan onlajn Razgovorni klub za sve koji žele da uče ruski jezik.',

  image: '/static/images/besplatna-prilika-za-ucenje-ruskog-jezika.png',
},
{
  href: '/vesti/incident-na-cukur-cesmi',
  slug: 'incident-na-cukur-cesmi',

  category:
    language === 'ru'
      ? 'Новости - 15.06.2026.'
      : script === 'cyr'
        ? 'Вести - 15.06.2026.'
        : 'Vesti - 15.06.2026.',

  title:
    language === 'ru'
      ? 'В ЭТОТ ДЕНЬ: ИНЦИДЕНТ У ЧУКУР-ЧЕШМЫ, УСКОРИВШИЙ ОСВОБОЖДЕНИЕ СЕРБИИ'
      : script === 'cyr'
        ? 'НА ДАНАШЊИ ДАН: ИНЦИДЕНТ НА ЧУКУР ЧЕСМИ КОЈИ ЈЕ УБРЗАО ОСЛОБОЂЕЊЕ СРБИЈЕ'
        : 'NA DANAŠNJI DAN: INCIDENT NA ČUKUR ČESMI KOJI JE UBRZAO OSLOBOĐENJE SRBIJE',

  excerpt:
    language === 'ru'
      ? '15 июня 1862 года инцидент у Чукур-чешмы в Белграде стал одним из ключевых событий на пути Сербии к окончательному освобождению от османского владычества.'
      : script === 'cyr'
        ? 'Инцидент на Чукур чесми 15. јуна 1862. године постао је један од кључних догађаја на путу Србије ка коначном ослобођењу од османске власти.'
        : 'Incident na Čukur česmi 15. juna 1862. godine postao je jedan od ključnih događaja na putu Srbije ka konačnom oslobođenju od osmanske vlasti.',

  image: '/static/images/incident-na-cukur-cesmi.jpeg',
},
{
  href: '/vesti/premijera-filma-rat-za-nezavisnost-srbije',
  slug: 'premijera-filma-rat-za-nezavisnost-srbije',

  category:
    language === 'ru'
      ? 'Новости - 15.06.2026.'
      : script === 'cyr'
        ? 'Вести - 15.06.2026.'
        : 'Vesti - 15.06.2026.',

  title:
    language === 'ru'
      ? 'ПРЕМЬЕРА ДОКУМЕНТАЛЬНОГО ФИЛЬМА «ВОЙНА ЗА НЕЗАВИСИМОСТЬ СЕРБИИ. 1876» В РУССКОМ ДОМЕ'
      : script === 'cyr'
        ? 'ПРЕМИЈЕРА ДОКУМЕНТАРНОГ ФИЛМА „РАТ ЗА НЕЗАВИСНОСТ СРБИЈЕ 1876“ У РУСКОМ ДОМУ'
        : 'PREMIJERA DOKUMENTARNOG FILMA „RAT ZA NEZAVISNOST SRBIJE 1876“ U RUSKOM DOMU',

  excerpt:
    language === 'ru'
      ? 'В Русском доме состоится премьера документального фильма «Война за независимость Сербии. 1876», посвящённого 150-летию начала Первой сербско-турецкой войны.'
      : script === 'cyr'
        ? 'У Руском дому биће одржана премијера документарног филма „Рат за независност Србије 1876“, поводом 150 година од избијања Првог српско-турског рата.'
        : 'U Ruskom domu biće održana premijera dokumentarnog filma „Rat za nezavisnost Srbije 1876“, povodom 150 godina od izbijanja Prvog srpsko-turskog rata.',

  image: '/static/images/rat-za-nezavisnost-srbije.jpeg',
},
{
  href: '/vesti/trka-slobode-voznja-ratnim-stazama',
  slug: 'trka-slobode-voznja-ratnim-stazama',

  category:
    language === 'ru'
      ? 'Новости - 12.06.2026.'
      : script === 'cyr'
        ? 'Вести - 12.06.2026.'
        : 'Vesti - 12.06.2026.',

  title:
    language === 'ru'
      ? 'ГОНКА СВОБОДЫ – ВЕЛОПРОБЕГ ПО БОЕВЫМ МАРШРУТАМ 3-ГО РАКЕТНОГО ДИВИЗИОНА ПВО'
      : script === 'cyr'
        ? 'ТРКА СЛОБОДЕ – ВОЖЊА РАТНИМ СТАЗАМА 3. РАКЕТНОГ ДИВИЗИОНА ПВО'
        : 'TRKA SLOBODE – VOŽNJA RATNIM STAZAMA 3. RAKETNOG DIVIZIONA PVO',

  excerpt:
    language === 'ru'
      ? '13 июня состоится велосипедный пробег по маршруту Яково – Бечмен – Петровчич в память о 3-м ракетном дивизионе ПВО и его защитниках.'
      : script === 'cyr'
        ? 'У суботу, 13. јуна, биће одржана бициклистичка манифестација трасом Јаково – Бечмен – Петровчић у знак сећања на припаднике 3. ракетног дивизиона ПВО.'
        : 'U subotu, 13. juna, biće održana biciklistička manifestacija trasom Jakovo – Bečmen – Petrovčić u znak sećanja na pripadnike 3. raketnog diviziona PVO.',

  image: '/static/images/trka-slobode.jpeg',
},
{
  href: '/vesti/secanje-na-vasu-cubrilovica',
  slug: 'secanje-na-vasu-cubrilovica',

  category:
    language === 'ru'
      ? 'Новости - 11.06.2026.'
      : script === 'cyr'
        ? 'Вести - 11.06.2026.'
        : 'Vesti - 11.06.2026.',

  title:
    language === 'ru'
      ? 'ПАМЯТЬ О ВАСО ЧУБРИЛОВИЧЕ: САМЫЙ МОЛОДОЙ УЧАСТНИК САРАЕВСКОГО ПОКУШЕНИЯ'
      : script === 'cyr'
        ? 'СЕЋАЊЕ НА ВАСУ ЧУБРИЛОВИЋА: НАЈМЛАЂИ УЧЕСНИК САРАЈЕВСКОГ АТЕНТАТА'
        : 'SEĆANJE NA VASU ČUBRILOVIĆA: NAJMLAĐI UČESNIK SARAJEVSKOG ATENTATA',

  excerpt:
    language === 'ru'
      ? '11 июня 1990 года ушёл из жизни Васо Чубрилович — самый молодой участник Сараевского покушения, выдающийся сербский историк, академик и автор более 70 научных трудов.'
      : script === 'cyr'
        ? 'На данашњи дан 1990. године преминуо је Васо Чубриловић, најмлађи учесник Сарајевског атентата, истакнути српски историчар, академик и аутор више од 70 научних дела.'
        : 'Na današnji dan 1990. godine preminuo je Vaso Čubrilović, najmlađi učesnik Sarajevskog atentata, istaknuti srpski istoričar, akademik i autor više od 70 naučnih dela.',

  image: '/static/images/vaso-cubrilovic.jpeg',
},
{
  href: '/vesti/nepobedjeni-27-godina-od-bitke-na-kosarama',
  slug: 'nepobedjeni-27-godina-od-bitke-na-kosarama',

  category:
    language === 'ru'
      ? 'Новости - 10.06.2026.'
      : script === 'cyr'
        ? 'Вести - 10.06.2026.'
        : 'Vesti - 10.06.2026.',

  title:
    language === 'ru'
      ? 'НЕПОБЕЖДЕННЫЕ: 27 ЛЕТ СО ДНЯ ЗАВЕРШЕНИЯ БИТВЫ НА КОШАРАХ'
      : script === 'cyr'
        ? 'НЕПОБЕЂЕНИ: 27 ГОДИНА ОД ЗАВРШЕТКА БИТКЕ НА КОШАРАМА'
        : 'NEPOBEĐENI: 27 GODINA OD ZAVRŠETKA BITKE NA KOŠARAMA',

  excerpt:
    language === 'ru'
      ? '10 июня 1999 года завершилась битва на Кошарах после 67 дней непрерывных боёв. Она осталась символом мужества, стойкости и самоотверженности военнослужащих Армии Югославии.'
      : script === 'cyr'
        ? 'Битка на Кошарама окончана је 10. јуна 1999. године после 67 дана непрекидних борби и остала је симбол храбрости, истрајности и пожртвованости припадника Војске Југославије.'
        : 'Bitka na Košarama okončana je 10. juna 1999. godine posle 67 dana neprekidnih borbi i ostala je simbol hrabrosti, istrajnosti i požrtvovanosti pripadnika Vojske Jugoslavije.',

  image: '/static/images/kosaree.jpeg',
},
{
  href: '/vesti/na-danasnji-dan-ubijen-knez-mihailo-obrenovic',
  slug: 'na-danasnji-dan-ubijen-knez-mihailo-obrenovic',

  category:
    language === 'ru'
      ? 'Новости - 10.06.2026.'
      : script === 'cyr'
        ? 'Вести - 10.06.2026.'
        : 'Vesti - 10.06.2026.',

  title:
    language === 'ru'
      ? 'В ЭТОТ ДЕНЬ БЫЛ УБИТ КНЯЗЬ МИХАИЛ ОБРЕНОВИЧ — ПРАВИТЕЛЬ, ДОБИВШИЙСЯ ВЫВОДА ТУРЕЦКИХ ГАРНИЗОНОВ'
      : script === 'cyr'
        ? 'НА ДАНАШЊИ ДАН УБИЈЕН КНЕЗ МИХАИЛО ОБРЕНОВИЋ — ВЛАДАР КОЈИ ЈЕ ОСЛОБОДИО СРПСКЕ ГРАДОВЕ ОД ТУРСКИХ ГАРНИЗОНА'
        : 'NA DANAŠNJI DAN UBIJEN KNEZ MIHAILO OBRENOVIĆ – VLADAR KOJI JE OSLOBODIO SRPSKE GRADOVE OD TURSKIH GARNIZONA',

  excerpt:
    language === 'ru'
      ? '10 июня 1868 года в Кошутняке был убит князь Михаил Обренович, один из самых выдающихся сербских государственных деятелей XIX века.'
      : script === 'cyr'
        ? 'На данашњи дан 1868. године у Кошутњаку је убијен кнез Михаило Обреновић, један од најзначајнијих српских владара XIX века.'
        : 'Na današnji dan 1868. godine u Košutnjaku je ubijen knez Mihailo Obrenović, jedan od najznačajnijih srpskih vladara XIX veka.',

  image: '/static/images/knez-mihailo-obrenovic.jpeg',
},
{
  href: '/vesti/otvoren-sesti-ciklus-medjunarodne-nagrade',
  slug: 'otvoren-sesti-ciklus-medjunarodne-nagrade',

  category:
    language === 'ru'
      ? 'Новости - 09.06.2026.'
      : script === 'cyr'
        ? 'Вести - 09.06.2026.'
        : 'Vesti - 09.06.2026.',

  title:
    language === 'ru'
      ? 'ОТКРЫТ ПРИЁМ ЗАЯВОК НА ШЕСТОЙ СЕЗОН МЕЖДУНАРОДНОЙ ПРЕМИИ #МЫВМЕСТЕ'
      : script === 'cyr'
        ? 'ОТВОРЕН ПРИЈЕМ ПРИЈАВА ЗА ШЕСТИ ЦИКЛУС МЕЂУНАРОДНЕ НАГРАДЕ #МЫВМЕСТЕ'
        : 'OTVOREN ŠESTI CIKLUS MEĐUNARODNE NAGRADE #WEARETOGETHER',

  excerpt:
    language === 'ru'
      ? 'До 14 июня продолжается приём заявок на Международную премию #МЫВМЕСТЕ для волонтёров, общественных организаций и авторов социально значимых инициатив со всего мира.'
      : script === 'cyr'
        ? 'До 14. јуна отворене су пријаве за Међународну награду #МЫВМЕСТЕ намењену волонтерима, организацијама и ауторима друштвено корисних пројеката.'
        : 'Do 14. juna otvorene su prijave za Međunarodnu nagradu #WEARETOGETHER namenjenu volonterima, organizacijama i autorima društveno korisnih projekata.',

  image: '/static/images/medjunarodne-nagrade.jpeg',
},
{
  href: '/vesti/auto-kolona-u-nisu',
  slug: 'auto-kolona-u-nisu',

  category:
    language === 'ru'
      ? 'Новости - 09.06.2026.'
      : script === 'cyr'
        ? 'Вести - 09.06.2026.'
        : 'Vesti - 09.06.2026.',

  title:
    language === 'ru'
      ? 'АВТОКОЛОННА В НИШЕ В ЧЕСТЬ ДНЯ РОССИИ ПРОЙДЕТ 11 ИЮНЯ'
      : script === 'cyr'
        ? 'АУТО-КОЛОНА У НИШУ ПОВОДОМ ДАНА РУСИЈЕ 11. ЈУНА'
        : 'AUTO-KOLONA U NIŠU POVODOM DANA RUSIJE 11. JUNA',

  excerpt:
    language === 'ru'
      ? 'Общество русско-сербской дружбы «Братство» организует праздничную автоколонну в Нише 11 июня. Акция посвящена Дню России и открыта для всех желающих.'
      : script === 'cyr'
        ? 'Друштво руско-српског пријатељства „Братство“ организује свечану ауто-колону у Нишу 11. јуна поводом Дана Русије и позива грађане да се придруже.'
        : 'Društvo rusko-srpskog prijateljstva „Bratstvo“ organizuje svečanu auto-kolonu u Nišu 11. juna povodom Dana Rusije i poziva građane da se pridruže.',

  image: '/static/images/auto-kolona-u-nisu.jpeg',
},
{
  href: '/vesti/pocinje-petrovski-post',
  slug: 'pocinje-petrovski-post',

  category:
    language === 'ru'
      ? 'Новости - 08.06.2026.'
      : script === 'cyr'
        ? 'Вести - 08.06.2026.'
        : 'Vesti - 08.06.2026.',

  title:
    language === 'ru'
      ? 'НАЧИНАЕТСЯ ПЕТРОВ ПОСТ (АПОСТОЛЬСКИЙ ПОСТ)'
      : script === 'cyr'
        ? 'ПОЧИЊЕ ПЕТРОВСКИ (АПОСТОЛСКИ) ПОСТ'
        : 'POČINJE PETROVSKI (APOSTOLSKI) POST',

  excerpt:
    language === 'ru'
      ? 'С 8 июня начинается Апостольский пост, который продлится до 12 июля — дня памяти святых апостолов Петра и Павла. Время молитвы, поста и духовного укрепления.'
      : script === 'cyr'
        ? 'Од 8. јуна почиње Апостолски пост који траје до 12. јула, празника светих апостола Петра и Павла. Период молитве, поста и духовне припреме верника.'
        : 'Od 8. juna počinje Apostolski post koji traje do 12. jula, praznika svetih apostola Petra i Pavla. Period molitve, posta i duhovne pripreme vernika.',

  image: '/static/images/petrovski-post-1.jpeg',
},
{
  href: '/vesti/nikola-tesla-dobio-orden-svetog-save',
  slug: 'nikola-tesla-dobio-orden-svetog-save',

  category:
    language === 'ru'
      ? 'Новости - 02.06.2026.'
      : script === 'cyr'
        ? 'Вести - 02.06.2026.'
        : 'Vesti - 02.06.2026.',

  title:
    language === 'ru'
      ? 'В ЭТОТ ДЕНЬ: НИКОЛА ТЕСЛА ПРИБЫЛ В БЕЛГРАД И БЫЛ НАГРАЖДЁН ОРДЕНОМ СВЯТОГО САВВЫ'
      : script === 'cyr'
        ? 'НА ДАНАШЊИ ДАН: НИКОЛА ТЕСЛА СТИГАО У БЕОГРАД И ДОБИО ОРДЕН СВЕТОГ САВЕ'
        : 'NA DANAŠNJI DAN: NIKOLA TESLA STIGAO U BEOGRAD I DOBIO ORDEN SVETOG SAVE',

  excerpt:
    language === 'ru'
      ? '2 июня 1892 года великий сербский учёный Никола Тесла прибыл в Белград, где был награждён Орденом Святого Саввы II степени за выдающийся вклад в науку и технический прогресс.'
      : script === 'cyr'
        ? 'Велики српски научник Никола Тесла допутовао је у Београд 2. јуна 1892. године, где је одликован Орденом Светог Саве другог степена за изузетан допринос науци и техничком напретку.'
        : 'Veliki srpski naučnik Nikola Tesla doputovao je u Beograd 2. juna 1892. godine, gde je odlikovan Ordenom Svetog Save drugog stepena za izuzetan doprinos nauci i tehničkom napretku.',

  image: '/static/images/nikola-tesla.jpeg',
},
{
  href: '/vesti/aleksa-filipovic-predavanje-u-tuli',
  slug: 'aleksa-filipovic-predavanje-u-tuli',

  category:
    language === 'ru'
      ? 'Новости - 02.06.2026.'
      : script === 'cyr'
        ? 'Вести - 02.06.2026.'
        : 'Vesti - 02.06.2026.',

  title:
    language === 'ru'
      ? 'ДОКТОР АЛЕКСА ФИЛИПОВИЧ ВЫСТУПИЛ С ЛЕКЦИЕЙ В ТУЛЕ: ВНЕШНЯЯ ПОЛИТИКА СЕРБИИ МЕЖДУ ЧЕТЫРЬМЯ ОПОРАМИ'
      : script === 'cyr'
        ? 'ДР АЛЕКСА ФИЛИПОВИЋ ОДРЖАО ПРЕДАВАЊЕ У ТУЛИ: СПОЉНА ПОЛИТИКА СРБИЈЕ ИЗМЕЂУ ЧЕТИРИ СТУБА'
        : 'DR ALEKSA FILIPOVIĆ ODRŽAO PREDAVANJE U TULI: SPOLJNA POLITIKA SRBIJE IZMEĐU ČETIRI STUBA',

  excerpt:
    language === 'ru'
      ? 'Доктор политических наук Алекса Филипович рассказал студентам ТулГУ о внешнеполитическом курсе Сербии, её отношениях с ЕС, США, Россией и Китаем, а также о вопросах военного нейтралитета.'
      : script === 'cyr'
        ? 'Др Алекса Филиповић говорио је студентима ТулГУ о спољнополитичком курсу Србије, односима са ЕУ, САД, Русијом и Кином, као и о питањима војне неутралности.'
        : 'Dr Aleksa Filipović govorio je studentima TulGU o spoljnopolitičkom kursu Srbije, odnosima sa EU, SAD, Rusijom i Kinom, kao i o pitanjima vojne neutralnosti.',

  image: '/static/images/aleksa-1.jpeg',
},
{
  href: '/vesti/cegar-sloboda-placena-zivotima',
  slug: 'cegar-sloboda-placena-zivotima',

  category:
    language === 'ru'
      ? 'Новости - 01.06.2026.'
      : script === 'cyr'
        ? 'Вести - 01.06.2026.'
        : 'Vesti - 01.06.2026.',

  title:
    language === 'ru'
      ? 'ЧЕГАР — МЕСТО, ГДЕ СВОБОДА БЫЛА ОПЛАЧЕНА ЖИЗНЬЮ: 217 ЛЕТ ПОДВИГУ СТЕВАНА СИНДЖЕЛИЧА'
      : script === 'cyr'
        ? 'ЧЕГАР – МЕСТО ГДЕ ЈЕ СЛОБОДА ПЛАЋЕНА ЖИВОТОМ: 217 ГОДИНА ОД ПОДВИГА СТЕВАНА СИНЂЕЛИЋА'
        : 'ČEGAR – MESTO GDE JE SLOBODA PLAĆENA ŽIVOTOM: 217 GODINA OD PODVIGA STEVANA SINĐELIĆA',

  excerpt:
    language === 'ru'
      ? 'На Чегаре возле Ниша отмечена 217-я годовщина знаменитого Чегарского сражения — одного из важнейших событий Первого сербского восстания и символа сербского героизма.'
      : script === 'cyr'
        ? 'На Чегру код Ниша обележена је 217. годишњица славне Чегарске битке, једног од најзначајнијих догађаја Првог српског устанка и симбола српског јунаштва.'
        : 'Na Čegaru kod Niša obeležena je 217. godišnjica slavne Čegarske bitke, jednog od najznačajnijih događaja Prvog srpskog ustanka i simbola srpskog junaštva.',

  image: '/static/images/cegar.jpg',
},
{
  href: '/vesti/ustaski-zlocin-nad-srbima',
  slug: 'ustaski-zlocin-nad-srbima',

  category:
    language === 'ru'
      ? 'Новости - 01.06.2026.'
      : script === 'cyr'
        ? 'Вести - 01.06.2026.'
        : 'Vesti - 01.06.2026.',

  title:
    language === 'ru'
      ? 'ИСПОЛНЯЕТСЯ 83 ГОДА СО ДНЯ УСТАШСКОГО ПРЕСТУПЛЕНИЯ ПРОТИВ СЕРБОВ В СРЕБРЕНИЦЕ, ЗАЛАЖЬЕ И ВИТЛОВЦАХ'
      : script === 'cyr'
        ? 'НАВРШИЛЕ СЕ 83 ГОДИНЕ ОД УСТАШКОГ ЗЛОЧИНА НАД СРБИМА У СРЕБРЕНИЦИ, ЗАЛАЖЈУ И ВИТЛОВЦИМА'
        : 'NAVRŠILE SE 83 GODINE OD USTAŠKOG ZLOČINA NAD SRBIMA U SREBRENICI, ZALAŽJU I VITLOVCIMA',

  excerpt:
    language === 'ru'
      ? 'В Сребренице пройдет панихида и памятные мероприятия по случаю 83-й годовщины гибели более 250 сербских мирных жителей, убитых усташами в июне 1943 года.'
      : script === 'cyr'
        ? 'У Сребреници ће бити служен парастос и обележене 83 године од страдања више од 250 српских цивила које су усташе убиле у јуну 1943. године.'
        : 'U Srebrenici će biti služen parastos i obeležene 83 godine od stradanja više od 250 srpskih civila koje su ustaše ubile u junu 1943. godine.',

  image: '/static/images/srebrenica.jpg',
},
{
  href: '/vesti/otvoreno-predavnje-u-tulgu',
  slug: 'otvoreno-predavnje-u-tulgu',

  category:
    language === 'ru'
      ? 'Новости - 01.06.2026.'
      : script === 'cyr'
        ? 'Вести - 01.06.2026.'
        : 'Vesti - 01.06.2026.',

  title:
    language === 'ru'
      ? 'ОТКРЫТАЯ ЛЕКЦИЯ В ТУЛГУ: ЕВРОПА МЕЖДУ ЛИБЕРАЛИЗМОМ И ТРАДИЦИОННЫМИ ЦЕННОСТЯМИ'
      : script === 'cyr'
        ? 'ОТВОРЕНО ПРЕДАВАЊЕ НА ТУЛГУ: ЕВРОПА ИЗМЕЂУ ЛИБЕРАЛИЗМА И ТРАДИЦИОНАЛНИХ ВРЕДНОСТИ'
        : 'OTVORENO PREDAVANJE NA TULGU: EVROPA IZMEĐU LIBERALIZMA I TRADICIONALNIH VREDNOSTI',

  excerpt:
    language === 'ru'
      ? 'В Тульском государственном университете состоялась открытая лекция известного слависта Марка Штефана Петерса, посвящённая политическим изменениям в Европе после парламентских выборов в Венгрии.'
      : script === 'cyr'
        ? 'На Тулском државном универзитету одржано је отворено предавање познатог слависте Марка Штефана Петерса о политичким променама у Европи након парламентарних избора у Мађарској.'
        : 'Na Tulskom državnom univerzitetu održano je otvoreno predavanje poznatog slaviste Marka Štefana Petersa o političkim promenama u Evropi nakon parlamentarnih izbora u Mađarskoj.',

  image: '/static/images/otvoreno-predavnje-u-tulgu-4.jpeg',
},
{
  href: '/vesti/spomenik-vladimiru-sergevic-ostrivnom',
  slug: 'spomenik-vladimiru-sergevic-ostrivnom',

  category:
    language === 'ru'
      ? 'Новости - 01.06.2026.'
      : script === 'cyr'
        ? 'Вести - 01.06.2026.'
        : 'Vesti - 01.06.2026.',

  title:
    language === 'ru'
      ? 'НАЧАТ СБОР СРЕДСТВ НА УСТАНОВКУ ПАМЯТНИКА ВЛАДИМИРУ ОСТРИВНОМУ'
      : script === 'cyr'
        ? 'ПОКРЕНУТА АКЦИЈА ЗА ПОДИЗАЊЕ СПОМЕНИКА ВЛАДИМИРУ ОСТРИВНОМ'
        : 'POKRENUTA AKCIJA ZA PODIZANJE SPOMENIKA VLADIMIRU OSTRIVNOM',

  excerpt:
    language === 'ru'
      ? 'Получено разрешение на установку памятника Владимиру Сергеевичу Остривному, погибшему в Белграде в 2018 году. Все желающие могут поддержать реализацию проекта добровольным пожертвованием.'
      : script === 'cyr'
        ? 'Добијена је дозвола за постављање споменика Владимиру Сергејевичу Остривном, који је убијен у Београду 2018. године. Сви који желе могу подржати реализацију пројекта добровољним прилогом.'
        : 'Dobijena je dozvola za postavljanje spomenika Vladimiru Sergejeviču Ostrivnom, koji je ubijen u Beogradu 2018. godine. Svi koji žele mogu podržati realizaciju projekta dobrovoljnim prilogom.',

  image: '/static/images/spomenik-vladimiru-1.jpg',
},
{
  href: '/vesti/idealogija-ukrajinskog-nacizma',
  slug: 'idealogija-ukrajinskog-nacizma',

  category:
    language === 'ru'
      ? 'Новости - 29.05.2026.'
      : script === 'cyr'
        ? 'Вести - 29.05.2026.'
        : 'Vesti - 29.05.2026.',

  title:
    language === 'ru'
      ? '«ИДЕОЛОГИЯ УКРАИНСКОГО НАЦИЗМА» — ИСТОРИЧЕСКИЙ АНАЛИЗ СЕРГЕЯ ФЕДОСЕЕВА'
      : script === 'cyr'
        ? '„ИДЕОЛОГИЈА УКРАЈИНСКОГ НАЦИЗМА“ — ИСТОРИЈСКА АНАЛИЗА СЕРГЕЈА ФЕДОСЕЈЕВА'
        : '„IDEOLOGIJA UKRAJINSKOG NACIZMA“ — ISTORIJSKA ANALIZA SERGEJA FEDOSEJEVA',

  excerpt:
    language === 'ru'
      ? 'Историк Сергей Владимирович Федосеев представляет масштабное исследование происхождения украинского интегрального национализма, роли униатства и политических процессов, сформировавших современный украинский кризис.'
      : script === 'cyr'
        ? 'Историчар Сергеј Владимирович Федосејев представља опширну анализу настанка украјинског интегралног национализма, улоге унијатства и политичких процеса који су обликовали савремену украјинску кризу.'
        : 'Istoričar Sergej Vladimirovič Fedosejev predstavlja opširnu analizu nastanka ukrajinskog integralnog nacionalizma, uloge unijatstva i političkih procesa koji su oblikovali savremenu ukrajinsku krizu.',

  image: '/static/images/fedosejev.jpeg',
},
{
  href: '/vesti/bitka-na-pastriku',
  slug: 'bitka-na-pastriku',

  category:
    language === 'ru'
      ? 'Новости - 27.05.2026.'
      : script === 'cyr'
        ? 'Вести - 27.05.2026.'
        : 'Vesti - 27.05.2026.',

  title:
    language === 'ru'
      ? 'ПАШТРИК — ДЕНЬ, КОГДА СЕРБИЯ ВЫСТОЯЛА ПОД ДОЖДЁМ ОГНЯ И СТАЛИ'
      : script === 'cyr'
        ? 'ПАШТРИК — ДАН КАДА ЈЕ СРБИЈА ОДБРАЊЕНА ПОД КИШОМ ВАТРЕ И ЧЕЛИКА'
        : 'PAŠTRIK — DAN KADA JE SRBIJA ODBRANJENA POD KIŠOM VATRE I ČELIKA',

  excerpt:
    language === 'ru'
      ? '27 мая 1999 года началась одна из самых тяжёлых и героических битв новейшей истории Сербии — битва на Паштрике.'
      : script === 'cyr'
        ? '27. маја 1999. године започела је једна од најтежих и најславнијих битака новије историје Србије — Битка на Паштрику.'
        : '27. maja 1999. godine započela je jedna od najtežih i najslavnijih bitaka novije istorije Srbije — Bitka na Paštriku.',

  image: '/static/images/bitka-pastrik.jpg',
},
{
  href: '/vesti/saradnja-izmedju-srbije-i-ukrajine',
  slug: 'saradnja-izmedju-srbije-i-ukrajine',

  category:
    language === 'ru'
      ? 'Новости - 25.05.2026.'
      : script === 'cyr'
        ? 'Вести - 25.05.2026.'
        : 'Vesti - 25.05.2026.',

  title:
    language === 'ru'
      ? 'В БЕЛГРАДЕ ПОДПИСАНЫ «АНТИРОССИЙСКИЕ» МЕМОРАНДУМЫ?'
      : script === 'cyr'
        ? 'ПОТПИСАНИ „АНТИРУСКИ“ МЕМОРАНДУМИ У БЕОГРАДУ?'
        : 'POTPISANI „ANTIRUSKI“ MEMORANDUMI U BEOGRADU?',

  excerpt:
    language === 'ru'
      ? 'Подписанные соглашения между Сербией и Украиной вызвали различные реакции и открыли вопрос о внешнеполитическом курсе страны.'
      : script === 'cyr'
        ? 'Потписани споразуми између Србије и Украјине изазвали су различите реакције и отворили питање спољнополитичког курса земље.'
        : 'Potpisani sporazumi između Srbije i Ukrajine izazvali su različite reakcije i otvorili pitanje spoljnopolitičkog kursa zemlje.',

  image: '/static/images/srbija-ukrajina.jpeg',
},
{
  href: '/vesti/napad-na-studentski-dom-u-starobeljsku',
  slug: 'napad-na-studentski-dom-u-starobeljsku',

  category:
    language === 'ru'
      ? 'Новости - 25.05.2026.'
      : script === 'cyr'
        ? 'Вести - 25.05.2026.'
        : 'Vesti - 25.05.2026.',

  title:
    language === 'ru'
      ? 'УДАР ПО СТУДЕНЧЕСКОМУ ОБЩЕЖИТИЮ В СТАРОБЕЛЬСКЕ: РАСТЁТ ЧИСЛО ЖЕРТВ'
      : script === 'cyr'
        ? 'НАПАД НА СТУДЕНТСКИ ДОМ У СТАРОБЕЉСКУ: РАСТЕ БРОЈ ЖРТАВА'
        : 'NAPAD NA STUDENTSKI DOM U STAROBELJSKU: RASTE BROJ ŽRTAVA',

  excerpt:
    language === 'ru'
      ? 'Число погибших в результате удара по студенческому общежитию достигло 18 человек, спасатели продолжают разбор завалов в сложных условиях.'
      : script === 'cyr'
        ? 'Број погинулих у нападу на студентски дом порастао је на 18, док спасиоци настављају потрагу за преживелима у тешким условима.'
        : 'Broj poginulih u napadu na studentski dom porastao je na 18, dok spasioci nastavljaju potragu za preživelima u teškim uslovima.',

  image: '/static/images/studentski-dom-starobeljski.jpg',
},
    {
  href: '/vesti/italijanski-general-koji-je-stao-uz-srpske-svetinje',
  slug: 'italijanski-general-koji-je-stao-uz-srpske-svetinje',

  category:
    language === 'ru'
      ? 'Новости - 21.05.2026.'
      : script === 'cyr'
        ? 'Вести - 21.05.2026.'
        : 'Vesti - 21.05.2026.',

  title:
    language === 'ru'
      ? 'ИТАЛЬЯНСКИЙ ГЕНЕРАЛ, КОТОРЫЙ ВСТАЛ НА ЗАЩИТУ СЕРБСКИХ СВЯТЫНЬ — ЧЕСТЬ ВО ВРЕМЯ ПОГРОМА'
      : script === 'cyr'
        ? 'ИТАЛИЈАНСКИ ГЕНЕРАЛ КОЈИ ЈЕ СТАО УЗ СРПСКЕ СВЕТИЊЕ — ЧАСТ У ВРЕМЕНУ ПОГРОМА'
        : 'ITALIJANSKI GENERAL KOJI JE STAO UZ SRPSKE SVETINJE — ČAST U VREMENU POGROMA',

  excerpt:
    language === 'ru'
      ? 'Во время мартовского погрома 2004 года итальянские десантники KFOR во главе с генералом Иубини встали на защиту сербских святынь и мирного населения, предотвратив разрушение важного духовного наследия.'
      : script === 'cyr'
        ? 'Током мартовског погрома 2004. године, италијански падобранци КФОР-а предвођени генералом Иубинијем стали су у одбрану српских светиња и народа, спречивши уништење значајног духовног наслеђа.'
        : 'Tokom martovskog pogroma 2004. godine, italijanski padobranci KFOR-a predvođeni generalom Iubinijem stali su u odbranu srpskih svetinja i naroda, sprečivši uništenje značajnog duhovnog nasleđa.',

  image: '/static/images/italijanski-general.jpg',
},
    {
  href: '/vesti/spasovdan',
  slug: 'spasovdan',

  category:
    language === 'ru'
      ? 'Новости - 21.05.2026.'
      : script === 'cyr'
        ? 'Вести - 21.05.2026.'
        : 'Vesti - 21.05.2026.',

  title:
    language === 'ru'
      ? 'СПАСОВДАН — ПРАЗДНИК ВОЗНЕСЕНИЯ ХРИСТОВА, ОБЪЕДИНЯЮЩИЙ ВЕРУ, ИСТОРИЮ И ТРАДИЦИИ'
      : script === 'cyr'
        ? 'СПАСОВДАН — ПРАЗНИК ХРИСТОВОГ ВАЗНЕСЕЊА КОЈИ СПАЈА ВЕРУ, ИСТОРИЈУ И ТРАДИЦИЈУ'
        : 'SPASOVDAN – PRAZNIK HRISTOVOG VAZNESENJA KOJI SPAJA VERU, ISTORIJU I TRADICIJU',

  excerpt:
    language === 'ru'
      ? 'Сербская православная церковь отмечает Спасовдан — праздник Вознесения Христова, который символизирует завершение его земной миссии и начало распространения христианской веры.'
      : script === 'cyr'
        ? 'Српска православна црква обележава Спасовдан — празник Христовог вазнесења, који симболизује завршетак његовог земаљског послања и почетак ширења хришћанске вере.'
        : 'Srpska pravoslavna crkva obeležava Spasovdan — praznik Hristovog vaznesenja, koji simbolizuje završetak njegovog zemaljskog poslanja i početak širenja hrišćanske vere.',

  image: '/static/images/spasovdan.jpg',
},
    {
  href: '/vesti/bogorodicin-pojas-krenuo-ka-srbiji',
  slug: 'bogorodicin-pojas-krenuo-ka-srbiji',

  category:
    language === 'ru'
      ? 'Новости - 20.05.2026.'
      : script === 'cyr'
        ? 'Вести - 20.05.2026.'
        : 'Vesti - 20.05.2026.',

  title:
    language === 'ru'
      ? 'ПОЯС ПРЕСВЯТОЙ БОГОРОДИЦЫ НАПРАВИЛСЯ В СЕРБИЮ — ВЕРУЮЩИЕ С НЕТЕРПЕНИЕМ ОЖИДАЮТ СВЯТЫНЮ'
      : script === 'cyr'
        ? 'БОГОРОДИЧИН ПОЈАС КРЕНУО КА СРБИЈИ — ВЕРНИЦИ СА НЕСТРПЉЕЊЕМ ОЧЕКУЈУ СВЕТИЊУ'
        : 'BOGORODIČIN POJAS KRENUO KA SRBIJI — VERNICI SA NESTRPLJENJEM OČEKUJU SVETINJU',

  excerpt:
    language === 'ru'
      ? 'Пояс Пресвятой Богородицы отправился в Сербию, где ожидается событие, которое соберёт тысячи верующих. Это один из важнейших духовных моментов года.'
      : script === 'cyr'
        ? 'Богородичин појас кренуо је ка Србији, где се очекује долазак који ће окупити хиљаде верника. Ово је један од најзначајнијих духовних догађаја године.'
        : 'Bogorodičin pojas krenuo je ka Srbiji, gde se očekuje dolazak koji će okupiti hiljade vernika. Ovo je jedan od najznačajnijih duhovnih događaja godine.',

  image: '/static/images/bogorodicin-pojas.jpeg',
},
    {
  href: '/vesti/u-nisu-mural-nikolaju-rajevskom',
  slug: 'u-nisu-mural-nikolaju-rajevskom',

  category:
    language === 'ru'
      ? 'Новости - 20.05.2026.'
      : script === 'cyr'
        ? 'Вести - 20.05.2026.'
        : 'Vesti - 20.05.2026.',

  title:
    language === 'ru'
      ? 'В НИШЕ ОТКРЫТ МУРАЛ В ЧЕСТЬ РУССКОГО ГЕРОЯ НИКОЛАЯ РАЕВСКОГО'
      : script === 'cyr'
        ? 'У НИШУ ОТКРИВЕН МУРАЛ РУСКОМ ХЕРОЈУ НИКОЛАЈУ РАЈЕВСКОМ'
        : 'U NIŠU OTKRIVEN MURAL RUSKOM HEROJU NIKOLAJU RAJEVSKOM',

  excerpt:
    language === 'ru'
      ? 'В Нише состоялось торжественное открытие мурала, посвящённого герою Сербско-турецкой войны — полковнику Николаю Раевскому. Это событие стало частью подготовки к 150-летию начала войны и символом сербско-русского братства.'
      : script === 'cyr'
        ? 'У Нишу је свечано откривен мурал посвећен хероју Српско-турског рата, пуковнику Николају Рајевском. Овај догађај део је припрема за обележавање 150 година од почетка рата и представља симбол српско-руског братства.'
        : 'U Nišu je svečano otkriven mural posvećen heroju Srpsko-turskog rata, pukovniku Nikolaju Rajevskom. Ovaj događaj deo je priprema za obeležavanje 150 godina od početka rata i predstavlja simbol srpsko-ruskog bratstva.',

  image: '/static/images/nikolaj-rajevski-mural.jpeg',
},
    {
  href: '/vesti/nikolaj-II-romanov',
  slug: 'nikolaj-II-romanov',

  category:
    language === 'ru'
      ? 'Новости - 19.05.2026.'
      : script === 'cyr'
        ? 'Вести - 19.05.2026.'
        : 'Vesti - 19.05.2026.',

  title:
    language === 'ru'
      ? 'ЦАРЬ, КОТОРЫЙ ВСТАЛ ЗА СЕРБИЮ — ПАМЯТЬ О НИКОЛАЕ II РОМАНОВЕ'
      : script === 'cyr'
        ? 'ЦАР КОЈИ ЈЕ СТАО УЗ СРБИЈУ — СЕЋАЊЕ НА НИКОЛАЈА II РОМАНОВА'
        : 'CAR KOJI JE STAO UZ SRBIJU — SEĆANJE NA NIKOLAJA II ROMANOVA',

  excerpt:
    language === 'ru'
      ? '«Вы не будете на меня сердиться, господа, что я прежде всего русский…» Эти слова отражают личность императора Николая II Романова — правителя, который в судьбоносный момент встал на сторону Сербии. Его решение в 1914 году стало одним из ключевых событий начала Первой мировой войны и навсегда закрепило его имя в памяти сербского народа.'
      : script === 'cyr'
        ? '„Нећете ми замерити, господо, што сам пре свега Рус…“ Ове речи најбоље описују личност цара Николаја II Романова — владара који је у судбинском тренутку стао уз Србију. Његова одлука 1914. године постала је један од кључних момената почетка Првог светског рата и заувек га уписала у памћење српског народа.'
        : '„Nećete mi zameriti, gospodo, što sam pre svega Rus…“ Ove reči najbolje opisuju ličnost cara Nikolaja II Romanova — vladara koji je u sudbinskom trenutku stao uz Srbiju. Njegova odluka 1914. godine postala je jedan od ključnih momenata početka Prvog svetskog rata i zauvek ga upisala u pamćenje srpskog naroda.',

  image: '/static/images/nikolaj-II-romanov.jpg',
},
    {
  href: '/vesti/secanje-na-vojvodu-putnika',
  slug: 'secanje-na-vojvodu-putnika',

  category:
    language === 'ru'
      ? 'Новости - 19.05.2026.'
      : script === 'cyr'
        ? 'Вести - 19.05.2026.'
        : 'Vesti - 19.05.2026.',

  title:
    language === 'ru'
      ? 'ПАМЯТЬ О ВОЕВОДЕ РАДОМИРЕ ПУТНИКЕ — СТРАТЕГЕ, ОСТАВИВШЕМ СЛЕД В ИСТОРИИ СЕРБИИ'
      : script === 'cyr'
        ? 'СЕЋАЊЕ НА ВОЈВОДУ РАДОМИРА ПУТНИКА — СТРАТЕГА КОЈИ ЈЕ ОБЕЛЕЖИО ИСТОРИЈУ СРБИЈЕ'
        : 'SEĆANJE NA VOJVODU RADOMIRA PUTNIKA — STRATEGA KOJI JE OBELEŽIO ISTORIJU SRBIJE',

  excerpt:
    language === 'ru'
      ? '«Родину защищают знанием, честью и единством». Эти слова точно отражают наследие воеводы Radomir Putnik — одного из величайших военачальников в истории Сербии. В должности начальника Верховного командования он вел сербскую армию через самые тяжелые испытания Балканских войн и Первой мировой войны.'
      : script === 'cyr'
        ? '„Отаџбина се брани знањем, чашћу и слогом.“ Овим речима најпрецизније се описује наслеђе војводе Радомир Путник, једног од највећих војних умова које је Србија имала. Као начелник Врховне команде, предводио је српску војску кроз најтеже тренутке Балканских ратова и Првог светског рата, остављајући дубок траг у борби за слободу.'
        : '„Otadžbina se brani znanjem, čašću i slogom.“ Ovim rečima najpreciznije se opisuje nasleđe vojvode Radomir Putnik, jednog od najvećih vojnih umova koje je Srbija imala. Kao načelnik Vrhovne komande, predvodio je srpsku vojsku kroz najteže trenutke Balkanskih ratova i Prvog svetskog rata, ostavljajući dubok trag u borbi za slobodu.',

  image: '/static/images/radomir-putnik.jpg',
},
    {
  href: '/vesti/okrugli-sto-u-tuli',
  slug: 'okrugli-sto-u-tuli',

  category:
    language === 'ru'
      ? 'Новости - 19.05.2026.'
      : script === 'cyr'
        ? 'Вести - 19.05.2026.'
        : 'Vesti - 19.05.2026.',

  title:
    language === 'ru'
      ? 'КРУГЛЫЙ СТОЛ В ТУЛЕ: ИСТОРИЧЕСКАЯ ПАМЯТЬ ПОД УДАРОМ ФАЛЬСИФИКАЦИЙ'
      : script === 'cyr'
        ? 'Округли сто у Тули: Историјско памћење на удару фалсификата'
        : 'Okrugli sto u Tuli: Istorijsko pamćenje na udaru falsifikata',

  excerpt:
    language === 'ru'
      ? 'Тула, 15 мая 2026 г. – В Тульском государственном университете состоялся международный круглый стол на тему «Сохранение исторической памяти и противодействие фальсификации истории».'
      : script === 'cyr'
        ? 'Тула, 15. мај 2026. године – На Тулском државном универзитету одржан је међународни округли сто под називом „Очување историјског памћења и супротстављање фалсификовању историје”.'
        : 'Tula, 15. maj 2026. godine – Na Tulskom državnom univerzitetu održan je međunarodni okrugli sto pod nazivom „Očuvanje istorijskog pamćenja i suprotstavljanje falsifikovanju istorije”.',

  image: '/static/images/okrugli-sto-3.jpeg',
},
    {
  href: '/vesti/osnovci-koji-pamte',
  slug: 'osnovci-koji-pamte',

  category:
    language === 'ru'
      ? 'Новости - 18.05.2026.'
      : script === 'cyr'
        ? 'Вести - 18.05.2026.'
        : 'Vesti - 18.05.2026.',

  title:
    language === 'ru'
      ? 'ДЕТИ, КОТОРЫЕ ПОМНЯТ: ШКОЛЬНИКИ ИЗ НОВИ-САДА В СЕРДЦЕ КОСОВО И МЕТОХИИ'
      : script === 'cyr'
        ? 'ДЕЦА КОЈА ПАМТЕ: ОСНОВЦИ ИЗ НОВОГ САДА У СРЦУ КОСОВА И МЕТОХИЈЕ'
        : 'DECA KOJA PAMTE: OSNOVCI IZ NOVOG SADA U SRCU KOSOVA I METOHIJE',

  excerpt:
    language === 'ru'
      ? 'Школьники из Нови-Сада провели незабываемые дни в Косово и Метохии, где через общение со сверстниками и посещение святынь познакомились с историей, верой и идентичностью своего народа.'
      : script === 'cyr'
        ? 'Основци из Новог Сада провели су незаборавне дане на Косову и Метохији, где су кроз дружење са вршњацима и обилазак светиња упознали историју, веру и идентитет свог народа.'
        : 'Osnovci iz Novog Sada proveli su nezaboravne dane na Kosovu i Metohiji, gde su kroz druženje sa vršnjacima i obilazak svetinja upoznali istoriju, veru i identitet svog naroda.',

  image: '/static/images/deca-koja-pamte.jpg',
},
    {
  href: '/vesti/pakla-38-dana-za-srpske-vojnike',
  slug: 'pakla-38-dana-za-srpske-vojnike',

  category:
    language === 'ru'
      ? 'Новости - 18.05.2026.'
      : script === 'cyr'
        ? 'Вести - 18.05.2026.'
        : 'Vesti - 18.05.2026.',

  title:
    language === 'ru'
      ? '38 ДНЕЙ АДА: СЕРБСКИЕ СОЛДАТЫ ПРОШЛИ ЧЕРЕЗ ПЫТКИ ОТ КОШАР ДО ТАЙНЫХ ТЮРЕМ В ГЕРМАНИИ'
      : script === 'cyr'
        ? '38 ДАНА ПАКЛА: СРПСКИ ВОЈНИЦИ ПРОШЛИ КРОЗ ТОРТУРУ ОД КОШАРА ДО ТАЈНИХ ЗАТВОРА У НЕМАЧКОЈ'
        : '38 DANA PAKLA: SRPSKI VOJNICI PROŠLI KROZ TORTURU OD KOŠARA DO TAJNIH ZATVORA U NEMAČKOJ',

  excerpt:
    language === 'ru'
      ? 'Сербские солдаты Шефко Таирович и Бобан Миленкович пережили 38 дней жестоких пыток после захвата у Юника в 1999 году, но отказались подписать ложные признания.'
      : script === 'cyr'
        ? 'Српски војници Шефко Таировић и Бобан Миленковић преживели су 38 дана тешке тортуре након заробљавања код Јуника 1999. године, али су одбили да потпишу лажна признања.'
        : 'Srpski vojnici Šefko Tairović i Boban Milenković preživeli su 38 dana teške torture nakon zarobljavanja kod Junika 1999. godine, ali su odbili da potpišu lažna priznanja.',

  image: '/static/images/dvojica-srpskih-vojnika.jpg',
},
    {
  href: '/vesti/novak-ujedinitelj',
  slug: 'novak-ujedinitelj',

  category:
    language === 'ru'
      ? 'Новости - 17.05.2026.'
      : script === 'cyr'
        ? 'Вести - 17.05.2026.'
        : 'Vesti - 17.05.2026.',

  title:
    language === 'ru'
      ? 'НОВАК — ОБЪЕДИНИТЕЛЬ: ПОСЛЕДНЯЯ НАДЕЖДА НА ЕДИНСТВО СЕРБИИ?'
      : script === 'cyr'
        ? 'НОВАК — УЈЕДИНИТЕЉ: ПОСЛЕДЊА НАДА ЗА ЈЕДИНСТВО СРБИЈЕ?'
        : 'NOVAK UJEDINITELJ: POSLEDNJA NADA ZA JEDINSTVO SRBIJE?',

  excerpt:
    language === 'ru'
      ? 'В условиях глубокого общественного раскола всё чаще звучит призыв к Новаку Джоковичу — символу доверия и единства — включиться в судьбоносный процесс сохранения Сербии.'
      : script === 'cyr'
        ? 'У условима дубоке друштвене подељености све чешће се упућује позив Новаку Ђоковићу — симболу поверења и јединства — да се укључи у судбински процес очувања Србије.'
        : 'U uslovima duboke društvene podeljenosti sve češće se upućuje poziv Novaku Đokoviću — simbolu poverenja i jedinstva — da se uključi u sudbinski proces očuvanja Srbije.',

  image: '/static/images/novak.jpeg',
},
    {
  href: '/vesti/hilandarske-svetinje-u-beogradu',
  slug: 'hilandarske-svetinje-u-beogradu',

  category:
    language === 'ru'
      ? 'Новости - 15.05.2026.'
      : script === 'cyr'
        ? 'Вести - 15.05.2026.'
        : 'Vesti - 15.05.2026.',

  title:
    language === 'ru'
      ? 'СВЯТЫНИ ХИЛАНДАРА ПРИБЫВАЮТ В БЕЛГРАД: ИСТОРИЧЕСКОЕ СОБЫТИЕ К 850-ЛЕТИЮ СВЯТОГО САВВЫ'
      : script === 'cyr'
        ? 'СВЕТИЊЕ ХИЛАНДАРА СТИЖУ У БЕОГРАД: ИСТОРИЈСКИ ДОГАЂАЈ ПОВОДОМ 850 ГОДИНА СВЕТОГ САВЕ'
        : 'HILANDARSKE SVETINJE STIŽU U BEOGRAD: ISTORIJSKI DOGAĐAJ POVODOM 850 GODINA SVETOG SAVE',

  excerpt:
    language === 'ru'
      ? 'Белград примет уникальные святыни из Хиландара поводом 850-летия со дня рождения Святого Саввы — событие, имеющее огромное значение для сербского народа и православной веры.'
      : script === 'cyr'
        ? 'Београд ће угостити драгоцене светиње из Хиландара поводом 850 година од рођења Светог Саве — догађај од изузетног значаја за српски народ и православну веру.'
        : 'Beograd će ugostiti dragocene svetinje iz Hilandara povodom 850 godina od rođenja Svetog Save — događaj od izuzetnog značaja za srpski narod i pravoslavnu veru.',

  image: '/static/images/hilandarske-svetinje.jpg',
},
    {
  href: '/vesti/sport/finale-kupa-crvena-zvezda-vojvodina',
  slug: 'finale-kupa-crvena-zvezda-vojvodina',

  category:
    language === 'ru'
      ? 'Новости - 13.05.2026.'
      : script === 'cyr'
        ? 'Вести - 13.05.2026.'
        : 'Vesti - 13.05.2026.',

  title:
    language === 'ru'
      ? 'ФИНАЛ, КОТОРЫЙ ЗАЖИГАЕТ СЕРБИЮ: «ЦРВЕНА ЗВЕЗДА» ПРОТИВ «ВОЙВОДИНЫ»'
      : script === 'cyr'
        ? 'ФИНАЛЕ КОЈЕ ПАЛИ СРБИЈУ: ЗВЕЗДА И ВОЈВОДИНА У БОРБИ ЗА ТРОФЕЈ'
        : 'FINALE KOJE PALI SRBIJU: ZVEZDA I VOJVODINA U BORBI ZA TROFEJ',

  excerpt:
    language === 'ru'
      ? 'Сегодня вечером «Црвена звезда» и «Войводина» играют финал — один матч, один трофей, одна история.'
      : script === 'cyr'
        ? 'Вечерас Црвена звезда и Војводина играју финале — један меч, један трофеј, једна историја.'
        : 'Večeras Crvena zvezda i Vojvodina igraju finale — jedan meč, jedan trofej, jedna istorija.',

  image: '/static/images/finale-kupa.jpg',
},
    {
  href: '/vesti/petrus-zaboravljena-tvrdjava',
  slug: 'petrus-zaboravljena-tvrdjava',

  category:
    language === 'ru'
      ? 'Новости - 13.05.2026.'
      : script === 'cyr'
        ? 'Вести - 13.05.2026.'
        : 'Vesti - 13.05.2026.',

  title:
    language === 'ru'
      ? 'ПЕТРУС — ЗАБЫТАЯ КРЕПОСТЬ, КОТОРАЯ ВСЁ ЕЩЁ ХРАНИТ ДУХ СЕРБСКОЙ ИСТОРИИ'
      : script === 'cyr'
        ? 'ПЕТРУС – ЗАБОРАВЉЕНА ТВРЂАВА КОЈА И ДАЉЕ ЧУВА ДУХ СРПСКЕ ИСТОРИЈЕ'
        : 'PETRUS – ZABORAVLJENA TVRĐAVA KOJA I DALJE ČUVA DUH SRPSKE ISTORIJE',

  excerpt:
    language === 'ru'
      ? 'Недалеко от Парачина находятся остатки крепости Петрус — тихого, но мощного свидетеля сербской истории и духовного наследия Петрушской области.'
      : script === 'cyr'
        ? 'Недалеко од Параћина налазе се остаци тврђаве Петрус — тихог, али снажног сведока српске историје и духовног наслеђа Петрушке области.'
        : 'Nedaleko od Paraćina nalaze se ostaci tvrđave Petrus — tihog, ali snažnog svedoka srpske istorije i duhovnog nasleđa Petruške oblasti.',

  image: '/static/images/petrus-tvrdjava.jpg',
},
    {
  href: '/vesti/srpska-sela-kod-srebrenice-u-plamenu',
  slug: 'srpska-sela-kod-srebrenice-u-plamenu',

  category:
    language === 'ru'
      ? 'Новости - 12.05.2026.'
      : script === 'cyr'
        ? 'Вести - 12.05.2026.'
        : 'Vesti - 12.05.2026.',

  title:
    language === 'ru'
      ? 'СЕРБСКИЕ СЁЛА У СРЕБРЕНИЦЫ В ОГНЕ: 34 ГОДА СО ДНЯ «МАЙСКИХ КОСТРОВ»'
      : script === 'cyr'
        ? 'СРПСКА СЕЛА КОД СРЕБРЕНИЦЕ У ПЛАМЕНУ: 34 ГОДИНЕ ОД „МАЈСКИХ ЛОМАЧА“'
        : 'SRPSKA SELA KOD SREBRENICE U PLAMENU: 34 GODINE OD „MAJSKIH LOMAČA“',

  excerpt:
    language === 'ru'
      ? '12 мая 1992 года сербские сёла Медже, Осредак, Виогор и Ораховица возле Сребреницы подверглись тяжёлому нападению, в ходе которого были сожжены дома и убиты мирные жители.'
      : script === 'cyr'
        ? 'На дан Светог Василија Острошког 1992. године српска села код Сребренице претрпела су тежак напад у којем су спаљене куће и страдали бројни цивили.'
        : 'Na dan Svetog Vasilija Ostroškog 1992. godine srpska sela kod Srebrenice pretrpela su težak napad u kojem su spaljene kuće i stradali brojni civili.',

  image: '/static/images/srpska-sela-kod-srebrenice.jpg',
},
    {
  href: '/vesti/dan-vojske-republike-srpske',
  slug: 'dan-vojske-republike-srpske',

  category:
    language === 'ru'
      ? 'Новости - 12.05.2026.'
      : script === 'cyr'
        ? 'Вести - 12.05.2026.'
        : 'Vesti - 12.05.2026.',

  title:
    language === 'ru'
      ? 'РЕСПУБЛИКА СЕРБСКАЯ ОТМЕЧАЕТ ДЕНЬ АРМИИ — ПАМЯТЬ О 23 659 ПОГИБШИХ БОЙЦАХ'
      : script === 'cyr'
        ? 'РЕПУБЛИКА СРПСКА ОБЕЛЕЖАВА ДАН ВОЈСКЕ — СЕЋАЊЕ НА 23.659 ПОГИНУЛИХ БОРАЦА'
        : 'REPUBLIKA SRPSKA OBELEŽAVA DAN VOJSKE — SEĆANJE NA 23.659 POGINULIH BORACA',

  excerpt:
    language === 'ru'
      ? 'В Баня-Луке и Биелине проходят мероприятия по случаю Дня Армии Республики Сербской — панихиды, возложение венков и торжественное шествие в память о погибших бойцах.'
      : script === 'cyr'
        ? 'У Бањалуци и Бијељини обележава се Дан Војске Републике Српске уз парастосе, полагање венаца и свечани дефиле у част погинулих бораца.'
        : 'U Banjaluci i Bijeljini obeležava se Dan Vojske Republike Srpske uz parastose, polaganje venaca i svečani defile u čast poginulih boraca.',

  image: '/static/images/dan-vojske-rs.jpg',
},
    {
  href: '/vesti/rusija-vraca-zemljiste-crkvi',
  slug: 'rusija-vraca-zemljiste-crkvi',

  category:
    language === 'ru'
      ? 'Новости - 11.05.2026.'
      : script === 'cyr'
        ? 'Вести - 11.05.2026.'
        : 'Vesti - 11.05.2026.',

  title:
    language === 'ru'
      ? 'РОССИЯ ВОЗВРАЩАЕТ ЗЕМЛЮ МОНАСТЫРЯ ВОЙЛОВИЦА СЕРБСКОЙ ПРАВОСЛАВНОЙ ЦЕРКВИ'
      : script === 'cyr'
        ? 'РУСИЈА ВРАЋА ЗЕМЉИШТЕ МАНАСТИРА ВОЈЛОВИЦА СРПСКОЈ ПРАВОСЛАВНОЈ ЦРКВИ'
        : 'RUSIJA VRAĆA ZEMLJIŠTE MANASTIRA VOJLOVICA SRPSKOJ PRAVOSLAVNOJ CRKVI',

  excerpt:
    language === 'ru'
      ? 'Земля монастыря Войловица, расположенная на территории нефтеперерабатывающего завода в Панчево, будет возвращена Сербской православной церкви после подписания соглашения между митрополитом Банатским Никанором и генеральным директором NIS Кириллом Тюрденевым.'
      : script === 'cyr'
        ? 'Земљиште манастира Војловица, које се налази у кругу рафинерије Панчево, биће враћено Српској православној цркви након споразума који су потписали митрополит банатски Никанор и генерални директор НИС-а Кирил Тјурдењев.'
        : 'Zemljište manastira Vojlovica, koje se nalazi u krugu rafinerije Pančevo, biće vraćeno Srpskoj pravoslavnoj crkvi nakon sporazuma koji su potpisali mitropolit banatski Nikanor i generalni direktor NIS-a Kiril Tjurdenjev.',

  image: '/static/images/rusija-daje-zemljiste.jpg',
},
    {
  href: '/vesti/parada-pobede-u-moskvi',
  slug: 'parada-pobede-u-moskvi',

  category:
    language === 'ru'
      ? 'Новости - 11.05.2026.'
      : script === 'cyr'
        ? 'Вести - 11.05.2026.'
        : 'Vesti - 11.05.2026.',

  title:
    language === 'ru'
      ? 'ПАРАДА ПОБЕДЫ В МОСКВЕ ЗАВЕРШЕНА ВОЗДУШНЫМ СПЕКТАКЛЕМ'
      : script === 'cyr'
        ? 'ПАРАДА ПОБЕДЕ У МОСКВИ ЗАВРШЕНА ВАЗДУШНИМ СПЕКТАКЛОМ'
        : 'PARADA POBEDE U MOSKVI ZAVRŠENA VAZDUŠNIM SPEKTAKLOM',

  excerpt:
    language === 'ru'
      ? 'Парад Победы в Москве завершился впечатляющим воздушным спектаклем: авиационные группы «Русские витязи» и «Стрижи» выполнили манёвр «Кубанский бриллиант», а штурмовики Су-25 окрасили небо в цвета российского флага.'
      : script === 'cyr'
        ? 'Парада победе у Москви завршена је импресивним ваздушним спектаклом: акробатски тимови „Руски витезови“ и „Стрижи“ извели су маневар „Кубански дијамант“, а авиони Су-25 обојили су небо у боје руске заставе.'
        : 'Parada pobede u Moskvi završena je impresivnim vazdušnim spektaklom: akrobatski timovi „Ruski vitezovi“ i „Striži“ izveli su manevar „Kubanski dijamant“, a avioni Su-25 obojili su nebo u boje ruske zastave.',

  image: '/static/images/parada-pobede-u-moskvi.jpg',
},
    {
  href: '/vesti/novac-za-vojni-rok-preusmeren-na-sport-i-kulturu',
  slug: 'novac-za-vojni-rok-preusmeren-na-sport-i-kulturu',

  category:
    language === 'ru'
      ? 'Новости - 11.05.2026.'
      : script === 'cyr'
        ? 'Вести - 11.05.2026.'
        : 'Vesti - 11.05.2026.',

  title:
    language === 'ru'
      ? 'СРЕДСТВА ДЛЯ ВОЕННОЙ СЛУЖБЫ ПЕРЕНАПРАВЛЕНЫ НА СПОРТ И КУЛЬТУРУ'
      : script === 'cyr'
        ? 'НОВАЦ ЗА ВОЈНИ РОК ПРЕУСМЕРЕН НА СПОРТ И КУЛТУРУ'
        : 'NOVAC ZA VOJNI ROK PREUSMEREN NA SPORT I KULTURU',

  excerpt:
    language === 'ru'
      ? 'Правительство Сербии перенаправило около 2,5 миллиона евро, ранее предназначенных для реализации обязательной военной службы, Министерствам спорта и культуры.'
      : script === 'cyr'
        ? 'Влада Србије преусмерила је око 2,5 милиона евра, првобитно намењених за реализацију обавезног војног рока, министарствима спорта и културе.'
        : 'Vlada Srbije preusmerila je oko 2,5 miliona evra, prvobitno namenjenih za realizaciju obaveznog vojnog roka, ministarstvima sporta i kulture.',

  image: '/static/images/novac-za-vojni-rok.jpg',
},
    {
  href: '/vesti/premijera-filma-avgust',
  slug: 'premijera-filma-avgust',

  category:
    language === 'ru'
      ? 'Новости - 06.05.2026.'
      : script === 'cyr'
        ? 'Вести - 06.05.2026.'
        : 'Vesti - 06.05.2026.',

  title:
    language === 'ru'
      ? 'ПРЕМЬЕРА ВОЕННОЙ ДРАМЫ «АВГУСТ» В РУССКОМ ДОМЕ В БЕЛГРАДЕ'
      : script === 'cyr'
        ? 'ПРЕМИЈЕРА РУСКЕ ВОЈНЕ ДРАМЕ „АВГУСТ“ У РУСКОМ ДОМУ У БЕОГРАДУ'
        : 'PREMIJERA RUSKE VOJNE DRAME „AVGUST“ U RUSKOM DOMU U BEOGRADU',

  excerpt:
    language === 'ru'
      ? '9 мая в Русском доме в Белграде состоится премьерный показ новой российской военной драмы «Август» с сербскими субтитрами.'
      : script === 'cyr'
        ? '9. маја у Руском дому у Београду биће одржана премијерна пројекција нове руске војне драме „Август“ са српским титловима.'
        : '9. maja u Ruskom domu u Beogradu biće održana premijerna projekcija nove ruske vojne drame „Avgust“ sa srpskim titlovima.',

  image: '/static/images/avgust.jpg',
},
    {
  href: '/vesti/nagrada-evroazije-2026',
  slug: 'nagrada-evroazije-2026',

  category:
    language === 'ru'
      ? 'Новости - 05.05.2026.'
      : script === 'cyr'
        ? 'Вести - 05.05.2026.'
        : 'Vesti - 05.05.2026.',

  title:
    language === 'ru'
      ? 'ПРЕМИЯ «ЕВРАЗИЯ 2026»: ОТКРЫТ ПРИЁМ ЗАЯВОК НА ЛУЧШИЕ ПРОЕКТЫ СО ВСЕГО МИРА'
      : script === 'cyr'
        ? 'НАГРАДА ЕВРОАЗИЈЕ 2026: ОТВОРЕНЕ ПРИЈАВЕ ЗА НАЈБОЉЕ ПРОЈЕКТЕ ИЗ ЦЕЛОГ СВЕТА'
        : 'NAGRADA EVROAZIJE 2026: OTVORENE PRIJAVE ZA NAJBOLJE PROJEKTE IZ CELOG SVETA',

  excerpt:
    language === 'ru'
      ? 'Открыт приём заявок на международную премию «Евразия». Призовой фонд составляет 17 миллионов рублей, а финалисты представят проекты в Москве.'
      : script === 'cyr'
        ? 'Отворене су пријаве за међународну награду Евроазије. Наградни фонд износи 17 милиона рубаља, а финалисти ће представити пројекте у Москви.'
        : 'Otvorene su prijave za međunarodnu nagradu Evroazije. Nagradni fond iznosi 17 miliona rubalja, a finalisti će predstaviti projekte u Moskvi.',

  image: '/static/images/nagrada-evroazije.png',
},
    {
  href: '/vesti/sport/srbija-okuplja-tim-za-ligu-nacija',
  slug: 'srbija-okuplja-tim-za-ligu-nacija',

  category:
    language === 'ru'
      ? 'Новости - 04.05.2026.'
      : script === 'cyr'
        ? 'Вести - 04.05.2026.'
        : 'Vesti - 04.05.2026.',

  title:
    language === 'ru'
      ? 'СЕРБИЯ СОБИРАЕТ СОСТАВ НА ЛИГУ НАЦИЙ: ТРИ ИГРОКА ИЗ РОССИЙСКОГО ЧЕМПИОНАТА'
      : script === 'cyr'
        ? 'СРБИЈА ОКУПЉА ТИМ ЗА ЛИГУ НАЦИЈА: ТРИ ИГРАЧА ИЗ РУСКОГ ПРВЕНСТВА'
        : 'SRBIJA OKUPLJA TIM ZA LIGU NACIJA: TRI IGRAČA IZ RUSKOG PRVENSTVA',

  excerpt:
    language === 'ru'
      ? 'Три сербских волейболиста из российского чемпионата получили вызов в сборную Сербии на Лигу наций.'
      : script === 'cyr'
        ? 'Тројица српских одбојкаша из руског првенства добили су позив у репрезентацију Србије за Лигу нација.'
        : 'Trojica srpskih odbojkaša iz ruskog prvenstva dobili su poziv u reprezentaciju Srbije za Ligu nacija.',

  image: '/static/images/liga-nacije.jpg',
},
    {
  href: '/vesti/razvoj-saradnje-srbije-i-stavropolja',
  slug: 'razvoj-saradnje-srbije-i-stavropolja',

  category:
    language === 'ru'
      ? 'Новости - 30.04.2026.'
      : script === 'cyr'
        ? 'Вести - 30.04.2026.'
        : 'Vesti - 30.04.2026.',

  title:
    language === 'ru'
      ? 'СТАВРОПОЛЬ И СЕРБИЯ УКРЕПЛЯЮТ СОТРУДНИЧЕСТВО'
      : script === 'cyr'
        ? 'СТАВРОПОЉ И СРБИЈА ЈАЧАЈУ САРАДЊУ'
        : 'STAVROPOLJ I SRBIJA JAČAJU SARADNJU',

  excerpt:
    language === 'ru'
      ? 'Сотрудничество между Сербией и Ставропольским краем выходит на новый уровень — акцент на сельском хозяйстве, совместных проектах и обмене специалистами.'
      : script === 'cyr'
        ? 'Сарадња између Србије и Ставропољског краја добија конкретне обрисе — фокус је на пољопривреди, заједничким пројектима и размени стручњака.'
        : 'Saradnja između Srbije i Stavropoljskog kraja dobija konkretne obrise — fokus je na poljoprivredi, zajedničkim projektima i razmeni stručnjaka.',

  image: '/static/images/saradnja.jpg',
},
    {
  href: '/vesti/murino',
  slug: 'murino',

  category:
    language === 'ru'
      ? 'Новости - 30.04.2026.'
      : script === 'cyr'
        ? 'Вести - 30.04.2026.'
        : 'Vesti - 30.04.2026.',

  title:
    language === 'ru'
      ? 'МУРИНО – 27 ЛЕТ СО ДНЯ ТРАГЕДИИ, КОТОРУЮ НЕЛЬЗЯ ЗАБЫТЬ'
      : script === 'cyr'
        ? 'МУРИНО – 27 ГОДИНА ОД ТРАГЕДИЈЕ КОЈА НЕ СМЕ ДА СЕ ЗАБОРАВИ'
        : 'MURINO – 27 GODINA OD TRAGEDIJE KOJA NE SME DA SE ZABORAVI',

  excerpt:
    language === 'ru'
      ? '27 лет со дня бомбардировки моста в Мурино, где погибли шесть мирных жителей, среди них трое детей — память, которую невозможно стереть.'
      : script === 'cyr'
        ? '27 година од бомбардовања моста у Мурину, где је погинуло шест цивила, међу њима троје деце — сећање које не сме бити заборављено.'
        : '27 godina od bombardovanja mosta u Murinu, gde je poginulo šest civila, među njima troje dece — sećanje koje ne sme biti zaboravljeno.',

  image: '/static/images/murino-1.jpeg',
},
    {
  href: '/vesti/dina-blagojevic',
  slug: 'dina-blagojevic',

  category:
    language === 'ru'
      ? 'Новости - 29.04.2026.'
      : script === 'cyr'
        ? 'Вести - 29.04.2026.'
        : 'Vesti - 29.04.2026.',

  title:
    language === 'ru'
      ? 'ДИНА БЛАГОЕВИЧ: СЕРБСКАЯ ФУТБОЛИСТКА В СОСТАВЕ МОСКОВСКОГО «СПАРТАКА»'
      : script === 'cyr'
        ? 'ДИНА БЛАГОЈЕВИЋ: СРПСКА ФУДБАЛЕРКА У ТИМУ РУСКОГ СПАРТАКА'
        : 'DINA BLAGOJEVIĆ: SRPSKA FUDBALERKA U TIMU RUSKOG SPARTAKA',

  excerpt:
    language === 'ru'
      ? 'Сербская футболистка Дина Благоевич покоряет Москву вместе со «Спартаком» — история успеха, силы и нового начала.'
      : script === 'cyr'
        ? 'Српска фудбалерка Дина Благојевић осваја Москву са Спартаком — прича о успеху, снази и новом почетку.'
        : 'Srpska fudbalerka Dina Blagojević osvaja Moskvu sa Spartakom — priča o uspehu, snazi i novom početku.',

  image: '/static/images/dina-blagojevic.jpg',
},
    {
  href: '/vesti/intervju-sa-ocem-aleksandra-bijelica',
  slug: 'intervju-sa-ocem-aleksandra-bijelica',

  category:
    language === 'ru'
      ? 'Интервью - 29.04.2026.'
      : script === 'cyr'
        ? 'Интервју - 29.04.2026.'
        : 'Intervju - 29.04.2026.',

  title:
    language === 'ru'
      ? '«СПАСИБО ТЕБЕ, СЫН»: ОТЕЦ ГЕРОЯ АЛЕКСАНДРА БИЕЛИЧА — СЛОВА, КОТОРЫЕ РАЗБИВАЮТ СЕРДЦЕ'
      : script === 'cyr'
        ? '„ХВАЛА ТИ, СИНЕ“ — ОТАЦ ХЕРОЈА АЛЕКСАНДРА БИЈЕЛИЋА: РЕЧИ КОЈЕ ЛЕДЕ КРВ У ЖИЛАМА'
        : '„HVALA TI, SINE“ — OTAC HEROJA ALEKSANDRA BIJELIĆA: REČI KOJE LEDE KRV U ŽILAMA',

  excerpt:
    language === 'ru'
      ? 'Эмоциональное свидетельство отца о сыне-офицере, о чести, боли и гордости. Интервью, которое невозможно прочитать без эмоций.'
      : script === 'cyr'
        ? 'Потресно сведочанство оца о сину официра, о части, болу и поносу. Интервју који никога не оставља равнодушним.'
        : 'Potresno svedočanstvo oca o sinu oficiru, o časti, bolu i ponosu. Intervju koji nikoga ne ostavlja ravnodušnim.',

  image: '/static/images/otac-aleksandra-bijelica.jpeg',
},
    {
  href: '/vesti/pismo-pjer-anri-binel',
  slug: 'pismo-pjer-anri-binel',

  category:
    language === 'ru'
      ? 'Новости - 28.04.2026.'
      : script === 'cyr'
        ? 'Вести - 28.04.2026.'
        : 'Vesti - 28.04.2026.',

  title:
    language === 'ru'
      ? 'ПИСЬМО И ПОСЛАНИЕ ПЬЕРА АНРИ БИНЕЛЯ СЕРБСКОМУ НАРОДУ: СЛОВА ДРУГА, КОТОРЫЙ ВСТАЛ НА СТОРОНУ СЕРБИИ'
      : script === 'cyr'
        ? 'ПИСМО И ПОРУКА ПЈЕРА АНРИЈА БИНЕЛА СРПСКОМ НАРОДУ: РЕЧИ ПРИЈАТЕЉА КОЈИ ЈЕ СТАО УЗ СРБИЈУ'
        : 'PISMO I PORUKA PJERA ANRIJA BINELA SRPSKOM NARODU: REČI PRIJATELJA KOJI JE STAO UZ SRBIJU',

  excerpt:
    language === 'ru'
      ? 'Пьер Анри Бинель оставил сербскому народу сильное послание о чести, правде и дружбе. Слова человека, который не согласился молчать перед несправедливостью.'
      : script === 'cyr'
        ? 'Пјер Анри Бинел оставио је српском народу снажну поруку о части, истини и пријатељству. Речи човека који није пристао да ћути пред неправдом.'
        : 'Pjer Anri Binel ostavio je srpskom narodu snažnu poruku o časti, istini i prijateljstvu. Reči čoveka koji nije pristao da ćuti pred nepravdom.',

  image: '/static/images/pismo-srbiji.jpeg',
},
    {
  href: '/vesti/osnovan-klub-mladih-ruskog-istorijskog-drustva',
  slug: 'osnovan-klub-mladih-ruskog-istorijskog-drustva',

  category:
    language === 'ru'
      ? 'Новости - 28.04.2026.'
      : script === 'cyr'
        ? 'Вести - 28.04.2026.'
        : 'Vesti - 28.04.2026.',

  title:
    language === 'ru'
      ? 'В СЕРБИИ СОЗДАН КЛУБ МОЛОДЁЖИ РОССИЙСКОГО ИСТОРИЧЕСКОГО ОБЩЕСТВА: НОВЫЙ ШАГ В СОХРАНЕНИИ ПАМЯТИ'
      : script === 'cyr'
        ? 'У СРБИЈИ ОСНОВАН КЛУБ МЛАДИХ РУСКОГ ИСТОРИЈСКОГ ДРУШТВА: НОВА СНАГА ЗА ОЧУВАЊЕ ПАМЋЕЊА'
        : 'U SRBIJI OSNOVAN KLUB MLADIH RUSKOG ISTORIJSKOG DRUŠTVA: NOVA SNAGA ZA OČUVANJE PAMĆENJA',

  excerpt:
    language === 'ru'
      ? 'В Белграде прошла учредительная конференция Клуба молодёжи РИО. Молодёжь берёт на себя важную роль в сохранении исторической памяти и укреплении российско-сербских связей.'
      : script === 'cyr'
        ? 'У Београду одржана оснивачка конвенција Клуба младих РИД. Млади преузимају кључну улогу у очувању историјског памћења и јачању српско-руских веза.'
        : 'U Beogradu održana osnivačka konvencija Kluba mladih RID. Mladi preuzimaju ključnu ulogu u očuvanju istorijskog pamćenja i jačanju srpsko-ruskih veza.',

  image: '/static/images/izlozba-7.jpeg',
},
    {
  href: '/vesti/pjer-anri-binel',
  slug: 'pjer-anri-binel',

  category:
    language === 'ru'
      ? 'Новости - 27.04.2026.'
      : script === 'cyr'
        ? 'Вести - 27.04.2026.'
        : 'Vesti - 27.04.2026.',

  title:
    language === 'ru'
      ? 'ФРАНЦУЗ, КОТОРЫЙ РИСКНУЛ ВСЕМ РАДИ СЕРБИИ: ПЬЕР АНРИ БИНЕЛ — НАСТОЯЩИЙ ГЕРОЙ'
      : script === 'cyr'
        ? 'ФРАНЦУЗ КОЈИ ЈЕ РИЗИКОВАО СВЕ ЗБОГ СРБИЈЕ: ПЈЕР АНРИ БИНЕЛ ИСТИНСКИ ХЕРОЈ'
        : 'FRANCUZ KOJI JE RIZIKOVAO SVE ZBOG SRBIJE: PJER ANRI BINEL ISTINSKI HEROJ',

  excerpt:
    language === 'ru'
      ? 'Бывший майор французской военной разведки пожертвовал карьерой, чтобы помочь Сербии в тяжёлые дни. Завтра публикуем и его письмо.'
      : script === 'cyr'
        ? 'Бивши мајор француске војне обавештајне службе жртвовао је каријеру како би помогао Србији у тешким данима. Сутра објављујемо и његово писмо.'
        : 'Bivši major francuske vojne obaveštajne službe žrtvovao je karijeru kako bi pomogao Srbiji u teškim danima. Sutra objavljujemo i njegovo pismo.',

  image: '/static/images/pjer.jpeg',
},
    {
  href: '/vesti/balkanski-most-u-ivanovu',
  slug: 'balkanski-most-u-ivanovu',

  category:
    language === 'ru'
      ? 'Новости - 27.04.2026.'
      : script === 'cyr'
        ? 'Вести - 27.04.2026.'
        : 'Vesti - 27.04.2026.',

  title:
    language === 'ru'
      ? 'СЕРБСКИЙ ИСТОРИК ПОКОРИЛ РОССИЮ: МИЛАН СТОЯНОВИЧ В ИВАНОВО ПРЕДСТАВИЛ КНИГУ'
      : script === 'cyr'
        ? 'СРПСКИ ИСТОРИЧАР ОДУШЕВИО РУСИЈУ: МИЛАН СТОЈАНОВИЋ У ИВАНОВУ ПРЕДСТАВИО КЊИГУ'
        : 'SRPSKI ISTORIČAR ODUŠEVIO RUSIJU: MILAN STOJANOVIĆ U IVANOVU PREDSTAVIO KNJIGU',

  excerpt:
    language === 'ru'
      ? 'На форуме «Балканский мост» в Иваново Милан Стоянович представил книгу «Балкан: история и перспективы» и вызвал большой интерес публики.'
      : script === 'cyr'
        ? 'На форуму „Балкански мост“ у Иванову Милан Стојановић представио је књигу „Балкан: историја и перспективе“ и изазвао велико интересовање публике.'
        : 'Na forumu „Balkanski most“ u Ivanovu Milan Stojanović predstavio je knjigu „Balkan: istorija i perspektive“ i izazvao veliko interesovanje publike.',

  image: '/static/images/ivanovo-3.jpeg',
},
    {
  href: '/vesti/slucaj-banjska',
  slug: 'slucaj-banjska',

  category:
    language === 'ru'
      ? 'Новости - 25.04.2026.'
      : script === 'cyr'
        ? 'Вести - 25.04.2026.'
        : 'Vesti - 25.04.2026.',

  title:
    language === 'ru'
      ? 'ПОЖИЗНЕННЫЕ ПРИГОВОРЫ ПОТРЯСЛИ СЕРБСКИЙ НАРОД: ВРЕМЯ ЕДИНСТВА И ПОДДЕРЖКИ'
      : script === 'cyr'
        ? 'ДОЖИВОТНЕ КАЗНЕ ПОТРЕСЛЕ СРПСКИ НАРОД: ВРЕМЕ ЈЕ ЗА ЈЕДИНСТВО И ПОДРШКУ'
        : 'DOŽIVOTNE KAZNE POTRESLE SRPSKI NAROD: VREME JE ZA JEDINSTVO I PODRŠKU',

  excerpt:
    language === 'ru'
      ? 'Вынесенные приговоры Благою Спасоевичу, Владимиру Толичу и Душану Максимовичу вызвали сильный отклик среди сербов.'
      : script === 'cyr'
        ? 'Изречене пресуде Благоју Спасојевићу, Владимиру Толићу и Душану Максимовићу снажно су одјекнуле међу Србима.'
        : 'Izrečene presude Blagoju Spasojeviću, Vladimiru Toliću i Dušanu Maksimoviću snažno su odjeknule među Srbima.',

  image: '/static/images/banjska.jpg',
},
    {
  href: '/vesti/madjarski-izbori-i-buducnost-desnice',
  slug: 'madjarski-izbori-i-buducnost-desnice',

  category:
    language === 'ru'
      ? 'Новости - 24.04.2026.'
      : script === 'cyr'
        ? 'Вести - 24.04.2026.'
        : 'Vesti - 24.04.2026.',

  title:
    language === 'ru'
      ? 'В НОВОМ САДУ СОСТОИТСЯ ТРИБУНА О ВЫБОРАХ В ВЕНГРИИ И БУДУЩЕМ ПРАВЫХ СИЛ'
      : script === 'cyr'
        ? 'У НОВОМ САДУ ТРИБИНА О МАЂАРСКИМ ИЗБОРИМА И БУДУЋНОСТИ ДЕСНИЦЕ'
        : 'U NOVOM SADU TRIBINA O MAĐARSKIM IZBORIMA I BUDUĆNOSTI DESNICE',

  excerpt:
    language === 'ru'
      ? '25 апреля в Исток Инфо Пулт пройдет открытая трибуна с участием др Душана Достанића.'
      : script === 'cyr'
        ? '25. априла у Исток Инфо Пулту биће одржана отворена трибина уз учешће др Душана Достанића.'
        : '25. aprila u Istok Info Pultu biće održana otvorena tribina uz učešće dr Dušana Dostanića.',

  image: '/static/images/dusan-dostanic.jpeg',
},
    {
  href: '/vesti/spomenik-nikolaju-u-srbiji',
  slug: 'spomenik-nikolaju-u-srbiji',

  category:
    language === 'ru'
      ? 'Новости - 24.04.2026.'
      : script === 'cyr'
        ? 'Вести - 24.04.2026.'
        : 'Vesti - 24.04.2026.',

  title:
    language === 'ru'
      ? 'В МОСКВЕ ПРЕДСТАВЛЕН ПАМЯТНИК РУССКОМУ ГЕРОЮ, КОТОРЫЙ БУДЕТ УСТАНОВЛЕН В СЕРБИИ'
      : script === 'cyr'
        ? 'У МОСКВИ ПРЕДСТАВЉЕН СПОМЕНИК РУСКОМ ХЕРОЈУ КОЈИ ЋЕ БИТИ ПОДИГНУТ У СРБИЈИ'
        : 'U MOSKVI PREDSTAVLJEN SPOMENIK RUSKOM HEROJU KOJI ĆE BITI PODIGNUT U SRBIJI',

  excerpt:
    language === 'ru'
      ? 'Память о полковнике Николае Раевском, русском герое, отдавшем жизнь за Сербию, получает новое воплощение в памятнике, представленном в Москве.'
      : script === 'cyr'
        ? 'Сећање на пуковника Николаја Рајевског, руског хероја који је положио живот за Србију, добија ново обележје кроз споменик представљен у Москви.'
        : 'Sećanje na pukovnika Nikolaja Rajevskog, ruskog heroja koji je položio život za Srbiju, dobija novo obeležje kroz spomenik predstavljen u Moskvi.',

  image: '/static/images/spomenik-nikolaju.jpeg',
},
    {
  href: '/vesti/tula-forum',
  slug: 'tula-forum',

  category:
    language === 'ru'
      ? 'Новости - 24.04.2026.'
      : script === 'cyr'
        ? 'Вести - 24.04.2026.'
        : 'Vesti - 24.04.2026.',

  title:
    language === 'ru'
      ? 'ПЛЕЧОМ К ПЛЕЧУ СКВОЗЬ ВЕКА: В ТУЛЕ ПРОШЁЛ ФОРУМ О МНОГОНАЦИОНАЛЬНОЙ ПОБЕДЕ'
      : script === 'cyr'
        ? 'РАМЕ УЗ РАМЕ КРОЗ ВЕКОВЕ: У ТУЛИ ОДРЖАН ФОРУМ О МНОГОНАЦИОНАЛНОЈ ПОБЕДИ'
        : 'RAME UZ RAME KROZ VEKOVE: U TULI ODRŽAN FORUM O MNOGONACIONALNOJ POBEDI',

  excerpt:
    language === 'ru'
      ? 'В Тульском государственном университете прошёл международный форум о совместной победе над нацизмом, где прозвучали сильные выступления представителей Сербии.'
      : script === 'cyr'
        ? 'У Тулском државном универзитету одржан је међународни форум о заједничкој победи над нацизмом, где су снажне говоре одржали представници Србије.'
        : 'U Tulskom državnom univerzitetu održan je međunarodni forum o zajedničkoj pobedi nad nacizmom, gde su snažne govore održali predstavnici Srbije.',

  image: '/static/images/tula-forum-3.jpeg',
},
    {
  href: '/vesti/otvaranje-ruskog-konzulata-u-novom-sadu',
  slug: 'otvaranje-ruskog-konzulata-u-novom-sadu',

  category:
    language === 'ru'
      ? 'Новости - 23.04.2026.'
      : script === 'cyr'
        ? 'Вести - 23.04.2026.'
        : 'Vesti - 23.04.2026.',

  title:
    language === 'ru'
      ? 'НОВИ-САД ПОЛУЧИЛ ПОЧЁТНОЕ КОНСУЛЬСТВО РОССИИ'
      : script === 'cyr'
        ? 'НОВИ САД ДОБИО ПОЧАСНИ КОНЗУЛАТ РУСИЈЕ'
        : 'NOVI SAD DOBIO POČASNI KONZULAT RUSIJE',

  excerpt:
  language === 'ru'
    ? 'Торжественное открытие Почётного консульства Российской Федерации прошло на улице Бранка Баича, дом 2, при участии церковных иерархов, дипломатических представителей и многочисленных гостей.'
    : script === 'cyr'
      ? 'Свечано отварање Почасног конзулата Руске Федерације одржано је у улици Бранка Бајића број 2, уз присуство црквених великодостојника, дипломатских званичника и бројних гостију.'
      : 'Svečano otvaranje Počasnog konzulata Ruske Federacije održano je u ulici Branka Bajića broj 2, uz prisustvo crkvenih velikodostojnika, diplomatskih zvaničnika i brojnih gostiju.',
  image: '/static/images/otvaranje-ruskog-konzulata.jpeg',
},
    {
  href: '/konkursi/letnji-univerzitet',
  slug: 'letnji-univerzitet',

  category:
    language === 'ru'
      ? 'Конкурсы - 23.04.2026.'
      : script === 'cyr'
        ? 'Конкурси - 23.04.2026.'
        : 'Konkursi - 23.04.2026.',

  title:
    language === 'ru'
      ? 'ЛЕТНИЙ УНИВЕРСИТЕТ В РОССИИ ОТКРЫВАЕТ ДВЕРИ ИНОСТРАННЫМ СТУДЕНТАМ'
      : script === 'cyr'
        ? 'ЛЕТЊИ УНИВЕРЗИТЕТ У РУСИЈИ ОТВАРА ВРАТА СТРАНИМ СТУДЕНТИМА'
        : 'LETNJI UNIVERZITET U RUSIJI OTVARA VRATA STRANIM STUDENTIMA',

  excerpt:
    language === 'ru'
      ? 'Международная программа для студентов выпускных курсов. Проезд, проживание, питание и экскурсии оплачиваются.'
      : script === 'cyr'
        ? 'Међународни програм за студенте завршних година. Пут, смештај, исхрана и екскурзије су покривени.'
        : 'Međunarodni program za studente završnih godina. Put, smeštaj, ishrana i ekskurzije su pokriveni.',

  image: '/static/images/letnji-univerzitet.jpeg',
},
    {
  href: '/vesti/aleksandar-bijelic',
  slug: 'aleksandar-bijelic',

  category:
    language === 'ru'
      ? 'Новости - 22.04.2026.'
      : script === 'cyr'
        ? 'Вести - 22.04.2026.'
        : 'Vesti - 22.04.2026.',

  title:
    language === 'ru'
      ? 'СЕРБСКИЙ ОФИЦЕР, ПОГИБШИЙ КАК ГЕРОЙ'
      : script === 'cyr'
        ? 'СРПСКИ ОФИЦИР КОЈИ ЈЕ ПОГИНУО КАО ХЕРОЈ'
        : 'SRPSKI OFICIR KOJI JE POGINUO KAO HEROJ',

  excerpt:
    language === 'ru'
      ? 'Имя Александра Биелича остаётся символом чести, жертвы и верности долгу.'
      : script === 'cyr'
        ? 'Име Александра Бијелића остаје симбол части, жртве и верности дужности.'
        : 'Ime Aleksandra Bijelića ostaje simbol časti, žrtve i vernosti dužnosti.',

  image: '/static/images/aleksandar-bijelic.jpeg',
},
    {
  href: '/vesti/ruski-konzulat',
  slug: 'ruski-konzulat',

  category:
    language === 'ru'
      ? 'Новости - 22.04.2026.'
      : script === 'cyr'
        ? 'Вести - 22.04.2026.'
        : 'Vesti - 22.04.2026.',

  title:
    language === 'ru'
      ? 'В НОВОМ САДУ ОТКРЫВАЕТСЯ ПОЧЁТНОЕ КОНСУЛЬСТВО РОССИИ'
      : script === 'cyr'
        ? 'У НОВОМ САДУ СЕ ОТВАРА ПОЧАСНИ КОНЗУЛАТ РУСИЈЕ'
        : 'U NOVOM SADU SE OTVARA POČASNI KONZULAT RUSIJE',

  excerpt:
    language === 'ru'
      ? 'Открытие Почётного консульства России укрепляет дипломатические и экономические связи между Сербией и Россией.'
      : script === 'cyr'
        ? 'Отварање Почасног конзулата Русије јача дипломатске и економске везе између Србије и Русије.'
        : 'Otvaranje Počasnog konzulata Rusije jača diplomatske i ekonomske veze između Srbije i Rusije.',

  image: '/static/images/ruski-konzulat.jpeg',
},
    {
  href: '/konkursi/letnji-institut',
  slug: 'letnji-institut',

  category:
    language === 'ru'
      ? 'Конкурсы - 21.04.2026.'
      : script === 'cyr'
        ? 'Конкурси - 21.04.2026.'
        : 'Konkursi - 21.04.2026.',

  title:
    language === 'ru'
      ? 'ЛЕТНИЙ ИНСТИТУТ ОТКРЫВАЕТ ДВЕРИ ДЛЯ МОЛОДЫХ УЧЕНЫХ'
      : script === 'cyr'
        ? 'ЛЕТЊИ ИНСТИТУТ ОТВАРА ВРАТА МЛАДИМ НАУЧНИЦИМА'
        : 'LETNJI INSTITUT OTVARA VRATA MLADIM NAUČNICIMA',

  excerpt:
    language === 'ru'
      ? 'Программа в России для преподавателей и исследователей до 35 лет. Все расходы покрываются организаторами.'
      : script === 'cyr'
        ? 'Програм у Русији за наставнике и истраживаче до 35 година. Све трошкове покривају организатори.'
        : 'Program u Rusiji za nastavnike i istraživače do 35 godina. Sve troškove pokrivaju organizatori.',

  image: '/static/images/letnji-institut.jpeg',
},
    {
       href: '/vesti/rusija-otvara-vrata',
  slug: 'rusija-otvara-vrata',

  category:
    language === 'ru'
      ? 'Новости - 21.04.2026.'
      : script === 'cyr'
        ? 'Вести - 21.04.2026.'
        : 'Vesti - 21.04.2026.',

  title:
    language === 'ru'
      ? 'РОССИЯ ОТКРЫВАЕТ ДВЕРИ ДЛЯ ИНОСТРАННЫХ ЭКСПЕРТОВ'
      : script === 'cyr'
        ? 'РУСИЈА ОТВАРА ВРАТА СТРАНИМ СТРУЧЊАЦИМА'
        : 'RUSIJA OTVARA VRATA STRANIM STRUČNJACIMA',

  excerpt:
    language === 'ru'
      ? 'Запущен новый цифровой сервис для привлечения иностранных специалистов.'
      : script === 'cyr'
        ? 'Отворена је нова дигитална услуга за привлачење страних стручњака.'
        : 'Otvorena je nova digitalna usluga za privlačenje stranih stručnjaka.',

  image: '/static/images/rusija-otvara-vrata.jpeg',


    },
    {
      href: '/vesti/fondacija-gorcakov',
  slug: 'fondacija-gorcakov',

  category:
    language === 'ru'
      ? 'Новости - 20.04.2026.'
      : script === 'cyr'
        ? 'Вести - 20.04.2026.'
        : 'Vesti - 20.04.2026.',

  title:
    language === 'ru'
      ? 'БЕЛГРАД СТАНЕТ ПЛОЩАДКОЙ БУДУЩЕГО: ОТКРЫТ ПРИЁМ ЗАЯВОК НА «БАЛКАНСКИЙ ДИАЛОГ 2026»'
      : script === 'cyr'
        ? 'БЕОГРАД ДОМАЋИН БУДУЋНОСТИ: ОТВОРЕНЕ ПРИЈАВЕ ЗА БАЛКАНСКИ ДИЈАЛОГ 2026'
        : 'BEOGRAD DOMAĆIN BUDUĆNOSTI: OTVORENE PRIJAVE ZA BALKANSKI DIJALOG 2026',

  excerpt:
    language === 'ru'
      ? 'Фонд Горчакова открывает приём заявок на ежегодную образовательную программу «Балканский Диалог – 2026», которая пройдёт со 2 по 6 июня в Белграде.'
      : script === 'cyr'
        ? 'Фондација Горчаков отвара пријаве за годишњи образовни програм „Балкански Дијалог – 2026“, који ће се одржати од 2. до 6. јуна у Београду.'
        : 'Fondacija Gorčakov otvara prijave za godišnji obrazovni program „Balkanski Dijalog – 2026“, koji će se održati od 2. do 6. juna u Beogradu.',

  image: '/static/images/dijalog.jpeg',

    },
    
    {
  href: '/bioskop/najave',
  slug: 'noc-na-zaporoskom-frontu',

  category:
    language === 'ru'
      ? 'Кино - 20.04.2026.'
      : script === 'cyr'
        ? 'Биоскоп - 20.04.2026.'
        : 'Bioskop - 20.04.2026.',

  title:
    language === 'ru'
      ? 'НОЧЬ НА ЗАПОРОЖСКОМ ФРОНТЕ'
      : script === 'cyr'
        ? 'НОЋ НА ЗАПОРОШКОМ ФРОНТУ'
        : 'NOĆ NA ZAPOROŠKOM FRONTU',

  excerpt:
    language === 'ru'
      ? 'Премьерный показ фильма состоится во вторник, 21.04, в 20:00 в кинотеатре ISTOK INFO PULT. Приглашаем всех любителей кино на торжественный показ.'
      : script === 'cyr'
        ? 'Премијерна пројекција филма биће одржана у уторак 21.04. од 20:00 часова у биоскопу ISTOK INFO PULT. Позивамо све љубитеље филма на свечану пројекцију.'
        : 'Premijerna projekcija filma biće održana u utorak 21.04. od 20:00 časova u bioskopu ISTOK INFO PULT. Pozivamo sve ljubitelje filma na svečanu projekciju.',

  image: '/static/images/bioskop.jpg',
},
    {
  href: '/vesti/novi-sad-ustao',
  slug: 'novi-sad-ustao',

  category:
    language === 'ru'
      ? 'Новости - 20.04.2026.'
      : script === 'cyr'
        ? 'Вести - 20.04.2026.'
        : 'Vesti - 20.04.2026.',

  title:
    language === 'ru'
      ? 'НОВИ-САД ПОДНЯЛСЯ РАДИ ПАМЯТИ'
      : script === 'cyr'
        ? 'НОВИ САД УСТАО ЗА ПАМЋЕЊЕ'
        : 'NOVI SAD USTAO ZA PAMĆENJE',

  excerpt:
    language === 'ru'
      ? 'За последние четыре дня гражданские объединения провели масштабную акцию на рынках Нови-Сада. Уже в среду новая акция состоится на стадионе Караджордже.'
      : script === 'cyr'
        ? 'Током претходна четири дана грађанска удружења спровела су велику акцију на пијацама Новог Сада. Већ у среду следи нова акција на стадиону Карађорђе.'
        : 'Tokom prethodna četiri dana građanska udruženja sprovela su veliku akciju na pijacama Novog Sada. Već u sredu sledi nova akcija na stadionu Karađorđe.',

  image: '/static/images/pijaca-2.jpeg',
},
    {
  href: '/vesti/balkanski-most',
  slug: 'balkanski-most',

  category:
    language === 'ru'
      ? 'Новости - 16.04.2026.'
      : script === 'cyr'
        ? 'Вести - 16.04.2026.'
        : 'Vesti - 16.04.2026.',

  title:
    language === 'ru'
      ? 'БАЛКАНСКИЙ МОСТ ПАМЯТИ'
      : script === 'cyr'
        ? 'БАЛКАНСКИ МОСТ СЕЋАЊА'
        : 'BALKANSKI MOST SEĆANJA',

  excerpt:
    language === 'ru'
      ? 'В Тульском государственном университете впервые в России был показан фильм «Усташский Алказар», а также обсуждены общие корни геноцида над славянскими народами.'
      : script === 'cyr'
        ? 'На Тулском државном универзитету премијерно је у Русији приказан филм „Усташки Алказар“, уз разговор о заједничким коренима геноцида над словенским народима.'
        : 'Na Tulskom državnom univerzitetu premijerno je u Rusiji prikazan film „Ustaški Alkazar“, uz razgovor o zajedničkim korenima genocida nad slovenskim narodima.',

  image: '/static/images/balkanski-most-1.jpeg',
},
    {
  href: '/vesti/zbog-ljubavi-otisao-u-rusiju',
  slug: 'zbog-ljubavi-otisao-u-rusiju',

  category:
    language === 'ru'
      ? 'Новости - 16.04.2026.'
      : script === 'cyr'
        ? 'Вести - 16.04.2026.'
        : 'Vesti - 16.04.2026.',

  title:
    language === 'ru'
      ? 'ИЗ-ЗА ЛЮБВИ ОН УЕХАЛ В РОССИЮ'
      : script === 'cyr'
        ? 'ЗБОГ ЉУБАВИ ОТИШАО У РУСИЈУ'
        : 'ZBOG LJUBAVI OTIŠAO U RUSIJU',

  excerpt:
    language === 'ru'
      ? 'Интервью с Миланом Стояновичем о жизни в России, Сербии, молодёжи, вере, призвании и прочных связях двух братских народов.'
      : script === 'cyr'
        ? 'Интервју са Миланом Стојановићем о животу у Русији, Србији, младима, вери, позиву и снажним везама два братска народа.'
        : 'Intervju sa Milanom Stojanovićem o životu u Rusiji, Srbiji, mladima, veri, pozivu i snažnim vezama dva bratska naroda.',

  image: '/static/images/zbog-ljubavi-rusija-1.jpeg',
},
    {
      href: '/vesti/peticija-riblja',
      slug: 'peticija-riblja',

      category:
        language === 'ru'
          ? 'Новости - 15.04.2026.'
          : script === 'cyr'
            ? 'Вести - 15.04.2026.'
            : 'Vesti - 15.04.2026.',

      title:
        language === 'ru'
          ? 'СБОР ПОДПИСЕЙ НА РЫБНОМ РЫНКЕ В НОВИ-САДЕ – 16 АПРЕЛЯ С 9:00'
          : script === 'cyr'
            ? 'ПОТПИСИВАЊЕ ПЕТИЦИЈЕ НА РИБЉОЈ ПИЈАЦИ У НОВОМ САДУ'
            : 'POTPISIVANJE PETICIJE NA RIBLJOJ PIJACI U NOVOM SADU',

      excerpt:
        language === 'ru'
          ? 'Организация Istok Info Pult приглашает жителей Нови-Сада 16 апреля с 9:00 на Рыбный рынок, чтобы поддержать инициативу по установке памятника жертвам агрессии НАТО.'
          : script === 'cyr'
            ? 'Организација Исток Инфо Пулт позива грађане Новог Сада да 16. априла од 9 часова на Рибљој пијаци подрже иницијативу за подизање споменика жртвама НАТО агресије.'
            : 'Organizacija Istok Info Pult poziva građane Novog Sada da 16. aprila od 9 časova na Ribljoj pijaci podrže inicijativu za podizanje spomenika žrtvama NATO agresije.',

      image: '/static/images/riblja-share.jpg',
    },
    {
      href: '/vesti/peticija-spomenik',
      slug: 'peticija-spomenik',

      category:
        language === 'ru'
          ? 'Новости - 14.04.2026.'
          : script === 'cyr'
            ? 'Вести - 14.04.2026.'
            : 'Vesti - 14.04.2026.',

      title:
        language === 'ru'
          ? 'СБОР ПОДПИСЕЙ НА РЫНКАХ НОВИ-САДА'
          : script === 'cyr'
            ? 'ПОТПИСИВАЊЕ ПЕТИЦИЈЕ НА ПИЈАЦАМА У НОВОМ САДУ'
            : 'POTPISIVANJE PETICIJE NA PIJACAMA U NOVOM SADU',

      excerpt:
        language === 'ru'
          ? 'Организация Istok Info Pult продолжает свою гражданскую инициативу и приглашает всех жителей Нови-Сада и людей доброй воли поддержать сбор подписей за установку памятника жертвам агрессии НАТО.'
          : script === 'cyr'
            ? 'Организација Исток Инфо Пулт наставља своју грађанску иницијативу и позива све Новосађане и људе добре воље да дају свој потпис подршке за подизање споменика жртвама НАТО агресије.'
            : 'Organizacija Istok Info Pult nastavlja svoju građansku inicijativu i poziva sve Novosađane i ljude dobre volje da daju svoj potpis podrške za podizanje spomenika žrtvama NATO agresije.',

      image: '/static/images/pijaca.jpg',
    },
    {
      href: '/vesti/izbori-madjarska',
      slug: 'izbori-madjarska',

      category:
        language === 'ru'
          ? 'Новости - 13.04.2026.'
          : script === 'cyr'
            ? 'Вести - 13.04.2026.'
            : 'Vesti - 13.04.2026.',

      title:
        language === 'ru'
          ? 'ВЕНГР ЗАВОЕВАЛ ВЕНГРИЮ'
          : script === 'cyr'
            ? 'МАЂАР ОСВОЈИО МАЂАРСКУ'
            : 'MAĐAR OSVOJIO MAĐARSKU',

      excerpt:
        language === 'ru'
          ? 'Смена Орбана после 16 лет у власти и почетак новой политической эпохи в Венгрии.'
          : script === 'cyr'
            ? 'Смена Орбана након 16 година на власти и почетак нове политичке етапе у Мађарској.'
            : 'Smena Orbana nakon 16 godina na vlasti i početak nove političke etape u Mađarskoj.',

      image: '/static/images/madjarska.jpg',
    },
    {
      href: 'vesti/hristos-voskrese',
      slug: 'hristos-voskrese',

      category:
        language === 'ru'
          ? 'Новости - 12.04.2026.'
          : script === 'cyr'
            ? 'Вести - 12.04.2026.'
            : 'Vesti - 12.04.2026.',

      title:
        language === 'ru'
          ? 'СВЕТ ВОСКРЕСЕНИЯ ПРИНОСИТ НАДЕЖДУ И НОВОЕ НАЧАЛО'
          : script === 'cyr'
            ? 'СВЕТЛО ВАСКРСЕЊА ДОНОСИ НАДУ И НОВИ ПОЧЕТАК'
            : 'SVETLO VASKRSENJA DONOSI NADU I NOVI POČETAK',

      excerpt:
        language === 'ru'
          ? 'Православные верующие по всему миру сегодня отмечают величайший христианский праздник — Пасху, день победы жизни над смертью, света над тьмой и веры над отчаянием.'
          : script === 'cyr'
            ? 'Православни верници широм света данас обележавају највећи хришћански праник - Васкрс, дан победе живота над смрћу, светлости над тамом и вере над безнађем.'
            : 'Pravoslavni vernici širom sveta danas obeležavaju najveći hrišćanski praznik – Vaskrs, dan pobede života nad smrću, svetlosti nad tamom i vere nad beznađem.',

      image: '/static/images/vaskrs.jpeg',
    },
    {
      href: 'vesti/veliki-petak',
      slug: 'veliki-petak',

      category:
        language === 'ru'
          ? 'Новости - 10.04.2026.'
          : script === 'cyr'
            ? 'Вести - 10.04.2026.'
            : 'Vesti - 10.04.2026.',

      title:
        language === 'ru'
          ? 'Великая пятница – день страдания, тишины и молитвы'
          : script === 'cyr'
            ? 'Велики петак - дан страдања, тишине и молитве'
            : 'Veliki petak – dan stradanja, tišine i molitve',

      excerpt:
        language === 'ru'
          ? 'Сегодня православные верующие отмечают Великую пятницу — самый скорбный день в христианском календаре, посвящённый воспоминанию страданий и распятия Иисуса Христа.'
          : script === 'cyr'
            ? 'Данас православни верници обележавају Велики петак, најтужнији дан у хришћанском календару, посвећен сећању на страдање и распеће Исуса Христа.'
            : 'Danas pravoslavni vernici obeležavaju Veliki petak, najtužniji dan u hrišćanskom kalendaru, posvećen sećanju na stradanje i raspeće Isusa Hrista.',

      image: '/static/images/petak.jpg',
    },
    {
      href: 'vesti/ambasador',
      slug: 'ambasador',

      category:
        language === 'ru'
          ? 'Новости - 10.04.2026.'
          : script === 'cyr'
            ? 'Вести - 10.04.2026.'
            : 'Vesti - 10.04.2026.',

      title:
        language === 'ru'
          ? 'У Ирана нет ядерной бомбы, и он не хочет её иметь'
          : script === 'cyr'
            ? 'Иран нема нуклеарну бомбу нити је жели'
            : 'Iran nema nuklearnu bombu niti je želi',

      excerpt:
        language === 'ru'
          ? 'Приглашенный посол Ирана в офисе информационного центра ISTOK также поддерживает памятник жертвам агрессии НАТО.'
          : script === 'cyr'
            ? 'Гост амбасадор Ирана у просторијама ИСТОК ИНФО ПУЛТА, подржава и споменик жртвама НАТО агресије'
            : 'Gost ambasador Irana u prostorijama ISTOK INFO PULTA, podržava i spomenik žrtvama NATO agresije',

      image: '/static/images/iran-11.JPG',
    },
    {
      href: '/vesti/kosare',
      slug: 'kosare',

      category:
        language === 'ru'
          ? 'Новости - 09.04.2026.'
          : script === 'cyr'
            ? 'Вести - 09.04.2026.'
            : 'Vesti - 09.04.2026.',

      title:
        language === 'ru'
          ? 'Героизм, который не забывается'
          : script === 'cyr'
            ? 'Херојство за незаборав'
            : 'Herojstvo za nezaborav',

      excerpt:
        language === 'ru'
          ? '9 апреля 1999 года началась Битва за Кошаре — символ защиты Родины и жертвы сербских солдат.'
          : script === 'cyr'
            ? '9. априла 1999. године почела је Битка за Кошаре — симбол одбране отаџбине.'
            : '9. aprila 1999. godine počela je Bitka za Košare — simbol odbrane otadžbine.',

      image: '/static/images/kosare.jpeg',
    },
    {
      href: '/kultura/dogadjaji/podmornicari',
      slug: 'podmornicari',
      category:
        language === 'ru'
          ? 'Культура - 09.04.2026.'
          : script === 'cyr'
            ? 'Култура - 09.04.2026.'
            : 'Kultura - 09.04.2026.',

      title:
        language === 'ru'
          ? 'В помещениях ISTOK INFO PULTA отметили День подводника'
          : script === 'cyr'
            ? 'Обележен Дан подморничара у просторијама ISTOK INFO PULTA'
            : 'Obeležen Dan podmorničara u prostorijama ISTOK INFO PULTA',

      excerpt:
        language === 'ru'
          ? 'Мероприятие было дополнено поэтическим выступлением Сербско-русского объединения граждан «Мир без границ» из Сомбора.'
          : script === 'cyr'
            ? 'Догађај је употпуњен поетским наступом Српско-руског удружења грађана "Свет без граница" Сомбор.'
            : 'Događaj je upotpunjen poetskim nastupom Srpsko-ruskog udruženja građana "Svet bez granica" Sombor.',

      image: '/static/images/pod-1.JPG',
    },
    {
      href: '/vesti/vesti-istok/rusija-predavanje',
      slug: 'rusija-predavanje',

      category:
        language === 'ru'
          ? 'Новости Востока'
          : script === 'cyr'
            ? 'Исток Вести - 09.04.2026.'
            : 'Istok vesti - 09.04.2026.',

      title:
        language === 'ru'
          ? 'Русские врачи на Балканах: лекция в Туле о памяти и братстве'
          : script === 'cyr'
            ? 'Руски лекари на Балкану: предавање у Тули о сећању и братству'
            : 'Ruski lekari na Balkanu: predavanje u Tuli o sećanju i bratstvu',

      excerpt:
        language === 'ru'
          ? 'В Тульском университете прошло предавање о русских медицинских миссиях в Сербии.'
          : script === 'cyr'
            ? 'На универзитету у Тули одржано је предавање о руским медицинским мисијама у Србији.'
            : 'Na univerzitetu u Tuli održano je predavanje o ruskim medicinskim misijama u Srbiji.',

      image: '/static/images/rusija-2.jpeg',
    },
    {
      href: '/vesti/sport/pobeda-vosa',
      slug: 'pobeda-vose',
      category:
        language === 'ru'
          ? 'Спорт-09.04.2026.'
          : script === 'cyr'
            ? 'Спорт-09.04.2026.'
            : 'Sport-09.04.2026.',

      title:
        language === 'ru'
          ? '«Войводина» победила «Раднички» со счётом 3:2'
          : script === 'cyr'
            ? 'Војводина победила Раднички резултатом 3:2'
            : 'Vojvodina pobedila Radnički rezultatom 3:2',

      excerpt:
        language === 'ru'
          ? 'Футболисты «Войводины» одержали важную победу над «Раднички» из Ниша.'
          : script === 'cyr'
            ? 'Фудбалери Војводине остварили важну победу против Радничког из Ниша.'
            : 'Fudbaleri Vojvodine ostvarili važnu pobedu protiv Radničkog iz Niša.',

      image: '/static/images/vosa.jpg',
    },
    {
      href: '/vesti/potpisi',
      slug: 'potpisi',
      category:
        language === 'ru'
          ? 'Новости-09.04.2026.'
          : script === 'cyr'
            ? 'Вести-09.04.2026.'
            : 'Vesti-09.04.2026.',
      title:
        language === 'ru'
          ? 'Болельщики ФК «Войводина» поддержали петицию о возведении памятника жертвам агрессии НАТО'
          : script === 'cyr'
            ? 'Навијачи ФК Војводина подржали петицију за подизање споменика жртвама НАТО агресије'
            : 'Navijači FK Vojvodina podržali peticiju za podizanje spomenika žrtvama NATO agresije',
      excerpt:
        language === 'ru'
          ? 'Болельщики ФК «Войводина» присоединились к инициативе и поддержали петицию.'
          : script === 'cyr'
            ? 'Навијачи ФК Војводина придружили су се иницијативи и подржали петицију.'
            : 'Navijači FK Vojvodina pridružili su se inicijativi i podržali peticiju.',
      image: '/static/images/stadion-3.jpg',
    },
    {
      href: '/vesti/sport/dusko-vujosevic',
      slug: 'dusko-vujosevic',
      category:
        language === 'ru'
          ? 'Спорт-08.04.2026.'
          : script === 'cyr'
            ? 'Спорт-08.04.2026.'
            : 'Sport-08.04.2026.',
      title:
        language === 'ru'
          ? 'СКОНЧАЛСЯ ТРЕНЕР ДУШКО ВУЙОШЕВИЧ'
          : script === 'cyr'
            ? 'ПРЕМИНУО ТРЕНЕР ДУШКО ВУЈОШЕВИЋ'
            : 'PREMINUO TRENER DUŠKO VUJOŠEVIĆ',
      excerpt:
        language === 'ru'
          ? 'Легендарный баскетбольный тренер Душко Вуйошевич скончался сегодня, 08.04.2026 года, в Белграде.'
          : script === 'cyr'
            ? 'Легендарни кошаркашки тренер Душко Вујошевић преминуо је данас, 08.04.2026. године у Београду.'
            : 'Legendarni košarkaški trener Duško Vujošević preminuo je danas, 08.04.2026. godine u Beogradu.',
      image: '/static/images/dusko.jpg',
    },
    {
      href: '/vesti/stadion-peticija',
      slug: 'stadion-peticija',
      category:
        language === 'ru'
          ? 'Новости-08.04.2026.'
          : script === 'cyr'
            ? 'Вести-08.04.2026.'
            : 'Vesti-08.04.2026.',
      title:
        language === 'ru'
          ? 'Сегодня на Карађорђе поддержите инициативу по установке памятника жертвам агрессии НАТО!'
          : script === 'cyr'
            ? 'Данас на Карађорђу подржите иницијативу за подизање споменика жртвама НАТО агресије!'
            : 'Danas na Karađorđu podržite inicijativu za podizanje spomenika žrtvama NATO agresije!',
      excerpt: '',
      image: '/static/images/stadion.jpg',
    },
    {
      href: '/vesti/kej-zrtava-racije',
      slug: 'kej-zrtava-racije',
      category:
        language === 'ru'
          ? 'Новости'
          : script === 'cyr'
            ? 'Вести'
            : 'Vesti',
      title:
        language === 'ru'
          ? 'На набережной Жертв рейда: инициатива по установке памятника'
          : script === 'cyr'
            ? 'На Кеју жртава рације: иницијатива за споменик'
            : 'Na Keju žrtava racije: inicijativa za spomenik',
      excerpt:
        language === 'ru'
          ? 'Спортсмены и представители Российской Федерации поддержали петицию в Нови-Саде.'
          : script === 'cyr'
            ? 'Спортисти и представници Руске Федерације подржали петицију у Новом Саду.'
            : 'Sportisti i predstavnici Ruske Federacije podržali peticiju u Novom Sadu.',
      image: '/static/images/kej-6.JPG',
    },
    {
      href: '/vesti/spomenik-27-godina',
      slug: 'spomenik-27-godina',
      category:
        language === 'ru'
          ? 'Новости'
          : script === 'cyr'
            ? 'Вести'
            : 'Vesti',
      title:
        language === 'ru'
          ? '27 ЛЕТ ЖДАЛИ ЭТОГО ПАМЯТНИКА???'
          : script === 'cyr'
            ? '27 ГОДИНА СЕ ЧЕКАЛО НА ОВАЈ СПОМЕНИК???'
            : '27 GODINA SE ČEKALO NA OVAJ SPOMENIK???',
      excerpt: '',
      image: '/static/images/spomenik.jpg',
    },
    {
      href: '/vesti/srbija-pamti',
      slug: 'srbija-pamti',
      category:
        language === 'ru'
          ? 'Новости'
          : script === 'cyr'
            ? 'Вести'
            : 'Vesti',
      title:
        language === 'ru'
          ? 'Сербия ПОМНИТ!'
          : script === 'cyr'
            ? 'Србија ПАМТИ!'
            : 'Srbija PAMTI!',
      excerpt: '',
      image: '/static/images/srbijapamti.jpg',
    },
  ]

  // Na naslovnoj prikazujemo isključivo šest najnovijih objava.
  // Arhiva /vesti ostaje kompletna i nepromenjena.
  const prikazaneVesti = homepage ? danasnjeVesti.slice(0, 6) : danasnjeVesti

  return (
    <div className="relative mx-auto w-full max-w-7xl px-3 py-5 sm:px-6">
      <h1 className="mb-5 text-2xl font-bold sm:text-4xl">{t('todayNews')}</h1>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-2 lg:max-w-4xl mx-auto">
        {prikazaneVesti.map((vest, index) => (
          <Link
            key={vest.href}
            href={vest.href}
            className={homepage && index === 0 ? 'col-span-2' : undefined}
          >
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div
                className={
                  homepage && index === 0
                    ? 'h-[210px] overflow-hidden sm:h-[400px]'
                    : 'h-[120px] overflow-hidden sm:h-[280px]'
                }
              >
                <div className="relative h-full w-full">
                  <Image
                    src={vest.image}
                    alt={vest.title}
                    fill
                    sizes={
                      homepage && index === 0
                        ? "(max-width: 1024px) 100vw, 800px"
                        : "(max-width: 640px) 50vw, (max-width: 1024px) 45vw, 420px"
                    }
                    className="object-cover"
                    quality={75}
                    priority={homepage && index === 0}
                  />
                </div>
              </div>

              <div className="p-2 sm:p-4">
                {homepage && index === 0 && (
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-300">
                    {language === 'ru'
                      ? 'ГЛАВНАЯ НОВОСТЬ'
                      : script === 'cyr'
                        ? 'УДАРНА ВЕСТ'
                        : 'UDARNA VEST'}
                  </p>
                )}
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
                  {vest.category}
                </p>

                <h2
                  className={
                    homepage && index === 0
                      ? 'text-lg font-bold leading-tight sm:text-2xl'
                      : 'text-xs font-bold leading-tight sm:text-lg'
                  }
                >
                  {vest.title}
                </h2>

                {vest.excerpt && (
                  <p className="mt-1 hidden text-xs text-white/70 sm:block">
                    {vest.excerpt}
                  </p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {homepage && (
        <div className="mt-6 text-center">
          <Link
            href="/vesti"
            className="inline-flex rounded-xl border border-yellow-400/40 px-6 py-3 text-sm font-semibold text-yellow-300 transition hover:bg-yellow-400/10"
          >
            {language === 'ru'
              ? 'Все новости'
              : script === 'cyr'
                ? 'Све вести'
                : 'Sve vesti'}
          </Link>
        </div>
      )}

      <div className="mt-12">
        <h2 className="mb-5 text-2xl font-bold uppercase tracking-wide text-yellow-400 sm:text-3xl">
          {language === 'ru'
            ? 'БИБЛИОТЕКА'
            : script === 'cyr'
              ? 'БИБЛИОТЕКА'
              : 'BIBLIOTEKA'}
        </h2>

        <Link href="/biblioteka">
          <div className="overflow-hidden rounded-2xl border border-yellow-500/30 bg-black/40 backdrop-blur-md transition hover:-translate-y-1 hover:shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)]">
              <div className="h-[280px] md:h-full">
                <Image
                  src="/static/images/istorija-srpsko-ruskih-odnosa.jpg"
                  alt={
                    language === 'ru'
                      ? 'История сербско-русских политических отношений'
                      : script === 'cyr'
                        ? 'Историја српско-руских политичких односа'
                        : 'Istorija srpsko-ruskih političkih odnosa'
                  }
                  width={900}
                  height={1000}
                  sizes="(max-width: 768px) 100vw, 260px"
                  className="h-full w-full object-cover"
                  quality={75}
                />
              </div>

              <div className="flex flex-col justify-center p-5 sm:p-7">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-yellow-300">
                  {language === 'ru'
                    ? 'НОВО У БИБЛИОТЕЦИ'
                    : script === 'cyr'
                      ? 'НОВО У БИБЛИОТЕЦИ'
                      : 'NOVO U BIBLIOTECI'}
                </p>

                <h3 className="mb-3 text-xl font-bold uppercase text-white sm:text-3xl">
                  {language === 'ru'
                    ? 'ИСТОРИЯ СЕРБСКО-РУССКИХ ПОЛИТИЧЕСКИХ ОТНОШЕНИЙ'
                    : script === 'cyr'
                      ? 'ИСТОРИЈА СРПСКО-РУСКИХ ПОЛИТИЧКИХ ОДНОСА'
                      : 'ISTORIJA SRPSKO-RUSKIH POLITIČKIH ODNOSA'}
                </h3>

                <p className="mb-5 text-sm leading-7 text-white/75 sm:text-base">
                  {language === 'ru'
                    ? 'Книга о развитии политических и исторических связей между сербским и русским народами, от XVIII века до современности.'
                    : script === 'cyr'
                      ? 'Књига о развоју политичких и историјских веза између српског и руског народа, од XVIII века до савременог доба.'
                      : 'Knjiga o razvoju političkih i istorijskih veza između srpskog i ruskog naroda, od XVIII veka do savremenog doba.'}
                </p>

                <div>
                  <span className="inline-block rounded-xl bg-yellow-400 px-5 py-3 text-sm font-bold uppercase tracking-wide text-black transition hover:bg-yellow-300">
                    {language === 'ru'
                      ? 'ОТВОРИ БИБЛИОТЕКУ'
                      : script === 'cyr'
                        ? 'ОТВОРИ БИБЛИОТЕКУ'
                        : 'OTVORI BIBLIOTEKU'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>


      
    </div>
  )
}
