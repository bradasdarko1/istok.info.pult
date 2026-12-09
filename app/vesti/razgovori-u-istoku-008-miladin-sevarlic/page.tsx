'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import ShareButtons from '@/components/ShareButtons'
import CommentsSection from '@/components/CommentsSection'

// ==========================================
// PRETVARANJE LATINICE U ĆIRILICU
// ==========================================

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
    A: 'А', B: 'Б', C: 'Ц', Č: 'Ч', Ć: 'Ћ',
    D: 'Д', Đ: 'Ђ', E: 'Е', F: 'Ф',
    G: 'Г', H: 'Х', I: 'И', J: 'Ј',
    K: 'К', L: 'Л', M: 'М', N: 'Н',
    O: 'О', P: 'П', R: 'Р', S: 'С',
    Š: 'Ш', T: 'Т', U: 'У', V: 'В',
    Z: 'З', Ž: 'Ж',
    a: 'а', b: 'б', c: 'ц', č: 'ч',
    ć: 'ћ', d: 'д', đ: 'ђ', e: 'е',
    f: 'ф', g: 'г', h: 'х', i: 'и',
    j: 'ј', k: 'к', l: 'л', m: 'м',
    n: 'н', o: 'о', p: 'п', r: 'р',
    s: 'с', š: 'ш', t: 'т', u: 'у',
    v: 'в', z: 'з', ž: 'ж',
  }

  return result
    .split('')
    .map((char) => singleMap[char] ?? char)
    .join('')
}

// ==========================================
// SRPSKI - LATINICA
// ==========================================

const srLatin = {
  "category": "Vesti",
  "title": "Razgovori u Istoku sa Miladinom Ševarlićem - epizoda 008: Istina o hrani koju jedemo",
  "date": "Objavljeno: 8. decembar 2026.",
  "lead": "U 8. epizodi emisije „Razgovori u Istoku“ produkcije Istok Info Pult, naš gost je prof. dr Miladin Ševarlić – agroekonomista, univerzitetski profesor u penziji, počasni predsednik Društva agrarnih ekonomista Srbije i narodni poslanik u 11. sazivu Narodne skupštine Republike Srbije.",
  "paragraphs": [
    "U otvorenom i dinamičnom razgovoru bez dlake na jeziku, profesor Ševarlić detaljno analizira stanje u srpskoj poljoprivredi, prehrambeni suverenitet, kvalitet hrane koju svakodnevno kupujemo, ali i aktuelna društveno-politička i istorijska pitanja.",
    "Teme o kojima smo razgovarali u emisiji:",
    "Monografije i istorijsko pamćenje: Razlika između stola i prestola, značaj hleba i šljive, knjiga „Rodoljublje i patriotizam“ prof. Dragoslava Slovića i monografija „Jasenovac – Aušvic na Balkanu“ prof. Gideona Grajfa.",
    "Kolika je stvarna zaduženost Srbije? Analiza bilansa i obrazloženje profesorove računice prema kojoj javni dug Srbije iznosi 121,6% u odnosu na domaći deo BDP-a.",
    "Uvoznički lobi i kvalitet hrane: Zašto Srbija, prema navodima našeg gosta, uvozi zamrznuto meso staro preko šest meseci i mleko u prahu, šta je sa nivoom aflatoksina u mleku i kako se deklarišu proizvodi od palminog ulja.",
    "GMO i bioinženjering: Kako je, prema rečima profesora, 136 opština i gradova u Srbiji proglašeno slobodnim od GMO, zašto se danas koristi naziv „bioinženjering“ i kakvi su stavovi našeg gosta o mogućem uticaju genetski modifikovane hrane na zdravlje i plodnost.",
    "Uništavanje stočnog fonda i zadrugarstva: Kako su, prema oceni profesora, uništavane srpske zemljoradničke zadruge, primeri uspešnih zadruga u Danskoj i Švajcarskoj i tvrdnja našeg gosta da su strani trgovinski lanci preuzeli 85% trgovine na malo.",
    "Budućnost srpskog sela i agrarna politika: Kako zaustaviti pražnjenje sela, zašto je neophodna komasacija, veća ulaganja u navodnjavanje, ukidanje akcize na „zeleni dizel“ i pravednija podela subvencija.",
    "Politički sistem i društvene teme: Kritika partokratije, uloga studenata, zaštita pčelarstva od pesticida i značaj očuvanja demografske i prehrambene bezbednosti Srbije.",
    "Pratite kanal Istok Info Pult za još važnih razgovora sa stručnjacima iz različitih oblasti!"
  ],
  "highlight1": "PROF. DR MILADIN ŠEVARLIĆ — ISTINA O HRANI KOJU JEDEMO.",
  "highlight2": "PREHRAMBENI SUVERENITET, SRPSKA POLJOPRIVREDA I BUDUĆNOST SELA.",
  "videoTitle": "Pogledajte epizodu 008",
  "videoDescription": "Prof. dr Miladin Ševarlić — Razgovori u Istoku | Epizoda 008",
  "watchVideo": "Pogledaj na YouTube-u"
}

