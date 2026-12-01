import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'

const SLUG = 'istok-info-pult-pokrenuo-muzej-genocida'

const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`

const IMAGE_PATH = '/static/images/istok-info-pult-muzej-genocida.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,

  title:
    'Da istina ne bude zaboravljena – Istok Info Pult pokrenuo digitalni Muzej genocida | Istok Info Pult',

  description:
    'Istok Info Pult pokrenuo je genocidmuzej.com, digitalni muzej posvećen stradanju srpskog naroda u NDH, očuvanju istorijskog pamćenja i prikupljanju fotografija, dokumenata i svedočenja.',

  image: IMAGE_PATH,

  publishedAt: '2026-12-01',

  modifiedAt: '2026-12-01',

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
    "Genocid Muzej",
    "Muzej genocida",
    "genocidmuzej.com",
    "digitalni muzej genocida",
    "digitalni muzej istorijskog pamćenja",
    "genocid nad Srbima",
    "genocid nad srpskim narodom u NDH",
    "stradanje srpskog naroda",
    "ustaški zločini",
    "Nezavisna Država Hrvatska",
    "NDH",
    "Jasenovac",
    "Drugi svetski rat",
    "istorijska istina",
    "kultura sećanja",
    "istorijsko pamćenje",
    "arhivske fotografije",
    "istorijski dokumenti",
    "porodični arhivi",
    "svedočenja žrtava",
    "prikupljanje arhivske građe",
    "Bio je genocid",

    // Srpska ćirilica
    "Геноцид музеј",
    "Музеј геноцида",
    "дигитални музеј геноцида",
    "дигитални музеј историјског памћења",
    "геноцид над Србима",
    "геноцид над српским народом у НДХ",
    "страдање српског народа",
    "усташки злочини",
    "Независна Држава Хрватска",
    "НДХ",
    "Јасеновац",
    "Други светски рат",
    "историјска истина",
    "култура сећања",
    "историјско памћење",
    "архивске фотографије",
    "историјски документи",
    "породични архиви",
    "сведочења жртава",
    "прикупљање архивске грађе",
    "Био је геноцид",

    // Ruski jezik
    "Музей геноцида",
    "цифровой музей геноцида",
    "цифровой музей исторической памяти",
    "геноцид сербского народа",
    "геноцид сербов в НГХ",
    "преступления усташей",
    "Независимое государство Хорватия",
    "НГХ",
    "Ясеновац",
    "Вторая мировая война",
    "историческая правда",
    "историческая память",
    "культура памяти",
    "архивные фотографии",
    "исторические документы",
    "семейные архивы",
    "свидетельства жертв",
    "сбор архивных материалов",

    // Engleski jezik
    "Genocid Muzej",
    "digital genocide museum",
    "genocide of Serbs in the Independent State of Croatia",
    "Ustasha crimes",
    "Jasenovac",
    "World War II",
    "historical memory",
    "archival photographs",
    "historical documents",
    "family archives",
    "historical testimonies",

    // Brend
    "Istok Info Pult",
    "Исток Инфо Пулт",
    "istokinfopult.rs",
    "genocidmuzej.com",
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
          'Genocid Muzej – digitalni muzej istorijskog pamćenja. Ilustracija: AI',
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
    'DA ISTINA NE BUDE ZABORAVLJENA – ISTOK INFO PULT POKRENUO DIGITALNI MUZEJ GENOCIDA',

  alternativeHeadline:
    'Pokrenut genocidmuzej.com – poziv javnosti na prikupljanje istorijskih fotografija, dokumenata i svedočenja',

  description: article.description,

  image: [
    {
      '@type': 'ImageObject',
      url: IMAGE_URL,
      width: 1600,
      height: 900,
    },
  ],

  datePublished: '2026-12-01',

  dateModified: '2026-12-01',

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
      "@type": "WebSite",
      "name": "Genocid Muzej",
      "url": "https://genocidmuzej.com/",
      "alternateName": [
        "Музеј геноцида",
        "Музей геноцида",
        "Genocide Museum"
      ],
      "description": "Digitalni projekat posvećen očuvanju istorijskog pamćenja i prikupljanju arhivske građe."
    },
    {
      "@type": "Thing",
      "name": "Genocid nad srpskim narodom u NDH",
      "alternateName": [
        "Геноцид над српским народом у НДХ",
        "Геноцид сербского народа в НГХ",
        "Genocide of Serbs in the Independent State of Croatia"
      ]
    },
    {
      "@type": "Thing",
      "name": "Nezavisna Država Hrvatska",
      "alternateName": [
        "NDH",
        "Независна Држава Хрватска",
        "Независимое государство Хорватия",
        "Independent State of Croatia"
      ]
    },
    {
      "@type": "Event",
      "name": "Drugi svetski rat",
      "alternateName": [
        "Други светски рат",
        "Вторая мировая война",
        "World War II"
      ]
    },
    {
      "@type": "Thing",
      "name": "Kultura sećanja",
      "alternateName": [
        "Култура сећања",
        "Культура памяти",
        "Historical remembrance"
      ]
    },
    {
      "@type": "Thing",
      "name": "Istorijska arhivska građa",
      "alternateName": [
        "Историјска архивска грађа",
        "Исторические архивные материалы",
        "Historical archival materials"
      ]
    }
  ],

  mentions: [
    {
      '@type': 'WebSite',
      name: 'Genocid Muzej',
      url: 'https://genocidmuzej.com/',
    },
  ],

  // =====================================
  // JSON-LD KEYWORDS
  // =====================================

  keywords: [
    "Genocid Muzej",
    "Muzej genocida",
    "genocidmuzej.com",
    "digitalni muzej genocida",
    "digitalni muzej istorijskog pamćenja",
    "genocid nad Srbima",
    "genocid nad srpskim narodom u NDH",
    "stradanje srpskog naroda",
    "ustaški zločini",
    "Nezavisna Država Hrvatska",
    "NDH",
    "Jasenovac",
    "Drugi svetski rat",
    "istorijska istina",
    "kultura sećanja",
    "istorijsko pamćenje",
    "arhivske fotografije",
    "istorijski dokumenti",
    "porodični arhivi",
    "svedočenja žrtava",
    "prikupljanje arhivske građe",
    "Bio je genocid",
    "Геноцид музеј",
    "Музей геноцида",
    "Историческая память",
    "Istok Info Pult",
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