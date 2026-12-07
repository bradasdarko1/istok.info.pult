
'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import ShareButtons from '@/components/ShareButtons'
import CommentsSection from '@/components/CommentsSection'

function latinToCyrillic(text: string) {
  const multiMap: Record<string, string> = {
    Dž: 'Џ',
    DŽ: 'Џ',
    dž: 'џ',
    Lj: 'Љ',
    LJ: 'Љ',
    lj: 'љ',
    Nj: 'Њ',
    NJ: 'Њ',
    nj: 'њ',
  }

  let result = text

  Object.entries(multiMap).forEach(([latin, cyr]) => {
    result = result.split(latin).join(cyr)
  })

  const singleMap: Record<string, string> = {
    A: 'А', B: 'Б', C: 'Ц', Č: 'Ч', Ć: 'Ћ', D: 'Д', Đ: 'Ђ',
    E: 'Е', F: 'Ф', G: 'Г', H: 'Х', I: 'И', J: 'Ј', K: 'К',
    L: 'Л', M: 'М', N: 'Н', O: 'О', P: 'П', R: 'Р', S: 'С',
    Š: 'Ш', T: 'Т', U: 'У', V: 'В', Z: 'З', Ž: 'Ж',
    a: 'а', b: 'б', c: 'ц', č: 'ч', ć: 'ћ', d: 'д', đ: 'ђ',
    e: 'е', f: 'ф', g: 'г', h: 'х', i: 'и', j: 'ј', k: 'к',
    l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с',
    š: 'ш', t: 'т', u: 'у', v: 'в', z: 'з', ž: 'ж',
  }

  return result
    .split('')
    .map((char) => singleMap[char] ?? char)
    .join('')
}

const srLatin = {
  category: 'Vesti',

  title: 'BALKANSKI DIPLOMATA – MOST IZMEĐU RUSIJE I BALKANA',

  date: 'Objavljeno: 07. decembar 2026.',

  lead: 'Jačanje veza između Rusije i balkanskih zemalja, približavanje njihovih kultura, istorije i privrednih potencijala, kao i otvaranje novih prostora za saradnju, osnovna su ideja međunarodnog časopisa „Balkanski diplomata“, koji će novosadska publika imati priliku da čita u prostorijama Istok kluba.',

  paragraphs: [
    'Časopis „Balkanski diplomata“ osnovan je 2023. godine, na inicijativu Centra za međunarodnu saradnju „Rusko-balkanski dijalog“ i Rusko-balkanskog centra za poslovnu saradnju i kulturu. Prvi broj ugledao je svetlost dana 14. juna 2023. godine, a distribuiran je među učesnicima Međunarodnog ekonomskog foruma u Sankt Peterburgu.',

    'Na čelu uredništva nalazi se glavni urednik Jevgenij Viktorovič Osenkov, dok funkciju zamenika glavnog urednika obavlja Pavel Anatoljevič Bušujev.',

    'Od marta 2026. godine „Balkanski diplomata“ deluje kao registrovano medijsko izdanje koje se objavljuje na tri jezika – ruskom, srpskom i engleskom, a čitaocima je dostupna i elektronska verzija putem internet portala Balkanskog poslovnog kluba.',
  ],

  section1Title: 'Most između Rusije i Balkana',

  section1Paragraphs: [
    'Kroz autorske tekstove, intervjue, analize i reportaže, časopis donosi priče o istoriji i savremenim prilikama na Balkanu, međunarodnim i diplomatskim odnosima, privredi, investicijama, nauci, kulturi i turizmu.',

    'Posebna pažnja posvećena je razvoju rusko-srpskih odnosa, predstavljanju potencijala Srbije i Republike Srpske ruskoj javnosti, kao i stvaranju novih mogućnosti za povezivanje institucija, privrednika i kulturnih organizacija.',

    'Specijalnom distribucijom obuhvaćeno je 1.000 primeraka, od kojih je 700 namenjeno donosiocima odluka u Ruskoj Federaciji, dok se 300 primeraka distribuira na teritoriji Balkanskog poluostrva, predstavnicima vlada, lokalnih samouprava, institucija i poslovne zajednice.',

    'Pored Ruske Federacije, časopis je prisutan u Beogradu, Novom Sadu, Nišu, Banjoj Luci i Istočnom Sarajevu, kao i u drugim sredinama u Srbiji i Republici Srpskoj, Severnoj Makedoniji, Bugarskoj i Crnoj Gori.',
  ],

  section2Title: '„Balkanski diplomata“ dostupan i u Istok klubu',

  section2Paragraphs: [
    'Sa zadovoljstvom najavljujemo da će svi zainteresovani građani Novog Sada, kao i posetioci našeg grada, imati priliku da prelistaju i pročitaju časopis „Balkanski diplomata“ u prostorijama Istok kluba, na adresi Maksima Gorkog 2a u Novom Sadu.',

    'Na taj način, Istok klub postaje još jedno mesto susreta srpske i ruske kulture, razmene ideja, znanja i iskustava, ali i prostor u kojem će čitaoci moći da se upoznaju sa brojnim temama koje povezuju Rusiju, Srbiju i druge zemlje Balkana.',

    'Pozivamo sve zainteresovane da posete Istok klub, upoznaju se sa sadržajem časopisa i otkriju nove perspektive rusko-balkanske saradnje.',
  ],

  websiteText: 'Više informacija o časopisu i Balkanskom poslovnom klubu dostupno je na internet portalu:',

  highlight1: 'Međunarodni časopis „Balkanski diplomata“ – na ruskom, srpskom i engleskom jeziku.',

  highlight2: 'Pročitajte časopis u Istok klubu – Maksima Gorkog 2a, Novi Sad.',

  imageAlt: 'Balkanski diplomata – most između Rusije i Balkana',

  shareText: 'Pogledaj ovu vest na sajtu Istok Info Pult',
}

