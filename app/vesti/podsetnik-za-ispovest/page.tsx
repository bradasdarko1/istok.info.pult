
'use client'

import { useState, useRef } from 'react'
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
  title: 'PODSETNIK ZA ISPOVEST – POKAJANJE KAO PUT DUHOVNE OBNOVE',
  date: 'Objavljeno: 11. decembar 2026.',
  lead: 'U danima Božićnog posta, vremenu molitve, uzdržanja, pokajanja i duhovne pripreme za praznik Rođenja Hristovog, posebno je važno da preispitamo svoje misli, reči, dela i odnos prema Bogu i bližnjima.',
  paragraphs: [
    'Sveta tajna ispovesti predstavlja priliku da čovek iskreno sagleda svoje grehe, pokaje se i, uz Božju pomoć, započne duhovnu obnovu. Istinsko pokajanje nije samo priznanje učinjenih grehova, već i iskrena želja da promenimo sebe, oprostimo bližnjima i svoj život uskladimo sa jevanđelskim učenjem.',
    'Post nije samo uzdržavanje od određene hrane, već i borba protiv gordosti, gneva, zavisti, osuđivanja, sebičnosti, zlopamćenja i drugih slabosti koje nas udaljavaju od Boga i naših bližnjih.',
    'Tim povodom, donosimo „Podsetnik za ispovest“, objavljen u duhovnim listićima „Duhovno saće“, kao pomoć vernicima u preispitivanju sopstvene savesti i pripremi za Svetu tajnu ispovesti.',
    'U nastavku se nalazi i molitva svakodnevnog ispovedanja grehova, kao podsetnik na značaj svakodnevnog pokajanja, smirenja i praštanja.',
    'Neka nam dani Božićnog posta budu prilika da očistimo svoje srce, izmirimo se sa bližnjima i u duhovnom miru dočekamo praznik Rođenja Gospoda Isusa Hrista.'
  ],
  highlight1: 'Istinsko pokajanje nije samo priznanje učinjenih grehova, već i iskrena želja čoveka da promeni sebe i svoj život približi Bogu.',
  highlight2: 'Božićni post je vreme duhovnog preispitivanja, molitve, praštanja i pripreme srca za praznik Rođenja Hristovog.',
}

const ruText = {
  category: 'Новости',
  title: 'ПАМЯТКА К ИСПОВЕДИ — ПОКАЯНИЕ КАК ПУТЬ ДУХОВНОГО ОБНОВЛЕНИЯ',
  date: 'Опубликовано: 11 декабря 2026 г.',
  lead: 'В дни Рождественского поста — времени молитвы, воздержания, покаяния и духовной подготовки к празднику Рождества Христова — особенно важно задуматься о своих мыслях, словах, поступках и отношении к Богу и ближним.',
  paragraphs: [
    'Святое Таинство Исповеди даёт человеку возможность искренне осознать свои грехи, раскаяться в них и с Божией помощью начать духовное обновление. Истинное покаяние — это не только признание совершённых грехов, но и искреннее стремление изменить себя, простить ближних и привести свою жизнь в соответствие с евангельским учением.',
    'Пост — это не только воздержание от определённой пищи, но и борьба с гордыней, гневом, завистью, осуждением, эгоизмом, злопамятством и другими слабостями, отдаляющими нас от Бога и ближних.',
    'В связи с этим мы публикуем «Памятку к исповеди» из духовных листков «Духовные соты» («Духовно саће»), призванную помочь верующим в испытании собственной совести и подготовке к Святому Таинству Исповеди.',
    'Также приводим молитву ежедневного исповедания грехов, напоминающую о значении ежедневного покаяния, смирения и прощения.',
    'Пусть дни Рождественского поста станут для нас возможностью очистить своё сердце, примириться с ближними и в душевном мире встретить праздник Рождества Господа нашего Иисуса Христа.'
  ],
  highlight1: 'Истинное покаяние — это не только признание совершённых грехов, но и искреннее стремление человека изменить себя и приблизить свою жизнь к Богу.',
  highlight2: 'Рождественский пост — время духовного самоиспытания, молитвы, прощения и подготовки сердца к празднику Рождества Христова.',
}

// SLIKE ZA GALERIJU

const galleryImages = [
  '/static/images/podsetnik.jpg',
  '/static/images/podsetnik-za-ispovest-1.jpeg',
  '/static/images/podsetnik-za-ispovest-2.jpeg',
  '/static/images/podsetnik-za-ispovest-3.jpeg',
  '/static/images/podsetnik-za-ispovest-4.jpeg',
]

// KOMPONENTA GALERIJE

