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
  title: 'JEDAN POGLED IZ SRPSKE NA PREDSEDNIČKE IZBORE U SRBIJI',
  date: 'Objavljeno: 03. decembar 2026.',
  lead: 'Predstojeći predsednički izbori u Srbiji, prema oceni autora analize objavljene na portalu „Sedma sila“, mogli bi ponovo proteći u referendumskoj atmosferi. Ovoga puta politička borba mogla bi se odvijati oko kandidata „Studentske liste – Studenti ponovo pobeđuju“, akademika Radomira Saičića.',

  paragraphs: [
    'Postavlja se pitanje kakvu bi strategiju Srpska napredna stranka i Aleksandar Vučić mogli primeniti u predstojećoj predsedničkoj kampanji.',

    'Strategija političkog iznenađenja',

    'Autor analize podseća da je još 31. oktobra 2026. godine, neposredno nakon parlamentarnih izbora, izneo procenu da SNS neće imati svog predsedničkog kandidata i da bi pobedu mogao ostvariti kandidat Studentske liste.',

    'Prema njegovoj proceni, jedan od mogućih političkih scenarija jeste da SNS formalno ne učestvuje na predsedničkim izborima sa sopstvenim kandidatom, ali da posredno podrži veći broj drugih kandidata, sa ciljem sprečavanja pobede Radomira Saičića u prvom izbornom krugu.',

    'Takva strategija mogla bi podrazumevati pomoć u prikupljanju potrebnog broja potpisa za kandidaturu, podršku u vođenju izbornih kampanja i mobilizaciju različitih delova biračkog tela.',

    'Autor ukazuje i na mogućnost da pitanja životnog standarda, povećanja plata, cene električne energije i sadržaji na društvenim mrežama budu korišćeni kao sredstva političkog uticaja na raspoloženje birača.',

    'U takvom scenariju, SNS i Aleksandar Vučić formalno bi ostali izvan neposredne predsedničke trke, dok bi istovremeno mogli biti među najaktivnijim učesnicima izbornog procesa.',

    'Prema oceni autora, suština takve strategije bila bi da SNS nema nijednog zvaničnog kandidata, ali da nastoji da podrškom drugim kandidatima ostvari svoj politički cilj.',

    'Borba za očuvanje političkog uticaja legitimno je pravo svake političke stranke i pojedinca, sve dok se odvija zakonitim i demokratskim sredstvima.',

    'Šta je najbolje za Srbiju i njene građane?',

    'Pored pitanja izborne strategije, autor otvara i znatno važnije pitanje – na koji način političke promene mogu doprineti stabilnosti Srbije i prevazilaženju postojećih društvenih podela?',

    'Dostojanstveno prihvatanje izbornog poraza, prema njegovom mišljenju, podrazumevalo bi pružanje prilike novoj vlasti da pokaže svoje sposobnosti, uz očuvanje legitimnog opozicionog delovanja, argumentovane kritike i ukazivanja na eventualne greške.',

    'U vremenu sve izraženijih geopolitičkih sukoba i suprotstavljenih interesa velikih sila, Srbija se nalazi pred brojnim izazovima, čije posledice oseća celokupan srpski narod.',

    'Iako su izbori u Srbiji prvenstveno stvar njenih građana, stabilnost države, njena snaga i unutrašnje jedinstvo imaju izuzetan značaj za Srbe, ma gde oni živeli.',

    'Zbog toga je neophodno raditi na prevazilaženju političkih i društvenih podela, umesto njihovog daljeg produbljivanja i podsticanja međusobne netrpeljivosti.',

    'Srpska pravoslavna crkva iznad političkih podela',

    'Posebnu pažnju autor posvećuje odnosu Srpske pravoslavne crkve i budućeg državnog rukovodstva.',

    'U analizi se izražava zabrinutost zbog mogućnosti stvaranja političkog jaza između Crkve i nove vlasti, kao i eventualnog izostanka crkvenih velikodostojnika sa inauguracije budućeg predsednika Srbije.',

    'Autor smatra da bi takvu situaciju trebalo izbeći razumnim, odgovornim i dobronamernim postupcima svih strana.',

    'Iskren poziv budućeg predsednika Srbije patrijarhu Porfiriju, kao i prisustvo patrijarha i drugih crkvenih velikodostojnika svečanom polaganju zakletve, predstavljali bi izraz poštovanja državnih institucija i doprinos prevazilaženju podela u srpskom društvu, a ne podršku određenoj političkoj opciji.',

    'Srpska pravoslavna crkva, kao vekovni duhovni stub srpskog naroda, ne bi smela postati predmet stranačkih i političkih sukoba.',

    'Vlasti se menjaju, Srbija ostaje',

    'Veličina političara ne ogleda se samo u onome što je učinio dok je bio na vlasti, već i u načinu na koji je sa vlasti otišao.',

    'Istovremeno, odgovornost onih koji dolaze na vlast ogledaće se u njihovoj sposobnosti da prevaziđu nasleđene podele i budu vlast svih građana Srbije.',

    'Vlasti se menjaju, ali Srbija i srpski narod ostaju. Očuvanje nacionalnog jedinstva, državne stabilnosti i međusobnog poštovanja mora predstavljati zajednički interes, bez obzira na političke razlike.',
  ],

  highlight1: 'Predsednički izbori u Srbiji ponovo bi mogli proteći u referendumskoj atmosferi. Da li bi strategija SNS-a i Aleksandra Vučića mogla biti usmerena na sprečavanje pobede akademika Radomira Saičića u prvom krugu?',

  highlight2: 'Stabilnost Srbije, njena snaga i unutrašnje jedinstvo od životnog su značaja za celokupan srpski narod. Vlasti se menjaju, ali Srbija, njen narod i institucije ostaju.',
}

