import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'dane-cankovic-ratni-veterani'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/dane-cankovic-veterani.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const SOURCE_URL = 'https://sedmasila.rs/veterani-rata-moraju-i-u-miru-da-se-pokazu-na-delu/'

// =====================================
// ARTICLE SEO
// =====================================
const article = {
  slug: SLUG,
  title: 'Dane Čanković: Odgovornost ratnih veterana ne prestaje u miru | Istok Info Pult',
  description:
    'Dane Čanković govorio je o ulozi ratnih veterana u miru, odgovornosti prema budućim generacijama i sprečavanju sukoba na skupu „Srpski ratnik – juče, danas, sutra“ u Novom Sadu.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-28',
  modifiedAt: '2026-12-28',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

export const metadata: Metadata = {
  ...seo.metadata,
  keywords: [
    // Srpski – latinica
    'Dane Čanković',
    'ratni veterani',
    'Srpski ratnik – juče, danas, sutra',
    'odgovornost ratnih veterana',
    'ratni vojni invalidi',
    'Novi Sad',
    'Arhiv grada Novog Sada',
    'Udruženje mirnodopskih i ratnih vojnih invalida Novi Sad',
    'Republika Srpska',
    'Dejtonski sporazum',
    'mir na Balkanu',
    'sprečavanje sukoba',
    'Sedma sila',

    // Srpski – ćirilica
    'Дане Чанковић',
    'ратни ветерани',
    'Српски ратник – јуче, данас, сутра',
    'одговорност ратних ветерана',
    'ратни војни инвалиди',
    'Нови Сад',
    'Архив града Новог Сада',
    'Удружење мирнодопских и ратних војних инвалида Нови Сад',
    'Република Српска',
    'Дејтонски споразум',
    'мир на Балкану',
    'спречавање сукоба',
    'Седма сила',

    // Ruski
    'Дане Чанкович',
    'ветераны войны',
    'Сербский воин — вчера, сегодня, завтра',
    'ответственность ветеранов войны',
    'военные инвалиды',
    'Нови-Сад',
    'Архив города Нови-Сад',
    'Республика Сербская',
    'Дейтонское соглашение',
    'мир на Балканах',
    'предотвращение конфликтов',
    'Седма сила',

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
        alt: 'Dane Čanković',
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
  headline: 'Dane Čanković: Odgovornost ratnih veterana ne prestaje u miru',
  alternativeHeadline:
    'Dane Čanković o ulozi ratnih veterana u očuvanju mira i odgovornosti prema budućim generacijama',
  description: article.description,
  image: [
    {
      '@type': 'ImageObject',
      url: IMAGE_URL,
    },
  ],
  datePublished: article.publishedAt,
  dateModified: article.modifiedAt,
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
  isBasedOn: {
    '@type': 'Article',
    name: 'Veterani rata moraju i u miru da se pokažu na delu',
    author: {
      '@type': 'Person',
      name: 'Dane Čanković',
      alternateName: ['Дане Чанковић', 'Дане Чанкович'],
    },
    datePublished: '2026-12-26',
    url: SOURCE_URL,
    publisher: {
      '@type': 'Organization',
      name: 'Sedma sila',
    },
  },
  inLanguage: ['sr-Latn', 'sr-Cyrl', 'ru'],
  articleSection: 'Vesti',
  genre: 'Društvo – izveštaj o govoru',
  isAccessibleForFree: true,
  about: [
    {
      '@type': 'Person',
      name: 'Dane Čanković',
      alternateName: ['Дане Чанковић', 'Дане Чанкович'],
    },
    {
      '@type': 'Event',
      name: 'Srpski ratnik – juče, danas, sutra',
      alternateName: [
        'Српски ратник – јуче, данас, сутра',
        'Сербский воин — вчера, сегодня, завтра',
      ],
      startDate: '2026-12-21',
      location: {
        '@type': 'Place',
        name: 'Arhiv grada Novog Sada',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Novi Sad',
          addressCountry: 'RS',
        },
      },
      organizer: {
        '@type': 'Organization',
        name: 'Udruženje mirnodopskih i ratnih vojnih invalida Novi Sad',
      },
    },
    {
      '@type': 'Thing',
      name: 'Ratni veterani',
      alternateName: ['Ратни ветерани', 'Ветераны войны'],
    },
    {
      '@type': 'Thing',
      name: 'Mir na Balkanu',
      alternateName: ['Мир на Балкану', 'Мир на Балканах'],
    },
  ],
  keywords: [
    'Dane Čanković',
    'ratni veterani',
    'Srpski ratnik',
    'Novi Sad',
    'ratni vojni invalidi',
    'Republika Srpska',
    'mir na Balkanu',
    'sprečavanje sukoba',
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
