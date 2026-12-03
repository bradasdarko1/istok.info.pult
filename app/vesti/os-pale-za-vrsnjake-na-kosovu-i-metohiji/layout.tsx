
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'os-pale-za-vrsnjake-na-kosovu-i-metohiji'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = `/static/images/${SLUG}.jpg`
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const SOURCE_URL = 'https://www.rtrs.tv/vijesti/vijest.php?id=669909'
const IMAGE_ALT = 'Učenici Osnovne škole Pale u humanitarnoj akciji za vršnjake na Kosovu i Metohiji'

// ARTICLE SEO
const article = {
  slug: SLUG,
  title: 'Đaci sa Pala za vršnjake na Kosovu i Metohiji: prikupljeno oko 11.500 maraka | Istok Info Pult',
  description: 'Oko 950 učenika Osnovne škole „Pale“ i njihovi nastavnici prikupili su oko 11.500 konvertibilnih maraka za srpsku decu na Kosovu i Metohiji u humanitarnoj akciji „Obradujmo vršnjake na Kosovu i Metohiji“.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-03',
  modifiedAt: '2026-12-03',
  author: 'Istok Info Pult',
}

const keywords = [
  // Srpska latinica
  'Đaci sa Pala za vršnjake na Kosovu i Metohiji',
  'Djaci sa Pala za vrsnjake na Kosovu i Metohiji',
  'Osnovna škola Pale',
  'Osnovna skola Pale',
  'OŠ Pale',
  'Pale',
  'Republika Srpska',
  'Kosovo i Metohija',
  'Kosovo i Metohija deca',
  'srpska deca na Kosovu i Metohiji',
  'Obradujmo vršnjake na Kosovu i Metohiji',
  'humanitarna akcija',
  'humanitarna pomoć',
  '11.500 maraka',
  '11500 KM',
  '950 učenika',
  '70 škola Republike Srpske',
  'Odbor za pomoć Kosovu i Metohiji',
  'Milorad Arlov',
  'Aleksandar Rajić',
  'Humano srce Srpske',
  'Podrži me – 9. januar',
  'Dom srpske omladine',
  'Kosovsko Pomoravlje',
  'pomoć srpskoj deci',
  'solidarnost',
  'humanost',
  'dečji paketići',
  'RTRS',
  'Srna',
  'Istok Info Ponos',

  // Srpska ćirilica
  'Ђаци са Пала за вршњаке на Косову и Метохији',
  'Основна школа Пале',
  'ОШ Пале',
  'Пале',
  'Република Српска',
  'Косово и Метохија',
  'српска деца на Косову и Метохији',
  'Обрадујмо вршњаке на Косову и Метохији',
  'хуманитарна акција',
  'хуманитарна помоћ',
  '11.500 марака',
  '950 ученика',
  '70 школа Републике Српске',
  'Одбор за помоћ Косову и Метохији',
  'Милорад Арлов',
  'Александар Рајић',
  'Хумано срце Српске',
  'Подржи ме – 9. јануар',
  'Дом српске омладине',
  'Косовско Поморавље',
  'помоћ српској деци',
  'солидарност',
  'хуманост',
  'дечји пакетићи',
  'РТРС',
  'Срна',
  'Исток Инфо Понос',

  // Ruski jezik
  'Школьники из Пале помогают сверстникам в Косово и Метохии',
  'Школа Пале',
  'Республика Сербская',
  'Косово и Метохия',
  'сербские дети в Косово и Метохии',
  'Порадуем сверстников в Косово и Метохии',
  'благотворительная акция',
  'гуманитарная помощь',
  '11 500 конвертируемых марок',
  '950 школьников',
  '70 школ Республики Сербской',
  'Комитет по оказанию помощи Косово и Метохии',
  'Милорад Арлов',
  'Александр Раич',
  'Гуманное сердце Республики Сербской',
  'Поддержи меня — 9 января',
  'Дом сербской молодёжи',
  'Косовское Поморавье',
  'помощь сербским детям',
  'солидарность',
  'благотворительность',
  'подарки детям',

  // Engleski jezik
  'Pale elementary school',
  'Pale school humanitarian donation',
  'Republika Srpska',
  'Kosovo and Metohija',
  'Serbian children in Kosovo and Metohija',
  'humanitarian aid',
  'school charity campaign',
  '11500 convertible marks donation',
  'Milorad Arlov',
  'Aleksandar Rajic',
  'Committee for Assistance to Kosovo and Metohija',
  'charity for Serbian children',
  'student solidarity',

  // Brend
  'Istok Info Pult',
  'Исток Инфо Пулт',
  'istokinfopult.rs',
]

