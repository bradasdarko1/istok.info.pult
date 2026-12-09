import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'razgovori-u-istoku-008-miladin-sevarlic'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/miladin-sevarlic.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const YOUTUBE_VIDEO_ID = 'Bj1Hf1UiiU0'
const YOUTUBE_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`
const YOUTUBE_THUMBNAIL = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`
const PUBLISHED_AT = '2026-12-08'
// Proveriti stvarni datum objave videa na YouTube-u.
const VIDEO_UPLOAD_DATE = '2026-12-08'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: 'Razgovori u Istoku sa Miladinom Ševarlićem - epizoda 008: Istina o hrani koju jedemo',
  description: 'Prof. dr Miladin Ševarlić govori o kvalitetu hrane, uvozu mesa i mleka, GMO, prehrambenom suverenitetu, srpskoj poljoprivredi, zadrugarstvu i budućnosti sela.',
  image: IMAGE_PATH,
  publishedAt: PUBLISHED_AT,
  modifiedAt: PUBLISHED_AT,
  author: 'Istok Info Pult',
}

const keywords = [
  'Miladin Ševarlić',
  'Miladin Sevarlic',
  'Миладин Шеварлић',
  'Миладин Шеварлич',
  'prof. dr Miladin Ševarlić',
  'Miladin Ševarlić intervju',
  'Miladin Ševarlić podkast',
  'Миладин Шеварлић интервју',
  'Миладин Шеварлич интервью',
  'Razgovori u Istoku',
  'Razgovori u Istoku 008',
  'Разговори у Истоку',
  'Разговоры в Истоке',
  'Istok Info Pult',
  'Исток Инфо Пулт',
  'Istina o hrani koju jedemo',
  'Истина о храни коју једемо',
  'Правда о пище, которую мы едим',
  'srpska poljoprivreda',
  'српска пољопривреда',
  'сербское сельское хозяйство',
  'agroekonomija',
  'агроекономија',
  'агроэкономика',
  'prehrambeni suverenitet',
  'прехрамбени суверенитет',
  'продовольственный суверенитет',
  'kvalitet hrane',
  'квалитет хране',
  'качество продуктов питания',
  'uvoz hrane',
  'увоз хране',
  'импорт продовольствия',
  'uvoz mesa i mleka',
  'увоз меса и млека',
  'импорт мяса и молока',
  'aflatoksin u mleku',
  'афлатоксин у млеку',
  'афлатоксин в молоке',
  'palmino ulje',
  'палмино уље',
  'пальмовое масло',
  'GMO',
  'ГМО',
  'bioinženjering',
  'биоинжењеринг',
  'биоинженерия',
  'stočarstvo',
  'сточарство',
  'животноводство',
  'zemljoradničke zadruge',
  'земљорадничке задруге',
  'сельскохозяйственные кооперативы',
  'agrarna politika',
  'аграрна политика',
  'аграрная политика',
  'srpsko selo',
  'српско село',
  'сербское село',
  'poljoprivredne subvencije',
  'пољопривредне субвенције',
  'сельскохозяйственные субсидии',
  'komasacija',
  'комасација',
  'консолидация земель',
  'navodnjavanje',
  'наводњавање',
  'орошение',
  'javni dug Srbije',
  'јавни дуг Србије',
  'государственный долг Сербии',
  'pčelarstvo i pesticidi',
  'пчеларство и пестициди',
  'пчеловодство и пестициды',
  'Jasenovac',
  'Јасеновац',
  'Ясеновац',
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
        alt: 'Miladin Ševarlić — Razgovori u Istoku, epizoda 008',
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
      name: 'Miladin Ševarlić',
      alternateName: ['Миладин Шеварлић', 'Миладин Шеварлич', 'Miladin Sevarlic'],
      description: 'Agroekonomista, univerzitetski profesor u penziji, počasni predsednik Društva agrarnih ekonomista Srbije i narodni poslanik u 11. sazivu Narodne skupštine Republike Srbije.',
    },
    {
      '@type': 'Thing',
      name: 'Srpska poljoprivreda i prehrambeni suverenitet',
    },
    {
      '@type': 'Thing',
      name: 'Kvalitet hrane i uvoz prehrambenih proizvoda',
    },
    {
      '@type': 'Thing',
      name: 'Aflatoksin u mleku i deklarisanje proizvoda od palminog ulja',
    },
    {
      '@type': 'Thing',
      name: 'GMO i bioinženjering',
    },
    {
      '@type': 'Thing',
      name: 'Stočarstvo i zemljoradničko zadrugarstvo',
    },
    {
      '@type': 'Thing',
      name: 'Agrarna politika, komasacija, navodnjavanje i subvencije',
    },
    {
      '@type': 'Thing',
      name: 'Budućnost srpskog sela i demografska bezbednost',
    },
    {
      '@type': 'Thing',
      name: 'Javni dug Srbije i politički sistem',
    },
    {
      '@type': 'Thing',
      name: 'Zaštita pčelarstva od pesticida',
    },
    {
      '@type': 'Thing',
      name: 'Monografije i istorijsko pamćenje',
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
