import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'fijasko-ekumenisticke-avanture-vartolomeja'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/fijasko.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const SOURCE_URL = 'https://sedmasila.rs/fijasko-ekumenisticke-avanture-vartolomeja/'

// =====================================
// ARTICLE SEO
// =====================================
const article = {
  slug: SLUG,
  title: 'Fijasko ekumenističke avanture Vartolomeja | Istok Info Pult',
  description:
    'Autorski govor Daneta Čankovića o ukrajinskom crkvenom raskolu, odnosima Fanara i Moskve i kanonskom jedinstvu pravoslavnih Crkava, održan 8. decembra 2026. godine na međunarodnoj konferenciji u Beogradu.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-09',
  modifiedAt: '2026-12-09',
  author: 'Dane Čanković',
}

const seo = createArticleSeo(article)

export const metadata: Metadata = {
  ...seo.metadata,
  keywords: [
    // Srpski – latinica
    'Fijasko ekumenističke avanture Vartolomeja',
    'Dane Čanković',
    'patrijarh Vartolomej',
    'Carigradska patrijaršija',
    'Fanar',
    'Ruska pravoslavna crkva',
    'Moskovska patrijaršija',
    'patrijarh Kiril',
    'ukrajinski crkveni raskol',
    'kanonsko jedinstvo',
    'Kanonsko jedinstvo i raskoli u pravoslavnom svetu',
    'pomesne pravoslavne Crkve',
    'autokefalija',
    'ekumenizam',
    'Pentarhija',
    'Kritski sabor',
    'pravoslavlje',
    'Rimokatolička crkva',
    'Udruženje novinara Srbije',
    'Sedma sila',

    // Srpski – ćirilica
    'Фијаско екуменистичке авантуре Вартоломеја',
    'Дане Чанковић',
    'патријарх Вартоломеј',
    'Цариградска патријаршија',
    'Фанар',
    'Руска православна црква',
    'Московска патријаршија',
    'патријарх Кирил',
    'украјински црквени раскол',
    'канонско јединство',
    'Канонско јединство и расколи у православном свету',
    'помесне православне Цркве',
    'аутокефалија',
    'екуменизам',
    'Пентархија',
    'Критски сабор',
    'православље',
    'Римокатоличка црква',
    'Удружење новинара Србије',
    'Седма сила',

    // Ruski
    'Фиаско экуменической авантюры Варфоломея',
    'Дане Чанкович',
    'патриарх Варфоломей',
    'Константинопольский Патриархат',
    'Фанар',
    'Русская Православная Церковь',
    'Московский Патриархат',
    'патриарх Кирилл',
    'украинский церковный раскол',
    'каноническое единство',
    'Каноническое единство и расколы в православном мире',
    'Поместные Православные Церкви',
    'автокефалия',
    'экуменизм',
    'Пентархия',
    'Критский собор',
    'православие',
    'Римско-католическая церковь',
    'Союз журналистов Сербии',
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
        alt: 'Fijasko ekumenističke avanture Vartolomeja – autorski govor Daneta Čankovića',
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
  headline: 'Fijasko ekumenističke avanture Vartolomeja',
  alternativeHeadline:
    'Dane Čanković o kanonskom jedinstvu i raskolima u pravoslavnom svetu',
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
    '@type': 'Person',
    name: 'Dane Čanković',
    alternateName: ['Дане Чанковић', 'Дане Чанкович'],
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
    name: 'Fijasko ekumenističke avanture Vartolomeja',
    url: SOURCE_URL,
    publisher: {
      '@type': 'Organization',
      name: 'Sedma sila',
    },
  },
  inLanguage: ['sr-Latn', 'sr-Cyrl', 'ru'],
  articleSection: 'Vesti',
  genre: 'Pravoslavlje – autorski govor i komentar',
  isAccessibleForFree: true,
  about: [
    {
      '@type': 'Person',
      name: 'Patrijarh Vartolomej',
      alternateName: ['Патријарх Вартоломеј', 'Патриарх Варфоломей'],
    },
    {
      '@type': 'Event',
      name: 'Kanonsko jedinstvo i raskoli u pravoslavnom svetu',
      alternateName: [
        'Канонско јединство и расколи у православном свету',
        'Каноническое единство и расколы в православном мире',
      ],
      startDate: '2026-12-08',
      location: {
        '@type': 'Place',
        name: 'Pres centar Udruženja novinara Srbije',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Knez Mihailova 6/P',
          addressLocality: 'Beograd',
          addressCountry: 'RS',
        },
      },
    },
    {
      '@type': 'Organization',
      name: 'Ruska pravoslavna crkva',
      alternateName: ['Руска православна црква', 'Русская Православная Церковь'],
    },
    {
      '@type': 'Organization',
      name: 'Carigradska patrijaršija',
      alternateName: ['Цариградска патријаршија', 'Константинопольский Патриархат'],
    },
  ],
  keywords: [
    'Dane Čanković',
    'patrijarh Vartolomej',
    'Fanar',
    'ukrajinski crkveni raskol',
    'kanonsko jedinstvo',
    'Ruska pravoslavna crkva',
    'Carigradska patrijaršija',
    'autokefalija',
    'ekumenizam',
    'pravoslavlje',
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
