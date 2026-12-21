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
  title: 'RUSIJA OČEKUJE POZIV ZA UČEŠĆE U MEĐUNARODNOJ ISTRAZI U BARIČU',
  date: 'Objavljeno: 21. decembar 2026.',
  lead: 'Rusija očekuje da će biti sprovedena objektivna istraga koja će utvrditi sve okolnosti eksplozija u fabrici „Prva iskra“ u Bariču, izjavio je ruski ministar ekonomskog razvoja Maksim Rešetnjikov.',
  paragraphs: [
    'Rešetnjikov je istakao da Moskva očekuje da i njeni predstavnici dobiju poziv za učešće u istrazi ukoliko u nju budu uključeni stručnjaci iz trećih zemalja.',
    'Govoreći u ime delegacije Ruske Federacije koja boravi u Srbiji, ruski ministar naglasio je da je jedan od ciljeva posete predstavljanje konkretnih mera pomoći i podrške u otklanjanju posledica tragedije, naročito kada je reč o socijalnoj infrastrukturi.',
    'Poruka iz Moskve ukazuje na spremnost Rusije da pruži podršku Srbiji, kako u rasvetljavanju okolnosti tragedije u Bariču, tako i u saniranju njenih posledica.'
  ],
  highlight1: 'Moskva očekuje objektivnu i temeljnu istragu koja će utvrditi sve okolnosti eksplozija u fabrici „Prva iskra“ u Bariču.',
  highlight2: 'Ruska delegacija spremna je da predloži konkretne mere pomoći Srbiji u otklanjanju posledica tragedije.',
}

const ruText = {
  category: 'Новости',
  title: 'РОССИЯ РАССЧИТЫВАЕТ ПОЛУЧИТЬ ПРИГЛАШЕНИЕ К УЧАСТИЮ В МЕЖДУНАРОДНОМ РАССЛЕДОВАНИИ В БАРИЧЕ',
  date: 'Опубликовано: 21 декабря 2026 г.',
  lead: 'Россия рассчитывает на проведение объективного расследования, которое позволит установить все обстоятельства взрывов на заводе «Прва искра» в Бариче, заявил министр экономического развития Российской Федерации Максим Решетников.',
  paragraphs: [
    'Решетников подчеркнул, что в случае привлечения к расследованию специалистов из третьих стран Москва рассчитывает на то, что российские представители также получат приглашение принять в нём участие.',
    'Выступая от имени делегации Российской Федерации, находящейся в Сербии, российский министр отметил, что одной из целей визита является представление конкретных мер по оказанию помощи и поддержки в ликвидации последствий трагедии, прежде всего в отношении объектов социальной инфраструктуры.',
    'Заявление Москвы свидетельствует о готовности России оказать поддержку Сербии как в установлении обстоятельств трагедии в Бариче, так и в ликвидации её последствий.'
  ],
  highlight1: 'Москва рассчитывает на объективное и тщательное расследование, которое позволит установить все обстоятельства взрывов на заводе «Прва искра» в Бариче.',
  highlight2: 'Российская делегация готова предложить конкретные меры помощи Сербии в ликвидации последствий трагедии.',
}

export default function RusijaOcekujePozivZaUcesceUIstraziUBaricuPage() {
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
            imageAlt: 'АИ илустрација трагедије у Баричу код Обреновца, са оштећеним индустријским објектима, димом и ватрогасно-спасилачким возилима',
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
            src="/static/images/rusija-ocekuje-poziv-za-ucesce-u-istrazi-u-baricu.jpg"
          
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

          <CommentsSection postSlug="rusija-ocekuje-poziv-za-ucesce-u-istrazi-u-baricu" />
        </motion.div>
      </article>
    </main>
  )
}
