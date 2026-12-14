'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import ShareButtons from '@/components/ShareButtons'
import CommentsSection from '@/components/CommentsSection'

// ==========================================
// PRETVARANJE LATINICE U ĆIRILICU
// ==========================================
function latinToCyrillic(text: string): string {
  const multiMap: Record<string, string> = {
    Dž: 'Џ', DŽ: 'Џ', dž: 'џ',
    Lj: 'Љ', LJ: 'Љ', lj: 'љ',
    Nj: 'Њ', NJ: 'Њ', nj: 'њ',
  }

  let result = text
  Object.entries(multiMap).forEach(([latin, cyr]) => {
    result = result.split(latin).join(cyr)
  })

  const singleMap: Record<string, string> = {
    A: 'А', B: 'Б', C: 'Ц', Č: 'Ч', Ć: 'Ћ', D: 'Д', Đ: 'Ђ',
    E: 'Е', F: 'Ф', G: 'Г', H: 'Х', I: 'И', J: 'Ј',
    K: 'К', L: 'Л', M: 'М', N: 'Н', O: 'О', P: 'П',
    R: 'Р', S: 'С', Š: 'Ш', T: 'Т', U: 'У', V: 'В',
    Z: 'З', Ž: 'Ж', a: 'а', b: 'б', c: 'ц', č: 'ч',
    ć: 'ћ', d: 'д', đ: 'ђ', e: 'е', f: 'ф', g: 'г',
    h: 'х', i: 'и', j: 'ј', k: 'к', l: 'л', m: 'м',
    n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', š: 'ш',
    t: 'т', u: 'у', v: 'в', z: 'з', ž: 'ж',
  }

  return result.split('').map((char) => singleMap[char] ?? char).join('')
}

// ==========================================
// SRPSKI — LATINICA
// ==========================================
const srLatin = {
  category: 'Duhovni razgovori',
  title: 'DUHOVNI RAZGOVOR SA OCEM SIMEONOM RUKUMIJSKIM: SVE O KRSNOJ SLAVI I PRIPREMI',
  date: 'Objavljeno: 11. decembar 2026.',
  lead: 'U novom duhovnom razgovoru na kanalu Istok Info Pult, otac Simeon Rukumijski govori o krsnoj slavi (krsnom imenu) – njenom nastanku, dubokom duhovnom značenju i pravilnom obeležavanju u pravoslavnom domu.',
  paragraphs: [
    'Saznajte kako je krsna slava nastala u vreme krštavanja naših predaka i zašto se kaže da je slava „imendan plemena” koji su Srbi sačuvali i u najtežim istorijskim vremenima.',
    'Otac Simeon detaljno objašnjava sve što je potrebno za pripremu krsne slave: uređenje prostora, slavsku ikonu, kandilo, sveću od čistog pčelinjeg voska, osvećenje slavske vodice, mešenje i ukrašavanje slavskog kolača, pripremu žita (panaije) i vina, kao i razliku između posne i mrsne slave, posebno u periodu Božićnog posta.',
    'Poseban akcenat stavljen je na duhovnu pripremu za krsnu slavu koja traje cele godine – čitanje kanona i akatista ili molitvu na brojanicu pred ikonom svetitelja, ali i na ulogu domaćina koji dvori slavu, čuva red, mir i dostojanstvo za slavskom trpezom. U razgovoru je predstavljena i „Slavarica”, odnosno narodni običaj lomljenja slavskog kolača i dizanja slave bez sveštenika u zavejanim i udaljenim krajevima, uz priču o veri srpskog domaćina koji je slavio Svetog arhangela Mihaila.',
  ],
  highlight1: 'KRSNA SLAVA – NASTANAK, DUHOVNI SMISAO I PRAVILNO OBELEŽAVANJE U PRAVOSLAVNOM DOMU.',
  highlight2: 'SLAVSKI KOLAČ, ŽITO, SVEĆA, MOLITVA I DUHOVNA PRIPREMA TOKOM CELE GODINE.',
  videoTitle: 'Pogledajte novi duhovni razgovor sa ocem Simeonom Rukumijskim',
  videoDescription: 'Otac Simeon Rukumijski — Sve o krsnoj slavi i pripremi',
  watchVideo: 'Pogledaj na YouTube-u',
  seriesHeading: 'O serijalu „Duhovni razgovori”',
  seriesDescription: 'Serijal Istok Info Pulta donosi razgovore sa sveštenim i monaškim licima o pravoslavnoj veri, duhovnom životu i pitanjima koja se tiču svakog čoveka.',
}

