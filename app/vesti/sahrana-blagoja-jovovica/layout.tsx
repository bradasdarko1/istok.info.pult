import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'sahrana-blagoja-jovovica'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/sahrana-blagoja-jovovica.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

// =====================================
// ARTICLE SEO
// =====================================
const article = {
  slug: SLUG,
  title: 'Sahrana Blagoja Jovovića – poziv na odavanje poslednje počasti | Istok Info Pult',
  description:
    'Posmrtni ostaci Blagoja Jovovića vraćeni su u otadžbinu. Sahrana će biti održana u subotu, 12. decembra 2026. godine, u 12 časova na Novom groblju u Beogradu, kod Crkve Svetog Nikole.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-07',
  modifiedAt: '2026-12-07',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

export const metadata: Metadata = {
  ...seo.metadata,
  keywords: [
    // Srpski – latinica
    'Blagoje Jovović',
    'sahrana Blagoja Jovovića',
    'posmrtni ostaci Blagoja Jovovića',
    'povratak u otadžbinu',
    'Marija Jovović',
    'Novo groblje Beograd',
    'Crkva Svetog Nikole',
    '12. decembar 2026',
    'Ante Pavelić',
    'atentat na Antu Pavelića',
    '1957. godina',
    'odavanje poslednje počasti',
    'srpska istorija',
    'kultura sećanja',

    // Srpski – ćirilica
    'Благоје Јововић',
    'сахрана Благоја Јововића',
    'посмртни остаци Благоја Јововића',
    'повратак у отаџбину',
    'Марија Јововић',
    'Ново гробље Београд',
    'Црква Светог Николе',
    '12. децембар 2026',
    'Анте Павелић',
    'атентат на Анту Павелића',
    'одавање последње почасти',
    'српска историја',
    'култура сећања',

    // Ruski
    'Благой Йовович',
    'похороны Благоя Йововича',
    'останки Благоя Йововича',
    'возвращение на родину',
    'Мария Йовович',
    'Новое кладбище Белграда',
    'храм Святителя Николая',
    '12 декабря 2026 года',
    'Анте Павелич',
    'покушение на Анте Павелича',
    'история Сербии',
    'историческая память',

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
        alt: 'Najava sahrane Blagoja Jovovića – portret, zastava Srbije i informacije o mestu i vremenu sahrane',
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
  headline:
    'Sahrana Blagoja Jovovića – poziv na odavanje poslednje počasti',
  alternativeHeadline:
    'Posmrtni ostaci Blagoja Jovovića vraćeni u otadžbinu – sahrana 12. decembra na Novom groblju u Beogradu',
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
  genre: 'Društvo i istorija',
  isAccessibleForFree: true,
  about: [
    {
      '@type': 'Person',
      name: 'Blagoje Jovović',
      alternateName: [
        'Благоје Јововић',
        'Благой Йовович',
      ],
    },
    {
      '@type': 'Event',
      name: 'Sahrana Blagoja Jovovića',
      alternateName: [
        'Сахрана Благоја Јововића',
        'Похороны Благоя Йововича',
      ],
      startDate: '2026-12-12T12:00:00+01:00',
      location: {
        '@type': 'Place',
        name: 'Novo groblje – Crkva Svetog Nikole',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Beograd',
          addressCountry: 'RS',
        },
      },
    },
    {
      '@type': 'Place',
      name: 'Novo groblje u Beogradu',
      alternateName: [
        'Ново гробље у Београду',
        'Новое кладбище Белграда',
      ],
    },
  ],
  keywords: [
    'Blagoje Jovović',
    'sahrana Blagoja Jovovića',
    'posmrtni ostaci Blagoja Jovovića',
    'Novo groblje Beograd',
    'Crkva Svetog Nikole',
    '12. decembar 2026',
    'Ante Pavelić',
    'srpska istorija',
    'kultura sećanja',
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