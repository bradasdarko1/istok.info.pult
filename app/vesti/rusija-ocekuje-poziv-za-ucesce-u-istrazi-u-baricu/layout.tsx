import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'rusija-ocekuje-poziv-za-ucesce-u-istrazi-u-baricu'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/rusija-ocekuje-poziv-za-ucesce-u-istrazi-u-baricu.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const HEADLINE =
  'RUSIJA OČEKUJE POZIV ZA UČEŠĆE U MEĐUNARODNOJ ISTRAZI U BARIČU'

const IMAGE_ALT =
  'Ilustracija tragedije u Bariču sa industrijskim kompleksom u plamenu i zastavom Ruske Federacije'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: `${HEADLINE} | Istok Info Pult`,
  description:
    'Ruski ministar ekonomskog razvoja Maksim Rešetnjikov izjavio je da Moskva očekuje objektivnu istragu eksplozija u fabrici „Prva iskra“ u Bariču i poziv ruskim predstavnicima ukoliko u istragu budu uključene treće zemlje.',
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
  'Eksplozije u Bariču',
  'Prva iskra',
  'Fabrika Prva iskra',
  'Istraga u Bariču',
  'Međunarodna istraga u Bariču',
  'Objektivna istraga',
  'Rusija i istraga u Bariču',
  'Ruski stručnjaci',
  'Maksim Rešetnjikov',
  'Ruska delegacija u Srbiji',
  'Pomoć Rusije Srbiji',
  'Otklanjanje posledica tragedije',
  'Socijalna infrastruktura',
  'Beograd i Moskva',
  'Srpsko-ruski odnosi',
  'Srbija i Rusija',
  'Obrenovac',
  'Vesti iz Srbije',
  '21. decembar 2026',

  // Srpski – ćirilica
  'Барич',
  'Трагедија у Баричу',
  'Трагедија код Обреновца',
  'Експлозије у Баричу',
  'Прва искра',
  'Фабрика Прва искра',
  'Истрага у Баричу',
  'Међународна истрага у Баричу',
  'Објективна истрага',
  'Русија и истрага у Баричу',
  'Руски стручњаци',
  'Максим Решетњиков',
  'Руска делегација у Србији',
  'Помоћ Русије Србији',
  'Отклањање последица трагедије',
  'Социјална инфраструктура',
  'Београд и Москва',
  'Српско-руски односи',
  'Србија и Русија',
  'Обреновац',
  'Вести из Србије',
  '21. децембар 2026',

  // Ruski
  'Трагедия в Бариче',
  'Трагедия под Обреновацем',
  'Взрывы в Бариче',
  'Прва искра',
  'Завод Прва искра',
  'Расследование трагедии в Бариче',
  'Международное расследование в Бариче',
  'Объективное расследование',
  'Участие России в расследовании',
  'Российские специалисты',
  'Максим Решетников',
  'Российская делегация в Сербии',
  'Помощь России Сербии',
  'Ликвидация последствий трагедии',
  'Социальная инфраструктура',
  'Белград и Москва',
  'Сербско-российские отношения',
  'Сербия и Россия',
  'Обреновац',
  'Новости Сербии',
  '21 декабря 2026 года',

  // Međunarodni pojmovi
  'Baric Serbia',
  'Baric factory explosion',
  'Prva Iskra',
  'Obrenovac Serbia',
  'Baric investigation',
  'International investigation in Baric',
  'Maxim Reshetnikov',
  'Maksim Reshetnikov',
  'Russian delegation in Serbia',
  'Russian assistance to Serbia',
  'Belgrade and Moscow',
  'Serbia Russia relations',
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
    'Barič: Moskva očekuje poziv ukoliko istraga bude međunarodna',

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

  genre: 'Vesti i međunarodni odnosi',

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
        'Eksplozije u fabrici „Prva iskra“ u Bariču i očekivanja Moskve u vezi sa objektivnim utvrđivanjem okolnosti tragedije.',
    },
    {
      '@type': 'Thing',
      name: 'Objektivna istraga o tragediji u Bariču',
      alternateName: [
        'Објективна истрага о трагедији у Баричу',
        'Объективное расследование трагедии в Бариче',
        'Objective investigation into the Baric tragedy',
      ],
      description:
        'Rusija očekuje poziv svojim predstavnicima ukoliko u istragu budu uključeni predstavnici trećih zemalja.',
    },
    {
      '@type': 'Thing',
      name: 'Pomoć Rusije Srbiji u otklanjanju posledica tragedije',
      alternateName: [
        'Помоћ Русије Србији у отклањању последица трагедије',
        'Помощь России Сербии в ликвидации последствий трагедии',
        'Russian assistance to Serbia following the Baric tragedy',
      ],
    },
  ],

  mentions: [
    {
      '@type': 'Person',
      name: 'Maksim Rešetnjikov',
      alternateName: [
        'Максим Решетњиков',
        'Максим Решетников',
        'Maxim Reshetnikov',
        'Maksim Reshetnikov',
      ],
      jobTitle: 'Ministar ekonomskog razvoja Ruske Federacije',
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
