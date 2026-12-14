import type { Metadata } from 'next'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'duhovni-razgovor-sa-ocem-simeonom-krsna-slava'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/krsna-slava.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const YOUTUBE_VIDEO_ID = 'BSCaUmDRL88'
const YOUTUBE_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`
const YOUTUBE_THUMBNAIL = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title:
    'Duhovni razgovor sa ocem Simeonom Rukumijskim: Sve o krsnoj slavi i pripremi',
  description:
    'Otac Simeon Rukumijski govori o nastanku, duhovnom značaju i pravilnom obeležavanju krsne slave, pripremi slavskog kolača, žita, sveće i vina, posnoj i mrsnoj slavi, ulozi domaćina i očuvanju srpske pravoslavne tradicije.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-11',
  modifiedAt: '2026-12-11',
  author: 'Istok Info Pult',
}

// =====================================
// METADATA
// =====================================

const seo = createArticleSeo(article)

export const metadata: Metadata = {
  ...seo.metadata,

  keywords: [
    'Duhovni razgovori',
    'Духовни разговори',
    'Духовные беседы',
    'otac Simeon Rukumijski',
    'Отац Симеон Рукумијски',
    'Отец Симеон Рукумийский',
    'arhimandrit Simeon',
    'архимандрит Симеон',
    'manastir Rukumija',
    'манастир Рукумија',
    'монастырь Рукумия',
    'krsna slava',
    'крсна слава',
    'крестная слава',
    'Крсна слава у Србов',
    'сербская православная традиция',
    'krsno ime',
    'крсно име',
    'nastanak krsne slave',
    'настанак крсне славе',
    'istorija krsne slave',
    'priprema krsne slave',
    'припрема крсне славе',
    'kako se slavi krsna slava',
    'како се слави крсна слава',
    'pravoslavna krsna slava',
    'srpska krsna slava',
    'srpski pravoslavni običaji',
    'српски православни обичаји',
    'slavski kolač',
    'славски колач',
    'славский хлеб',
    'slavsko žito',
    'славско жито',
    'коливо',
    'panaija',
    'панаија',
    'slavska sveća',
    'славска свећа',
    'slavska ikona',
    'slavska vodica',
    'osvećenje slavske vodice',
    'lomljenje slavskog kolača',
    'ломљење славског колача',
    'Slavarica',
    'Славарица',
    'dizanje slave',
    'dvorenje slave',
    'posna slava',
    'посна слава',
    'mrsna slava',
    'мрсна слава',
    'Božićni post',
    'Божићни пост',
    'Рождественский пост',
    'Sveti arhangel Mihailo',
    'Свети архангел Михаило',
    'Архангел Михаил',
    'Aranđelovdan',
    'Аранђеловдан',
    'pravoslavlje',
    'православље',
    'православие',
    'pravoslavna vera',
    'православная вера',
    'duhovna priprema',
    'duhovni život',
    'molitva',
    'akathist',
    'akatist',
    'акатист',
    'brojanica',
    'pravoslavni podkast',
    'duhovni podkast',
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
    images: [
      {
        url: IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Otac Simeon Rukumijski — Duhovni razgovori: Sve o krsnoj slavi i pripremi',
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

  inLanguage: ['sr', 'ru'],
  articleSection: 'Duhovni razgovori',

  about: [
    {
      '@type': 'Person',
      name: 'Otac Simeon Rukumijski',
      alternateName: [
        'Отац Симеон Рукумијски',
        'Отец Симеон Рукумийский',
      ],
    },
    {
      '@type': 'Place',
      name: 'Manastir Rukumija',
      alternateName: [
        'Манастир Рукумија',
        'Монастырь Рукумия',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Krsna slava',
      alternateName: [
        'Крсна слава',
        'Крестная слава',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Srpska pravoslavna tradicija',
    },
    {
      '@type': 'Thing',
      name: 'Nastanak i duhovni značaj krsne slave',
    },
    {
      '@type': 'Thing',
      name: 'Priprema i obeležavanje krsne slave',
    },
    {
      '@type': 'Thing',
      name: 'Slavski kolač, žito, sveća i vino',
    },
    {
      '@type': 'Thing',
      name: 'Posna i mrsna slava',
    },
    {
      '@type': 'Thing',
      name: 'Božićni post',
    },
    {
      '@type': 'Thing',
      name: 'Duhovna priprema, molitva i akatisti',
    },
    {
      '@type': 'Thing',
      name: 'Slavarica i narodni slavski običaji',
    },
    {
      '@type': 'Thing',
      name: 'Sveti arhangel Mihailo',
    },
  ],

  keywords: [
    'Duhovni razgovori',
    'Otac Simeon Rukumijski',
    'Manastir Rukumija',
    'Krsna slava',
    'Krsno ime',
    'Priprema krsne slave',
    'Slavski kolač',
    'Slavsko žito',
    'Slavska sveća',
    'Slavarica',
    'Posna slava',
    'Mrsna slava',
    'Božićni post',
    'Pravoslavna vera',
    'Srpska pravoslavna tradicija',
    'Sveti arhangel Mihailo',
    'Istok Info Pult',
  ],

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

  name:
    'Duhovni razgovor sa ocem Simeonom Rukumijskim: Sve o krsnoj slavi i pripremi',

  description: article.description,

  thumbnailUrl: [
    IMAGE_URL,
    YOUTUBE_THUMBNAIL,
  ],

  // Dodati uploadDate nakon provere
  // stvarnog datuma objavljivanja videa na YouTube-u.

  url: YOUTUBE_URL,
  embedUrl: `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`,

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
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(newsArticleJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {children}
    </>
  )
}