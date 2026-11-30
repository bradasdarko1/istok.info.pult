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
  title: 'PATRIJARH PORFIRIJE ADMINISTRATOR EPARHIJE BAČKE — U NOVOM SADU SVAKODNEVNE LITURGIJE ZA MITROPOLITA IRINEJA',
  date: 'Objavljeno: 30. novembar 2026.',
  imageAlt:
    'AI ilustracija: unutrašnjost pravoslavnog sabornog hrama sa upaljenim svećama tokom jutarnje Liturgije',
  lead: 'Posle upokojenja arhiepiskopa novosadskog i mitropolita bačkog Irineja, Eparhijom bačkom kao administrator upravlja patrijarh srpski Porfirije. Tako ga navodi i saopštenje Eparhije bačke od 29. novembra.',
  paragraphs: [
    'Kako je objavljeno na zvaničnom sajtu Eparhije bačke, sa blagoslovom Njegove Svetosti Patrijarha srpskog Porfirija, administratora Eparhije bačke, u Sabornom hramu Svetog velikomučenika Georgija u Novom Sadu svakodnevno će se služiti sveta Liturgija, sve do četrdesetodnevnog pomena mitropolitu Irineju.',
    'Radnim danima Liturgija se služi u nastavku jutarnjeg bogosluženja, koje počinje u 7.30 časova, a nedeljom i praznikom u 9 časova. Eparhija poziva verni narod da molitveno učestvuje u bogosluženjima i da se moli za upokojenje duše mitropolita Irineja.',
    'Da je patrijarh Porfirije imenovan za administratora Eparhije bačke, Kurir je objavio još 25. novembra. Taj list nezvanično navodi da će dužnost obavljati do izbora novog eparhijskog arhijereja, što bi, prema istim navodima, najranije moglo da bude na majskom zasedanju Svetog arhijerejskog sabora. Zvanično saopštenje Svetog arhijerejskog sinoda o imenovanju do objavljivanja ovog teksta nije bilo dostupno.',
    'Prema pisanju Kurira, patrijarh je istog dana, kao administrator Eparhije bačke, služio pomen mitropolitu Irineju u Sabornom hramu u Novom Sadu.',
    'Mitropolit bački Irinej upokojio se 24. novembra 2026. godine, a sahranjen je 27. novembra u kripti Sabornog hrama u Novom Sadu. Patrijarh Porfirije je 1999. godine izabran za episkopa jegarskog, vikara Eparhije bačke.',
  ],

  highlight1: 'Sa blagoslovom patrijarha Porfirija, administratora Eparhije bačke, u Sabornom hramu u Novom Sadu svakodnevno se služi Liturgija do četrdesetodnevnog pomena mitropolitu Irineju.',
  highlight2: 'Prema nezvaničnim navodima, novi episkop bački mogao bi biti izabran najranije na majskom zasedanju Svetog arhijerejskog sabora.',
}

const imageAltCyr =
  'AI илустрација: унутрашњост православног саборног храма са упаљеним свећама током јутарње Литургије'

const ruText = {
  category: 'Новости',
  title: 'ПАТРИАРХ ПОРФИРИЙ — АДМИНИСТРАТОР БАЧСКОЙ ЕПАРХИИ: В НОВИ-САДЕ ЕЖЕДНЕВНО СЛУЖАТ ЛИТУРГИЮ ПО МИТРОПОЛИТУ ИРИНЕЮ',
  date: 'Опубликовано: 30 ноября 2026 г.',
  imageAlt:
    'ИИ-иллюстрация: интерьер православного кафедрального собора с зажжёнными свечами во время утренней литургии',
  lead: 'После кончины архиепископа Нови-Садского и митрополита Бачского Иринея Бачской епархией в качестве администратора управляет Патриарх Сербский Порфирий. Так он назван и в сообщении Бачской епархии от 29 ноября.',
  paragraphs: [
    'Как сообщается на официальном сайте Бачской епархии, по благословению Его Святейшества Патриарха Сербского Порфирия, администратора Бачской епархии, в кафедральном соборе святого великомученика Георгия в Нови-Саде будет ежедневно совершаться Божественная литургия — вплоть до сорокового дня по кончине митрополита Иринея.',
    'В будние дни литургия совершается после утреннего богослужения, которое начинается в 7:30, а в воскресные и праздничные дни — в 9 часов. Епархия призывает верующих принять молитвенное участие в богослужениях и молиться об упокоении души митрополита Иринея.',
    'О том, что Патриарх Порфирий назначен администратором Бачской епархии, газета «Курир» сообщила ещё 25 ноября. По неофициальным данным издания, он будет исполнять эти обязанности до избрания нового епархиального архиерея, что, по тем же данным, может произойти не раньше майской сессии Священного Архиерейского Собора. Официальное сообщение Священного Архиерейского Синода о назначении на момент публикации этого материала было недоступно.',
    'Как пишет «Курир», в тот же день Патриарх в качестве администратора Бачской епархии совершил панихиду по митрополиту Иринею в кафедральном соборе Нови-Сада.',
    'Митрополит Бачский Ириней скончался 24 ноября 2026 года и был погребён 27 ноября в крипте кафедрального собора в Нови-Саде. Патриарх Порфирий в 1999 году был избран епископом Егарским, викарием Бачской епархии.',
  ],

  highlight1: 'По благословению Патриарха Порфирия, администратора Бачской епархии, в кафедральном соборе Нови-Сада ежедневно совершается литургия до сорокового дня по кончине митрополита Иринея.',
  highlight2: 'По неофициальным данным, новый епископ Бачский может быть избран не раньше майской сессии Священного Архиерейского Собора.',
}

export default function PatrijarhPorfirijeAdministratorEparhijeBackePage() {
  const { language, script } = useLanguage()

  const content =
    language === 'ru'
      ? ruText
      : script === 'cyr'
        ? {
            category: latinToCyrillic(srLatin.category),
            title: latinToCyrillic(srLatin.title),
            date: latinToCyrillic(srLatin.date),
            imageAlt: imageAltCyr,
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
            src="/static/images/patrijarh-porfirije-administrator-eparhije-backe.jpg"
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

          <CommentsSection postSlug="patrijarh-porfirije-administrator-eparhije-backe" />
        </motion.div>
      </article>
    </main>
  )
}