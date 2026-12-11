
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'podsetnik-za-ispovest'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = '/static/images/podsetnik-za-ispovest-1.jpeg'
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`

const HEADLINE =
  'Podsetnik za ispovest – pokajanje kao put duhovne obnove'

const IMAGE_ALT =
  'Podsetnik za ispovest i svakodnevno ispovedanje grehova – Duhovno saće'

// =====================================
// ARTICLE SEO
// =====================================

const article = {
  slug: SLUG,
  title: `${HEADLINE} | Istok Info Pult`,
  description:
    'Podsetnik za ispovest kao pomoć pravoslavnim vernicima u pripremi za Svetu tajnu ispovesti tokom Božićnog posta. Pokajanje, molitva, praštanje, duhovno preispitivanje i svakodnevno ispovedanje grehova. Pročitajte kompletan podsetnik iz duhovnih listića „Duhovno saće“ i pripremite se za praznik Rođenja Hristovog.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-11',
  modifiedAt: '2026-12-11',
  author: 'Istok Info Pult',
}

const seo = createArticleSeo(article)

const keywords = [
  // Srpski – latinica
  'Podsetnik za ispovest',
  'Pravoslavna ispovest',
  'Sveta tajna ispovesti',
  'Sveta tajna pokajanja',
  'Priprema za ispovest',
  'Kako se pripremiti za ispovest',
  'Kako se ispovediti',
  'Šta ispovediti',
  'Ispovedanje grehova',
  'Svakodnevno ispovedanje grehova',
  'Molitva za ispovest',
  'Molitva pokajanja',
  'Molitva za oproštaj grehova',
  'Pokajanje',
  'Duhovna obnova',
  'Duhovno saće',
  'Rukumijski listići',
  'Božićni post',
  'Božićni post 2026',
  'Pravoslavni post',
  'Post i molitva',
  'Post i ispovest',
  'Pravoslavlje',
  'Pravoslavna vera',
  'Pravoslavne molitve',
  'Pravoslavno hrišćanstvo',
  'Srpska pravoslavna crkva',
  'SPC',
  'Duhovni život',
  'Duhovne pouke',
  'Duhovna priprema',
  'Preispitivanje savesti',
  'Praštanje',
  'Smirenje',
  'Oproštaj grehova',
  'Priprema za pričešće',
  'Sveto pričešće',
  'Rođenje Hristovo',
  'Gospod Isus Hristos',
  'Božić',
  'Jevanđelje',
  'Hrišćansko učenje',
  'Istok Info Pravoslavlje',

  // Srpski – ćirilica
  'Подсетник за исповест',
  'Православна исповест',
  'Света тајна исповести',
  'Света тајна покајања',
  'Припрема за исповест',
  'Како се припремити за исповест',
  'Како се исповедити',
  'Шта исповедити',
  'Исповедање грехова',
  'Свакодневно исповедање грехова',
  'Молитва за исповест',
  'Молитва покајања',
  'Молитва за опроштај грехова',
  'Покајање',
  'Духовна обнова',
  'Духовно саће',
  'Рукумијски листићи',
  'Божићни пост',
  'Божићни пост 2026',
  'Православни пост',
  'Пост и молитва',
  'Пост и исповест',
  'Православље',
  'Православна вера',
  'Православне молитве',
  'Православно хришћанство',
  'Српска православна црква',
  'СПЦ',
  'Духовни живот',
  'Духовне поуке',
  'Духовна припрема',
  'Преиспитивање савести',
  'Праштање',
  'Смирење',
  'Опроштај грехова',
  'Припрема за причешће',
  'Свето причешће',
  'Рођење Христово',
  'Господ Исус Христос',
  'Божић',
  'Јеванђеље',
  'Хришћанско учење',
  'Исток Инфо Православље',

  // Ruski
  'Памятка к исповеди',
  'Православная исповедь',
  'Таинство исповеди',
  'Таинство покаяния',
  'Подготовка к исповеди',
  'Как подготовиться к исповеди',
  'Как правильно исповедоваться',
  'Исповедание грехов',
  'Ежедневное исповедание грехов',
  'Молитва перед исповедью',
  'Покаянная молитва',
  'Молитва о прощении грехов',
  'Покаяние',
  'Духовное обновление',
  'Духовные соты',
  'Рождественский пост',
  'Рождественский пост 2026',
  'Православный пост',
  'Пост и молитва',
  'Пост и исповедь',
  'Православие',
  'Православная вера',
  'Православные молитвы',
  'Православное христианство',
  'Сербская православная церковь',
  'Духовная жизнь',
  'Духовные наставления',
  'Духовная подготовка',
  'Испытание совести',
  'Прощение',
  'Смирение',
  'Прощение грехов',
  'Подготовка к причастию',
  'Святое Причастие',
  'Рождество Христово',
  'Господь Иисус Христос',
  'Евангелие',
  'Христианское учение',
  'Исток Инфо Православие',

  // Međunarodni pojmovi
  'Orthodox Christianity',
  'Orthodox confession',
  'Orthodox confession guide',
  'Orthodox confession preparation',
  'Sacrament of confession',
  'Sacrament of repentance',
  'Daily confession of sins',
  'Orthodox prayers',
  'Prayer of repentance',
  'Nativity Fast',
  'Nativity Fast 2026',
  'Orthodox Christmas',
  'Spiritual renewal',
  'Forgiveness of sins',
  'Serbian Orthodox Church',
  'Orthodox spiritual life',
  'Jesus Christ',

  // Izdavač
  'Istok Info Pult',
  'Исток Инфо Пулт',
  'Istok Info Pravoslavlje',
  'Исток Инфо Православље',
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
    'Priprema za Svetu tajnu ispovesti tokom Božićnog posta – podsetnik za pravoslavne vernike',

  description: article.description,

  image: Array.from({ length: 4 }, (_, index) => ({
    '@type': 'ImageObject',
    url: `${SITE_URL}/static/images/podsetnik-za-ispovest-${index + 1}.jpeg`,
    caption:
      index === 3
        ? 'Svakodnevno ispovedanje grehova'
        : `Podsetnik za ispovest – stranica ${index + 1}`,
  })),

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

  genre: 'Pravoslavlje, vera, duhovnost i duhovne pouke',

  isAccessibleForFree: true,

  about: [
    {
      '@type': 'Thing',
      name: 'Sveta tajna ispovesti',
      alternateName: [
        'Света тајна исповести',
        'Таинство исповеди',
        'Sacrament of confession',
      ],
      description:
        'Sveta tajna pravoslavne Crkve u kojoj vernik ispoveda svoje grehe, iskreno se kaje i traži Božji oproštaj.',
    },
    {
      '@type': 'Thing',
      name: 'Pokajanje',
      alternateName: [
        'Покајање',
        'Покаяние',
        'Repentance',
      ],
      description:
        'Duhovno preispitivanje, iskreno priznanje grehova i težnja ka promeni sopstvenog života u skladu sa jevanđelskim učenjem.',
    },
    {
      '@type': 'Thing',
      name: 'Božićni post',
      alternateName: [
        'Божићни пост',
        'Рождественский пост',
        'Nativity Fast',
      ],
      description:
        'Period molitve, posta, pokajanja i duhovne pripreme za praznik Rođenja Gospoda Isusa Hrista.',
    },
    {
      '@type': 'CreativeWork',
      name: 'Podsetnik za ispovest',
      alternateName: [
        'Подсетник за исповест',
        'Памятка к исповеди',
        'Orthodox confession guide',
      ],
      description:
        'Duhovni podsetnik namenjen vernicima kao pomoć u preispitivanju savesti i pripremi za Svetu tajnu ispovesti.',
      isPartOf: {
        '@type': 'CreativeWorkSeries',
        name: 'Duhovno saće – Rukumijski listići',
        alternateName: [
          'Духовно саће – Рукумијски листићи',
          'Духовные соты',
        ],
      },
    },
    {
      '@type': 'CreativeWork',
      name: 'Svakodnevno ispovedanje grehova',
      alternateName: [
        'Свакодневно исповедање грехова',
        'Ежедневное исповедание грехов',
        'Daily confession of sins',
      ],
      description:
        'Molitva svakodnevnog ispovedanja grehova, pokajanja i traženja Božjeg milosrđa i oproštaja.',
    },
    {
      '@type': 'Thing',
      name: 'Pravoslavlje',
      alternateName: [
        'Православље',
        'Православие',
        'Orthodox Christianity',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Duhovna obnova',
      alternateName: [
        'Духовна обнова',
        'Духовное обновление',
        'Spiritual renewal',
      ],
    },
  ],

  mentions: [
    {
      '@type': 'Person',
      name: 'Isus Hristos',
      alternateName: [
        'Исус Христос',
        'Иисус Христос',
        'Jesus Christ',
      ],
    },
    {
      '@type': 'Organization',
      name: 'Srpska pravoslavna crkva',
      alternateName: [
        'Српска православна црква',
        'Сербская православная церковь',
        'Serbian Orthodox Church',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Rođenje Hristovo',
      alternateName: [
        'Рођење Христово',
        'Рождество Христово',
        'Nativity of Christ',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Molitva',
      alternateName: [
        'Молитва',
        'Молитва',
        'Prayer',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Praštanje',
      alternateName: [
        'Праштање',
        'Прощение',
        'Forgiveness',
      ],
    },
    {
      '@type': 'Thing',
      name: 'Smirenje',
      alternateName: [
        'Смирење',
        'Смирение',
        'Humility',
      ],
    },
    {
      '@type': 'Book',
      name: 'Sveto pismo',
      alternateName: [
        'Свето писмо',
        'Священное Писание',
        'Holy Bible',
      ],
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
