import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'goran-kuzmanovic-tuf'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/goran-kuzmanovic-tuf.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const HEADLINE =
  'GORAN KUZMANOVIĆ – TUF: DAO ŽIVOT ZA 15 SABORACA, A NJEGOV BOLESNI OTAC DANAS SEDI U MRAKU'

const IMAGE_ALT =
  'Goran Kuzmanović – Tuf'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: `${HEADLINE} | Istok Info Pult`,
  description:
    'Žarko Pavlović govori o žrtvi Gorana Kuzmanovića – Tufa, koji je prema svedočenjima spasao 15 saboraca, i ukazuje na teške životne uslove njegovog oca.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-30',
  modifiedAt: '2026-12-30',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

const keywords = [
  // Srpski – latinica
  'Goran Kuzmanović',
  'Goran Kuzmanovic',
  'Goran Kuzmanović Tuf',
  'Tuf Lazarevac',
  'Žarko Pavlović',
  'Zarko Pavlovic',
  'Lazarevac',
  'Vukovar 1991',
  'Ratni veterani',
  'Porodice stradalih boraca',
  'Prvi stradali borac iz Lazarevca',
  'Sećanje na heroje',
  'Mural Gorana Kuzmanovića',
  'Spomen-obeležje',
  'Pomoć porodicama boraca',
  'Kolubara',
  'Vesti iz Srbije',

  // Srpski – ćirilica
  'Горан Кузмановић',
  'Горан Кузмановић Туф',
  'Туф Лазаревац',
  'Жарко Павловић',
  'Лазаревац',
  'Вуковар 1991',
  'Ратни ветерани',
  'Породице страдалих бораца',
  'Сећање на хероје',
  'Мурал Горана Кузмановића',
  'Колубара',
  'Вести из Србије',

  // Ruski
  'Горан Кузманович',
  'Горан Кузманович Туф',
  'Жарко Павлович',
  'Лазаревац',
  'Вуковар 1991',
  'Сербские ветераны',
  'Семьи погибших бойцов',
  'Память о героях',
  'Новости Сербии',

  // Međunarodni pojmovi
  'Goran Kuzmanovic Tuf',
  'Zarko Pavlovic',
  'Lazarevac Serbia',
  'Vukovar 1991',
  'Serbian veterans',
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
    'Goran Kuzmanović – Tuf: Sećanje na njegovu žrtvu i apel za pomoć porodici',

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

  genre: 'Vesti i društvo',

  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Person',
      name: 'Goran Kuzmanović',
      alternateName: [
        'Goran Kuzmanović – Tuf',
        'Горан Кузмановић – Туф',
        'Горан Кузманович — Туф',
        'Goran Kuzmanovic Tuf',
      ],
      birthDate: '1968-03-04',
      deathDate: '1991-10-13',
      birthPlace: {
        '@type': 'Place',
        name: 'Lazarevac',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lazarevac',
          addressCountry: 'RS',
        },
      },
      description:
        'Borac iz Lazarevca koji je poginuo 1991. godine na vukovarskom ratištu, prema svedočenjima štiteći svoje saborce.',
    },
    {
      '@type': 'Thing',
      name: 'Briga o porodicama stradalih boraca',
      alternateName: [
        'Брига о породицама страдалих бораца',
        'Забота о семьях погибших бойцов',
      ],
    },
  ],

  mentions: [
    {
      '@type': 'Person',
      name: 'Žarko Pavlović',
      alternateName: ['Жарко Павловић', 'Жарко Павлович', 'Zarko Pavlovic'],
    },
    {
      '@type': 'Place',
      name: 'Lazarevac',
      alternateName: ['Лазаревац'],
    },
    {
      '@type': 'Place',
      name: 'Vukovar',
      alternateName: ['Вуковар'],
    },
    {
      '@type': 'Organization',
      name: 'Rudarski basen Kolubara',
      alternateName: ['Рударски басен Колубара'],
    },
    {
      '@type': 'Country',
      name: 'Srbija',
      alternateName: ['Србија', 'Сербия', 'Serbia'],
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
