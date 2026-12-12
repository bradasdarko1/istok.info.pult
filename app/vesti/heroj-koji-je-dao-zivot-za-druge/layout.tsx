import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'heroj-koji-je-dao-zivot-za-druge'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/vladimir-garic.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const HEADLINE =
  'HEROJ KOJI JE DAO ŽIVOT ZA DRUGE – VATROGASAC VLADIMIR GARIĆ STRADAO U BARIČU'

const IMAGE_ALT =
  'Crno-bela memorijalna AI ilustracija Vladimira Garića u vatrogasnoj uniformi, izrađena prema referentnoj fotografiji; nije autentična fotografija sa mesta nesreće'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: `${HEADLINE} | Istok Info Pult`,
  description:
    'Vatrogasac-spasilac Vladimir Garić stradao je obavljajući svoju dužnost tokom intervencije u fabrici „Prva iskra“ u Bariču kod Obrenovca. Istok Info Pult odaje počast njegovoj hrabrosti, nesebičnosti i požrtvovanosti.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-12',
  modifiedAt: '2026-12-12',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

const keywords = [
  // Srpski – latinica
  'Vladimir Garić',
  'Vladimir Garic',
  'Vatrogasac Vladimir Garić',
  'Vatrogasac-spasilac Vladimir Garić',
  'Poginuli vatrogasac u Bariču',
  'Heroj koji je dao život za druge',
  'Heroj Vladimir Garić',
  'Pogibija vatrogasca',
  'Stradanje vatrogasca na dužnosti',
  'Vatrogasci spasioci Srbije',
  'Tragedija u Bariču',
  'Tragedija kod Obrenovca',
  'Prva iskra',
  'Eksplozija u Bariču',
  'Požar u Bariču',
  'Sektor za vanredne situacije',
  'MUP Srbije',
  'Luka Čaušić',
  'Barič',
  'Obrenovac',
  'Srbija',
  '12. decembar 2026',
  'Večna slava i hvala',
  'Hronika',
  'Najnovije vesti iz Srbije',

  // Srpski – ćirilica
  'Владимир Гарић',
  'Ватрогасац Владимир Гарић',
  'Ватрогасац-спасилац Владимир Гарић',
  'Погинули ватрогасац у Баричу',
  'Херој који је дао живот за друге',
  'Херој Владимир Гарић',
  'Погибија ватрогасца',
  'Страдање ватрогасца на дужности',
  'Ватрогасци спасиоци Србије',
  'Трагедија у Баричу',
  'Трагедија код Обреновца',
  'Прва искра',
  'Експлозија у Баричу',
  'Пожар у Баричу',
  'Сектор за ванредне ситуације',
  'МУП Србије',
  'Лука Чаушић',
  'Барич',
  'Обреновац',
  'Србија',
  '12. децембар 2026',
  'Вечна слава и хвала',
  'Хроника',
  'Најновије вести из Србије',

  // Ruski
  'Владимир Гарич',
  'Пожарный Владимир Гарич',
  'Пожарный-спасатель Владимир Гарич',
  'Гибель пожарного в Бариче',
  'Герой, отдавший жизнь ради других',
  'Гибель при исполнении служебного долга',
  'Пожарные и спасатели Сербии',
  'Трагедия в Бариче',
  'Трагедия под Обреновацем',
  'Прва искра',
  'Взрыв в Бариче',
  'Пожар в Бариче',
  'Сектор по чрезвычайным ситуациям',
  'МВД Сербии',
  'Лука Чаушич',
  'Барич',
  'Обреновац',
  'Сербия',
  '12 декабря 2026 года',
  'Вечная слава и память',
  'Происшествия',
  'Последние новости Сербии',

  // Međunarodni pojmovi
  'Vladimir Garic firefighter',
  'Vladimir Garic Serbia',
  'Serbian firefighter Vladimir Garic',
  'Firefighter killed in Baric',
  'Firefighter killed in the line of duty',
  'Fallen firefighter Serbia',
  'Baric factory fire',
  'Baric explosion',
  'Obrenovac Serbia',
  'Prva Iskra',
  'December 12 2026',
  'Serbia news',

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
    'Sećanje na vatrogasca-spasioca Vladimira Garića koji je stradao na dužnosti u Bariču kod Obrenovca',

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

  genre: 'Hronika, vanredne situacije i sećanje na stradalog vatrogasca',

  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Person',
      name: 'Vladimir Garić',
      alternateName: ['Владимир Гарић', 'Владимир Гарич', 'Vladimir Garic'],
      jobTitle: 'Vatrogasac-spasilac',
      worksFor: {
        '@type': 'Organization',
        name: 'Sektor za vanredne situacije Ministarstva unutrašnjih poslova Republike Srbije',
      },
      description:
        'Vatrogasac-spasilac koji je, prema tekstu vesti, stradao obavljajući službenu dužnost tokom intervencije u Bariču kod Obrenovca.',
    },
    {
      '@type': 'Event',
      name: 'Tragedija u fabrici „Prva iskra“ u Bariču',
      alternateName: [
        'Трагедија у фабрици „Прва искра“ у Баричу',
        'Трагедия на предприятии «Прва искра» в Бариче',
        'Baric factory disaster',
      ],
      startDate: '2026-12-12',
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
        'Industrijska nesreća u Bariču kod Obrenovca tokom čije je intervencije, prema tekstu vesti, stradao vatrogasac-spasilac Vladimir Garić.',
    },
    {
      '@type': 'Thing',
      name: 'Vatrogasno-spasilačka služba',
      alternateName: [
        'Ватрогасно-спасилачка служба',
        'Пожарно-спасательная служба',
        'Fire and rescue service',
      ],
    },
  ],

  mentions: [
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
      '@type': 'Country',
      name: 'Srbija',
      alternateName: ['Србија', 'Сербия', 'Serbia'],
    },
    {
      '@type': 'Organization',
      name: 'Prva iskra',
      alternateName: ['Прва искра', 'Prva Iskra'],
    },
    {
      '@type': 'Organization',
      name: 'Ministarstvo unutrašnjih poslova Republike Srbije',
      alternateName: ['МУП Србије', 'МВД Сербии', 'Serbian Ministry of Interior'],
    },
    {
      '@type': 'Organization',
      name: 'Sektor za vanredne situacije',
      alternateName: [
        'Сектор за ванредне ситуације',
        'Сектор по чрезвычайным ситуациям',
        'Emergency Management Sector',
      ],
    },
    {
      '@type': 'Person',
      name: 'Luka Čaušić',
      alternateName: ['Лука Чаушић', 'Лука Чаушич'],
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
