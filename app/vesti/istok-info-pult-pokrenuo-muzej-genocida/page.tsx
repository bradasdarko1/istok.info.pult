'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import ShareButtons from '@/components/ShareButtons'
import CommentsSection from '@/components/CommentsSection'

const linkPattern = /(https:\/\/genocidmuzej\.com\/|genocidmuzej\.com@gmail\.com|genocidmuzej\.com)/g

function renderLinks(text: string) {
  return text.split(linkPattern).map((part, index) => {
    if (part === 'genocidmuzej.com@gmail.com') {
      return (
        <a key={index} href={`mailto:${part}`} className="underline underline-offset-4 normal-case">
          {part}
        </a>
      )
    }

    if (part === 'genocidmuzej.com' || part === 'https://genocidmuzej.com/') {
      return (
        <a key={index} href="https://genocidmuzej.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 normal-case">
          {part}
        </a>
      )
    }

    return part
  })
}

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
    .split(linkPattern)
    .map((part, index) =>
      index % 2 === 1 ? part : part.split('').map((char) => singleMap[char] ?? char).join('')
    )
    .join('')
}


const srLatin = {
  category: 'Vesti',
  title: 'DA ISTINA NE BUDE ZABORAVLJENA – ISTOK INFO PULT POKRENUO DIGITALNI MUZEJ GENOCIDA',
  date: 'Objavljeno: 01. novembar 2026.',
  lead: 'Istorija nije samo ono što je zapisano u knjigama. Ona živi u porodičnim albumima, starim fotografijama, sačuvanim dokumentima, pismima i svedočenjima koja se prenose sa generacije na generaciju. Naša je dužnost da ih sačuvamo.',
  paragraphs: [
    'Tim Istok Info Pulta pokrenuo je novi internet sajt Genocid Muzej (genocidmuzej.com), posvećen očuvanju istorijske istine, kulture sećanja i dokumentovanju genocida nad srpskim narodom počinjenog na teritoriji Nezavisne Države Hrvatske (NDH) tokom Drugog svetskog rata.',
    'Ovaj projekat nastao je iz potrebe da se istorijske činjenice, arhivska građa, fotografije, dokumenti i svedočenja sačuvaju od zaborava i učine dostupnim javnosti, kako u Srbiji i regionu, tako i širom sveta.',
    'Naš cilj je da izgradimo digitalno mesto pamćenja koje će predstavljati trajni izvor istorijskih podataka i svedočanstava, ali i mesto na kojem će buduće generacije moći da uče o sudbini nevinih žrtava.',
    'Iza svake fotografije nalazi se ljudska sudbina. Iza svakog dokumenta krije se deo istorije. Iza svakog imena nalazi se život koji ne sme biti zaboravljen.',
    'POZIV JAVNOSTI – POSTANITE DEO OČUVANJA ISTORIJSKE ISTINE',
    'Pozivamo sve građane, potomke žrtava, istoričare, istraživače, ustanove i pojedince koji u svom posedu imaju istorijske fotografije, dokumente, pisma, porodične zapise, svedočenja ili drugu relevantnu arhivsku građu da nam se jave i doprinesu izgradnji ovog digitalnog muzeja.',
    'Možda se upravo u vašem porodičnom albumu, staroj kutiji sa dokumentima ili sačuvanom pismu nalazi deo istorije koji još nije poznat široj javnosti.',
    'Materijal, uz podatke o njegovom poreklu, ukoliko su poznati, možete poslati na adresu:',
    'genocidmuzej.com@gmail.com',
    'Svaki doprinos je dragocen, a svaki dostavljeni materijal može pomoći u očuvanju istorijske istine za buduće generacije.',
    'Pozivamo vas da posetite novi sajt, podelite ga sa prijateljima i porodicom i pomognete nam da ova inicijativa dopre do što većeg broja ljudi.',
    'Posetite sajt: https://genocidmuzej.com/',
    'Ne činimo ovo samo zbog prošlosti, već i zbog budućnosti. Zbog onih koji više ne mogu da govore i onih koji tek dolaze, a koji imaju pravo da znaju.',
    'Bio je genocid. Istina mora biti sačuvana. Žrtve ne smeju biti zaboravljene.',
    'Tim Istok Info Pulta'
  ],
  
  highlight1: 'Istok Info Pult pokrenuo je digitalni Muzej genocida, posvećen očuvanju istorijske istine, dokumentovanju stradanja srpskog naroda u NDH i čuvanju sećanja na nevine žrtve za buduće generacije.',
  highlight2: 'Možda se upravo u vašem porodičnom albumu nalazi deo istorije koji ne sme biti izgubljen. Pozivamo sve građane da fotografije, dokumente i svedočenja dostave na adresu genocidmuzej.com@gmail.com i tako doprinesu očuvanju istorijskog pamćenja.',
}

