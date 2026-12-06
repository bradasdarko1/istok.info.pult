
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'ekskluzivni-intervju-marija-jovovic'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/ekskluzivni-intervju-marija-jovovic.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const YOUTUBE_VIDEO_ID = 'rCVv61qPBdw'
const YOUTUBE_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`
const YOUTUBE_THUMBNAIL = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`
const PUBLISHED_AT = '2026-12-06'

// Proveriti stvarni datum objave videa na YouTube-u.
const VIDEO_UPLOAD_DATE = '2026-12-06'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,

  title:
    'EKSKLUZIVNI intervju sa Marijom Jovović: Povratak srpskog junaka u otadžbinu',

  description:
    'Ekskluzivan intervju sa Marijom Jovović, ćerkom Blagoja Jovovića, povodom povratka njegovih posmrtnih ostataka u Srbiju nakon 27 godina. O dolasku u Beograd, ispunjenju poslednje želje, predstojećoj sahrani i očuvanju sećanja na žrtve NDH.',

  image: IMAGE_PATH,
  publishedAt: PUBLISHED_AT,
  modifiedAt: PUBLISHED_AT,
  author: 'Istok Info Pult',
}

const keywords = [
  'Marija Jovović',
  'Marija Jovovic',
  'Марија Јововић',
  'Мария Йовович',
  'Maria Jovovic',

  'Blagoje Jovović',
  'Blagoje Jovovic',
  'Благоје Јововић',
  'Благое Йовович',
  'Blagoje Jovovich',

  'Marija Jovović intervju',
  'ekskluzivni intervju Marija Jovović',
  'Марија Јововић интервју',
  'ексклузивни интервју Марија Јововић',
  'эксклюзивное интервью Марии Йовович',

  'Marija Jovović Istok Info Pult',
  'Blagoje Jovović Istok Info Pult',

  'Blagoje Jovović povratak u Srbiju',
  'Благоје Јововић повратак у Србију',
  'возвращение Благоя Йововича в Сербию',

  'Blagoje Jovović povratak u otadžbinu',
  'Благоје Јововић повратак у отаџбину',
  'возвращение Благоя Йововича на Родину',

  'povratak posmrtnih ostataka Blagoja Jovovića',
  'повратак посмртних остатака Благоја Јововића',
  'возвращение останков Благоя Йововича',

  'Blagoje Jovović sahrana',
  'sahrana Blagoja Jovovića',
  'сахрана Благоја Јововића',
  'похороны Благоя Йововича',

  'Blagoje Jovović Beograd',
  'Благоје Јововић Београд',
  'Благое Йовович Белград',

  'povratak nakon 27 godina',
  'повратак након 27 година',
  'возвращение спустя 27 лет',

  'poslednja želja Blagoja Jovovića',
  'последња жеља Благоја Јововића',
  'последняя воля Благоя Йововича',

  'srpski junak',
  'српски јунак',
  'сербский герой',

  'povratak srpskog junaka u otadžbinu',
  'повратак српског јунака у отаџбину',
  'возвращение сербского героя на Родину',

  'aerodrom Nikola Tesla',
  'аеродром Никола Тесла',
  'аэропорт Никола Тесла',

  'Beograd',
  'Београд',
  'Белград',
  'Belgrade',

  'Srbija',
  'Србија',
  'Сербия',
  'Serbia',

  'Istok Info Pult',
  'Исток Инфо Пулт',

  'Razgovori u Istoku',
  'Разговори у Истоку',
  'Разговоры в Истоке',

  'genocid nad Srbima u NDH',
  'геноцид над Србима у НДХ',
  'геноцид сербов в НГХ',

  'Nezavisna Država Hrvatska',
  'Независна Држава Хрватска',
  'Независимое государство Хорватия',

  'NDH',
  'НДХ',
  'НГХ',

  'žrtve NDH',
  'жртве НДХ',
  'жертвы НГХ',

  'ustaški zločini',
  'усташки злочини',
  'преступления усташей',

  'Ante Pavelić',
  'Ante Pavelic',
  'Анте Павелић',
  'Анте Павелич',

  'kultura sećanja',
  'култура сећања',
  'культура памяти',

  'istorijska istina',
  'историјска истина',
  'историческая правда',

  'istorijsko pamćenje',
  'историјско памћење',
  'историческая память',

  'srpska istorija',
  'српска историја',
  'сербская история',

  'odavanje počasti Blagoju Jovoviću',
  'одавање почасти Благоју Јововићу',
  'дань памяти Благою Йововичу',

  'Blagoje Jovović 2026',
  'Marija Jovović 2026',
  'Blagoje Jovović decembar 2026',
  'ekskluzivni intervju iz Beograda',
  'povratak Blagoja Jovovića u Srbiju 2026',
]