// ==========================================
// RUSKI JEZIK
// ==========================================

const ruText = {
  "category": "Новости",
  "title": "Разговоры в «Истоке» с Миладином Шеварличем — выпуск 008: Правда о пище, которую мы едим",
  "date": "Опубликовано: 8 декабря 2026 г.",
  "lead": "В восьмом выпуске передачи «Разговоры в Истоке» производства «Исток Инфо Пулт» наш гость — профессор, доктор наук Миладин Шеварлич, агроэкономист, университетский профессор на пенсии, почётный председатель Общества аграрных экономистов Сербии и депутат Народной скупщины Республики Сербии XI созыва.",
  "paragraphs": [
    "В открытой и динамичной беседе без обиняков профессор Шеварлич подробно анализирует состояние сербского сельского хозяйства, продовольственный суверенитет, качество продуктов, которые мы ежедневно покупаем, а также актуальные общественно-политические и исторические вопросы.",
    "Темы, которые мы обсудили в передаче:",
    "Монографии и историческая память: различие между столом и престолом, значение хлеба и сливы, книга «Любовь к Родине и патриотизм» профессора Драгослава Словича и монография «Ясеновац — Освенцим на Балканах» профессора Гидеона Грайфа.",
    "Каков реальный уровень задолженности Сербии? Анализ балансовых показателей и обоснование расчёта профессора, согласно которому государственный долг Сербии составляет 121,6% по отношению к отечественной части ВВП.",
    "Лобби импортёров и качество продуктов питания: почему, по словам нашего гостя, Сербия импортирует замороженное мясо, хранившееся более шести месяцев, и сухое молоко, какова ситуация с уровнем афлатоксинов в молоке и как маркируются продукты из пальмового масла.",
    "ГМО и биоинженерия: как, по словам профессора, 136 муниципалитетов и городов Сербии были объявлены свободными от ГМО, почему сегодня используется термин «биоинженерия» и каковы взгляды нашего гостя на возможное влияние генетически модифицированных продуктов на здоровье и репродуктивную функцию.",
    "Разрушение животноводства и кооперативного движения: как, по оценке профессора, разрушались сербские сельскохозяйственные кооперативы, примеры успешных кооперативов в Дании и Швейцарии, а также утверждение нашего гостя о том, что иностранные торговые сети заняли 85% розничной торговли.",
    "Будущее сербского села и аграрная политика: как остановить обезлюдение сёл, почему необходимы укрупнение земельных участков, увеличение инвестиций в орошение, отмена акциза на «зелёное дизельное топливо» и более справедливое распределение субсидий.",
    "Политическая система и общественные вопросы: критика партократии, роль студентов, защита пчеловодства от пестицидов и важность сохранения демографической и продовольственной безопасности Сербии.",
    "Следите за каналом «Исток Инфо Пулт», чтобы не пропустить новые важные беседы с экспертами в различных областях!"
  ],
  "highlight1": "ПРОФЕССОР МИЛАДИН ШЕВАРЛИЧ — ПРАВДА О ПИЩЕ, КОТОРУЮ МЫ ЕДИМ.",
  "highlight2": "ПРОДОВОЛЬСТВЕННЫЙ СУВЕРЕНИТЕТ, СЕРБСКОЕ СЕЛЬСКОЕ ХОЗЯЙСТВО И БУДУЩЕЕ СЕЛА.",
  "videoTitle": "Смотрите выпуск 008",
  "videoDescription": "Профессор Миладин Шеварлич — Разговоры в Истоке | Выпуск 008",
  "watchVideo": "Смотреть на YouTube"
}