const ruText = {
  category: 'Новости',
  title: 'ЧТОБЫ ПРАВДА НЕ БЫЛА ЗАБЫТА — ISTOK INFO PULT ЗАПУСТИЛ ЦИФРОВОЙ МУЗЕЙ ГЕНОЦИДА',
  date: 'Опубликовано: 1 ноября 2026 г.',
  lead: 'История — это не только то, что записано в книгах. Она живёт в семейных альбомах, старых фотографиях, сохранившихся документах, письмах и свидетельствах, которые передаются из поколения в поколение. Наш долг — сохранить их.',
  paragraphs: [
    'Команда Istok Info Pult запустила новый интернет-сайт «Музей геноцида» (genocidmuzej.com), посвящённый сохранению исторической правды, культуры памяти и документированию геноцида сербского народа, совершённого на территории Независимого государства Хорватия (НГХ) во время Второй мировой войны.',
    'Этот проект был создан с целью сохранить от забвения исторические факты, архивные материалы, фотографии, документы и свидетельства, сделав их доступными общественности не только в Сербии и регионе, но и во всём мире.',
    'Наша цель — создать цифровое пространство исторической памяти, которое станет постоянным источником исторических сведений и свидетельств, а также местом, где будущие поколения смогут узнать о судьбах невинных жертв.',
    'За каждой фотографией стоит человеческая судьба. За каждым документом — часть истории. За каждым именем — жизнь, которая не должна быть забыта.',
    'ОБРАЩЕНИЕ К ОБЩЕСТВЕННОСТИ — СТАНЬТЕ ЧАСТЬЮ СОХРАНЕНИЯ ИСТОРИЧЕСКОЙ ПРАВДЫ',
    'Мы призываем всех граждан, потомков жертв, историков, исследователей, учреждения и частных лиц, располагающих историческими фотографиями, документами, письмами, семейными архивами, свидетельствами или другими значимыми архивными материалами, связаться с нами и внести свой вклад в создание цифрового музея.',
    'Возможно, именно в вашем семейном альбоме, старой коробке с документами или сохранившемся письме находится часть истории, которая до сих пор неизвестна широкой общественности.',
    'Материалы, по возможности с указанием сведений об их происхождении, можно направить на электронную почту:',
    'genocidmuzej.com@gmail.com',
    'Каждый вклад бесценен, а каждый предоставленный материал может помочь сохранить историческую правду для будущих поколений.',
    'Приглашаем вас посетить новый сайт, поделиться им с друзьями и близкими и помочь нам рассказать об этой инициативе как можно большему числу людей.',
    'Посетите сайт: https://genocidmuzej.com/',
    'Мы делаем это не только ради прошлого, но и ради будущего. Ради тех, кто больше не может говорить, и тех, кому ещё предстоит прийти в этот мир и кто имеет право знать правду.',
    'Геноцид был. Правда должна быть сохранена. Жертвы не должны быть забыты.',
    'Команда Istok Info Pult'

  ],
  
  highlight1: 'Istok Info Pult запустил цифровой Музей геноцида, посвящённый сохранению исторической правды, документированию трагедии сербского народа в Независимом государстве Хорватия и сохранению памяти о невинных жертвах для будущих поколений.',
  highlight2: 'Возможно, именно в вашем семейном альбоме хранится часть истории, которая не должна быть утрачена. Мы призываем всех граждан направлять фотографии, документы и свидетельства на адрес genocidmuzej.com@gmail.com и внести свой вклад в сохранение исторической памяти.',
}

export default function IstokInfoPultPokrenuoMuzejGenocidaPage() {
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
            src="/static/images/istok-info-pult-muzej-genocida.jpg"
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
              <p key={index}>{renderLinks(paragraph)}</p>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-6 text-center">
            <p className="text-xl font-extrabold tracking-wide text-white uppercase md:text-2xl">
              {content.highlight1}
            </p>

            <div className="mx-auto my-4 h-px w-24 bg-yellow-400/40" />

            <p className="text-lg font-bold tracking-wide text-yellow-300 uppercase md:text-xl">
              {renderLinks(content.highlight2)}
            </p>
          </div>

          <CommentsSection postSlug="istok-info-pult-pokrenuo-muzej-genocida" />
        </motion.div>
      </article>
    </main>
  )
}