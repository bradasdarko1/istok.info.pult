import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'razgovori-u-istoku-006-mile-bosnic-treci-deo'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/mile-bosnic-treci-deo.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const YOUTUBE_VIDEO_ID = 'TAhoLKRjWwI'
const YOUTUBE_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`
const YOUTUBE_THUMBNAIL = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`
const PUBLISHED_AT = '2026-11-30'
// Proveriti stvarni datum objave videa na YouTube-u.
const VIDEO_UPLOAD_DATE = '2026-11-30'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: 'Mile Bosnić: Logori, stratišta i genocid nad Srbima u NDH | Razgovori u Istoku 006 – treći deo',
  description: 'U trećem i završnom delu razgovora sa Miletom Bosnićem govorimo o genocidu nad Srbima u NDH, logorima Jadovno i Jasenovac, logorima za decu, nasilnom pokatoličavanju, Rezoluciji o genocidu i izgradnji memorijalnog centra.',
  image: IMAGE_PATH,
  publishedAt: PUBLISHED_AT,
  modifiedAt: PUBLISHED_AT,
  author: 'Istok Info Pult',
}

const keywords = [
  'Mile Bosnić',
  'Mile Bosnic',
  'Миле Боснић',
  'Миле Боснич',

  'Mile Bosnić intervju',
  'Mile Bosnić podkast',
  'Mile Bosnić treći deo',
  'Миле Боснић трећи део',
  'Миле Боснич третья часть',

  'Razgovori u Istoku',
  'Razgovori u Istoku 006',
  'Razgovori u Istoku 006 treći deo',
  'Разговори у Истоку',
  'Разговоры в Истоке',

  'Istok Info Pult',
  'Исток Инфо Пулт',

  'genocid nad Srbima u NDH',
  'геноцид над Србима у НДХ',
  'геноцид сербов в НГХ',

  'Nezavisna Država Hrvatska',
  'Независна Држава Хрватска',
  'Независимое государство Хорватия',

  'NDH',
  'НДХ',
  'НГХ',

  'Jasenovac',
  'Јасеновац',
  'Ясеновац',

  'Jadovno',
  'Јадовно',
  'Ядовно',

  'Sisak',
  'Сисак',

  'Jastrebarsko',
  'Јастребарско',
  'Ястребарско',

  'Gornja Rijeka',
  'Горња Ријека',
  'Горня-Риека',

  'logori u NDH',
  'логори у НДХ',
  'концентрационные лагеря в НГХ',

  'logori za decu',
  'логори за децу',
  'лагеря для детей',

  'stradanje srpske dece',
  'страдање српске деце',
  'гибель сербских детей',

  'nasilno pokatoličavanje',
  'насилно покатоличавање',
  'насильственное обращение в католицизм',

  'solunski dobrovoljci',
  'солунски добровољци',
  'добровольцы Салоникского фронта',

  'Rezolucija o genocidu',
  'Резолуција о геноциду',
  'резолюция о геноциде',

  'memorijalni centar',
  'меморијални центар',
  'мемориальный центр',

  'ustaški zločini',
  'усташки злочини',
  'преступления усташей',

  'srpska stratišta',
  'српска стратишта',
  'места массовых казней сербов',

  'kultura sećanja',
  'култура сећања',
  'культура памяти',

  'istorijska istina',
  'историјска истина',
  'историческая правда',

  'istorijska dokumenta',
  'историјска документа',
  'исторические документы',

  'Drugi svetski rat',
  'Други светски рат',
  'Вторая мировая война',

  'stradanje srpskog naroda',
  'istorijski podkast',
  'istorijska svedočenja',
  'genocid u NDH',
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
        alt: 'Mile Bosnić — Razgovori u Istoku, epizoda 006, treći deo',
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

  articleSection: 'Razgovori u Istoku',

  about: [
    {
      '@type': 'Person',
      name: 'Mile Bosnić',
      alternateName: [
        'Миле Боснић',
        'Миле Боснич',
        'Mile Bosnic',
      ],
      description:
        'Politikolog, predsednik Pokreta Srba Krajišnika i nekadašnji ministar u Vladi Republike Srpske Krajine.',
    },

    {
      '@type': 'Place',
      name: 'Nezavisna Država Hrvatska',
      alternateName: ['NDH', 'НДХ', 'НГХ'],
    },

    {
      '@type': 'Thing',
      name: 'Genocid nad Srbima u NDH',
    },

    {
      '@type': 'Place',
      name: 'Jasenovac',
    },

    {
      '@type': 'Place',
      name: 'Jadovno',
    },

    {
      '@type': 'Place',
      name: 'Sisak',
    },

    {
      '@type': 'Place',
      name: 'Jastrebarsko',
    },

    {
      '@type': 'Place',
      name: 'Gornja Rijeka',
    },

    {
      '@type': 'Thing',
      name: 'Sistem koncentracionih logora u NDH',
    },

    {
      '@type': 'Thing',
      name: 'Logori za decu u NDH',
    },

    {
      '@type': 'Thing',
      name: 'Stradanje srpske dece',
    },

    {
      '@type': 'Thing',
      name: 'Nasilno pokatoličavanje srpskog stanovništva',
    },

    {
      '@type': 'Thing',
      name: 'Proterivanje solunskih dobrovoljaca',
    },

    {
      '@type': 'Thing',
      name: 'Rezolucija o genocidu nad Srbima u NDH',
    },

    {
      '@type': 'Thing',
      name: 'Izgradnja memorijalnog centra',
    },

    {
      '@type': 'Thing',
      name: 'Istorijsko pamćenje i kultura sećanja',
    },

    {
      '@type': 'Event',
      name: 'Drugi svetski rat',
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

  name: 'Mile Bosnić — Logori, stratišta i genocid nad Srbima u NDH | Razgovori u Istoku 006 – treći deo',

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