/**
 * Contextual Cloze Challenges (60 Items: 20 B1, 20 B2, 20 C1)
 * Inspired by Clozemaster & Lingvist — mastering collocations and natural B1-C1 usage in context.
 */
import { CLOZE_EXTRA } from './cloze_extra.js';

const BASE_CLOZE = [
  // ===================== B1 (10) =====================
  {
    id: 'clz-b1-01',
    level: 'B1',
    before: 'Before launching the app, we need an',
    after: 'estimate of the total hosting cost.',
    answer: 'accurate',
    trClue: 'Uygulamayı yayınlamadan önce toplam sunucu maliyetinin doğru/kesin bir tahminine ihtiyacımız var.',
    options: ['accurate', 'adequate', 'obvious', 'flexible'],
    note: '"Accurate estimate" (doğru/kesin tahmin) Oxford 3000 B1 temel eşleşmesidir.'
  },
  {
    id: 'clz-b1-02',
    level: 'B1',
    before: 'Although the exhibition is outside the city center, it is definitely',
    after: 'visiting.',
    answer: 'worth',
    trClue: 'Sergi şehir merkezinin dışında olsa da kesinlikle görülmeye değer.',
    options: ['worth', 'worthy', 'value', 'useful'],
    note: '"Be worth + V-ing" (yapmaya değer olmak) kalıbı doğrudan gerund alır.'
  },
  {
    id: 'clz-b1-03',
    level: 'B1',
    before: 'There has been a noticeable',
    after: 'in how younger generations consume daily news.',
    answer: 'shift',
    trClue: 'Genç kuşakların günlük haberleri tüketme biçiminde belirgin bir değişim yaşandı.',
    options: ['shift', 'delay', 'struggle', 'demand'],
    note: '"Noticeable shift in..." bir eğilim veya alışkanlıktaki yön değişimini anlatır.'
  },
  {
    id: 'clz-b1-04',
    level: 'B1',
    before: 'We cannot finalize the travel booking',
    after: 'everyone confirms their dates.',
    answer: 'unless',
    trClue: 'Herkes tarihlerini onaylamadığı sürece seyahat rezervasyonunu kesinleştiremeyiz.',
    options: ['unless', 'despite', 'whether', 'although'],
    note: '"Unless" = "if ... not" (-madığı sürece); olumlu fiille kullanılır.'
  },
  {
    id: 'clz-b1-05',
    level: 'B1',
    before: 'She managed to',
    after: 'the panel that remote collaboration would cut overhead.',
    answer: 'convince',
    trClue: 'Uzaktan iş birliğinin genel giderleri azaltacağına kurulu ikna etmeyi başardı.',
    options: ['convince', 'insist', 'suggest', 'maintain'],
    note: '"Convince someone that..." (birini bir şeye ikna etmek) doğrudan nesne alır.'
  },
  {
    id: 'clz-b1-06',
    level: 'B1',
    before: 'Ignoring user feedback can lead to serious',
    after: 'for product retention.',
    answer: 'consequences',
    trClue: 'Kullanıcı geri bildirimlerini görmezden gelmek ürün bağlılığı açısından ciddi sonuçlara yol açabilir.',
    options: ['consequences', 'priorities', 'approaches', 'schedules'],
    note: '"Serious consequences" (ciddi sonuçlar) güçlü bir B1 collocation\'dır.'
  },
  {
    id: 'clz-b1-07',
    level: 'B1',
    before: 'Good managers',
    after: 'their teams to ask critical questions during design reviews.',
    answer: 'encourage',
    trClue: 'İyi yöneticiler ekiplerini tasarım incelemelerinde eleştirel sorular sormaya teşvik eder.',
    options: ['encourage', 'occur', 'depend', 'prevent'],
    note: '"Encourage someone to + V1" yapısına dikkat edin.'
  },
  {
    id: 'clz-b1-08',
    level: 'B1',
    before: 'It takes daily practice to',
    after: 'confidence when speaking a second language.',
    answer: 'maintain',
    trClue: 'İkinci bir dili konuşurken özgüveni korumak günlük pratik gerektirir.',
    options: ['maintain', 'struggle', 'influence', 'shift'],
    note: '"Maintain confidence / fluency / standards" (korumak, sürdürmek).'
  },
  {
    id: 'clz-b1-09',
    level: 'B1',
    before: 'Consumers are increasingly',
    after: 'of the environmental footprint of fast fashion.',
    answer: 'aware',
    trClue: 'Tüketiciler hızlı modanın çevresel ayak izinin giderek daha fazla farkında.',
    options: ['aware', 'reliable', 'previous', 'essential'],
    note: '"Be aware of..." (bir şeyin farkında olmak) her zaman "of" edatıyla kullanılır.'
  },
  {
    id: 'clz-b1-10',
    level: 'B1',
    before: 'Fixing the login crash must remain our top',
    after: 'until the patch goes live.',
    answer: 'priority',
    trClue: 'Yama yayına girene kadar giriş çökmesini düzeltmek en büyük önceliğimiz olarak kalmalı.',
    options: ['priority', 'consequence', 'influence', 'estimate'],
    note: '"Top priority" (en yüksek öncelik) iş İngilizcesinin en sık kullanılan ifadelerindendir.'
  },

  // ===================== B2 (10) =====================
  {
    id: 'clz-b2-01',
    level: 'B2',
    before: 'It is hard to',
    after: 'so much dense technical information in a single afternoon.',
    answer: 'absorb',
    trClue: 'Tek bir öğleden sonra bu kadar yoğun teknik bilgiyi özümsemek zor.',
    options: ['absorb', 'allocate', 'accommodate', 'diminish'],
    note: '"Absorb information" (bilgiyi zihnen özümsemek) Oxford 5000 B2\'nin anahtar eşleşmesidir.'
  },
  {
    id: 'clz-b2-02',
    level: 'B2',
    before: 'Experienced architects try to',
    after: 'scalability bottlenecks before traffic spikes.',
    answer: 'anticipate',
    trClue: 'Deneyimli mimarlar trafik artmadan önce ölçeklenebilirlik darboğazlarını öngörmeye çalışır.',
    options: ['anticipate', 'reluctant', 'trigger', 'emerge'],
    note: '"Anticipate bottlenecks / challenges" (önceden öngörüp hazırlanmak).'
  },
  {
    id: 'clz-b2-03',
    level: 'B2',
    before: 'The board voted to',
    after: 'additional funding to cybersecurity upgrades this quarter.',
    answer: 'allocate',
    trClue: 'Yönetim kurulu bu çeyrekte siber güvenlik iyileştirmelerine ek fon tahsis etmeye oy verdi.',
    options: ['allocate', 'enhance', 'absorb', 'concede'],
    note: '"Allocate funding / resources / time to..." (kaynak tahsis etmek).'
  },
  {
    id: 'clz-b2-04',
    level: 'B2',
    before: 'Many legacy firms remain',
    after: 'to adopt open standards for fear of losing control.',
    answer: 'reluctant',
    trClue: 'Birçok köklü şirket kontrolü kaybetme korkusuyla açık standartları benimsemekte isteksiz kalıyor.',
    options: ['reluctant', 'feasible', 'coherent', 'widespread'],
    note: '"Reluctant to + V1" (bir şeyi yapmaya isteksiz/çekimser).'
  },
  {
    id: 'clz-b2-05',
    level: 'B2',
    before: 'Building a new rail line under the historic district is not economically',
    after: 'at the moment.',
    answer: 'feasible',
    trClue: 'Tarihi bölgenin altına yeni bir raylı hat inşa etmek şu an ekonomik olarak uygulanabilir değil.',
    options: ['feasible', 'inevitable', 'vulnerable', 'deliberate'],
    note: '"Economically / technically feasible" (ekonomik/teknik açıdan uygulanabilir).'
  },
  {
    id: 'clz-b2-06',
    level: 'B2',
    before: 'Constant notifications steadily',
    after: 'our ability to sustain deep concentration.',
    answer: 'diminish',
    trClue: 'Sürekli bildirimler derin odaklanmayı sürdürme yeteneğimizi istikrarlı biçimde azaltır.',
    options: ['diminish', 'emerge', 'enhance', 'accommodate'],
    note: '"Diminish our ability / impact" (gücünü veya etkisini kademeli azaltmak).'
  },
  {
    id: 'clz-b2-07',
    level: 'B2',
    before: 'The leaked memo',
    after: 'a heated debate over employee surveillance policies.',
    answer: 'triggered',
    trClue: 'Sızdırılan şirket içi not, çalışan izleme politikaları üzerine hararetli bir tartışmayı tetikledi.',
    options: ['triggered', 'allocated', 'absorbed', 'diminished'],
    note: '"Trigger a debate / reaction" (tartışma veya tepki tetiklemek).'
  },
  {
    id: 'clz-b2-08',
    level: 'B2',
    before: 'Her keynote delivered a',
    after: 'vision that united engineering and product teams.',
    answer: 'coherent',
    trClue: 'Açılış konuşması mühendislik ve ürün ekiplerini birleştiren tutarlı bir vizyon sundu.',
    options: ['coherent', 'controversial', 'vulnerable', 'reluctant'],
    note: '"Coherent vision / strategy / argument" (bütünlüklü ve mantıksal olarak tutarlı).'
  },
  {
    id: 'clz-b2-09',
    level: 'B2',
    before: 'Small clinics are particularly',
    after: 'to sudden disruptions in medical supply chains.',
    answer: 'vulnerable',
    trClue: 'Küçük klinikler tıbbi tedarik zincirlerindeki ani kesintilere karşı özellikle kırılgan.',
    options: ['vulnerable', 'substantial', 'deliberate', 'crucial'],
    note: '"Vulnerable to..." (bir risk ya da saldırıya açık/kırılgan).'
  },
  {
    id: 'clz-b2-10',
    level: 'B2',
    before: 'The conference hall was expanded to',
    after: 'more than two thousand international guests.',
    answer: 'accommodate',
    trClue: 'Konferans salonu iki binden fazla uluslararası konuğu ağırlayacak şekilde genişletildi.',
    options: ['accommodate', 'anticipate', 'enhance', 'emerge'],
    note: '"Accommodate guests / delegates / needs" (kapasite olarak ağırlamak veya karşılamak).'
  },

  // ===================== C1 (10) =====================
  {
    id: 'clz-c1-01',
    level: 'C1',
    before: 'Diversifying your suppliers is one of the smartest ways to',
    after: 'operational risk.',
    answer: 'mitigate',
    trClue: 'Tedarikçilerinizi çeşitlendirmek operasyonel riski hafifletmenin en akıllıca yollarından biridir.',
    options: ['mitigate', 'exacerbate', 'abolish', 'scrutinize'],
    note: '"Mitigate risk / impact" (zararı veya riski azaltmak/hafifletmek) C1\'de temel bir fiildir.'
  },
  {
    id: 'clz-c1-02',
    level: 'C1',
    before: 'Inconsistent enforcement will inevitably',
    after: 'public trust in the regulatory body.',
    answer: 'undermine',
    trClue: 'Tutarsız uygulama düzenleyici kuruma duyulan kamu güvenini kaçınılmaz olarak baltalayacaktır.',
    options: ['undermine', 'facilitate', 'substantiate', 'advocate'],
    note: '"Undermine trust / confidence / credibility" (güveni temelden aşındırmak).'
  },
  {
    id: 'clz-c1-03',
    level: 'C1',
    before: 'The theory sounds intriguing, yet there is scant',
    after: 'evidence to back it up.',
    answer: 'empirical',
    trClue: 'Teori ilgi çekici geliyor ama onu destekleyecek deneysel/ampirik kanıt yok denecek kadar az.',
    options: ['empirical', 'ubiquitous', 'ambiguous', 'pragmatic'],
    note: '"Empirical evidence" (gözleme ve deneye dayalı kanıt) + "scant" (kıt).'
  },
  {
    id: 'clz-c1-04',
    level: 'C1',
    before: 'Severe drought has',
    after: 'food shortages across the already fragile region.',
    answer: 'exacerbated',
    trClue: 'Şiddetli kuraklık, zaten kırılgan olan bölgedeki gıda kıtlığını daha da kötüleştirdi.',
    options: ['exacerbated', 'mitigated', 'facilitated', 'curbed'],
    note: '"Exacerbate" (mevcut kötü bir durumu daha da ağırlaştırmak) "mitigate" fiilinin tam zıttıdır.'
  },
  {
    id: 'clz-c1-05',
    level: 'C1',
    before: 'Auditors will closely',
    after: 'every line item in the infrastructure budget.',
    answer: 'scrutinize',
    trClue: 'Denetçiler altyapı bütçesindeki her bir kalemi ince eleyip sık dokuyarak inceleyecek.',
    options: ['scrutinize', 'abolish', 'advocate', 'curb'],
    note: '"Closely scrutinize" (titizlikle, mercek altına alarak incelemek).'
  },
  {
    id: 'clz-c1-06',
    level: 'C1',
    before: 'The journalist failed to provide credible sources to',
    after: 'her explosive allegations.',
    answer: 'substantiate',
    trClue: 'Gazeteci sarsıcı iddialarını kanıtla destekleyecek güvenilir kaynaklar sunamadı.',
    options: ['substantiate', 'undermine', 'exacerbate', 'abolish'],
    note: '"Substantiate a claim / allegation" (bir iddiayı delille temellendirmek).'
  },
  {
    id: 'clz-c1-07',
    level: 'C1',
    before: 'Smartphone navigation apps have become virtually',
    after: 'in modern urban travel.',
    answer: 'ubiquitous',
    trClue: 'Akıllı telefon navigasyon uygulamaları modern şehir içi ulaşımda neredeyse her yerde karşımıza çıkar oldu.',
    options: ['ubiquitous', 'tenuous', 'prudent', 'ambiguous'],
    note: '"Virtually ubiquitous" (neredeyse her yerde mevcut, alabildiğine yaygın).'
  },
  {
    id: 'clz-c1-08',
    level: 'C1',
    before: 'Critics argued that the link between the two metrics was',
    after: 'at best.',
    answer: 'tenuous',
    trClue: 'Eleştirmenler iki metrik arasındaki bağın en iyi ihtimalle zayıf/dayanaksız olduğunu savundu.',
    options: ['tenuous', 'compelling', 'resilient', 'unprecedented'],
    note: '"Tenuous link ... at best" (en iyi ihtimalle pamuk ipliğine bağlı / zayıf bağ).'
  },
  {
    id: 'clz-c1-09',
    level: 'C1',
    before: 'Policymakers introduced stricter emissions caps to',
    after: 'industrial pollution.',
    answer: 'curb',
    trClue: 'Politika yapıcılar endüstriyel kirliliği dizginlemek için daha sıkı emisyon sınırları getirdi.',
    options: ['curb', 'facilitate', 'advocate', 'exacerbate'],
    note: '"Curb pollution / inflation / spending" (istenmeyen bir artışı frenlemek/dizginlemek).'
  },
  {
    id: 'clz-c1-10',
    level: 'C1',
    before: 'The authors present a remarkably',
    after: 'case for redesigning urban transit around bicycles.',
    answer: 'compelling',
    trClue: 'Yazarlar şehir içi ulaşımı bisikletler etrafında yeniden tasarlamak için son derece ikna edici bir argüman sunuyor.',
    options: ['compelling', 'ambiguous', 'tenuous', 'ubiquitous'],
    note: '"Make / present a compelling case for..." (son derece ikna edici bir argüman ortaya koymak).'
  }
];

export const CLOZE_DATA = [...BASE_CLOZE, ...CLOZE_EXTRA];
