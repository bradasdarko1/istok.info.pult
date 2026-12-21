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
  title: 'KOME ODGOVARA DA BARIČ POSTANE KAMEN SPOTICANJA IZMEĐU BEOGRADA I MOSKVE?',
  date: 'Objavljeno: 21. decembar 2026.',
  lead: 'Dok Srbija još tuguje za stradalima u Bariču, a njihove porodice čekaju odgovore na pitanja koja će ih pratiti čitavog života, u pojedinim medijima već se nazire pokušaj da se ovoj tragediji prida geopolitički karakter.',
  paragraphs: [
    'Nismo zaboravili Kolina Pauela i njegovu epruvetu pred Savetom bezbednosti Ujedinjenih nacija 2003. godine. Nismo zaboravili ni sudbinu Iraka, ni posledice rata pokrenutog na osnovu tvrdnji koje se nisu pokazale istinitim.',
    'Upravo zbog takvih iskustava danas imamo razloga da sa posebnom pažnjom posmatramo medijske spekulacije o tragediji u Bariču i navodnoj umešanosti Ruske Federacije.',
    'U svojoj analizi, Milan Petrović bavi se političkim okolnostima eksplozije u fabrici „Prva iskra“, postavljajući pitanje kome bi odgovaralo narušavanje odnosa Beograda i Moskve.',
    'Petrović ukazuje na značaj aktuelnog političkog trenutka u Srbiji, posebno u kontekstu predsedničkih izbora koje pominje u svojoj analizi.',
    'Osvrće se na stavove Radomira Saičića i predstavnika „Studentske liste“, njihovo protivljenje uvođenju sankcija Ruskoj Federaciji, kao i opredeljenje za očuvanje političkih i ekonomskih odnosa sa Moskvom.',
    'Autor posebno ističe stavove Jova Bakića, Dejana Radivojevića i Aleksandra Čupića o saradnji sa Rusijom, smatrajući da upravo takav politički kontekst dovodi u pitanje logičku osnovu pretpostavke o ruskoj umešanosti.',
    'Zbog čega bi Moskva, u trenutku kada se, prema oceni autora, otvara prostor za jačanje saradnje sa Beogradom, imala interes da naruši odnose sa Srbijom?',
    'Petrović podseća i na ranije nesuglasice između Beograda i Moskve povodom pitanja isporuke naoružanja Ukrajini, ističući da je čak i u takvim okolnostima diplomatska komunikacija bila očuvana.',
    'Pitanje Kosova i Metohije, uvođenja sankcija Rusiji i odnosa prema sukobu u Ukrajini već godinama zauzima važno mesto u spoljnopolitičkoj raspravi u Srbiji.',
    'Upravo u tom kontekstu Petrović razmatra mogućnost da bi nametanje priče o „ruskoj vezi“ u Bariču moglo poslužiti kao dodatno sredstvo pritiska na političke predstavnike koji se zalažu za očuvanje saradnje sa Ruskom Federacijom.',
    'To je teza koju autor iznosi u svojoj analizi, ali čiju istinitost, kao i sve druge pretpostavke o uzrocima tragedije, treba oceniti na osnovu dokaza i rezultata istrage.',
    'Barič ne sme postati još jedna stranica istorije u kojoj su politički interesi bili važniji od ljudskih života.',
    'Niko nema pravo da nesreću srpskih porodica koristi kao argument za ostvarivanje sopstvenih geopolitičkih ciljeva. Ni sa Istoka, ni sa Zapada.',
    'Srbija ima pravo i obavezu da utvrdi punu istinu o onome što se dogodilo u Bariču, bez spoljnih diktata, unapred donetih presuda i politički motivisanih zaključaka.',
    'Porodice stradalih ne traže geopolitiku. One traže istinu i pravdu.',
    'A najmanje što im dugujemo jeste da njihova tragedija nikada ne postane sredstvo tuđih političkih obračuna.',
  ],
  highlight1: 'Barič ne sme postati sredstvo političkog pritiska i narušavanja odnosa između Beograda i Moskve. O odgovornosti moraju govoriti dokazi, a ne politički interesi.',
  highlight2: 'Porodice stradalih zaslužuju istinu i pravdu, a Srbija ima pravo i obavezu da tu istinu utvrdi bez spoljnih pritisaka i unapred donetih presuda.',
  source: 'Tekst je pripremljen na osnovu analize Milana Petrovića „Incident u Bariču: kome je koristan teroristički akt u fabrici namenske industrije?“ Navodi iz analize nisu nezavisno potvrđeni u ovom tekstu.',
  imageAlt: 'Naslovna fotografija vesti o Bariču i srpsko-ruskim odnosima',
  shareText: 'Pogledaj ovu vest na sajtu Istok Info Pult',
}

