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
  title: 'HEROJ KOJI JE DAO ŽIVOT ZA DRUGE – VATROGASAC VLADIMIR GARIĆ STRADAO U BARIČU',
  date: 'Objavljeno: 12. decembar 2026.',
  lead: 'Tragedija koja je jutros pogodila Barič kod Obrenovca odnela je život vatrogasca-spasioca Vladimira Garića, rođenog 1985. godine, pripadnika Sektora za vanredne situacije Ministarstva unutrašnjih poslova Republike Srbije.',
  paragraphs: [
    'Vladimir je bio među prvim vatrogascima koji su krenuli na intervenciju nakon razornih eksplozija u fabrici namenske industrije „Prva iskra“ u Bariču. Obavljajući svoju dužnost i boreći se za bezbednost drugih, izgubio je sopstveni život.',
    'Njegovu pogibiju potvrdio je načelnik Sektora za vanredne situacije Luka Čaušić. Tokom gašenja požara povređeno je još pet vatrogasaca.',
    'Dok se Srbija suočava sa posledicama velike tragedije, ime Vladimira Garića ostaje simbol hrabrosti, nesebičnosti i požrtvovanosti.',
    'Njegova žrtva podseća nas na veličinu poziva ljudi koji svakodnevno izlažu sopstvene živote opasnosti kako bi zaštitili druge. To su ljudi čija se hrabrost često podrazumeva, a čiji doprinos društvu nikada ne sme biti zaboravljen.',
    'Srbija je danas izgubila jednog od svojih heroja. Njegova porodica izgubila je voljenog čoveka, a njegove kolege saborca.',
    'Redakcija Istok Info Pulta upućuje najiskrenije saučešće porodici, prijateljima i kolegama stradalog vatrogasca, kao i porodicama svih nastradalih u ovoj velikoj tragediji.',
    'Vladimire, neka ti je večna slava i hvala!'
  ],
  highlight1: 'Vatrogasac-spasilac Vladimir Garić izgubio je život obavljajući svoju dužnost tokom intervencije u fabrici „Prva iskra“ u Bariču kod Obrenovca.',
  highlight2: 'Njegovo ime ostaće simbol hrabrosti, nesebičnosti i požrtvovanosti svih onih koji rizikuju sopstvene živote kako bi spasili druge. Večna mu slava i hvala!',
}

const ruText = {
  category: 'Новости',
  title: 'ГЕРОЙ, ОТДАВШИЙ ЖИЗНЬ РАДИ ДРУГИХ, — В БАРИЧЕ ПОГИБ ПОЖАРНЫЙ ВЛАДИМИР ГАРИЧ',
  date: 'Опубликовано: 12 декабря 2026 г.',
  lead: 'Трагедия, произошедшая сегодня утром в Бариче близ Обреноваца, унесла жизнь пожарного-спасателя Владимира Гарича, 1985 года рождения, сотрудника Сектора по чрезвычайным ситуациям Министерства внутренних дел Республики Сербия.',
  paragraphs: [
    'Владимир был среди первых пожарных, прибывших на место происшествия после разрушительных взрывов на предприятии оборонной промышленности «Прва искра» в Бариче. Исполняя свой служебный долг и защищая жизни других людей, он погиб.',
    'Его гибель подтвердил начальник Сектора по чрезвычайным ситуациям Лука Чаушич. В ходе тушения пожара пострадали ещё пять пожарных.',
    'В то время как Сербия переживает последствия этой страшной трагедии, имя Владимира Гарича становится символом мужества, самоотверженности и преданности своему долгу.',
    'Его жертва напоминает нам о величии призвания людей, которые ежедневно рискуют собственной жизнью ради спасения других. Это люди, чьё мужество зачастую воспринимается как должное, но чей вклад в общество никогда не должен быть забыт.',
    'Сегодня Сербия потеряла одного из своих героев. Его семья потеряла любимого человека, а коллеги — боевого товарища.',
    'Редакция Istok Info Pult выражает глубочайшие соболезнования семье, друзьям и коллегам погибшего пожарного, а также семьям всех погибших в этой страшной трагедии.',
    'Владимир, вечная тебе слава и благодарность!'
  ],
  highlight1: 'Пожарный-спасатель Владимир Гарич погиб при исполнении служебного долга во время ликвидации пожара на предприятии «Прва искра» в Бариче близ Обреноваца.',
  highlight2: 'Его имя навсегда останется символом мужества, самоотверженности и героизма всех тех, кто рискует собственной жизнью ради спасения других. Вечная ему слава и память!',
}

export default function HerojKojiJeDaoZivotZaDrugePage() {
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
            src="/static/images/vladimir-garic.jpg"
          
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

          <CommentsSection postSlug="heroj-koji-je-dao-zivot-za-druge" />
        </motion.div>
      </article>
    </main>
  )
}
