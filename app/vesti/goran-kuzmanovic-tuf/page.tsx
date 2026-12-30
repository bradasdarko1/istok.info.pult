'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import ShareButtons from '@/components/ShareButtons'
import CommentsSection from '@/components/CommentsSection'

function latinToCyrillic(text: string) {
  const multiMap: Record<string, string> = {
    Dž: 'Џ',
    DŽ: 'Џ',
    dž: 'џ',
    Lj: 'Љ',
    LJ: 'Љ',
    lj: 'љ',
    Nj: 'Њ',
    NJ: 'Њ',
    nj: 'њ',
  }

  let result = text

  Object.entries(multiMap).forEach(([latin, cyr]) => {
    result = result.split(latin).join(cyr)
  })

  const singleMap: Record<string, string> = {
    A: 'А', B: 'Б', C: 'Ц', Č: 'Ч', Ć: 'Ћ', D: 'Д', Đ: 'Ђ',
    E: 'Е', F: 'Ф', G: 'Г', H: 'Х', I: 'И', J: 'Ј', K: 'К',
    L: 'Л', M: 'М', N: 'Н', O: 'О', P: 'П', R: 'Р', S: 'С',
    Š: 'Ш', T: 'Т', U: 'У', V: 'В', Z: 'З', Ž: 'Ж',
    a: 'а', b: 'б', c: 'ц', č: 'ч', ć: 'ћ', d: 'д', đ: 'ђ',
    e: 'е', f: 'ф', g: 'г', h: 'х', i: 'и', j: 'ј', k: 'к',
    l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с',
    š: 'ш', t: 'т', u: 'у', v: 'в', z: 'з', ž: 'ж',
  }

  return result
    .split('')
    .map((char) => singleMap[char] ?? char)
    .join('')
}


const srLatin = {
  category: 'Vesti',
  title: 'GORAN KUZMANOVIĆ – TUF: DAO ŽIVOT ZA 15 SABORACA, A NJEGOV BOLESNI OTAC DANAS SEDI U MRAKU',
  date: 'Objavljeno: 30. decembar 2026.',
  lead: 'Trideset pet godina nakon pogibije Gorana Kuzmanovića – Tufa, heroja iz Lazarevca, sudbina njegove porodice ponovo otvara pitanje odnosa države i društva prema svojim herojima.',
  paragraphs: [
    'U video-snimku objavljenom na društvenim mrežama, Žarko Pavlović govorio je o žrtvi Gorana Kuzmanovića, ukazujući na teške životne uslove u kojima, prema njegovim rečima, danas živi bolesni otac stradalog borca.',
    'Goran Kuzmanović, poznat među prijateljima kao Tuf, rođen je 4. marta 1968. godine u Lazarevcu. Radio je kao zavarivač u Rudarskom basenu „Kolubara“, a porodica i prijatelji pamte ga kao vrednog, plemenitog i nesebičnog mladića.',
    'Poginuo je 13. oktobra 1991. godine na vukovarskom ratištu, sa svega 23 godine, kao prvi stradali borac iz Lazarevca u ratovima devedesetih.',
    'Prema svedočenjima prenetim njegovoj porodici, Goran je žrtvovao sopstveni život kako bi zaštitio petnaestoricu svojih saboraca od eksplozije mine.',
  ],
  sectionTitle: 'Da li smo zaboravili svoje heroje?',
  sectionParagraphs: [
    'Žarko Pavlović naveo je da Goran Kuzmanović nema ni bistu ni spomen-ploču, dok njegov bolesni otac, prema rečima Pavlovića, danas sedi u mraku.',
    'Zahvaljujući inicijativi i donacijama građana, Goranu Kuzmanoviću je 2025. godine oslikan mural u rodnom Lazarevcu. Međutim, prema izveštaju portala „Pravo u centar“ iz oktobra 2026. godine, dugogodišnja želja porodice da jedna od gradskih ulica ponese njegovo ime još nije ostvarena.',
    'Sudbina porodice Kuzmanović predstavlja ozbiljan moralni ispit za čitavo naše društvo.',
    'Poštovanje prema herojima ne iskazuje se samo polaganjem venaca, svečanim govorima i obeležavanjem godišnjica. Ono se dokazuje konkretnim delima, brigom o njihovim porodicama i očuvanjem dostojanstva njihovih najbližih.',
    'Apelujemo na nadležne institucije da provere okolnosti u kojima danas živi otac Gorana Kuzmanovića i pruže mu neophodnu pomoć.',
    'Goran Kuzmanović – Tuf zaslužuje trajno mesto u kolektivnom sećanju srpskog naroda, a njegova porodica dostojanstven život.',
  ],
  highlight1: 'Narod koji poštuje svoje heroje ne sme dozvoliti da njihove porodice budu prepuštene zaboravu.',
  highlight2: 'Sećanje je naša obaveza, a briga o njihovim porodicama naš moralni dug.',
  sourceLabel: 'Dodatni izvori',
  source1: 'Pravo u centar – Uspomena na Gorana Kuzmanovića – Tufa',
  source2: 'Pravo u centar – Sećanje na Tufa, 35 godina od pogibije',
  imageAlt: 'Goran Kuzmanović – Tuf',
  shareText: 'Pogledaj ovu vest na sajtu Istok Info Pult',
}

