import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createArticleSeo } from '@/lib/articleSeo'

const SITE_URL = 'https://www.istokinfopult.rs'
const SLUG = 'jedan-pogled-iz-srpske-na-predsednicke-izbore-u-srbiji'
const ARTICLE_URL = `${SITE_URL}/vesti/${SLUG}`
const IMAGE_PATH = `/static/images/${SLUG}.jpg`
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`
const SOURCE_URL = `https://sedmasila.rs/${SLUG}/`
const IMAGE_ALT = 'Ilustracija političke analize o predsedničkim izborima u Srbiji'

// ARTICLE SEO
const article = {
  slug: SLUG,
  title: 'Jedan pogled iz Srpske na predsedničke izbore u Srbiji | Istok Info Pult',
  description: 'Politička analiza iz Republike Srpske o mogućim izbornim strategijama, predsedničkim izborima u Srbiji, odnosu države i Crkve i značaju unutrašnjeg jedinstva.',
  image: IMAGE_PATH,
  publishedAt: '2026-12-03',
  modifiedAt: '2026-12-03',
  author: 'Istok Info Pult',
}

const keywords = [
  // Srpska latinica
  'Jedan pogled iz Srpske na predsedničke izbore u Srbiji',
  'predsednički izbori u Srbiji', 'predsednicki izbori u Srbiji',
  'Republika Srpska', 'Srbija', 'politička analiza', 'izborna kampanja',
  'izborna strategija', 'prvi krug izbora', 'Studentska lista',
  'Studenti ponovo pobeđuju', 'Radomir Saičić', 'Aleksandar Vučić',
  'Srpska napredna stranka', 'SNS', 'parlamentarni izbori',
  'Srpska pravoslavna crkva', 'patrijarh Porfirije',
  'državna stabilnost', 'nacionalno jedinstvo', 'političke podele',
  'Sedma sila',
  // Srpska ćirilica
  'Један поглед из Српске на председничке изборе у Србији',
  'председнички избори у Србији', 'Република Српска', 'Србија',
  'политичка анализа', 'изборна кампања', 'изборна стратегија',
  'први круг избора', 'Студентска листа', 'Студенти поново побеђују',
  'Радомир Саичић', 'Александар Вучић', 'Српска напредна странка',
  'СНС', 'парламентарни избори', 'Српска православна црква',
  'патријарх Порфирије', 'државна стабилност', 'национално јединство',
  'политичке поделе', 'Седма сила',
  // Ruski jezik
  'Взгляд из Республики Сербской на президентские выборы в Сербии',
  'президентские выборы в Сербии', 'Республика Сербская', 'Сербия',
  'политический анализ', 'предвыборная кампания', 'избирательная стратегия',
  'первый тур выборов', 'Студенческий список', 'Радомир Саичич',
  'Александр Вучич', 'Сербская прогрессивная партия',
  'парламентские выборы', 'Сербская православная церковь',
  'патриарх Порфирий', 'государственная стабильность',
  'национальное единство', 'политические разногласия',
  // Engleski jezik
  'Serbian presidential elections', 'Republika Srpska',
  'Serbia political analysis', 'Serbia election campaign',
  'Radomir Saicic', 'Aleksandar Vucic', 'Serbian Progressive Party',
  'Serbian Orthodox Church', 'Patriarch Porfirije',
  // Brend
  'Istok Info Pult', 'Исток Инфо Пулт', 'istokinfopult.rs',
]

// METADATA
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
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    ...seo.metadata.openGraph,
    url: ARTICLE_URL,
    type: 'article',
    locale: 'sr_RS',
    alternateLocale: ['ru_RU'],
    images: [{ url: IMAGE_URL, width: 1600, height: 900, alt: IMAGE_ALT }],
  },
  twitter: {
    card: 'summary_large_image',
    title: article.title,
    description: article.description,
    images: [IMAGE_URL],
  },
}

// ARTICLE JSON-LD
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${ARTICLE_URL}#article`,
  mainEntityOfPage: { '@type': 'WebPage', '@id': ARTICLE_URL },
  headline: 'JEDAN POGLED IZ SRPSKE NA PREDSEDNIČKE IZBORE U SRBIJI',
  alternativeHeadline: 'Mogući izborni scenariji i pitanje nacionalnog jedinstva',
  description: article.description,
  image: [{ '@type': 'ImageObject', url: IMAGE_URL, width: 1600, height: 900 }],
  datePublished: article.publishedAt,
  dateModified: article.modifiedAt,
  editor: { '@type': 'Organization', name: 'Istok Info Pult', url: SITE_URL },
  publisher: {
    '@type': 'Organization',
    name: 'Istok Info Pult',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/static/images/logo.jpg` },
  },
  inLanguage: ['sr-Latn', 'sr-Cyrl', 'ru'],
  articleSection: 'Vesti',
  genre: 'Politička analiza',
  isAccessibleForFree: true,
  about: [
    { '@type': 'Thing', name: 'Predsednički izbori u Srbiji', alternateName: ['Председнички избори у Србији', 'Президентские выборы в Сербии', 'Serbian presidential elections'] },
    { '@type': 'Country', name: 'Srbija', alternateName: ['Србија', 'Сербия', 'Serbia'] },
    { '@type': 'AdministrativeArea', name: 'Republika Srpska', alternateName: ['Република Српска', 'Республика Сербская'] },
    { '@type': 'Thing', name: 'Izborne strategije', alternateName: ['Изборне стратегије', 'Избирательные стратегии'] },
    { '@type': 'Thing', name: 'Nacionalno jedinstvo', alternateName: ['Национално јединство', 'Национальное единство'] },
    { '@type': 'Organization', name: 'Srpska pravoslavna crkva', alternateName: ['Српска православна црква', 'Сербская православная церковь'] },
  ],
  mentions: [
    { '@type': 'Person', name: 'Aleksandar Vučić', alternateName: ['Александар Вучић', 'Александр Вучич'] },
    { '@type': 'Person', name: 'Radomir Saičić', alternateName: ['Радомир Саичић', 'Радомир Саичич'] },
    { '@type': 'Person', name: 'Patrijarh Porfirije', alternateName: ['Патријарх Порфирије', 'Патриарх Порфирий'] },
    { '@type': 'Organization', name: 'Srpska napredna stranka', alternateName: ['SNS', 'Српска напредна странка', 'Сербская прогрессивная партия'] },
    { '@type': 'Thing', name: 'Studentska lista', alternateName: ['Студентска листа', 'Студенческий список'] },
  ],
  citation: [
    { '@type': 'Article', name: 'ЈЕДАН ПОГЛЕД ИЗ СРПСКЕ НА ПРЕДСЕДНИЧКЕ ИЗБОРЕ У СРБИЈИ', url: SOURCE_URL, publisher: { '@type': 'Organization', name: 'Sedma sila', url: 'https://sedmasila.rs' } },
  ],
  keywords,
  url: ARTICLE_URL,
}

// LAYOUT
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
