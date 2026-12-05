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
  title: 'VELIKO NAUČNO PRIZNANJE – HELENA MILJKOVIĆ DOBITNICA NAGRADE ZA NAJBOLJU DOKTORSKU DISERTACIJU U LOZANI',
  date: 'Objavljeno: 05. decembar 2026.',
  lead: 'Izuzetno naučno dostignuće Helene Miljković privuklo je pažnju međunarodne akademske zajednice. Švajcarski federalni institut za tehnologiju u Lozani (EPFL), jedna od vodećih evropskih naučnoistraživačkih institucija, dodelio joj je nagradu za najbolju doktorsku disertaciju u oblasti mikrosistema i mikroelektronike za 2026. godinu.',
  paragraphs: [
    'Vest o ovom značajnom uspehu objavljena je 30. novembra 2026. godine na zvaničnom portalu Instituta.',
    'Nagrada predstavlja najviše priznanje doktorskog programa EDMI (Microsystems and Microelectronics) i dodeljuje se za izuzetan naučni doprinos u ovoj oblasti.',
    'Helena Miljković je svoju doktorsku disertaciju pod nazivom „Scanning ion-conductance spectroscopy and force microscopy of biomolecules“ (Skenirajuća spektroskopija jonske provodljivosti i mikroskopija sila biomolekula) odbranila u julu 2026. godine.',
    'Istraživanje je sprovedeno pod mentorstvom profesorke Aleksandre Radenović u Laboratoriji za biologiju na nanoskali (LBEN), koja posluje u okviru Škole za inženjerstvo EPFL-a.',
    'Njen naučni rad posvećen je razvoju naprednih metoda za detekciju i proučavanje pojedinačnih biomolekula, njihovih struktura i fizičkih svojstava. Rezultati istraživanja doprinose razvoju nanotehnologije, molekularne biologije i biomedicinske dijagnostike, otvarajući mogućnosti za dalja naučna i tehnološka dostignuća.',
    'Pored Helene Miljković, posebna priznanja doktorskog programa EDMI dobili su i istraživači Sanđaj Manoharan i Silvan Štetler, čije su disertacije svrstane među najuspešnije u ovoj naučnoj oblasti.',
    'Uspeh Helene Miljković predstavlja primer koliko znanje, predanost, istrajnost i dugogodišnji istraživački rad mogu doprineti napretku savremene nauke.',
    'U vremenu kada naučna i tehnološka dostignuća oblikuju budućnost čovečanstva, ovakvi uspesi zaslužuju posebnu pažnju javnosti i predstavljaju dragocenu inspiraciju novim generacijama istraživača.',
    'Redakcija portala Istok Info Pult upućuje iskrene čestitke Heleni Miljković na ovom izuzetnom naučnom priznanju, uz želje za brojne buduće uspehe u njenoj naučnoj karijeri.'
  ],
  highlight1: 'Helena Miljković dobitnica je najvišeg priznanja doktorskog programa EDMI Švajcarskog federalnog instituta za tehnologiju u Lozani za 2026. godinu.',
  highlight2: 'Njeno nagrađeno istraživanje otvara nove mogućnosti u proučavanju biomolekula, razvoju nanotehnologije i unapređenju biomedicinske dijagnostike.',
}

const ruText = {
  category: 'Новости',
  title: 'ВЫСОКОЕ НАУЧНОЕ ПРИЗНАНИЕ — ХЕЛЕНА МИЛЬКОВИЧ УДОСТОЕНА ПРЕМИИ ЗА ЛУЧШУЮ ДОКТОРСКУЮ ДИССЕРТАЦИЮ В ЛОЗАННЕ',
  date: 'Опубликовано: 5 декабря 2026 г.',
  lead: 'Выдающееся научное достижение Хелены Милькович привлекло внимание международного академического сообщества. Федеральная политехническая школа Лозанны (EPFL), один из ведущих научно-исследовательских центров Европы, присудила ей премию за лучшую докторскую диссертацию в области микросистем и микроэлектроники за 2026 год.',
  paragraphs: [
    'Информация об этом значительном достижении была опубликована 30 ноября 2026 года на официальном портале института.',
    'Данная премия является высшей наградой докторской программы EDMI (Microsystems and Microelectronics) и присуждается за выдающийся научный вклад в эту область.',
    'Хелена Милькович защитила свою докторскую диссертацию под названием «Scanning ion-conductance spectroscopy and force microscopy of biomolecules» («Сканирующая спектроскопия ионной проводимости и силовая микроскопия биомолекул») в июле 2026 года.',
    'Исследование проводилось под научным руководством профессора Александры Раденович в Лаборатории биологии наномасштаба (LBEN), входящей в состав Инженерной школы EPFL.',
    'Её научная работа посвящена разработке передовых методов обнаружения и изучения отдельных биомолекул, их структуры и физических свойств. Результаты исследования способствуют развитию нанотехнологий, молекулярной биологии и биомедицинской диагностики, открывая возможности для дальнейших научных и технологических достижений.',
    'Помимо Хелены Милькович, специальные награды докторской программы EDMI получили исследователи Санджай Манохаран и Сильван Штеттлер, диссертации которых вошли в число лучших научных работ в данной области.',
    'Успех Хелены Милькович является примером того, насколько знания, целеустремлённость, настойчивость и многолетняя исследовательская деятельность могут способствовать развитию современной науки.',
    'В эпоху, когда научные и технологические достижения определяют будущее человечества, подобные успехи заслуживают особого общественного внимания и служат источником вдохновения для новых поколений исследователей.',
    'Редакция портала Istok Info Pult сердечно поздравляет Хелену Милькович с этим выдающимся научным признанием и желает ей дальнейших успехов в научной карьере.'
  ],
  highlight1: 'Хелена Милькович удостоена высшей награды докторской программы EDMI Федеральной политехнической школы Лозанны за 2026 год.',
  highlight2: 'Её отмеченное наградой исследование открывает новые возможности для изучения биомолекул, развития нанотехнологий и совершенствования биомедицинской диагностики.',
}

export default function HelenaMiljkovicNagradaZaNajboljuDoktorskuDisertacijuPage() {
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
            src="/static/images/helena-miljkovic.jpg"
          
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

          <CommentsSection postSlug="helena-miljkovic-nagrada-za-najbolju-doktorsku-disertaciju" />
        </motion.div>
      </article>
    </main>
  )
}
