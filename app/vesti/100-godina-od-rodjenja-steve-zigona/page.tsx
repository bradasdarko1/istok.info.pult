'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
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
  title: 'VEK OD ROĐENJA VELIKANA – U BEOGRADU OBELEŽENO 100 GODINA OD ROĐENJA STEVE ŽIGONA',
  date: 'Objavljeno: 11. decembar 2026.',
  lead: 'U utorak, 8. decembra 2026. godine, u Beogradu je svečano obeležena stogodišnjica rođenja Steve Žigona, jednog od najistaknutijih glumaca, reditelja i mislilaca srpskog i jugoslovenskog kulturnog prostora.',
  paragraphs: [
    'Ekipa Istok Info Pulta imala je posebnu čast i zadovoljstvo da prisustvuje obeležavanju ovog značajnog jubileja, koji je okupio brojne umetnike, predstavnike kulturnog i javnog života, članove porodice Žigon i poštovaoce njegovog neprolaznog umetničkog dela.',
    'Tim povodom, u Muzeju Narodnog pozorišta u Beogradu otvorena je izložba posvećena životu i stvaralaštvu Steve Žigona, čiji su autori Dragan Stevović, Radomir Milić i Ivana Žigon. Izložbu je svečano otvorila princeza Jelisaveta Karađorđević, dok su o značaju Žigonovog stvaralaštva govorili reditelj Lordan Zafranović, istoričar i pisac Vladimir Petrović, kao i glumice Ivana Žigon i Suzana Petričević.',
    'Predstavljena je i monografija „Tako je govorio Žigon“, koju je priredila njegova ćerka Ivana Žigon.',
    'Obeležavanje jubileja nastavljeno je u Jugoslovenskoj kinoteci, gde je otvorena izložba posvećena njegovom filmskom stvaralaštvu. Poseban umetnički doživljaj pružili su video-radovi Ivane Žigon, inspirisani očevim kazivanjem stihova Miloša Crnjanskog i Milana Rakića, uz muzičku pratnju Ekaterine Ivanjenko, prve viole Boljšog teatra.',
    'Stevo Žigon rođen je 8. decembra 1926. godine u Ljubljani. Svoje umetničko obrazovanje sticao je u Ljubljani, Lenjingradu i Beogradu, a tokom višedecenijske karijere ostvario je brojne antologijske pozorišne, filmske i televizijske uloge, ostavljajući neizbrisiv trag i kao pozorišni reditelj.',
    'Posebno mesto u njegovom stvaralaštvu zauzimala je ruska književnost i kultura. Njegove režije u moskovskom Malom teatru i Boljšom dramskom teatru u Lenjingradu predstavljaju značajan doprinos kulturnim vezama srpskog i ruskog naroda.',
    'Posebno priznanje zaslužuje Ivana Žigon, koja svojim predanim radom, umetničkim stvaralaštvom i posvećenošću čuva uspomenu na svog oca, ali i nastavlja da neguje vrednosti kojima je on posvetio svoj život.',
    'Obeležavanje ovog velikog jubileja nije bilo samo prilika za prisećanje na život i delo jednog izuzetnog umetnika, već i podsećanje na značaj kulture, umetnosti, duhovnosti i očuvanja kulturnog nasleđa za buduće generacije.',
    'Istok Info Pult sa velikim poštovanjem čuva uspomenu na Stevu Žigona i izražava zahvalnost svima koji doprinose očuvanju njegovog umetničkog nasleđa.',
    'Ekipa Istok Info Pulta zabeležila je najznačajnije trenutke ove svečanosti, a video-reportaža sa obeležavanja stogodišnjice rođenja Steve Žigona uskoro će biti dostupna na našem zvaničnom YouTube kanalu. Pozivamo vas da nas pratite i zajedno sa nama doživite atmosferu ove nezaboravne večeri, posvećene životu i delu velikana našeg glumišta.'
  ],
  highlight1: 'Ekipa Istok Info Pulta imala je posebnu čast da prisustvuje obeležavanju stogodišnjice rođenja Steve Žigona, velikana srpskog i jugoslovenskog glumišta, čije umetničko delo i danas predstavlja neprocenjivo kulturno nasleđe.',
  highlight2: 'Posebno priznanje pripada Ivani Žigon, koja svojom predanošću i umetničkim stvaralaštvom čuva uspomenu na svog oca, nastavljajući da neguje kulturne i duhovne vrednosti koje povezuju srpski i ruski narod.',
}

