import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'julija-savcenko-mvp-finala-kupa-srbije'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/julija-savcenko-mvp-finala-kupa-srbije.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

// =====================================
// ARTICLE SEO
// =====================================
const article = {
  slug: SLUG,
  title: 'Julija Savčenko MVP finala Kupa Srbije u vaterpolu | Istok Info Pult',
  description:
    'Vaterpolistkinja Vojvodine Julija Savčenko proglašena je za MVP finala Kupa Srbije, u kojem je Vojvodina u Futogu pobedila Partizan 24:6 i sedmi put zaredom osvojila trofej.',
  image: IMAGE_PATH,
  publishedAt: '2026-11-30',
  modifiedAt: '2026-11-30',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

export const metadata: Metadata = {
  ...seo.metadata,
  keywords: [
    // Srpski – latinica
    'Julija Savčenko',
    'Vojvodina vaterpolo',
    'Kup Srbije vaterpolo',
    'Vojvodina Partizan 24:6',
    'ženski vaterpolo',
    'Futog',
    'MVP finala Kupa Srbije',
    // Srpski – ćirilica
    'Јулија Савченко',
    'Војводина ватерполо',
    'Куп Србије ватерполо',
    'женски ватерполо',
    'Футог',
    // Ruski
    'Юлия Савченко',
    'Войводина водное поло',
    'Кубок Сербии по водному поло',
    'женское водное поло',
    'Футог',
    // Izdavač
    'Istok Info Pult',
    'Исток Инфо Пулт',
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
        alt: 'AI ilustracija: vaterpolistkinja sa loptom u bazenu, pored pehara i MVP statuete',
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
  headline: 'Julija Savčenko najkorisnija igračica finala Kupa Srbije: „Zahvalna sam i ponosna“',
  alternativeHeadline: 'Vojvodina – Partizan 24:6, finale Kupa Srbije u vaterpolu za žene, Futog, 28. novembar 2026.',
  description: article.description,
  image: [
    {
      '@type': 'ImageObject',
      url: IMAGE_URL,
      width: 1600,
      height: 900,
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
  genre: 'Sportska vest',
  isAccessibleForFree: true,
  about: [
    {
      '@type': 'SportsEvent',
      name: 'Vojvodina – Partizan, finale Kupa Srbije u vaterpolu za žene',
      alternateName: '«Войводина» — «Партизан», финал Кубка Сербии по водному поло среди женщин',
      startDate: '2026-11-28',
      location: {
        '@type': 'Place',
        name: 'Bazen SC Futog, Futog',
      },
      homeTeam: {
        '@type': 'SportsTeam',
        name: 'VK Vojvodina',
      },
      awayTeam: {
        '@type': 'SportsTeam',
        name: 'VK Partizan',
      },
    },
    {
      '@type': 'Person',
      name: 'Julija Savčenko',
      alternateName: ['Јулија Савченко', 'Юлия Савченко'],
    },
    {
      '@type': 'Person',
      name: 'Vladimir Bajković',
      alternateName: ['Владимир Бајковић', 'Владимир Байкович'],
    },
  ],
  keywords: [
    'Julija Savčenko',
    'Kup Srbije vaterpolo',
    'Vojvodina vaterpolo',
    'Vojvodina Partizan',
    'Futog',
    'Istok Info Pult',
  ],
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
