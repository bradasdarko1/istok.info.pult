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
  title: 'ĐACI SA PALA ZA VRŠNJAKE NA KOSOVU I METOHIJI: PRIKUPLJENO OKO 11.500 MARAKA',
  date: 'Objavljeno: 03. decembar 2026.',
  lead: 'Oko 950 učenika Osnovne škole „Pale“ i njihovi nastavnici prikupili su oko 11.500 konvertibilnih maraka za srpsku decu na Kosovu i Metohiji. Novac je prikupljen u humanitarnoj akciji „Obradujmo vršnjake na Kosovu i Metohiji“, a prema navodima RTRS-a i Srne, reč je o najvećoj pojedinačnoj donaciji jedne škole u dosadašnjem toku akcije.',
  paragraphs: [
    'Akciju organizuje Odbor za pomoć Kosovu i Metohiji, a do sada ju je podržalo 70 osnovnih i srednjih škola iz Republike Srpske. Prikupljanje pomoći traje do 31. decembra. Predsednik Odbora Milorad Arlov uručio je OŠ „Pale“, čiji je direktor Aleksandar Rajić, zahvalnicu i monografiju „Humano srce Srpske“.',
    'Prikupljena sredstva namenjena su paketićima za decu, pomoći deci i mladima sa poteškoćama u razvoju, radu Dnevnog centra „Podrži me – 9. januar“, pomoći deci u Hrvatskoj i projektu Doma srpske omladine u Kosovskom Pomoravlju. Akcija je otvorena do kraja godine, pa škole i pojedinci koji se još nisu priključili i dalje mogu da daju svoj doprinos.',
    'Primer paljanskih đaka pokazuje da i mali prilozi, kada se sakupe u jednoj školskoj zajednici, mogu da postanu velika podrška vršnjacima koji odrastaju na Kosovu i Metohiji.',
  ],
  
  highlight1: 'Oko 950 učenika OŠ „Pale“ i njihovi nastavnici prikupili su oko 11.500 maraka za srpsku decu na Kosovu i Metohiji.',
  highlight2: 'Akciju „Obradujmo vršnjake na Kosovu i Metohiji“ podržalo je 70 škola iz Republike Srpske, a traje do 31. decembra.',
}

const ruText = {
  category: 'Новости',
  title: 'ШКОЛЬНИКИ ИЗ ПАЛЕ — СВОИМ СВЕРСТНИКАМ В КОСОВО И МЕТОХИИ: СОБРАНО ОКОЛО 11 500 МАРОК',
  date: 'Опубликовано: 03 ноября 2026 г.',
  lead: 'Около 950 учащихся основной школы «Пале» и их учителя собрали около 11 500 конвертируемых марок для сербских детей в Косово и Метохии. Средства были собраны в рамках благотворительной акции «Порадуем сверстников в Косово и Метохии». По данным РТРС и агентства «Срна», это крупнейшее пожертвование от одной школы за всё время проведения нынешней акции.',
  paragraphs: [
    'Акцию организует Комитет по оказанию помощи Косово и Метохии. На сегодняшний день её поддержали 70 начальных и средних школ Республики Сербской. Сбор помощи продлится до 31 декабря.',
    'Председатель Комитета Милорад Арлов вручил основной школе «Пале», директором которой является Александр Раич, благодарственную грамоту и монографию «Гуманное сердце Республики Сербской».',
    'Собранные средства предназначены для приобретения подарков детям, оказания помощи детям и молодым людям с особенностями развития, поддержки деятельности дневного центра «Поддержи меня — 9 января», помощи детям в Хорватии, а также реализации проекта Дома сербской молодёжи в Косовском Поморавье.',
    'Акция продлится до конца года, поэтому школы и все желающие, которые ещё не присоединились к ней, по-прежнему могут внести свой вклад.',
    'Пример школьников из Пале показывает, что даже небольшие пожертвования, объединённые усилиями одного школьного сообщества, могут стать значительной поддержкой для сверстников, растущих в Косово и Метохии.'

  ],
  
  highlight1: 'Около 950 учащихся основной школы «Пале» и их учителя собрали около 11 500 марок для сербских детей в Косово и Метохии.',
  highlight2: 'Благотворительную акцию «Порадуем сверстников в Косово и Метохии» поддержали 70 школ Республики Сербской. Акция продлится до 31 декабря.',
}

export default function OsPaleZaVrsnjakeNaKosovuIMetohijiPage() {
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
            src="/static/images/os-pale-za-vrsnjake-na-kosovu-i-metohiji.jpg"
            alt={content.title}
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

          <CommentsSection postSlug="os-pale-za-vrsnjake-na-kosovu-i-metohiji" />
        </motion.div>
      </article>
    </main>
  )
}