const ruText = {
  category: 'Новости',

  title: '«БАЛКАНСКИЙ ДИПЛОМАТ» — МОСТ МЕЖДУ РОССИЕЙ И БАЛКАНАМИ',

  date: 'Опубликовано: 7 декабря 2026 г.',

  lead: 'Укрепление связей между Россией и балканскими странами, сближение культур, знакомство с историей и экономическим потенциалом, а также открытие новых возможностей для сотрудничества — такова основная идея международного журнала «Балканский дипломат», с которым жители Нови-Сада смогут познакомиться в стенах клуба «Исток».',

  paragraphs: [
    'Журнал «Балканский дипломат» был основан в 2023 году по инициативе Центра международного сотрудничества «Российско-Балканский диалог» и Российско-Балканского центра делового сотрудничества и культуры. Первый номер журнала увидел свет 14 июня 2023 года и распространялся среди участников Петербургского международного экономического форума.',

    'Редакцию возглавляет главный редактор Евгений Викторович Осенков, заместителем главного редактора является Павел Анатольевич Бушуев.',

    'С марта 2026 года «Балканский дипломат» является зарегистрированным изданием, выходящим на трёх языках — русском, сербском и английском. Читателям также доступна электронная версия журнала на интернет-портале «Балканский деловой клуб».',
  ],

  section1Title: 'Мост между Россией и Балканами',

  section1Paragraphs: [
    'На страницах журнала публикуются авторские статьи, интервью, аналитические материалы и репортажи, посвящённые истории и современному положению дел на Балканах, международным и дипломатическим отношениям, экономике, инвестициям, науке, культуре и туризму.',

    'Особое внимание уделяется развитию российско-сербских отношений, представлению потенциала Сербии и Республики Сербской российской общественности, а также созданию новых возможностей для взаимодействия государственных учреждений, деловых кругов и культурных организаций.',

    'В рамках специальной рассылки распространяется 1000 экземпляров журнала, из которых 700 предназначены для лиц, принимающих решения в Российской Федерации, а 300 распространяются на территории Балканского полуострова среди представителей правительств, органов местного самоуправления, различных учреждений и делового сообщества.',

    'Помимо Российской Федерации, журнал представлен в Белграде, Нови-Саде, Нише, Баня-Луке и Восточном Сараеве, а также в других городах и регионах Сербии и Республики Сербской, Северной Македонии, Болгарии и Черногории.',
  ],

  section2Title: '«Балканский дипломат» теперь доступен и в клубе «Исток»',

  section2Paragraphs: [
    'Мы с удовольствием сообщаем, что все заинтересованные жители Нови-Сада, а также гости нашего города смогут ознакомиться с журналом «Балканский дипломат» и прочитать его в помещении клуба «Исток» по адресу: улица Максима Горького, 2а, Нови-Сад.',

    'Таким образом, клуб «Исток» становится ещё одним местом встречи сербской и русской культур, обмена идеями, знаниями и опытом, а также пространством, где читатели смогут познакомиться с многочисленными темами, объединяющими Россию, Сербию и другие страны Балканского полуострова.',

    'Приглашаем всех желающих посетить клуб «Исток», познакомиться с содержанием журнала и открыть для себя новые перспективы российско-балканского сотрудничества.',
  ],

  websiteText: 'Более подробная информация о журнале и Балканском деловом клубе доступна на интернет-портале:',

  highlight1: 'Международный журнал «Балканский дипломат» — на русском, сербском и английском языках.',

  highlight2: 'Читайте журнал в клубе «Исток» — улица Максима Горького, 2а, Нови-Сад.',

  imageAlt: 'Балканский дипломат — мост между Россией и Балканами',

  shareText: 'Читайте эту новость на сайте Istok Info Pult',
}

