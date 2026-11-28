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
  title: 'RUSI – ŽRTVE USTAŠKIH ZLOČINA',
  date: 'Objavljeno: 28. novembar 2026.',
  lead: 'Nezavisna Država Hrvatska (NDH) nemilosrdno se i zverski obračunavala ne samo sa Srbima, već i sa Rusima, kako na prostoru NDH, tako i na teritoriji tadašnjeg Sovjetskog Saveza.',
  paragraphs: [
    'Prema pojedinim svedočenjima, ustaše koje su se pripremale za odlazak na Istočni front deo svojih priprema obavljale su u logoru Jasenovac.',
    'Pripadnicima ustaško-domobranskih jedinica na Istočnom frontu pripisuju se zločini nad ruskim civilnim stanovništvom, uključujući žene, decu i starce. U izvornom tekstu navodi se i njihova saradnja sa pripadnicima ukrajinskih nacionalističkih formacija, kao i učešće u takozvanom „čišćenju“ pozadine fronta, paljenju naselja, mučenju i ubijanju civila.',
    'O pripremama za odlazak na Istočni front u Jasenovcu svedoči logoraš Đuro Pazdrijan, Hrvat iz sela Prnjarovca kod Čazme:',
    '„Odavde me spasio jedan mladić. Ovdje u krugu vidio sam 40 mladića sa područja Čazme koji su se spremali za Istočni front.“',
    'Izvor: „Riječi koje nisu zaklane“, knjiga 12, Jasenovac, 1977, str. 34.',
    'Stradanje Rusa u Jasenovcu',
    'U samom logorskom kompleksu Jasenovac stradali su i Rusi koji su živeli na prostoru NDH. Poput srpskog stanovništva, bili su izloženi progonima, mučenju i ubijanju.',
    'O stradanju jedne ruske glumice u logoru Stara Gradiška svedoči Đorđe Miliša:',
    '„Zatočenica, ruska glumica, ležala je bolesna u podrumu ‘Kule’ (mučilišta u logoru Stara Gradiška). Slaba i iznemogla nije se mogla ni pomicati. Mnoštvo velikih štakora, navaljivali su na nju i jeli je živu...“',
    'Izvor: Đorđe Miliša, „U mučilištu – paklu Jasenovac“, Zagreb, 1945, str. 271.',
    'Stradanje ruskih monahinja na Fruškoj gori',
    'Ustaške vlasti su u pravoslavnim manastirima na Fruškoj gori uvodile prinudne upravnike. Manastiri su paljeni i pljačkani, dok je monaštvo proterivano, odvođeno u logore i ubijano.',
    'Posebno mesto u sećanju na stradanje ruskog stanovništva zauzima manastir Kuveždin. Prema navodima izvornog teksta, u ovom manastiru na svirep način ubijene su i ruske monahinje, među kojima su bile devojke iz ruskih grofovskih porodica, pripadnice zajednice belih emigranata koji su se na ove prostore doselili nakon Oktobarske revolucije.',
    'Stradanje Rusa na prostoru Nezavisne Države Hrvatske predstavlja deo istorije stradanja pravoslavnog stanovništva tokom Drugog svetskog rata, o kojem je neophodno govoriti, istraživati ga i čuvati sećanje na njegove žrtve.',
    'Očuvanje istorijskog pamćenja i svedočenja o stradanju nevinih ljudi naša je obaveza prema žrtvama, ali i prema budućim generacijama.'
  ],
  
  highlight1: 'Među žrtvama ustaškog režima Nezavisne Države Hrvatske nalazili su se i pripadnici ruskog stanovništva.',
  highlight2: 'Svedočenja logoraša i istorijski zapisi čuvaju sećanje na stradanje Rusa tokom Drugog svetskog rata.',
}

const ruText = {
  category: 'Новости',
  title: 'РУССКИЕ — ЖЕРТВЫ ПРЕСТУПЛЕНИЙ УСТАШЕЙ',
  date: 'Опубликовано: 28 ноября 2026 г.',
  lead: 'Независимое государство Хорватия (НГХ) беспощадно и жестоко расправлялось не только с сербами, но и с русскими — как на территории самого НГХ, так и на территории тогдашнего Советского Союза.',
  paragraphs: [
    'Согласно отдельным свидетельствам, усташи, готовившиеся к отправке на Восточный фронт, проходили часть подготовки в концентрационном лагере Ясеновац.',
    'Участникам усташско-домобранских подразделений на Восточном фронте приписываются преступления против русского мирного населения, в том числе женщин, детей и стариков. В исходном тексте также говорится об их сотрудничестве с участниками украинских националистических формирований и участии в так называемых «зачистках» тыла фронта, сожжении населённых пунктов, пытках и убийствах мирных жителей.',
    'О подготовке к отправке на Восточный фронт в Ясеноваце свидетельствует бывший узник лагеря Джуро Паздриян, хорват из села Прняровац близ Чазмы:',
    '«Отсюда меня спас один молодой человек. Здесь, на территории лагеря, я видел 40 молодых людей из окрестностей Чазмы, которые готовились к отправке на Восточный фронт».',
    'Источник: «Riječi koje nisu zaklane» («Слова, которые не были убиты»), книга 12, Ясеновац, 1977, с. 34.',
    'Гибель русских в Ясеноваце',
    'В самом лагерном комплексе Ясеновац погибали и русские, проживавшие на территории Независимого государства Хорватия. Как и сербское население, они подвергались преследованиям, пыткам и убийствам.',
    'О страданиях одной русской актрисы в лагере Стара-Градишка свидетельствует Джордже Милиша:',
    '«Заключённая, русская актриса, лежала больная в подвале “Башни” (места пыток в лагере Стара-Градишка). Слабая и обессиленная, она не могла даже пошевелиться. Множество огромных крыс набрасывались на неё и пожирали её заживо…»',
    'Источник: Джордже Милиша, «U mučilištu – paklu Jasenovac» («В застенках — аду Ясеноваца»), Загреб, 1945, с. 271.',
    'Гибель русских монахинь на Фрушка-Горе',
    'Власти усташей назначали принудительных управляющих в православных монастырях Фрушка-Горы. Монастыри подвергались поджогам и разграблению, а монашествующих изгоняли, отправляли в концентрационные лагеря и убивали.',
    'Особое место в памяти о страданиях русского населения занимает монастырь Кувеждин. Согласно сведениям, приведённым в исходном тексте, в этом монастыре были жестоко убиты русские монахини, среди которых были девушки из русских графских семей, принадлежавших к общине белых эмигрантов, переселившихся в эти края после Октябрьской революции.',
    'Страдания русских на территории Независимого государства Хорватия являются частью истории трагедии православного населения в годы Второй мировой войны, которую необходимо изучать, о которой необходимо говорить и память о жертвах которой необходимо сохранять.',
    'Сохранение исторической памяти и свидетельств о страданиях невинных людей — наш долг перед жертвами и будущими поколениями.'

  ],
  
  highlight1: 'Среди жертв режима усташей Независимого государства Хорватия были и представители русского населения.',
  highlight2: 'Свидетельства узников концлагерей и исторические документы сохраняют память о страданиях русских в годы Второй мировой войны.',
}

export default function RusiZrtveUstaskihZlocinaPage() {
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
            src="/static/images/rusi-zrtve-ustaskih-zlocina.jpg"
            alt={content.title}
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

          <CommentsSection postSlug="rusi-zrtve-ustaskih-zlocina" />
        </motion.div>
      </article>
    </main>
  )
}