// =====================================
// METADATA
// =====================================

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
    title: article.title,
    description: article.description,

    images: [
      {
        url: IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Ekskluzivni intervju sa Marijom Jovović — Povratak Blagoja Jovovića u otadžbinu',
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

const newsArticleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  '@id': `${ARTICLE_URL}#article`,

  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': ARTICLE_URL,
  },

  headline: article.title,
  description: article.description,

  image: [IMAGE_URL],

  datePublished: PUBLISHED_AT,
  dateModified: PUBLISHED_AT,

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

  inLanguage: ['sr', 'ru'],

  articleSection: 'Ekskluzivni intervjui',

  about: [
    {
      '@type': 'Person',

      name: 'Marija Jovović',

      alternateName: [
        'Марија Јововић',
        'Мария Йовович',
        'Marija Jovovic',
        'Maria Jovovic',
      ],

      description:
        'Ćerka Blagoja Jovovića i sagovornica Istok Info Pulta povodom povratka njegovih posmrtnih ostataka u Srbiju.',
    },

    {
      '@type': 'Person',

      name: 'Blagoje Jovović',

      alternateName: [
        'Благоје Јововић',
        'Благое Йовович',
        'Blagoje Jovovic',
        'Blagoje Jovovich',
      ],
    },

    {
      '@type': 'Thing',

      name: 'Povratak posmrtnih ostataka Blagoja Jovovića u Srbiju',

      alternateName: [
        'Повратак посмртних остатака Благоја Јововића у Србију',
        'Возвращение останков Благоя Йововича в Сербию',
      ],
    },

    {
      '@type': 'Thing',
      name: 'Predstojeća sahrana Blagoja Jovovića',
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
      '@type': 'City',
      name: 'Beograd',

      alternateName: [
        'Београд',
        'Белград',
        'Belgrade',
      ],
    },

    {
      '@type': 'Airport',
      name: 'Aerodrom Nikola Tesla Beograd',

      alternateName: [
        'Аеродром Никола Тесла Београд',
        'Аэропорт Никола Тесла',
        'Belgrade Nikola Tesla Airport',
      ],
    },

    {
      '@type': 'Place',
      name: 'Nezavisna Država Hrvatska',

      alternateName: [
        'NDH',
        'НДХ',
        'НГХ',
      ],
    },

    {
      '@type': 'Thing',
      name: 'Sećanje na žrtve NDH',
    },

    {
      '@type': 'Thing',
      name: 'Genocid nad Srbima u NDH',
    },

    {
      '@type': 'Thing',
      name: 'Istorijsko pamćenje i kultura sećanja',
    },

    {
      '@type': 'Thing',
      name: 'Ispunjenje poslednje želje Blagoja Jovovića',
    },

    {
      '@type': 'Thing',
      name: 'Odavanje počasti Blagoju Jovoviću',
    },
  ],

  keywords,

  isAccessibleForFree: true,

  url: ARTICLE_URL,

  video: {
    '@id': `${ARTICLE_URL}#video`,
  },
}

// =====================================
// VIDEO OBJECT JSON-LD
// =====================================

const videoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  '@id': `${ARTICLE_URL}#video`,

  name:
    'EKSKLUZIVNI intervju sa Marijom Jovović: Povratak srpskog junaka u otadžbinu',

  description: article.description,

  thumbnailUrl: [
    IMAGE_URL,
    YOUTUBE_THUMBNAIL,
  ],

  uploadDate: VIDEO_UPLOAD_DATE,

  url: YOUTUBE_URL,

  embedUrl: YOUTUBE_EMBED_URL,

  inLanguage: 'sr',

  isAccessibleForFree: true,

  publisher: {
    '@type': 'Organization',
    name: 'Istok Info Pult',
    url: SITE_URL,
  },

  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': ARTICLE_URL,
  },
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
          __html: JSON.stringify(newsArticleJsonLd).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoJsonLd).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

      {children}
    </>
  )
}