const ruText = {
  category: 'Новости',
  title: 'ГОРАН КУЗМАНОВИЧ — ТУФ: ОТДАЛ ЖИЗНЬ ЗА 15 БОЕВЫХ ТОВАРИЩЕЙ, А ЕГО БОЛЬНОЙ ОТЕЦ СЕГОДНЯ СИДИТ В ТЕМНОТЕ',
  date: 'Опубликовано: 30 декабря 2026 г.',
  lead: 'Спустя 35 лет после гибели Горана Кузмановича — Туфа, героя из Лазареваца, судьба его семьи вновь поднимает вопрос об отношении государства и общества к своим героям.',
  paragraphs: [
    'В видеозаписи, опубликованной в социальных сетях, Жарко Павлович рассказал о подвиге Горана Кузмановича и обратил внимание на тяжёлые условия, в которых, по его словам, сегодня живёт больной отец погибшего бойца.',
    'Горан Кузманович, известный среди друзей под прозвищем Туф, родился 4 марта 1968 года в Лазареваце. Он работал сварщиком на горнодобывающем предприятии «Колубара». Родные и друзья помнят его как трудолюбивого, благородного и отзывчивого молодого человека.',
    'Он погиб 13 октября 1991 года в боях под Вуковаром в возрасте всего 23 лет, став первым погибшим бойцом из Лазареваца в войнах 1990-х годов.',
    'Согласно свидетельствам, переданным его семье, Горан пожертвовал собственной жизнью, чтобы защитить пятнадцать боевых товарищей от взрыва мины.',
  ],
  sectionTitle: 'Не забыли ли мы своих героев?',
  sectionParagraphs: [
    'Жарко Павлович заявил, что у Горана Кузмановича нет ни бюста, ни мемориальной доски, а его больной отец, по словам Павловича, сегодня сидит в темноте.',
    'Благодаря инициативе и пожертвованиям граждан в 2025 году в родном Лазареваце появился настенный портрет Горана Кузмановича. Однако, по сообщению портала «Право у центар» от октября 2026 года, давнее желание семьи назвать одну из городских улиц его именем до сих пор не осуществилось.',
    'Судьба семьи Кузманович стала серьёзным нравственным испытанием для всего нашего общества.',
    'Уважение к героям выражается не только в возложении венков, торжественных речах и памятных мероприятиях. Оно подтверждается конкретными делами, заботой об их семьях и сохранением достоинства их близких.',
    'Мы призываем компетентные органы проверить условия, в которых сегодня живёт отец Горана Кузмановича, и оказать ему необходимую помощь.',
    'Горан Кузманович — Туф заслуживает достойного места в исторической памяти сербского народа, а его семья — достойной жизни.',
  ],
  highlight1: 'Народ, который уважает своих героев, не должен позволять, чтобы их семьи были преданы забвению.',
  highlight2: 'Память — наш долг, а забота об их семьях — наша нравственная обязанность.',
  sourceLabel: 'Дополнительные источники',
  source1: '«Право у центар» — Память о Горане Кузмановиче — Туфе',
  source2: '«Право у центар» — Память о Туфе, 35 лет со дня гибели',
  imageAlt: 'Горан Кузманович — Туф',
  shareText: 'Читайте эту новость на сайте Istok Info Pult',
}