const ruText = {
  category: 'Новости',
  title: 'ВЕК СО ДНЯ РОЖДЕНИЯ ВЕЛИКОГО АРТИСТА — В БЕЛГРАДЕ ОТМЕТИЛИ 100-ЛЕТИЕ СТЕВО ЖИГОНА',
  date: 'Опубликовано: 11 декабря 2026 г.',
  lead: 'Во вторник, 8 декабря 2026 года, в Белграде торжественно отметили столетие со дня рождения Стево Жигона — одного из наиболее выдающихся актёров, режиссёров и мыслителей сербского и югославского культурного пространства.',
  paragraphs: [
    'Команда информационного портала «Исток Инфо Пульт» имела особую честь и удовольствие присутствовать на торжественных мероприятиях, посвящённых этому знаменательному юбилею, объединившему многочисленных деятелей искусства, представителей культурной и общественной жизни, членов семьи Жигон и почитателей его бессмертного творческого наследия.',
    'По случаю юбилея в Музее Национального театра в Белграде открылась выставка, посвящённая жизни и творчеству Стево Жигона. Её авторами стали Драган Стевович, Радомир Милич и Ивана Жигон. Выставку торжественно открыла принцесса Елизавета Карагеоргиевич, а о значении творческого наследия Жигона рассказали режиссёр Лордан Зафранович, историк и писатель Владимир Петрович, а также актрисы Ивана Жигон и Сузана Петричевич.',
    'В рамках мероприятия была также представлена монография «Так говорил Жигон», подготовленная его дочерью Иваной Жигон.',
    'Празднование юбилея продолжилось в Югославской кинотеке, где состоялось открытие выставки, посвящённой его творчеству в кино. Особое впечатление произвели видеоработы Иваны Жигон, вдохновлённые исполнением её отцом стихотворений Милоша Црнянского и Милана Ракича, в музыкальном сопровождении Екатерины Иваненко, первой альтистки Большого театра.',
    'Стево Жигон родился 8 декабря 1926 года в Любляне. Он получил театральное образование в Любляне, Ленинграде и Белграде. За десятилетия своей творческой деятельности он исполнил множество выдающихся ролей в театре, кино и на телевидении, оставив неизгладимый след и в театральной режиссуре.',
    'Особое место в его творчестве занимали русская литература и культура. Его режиссёрские работы в московском Малом театре и Большом драматическом театре в Ленинграде стали значительным вкладом в развитие культурных связей между сербским и русским народами.',
    'Особого признания заслуживает Ивана Жигон, которая своим самоотверженным трудом, творчеством и преданностью искусству сохраняет память об отце и продолжает воплощать ценности, которым он посвятил свою жизнь.',
    'Празднование этого великого юбилея стало не только поводом вспомнить жизнь и творчество выдающегося артиста, но и напоминанием о значении культуры, искусства, духовности и сохранения культурного наследия для будущих поколений.',
    'Информационный портал «Исток Инфо Пульт» с глубоким уважением чтит память Стево Жигона и выражает благодарность всем, кто способствует сохранению его творческого наследия.',
    'Команда информационного портала «Исток Инфо Пульт» запечатлела наиболее значимые моменты торжественных мероприятий. Видеорепортаж, посвящённый празднованию столетия со дня рождения Стево Жигона, в скором времени будет опубликован на нашем официальном YouTube-канале. Приглашаем вас следить за нашими публикациями и вместе с нами ощутить атмосферу этого незабываемого вечера, посвящённого жизни и творчеству великого артиста.'
  ],
  highlight1: 'Команда информационного портала «Исток Инфо Пульт» имела особую честь присутствовать на праздновании столетия со дня рождения Стево Жигона — выдающегося деятеля сербского и югославского театрального искусства, чьё творчество и сегодня представляет собой бесценное культурное наследие.',
  highlight2: 'Особого признания заслуживает Ивана Жигон, которая своим самоотверженным трудом и творчеством сохраняет память об отце, продолжая беречь культурные и духовные ценности, объединяющие сербский и русский народы.',
}

// Putanje do pet fotografija u folderu public/static/images/stevo-zigon/
const galleryImages = [
  '/static/images/stevo-zigon/1.jpeg',
  '/static/images/stevo-zigon/2.jpeg',
  '/static/images/stevo-zigon/3.jpeg',
  '/static/images/stevo-zigon/4.jpeg',
  '/static/images/stevo-zigon/5.jpeg',
  '/static/images/stevo-zigon/6.jpeg',
  '/static/images/stevo-zigon/7.jpeg'
]