// ==========================================
// RUSKI JEZIK
// ==========================================
const ruText = {
  category: 'Духовные беседы',
  title: 'ДУХОВНАЯ БЕСЕДА С ОТЦОМ СИМЕОНОМ РУКУМИЙСКИМ: ВСЁ О КРЕСТНОЙ СЛАВЕ И ПОДГОТОВКЕ К НЕЙ',
  date: 'Опубликовано: 11 декабря 2026 г.',
  lead: 'В новой духовной беседе на канале «Исток Инфо Пулт» отец Симеон Рукумийский рассказывает о крестной славе (крестном имени) — её происхождении, глубоком духовном значении и правильном праздновании в православном доме.',
  paragraphs: [
    'Вы узнаете, как возникла крестная слава во времена крещения наших предков и почему её называют «именинами рода» — традицией, которую сербы сохранили даже в самые тяжёлые исторические времена.',
    'Отец Симеон подробно объясняет всё, что необходимо для подготовки к крестной славе: убранство дома, икону святого покровителя семьи, лампаду, свечу из чистого пчелиного воска, освящение воды, замешивание теста и украшение славского калача, приготовление колива (панаии) и вина, а также разницу между постной и скоромной славой, особенно в период Рождественского поста.',
    'Особое внимание уделяется духовной подготовке к крестной славе, которая продолжается в течение всего года: чтению канонов и акафистов или молитве по чёткам перед иконой святого, а также роли хозяина дома, который с благоговением служит во время праздника, поддерживая порядок, мир и достоинство за праздничной трапезой. В беседе представлена и «Славарица» — народный обычай преломления славского калача и совершения обряда славы без священника в занесённых снегом и отдалённых местностях. Также звучит рассказ о вере сербского хозяина дома, который праздновал славу в честь святого Архангела Михаила.',
  ],
  highlight1: 'КРЕСТНАЯ СЛАВА — ПРОИСХОЖДЕНИЕ, ДУХОВНЫЙ СМЫСЛ И ПРАВИЛЬНОЕ ПРАЗДНОВАНИЕ В ПРАВОСЛАВНОМ ДОМЕ.',
  highlight2: 'СЛАВСКИЙ КАЛАЧ, КОЛИВО, СВЕЧА, МОЛИТВА И ДУХОВНАЯ ПОДГОТОВКА В ТЕЧЕНИЕ ВСЕГО ГОДА.',
  videoTitle: 'Смотрите новую духовную беседу с отцом Симеоном Рукумийским',
  videoDescription: 'Отец Симеон Рукумийский — Всё о крестной славе и подготовке к ней',
  watchVideo: 'Смотреть на YouTube',
  seriesHeading: 'О цикле «Духовные беседы»',
  seriesDescription: 'Цикл проекта «Исток Инфо Пулт» посвящён беседам со священнослужителями и монашествующими о православной вере, духовной жизни и вопросах, волнующих каждого человека.',
}

// ==========================================
// YOUTUBE I FOTOGRAFIJA
// ==========================================
const YOUTUBE_VIDEO_ID = 'BSCaUmDRL88'
const YOUTUBE_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`
const IMAGE_URL = '/static/images/krsna-slava.jpg'
const POST_SLUG = 'duhovni-razgovor-sa-ocem-simeonom-krsna-slava'

export default function DuhovniRazgovorSaOcemSimeonomKrsnaSlavaPage() {
  const { language, script } = useLanguage()

  const content = language === 'ru'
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
          videoTitle: latinToCyrillic(srLatin.videoTitle),
          videoDescription: latinToCyrillic(srLatin.videoDescription),
          watchVideo: latinToCyrillic(srLatin.watchVideo),
          seriesHeading: latinToCyrillic(srLatin.seriesHeading),
          seriesDescription: latinToCyrillic(srLatin.seriesDescription),
        }
      : srLatin

  return (
    <main className="min-h-screen bg-black px-4 py-8 text-white sm:px-6 md:px-8 md:py-12">
      <article className="mx-auto max-w-4xl">
        {/* NASLOV VESTI */}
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
            text={language === 'ru'
              ? 'Читайте эту публикацию на сайте Исток Инфо Пулт'
              : script === 'cyr'
                ? 'Погледај ову вест на сајту Исток Инфо Пулт'
                : 'Pogledaj ovu vest na sajtu Istok Info Pult'}
          />
        </motion.div>

        {/* GLAVNA FOTOGRAFIJA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/10"
        >
          <img
            src={IMAGE_URL}
            alt={language === 'ru'
              ? 'Отец Симеон Рукумийский — Всё о крестной славе и подготовке к ней'
              : script === 'cyr'
                ? 'Отац Симеон Рукумијски — Све о крсној слави и припреми'
                : 'Otac Simeon Rukumijski — Sve o krsnoj slavi i pripremi'}
            className="h-auto w-full object-cover"
            loading="eager"
          />
        </motion.div>

        {/* SADRŽAJ VESTI */}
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

          {/* YOUTUBE VIDEO */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="mt-12"
            aria-label={content.videoTitle}
          >
            <div className="mb-7 text-center">
              <div className="mx-auto mb-5 h-1 w-16 rounded-full bg-yellow-400" />
              <h2 className="text-2xl leading-tight font-extrabold text-white md:text-3xl">
                {content.videoTitle}
              </h2>
              <p className="mt-3 text-base text-gray-400 md:text-lg">
                {content.videoDescription}
              </p>
            </div>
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
            <div className="mt-7 flex justify-center">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-yellow-400 px-7 py-3.5 text-base font-extrabold text-black shadow-[0_0_20px_rgba(250,204,21,0.15)] transition-all duration-300 hover:scale-105 hover:bg-yellow-300 hover:shadow-[0_0_30px_rgba(250,204,21,0.3)]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="transition-transform duration-300 group-hover:scale-110">
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span>{content.watchVideo}</span>
              </a>
            </div>
          </motion.section>

          {/* ISTAKNUTI DEO VESTI */}
          <div className="mt-12 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-6 text-center">
            <p className="text-xl font-extrabold tracking-wide text-white uppercase md:text-2xl">
              {content.highlight1}
            </p>
            <div className="mx-auto my-4 h-px w-24 bg-yellow-400/40" />
            <p className="text-lg font-bold tracking-wide text-yellow-300 uppercase md:text-xl">
              {content.highlight2}
            </p>
          </div>

          {/* O SERIJALU */}
          <section className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="mb-3 text-xl font-bold text-white md:text-2xl">
              {content.seriesHeading}
            </h2>
            <p className="text-base leading-8 text-gray-300 md:text-lg">
              {content.seriesDescription}
            </p>
          </section>

          {/* KOMENTARI */}
          <CommentsSection postSlug={POST_SLUG} />
        </motion.div>
      </article>
    </main>
  )
}
