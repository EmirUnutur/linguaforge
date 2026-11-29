/**
 * Extended B1 Level Sentence Translation Cards (+40 Cards: sent-b1-21 .. sent-b1-60)
 * Grounded in Cambridge CEFR B1, Oxford 3000, British Council & BBC Learning English.
 */

export const SENTENCES_B1_EXTRA = [
  {
    id: 'sent-b1-21',
    level: 'B1',
    topic: 'Günlük Hayat',
    grammarTag: 'Too ... to / Enough to',
    tr: 'Bu konuyu telefonda net biçimde açıklayamayacak kadar yorgunum.',
    en: 'I am too tired to explain this issue clearly over the phone.',
    alternatives: [
      "I'm too tired to explain this matter clearly on the phone.",
      'I am too tired to explain this topic clearly over the phone.'
    ],
    grammarNote: '"Too + sıfat + to V1" (... yapamayacak kadar ...) anlamı verir ve olumsuz fiil gerektirmez.',
    turkishTrap: '"Too tired to not explain" şeklinde çift olumsuzluk yapılmaz; "too ... to" zaten olumsuz anlam taşır.',
    keyVocab: ['too tired to', 'over the phone'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-22',
    level: 'B1',
    topic: 'İş & Kariyer',
    grammarTag: 'Looking forward to + V-ing',
    tr: 'Önümüzdeki hafta yeni ekiple yüz yüze tanışmayı dört gözle bekliyorum.',
    en: 'I am looking forward to meeting the new team in person next week.',
    alternatives: [
      "I'm looking forward to meeting the new team face to face next week."
    ],
    grammarNote: '"Look forward to" kalıbındaki "to" bir edattır; bu yüzden ardından fiil mutlaka "-ing" (gerund) alır.',
    turkishTrap: '"Looking forward to meet" iş e-postalarındaki en klasik hatadır; her zaman "looking forward to meeting" kullanın.',
    keyVocab: ['look forward to + V-ing', 'in person'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-23',
    level: 'B1',
    topic: 'Teknoloji',
    grammarTag: 'Prevent from + V-ing',
    tr: 'Güçlü şifreler kullanmak yetkisiz kişilerin hesabına erişmesini önler.',
    en: 'Using strong passwords prevents unauthorized people from accessing your account.',
    alternatives: [
      'Using strong passwords prevents unauthorized users from accessing your account.',
      'Using strong passwords stops unauthorized people from accessing your account.'
    ],
    grammarNote: '"Prevent someone from + V-ing" (birinin bir şey yapmasını önlemek) kalıbında "from" ve "-ing" birlikte kullanılır.',
    keyVocab: ['prevent ... from', 'unauthorized', 'access an account'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-24',
    level: 'B1',
    topic: 'Seyahat & Kültür',
    grammarTag: 'Although vs Because of',
    tr: 'Bilet fiyatları oldukça pahalı olsa da konser salonu tamamen doluydu.',
    en: 'Although the ticket prices were quite expensive, the concert hall was completely full.',
    alternatives: [
      'Even though the ticket prices were quite high, the concert hall was completely full.',
      'Though the ticket prices were fairly expensive, the concert hall was completely packed.'
    ],
    grammarNote: '"Although / Even though" tam bir yan cümle (özne + fiil) bağlar; cümlede ayrıca "but" kullanılmaz.',
    turkishTrap: '"Although ... , but ..." Türkçedeki "-e rağmen ... ama" etkisidir; İngilizcede ya "although" ya "but" seçilir.',
    keyVocab: ['although', 'completely full'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-25',
    level: 'B1',
    topic: 'Eğitim',
    grammarTag: 'Make vs Let (Bare Infinitive)',
    tr: 'Öğretmenimiz sunumdan önce notlarımızı iki kez gözden geçirmemizi sağladı.',
    en: 'Our teacher made us review our notes twice before the presentation.',
    alternatives: [
      'Our teacher had us review our notes twice before the presentation.'
    ],
    grammarNote: '"Make someone + V1" (to olmadan yalın fiil): birine bir şey yaptırmak.',
    turkishTrap: '"Made us to review" yanlıştır; "make" ve "let" sonrası fiil "to" almaz.',
    keyVocab: ['make someone do', 'review notes'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-26',
    level: 'B1',
    topic: 'Sağlık & Yaşam',
    grammarTag: 'Present Perfect (Just / Yet)',
    tr: 'Doktor test sonuçlarını henüz incelemedi ama bu akşam bizi arayacak.',
    en: 'The doctor has not reviewed the test results yet, but she will call us this evening.',
    alternatives: [
      "The doctor hasn't checked the test results yet, but he will call us this evening.",
      "The doctor hasn't reviewed the test results yet, but he'll call us tonight."
    ],
    grammarNote: 'Henüz gerçekleşmemiş ama beklenen durumlar için Present Perfect olumsuz + cümle sonunda "yet" kullanılır.',
    keyVocab: ['not ... yet', 'review results'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-27',
    level: 'B1',
    topic: 'Finans & Alışveriş',
    grammarTag: 'Can afford to',
    tr: 'Bütçemiz kısıtlı olduğu için gereksiz yazılımlara para harcamayı göze alamayız.',
    en: 'Since our budget is tight, we cannot afford to spend money on unnecessary software.',
    alternatives: [
      "Because our budget is limited, we can't afford to spend money on unnecessary software."
    ],
    grammarNote: '"Afford to + V1" hem maddi güç yetirmeyi hem de bir riski/harcamayı göze alabilmeyi anlatır.',
    keyVocab: ['tight budget', 'cannot afford to'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-28',
    level: 'B1',
    topic: 'İletişim',
    grammarTag: 'Apologize for + V-ing',
    tr: 'Toplantıya geç kaldığım ve sizi beklettiğim için içtenlikle özür dilerim.',
    en: 'I sincerely apologize for arriving late to the meeting and keeping you waiting.',
    alternatives: [
      'I sincerely apologise for being late to the meeting and keeping you waiting.',
      'I apologize for coming late to the meeting and making you wait.'
    ],
    grammarNote: '"Apologize to someone for + V-ing / noun" + "keep someone waiting" (birini bekletmek).',
    keyVocab: ['apologize for', 'keep someone waiting'],
    source: 'BBC Learning English B1'
  },
  {
    id: 'sent-b1-29',
    level: 'B1',
    topic: 'Sosyal İlişkiler',
    grammarTag: 'Relative Clause (Whose)',
    tr: 'Fikirlerine her zaman güvendiğim bir iş arkadaşım bu kitabı önerdi.',
    en: 'A colleague whose opinions I always trust recommended this book.',
    alternatives: [
      'A coworker whose opinions I always trust recommended this book.',
      'A colleague whose judgment I always trust suggested this book.'
    ],
    grammarNote: '"Whose + isim" sahiplik bildiren ilgi zamiridir ("fikirlerine güvendiğim meslektaş").',
    keyVocab: ['whose opinions', 'recommend'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-30',
    level: 'B1',
    topic: 'Çevre & Toplum',
    grammarTag: 'Passive Voice (Modal)',
    tr: 'Plastik atıkları azaltmak için geri dönüşüm kuralları daha sıkı uygulanmalıdır.',
    en: 'Recycling rules must be enforced more strictly to reduce plastic waste.',
    alternatives: [
      'Recycling regulations should be enforced more strictly to reduce plastic waste.',
      'Recycling rules need to be applied more strictly in order to reduce plastic waste.'
    ],
    grammarNote: 'Modal + edilgen yapı: "must / should / can + be + V3".',
    keyVocab: ['must be enforced', 'strictly', 'plastic waste'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-31',
    level: 'B1',
    topic: 'Zaman Yönetimi',
    grammarTag: 'Spend time + V-ing',
    tr: 'Her sabah yarım saatimi yabancı haber makalelerini okuyarak geçiriyorum.',
    en: 'I spend half an hour every morning reading foreign news articles.',
    alternatives: [
      'Every morning, I spend thirty minutes reading foreign news articles.'
    ],
    grammarNote: '"Spend + zaman/para + V-ing" kalıbında fiil doğrudan "-ing" alır ("to read" değil!).',
    turkishTrap: '"Spend time to read" yanlıştır; daima "spend time reading" kullanılır.',
    keyVocab: ['spend time + V-ing', 'news articles'],
    source: 'Cambridge Error Corpus B1'
  },
  {
    id: 'sent-b1-32',
    level: 'B1',
    topic: 'Karar Verme',
    grammarTag: 'Whether ... or not',
    tr: 'Teklifi kabul edip etmeyeceğime yarın sabaha kadar karar vermem gerekiyor.',
    en: 'I need to decide whether to accept the offer or not by tomorrow morning.',
    alternatives: [
      'I have to decide whether I will accept the offer or not by tomorrow morning.',
      'I need to decide by tomorrow morning whether to accept the offer.'
    ],
    grammarNote: '"Whether + to V1" iki olasılık arasında karar verme durumlarında "if" yerine çok daha şık ve doğru durur.',
    keyVocab: ['whether ... or not', 'by tomorrow morning'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-33',
    level: 'B1',
    topic: 'Teknoloji',
    grammarTag: 'So that (Purpose)',
    tr: 'Belgeleri buluta yedekledim ki bilgisayar bozulursa hiçbir veriyi kaybetmeyelim.',
    en: 'I backed up the documents to the cloud so that we would not lose any data if the computer broke down.',
    alternatives: [
      'I backed up the files to the cloud so that we do not lose any data if the computer fails.',
      "I backed up the documents to the cloud so we wouldn't lose any data if the computer crashed."
    ],
    grammarNote: '"So that" (-sın diye / amacıyla) ardından özne + modal (can/will/would/could) ile amaç belirtir.',
    keyVocab: ['back up', 'so that', 'break down'],
    source: 'BBC Learning English B1'
  },
  {
    id: 'sent-b1-34',
    level: 'B1',
    topic: 'Günlük Hayat',
    grammarTag: 'Be used to + V-ing',
    tr: 'Büyük bir şehirde yaşamaya alıştığım için trafik gürültüsü beni artık rahatsız etmiyor.',
    en: 'Since I am used to living in a big city, traffic noise no longer bothers me.',
    alternatives: [
      'Because I am used to living in a large city, the traffic noise does not bother me anymore.'
    ],
    grammarNote: '"Be used to + V-ing/noun" (bir şeye alışık olmak) ile "used to + V1" (eskiden yapardım) ayrımına dikkat edin!',
    turkishTrap: '"I am used to live" yanlıştır; "be used to" sonrası fiil "-ing" alır.',
    keyVocab: ['be used to + V-ing', 'no longer'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-35',
    level: 'B1',
    topic: 'İş & Planlama',
    grammarTag: 'In case (Precaution)',
    tr: 'İnternet bağlantısı kesilirse diye sunumun çevrimdışı bir kopyasını hazırladım.',
    en: 'I prepared an offline copy of the presentation in case the internet connection drops.',
    alternatives: [
      'I prepared an offline copy of the presentation in case we lose internet connection.',
      'I made an offline copy of the presentation in case the internet goes down.'
    ],
    grammarNote: '"In case" bir ihtimale karşı önceden alınan önlemi anlatır ("olursa diye"); ardından "will" gelmez.',
    keyVocab: ['in case', 'offline copy', 'connection drops'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-36',
    level: 'B1',
    topic: 'Kültür & Medya',
    grammarTag: 'Not as ... as',
    tr: 'Filmin devamı ilk bölüm kadar sürükleyici ve özgün değildi.',
    en: 'The sequel to the movie was not as gripping and original as the first part.',
    alternatives: [
      "The sequel wasn't as engaging and original as the first film.",
      'The sequel to the film was not as exciting and original as the first one.'
    ],
    grammarNote: 'Eşitlik/karşılaştırma kalıbı: "not as + sıfat + as". "Sequel" = devam filmi.',
    keyVocab: ['sequel', 'not as ... as', 'gripping'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-37',
    level: 'B1',
    topic: 'Eğitim',
    grammarTag: 'Suggest + V-ing / that',
    tr: 'Danışmanım makaleye başlamadan önce sağlam bir taslak oluşturmamı önerdi.',
    en: 'My advisor suggested creating a solid outline before starting the essay.',
    alternatives: [
      'My advisor suggested that I create a solid outline before starting the essay.',
      'My supervisor suggested making a clear outline before writing the essay.'
    ],
    grammarNote: '"Suggest" fiilinden sonra "suggest someone to do" KULLANILMAZ; ya "suggest + V-ing" ya da "suggest that + özne + V1" kullanılır.',
    turkishTrap: '"He suggested me to create" en sık yapılan B1 hatalarından biridir.',
    keyVocab: ['suggest + V-ing', 'solid outline'],
    source: 'Cambridge Error Corpus B1'
  },
  {
    id: 'sent-b1-38',
    level: 'B1',
    topic: 'Kişisel Gelişim',
    grammarTag: 'Either ... or / Neither ... nor',
    tr: 'Ne hızlı okumak ne de saatlerce altını çizmek tek başına gerçek öğrenmeyi garanti eder.',
    en: 'Neither speed reading nor highlighting for hours guarantees real learning on its own.',
    alternatives: [
      'Neither reading quickly nor highlighting for hours guarantees genuine learning by itself.'
    ],
    grammarNote: '"Neither A nor B" yapısında fiil genellikle yakın özneye göre tekil/çoğul uyarlanır.',
    keyVocab: ['neither ... nor', 'guarantee', 'on its own'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-39',
    level: 'B1',
    topic: 'İş & Sorumluluk',
    grammarTag: 'Be capable of + V-ing',
    tr: 'Doğru rehberlikle bu ekip çok daha karmaşık projelerin üstesinden gelebilir.',
    en: 'With the right guidance, this team is capable of handling much more complex projects.',
    alternatives: [
      'With proper guidance, this team is capable of managing far more complex projects.'
    ],
    grammarNote: '"Be capable of + V-ing" bir kapasite veya yetkinliği "can"den daha güçlü biçimde anlatır.',
    keyVocab: ['guidance', 'capable of handling'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-40',
    level: 'B1',
    topic: 'Günlük İletişim',
    grammarTag: 'Indirect Questions',
    tr: 'Kargo paketinin tam olarak ne zaman teslim edileceğini biliyor musunuz?',
    en: 'Do you know exactly when the package will be delivered?',
    alternatives: [
      'Could you tell me when exactly the parcel will be delivered?',
      'Do you know when the package is going to be delivered exactly?'
    ],
    grammarNote: 'Dolaylı sorularda ("Do you know...", "Could you tell me...") ikinci kısım soru sırasına girmez; düz özne + fiil sırasıyla kurulur.',
    turkishTrap: '"Do you know when will the package be delivered?" yanlıştır; doğrusu "...when the package will be delivered?".',
    keyVocab: ['indirect question', 'be delivered'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-41',
    level: 'B1',
    topic: 'Sağlık & Yaşam',
    grammarTag: 'Result & Contrast (Therefore)',
    tr: 'Düzenli egzersiz stres seviyesini düşürür; bu nedenle odaklanmayı da doğrudan artırır.',
    en: 'Regular exercise lowers stress levels; therefore, it directly improves concentration.',
    alternatives: [
      'Regular exercise reduces stress levels, so it directly boosts focus.',
      'Regular exercise lowers stress levels; therefore, it directly increases focus.'
    ],
    grammarNote: '"Therefore" (bu nedenle) iki bağımsız cümleyi noktalı virgül + virgül ile resmi ve net biçimde bağlar.',
    keyVocab: ['lower stress levels', 'therefore', 'concentration'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-42',
    level: 'B1',
    topic: 'Teknoloji',
    grammarTag: 'Allow someone to',
    tr: 'Bu yeni özellik kullanıcıların çevrimdışı modda bile notlarını düzenlemesine olanak tanıyor.',
    en: 'This new feature allows users to edit their notes even in offline mode.',
    alternatives: [
      'This new feature enables users to edit their notes even while offline.'
    ],
    grammarNote: '"Allow / Enable + kişi + to V1" (birinin bir şey yapmasına olanak tanımak) ürün ve teknoloji dilinde çok yaygındır.',
    keyVocab: ['allow users to', 'even in offline mode'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-43',
    level: 'B1',
    topic: 'Toplum & Çevre',
    grammarTag: 'Quantifiers (Few vs A few)',
    tr: 'Çok az kişi bu yeni vergi düzenlemesinin uzun vadeli etkisini tam olarak anlıyor.',
    en: 'Very few people fully understand the long-term impact of this new tax regulation.',
    alternatives: [
      'Few people completely understand the long-term effect of this new tax rule.'
    ],
    grammarNote: '"Few" (yeterince az / neredeyse yok) olumsuz vurgu taşır; "a few" ise birkaç (olumlu) anlamına gelir.',
    keyVocab: ['very few', 'long-term impact', 'regulation'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-44',
    level: 'B1',
    topic: 'İş & Kariyer',
    grammarTag: 'Instead of + V-ing',
    tr: 'Sürekli uzun e-postalar yazmak yerine beş dakikalık kısa bir görüşme yapabiliriz.',
    en: 'Instead of writing long emails constantly, we can have a brief five-minute call.',
    alternatives: [
      'Rather than writing long emails all the time, we could hold a quick five-minute call.'
    ],
    grammarNote: '"Instead of + V-ing / noun" (... yerine) günlük ve iş iletişiminde cümleyi sadeleştirir.',
    keyVocab: ['instead of', 'brief call'],
    source: 'BBC Learning English B1'
  },
  {
    id: 'sent-b1-45',
    level: 'B1',
    topic: 'Seyahat & Kültür',
    grammarTag: 'Remind someone to/of',
    tr: 'Havaalanına gitmeden önce pasaportumu yanıma almayı bana hatırlatır mısın?',
    en: 'Could you remind me to take my passport before we head to the airport?',
    alternatives: [
      'Can you remind me to bring my passport before going to the airport?'
    ],
    grammarNote: '"Remind someone to V1" (birine bir işi hatırlatmak) ile "remember" (kendi hatırlamak) sık karıştırılır.',
    turkishTrap: '"Can you remember me to take..." yanlıştır; başkasına hatırlatmak her zaman "remind"tır.',
    keyVocab: ['remind someone to', 'head to'],
    source: 'Cambridge Error Corpus B1'
  },
  {
    id: 'sent-b1-46',
    level: 'B1',
    topic: 'Finans & Alışveriş',
    grammarTag: 'Compared to',
    tr: 'Geçen yılla kıyaslandığında aylık enerji tüketimimiz yüzde on beş azaldı.',
    en: 'Compared to last year, our monthly energy consumption has decreased by fifteen percent.',
    alternatives: [
      'Compared with last year, our monthly energy consumption dropped by 15 percent.'
    ],
    grammarNote: 'Sayısal değişim miktarı belirtilirken mutlaka "by" edatı kullanılır ("decreased by 15%").',
    keyVocab: ['compared to', 'energy consumption', 'decrease by'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-47',
    level: 'B1',
    topic: 'Anlatım',
    grammarTag: 'Past Continuous + Past Simple',
    tr: 'Raporun son bölümünü gözden geçirirken beklenmedik bir elektrik kesintisi yaşandı.',
    en: 'While I was reviewing the final section of the report, an unexpected power outage occurred.',
    alternatives: [
      'As I was going over the last part of the report, there was an unexpected power cut.'
    ],
    grammarNote: 'Devam eden bir eylemi (Past Continuous) bölen ani olay (Past Simple) ile ifade edilir.',
    keyVocab: ['power outage / power cut', 'occur'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-48',
    level: 'B1',
    topic: 'İletişim',
    grammarTag: 'Clarify & Ask',
    tr: 'Yanlış anlamayı önlemek için son maddeyi biraz daha açıklayabilir misiniz?',
    en: 'Could you clarify the final point a bit further to avoid any misunderstanding?',
    alternatives: [
      'Can you explain the last point a little more clearly to prevent any misunderstanding?'
    ],
    grammarNote: '"Clarify" (netleştirmek) iş toplantılarında "explain again"den çok daha profesyonel durur.',
    keyVocab: ['clarify', 'avoid misunderstanding'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-49',
    level: 'B1',
    topic: 'Kişisel Gelişim',
    grammarTag: 'Cope with',
    tr: 'Yoğun iş baskısıyla sakin bir şekilde başa çıkmayı zamanla öğrendi.',
    en: 'Over time, she learned how to cope with heavy work pressure calmly.',
    alternatives: [
      'He gradually learned to cope with intense work pressure calmly.',
      'Over time, she learned to deal with heavy work pressure calmly.'
    ],
    grammarNote: '"Cope with" (zor bir durumla/baskıyla başa çıkmak) stres, değişim ve kriz bağlamlarında idealdir.',
    keyVocab: ['over time', 'cope with', 'work pressure'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-50',
    level: 'B1',
    topic: 'İş & Planlama',
    grammarTag: 'Be supposed to',
    tr: 'Yeni tedarikçinin malzemeleri bugün öğleden önce teslim etmesi gerekiyordu.',
    en: 'The new supplier was supposed to deliver the materials before noon today.',
    alternatives: [
      'The new vendor was supposed to deliver the supplies before midday today.'
    ],
    grammarNote: '"Was/were supposed to + V1" planlanan veya beklenen ama gerçekleşmemiş işleri anlatır.',
    keyVocab: ['be supposed to', 'supplier', 'before noon'],
    source: 'BBC Learning English B1'
  },
  {
    id: 'sent-b1-51',
    level: 'B1',
    topic: 'Teknoloji',
    grammarTag: 'Depend on (Whether)',
    tr: 'Toplantıyı çevrimiçi mi yoksa ofiste mi yapacağımız hava durumuna bağlı olacak.',
    en: 'Whether we hold the meeting online or in the office will depend on the weather.',
    alternatives: [
      'Whether we have the meeting online or at the office depends on the weather.'
    ],
    grammarNote: '"Whether ... or ..." yapısı cümlenin öznesi konumunda tekil fiil alır.',
    keyVocab: ['hold a meeting', 'depend on'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-52',
    level: 'B1',
    topic: 'Eğitim',
    grammarTag: 'Distinguish between',
    tr: 'Güvenilir haber kaynakları ile söylentileri birbirinden ayırt edebilmek çok önemlidir.',
    en: 'It is very important to be able to distinguish between reliable news sources and rumors.',
    alternatives: [
      'Being able to distinguish between trustworthy news sources and rumours is essential.'
    ],
    grammarNote: '"Distinguish between A and B" (A ile B\'yi ayırt etmek) eleştirel düşünme bağlamında temel kalıptır.',
    keyVocab: ['distinguish between', 'reliable sources', 'rumors'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-53',
    level: 'B1',
    topic: 'Sosyal İlişkiler',
    grammarTag: 'Appreciate + Noun/V-ing',
    tr: 'Son teslim tarihini yakalamamız için gösterdiğin ekstra çabayı gerçekten takdir ediyorum.',
    en: 'I truly appreciate the extra effort you put in to help us meet the deadline.',
    alternatives: [
      'I really appreciate your extra effort to help us meet the deadline.'
    ],
    grammarNote: '"Appreciate" doğrudan isim veya V-ing alır ("appreciate your help" / "appreciate you helping").',
    keyVocab: ['truly appreciate', 'put in effort', 'meet the deadline'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-54',
    level: 'B1',
    topic: 'Karar Verme',
    grammarTag: 'Take ... into consideration',
    tr: 'Taşınmadan önce ulaşım süresini ve yaşam maliyetini dikkatlice değerlendirmelisin.',
    en: 'Before moving, you should carefully consider the commuting time and the cost of living.',
    alternatives: [
      'You ought to consider the commute time and cost of living carefully before moving.'
    ],
    grammarNote: '"Cost of living" (yaşam maliyeti) ve "commuting time" (işe gidiş geliş süresi) çok doğal B1 ifadeleridir.',
    keyVocab: ['commuting time', 'cost of living', 'consider'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-55',
    level: 'B1',
    topic: 'Çevre & Toplum',
    grammarTag: 'Contribute to + Noun/V-ing',
    tr: 'Küçük günlük alışkanlıklar bile uzun vadede enerji tasarrufuna katkıda bulunabilir.',
    en: 'Even small daily habits can contribute to saving energy in the long run.',
    alternatives: [
      'Even minor daily habits can contribute to energy conservation in the long term.'
    ],
    grammarNote: '"Contribute to" kalıbındaki "to" edattır; fiil gelirse "-ing" alır ("contribute to saving").',
    keyVocab: ['contribute to', 'in the long run'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-56',
    level: 'B1',
    topic: 'İş & Kariyer',
    grammarTag: 'Emphasize (No preposition)',
    tr: 'Konuşmacı, dijital çağda yaşam boyu öğrenmenin önemini özellikle vurguladı.',
    en: 'The speaker particularly emphasized the importance of lifelong learning in the digital age.',
    alternatives: [
      'The speaker especially emphasised the importance of lifelong learning in the digital era.'
    ],
    grammarNote: '"Emphasize" doğrudan nesne alır; Türkçedeki "üzerinde durmak" etkisiyle "emphasize on" denmez!',
    turkishTrap: '"Emphasized on the importance" yanlıştır; "emphasize" asla "on" almaz.',
    keyVocab: ['emphasize (no on)', 'lifelong learning'],
    source: 'Cambridge Error Corpus B1'
  },
  {
    id: 'sent-b1-57',
    level: 'B1',
    topic: 'Sağlık & Yaşam',
    grammarTag: 'Avoid + V-ing',
    tr: 'Daha kaliteli uyumak için akşam saatlerinde kafein tüketmekten kaçınmalısın.',
    en: 'To sleep better, you should avoid consuming caffeine in the evening.',
    alternatives: [
      'In order to get better sleep, you should avoid drinking caffeine in the evening.'
    ],
    grammarNote: '"Avoid" fiili her zaman gerund (+ V-ing) alır; "avoid to consume" yanlıştır.',
    keyVocab: ['avoid + V-ing', 'consume caffeine'],
    source: 'Cambridge CEFR B1'
  },
  {
    id: 'sent-b1-58',
    level: 'B1',
    topic: 'Günlük Hayat',
    grammarTag: 'Have difficulty + V-ing',
    tr: 'Gürültülü bir kafede bu kadar karmaşık bir metne odaklanmakta zorlanıyorum.',
    en: 'I have difficulty focusing on such a complex text in a noisy café.',
    alternatives: [
      'I have trouble concentrating on such a complex text in a noisy cafe.'
    ],
    grammarNote: '"Have difficulty / trouble + (in) + V-ing": bir şeyi yaparken zorlanmak ("difficulty to focus" denmez).',
    keyVocab: ['have difficulty + V-ing', 'focus on'],
    source: 'British Council B1'
  },
  {
    id: 'sent-b1-59',
    level: 'B1',
    topic: 'Finans & Alışveriş',
    grammarTag: 'Ensure that',
    tr: 'Ödemeyi onaylamadan önce tüm fatura bilgilerinin eksiksiz olduğundan emin ol.',
    en: 'Make sure that all billing details are complete before confirming the payment.',
    alternatives: [
      'Ensure that all billing information is complete before you confirm the payment.'
    ],
    grammarNote: '"Ensure that..." = "Make sure that..." (emin olmak / garantiye almak).',
    keyVocab: ['ensure / make sure', 'billing details', 'confirm'],
    source: 'Oxford 3000 B1'
  },
  {
    id: 'sent-b1-60',
    level: 'B1',
    topic: 'Kültür & Medya',
    grammarTag: 'Be based on',
    tr: 'Bu belgesel, yerel bilim insanlarıyla yapılan yirmi yıllık saha araştırmasına dayanıyor.',
    en: 'This documentary is based on twenty years of field research conducted with local scientists.',
    alternatives: [
      'This documentary is based on 20 years of field research done with local scientists.'
    ],
    grammarNote: '"Be based on" (bir şeye dayanmak) + "field research" (saha araştırması).',
    keyVocab: ['be based on', 'field research'],
    source: 'BBC Learning English B1'
  }
];
