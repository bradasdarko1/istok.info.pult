import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'razgovori-u-istoku-007-nenad-lalatovic'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/nenad-lalatovic.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const YOUTUBE_VIDEO_ID = 'EalhJBm45a0'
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
  title: 'Razgovori u Istoku sa Nenadom Lalatovićem - epizoda 007: Bez dlake na jeziku',
  description: 'Ekskluzivni intervju sa Nenadom Lalatovićem o srpskom i regionalnom fudbalu, igračkoj i trenerskoj karijeri, radu u domaćim i stranim klubovima, porodici i životnim vrednostima.',
  image: IMAGE_PATH,
  publishedAt: PUBLISHED_AT,
  modifiedAt: PUBLISHED_AT,
  author: 'Istok Info Pult',
}

const keywords = [
  'Nenad Lalatović',
  'Nenad Lalatovic',
  'Ненад Лалатовић',
  'Ненад Лалатович',
  'Nenad Lalatović intervju',
  'Nenad Lalatović podkast',
  'Ненад Лалатовић интервју',
  'Ненад Лалатович интервью',
  'Razgovori u Istoku',
  'Razgovori u Istoku 007',
  'Разговори у Истоку',
  'Разговоры в Истоке',
  'Istok Info Pult',
  'Исток Инфо Пулт',
  'Bez dlake na jeziku',
  'Без длаке на језику',
  'Без обиняков',
  'srpski fudbal',
  'српски фудбал',
  'сербский футбол',
  'regionalni fudbal',
  'регионални фудбал',
  'региональный футбол',
  'fudbalski trener',
  'фудбалски тренер',
  'футбольный тренер',
  'trenerska karijera',
  'тренерска каријера',
  'тренерская карьера',
  'igračka karijera',
  'играчка каријера',
  'игровая карьера',
  'fudbalski klubovi',
  'фудбалски клубови',
  'футбольные клубы',
  'rad sa igračima',
  'рад са играчима',
  'работа с игроками',
  'pritisak u sportu',
  'притисак у спорту',
  'давление в спорте',
  'porodica i životne vrednosti',
  'породица и животне вредности',
  'семья и жизненные ценности',
  'ekskluzivni intervju',
  'ексклузивни интервју',
  'эксклюзивное интервью',
  'fudbalski podkast',
  'фудбалски подкаст',
  'футбольный подкаст',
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
        width: 1280,
        height: 720,
        alt: 'Nenad Lalatović — Razgovori u Istoku, epizoda 007',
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
      name: 'Nenad Lalatović',
      alternateName: ['Ненад Лалатовић', 'Ненад Лалатович', 'Nenad Lalatovic'],
      description: 'Srpski fudbalski trener i bivši fudbaler.',
    },
    {
      '@type': 'Thing',
      name: 'Srpski fudbal',
    },
    {
      '@type': 'Thing',
      name: 'Regionalni fudbal',
    },
    {
      '@type': 'Thing',
      name: 'Igračka i trenerska karijera',
    },
    {
      '@type': 'Thing',
      name: 'Rad u domaćim i stranim fudbalskim klubovima',
    },
    {
      '@type': 'Thing',
      name: 'Odnosi u sportu i rad sa igračima',
    },
    {
      '@type': 'Thing',
      name: 'Izazovi i pritisci trenerskog posla',
    },
    {
      '@type': 'Thing',
      name: 'Porodica i životne vrednosti',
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
  name: article.title,
  description: article.description,
  thumbnailUrl: [IMAGE_URL, YOUTUBE_THUMBNAIL],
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
