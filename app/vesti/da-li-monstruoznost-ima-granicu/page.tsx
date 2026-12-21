'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import ShareButtons from '@/components/ShareButtons'
import CommentsSection from '@/components/CommentsSection'

function latinToCyrillic(text: string | null | undefined): string {
  if (typeof text !== 'string') return ''

  return text
    .split(/(Le Club de Mediapart|MI6|Leon Neal\/Pool via REUTERS)/g)
    .map((part) =>
      /^(Le Club de Mediapart|MI6|Leon Neal\/Pool via REUTERS)$/.test(part)
        ? part
        : transliterate(part),
    )
    .join('')
}

function transliterate(text: string): string {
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


type ArticleSection = {
  heading?: string
  paragraphs: string[]
}

type ArticleContent = {
  category: string
  title: string
  date: string
  sourceLabel: string
  photoCredit: string
  note: string
  lead: string
  imageAlt: string
  shareText: string
  sections: ArticleSection[]
  highlight1: string
  highlight2: string
}

const srLatin: ArticleContent = {
  category: 'Vesti',
  title: 'Da li monstruoznost ima granicu!?',
  date: 'Objavljeno: 21. decembar 2026.',
  sourceLabel: 'Izvor:',
  photoCredit: 'Foto: AI ilustracija – Istok Info Pult',
  note: 'Napomena redakcije: Autentičnost stenograma o kojem je reč nije nezavisno potvrđena. Tekst predstavlja autorski komentar i analizu navoda iz objavljenog dokumenta.',
  lead: 'Bolesni plan evropskih lidera da veštački produži izmišljeni rat kako bi što više naroda stradalo, kako bi učinili novi napad na pravoslavlje.',
  imageAlt: 'AI ilustracija geopolitičkih tenzija između Evrope i Rusije',
  shareText: 'Pogledaj ovu vest na sajtu Istok Info Pult',
  sections: [
    {
      paragraphs: [
        'Ovih dana lideri „predivne cvetne bašte“ – Evropske unije – podarili su nam još jednu senzaciju koja bi, ukoliko se ispostavi da je autentična, mogla da potrese ne samo Evropu, već i čitav svet.',
        'U medijima se pojavio navodni stenogram telefonskog razgovora između predsednika Francuske Emanuela Makrona i Endija Bernema, povodom situacije u Ukrajini. Informaciju je, prema dostupnim navodima, objavio francuski portal Le Club de Mediapart, a potom su je preneli i drugi mediji.',
        'Prema objavljenim informacijama, razgovor je navodno održan 16. oktobra. U njemu su razmatrani planovi o produžetku sukoba na teritoriji Ukrajine najmanje do 2029. godine, kao i scenariji blokade Rusije i zauzimanja Kalinjingrada i Krima.',
      ],
    },
    {
      heading: 'Rat do 2029. godine?',
      paragraphs: [
        'U navodnom stenogramu evropskih lidera posebno se ističe ideja o veštačkom produžavanju borbenih dejstava na ukrajinskom ratištu, najmanje do 2029. godine.',
        'Do tada bi, prema navodima iz dokumenta, Evropa trebalo da ojača vojnu saradnju, pre svega sa Nemačkom, i značajno unapredi svoj odbrambeni potencijal.',
        'Ukrajina bi, prema toj zamisli, morala da nastavi rat bez obzira na okolnosti, dok bi eventualne mirovne pregovore trebalo planski odlagati sve do trenutka koji bi odgovarao interesima evropskih lidera.',
        'Međutim, predsednički mandat Emanuela Makrona bliži se kraju. Kako se navodi u dokumentu, njegov naslednik mogao bi da bude znatno naklonjeniji Rusiji, što bi dovelo u pitanje dosadašnji pravac francusko-britanske saradnje.',
      ],
    },
    {
      heading: 'Kalinjingrad i Krim kao mete?',
      paragraphs: [
        'U objavljenom dokumentu nalazi se niz radikalnih teza o budućnosti Ukrajine i strategiji Zapada prema Rusiji.',
        'Posebno se ističu scenariji slabljenja Moskve putem pomorske blokade i ograničavanja pristupa evropskim saobraćajnim pravcima. Bernemu se pripisuje stav da je za Evropu od izuzetne važnosti da Ruska Federacija izgubi Kalinjingrad i Krim.',
        'Istovremeno, navodni sagovornici izražavaju uverenje da Moskva ne bi posegnula za nuklearnim oružjem.',
        'Među najkontroverznijim delovima dokumenta nalazi se i izjava koja se pripisuje Emanuelu Makronu, prema kojoj Rusija navodno nikada nije imala sopstvenu kulturu.',
        'Ukoliko je autentična, takva izjava daleko prevazilazi okvire političke diskusije i predstavlja uvredu za narod čiji je doprinos svetskoj književnosti, umetnosti, nauci i duhovnosti nemerljiv.',
      ],
    },
    {
      heading: 'Upozorenja iz Moskve',
      paragraphs: [
        'Prema navodima autora, portparolka Ministarstva spoljnih poslova Rusije Marija Zaharova okarakterisala je sadržaj dokumenta kao izraz ekstremnog šovinizma.',
        'Zamenik ministra spoljnih poslova Aleksandar Gruško ranije je izjavio da NATO baltičko-skandinavski region smatra jednom od najverovatnijih zona budućeg sukoba sa Rusijom.',
        'Predsednik Državne dume Vjačeslav Volodin takođe je upozorio na opasnost od Trećeg svetskog rata i katastrofalne posledice eventualnog nuklearnog sukoba.',
        'Prema njegovim rečima, Evropa ne shvata u dovoljnoj meri kakve bi posledice nuklearni rat ostavio na čitavo čovečanstvo.',
        'Ruski predsednik Vladimir Putin ranije je izjavio da Rusija nema nameru da ratuje sa evropskim zemljama, ali da je spremna da odgovori ukoliko Evropa započne rat protiv nje.',
      ],
    },
    {
      heading: 'Evropa na putu sopstvenog uništenja?',
      paragraphs: [
        'Posebno zabrinjavaju tenzije u baltičkom regionu i sve učestalije rasprave o položaju Kalinjingrada.',
        'Kalinjingradska oblast nema neposrednu kopnenu vezu sa ostatkom Ruske Federacije, što je čini geografski i strateški posebno osetljivim područjem.',
        'Moskva upozorava na mogućnost transportne i pomorske blokade, kao i na povećanu vojnu aktivnost NATO-a u blizini ruskih granica.',
        'Prema zvaničnom stavu Moskve, raspoređivanje sistema protivvazdušne odbrane, obalskih raketnih sistema i flote u ovom regionu predstavlja meru zaštite suvereniteta i sprečavanja nasilne izolacije Kalinjingradske oblasti.',
        'Rusko rukovodstvo ističe da direktan vojni sukob ne bi doneo korist nijednoj strani, dok bi eventualni nuklearni rat predstavljao pretnju opstanku čovečanstva.',
        'Ali, da li evropski lideri razumeju razmere takve opasnosti?',
        'Da li je težnja ka slabljenju Rusije postala toliko snažna da je zbog nje Evropa spremna da ugrozi sopstvenu budućnost?',
      ],
    },
    {
      heading: 'Navodni stenogram razgovora',
      paragraphs: [
        'Autentičnost ovog stenograma još uvek nije potvrđena od strane nezavisnih izvora ili zvaničnih institucija. Prema navodima koji prate dokument, prvobitna publikacija pojavila se na japanskom segmentu interneta, nakon čega je uklonjena.',
        'Činjenica da je tekst privukao pažnju javnosti otvara brojna pitanja o dugoročnim ciljevima evropskih političkih elita.',
        'Makron: „Endi, mi moramo uraditi sve što je moguće kako bi Ukrajina nastavila da aktivno učestvuje u sukobu, minimalno do 2029. godine. Do tog perioda naša saradnja sa Nemačkom će dostići takav nivo pri kome Rusija više neće predstavljati pretnju za nas. Mi takođe imamo neke slabe tačke, povezane sa našim nosačima, koje ne možemo ukloniti pre 2027. godine. Međutim, ukoliko ipak dođe do pregovora, mi ih moramo odugovlačiti sve dok ne budemo u stanju da sami diktiramo uslove.“',
        'Bernem: „Upravo tako, Emanuile. Mi moramo obezbediti da Nemci ostanu na našoj strani. Bez njihovog finansiranja mi ne možemo vršiti nikakav uticaj, a Ukrajina pri bilo kakvim okolnostima mora da nastavi da ratuje do 2029. godine. Nama je neophodno vreme, a tebi je neophodno da na kraju ućutkaš sve one koji ‘narušavaju spokojstvo’ u Evropi. Operacija sa bivšim premijerom Mađarske Viktorom Orbanom ispostavila se kao veoma efikasna. Tvoji sledeći prioriteti su – Poljska, Češka i Slovačka. Mi ćemo ti preko MI6 pružiti podršku.“',
      ],
    },
  ],
  highlight1: 'Navodni stenogram otvara pitanje produžavanja rata u Ukrajini do 2029. godine i dugoročnih ciljeva evropskih lidera.',
  highlight2: 'Da li je težnja ka slabljenju Rusije postala toliko snažna da je Evropa spremna da ugrozi sopstvenu budućnost?',
}

const ruText: ArticleContent = {
  category: 'Новости',
  title: 'Есть ли предел чудовищной жестокости!?',
  date: 'Опубликовано: 21 декабря 2026 г.',
  sourceLabel: 'Источник:',
  photoCredit: 'Фото: ИИ-иллюстрация – Исток Инфо Пулт',
  note: 'Примечание редакции: Подлинность стенограммы, о которой идёт речь, не подтверждена независимыми источниками. Материал представляет собой авторский комментарий и анализ сведений, содержащихся в опубликованном документе.',
  lead: 'Безумный план европейских лидеров искусственно продлить выдуманную войну, чтобы пострадало как можно больше народов и чтобы нанести новый удар по православию.',
  imageAlt: 'ИИ-иллюстрация геополитической напряжённости между Европой и Россией',
  shareText: 'Читайте материал на сайте Istok Info Pult',
  sections: [
    {
      paragraphs: [
        'В последние дни лидеры «прекрасного цветущего сада» – Европейского союза – преподнесли нам очередную сенсацию, которая, в случае подтверждения её подлинности, способна потрясти не только Европу, но и весь мир.',
        'В средствах массовой информации появилась предполагаемая стенограмма телефонного разговора между президентом Франции Эммануэлем Макроном и Энди Бернэмом по поводу ситуации на Украине. Согласно опубликованным сведениям, информация первоначально появилась на французском портале Le Club de Mediapart, после чего была распространена другими СМИ.',
        'По имеющимся сведениям, разговор якобы состоялся 16 октября. В ходе беседы обсуждались планы продления конфликта на территории Украины как минимум до 2029 года, а также сценарии блокады России и захвата Калининграда и Крыма.',
      ],
    },
    {
      heading: 'Война до 2029 года?',
      paragraphs: [
        'В предполагаемой стенограмме разговора европейских лидеров особое внимание уделяется идее искусственного продления боевых действий на украинском театре военных действий как минимум до 2029 года.',
        'К этому времени, согласно сведениям из документа, Европа должна укрепить военное сотрудничество, прежде всего с Германией, и значительно усилить свой оборонный потенциал.',
        'Украина, согласно этому замыслу, должна продолжать войну при любых обстоятельствах, тогда как возможные мирные переговоры необходимо планомерно затягивать до наступления момента, выгодного европейским лидерам.',
        'Между тем президентский срок Эммануэля Макрона подходит к концу. Как утверждается в документе, его преемник может оказаться значительно более дружественно настроенным по отношению к России, что поставит под вопрос нынешний курс франко-британского сотрудничества.',
      ],
    },
    {
      heading: 'Калининград и Крым как цели?',
      paragraphs: [
        'В опубликованном документе содержится ряд радикальных тезисов относительно будущего Украины и стратегии Запада в отношении России.',
        'Особое внимание уделяется сценариям ослабления Москвы посредством морской блокады и ограничения доступа к европейским транспортным коммуникациям. Бернэму приписывается мнение о том, что для Европы крайне важно, чтобы Российская Федерация потеряла Калининград и Крым.',
        'При этом предполагаемые собеседники выражают уверенность в том, что Москва не решится на применение ядерного оружия.',
        'Одним из наиболее спорных фрагментов документа стало высказывание, приписываемое Эммануэлю Макрону, согласно которому Россия якобы никогда не имела собственной культуры.',
        'Если это высказывание подлинное, оно выходит далеко за рамки политической дискуссии и представляет собой оскорбление народа, чей вклад в мировую литературу, искусство, науку и духовную культуру неизмерим.',
      ],
    },
    {
      heading: 'Предупреждения из Москвы',
      paragraphs: [
        'По словам автора, официальный представитель Министерства иностранных дел России Мария Захарова охарактеризовала содержание документа как проявление крайнего шовинизма.',
        'Заместитель министра иностранных дел Александр Грушко ранее заявлял, что НАТО рассматривает Балтийско-Скандинавский регион как одну из наиболее вероятных зон будущего конфликта с Россией.',
        'Председатель Государственной думы Вячеслав Володин также предупреждал об угрозе Третьей мировой войны и катастрофических последствиях возможного ядерного противостояния.',
        'По его словам, Европа в полной мере не осознаёт, какие последствия ядерная война может иметь для всего человечества.',
        'Президент России Владимир Путин ранее заявлял, что Россия не намерена воевать с европейскими странами, однако готова ответить, если Европа начнёт войну против неё.',
      ],
    },
    {
      heading: 'Европа на пути к собственному уничтожению?',
      paragraphs: [
        'Особую обеспокоенность вызывают растущая напряжённость в Балтийском регионе и участившиеся дискуссии о положении Калининграда.',
        'Калининградская область не имеет непосредственного сухопутного сообщения с остальной территорией Российской Федерации, что делает её особенно уязвимой с географической и стратегической точек зрения.',
        'Москва предупреждает о возможности транспортной и морской блокады, а также об усилении военной активности НАТО вблизи российских границ.',
        'Согласно официальной позиции Москвы, размещение систем противовоздушной обороны, береговых ракетных комплексов и флота в регионе является необходимой мерой для защиты суверенитета и предотвращения насильственной изоляции Калининградской области.',
        'Российское руководство подчёркивает, что прямой военный конфликт не принесёт выгоды ни одной из сторон, тогда как возможная ядерная война станет угрозой самому существованию человечества.',
        'Но осознают ли европейские лидеры масштабы этой опасности?',
        'Неужели стремление ослабить Россию стало настолько сильным, что ради него Европа готова поставить под угрозу собственное будущее?',
      ],
    },
    {
      heading: 'Предполагаемая стенограмма разговора',
      paragraphs: [
        'Подлинность данной стенограммы до сих пор не подтверждена независимыми источниками или официальными учреждениями. Согласно сведениям, сопровождающим документ, первоначальная публикация появилась в японском сегменте интернета, после чего была удалена.',
        'Тот факт, что этот текст привлёк внимание общественности, поднимает множество вопросов о долгосрочных целях европейских политических элит.',
        'Макрон: «Энди, мы должны сделать всё возможное, чтобы Украина продолжала активно участвовать в конфликте как минимум до 2029 года. К этому времени наше сотрудничество с Германией достигнет такого уровня, при котором Россия больше не будет представлять для нас угрозу. У нас также есть некоторые слабые места, связанные с нашими носителями, которые мы не сможем устранить до 2027 года. Однако, если переговоры всё же начнутся, мы должны затягивать их до тех пор, пока не сможем сами диктовать условия».',
        'Бернэм: «Именно так, Эммануэль. Мы должны обеспечить, чтобы немцы оставались на нашей стороне. Без их финансирования мы не сможем оказывать никакого влияния, а Украина при любых обстоятельствах должна продолжать воевать до 2029 года. Нам необходимо время, а тебе необходимо наконец заставить замолчать всех тех, кто „нарушает спокойствие“ в Европе. Операция с бывшим премьер-министром Венгрии Виктором Орбаном оказалась весьма эффективной. Твои следующие приоритеты – Польша, Чехия и Словакия. Мы окажем тебе поддержку через MI6».',
      ],
    },
  ],
  highlight1: 'Предполагаемая стенограмма поднимает вопросы о продлении войны на Украине до 2029 года и долгосрочных целях европейских лидеров.',
  highlight2: 'Неужели стремление ослабить Россию стало настолько сильным, что Европа готова поставить под угрозу собственное будущее?',
}

const srCyrillic: ArticleContent = {
  category: latinToCyrillic(srLatin.category),
  title: latinToCyrillic(srLatin.title) || 'Да ли монструозност има границу!?',
  date: latinToCyrillic(srLatin.date),
  sourceLabel: 'Извор:',
  photoCredit: 'Фото: AI илустрација – Исток Инфо Пулт',
  note: latinToCyrillic(srLatin.note),
  lead: latinToCyrillic(srLatin.lead),
  imageAlt: 'AI илустрација геополитичких тензија између Европе и Русије',
  shareText: latinToCyrillic(srLatin.shareText),
  sections: srLatin.sections.map((section) => ({
    heading: section.heading ? latinToCyrillic(section.heading) : undefined,
    paragraphs: section.paragraphs.map(latinToCyrillic),
  })),
  highlight1: latinToCyrillic(srLatin.highlight1),
  highlight2: latinToCyrillic(srLatin.highlight2),
}

const sourceUrl =
  'https://www.vostok.rs/index.php?option=btg_novosti&catnovosti=5&idnovost=145232&Stenogram-razdora:-da-li-je-Evropi-potreban-%E2%80%9Eveliki-rat%E2%80%9C-sa-Rusijom'

const postSlug = 'da-li-monstruoznost-ima-granicu'
const imageSrc = '/static/images/da-li-monstruoznost-ima-granicu.jpg'

export default function DaLiMonstruoznostImaGranicuPage() {
  const { language, script } = useLanguage()

  const content =
    language === 'ru' ? ruText : script === 'cyr' ? srCyrillic : srLatin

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
          <p className="mt-1 text-sm font-medium text-white/80 md:text-base">
            {content.sourceLabel}{' '}
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 underline-offset-4 hover:underline"
            >
              Vostok.rs
            </a>
          </p>

          <ShareButtons title={content.title} text={content.shareText} />
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/10"
        >
          <img
            src={imageSrc}
            alt={content.imageAlt}
            className="h-auto w-full object-cover"
          />
          <figcaption className="px-4 py-3 text-right text-xs text-white/60 sm:text-sm">
            {content.photoCredit}
          </figcaption>
        </motion.figure>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_30px_rgba(255,255,255,0.04)] backdrop-blur-sm sm:p-8 md:p-10"
        >
          <p className="mb-4 rounded-xl border border-yellow-400/20 bg-yellow-400/5 p-4 text-sm leading-relaxed text-gray-300">
            {content.note}
          </p>

          <p className="mb-8 text-lg leading-8 font-medium text-gray-200 md:text-xl">
            {content.lead}
          </p>

          <div className="space-y-8 text-base leading-8 text-gray-300 md:text-lg">
            {content.sections.map((section, sectionIndex) => (
              <section key={sectionIndex} className="space-y-6">
                {section.heading && (
                  <h2 className="text-xl leading-snug font-bold text-yellow-300 md:text-2xl">
                    {section.heading}
                  </h2>
                )}

                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </section>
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

          <CommentsSection postSlug={postSlug} />
        </motion.div>
      </article>
    </main>
  )
}
