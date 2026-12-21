import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'baric-izmedju-beograda-i-moskve'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/baric-beograd-moskva.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const HEADLINE =
  'KOME ODGOVARA DA BARIČ POSTANE KAMEN SPOTICANJA IZMEĐU BEOGRADA I MOSKVE?'

const IMAGE_ALT =
  'Naslovna fotografija vesti o tragediji u Bariču i odnosima između Srbije i Rusije'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: `${HEADLINE} | Istok Info Pult`,
  description:
    'Analiza Milana Petrovića o tragediji u Bariču, političkoj pozadini medijskih spekulacija i srpsko-ruskim odnosima. Istok Info Pult ukazuje na značaj nezavisne istrage zasnovane na dokazima.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-21',
  modifiedAt: '2026-12-21',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

const keywords = [
  // Srpski – latinica
  'Barič',
  'Baric',
  'Tragedija u Bariču',
  'Tragedija kod Obrenovca',
  'Eksplozija u Bariču',
  'Prva iskra',
  'Istraga o tragediji u Bariču',
  'Barič i geopolitika',
  'Geopolitička analiza Bariča',
  'Beograd i Moskva',
  'Srpsko-ruski odnosi',
  'Odnosi Srbije i Rusije',
  'Srbija i Rusija',
  'Milan Petrović',
  'Analiza Milana Petrovića',
  'Medijske spekulacije',
  'Nezavisna istraga',
  'Suverenitet Srbije',
  'Obrenovac',
  'Politička analiza',
  'Međunarodni odnosi',
  'Vesti iz Srbije',
  '21. decembar 2026',

  // Srpski – ćirilica
  'Барич',
  'Трагедија у Баричу',
  'Трагедија код Обреновца',
  'Експлозија у Баричу',
  'Прва искра',
  'Истрага о трагедији у Баричу',
  'Барич и геополитика',
  'Геополитичка анализа Барича',
  'Београд и Москва',
  'Српско-руски односи',
  'Односи Србије и Русије',
  'Србија и Русија',
  'Милан Петровић',
  'Анализа Милана Петровића',
  'Медијске спекулације',
  'Независна истрага',
  'Суверенитет Србије',
  'Обреновац',
  'Политичка анализа',
  'Међународни односи',
  'Вести из Србије',
  '21. децембар 2026',

  // Ruski
  'Барич',
  'Трагедия в Бариче',
  'Взрыв в Бариче',
  'Трагедия под Обреновацем',
  'Прва искра',
  'Расследование трагедии в Бариче',
  'Барич и геополитика',
  'Белград и Москва',
  'Сербско-российские отношения',
  'Отношения Сербии и России',
  'Сербия и Россия',
  'Милан Петрович',
  'Анализ Милана Петровича',
  'Спекуляции в СМИ',
  'Независимое расследование',
  'Суверенитет Сербии',
  'Политический анализ',
  'Международные отношения',
  'Новости Сербии',
  '21 декабря 2026 года',

  // Međunarodni pojmovi
  'Baric Serbia',
  'Baric factory explosion',
  'Prva Iskra',
  'Obrenovac Serbia',
  'Baric investigation',
  'Belgrade and Moscow',
  'Serbia Russia relations',
  'Serbian Russian relations',
  'Milan Petrovic analysis',
  'Serbia geopolitics',
  'Serbia news',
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
    'Tragedija u Bariču, geopolitičke spekulacije i odnosi Beograda i Moskve – analiza Milana Petrovića',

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

  genre: 'Politička analiza, geopolitika i međunarodni odnosi',

  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Event',
      name: 'Tragedija u fabrici „Prva iskra“ u Bariču',
      alternateName: [
        'Трагедија у фабрици „Прва искра“ у Баричу',
        'Трагедия на предприятии «Прва искра» в Бариче',
        'Baric factory tragedy',
      ],
      location: {
        '@type': 'Place',
        name: 'Barič',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Barič',
          addressRegion: 'Beograd',
          addressCountry: 'RS',
        },
      },
      description:
        'Tragedija u Bariču i pitanja koja Milan Petrović razmatra u svojoj analizi političkog konteksta i medijskih spekulacija.',
    },
    {
      '@type': 'Thing',
      name: 'Srpsko-ruski odnosi',
      alternateName: [
        'Српско-руски односи',
        'Сербско-российские отношения',
        'Serbia–Russia relations',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Nezavisna istraga o tragediji u Bariču',
      alternateName: [
        'Независна истрага о трагедији у Баричу',
        'Независимое расследование трагедии в Бариче',
        'Independent investigation into the Baric tragedy',
      ],
    },
  ],

  mentions: [
    {
      '@type': 'Person',
      name: 'Milan Petrović',
      alternateName: ['Милан Петровић', 'Милан Петрович', 'Milan Petrovic'],
      description: 'Autor analize na kojoj je zasnovan tekst.',
    },
    {
      '@type': 'Place',
      name: 'Barič',
      alternateName: ['Барич', 'Baric'],
    },
    {
      '@type': 'Place',
      name: 'Obrenovac',
      alternateName: ['Обреновац'],
    },
    {
      '@type': 'City',
      name: 'Beograd',
      alternateName: ['Београд', 'Белград', 'Belgrade'],
    },
    {
      '@type': 'City',
      name: 'Moskva',
      alternateName: ['Москва', 'Moscow'],
    },
    {
      '@type': 'Country',
      name: 'Srbija',
      alternateName: ['Србија', 'Сербия', 'Serbia'],
    },
    {
      '@type': 'Country',
      name: 'Ruska Federacija',
      alternateName: ['Руска Федерација', 'Российская Федерация', 'Russia'],
    },
    {
      '@type': 'Organization',
      name: 'Prva iskra',
      alternateName: ['Прва искра', 'Prva Iskra'],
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