const ruText = {
  category: 'Новости',
  title: 'ВЗГЛЯД ИЗ РЕСПУБЛИКИ СЕРБСКОЙ НА ПРЕЗИДЕНТСКИЕ ВЫБОРЫ В СЕРБИИ',
  date: 'Опубликовано: 3 декабря 2026 г.',
  lead: 'Предстоящие президентские выборы в Сербии, по мнению автора аналитического материала, опубликованного на портале «Sedma sila», вновь могут пройти в атмосфере референдума. На этот раз политическая борьба может развернуться вокруг кандидата от «Студенческого списка — Студенты снова побеждают», академика Радомира Саичича.',

  paragraphs: [
    'Возникает вопрос, какую стратегию Сербская прогрессивная партия и Александр Вучич могут избрать в предстоящей президентской кампании.',

    'Стратегия политической неожиданности',

    'Автор анализа напоминает, что ещё 31 октября 2026 года, вскоре после завершения парламентских выборов, он высказал предположение о том, что Сербская прогрессивная партия не выдвинет собственного кандидата на пост президента, а победу может одержать кандидат от Студенческого списка.',

    'По его оценке, одним из возможных политических сценариев является формальный отказ Сербской прогрессивной партии от выдвижения собственного кандидата при одновременной косвенной поддержке нескольких других кандидатов с целью предотвратить победу Радомира Саичича в первом туре выборов.',

    'Такая стратегия могла бы предусматривать помощь в сборе необходимого количества подписей для выдвижения кандидатов, поддержку в проведении предвыборных кампаний и мобилизацию различных групп избирателей.',

    'Автор также обращает внимание на возможность использования вопросов уровня жизни, повышения заработной платы, стоимости электроэнергии и публикаций в социальных сетях в качестве инструментов политического воздействия на настроения избирателей.',

    'При таком сценарии Сербская прогрессивная партия и Александр Вучич формально остались бы вне непосредственной президентской гонки, одновременно сохраняя возможность стать одними из наиболее активных участников избирательного процесса.',

    'По оценке автора, суть подобной стратегии заключалась бы в отсутствии официального кандидата от Сербской прогрессивной партии при стремлении достичь своих политических целей посредством поддержки других кандидатов.',

    'Борьба за сохранение политического влияния является законным правом любой политической партии и отдельного политического деятеля, если она осуществляется правовыми и демократическими средствами.',

    'Что лучше для Сербии и её граждан?',

    'Помимо вопросов предвыборной стратегии, автор поднимает значительно более важную тему: каким образом политические перемены могут способствовать укреплению стабильности Сербии и преодолению существующих общественных разногласий?',

    'Достойное признание поражения на выборах, по его мнению, подразумевало бы предоставление новой власти возможности продемонстрировать свои способности при сохранении законной оппозиционной деятельности, аргументированной критики и указания на возможные ошибки.',

    'В условиях обострения геополитических конфликтов и столкновения интересов великих держав Сербия сталкивается с многочисленными вызовами, последствия которых ощущает весь сербский народ.',

    'Хотя выборы в Сербии являются прежде всего внутренним делом её граждан, стабильность государства, его сила и внутреннее единство имеют исключительное значение для сербов, где бы они ни проживали.',

    'Именно поэтому необходимо стремиться к преодолению политических и общественных разногласий, а не к их дальнейшему углублению и разжиганию взаимной нетерпимости.',

    'Сербская православная церковь вне политических противостояний',

    'Особое внимание автор уделяет отношениям Сербской православной церкви и будущего государственного руководства.',

    'В аналитическом материале выражается обеспокоенность возможным возникновением политического разрыва между Церковью и новой властью, а также возможным отсутствием церковных иерархов на инаугурации будущего президента Сербии.',

    'По мнению автора, подобной ситуации следует избежать посредством разумных, ответственных и доброжелательных действий всех сторон.',

    'Искреннее приглашение патриарху Порфирию со стороны будущего президента Сербии, а также присутствие патриарха и других церковных иерархов на торжественной церемонии принесения присяги стали бы выражением уважения к государственным институтам и вкладом в преодоление разногласий в сербском обществе, а не поддержкой определённой политической силы.',

    'Сербская православная церковь, являющаяся на протяжении веков духовной опорой сербского народа, не должна становиться предметом партийных и политических противостояний.',

    'Власть меняется, Сербия остаётся',

    'Величие политического деятеля определяется не только тем, что он сделал, находясь у власти, но и тем, как он эту власть оставил.',

    'В то же время ответственность тех, кто приходит к власти, будет определяться их способностью преодолеть унаследованные противоречия и представлять интересы всех граждан Сербии.',

    'Власть меняется, но Сербия и сербский народ остаются. Сохранение национального единства, государственной стабильности и взаимного уважения должно быть общим интересом, независимо от политических разногласий.',
  ],

  highlight1: 'Предстоящие президентские выборы в Сербии вновь могут пройти в атмосфере референдума. Может ли стратегия Сербской прогрессивной партии и Александра Вучича быть направлена на предотвращение победы академика Радомира Саичича в первом туре?',

  highlight2: 'Стабильность Сербии, её сила и внутреннее единство имеют жизненно важное значение для всего сербского народа. Власть меняется, но Сербия, её народ и государственные институты остаются.',
}

