import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = '100-godina-od-rodjenja-steve-zigona'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/stevo-zigon.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const HEADLINE =
  'Vek od rođenja velikana – u Beogradu obeleženo 100 godina od rođenja Steve Žigona'
const IMAGE_ALT =
  'Stevo Žigon – 100 godina od rođenja, Narodno pozorište i Jugoslovenska kinoteka u Beogradu'

// =====================================
// ARTICLE SEO
// =====================================
const article = {
  slug: SLUG,
  title: `${HEADLINE} | Istok Info Pult`,
  description:
    'U Beogradu je 8. decembra 2026. obeleženo 100 godina od rođenja Steve Žigona, velikana srpskog i jugoslovenskog glumišta. Ekipa Istok Info Pulta prisustvovala je svečanostima u Muzeju Narodnog pozorišta i Jugoslovenskoj kinoteci. Pročitajte više o umetničkom nasleđu Steve Žigona, doprinosu Ivane Žigon i pogledajte foto-galeriju. Video-reportaža uskoro na našem YouTube kanalu.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-11',
  modifiedAt: '2026-12-11',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

const keywords = [
  // Srpski – latinica
  'Stevo Žigon',
  'Steva Žigon',
  '100 godina od rođenja Steve Žigona',
  'stogodišnjica rođenja Steve Žigona',
  'vek od rođenja Steve Žigona',
  'jubilej Steve Žigona',
  'Ivana Žigon',
  'Tako je govorio Žigon',
  'Narodno pozorište u Beogradu',
  'Muzej Narodnog pozorišta',
  'Jugoslovenska kinoteka',
  'izložba o Stevi Žigonu',
  'Lordan Zafranović',
  'Jelisaveta Karađorđević',
  'srpsko glumište',
  'jugoslovensko glumište',
  'srpski glumci',
  'pozorišna režija',
  'srpsko pozorište',
  'jugoslovenski film',
  'filmska umetnost',
  'kulturno nasleđe',
  'srpsko-ruske kulturne veze',
  'ruska književnost',
  'Mali teatar u Moskvi',
  'Boljšoj dramski teatar',
  'kultura Beograd',
  '8. decembar 2026',
  'foto-galerija',
  'video-reportaža',
  'YouTube Istok Info Pult',

  // Srpski – ćirilica
  'Стево Жигон',
  'Стева Жигон',
  '100 година од рођења Стеве Жигона',
  'стогодишњица рођења Стеве Жигона',
  'век од рођења Стеве Жигона',
  'јубилеј Стеве Жигона',
  'Ивана Жигон',
  'Тако је говорио Жигон',
  'Народно позориште у Београду',
  'Музеј Народног позоришта',
  'Југословенска кинотека',
  'изложба о Стеви Жигону',
  'Лордан Зафрановић',
  'Јелисавета Карађорђевић',
  'српско глумиште',
  'југословенско глумиште',
  'српски глумци',
  'позоришна режија',
  'српско позориште',
  'југословенски филм',
  'филмска уметност',
  'културно наслеђе',
  'српско-руске културне везе',
  'руска књижевност',
  'Мали театар у Москви',
  'Бољшој драмски театар',
  'култура Београд',
  '8. децембар 2026',
  'фото-галерија',
  'видео-репортажа',

  // Ruski
  'Стево Жигон',
  '100-летие Стево Жигона',
  'столетие со дня рождения Стево Жигона',
  'юбилей Стево Жигона',
  'Ивана Жигон',
  'Так говорил Жигон',
  'Национальный театр в Белграде',
  'Музей Национального театра в Белграде',
  'Югославская кинотека',
  'выставка о Стево Жигоне',
  'Лордан Зафранович',
  'Елизавета Карагеоргиевич',
  'сербский театр',
  'сербские актёры',
  'югославский кинематограф',
  'театральное искусство',
  'культурное наследие',
  'сербско-русские культурные связи',
  'русская литература',
  'Малый театр в Москве',
  'Большой драматический театр',
  'культурная жизнь Белграда',
  '8 декабря 2026 года',
  'фотогалерея',
  'видеорепортаж',

  // Međunarodni pojmovi
  'Stevo Zigon',
  'Stevo Žigon centenary',
  'Ivana Zigon',
  'National Theatre in Belgrade',
  'Yugoslav Film Archive',
  'Serbian theatre',
  'Yugoslav cinema',
  'Serbian Russian cultural relations',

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
    '100 godina od rođenja Steve Žigona – veče za pamćenje u Beogradu',
  description: article.description,

  image: [
    {
      '@type': 'ImageObject',
      url: IMAGE_URL,
    },
    ...Array.from({ length: 5 }, (_, index) => ({
      '@type': 'ImageObject',
      url: `${SITE_URL}/static/images/stevo-zigon/${index + 1}.jpg`,
    })),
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
  genre: 'Kultura, pozorište, film i kulturno nasleđe',
  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Person',
      name: 'Stevo Žigon',
      alternateName: ['Стево Жигон', 'Stevo Zigon'],
      birthDate: '1926-12-08',
      jobTitle: 'Glumac i pozorišni reditelj',
    },
    {
      '@type': 'Person',
      name: 'Ivana Žigon',
      alternateName: ['Ивана Жигон', 'Ivana Zigon'],
      jobTitle: 'Glumica',
    },
    {
      '@type': 'Event',
      name: 'Obeležavanje stogodišnjice rođenja Steve Žigona',
      alternateName: [
        'Обележавање стогодишњице рођења Стеве Жигона',
        'Празднование столетия со дня рождения Стево Жигона',
      ],
      description:
        'Obeležavanje jubileja u Beogradu, uz izložbe posvećene životu, pozorišnom i filmskom stvaralaštvu Steve Žigona.',
      startDate: '2026-12-08',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: [
        {
          '@type': 'Place',
          name: 'Muzej Narodnog pozorišta u Beogradu',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Beograd',
            addressCountry: 'RS',
          },
        },
        {
          '@type': 'Place',
          name: 'Jugoslovenska kinoteka',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Beograd',
            addressCountry: 'RS',
          },
        },
      ],
    },
    {
      '@type': 'Book',
      name: 'Tako je govorio Žigon',
      alternateName: ['Тако је говорио Жигон', 'Так говорил Жигон'],
    },
    {
      '@type': 'Thing',
      name: 'Srpsko-ruske kulturne veze',
      alternateName: [
        'Српско-руске културне везе',
        'Сербско-русские культурные связи',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Kulturno nasleđe Steve Žigona',
      alternateName: [
        'Културно наслеђе Стеве Жигона',
        'Творческое наследие Стево Жигона',
      ],
    },
  ],

  mentions: [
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
      name: 'Narodno pozorište u Beogradu',
      alternateName: ['Народно позориште у Београду', 'Национальный театр в Белграде'],
    },
    {
      '@type': 'Organization',
      name: 'Jugoslovenska kinoteka',
      alternateName: ['Југословенска кинотека', 'Югославская кинотека'],
    },
    {
      '@type': 'Person',
      name: 'Lordan Zafranović',
    },
    {
      '@type': 'Person',
      name: 'Jelisaveta Karađorđević',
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
