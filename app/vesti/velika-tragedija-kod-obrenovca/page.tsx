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
  title: 'VELIKA TRAGEDIJA KOD OBRENOVCA – NAJMANJE 11 POGINULIH U RAZORNIM EKSPLOZIJAMA U BARIČU',
  date: 'Objavljeno: 12. decembar 2026.',
  lead: 'Srbiju je jutros potresla velika tragedija nakon što je u ranim jutarnjim časovima u fabrici namenske industrije „Prva iskra – Namenska“ u Bariču kod Obrenovca došlo do serije razornih eksplozija, koje su odnele ljudske živote, ostavile veliki broj povređenih i prouzrokovale ogromnu materijalnu štetu.',
  paragraphs: [
    'Prema poslednjim zvaničnim podacima koje je saopštio načelnik Sektora za vanredne situacije Ministarstva unutrašnjih poslova Luka Čaušić, potvrđeno je da je najmanje 11 osoba izgubilo život, dok su 1.642 osobe zatražile medicinsku pomoć. Među stradalima je i vatrogasac-spasilac koji je izgubio život obavljajući svoju dužnost.',
    'Silina eksplozija izazvala je velika oštećenja na stambenim i drugim objektima. Brojne porodične kuće pretrpele su teška oštećenja, a među povređenima ima i dece.',
    'Na teritoriji gradske opštine Obrenovac proglašena je vanredna situacija, dok je nadležni krizni štab doneo odluku o evakuaciji stanovništva Bariča. Za prihvat i privremeni smeštaj ugroženih građana određene su obrenovačke osnovne škole.',
    'Na terenu su angažovane brojne vatrogasno-spasilačke jedinice, pripadnici policije, ekipe Hitne pomoći i druge nadležne službe. Spasilački timovi pretražuju oštećene objekte u potrazi za stradalima i povređenima, dok su zdravstvene ustanove u Beogradu mobilisale svoje kapacitete za zbrinjavanje pacijenata.',
    'Povodom tragedije sazvana je hitna sednica Vlade Republike Srbije, kao i sednica Republičkog štaba za vanredne situacije.',
    'Tačan uzrok eksplozija za sada nije utvrđen, a istragu vodi Javno tužilaštvo za organizovani kriminal. Konačne razmere ove tragedije još nisu poznate.',
    'U ovim teškim trenucima posebno je važno pokazati solidarnost sa porodicama nastradalih, povređenima i svim građanima koji su ostali bez svojih domova ili pretrpeli posledice ove nesreće.',
    'Redakcija Istok Info Pulta izražava najdublje saučešće porodicama nastradalih, povređenima želi brz i uspešan oporavak, a svim pripadnicima spasilačkih službi snagu i istrajnost u obavljanju njihove teške i odgovorne dužnosti.'
  ],
  highlight1: 'Najmanje 11 osoba izgubilo je život u razornim eksplozijama u fabrici „Prva iskra“ u Bariču kod Obrenovca, dok su 1.642 osobe zatražile medicinsku pomoć. Među stradalima je i vatrogasac-spasilac.',
  highlight2: 'Proglašena je vanredna situacija na teritoriji Obrenovca i naređena evakuacija stanovništva Bariča. Spasilačke ekipe pretražuju oštećene objekte, dok uzrok eksplozija još nije utvrđen.',
}

const ruText = {
  category: 'Новости',
  title: 'ТРАГЕДИЯ ПОД ОБРЕНОВАЦЕМ — НЕ МЕНЕЕ 11 ЧЕЛОВЕК ПОГИБЛИ В РЕЗУЛЬТАТЕ МОЩНЫХ ВЗРЫВОВ В БАРИЧЕ',
  date: 'Опубликовано: 12 декабря 2026 г.',
  lead: 'Сегодня утром Сербию потрясла страшная трагедия. В ранние утренние часы на предприятии оборонной промышленности «Прва Искра — Наменска» в Бариче под Обреновацем произошла серия мощных взрывов, которые унесли человеческие жизни, привели к многочисленным пострадавшим и причинили огромный материальный ущерб.',
  paragraphs: [
    'Согласно последним официальным данным, озвученным начальником Сектора по чрезвычайным ситуациям Министерства внутренних дел Сербии Лукой Чаушичем, не менее 11 человек погибли, а 1 642 человека обратились за медицинской помощью. Среди погибших — пожарный-спасатель, отдавший жизнь при исполнении служебного долга.',
    'Мощные взрывы привели к значительным повреждениям жилых домов и других объектов. Многие частные дома получили серьёзные повреждения. Среди пострадавших есть дети.',
    'На территории муниципалитета Обреновац объявлен режим чрезвычайной ситуации, а соответствующий кризисный штаб принял решение об эвакуации жителей Барича. Для приёма и временного размещения пострадавших граждан выделены общеобразовательные школы Обреноваца.',
    'На месте происшествия работают многочисленные пожарно-спасательные подразделения, сотрудники полиции, бригады скорой медицинской помощи и другие профильные службы. Спасательные команды обследуют повреждённые здания в поисках погибших и пострадавших, а медицинские учреждения Белграда мобилизовали свои ресурсы для оказания помощи пациентам.',
    'В связи с трагедией было созвано экстренное заседание Правительства Республики Сербии, а также заседание Республиканского штаба по чрезвычайным ситуациям.',
    'Точная причина взрывов пока не установлена. Расследование ведёт Прокуратура по борьбе с организованной преступностью. Окончательные масштабы трагедии остаются неизвестными.',
    'В эти тяжёлые минуты особенно важно проявить солидарность с семьями погибших, пострадавшими и всеми гражданами, которые лишились своих домов или столкнулись с последствиями этой катастрофы.',
    'Редакция «Исток Инфо Пульт» выражает глубочайшие соболезнования семьям погибших, желает пострадавшим скорейшего выздоровления, а всем сотрудникам спасательных служб — сил и стойкости в исполнении их тяжёлого и ответственного долга.'
  ],
  highlight1: 'Не менее 11 человек погибли в результате мощных взрывов на предприятии «Прва Искра» в Бариче под Обреновацем, а 1 642 человека обратились за медицинской помощью. Среди погибших — пожарный-спасатель.',
  highlight2: 'На территории Обреноваца объявлен режим чрезвычайной ситуации и принято решение об эвакуации жителей Барича. Спасательные подразделения обследуют повреждённые здания, в то время как причины взрывов остаются неизвестными.',
}

export default function VelikaTragedijaKodObrenovcaPage() {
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
            imageAlt: 'АИ илустрација трагедије у Баричу код Обреновца, са оштећеним индустријским објектима, димом и ватрогасно-спасилачким возилима',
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
            src="/static/images/velika-tragedija-kod-obrenovca.jpg"
          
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

          <div className="mt-10 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-6 text-center">
            <p className="text-xl font-extrabold tracking-wide text-white uppercase md:text-2xl">
              {content.highlight1}
            </p>

            <div className="mx-auto my-4 h-px w-24 bg-yellow-400/40" />

            <p className="text-lg font-bold tracking-wide text-yellow-300 uppercase md:text-xl">
              {content.highlight2}
            </p>
          </div>

          <CommentsSection postSlug="velika-tragedija-kod-obrenovca" />
        </motion.div>
      </article>
    </main>
  )
}
