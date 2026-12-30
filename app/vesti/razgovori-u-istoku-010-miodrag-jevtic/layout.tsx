import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'razgovori-u-istoku-010-miodrag-jevtic'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/miodrag-jevtic.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const YOUTUBE_VIDEO_ID = 'nDzf18TQ2nA'
const YOUTUBE_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`
const YOUTUBE_THUMBNAIL = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`
const PUBLISHED_AT = '2026-12-30'
// Proveriti stvarni datum objave videa na YouTube-u.
const VIDEO_UPLOAD_DATE = '2026-12-30'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: 'Razgovori u Istoku sa Miodragom Jevtićem - epizoda 010: Šta se zaista dogodilo u Bariču?',
  description: 'U desetoj epizodi emisije „Razgovori u Istoku“, gost Istok Info Pulta je Miodrag Jevtić. Tema razgovora su događaji u Bariču i pitanje šta se zaista dogodilo.',
  image: IMAGE_PATH,
  publishedAt: PUBLISHED_AT,
  modifiedAt: PUBLISHED_AT,
  author: 'Istok Info Pult',
}

const keywords = [
  'Miodrag Jevtić',
  'Miodrag Jevtic',
  'Миодраг Јевтић',
  'Миодраг Евтич',
  'Miodrag Jevtić intervju',
  'Miodrag Jevtić podkast',
  'Миодраг Јевтић интервју',
  'Миодраг Евтич интервью',
  'Razgovori u Istoku',
  'Razgovori u Istoku 010',
  'Разговори у Истоку',
  'Разговори у Истоку 010',
  'Разговоры в Истоке',
  'Разговоры в Истоке 010',
  'Istok Info Pult',
  'Исток Инфо Пулт',
  'Šta se zaista dogodilo u Bariču',
  'Шта се заиста догодило у Баричу',
  'Что на самом деле произошло в Бариче',
  'Barič',
  'Baric',
  'Барич',
  'događaji u Bariču',
  'догађаји у Баричу',
  'события в Бариче',
  'Miodrag Jevtić Barič',
  'Миодраг Јевтић Барич',
  'Миодраг Евтич Барич',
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
        alt: 'Miodrag Jevtić — Razgovori u Istoku, epizoda 010',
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
      name: 'Miodrag Jevtić',
      alternateName: ['Миодраг Јевтић', 'Миодраг Евтич', 'Miodrag Jevtic'],
    },
    {
      '@type': 'Place',
      name: 'Barič',
      alternateName: ['Барич', 'Baric'],
    },
    {
      '@type': 'Thing',
      name: 'Događaji u Bariču',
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