// METADATA
const seo = createArticleSeo(article)

export const metadata: Metadata = {
  ...seo.metadata,
  keywords,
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
        alt: IMAGE_ALT,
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

// ARTICLE JSON-LD
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  '@id': `${ARTICLE_URL}#article`,

  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': ARTICLE_URL,
  },

  headline:
    'ĐACI SA PALA ZA VRŠNJAKE NA KOSOVU I METOHIJI: PRIKUPLJENO OKO 11.500 MARAKA',

  alternativeHeadline:
    'Učenici Osnovne škole Pale prikupili najveću pojedinačnu školsku donaciju u dosadašnjem toku humanitarne akcije',

  description: article.description,

  image: [
    {
      '@type': 'ImageObject',
      url: IMAGE_URL,
      width: 1600,
      height: 900,
      caption: IMAGE_ALT,
    },
  ],

  datePublished: article.publishedAt,
  dateModified: article.modifiedAt,

  author: {
    '@type': 'Organization',
    name: 'Istok Info Pult',
    url: SITE_URL,
  },

  editor: {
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
  genre: 'Društvo i humanitarne akcije',
  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Thing',
      name: 'Obradujmo vršnjake na Kosovu i Metohiji',
      alternateName: [
        'Обрадујмо вршњаке на Косову и Метохији',
        'Порадуем сверстников в Косово и Метохии',
      ],
    },
    {
      '@type': 'Place',
      name: 'Kosovo i Metohija',
      alternateName: [
        'Косово и Метохија',
        'Косово и Метохия',
        'Kosovo and Metohija',
      ],
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Republika Srpska',
      alternateName: [
        'Република Српска',
        'Республика Сербская',
      ],
    },
    {
      '@type': 'City',
      name: 'Pale',
      alternateName: ['Пале'],
    },
    {
      '@type': 'School',
      name: 'Osnovna škola Pale',
      alternateName: [
        'Основна школа Пале',
        'Основная школа Пале',
        'Pale Elementary School',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Humanitarna pomoć srpskoj deci',
      alternateName: [
        'Хуманитарна помоћ српској деци',
        'Гуманитарная помощь сербским детям',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Solidarnost i humanost',
      alternateName: [
        'Солидарност и хуманост',
        'Солидарность и гуманность',
      ],
    },
  ],

  mentions: [
    {
      '@type': 'Person',
      name: 'Milorad Arlov',
      alternateName: [
        'Милорад Арлов',
      ],
      jobTitle: 'Predsednik Odbora za pomoć Kosovu i Metohiji',
    },
    {
      '@type': 'Person',
      name: 'Aleksandar Rajić',
      alternateName: [
        'Александар Рајић',
        'Александр Раич',
      ],
      jobTitle: 'Direktor Osnovne škole Pale',
    },
    {
      '@type': 'Organization',
      name: 'Odbor za pomoć Kosovu i Metohiji',
      alternateName: [
        'Одбор за помоћ Косову и Метохији',
        'Комитет по оказанию помощи Косово и Метохии',
      ],
    },
    {
      '@type': 'Organization',
      name: 'Dnevni centar Podrži me – 9. januar',
      alternateName: [
        'Дневни центар Подржи ме – 9. јануар',
        'Дневной центр Поддержи меня — 9 января',
      ],
    },
    {
      '@type': 'Book',
      name: 'Humano srce Srpske',
      alternateName: [
        'Хумано срце Српске',
        'Гуманное сердце Республики Сербской',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Dom srpske omladine u Kosovskom Pomoravlju',
      alternateName: [
        'Дом српске омладине у Косовском Поморављу',
        'Дом сербской молодёжи в Косовском Поморавье',
      ],
    },
    {
      '@type': 'Organization',
      name: 'Radio-televizija Republike Srpske',
      alternateName: [
        'RTRS',
        'РТРС',
        'Радио-телевизија Републике Српске',
      ],
      url: 'https://www.rtrs.tv',
    },
    {
      '@type': 'Organization',
      name: 'Novinska agencija Republike Srpske – Srna',
      alternateName: [
        'Srna',
        'Срна',
      ],
      url: 'https://www.srna.rs',
    },
  ],

  citation: [
    {
      '@type': 'NewsArticle',
      url: SOURCE_URL,
      publisher: {
        '@type': 'Organization',
        name: 'Radio-televizija Republike Srpske',
        url: 'https://www.rtrs.tv',
      },
    },
  ],

  keywords,
  url: ARTICLE_URL,
}

// LAYOUT
export default function Layout({ children }: { children: ReactNode }) {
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
