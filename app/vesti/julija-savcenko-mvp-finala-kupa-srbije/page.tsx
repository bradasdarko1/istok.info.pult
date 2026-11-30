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
  title: 'Julija Savčenko najkorisnija igračica finala Kupa Srbije: „Zahvalna sam i ponosna“',
  date: 'Objavljeno: 30. novembar 2026.',
  imageAlt: 'AI ilustracija: vaterpolistkinja sa loptom u bazenu, pored pehara i MVP statuete',
  lead: 'Vaterpolistkinja Vojvodine Julija Savčenko proglašena je za najkorisniju igračicu (MVP) finala Kupa Srbije, u kojem su Novosađanke u subotu, 28. novembra, na bazenu u Futogu savladale Partizan rezultatom 24:6, piše novosadski Dnevnik.',
  paragraphs: [
    'Vojvodina je finale rešila već u prvom poluvremenu. Posle prve četvrtine bilo je 4:1, a u drugoj su Novosađanke postigle osam golova bez primljenog i na odmor otišle sa 12:1. Utakmica je završena rezultatom 24:6 (4:1, 8:0, 6:3, 6:2).',
    'Najefikasnija u redovima Vojvodine bila je Melanija Šegulja sa šest golova, a Isidora Damnjanović postigla je pet. Kod Partizana je Aleksandra Trmčić bila strelac tri puta.',
    'Prema pisanju Dnevnika, Vojvodina je ovim trofejem sedmi put uzastopno osvojila Kup Srbije, a do finala je stigla posle pobede nad Palilulom 19:6 u polufinalu. Za Juliju Savčenko ovo je peti trofej nacionalnog kupa sa Vojvodinom, a MVP priznanje uručila joj je Slađana Drezgić, bivša trenerica ekipe i predsednica Gradskog sportskog saveza Novog Sada.',
    '„Jako sam zahvalna i ponosna prvo na sebe, a zahvaljujem se i ekipi, jer sam zahvaljujući njima i njihovim asistencijama davala golove. Veoma sam zadovoljna, kako sopstvenim učinkom, tako i novim peharom u vitrinama Vojvodine“, izjavila je Savčenko za Dnevnik.',
    'Ona je navela da deo igračica Vojvodine nastupa za reprezentaciju Srbije na turniru Divizije 2 Svetskog kupa od 7. do 13. decembra u Portugaliji. Posle toga ekipu u januaru čekaju drugi turnir Regionalne lige i Konferens kup. „Plan nam je da se ove sezone plasiramo na ‘fajnal ejt’ Konferens kupa i daćemo sve od sebe da se domognemo tog cilja“, rekla je Savčenko.',
    'Kao najozbiljnije rivale u Regionalnoj ligi izdvojila je hrvatske klubove Jadran, Mladost i Jug. „Plan nam je da osvojimo Regionalnu ligu“, poručila je.',
    'Trener Vojvodine Vladimir Bajković ocenio je posle finala da je njegova ekipa opravdala ulogu favorita i da je dominacija igračica bila veća nego što je očekivao, prenosi Tanjug.',
  ],
  highlight1: 'Vojvodina – Partizan 24:6 (4:1, 8:0, 6:3, 6:2), finale Kupa Srbije, Futog, 28. novembar 2026.',
  highlight2: '„Veoma sam zadovoljna, kako sopstvenim učinkom, tako i novim peharom u vitrinama Vojvodine.“ — Julija Savčenko',
}

const ruText = {
  category: 'Новости',
  title: 'Юлия Савченко — самый ценный игрок финала Кубка Сербии: «Я благодарна и горжусь»',
  date: 'Опубликовано: 30 ноября 2026 г.',
  imageAlt: 'ИИ-иллюстрация: ватерполистка с мячом в бассейне рядом с кубком и статуэткой MVP',
  lead: 'Ватерполистка «Войводины» Юлия Савченко признана самым ценным игроком (MVP) финала Кубка Сербии, в котором новосадки в субботу, 28 ноября, в бассейне в Футоге обыграли «Партизан» со счётом 24:6, сообщает новосадская газета «Дневник».',
  paragraphs: [
    '«Войводина» решила исход финала уже в первой половине. После первой четверти счёт был 4:1, во второй новосадки забили восемь мячей, не пропустив ни одного, и ушли на перерыв при счёте 12:1. Матч завершился со счётом 24:6 (4:1, 8:0, 6:3, 6:2).',
    'Самой результативной в составе «Войводины» стала Мелания Шегуля с шестью голами, Исидора Дамнянович забила пять. У «Партизана» три мяча забила Александра Трмчич.',
    'По данным «Дневника», «Войводина» выиграла Кубок Сербии седьмой раз подряд, а в финал вышла после победы над «Палилулой» со счётом 19:6 в полуфинале. Для Юлии Савченко это пятый национальный кубок в составе «Войводины». Приз MVP ей вручила Сладжана Дрезгич, бывший тренер команды и председатель Городского спортивного союза Нови-Сада.',
    '«Я очень благодарна и горжусь прежде всего собой, а также благодарю команду, ведь благодаря им и их передачам я забивала голы. Я очень довольна как своей игрой, так и новым трофеем в витрине „Войводины“», — сказала Савченко «Дневнику».',
    'По её словам, часть игроков «Войводины» выступит за сборную Сербии на турнире Второго дивизиона Кубка мира с 7 по 13 декабря в Португалии. После этого команду в январе ждут второй тур Региональной лиги и Кубок конференций. «Наш план — в этом сезоне выйти в „финал восьми“ Кубка конференций, и мы сделаем всё, чтобы добиться этой цели», — сказала Савченко.',
    'Самыми серьёзными соперниками в Региональной лиге она назвала хорватские клубы «Ядран», «Младост» и «Юг». «Наш план — выиграть Региональную лигу», — заявила она.',
    'Тренер «Войводины» Владимир Байкович после финала отметил, что команда оправдала роль фаворита, а превосходство его игроков оказалось больше, чем он ожидал, передаёт Танюг.',
  ],
  highlight1: '«Войводина» — «Партизан» 24:6 (4:1, 8:0, 6:3, 6:2), финал Кубка Сербии, Футог, 28 ноября 2026 г.',
  highlight2: '«Я очень довольна как своей игрой, так и новым трофеем в витрине „Войводины“». — Юлия Савченко',
}

export default function JulijaSavcenkoMvpFinalaKupaSrbijePage() {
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
            src="/static/images/julija-savcenko-mvp-finala-kupa-srbije.jpg"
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

          <CommentsSection postSlug="julija-savcenko-mvp-finala-kupa-srbije" />
        </motion.div>
      </article>
    </main>
  )
}