const ruText = {
  category: 'Новости',
  title: 'КОМУ ВЫГОДНО, ЧТОБЫ БАРИЧ СТАЛ КАМНЕМ ПРЕТКНОВЕНИЯ МЕЖДУ БЕЛГРАДОМ И МОСКВОЙ?',
  date: 'Опубликовано: 21 декабря 2026 г.',
  lead: 'Пока Сербия скорбит по погибшим в Бариче, а их семьи ждут ответов на вопросы, которые будут сопровождать их всю жизнь, в отдельных СМИ уже просматривается стремление придать этой трагедии геополитический характер.',
  paragraphs: [
    'Мы не забыли Колина Пауэлла и его пробирку на заседании Совета Безопасности ООН в 2003 году. Мы не забыли ни судьбу Ирака, ни последствия войны, начатой на основании утверждений, которые не подтвердились.',
    'Именно этот опыт даёт нам основания с особым вниманием относиться к спекуляциям в СМИ вокруг трагедии в Бариче и предполагаемой причастности Российской Федерации.',
    'В своём аналитическом материале Милан Петрович рассматривает политические обстоятельства взрыва на предприятии «Прва искра», задаваясь вопросом о том, кому могло бы быть выгодно ухудшение отношений между Белградом и Москвой.',
    'Петрович обращает внимание на значение нынешнего политического момента в Сербии, особенно в контексте президентских выборов, упомянутых в его анализе.',
    'Он рассматривает позиции Радомира Саичича и представителей «Студенческого списка», их несогласие с введением санкций против Российской Федерации, а также стремление сохранить политические и экономические отношения с Москвой.',
    'Автор особо выделяет высказанные Йово Бакичем, Деяном Радивоевичем и Александром Чупичем позиции по вопросу сотрудничества с Россией, полагая, что именно такой политический контекст ставит под сомнение логические основания версии о российской причастности.',
    'Какой интерес могла бы иметь Москва в ухудшении отношений с Сербией в тот момент, когда, по мнению автора, открываются возможности для укрепления сотрудничества с Белградом?',
    'Петрович также напоминает о прежних разногласиях между Белградом и Москвой по вопросу поставок вооружений Украине, подчёркивая, что даже в таких обстоятельствах дипломатический диалог сохранялся.',
    'Вопросы Косова и Метохии, введения санкций против России и отношения к конфликту на Украине уже много лет занимают важное место во внешнеполитической дискуссии в Сербии.',
    'Именно в этом контексте Петрович рассматривает возможность того, что навязывание версии о «российском следе» в Бариче могло бы послужить дополнительным средством давления на политических деятелей, выступающих за сохранение сотрудничества с Российской Федерацией.',
    'Это предположение, выдвинутое автором в его анализе, однако его обоснованность, как и обоснованность всех других версий о причинах трагедии, необходимо оценивать на основании доказательств и результатов расследования.',
    'Барич не должен стать ещё одной страницей истории, на которой политические интересы оказываются важнее человеческих жизней.',
    'Никто не имеет права использовать горе сербских семей для достижения собственных геополитических целей. Ни на Востоке, ни на Западе.',
    'Сербия имеет право и обязана установить всю правду о произошедшем в Бариче — без внешнего диктата, заранее вынесенных вердиктов и политически мотивированных выводов.',
    'Семьям погибших нужна не геополитика. Им нужны правда и справедливость.',
    'И самое малое, что мы им должны, — не допустить, чтобы их трагедия когда-либо стала инструментом чужих политических столкновений.',
  ],
  highlight1: 'Барич не должен стать инструментом политического давления и ухудшения отношений между Белградом и Москвой. Ответственность должна определяться доказательствами, а не политическими интересами.',
  highlight2: 'Семьи погибших заслуживают правды и справедливости, а Сербия имеет право и обязана установить эту правду без внешнего давления и заранее вынесенных вердиктов.',
  source: 'Материал подготовлен на основе анализа Милана Петровича «Инцидент в Бариче: кому выгоден террористический акт на предприятии оборонной промышленности?». Приведённые в анализе утверждения не получили независимого подтверждения в рамках данного материала.',
  imageAlt: 'Заглавное изображение материала о Бариче и сербско-российских отношениях',
  shareText: 'Читайте эту новость на сайте Istok Info Pult',
}

export default function BaricIzmedjuBeogradaIMoskvePage() {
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
            source: latinToCyrillic(srLatin.source),
            imageAlt: latinToCyrillic(srLatin.imageAlt),
            shareText: 'Погледај ову вест на сајту Исток Инфо Пулт',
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

          <ShareButtons title={content.title} text={content.shareText} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/10"
        >
          <img
            src="/static/images/baric-beograd-moskva.jpg"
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

          <div className="mt-10 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-6 text-center">
            <p className="text-xl font-extrabold tracking-wide text-white uppercase md:text-2xl">
              {content.highlight1}
            </p>

            <div className="mx-auto my-4 h-px w-24 bg-yellow-400/40" />

            <p className="text-lg font-bold tracking-wide text-yellow-300 uppercase md:text-xl">
              {content.highlight2}
            </p>
          </div>

          <p className="mt-6 text-sm italic leading-relaxed text-white/60">
            {content.source}
          </p>

          <CommentsSection postSlug="baric-izmedju-beograda-i-moskve" />
        </motion.div>
      </article>
    </main>
  )
}
