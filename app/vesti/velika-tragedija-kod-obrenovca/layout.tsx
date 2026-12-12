import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'velika-tragedija-kod-obrenovca'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/velika-tragedija-kod-obrenovca.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const HEADLINE =
  'VELIKA TRAGEDIJA KOD OBRENOVCA – NAJMANJE 11 POGINULIH U RAZORNIM EKSPLOZIJAMA U BARIČU'

const IMAGE_ALT =
  'AI ilustracija tragedije u Bariču kod Obrenovca, sa oštećenim industrijskim objektima, dimom i vatrogasno-spasilačkim vozilima; nije autentična fotografija sa mesta nesreće'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: `${HEADLINE} | Istok Info Pult`,
  description:
    'Tragedija u Bariču kod Obrenovca 12. decembra 2026. godine. Prema podacima navedenim u vesti, najmanje 11 osoba je poginulo u eksplozijama u fabrici „Prva iskra – Namenska“. Vanredna situacija, evakuacija stanovništva, akcija spasavanja i istraga o uzroku nesreće.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-12',
  modifiedAt: '2026-12-12',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

const keywords = [
  // Srpski – latinica
  'Obrenovac',
  'Barič',
  'Tragedija kod Obrenovca',
  'Velika tragedija kod Obrenovca',
  'Tragedija u Bariču',
  'Eksplozija u Bariču',
  'Eksplozije kod Obrenovca',
  'Prva iskra',
  'Prva iskra Namenska',
  'Fabrika u Bariču',
  'Namenska industrija Srbije',
  'Industrijska nesreća',
  '12. decembar 2026',
  'Barič 2026',
  'Obrenovac 2026',
  '11 poginulih',
  'Povređeni u Bariču',
  'Vanredna situacija u Obrenovcu',
  'Evakuacija stanovništva Bariča',
  'Vatrogasci spasioci',
  'Sektor za vanredne situacije',
  'MUP Srbije',
  'Luka Čaušić',
  'Akcija spasavanja',
  'Hitna pomoć',
  'Krizni štab',
  'Vlada Republike Srbije',
  'Istraga eksplozije',
  'Srbija',
  'Beograd',
  'Hronika',
  'Najnovije vesti iz Srbije',

  // Srpski – ćirilica
  'Обреновац',
  'Барич',
  'Трагедија код Обреновца',
  'Велика трагедија код Обреновца',
  'Трагедија у Баричу',
  'Експлозија у Баричу',
  'Експлозије код Обреновца',
  'Прва искра',
  'Прва искра Наменска',
  'Фабрика у Баричу',
  'Наменска индустрија Србије',
  'Индустријска несрећа',
  '12. децембар 2026',
  'Барич 2026',
  'Обреновац 2026',
  '11 погинулих',
  'Повређени у Баричу',
  'Ванредна ситуација у Обреновцу',
  'Евакуација становништва Барича',
  'Ватрогасци спасиоци',
  'Сектор за ванредне ситуације',
  'МУП Србије',
  'Лука Чаушић',
  'Акција спасавања',
  'Хитна помоћ',
  'Кризни штаб',
  'Влада Републике Србије',
  'Истрага експлозије',
  'Србија',
  'Београд',
  'Хроника',
  'Најновије вести из Србије',

  // Ruski
  'Обреновац',
  'Барич',
  'Трагедия под Обреновацем',
  'Трагедия в Бариче',
  'Взрыв в Бариче',
  'Взрывы под Обреновацем',
  'Прва Искра',
  'Прва Искра Наменска',
  'Предприятие в Бариче',
  'Оборонная промышленность Сербии',
  'Промышленная катастрофа',
  '12 декабря 2026 года',
  'Барич 2026',
  'Обреновац 2026',
  '11 погибших',
  'Пострадавшие в Бариче',
  'Чрезвычайная ситуация в Обреноваце',
  'Эвакуация жителей Барича',
  'Пожарные и спасатели',
  'Сектор по чрезвычайным ситуациям',
  'МВД Сербии',
  'Лука Чаушич',
  'Спасательная операция',
  'Скорая помощь',
  'Кризисный штаб',
  'Правительство Сербии',
  'Расследование причин взрывов',
  'Сербия',
  'Белград',
  'Происшествия',
  'Последние новости Сербии',

  // Međunarodni pojmovi
  'Obrenovac Serbia',
  'Baric Serbia',
  'Baric explosion',
  'Obrenovac explosion',
  'Prva Iskra Namenska',
  'Industrial disaster in Serbia',
  'Factory explosion in Serbia',
  'December 12 2026',
  'Emergency response Serbia',
  'Baric evacuation',
  'Rescue operations',
  'Serbia news',
  'Belgrade news',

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

  headline: HEADLINE,

  alternativeHeadline:
    'Tragedija u fabrici „Prva iskra – Namenska“ u Bariču kod Obrenovca – vanredna situacija i akcija spasavanja',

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

  genre: 'Hronika, industrijske nesreće i vanredne situacije',

  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Event',
      name: 'Eksplozije u Bariču kod Obrenovca',
      alternateName: [
        'Експлозије у Баричу код Обреновца',
        'Взрывы в Бариче под Обреновацем',
        'Baric factory explosions',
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
        'Industrijska nesreća u fabrici „Prva iskra – Namenska“ u Bariču kod Obrenovca, prema izveštaju objavljenom 12. decembra 2026. godine.',
    },
    {
      '@type': 'Thing',
      name: 'Vanredna situacija',
      alternateName: [
        'Ванредна ситуација',
        'Чрезвычайная ситуация',
        'Emergency situation',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Evakuacija stanovništva',
      alternateName: [
        'Евакуација становништва',
        'Эвакуация населения',
        'Civilian evacuation',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Akcija spasavanja',
      alternateName: [
        'Акција спасавања',
        'Спасательная операция',
        'Rescue operation',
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
      '@type': 'City',
      name: 'Beograd',
      alternateName: ['Београд', 'Белград', 'Belgrade'],
    },
    {
      '@type': 'Country',
      name: 'Srbija',
      alternateName: ['Србија', 'Сербия', 'Serbia'],
    },
    {
      '@type': 'Organization',
      name: 'Prva iskra – Namenska',
      alternateName: ['Прва искра – Наменска', 'Прва Искра — Наменска'],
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
      name: 'Vlada Republike Srbije',
      alternateName: [
        'Влада Републике Србије',
        'Правительство Республики Сербии',
        'Government of Serbia',
      ],
    },
    {
      '@type': 'Organization',
      name: 'Javno tužilaštvo za organizovani kriminal',
      alternateName: [
        'Јавно тужилаштво за организовани криминал',
        'Прокуратура по борьбе с организованной преступностью',
      ],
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
