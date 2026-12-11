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
  title: '35 GODINA OD ZLOČINA U PAULIN DVORU – SEĆANJE NA 19 NEVINO STRADALIH CIVILA',
  date: 'Objavljeno: 11. decembar 2026.',
  lead: 'Na današnji dan, 11. decembra 1991. godine, u selu Paulin Dvor kod Osijeka počinjen je ratni zločin nad civilnim stanovništvom. Među 19 žrtava ovog zločina bilo je 18 Srba i jedan Mađar.',
  paragraphs: [
    'Pripadnici 130. brigade Hrvatske vojske ubili su civile koji nisu učestvovali u ratnim dejstvima. Među žrtvama su bili pretežno stariji ljudi, žene i bračni parovi, koji su ostali u svojim domovima uprkos ratnim okolnostima.',
    'Posebno tragična bila je sudbina porodice Katić, koja je izgubila pet svojih članova. Istog dana nestala je i bolesna i nepokretna Milka Lapčević, čije je telo pronađeno početkom marta 1992. godine.',
    'Nakon počinjenog zločina usledilo je organizovano prikrivanje njegovih tragova. Posmrtni ostaci žrtava bili su sakriveni na prostoru vojnog skladišta Lug kod Čepina, a 1997. godine premešteni su na područje Rizvanuše kod Gospića.',
    'Tek u maju 2002. godine istražioci Haškog tribunala pronašli su i ekshumirali posmrtne ostatke žrtava. Godinu dana kasnije porodice su identifikovale svoje najmilije, a većina stradalih sahranjena je u zajedničkoj spomen-grobnici u Paulin Dvoru.',
    'Za ovaj ratni zločin pravosnažno su osuđena dvojica pripadnika Hrvatske vojske – Nikola Ivanković na 15 i Enes Viteškić na 11 godina zatvora. Međutim, prema navodima Dokumentaciono-informacionog centra „Veritas“, ni nakon 35 godina niko nije odgovarao po osnovu komandne odgovornosti, kao ni za organizovano prikrivanje zločina i premeštanje posmrtnih ostataka žrtava.',
    'Tri i po decenije kasnije, Paulin Dvor ostaje bolno svedočanstvo o stradanju srpskog civilnog stanovništva tokom rata u Hrvatskoj, ali i opomena o značaju očuvanja istorijskog pamćenja, utvrđivanja pune istine i odgovornosti svih počinilaca ratnih zločina.',
    'Negovanje kulture sećanja na nevino stradale predstavlja moralnu obavezu prema žrtvama, njihovim porodicama i budućim generacijama.',
    'Da se ne zaboravi i nikada ne ponovi.'
  ],
  highlight1: 'Na današnji dan pre 35 godina u Paulin Dvoru kod Osijeka počinjen je ratni zločin u kojem je stradalo 19 nedužnih civila – 18 Srba i jedan Mađar.',
  highlight2: 'Iako su dvojica neposrednih izvršilaca pravosnažno osuđena, ni nakon 35 godina niko nije odgovarao po osnovu komandne odgovornosti, niti za organizovano prikrivanje zločina.',
}

const ruText = {
  category: 'Новости',
  title: '35 ЛЕТ СО ДНЯ ПРЕСТУПЛЕНИЯ В ПАУЛИН-ДВОРЕ — ПАМЯТЬ О 19 НЕВИННО ПОГИБШИХ МИРНЫХ ЖИТЕЛЯХ',
  date: 'Опубликовано: 11 декабря 2026 г.',
  lead: 'В этот день, 11 декабря 1991 года, в селе Паулин-Двор близ Осиека было совершено военное преступление против мирного населения. Среди 19 жертв этого преступления были 18 сербов и один венгр.',
  paragraphs: [
    'Военнослужащие 130-й бригады хорватской армии убили мирных жителей, не принимавших участия в боевых действиях. Среди жертв были преимущественно пожилые люди, женщины и супружеские пары, которые, несмотря на военные обстоятельства, остались в своих домах.',
    'Особенно трагичной оказалась судьба семьи Катич, потерявшей пятерых своих членов. В тот же день пропала больная и прикованная к постели Милка Лапчевич, тело которой было обнаружено в начале марта 1992 года.',
    'После совершения преступления последовало организованное сокрытие его следов. Останки погибших были спрятаны на территории военного склада Луг близ Чепина, а в 1997 году перевезены в район Ризвануши близ Госпича.',
    'Лишь в мае 2002 года следователи Гаагского трибунала обнаружили и эксгумировали останки жертв. Год спустя родственники опознали своих близких, а большинство погибших были похоронены в общей мемориальной могиле в Паулин-Дворе.',
    'За это военное преступление были осуждены двое военнослужащих хорватской армии — Никола Иванкович, приговорённый к 15 годам лишения свободы, и Энес Витешкич, приговорённый к 11 годам лишения свободы. Однако, по данным Документационно-информационного центра «Веритас», даже спустя 35 лет никто не был привлечён к ответственности в рамках принципа командной ответственности, равно как и за организованное сокрытие преступления и перемещение останков погибших.',
    'Спустя три с половиной десятилетия Паулин-Двор остаётся трагическим свидетельством страданий сербского мирного населения во время войны в Хорватии, а также напоминанием о важности сохранения исторической памяти, установления всей правды и привлечения к ответственности всех виновных в совершении военных преступлений.',
    'Сохранение памяти о невинно погибших является нашим нравственным долгом перед жертвами, их семьями и будущими поколениями.',
    'Чтобы не забыть и никогда не допустить повторения подобного.'
  ],
  highlight1: 'В этот день 35 лет назад в Паулин-Дворе близ Осиека было совершено военное преступление, жертвами которого стали 19 невинных мирных жителей — 18 сербов и один венгр.',
  highlight2: 'Несмотря на то что двое непосредственных исполнителей преступления были осуждены, даже спустя 35 лет никто не был привлечён к ответственности в рамках принципа командной ответственности, равно как и за организованное сокрытие преступления.',
}

export default function tridesetpetGodinaOdZlocinaUPaulinDvoruPage() {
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
            src="/static/images/paulin-dvor.jpg"
          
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

          <CommentsSection postSlug="35-godina-od-zlocina-u-paulin-dvoru" />
        </motion.div>
      </article>
    </main>
  )
}
