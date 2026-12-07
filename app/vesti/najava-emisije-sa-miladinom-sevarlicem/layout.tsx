
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'najava-emisije-sa-miladinom-sevarlicem'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/najava.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

// =====================================
// ARTICLE SEO
// =====================================
const article = {
  slug: SLUG,
  title:
    'Najava – Razgovori u Istoku sa prof. dr Miladinom Ševarlićem | Istok Info Pult',
  description:
    'Gost nove epizode emisije i podkasta „Razgovori u Istoku“ je prof. dr Miladin Ševarlić. Teme razgovora su budućnost srpske poljoprivrede, opstanak srpskog sela, GMO hrana, proizvodnja hrane, ekonomija i uticaj političkih odluka na razvoj poljoprivrede u Srbiji. Premijera emisije zakazana je za utorak, 8. decembar 2026. godine, u 18.00 časova, na zvaničnom YouTube kanalu Istok Info Pult.',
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
    'Miladin Ševarlić',
    'prof. dr Miladin Ševarlić',
    'profesor Miladin Ševarlić',
    'Miladin Ševarlić intervju',
    'Miladin Ševarlić podkast',
    'Razgovori u Istoku',
    'najava emisije',
    'srpska poljoprivreda',
    'budućnost srpske poljoprivrede',
    'srpsko selo',
    'budućnost srpskog sela',
    'opstanak srpskog sela',
    'srpski seljak',
    'poljoprivredni proizvođači',
    'poljoprivreda u Srbiji',
    'GMO',
    'GMO hrana',
    'genetski modifikovani organizmi',
    'proizvodnja hrane',
    'bezbednost hrane',
    'agrarna politika',
    'poljoprivredna politika',
    'poljoprivredni potencijali Srbije',
    'ekonomija Srbije',
    'razvoj poljoprivrede',
    'intervju',
    'podkast',
    'premijera emisije',
    '8. decembar 2026',
    'YouTube Istok Info Pult',

    // Srpski – ćirilica
    'Миладин Шеварлић',
    'проф. др Миладин Шеварлић',
    'професор Миладин Шеварлић',
    'Миладин Шеварлић интервју',
    'Миладин Шеварлић подкаст',
    'Разговори у Истоку',
    'најава емисије',
    'српска пољопривреда',
    'будућност српске пољопривреде',
    'српско село',
    'будућност српског села',
    'опстанак српског села',
    'српски сељак',
    'пољопривредни произвођачи',
    'пољопривреда у Србији',
    'ГМО',
    'ГМО храна',
    'генетски модификовани организми',
    'производња хране',
    'безбедност хране',
    'аграрна политика',
    'пољопривредна политика',
    'пољопривредни потенцијали Србије',
    'економија Србије',
    'развој пољопривреде',
    'интервју',
    'подкаст',
    'премијера емисије',
    '8. децембар 2026',

    // Ruski
    'Миладин Шеварлич',
    'профессор Миладин Шеварлич',
    'Миладин Шеварлич интервью',
    'Миладин Шеварлич подкаст',
    'Разговоры в Истоке',
    'Беседы в Истоке',
    'анонс передачи',
    'сельское хозяйство Сербии',
    'сербское сельское хозяйство',
    'будущее сельского хозяйства Сербии',
    'сербское село',
    'будущее сербского села',
    'сербские крестьяне',
    'сельскохозяйственные производители',
    'ГМО',
    'генетически модифицированные продукты',
    'генетически модифицированные организмы',
    'производство продуктов питания',
    'продовольственная безопасность',
    'аграрная политика',
    'сельскохозяйственная политика Сербии',
    'экономика Сербии',
    'развитие сельского хозяйства',
    'интервью',
    'подкаст',
    'премьера передачи',
    '8 декабря 2026 года',

    // Međunarodni pojmovi
    'Miladin Sevarlic',
    'Serbian agriculture',
    'Agriculture in Serbia',
    'GMO food',
    'Serbian agricultural policy',
    'Food production in Serbia',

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
        alt: 'Najava nove epizode emisije Razgovori u Istoku sa prof. dr Miladinom Ševarlićem – srpska poljoprivreda, GMO hrana i budućnost srpskog sela',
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
    'Najava – Razgovori u Istoku sa prof. dr Miladinom Ševarlićem',

  alternativeHeadline:
    'Budućnost srpske poljoprivrede, GMO hrana i opstanak srpskog sela – razgovor sa prof. dr Miladinom Ševarlićem',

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

  genre: 'Poljoprivreda, ekonomija, društvo i politika',

  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Person',
      name: 'Miladin Ševarlić',
      alternateName: [
        'Миладин Шеварлић',
        'Миладин Шеварлич',
        'Miladin Sevarlic',
      ],
      honorificPrefix: 'Prof. dr',
      jobTitle: 'Profesor',
    },

    {
      '@type': 'PodcastSeries',
      name: 'Razgovori u Istoku',
      alternateName: [
        'Разговори у Истоку',
        'Разговоры в Истоке',
      ],
      description:
        'Autorska emisija i podkast medijske platforme Istok Info Pult, posvećeni razgovorima o aktuelnim društvenim, političkim, ekonomskim, naučnim, kulturnim i istorijskim temama.',
      publisher: {
        '@type': 'Organization',
        name: 'Istok Info Pult',
        url: SITE_URL,
      },
    },

    {
      '@type': 'Event',
      name: 'Premijera emisije Razgovori u Istoku sa prof. dr Miladinom Ševarlićem',
      alternateName: [
        'Премијера емисије Разговори у Истоку са проф. др Миладином Шеварлићем',
        'Премьера передачи «Разговоры в Истоке» с профессором Миладином Шеварличем',
      ],
      description:
        'Premijera nove epizode emisije i podkasta „Razgovori u Istoku“, posvećene srpskoj poljoprivredi, GMO hrani, budućnosti srpskog sela, proizvodnji hrane i uticaju politike na razvoj poljoprivrede.',
      startDate: '2026-12-08T18:00:00+01:00',
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode:
        'https://schema.org/OnlineEventAttendanceMode',
      location: {
        '@type': 'VirtualLocation',
        name: 'Zvanični YouTube kanal Istok Info Pult',
      },
      organizer: {
        '@type': 'Organization',
        name: 'Istok Info Pult',
        url: SITE_URL,
      },
      performer: {
        '@type': 'Person',
        name: 'Miladin Ševarlić',
      },
      image: IMAGE_URL,
      isAccessibleForFree: true,
    },

    {
      '@type': 'Thing',
      name: 'Srpska poljoprivreda',
      alternateName: [
        'Српска пољопривреда',
        'Сербское сельское хозяйство',
        'Serbian agriculture',
      ],
    },

    {
      '@type': 'Thing',
      name: 'Genetski modifikovani organizmi',
      alternateName: [
        'Генетски модификовани организми',
        'Генетически модифицированные организмы',
        'GMO',
      ],
    },

    {
      '@type': 'Thing',
      name: 'Srpsko selo',
      alternateName: [
        'Српско село',
        'Сербское село',
      ],
    },

    {
      '@type': 'Thing',
      name: 'Agrarna politika',
      alternateName: [
        'Аграрна политика',
        'Аграрная политика',
        'Agricultural policy',
      ],
    },

    {
      '@type': 'Thing',
      name: 'Proizvodnja hrane',
      alternateName: [
        'Производња хране',
        'Производство продуктов питания',
        'Food production',
      ],
    },
  ],

  mentions: [
    {
      '@type': 'Country',
      name: 'Srbija',
      alternateName: [
        'Србија',
        'Сербия',
        'Serbia',
      ],
    },
    {
      '@type': 'Organization',
      name: 'Istok Info Pult',
      url: SITE_URL,
    },
  ],

  keywords: [
    'Miladin Ševarlić',
    'prof. dr Miladin Ševarlić',
    'Razgovori u Istoku',
    'najava emisije',
    'srpska poljoprivreda',
    'srpsko selo',
    'srpski seljak',
    'GMO hrana',
    'genetski modifikovani organizmi',
    'proizvodnja hrane',
    'agrarna politika',
    'poljoprivreda u Srbiji',
    'ekonomija Srbije',
    'budućnost srpske poljoprivrede',
    'intervju',
    'podkast',
    'premijera emisije',
    '8. decembar 2026',
    'Миладин Шеварлич',
    'Разговоры в Истоке',
    'Сельское хозяйство Сербии',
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
