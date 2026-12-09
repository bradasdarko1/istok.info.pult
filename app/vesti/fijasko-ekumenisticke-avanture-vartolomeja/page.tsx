'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import ShareButtons from '@/components/ShareButtons'
import CommentsSection from '@/components/CommentsSection'

const SOURCE_URL = 'https://sedmasila.rs/fijasko-ekumenisticke-avanture-vartolomeja/'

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
  title: 'Fijasko ekumenističke avanture Vartolomeja',
  date: 'Objavljeno: 09. decembar 2026.',
  lead: 'Tekst govora Daneta Čankovića na međunarodnoj konferenciji „Kanonsko jedinstvo i raskoli u pravoslavnom svetu“, koja je održana 8. decembra 2026. godine u Pres centru Udruženja novinara Srbije, Knez Mihailova 6/P, Beograd.',
  paragraphs: [
    'Taman kada smo se ponadali da će patrijarh Vartolomej učiniti korak nazad i tako rešiti ukrajinski crkveni raskol koji je izazvao, te sazvati sabor pomjesnih pravoslavnih Crkava, on umesto toga učini korak u pogrešnom pravcu koji mu još više može narušiti ugled. Planirani sastanak predstojatelja četiri drevne patrijaršije – Jerusalimske, Antiohijske, Aleksandrijske i Carigradske – koji je pokušao da organizuje patrijarh Vartolomej 30. novembra ove godine, pretvorio se u totalni fijasko.',
    'Fanar je kroz održavanje ovakvog skupa pokušao prvobitno da izvrši dopunski pritisak na Rusku pravoslavnu crkvu i doprinese njenoj potencijalnoj izolaciji. Druga stvar koju je Vartolomej želio da postigne jeste priznavanje od strane drevnih patrijaraha ekskluzivnog prava Fanara da dodeljuje autokefaliju, a zatim i da legalizuje kurs ka ujedinjenju sa Rimokatoličkom crkvom. Međutim, svima je bilo jasno da će tokom planiranog sastanka četiri predstojatelja sprovođenje svih ovih tačaka odjednom biti nemoguća misija. Za početak je trebalo krenuti od jednostavnog okupljanja poglavara drevnih patrijaršija i učvršćivanja ovog formata kao radnog, posle čega bi Vartolomej nastavio sa cjelokupnom materijalizacijom svojih ideja.',
    'Predstojatelj Antiohijske crkve je prvi uputio demarš i odbio dolazak u Istanbul. Patrijarh Jovan X je odmah obavestio zvanični Fanar da neće prisustvovati ovom sastanku. Patrijarh Teofil iz Jerusalima, iako je bio u Istanbulu, zvanično je odbio da posjeti Fanar i demonstrativno pokazao da ne želi da održava zvanične kontakte sa carigradskim patrijarhom. Oba ova prvojerarha su nedavno posetila Moskvu, a poglavar Jerusalimske crkve je čak bio u poseti nekoliko puta zaredom. Upravo zbog toga se sastanak Pentarhije pretvorio u prijateljski duet između patrijaraha Aleksandrije i Carigrada, koji rade ruku pod ruku od početka ukrajinske krize.',
    'Ukrajinski crkveni raskol je jedno od fundamentalnih pitanja koje je Fanar pokušao da riješi u svoju korist. Prema sada dostupnim informacijama, očekivalo se da će jedna od tema sastanka biti „deklarisana osuda“ stava Ruske pravoslavne crkve, navodno povezanog sa njenim stavom o ratu u Ukrajini. U stvarnosti, Fanar je planirao da „obuzda“ Moskovsku patrijaršiju, učvršćujući na nivou drevnih istočnih Crkava svoj stav o stvaranju i legalizaciji ukrajinskih raskolnika kroz priznavanje ekskluzivnog prava Carigrada da dodeljuje autokefaliju širom sveta.',
    'Štaviše, patrijarh Vartolomej je planirao da kroz Pentarhiju progura koordinisanu izjavu o potrebi „isceljenja“ Velikog raskola između istočnog i zapadnog hrišćanstva. Jednostavno rečeno, koristeći autoritet drevnih patrijaršija, poglavar Fanara je želeo da proglasi kurs ka ujedinjenju sa Rimokatoličkom crkvom. Ovaj slučaj treba da pokaže pravoslavnom svijetu da je Vartolomej spreman na sve, uključujući i izdaju, radi sopstvene veličine i svojih papskih ambicija.',
    'Međutim, postalo je jasno da se „potpuno odobrenje“ izabranog kursa Fanara neće materijalizovati. Stav patrijaraha koji su odbili da priznaju ukrajinske raskolnike, kao i stav nekoliko drugih Pomjesnih Crkava u vezi sa sukobom između Fanara i Moskve, vredan je pažnje u tom pogledu.',
    'Nedavna proslava godišnjice patrijaršijskog služenja moskovskog patrijarha Kirila, kojoj su prisustvovali predstojatelji i delegacije dve trećine Pomjesnih pravoslavnih Crkava, može ukazivati na to da nezadovoljstvo ponašanjem patrijarha Vartolomeja raste unutar pravoslavlja. Štaviše, odbacivanje stava vođe Fanara je toliko rasprostranjeno da se jerarsi Pomjesnih Crkava nisu bojali ni kritike zbog posete Moskvi, uprkos tekućem ratu između Rusije i Ukrajine.',
    'Dakle, pravoslavni svet prestaje da bude „jednopolaran“, a Pomjesne Crkve, ohrabrene, počinju da deluju bez obzira na hegemoniju Fanara, formulišući sopstvene stavove o različitim pitanjima, uključujući i svoj stav prema ukrajinskom raskolu.',
    'Sve nedavne akcije Fanara, uključujući zahtev da sve Crkve bez izuzetka priznaju i počnu da primenjuju dokumenta Kritskog sabora, nisu ništa više od pokušaja da se institucionalno uspostave stvarni mehanizmi upravljanja na svepravoslavnom nivou, čiji će ključevi biti isključivo u rukama poglavara Istanbula.',
    'S obzirom na to da je lukavi plan Fanara propao, Vartolomej će vjerovatno pokušati da učvrsti veze sa onim grčkim Crkvama koje su priznale ukrajinske raskolnike – Aleksandrijskim patrijarhom, Grčkom i Kiparskom crkvom. Takođe može da izvrši novi pritisak i na Makedonsku pravoslavnu crkvu – Ohridsku arhiepiskopiju, kojoj će ponuditi priznanje u zamjenu za priznanje nekanonske raskolničke strukture u Ukrajini.',
    'Zbog svega toga već odavno je sazrela potreba za sazivanjem sabora pomjesnih pravoslavnih Crkava u Omanskom formatu, gdje bi poglavari jednom zauvijek donijeli presudu Vartolomeju, lišivši ga na taj način mogućnosti da osmišljava nove gluposti i produbljuje krizu u pravoslavlju.',
    'Autor: Dane Čanković',
  ],
  sourceLabel: 'Izvor:',
  sourceName: 'Sedma sila',
  highlight1: 'Dane Čanković o neuspelom pokušaju patrijarha Vartolomeja da okupi poglavare četiri drevne patrijaršije i učvrsti poziciju Fanara u pravoslavnom svetu.',
  highlight2: 'Ukrajinski crkveni raskol, odnosi Fanara i Moskve, ekumenističke ambicije i potreba za sazivanjem sabora pomesnih pravoslavnih Crkava.',
}

