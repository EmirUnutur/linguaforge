/**
 * Curated B1–C1 Turkish -> English Translation & Flashcard Dataset (180 Cards: 60 B1, 60 B2, 60 C1)
 * Grounded in Cambridge CEFR B1-C1 Grammar Frameworks, Oxford 5000, AWL,
 * British Council, and BBC Learning English authentic usage patterns.
 */
import { SENTENCES_B1_EXTRA } from './sentences_b1_extra.js';
import { SENTENCES_B2_EXTRA } from './sentences_b2_extra.js';
import { SENTENCES_C1_EXTRA } from './sentences_c1_extra.js';

const BASE_SENTENCES = [
  // ===================== B1 LEVEL (20) =====================
  {
    id: 'sent-b1-01',
    level: 'B1',
    topic: 'İş & Kariyer',
    grammarTag: 'Present Perfect Continuous',
    tr: 'Beş yıldır bu şirkette proje yöneticisi olarak çalışıyorum.',
    en: 'I have been working as a project manager at this company for five years.',
    alternatives: [
      'I have worked as a project manager at this company for five years.',
      'I have been working at this company as a project manager for 5 years.',
      'I have been working as a project manager in this company for five years.'
    ],
    grammarNote: 'Geçmişte başlayıp hâlâ süren eylemlerde "for + süre" ile Present Perfect Continuous (have/has been + V-ing) kullanılır.',
    turkishTrap: 'Türkçedeki "-yorum" etkisiyle "I am working ... for five years" demek yaygın bir B1 hatasıdır.',
    keyVocab: ['project manager', 'for five years'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-02',
    level: 'B1',
    topic: 'Günlük Hayat',
    grammarTag: 'Second Conditional',
    tr: 'Daha fazla boş vaktim olsaydı, haftada iki kez yüzmeye giderdim.',
    en: 'If I had more free time, I would go swimming twice a week.',
    alternatives: [
      'If I had more spare time, I would go swimming twice a week.',
      'If I had more free time, I would swim twice a week.'
    ],
    grammarNote: 'Şu anki gerçek dışı/hayali durumlar için Second Conditional: If + Past Simple, ... would + V1.',
    turkishTrap: '"If" yan cümlesinde asla "would" kullanılmaz ("If I would have" yanlıştır).',
    keyVocab: ['free time / spare time', 'twice a week'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-03',
    level: 'B1',
    topic: 'Toplum & Çevre',
    grammarTag: 'Collocation & Shift',
    tr: 'Yenilenebilir enerji konusunda kamuoyunda belirgin bir değişim yaşandı.',
    en: 'There has been a noticeable shift in public opinion regarding renewable energy.',
    alternatives: [
      'There has been a noticeable shift in public opinion about renewable energy.',
      'There has been a significant shift in public opinion regarding renewable energy.'
    ],
    grammarNote: 'Oxford 5000 B1 anahtar kelimesi "shift", "noticeable shift in..." kalıbıyla çok doğal bir geçiş sağlar.',
    keyVocab: ['noticeable shift', 'public opinion', 'renewable energy'],
    source: 'Oxford 3000/5000 B1'
  },
  {
    id: 'sent-b1-04',
    level: 'B1',
    topic: 'Seyahat & Kültür',
    grammarTag: 'Worth + V-ing',
    tr: 'Müze şehir merkezinden biraz uzak olsa da kesinlikle görülmeye değer.',
    en: 'Although the museum is a bit far from the city center, it is definitely worth visiting.',
    alternatives: [
      'Even though the museum is a bit far from the city center, it is definitely worth visiting.',
      'Although the museum is slightly far from the city centre, it is definitely worth visiting.'
    ],
    grammarNote: '"Worth" sıfatından sonra fiil mutlaka "-ing" (gerund) alır: worth visiting, worth reading.',
    turkishTrap: '"Worth to visit" yaygın bir hatadır; doğru kullanım "worth visiting" şeklindedir.',
    keyVocab: ['worth visiting', 'although'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-05',
    level: 'B1',
    topic: 'İş & Planlama',
    grammarTag: 'Unless (First Conditional)',
    tr: 'Müşteriden onay almadığımız sürece tasarıma başlayamayız.',
    en: 'We cannot start the design unless we get approval from the client.',
    alternatives: [
      'Unless we get approval from the client, we cannot start the design.',
      'We cannot begin the design unless we receive approval from the client.',
      "We can't start the design unless we get approval from the client."
    ],
    grammarNote: '"Unless" = "if ... not" (-madıkça / -mediği sürece) anlamına gelir; kendisinden sonra olumlu fiil kullanılır.',
    turkishTrap: '"Unless we don\'t get" şeklinde çift olumsuzluk yapmamaya dikkat edin.',
    keyVocab: ['unless', 'get approval'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-06',
    level: 'B1',
    topic: 'Teknoloji',
    grammarTag: 'Passive Voice (Present Perfect)',
    tr: 'Güvenlik açığını gidermek için sistem geçen haftadan beri güncellendi.',
    en: 'The system has been updated since last week to fix the security flaw.',
    alternatives: [
      'Since last week, the system has been updated to fix the security flaw.',
      'The system has been updated since last week to resolve the security issue.'
    ],
    grammarNote: 'Edilgen Present Perfect: has/have been + V3. Amaç belirtmek için "to + V1" (infinitive of purpose) kullanılır.',
    keyVocab: ['has been updated', 'security flaw'],
    source: 'BBC Learning English B1'
  },
  {
    id: 'sent-b1-07',
    level: 'B1',
    topic: 'Alışkanlıklar',
    grammarTag: 'Used to vs. Be used to',
    tr: 'Eskiden geç saatlere kadar çalışırdım ama artık uyku düzenime dikkat ediyorum.',
    en: 'I used to work late at night, but now I pay attention to my sleep schedule.',
    alternatives: [
      'I used to work until late, but now I pay attention to my sleep schedule.',
      'I used to stay up late working, but now I pay attention to my sleep routine.'
    ],
    grammarNote: '"Used to + V1" geçmişte bırakılmış alışkanlıkları anlatır. "Pay attention to" kalıbına dikkat.',
    turkishTrap: '"Give attention" yerine her zaman "pay attention to" kullanılır.',
    keyVocab: ['used to', 'pay attention to', 'sleep schedule'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-08',
    level: 'B1',
    topic: 'İletişim',
    grammarTag: 'Direct Object Verbs',
    tr: 'Karar vermeden önce bütçe planını detaylıca tartışmamız gerekiyor.',
    en: 'We need to discuss the budget plan in detail before making a decision.',
    alternatives: [
      'We need to discuss the budget plan thoroughly before we make a decision.',
      'Before making a decision, we need to discuss the budget plan in detail.'
    ],
    grammarNote: '"Before + V-ing" kısaltması cümleyi akıcılaştırır. "Make a decision" temel bir collocation\'dır.',
    turkishTrap: '"Discuss about the plan" yanlıştır! "Discuss" doğrudan nesne alır, "about" almaz.',
    keyVocab: ['discuss (no about)', 'in detail', 'make a decision'],
    source: 'Cambridge Error Corpus B1'
  },
  {
    id: 'sent-b1-09',
    level: 'B1',
    topic: 'Eğitim',
    grammarTag: 'Non-Defining Relative Clause',
    tr: 'Geçen ay katıldığım çevrimiçi kurs, sunum becerilerimi büyük ölçüde geliştirdi.',
    en: 'The online course that I attended last month greatly improved my presentation skills.',
    alternatives: [
      'The online course I attended last month greatly improved my presentation skills.',
      'The online course which I took last month significantly improved my presentation skills.'
    ],
    grammarNote: 'Relative clause nesne konumunda olduğunda "that/which" atılabilir ("The course I attended...").',
    turkishTrap: '"The course that I attended it" şeklinde sona tekrar "it" eklemek Türkçe kaynaklı klasik bir hatadır.',
    keyVocab: ['attend a course', 'greatly improve'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-10',
    level: 'B1',
    topic: 'İş & Maliyet',
    grammarTag: 'Accurate Estimate',
    tr: 'Detayları görmeden maliyet hakkında doğru bir tahmin yapmak zor.',
    en: 'It is difficult to make an accurate estimate of the cost without seeing the details.',
    alternatives: [
      'It is hard to give an accurate estimate of the cost without seeing the details.',
      'Without seeing the details, it is difficult to make an accurate estimate of the cost.'
    ],
    grammarNote: '"It is + adj + to V1" yapısı İngilizcede çok yaygındır. "Without + V-ing" (-meksizin) edat sonrası gerund alır.',
    keyVocab: ['accurate estimate', 'without seeing'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-11',
    level: 'B1',
    topic: 'Günlük Hayat',
    grammarTag: 'Uncountable Nouns',
    tr: 'Kariyerimle ilgili bana gerçekten değerli tavsiyeler verdi.',
    en: 'She gave me some really valuable advice about my career.',
    alternatives: [
      'He gave me some really valuable advice about my career.',
      'She gave me really valuable advice regarding my career.'
    ],
    grammarNote: '"Advice", "information", "feedback" ve "equipment" sayılamaz isimlerdir; çoğul "-s" ve "a/an" almazlar.',
    turkishTrap: '"A valuable advice" veya "valuable advices" yanlıştır. Tekil vurgulamak için "a piece of advice" kullanılır.',
    keyVocab: ['valuable advice', 'uncountable nouns'],
    source: 'Cambridge Error Corpus B1'
  },
  {
    id: 'sent-b1-12',
    level: 'B1',
    topic: 'Karar Verme',
    grammarTag: 'Gerund vs Infinitive (Stop)',
    tr: 'Daha verimli olabilmek için telefona sürekli bakmayı bıraktım.',
    en: 'I stopped checking my phone constantly in order to be more productive.',
    alternatives: [
      'I stopped checking my phone constantly to be more productive.',
      'To be more productive, I stopped checking my phone all the time.'
    ],
    grammarNote: '"Stop + V-ing" bir alışkanlığı/eylemi bırakmak demektir; "stop + to V1" ise başka bir şey yapmak için durmak demektir.',
    keyVocab: ['stop checking', 'in order to', 'productive'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-13',
    level: 'B1',
    topic: 'Anlatım',
    grammarTag: 'Past Perfect (Narrative)',
    tr: 'İstasyona vardığımızda tren çoktan hareket etmişti.',
    en: 'By the time we arrived at the station, the train had already departed.',
    alternatives: [
      'When we arrived at the station, the train had already left.',
      'By the time we got to the station, the train had already left.'
    ],
    grammarNote: 'Geçmişteki iki olaydan daha önce gerçekleşen için Past Perfect (had + V3), diğeri için Past Simple kullanılır.',
    keyVocab: ['by the time', 'depart'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-14',
    level: 'B1',
    topic: 'Sağlık & Yaşam',
    grammarTag: 'Modals of Advice (Ought to)',
    tr: 'Sürekli başın ağrıyorsa ekran süreni azaltmalısın.',
    en: 'If you keep getting headaches, you ought to reduce your screen time.',
    alternatives: [
      'If you keep getting headaches, you should reduce your screen time.',
      'You should cut down on your screen time if you keep having headaches.'
    ],
    grammarNote: '"Keep + V-ing" sürekli tekrar eden durumları vurgular. "Ought to" ise "should" ile eşdeğer doğal bir tavsiye kipidir.',
    keyVocab: ['keep getting', 'ought to', 'reduce'],
    source: 'BBC Learning English B1'
  },
  {
    id: 'sent-b1-15',
    level: 'B1',
    topic: 'Sosyal İlişkiler',
    grammarTag: 'Preposition Depend on',
    tr: 'Projenin başarısı ekibin ne kadar iyi iş birliği yaptığına bağlı.',
    en: 'The success of the project depends on how well the team collaborates.',
    alternatives: [
      'The success of the project depends on how well the team cooperates.',
      "The project's success depends on how well the team works together."
    ],
    grammarNote: '"Depend" fiili her zaman "on" (veya "upon") edatıyla kullanılır; soru kelimesi yan cümlede düz sırayla gelir.',
    turkishTrap: '"Depends of" veya "depends to" hatasından kaçının; daima "depend on".',
    keyVocab: ['depend on', 'collaborate'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-16',
    level: 'B1',
    topic: 'İş & Sorumluluk',
    grammarTag: 'Be responsible for',
    tr: 'Yeni ekip lideri haftalık raporların hazırlanmasından sorumlu.',
    en: 'The new team leader is responsible for preparing the weekly reports.',
    alternatives: [
      'The new team lead is responsible for preparing the weekly reports.',
      'The new team leader is in charge of preparing the weekly reports.'
    ],
    grammarNote: '"Responsible for + V-ing / noun": bir edattan sonra fiil geldiğinde mutlaka "-ing" eki alır.',
    keyVocab: ['responsible for', 'weekly reports'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-17',
    level: 'B1',
    topic: 'Teknoloji & Alışveriş',
    grammarTag: 'Comparatives (Much more)',
    tr: 'Çevrimiçi alışveriş yapmak birkaç yıl öncesine göre çok daha güvenilir hâle geldi.',
    en: 'Shopping online has become much more reliable than it was a few years ago.',
    alternatives: [
      'Online shopping has become far more reliable than it was a few years ago.',
      'Online shopping has become much more trustworthy than a few years ago.'
    ],
    grammarNote: 'Karşılaştırmaları güçlendirmek için "very more" değil, "much / far / significantly more" kullanılır.',
    turkishTrap: '"Very more reliable" yanlıştır; karşılaştırma sıfatlarıyla "much" veya "far" tercih edilir.',
    keyVocab: ['much more reliable', 'has become'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-18',
    level: 'B1',
    topic: 'Zaman Yönetimi',
    grammarTag: 'As soon as (Future Time Clause)',
    tr: 'Toplantı biter bitmez özet notları sana göndereceğim.',
    en: 'I will send you the summary notes as soon as the meeting ends.',
    alternatives: [
      'As soon as the meeting finishes, I will send you the summary notes.',
      "I'll send you the summary notes as soon as the meeting is over."
    ],
    grammarNote: '"As soon as / when / until / before" zaman yan cümlelerinde gelecek anlamı olsa bile Present Simple kullanılır.',
    turkishTrap: '"As soon as the meeting will end" yanlıştır; zaman bağlacından sonra "will" gelmez.',
    keyVocab: ['as soon as', 'summary notes'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-19',
    level: 'B1',
    topic: 'Günlük İletişim',
    grammarTag: 'Reported Speech (Basic)',
    tr: 'Uçuşun hava koşulları nedeniyle erteleneceğini söyledi.',
    en: 'He said that the flight would be delayed due to the weather conditions.',
    alternatives: [
      'She said the flight would be delayed because of the weather conditions.',
      'He told me that the flight would be delayed due to the weather.'
    ],
    grammarNote: 'Dolaylı anlatımda "will" → "would" olarak bir zaman geriye kayar. "Due to" + isim (noun phrase) alır.',
    keyVocab: ['be delayed', 'due to'],
    source: 'BBC Learning English B1'
  },
  {
    id: 'sent-b1-20',
    level: 'B1',
    topic: 'Kişisel Gelişim',
    grammarTag: 'Manage to vs Succeed in',
    tr: 'Zorlu bir döneme rağmen tüm sınavlarını başarıyla geçmeyi başardı.',
    en: 'Despite a challenging period, she managed to pass all her exams successfully.',
    alternatives: [
      'In spite of a difficult period, she succeeded in passing all her exams.',
      'Despite a tough period, he managed to pass all his exams.'
    ],
    grammarNote: '"Manage to + V1" ve "succeed in + V-ing" zor bir şeyi başarmayı anlatır. "Despite" ardından isim alır ("despite of" denmez!).',
    turkishTrap: '"Despite of" çok sık yapılan bir hatadır; ya "despite" ya da "in spite of" kullanın.',
    keyVocab: ['despite', 'manage to', 'challenging'],
    source: 'Oxford 3000 B1'
  },

  // ===================== B2 LEVEL (20) =====================
  {
    id: 'sent-b2-01',
    level: 'B2',
    topic: 'Strateji & İş',
    grammarTag: 'Mixed Conditional',
    tr: 'Pazardaki değişimi önceden öngörselerdi, şu an bu kadar geride kalmazlardı.',
    en: 'If they had anticipated the shift in the market, they would not be so far behind now.',
    alternatives: [
      'If they had foreseen the market shift, they wouldn\'t be so far behind right now.',
      'If they had anticipated the market shift, they wouldn\'t be lagging so far behind now.'
    ],
    grammarNote: 'Mixed Conditional (Geçmiş koşul → Şimdiki sonuç): If + Past Perfect, ... would + V1 (+ now).',
    keyVocab: ['anticipate', 'market shift', 'fall behind'],
    source: 'Cambridge CEFR B2'
  },
  {
    id: 'sent-b2-02',
    level: 'B2',
    topic: 'Çıkarım & Mantık',
    grammarTag: 'Past Modal of Deduction',
    tr: 'Işıklar hâlâ kapalı olduğuna göre çoktan evden çıkmış olmalılar.',
    en: 'Since the lights are still off, they must have already left the house.',
    alternatives: [
      'As the lights are still off, they must have left the house already.',
      'They must have already left home since the lights are still off.'
    ],
    grammarNote: 'Geçmişe dair güçlü çıkarım için "must have + V3", imkânsızlık için "can\'t have + V3" kullanılır.',
    turkishTrap: 'Geçmiş çıkarımda "must left" değil, mutlaka "must have + V3" kurulmalıdır.',
    keyVocab: ['must have left', 'since (because)'],
    source: 'British Council B2'
  },
  {
    id: 'sent-b2-03',
    level: 'B2',
    topic: 'Pişmanlık',
    grammarTag: 'Wish / If only + Past Perfect',
    tr: 'Keşke sözleşmeyi imzalamadan önce tüm maddeleri daha dikkatli okusaydım.',
    en: 'I wish I had read all the clauses more carefully before signing the contract.',
    alternatives: [
      'If only I had read all the terms more carefully before signing the contract.',
      'I wish I had read all the clauses carefully before I signed the contract.'
    ],
    grammarNote: 'Geçmişe dönük pişmanlıklar "I wish / If only + had + V3" ile ifade edilir.',
    keyVocab: ['I wish I had', 'clause', 'sign a contract'],
    source: 'Cambridge CEFR B2'
  },
  {
    id: 'sent-b2-04',
    level: 'B2',
    topic: 'İş & Yönetim',
    grammarTag: 'Oxford 5000 B2 Accountability',
    tr: 'Modern yönetim yapıları yüksek düzeyde şeffaflık ve hesap verebilirlik gerektirir.',
    en: 'Modern management structures demand a high degree of transparency and accountability.',
    alternatives: [
      'Modern management structures require a high level of transparency and accountability.'
    ],
    grammarNote: '"A high degree of..." ve "demand/require" kalıpları B2 profesyonel yazı dilini güçlendirir.',
    keyVocab: ['high degree of', 'transparency', 'accountability'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-05',
    level: 'B2',
    topic: 'Akademik & Bilim',
    grammarTag: 'Impersonal Passive',
    tr: 'Düzenli uyku eksikliğinin karar alma becerisini zayıflattığı yaygın olarak bilinmektedir.',
    en: 'It is widely known that a lack of regular sleep impairs decision-making skills.',
    alternatives: [
      'A lack of regular sleep is widely known to impair decision-making skills.',
      'It is widely believed that lack of regular sleep weakens decision-making abilities.'
    ],
    grammarNote: 'Edilgen aktarım (Impersonal Passive): "It is widely known/believed that..." veya "Subject + is known to + V1".',
    keyVocab: ['widely known', 'impair', 'decision-making'],
    source: 'Academic B2 / IELTS'
  },
  {
    id: 'sent-b2-06',
    level: 'B2',
    topic: 'Hizmet & Günlük Yaşam',
    grammarTag: 'Causative (Have sth done)',
    tr: 'Yola çıkmadan önce arabanın frenlerini kontrol ettirmemiz gerekiyor.',
    en: 'We need to have the car brakes checked before setting off.',
    alternatives: [
      'We need to get the car brakes checked before we set off.',
      'We should have the brakes checked before hitting the road.'
    ],
    grammarNote: 'Bir işi başkasına yaptırmak için Causative: "have / get + nesne + V3".',
    turkishTrap: '"Control the brakes" yanlış arkadaştır (false friend)! "Kontrol etmek/baktırmak" için "check / inspect" kullanılır.',
    keyVocab: ['have sth checked', 'set off'],
    source: 'Cambridge Error Corpus B2'
  },
  {
    id: 'sent-b2-07',
    level: 'B2',
    topic: 'Eğitim & Öğrenme',
    grammarTag: 'Oxford 5000 B2 Absorb',
    tr: 'Tek bir derste bu kadar karmaşık bilgiyi özümsemek neredeyse imkânsız.',
    en: 'It is almost impossible to absorb so much complex information in a single lecture.',
    alternatives: [
      'It is nearly impossible to absorb such complex information in just one lecture.'
    ],
    grammarNote: '"Absorb information" (bilgiyi özümsemek) Oxford 5000 B2\'nin en işlevsel collocation\'larından biridir.',
    turkishTrap: '"Information" sayılamaz olduğu için "so many informations" değil "so much information" kullanılır.',
    keyVocab: ['absorb information', 'a single lecture'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-08',
    level: 'B2',
    topic: 'Karşılaştırma & Bağlaç',
    grammarTag: 'Contrast (Whereas)',
    tr: 'Bazı çalışanlar uzaktan çalışmayı tercih ederken, diğerleri ofis ortamında daha verimli oluyor.',
    en: 'Whereas some employees prefer working remotely, others are more productive in an office environment.',
    alternatives: [
      'While some employees prefer remote work, others are more productive in an office setting.',
      'Some employees prefer working remotely, whereas others are more productive in the office.'
    ],
    grammarNote: '"Whereas" iki zıt durumu tek cümlede şık biçimde karşılaştırır (B2 yazma/konuşma için altın değerindedir).',
    keyVocab: ['whereas', 'work remotely', 'office environment'],
    source: 'BBC Learning English B2'
  },
  {
    id: 'sent-b2-09',
    level: 'B2',
    topic: 'İş & Yenilik',
    grammarTag: 'Phrasal Verb (Come up with)',
    tr: 'Yarına kadar müşteriyi ikna edecek yaratıcı bir pazarlama stratejisi bulmamız gerekiyor.',
    en: 'We need to come up with a creative marketing strategy to convince the client by tomorrow.',
    alternatives: [
      'We have to come up with a creative marketing strategy that will persuade the client by tomorrow.'
    ],
    grammarNote: '"Come up with" (bir fikir/çözüm/strateji üretmek) günlük ve iş İngilizcesinde "find an idea" yerine kullanılır.',
    keyVocab: ['come up with', 'convince / persuade', 'by tomorrow'],
    source: 'British Council B2'
  },
  {
    id: 'sent-b2-10',
    level: 'B2',
    topic: 'Gelecek Planlama',
    grammarTag: 'Future Perfect',
    tr: 'Bu yılın sonuna kadar uygulamanın ilk sürümünü tamamen tamamlamış olacağız.',
    en: 'By the end of this year, we will have completely finished the first version of the app.',
    alternatives: [
      'We will have fully completed the first version of the app by the end of this year.'
    ],
    grammarNote: '"By + gelecek zaman" kalıbıyla o ana kadar bitmiş olacak işler için Future Perfect (will have + V3) kullanılır.',
    keyVocab: ['by the end of', 'will have finished'],
    source: 'Cambridge CEFR B2'
  },
  {
    id: 'sent-b2-11',
    level: 'B2',
    topic: 'Eleştirel Düşünce',
    grammarTag: 'Despite the fact that',
    tr: 'Yeterli bütçemiz olmamasına rağmen, projeyi zamanında teslim etmeyi başardık.',
    en: 'Despite the fact that we lacked sufficient budget, we managed to deliver the project on time.',
    alternatives: [
      'Even though we did not have a sufficient budget, we managed to deliver the project on time.',
      'Despite not having enough budget, we managed to deliver the project on time.'
    ],
    grammarNote: '"Despite" normalde isim alır; tam cümle bağlamak için "despite the fact that..." veya "despite + V-ing" kullanılır.',
    keyVocab: ['despite the fact that', 'sufficient', 'deliver on time'],
    source: 'Cambridge CEFR B2'
  },
  {
    id: 'sent-b2-12',
    level: 'B2',
    topic: 'Sosyal & Psikoloji',
    grammarTag: 'Would rather',
    tr: 'Açıkçası şu an tartışmayı uzatmak yerine konuya yarın taze bir zihinle dönmeyi tercih ederim.',
    en: 'Honestly, I would rather revisit the topic tomorrow with a fresh mind than drag out the argument now.',
    alternatives: [
      'Frankly, I would rather return to the topic tomorrow with a fresh mind than prolong the argument now.',
      "Honestly, I'd rather come back to this tomorrow with a fresh mind than extend the argument now."
    ],
    grammarNote: '"Would rather + V1 ... than + V1": iki eylem arasında net tercih bildirir ("to" kullanılmaz!).',
    keyVocab: ['would rather ... than', 'revisit', 'drag out'],
    source: 'BBC Learning English B2'
  },
  {
    id: 'sent-b2-13',
    level: 'B2',
    topic: 'Akademik & Araştırma',
    grammarTag: 'Relative Clause (Preposition)',
    tr: 'Raporun dayandığı veriler son derece tutarlı ve güvenilir görünüyor.',
    en: 'The data on which the report is based appears to be remarkably consistent and reliable.',
    alternatives: [
      'The data that the report is based on seems remarkably consistent and reliable.',
      'The data the report is based on looks extremely consistent and reliable.'
    ],
    grammarNote: 'Resmi B2/C1 dilinde edat relative pronoun önüne alınabilir: "on which the report is based".',
    keyVocab: ['be based on', 'remarkably consistent'],
    source: 'Academic Word List B2'
  },
  {
    id: 'sent-b2-14',
    level: 'B2',
    topic: 'İletişim & Nuance',
    grammarTag: 'False Friend (Currently vs Actually)',
    tr: 'Şu anda sürdürülebilir şehir planlaması üzerine yeni bir araştırma yürütüyorum.',
    en: 'I am currently conducting new research on sustainable urban planning.',
    alternatives: [
      'Currently, I am carrying out a new study on sustainable urban planning.',
      'At present, I am conducting new research into sustainable urban planning.'
    ],
    grammarNote: '"Conduct research" güçlü bir akademik collocation\'dır. "Şu anda / halihazırda" için "currently" kullanılır.',
    turkishTrap: '"Aktüel" kelimesinden dolayı "actually" (=aslında) yerine mutlaka "currently" kullanın!',
    keyVocab: ['currently', 'conduct research', 'urban planning'],
    source: 'Cambridge Error Corpus B2'
  },
  {
    id: 'sent-b2-15',
    level: 'B2',
    topic: 'Teknoloji & Etki',
    grammarTag: 'Result in / Lead to',
    tr: 'İletişim eksikliği çoğu zaman gereksiz yanlış anlaşılmalara ve gecikmelere yol açar.',
    en: 'A lack of communication often results in unnecessary misunderstandings and delays.',
    alternatives: [
      'Lack of communication frequently leads to unnecessary misunderstandings and delays.'
    ],
    grammarNote: '"Result in" (sonucunu doğurmak) vs "result from" (bir şeyden kaynaklanmak) ayrımı B2\'de kritiktir.',
    keyVocab: ['lack of', 'result in', 'misunderstanding'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-16',
    level: 'B2',
    topic: 'Olasılık & Koşul',
    grammarTag: 'Provided that',
    tr: 'Gerekli kaynaklar sağlandığı takdirde ekibimiz bu hedefi rahatlıkla gerçekleştirebilir.',
    en: 'Provided that the necessary resources are allocated, our team can easily achieve this target.',
    alternatives: [
      'As long as the necessary resources are provided, our team can easily meet this goal.',
      'Provided that we have the necessary resources, our team can easily achieve this goal.'
    ],
    grammarNote: '"Provided (that)" resmi ve akıcı bir "only if / şartıyla" bağlacıdır. "Allocate resources" güçlü bir iş kalıbıdır.',
    keyVocab: ['provided that', 'allocate resources', 'achieve a target'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-17',
    level: 'B2',
    topic: 'Müşteri & Çözüm',
    grammarTag: 'Phrasal Verb (Look into)',
    tr: 'Teknik ekip faturalandırma sorununun kaynağını şu anda inceliyor.',
    en: 'The technical team is currently looking into the cause of the billing issue.',
    alternatives: [
      'The tech team is currently investigating the cause of the billing problem.'
    ],
    grammarNote: '"Look into" = investigate (araştırmak, incelemek). E-posta ve iş görüşmelerinde çok doğaldır.',
    keyVocab: ['look into', 'billing issue'],
    source: 'British Council B2'
  },
  {
    id: 'sent-b2-18',
    level: 'B2',
    topic: 'Organizasyon',
    grammarTag: 'Oxford 5000 B2 Accommodate',
    tr: 'Yeni konferans merkezi bine kadar katılımcıyı rahatlıkla ağırlayabiliyor.',
    en: 'The new conference center can easily accommodate up to a thousand delegates.',
    alternatives: [
      'The new conference centre can comfortably accommodate up to 1,000 participants.',
      'The new conference center can easily accommodate up to a thousand participants.'
    ],
    grammarNote: '"Accommodate" hem kapasite olarak ağırlamak hem de bir talebe uyum sağlamak anlamında B2\'nin vazgeçilmez fiilidir.',
    keyVocab: ['accommodate', 'up to', 'delegates'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-19',
    level: 'B2',
    topic: 'Değerlendirme',
    grammarTag: 'Take into account',
    tr: 'Bu teklifi değerlendirirken uzun vadeli bakım maliyetlerini de hesaba katmalısınız.',
    en: 'When evaluating this proposal, you should also take long-term maintenance costs into account.',
    alternatives: [
      'You should also take into account long-term maintenance costs when evaluating this proposal.',
      'While evaluating this offer, you ought to consider long-term maintenance costs as well.'
    ],
    grammarNote: '"Take X into account" (X\'i hesaba katmak) hem akademik hem profesyonel İngilizcede yüksek puan getirir.',
    keyVocab: ['evaluate', 'take into account', 'maintenance costs'],
    source: 'BBC Learning English B2'
  },
  {
    id: 'sent-b2-20',
    level: 'B2',
    topic: 'Tartışma & Fikir',
    grammarTag: 'Reported Verb (Concede / Claim)',
    tr: 'Bazı eleştirmenler yaklaşımın maliyetli olduğunu öne sürse de faydaları tartışılmaz.',
    en: 'Although some critics claim that the approach is costly, its benefits are undeniable.',
    alternatives: [
      'While some critics argue that the approach is expensive, its benefits are indisputable.',
      'Even though some critics claim the approach is costly, its benefits cannot be denied.'
    ],
    grammarNote: 'Sadece "say" kullanmak yerine "claim, argue, contend, concede" gibi aktarım fiilleri B2/C1 tonunu belirler.',
    keyVocab: ['claim that', 'costly', 'undeniable'],
    source: 'Cambridge CEFR B2'
  },

  // ===================== C1 LEVEL (20) =====================
  {
    id: 'sent-c1-01',
    level: 'C1',
    topic: 'Retorik & Vurgu',
    grammarTag: 'Negative Inversion (Not only)',
    tr: 'Yeni yöntem yalnızca zamandan tasarruf sağlamakla kalmadı, aynı zamanda hata oranını da yarıya indirdi.',
    en: 'Not only did the new method save time, but it also cut the error rate in half.',
    alternatives: [
      'Not only did the new approach save time, but it also halved the error rate.',
      'Not only did the new method save time, it also reduced the error rate by half.'
    ],
    grammarNote: 'Cümle "Not only" ile başladığında ilk cümlecik soru sırasına (devrik yapı / inversion) girer: Not only + did + özne + V1.',
    keyVocab: ['not only did ...', 'cut in half', 'error rate'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-02',
    level: 'C1',
    topic: 'Politika & Ekonomi',
    grammarTag: 'Negative Inversion (Rarely)',
    tr: 'Kısa vadeli çözümler nadiren yapısal sorunların kök nedenini ortadan kaldırır.',
    en: 'Rarely do short-term solutions address the root cause of structural problems.',
    alternatives: [
      'Rarely do short-term fixes eliminate the root cause of structural issues.',
      'Seldom do short-term solutions tackle the root cause of structural problems.'
    ],
    grammarNote: '"Rarely / Seldom / Never / Little" cümle başına gelince yardımcı fiil özneden önce gelir: Rarely do + subject + verb.',
    keyVocab: ['rarely do ...', 'root cause', 'structural problems'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-03',
    level: 'C1',
    topic: 'Akademik & Araştırma',
    grammarTag: 'Participle Clause (Perfect)',
    tr: 'Mevcut literatürü kapsamlı biçimde inceledikten sonra, komite araştırma hibesini onayladı.',
    en: 'Having reviewed the existing literature thoroughly, the committee approved the research grant.',
    alternatives: [
      'Having thoroughly reviewed the existing literature, the committee approved the research grant.',
      'Having examined the existing literature comprehensively, the committee approved the grant.'
    ],
    grammarNote: 'Perfect Participle ("Having + V3"), ana eylemden önce tamamlanmış bir eylemi akıcı ve akademik biçimde özetler.',
    keyVocab: ['having reviewed', 'existing literature', 'research grant'],
    source: 'Academic C1 / AWL'
  },
  {
    id: 'sent-c1-04',
    level: 'C1',
    topic: 'Analiz & Argüman',
    grammarTag: 'It-Cleft Sentence',
    tr: 'Başlangıçtaki hipotezi zayıflatan şey, ampirik kanıt eksikliğiydi.',
    en: 'It was the lack of empirical evidence that undermined the initial hypothesis.',
    alternatives: [
      'What undermined the initial hypothesis was the lack of empirical evidence.'
    ],
    grammarNote: 'It-cleft ("It was X that...") odaklanılmak istenen öğeyi güçlü bir şekilde öne çıkarır. "Undermine" = zayıflatmak/baltalamak.',
    keyVocab: ['empirical evidence', 'undermine', 'initial hypothesis'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-05',
    level: 'C1',
    topic: 'Karar & Kriz',
    grammarTag: 'Inverted 3rd Conditional (Had)',
    tr: 'Olası riskleri daha erken öngörmüş olsaydık, bu ölçekte bir mali kaybı önleyebilirdik.',
    en: 'Had we anticipated the potential risks earlier, we could have prevented a financial loss of this scale.',
    alternatives: [
      'Had we foreseen the potential risks earlier, we could have avoided a financial loss of this magnitude.',
      'If we had anticipated the potential risks earlier, we could have prevented a financial loss on this scale.'
    ],
    grammarNote: 'Third Conditional\'da "If" atılıp "Had" başa alınarak zarif bir C1 yapısı elde edilir: "Had we + V3, ...".',
    keyVocab: ['had we anticipated', 'prevent', 'of this scale'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-06',
    level: 'C1',
    topic: 'Çevre & Ekonomi',
    grammarTag: 'Oxford 5000 C1 Advocate & Curb',
    tr: 'Çevre ekonomistleri küresel ısınmayı dizginlemek için karbon vergisini güçlü biçimde savunuyor.',
    en: 'Environmental economists strongly advocate for a carbon tax to curb global warming.',
    alternatives: [
      'Environmental economists strongly advocate a carbon tax in order to curb global warming.'
    ],
    grammarNote: '"Strongly advocate (for)" ve "curb" (dizginlemek/kontrol altına almak) C1 politika ve makale dilinin temel taşlarıdır.',
    keyVocab: ['strongly advocate', 'curb', 'carbon tax'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-07',
    level: 'C1',
    topic: 'Protokol & Kurallar',
    grammarTag: 'Formal Subjunctive',
    tr: 'Veri güvenliği protokolüne istisnasız biçimde uyulması hayati önem taşımaktadır.',
    en: 'It is vital that the data security protocol be adhered to without exception.',
    alternatives: [
      'It is imperative that the data security protocol be strictly followed without exception.',
      'It is crucial that the data security protocol should be adhered to without exception.'
    ],
    grammarNote: 'Resmi Subjunctive: "It is vital/essential/imperative that + özne + yalın fiil (be / adhere)". "Adhere to" = sıkıca uymak.',
    keyVocab: ['it is vital that ... be', 'adhere to', 'without exception'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-08',
    level: 'C1',
    topic: 'İnsan İlişkileri',
    grammarTag: 'Concession (Much as)',
    tr: 'Onun azmine ne kadar hayran olsam da, benimsediği yöntemlerin sürdürülebilir olduğuna ikna değilim.',
    en: 'Much as I admire her determination, I am not convinced that the methods she adopted are sustainable.',
    alternatives: [
      'Much as I admire his determination, I am not convinced that his methods are sustainable.',
      'Although I greatly admire her determination, I am unconvinced that her methods are sustainable.'
    ],
    grammarNote: '"Much as I + fiil" = "Although I ... very much" anlamına gelen sofistike bir C1 kabullenme/zıtlık kalıbıdır.',
    keyVocab: ['much as I admire', 'determination', 'sustainable'],
    source: 'BBC Learning English C1'
  },
  {
    id: 'sent-c1-09',
    level: 'C1',
    topic: 'Kurallar & Uyarı',
    grammarTag: 'Inversion (Under no circumstances)',
    tr: 'Hiçbir koşul altında gizli müşteri kayıtları üçüncü taraflarla paylaşılmamalıdır.',
    en: 'Under no circumstances should confidential client records be shared with third parties.',
    alternatives: [
      'Under no circumstances must confidential customer records be shared with third parties.'
    ],
    grammarNote: '"Under no circumstances" cümle başına gelince devrik yapı zorunludur: Under no circumstances + should/must + özne.',
    keyVocab: ['under no circumstances', 'confidential', 'third parties'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-10',
    level: 'C1',
    topic: 'Psikoloji',
    grammarTag: 'Phrasal Verb (Stem from)',
    tr: 'Topluluk önünde konuşmaya dair derin kaygısı, büyük ölçüde çocukluk dönemindeki bir deneyimden kaynaklanıyor.',
    en: 'Her deep anxiety about public speaking largely stems from a childhood experience.',
    alternatives: [
      'His deep anxiety about public speaking stems largely from a childhood experience.'
    ],
    grammarNote: '"Stem from" (bir kökten doğmak/kaynaklanmak) soyut neden-sonuç ilişkileri için "come from" yerine C1 seviyesinde kullanılır.',
    keyVocab: ['stem from', 'public speaking', 'largely'],
    source: 'British Council C1'
  },
  {
    id: 'sent-c1-11',
    level: 'C1',
    topic: 'Hukuk & Toplum',
    grammarTag: 'Oxford 5000 C1 Abolish',
    tr: 'Hükümet, modası geçmiş yasayı yürürlükten kaldırmak için insan hakları örgütlerinin yoğun baskısıyla karşılaştı.',
    en: 'The government faced intense pressure from human rights organizations to abolish the outdated legislation.',
    alternatives: [
      'The government faced heavy pressure from human rights organisations to abolish the outdated law.'
    ],
    grammarNote: '"Abolish" yalnızca yasaları/sistemleri resmen kaldırmak için kullanılır. "Face intense pressure" doğal bir collocation\'dır.',
    keyVocab: ['face intense pressure', 'abolish', 'outdated legislation'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-12',
    level: 'C1',
    topic: 'Zaman & Olay',
    grammarTag: 'Inversion (Hardly ... when)',
    tr: 'Yeni politika yürürlüğe girer girmez, beklenmedik bir dizi ekonomik sonuç ortaya çıktı.',
    en: 'Hardly had the new policy taken effect when a series of unforeseen economic consequences emerged.',
    alternatives: [
      'No sooner had the new policy taken effect than a series of unexpected economic consequences emerged.',
      'Scarcely had the new policy come into effect when unforeseen economic consequences arose.'
    ],
    grammarNote: '"Hardly had ... when ..." ve "No sooner had ... than ..." bir olayın hemen ardından diğerinin patlak verdiğini vurgular.',
    turkishTrap: '"Hardly ... than" şeklinde bağlaçları karıştırmayın: Hardly/Scarcely → WHEN; No sooner → THAN.',
    keyVocab: ['hardly had ... when', 'take effect', 'unforeseen consequences'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-13',
    level: 'C1',
    topic: 'İş & Strateji',
    grammarTag: 'What-Cleft Sentence',
    tr: 'Burada asıl gereken şey, mevcut iş akışının yüzeysel bir düzeltmesi değil, kapsamlı bir yeniden yapılandırmadır.',
    en: 'What is required here is not a superficial fix, but a comprehensive overhaul of the current workflow.',
    alternatives: [
      'What is needed here is a comprehensive overhaul of the current workflow rather than a superficial fix.'
    ],
    grammarNote: 'What-cleft ("What is required is...") dikkati cümlenin ikinci yarısındaki ana fikre odaklar.',
    keyVocab: ['superficial', 'comprehensive overhaul', 'workflow'],
    source: 'Academic C1 / Business'
  },
  {
    id: 'sent-c1-14',
    level: 'C1',
    topic: 'Hipotez & Politika',
    grammarTag: 'Inverted 2nd Conditional (Were ... to)',
    tr: 'Şirket yapay zekâ altyapısına yatırım yapacak olsaydı, uzun vadeli rekabet avantajı elde edebilirdi.',
    en: 'Were the company to invest in AI infrastructure, it could gain a long-term competitive edge.',
    alternatives: [
      'Were the company to invest in AI infrastructure, it would secure a long-term competitive advantage.'
    ],
    grammarNote: '"Were + özne + to V1" gelecekteki olası ama kesin olmayan senaryoları son derece resmi ve net ifade eder.',
    keyVocab: ['were ... to invest', 'competitive edge', 'infrastructure'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-15',
    level: 'C1',
    topic: 'Nuance & Değerlendirme',
    grammarTag: 'Albeit (Concessive)',
    tr: 'Müdahale, başlangıçta beklenenden daha yavaş bir hızda da olsa, nihayetinde olumlu sonuçlar verdi.',
    en: 'The intervention eventually yielded positive results, albeit at a slower pace than initially expected.',
    alternatives: [
      'The intervention ultimately produced positive outcomes, albeit at a slower pace than originally anticipated.'
    ],
    grammarNote: '"Albeit" (= although it be / -sa da) ardından tam cümle değil, sıfat veya edat öbeği alır ("albeit slowly", "albeit at a slower pace").',
    keyVocab: ['yield results', 'albeit', 'initially expected'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-16',
    level: 'C1',
    topic: 'Anlatım & Sürpriz',
    grammarTag: 'Inversion (Little did)',
    tr: 'O küçük tasarım değişikliğinin kullanıcı etkileşimini iki katına çıkaracağını neredeyse hiç tahmin etmemiştik.',
    en: 'Little did we realize that such a minor design change would double user engagement.',
    alternatives: [
      'Little did we know that that small design change would double user engagement.',
      'Little did we anticipate that such a minor design tweak would double user engagement.'
    ],
    grammarNote: '"Little did + özne + know/realize/suspect" geçmişte bir şeyden tamamen habersiz olmayı dramatik biçimde anlatır.',
    keyVocab: ['little did we realize', 'minor tweak', 'user engagement'],
    source: 'BBC Learning English C1'
  },
  {
    id: 'sent-c1-17',
    level: 'C1',
    topic: 'Risk Yönetimi',
    grammarTag: 'AWL Verbs (Mitigate)',
    tr: 'Tedarik zinciri kesintilerini hafifletmek için birden fazla yerel üreticiyle çalışmak akıllıca olacaktır.',
    en: 'To mitigate supply chain disruptions, it would be prudent to work with multiple local suppliers.',
    alternatives: [
      'Working with multiple local suppliers would be wise in order to mitigate supply chain disruptions.'
    ],
    grammarNote: '"Mitigate" (zararı/riski hafifletmek) ve "prudent" (sağgörülü/tedbirli) C1 iş ve akademi dilinin gözdeleridir.',
    keyVocab: ['mitigate', 'disruption', 'prudent'],
    source: 'Academic Word List C1'
  },
  {
    id: 'sent-c1-18',
    level: 'C1',
    topic: 'Eleştiri & Analiz',
    grammarTag: 'Participle Reduction (Passive)',
    tr: 'İlk modelde hesaba katılmayan değişkenler, istatistiksel sonuçları ciddi biçimde çarpıttı.',
    en: 'Variables unaccounted for in the initial model severely skewed the statistical findings.',
    alternatives: [
      'Variables left unaccounted for in the initial model significantly distorted the statistical results.'
    ],
    grammarNote: 'Kısaltılmış edilgen sıfat cümleciği ("Variables [that were] unaccounted for...") C1 yazımında yoğunluk ve netlik sağlar.',
    keyVocab: ['unaccounted for', 'skew findings', 'initial model'],
    source: 'Academic C1'
  },
  {
    id: 'sent-c1-19',
    level: 'C1',
    topic: 'Tartışma & Denge',
    grammarTag: 'Be that as it may',
    tr: 'Durum ne olursa olsun, kısa vadeli kâr uğruna etik standartlardan ödün veremeyiz.',
    en: 'Be that as it may, we cannot afford to compromise ethical standards for the sake of short-term profit.',
    alternatives: [
      'Be that as it may, we cannot compromise on ethical standards for short-term profit.'
    ],
    grammarNote: '"Be that as it may" (karşı argümanı kabul edip ana noktaya dönmek: "Öyle olsa bile / Durum ne olursa olsun") + "for the sake of".',
    keyVocab: ['be that as it may', 'compromise standards', 'for the sake of'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-20',
    level: 'C1',
    topic: 'Kariyer & Bakış Açısı',
    grammarTag: 'Idiom in Context (Blessing in disguise)',
    tr: 'İlk başta büyük bir aksilik gibi görünse de, o projeden ayrılmak aslında gizli bir lütuf çıktı.',
    en: 'Although it seemed like a major setback at first, leaving that project turned out to be a blessing in disguise.',
    alternatives: [
      'While it appeared to be a major setback initially, leaving that project turned out to be a blessing in disguise.'
    ],
    grammarNote: '"Turn out to be" (sonradan ... olduğu ortaya çıkmak) + "a blessing in disguise" (şer görünümlü hayır/gizli lütuf).',
    keyVocab: ['major setback', 'turn out to be', 'a blessing in disguise'],
    source: 'British Council C1'
  }
];

export const SENTENCES_DATA = [
  ...BASE_SENTENCES.filter((s) => s.level === 'B1'),
  ...SENTENCES_B1_EXTRA,
  ...BASE_SENTENCES.filter((s) => s.level === 'B2'),
  ...SENTENCES_B2_EXTRA,
  ...BASE_SENTENCES.filter((s) => s.level === 'C1'),
  ...SENTENCES_C1_EXTRA,
];