export default function BalkanskiDiplomataPage() {
  const { language, script } = useLanguage()

  const content =
    language === 'ru'
      ? ruText
      : script === 'cyr'
        ? {
            category: latinToCyrillic(srLatin.category),
            title: latinToCyrillic(srLatin.title),
            date: latinToCyrillic(srLatin.date),
            lead: latinToCyrillic(srLatin.lead),
            paragraphs: srLatin.paragraphs.map(latinToCyrillic),

            section1Title: latinToCyrillic(srLatin.section1Title),
            section1Paragraphs:
              srLatin.section1Paragraphs.map(latinToCyrillic),

            section2Title: latinToCyrillic(srLatin.section2Title),
            section2Paragraphs:
              srLatin.section2Paragraphs.map(latinToCyrillic),

            websiteText: latinToCyrillic(srLatin.websiteText),

            highlight1: latinToCyrillic(srLatin.highlight1),
            highlight2: latinToCyrillic(srLatin.highlight2),

            imageAlt: latinToCyrillic(srLatin.imageAlt),

            shareText: latinToCyrillic(srLatin.shareText),
          }
        : srLatin

  return (
    <main className="min-h-screen bg-black px-4 py-8 text-white sm:px-6 md:px-8 md:py-12">
      <article className="mx-auto max-w-4xl">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-yellow-400 uppercase">
            {content.category}
          </p>

          <h1 className="mb-4 text-3xl leading-tight font-extrabold sm:text-4xl md:text-5xl">
            {content.title}
          </h1>

          <p className="text-sm text-white/60 md:text-base">
            {content.date}
          </p>

          <ShareButtons
            title={content.title}
            text={content.shareText}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/10"
        >
          <img
            src="/static/images/balkanski-diplomata.jpg"
            alt={content.imageAlt}
            className="h-auto w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_30px_rgba(255,255,255,0.04)] backdrop-blur-sm sm:p-8 md:p-10"
        >

          {/* UVOD */}

          <p className="mb-6 text-lg leading-8 font-medium text-gray-200 md:text-xl">
            {content.lead}
          </p>

          <div className="space-y-6 text-base leading-8 text-gray-300 md:text-lg">
            {content.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* PRVI PODNASLOV */}

          <h2 className="mt-10 mb-6 border-l-4 border-yellow-400 pl-4 text-2xl leading-tight font-bold text-white md:text-3xl">
            {content.section1Title}
          </h2>

          <div className="space-y-6 text-base leading-8 text-gray-300 md:text-lg">
            {content.section1Paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* DRUGI PODNASLOV */}

          <h2 className="mt-10 mb-6 border-l-4 border-yellow-400 pl-4 text-2xl leading-tight font-bold text-white md:text-3xl">
            {content.section2Title}
          </h2>

          <div className="space-y-6 text-base leading-8 text-gray-300 md:text-lg">
            {content.section2Paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            {/* KLIKABILAN LINK */}

            <p>
              {content.websiteText}{' '}
              <a
                href="https://balkanclub.business"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold break-words text-yellow-400 underline decoration-yellow-400/60 underline-offset-4 transition-colors hover:text-yellow-200"
              >
                balkanclub.business
              </a>
            </p>
          </div>

          {/* ISTAKNUTI DEO VESTI */}

          <div className="mt-10 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-6 text-center">
            <p className="text-xl font-extrabold tracking-wide text-white uppercase md:text-2xl">
              {content.highlight1}
            </p>

            <div className="mx-auto my-4 h-px w-24 bg-yellow-400/40" />

            <p className="text-lg font-bold tracking-wide text-yellow-300 uppercase md:text-xl">
              {content.highlight2}
            </p>
          </div>

          <CommentsSection postSlug="balkanski-diplomata-most-izmedju-rusije-i-balkana" />

        </motion.div>
      </article>
    </main>
  )
}