function ImageGallery() {
  const { language, script } = useLanguage()

  const [activeIndex, setActiveIndex] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const labels =
    language === 'ru'
      ? {
          gallery: 'Галерея',
          image: 'Страница',
          close: 'Закрыть',
          previous: 'Предыдущая страница',
          next: 'Следующая страница',
          enlarge: 'Нажмите, чтобы увеличить',
        }
      : script === 'cyr'
        ? {
            gallery: 'Галерија',
            image: 'Страница',
            close: 'Затвори',
            previous: 'Претходна страница',
            next: 'Следећа страница',
            enlarge: 'Кликните за увећање',
          }
        : {
            gallery: 'Galerija',
            image: 'Stranica',
            close: 'Zatvori',
            previous: 'Prethodna stranica',
            next: 'Sledeća stranica',
            enlarge: 'Kliknite za uvećanje',
          }

  const openGallery = (index: number) => {
    setActiveIndex(index)

    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal()
    }
  }

  const closeGallery = () => {
    dialogRef.current?.close()
  }

  const nextImage = () => {
    setActiveIndex(
      (prev) => (prev + 1) % galleryImages.length
    )
  }

  const previousImage = () => {
    setActiveIndex(
      (prev) =>
        (prev - 1 + galleryImages.length) %
        galleryImages.length
    )
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12 }}
        className="mb-8"
      >
        {/* NASLOVNA SLIKA */}

        <button
          type="button"
          onClick={() => openGallery(0)}
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-3xl border border-white/10 bg-black"
        >
          <img
            src={galleryImages[0]}
            alt={`${labels.image} 1`}
            className="h-auto w-full object-cover transition duration-300 group-hover:opacity-90"
          />

          <span className="absolute right-4 bottom-4 rounded-xl border border-white/20 bg-black/80 px-4 py-2 text-sm text-white backdrop-blur-md">
            ⛶ {labels.enlarge}
          </span>
        </button>

        {/* GALERIJA ISPOD NASLOVNE SLIKE */}

        <div className="mt-6 mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-[0.2em] text-yellow-400 uppercase">
            {labels.gallery}
          </h2>

          <span className="text-sm text-white/50">
            {galleryImages.length}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {galleryImages.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => openGallery(index)}
              className="group relative cursor-zoom-in overflow-hidden rounded-xl border border-white/15 bg-white/5 transition duration-300 hover:border-yellow-400"
            >
              <img
                src={image}
                alt={`${labels.image} ${index + 1}`}
                loading="lazy"
                className="aspect-[4/5] w-full object-contain transition duration-300 group-hover:scale-105"
              />

              <span className="absolute right-2 bottom-2 rounded-md bg-black/80 px-2 py-1 text-xs font-bold text-white">
                {index + 1}
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* OTVARANJE GALERIJE PREKO CELOG EKRANA */}

      <dialog
        ref={dialogRef}
        aria-label={labels.gallery}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeGallery()
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            nextImage()
          }

          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            previousImage()
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-black/95 p-0 text-white backdrop:bg-black/90"
      >
        <div
          className="relative flex h-full w-full flex-col items-center justify-center px-12 pt-16 pb-28 sm:px-20"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeGallery()
            }
          }}
        >
          {/* BROJAČ SLIKA */}

          <div className="absolute top-5 left-5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold">
            {activeIndex + 1} / {galleryImages.length}
          </div>

          {/* DUGME ZA ZATVARANJE */}

          <button
            type="button"
            onClick={closeGallery}
            aria-label={labels.close}
            title={labels.close}
            className="absolute top-4 right-4 z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-3xl transition hover:bg-red-600"
          >
            ×
          </button>

          {/* PRETHODNA SLIKA */}

          <button
            type="button"
            onClick={previousImage}
            aria-label={labels.previous}
            title={labels.previous}
            className="absolute top-1/2 left-1 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-4xl transition hover:bg-yellow-400 hover:text-black sm:left-5 sm:h-14 sm:w-14"
          >
            ‹
          </button>

          {/* TRENUTNO OTVORENA SLIKA */}

          <motion.img
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            src={galleryImages[activeIndex]}
            alt={`${labels.image} ${activeIndex + 1}`}
            className="min-h-0 max-h-full max-w-full select-none object-contain"
            draggable={false}
          />

          {/* SLEDEĆA SLIKA */}

          <button
            type="button"
            onClick={nextImage}
            aria-label={labels.next}
            title={labels.next}
            className="absolute top-1/2 right-1 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-4xl transition hover:bg-yellow-400 hover:text-black sm:right-5 sm:h-14 sm:w-14"
          >
            ›
          </button>

          {/* DONJA NAVIGACIJA */}

          <div className="absolute right-0 bottom-4 left-0 flex justify-center gap-3 px-4">
            {galleryImages.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${labels.image} ${index + 1}`}
                aria-current={activeIndex === index}
                className={`cursor-pointer overflow-hidden rounded-lg border-2 transition ${
                  activeIndex === index
                    ? 'border-yellow-400 opacity-100'
                    : 'border-white/20 opacity-50 hover:opacity-100'
                }`}
              >
                <img
                  src={image}
                  alt={`${labels.image} ${index + 1}`}
                  className="h-16 w-12 object-contain sm:h-20 sm:w-16"
                />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}

export default function PodsetnikZaIspovestPage() {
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

          <p className="text-sm text-white/60 md:text-base">
            {content.date}
          </p>

          <ShareButtons
            title={content.title}
            text="Pogledaj ovu vest na sajtu Istok Info Pult"
          />
        </motion.div>

        <ImageGallery />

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

          <CommentsSection postSlug="podsetnik-za-ispovest" />
        </motion.div>
      </article>
    </main>
  )
}
