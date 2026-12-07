
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'balkanski-diplomata-most-izmedju-rusije-i-balkana'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/balkanski-diplomata.jpg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

// =====================================
// ARTICLE SEO
// =====================================
const article = {
  slug: SLUG,
  title:
    'Balkanski diplomata – most između Rusije i Balkana | Istok Info Pult',
  description:
    'Međunarodni časopis „Balkanski diplomata“, osnovan 2023. godine, povezuje Rusiju i Balkan kroz diplomatiju, privredu, nauku i kulturu. Časopis na ruskom, srpskom i engleskom jeziku biće dostupan i u Istok klubu, na adresi Maksima Gorkog 2a u Novom Sadu.',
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
    'Balkanski diplomata',
    'časopis Balkanski diplomata',
    'Balkanski poslovni klub',
    'Balkanski diplomata Novi Sad',
    'Istok klub',
    'Istok klub Novi Sad',
    'Maksima Gorkog 2a',
    'Rusko-balkanski dijalog',
    'Rusko-balkanski centar za poslovnu saradnju i kulturu',
    'Jevgenij Viktorovič Osenkov',
    'Pavel Anatoljevič Bušujev',
    'rusko-srpski odnosi',
    'rusko-balkanska saradnja',
    'Rusija i Balkan',
    'Srbija i Rusija',
    'Republika Srpska',
    'međunarodni časopis',
    'međunarodna saradnja',
    'diplomatija',
    'kulturna saradnja',
    'poslovna saradnja',
    'ruski mediji u Srbiji',
    'Sankt Peterburg',
    'Međunarodni ekonomski forum',
    'Novi Sad',
    'Beograd',
    'Niš',
    'Banja Luka',
    'Istočno Sarajevo',

    // Srpski – ćirilica
    'Балкански дипломата',
    'часопис Балкански дипломата',
    'Балкански пословни клуб',
    'Балкански дипломата Нови Сад',
    'Исток клуб',
    'Исток клуб Нови Сад',
    'Максима Горког 2а',
    'Руско-балкански дијалог',
    'Руско-балкански центар за пословну сарадњу и културу',
    'Јевгениј Викторович Осенков',
    'Павел Анатољевич Бушујев',
    'руско-српски односи',
    'руско-балканска сарадња',
    'Русија и Балкан',
    'Србија и Русија',
    'Република Српска',
    'међународни часопис',
    'међународна сарадња',
    'дипломатија',
    'културна сарадња',
    'пословна сарадња',
    'руски медији у Србији',
    'Санкт Петербург',
    'Међународни економски форум',
    'Нови Сад',
    'Београд',
    'Ниш',
    'Бања Лука',
    'Источно Сарајево',

    // Ruski
    'Балканский дипломат',
    'журнал Балканский дипломат',
    'Балканский деловой клуб',
    'Балканский дипломат в Нови-Саде',
    'клуб Исток',
    'клуб Исток Нови-Сад',
    'улица Максима Горького 2а',
    'Российско-Балканский диалог',
    'Российско-Балканский центр делового сотрудничества и культуры',
    'Евгений Викторович Осенков',
    'Павел Анатольевич Бушуев',
    'российско-сербские отношения',
    'российско-балканское сотрудничество',
    'Россия и Балканы',
    'Россия и Сербия',
    'Республика Сербская',
    'международный журнал',
    'международное сотрудничество',
    'дипломатия',
    'культурное сотрудничество',
    'деловое сотрудничество',
    'российские СМИ в Сербии',
    'Санкт-Петербург',
    'Петербургский международный экономический форум',
    'Нови-Сад',
    'Белград',
    'Ниш',
    'Баня-Лука',
    'Восточное Сараево',

    // Međunarodni pojmovi
    'Balkan Diplomat',
    'Balkan Business Club',
    'Russia and Balkans',
    'Russian Serbian cooperation',
    'Istok Club Novi Sad',
    'balkanclub.business',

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
        alt: 'Balkanski diplomata – međunarodni časopis koji povezuje Rusiju i Balkan, dostupan u Istok klubu u Novom Sadu',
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
    'Balkanski diplomata – most između Rusije i Balkana',
  alternativeHeadline:
    'Međunarodni časopis „Balkanski diplomata“ na tri jezika dostupan i u novosadskom Istok klubu',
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
  genre: 'Mediji, kultura i međunarodna saradnja',
  isAccessibleForFree: true,
  about: [
    {
      '@type': 'Periodical',
      name: 'Balkanski diplomata',
      alternateName: [
        'Балкански дипломата',
        'Балканский дипломат',
        'Balkan Diplomat',
      ],
      description:
        'Međunarodni časopis osnovan 2023. godine, posvećen razvoju diplomatskih, poslovnih, naučnih, društvenih i kulturnih veza između Rusije i Balkana.',
      inLanguage: ['sr', 'ru', 'en'],
      editor: [
        {
          '@type': 'Person',
          name: 'Jevgenij Viktorovič Osenkov',
          alternateName: [
            'Јевгениј Викторович Осенков',
            'Евгений Викторович Осенков',
          ],
          jobTitle: 'Glavni urednik',
        },
        {
          '@type': 'Person',
          name: 'Pavel Anatoljevič Bušujev',
          alternateName: [
            'Павел Анатољевич Бушујев',
            'Павел Анатольевич Бушуев',
          ],
          jobTitle: 'Zamenik glavnog urednika',
        },
      ],
    },
    {
      '@type': 'Organization',
      name: 'Balkanski poslovni klub',
      alternateName: [
        'Балкански пословни клуб',
        'Балканский деловой клуб',
        'Balkan Business Club',
      ],
      url: 'https://balkanclub.business',
    },
    {
      '@type': 'Organization',
      name: 'Centar za međunarodnu saradnju „Rusko-balkanski dijalog“',
      alternateName: [
        'Центар за међународну сарадњу „Руско-балкански дијалог“',
        'Центр международного сотрудничества «Российско-Балканский диалог»',
      ],
    },
    {
      '@type': 'Organization',
      name: 'Rusko-balkanski centar za poslovnu saradnju i kulturu',
      alternateName: [
        'Руско-балкански центар за пословну сарадњу и културу',
        'Российско-Балканский центр делового сотрудничества и культуры',
      ],
    },
    {
      '@type': 'Place',
      name: 'Istok klub',
      alternateName: [
        'Исток клуб',
        'Клуб «Исток»',
        'Istok Club',
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Maksima Gorkog 2a',
        addressLocality: 'Novi Sad',
        postalCode: '21000',
        addressRegion: 'Vojvodina',
        addressCountry: 'RS',
      },
    },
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
      '@type': 'Country',
      name: 'Ruska Federacija',
      alternateName: [
        'Руска Федерација',
        'Российская Федерация',
        'Russian Federation',
      ],
    },
    {
      '@type': 'Place',
      name: 'Balkansko poluostrvo',
      alternateName: [
        'Балканско полуострво',
        'Балканский полуостров',
        'Balkan Peninsula',
      ],
    },
  ],
  mentions: [
    {
      '@type': 'City',
      name: 'Novi Sad',
    },
    {
      '@type': 'City',
      name: 'Beograd',
    },
    {
      '@type': 'City',
      name: 'Niš',
    },
    {
      '@type': 'City',
      name: 'Banja Luka',
    },
    {
      '@type': 'City',
      name: 'Istočno Sarajevo',
    },
    {
      '@type': 'Place',
      name: 'Republika Srpska',
    },
    {
      '@type': 'Country',
      name: 'Severna Makedonija',
    },
    {
      '@type': 'Country',
      name: 'Bugarska',
    },
    {
      '@type': 'Country',
      name: 'Crna Gora',
    },
    {
      '@type': 'City',
      name: 'Sankt Peterburg',
    },
  ],
  keywords: [
    'Balkanski diplomata',
    'Balkanski poslovni klub',
    'Istok klub',
    'Novi Sad',
    'Maksima Gorkog 2a',
    'Rusko-balkanski dijalog',
    'Jevgenij Viktorovič Osenkov',
    'Pavel Anatoljevič Bušujev',
    'Rusija i Balkan',
    'rusko-srpski odnosi',
    'rusko-balkanska saradnja',
    'međunarodni časopis',
    'diplomatija',
    'kultura',
    'privreda',
    'međunarodna saradnja',
    'Балканский дипломат',
    'Балканский деловой клуб',
    'российско-балканское сотрудничество',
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
