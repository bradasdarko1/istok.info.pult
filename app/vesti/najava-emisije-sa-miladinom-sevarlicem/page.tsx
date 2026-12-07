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
  title: 'NAJAVA – RAZGOVORI U ISTOKU SA PROF. DR MILADINOM ŠEVARLIĆEM',
  date: 'Objavljeno: 07. decembar 2026.',
  lead: 'Kakva je sudbina srpske poljoprivrede? Šta zapravo znamo o GMO hrani? Ima li budućnosti za srpskog seljaka i koliko politika utiče na razvoj naše poljoprivrede?',
  paragraphs: [
    'Gost nove epizode emisije i podkasta „Razgovori u Istoku“ je prof. dr Miladin Ševarlić, koji sa nama razgovara o brojnim aktuelnim pitanjima iz oblasti poljoprivrede, proizvodnje hrane, ekonomije i politike.',
    'U razgovoru sa profesorom Ševarlićem otvaramo pitanja budućnosti srpskog sela, položaja domaćih poljoprivrednih proizvođača, genetski modifikovanih organizama, kao i uticaja političkih odluka na razvoj poljoprivrede u Srbiji.',
    'Koliko Srbija koristi svoje poljoprivredne potencijale? Kakvi nas izazovi očekuju u proizvodnji hrane i šta je potrebno učiniti kako bi srpsko selo imalo sigurniju budućnost?',
    'Odgovore na ova, ali i mnoga druga pitanja, pogledajte u novoj epizodi emisije „Razgovori u Istoku“.',
    'Premijera emisije zakazana je za utorak, 8. decembar 2026. godine, u 18.00 časova, na zvaničnom YouTube kanalu Istok Info Pult.',
    'Ne propustite razgovor o temama koje se tiču budućnosti svih nas.',
    'ISTOK INFO PULT'
  ],
  highlight1: 'Budućnost srpske poljoprivrede, opstanak srpskog sela, GMO hrana i uticaj politike – razgovor sa prof. dr Miladinom Ševarlićem.',
  highlight2: 'Premijera emisije „Razgovori u Istoku“ – utorak, 8. decembar 2026. godine, u 18.00 časova, na zvaničnom YouTube kanalu Istok Info Pult.',
}

const ruText = {
  category: 'Новости',
  title: 'АНОНС — БЕСЕДЫ В «ИСТОКЕ» С ПРОФЕССОРОМ, ДОКТОРОМ НАУК МИЛАДИНОМ ШЕВАРЛИЧЕМ',
  date: 'Опубликовано: 7 декабря 2026 г.',
  lead: 'Какова судьба сербского сельского хозяйства? Что мы на самом деле знаем о генетически модифицированных продуктах? Есть ли будущее у сербского крестьянина и насколько политика влияет на развитие нашего сельского хозяйства?',
  paragraphs: [
    'Гостем нового выпуска передачи и подкаста «Разговоры в Истоке» стал профессор, доктор наук Миладин Шеварлич, с которым мы обсуждаем ряд актуальных вопросов в области сельского хозяйства, производства продуктов питания, экономики и политики.',
    'В беседе с профессором Шеварличем мы поднимаем вопросы будущего сербского села, положения отечественных сельскохозяйственных производителей, генетически модифицированных организмов (ГМО), а также влияния политических решений на развитие сельского хозяйства в Сербии.',
    'Насколько эффективно Сербия использует свой сельскохозяйственный потенциал? Какие вызовы ожидают нас в сфере производства продуктов питания и что необходимо сделать, чтобы обеспечить сербскому селу более стабильное будущее?',
    'Ответы на эти и многие другие вопросы смотрите в новом выпуске передачи «Разговоры в Истоке».',
    'Премьера передачи состоится во вторник, 8 декабря 2026 года, в 18:00 по сербскому времени на официальном YouTube-канале Istok Info Pult.',
    'Не пропустите разговор на темы, которые касаются будущего каждого из нас.',
    'ИСТОК ИНФО ПУЛТ'
  ],
  highlight1: 'Будущее сербского сельского хозяйства, сохранение сербского села, ГМО и влияние политики — беседа с профессором, доктором наук Миладином Шеварличем.',
  highlight2: 'Премьера передачи «Разговоры в Истоке» — во вторник, 8 декабря 2026 года, в 18:00 по сербскому времени (20:00 по московскому времени) на официальном YouTube-канале Istok Info Pult.',
}

export default function NajavaEmisijeSaMiladinomSevarlicemPage() {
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
            highlight1: latinToCyrillic(srLatin.highlight1),
            highlight2: latinToCyrillic(srLatin.highlight2),
            imageAlt: 'AI илустрација: ватерполисткиња са лоптом у базену, поред пехара и МВП статуете',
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

          <p className="text-sm text-white/60 md:text-base">{content.date}</p>

          <ShareButtons
            title={content.title}
            text="Pogledaj ovu vest na sajtu Istok Info Pult"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/10"
        >
          <img
            src="/static/images/najava.jpg"
          
            className="h-auto w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_30px_rgba(255,255,255,0.04)] backdrop-blur-sm sm:p-8 md:p-10"
        >
          <p className="mb-6 text-lg leading-8 font-medium text-gray-200 md:text-xl">
            {content.lead}
          </p>

          <div className="space-y-6 text-base leading-8 text-gray-300 md:text-lg">
            {content.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-6 text-center">
            <p className="text-xl font-extrabold tracking-wide text-white uppercase md:text-2xl">
              {content.highlight1}
            </p>

            <div className="mx-auto my-4 h-px w-24 bg-yellow-400/40" />

            <p className="text-lg font-bold tracking-wide text-yellow-300 uppercase md:text-xl">
              {content.highlight2}
            </p>
          </div>

          <CommentsSection postSlug="najava-emisije-sa-miladinom-sevarlicem" />
        </motion.div>
      </article>
    </main>
  )
}
