import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = '35-godina-od-zlocina-u-paulin-dvoru'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/paulin-dvor.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const HEADLINE =
  '35 GODINA OD ZLOČINA U PAULIN DVORU – SEĆANJE NA 19 NEVINO STRADALIH CIVILA'

const IMAGE_ALT =
  'AI ilustracija spomenika žrtvama ratnog zločina u Paulin Dvoru, sa cvećem, svećama i srpskom trobojkom'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: `${HEADLINE} | Istok Info Pult`,
  description:
    'Navršava se 35 godina od ratnog zločina u Paulin Dvoru kod Osijeka, počinjenog 11. decembra 1991. godine. Sećanje na 19 stradalih civila – 18 Srba i jednog Mađara. Godišnjica zločina, sudski epilog, pitanje komandne odgovornosti i očuvanje kulture sećanja.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-11',
  modifiedAt: '2026-12-11',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

const keywords = [
  // Srpski – latinica
  'Paulin Dvor',
  'Zločin u Paulin Dvoru',
  'Paulin Dvor 1991',
  'Paulin Dvor 2026',
  '11. decembar 1991',
  '11. decembar 2026',
  '35 godina od zločina u Paulin Dvoru',
  'Godišnjica zločina u Paulin Dvoru',
  'Ratni zločin u Paulin Dvoru',
  'Stradanje civila u Paulin Dvoru',
  'Žrtve Paulin Dvora',
  '19 civilnih žrtava',
  'Stradanje Srba u Hrvatskoj',
  'Srbi u Hrvatskoj',
  'Ratni zločini nad civilima',
  'Rat u Hrvatskoj 1991',
  'Osijek',
  'Slavonija',
  'Čepin',
  'Gospić',
  'Rizvanuša',
  '130. brigada Hrvatske vojske',
  'Komandna odgovornost',
  'Prikrivanje ratnih zločina',
  'Haški tribunal',
  'Nikola Ivanković',
  'Enes Viteškić',
  'Milka Lapčević',
  'Porodica Katić',
  'Veritas',
  'Kultura sećanja',
  'Istorijsko pamćenje',
  'Spomenik žrtvama u Paulin Dvoru',
  'Sećanje na nevine žrtve',
  'Da se ne zaboravi',

  // Srpski – ćirilica
  'Паулин Двор',
  'Злочин у Паулин Двору',
  'Паулин Двор 1991',
  'Паулин Двор 2026',
  '11. децембар 1991',
  '11. децембар 2026',
  '35 година од злочина у Паулин Двору',
  'Годишњица злочина у Паулин Двору',
  'Ратни злочин у Паулин Двору',
  'Страдање цивила у Паулин Двору',
  'Жртве Паулин Двора',
  '19 цивилних жртава',
  'Страдање Срба у Хрватској',
  'Срби у Хрватској',
  'Ратни злочини над цивилима',
  'Рат у Хрватској 1991',
  'Осијек',
  'Славонија',
  'Чепин',
  'Госпић',
  'Ризвануша',
  '130. бригада Хрватске војске',
  'Командна одговорност',
  'Прикривање ратних злочина',
  'Хашки трибунал',
  'Никола Иванковић',
  'Енес Витешкић',
  'Милка Лапчевић',
  'Породица Катић',
  'Веритас',
  'Култура сећања',
  'Историјско памћење',
  'Споменик жртвама у Паулин Двору',
  'Сећање на невине жртве',
  'Да се не заборави',

  // Ruski
  'Паулин-Двор',
  'Паулин Двор',
  'Преступление в Паулин-Дворе',
  'Паулин-Двор 1991',
  'Паулин-Двор 2026',
  '11 декабря 1991 года',
  '11 декабря 2026 года',
  '35 лет со дня преступления в Паулин-Дворе',
  'Годовщина преступления в Паулин-Дворе',
  'Военное преступление в Паулин-Дворе',
  'Жертвы Паулин-Двора',
  '19 погибших мирных жителей',
  'Гибель сербского мирного населения',
  'Сербы в Хорватии',
  'Военные преступления против мирного населения',
  'Война в Хорватии 1991 года',
  'Осиек',
  'Славония',
  'Чепин',
  'Госпич',
  'Ризвануша',
  '130-я бригада хорватской армии',
  'Командная ответственность',
  'Сокрытие военных преступлений',
  'Гаагский трибунал',
  'Никола Иванкович',
  'Энес Витешкич',
  'Милка Лапчевич',
  'Семья Катич',
  'Веритас',
  'Культура памяти',
  'Историческая память',
  'Мемориал в Паулин-Дворе',
  'Память о невинных жертвах',

  // Međunarodni pojmovi
  'Paulin Dvor massacre',
  'Paulin Dvor war crime',
  'Paulin Dvor 1991',
  'Paulin Dvor 35th anniversary',
  'December 11 1991',
  'Paulin Dvor memorial',
  'Victims of Paulin Dvor',
  'Serbian civilians in Croatia',
  'Civilian victims of war',
  'Croatian War of Independence',
  'Osijek Croatia',
  'Slavonia',
  'Command responsibility',
  'War crimes accountability',
  'ICTY',
  'Historical remembrance',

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
    'Godišnjica ratnog zločina u Paulin Dvoru kod Osijeka – sećanje na civilne žrtve 11. decembra 1991. godine',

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

  genre: 'Istorija, ratni zločini, godišnjice i kultura sećanja',

  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Event',
      name: 'Zločin u Paulin Dvoru',
      alternateName: [
        'Злочин у Паулин Двору',
        'Преступление в Паулин-Дворе',
        'Paulin Dvor massacre',
      ],
      startDate: '1991-12-11',
      location: {
        '@type': 'Place',
        name: 'Paulin Dvor',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Paulin Dvor',
          addressCountry: 'HR',
        },
      },
      description:
        'Ratni zločin nad civilnim stanovništvom u Paulin Dvoru kod Osijeka 11. decembra 1991. godine.',
    },
    {
      '@type': 'Thing',
      name: 'Civilne žrtve rata',
      alternateName: [
        'Цивилне жртве рата',
        'Мирные жертвы войны',
        'Civilian victims of war',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Komandna odgovornost',
      alternateName: [
        'Командна одговорност',
        'Командная ответственность',
        'Command responsibility',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Kultura sećanja',
      alternateName: [
        'Култура сећања',
        'Культура памяти',
        'Culture of remembrance',
      ],
    },
    {
      '@type': 'Place',
      name: 'Spomenik žrtvama u Paulin Dvoru',
      alternateName: [
        'Споменик жртвама у Паулин Двору',
        'Мемориал в Паулин-Дворе',
        'Paulin Dvor memorial',
      ],
    },
  ],

  mentions: [
    {
      '@type': 'Place',
      name: 'Paulin Dvor',
      alternateName: ['Паулин Двор', 'Паулин-Двор'],
    },
    {
      '@type': 'City',
      name: 'Osijek',
      alternateName: ['Осијек', 'Осиек'],
    },
    {
      '@type': 'Country',
      name: 'Hrvatska',
      alternateName: ['Хрватска', 'Хорватия', 'Croatia'],
    },
    {
      '@type': 'Organization',
      name: 'Dokumentaciono-informacioni centar Veritas',
      alternateName: [
        'Документационо-информациони центар Веритас',
        'Документационно-информационный центр Веритас',
        'Documentation and Information Center Veritas',
      ],
    },
    {
      '@type': 'Organization',
      name: 'Međunarodni krivični tribunal za bivšu Jugoslaviju',
      alternateName: [
        'Хашки трибунал',
        'Международный трибунал по бывшей Югославии',
        'International Criminal Tribunal for the former Yugoslavia',
        'ICTY',
      ],
    },
    {
      '@type': 'Place',
      name: 'Rizvanuša',
      alternateName: ['Ризвануша'],
    },
    {
      '@type': 'Person',
      name: 'Milka Lapčević',
      alternateName: ['Милка Лапчевић', 'Милка Лапчевич'],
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