const galleryTranslations = {
  latin: {
    title: 'Foto-galerija',
    hint: 'Kliknite na fotografiju za uvećani prikaz.',
    photo: 'Fotografija',
    previous: 'Prethodna fotografija',
    next: 'Sledeća fotografija',
    close: 'Zatvori galeriju',
    coverAlt: '100 godina od rođenja Steve Žigona',
  },
  cyr: {
    title: 'Фото-галерија',
    hint: 'Кликните на фотографију за увећани приказ.',
    photo: 'Фотографија',
    previous: 'Претходна фотографија',
    next: 'Следећа фотографија',
    close: 'Затвори галерију',
    coverAlt: '100 година од рођења Стеве Жигона',
  },
  ru: {
    title: 'Фотогалерея',
    hint: 'Нажмите на фотографию, чтобы увеличить её.',
    photo: 'Фотография',
    previous: 'Предыдущая фотография',
    next: 'Следующая фотография',
    close: 'Закрыть галерею',
    coverAlt: '100-летие со дня рождения Стево Жигона',
  },
}

type GalleryLabels = (typeof galleryTranslations)['latin']

function PhotoGallery({ labels }: { labels: GalleryLabels }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStart = useRef<number | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  function openGallery(index: number) {
    setActiveIndex(index)
    dialogRef.current?.showModal()
    setIsOpen(true)
  }

  function closeGallery() {
    dialogRef.current?.close()
    setIsOpen(false)
  }

  function previousImage() {
    setActiveIndex((index) => (index - 1 + galleryImages.length) % galleryImages.length)
  }

  function nextImage() {
    setActiveIndex((index) => (index + 1) % galleryImages.length)
  }

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  return (
    <section className="mt-10 border-t border-white/10 pt-8" aria-label={labels.title}>
      <h2 className="mb-2 text-2xl font-extrabold tracking-wide text-yellow-400 uppercase md:text-3xl">
        {labels.title}
      </h2>
      <p className="mb-5 text-sm text-white/60">{labels.hint}</p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {galleryImages.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => openGallery(index)}
            aria-label={`${labels.photo} ${index + 1}`}
            aria-haspopup="dialog"
            className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-black focus-visible:outline-2 focus-visible:outline-yellow-400"
          >
            <img
              src={src}
              alt={`${labels.photo} ${index + 1}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute right-2 bottom-2 rounded-full bg-black/70 p-2 text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={labels.title}
        onClose={() => { setIsOpen(false); touchStart.current = null }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            previousImage()
          } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            nextImage()
          }
        }}
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden border-0 bg-black/95 p-0 text-white backdrop:bg-black/95"
      >
        <div
          className="relative flex h-full w-full items-center justify-center px-12 py-16 sm:px-20"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeGallery()
          }}
        >
          <button
            type="button"
            onClick={closeGallery}
            aria-label={labels.close}
            title={labels.close}
            className="absolute top-4 right-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-3xl hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-yellow-400"
          >
            <span aria-hidden="true">×</span>
          </button>

          <button
            type="button"
            onClick={previousImage}
            aria-label={labels.previous}
            title={labels.previous}
            className="absolute top-1/2 left-1 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-yellow-400 sm:left-5 sm:h-14 sm:w-14"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-7 w-7">
              <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {isOpen && (
            <img
              src={galleryImages[activeIndex]}
              alt={`${labels.photo} ${activeIndex + 1}`}
              draggable={false}
              onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null }}
              onTouchCancel={() => { touchStart.current = null }}
              onTouchEnd={(event) => {
                const start = touchStart.current
                touchStart.current = null
                const end = event.changedTouches[0]?.clientX
                if (start === null || end === undefined) return
                const distance = end - start
                if (distance > 50) previousImage()
                if (distance < -50) nextImage()
              }}
              className="block max-h-full max-w-full touch-pan-y select-none object-contain"
            />
          )}

          <button
            type="button"
            onClick={nextImage}
            aria-label={labels.next}
            title={labels.next}
            className="absolute top-1/2 right-1 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-yellow-400 sm:right-5 sm:h-14 sm:w-14"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-7 w-7">
              <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <p aria-live="polite" className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-4 py-2 text-sm font-medium text-white/80">
            {activeIndex + 1} / {galleryImages.length}
          </p>
        </div>
      </dialog>
    </section>
  )
}

export default function StoGodinaOdRodjenjaSteveZigonaPage() {
  const { language, script } = useLanguage()
  const galleryLabels = language === 'ru'
    ? galleryTranslations.ru
    : script === 'cyr'
      ? galleryTranslations.cyr
      : galleryTranslations.latin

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
            src="/static/images/stevo-zigon.jpg"
            alt={galleryLabels.coverAlt}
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

          <PhotoGallery labels={galleryLabels} />

          <CommentsSection postSlug="100-godina-od-rodjenja-steve-zigona" />
        </motion.div>
      </article>
    </main>
  )
}
