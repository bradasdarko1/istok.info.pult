import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'razgovori-u-istoku-009-zeljko-curovic'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/zeljko-curovic.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const YOUTUBE_VIDEO_ID = 'rYNF5hGMVPw'
const YOUTUBE_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`
const YOUTUBE_THUMBNAIL = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`
const PUBLISHED_AT = '2026-12-14'
// Proveriti stvarni datum objave videa na YouTube-u.
const VIDEO_UPLOAD_DATE = '2026-12-14'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: 'Razgovori u Istoku sa Željkom Čurovićem - epizoda 009: Istina o srpskom identitetu u Crnoj Gori',
  description: 'Željko Čurović, narodni guslar, književnik i predsednik Saveza Srba poreklom iz Crne Gore u Beogradu, govori o srpskom identitetu, guslama, Srpskoj pravoslavnoj crkvi, jeziku, pismu, Mojkovačkoj bici i Njegoševom nasleđu.',
  image: IMAGE_PATH,
  publishedAt: PUBLISHED_AT,
  modifiedAt: PUBLISHED_AT,
  author: 'Istok Info Pult',
}

const keywords = [
  'Željko Čurović',
  'Zeljko Curovic',
  'Жељко Чуровић',
  'Желько Чурович',
  'Željko Čurović intervju',
  'Željko Čurović podkast',
  'Жељко Чуровић интервју',
  'Желько Чурович интервью',
  'Razgovori u Istoku',
  'Razgovori u Istoku 009',
  'Разговори у Истоку',
  'Разговоры в Истоке',
  'Istok Info Pult',
  'Исток Инфо Пулт',
  'Istina o srpskom identitetu u Crnoj Gori',
  'Истина о српском идентитету у Црној Гори',
  'Правда о сербской идентичности в Черногории',
  'Srbi u Crnoj Gori',
  'Срби у Црној Гори',
  'сербы в Черногории',
  'Srbija i Crna Gora',
  'Србија и Црна Гора',
  'Сербия и Черногория',
  'srpski nacionalni identitet',
  'српски национални идентитет',
  'сербская национальная идентичность',
  'Savez Srba poreklom iz Crne Gore',
  'Савез Срба пореклом из Црне Горе',
  'Союз сербов родом из Черногории',
  'narodni guslar',
  'народни гуслар',
  'народный гусляр',
  'srpske gusle',
  'српске гусле',
  'сербские гусле',
  'Srpska pravoslavna crkva',
  'Српска православна црква',
  'Сербская православная церковь',
  'srpski jezik i ćirilica',
  'српски језик и ћирилица',
  'сербский язык и кириллица',
  'nalaganje badnjaka',
  'налагање бадњака',
  'рождественские традиции сербов',
  'Bijelo Polje',
  'Бијело Поље',
  'Биело-Поле',
  'Beograd',
  'Београд',
  'Белград',
  'Mojkovačka bitka',
  'Мојковачка битка',
  'Мойковацкая битва',
  '110 godina Mojkovačke bitke',
  '110 година Мојковачке битке',
  '110-летие Мойковацкой битвы',
  'Njegoš',
  'Његош',
  'Негош',
  'Njegoševa zavetna kapela',
  'Његошева заветна капела',
  'заветная часовня Негоша',
  'Lovćen',
  'Ловћен',
  'Ловчен',
  'Crna Gora 1918',
  'Црна Гора 1918',
  'Черногория 1918',
  'istorijski događaji 1948',
  'историјски догађаји 1948',
  'исторические события 1948 года',
  'srpska kulturna baština',
  'српска културна баштина',
  'сербское культурное наследие',
  'istorijsko pamćenje',
  'историјско памћење',
  'историческая память',
]

// =====================================
// METADATA
// =====================================

const seo = createArticleSeo(article)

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
    title: article.title,
    description: article.description,
    images: [
      {
        url: IMAGE_URL,
        width: 1280,
        height: 720,
        alt: 'Željko Čurović — Razgovori u Istoku, epizoda 009',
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
// NEWS ARTICLE JSON-LD
// =====================================

const newsArticleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  '@id': `${ARTICLE_URL}#article`,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': ARTICLE_URL,
  },
  headline: article.title,
  description: article.description,
  image: [IMAGE_URL],
  datePublished: PUBLISHED_AT,
  dateModified: PUBLISHED_AT,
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
  inLanguage: ['sr', 'ru'],
  articleSection: 'Razgovori u Istoku',
  about: [
    {
      '@type': 'Person',
      name: 'Željko Čurović',
      alternateName: ['Жељко Чуровић', 'Желько Чурович', 'Zeljko Curovic'],
      description: 'Narodni guslar, književnik i predsednik Saveza Srba poreklom iz Crne Gore u Beogradu.',
    },
    {
      '@type': 'Organization',
      name: 'Savez Srba poreklom iz Crne Gore',
    },
    {
      '@type': 'Thing',
      name: 'Srpski nacionalni identitet u Crnoj Gori',
    },
    {
      '@type': 'Thing',
      name: 'Gusle i srpska kulturna tradicija',
    },
    {
      '@type': 'Organization',
      name: 'Srpska pravoslavna crkva',
    },
    {
      '@type': 'Thing',
      name: 'Srpski jezik, ćirilica i vera',
    },
    {
      '@type': 'Thing',
      name: 'Obnova javnog nalaganja badnjaka u Bijelom Polju 1988. godine',
    },
    {
      '@type': 'Thing',
      name: 'Društveno-političke prilike u Crnoj Gori tokom devedesetih',
    },
    {
      '@type': 'Thing',
      name: 'Mojkovačka bitka i obeležavanje 110 godina od bitke',
    },
    {
      '@type': 'Thing',
      name: 'Istorijski događaji iz 1918. i 1948. godine',
    },
    {
      '@type': 'Person',
      name: 'Petar II Petrović Njegoš',
    },
    {
      '@type': 'Thing',
      name: 'Njegoševo nasleđe i zavetna kapela na Lovćenu',
    },
  ],
  keywords,
  isAccessibleForFree: true,
  url: ARTICLE_URL,
  video: {
    '@id': `${ARTICLE_URL}#video`,
  },
}

// =====================================
// VIDEO OBJECT JSON-LD
// =====================================

const videoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  '@id': `${ARTICLE_URL}#video`,
  name: article.title,
  description: article.description,
  thumbnailUrl: [IMAGE_URL, YOUTUBE_THUMBNAIL],
  uploadDate: VIDEO_UPLOAD_DATE,
  url: YOUTUBE_URL,
  embedUrl: YOUTUBE_EMBED_URL,
  inLanguage: 'sr',
  isAccessibleForFree: true,
  publisher: {
    '@type': 'Organization',
    name: 'Istok Info Pult',
    url: SITE_URL,
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': ARTICLE_URL,
  },
}

// =====================================
// LAYOUT
// =====================================

export default function Layout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(newsArticleJsonLd).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoJsonLd).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

      {children}
    </>
  )
}