const ruText = {
  category: 'Новости',
  title: 'Фиаско экуменической авантюры Варфоломея',
  date: 'Опубликовано: 9 декабря 2026 г.',
  lead: 'Текст выступления Дане Чанковича на международной конференции «Каноническое единство и расколы в православном мире», состоявшейся 8 декабря 2026 года в Пресс-центре Союза журналистов Сербии по адресу: улица Князя Михаила, 6/П, Белград.',
  paragraphs: [
    'Едва мы успели понадеяться, что патриарх Варфоломей сделает шаг назад и тем самым разрешит спровоцированный им украинский церковный раскол, а также созовёт Собор Поместных Православных Церквей, как он вместо этого сделал шаг в неверном направлении, который может ещё больше подорвать его авторитет. Запланированная на 30 ноября этого года встреча предстоятелей четырёх древних Патриархатов – Иерусалимского, Антиохийского, Александрийского и Константинопольского, которую пытался организовать патриарх Варфоломей, обернулась полным фиаско.',
    'Посредством проведения подобной встречи Фанар прежде всего стремился оказать дополнительное давление на Русскую Православную Церковь и способствовать её потенциальной изоляции. Другой целью Варфоломея было добиться признания древними патриархами исключительного права Фанара предоставлять автокефалию, а затем легитимизировать курс на объединение с Римско-католической церковью. Однако всем было очевидно, что реализация всех этих пунктов одновременно в ходе запланированной встречи четырёх предстоятелей является невыполнимой задачей. Для начала предполагалось просто собрать глав древних Патриархатов и закрепить данный формат в качестве рабочего механизма, после чего Варфоломей продолжил бы последовательное воплощение своих идей.',
    'Предстоятель Антиохийской Православной Церкви первым выступил с демаршем и отказался прибыть в Стамбул. Патриарх Иоанн X сразу же уведомил официальный Фанар о том, что не будет присутствовать на этой встрече. Иерусалимский патриарх Феофил, несмотря на своё пребывание в Стамбуле, официально отказался посетить Фанар, демонстративно выразив нежелание поддерживать официальные контакты с Константинопольским патриархом. Оба этих первоиерарха недавно посетили Москву, причём предстоятель Иерусалимской Церкви побывал там несколько раз подряд. Именно поэтому встреча Пентархии превратилась в дружеский дуэт Александрийского и Константинопольского патриархов, которые действуют рука об руку с самого начала украинского кризиса.',
    'Украинский церковный раскол является одним из фундаментальных вопросов, которые Фанар пытался решить в свою пользу. Согласно имеющейся на данный момент информации, ожидалось, что одной из тем встречи станет «декларативное осуждение» позиции Русской Православной Церкви, якобы связанной с её отношением к войне на Украине. В действительности Фанар планировал «обуздать» Московский Патриархат, закрепив на уровне древних восточных Церквей свою позицию относительно создания и легализации украинских раскольников посредством признания исключительного права Константинополя предоставлять автокефалию по всему миру.',
    'Более того, патриарх Варфоломей намеревался провести через Пентархию согласованное заявление о необходимости «исцеления» Великого раскола между восточным и западным христианством. Проще говоря, используя авторитет древних Патриархатов, глава Фанара хотел провозгласить курс на объединение с Римско-католической церковью. Этот случай должен показать православному миру, что Варфоломей готов на всё, включая предательство, ради собственного величия и своих папских амбиций.',
    'Однако стало очевидно, что «полного одобрения» избранного Фанаром курса не последует. В этом отношении заслуживает внимания позиция патриархов, отказавшихся признать украинских раскольников, а также ряда других Поместных Церквей в отношении конфликта между Фанаром и Москвой.',
    'Недавнее празднование годовщины патриаршего служения Московского патриарха Кирилла, на котором присутствовали предстоятели и делегации двух третей Поместных Православных Церквей, может свидетельствовать о растущем недовольстве действиями патриарха Варфоломея внутри православного мира. Более того, неприятие позиции главы Фанара настолько широко распространено, что иерархи Поместных Церквей не побоялись даже возможной критики за посещение Москвы, несмотря на продолжающуюся войну между Россией и Украиной.',
    'Таким образом, православный мир перестаёт быть «однополярным», а Поместные Церкви, обретая уверенность, начинают действовать независимо от гегемонии Фанара, формулируя собственные позиции по различным вопросам, в том числе по отношению к украинскому церковному расколу.',
    'Все последние действия Фанара, включая требование ко всем без исключения Церквам признать и начать применять документы Критского собора, представляют собой не что иное, как попытку институционально закрепить реальные механизмы управления на всеправославном уровне, ключи от которых будут находиться исключительно в руках главы Константинопольского Патриархата.',
    'Учитывая, что хитроумный план Фанара потерпел крах, Варфоломей, вероятно, попытается укрепить связи с теми греческими Церквами, которые признали украинских раскольников, – с Александрийским патриархом, Элладской и Кипрской Православными Церквами. Он также может оказать новое давление на Македонскую Православную Церковь – Охридскую архиепископию, предложив ей признание в обмен на признание неканонической раскольнической структуры на Украине.',
    'В связи со всем этим уже давно назрела необходимость созыва Собора Поместных Православных Церквей в Оманском формате, на котором предстоятели раз и навсегда вынесли бы решение в отношении Варфоломея, лишив его тем самым возможности придумывать новые глупости и углублять кризис в православии.',
    'Автор: Дане Чанкович',
  ],
  sourceLabel: 'Источник:',
  sourceName: '«Седма сила»',
  highlight1: 'Дане Чанкович о неудачной попытке патриарха Варфоломея собрать предстоятелей четырёх древних Патриархатов и укрепить позиции Фанара в православном мире.',
  highlight2: 'Украинский церковный раскол, отношения Фанара и Москвы, экуменические амбиции и необходимость созыва Собора Поместных Православных Церквей.',
}

export default function FijaskoEkumenističkeAvantureVartolomejaPage() {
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
            sourceLabel: latinToCyrillic(srLatin.sourceLabel),
            sourceName: latinToCyrillic(srLatin.sourceName),
            highlight1: latinToCyrillic(srLatin.highlight1),
            highlight2: latinToCyrillic(srLatin.highlight2),
            imageAlt: 'AI илустрација: ватерполисткиња са лоптом у базену, поред пехара и МВП статуете',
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
            text="Pogledaj ovu vest na sajtu Istok Info Pult"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/10"
        >
          <img
            src="/static/images/fijasko.jpg"
          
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
            <p>
              {content.sourceLabel}{' '}
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-yellow-400 underline underline-offset-4 transition-colors hover:text-yellow-300"
              >
                {content.sourceName}
              </a>
            </p>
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

          <CommentsSection postSlug="fijasko-ekumenističke-avanture-vartolomeja" />
        </motion.div>
      </article>
    </main>
  )
}
