/**
 * Öğretmen Alanı — 7. Sınıf (Ortaokul · A2+)
 * MEB Resmi 7. Sınıf İngilizce Müfredatı — 10 Ünitenin Tamamı
 * 10 Ünite · 80 Hedef Kelime · 30 Cümle Tahtası · 30 Alıştırma · 10 Rol Yapma · 12 Konuşma Çarkı
 */

export const GRADE_7_DATA = {
  id: 'grade-7',
  gradeNum: 7,
  shortLabel: '7. Sınıf',
  title: '7. Sınıf · Ortaokul (A2+)',
  cefr: 'A2+',
  mebProgram: 'MEB Resmi 7. Sınıf Müfredatı (10 Ünite)',
  subtitle: 'Kişilik & karşılaştırmalar, sporlar, biyografiler (Past), vahşi hayvanlar, TV & prefer, kutlamalar, hayaller (will), kamu binaları, çevre ve gezegenler (Superlatives)',
  colorClass: 'level-C1',
  units: [
    {
      id: 'g7-u1',
      number: 1,
      mebTag: 'MEB 7. Sınıf · Ünite 1',
      title: 'Appearance and Personality',
      trTitle: 'Dış Görünüş, Kişilik & Karşılaştırmalar',
      emoji: '🎭',
      objectives: [
        '"What does she look like?" (dış görünüş) ile "What is she like?" (kişilik) sorularını kesin biçimde ayırma',
        'Kişilik sıfatlarını (punctual, stubborn, generous, outgoing, clumsy, thoughtful) karşılaştırmalarla (Comparatives) kullanma',
        'İki kişiyi hem fiziksel hem karakter açısından kıyaslama'
      ],
      warmup: '"Kendini tanımlayan 2 kişilik sıfatı seçsen hangileri olurdu? Dakik (punctual) misindir yoksa biraz inatçı (stubborn) mı?"',
      teachingGuide: {
        summary: '7. sınıfın 1. ünitesi tüm LGS temelini atan çok kritik bir soru ayrımını öğretir: **"What does he look like?" (dış görünüş)** vs. **"What is he like?" (kişilik)**. Yazılılarda ve denemelerde bu ikisinin cevabını karıştırmak en yaygın hatadır.',
        keyPoints: [
          '"What does he/she LOOK like?" → Gözle gördüğümüz özellikler: tall, plump, wavy hair, hazel eyes, headscarf.',
          '"What is he/she LIKE?" → Karakter / kişilik özellikleri: punctual (dakik), honest (dürüst), generous (cömert), stubborn (inatçı), outgoing (dışa dönük), selfish (bencil).',
          '"What does he/she LIKE?" (is yok, look yok!) → Neleri sevdiği / hobileri: "He likes playing basketball."',
          'Karşılaştırma: "Ali is more punctual than Mert." / "Ece is taller and more outgoing than her sister."'
        ],
        commonMistakes: [
          { wrong: 'What is she like? — She has got long hair.', right: 'She is generous and helpful.', why: '"What is she like?" dış görünüşü değil KİŞİLİĞİ sorar!' },
          { wrong: 'He is more smarter than me.', right: 'He is smarter than me.', why: 'Hem "more" hem "-er" aynı anda kullanılmaz!' }
        ],
        ccq: [
          { q: 'Soru: "What is your best friend like?" — "He is tall" mı doğru cevap, "He is honest and outgoing" mı?', a: 'He is honest and outgoing! (Kişilik sorar.)' },
          { q: 'Randevularına hep tam zamanında gelen kişiye ne denir?', a: 'Punctual!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 3 soruyu yan yana yaz: [LOOK like = Görünüş] · [IS like = Kişilik] · [DOES ... like = Hobiler].',
          challenge: 'Öğrenci iki kitap/film kahramanını hem dış görünüş hem kişilik yönünden 4 Comparative cümlesiyle kıyaslasın.'
        },
        homework: 'İki arkadaşını veya çizgi film karakterini seç; 2 dış görünüş, 2 kişilik ve 2 karşılaştırma cümlesi yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: 3 "Like" Sorusu & Kişilik Karşılaştırması',
        formulas: [
          { pattern: 'What does he LOOK like? → Dış görünüş', example: 'He is medium-height with short dark hair.', tr: 'Kısa koyu saçlı, orta boyludur.' },
          { pattern: 'What is he LIKE? → Kişilik', example: 'He is punctual, generous and outgoing.', tr: 'Dakik, cömert ve dışa dönüktür.' },
          { pattern: 'more + kişilik sıfatı + than', example: 'My sister is more stubborn than me.', tr: 'Kız kardeşim benden daha inatçıdır.' }
        ],
        tip: 'Üçüz tuzağı asla unutma: LOOK like (gözle görülür) · IS like (kalp/karakter) · DOES like (sevdiği şey)!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Karakter Seçimi Isınması', teacherAction: 'Kendini 2 kişilik sıfatıyla tarif etmesini iste.', studentAction: 'Kişilik sıfatlarını seçer.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 ileri kişilik & görünüş sıfatını Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: 3 "Like" Sorusu', teacherAction: '3 sorunun farkını Beyaz Tahtada renkli şemayla anlat.', studentAction: 'Her soru tipine 1 doğru cevap üretir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Karşılaştırma cümlelerini dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Karakter Analizi Rol Yapma', teacherAction: 'Yeni sınıf arkadaşını tanıt, öğrenci 3 soruyla analiz etsin.', studentAction: 'Doğru soru kalıplarını kullanır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g7-u2',
      number: 2,
      mebTag: 'MEB 7. Sınıf · Ünite 2',
      title: 'Sports',
      trTitle: 'Sporlar, Ekipmanlar & Rutinler',
      emoji: '🏅',
      objectives: [
        'Bireysel, takım, salon ve açık hava sporlarını sınıflandırma (archery, wrestling, gymnastics, trekking, equipment, spectator)',
        'Spor fiillerinin doğru eşleşmesini kavrama (PLAY + top/takım · GO + -ing · DO + bireysel/dövüş sporu)',
        'Maç sonuçlarını ve sıklık ifadelerini kullanma (beat, win a medal, draw, score a goal, twice a week)'
      ],
      warmup: '"Bir spor dalında olimpiyat madalyası kazanacak olsan hangisini seçerdin? Bireysel spor mu takım sporu mu?"',
      teachingGuide: {
        summary: 'Bu ünitede öğrencilerin en çok puan kaybettiği **PLAY / GO / DO + spor** ayrımı ve maç terimleri ("beat" vs "win", "draw" = berabere kalmak) sistemli biçimde öğretilir.',
        keyPoints: [
          'PLAY → Topla veya rekabetçi takım halinde oynananlar: play basketball, play tennis, play volleyball.',
          'GO → Sonu "-ing" ile biten açık hava / hareket sporları: go swimming, go trekking, go skating, go cycling.',
          'DO → Bireysel egzersiz ve dövüş sporları: do archery, do gymnastics, do karate, do yoga, do wrestling.',
          'Maç fiilleri: "win a medal / match" (ödül/maç kazanmak) vs. "beat the opponent" (rakibi yenmek) · "draw" (berabere kalmak).'
        ],
        commonMistakes: [
          { wrong: 'I play gymnastics twice a week.', right: 'I do gymnastics twice a week.', why: 'Jimnastik, okçuluk, karate ve yoga "play" değil "DO" ile kullanılır!' },
          { wrong: 'Our team won the opponent 2-1.', right: 'Our team beat the opponent 2-1.', why: 'Maç/kupa → WIN; rakip takım/kişi → BEAT!' }
        ],
        ccq: [
          { q: '"archery" (okçuluk) ve "swimming" (yüzme) hangi fiillerle kullanılır (play / go / do)?', a: 'do archery / go swimming!' },
          { q: 'Maç 2-2 bittiyse buna İngilizce ne denir: "beat" mi, "draw" mı?', a: 'A draw (beraberlik)!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 3 sütun çiz: [PLAY] · [GO] · [DO] ve 9 sporu öğrenciyle yerleştir.',
          challenge: 'Öğrenci favori bir sporcusunun haftalık antrenman rutinini 5 cümlede anlatsın (how often, equipment, goal).'
        },
        homework: 'Sevdiğin bir sporu tanıtan 5 cümlelik kart yaz: türü (indoor/outdoor), ekipmanı, hangi fiille kullanıldığı ve ne sıklıkla yapıldığı.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: PLAY / GO / DO & Sıklık İfadeleri',
        formulas: [
          { pattern: 'PLAY (top/takım) · GO (-ing) · DO (bireysel/dövüş)', example: 'I play tennis, go trekking and do archery.', tr: 'Tenis oynarım, doğa yürüyüşüne giderim ve okçuluk yaparım.' },
          { pattern: 'once / twice / three times a week', example: 'National athletes train five times a week.', tr: 'Millî sporcular haftada beş kez antrenman yapar.' },
          { pattern: 'win a medal / beat an opponent / draw', example: 'Mete Gazoz won an Olympic gold medal in archery.', tr: 'Mete Gazoz okçulukta Olimpiyat altın madalyası kazandı.' }
        ],
        tip: 'Spor ekipmanları (bow & arrow, helmet, knee pads, goggles) sınavda en sık eşleştirme sorusudur!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Olimpiyat Isınması', teacherAction: 'En sevdiği sporu ve takip ettiği sporcuyu sor.', studentAction: 'Spor tercihlerini anlatır.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 spor & ekipman kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Eşleştirme yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: PLAY / GO / DO', teacherAction: '3 sütunlu spor tablosunu ve win/beat farkını anlat.', studentAction: '6 sporu doğru fiille cümleye koyar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Spor rutin cümleleri dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Sporcu Röportajı', teacherAction: 'Millî sporcuyla canlı röportaj canlandır.', studentAction: 'Antrenman sıklığını ve ekipmanlarını anlatır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g7-u3',
      number: 3,
      mebTag: 'MEB 7. Sınıf · Ünite 3',
      title: 'Biographies',
      trTitle: 'Biyografiler & Geçmiş Zaman (Düzensiz Fiiller)',
      emoji: '📜',
      objectives: [
        'Ünlü bilim insanları, sanatçılar ve liderlerin hayat öykülerini kronolojik anlatma (was born, grew up, graduated from, got married, invented, won a prize)',
        'Düzensiz fiillerin geçmiş hallerini akıcı kullanma (grow→grew, become→became, win→won, write→wrote, leave→left)',
        'Tarihleri ve geçmiş zaman sorularını ("When did...?", "Where did...?") kurma'
      ],
      warmup: '"Hayatını en çok merak ettiğin bilim insanı veya sanatçı kim? (Aziz Sancar, Marie Curie, Barış Manço, Nikola Tesla...)"',
      teachingGuide: {
        summary: '7. sınıfın 3. ünitesi **Simple Past Tense** yapısını biyografi anlatımıyla ustalaştırır. Kronolojik hayat akışı ("born → grew up → graduated → worked → won an award") hem okuma parçalarında hem yazmada büyük akıcılık kazandırır.',
        keyPoints: [
          'Hayat çizgisi kalıpları: was born (doğdu) → grew up (büyüdü) → graduated from university (mezun oldu) → moved to (taşındı) → got married (evlendi) → won an award (ödül kazandı) → died / passed away (vefat etti).',
          'Biyografi düzensiz fiilleri: grow → grew, win → won, become → became, write → wrote, begin → began, have → had.',
          'Önemli ayrım: "invent" (hiç olmayanı icat etmek: telephone) vs. "discover" (doğada zaten var olanı keşfetmek: gravity, radium)!',
          'Soru kurma: "When did Aziz Sancar win the Nobel Prize?" → "He won it in 2015." (Did + win, cevapta won!).'
        ],
        commonMistakes: [
          { wrong: 'Marie Curie invented radium.', right: 'Marie Curie discovered radium.', why: 'Radyum doğada zaten vardı → discover (keşfetmek); ampul/telefon insan yapımıdır → invent (icat etmek).' },
          { wrong: 'When did he graduated from university?', right: 'When did he graduate from university?', why: '"did" bulunan soruda fiil "-ed" almaz, yalın kalır!' }
        ],
        ccq: [
          { q: 'Telefonu icat etmek: "invent" mi, "discover" mı? Peki yeni bir gezegen bulmak?', a: 'Telefon = invent / Gezegen = discover!' },
          { q: '"graduated" hangi edatla kullanılır: "graduated in" mi, "graduated from" mu?', a: 'graduated FROM university!' }
        ],
        differentiation: {
          support: 'Beyaz Tahta → "⏳ Zaman Çizelgesi" şablonunda Aziz Sancar\'ın 4 yılını (1946 → 1969 → 1977 → 2015) noktala.',
          challenge: 'Öğrenci kendi seçtiği bir ünlünün 5 cümlelik biyografisini zaman çizelgesinden bakmadan anlatsın.'
        },
        homework: 'Sevdiğin bir bilim insanı, sporcu veya sanatçının 6 cümlelik İngilizce biyografisini kronolojik sırayla yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Biyografi Kronolojisi & invent vs. discover',
        formulas: [
          { pattern: 'was born → grew up → graduated from → won', example: 'Aziz Sancar graduated from Istanbul University in 1969.', tr: 'Aziz Sancar 1969\'da İstanbul Üniversitesinden mezun oldu.' },
          { pattern: 'invent (icat) vs. discover (keşif)', example: 'Bell invented the telephone; Newton discovered gravity.', tr: 'Bell telefonu icat etti; Newton yerçekimini keşfetti.' },
          { pattern: 'When / Where + did + özne + V1?', example: 'When did she win the Nobel Prize? — In 1903.', tr: 'Nobel Ödülünü ne zaman kazandı? — 1903\'te.' }
        ],
        tip: 'graduated FROM · moved TO · won A PRIZE · grew UP (grow → grew)!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Ünlü Bilim İnsanı Isınması', teacherAction: 'Aziz Sancar veya Marie Curie hakkında bildiklerini sor.', studentAction: '2 bilgi paylaşır.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 biyografi fiili ve terimini Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Harf Atölyesi yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Zaman Çizelgesi Tahtası', teacherAction: 'Beyaz Tahtada bir ünlünün hayat çizgisini ve invent/discover farkını anlat.', studentAction: '4 yıl için geçmiş zaman cümlesi kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Biyografi cümlelerini sıraya dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Zaman Makinesi Röportajı', teacherAction: 'Tarihten bir bilim insanı ol, öğrenci sorular sorsun.', studentAction: '"When did you...?" sorularıyla röportaj yapar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g7-u4',
      number: 4,
      mebTag: 'MEB 7. Sınıf · Ünite 4',
      title: 'Wild Animals',
      trTitle: 'Vahşi Hayvanlar, Türler & Koruma',
      emoji: '🦁',
      objectives: [
        'Hayvan sınıflarını ve beslenme biçimlerini tanıma (mammal, reptile, carnivore, herbivore, prey, habitat)',
        'Nesli tükenmekte olan (endangered) ve tükenen (extinct) türler hakkında neden-sonuç kurma',
        '"should / shouldn\'t" ile yaban hayatını koruma önerileri üretme'
      ],
      warmup: '"Bir vahşi hayvanı koruma altına alma gücün olsaydı hangisini seçerdin (panda, caretta caretta, Anadolu leoparı...)? Neden?"',
      teachingGuide: {
        summary: 'MEB 7. sınıfın en yoğun kelime dağarcığı içeren ünitelerinden biridir! Hayvan türlerini (mammal/reptile/bird), beslenme gruplarını (carnivore/herbivore) ve doğa koruma fiillerini (hunt, destroy, protect, survive) harmanlar.',
        keyPoints: [
          'Hayvan sınıfları: mammal (memeli — whale, lion, dolphin), reptile (sürüngen — crocodile, snake, lizard), bird (kuş — eagle, owl).',
          'Beslenme: carnivore (etçil — eats meat), herbivore (otçul — eats plants).',
          'Kritik kavramlar: endangered (nesli tehlikede — still alive but few left) vs. extinct (nesli tamamen tükenmiş — dinosaurs, dodo birds!).',
          'Koruma önerileri: "We shouldn\'t hunt wild animals for their fur." / "We should protect their natural habitats."'
        ],
        commonMistakes: [
          { wrong: 'Pandas are extinct animals.', right: 'Pandas are endangered animals.', why: 'Pandalar hâlâ yaşıyor ama sayıları az (endangered); dinozorların nesli tamamen tükendi (extinct)!' },
          { wrong: 'Whales are reptiles.', right: 'Whales are mammals.', why: 'Balinalar ve yunuslar balık/sürüngen değil memelidir (mammal)!' }
        ],
        ccq: [
          { q: 'Dinozorlar "endangered" mı, "extinct" mi? Peki caretta caretta kaplumbağaları?', a: 'Dinozorlar = extinct · Caretta carettalar = endangered!' },
          { q: 'Sadece et yiyen hayvanlara ne denir: "carnivore" mu, "herbivore" mu?', a: 'Carnivore!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 1 hayvan bilgi kartı şablonu aç: Türü · Habitatı · Beslenmesi · Koruma Tavsiyesi.',
          challenge: 'Öğrenci nesli tehlikedeki bir hayvan hakkında 5 cümlelik belgesel sunumu yapsın.'
        },
        homework: 'Bir vahşi hayvan seçip İngilizce "Animal Fact File" (mammal/reptile, habitat, diet, lifespan, how to protect) hazırla.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Vahşi Yaşam Sınıfları & Should / Shouldn\'t',
        formulas: [
          { pattern: 'mammal / reptile · carnivore / herbivore', example: 'Lions are carnivores and live in grasslands.', tr: 'Aslanlar etçildir ve savanlarda/otlaklarda yaşar.' },
          { pattern: 'endangered (tehlikede) vs. extinct (tükenmiş)', example: 'Dinosaurs became extinct millions of years ago.', tr: 'Dinozorların nesli milyonlarca yıl önce tükendi.' },
          { pattern: 'We should protect / We shouldn\'t hunt', example: 'We shouldn\'t destroy forests or pollute oceans.', tr: 'Ormanları yok etmemeli ve okyanusları kirletmemeliyiz.' }
        ],
        tip: 'endangered = Hâlâ kurtarabiliriz! · extinct = Artık dünyada hiç kalmadı!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Vahşi Yaşam Bilmecesi', teacherAction: '1 hayvanı habitatı ve beslenmesiyle tarif et, öğrenci bulsun.', studentAction: 'Hayvanı tahmin eder.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 vahşi yaşam & koruma terimini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Hayvan Bilgi Kartı', teacherAction: 'endangered/extinct ve carnivore/herbivore ayrımını anlat.', studentAction: 'Seçtiği hayvan için bilgi kartı doldurur.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Yaban hayatı koruma cümleleri kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Belgesel Sunucusu Rol Yapma', teacherAction: 'Belgesel yönetmeni ol, öğrenci 30 sn sunum yapsın.', studentAction: 'Seçtiği hayvanı ve koruma yolunu anlatır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g7-u5',
      number: 5,
      mebTag: 'MEB 7. Sınıf · Ünite 5',
      title: 'Television',
      trTitle: 'Televizyon Programları & Tercihler (Prefer)',
      emoji: '📺',
      objectives: [
        'TV program türlerini ve akıllı işaretleri tanıma (documentary, quiz show, sitcom, talk show, commercial, couch potato, remote control)',
        '"prefer A to B" yapısını hem isimlerle hem V-ing ile hatasız kullanma',
        'İzleme alışkanlıkları hakkında soru sorma ve neden belirtme (educative, informative, amusing, nonsensical)'
      ],
      warmup: '"Haftada kaç saat ekran/TV izliyorsun? Belgesel (documentary) mi yoksa bilgi yarışması (quiz show) mı tercih edersin?"',
      teachingGuide: {
        summary: 'Bu ünite **8. sınıf LGS\'nin de doğrudan temeli** olan **"prefer ... to ..."** (tercih etmek) yapısını ilk kez sistematik şekilde kazandırır. "than" değil "TO" kullanılması bu dersin 1 numaralı kuralıdır.',
        keyPoints: [
          'İsimle tercih: "I prefer documentaries TO reality shows."',
          'Fiille tercih: "prefer" sonrası gelen İKİ fiil de "-ing" alır ve araya "TO" gelir: "She prefers watching quiz shows TO playing video games."',
          'He/She/It çekimi unutulmamalı: "My dad prefers news to sitcoms."',
          'Sınav favorisi kelimeler: couch potato (ekran bağımlısı), commercial (reklam), educative (eğitici), amusing (eğlenceli), nonsensical (saçma).'
        ],
        commonMistakes: [
          { wrong: 'I prefer documentaries than sitcoms.', right: 'I prefer documentaries to sitcoms.', why: '"prefer" asla "than" almaz; daima "TO" ile kullanılır!' },
          { wrong: 'He prefers watch quiz shows to read.', right: 'He prefers watching quiz shows to reading.', why: '"prefer ... to ..." yapısında fiillerin İKİSİ de "-ing" alır.' }
        ],
        ccq: [
          { q: '"prefer" ile birlikte "than" mı kullanılır, "to" mu?', a: 'TO! ("prefer A to B")' },
          { q: 'Bütün gün koltukta oturup sürekli TV izleyen kişiye ne denir?', a: 'A couch potato!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada formülü dev harflerle çerçevele: [prefer + V-ing + TO + V-ing].',
          challenge: 'Öğrenci 3 farklı program türünü nedenleriyle (informative, amusing, nonsensical) karşılaştırsın.'
        },
        homework: 'Kendi izleme alışkanlıkların hakkında 4 tane "prefer ... to ..." cümlesi yaz (2\'si isimle, 2\'si V-ing ile!).'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Prefer A TO B & TV Program Türleri',
        formulas: [
          { pattern: 'prefer + isim + TO + isim', example: 'I prefer documentaries to soap operas.', tr: 'Belgeselleri pembe dizilere tercih ederim.' },
          { pattern: 'prefer + V-ing + TO + V-ing', example: 'She prefers watching quiz shows to watching commercials.', tr: 'Bilgi yarışması izlemeyi reklam izlemeye tercih eder.' },
          { pattern: 'because + neden (educative / amusing)', example: 'I watch documentaries because they are informative.', tr: 'Belgesel izlerim çünkü bilgilendiricidirler.' }
        ],
        tip: 'LGS\'ye kadar altın kural: PREFER + TO (asla THAN değil)!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'TV Tercihi Isınması', teacherAction: '3 program ikilisi sun (Belgesel mi Sitcom mu?), seçim yaptır.', studentAction: 'Tercihlerini söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 TV programı & sıfat kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Prefer ... TO ...', teacherAction: 'İsim ve V-ing ile "prefer ... to ..." kuralını tahtada anlat.', studentAction: '3 tercih cümlesi kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Prefer cümlelerini doğru dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Kumanda Kavgası Rol Yapma', teacherAction: 'Aynı akşam ne izleyeceğimizi tartışan kardeş rolüne gir.', studentAction: 'Nedenleriyle kendi programını savunur.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g7-u6',
      number: 6,
      mebTag: 'MEB 7. Sınıf · Ünite 6',
      title: 'Celebrations',
      trTitle: 'Kutlamalar, Davetler & Miktar Belirleyiciler',
      emoji: '🎊',
      objectives: [
        'Parti hazırlığı ve davet kelimelerini kullanma (guest list, invitation card, beverages, wrap presents, decorate, host)',
        'Miktar belirleyicileri (Quantifiers) doğru seçme (a few vs. a little · a lot of · some · any)',
        'Parti tekliflerini yapma, kabul etme ve kibar reddetme ("Would you like to...?", "Why don\'t we...?")'
      ],
      warmup: '"En yakın arkadaşına sürpriz doğum günü partisi düzenliyorsun! İlk hazırlayacağın 3 şey ne olurdu?"',
      teachingGuide: {
        summary: 'Bu ünite miktar belirleyicilerdeki en önemli ayrım olan **"a few (birkaç — sayılabilir)"** ile **"a little (biraz — sayılamaz)"** farkını gerçek bir parti alışveriş listesi üzerinden öğretir.',
        keyPoints: [
          '"a few" + ÇOĞUL SAYILABİLEN isim: a few balloons, a few candles, a few guests.',
          '"a little" + SAYILAMAYAN isim: a little orange juice, a little cake, a little music.',
          '"a lot of" HEM sayılabilen HEM sayılamayanlarla kullanılır: a lot of beverages, a lot of milk.',
          'Parti hazırlık fiilleri: prepare a guest list (davetli listesi), send invitation cards, wrap the gifts (hediyeleri paketlemek), arrange the music.'
        ],
        commonMistakes: [
          { wrong: 'We need a little balloons.', right: 'We need a few balloons.', why: 'Balonlar sayılabilir → "a few"!' },
          { wrong: 'There is a few lemonade left.', right: 'There is a little lemonade left.', why: 'Limonata sayılamaz → "a little"!' }
        ],
        ccq: [
          { q: '"birkaç mum" hangisi: "a few candles" mı, "a little candles" mı?', a: 'a few candles!' },
          { q: 'Hem sayılabilen hem sayılamayanlarla kullanılan çokluk ifadesi hangisidir?', a: 'a lot of!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 2 alışveriş sepeti çiz: [A FEW → balloons, gifts, cookies] vs. [A LITTLE → juice, sugar, cake].',
          challenge: 'Öğrenci 4 adımlı bir sürpriz parti planını "First, we should..." ve miktar belirleyicilerle anlatsın.'
        },
        homework: 'Sürpriz bir parti için 6 maddelik alışveriş listesi ve kısa bir İngilizce davetiye (date, time, place) yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: a few / a little / a lot of & Parti Önerileri',
        formulas: [
          { pattern: 'a few + çoğul sayılabilir', example: 'We invited a few close friends and bought a few balloons.', tr: 'Birkaç yakın arkadaş davet ettik ve birkaç balon aldık.' },
          { pattern: 'a little + sayılamayan', example: 'There is only a little apple juice in the jug.', tr: 'Sürahide sadece biraz elma suyu var.' },
          { pattern: 'Why don\'t we + V1? / Let\'s + V1', example: 'Why don\'t we wrap the presents before the guests arrive?', tr: 'Misafirler gelmeden önce hediyeleri paketleyelim mi?' }
        ],
        tip: 'Sayabiliyorsan → A FEW · Sayamıyorsan → A LITTLE · İkisine de uyar → A LOT OF!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Sürpriz Parti Isınması', teacherAction: 'Sürpriz parti için en önemli 3 ihtiyacı sor.', studentAction: 'Parti öğelerini sayar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 kutlama & hazırlık kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: '2 Sepet Tahtası: a few / a little', teacherAction: 'a few vs. a little ayrımını alışveriş listesiyle anlat.', studentAction: '6 parti malzemesini doğru sepete koyar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Miktar ve davet cümlelerini kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Parti Organizasyonu Rol Yapma', teacherAction: 'Birlikte parti planlayın, eksikleri belirleyin.', studentAction: '"Why don\'t we...?" ve a few/a little ile diyalog kurar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g7-u7',
      number: 7,
      mebTag: 'MEB 7. Sınıf · Ünite 7',
      title: 'Dreams',
      trTitle: 'Hayaller & Gelecek Tahminleri (Will)',
      emoji: '🔮',
      objectives: [
        '"will / won\'t" (Future Simple) ile geleceğe yönelik tahminler, hayaller ve dilekler kurma',
        'Olasılık zarflarını kullanma (definitely, probably, I hope, I guess, I believe)',
        'Gelecek kariyer, teknoloji ve dünya tahmini kelimelerini bağlamda kullanma (prediction, peaceful, career, robot helper, receive a scholarship)'
      ],
      warmup: '"2040 yılında sence okullar, arabalar ve kendi mesleğin nasıl olacak? 2 tahminini paylaş!"',
      teachingGuide: {
        summary: '5. sınıftaki planlı "be going to" yapısından sonra 7. sınıfın 7. ünitesi **tahmin ve hayaller için "will / won\'t"** (Future Simple) yapısını öğretir. Tüm öznelerde değişmediği için konuşmada çok hızlı akıcılık kazandırır.',
        keyPoints: [
          'Olumlu: Özne + will (\'ll) + yalın fiil (V1) → "I will graduate from a good university."',
          'Olumsuz: Özne + will not (won\'t) + V1 → "People won\'t drive petrol cars in 2050."',
          'Soru: "Will you travel around the world?" → "Yes, I will. / No, I won\'t."',
          'Tahmin kalıpları: "I hope..." (Umarım), "I guess..." (Sanırım), "definitely" (kesinlikle — "will definitely" / "definitely won\'t" sırasına dikkat!).'
        ],
        commonMistakes: [
          { wrong: 'She will to become a doctor.', right: 'She will become a doctor.', why: '"will / won\'t" sonrasında araya "to" konmaz, fiil yalın gelir.' },
          { wrong: 'I won\'t definitely fail.', right: 'I definitely won\'t fail.', why: 'Olumsuzda "definitely / probably" kelimesi "won\'t"tan ÖNCE gelir!' }
        ],
        ccq: [
          { q: '"will not" kısaltması nasıl yazılır: "willn\'t" mı, "won\'t" mu?', a: 'won\'t!' },
          { q: '"Umarım huzurlu bir hayatım olur" cümlesini "I hope..." ile nasıl tamamlarsın?', a: 'I hope I will have a peaceful life!' }
        ],
        differentiation: {
          support: 'Beyaz Tahta → "⏳ Zaman Çizelgesi" şablonunda 2040 yılına 3 ok çıkar (Kariyer · Teknoloji · Dünya).',
          challenge: 'Öğrenci 2050 dünyası hakkında 2 olumlu ("will") ve 2 olumsuz ("won\'t") tahmin sunsun.'
        },
        homework: '"My Dreams for the Future" başlıklı 6 cümlelik paragraf yaz (I hope, definitely, probably, will ve won\'t içersin).'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Will / Won\'t & Tahmin Kalıpları',
        formulas: [
          { pattern: 'I hope / I guess + özne + will + V1', example: 'I hope I will receive a scholarship abroad.', tr: 'Umarım yurt dışında burs kazanırım.' },
          { pattern: 'Özne + won\'t + V1', example: 'Students won\'t carry heavy school bags in 2045.', tr: '2045\'te öğrenciler ağır okul çantası taşımayacak.' },
          { pattern: 'will definitely / definitely won\'t', example: 'Technology will probably make life easier.', tr: 'Teknoloji muhtemelen hayatı kolaylaştıracak.' }
        ],
        tip: '"will + definitely" ama olumsuzda "definitely + won\'t"!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: '2040 Tahminleri', teacherAction: '2040 yılındaki okullar hakkında 2 tahmin sor.', studentAction: 'Gelecek fikirlerini paylaşır.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 hayal & gelecek kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Bağlamda Kelime çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Zaman Çizelgesi: will / won\'t', teacherAction: 'will / won\'t ve definitely/probably yerini tahtada anlat.', studentAction: '3 kişisel gelecek hayali söyler.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Tahmin cümlelerini sıraya dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Gelecek Röportajı', teacherAction: '2040 yılından muhabir ol, öğrencinin hayallerini sor.', studentAction: 'Kariyer ve dünya tahminlerini anlatır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g7-u8',
      number: 8,
      mebTag: 'MEB 7. Sınıf · Ünite 8',
      title: 'Public Buildings',
      trTitle: 'Kamu Binaları & Amaç Bildirme (to + V1)',
      emoji: '🏛️',
      objectives: [
        'Şehirdeki kamu binalarını ve işlevlerini tanıma (municipality, art gallery, chemist\'s, greengrocer, fire station, governor, amusement park)',
        'Amaç bildiren mastar yapısını (**to + V1**) doğru kurma ("I went to the bakery TO buy bread")',
        'Geçmişte nereye neden gittiğini tam cümlelerle anlatma'
      ],
      warmup: '"Taze meyve almak için nereye gideriz? Resim sergisi görmek için? Pasaport veya belediye işlemi için?"',
      teachingGuide: {
        summary: 'Bu ünitenin dilbilgisi kalbi **Infinitive of Purpose ("...mak / ...mek için" = to + V1)** yapısıdır! Türkçedeki "-mek için" ifadesini İngilizceye "for buy" diye çevirme hatasını bu derste tamamen düzeltiyoruz.',
        keyPoints: [
          'Amaç bildirme (Infinitive of Purpose): "to + yalın fiil (V1)" → "I went to the chemist\'s TO buy some painkillers."',
          'DİKKAT: Fiillerden önce amaç bildirirken "for" DEĞİL "to" kullanılır ("for buy" YANLIŞ, "to buy" DOĞRU!).',
          'Soru kalıbı: "Why did you go to the municipality?" → "To pay the bills / To ask about recycling bins."',
          'Önemli MEB binaları: greengrocer (manav), chemist\'s (eczane), municipality (belediye), art gallery (sanat galerisi), boutique (butik), department store (büyük mağaza).'
        ],
        commonMistakes: [
          { wrong: 'She went to the art gallery for see paintings.', right: 'She went to the art gallery to see paintings.', why: 'Bir eylemin amacını söylerken "for + fiil" değil "to + V1" kullanılır!' },
          { wrong: 'We went to the greengrocer to bought apples.', right: 'We went to the greengrocer to buy apples.', why: '"to" sonrasında fiil geçmiş zaman olmaz, daima yalın (V1) kalır!' }
        ],
        ccq: [
          { q: '"Ekmek almak için fırına gittim" → "for buy" mı, "to buy" mı, "to bought" mu?', a: 'to buy! ("I went to the bakery to buy bread.")' },
          { q: 'Taze sebze ve meyve aldığımız yer neresidir?', a: 'The greengrocer!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada [YER] → [TO + AMAÇ] eşleştirme okları çiz (Art Gallery → to see paintings; Chemist\'s → to buy medicine).',
          challenge: 'Öğrenci dün şehirde 4 farklı yere gittiğini hayal edip her birini "went to ... to ..." ile anlatsın.'
        },
        homework: '6 farklı kamu binasını (municipality, art gallery, greengrocer, chemist\'s, library, cinema) "... to ..." amaç cümlesiyle yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Kamu Binaları & Amaç Bildirme (to + V1)',
        formulas: [
          { pattern: 'go / went to + BİNA + TO + yalın fiil (V1)', example: 'I went to the greengrocer to buy fresh strawberries.', tr: 'Taze çilek almak için manava gittim.' },
          { pattern: 'You can go to + BİNA + to + V1', example: 'You should go to the art gallery to see modern paintings.', tr: 'Modern tablolar görmek için sanat galerisine gitmelisin.' },
          { pattern: 'Why did you go there? → To + V1', example: 'Why did he go to the police station? — To report a burglary.', tr: 'Polis karakoluna neden gitti? — Hırsızlığı bildirmek için.' }
        ],
        tip: '"...mak için" = TO + V1! Asla "for buy" ya da "to bought" deme!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Hangi Bina? Isınması', teacherAction: '5 ihtiyaç söyle (ilaç, meyve, tablo, fatura, kitap), bina adını sor.', studentAction: 'Binaları eşleştirir.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 kamu binası & işlem kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: TO + V1 Amaç Kuralı', teacherAction: '"to + V1" vs "for" tuzağını Beyaz Tahtada anlat.', studentAction: '4 bina için amaç cümlesi kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Kamu binası cümlelerini sıraya dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Şehirde Yoğun Gün Rol Yapma', teacherAction: 'Arkadaşın dün nerelere gittiğini sor ("Why did you go...?").', studentAction: '3 binaya gidiş amacını "to + V1" ile açıklar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g7-u9',
      number: 9,
      mebTag: 'MEB 7. Sınıf · Ünite 9',
      title: 'Environment',
      trTitle: 'Çevre, Yenilenebilir Enerji & Zorunluluk',
      emoji: '🌱',
      objectives: [
        'İleri çevre sorunları ve çözümlerini tanıma (deforestation, renewable energy, solar panel, greenhouse effect, pesticides, take action)',
        '"must / mustn\'t" ve "have to / don\'t have to" ile çevre sorumluluklarını ifade etme',
        'Neden-sonuç bağlaçlarıyla ("so / because / therefore") ekolojik çözümler önerme'
      ],
      warmup: '"Ormansızlaşma (deforestation) ve güneş enerjisi (solar energy) hakkında ne düşünüyorsun? Okulumuzu daha yeşil yapmak için ne yapmalıyız?"',
      teachingGuide: {
        summary: '6. sınıftaki "Saving the Planet" ünitesinin akademik ve LGS-öncesi düzeyde derinleştirilmiş halidir. **must / mustn\'t** (kesin zorunluluk/yasak) ile **renewable energy, deforestation, pesticides** gibi 7. sınıfın kilit çevre sözcüklerini birleştirir.',
        keyPoints: [
          '"must" güçlü zorunluluk bildirir ("We must use renewable energy"); "mustn\'t" KESİN YASAK bildirir ("We mustn\'t cut down rainforests").',
          '"have to / has to" da dış kaynaklı zorunluluk bildirir: "Factories have to use filters."',
          'Neden-sonuç bağlantısı: "because" (çünkü — nedeni verir) vs. "so" (bu yüzden — sonucu verir): "Exhaust gases pollute the air, SO we must cycle more."',
          'Temel çevre kavramları: deforestation (ormansızlaşma), renewable energy (yenilenebilir enerji — wind/solar), pesticides (tarım ilaçları), public transportation.'
        ],
        commonMistakes: [
          { wrong: 'We mustn\'t to use pesticides.', right: 'We mustn\'t use pesticides.', why: '"must / mustn\'t" sonrası "to" gelmez!' },
          { wrong: 'Air pollution increases because we must plant trees.', right: 'Air pollution increases, so we must plant trees.', why: 'Sonuç/çözüm cümlesinden önce "because" değil "so" (bu yüzden) gelir!' }
        ],
        ccq: [
          { q: 'Güneş ve rüzgar enerjisi hangi gruptadır: "renewable energy" mi, "fossil fuel" mı?', a: 'Renewable energy!' },
          { q: 'Neden (sebep) açıklamadan önce "so" mu gelir, "because" mı?', a: 'because!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada [SORUN → ÇÖZÜM] 2 sütun aç (Deforestation → Plant trees; Air pollution → Use wind/solar energy).',
          challenge: 'Öğrenci "so" ve "because" kullanarak 3 ekolojik sorun + çözüm çiftini art arda sunsun.'
        },
        homework: '3 büyük çevre sorununu (deforestation, water pollution, global warming) nedenleri ve "must / mustn\'t" çözümleriyle yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: must / mustn\'t · have to · so / because',
        formulas: [
          { pattern: 'We must / have to + V1', example: 'We must switch to solar and wind energy.', tr: 'Güneş ve rüzgar enerjisine geçmeliyiz.' },
          { pattern: 'We mustn\'t + V1 (kesin yasak)', example: 'We mustn\'t use harmful pesticides on farms.', tr: 'Tarlalarda zararlı tarım ilaçları kullanmamalıyız.' },
          { pattern: 'Sorun + SO + çözüm / Çözüm + BECAUSE + neden', example: 'Forests give us oxygen, so we must protect them.', tr: 'Ormanlar bize oksijen verir, bu yüzden onları korumalıyız.' }
        ],
        tip: 'BECAUSE = Çünkü (sebep) · SO = Bu yüzden (sonuç)!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Yeşil Dünya Isınması', teacherAction: 'Güneş ve rüzgar enerjisinin avantajını sor.', studentAction: 'Fikirlerini söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 çevre & yenilenebilir enerji kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Harf Atölyesi yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Sorun-Çözüm Tahtası', teacherAction: 'must/mustn\'t ve so/because bağlaçlarını tahtada anlat.', studentAction: '3 sorunu çözümleriyle eşleştirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Çevre cümlelerini sıraya dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'İklim Zirvesi Rol Yapma', teacherAction: 'Genç çevre elçisini dinleyen moderatör ol.', studentAction: '3 çözüm önerisini must/so ile sunar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g7-u10',
      number: 10,
      mebTag: 'MEB 7. Sınıf · Ünite 10',
      title: 'Planets',
      trTitle: 'Gezegenler, Uzay & En Üstünlük (Superlatives)',
      emoji: '🪐',
      objectives: [
        'Güneş Sistemi ve uzay terimlerini kullanma (orbit, gravity, surface, dwarf planet, space shuttle, observe, satellite)',
        'En üstünlük sıfatlarını (**Superlatives**: the -est · the most ...) hatasız kurma',
        'Comparatives (2 şey) ile Superlatives (3+ şey) ayrımını gezegen verileriyle uygulama'
      ],
      warmup: '"Güneş Sistemindeki en büyük gezegen hangisi? Güneş\'e en yakın olanı biliyor musun? Mars\'ta yaşamak ister miydin?"',
      teachingGuide: {
        summary: '7. sınıfın final ünitesi **Superlatives (En Üstünlük Sıfatları)** konusunu Güneş Sistemi gezegenleriyle eğlenceli bir veri yarışmasına dönüştürür! Sıfatların önündeki **"THE"** artikeli bu ünitenin en sık test edilen detayıdır.',
        keyPoints: [
          'Kısa sıfatlar: "the + sıfat + -est" → Jupiter is THE BIGGEST planet. Mercury is THE CLOSEST planet to the Sun.',
          'Sonu "-y" ile bitenler: "the + -iest" → Saturn is one of the prettiest / Pluto is the tiniest.',
          'Uzun sıfatlar: "the most + sıfat" → Mars is THE MOST POPULAR planet for space missions.',
          'Düzensizler: good → the best · bad → the worst · far → the farthest / furthest! ("Neptune is the farthest planet from the Sun.")'
        ],
        commonMistakes: [
          { wrong: 'Jupiter is biggest planet in the solar system.', right: 'Jupiter is the biggest planet in the solar system.', why: 'Superlative sıfatların önünde "THE" asla unutulmaz!' },
          { wrong: 'Earth is the most close planet to the Sun.', right: 'Mercury is the closest planet to the Sun.', why: '"close" tek hecelidir → "the closest" ("the most close" DENMEZ!).' }
        ],
        ccq: [
          { q: 'İki gezegeni karşılaştırırken "bigger than" mi, "the biggest" mı? Peki 8 gezegenin EN büyüğünü söylerken?', a: '2 gezegen = bigger than · 8 gezegenin en büyüğü = the biggest!' },
          { q: '"far" (uzak) sıfatının Superlative hali nedir?', a: 'the farthest!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 3 sütun kur: [Sıfat: big, close, far, popular] → [Comparative: bigger] → [Superlative: THE biggest].',
          challenge: 'Öğrenci 4 gezegen hakkında gerçek verilerle 4 Superlative cümlesi kursun (Mercury, Venus, Jupiter, Neptune).'
        },
        homework: 'Güneş Sistemi hakkında 5 Superlative cümlesi yaz (the biggest, the hottest, the closest, the farthest, the most famous).'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Superlatives (the -est / the most ...)',
        formulas: [
          { pattern: 'THE + kısa sıfat + -est', example: 'Jupiter is the largest planet in our solar system.', tr: 'Jüpiter güneş sistemimizdeki en büyük gezegendir.' },
          { pattern: 'THE MOST + uzun sıfat', example: 'Saturn has the most amazing rings.', tr: 'Satürn en muhteşem halkalara sahiptir.' },
          { pattern: 'Düzensiz: the best · the worst · the farthest', example: 'Neptune is the farthest planet from the Sun.', tr: 'Neptün Güneş\'e en uzak gezegendir.' }
        ],
        tip: 'Süper kahraman kuralı: SUPERLATIVE = HER ZAMAN "THE" ile başlar!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Uzay Bilgi Yarışması', teacherAction: 'En büyük, en sıcak ve en uzak gezegeni sor.', studentAction: 'Gezegen isimlerini İngilizce tahmin eder.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 uzay & gezegen terimini Kelime Stüdyosunda çalış.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Comparative vs. Superlative', teacherAction: '3 sütunlu sıfat dönüşüm tablosunu tahtada göster.', studentAction: '5 sıfatı Superlative yapar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Gezegen cümlelerini kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'NASA Görevi Rol Yapma', teacherAction: 'Görev kontrol merkezi ol, astronot öğrenci gezegen raporu versin.', studentAction: '3 Superlative ile uzay raporu sunar.', launchTab: 'speaking' }
      ]
    }
  ],
  flashcards: [
    // Unit 1
    { id: 'g7-u1-w1', unitId: 'g7-u1', emoji: '⏱️', en: 'punctual', pos: 'sıfat', syllables: 'punc-tu-al', tr: 'dakik / tam zamanında', chunk: 'always punctual', example: 'She is very punctual; she is never late for class.', note: '7. sınıf 1. ünitenin 1 numaralı sınav kelimesi!' },
    { id: 'g7-u1-w2', unitId: 'g7-u1', emoji: '🐐', en: 'stubborn', pos: 'sıfat', syllables: 'stub-born', tr: 'inatçı', chunk: 'a stubborn person', example: 'He never changes his mind because he is stubborn.', note: 'never changes his/her mind = stubborn.' },
    { id: 'g7-u1-w3', unitId: 'g7-u1', emoji: '🎁', en: 'generous', pos: 'sıfat', syllables: 'gen-er-ous', tr: 'cömert', chunk: 'kind and generous', example: 'My aunt is generous; she loves sharing and buying gifts.', note: 'Zıttı: stingy / selfish (cimri/bencil).' },
    { id: 'g7-u1-w4', unitId: 'g7-u1', emoji: '🗣️', en: 'outgoing', pos: 'sıfat', syllables: 'out-go-ing', tr: 'dışa dönük / sosyal', chunk: 'friendly and outgoing', example: 'Outgoing students make new friends easily.', note: 'Zıttı: shy (utangaç).' },
    { id: 'g7-u1-w5', unitId: 'g7-u1', emoji: '💥', en: 'clumsy', pos: 'sıfat', syllables: 'clum-sy', tr: 'sakar', chunk: 'a bit clumsy', example: 'He often drops glasses because he is a little clumsy.', note: 'Sık sık eşya düşüren/kıran.' },
    { id: 'g7-u1-w6', unitId: 'g7-u1', emoji: '💭', en: 'thoughtful', pos: 'sıfat', syllables: 'thought-ful', tr: 'düşünceli / ince', chunk: 'a thoughtful friend', example: 'It is thoughtful of you to remember my birthday.', note: 'Başkalarının duygularını önemseyen.' },
    { id: 'g7-u1-w7', unitId: 'g7-u1', emoji: '🪞', en: 'selfish', pos: 'sıfat', syllables: 'sel-fish', tr: 'bencil', chunk: 'only thinks of himself', example: 'Selfish people only care about themselves.', note: 'self (kendi) kelimesinden hatırla.' },
    { id: 'g7-u1-w8', unitId: 'g7-u1', emoji: '🧑', en: 'medium-height', pos: 'sıfat', syllables: 'me-di-um · height', tr: 'orta boylu', chunk: 'of medium-height', example: 'My teacher is medium-height with hazel eyes.', note: 'tall ↔ medium-height ↔ short.' },

    // Unit 2
    { id: 'g7-u2-w1', unitId: 'g7-u2', emoji: '🏹', en: 'archery', pos: 'isim', syllables: 'ar-cher-y', tr: 'okçuluk', chunk: 'do archery', example: 'You need a bow and arrows to do archery.', note: '"do archery" ile kullanılır.' },
    { id: 'g7-u2-w2', unitId: 'g7-u2', emoji: '🥾', en: 'trekking', pos: 'isim', syllables: 'trek-king', tr: 'doğa yürüyüşü', chunk: 'go trekking', example: 'We go trekking in the mountains on weekends.', note: '"go trekking" (outdoor sport).' },
    { id: 'g7-u2-w3', unitId: 'g7-u2', emoji: '🤸', en: 'gymnastics', pos: 'isim', syllables: 'gym-nas-tics', tr: 'jimnastik', chunk: 'do gymnastics', example: 'She does gymnastics three times a week.', note: 'Salon (indoor) ve bireysel spordur.' },
    { id: 'g7-u2-w4', unitId: 'g7-u2', emoji: '🥊', en: 'equipment', pos: 'isim', syllables: 'e-quip-ment', tr: 'ekipman / malzeme', chunk: 'safety equipment', example: 'Wear protective equipment like a helmet and knee pads.', note: 'Sayılamaz ("equipments" DENMEZ!).' },
    { id: 'g7-u2-w5', unitId: 'g7-u2', emoji: '🏟️', en: 'spectator', pos: 'isim', syllables: 'spec-ta-tor', tr: 'seyirci (stadyumda)', chunk: 'thousands of spectators', example: 'Thousands of spectators cheered during the match.', note: 'Maçı tribünden izleyen kişi.' },
    { id: 'g7-u2-w6', unitId: 'g7-u2', emoji: '🏆', en: 'beat', pos: 'fiil', syllables: 'beat', tr: 'yenmek (rakibi)', chunk: 'beat the opponent', example: 'Our basketball team beat the other school 64–58.', note: 'win a medal / beat a team!' },
    { id: 'g7-u2-w7', unitId: 'g7-u2', emoji: '🤝', en: 'draw', pos: 'isim / fiil', syllables: 'draw', tr: 'beraberlik / berabere kalmak', chunk: 'end in a draw', example: 'The football match ended in a 1–1 draw.', note: 'Sporda "resim çizmek" değil "beraberlik"!' },
    { id: 'g7-u2-w8', unitId: 'g7-u2', emoji: '🏅', en: 'medal', pos: 'isim', syllables: 'med-al', tr: 'madalya', chunk: 'win a gold medal', example: 'Every athlete dreams of winning a gold medal.', note: 'gold / silver / bronze medal.' },

    // Unit 3
    { id: 'g7-u3-w1', unitId: 'g7-u3', emoji: '🎓', en: 'graduate from', pos: 'fiil kalıbı', syllables: 'grad-u-ate · from', tr: '...dan mezun olmak', chunk: 'graduated from university', example: 'Aziz Sancar graduated from Istanbul University.', note: 'Daima "from" edatıyla kullanılır!' },
    { id: 'g7-u3-w2', unitId: 'g7-u3', emoji: '💡', en: 'invent', pos: 'fiil', syllables: 'in-vent', tr: 'icat etmek', chunk: 'invent a machine', example: 'Alexander Graham Bell invented the telephone.', note: 'Hiç olmayan bir şey yapmak (invention = icat).' },
    { id: 'g7-u3-w3', unitId: 'g7-u3', emoji: '🔭', en: 'discover', pos: 'fiil', syllables: 'dis-cov-er', tr: 'keşfetmek', chunk: 'discover radium / gravity', example: 'Marie Curie discovered radium and polonium.', note: 'Doğada zaten var olanı ortaya çıkarmak.' },
    { id: 'g7-u3-w4', unitId: 'g7-u3', emoji: '🌱', en: 'grow up', pos: 'fiil kalıbı', syllables: 'grow · up', tr: 'büyümek / yetişmek', chunk: 'grew up in Mardin', example: 'He was born and grew up in a small town.', note: 'Geçmiş hali: grew up (düzensiz!).' },
    { id: 'g7-u3-w5', unitId: 'g7-u3', emoji: '🏆', en: 'award', pos: 'isim', syllables: 'a-ward', tr: 'ödül', chunk: 'win a prestigious award', example: 'She won two Nobel awards in her lifetime.', note: '"prize" ile eş anlamlı.' },
    { id: 'g7-u3-w6', unitId: 'g7-u3', emoji: '🚚', en: 'move to', pos: 'fiil kalıbı', syllables: 'move · to', tr: '...ya taşınmak', chunk: 'moved to the USA', example: 'He moved to the USA for his research.', note: 'move → moved.' },
    { id: 'g7-u3-w7', unitId: 'g7-u3', emoji: '🌟', en: 'brilliant', pos: 'sıfat', syllables: 'bril-liant', tr: 'parlak / zeki / dahi', chunk: 'a brilliant scientist', example: 'Albert Einstein was a brilliant physicist.', note: 'Çok zeki ve başarılı.' },
    { id: 'g7-u3-w8', unitId: 'g7-u3', emoji: '💍', en: 'get married', pos: 'fiil kalıbı', syllables: 'get · mar-ried', tr: 'evlenmek', chunk: 'got married in 1995', example: 'They got married in 1995 and had two kids.', note: 'get → got married.' },

    // Unit 4
    { id: 'g7-u4-w1', unitId: 'g7-u4', emoji: '🐋', en: 'mammal', pos: 'isim', syllables: 'mam-mal', tr: 'memeli hayvan', chunk: 'warm-blooded mammal', example: 'Dolphins and whales are intelligent mammals.', note: 'Yavrularını sütle besleyen hayvanlar.' },
    { id: 'g7-u4-w2', unitId: 'g7-u4', emoji: '🐊', en: 'reptile', pos: 'isim', syllables: 'rep-tile', tr: 'sürüngen', chunk: 'cold-blooded reptile', example: 'Crocodiles, snakes and lizards are reptiles.', note: 'Yumurtlayarak çoğalan soğukkanlı türler.' },
    { id: 'g7-u4-w3', unitId: 'g7-u4', emoji: '🥩', en: 'carnivore', pos: 'isim', syllables: 'car-ni-vore', tr: 'etçil', chunk: 'wild carnivores', example: 'Tigers and eagles are carnivores; they hunt for meat.', note: 'Zıttı: herbivore (otçul).' },
    { id: 'g7-u4-w4', unitId: 'g7-u4', emoji: '🌿', en: 'herbivore', pos: 'isim', syllables: 'her-bi-vore', tr: 'otçul', chunk: 'peaceful herbivores', example: 'Giraffes and zebras are herbivores; they eat leaves.', note: 'herb (bitki) kelimesinden hatırla.' },
    { id: 'g7-u4-w5', unitId: 'g7-u4', emoji: '🐼', en: 'endangered', pos: 'sıfat', syllables: 'en-dan-gered', tr: 'nesli tükenme tehlikesinde', chunk: 'endangered species', example: 'We must protect endangered species like giant pandas.', note: 'in danger (tehlikede) kökünden gelir.' },
    { id: 'g7-u4-w6', unitId: 'g7-u4', emoji: '🦕', en: 'extinct', pos: 'sıfat', syllables: 'ex-tinct', tr: 'nesli tükenmiş', chunk: 'become extinct', example: 'Dodo birds became extinct centuries ago.', note: 'Artık dünyada hiç kalmayan türler.' },
    { id: 'g7-u4-w7', unitId: 'g7-u4', emoji: '🌳', en: 'habitat', pos: 'isim', syllables: 'hab-i-tat', tr: 'doğal yaşam alanı', chunk: 'natural habitat', example: 'We shouldn\'t destroy animals\' natural habitats.', note: 'Forest, savanna, ocean, desert...' },
    { id: 'g7-u4-w8', unitId: 'g7-u4', emoji: '🎯', en: 'hunt', pos: 'fiil', syllables: 'hunt', tr: 'avlamak / avlanmak', chunk: 'hunt for prey', example: 'People shouldn\'t hunt wild animals for their fur.', note: 'prey = av.' },

    // Unit 5
    { id: 'g7-u5-w1', unitId: 'g7-u5', emoji: '🌍', en: 'documentary', pos: 'isim', syllables: 'doc-u-men-ta-ry', tr: 'belgesel', chunk: 'watch a wildlife documentary', example: 'I prefer documentaries to soap operas.', note: 'Bilgilendirici (informative) program.' },
    { id: 'g7-u5-w2', unitId: 'g7-u5', emoji: '❓', en: 'quiz show', pos: 'isim', syllables: 'quiz · show', tr: 'bilgi yarışması', chunk: 'test your knowledge', example: 'My family enjoys watching quiz shows together.', note: 'Hem eğlenceli hem öğretici.' },
    { id: 'g7-u5-w3', unitId: 'g7-u5', emoji: '😂', en: 'sitcom', pos: 'isim', syllables: 'sit-com', tr: 'durum komedisi', chunk: 'funny sitcom', example: 'Sitcoms are amusing and make people laugh.', note: 'situation comedy kısaltmasıdır.' },
    { id: 'g7-u5-w4', unitId: 'g7-u5', emoji: '📢', en: 'commercial', pos: 'isim', syllables: 'com-mer-cial', tr: 'reklam (TV/radyo)', chunk: 'too many commercials', example: 'I can\'t stand long commercials during a film.', note: 'advertisement (ad) ile eş anlamlı.' },
    { id: 'g7-u5-w5', unitId: 'g7-u5', emoji: '🛋️', en: 'couch potato', pos: 'isim (deyim)', syllables: 'couch · po-ta-to', tr: 'ekran/TV bağımlısı', chunk: 'don\'t be a couch potato', example: 'He watches TV for 6 hours a day; he is a couch potato!', note: 'MEB 7. sınıfın en eğlenceli deyimi!' },
    { id: 'g7-u5-w6', unitId: 'g7-u5', emoji: '📱', en: 'remote control', pos: 'isim', syllables: 're-mote · con-trol', tr: 'uzaktan kumanda', chunk: 'change the channel', example: 'Pass me the remote control to change the channel.', note: 'Kanal değiştirme aracı.' },
    { id: 'g7-u5-w7', unitId: 'g7-u5', emoji: '📚', en: 'informative', pos: 'sıfat', syllables: 'in-for-ma-tive', tr: 'bilgilendirici / öğretici', chunk: 'educative and informative', example: 'Science documentaries are very informative.', note: 'information (bilgi) kökünden gelir.' },
    { id: 'g7-u5-w8', unitId: 'g7-u5', emoji: '🤪', en: 'nonsensical', pos: 'sıfat', syllables: 'non-sen-si-cal', tr: 'saçma / anlamsız', chunk: 'find a show nonsensical', example: 'She never watches gossip shows; she finds them nonsensical.', note: 'Zıttı: educative / meaningful.' },

    // Unit 6
    { id: 'g7-u6-w1', unitId: 'g7-u6', emoji: '📋', en: 'guest list', pos: 'isim', syllables: 'guest · list', tr: 'davetli listesi', chunk: 'prepare a guest list', example: 'First, let us prepare a guest list for the party.', note: 'guest = misafir / davetli.' },
    { id: 'g7-u6-w2', unitId: 'g7-u6', emoji: '🥤', en: 'beverages', pos: 'isim', syllables: 'bev-er-ag-es', tr: 'içecekler', chunk: 'snacks and beverages', example: 'We need some snacks and cold beverages.', note: '"drinks" kelimesinin daha resmi eş anlamlısı!' },
    { id: 'g7-u6-w3', unitId: 'g7-u6', emoji: '🎁', en: 'wrap presents', pos: 'fiil kalıbı', syllables: 'wrap · pres-ents', tr: 'hediyeleri paketlemek', chunk: 'wrap the birthday gifts', example: 'Can you help me wrap these presents?', note: 'Baştaki "w" harfi yazılır ama okunmaz!' },
    { id: 'g7-u6-w4', unitId: 'g7-u6', emoji: '🎈', en: 'decorate', pos: 'fiil', syllables: 'dec-o-rate', tr: 'süslemek', chunk: 'decorate the room', example: 'We decorated the living room with balloons.', note: 'decoration = süsleme.' },
    { id: 'g7-u6-w5', unitId: 'g7-u6', emoji: '💌', en: 'invitation card', pos: 'isim', syllables: 'in-vi-ta-tion · card', tr: 'davetiye kartı', chunk: 'write invitation cards', example: 'Don\'t forget to write the date on the invitation card.', note: 'invite (davet etmek) kökünden gelir.' },
    { id: 'g7-u6-w6', unitId: 'g7-u6', emoji: '🏠', en: 'host', pos: 'isim / fiil', syllables: 'host', tr: 'ev sahibi / ağırlamak', chunk: 'host a surprise party', example: 'My cousin hosted a wonderful graduation party.', note: 'guest (misafir) ↔ host (ev sahibi).' },
    { id: 'g7-u6-w7', unitId: 'g7-u6', emoji: '🔢', en: 'a few', pos: 'miktar', syllables: 'a · few', tr: 'birkaç (sayılabilir)', chunk: 'a few candles / guests', example: 'Only a few guests arrived early.', note: 'Sayılabilir çoğullarla kullanılır.' },
    { id: 'g7-u6-w8', unitId: 'g7-u6', emoji: '🥛', en: 'a little', pos: 'miktar', syllables: 'a · lit-tle', tr: 'biraz (sayılamaz)', chunk: 'a little orange juice', example: 'We have a little lemonade left in the bottle.', note: 'Sayılamayan isimlerle kullanılır.' },

    // Unit 7
    { id: 'g7-u7-w1', unitId: 'g7-u7', emoji: '🔮', en: 'prediction', pos: 'isim', syllables: 'pre-dic-tion', tr: 'gelecek tahmini', chunk: 'make a prediction', example: 'What is your prediction about life in 2050?', note: 'predict (tahmin etmek) fiilinden türetilir.' },
    { id: 'g7-u7-w2', unitId: 'g7-u7', emoji: '✅', en: 'definitely', pos: 'zarf', syllables: 'def-i-nite-ly', tr: 'kesinlikle', chunk: 'will definitely / definitely won\'t', example: 'I will definitely travel around the world.', note: 'Kesinlik derecesi en yüksek zarf.' },
    { id: 'g7-u7-w3', unitId: 'g7-u7', emoji: '🤞', en: 'probably', pos: 'zarf', syllables: 'prob-a-bly', tr: 'muhtemelen / büyük olasılıkla', chunk: 'will probably happen', example: 'Robots will probably do most housework.', note: 'Güçlü olasılık bildirir.' },
    { id: 'g7-u7-w4', unitId: 'g7-u7', emoji: '🎓', en: 'scholarship', pos: 'isim', syllables: 'schol-ar-ship', tr: 'eğitim bursu', chunk: 'receive a scholarship', example: 'She hopes she will receive a scholarship abroad.', note: 'Başarılı öğrencilere verilen burs.' },
    { id: 'g7-u7-w5', unitId: 'g7-u7', emoji: '💼', en: 'career', pos: 'isim', syllables: 'ca-reer', tr: 'kariyer / meslek hayatı', chunk: 'a successful career', example: 'I believe I will have a brilliant career in science.', note: 'Gelecek iş planı.' },
    { id: 'g7-u7-w6', unitId: 'g7-u7', emoji: '🕊️', en: 'peaceful', pos: 'sıfat', syllables: 'peace-ful', tr: 'huzurlu / barışçıl', chunk: 'live a peaceful life', example: 'I hope the world will be more peaceful.', note: 'peace (barış/huzur).' },
    { id: 'g7-u7-w7', unitId: 'g7-u7', emoji: '✈️', en: 'abroad', pos: 'zarf', syllables: 'a-broad', tr: 'yurt dışında / yurt dışına', chunk: 'study abroad', example: 'He will probably study engineering abroad.', note: 'Önüne "to" veya "in" almaz: "go abroad / live abroad".' },
    { id: 'g7-u7-w8', unitId: 'g7-u7', emoji: '🤖', en: 'artificial intelligence', pos: 'isim', syllables: 'ar-ti-fi-cial', tr: 'yapay zekâ', chunk: 'AI in the future', example: 'Artificial intelligence will help doctors cure diseases.', note: 'Gelecek tahminlerinde çok güncel bir kavram.' },

    // Unit 8
    { id: 'g7-u8-w1', unitId: 'g7-u8', emoji: '🏛️', en: 'municipality', pos: 'isim', syllables: 'mu-nic-i-pal-i-ty', tr: 'belediye', chunk: 'at the municipality', example: 'My father went to the municipality to pay the bills.', note: 'MEB 7. sınıfın en sık çıkan bina kelimesi!' },
    { id: 'g7-u8-w2', unitId: 'g7-u8', emoji: '🖼️', en: 'art gallery', pos: 'isim', syllables: 'art · gal-ler-y', tr: 'sanat galerisi', chunk: 'see latest paintings', example: 'We went to the art gallery to see modern paintings.', note: 'Tablo ve heykel sergilenen yer.' },
    { id: 'g7-u8-w3', unitId: 'g7-u8', emoji: '🥦', en: 'greengrocer', pos: 'isim', syllables: 'green-gro-cer', tr: 'manav', chunk: 'buy fresh vegetables', example: 'Go to the greengrocer to buy fresh tomatoes.', note: 'green (yeşil) + grocer (bakkal) = manav.' },
    { id: 'g7-u8-w4', unitId: 'g7-u8', emoji: '💊', en: 'chemist\'s', pos: 'isim', syllables: 'chem-ist\'s', tr: 'eczane', chunk: 'buy painkillers', example: 'She went to the chemist\'s to get some medicine.', note: 'pharmacy ile eş anlamlıdır.' },
    { id: 'g7-u8-w5', unitId: 'g7-u8', emoji: '🎢', en: 'amusement park', pos: 'isim', syllables: 'a-muse-ment · park', tr: 'lunapark / eğlence parkı', chunk: 'have fun at the amusement park', example: 'Kids go to the amusement park to ride roller coasters.', note: 'fairground / funfair ile yakın anlamlı.' },
    { id: 'g7-u8-w6', unitId: 'g7-u8', emoji: '🏬', en: 'department store', pos: 'isim', syllables: 'de-part-ment · store', tr: 'çok katlı büyük mağaza', chunk: 'shop at a department store', example: 'You can buy clothes and shoes at a department store.', note: 'Her türlü ürünün satıldığı büyük mağaza.' },
    { id: 'g7-u8-w7', unitId: 'g7-u8', emoji: '🚨', en: 'report a burglary', pos: 'fiil kalıbı', syllables: 're-port · a · bur-gla-ry', tr: 'hırsızlık bildirmek', chunk: 'at the police station', example: 'They went to the police station to report a burglary.', note: 'burglary = ev/iş yeri hırsızlığı.' },
    { id: 'g7-u8-w8', unitId: 'g7-u8', emoji: '🧾', en: 'pay the bills', pos: 'fiil kalıbı', syllables: 'pay · the · bills', tr: 'faturaları ödemek', chunk: 'go to the bank to pay bills', example: 'My mom went to the bank to pay the electricity bills.', note: 'bill = fatura / hesap.' },

    // Unit 9
    { id: 'g7-u9-w1', unitId: 'g7-u9', emoji: '🪓', en: 'deforestation', pos: 'isim', syllables: 'de-for-es-ta-tion', tr: 'ormansızlaşma', chunk: 'stop deforestation', example: 'Deforestation destroys the habitats of wild animals.', note: 'forest (orman) kökünden türetilir.' },
    { id: 'g7-u9-w2', unitId: 'g7-u9', emoji: '☀️', en: 'renewable energy', pos: 'isim', syllables: 're-new-a-ble', tr: 'yenilenebilir enerji', chunk: 'solar and wind energy', example: 'We must use renewable energy instead of coal.', note: 'Tükenmeyen temiz enerji (güneş, rüzgar, su).' },
    { id: 'g7-u9-w3', unitId: 'g7-u9', emoji: '🧪', en: 'pesticides', pos: 'isim', syllables: 'pes-ti-cides', tr: 'tarım ilaçları', chunk: 'harmful pesticides', example: 'Farmers shouldn\'t use too many chemical pesticides.', note: 'Toprağı ve suyu kirleten kimyasal ilaçlar.' },
    { id: 'g7-u9-w4', unitId: 'g7-u9', emoji: '🌡️', en: 'greenhouse effect', pos: 'isim', syllables: 'green-house · ef-fect', tr: 'sera etkisi', chunk: 'causes global warming', example: 'Exhaust gases increase the greenhouse effect.', note: 'Dünyanın aşırı ısınma mekanizması.' },
    { id: 'g7-u9-w5', unitId: 'g7-u9', emoji: '🚌', en: 'public transportation', pos: 'isim', syllables: 'pub-lic · trans-por-ta-tion', tr: 'toplu taşıma', chunk: 'use public transportation', example: 'We should use public transportation to reduce traffic.', note: 'Otobüs, metro, tramvay.' },
    { id: 'g7-u9-w6', unitId: 'g7-u9', emoji: '🔋', en: 'rechargeable', pos: 'sıfat', syllables: 're-char-gea-ble', tr: 'şarj edilebilir', chunk: 'rechargeable batteries', example: 'Buy rechargeable batteries to produce less waste.', note: 're (tekrar) + charge (şarj) + able.' },
    { id: 'g7-u9-w7', unitId: 'g7-u9', emoji: '⚡', en: 'take action', pos: 'fiil kalıbı', syllables: 'take · ac-tion', tr: 'harekete geçmek', chunk: 'take action now', example: 'We must take action immediately to save nature.', note: 'Güçlü çevre kampanyası ifadesi.' },
    { id: 'g7-u9-w8', unitId: 'g7-u9', emoji: '💨', en: 'exhaust gases', pos: 'isim', syllables: 'ex-haust · gas-es', tr: 'egzoz gazları', chunk: 'pollute the air', example: 'Exhaust gases from cars cause serious air pollution.', note: 'Arabalardan çıkan zararlı gazlar.' },

    // Unit 10
    { id: 'g7-u10-w1', unitId: 'g7-u10', emoji: '🔄', en: 'orbit', pos: 'fiil / isim', syllables: 'or-bit', tr: 'yörüngede dönmek / yörünge', chunk: 'orbit the Sun', example: 'The Earth orbits the Sun in 365 days.', note: 'Gezegenlerin Güneş etrafındaki dönüş yolu.' },
    { id: 'g7-u10-w2', unitId: 'g7-u10', emoji: '🍎', en: 'gravity', pos: 'isim', syllables: 'grav-i-ty', tr: 'yerçekimi', chunk: 'zero gravity in space', example: 'There is no gravity in space, so astronauts float.', note: 'Newton\'ın elma hikâyesiyle eşleştir.' },
    { id: 'g7-u10-w3', unitId: 'g7-u10', emoji: '🪨', en: 'surface', pos: 'isim', syllables: 'sur-face', tr: 'yüzey', chunk: 'rocky surface of Mars', example: 'Mars is called the Red Planet because of its surface.', note: 'Gezegenin dış tabakası.' },
    { id: 'g7-u10-w4', unitId: 'g7-u10', emoji: '🛰️', en: 'satellite', pos: 'isim', syllables: 'sat-el-lite', tr: 'uydu', chunk: 'natural satellite', example: 'The Moon is the Earth\'s only natural satellite.', note: 'Hem doğal (Ay) hem yapay uydular için.' },
    { id: 'g7-u10-w5', unitId: 'g7-u10', emoji: '🚀', en: 'space shuttle', pos: 'isim', syllables: 'space · shut-tle', tr: 'uzay mekiği', chunk: 'launch a space shuttle', example: 'Astronauts travelled into space on a space shuttle.', note: 'Uzaya gidip gelen araç.' },
    { id: 'g7-u10-w6', unitId: 'g7-u10', emoji: '🔭', en: 'observe', pos: 'fiil', syllables: 'ob-serve', tr: 'gözlemlemek', chunk: 'observe the stars', example: 'Scientists observe distant planets with huge telescopes.', note: 'observation = gözlem.' },
    { id: 'g7-u10-w7', unitId: 'g7-u10', emoji: '🔵', en: 'dwarf planet', pos: 'isim', syllables: 'dwarf · plan-et', tr: 'cüce gezegen', chunk: 'Pluto is a dwarf planet', example: 'Scientists classified Pluto as a dwarf planet in 2006.', note: 'MEB 7. sınıf Planets ünitesinin banko sorusu!' },
    { id: 'g7-u10-w8', unitId: 'g7-u10', emoji: '🌌', en: 'solar system', pos: 'isim', syllables: 'so-lar · sys-tem', tr: 'güneş sistemi', chunk: 'eight planets in the solar system', example: 'Jupiter is the biggest planet in the solar system.', note: 'solar = güneşle ilgili.' }
  ],
  builders: [
    { id: 'g7-u1-b1', unitId: 'g7-u1', tr: 'En yakın arkadaşım dakik, cömert ve dışa dönüktür.', en: 'My best friend is punctual, generous and outgoing.', tip: 'Kişilik sıfatları "is" ile sıralanır.' },
    { id: 'g7-u1-b2', unitId: 'g7-u1', tr: 'Kız kardeşim benden daha inatçıdır.', en: 'My sister is more stubborn than me.', tip: 'Uzun sıfat → more stubborn than.' },
    { id: 'g7-u1-b3', unitId: 'g7-u1', tr: 'Yeni öğretmenin kişiliği nasıl?', en: 'What is your new teacher like?', tip: 'Kişilik sorusu: "What is ... like?"' },

    { id: 'g7-u2-b1', unitId: 'g7-u2', tr: 'Haftada iki kez okçuluk yaparım ve yüzmeye giderim.', en: 'I do archery and go swimming twice a week.', tip: 'do archery · go swimming.' },
    { id: 'g7-u2-b2', unitId: 'g7-u2', tr: 'Takımımız dün rakibi yendi ve madalya kazandı.', en: 'Our team beat the opponent and won a medal yesterday.', tip: 'beat opponent · win medal.' },
    { id: 'g7-u2-b3', unitId: 'g7-u2', tr: 'Spor yaparken koruyucu ekipman takmalısın.', en: 'You should wear protective equipment while doing sports.', tip: 'equipment sayılamaz (-s almaz).' },

    { id: 'g7-u3-b1', unitId: 'g7-u3', tr: 'Aziz Sancar 1969\'da İstanbul Üniversitesinden mezun oldu.', en: 'Aziz Sancar graduated from Istanbul University in 1969.', tip: 'graduated FROM.' },
    { id: 'g7-u3-b2', unitId: 'g7-u3', tr: 'Marie Curie radyumu keşfetti ve iki Nobel Ödülü kazandı.', en: 'Marie Curie discovered radium and won two Nobel awards.', tip: 'discover = keşfetmek, win → won.' },
    { id: 'g7-u3-b3', unitId: 'g7-u3', tr: 'O ne zaman Amerika\'ya taşındı?', en: 'When did he move to the USA?', tip: 'Did + V1 (move).' },

    { id: 'g7-u4-b1', unitId: 'g7-u4', tr: 'Yunuslar ve balinalar zeki memeli hayvanlardır.', en: 'Dolphins and whales are intelligent mammals.', tip: 'mammal = memeli.' },
    { id: 'g7-u4-b2', unitId: 'g7-u4', tr: 'Vahşi hayvanların doğal yaşam alanlarını yok etmemeliyiz.', en: 'We should not destroy the natural habitats of wild animals.', tip: 'shouldn\'t + V1.' },
    { id: 'g7-u4-b3', unitId: 'g7-u4', tr: 'Dinozorların nesli milyonlarca yıl önce tükendi.', en: 'Dinosaurs became extinct millions of years ago.', tip: 'become → became extinct.' },

    { id: 'g7-u5-b1', unitId: 'g7-u5', tr: 'Belgesel izlemeyi reklam izlemeye tercih ederim.', en: 'I prefer watching documentaries to watching commercials.', tip: 'prefer V-ing TO V-ing.' },
    { id: 'g7-u5-b2', unitId: 'g7-u5', tr: 'O bilgi yarışmalarını tercih eder çünkü bilgilendiricidirler.', en: 'She prefers quiz shows because they are informative.', tip: 'She prefers (-s!).' },
    { id: 'g7-u5-b3', unitId: 'g7-u5', tr: 'Bütün gün koltukta oturup ekran bağımlısı olma.', en: 'Do not be a couch potato all day.', tip: 'couch potato deyimi.' },

    { id: 'g7-u6-b1', unitId: 'g7-u6', tr: 'Parti için birkaç balon ve biraz portakal suyu aldık.', en: 'We bought a few balloons and a little orange juice for the party.', tip: 'a few (sayılabilir) · a little (sayılamaz).' },
    { id: 'g7-u6-b2', unitId: 'g7-u6', tr: 'Önce bir davetli listesi hazırlamalı ve hediyeleri paketlemeliyiz.', en: 'First we should prepare a guest list and wrap the presents.', tip: 'wrap presents.' },
    { id: 'g7-u6-b3', unitId: 'g7-u6', tr: 'Odayı renkli fenerlerle süsleyelim mi?', en: 'Why do not we decorate the room with colourful lanterns?', tip: 'Why don\'t we + V1?' },

    { id: 'g7-u7-b1', unitId: 'g7-u7', tr: 'Umarım gelecekte yurt dışında burs kazanırım.', en: 'I hope I will receive a scholarship abroad in the future.', tip: 'will + V1.' },
    { id: 'g7-u7-b2', unitId: 'g7-u7', tr: 'İnsanlar 2050 yılında muhtemelen uçan arabalar kullanacak.', en: 'People will probably use flying cars in 2050.', tip: 'will probably + V1.' },
    { id: 'g7-u7-b3', unitId: 'g7-u7', tr: 'Kesinlikle hayallerimden vazgeçmeyeceğim.', en: 'I definitely will not give up my dreams.', tip: 'definitely won\'t.' },

    { id: 'g7-u8-b1', unitId: 'g7-u8', tr: 'Modern tablolar görmek için sanat galerisine gittik.', en: 'We went to the art gallery to see modern paintings.', tip: 'Amaç bildirme: TO + V1.' },
    { id: 'g7-u8-b2', unitId: 'g7-u8', tr: 'Babam faturaları ödemek için belediyeye gitti.', en: 'My father went to the municipality to pay the bills.', tip: 'to pay the bills.' },
    { id: 'g7-u8-b3', unitId: 'g7-u8', tr: 'Taze sebze almak için manava gidebilirsin.', en: 'You can go to the greengrocer to buy fresh vegetables.', tip: 'greengrocer = manav.' },

    { id: 'g7-u9-b1', unitId: 'g7-u9', tr: 'Gezegenimizi kurtarmak için yenilenebilir enerji kullanmalıyız.', en: 'We must use renewable energy to save our planet.', tip: 'must + V1.' },
    { id: 'g7-u9-b2', unitId: 'g7-u9', tr: 'Egzoz gazları havayı kirletir, bu yüzden toplu taşıma kullanmalıyız.', en: 'Exhaust gases pollute the air, so we must use public transportation.', tip: 'so = bu yüzden.' },
    { id: 'g7-u9-b3', unitId: 'g7-u9', tr: 'Tarlalarda zararlı tarım ilaçları kullanmamalıyız.', en: 'We must not use harmful pesticides on farms.', tip: 'mustn\'t + V1.' },

    { id: 'g7-u10-b1', unitId: 'g7-u10', tr: 'Jüpiter güneş sistemimizdeki en büyük gezegendir.', en: 'Jupiter is the biggest planet in our solar system.', tip: 'Superlative = THE biggest.' },
    { id: 'g7-u10-b2', unitId: 'g7-u10', tr: 'Neptün Güneş\'e en uzak gezegendir.', en: 'Neptune is the farthest planet from the Sun.', tip: 'far → the farthest.' },
    { id: 'g7-u10-b3', unitId: 'g7-u10', tr: 'Ay, Dünya\'nın tek doğal uydusudur.', en: 'The Moon is the only natural satellite of the Earth.', tip: 'natural satellite.' }
  ],
  exercises: [
    { id: 'g7-u1-e1', unitId: 'g7-u1', prompt: 'What is your new classmate like? — ____.', options: ['He is punctual and generous', 'He has got curly hair', 'He is tall and slim', 'He likes swimming'], answer: 'He is punctual and generous', rule: '"What is he like?" dış görünüşü değil KİŞİLİĞİ sorar!' },
    { id: 'g7-u1-e2', unitId: 'g7-u1', prompt: 'Kerem never changes his mind. He is very ____.', options: ['stubborn', 'generous', 'clumsy', 'punctual'], answer: 'stubborn', rule: 'Fikrini hiç değiştirmeyen = "stubborn" (inatçı).' },
    { id: 'g7-u1-e3', unitId: 'g7-u1', prompt: 'My cousin is ____ than me; she makes friends everywhere.', options: ['more outgoing', 'outgoinger', 'most outgoing', 'outgoing'], answer: 'more outgoing', rule: 'Uzun sıfat → more outgoing than.' },

    { id: 'g7-u2-e1', unitId: 'g7-u2', prompt: 'My sister ____ gymnastics and ____ swimming every week.', options: ['does / goes', 'plays / goes', 'does / plays', 'goes / does'], answer: 'does / goes', rule: 'do gymnastics · go swimming!' },
    { id: 'g7-u2-e2', unitId: 'g7-u2', prompt: 'Neither team won! The score was 2–2, so it ended in a ____.', options: ['draw', 'medal', 'spectator', 'bow'], answer: 'draw', rule: 'Beraberlik = "draw".' },
    { id: 'g7-u2-e3', unitId: 'g7-u2', prompt: 'Our school team ____ the champions 3–1 yesterday!', options: ['beat', 'won', 'drew', 'scored'], answer: 'beat', rule: 'Rakibi yenmek = "beat"; maç/madalya kazanmak = "win".' },

    { id: 'g7-u3-e1', unitId: 'g7-u3', prompt: 'Alexander Graham Bell ____ the telephone in 1876.', options: ['invented', 'discovered', 'graduated', 'grew'], answer: 'invented', rule: 'Hiç olmayan bir cihaz yapmak = "invent".' },
    { id: 'g7-u3-e2', unitId: 'g7-u3', prompt: 'She graduated ____ Ankara University with honours.', options: ['from', 'to', 'at', 'in'], answer: 'from', rule: 'Mezun olmak = "graduate FROM".' },
    { id: 'g7-u3-e3', unitId: 'g7-u3', prompt: 'Where did Aziz Sancar ____ up? — In Mardin.', options: ['grow', 'grew', 'grown', 'growing'], answer: 'grow', rule: '"did" sorusunda ana fiil 1. haldedir (grow).' },

    { id: 'g7-u4-e1', unitId: 'g7-u4', prompt: 'Dinosaurs lived millions of years ago and became ____.', options: ['extinct', 'endangered', 'carnivore', 'mammals'], answer: 'extinct', rule: 'Nesli tamamen tükenen türler = "extinct".' },
    { id: 'g7-u4-e2', unitId: 'g7-u4', prompt: 'Giraffes only eat leaves and plants, so they are ____.', options: ['herbivores', 'carnivores', 'reptiles', 'hunters'], answer: 'herbivores', rule: 'Otçul = "herbivore".' },
    { id: 'g7-u4-e3', unitId: 'g7-u4', prompt: 'Whales and dolphins live in the ocean, and they are ____.', options: ['mammals', 'reptiles', 'birds', 'insects'], answer: 'mammals', rule: 'Balina ve yunuslar memelidir (mammals).' },

    { id: 'g7-u5-e1', unitId: 'g7-u5', prompt: 'I prefer documentaries ____ reality shows.', options: ['to', 'than', 'from', 'with'], answer: 'to', rule: '"prefer" daima "TO" ile kullanılır (asla "than" değil!).' },
    { id: 'g7-u5-e2', unitId: 'g7-u5', prompt: 'She prefers ____ quiz shows to ____ gossip programmes.', options: ['watching / watching', 'watch / watch', 'to watch / watching', 'watches / watch'], answer: 'watching / watching', rule: '"prefer V-ing to V-ing" kalıbı.' },
    { id: 'g7-u5-e3', unitId: 'g7-u5', prompt: 'Someone who sits on the sofa and watches TV all day is a ____.', options: ['couch potato', 'spectator', 'host', 'candidate'], answer: 'couch potato', rule: 'Ekran bağımlısı = "couch potato".' },

    { id: 'g7-u6-e1', unitId: 'g7-u6', prompt: 'We only need ____ balloons and ____ orange juice.', options: ['a few / a little', 'a little / a few', 'a few / a few', 'a little / a little'], answer: 'a few / a little', rule: 'balloons (sayılabilir → a few), orange juice (sayılamaz → a little).' },
    { id: 'g7-u6-e2', unitId: 'g7-u6', prompt: 'Let us ____ the birthday presents with colourful paper!', options: ['wrap', 'orbit', 'hunt', 'beat'], answer: 'wrap', rule: 'Hediye paketlemek = "wrap presents".' },
    { id: 'g7-u6-e3', unitId: 'g7-u6', prompt: 'Which word means "drinks" at a party?', options: ['beverages', 'guests', 'candles', 'bills'], answer: 'beverages', rule: 'İçecekler = "beverages".' },

    { id: 'g7-u7-e1', unitId: 'g7-u7', prompt: 'I hope I ____ a scholarship to study engineering abroad.', options: ['will receive', 'will to receive', 'receiving', 'am receive'], answer: 'will receive', rule: '"will + yalın fiil" (arada "to" olmaz).' },
    { id: 'g7-u7-e2', unitId: 'g7-u7', prompt: 'Hangi cümlede "definitely" DOĞRU yere konmuştur?', options: ['I definitely won\'t forget my friends.', 'I won\'t definitely forget my friends.', 'Definitely I am not will forget.', 'I will not to forget definitely.'], answer: 'I definitely won\'t forget my friends.', rule: 'Olumsuzda "definitely" zarfı "won\'t"tan ÖNCE gelir!' },
    { id: 'g7-u7-e3', unitId: 'g7-u7', prompt: 'She wants to study ____ in Germany after high school.', options: ['abroad', 'to abroad', 'in abroad', 'at abroad'], answer: 'abroad', rule: '"abroad" önüne edat (to/in) almaz.' },

    { id: 'g7-u8-e1', unitId: 'g7-u8', prompt: 'I went to the greengrocer ____ some fresh apples.', options: ['to buy', 'for buy', 'to bought', 'buying'], answer: 'to buy', rule: 'Amaç bildirme ("...mak için") = "to + V1"!' },
    { id: 'g7-u8-e2', unitId: 'g7-u8', prompt: 'Where can you go to see modern paintings and sculptures?', options: ['To an art gallery', 'To a chemist\'s', 'To a greengrocer', 'To a fire station'], answer: 'To an art gallery', rule: 'Sanat galerisi = "art gallery".' },
    { id: 'g7-u8-e3', unitId: 'g7-u8', prompt: 'My mother went to the ____ to get painkillers.', options: ['chemist\'s', 'municipality', 'amusement park', 'bakery'], answer: 'chemist\'s', rule: 'Eczane = "chemist\'s / pharmacy".' },

    { id: 'g7-u9-e1', unitId: 'g7-u9', prompt: 'Exhaust gases pollute the air, ____ we must use public transport.', options: ['so', 'because', 'but', 'or'], answer: 'so', rule: 'Sonuç/çözüm cümlesi "so" (bu yüzden) ile bağlanır.' },
    { id: 'g7-u9-e2', unitId: 'g7-u9', prompt: 'Cutting down too many trees in a forest is called ____.', options: ['deforestation', 'gravity', 'scholarship', 'burglary'], answer: 'deforestation', rule: 'Ormansızlaşma = "deforestation".' },
    { id: 'g7-u9-e3', unitId: 'g7-u9', prompt: 'Solar energy and wind energy are types of ____ energy.', options: ['renewable', 'extinct', 'clumsy', 'nonsensical'], answer: 'renewable', rule: 'Yenilenebilir enerji = "renewable energy".' },

    { id: 'g7-u10-e1', unitId: 'g7-u10', prompt: 'Jupiter is ____ planet in the solar system.', options: ['the biggest', 'biggest', 'bigger than', 'the most big'], answer: 'the biggest', rule: 'Superlative yapısında "THE" + kısa sıfat + "-est"!' },
    { id: 'g7-u10-e2', unitId: 'g7-u10', prompt: 'Neptune is ____ planet from the Sun.', options: ['the farthest', 'farther than', 'the most far', 'farthest'], answer: 'the farthest', rule: 'far → the farthest.' },
    { id: 'g7-u10-e3', unitId: 'g7-u10', prompt: 'Astronauts float in space because there is zero ____.', options: ['gravity', 'orbit', 'surface', 'pesticide'], answer: 'gravity', rule: 'Yerçekimi = "gravity".' }
  ],
  roleplays: [
    { id: 'g7-u1-r1', unitId: 'g7-u1', emoji: '🎭', title: 'Yeni Sınıf Arkadaşı Tanıtımı', teacherRole: 'Okula yeni gelen öğrencinin ablasısın/abisisin. Öğrenci 3 "like" sorusunu doğru kurdukça bilgi ver.', studentRole: '"What does he look like? / What is he like? / What does he like?" sorularıyla profil çıkar ve kıyasla.', starters: ['What does he look like?', 'What is he like?', 'He is more punctual and outgoing than me!'], questions: ['Is he stubborn or thoughtful?', 'Who is taller in your family?'] },
    { id: 'g7-u2-r1', unitId: 'g7-u2', emoji: '🏅', title: 'Millî Sporcu Basın Toplantısı', teacherRole: 'Spor muhabirisin. Antrenman sıklığı, ekipmanlar ve son maç skoru hakkında sorular sor.', studentRole: 'Olimpiyat sporcususun! play / go / do ve beat / win kullanarak yanıtla.', starters: ['I do archery five times a week.', 'You need a bow and arrows.', 'We beat our opponent and won a gold medal!'], questions: ['Did the match ever end in a draw?', 'How many spectators watched the final?'] },
    { id: 'g7-u3-r1', unitId: 'g7-u3', emoji: '📜', title: 'Zaman Makinesi: Bilim İnsanı Röportajı', teacherRole: 'Ünlü bir bilim insanı (Aziz Sancar veya Marie Curie) rolündesin; öğrencinin Past Simple sorularını yanıtla.', studentRole: 'Muhabirsin! "Where were you born? When did you graduate? What did you discover?" sorularıyla röportaj yap.', starters: ['When were you born?', 'Which university did you graduate from?', 'Did you invent or discover it?'], questions: ['When did you win the Nobel award?', 'Why did you move abroad?'] },
    { id: 'g7-u4-r1', unitId: 'g7-u4', emoji: '🦁', title: 'Yaban Hayatı Belgeseli', teacherRole: 'Belgesel yönetmenisin. Öğrenciden nesli tehlikedeki bir hayvanı anlatmasını iste.', studentRole: 'Sunucusun! Hayvanın sınıfını, habitatını, beslenmesini ve koruma yolunu 4 cümlede sun.', starters: ['Giant pandas are endangered mammals.', 'They are herbivores and eat bamboo.', 'We shouldn\'t destroy their natural habitats.'], questions: ['What is the difference between endangered and extinct?', 'Why do people hunt wild animals?'] },
    { id: 'g7-u5-r1', unitId: 'g7-u5', emoji: '📺', title: 'Ailede Akşam Kumanda Seçimi', teacherRole: 'Sadece pembe dizi veya reality show izlemek isteyen kardeşsin!', studentRole: '"prefer ... to ..." kullanarak belgesel veya bilgi yarışması izlemek için ikna edici 3 neden sun.', starters: ['I prefer watching documentaries to reality shows.', 'Quiz shows are more informative and amusing.', 'Let us not be couch potatoes!'], questions: ['Why do you find gossip shows nonsensical?', 'How many hours of TV do you watch?'] },
    { id: 'g7-u6-r1', unitId: 'g7-u6', emoji: '🎊', title: 'Sürpriz Parti Planlama Komitesi', teacherRole: 'Parti ortağın! Eksik malzemeleri sor ("How many balloons? How much juice?").', studentRole: 'a few / a little / a lot of ile listeyi kontrol et ve "Why don\'t we...?" ile görev dağılımı yap.', starters: ['We need a few balloons and a lot of snacks.', 'There is only a little lemonade left.', 'Why don\'t we wrap the presents now?'], questions: ['Who will write the invitation cards?', 'Is the guest list ready?'] },
    { id: 'g7-u7-r1', unitId: 'g7-u7', emoji: '🔮', title: '2045 Yılından Canlı Bağlantı', teacherRole: 'Gelecek bilimci / fütürologsun. Öğrenciye 2045\'te kendi hayatı ve dünya hakkında tahminler sor.', studentRole: 'will / won\'t, definitely ve probably ile 4 tahmin paylaş.', starters: ['I hope I will receive a scholarship abroad.', 'Robots will probably help doctors.', 'I definitely won\'t give up my career dreams!'], questions: ['Will students still go to physical schools?', 'Will the world be more peaceful?'] },
    { id: 'g7-u8-r1', unitId: 'g7-u8', emoji: '🏛️', title: 'Şehirde Yoğun Cumartesi', teacherRole: 'Arkadaşın! "You look tired! Where did you go today and why?" diye sor.', studentRole: 'Şehirde gittiğin 3 farklı kamu binasını "to + V1" amaç yapısıyla anlat.', starters: ['First, I went to the greengrocer to buy vegetables.', 'Then, I visited the art gallery to see paintings.', 'Finally, I went to the chemist\'s to buy medicine.'], questions: ['Why did your dad go to the municipality?', 'Where can we go to have fun?'] },
    { id: 'g7-u9-r1', unitId: 'g7-u9', emoji: '🌱', title: 'Gençlik İklim Zirvesi', teacherRole: 'Zirve başkanısın. Çevre sorunlarına somut çözümler bekliyorsun.', studentRole: 'deforestation, renewable energy ve must/mustn\'t + so/because kullanarak 4 çözüm sun.', starters: ['Exhaust gases pollute the air, so we must use public transport.', 'We must switch to renewable solar energy.', 'We mustn\'t use harmful pesticides.'], questions: ['Why is deforestation so dangerous?', 'What action can students take today?'] },
    { id: 'g7-u10-r1', unitId: 'g7-u10', emoji: '🪐', title: 'Uzay Mühendisi Brifingi', teacherRole: 'Uzay ajansı direktörüsün. Öğrenciden Güneş Sistemindeki rekor gezegenleri raporlamasını iste.', studentRole: 'Superlatives ("the biggest, the closest, the farthest") kullanarak 4 uzay gerçeği sun.', starters: ['Jupiter is the biggest planet in the solar system.', 'Mercury is the closest to the Sun.', 'Pluto is a dwarf planet, and the Moon is our satellite.'], questions: ['Why do astronauts float in space?', 'Which planet is the most interesting to observe?'] }
  ],
  spinnerPrompts: [
    '🎭 "What does he look like?" ile "What is he like?" arasındaki farkı 2 örnekle açıkla!',
    '🏅 PLAY, GO ve DO fiilleriyle 1\'er spor söyle!',
    '📜 "invent" ile "discover" farkını 2 ünlü bilim insanıyla örneklendir!',
    '🦁 "endangered" ve "extinct" için 1\'er hayvan örneği ver ve 1 koruma tavsiyesi söyle!',
    '📺 "prefer ... to ..." kalıbıyla 2 TV/hobi tercihini anlat!',
    '🎊 "a few" ve "a little" kullanarak parti alışveriş listenden 2 cümle kur!',
    '🔮 2045 yılı için 1 "will definitely" ve 1 "definitely won\'t" tahmini yap!',
    '🏛️ "to + V1" amaç kalıbıyla dün gittiğin (veya gideceğin) 2 kamu binasını anlat!',
    '🌱 "so" veya "because" kullanarak 1 çevre sorunu ve çözümünü birleştir!',
    '🪐 Güneş Sistemi hakkında 2 Superlative ("the -est / the most") gerçeği söyle!',
    '🧠 3 kişilik sıfatı (punctual, stubborn, generous) seç ve ne anlama geldiklerini İngilizce tarif et!',
    '🚀 Astronot olsan uzay mekiğiyle ilk hangi gezegeni gözlemlemek (observe) isterdin? Neden?'
  ]
};
