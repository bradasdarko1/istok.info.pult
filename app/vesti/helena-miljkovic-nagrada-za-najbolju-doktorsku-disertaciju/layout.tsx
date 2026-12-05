import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'helena-miljkovic-nagrada-za-najbolju-doktorsku-disertaciju'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/helena-miljkovic.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

// =====================================
// ARTICLE SEO
// =====================================
const article = {
  slug: SLUG,
  title: 'Helena Miljković – nagrada za najbolju doktorsku disertaciju u Lozani | Istok Info Pult',
  description:
    'Helena Miljković dobitnica je nagrade za najbolju doktorsku disertaciju u oblasti mikrosistema i mikroelektronike za 2026. godinu na Švajcarskom federalnom institutu za tehnologiju u Lozani (EPFL).',
  image: IMAGE_PATH,
  publishedAt: '2026-12-05',
  modifiedAt: '2026-12-05',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

export const metadata: Metadata = {
  ...seo.metadata,
  keywords: [
    // Srpski – latinica
    'Helena Miljković',
    'EPFL',
    'EDMI 2026',
    'Lozana',
    'najbolja doktorska disertacija',
    'Aleksandra Radenović',
    'mikrosistemi i mikroelektronika',
    'nanotehnologija',
    'biomolekuli',
    'naučna dostignuća',
    // Srpski – ćirilica
    'Хелена Миљковић',
    'Лозана',
    'најбоља докторска дисертација',
    'Александра Раденовић',
    'микросистеми и микроелектроника',
    'нанотехнологија',
    'биомолекули',
    // Ruski
    'Хелена Милькович',
    'Лозанна',
    'лучшая докторская диссертация',
    'Александра Раденович',
    'микросистемы и микроэлектроника',
    'нанотехнологии',
    'биомолекулы',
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
        alt: 'AI obrađen portret Helene Miljković sa logotipom Istok Info Pulta',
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
  headline: 'Veliko naučno priznanje – Helena Miljković dobitnica nagrade za najbolju doktorsku disertaciju u Lozani',
  alternativeHeadline: 'Helena Miljković dobitnica nagrade EPFL Doctoral Thesis Award in Microsystems & Microelectronics – EDMI 2026',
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
  inLanguage: ['sr-Latn', 'sr-Cyrl', 'ru'],
  articleSection: 'Vesti',
  genre: 'Nauka i obrazovanje',
  isAccessibleForFree: true,
  about: [
    {
      '@type': 'Person',
      name: 'Helena Miljković',
      alternateName: ['Хелена Миљковић', 'Хелена Милькович'],
      award: 'EPFL Doctoral Thesis Award in Microsystems & Microelectronics – EDMI 2026',
    },
    {
      '@type': 'CollegeOrUniversity',
      name: 'École polytechnique fédérale de Lausanne (EPFL)',
      alternateName: [
        'Švajcarski federalni institut za tehnologiju u Lozani',
        'Федеральная политехническая школа Лозанны',
      ],
      url: 'https://www.epfl.ch/',
      location: {
        '@type': 'Place',
        name: 'Lozana, Švajcarska',
      },
    },
    {
      '@type': 'Person',
      name: 'Aleksandra Radenović',
      alternateName: ['Александра Раденовић', 'Александра Раденович'],
    },
    {
      '@type': 'CreativeWork',
      name: 'Scanning ion-conductance spectroscopy and force microscopy of biomolecules',
      genre: 'Doktorska disertacija',
      author: {
        '@type': 'Person',
        name: 'Helena Miljković',
      },
      dateCreated: '2026',
    },
  ],
  keywords: [
    'Helena Miljković',
    'EPFL',
    'EDMI 2026',
    'Lozana',
    'doktorska disertacija',
    'mikroelektronika',
    'nanotehnologija',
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
