import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'da-li-monstruoznost-ima-granicu'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/da-li-monstruoznost-ima-granicu.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const HEADLINE =
  'Da li monstruoznost ima granicu!?'

const IMAGE_ALT =
  'Naslovna fotografija uz autorski tekst o evropskoj politici i odnosima sa Rusijom'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: `${HEADLINE} | Istok Info Pult`,
  description:
    'Autorski komentar Milana Petrovića povodom navodnog, nezavisno nepotvrđenog stenograma razgovora o ratu u Ukrajini, odnosima Evrope i Rusije i riziku od daljeg sukoba.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-21',
  modifiedAt: '2026-12-21',
  author: 'Milan Petrović',
}

const seo = createArticleSeo(article)

const keywords = [
  // Srpski – latinica
  'Da li monstruoznost ima granicu',
  'Milan Petrović',
  'Milan Petrovic',
  'Stenogram razdora',
  'Navodni stenogram evropskih lidera',
  'Emanuel Makron',
  'Endi Bernem',
  'Evropa i Rusija',
  'Rat u Ukrajini',
  'Rat do 2029. godine',
  'Mirovni pregovori',
  'Evropska unija',
  'NATO',
  'Kalinjingrad',
  'Krim',
  'Pravoslavlje',
  'Geopolitika',
  'Međunarodni odnosi',
  'Autorski komentar',
  '21. decembar 2026',

  // Srpski – ćirilica
  'Да ли монструозност има границу',
  'Милан Петровић',
  'Стенограм раздора',
  'Наводни стенограм европских лидера',
  'Емануел Макрон',
  'Енди Бернем',
  'Европа и Русија',
  'Рат у Украјини',
  'Рат до 2029. године',
  'Мировни преговори',
  'Европска унија',
  'НАТО',
  'Калињинград',
  'Крим',
  'Православље',
  'Геополитика',
  'Међународни односи',
  'Ауторски коментар',
  '21. децембар 2026',

  // Ruski
  'Есть ли предел чудовищной жестокости',
  'Милан Петрович',
  'Стенограмма раздора',
  'Предполагаемая стенограмма разговора европейских лидеров',
  'Эммануэль Макрон',
  'Энди Бернэм',
  'Европа и Россия',
  'Война на Украине',
  'Война до 2029 года',
  'Мирные переговоры',
  'Европейский союз',
  'НАТО',
  'Калининград',
  'Крым',
  'Православие',
  'Геополитика',
  'Международные отношения',
  'Авторский комментарий',
  '21 декабря 2026 года',

  // Međunarodni pojmovi
  'Milan Petrovic',
  'Unverified transcript',
  'Europe Russia relations',
  'Ukraine war',
  'Emmanuel Macron',
  'Andy Burnham',
  'Kaliningrad',
  'Crimea',
  'European Union',
  'Orthodox Christianity',
  'Geopolitical commentary',
  'December 21 2026',

  // Izdavač
  'Istok Info Pult',
  'Исток Инфо Пулт',
]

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
        alt: IMAGE_ALT,
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: article.title,
    description: article.description,
    images: [{ url: IMAGE_URL, alt: IMAGE_ALT }],
  },
}

// =====================================
// NEWSARTICLE JSON-LD
// =====================================

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  '@id': `${ARTICLE_URL}#article`,

  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': ARTICLE_URL,
  },

  headline: HEADLINE,

  alternativeHeadline:
    'Stenogram razdora: da li je Evropi potreban „veliki rat“ sa Rusijom?',

  description: article.description,

  image: [
    {
      '@type': 'ImageObject',
      url: IMAGE_URL,
      caption: IMAGE_ALT,
    },
  ],

  datePublished: article.publishedAt,
  dateModified: article.modifiedAt,

  author: {
    '@type': 'Person',
    name: 'Milan Petrović',
    alternateName: ['Милан Петровић', 'Милан Петрович', 'Milan Petrovic'],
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

  genre: 'Autorski komentar, geopolitika i međunarodni odnosi',

  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Thing',
      name: 'Navodni, nezavisno nepotvrđeni stenogram razgovora evropskih lidera',
      alternateName: [
        'Наводни стенограм разговора европских лидера',
        'Предполагаемая стенограмма разговора европейских лидеров',
        'Unverified transcript of a purported conversation between European leaders',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Odnosi Evrope i Rusije',
      alternateName: ['Односи Европе и Русије', 'Отношения Европы и России'],
    },
    {
      '@type': 'Thing',
      name: 'Rat u Ukrajini i mirovni pregovori',
      alternateName: ['Рат у Украјини и мировни преговори', 'Война на Украине и мирные переговоры'],
    },
  ],

  mentions: [
    {
      '@type': 'Person',
      name: 'Emanuel Makron',
      alternateName: ['Емануел Макрон', 'Эммануэль Макрон', 'Emmanuel Macron'],
    },
    {
      '@type': 'Person',
      name: 'Endi Bernem',
      alternateName: ['Енди Бернем', 'Энди Бернэм', 'Andy Burnham'],
    },
    {
      '@type': 'Organization',
      name: 'Evropska unija',
      alternateName: ['Европска унија', 'Европейский союз', 'European Union'],
    },
    {
      '@type': 'Organization',
      name: 'NATO',
      alternateName: ['НАТО'],
    },
    {
      '@type': 'Country',
      name: 'Rusija',
      alternateName: ['Русија', 'Россия', 'Russia'],
    },
    {
      '@type': 'Country',
      name: 'Ukrajina',
      alternateName: ['Украјина', 'Украина', 'Ukraine'],
    },
    {
      '@type': 'Place',
      name: 'Kalinjingrad',
      alternateName: ['Калињинград', 'Калининград', 'Kaliningrad'],
    },
    {
      '@type': 'Place',
      name: 'Krim',
      alternateName: ['Крим', 'Крым', 'Crimea'],
    },
    {
      '@type': 'Thing',
      name: 'Pravoslavlje',
      alternateName: ['Православље', 'Православие', 'Orthodox Christianity'],
    },
    {
      '@type': 'Organization',
      name: 'Istok Info Pult',
      url: SITE_URL,
    },
  ],

  keywords,
  url: ARTICLE_URL,
}

// =====================================
// LAYOUT
// =====================================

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
