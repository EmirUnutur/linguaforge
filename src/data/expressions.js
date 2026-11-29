/**
 * Curated Phrasal Verbs, Idioms & Collocations (54 items, B1-C1)
 * + Turkish-Learner Error Spotting ("Tuzak Avı", 24 items, B1-C1)
 * Grounded in British Council, BBC Learning English & Cambridge Error Corpus.
 */
import { EXPRESSIONS_EXTRA, ERROR_SPOTTING_EXTRA } from './expressions_extra.js';

const BASE_EXPRESSIONS = [
  // ---------- PHRASAL VERBS (12) ----------
  {
    id: 'exp-pv-01',
    type: 'phrasal',
    level: 'B1',
    en: 'turn down',
    tr: 'reddetmek (teklif/davet); sesini kısmak',
    nuance: '"Reject" yerine konuşma ve iş dilinde çok daha doğal durur.',
    exampleEn: 'She turned down a lucrative job offer because it required constant travel.',
    exampleTr: 'Sürekli seyahat gerektirdiği için kârlı bir iş teklifini reddetti.',
    distractors: ['turn up', 'turn into', 'turn over']
  },
  {
    id: 'exp-pv-02',
    type: 'phrasal',
    level: 'B1',
    en: 'put off',
    tr: 'ertelemek; birinin hevesini kaçırmak',
    nuance: '"Postpone" fiilinin günlük ve doğal karşılığıdır. Ardından fiil gelirse -ing alır (put off doing).',
    exampleEn: 'We cannot afford to put off upgrading our security infrastructure any longer.',
    exampleTr: 'Güvenlik altyapımızı yenilemeyi daha fazla erteleyemeyiz.',
    distractors: ['put up with', 'put out', 'put aside']
  },
  {
    id: 'exp-pv-03',
    type: 'phrasal',
    level: 'B1',
    en: 'figure out',
    tr: 'çözmek, anlamak, işin içinden çıkmak',
    nuance: 'Düşünerek veya araştırarak bir sorunun cevabına ulaşmak anlamında kullanılır.',
    exampleEn: 'It took us nearly an hour to figure out why the spreadsheet formulas broke.',
    exampleTr: 'Tablo formüllerinin neden bozulduğunu çözmemiz neredeyse bir saat sürdü.',
    distractors: ['find out', 'carry out', 'sort out']
  },
  {
    id: 'exp-pv-04',
    type: 'phrasal',
    level: 'B1',
    en: 'carry out',
    tr: 'yürütmek, gerçekleştirmek (araştırma, test, görev)',
    nuance: 'Özellikle "carry out research / a survey / an experiment" kalıplarında çok yaygındır.',
    exampleEn: 'Independent experts will carry out a thorough audit next quarter.',
    exampleTr: 'Bağımsız uzmanlar gelecek çeyrekte kapsamlı bir denetim gerçekleştirecek.',
    distractors: ['carry on', 'bring out', 'take out']
  },
  {
    id: 'exp-pv-05',
    type: 'phrasal',
    level: 'B2',
    en: 'come up with',
    tr: 'ortaya bir fikir/çözüm/plan atmak, bulmak',
    nuance: 'Yaratıcı bir çözüm ya da mazeret üretmek anlamında B2\'nin en temel phrasal verb\'üdür.',
    exampleEn: 'The design team came up with an ingenious way to simplify onboarding.',
    exampleTr: 'Tasarım ekibi ilk kullanım sürecini sadeleştirmek için dahice bir yol buldu.',
    distractors: ['come across', 'come down with', 'keep up with']
  },
  {
    id: 'exp-pv-06',
    type: 'phrasal',
    level: 'B2',
    en: 'look into',
    tr: 'incelemek, araştırmak (sorun, şikayet, iddia)',
    nuance: '"Investigate" karşılığıdır. İş e-postalarında "I will look into it" kalıbı çok sık kullanılır.',
    exampleEn: 'Thank you for flagging this—our engineers are looking into the discrepancy now.',
    exampleTr: 'Bunu bildirdiğiniz için teşekkürler; mühendislerimiz tutarsızlığı şu an inceliyor.',
    distractors: ['look up to', 'look forward to', 'look over']
  },
  {
    id: 'exp-pv-07',
    type: 'phrasal',
    level: 'B2',
    en: 'bring up',
    tr: 'bir konuyu gündeme getirmek; çocuk yetiştirmek',
    nuance: 'Toplantıda ya da sohbette bir meseleyi açmak için "mention" yerine çok akıcı bir tercihtir.',
    exampleEn: 'I hesitated to bring up the budget gap while negotiations were still delicate.',
    exampleTr: 'Müzakereler hâlâ hassasken bütçe açığını gündeme getirmekte tereddüt ettim.',
    distractors: ['bring about', 'bring back', 'bring forward']
  },
  {
    id: 'exp-pv-08',
    type: 'phrasal',
    level: 'B2',
    en: 'fall through',
    tr: 'suya düşmek, başarısızlıkla sonuçlanmak (anlaşma/plan)',
    nuance: 'Planlanan bir anlaşma, satış veya iş birliği son anda gerçekleşmezse kullanılır.',
    exampleEn: 'The acquisition fell through at the eleventh hour due to regulatory concerns.',
    exampleTr: 'Satın alma, düzenleyici kaygılar nedeniyle son anda suya düştü.',
    distractors: ['fall behind', 'fall out', 'fall apart']
  },
  {
    id: 'exp-pv-09',
    type: 'phrasal',
    level: 'C1',
    en: 'stem from',
    tr: 'bir şeyden kaynaklanmak, kökeni ... olmak',
    nuance: 'Soyut sorunların veya tutumların derin sebebini anlatırken C1 düzeyinde son derece doğal durur.',
    exampleEn: 'Most workplace friction stems from unclear expectations rather than lack of skill.',
    exampleTr: 'İş yerindeki sürtüşmelerin çoğu yetenek eksikliğinden değil, belirsiz beklentilerden kaynaklanır.',
    distractors: ['result in', 'lead to', 'draw on']
  },
  {
    id: 'exp-pv-10',
    type: 'phrasal',
    level: 'C1',
    en: 'phase out',
    tr: 'kademeli olarak kullanımdan kaldırmak',
    nuance: 'Bir ürünü, teknolojiyi veya uygulamayı birden değil adım adım sonlandırmak için kullanılır.',
    exampleEn: 'Several European capitals plan to phase out diesel buses over the next decade.',
    exampleTr: 'Birçok Avrupa başkenti önümüzdeki on yılda dizel otobüsleri kademeli olarak kaldırmayı planlıyor.',
    distractors: ['rule out', 'iron out', 'wear out']
  },
  {
    id: 'exp-pv-11',
    type: 'phrasal',
    level: 'C1',
    en: 'dial down',
    tr: 'şiddetini/dozunu azaltmak, yumuşatmak',
    nuance: 'Öfke, baskı, beklenti veya harcama gibi yoğun durumları bir kademe aşağı çekmek.',
    exampleEn: 'Both sides agreed to dial down the rhetoric to give diplomacy a chance.',
    exampleTr: 'İki taraf da diplomasiye şans tanımak için sert söylemi yumuşatmayı kabul etti.',
    distractors: ['narrow down', 'break down', 'play down']
  },
  {
    id: 'exp-pv-12',
    type: 'phrasal',
    level: 'C1',
    en: 'iron out',
    tr: 'pürüzleri gidermek, küçük sorunları halletmek',
    nuance: 'Genel çerçevesi hazır bir plandaki son detay ve aksaklıkları düzeltmek.',
    exampleEn: 'We just need one more meeting to iron out the remaining legal details.',
    exampleTr: 'Kalan hukuki detaylardaki pürüzleri gidermek için sadece bir toplantıya daha ihtiyacımız var.',
    distractors: ['burn out', 'point out', 'turn out']
  },

  // ---------- IDIOMS (12) ----------
  {
    id: 'exp-id-01',
    type: 'idiom',
    level: 'B1',
    en: 'under the weather',
    tr: 'keyifsiz, biraz rahatsız / kırgın hissetmek',
    nuance: 'Hafif soğuk algınlığı veya yorgunluk hissetmeyi nazikçe ifade eder.',
    exampleEn: 'I am feeling a bit under the weather today, so I will work from home.',
    exampleTr: 'Bugün kendimi biraz kırgın hissediyorum, o yüzden evden çalışacağım.',
    distractors: ['over the moon', 'out of the blue', 'on thin ice']
  },
  {
    id: 'exp-id-02',
    type: 'idiom',
    level: 'B1',
    en: 'on the same page',
    tr: 'aynı fikirde / ortak anlayışta olmak',
    nuance: 'Toplantılarda herkesin aynı bilgi ve hedefte mutabık olduğunu doğrulamak için kullanılır.',
    exampleEn: 'Let us hold a brief kickoff call to make sure everyone is on the same page.',
    exampleTr: 'Herkesin aynı çizgide olduğundan emin olmak için kısa bir başlangıç görüşmesi yapalım.',
    distractors: ['in the same boat', 'off the hook', 'at a crossroads']
  },
  {
    id: 'exp-id-03',
    type: 'idiom',
    level: 'B1',
    en: 'out of the blue',
    tr: 'durup dururken, hiç beklenmedik bir anda',
    nuance: 'Hiçbir işaret yokken aniden gerçekleşen olaylar için "suddenly" yerine kullanılır.',
    exampleEn: 'After two years of silence, my former colleague emailed me completely out of the blue.',
    exampleTr: 'İki yıllık sessizliğin ardından eski iş arkadaşım bana durup dururken e-posta attı.',
    distractors: ['once in a blue moon', 'behind the scenes', 'by and large']
  },
  {
    id: 'exp-id-04',
    type: 'idiom',
    level: 'B1',
    en: 'the last straw',
    tr: 'bardağı taşıran son damla',
    nuance: 'Bir dizi rahatsız edici olaydan sonra sabrı tamamen tüketen son gelişme.',
    exampleEn: 'Canceling the annual bonus without notice was the last straw for many staff members.',
    exampleTr: 'Yıllık primi habersiz iptal etmek birçok çalışan için bardağı taşıran son damla oldu.',
    distractors: ['a long shot', 'the tip of the iceberg', 'a grey area']
  },
  {
    id: 'exp-id-05',
    type: 'idiom',
    level: 'B2',
    en: 'call it a day',
    tr: 'bugünlük paydos etmek, işi burada bırakmak',
    nuance: 'Yorucu bir çalışma sonrası devam etmeyip günü kapatmaya karar vermek.',
    exampleEn: 'We have debugged this module for six hours straight—let us call it a day.',
    exampleTr: 'Bu modüldeki hataları altı saattir kesintisiz ayıklıyoruz; bugünlük burada bırakalım.',
    distractors: ['make ends meet', 'cut corners', 'bite the bullet']
  },
  {
    id: 'exp-id-06',
    type: 'idiom',
    level: 'B2',
    en: 'cut corners',
    tr: 'işten/kaliteden çalmak, kolaya kaçıp özensiz yapmak',
    nuance: 'Zaman ya da para kazanmak uğruna kalite veya güvenlik standartlarını düşürmek.',
    exampleEn: 'If you cut corners during testing, you will pay twice as much fixing bugs later.',
    exampleTr: 'Test aşamasında işten çalarsan, sonradan hataları düzeltmek için iki katını ödersin.',
    distractors: ['break even', 'go the extra mile', 'pull strings']
  },
  {
    id: 'exp-id-07',
    type: 'idiom',
    level: 'B2',
    en: 'a steep learning curve',
    tr: 'dik öğrenme eğrisi (başta zorlayıcı, yoğun öğrenme süreci)',
    nuance: 'Yeni bir rolün veya karmaşık bir aracın ilk başta yoğun çaba gerektirdiğini anlatır.',
    exampleEn: 'Switching to a new programming paradigm involved a steep learning curve at first.',
    exampleTr: 'Yeni bir programlama paradigmasına geçmek başlangıçta oldukça dik bir öğrenme eğrisi gerektirdi.',
    distractors: ['a blessing in disguise', 'a double-edged sword', 'a rule of thumb']
  },
  {
    id: 'exp-id-08',
    type: 'idiom',
    level: 'B2',
    en: 'sit on the fence',
    tr: 'taraf tutmamak, kararsız kalıp ortada durmak',
    nuance: 'Tartışmalı bir konuda iki taraftan birini seçmekten kaçınmak.',
    exampleEn: 'You cannot sit on the fence forever; the committee needs a clear recommendation.',
    exampleTr: 'Sonsuza dek ortada kalamazsın; komitenin net bir öneriye ihtiyacı var.',
    distractors: ['jump on the bandwagon', 'miss the boat', 'read between the lines']
  },
  {
    id: 'exp-id-09',
    type: 'idiom',
    level: 'C1',
    en: 'a blessing in disguise',
    tr: 'şer görünümlü hayır, gizli lütuf',
    nuance: 'İlk başta talihsizlik gibi görünen ama uzun vadede çok iyi sonuç doğuran olay.',
    exampleEn: 'Not getting funded by that investor turned out to be a blessing in disguise.',
    exampleTr: 'O yatırımcıdan fon alamamak sonradan gizli bir lütuf çıktı.',
    distractors: ['a foregone conclusion', 'a double-edged sword', 'a drop in the ocean']
  },
  {
    id: 'exp-id-10',
    type: 'idiom',
    level: 'C1',
    en: 'hit the nail on the head',
    tr: 'tam isabet ettirmek, meselenin özünü tam yakalamak',
    nuance: 'Bir sorunun gerçek nedenini şaşmaz bir doğrulukla tespit etmek.',
    exampleEn: 'Your analysis really hit the nail on the head regarding why user retention dropped.',
    exampleTr: 'Kullanıcı tutmanın neden düştüğüne dair analizin tam on ikiden vurdu.',
    distractors: ['beat around the bush', 'bark up the wrong tree', 'throw in the towel']
  },
  {
    id: 'exp-id-11',
    type: 'idiom',
    level: 'C1',
    en: 'play devil\'s advocate',
    tr: 'şeytanın avukatlığını yapmak (karşı görüşü test etmek için savunmak)',
    nuance: 'Bir fikrin zayıf noktalarını görmek amacıyla kasıtlı olarak karşıt argüman üretmek.',
    exampleEn: 'Allow me to play devil\'s advocate for a moment: what if demand drops next quarter?',
    exampleTr: 'Bir dakikalığına şeytanın avukatlığını yapayım: ya gelecek çeyrek talep düşerse?',
    distractors: ['cross that bridge', 'burn one\'s bridges', 'bite off more than you can chew']
  },
  {
    id: 'exp-id-12',
    type: 'idiom',
    level: 'C1',
    en: 'a double-edged sword',
    tr: 'iki ucu keskin bıçak (hem faydalı hem riskli durum)',
    nuance: 'Teknoloji, politika veya kariyer tercihlerindeki avantaj-dezavantaj dengesini anlatır.',
    exampleEn: 'Constant connectivity is a double-edged sword: it boosts speed while eroding boundaries.',
    exampleTr: 'Sürekli ulaşılabilir olmak iki ucu keskin bir bıçak: hızı artırırken sınırları aşındırıyor.',
    distractors: ['a storm in a teacup', 'a silver lining', 'a tall order']
  },

  // ---------- STRONG COLLOCATIONS (12) ----------
  {
    id: 'exp-col-01',
    type: 'collocation',
    level: 'B1',
    en: 'make an effort',
    tr: 'çaba göstermek (❌ do an effort)',
    nuance: 'Türkçede "yapmak" fiili yüzünden "do" ile karıştırılır; doğrusu daima "make an effort"tır.',
    exampleEn: 'She made a genuine effort to understand the cultural context before speaking.',
    exampleTr: 'Konuşmadan önce kültürel bağlamı anlamak için samimi bir çaba gösterdi.',
    distractors: ['do an effort', 'give an effort', 'take an effort']
  },
  {
    id: 'exp-col-02',
    type: 'collocation',
    level: 'B1',
    en: 'heavy rain / heavy traffic',
    tr: 'şiddetli yağmur / yoğun trafik (❌ strong rain)',
    nuance: 'İngilizcede yağmur, kar ve trafik yoğunluğu "strong" ya da "big" değil "heavy" ile nitelenir.',
    exampleEn: 'Due to heavy traffic on the bridge, the keynote speaker arrived fifteen minutes late.',
    exampleTr: 'Köprüdeki yoğun trafik nedeniyle ana konuşmacı on beş dakika geç geldi.',
    distractors: ['strong traffic', 'high traffic', 'hard traffic']
  },
  {
    id: 'exp-col-03',
    type: 'collocation',
    level: 'B1',
    en: 'meet a deadline',
    tr: 'teslim tarihine yetişmek',
    nuance: '"Catch a deadline" yerine doğal İngilizcede "meet a deadline" (veya kaçırmak için "miss a deadline") kullanılır.',
    exampleEn: 'The developers worked through the weekend to meet the strict launch deadline.',
    exampleTr: 'Geliştiriciler sıkı lansman tarihine yetişmek için hafta sonu boyunca çalıştı.',
    distractors: ['catch a deadline', 'arrive a deadline', 'win a deadline']
  },
  {
    id: 'exp-col-04',
    type: 'collocation',
    level: 'B1',
    en: 'reach a consensus',
    tr: 'uzlaşıya / fikir birliğine varmak',
    nuance: 'Grup içi tartışma sonrası ortak karara ulaşmayı ifade eder ("arrive a consensus" denmez).',
    exampleEn: 'After hours of debate, the panel finally reached a consensus on the scoring rubric.',
    exampleTr: 'Saatler süren tartışmanın ardından kurul puanlama kriterinde sonunda uzlaşıya vardı.',
    distractors: ['do a consensus', 'win a consensus', 'arrive a consensus']
  },
  {
    id: 'exp-col-05',
    type: 'collocation',
    level: 'B2',
    en: 'take responsibility for',
    tr: 'sorumluluğunu üstlenmek',
    nuance: '"Take full responsibility for + V-ing / noun" iş ve liderlik iletişiminde temel kalıptır.',
    exampleEn: 'Strong leaders take full responsibility for mistakes instead of blaming circumstances.',
    exampleTr: 'Güçlü liderler koşulları suçlamak yerine hataların tam sorumluluğunu üstlenir.',
    distractors: ['make responsibility for', 'do responsibility for', 'give responsibility for']
  },
  {
    id: 'exp-col-06',
    type: 'collocation',
    level: 'B2',
    en: 'raise awareness',
    tr: 'farkındalık yaratmak / artırmak',
    nuance: '"Increase" mümkün olsa da kampanya ve sosyal konularda en doğal fiil "raise awareness"tır.',
    exampleEn: 'The documentary helped raise public awareness of microplastic pollution.',
    exampleTr: 'Belgesel mikroplastik kirliliği konusunda kamuoyu farkındalığını artırmaya yardımcı oldu.',
    distractors: ['lift awareness', 'do awareness', 'make awareness']
  },
  {
    id: 'exp-col-07',
    type: 'collocation',
    level: 'B2',
    en: 'bitterly disappointed',
    tr: 'derin bir hayal kırıklığına uğramış',
    nuance: '"Very disappointed" yerine B2/C1 düzeyinde çok güçlü bir zarf + sıfat eşleşmesidir.',
    exampleEn: 'Supporters were bitterly disappointed when the reform bill was shelved.',
    exampleTr: 'Reform tasarısı rafa kaldırıldığında destekçiler derin bir hayal kırıklığına uğradı.',
    distractors: ['strongly disappointed', 'heavily disappointed', 'sharply disappointed']
  },
  {
    id: 'exp-col-08',
    type: 'collocation',
    level: 'B2',
    en: 'pose a threat',
    tr: 'tehdit oluşturmak',
    nuance: '"Create a threat" yerine akademik ve haber İngilizcesinde her zaman "pose a threat (to)" kullanılır.',
    exampleEn: 'Unchecked misinformation poses a serious threat to informed civic debate.',
    exampleTr: 'Denetimsiz dezenformasyon bilinçli toplumsal tartışma için ciddi bir tehdit oluşturuyor.',
    distractors: ['make a threat', 'do a threat', 'put a threat']
  },
  {
    id: 'exp-col-09',
    type: 'collocation',
    level: 'C1',
    en: 'stark contrast',
    tr: 'keskin / çarpıcı zıtlık',
    nuance: 'İki durum arasındaki dramatik farkı vurgularken "in stark contrast to..." kalıbıyla kullanılır.',
    exampleEn: 'The tranquil library stood in stark contrast to the chaotic street outside.',
    exampleTr: 'Sakin kütüphane dışarıdaki kaotik sokakla çarpıcı bir zıtlık oluşturuyordu.',
    distractors: ['heavy contrast', 'tall contrast', 'bitter contrast']
  },
  {
    id: 'exp-col-10',
    type: 'collocation',
    level: 'C1',
    en: 'utterly ridiculous',
    tr: 'baştan aşağı saçma / akıl almaz',
    nuance: 'Aşırı (extreme) sıfatlar "very" ile değil "utterly / completely / absolutely" ile güçlendirilir.',
    exampleEn: 'Expecting a single engineer to audit ten million lines of code overnight is utterly ridiculous.',
    exampleTr: 'Tek bir mühendisin bir gecede on milyon satır kodu denetlemesini beklemek baştan aşağı saçma.',
    distractors: ['very ridiculous', 'heavily ridiculous', 'strictly ridiculous']
  },
  {
    id: 'exp-col-11',
    type: 'collocation',
    level: 'C1',
    en: 'mitigate the risk',
    tr: 'riski hafifletmek / azaltmak',
    nuance: 'Finans, mühendislik ve proje yönetiminde "reduce the risk" ifadesinin üst seviye karşılığıdır.',
    exampleEn: 'Automated rollbacks significantly mitigate the risk of prolonged downtime.',
    exampleTr: 'Otomatik geri alma sistemleri uzun süreli kesinti riskini belirgin biçimde hafifletir.',
    distractors: ['abolish the risk', 'cure the risk', 'decline the risk']
  },
  {
    id: 'exp-col-12',
    type: 'collocation',
    level: 'C1',
    en: 'deeply concerned',
    tr: 'derinden endişeli',
    nuance: 'Kurumsal açıklamalar ve C1 denemelerde "very worried" yerine "deeply concerned about" kullanılır.',
    exampleEn: 'Economists remain deeply concerned about the widening productivity gap.',
    exampleTr: 'Ekonomistler genişleyen verimlilik açığı konusunda derinden endişeli olmayı sürdürüyor.',
    distractors: ['heavily concerned', 'strongly concerned', 'widely worried']
  }
];

