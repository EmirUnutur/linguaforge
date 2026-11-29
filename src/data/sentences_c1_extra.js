/**
 * Extended C1 Level Sentence Translation Cards (+40 Cards: sent-c1-21 .. sent-c1-60)
 * Grounded in Cambridge CEFR C1, Oxford 5000 C1, AWL, Economist/Academic discourse.
 */

export const SENTENCES_C1_EXTRA = [
  {
    id: 'sent-c1-21',
    level: 'C1',
    topic: 'Retorik & Vurgu',
    grammarTag: 'Inversion (Only by ... can)',
    tr: 'Ancak farklı disiplinler arasında yakın iş birliği kurarak bu ölçekteki iklim krizlerini çözebiliriz.',
    en: 'Only by fostering close collaboration across disciplines can we solve climate crises of this scale.',
    alternatives: [
      'Only by building close collaboration across disciplines can we address climate crises on this scale.'
    ],
    grammarNote: '"Only by + V-ing" cümle başına gelince ana cümlede devrik yapı (inversion) olur: "... can we solve".',
    keyVocab: ['only by ... can we', 'foster collaboration', 'across disciplines'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-22',
    level: 'C1',
    topic: 'Zaman & Farkındalık',
    grammarTag: 'Inversion (Not until ... did)',
    tr: 'Bağımsız denetim raporu yayımlanana kadar güvenlik açığının gerçek boyutunu kimse fark etmedi.',
    en: 'Not until the independent audit report was published did anyone realize the true scale of the vulnerability.',
    alternatives: [
      'Not until the independent audit was released did anyone grasp the true extent of the vulnerability.'
    ],
    grammarNote: '"Not until + yan cümle" başa geldiğinde devrik yapı YAN cümlede değil, ANA cümlede ("did anyone realize") yapılır!',
    turkishTrap: 'Devrikliği yanlışlıkla "Not until was the report..." diye ilk kısma koymamaya dikkat edin.',
    keyVocab: ['not until ... did', 'audit report', 'vulnerability'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-23',
    level: 'C1',
    topic: 'Koşul & Minnettarlık',
    grammarTag: 'Had it not been for',
    tr: 'Mühendislik ekibinin hızlı müdahalesi olmasaydı, sistem kesintisi saatlerce sürebilirdi.',
    en: 'Had it not been for the engineering team\'s swift intervention, the outage could have lasted for hours.',
    alternatives: [
      'But for the engineering team\'s swift intervention, the system outage could have lasted for hours.'
    ],
    grammarNote: '"Had it not been for + isim" = "If it hadn\'t been for..." (... olmasaydı) ifadesinin en rafine C1 formudur.',
    keyVocab: ['had it not been for', 'swift intervention', 'outage'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-24',
    level: 'C1',
    topic: 'Retorik & Etki',
    grammarTag: 'Inversion (So + adj + was)',
    tr: 'Önerinin yarattığı kamuoyu tepkisi o kadar güçlüydü ki bakanlık tasarıyı kırk sekiz saat içinde geri çekti.',
    en: 'So intense was the public backlash to the proposal that the ministry withdrew the bill within forty-eight hours.',
    alternatives: [
      'Such was the public backlash against the proposal that the ministry withdrew the bill within 48 hours.'
    ],
    grammarNote: '"So + sıfat + be + özne + that..." veya "Such was + isim + that..." dramatik C1 vurgu yapılarıdır.',
    keyVocab: ['so intense was ... that', 'public backlash', 'withdraw a bill'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-25',
    level: 'C1',
    topic: 'Hukuk & Politika',
    grammarTag: 'Inversion (On no account)',
    tr: 'Kısa vadeli hız kazanmak uğruna hiçbir surette hasta gizliliğinden taviz verilmemelidir.',
    en: 'On no account should patient confidentiality be compromised for the sake of short-term speed.',
    alternatives: [
      'Under no circumstances should patient privacy be compromised for the sake of short-term speed.'
    ],
    grammarNote: '"On no account" = "Under no circumstances" (hiçbir surette); cümle başında devrik yapı gerektirir.',
    keyVocab: ['on no account should', 'confidentiality', 'for the sake of'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-26',
    level: 'C1',
    topic: 'Resmi Yazışma',
    grammarTag: 'Inverted 1st Conditional (Should you)',
    tr: 'Sözleşme şartlarıyla ilgili ek açıklamaya ihtiyaç duymanız hâlinde lütfen bizimle iletişime geçmekten çekinmeyin.',
    en: 'Should you require any further clarification regarding the contract terms, please do not hesitate to contact us.',
    alternatives: [
      'Should you need further clarification on the terms of the contract, please feel free to reach out.'
    ],
    grammarNote: '"Should + özne + V1" = "If you should..." resmi e-posta ve iş yazışmalarında C1 kalitesinde kibarlık sağlar.',
    keyVocab: ['should you require', 'further clarification', 'do not hesitate'],
    source: 'Business C1 / Cambridge'
  },
  {
    id: 'sent-c1-27',
    level: 'C1',
    topic: 'Akademik & Bilim',
    grammarTag: 'Corroborate / Substantiate',
    tr: 'Bağımsız olarak yürütülen üç ayrı çalışma, araştırmacıların tartışmalı bulgularını doğruladı.',
    en: 'Three independently conducted studies corroborated the researchers\' controversial findings.',
    alternatives: [
      'Three studies conducted independently substantiated the researchers\' controversial findings.'
    ],
    grammarNote: '"Corroborate" (bir bulguyu veya ifadeyi başka bağımsız delillerle doğrulamak/desteklemek).',
    keyVocab: ['independently conducted', 'corroborate', 'controversial findings'],
    source: 'AWL / Oxford 5000 C1'
  },
  {
    id: 'sent-c1-28',
    level: 'C1',
    topic: 'Strateji & İş',
    grammarTag: 'Detrimental to',
    tr: 'Mikro yönetim kısa vadede kontrol hissi verse de uzun vadede ekip yaratıcılığına son derece zararlıdır.',
    en: 'While micromanagement may offer a sense of control in the short term, it is profoundly detrimental to team creativity.',
    alternatives: [
      'Although micromanagement might provide a short-term sense of control, it is deeply detrimental to team creativity.'
    ],
    grammarNote: '"Detrimental to..." (zarar verici, yıpratıcı) "harmful to" yerine yüksek seviye akademik/iş tercihidir.',
    keyVocab: ['micromanagement', 'profoundly detrimental to'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-29',
    level: 'C1',
    topic: 'Ekonomi & Politika',
    grammarTag: 'Notwithstanding',
    tr: 'Başlangıçtaki mali kısıtlara rağmen belediye, iddialı toplu taşıma projesini takvime uygun biçimde tamamladı.',
    en: 'Notwithstanding the initial financial constraints, the municipality completed the ambitious transit project on schedule.',
    alternatives: [
      'Despite the initial financial constraints, the municipality finished the ambitious public transit project on schedule.'
    ],
    grammarNote: '"Notwithstanding" (= in spite of) hukuki, politik ve C1 akademik metinlerde çok şık bir bağlaçtır.',
    keyVocab: ['notwithstanding', 'financial constraints', 'on schedule'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-30',
    level: 'C1',
    topic: 'Teknoloji & Etik',
    grammarTag: 'Inadvertently',
    tr: 'Yetersiz test edilmiş otomasyon sistemleri, mevcut toplumsal önyargıları farkında olmadan pekiştirebilir.',
    en: 'Inadequately tested automation systems can inadvertently perpetuate existing social biases.',
    alternatives: [
      'Poorly tested automated systems may inadvertently reinforce existing societal biases.'
    ],
    grammarNote: '"Inadvertently" (istemeden, farkında olmadan) + "perpetuate" (olumsuz bir durumu kalıcı kılmak/sürdürmek).',
    keyVocab: ['inadequately', 'inadvertently', 'perpetuate biases'],
    source: 'C1 Academic / Economist Style'
  },
  {
    id: 'sent-c1-31',
    level: 'C1',
    topic: 'Analiz & Eleştiri',
    grammarTag: 'Discrepancy',
    tr: 'Denetçiler beyan edilen gelir ile banka kayıtları arasında açıklanamayan bir tutarsızlık tespit etti.',
    en: 'Auditors uncovered an unexplained discrepancy between the reported revenue and the bank records.',
    alternatives: [
      'The auditors detected an unexplained discrepancy between reported earnings and bank statements.'
    ],
    grammarNote: '"Discrepancy between A and B" (iki kayıt/veri arasındaki tutarsızlık veya uyuşmazlık).',
    keyVocab: ['uncover', 'discrepancy', 'reported revenue'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-32',
    level: 'C1',
    topic: 'Zaman & Olay',
    grammarTag: 'Inversion (No sooner ... than)',
    tr: 'Uzlaşma metni imzalanır imzalanmaz, her iki taraf da yeni bir dizi itirazı gündeme getirdi.',
    en: 'No sooner had the compromise been signed than both sides raised a fresh set of objections.',
    alternatives: [
      'No sooner was the agreement signed than both parties raised a new wave of objections.'
    ],
    grammarNote: '"No sooner had + özne + V3 + THAN..." (hemen ardından): daima "than" ile eşleşir ("when" değil!).',
    keyVocab: ['no sooner had ... than', 'raise objections'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-33',
    level: 'C1',
    topic: 'Psikoloji & Öğrenme',
    grammarTag: 'Conducive to',
    tr: 'Sürekli kesintiye uğrayan açık ofis düzenleri, derin ve yaratıcı düşünmeye pek elverişli değildir.',
    en: 'Open-plan offices plagued by constant interruptions are seldom conducive to deep, creative thinking.',
    alternatives: [
      'Open offices with constant interruptions are rarely conducive to deep creative work.'
    ],
    grammarNote: '"Conducive to + noun/V-ing" (bir şeye elverişli, uygun ortam sağlayan) C1\'de "good for" yerine harika bir yükseltmedir.',
    keyVocab: ['plagued by', 'seldom', 'conducive to'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-34',
    level: 'C1',
    topic: 'Liderlik & İş',
    grammarTag: 'Participle Clause (Driven by)',
    tr: 'Artan rekabetin etkisiyle şirket, ürün geliştirme döngüsünü kökten yeniden tasarlamak zorunda kaldı.',
    en: 'Driven by intensifying competition, the firm was forced to fundamentally redesign its product development cycle.',
    alternatives: [
      'Spurred by growing competition, the company had to overhaul its product development cycle completely.'
    ],
    grammarNote: 'Edilgen ortaç cümleciği ("Driven by...", "Prompted by...", "Spurred by...") sebep-sonuç ilişkisini zarifçe özetler.',
    keyVocab: ['driven by', 'intensifying competition', 'fundamentally'],
    source: 'Academic / Business C1'
  },
  {
    id: 'sent-c1-35',
    level: 'C1',
    topic: 'Akademik & Bilim',
    grammarTag: 'Far from + V-ing',
    tr: 'Yeni düzenleme bürokrasiyi azaltmak şöyle dursun, küçük girişimler için ek bir uyum yükü yarattı.',
    en: 'Far from reducing bureaucracy, the new regulation imposed an additional compliance burden on small startups.',
    alternatives: [
      'Far from cutting red tape, the new policy placed an extra compliance burden on small businesses.'
    ],
    grammarNote: '"Far from + V-ing / adj" (... yapmak şöyle dursun, tam aksine...) çok etkili bir C1 zıtlık aracıdır.',
    keyVocab: ['far from + V-ing', 'impose a burden', 'compliance'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-36',
    level: 'C1',
    topic: 'Toplum & Eşitsizlik',
    grammarTag: 'Disparity',
    tr: 'Büyük şehirler ile kırsal bölgeler arasındaki sağlık hizmeti eşitsizliği acil politika reformu gerektiriyor.',
    en: 'The stark disparity in healthcare access between major cities and rural areas demands urgent policy reform.',
    alternatives: [
      'The growing disparity in healthcare between urban centers and rural regions calls for urgent reform.'
    ],
    grammarNote: '"Stark / widening disparity" (keskin/büyüyen eşitsizlik veya uçurum).',
    keyVocab: ['stark disparity', 'rural areas', 'policy reform'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-37',
    level: 'C1',
    topic: 'Argüman & Mantık',
    grammarTag: 'Premise & Flawed',
    tr: 'Tüm argüman, ekonomik büyümenin otomatik olarak yaşam kalitesini artırdığı yönündeki kusurlu varsayıma dayanıyor.',
    en: 'The entire argument rests on the flawed premise that economic growth automatically improves quality of life.',
    alternatives: [
      'The whole argument is built on the flawed assumption that economic growth automatically boosts quality of life.'
    ],
    grammarNote: '"Rest on a flawed premise" (kusurlu bir öncüle/varsayıma dayanmak) C1 eleştirel yazımının zirve ifadelerindendir.',
    keyVocab: ['rest on', 'flawed premise', 'quality of life'],
    source: 'AWL / C1 Academic'
  },
  {
    id: 'sent-c1-38',
    level: 'C1',
    topic: 'Risk & Güvenlik',
    grammarTag: 'Jeopardize',
    tr: 'Doğrulanmamış verileri kamuoyuyla paylaşmak hem araştırmanın itibarını hem de kamu güvenini tehlikeye atabilir.',
    en: 'Releasing unverified data to the public could jeopardize both the study\'s credibility and public trust.',
    alternatives: [
      'Publishing unverified data publicly might jeopardise both the credibility of the study and public confidence.'
    ],
    grammarNote: '"Jeopardize" (ciddi riske atmak, tehlikeye sokmak) "put in danger" yerine tek kelimede güçlü etki verir.',
    keyVocab: ['unverified data', 'jeopardize', 'credibility'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-39',
    level: 'C1',
    topic: 'Değişim & Yenilik',
    grammarTag: 'Catalyst for',
    tr: 'Uzaktan çalışmaya hızlı geçiş, kurumsal iletişim araçlarında benzeri görülmemiş bir yenilik dalgasına katalizör oldu.',
    en: 'The rapid shift to remote work served as a catalyst for an unprecedented wave of innovation in workplace tools.',
    alternatives: [
      'The swift transition to remote work acted as a catalyst for unprecedented innovation in enterprise communication tools.'
    ],
    grammarNote: '"Serve / act as a catalyst for..." (bir değişimi hızlandıran tetikleyici/katalizör rolü oynamak).',
    keyVocab: ['serve as a catalyst', 'unprecedented wave'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-40',
    level: 'C1',
    topic: 'Yönetim & Etik',
    grammarTag: 'Subjunctive (Recommend that)',
    tr: 'Bağımsız kurul, çıkar çatışmalarını önlemek amacıyla sözleşme ihalesinin şeffaf biçimde yeniden incelenmesini tavsiye etti.',
    en: 'The independent panel recommended that the contract tender be reviewed transparently to prevent conflicts of interest.',
    alternatives: [
      'To avoid conflicts of interest, the independent board recommended that the tender be transparently reassessed.'
    ],
    grammarNote: '"Recommend that + özne + be + V3" (edilgen subjunctive) resmi karar ve rapor dilinin temel taşıdır.',
    keyVocab: ['recommend that ... be', 'conflict of interest', 'tender'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-41',
    level: 'C1',
    topic: 'Kültür & Dil',
    grammarTag: 'Elusive',
    tr: 'Bir metnin edebi tonunu başka bir dile aktarırken tam eşdeğerlik çoğu zaman yakalanması güç bir hedef olarak kalır.',
    en: 'When translating a text\'s literary tone into another language, exact equivalence often remains an elusive goal.',
    alternatives: [
      'Exact equivalence often remains an elusive objective when transferring a text\'s literary tone into another language.'
    ],
    grammarNote: '"Elusive" (ele avuca sığmayan, yakalanması veya tanımlanması zor).',
    keyVocab: ['literary tone', 'equivalence', 'elusive goal'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-42',
    level: 'C1',
    topic: 'Ekonomi & Piyasa',
    grammarTag: 'Alleviate',
    tr: 'Hedefli konut destekleri, büyük kentlerdeki genç profesyonellerin üzerindeki finansal baskıyı bir ölçüde hafifletebilir.',
    en: 'Targeted housing subsidies could partially alleviate the financial strain on young professionals in major cities.',
    alternatives: [
      'Targeted housing support may help alleviate the financial pressure facing young professionals in large cities.'
    ],
    grammarNote: '"Alleviate" (ağrıyı, yoksulluğu veya mali baskıyı hafifletmek) "ease" fiilinin akademik eşdeğeridir.',
    keyVocab: ['subsidies', 'alleviate', 'financial strain'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-43',
    level: 'C1',
    topic: 'Analiz & Strateji',
    grammarTag: 'All-Cleft (All that)',
    tr: 'Bu aşamada projenin ilerlemesi için gereken tek şey, tüm paydaşların öncelikler konusunda net bir uzlaşıya varmasıdır.',
    en: 'All that is needed for the project to move forward at this stage is a clear consensus among stakeholders on priorities.',
    alternatives: [
      'All that is required at this stage is for all stakeholders to reach a clear consensus on priorities.'
    ],
    grammarNote: '"All (that) is needed is..." odak cümlesi (cleft sentence) karmaşık bir durumu tek bir ana gereksinime indirger.',
    keyVocab: ['all that is needed', 'stakeholders', 'consensus'],
    source: 'Cambridge CEFR C1'
  },
  {
    id: 'sent-c1-44',
    level: 'C1',
    topic: 'Hukuk & Teknoloji',
    grammarTag: 'Circumvent',
    tr: 'Yasalar yeterince net yazılmazsa bazı şirketler vergi yükümlülüklerinden dolanmanın yollarını bulabilir.',
    en: 'Unless legislation is drafted with precision, some firms may find ways to circumvent their tax obligations.',
    alternatives: [
      'If laws are not drafted precisely, certain companies might find ways to bypass their tax obligations.'
    ],
    grammarNote: '"Circumvent" (bir kuralın, engelin veya yasanın etrafından ustaca dolanıp onu aşmak).',
    keyVocab: ['draft legislation', 'circumvent', 'obligations'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-45',
    level: 'C1',
    topic: 'Bilim & Araştırma',
    grammarTag: 'Extrapolate',
    tr: 'Küçük bir pilot örneklemden elde edilen sonuçları tüm nüfusa genellemek metodolojik açıdan risklidir.',
    en: 'Extrapolating results obtained from a small pilot sample to the entire population is methodologically risky.',
    alternatives: [
      'It is methodologically risky to extrapolate findings from a small pilot sample to the wider population.'
    ],
    grammarNote: '"Extrapolate ... from A to B" (mevcut sınırlı veriden daha geniş bir alana çıkarım/projeksiyon yapmak).',
    keyVocab: ['extrapolate', 'pilot sample', 'methodologically'],
    source: 'AWL / C1 Academic'
  },
  {
    id: 'sent-c1-46',
    level: 'C1',
    topic: 'İletişim & Üslup',
    grammarTag: 'Articulate & Concise',
    tr: 'Karmaşık stratejileri hem net hem de özlü biçimde ifade edebilen konuşmacılar dinleyiciyi anında yakalar.',
    en: 'Speakers who can articulate complex strategies clearly and concisely immediately captivate their audience.',
    alternatives: [
      'Presenters who articulate intricate strategies in a clear, concise manner immediately engage their audience.'
    ],
    grammarNote: '"Articulate" (fiil: düşüncelerini berrak biçimde dile getirmek) + "concise" (gereksiz sözsüz, özlü).',
    keyVocab: ['articulate', 'concise', 'captivate'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-47',
    level: 'C1',
    topic: 'Risk & Çevre',
    grammarTag: 'Deplete',
    tr: 'Yeraltı su kaynaklarını sürdürülemez hızda tüketmek gelecek kuşakların gıda güvenliğini doğrudan tehdit ediyor.',
    en: 'Depleting groundwater reserves at an unsustainable rate directly threatens the food security of future generations.',
    alternatives: [
      'Exhausting groundwater supplies at an unsustainable pace poses a direct threat to future food security.'
    ],
    grammarNote: '"Deplete" (doğal kaynakları, enerjiyi veya stokları giderek tüketip azaltmak).',
    keyVocab: ['deplete', 'unsustainable rate', 'food security'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-48',
    level: 'C1',
    topic: 'İş & Karar',
    grammarTag: 'Meticulous',
    tr: 'Üç aylık titiz hazırlık sayesinde, ekip teknik denetimden tek bir kritik hata olmadan geçti.',
    en: 'Thanks to three months of meticulous preparation, the team passed the technical audit without a single critical error.',
    alternatives: [
      'Owing to three months of meticulous preparation, the team cleared the technical audit with zero critical errors.'
    ],
    grammarNote: '"Meticulous" (en ince ayrıntısına kadar özenli, kılı kırk yaran).',
    keyVocab: ['meticulous preparation', 'technical audit'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-49',
    level: 'C1',
    topic: 'Politika & Toplum',
    grammarTag: 'Impartial',
    tr: 'Demokratik kurumlara güvenin korunması, yargının her koşulda tarafsız kalmasına bağlıdır.',
    en: 'Maintaining trust in democratic institutions hinges on the judiciary remaining impartial under all circumstances.',
    alternatives: [
      'Preserving faith in democratic institutions depends on the judiciary remaining impartial at all times.'
    ],
    grammarNote: '"Hinge on" (bir eksene/şarta sımsıkı bağlı olmak) + "impartial" (tarafsız, yansız).',
    keyVocab: ['hinge on', 'judiciary', 'impartial'],
    source: 'C1 Policy / Economist Style'
  },
  {
    id: 'sent-c1-50',
    level: 'C1',
    topic: 'Psikoloji & İş',
    grammarTag: 'Complacent',
    tr: 'Pazar lideri şirketler, geçmiş başarılarına güvenip rehavete kapıldıklarında yenilikçi rakiplerine yenik düşerler.',
    en: 'When market-leading firms grow complacent over past successes, they lose ground to innovative rivals.',
    alternatives: [
      'Market leaders lose ground to agile competitors whenever they become complacent about past achievements.'
    ],
    grammarNote: '"Grow / become complacent" (mevcut durumdan aşırı memnun olup tedbiri bırakmak, rehavete kapılmak).',
    keyVocab: ['grow complacent', 'lose ground to', 'rivals'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-51',
    level: 'C1',
    topic: 'Akademik & Teknoloji',
    grammarTag: 'Ubiquitous & Intrusive',
    tr: 'Konum izleme teknolojileri o kadar yaygın hâle geldi ki birçok kullanıcı gizlilik ihlallerini artık kanıksıyor.',
    en: 'Location-tracking technologies have become so pervasive that many users now take privacy intrusions for granted.',
    alternatives: [
      'Location tracking has become so ubiquitous that many users simply accept privacy intrusions as normal.'
    ],
    grammarNote: '"Take X for granted" (bir şeyi sorgulamadan doğal/olağan kabul etmek) + "pervasive" (her yana sinmiş).',
    keyVocab: ['pervasive', 'take for granted', 'privacy intrusions'],
    source: 'C1 Media & Tech'
  },
  {
    id: 'sent-c1-52',
    level: 'C1',
    topic: 'Değerlendirme',
    grammarTag: 'Negligible',
    tr: 'İki algoritma arasındaki hız farkı küçük veri setlerinde ihmal edilebilir düzeyde olsa da büyük ölçekte belirleyici olur.',
    en: 'Although the speed difference between the two algorithms is negligible on small datasets, it becomes decisive at scale.',
    alternatives: [
      'While the speed gap between the two algorithms is negligible for small datasets, it proves decisive at scale.'
    ],
    grammarNote: '"Negligible" (önemsenmeyecek kadar küçük, ihmal edilebilir) + "at scale" (büyük ölçekte).',
    keyVocab: ['negligible', 'decisive', 'at scale'],
    source: 'AWL / Tech C1'
  },
  {
    id: 'sent-c1-53',
    level: 'C1',
    topic: 'Kriz & İletişim',
    grammarTag: 'Candid',
    tr: 'Kriz anlarında süslü açıklamalardansa dürüst ve açık sözlü bir iletişim, kamuoyu güvenini çok daha hızlı onarır.',
    en: 'In times of crisis, candid communication restores public trust far more swiftly than polished statements.',
    alternatives: [
      'During a crisis, candid and transparent communication rebuilds public confidence much faster than rehearsed statements.'
    ],
    grammarNote: '"Candid" (samimi, doğrudan ve açık sözlü) + "polished statements" (cilalanmış/yapay resmi açıklamalar).',
    keyVocab: ['candid', 'restore trust', 'polished statements'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-54',
    level: 'C1',
    topic: 'Strateji & Bilim',
    grammarTag: 'Bolster',
    tr: 'Yeni klinik veriler, erken teşhis taramalarının uzun vadeli tedavi maliyetlerini düşürdüğü tezini güçlendirdi.',
    en: 'The new clinical data bolstered the thesis that early screening programs lower long-term treatment costs.',
    alternatives: [
      'New clinical evidence strengthened the argument that early screening reduces long-term healthcare costs.'
    ],
    grammarNote: '"Bolster" (bir argümanı, güveni veya ekonomiyi destekleyip sağlamlaştırmak).',
    keyVocab: ['bolster a thesis', 'early screening'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-55',
    level: 'C1',
    topic: 'Mühendislik & Planlama',
    grammarTag: 'Impede / Hamper',
    tr: 'Departmanlar arasındaki kopuk bilgi akışı, acil karar alma süreçlerini ciddi ölçüde sekteye uğratıyor.',
    en: 'Fragmented information flow across departments severely impedes urgent decision-making.',
    alternatives: [
      'Disconnected communication between departments seriously hampers rapid decision-making.'
    ],
    grammarNote: '"Impede / Hamper" (ilerlemeyi yavaşlatmak, sekteye uğratmak) + "fragmented" (parçalı, kopuk).',
    keyVocab: ['fragmented', 'severely impede', 'decision-making'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-56',
    level: 'C1',
    topic: 'Sosyal & Felsefe',
    grammarTag: 'Intrinsic',
    tr: 'Yalnızca dışsal ödüllere odaklanmak, zamanla bireyin öğrenmeye duyduğu içsel motivasyonu aşındırabilir.',
    en: 'Focusing solely on external rewards can gradually erode an individual\'s intrinsic motivation to learn.',
    alternatives: [
      'Relying exclusively on extrinsic rewards may slowly undermine a person\'s intrinsic motivation to learn.'
    ],
    grammarNote: '"Intrinsic" (içsel, doğasından gelen) vs "extrinsic/external" + "erode" (zamanla aşındırmak).',
    keyVocab: ['solely', 'erode', 'intrinsic motivation'],
    source: 'AWL / C1 Psychology'
  },
  {
    id: 'sent-c1-57',
    level: 'C1',
    topic: 'Ekonomi & İş',
    grammarTag: 'Lucrative & Volatile',
    tr: 'Kripto varlık piyasası son derece kârlı fırsatlar sunsa da aşırı oynak yapısı nedeniyle temkinli yaklaşım gerektirir.',
    en: 'While the crypto asset market offers lucrative opportunities, its highly volatile nature calls for a cautious approach.',
    alternatives: [
      'Although crypto markets can present lucrative prospects, their volatile nature demands caution.'
    ],
    grammarNote: '"Lucrative" (yüksek kazançlı) + "volatile" (ani ve sert iniş çıkışlara açık, oynak) + "call for" (gerektirmek).',
    keyVocab: ['lucrative', 'volatile', 'call for'],
    source: 'Financial / Economist C1'
  },
  {
    id: 'sent-c1-58',
    level: 'C1',
    topic: 'Politika & Uzlaşı',
    grammarTag: 'Reach an impasse',
    tr: 'Aylarca süren görüşmelerin ardından, ticaret müzakereleri tarım tarifeleri konusunda tam bir çıkmaza girdi.',
    en: 'After months of talks, the trade negotiations reached a complete impasse over agricultural tariffs.',
    alternatives: [
      'Following months of discussions, the trade talks hit a deadlock over agricultural tariffs.'
    ],
    grammarNote: '"Reach an impasse" (ilerlemenin tamamen tıkandığı çıkmaza girmek) diplomasi ve iş haberlerinde çok yaygındır.',
    keyVocab: ['reach an impasse', 'negotiations', 'tariffs'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-59',
    level: 'C1',
    topic: 'Eğitim & Yetiştirme',
    grammarTag: 'Indispensable',
    tr: 'Yapay zekâ bilgiye erişimi demokratikleştirmiş olsa da eleştirel muhakeme her zamankinden daha vazgeçilmezdir.',
    en: 'Even though AI has democratized access to information, critical judgment remains more indispensable than ever.',
    alternatives: [
      'While AI has broadened access to knowledge, critical judgment is more indispensable than ever before.'
    ],
    grammarNote: '"Indispensable" (onsuz olunamayacak derecede vazgeçilmez) "very essential" yerine C1 tek-kelime gücü sunar.',
    keyVocab: ['democratize access', 'critical judgment', 'indispensable'],
    source: 'Oxford 5000 C1'
  },
  {
    id: 'sent-c1-60',
    level: 'C1',
    topic: 'Kapanış & Sentez',
    grammarTag: 'Pivotal',
    tr: 'İleri düzey akıcılık bir gecede kazanılmaz; ancak tutarlı günlük pratik bu yolculukta belirleyici bir rol oynar.',
    en: 'Advanced fluency is never attained overnight; however, consistent daily practice plays a pivotal role in the journey.',
    alternatives: [
      'High-level fluency cannot be achieved overnight, yet consistent daily practice plays a pivotal role along the way.'
    ],
    grammarNote: '"Attain" (çabayla ulaşmak/elde etmek) + "play a pivotal role" (dönüm noktası niteliğinde belirleyici rol oynamak).',
    keyVocab: ['attain overnight', 'consistent practice', 'pivotal role'],
    source: 'Oxford 5000 C1'
  }
];