const sourceUrl =
  'https://sedmasila.rs/jedan-pogled-iz-srpske-na-predsednicke-izbore-u-srbiji/'

const postSlug =
  'jedan-pogled-iz-srpske-na-predsednicke-izbore-u-srbiji'

const headingIndexes = [1, 9, 15, 21]

export default function JedanPogledIzSrpskeNaPredsednickeIzboreUSrbijiPage() {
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

  const sourceLabel =
    language === 'ru'
      ? 'Источник:'
      : script === 'cyr'
        ? 'Извор:'
        : 'Izvor:'

  const sourceName =
    language === 'ru'
      ? 'Sedma sila'
      : script === 'cyr'
        ? 'Седма сила'
        : 'Sedma sila'

  const editorialLabel =
    language === 'ru'
      ? 'Редакционная обработка: Исток Инфо Пульт'
      : script === 'cyr'
        ? 'Обрада: Исток Инфо Пулт'
        : 'Obrada: Istok Info Pult'

  const articleNote =
    language === 'ru'
      ? 'Материал представляет собой авторский политический анализ. Изложенные оценки не являются подтверждёнными фактами о будущих политических действиях.'
      : script === 'cyr'
        ? 'Текст представља ауторску политичку анализу. Изнете процене не представљају потврђене чињенице о будућим политичким потезима.'
        : 'Tekst predstavlja autorsku političku analizu. Iznete procene ne predstavljaju potvrđene činjenice o budućim političkim potezima.'

  const shareText =
    language === 'ru'
      ? 'Читайте эту статью на портале Исток Инфо Пульт'
      : script === 'cyr'
        ? 'Прочитајте ову вест на сајту Исток Инфо Пулт'
        : 'Pročitajte ovu vest na sajtu Istok Info Pult'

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

          <p className="text-sm text-white/60 md:text-base">
            {content.date}
          </p>

          <ShareButtons
            title={content.title}
            text={shareText}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/10"
        >
          <img
            src="/static/images/jedan-pogled-iz-srpske-na-predsednicke-izbore-u-srbiji.jpg"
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
            {content.paragraphs.map((paragraph, index) =>
              headingIndexes.includes(index) ? (
                <h2
                  key={index}
                  className="mt-8 text-xl font-bold text-yellow-400 md:text-2xl"
                >
                  {paragraph}
                </h2>
              ) : (
                <p key={index}>{paragraph}</p>
              )
            )}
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

          <div className="mt-8 border-t border-white/10 pt-6 text-sm leading-7 text-gray-400">
            <p>
              {sourceLabel}{' '}
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-yellow-400 transition-colors hover:text-yellow-300"
              >
                {sourceName}
              </a>
            </p>

            <p>{editorialLabel}</p>

            <p className="mt-3 italic text-white/50">
              {articleNote}
            </p>
          </div>

          <CommentsSection postSlug={postSlug} />

        </motion.div>
      </article>
    </main>
  )
}