export const EXPRESSIONS_DATA = [...BASE_EXPRESSIONS, ...EXPRESSIONS_EXTRA];

/**
 * Turkish-Learner Error Spotting ("Tuzak Avı")
 * Click the flawed segment in a realistic B1-C1 sentence to expose & fix L1 interference!
 */
const BASE_ERROR_SPOTTING = [
  {
    id: 'err-01',
    level: 'B1',
    category: 'Edat Tuzağı',
    segments: ['Before signing the contract,', 'let us', 'discuss about', 'the payment terms', 'in detail.'],
    errorIndex: 2,
    fix: 'discuss',
    explanation: '"Discuss" doğrudan nesne alır ("discuss the payment terms"). Türkçedeki "hakkında tartışmak" etkisiyle "about" eklemek yanlıştır.'
  },
  {
    id: 'err-02',
    level: 'B1',
    category: 'Süre & Zaman (L1 Etkisi)',
    segments: ['I am living', 'in Izmir', 'for six years,', 'and I still love', 'the coastal breeze.'],
    errorIndex: 0,
    fix: 'I have been living / I have lived',
    explanation: 'Geçmişten bugüne süren ("for six years") durumlar için Present Continuous ("am living") değil Present Perfect (Continuous) kullanılır.'
  },
  {
    id: 'err-03',
    level: 'B1',
    category: 'Sayılamaz İsimler',
    segments: ['My mentor', 'gave me', 'a very useful advice', 'before my', 'technical interview.'],
    errorIndex: 2,
    fix: 'some very useful advice / a piece of useful advice',
    explanation: '"Advice" İngilizcede sayılamaz (uncountable) bir isimdir; önüne "a/an" gelmez ve çoğul yapılmaz.'
  },
  {
    id: 'err-04',
    level: 'B1',
    category: 'False Friend (Yanlış Arkadaş)',
    segments: ['Could you please', 'control', 'my draft email', 'for grammar mistakes', 'before I send it?'],
    errorIndex: 1,
    fix: 'check / review',
    explanation: '"Control" yönetmek/hâkimiyet kurmak demektir. "Kontrol etmek/gözden geçirmek" anlamında mutlaka "check", "review" veya "inspect" kullanın.'
  },
  {
    id: 'err-05',
    level: 'B1',
    category: 'Koşul Cümlesi',
    segments: ['If I would have', 'more spare time,', 'I would learn', 'how to play', 'the cello.'],
    errorIndex: 0,
    fix: 'If I had',
    explanation: 'Second Conditional\'da "If" yan cümlesine asla "would" gelmez; Past Simple ("If I had...") kullanılır.'
  },
  {
    id: 'err-06',
    level: 'B2',
    category: 'False Friend (Yanlış Arkadaş)',
    segments: ['Actually,', 'our research lab', 'is working on', 'a new battery material', 'this semester.'],
    errorIndex: 0,
    fix: 'Currently, / At present,',
    explanation: '"Actually" = "aslında / doğrusu" demektir. Türkçedeki "aktüel / şu anda" anlamı için "currently" veya "at present" kullanılır.'
  },
  {
    id: 'err-07',
    level: 'B2',
    category: 'Bağlaç Yapısı',
    segments: ['Despite of', 'the heavy rain,', 'all participants', 'managed to reach', 'the venue on time.'],
    errorIndex: 0,
    fix: 'Despite / In spite of',
    explanation: '"Despite" tek başına kullanılır, yanına asla "of" almaz. Ya "Despite the heavy rain" ya da "In spite of the heavy rain" denir.'
  },
  {
    id: 'err-08',
    level: 'B2',
    category: 'Relative Clause (Zamir Fazlalığı)',
    segments: ['The consultant', 'whom we hired', 'him last month', 'completely redesigned', 'our workflow.'],
    errorIndex: 2,
    fix: 'last month (remove "him")',
    explanation: 'Türkçedeki ilgi cümlesi alışkanlığıyla relative clause içinde nesneyi tekrar eden "him" zamiri bırakmak yanlıştır.'
  },
  {
    id: 'err-09',
    level: 'B2',
    category: 'Collocation Tuzağı',
    segments: ['If we want', 'to win the client,', 'we must', 'do a real effort', 'to improve reliability.'],
    errorIndex: 3,
    fix: 'make a real effort',
    explanation: '"Effort" kelimesi "do" ile değil "make" fiiliyle eşleşir: make an effort, make progress, make a decision.'
  },
  {
    id: 'err-10',
    level: 'B2',
    category: 'Edat Tuzağı',
    segments: ['The outcome', 'of the launch', 'strongly depends of', 'how effectively', 'we communicate value.'],
    errorIndex: 2,
    fix: 'strongly depends on',
    explanation: '"Depend" fiili yalnızca "on" (veya "upon") edatı alır; "depends of" yaygın bir B2 hatasıdır.'
  },
  {
    id: 'err-11',
    level: 'C1',
    category: 'Devrik Yapı (Inversion)',
    segments: ['Not only', 'the new policy', 'reduced emissions,', 'but it also', 'lowered operating costs.'],
    errorIndex: 1,
    fix: 'did the new policy reduce',
    explanation: '"Not only" cümle başında olduğunda yardımcı fiil özneden önce gelmelidir: "Not only did the new policy reduce emissions..."'
  },
  {
    id: 'err-12',
    level: 'C1',
    category: 'Bağlaç Eşleşmesi',
    segments: ['Hardly had', 'the conference begun', 'than', 'the power went out', 'across the entire hall.'],
    errorIndex: 2,
    fix: 'when',
    explanation: '"Hardly / Scarcely ... WHEN" ile eşleşir; "THAN" yalnızca "No sooner ... than" yapısında kullanılır.'
  },
  {
    id: 'err-13',
    level: 'C1',
    category: 'Resmi Subjunctive',
    segments: ['The board insisted', 'that every department', 'submits', 'its revised forecast', 'by Friday.'],
    errorIndex: 2,
    fix: 'submit (or should submit)',
    explanation: 'C1 resmi subjunctive yapısında ("insist / demand / recommend that...") fiil 3. tekil şahısta "-s" almadan yalın hâlde ("submit") kullanılır.'
  },
  {
    id: 'err-14',
    level: 'C1',
    category: 'Sıfat-Zarf Eşleşmesi',
    segments: ['Expecting zero bugs', 'in a complex launch', 'without QA testing', 'is very ridiculous', 'and unrealistic.'],
    errorIndex: 3,
    fix: 'is utterly / completely ridiculous',
    explanation: '"Ridiculous" zaten aşırı (extreme) bir sıfattır; "very" ile değil "utterly", "completely" veya "totally" ile güçlendirilir.'
  },
  {
    id: 'err-15',
    level: 'C1',
    category: 'Özne-Eylem Uyumu (Participle)',
    segments: ['Having reviewed', 'all the applications,', 'the final shortlist', 'was announced', 'by the committee.'],
    errorIndex: 2,
    fix: 'the committee announced the final shortlist',
    explanation: 'Dangling Participle hatası! Başvuruları inceleyen "the final shortlist" değil "the committee"dir; ana cümlenin öznesi eylemi yapan olmalıdır.'
  }
];

export const ERROR_SPOTTING_DATA = [...BASE_ERROR_SPOTTING, ...ERROR_SPOTTING_EXTRA];
