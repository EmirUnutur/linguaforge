/**
 * Extended B2 Level Sentence Translation Cards (+40 Cards: sent-b2-21 .. sent-b2-60)
 * Grounded in Cambridge CEFR B2, Oxford 5000, AWL, British Council & BBC Learning English.
 */

export const SENTENCES_B2_EXTRA = [
  {
    id: 'sent-b2-21',
    level: 'B2',
    topic: 'Pişmanlık & Zaman',
    grammarTag: 'It is high time + Past Simple',
    tr: 'Modası geçmiş bu yazılım altyapısını artık yenilememizin vakti çoktan geldi.',
    en: 'It is high time we upgraded this outdated software infrastructure.',
    alternatives: [
      "It's about time we upgraded this outdated software infrastructure.",
      'It is high time we modernized this outdated software infrastructure.'
    ],
    grammarNote: '"It is (high / about) time + özne + Past Simple" geç kalınmış bir eylemi vurgular; Past Simple şimdiki/gelecek anlam taşır.',
    keyVocab: ['it is high time', 'outdated', 'upgrade'],
    source: 'Cambridge CEFR B2'
  },
  {
    id: 'sent-b2-22',
    level: 'B2',
    topic: 'Çıkarım & Mantık',
    grammarTag: 'Past Modal (Can\'t have)',
    tr: 'Bütün gün laboratuvarda bizimleydi; o e-postayı kendisi göndermiş olamaz.',
    en: 'He was with us in the lab all day; he cannot have sent that email himself.',
    alternatives: [
      "She was in the lab with us all day; she can't have sent that email herself."
    ],
    grammarNote: 'Geçmişe dair güçlü olumsuzluk çıkarımı ("yapmış olamaz") için "mustn\'t have" DEĞİL, daima "can\'t / couldn\'t have + V3" kullanılır.',
    turkishTrap: '"He mustn\'t have sent" yanlıştır! Geçmiş imkânsızlık çıkarımı her zaman "can\'t have + V3"tür.',
    keyVocab: ["can't have sent", 'himself'],
    source: 'Cambridge Error Corpus B2'
  },
  {
    id: 'sent-b2-23',
    level: 'B2',
    topic: 'İş & Strateji',
    grammarTag: 'As long as / On condition that',
    tr: 'Kaliteden ödün vermediğimiz sürece teslimat sürecini hızlandırabiliriz.',
    en: 'We can speed up the delivery process as long as we do not compromise on quality.',
    alternatives: [
      'As long as we do not compromise quality, we can accelerate the delivery process.'
    ],
    grammarNote: '"Compromise on quality" (kaliteden ödün vermek) ve "as long as" (şartıyla) B2 iş dilinde sık kullanılır.',
    keyVocab: ['as long as', 'compromise on quality', 'accelerate'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-24',
    level: 'B2',
    topic: 'Eleştirel Düşünce',
    grammarTag: 'Regardless of',
    tr: 'Ne kadar deneyimli olursa olsun, her yazarın güvenilir bir editöre ihtiyacı vardır.',
    en: 'Regardless of how experienced they are, every writer needs a reliable editor.',
    alternatives: [
      'No matter how experienced they may be, every writer needs a dependable editor.'
    ],
    grammarNote: '"Regardless of" (-e bakılmaksızın) tek başına güçlü bir B2 bağlacıdır ve "no matter" ile değiştirilebilir.',
    keyVocab: ['regardless of', 'reliable editor'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-25',
    level: 'B2',
    topic: 'Koşul & Sonuç',
    grammarTag: 'Otherwise',
    tr: 'Veri tabanını düzenli olarak optimize etmeliyiz; aksi takdirde yanıt süreleri ciddi biçimde yavaşlar.',
    en: 'We should optimize the database regularly; otherwise, response times will slow down significantly.',
    alternatives: [
      'We need to optimise the database regularly; otherwise, response times will degrade significantly.'
    ],
    grammarNote: '"Otherwise" (aksi hâlde / yoksa) gizli bir "if we don\'t..." koşulu barındırır ve sonuç cümlesinde "will/would" ile eşleşir.',
    keyVocab: ['otherwise', 'response times', 'slow down significantly'],
    source: 'Cambridge CEFR B2'
  },
  {
    id: 'sent-b2-26',
    level: 'B2',
    topic: 'Geçmiş Olasılık',
    grammarTag: 'Third Conditional',
    tr: 'Uçuş iptalini daha erken fark etseydik, alternatif bir tren bileti ayırtabilirdik.',
    en: 'If we had noticed the flight cancellation earlier, we could have booked an alternative train ticket.',
    alternatives: [
      'We could have booked an alternative train ticket if we had noticed the flight cancellation sooner.'
    ],
    grammarNote: 'Third Conditional (geçmişte gerçekleşmemiş olasılık): If + had + V3, ... could/would have + V3.',
    keyVocab: ['flight cancellation', 'could have booked'],
    source: 'British Council B2'
  },
  {
    id: 'sent-b2-27',
    level: 'B2',
    topic: 'Akademik & Bilim',
    grammarTag: 'Tend to / Be likely to',
    tr: 'İnsanlar kendi mevcut inançlarını doğrulayan bilgileri daha kolay hatırlama eğilimindedir.',
    en: 'People tend to remember information that confirms their existing beliefs more easily.',
    alternatives: [
      'People are inclined to remember information that reinforces their existing beliefs more easily.'
    ],
    grammarNote: '"Tend to + V1" akademik ve psikolojik genellemeleri aşırı kesinlikten kurtaran (hedging) en doğal B2 kalıbıdır.',
    keyVocab: ['tend to', 'confirm beliefs', 'existing'],
    source: 'AWL / B2 Academic'
  },
  {
    id: 'sent-b2-28',
    level: 'B2',
    topic: 'İletişim & Nuance',
    grammarTag: 'Should have + V3 (Criticism/Regret)',
    tr: 'Müşteriye kesin bir tarih vermeden önce teknik ekibe danışmalıydın.',
    en: 'You should have consulted the technical team before giving the client a firm deadline.',
    alternatives: [
      'You ought to have consulted the tech team before promising the client a firm date.'
    ],
    grammarNote: '"Should have + V3" geçmişte yapılmamış ama yapılması gereken bir eyleme yönelik eleştiri veya pişmanlık bildirir.',
    keyVocab: ['should have consulted', 'firm deadline'],
    source: 'Cambridge CEFR B2'
  },
  {
    id: 'sent-b2-29',
    level: 'B2',
    topic: 'Teknoloji & Etki',
    grammarTag: 'Not only ... but also (Mid-sentence)',
    tr: 'Yapay zekâ destekli araçlar yalnızca rutin görevleri hızlandırmakla kalmıyor, yeni meslek alanları da doğuruyor.',
    en: 'AI-powered tools not only speed up routine tasks, but also create new career paths.',
    alternatives: [
      'AI-assisted tools not only accelerate routine tasks, but also generate new career opportunities.'
    ],
    grammarNote: 'Cümle ortasında "not only ... but also" kullanıldığında iki taraf paralel dilbilgisi yapısında (fiil + fiil) olmalıdır.',
    keyVocab: ['routine tasks', 'career paths'],
    source: 'BBC Learning English B2'
  },
  {
    id: 'sent-b2-30',
    level: 'B2',
    topic: 'İş & Yönetim',
    grammarTag: 'Be reluctant to',
    tr: 'Yüksek geçiş maliyetleri nedeniyle birçok şirket eski sistemlerini bırakmakta isteksiz davranıyor.',
    en: 'Due to high switching costs, many companies are reluctant to abandon their legacy systems.',
    alternatives: [
      'Because of high transition costs, many firms remain reluctant to give up their old systems.'
    ],
    grammarNote: '"Reluctant to + V1" (isteksiz/çekimser) + "legacy systems" (eski/miras sistemler).',
    keyVocab: ['switching costs', 'reluctant to', 'legacy systems'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-31',
    level: 'B2',
    topic: 'Günlük Hayat',
    grammarTag: 'Get used to + V-ing',
    tr: 'Yeni bir ülkede farklı çalışma kültürüne alışmak birkaç ay sürebilir.',
    en: 'It can take a few months to get used to a different work culture in a new country.',
    alternatives: [
      'Getting used to a different work culture in a new country can take several months.'
    ],
    grammarNote: '"Get used to" alışma SÜRECİNİ, "be used to" ise alışmış olma DURUMUNU anlatır.',
    keyVocab: ['get used to', 'work culture'],
    source: 'British Council B2'
  },
  {
    id: 'sent-b2-32',
    level: 'B2',
    topic: 'Ekonomi & Finans',
    grammarTag: 'Offset / Compensate for',
    tr: 'Artan enerji maliyetlerini dengelemek için üretim hattında verimlilik önlemleri aldık.',
    en: 'To offset rising energy costs, we introduced efficiency measures on the production line.',
    alternatives: [
      'We implemented efficiency measures on the production line to compensate for rising energy costs.'
    ],
    grammarNote: '"Offset" (bir zararı veya maliyeti başka bir kazançla dengelemek) ekonomi ve finans İngilizcesinde çok güçlüdür.',
    keyVocab: ['offset costs', 'efficiency measures', 'production line'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-33',
    level: 'B2',
    topic: 'Akademik & Araştırma',
    grammarTag: 'Passive (Be attributed to)',
    tr: 'Satışlardaki ani düşüş, büyük ölçüde tüketici güvenindeki zayıflamaya bağlanıyor.',
    en: 'The sudden drop in sales is largely attributed to weakening consumer confidence.',
    alternatives: [
      'The sharp decline in sales is mainly attributed to declining consumer confidence.'
    ],
    grammarNote: '"Be attributed to" (bir sebebe bağlanmak / atfedilmek) IELTS Writing ve iş raporlarının altın kalıbıdır.',
    keyVocab: ['be attributed to', 'consumer confidence', 'sharp decline'],
    source: 'AWL / Oxford 5000 B2'
  },
  {
    id: 'sent-b2-34',
    level: 'B2',
    topic: 'İletişim & İkna',
    grammarTag: 'Convince / Persuade + Passive',
    tr: 'Önerilen değişikliğin uzun vadede tüm ekibe fayda sağlayacağına ikna oldum.',
    en: 'I am convinced that the proposed change will benefit the entire team in the long run.',
    alternatives: [
      'I am persuaded that the proposed change will benefit the whole team in the long term.'
    ],
    grammarNote: '"Benefit" fiil olarak doğrudan nesne alır; "benefit to the team" değil "benefit the team" denir!',
    turkishTrap: '"Benefit to someone" hatasından kaçının: fiil olarak "benefit someone", isim olarak "a benefit to/for someone".',
    keyVocab: ['be convinced that', 'benefit (no to)', 'proposed'],
    source: 'Cambridge Error Corpus B2'
  },
  {
    id: 'sent-b2-35',
    level: 'B2',
    topic: 'Toplum & Medya',
    grammarTag: 'Expose someone to',
    tr: 'Farklı bakış açılarına maruz kalmak, eleştirel düşünme becerimizi belirgin biçimde geliştirir.',
    en: 'Being exposed to diverse perspectives significantly enhances our critical thinking skills.',
    alternatives: [
      'Exposure to diverse perspectives greatly improves our critical thinking abilities.'
    ],
    grammarNote: '"Be exposed to + isim" (bir şeye maruz kalmak / tanışmak) edilgen gerund ("Being exposed to...") ile çok doğal kurulur.',
    keyVocab: ['be exposed to', 'diverse perspectives', 'enhance'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-36',
    level: 'B2',
    topic: 'Zaman & Süreç',
    grammarTag: 'Future Continuous',
    tr: 'Yarın bu saatlerde Londra’daki uluslararası konferansta açılış konuşmasını dinliyor olacağız.',
    en: 'This time tomorrow, we will be listening to the keynote speech at the international conference in London.',
    alternatives: [
      'At this time tomorrow, we will be attending the keynote speech at the international conference in London.'
    ],
    grammarNote: 'Gelecekte belirli bir anda devam etmekte olacak eylemler için Future Continuous ("will be + V-ing") kullanılır.',
    keyVocab: ['this time tomorrow', 'keynote speech'],
    source: 'Cambridge CEFR B2'
  },
  {
    id: 'sent-b2-37',
    level: 'B2',
    topic: 'Risk & Planlama',
    grammarTag: 'Overlook',
    tr: 'Aceleyle alınan kararlar çoğu zaman küçük ama kritik ayrıntıların gözden kaçmasına neden olur.',
    en: 'Hasty decisions often cause small yet crucial details to be overlooked.',
    alternatives: [
      'Decisions made in a hurry often lead to minor yet crucial details being overlooked.'
    ],
    grammarNote: '"Overlook" (gözden kaçırmak, atlamak) + edilgen infinitive ("to be overlooked").',
    keyVocab: ['hasty decisions', 'crucial details', 'overlook'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-38',
    level: 'B2',
    topic: 'Psikoloji & Davranış',
    grammarTag: 'The more ..., the more ...',
    tr: 'Bir beceriyi gerçek bağlamlarda ne kadar sık kullanırsan, o kadar doğal hâle gelir.',
    en: 'The more frequently you use a skill in real contexts, the more natural it becomes.',
    alternatives: [
      'The more often you apply a skill in real-world contexts, the more natural it becomes.'
    ],
    grammarNote: 'Orantılı karşılaştırma ("The + comparative ..., the + comparative ..."): B2/C1 konuşmada son derece akıcıdır.',
    keyVocab: ['the more ..., the more ...', 'real contexts'],
    source: 'British Council B2'
  },
  {
    id: 'sent-b2-39',
    level: 'B2',
    topic: 'İş & Hukuk',
    grammarTag: 'Comply with',
    tr: 'Avrupa’da faaliyet gösteren tüm dijital platformlar veri koruma yasalarına uymak zorundadır.',
    en: 'All digital platforms operating in Europe must comply with data protection laws.',
    alternatives: [
      'Every digital platform operating in Europe is required to comply with data protection regulations.'
    ],
    grammarNote: '"Comply with" (yasalara, standartlara veya kurallara uymak) kurumsal İngilizcenin vazgeçilmez fiilidir.',
    keyVocab: ['operating in', 'comply with', 'data protection'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-40',
    level: 'B2',
    topic: 'Tartışma & Denge',
    grammarTag: 'Nevertheless / Nonetheless',
    tr: 'İlk test sonuçları umut vericiydi; yine de kesin bir sonuca varmadan önce daha fazla veriye ihtiyacımız var.',
    en: 'The initial test results were promising; nevertheless, we need more data before drawing a firm conclusion.',
    alternatives: [
      'The preliminary test results were encouraging; nonetheless, we need more data before reaching a conclusion.'
    ],
    grammarNote: '"Draw a conclusion" (sonuç çıkarmak) + "nevertheless / nonetheless" (buna rağmen / yine de).',
    keyVocab: ['promising', 'nevertheless', 'draw a conclusion'],
    source: 'AWL / Cambridge B2'
  },
  {
    id: 'sent-b2-41',
    level: 'B2',
    topic: 'Strateji & İş',
    grammarTag: 'Implement & Monitor',
    tr: 'Yeni stratejiyi hayata geçirdikten sonra müşteri memnuniyetini haftalık olarak izleyeceğiz.',
    en: 'After implementing the new strategy, we will monitor customer satisfaction on a weekly basis.',
    alternatives: [
      'Once we implement the new strategy, we will track customer satisfaction weekly.'
    ],
    grammarNote: '"Implement" (uygulamaya koymak), "monitor" (yakından izlemek) ve "on a weekly basis" (haftalık olarak).',
    keyVocab: ['implement', 'monitor', 'on a weekly basis'],
    source: 'AWL / Oxford 5000 B2'
  },
  {
    id: 'sent-b2-42',
    level: 'B2',
    topic: 'İletişim',
    grammarTag: 'Convey a message',
    tr: 'Karmaşık teknik fikirleri sade bir dille aktarabilmek her lider için değerli bir yetkinliktir.',
    en: 'Being able to convey complex technical ideas in plain language is a valuable skill for any leader.',
    alternatives: [
      'The ability to convey complex technical concepts simply is a valuable asset for any leader.'
    ],
    grammarNote: '"Convey" (bir düşünceyi, mesajı veya duyguyu etkili biçimde aktarmak) "tell/say" yerine B2\'de öne çıkar.',
    keyVocab: ['convey ideas', 'plain language', 'valuable skill'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-43',
    level: 'B2',
    topic: 'Çevre & Teknoloji',
    grammarTag: 'Rely heavily on',
    tr: 'Küresel ekonomiler hâlâ büyük ölçüde fosil yakıtlara dayanıyor, ancak yenilenebilir yatırımlar hızla artıyor.',
    en: 'Global economies still rely heavily on fossil fuels, although renewable investments are growing rapidly.',
    alternatives: [
      'Global economies continue to rely heavily on fossil fuels, though investments in renewables are rising fast.'
    ],
    grammarNote: '"Rely heavily on" (büyük ölçüde ...e bel bağlamak/dayanmak) yüksek frekanslı bir B2 collocation\'dır.',
    keyVocab: ['rely heavily on', 'fossil fuels', 'growing rapidly'],
    source: 'BBC Learning English B2'
  },
  {
    id: 'sent-b2-44',
    level: 'B2',
    topic: 'Pişmanlık & İstek',
    grammarTag: 'Wish + Would (Annoyance)',
    tr: 'Keşke insanlar toplantı sırasında sürekli bildirim seslerini açık bırakmasa.',
    en: 'I wish people would stop leaving their notification sounds on during meetings.',
    alternatives: [
      'I wish people would not leave their notification sounds on during meetings.'
    ],
    grammarNote: 'Başkalarının rahatsız edici alışkanlıklarının değişmesini dilerken "I wish + kişi + would + V1" kullanılır.',
    keyVocab: ['I wish ... would', 'leave sounds on'],
    source: 'Cambridge CEFR B2'
  },
  {
    id: 'sent-b2-45',
    level: 'B2',
    topic: 'Analiz & Problem Çözme',
    grammarTag: 'Identify & Tackle',
    tr: 'Gecikmelerin asıl nedenini tespit ettiğimizde sorunu kalıcı olarak çözebiliriz.',
    en: 'Once we identify the root cause of the delays, we can tackle the problem permanently.',
    alternatives: [
      'As soon as we pinpoint the main cause of the delays, we can resolve the issue permanently.'
    ],
    grammarNote: '"Once + Present Simple" (... yapar yapmaz / bir kez ... olduğunda) + "tackle a problem" (soruna el atmak/çözmek).',
    keyVocab: ['once', 'root cause', 'tackle a problem'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-46',
    level: 'B2',
    topic: 'Kariyer & Eğitim',
    grammarTag: 'Acquire skills',
    tr: 'Pratik projeler üzerinde çalışarak yalnızca teorik bilgi değil, gerçek problem çözme becerileri de kazanırsın.',
    en: 'By working on practical projects, you acquire not only theoretical knowledge but also real problem-solving skills.',
    alternatives: [
      'Working on hands-on projects helps you acquire both theoretical knowledge and real problem-solving skills.'
    ],
    grammarNote: '"Acquire" (çaba ve deneyim yoluyla beceri/bilgi/dil edinmek) "get" yerine B2–C1\'de tercih edilir.',
    keyVocab: ['acquire skills', 'by working on', 'theoretical knowledge'],
    source: 'AWL / Oxford 5000 B2'
  },
  {
    id: 'sent-b2-47',
    level: 'B2',
    topic: 'Sosyal & Psikoloji',
    grammarTag: 'Cognitive Bias',
    tr: 'Bilinçsiz önyargılar, farkında olmasak bile işe alım kararlarımızı kolayca etkileyebilir.',
    en: 'Unconscious biases can easily influence our hiring decisions even when we are unaware of them.',
    alternatives: [
      'Unconscious bias can easily affect our recruitment decisions without us even realizing it.'
    ],
    grammarNote: '"Unconscious bias" (bilinçsiz önyargı) + "be unaware of" (farkında olmamak).',
    keyVocab: ['unconscious bias', 'hiring decisions', 'unaware of'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-48',
    level: 'B2',
    topic: 'İş & Müzakere',
    grammarTag: 'Mutual benefit',
    tr: 'Uzun vadeli ortaklıklar ancak karşılıklı güven ve ortak fayda temelinde büyüyebilir.',
    en: 'Long-term partnerships can only thrive on the basis of mutual trust and shared benefit.',
    alternatives: [
      'Long-term partnerships can only grow based on mutual trust and mutual benefit.'
    ],
    grammarNote: '"Thrive" (serpilmek, güçlenerek büyümek) + "mutual trust" (karşılıklı güven).',
    keyVocab: ['thrive', 'on the basis of', 'mutual trust'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-49',
    level: 'B2',
    topic: 'Akademik & Yazım',
    grammarTag: 'In terms of',
    tr: 'Maliyet açısından bakıldığında, bulut tabanlı çözüm kendi sunucularımızı işletmekten çok daha mantıklı.',
    en: 'In terms of cost, a cloud-based solution makes much more sense than running our own servers.',
    alternatives: [
      'In terms of cost, the cloud-based option is far more sensible than operating our own servers.'
    ],
    grammarNote: '"In terms of..." (... açısından bakıldığında) hem konuşma hem yazmada konuyu odaklamak için harikadır.',
    keyVocab: ['in terms of', 'make sense', 'run servers'],
    source: 'BBC Learning English B2'
  },
  {
    id: 'sent-b2-50',
    level: 'B2',
    topic: 'Medya & Teknoloji',
    grammarTag: 'Evolve rapidly',
    tr: 'Dijital araçlar o kadar hızlı evriliyor ki birkaç yıl önceki eğitim materyalleri hızla eskiyor.',
    en: 'Digital tools are evolving so rapidly that training materials from a few years ago quickly become obsolete.',
    alternatives: [
      'Digital tools evolve so fast that training materials from just a few years ago soon become outdated.'
    ],
    grammarNote: '"So + zarf + that ..." sebep-sonuç yoğunluğunu vurgular; "evolve" (evrilmek/gelişmek) + "obsolete" (eskimiş/işlevini yitirmiş).',
    keyVocab: ['evolve rapidly', 'so ... that', 'obsolete'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-51',
    level: 'B2',
    topic: 'Sağlık & Bilim',
    grammarTag: 'Reinforce',
    tr: 'Son bulgular, uyku düzeni ile bağışıklık sistemi arasındaki güçlü bağlantıyı pekiştiriyor.',
    en: 'Recent findings reinforce the strong link between sleep patterns and the immune system.',
    alternatives: [
      'Recent studies strengthen the clear link between sleep habits and the immune system.'
    ],
    grammarNote: '"Reinforce" (mevcut bir görüşü, bağı veya alışkanlığı pekiştirmek/güçlendirmek).',
    keyVocab: ['recent findings', 'reinforce', 'immune system'],
    source: 'AWL / B2 Academic'
  },
  {
    id: 'sent-b2-52',
    level: 'B2',
    topic: 'İş & Proje',
    grammarTag: 'Oversee',
    tr: 'Üç farklı kıtaya yayılmış bir ürün lansmanını denetlemek kusursuz koordinasyon gerektirir.',
    en: 'Overseeing a product launch across three continents requires seamless coordination.',
    alternatives: [
      'Supervising a product launch spanning three continents demands seamless coordination.'
    ],
    grammarNote: '"Oversee" (üst düzeyde gözetmek/yönetmek) ve "seamless" (pürüzsüz, kesintisiz).',
    keyVocab: ['oversee', 'seamless coordination'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-53',
    level: 'B2',
    topic: 'Günlük Nuance',
    grammarTag: 'Might as well',
    tr: 'Yağmur dinmeyecek gibi görünüyor; beklerken kahve içip notlarımızı gözden geçirebiliriz bari.',
    en: 'It looks like the rain is not going to let up; we might as well grab a coffee and review our notes while waiting.',
    alternatives: [
      "The rain doesn't seem to be stopping; we might as well have a coffee and go over our notes while we wait."
    ],
    grammarNote: '"Might as well + V1" ("bari şunu yapalım / madem öyle en mantıklısı bu") çok doğal anadil İngilizcesi kalıbıdır.',
    keyVocab: ['let up', 'might as well', 'go over notes'],
    source: 'BBC Learning English B2'
  },
  {
    id: 'sent-b2-54',
    level: 'B2',
    topic: 'Eleştirel Düşünce',
    grammarTag: 'Contradict',
    tr: 'Şirketin yayımladığı çevre raporu, bağımsız denetçilerin bulgularıyla açıkça çelişiyor.',
    en: 'The environmental report published by the company clearly contradicts the findings of independent auditors.',
    alternatives: [
      'The sustainability report released by the firm directly contradicts the independent auditors\' findings.'
    ],
    grammarNote: '"Contradict" doğrudan nesne alır ("contradict with" DENMEZ!).',
    turkishTrap: '"Contradicts with the findings" yanlıştır; doğrusu "contradicts the findings".',
    keyVocab: ['contradict (no with)', 'independent auditors'],
    source: 'Cambridge Error Corpus B2'
  },
  {
    id: 'sent-b2-55',
    level: 'B2',
    topic: 'Ekonomi & Kariyer',
    grammarTag: 'Incentive',
    tr: 'Esnek yan haklar sunmak, yetenekli çalışanları elde tutmak için güçlü bir teşvik oluşturur.',
    en: 'Offering flexible benefits provides a strong incentive to retain talented employees.',
    alternatives: [
      'Providing flexible perks creates a powerful incentive for retaining skilled staff.'
    ],
    grammarNote: '"Incentive" (teşvik/güdüleyici unsur) + "retain" (elinde tutmak, korumak).',
    keyVocab: ['strong incentive', 'retain employees'],
    source: 'AWL / Oxford 5000 B2'
  },
  {
    id: 'sent-b2-56',
    level: 'B2',
    topic: 'İletişim & Raporlama',
    grammarTag: 'Accuse of / Blame for',
    tr: 'Gecikme için tek bir departmanı suçlamak yerine sürecin tamamını yeniden değerlendirmeliyiz.',
    en: 'Instead of blaming a single department for the delay, we should reassess the entire process.',
    alternatives: [
      'Rather than blaming one department for the delay, we ought to re-evaluate the whole workflow.'
    ],
    grammarNote: '"Blame someone FOR something" (birini bir şeyle suçlamak).',
    keyVocab: ['blame ... for', 'reassess'],
    source: 'British Council B2'
  },
  {
    id: 'sent-b2-57',
    level: 'B2',
    topic: 'Teknoloji & Ürün',
    grammarTag: 'Incorporate into',
    tr: 'Kullanıcı testlerinden elde edilen geri bildirimleri bir sonraki güncellemeye entegre ettik.',
    en: 'We incorporated the feedback from user testing into the next update.',
    alternatives: [
      'We integrated the feedback gathered from user testing into the upcoming release.'
    ],
    grammarNote: '"Incorporate A into B" (A\'yı B\'nin parçası hâline getirmek/dahil etmek).',
    keyVocab: ['incorporate into', 'user testing'],
    source: 'AWL / Oxford 5000 B2'
  },
  {
    id: 'sent-b2-58',
    level: 'B2',
    topic: 'Kültür & Toplum',
    grammarTag: 'Preserve',
    tr: 'Tarihi mahalleleri modern ihtiyaçlara uyarlarken mimari mirası korumak hassas bir denge ister.',
    en: 'Preserving architectural heritage while adapting historic neighborhoods to modern needs requires a delicate balance.',
    alternatives: [
      'Protecting architectural heritage while updating historic districts for modern life demands a delicate balance.'
    ],
    grammarNote: '"Delicate balance" (hassas denge) + "preserve heritage" (mirası korumak).',
    keyVocab: ['preserve heritage', 'delicate balance'],
    source: 'Oxford 5000 B2'
  },
  {
    id: 'sent-b2-59',
    level: 'B2',
    topic: 'Analiz & Veri',
    grammarTag: 'Fluctuate',
    tr: 'Döviz kurları küresel belirsizlik dönemlerinde öngörülemez biçimde dalgalanma eğilimindedir.',
    en: 'Exchange rates tend to fluctuate unpredictably during periods of global uncertainty.',
    alternatives: [
      'Currency exchange rates tend to fluctuate wildly during times of global uncertainty.'
    ],
    grammarNote: '"Fluctuate" (iniş çıkış göstermek, dalgalanmak) grafik ve ekonomi anlatımlarında temel B2 fiilidir.',
    keyVocab: ['exchange rates', 'fluctuate', 'uncertainty'],
    source: 'AWL / IELTS B2'
  },
  {
    id: 'sent-b2-60',
    level: 'B2',
    topic: 'Kişisel Gelişim',
    grammarTag: 'Overcome obstacles',
    tr: 'Başarısızlıktan kaçınmak yerine ondan ders çıkarmak, gelecekteki engelleri aşmanı kolaylaştırır.',
    en: 'Learning from failure rather than avoiding it makes it easier to overcome future obstacles.',
    alternatives: [
      'Rather than avoiding failure, learning from it makes overcoming future hurdles much easier.'
    ],
    grammarNote: '"Make it + sıfat + to V1" ("make it easier to overcome") İngilizcenin en şık nesne-yer-tutucu kalıplarındandır.',
    turkishTrap: '"Makes easier to overcome" yanlıştır; "it" yer tutucusu mutlaka konmalıdır ("makes IT easier to...").',
    keyVocab: ['make it easier to', 'overcome obstacles'],
    source: 'Cambridge Error Corpus B2'
  }
];
