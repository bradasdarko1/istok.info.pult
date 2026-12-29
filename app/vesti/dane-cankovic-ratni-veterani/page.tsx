'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import ShareButtons from '@/components/ShareButtons'
import CommentsSection from '@/components/CommentsSection'

const SOURCE_URL = 'https://sedmasila.rs/veterani-rata-moraju-i-u-miru-da-se-pokazu-na-delu/'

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
  title: 'Dane Čanković: Odgovornost ratnih veterana ne prestaje u miru',
  date: 'Objavljeno: 28. decembar 2026.',
  lead: 'Na skupu „Srpski ratnik – juče, danas, sutra“, održanom 21. decembra u Arhivu grada Novog Sada, Dane Čanković govorio je o ulozi ratnih veterana u društvu i njihovoj odgovornosti prema budućim generacijama. Skup je organizovalo Udruženje mirnodopskih i ratnih vojnih invalida Novi Sad.',
  paragraphs: [
    'Čanković, koji se učesnicima obratio kao ratni vojni invalid, istakao je da odbrana otadžbine podrazumeva i očuvanje slobode, dostojanstva, identiteta i moralnih vrednosti.',
    'Prema njegovom mišljenju, veterani svoje iskustvo i hrabrost u mirnodopskim uslovima treba da usmere na suprotstavljanje nepravdi i korupciji, kao i na odgovorno delovanje u zajednici.',
    'U govoru je ukazao i na značaj Republike Srpske, izneo svoje viđenje dejtonskog uređenja Bosne i Hercegovine i govorio o izazovima sa kojima se suočavaju narodi Balkana.',
    'Posebnu pažnju posvetio je sprečavanju novih sukoba i potrebi za dijalogom i pomirenjem među balkanskim narodima. Čanković smatra da budućim generacijama treba obezbediti uslove za život u slobodi i miru, umesto da im se ostavljaju neprijateljstva iz prošlosti.',
    'Njegovo obraćanje bilo je poziv veteranima da poštovanje prema poginulim saborcima iskažu i svojim doprinosom pravednijem društvu i očuvanju mira.',
  ],
  sourceLabel: 'Izvor:',
  sourceName: 'Sedma sila',
  highlight1: 'Hrabrost ratnih veterana potrebna je društvu i u miru.',
  highlight2: 'Odgovornost prema budućim generacijama, dijalog i sprečavanje novih sukoba.',
  imageAlt: 'Dane Čanković',
  shareText: 'Pogledaj ovu vest na sajtu Istok Info Pult',
}

const ruText = {
  category: 'Новости',
  title: 'Дане Чанкович: Ответственность ветеранов войны сохраняется и в мирное время',
  date: 'Опубликовано: 28 декабря 2026 г.',
  lead: 'На встрече «Сербский воин — вчера, сегодня, завтра», состоявшейся 21 декабря в Архиве города Нови-Сад, Дане Чанкович рассказал о роли ветеранов войны в обществе и их ответственности перед будущими поколениями. Организатором встречи выступило Объединение военных инвалидов мирного и военного времени города Нови-Сад.',
  paragraphs: [
    'Чанкович, обратившийся к участникам как военный инвалид, подчеркнул, что защита Отечества предполагает также сохранение свободы, достоинства, самобытности и нравственных ценностей.',
    'По его мнению, в мирное время ветеранам следует направлять свой опыт и мужество на противодействие несправедливости и коррупции, а также на ответственное участие в общественной жизни.',
    'В своём выступлении он также отметил значение Республики Сербской, изложил собственное понимание дейтонского устройства Боснии и Герцеговины и затронул вызовы, стоящие перед народами Балкан.',
    'Особое внимание он уделил предотвращению новых конфликтов, необходимости диалога и примирения между балканскими народами. Чанкович считает, что будущим поколениям необходимо обеспечить условия для жизни в свободе и мире, а не передавать им вражду прошлого.',
    'Его выступление стало призывом к ветеранам чтить память погибших товарищей своим вкладом в построение более справедливого общества и сохранение мира.',
  ],
  sourceLabel: 'Источник:',
  sourceName: '«Седма сила»',
  highlight1: 'Мужество ветеранов войны необходимо обществу и в мирное время.',
  highlight2: 'Ответственность перед будущими поколениями, диалог и предотвращение новых конфликтов.',
  imageAlt: 'Дане Чанкович',
  shareText: 'Читайте эту новость на сайте Исток Инфо Пульт',
}

export default function DaneCankovicVeteraniPage() {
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
            sourceLabel: latinToCyrillic(srLatin.sourceLabel),
            sourceName: latinToCyrillic(srLatin.sourceName),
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

          <p className="text-sm text-white/60 md:text-base">{content.date}</p>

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
            src="/static/images/dane-cankovic-veterani.jpg"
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
          <p className="mb-6 text-lg leading-8 font-medium text-gray-200 md:text-xl">
            {content.lead}
          </p>

          <div className="space-y-6 text-base leading-8 text-gray-300 md:text-lg">
            {content.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <p>
              {content.sourceLabel}{' '}
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-yellow-400 underline underline-offset-4 transition-colors hover:text-yellow-300"
              >
                {content.sourceName}
              </a>
            </p>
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

          <CommentsSection postSlug="dane-cankovic-ratni-veterani" />
        </motion.div>
      </article>
    </main>
  )
}