export default function GoranKuzmanovicTufPage() {
  const { language, script } = useLanguage()

  const content =
    language === 'ru'
      ? ruText
      : script === 'cyr'
        ? {
            category: latinToCyrillic(srLatin.category),
            title: latinToCyrillic(srLatin.title),
            date: latinToCyrillic(srLatin.date),
            lead: latinToCyrillic(srLatin.lead),
            paragraphs: srLatin.paragraphs.map(latinToCyrillic),
            highlight1: latinToCyrillic(srLatin.highlight1),
            highlight2: latinToCyrillic(srLatin.highlight2),
            sectionTitle: latinToCyrillic(srLatin.sectionTitle),
            sectionParagraphs: srLatin.sectionParagraphs.map(latinToCyrillic),
            sourceLabel: latinToCyrillic(srLatin.sourceLabel),
            source1: latinToCyrillic(srLatin.source1),
            source2: latinToCyrillic(srLatin.source2),
            imageAlt: latinToCyrillic(srLatin.imageAlt),
            shareText: latinToCyrillic(srLatin.shareText),
          }
        : srLatin

  return (
    <main className="min-h-screen bg-black px-4 py-8 text-white sm:px-6 md:px-8 md:py-12">
      <article className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-yellow-400 uppercase">
            {content.category}
          </p>

          <h1 className="mb-4 text-3xl leading-tight font-extrabold sm:text-4xl md:text-5xl">
            {content.title}
          </h1>

          <p className="text-sm text-white/60 md:text-base">{content.date}</p>

          <ShareButtons
            title={content.title}
            text={content.shareText}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/10"
        >
          <img
            src="/static/images/goran-kuzmanovic-tuf.jpg"
            alt={content.imageAlt}
            className="h-auto w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_30px_rgba(255,255,255,0.04)] backdrop-blur-sm sm:p-8 md:p-10"
        >
          <p className="mb-6 text-lg leading-8 font-medium text-gray-200 md:text-xl">
            {content.lead}
          </p>

          <div className="space-y-6 text-base leading-8 text-gray-300 md:text-lg">
            {content.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <h2 className="mt-10 mb-6 text-2xl font-extrabold text-white md:text-3xl">
            {content.sectionTitle}
          </h2>

          <div className="space-y-6 text-base leading-8 text-gray-300 md:text-lg">
            {content.sectionParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-6 text-center">
            <p className="text-xl font-extrabold tracking-wide text-white uppercase md:text-2xl">
              {content.highlight1}
            </p>

            <div className="mx-auto my-4 h-px w-24 bg-yellow-400/40" />

            <p className="text-lg font-bold tracking-wide text-yellow-300 uppercase md:text-xl">
              {content.highlight2}
            </p>
          </div>

          <div className="mt-8 space-y-2 border-t border-white/10 pt-6 text-sm text-white/60">
            <p className="font-semibold">{content.sourceLabel}:</p>
            <p>
              <a
                href="https://pravoucentar.rs/uspomena-na-gorana-kuzmanovica-tufa-heroja-lazarevca/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:underline"
              >
                {content.source1}
              </a>
            </p>
            <p>
              <a
                href="https://pravoucentar.rs/35-godina-od-pogibije-gorana-kuzmanovica-tufa/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:underline"
              >
                {content.source2}
              </a>
            </p>
          </div>

          <CommentsSection postSlug="goran-kuzmanovic-tuf" />
        </motion.div>
      </article>
    </main>
  )
}