// ==========================================
// YOUTUBE VIDEO
// ==========================================

const YOUTUBE_VIDEO_ID = 'Bj1Hf1UiiU0'

const YOUTUBE_URL =
  `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`

const YOUTUBE_EMBED_URL =
  `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`

// ==========================================
// GLAVNA STRANICA
// ==========================================

export default function RazgovoriUIstoku008MiladinSevarlicPage() {
  const { language, script } = useLanguage()

  const content =
    language === 'ru'
      ? ruText
      : script === 'cyr'
        ? {
            category: latinToCyrillic(srLatin.category),
            title: 'Разговори у Истоку са Миладином Шеварлићем - епизода 008: Истина о храни коју једемо',
            date: latinToCyrillic(srLatin.date),
            lead: latinToCyrillic(srLatin.lead),

            paragraphs:
              srLatin.paragraphs.map(latinToCyrillic),

            highlight1:
              latinToCyrillic(srLatin.highlight1),

            highlight2:
              latinToCyrillic(srLatin.highlight2),

            videoTitle:
              latinToCyrillic(srLatin.videoTitle),

            videoDescription:
              latinToCyrillic(srLatin.videoDescription),

            watchVideo:
              'Погледај на YouTube-у',
          }
        : srLatin

  // ==========================================
  // POVEZANE EPIZODE
  // ==========================================

  const relatedEpisodes =
    language === 'ru'
      ? {
          heading:
            'Другие выпуски подкаста «Разговоры в Истоке»',

          episodes: [
              { href: '/vesti/razgovori-u-istoku-007-nenad-lalatovic', label: 'Выпуск 007 — Ненад Лалатович' },
              { href: '/vesti/razgovori-u-istoku-006-mile-bosnic-treci-deo', label: 'Выпуск 006 — Миле Боснич (третья часть)' },
              {"href": "/vesti/razgovori-u-istoku-006-mile-bosnic-drugi-deo", "label": "Выпуск 006 — Миле Боснич (вторая часть)"},
            { href: '/vesti/razgovori-u-istoku-006-mile-bosnic', label: "Выпуск 006 — Миле Боснич (первая часть)" },
            {
              href: '/vesti/razgovori-u-istoku',
              label: 'Выпуск 001 — Драгана Трифкович',
            },
            {
              href: '/vesti/razgovori-u-istoku-002',
              label: 'Выпуск 002 — Карло Дулович и Милан Гламочанин',
            },
            {
              href: '/vesti/razgovori-u-istoku-gost-marija-jovovic',
              label: 'Выпуск 003 — Мария Йовович',
            },
            {
              href: '/vesti/razgovori-u-istoku-004',
              label: 'Выпуск 004 — Мича Живоинович',
            },
            {
              href: '/vesti/razgovori-u-istoku-005-dane-cankovic',
              label: 'Выпуск 005 — Дане Чанкович',
            },
          ],
        }
      : script === 'cyr'
        ? {
            heading:
              'Остале епизоде подкаста „Разговори у Истоку“',

            episodes: [
              { href: '/vesti/razgovori-u-istoku-007-nenad-lalatovic', label: 'Епизода 007 — Ненад Лалатовић' },
              { href: '/vesti/razgovori-u-istoku-006-mile-bosnic-treci-deo', label: 'Епизода 006 — Миле Боснић (трећи део)' },
              {"href": "/vesti/razgovori-u-istoku-006-mile-bosnic-drugi-deo", "label": "Епизода 006 — Миле Боснић (други део)"},
              { href: '/vesti/razgovori-u-istoku-006-mile-bosnic', label: "Епизода 006 — Миле Боснић (први део)" },
              {
                href: '/vesti/razgovori-u-istoku',
                label: 'Епизода 001 — Драгана Трифковић',
              },
              {
                href: '/vesti/razgovori-u-istoku-002',
                label: 'Епизода 002 — Карло Дуловић и Милан Гламочанин',
              },
              {
                href: '/vesti/razgovori-u-istoku-gost-marija-jovovic',
                label: 'Епизода 003 — Марија Јововић',
              },
              {
                href: '/vesti/razgovori-u-istoku-004',
                label: 'Епизода 004 — Мића Живојиновић',
              },
              {
                href: '/vesti/razgovori-u-istoku-005-dane-cankovic',
                label: 'Епизода 005 — Дане Чанковић',
              },
            ],
          }
        : {
            heading:
              'Ostale epizode podkasta „Razgovori u Istoku“',

            episodes: [
              { href: '/vesti/razgovori-u-istoku-007-nenad-lalatovic', label: 'Epizoda 007 — Nenad Lalatović' },
              { href: '/vesti/razgovori-u-istoku-006-mile-bosnic-treci-deo', label: 'Epizoda 006 — Mile Bosnić (treći deo)' },
              {"href": "/vesti/razgovori-u-istoku-006-mile-bosnic-drugi-deo", "label": "Epizoda 006 — Mile Bosnić (drugi deo)"},
              { href: '/vesti/razgovori-u-istoku-006-mile-bosnic', label: "Epizoda 006 — Mile Bosnić (prvi deo)" },
              {
                href: '/vesti/razgovori-u-istoku',
                label: 'Epizoda 001 — Dragana Trifković',
              },
              {
                href: '/vesti/razgovori-u-istoku-002',
                label: 'Epizoda 002 — Karlo Dulović i Milan Glamočanin',
              },
              {
                href: '/vesti/razgovori-u-istoku-gost-marija-jovovic',
                label: 'Epizoda 003 — Marija Jovović',
              },
              {
                href: '/vesti/razgovori-u-istoku-004',
                label: 'Epizoda 004 — Mića Živojinović',
              },
              {
                href: '/vesti/razgovori-u-istoku-005-dane-cankovic',
                label: 'Epizoda 005 — Dane Čanković',
              },
            ],
          }

  return (
    <main className="min-h-screen bg-black px-4 py-8 text-white sm:px-6 md:px-8 md:py-12">
      <article className="mx-auto max-w-4xl">

        {/* ==================================
            NASLOV VESTI
        ================================== */}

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
            text={
              language === 'ru'
                ? 'Читайте эту публикацию на сайте Исток Инфо Пулт'
                : script === 'cyr'
                  ? 'Погледај ову вест на сајту Исток Инфо Пулт'
                  : 'Pogledaj ovu vest na sajtu Istok Info Pult'
            }
          />
        </motion.div>

        {/* ==================================
            GLAVNA FOTOGRAFIJA
        ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.12,
          }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/10"
        >
          <img
            src="/static/images/miladin-sevarlic.jpg"
            alt={
              language === 'ru'
                ? 'Миладин Шеварлич — Разговоры в Истоке, выпуск 008'
                : script === 'cyr'
                  ? 'Миладин Шеварлић — Разговори у Истоку, епизода 008'
                  : 'Miladin Ševarlić — Razgovori u Istoku, epizoda 008'
            }
            className="h-auto w-full object-cover"
            loading="eager"
          />
        </motion.div>

        {/* ==================================
            SADRŽAJ VESTI
        ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.24,
          }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_30px_rgba(255,255,255,0.04)] backdrop-blur-sm sm:p-8 md:p-10"
        >

          {/* UVODNI TEKST */}

          <p className="mb-6 text-lg leading-8 font-medium text-gray-200 md:text-xl">
            {content.lead}
          </p>

          {/* PASUSI */}

          <div className="space-y-6 text-base leading-8 text-gray-300 md:text-lg">
            {content.paragraphs.map((paragraph, index) => {
              const separator = paragraph.indexOf(':')

              if (index === 1) {
                return <p key={index} className="font-bold text-white">{paragraph}</p>
              }

              if (index >= 2 && index <= 8 && separator !== -1) {
                return (
                  <p key={index}>
                    <strong className="font-bold text-white">
                      {paragraph.slice(0, separator + 1)}
                    </strong>
                    {paragraph.slice(separator + 1)}
                  </p>
                )
              }

              return <p key={index}>{paragraph}</p>
            })}
          </div>

          {/* ==================================
              YOUTUBE VIDEO
          ================================== */}

          {YOUTUBE_VIDEO_ID && (
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
              className="mt-12"
              aria-label={content.videoTitle}
            >

              {/* NASLOV VIDEA */}

              <div className="mb-7 text-center">
                <div className="mx-auto mb-5 h-1 w-16 rounded-full bg-yellow-400" />

                <h2 className="text-2xl leading-tight font-extrabold text-white md:text-3xl">
                  {content.videoTitle}
                </h2>

                <p className="mt-3 text-base text-gray-400 md:text-lg">
                  {content.videoDescription}
                </p>
              </div>

              {/* YOUTUBE PLAYER */}

              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_0_30px_rgba(255,255,255,0.06)]">
                <div className="relative aspect-video w-full">
                  <iframe
                    src={YOUTUBE_EMBED_URL}
                    title={content.videoTitle}
                    className="absolute inset-0 h-full w-full"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* DUGME ZA YOUTUBE */}

              <div className="mt-7 flex justify-center">
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-yellow-400 px-7 py-3.5 text-base font-extrabold text-black shadow-[0_0_20px_rgba(250,204,21,0.15)] transition-all duration-300 hover:scale-105 hover:bg-yellow-300 hover:shadow-[0_0_30px_rgba(250,204,21,0.3)]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:scale-110"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>

                  <span>{content.watchVideo}</span>
                </a>
              </div>

            </motion.section>
          )}

          {/* ==================================
              ISTAKNUTI DEO VESTI
          ================================== */}

          <div className="mt-12 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-6 text-center">

            <p className="text-xl font-extrabold tracking-wide text-white uppercase md:text-2xl">
              {content.highlight1}
            </p>

            <div className="mx-auto my-4 h-px w-24 bg-yellow-400/40" />

            <p className="text-lg font-bold tracking-wide text-yellow-300 uppercase md:text-xl">
              {content.highlight2}
            </p>

          </div>

          {/* ==================================
              POVEZANE EPIZODE
          ================================== */}

          <nav
            aria-label={relatedEpisodes.heading}
            className="mt-12"
          >
            <h2 className="mb-5 text-xl font-bold text-white md:text-2xl">
              {relatedEpisodes.heading}
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              {relatedEpisodes.episodes.map((episode) => (
                <Link
                  key={episode.href}
                  href={episode.href}
                  className="rounded-2xl border border-yellow-400/30 bg-white/5 p-5 font-semibold text-yellow-300 transition hover:border-yellow-400/60 hover:bg-white/10"
                >
                  {episode.label} →
                </Link>
              ))}
            </div>
          </nav>

          {/* ==================================
              KOMENTARI
          ================================== */}

          <CommentsSection
            postSlug="razgovori-u-istoku-008-miladin-sevarlic"
          />

        </motion.div>

      </article>
    </main>
  )
}
