import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'

const SLUG = 'rusi-zrtve-ustaskih-zlocina'

const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`

const IMAGE_PATH = '/static/images/rusi-zrtve-ustaskih-zlocina.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,

  title:
    'Rusi – žrtve ustaških zločina | Istok Info Pult',

  description:
    'Istorijska svedočenja o stradanju Rusa pod ustaškim režimom NDH, u logorima Jasenovac i Stara Gradiška, na Istočnom frontu i u manastirima Fruške gore.',

  image: IMAGE_PATH,

  publishedAt: '2026-11-28',

  modifiedAt: '2026-11-28',

  author: 'Istok Info Pult',
}

// =====================================
// METADATA
// =====================================

const seo = createArticleSeo(article)

export const metadata: Metadata = {
  ...seo.metadata,

  keywords: [
    // Srpska latinica
    'Rusi žrtve ustaških zločina',
    'Rusi zrtve ustaskih zlocina',
    'stradanje Rusa',
    'stradanje Rusa u NDH',
    'Rusi u Jasenovcu',
    'ruske žrtve Jasenovca',
    'ustaški zločini',
    'ustaški režim',
    'ustaški logori',
    'zločini NDH',
    'Nezavisna Država Hrvatska',
    'NDH',
    'Jasenovac',
    'logor Jasenovac',
    'koncentracioni logor Jasenovac',
    'Stara Gradiška',
    'logor Stara Gradiška',
    'Istočni front',
    'ustaško-domobranska legija',
    'ustaško-domobranska legija pod Staljingradom',
    'hrvatska legija',
    'Staljingrad',
    'Drugi svetski rat',
    'Sovjetski Savez',
    'Rusija',
    'Srbija',
    'srpsko-ruski odnosi',
    'istorija Srbije i Rusije',
    'stradanje Srba i Rusa',
    'stradanje pravoslavnog stanovništva',
    'progon pravoslavnih',
    'pravoslavni manastiri',
    'Fruška gora',
    'manastiri Fruške gore',
    'manastir Kuveždin',
    'ruske monahinje',
    'ruska emigracija',
    'beli Rusi',
    'bela emigracija',
    'Oktobarska revolucija',
    'Đuro Pazdrijan',
    'Đorđe Miliša',
    'Riječi koje nisu zaklane',
    'U mučilištu – paklu Jasenovac',
    'svedočenja logoraša',
    'istorijska svedočenja',
    'istorija Drugog svetskog rata',
    'žrtve fašizma',
    'kultura sećanja',
    'istorijsko pamćenje',
    'Istok Info Pult',

    // Srpska ćirilica
    'Руси жртве усташких злочина',
    'страдање Руса',
    'страдање Руса у НДХ',
    'Руси у Јасеновцу',
    'руске жртве Јасеновца',
    'усташки злочини',
    'усташки режим',
    'усташки логори',
    'злочини НДХ',
    'Независна Држава Хрватска',
    'НДХ',
    'Јасеновац',
    'логор Јасеновац',
    'концентрациони логор Јасеновац',
    'Стара Градишка',
    'логор Стара Градишка',
    'Источни фронт',
    'усташко-домобранска легија',
    'усташко-домобранска легија под Стаљинградом',
    'хрватска легија',
    'Стаљинград',
    'Други светски рат',
    'Совјетски Савез',
    'Русија',
    'Србија',
    'српско-руски односи',
    'историја Србије и Русије',
    'страдање Срба и Руса',
    'страдање православног становништва',
    'прогон православних',
    'православни манастири',
    'Фрушка гора',
    'манастири Фрушке горе',
    'манастир Кувеждин',
    'руске монахиње',
    'руска емиграција',
    'бели Руси',
    'бела емиграција',
    'Октобарска револуција',
    'Ђуро Паздријан',
    'Ђорђе Милиша',
    'Ријечи које нису заклане',
    'У мучилишту – паклу Јасеновац',
    'сведочења логораша',
    'историјска сведочења',
    'историја Другог светског рата',
    'жртве фашизма',
    'култура сећања',
    'историјско памћење',
    'Исток Инфо Пулт',

    // Ruski jezik
    'Русские жертвы преступлений усташей',
    'преступления усташей',
    'режим усташей',
    'русские жертвы Ясеноваца',
    'русские в Ясеноваце',
    'гибель русских в НГХ',
    'преследование русских',
    'Независимое государство Хорватия',
    'НГХ',
    'Ясеновац',
    'концентрационный лагерь Ясеновац',
    'Стара-Градишка',
    'концлагерь Стара-Градишка',
    'Восточный фронт',
    'усташско-домобранский легион',
    'хорватский легион',
    'хорватский легион под Сталинградом',
    'Сталинград',
    'Сталинградская битва',
    'Вторая мировая война',
    'Великая Отечественная война',
    'Советский Союз',
    'СССР',
    'Россия',
    'Сербия',
    'сербско-русские отношения',
    'история Сербии и России',
    'страдания сербов и русских',
    'преследование православных',
    'православное население',
    'православные монастыри',
    'Фрушка-Гора',
    'монастыри Фрушка-Горы',
    'монастырь Кувеждин',
    'русские монахини',
    'русская эмиграция',
    'белая эмиграция',
    'белые эмигранты',
    'Октябрьская революция',
    'Джуро Паздриян',
    'Джордже Милиша',
    'свидетельства узников концлагерей',
    'исторические свидетельства',
    'история Второй мировой войны',
    'жертвы фашизма',
    'историческая память',
    'культура памяти',
    'сохранение исторической памяти',
    'Исток Инфо Пулт',

    // Engleski jezik
    'Ustasha crimes',
    'Russian victims of Ustasha',
    'Jasenovac concentration camp',
    'Stara Gradiska concentration camp',
    'Independent State of Croatia',
    'Croatian Legion Stalingrad',
    'Eastern Front World War II',
    'Russian emigration in Serbia',
    'Russian Orthodox nuns',
    'Kuveždin monastery',
    'Fruska Gora monasteries',
    'World War II historical remembrance',

    // Brend
    'Istok Info Pult',
    'Исток Инфо Пулт',
    'Istok Info Pult Srbija',
    'Istok Info Pult Rusija',
    'istokinfopult.rs',
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  alternates: {
    canonical: ARTICLE_URL,
  },

  openGraph: {
    ...seo.metadata.openGraph,

    url: ARTICLE_URL,

    type: 'article',

    locale: 'sr_RS',

    alternateLocale: ['ru_RU'],

    images: [
      {
        url: IMAGE_URL,
        width: 1600,
        height: 900,
        alt:
          'Istorijska fotografija iz Drugog svetskog rata – Rusi kao žrtve ustaških zločina',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: article.title,
    description: article.description,
    images: [IMAGE_URL],
  },
}

// =====================================
// NEWS ARTICLE JSON-LD
// =====================================

const jsonLd = {
  '@context': 'https://schema.org',

  '@type': 'NewsArticle',

  '@id': `${ARTICLE_URL}#article`,

  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': ARTICLE_URL,
  },

  headline:
    'RUSI – ŽRTVE USTAŠKIH ZLOČINA',

  alternativeHeadline:
    'Istorijska svedočenja o stradanju Rusa pod ustaškim režimom NDH tokom Drugog svetskog rata',

  description: article.description,

  image: [
    {
      '@type': 'ImageObject',
      url: IMAGE_URL,
      width: 1600,
      height: 900,
    },
  ],

  datePublished: '2026-11-28',

  dateModified: '2026-11-28',

  author: {
    '@type': 'Organization',
    name: 'Istok Info Pult',
    url: SITE_URL,
  },

  publisher: {
    '@type': 'Organization',
    name: 'Istok Info Pult',
    url: SITE_URL,

    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/static/images/logo.jpg`,
    },
  },

  inLanguage: ['sr-Latn', 'sr-Cyrl', 'ru'],

  articleSection: 'Vesti',

  genre: 'Istorija',

  isAccessibleForFree: true,

  // =====================================
  // GLAVNE TEME ČLANKA
  // =====================================

  about: [
    {
      '@type': 'Thing',
      name: 'Stradanje Rusa tokom Drugog svetskog rata',

      alternateName: [
        'Страдање Руса током Другог светског рата',
        'Страдания русских в годы Второй мировой войны',
        'Russian victims of World War II',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Nezavisna Država Hrvatska',

      alternateName: [
        'NDH',
        'Независна Држава Хрватска',
        'НДХ',
        'Независимое государство Хорватия',
        'НГХ',
        'Independent State of Croatia',
      ],

      description:
        'Država uspostavljena 1941. godine pod ustaškim režimom tokom Drugog svetskog rata.',
    },
    {
      '@type': 'Organization',
      name: 'Ustaški pokret',

      alternateName: [
        'Усташки покрет',
        'Усташи',
        'Ustasha',
      ],

      description:
        'Fašistički pokret koji je predvodio režim Nezavisne Države Hrvatske tokom Drugog svetskog rata.',
    },
    {
      '@type': 'Place',
      name: 'Koncentracioni logor Jasenovac',

      alternateName: [
        'Jasenovac',
        'Концентрациони логор Јасеновац',
        'Јасеновац',
        'Концентрационный лагерь Ясеновац',
        'Jasenovac concentration camp',
      ],

      description:
        'Logorski kompleks u kojem su tokom Drugog svetskog rata vršeni progoni i masovna ubistva zatočenika.',
    },
    {
      '@type': 'Place',
      name: 'Logor Stara Gradiška',

      alternateName: [
        'Stara Gradiška',
        'Логор Стара Градишка',
        'Стара Градишка',
        'Концлагерь Стара-Градишка',
        'Stara Gradiska concentration camp',
      ],

      description:
        'Logor u sastavu jasenovačkog logorskog sistema tokom Drugog svetskog rata.',
    },
    {
      '@type': 'Thing',
      name: 'Ustaško-domobranska legija',

      alternateName: [
        'Усташко-домобранска легија',
        'Усташско-домобранский легион',
        'Hrvatska legija',
        'Хорватский легион',
        'Croatian Legion',
      ],

      description:
        'Vojne formacije povezane sa NDH koje su učestvovale u borbama na Istočnom frontu.',
    },
    {
      '@type': 'Thing',
      name: 'Istočni front',

      alternateName: [
        'Источни фронт',
        'Восточный фронт',
        'Eastern Front',
      ],
    },
    {
      '@type': 'Event',
      name: 'Drugi svetski rat',

      alternateName: [
        'Други светски рат',
        'Вторая мировая война',
        'World War II',
      ],

      startDate: '1939-09-01',

      endDate: '1945-09-02',
    },
    {
      '@type': 'Place',
      name: 'Fruška gora',

      alternateName: [
        'Фрушка гора',
        'Фрушка-Гора',
        'Fruska Gora',
      ],

      description:
        'Planina u Vojvodini poznata po istorijskim srpskim pravoslavnim manastirima.',

      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Vojvodina',
        addressCountry: 'RS',
      },
    },
    {
      '@type': 'Place',
      name: 'Manastir Kuveždin',

      alternateName: [
        'Манастир Кувеждин',
        'Монастырь Кувеждин',
        'Kuveždin Monastery',
      ],

      description:
        'Srpski pravoslavni manastir na Fruškoj gori čija istorija obuhvata stradanje tokom Drugog svetskog rata.',

      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Vojvodina',
        addressCountry: 'RS',
      },
    },
    {
      '@type': 'Thing',
      name: 'Ruska emigracija',

      alternateName: [
        'Руска емиграција',
        'Русская эмиграция',
        'Бела емиграција',
        'Белая эмиграция',
        'Russian emigration',
      ],

      description:
        'Ruska emigracija nakon Oktobarske revolucije i istorija ruskih emigranata na prostoru Srbije i Jugoslavije.',
    },
    {
      '@type': 'Thing',
      name: 'Stradanje pravoslavnog stanovništva',

      alternateName: [
        'Страдање православног становништва',
        'Преследование православного населения',
        'Persecution of Orthodox Christians',
      ],
    },
    {
      '@type': 'Person',
      name: 'Đuro Pazdrijan',

      alternateName: [
        'Ђуро Паздријан',
        'Джуро Паздриян',
      ],

      description:
        'Logoraš čije je svedočenje navedeno u članku.',
    },
    {
      '@type': 'Person',
      name: 'Đorđe Miliša',

      alternateName: [
        'Ђорђе Милиша',
        'Джордже Милиша',
      ],

      description:
        'Autor knjige U mučilištu – paklu Jasenovac.',
    },
    {
      '@type': 'Thing',
      name: 'Kultura sećanja',

      alternateName: [
        'Култура сећања',
        'Культура памяти',
        'Historical remembrance',
      ],
    },
    {
      '@type': 'Country',
      name: 'Srbija',

      alternateName: [
        'Србија',
        'Сербия',
        'Serbia',
      ],
    },
    {
      '@type': 'Country',
      name: 'Rusija',

      alternateName: [
        'Русија',
        'Россия',
        'Russia',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Srpsko-ruski istorijski odnosi',

      alternateName: [
        'Српско-руски историјски односи',
        'Сербско-русские исторические отношения',
        'Serbian-Russian historical relations',
      ],
    },
  ],

  // =====================================
  // ISTORIJSKI IZVORI NAVEDENI U ČLANKU
  // =====================================

  citation: [
    {
      '@type': 'Book',

      name: 'Riječi koje nisu zaklane',

      alternateName: [
        'Ријечи које нису заклане',
        'Слова, которые не были убиты',
      ],

      datePublished: '1977',

      volumeNumber: '12',

      inLanguage: 'sh',

      locationCreated: {
        '@type': 'Place',
        name: 'Jasenovac',
      },
    },
    {
      '@type': 'Book',

      name: 'U mučilištu – paklu Jasenovac',

      alternateName: [
        'У мучилишту – паклу Јасеновац',
        'В застенках — аду Ясеноваца',
      ],

      author: {
        '@type': 'Person',
        name: 'Đorđe Miliša',
      },

      datePublished: '1945',

      inLanguage: 'sh',

      locationCreated: {
        '@type': 'Place',
        name: 'Zagreb',
      },
    },
  ],

  // =====================================
  // JSON-LD KEYWORDS
  // =====================================

  keywords: [
    'Rusi žrtve ustaških zločina',
    'Stradanje Rusa',
    'Ustaški zločini',
    'Nezavisna Država Hrvatska',
    'NDH',
    'Jasenovac',
    'Stara Gradiška',
    'Ustaško-domobranska legija',
    'Istočni front',
    'Staljingrad',
    'Drugi svetski rat',
    'Sovjetski Savez',
    'Fruška gora',
    'Manastir Kuveždin',
    'Ruske monahinje',
    'Ruska emigracija',
    'Stradanje pravoslavnog stanovništva',
    'Srpsko-ruski odnosi',
    'Istorijska svedočenja',
    'Kultura sećanja',
    'Руси жртве усташких злочина',
    'Русские жертвы преступлений усташей',
    'Ясеновац',
    'Историческая память',
    'Istok Info Pult',
  ],

  url: ARTICLE_URL,
}

// =====================================
// LAYOUT
// =====================================

export default function Layout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {children}
    </>
  )
}