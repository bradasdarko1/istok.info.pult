import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'

const SLUG = 'patrijarh-porfirije-administrator-eparhije-backe'

const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`

const IMAGE_PATH = '/static/images/patrijarh-porfirije-administrator-eparhije-backe.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const IMAGE_ALT =
  'AI ilustracija: unutrašnjost pravoslavnog sabornog hrama sa upaljenim svećama tokom jutarnje Liturgije'


// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,

  title:
    'Patrijarh Porfirije administrator Eparhije bačke: liturgije u Novom Sadu | Istok Info Pult',

  description:
    'Sa blagoslovom patrijarha Porfirija, administratora Eparhije bačke, u Sabornom hramu u Novom Sadu svakodnevno se služi Liturgija do 40-dnevnog pomena mitropolitu Irineju.',

  image: IMAGE_PATH,

  publishedAt: '2026-11-30',

  modifiedAt: '2026-11-30',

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
    'Patrijarh Porfirije',
    'Administrator Eparhije bačke',
    'Eparhija bačka',
    'Mitropolit Irinej',
    'Mitropolit bački Irinej',
    'Četrdesetodnevni pomen',
    'Saborni hram Svetog Georgija',
    'Novi Sad',
    'Srpska pravoslavna crkva',
    'Istok Info Pult',

    // Srpska ćirilica
    'Патријарх Порфирије',
    'Администратор Епархије бачке',
    'Епархија бачка',
    'Митрополит Иринеј',
    'Митрополит бачки Иринеј',
    'Четрдесетодневни помен',
    'Саборни храм Светог Георгија',
    'Нови Сад',
    'Српска православна црква',
    'Исток Инфо Пулт',

    // Ruski jezik
    'Патриарх Порфирий',
    'Администратор Бачской епархии',
    'Бачская епархия',
    'Митрополит Ириней',
    'Митрополит Бачский Ириней',
    'Сороковой день',
    'Нови-Сад',
    'Сербская православная церковь',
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
    'PATRIJARH PORFIRIJE ADMINISTRATOR EPARHIJE BAČKE — U NOVOM SADU SVAKODNEVNE LITURGIJE ZA MITROPOLITA IRINEJA',

  alternativeHeadline:
    'Patrijarh srpski Porfirije kao administrator Eparhije bačke posle upokojenja mitropolita Irineja',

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

  datePublished: '2026-11-30',

  dateModified: '2026-11-30',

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

  isAccessibleForFree: true,


  // =====================================
  // GLAVNE TEME ČLANKA
  // =====================================

  about: [
    {
      '@type': 'Person',

      name: 'Patrijarh Porfirije',

      alternateName: [
        'Патријарх Порфирије',
        'Патриарх Сербский Порфирий',
      ],

      jobTitle: 'Patrijarh srpski',
    },

    {
      '@type': 'Person',

      name: 'Irinej Bulović',

      alternateName: [
        'Mitropolit bački Irinej',
        'Arhiepiskop novosadski i mitropolit bački Irinej',
        'Иринеј Буловић',
        'Митрополит бачки Иринеј',
        'Митрополит Бачский Ириней',
      ],

      deathDate: '2026-11-24',

      jobTitle:
        'Arhiepiskop novosadski i mitropolit bački',
    },

    {
      '@type': 'Organization',

      name: 'Eparhija bačka',

      alternateName: [
        'Епархија бачка',
        'Бачская епархия',
      ],

      parentOrganization: {
        '@type': 'Organization',
        name: 'Srpska pravoslavna crkva',
      },
    },

    {
      '@type': 'Church',

      name: 'Saborni hram Svetog velikomučenika Georgija',

      alternateName: [
        'Саборни храм Светог великомученика Георгија',
        'Кафедральный собор святого великомученика Георгия',
      ],

      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Novi Sad',
        addressCountry: 'RS',
      },
    },
  ],


  // =====================================
  // STRUCTURED DATA KEYWORDS
  // =====================================

  keywords: [
    'Patrijarh Porfirije',
    'Administrator Eparhije bačke',
    'Mitropolit bački Irinej',
    'Eparhija bačka',
    'Novi Sad',
    'Администратор Епархије бачке',
    'Администратор Бачской епархии',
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
