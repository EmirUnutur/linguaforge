/**
 * Öğretmen Alanı — 5–6. Sınıf (Ortaokul Başlangıç · A1 → A2)
 * MEB Türkiye Yüzyılı Maarif Modeli + Cambridge Movers uyumlu birebir ders içeriği.
 */

export const MIDDLE_A2_DATA = {
  id: 'grade-5-6',
  shortLabel: '5–6. Sınıf',
  title: '5–6. Sınıf · Ortaokul (A1–A2)',
  cefr: 'A2',
  subtitle: 'MEB Maarif Modeli & Cambridge Movers · Günlük rutinler, yön tarifi, sağlık ve zaman yapıları',
  colorClass: 'level-B2',
  units: [
    {
      id: 'm-u1',
      number: 1,
      title: 'Daily Routines & School Timetable',
      trTitle: 'Günlük Rutinler & Saatler',
      emoji: '⏰',
      objectives: [
        'Saatleri tam/buçuk/çeyrek olarak söyleme (half past, quarter past/to)',
        'Simple Present Tense ile günlük rutin anlatma (I get up / She gets up)',
        'Sıklık zarflarını (always, usually, often, sometimes, never) doğru yerde kullanma'
      ],
      warmup: 'Öğrenciye sor: "What time do you usually wake up on weekdays vs. on Sunday?"',
      grammarBoard: {
        title: 'Tahta Özeti: Simple Present Tense (Geniş Zaman)',
        formulas: [
          { pattern: 'I / You / We / They + V1', example: 'I brush my teeth at quarter past seven.' },
          { pattern: 'He / She / It + V-s / -es', example: 'She watches cartoons and does her homework.' },
          { pattern: 'Do / Does + özne + V1?', example: 'Does he play chess? — Yes, he does. / No, he doesn\'t.' }
        ],
        tip: 'Soru ve olumsuzda "does / doesn\'t" geldiği anda fiildeki "-s" düşer ("Does she plays?" ❌ → "Does she play?" ✅).'
      },
      lessonFlow: [
        '0–5 dk: Isınma — "Hafta içi vs. Hafta sonu" uyanma saati karşılaştırması',
        '5–15 dk: Canlı Kartlar — Rutin fiilleri (wake up, get dressed, arrive, attend clubs)',
        '15–25 dk: Tahta — He/She "-s" kuralı ve "Do/Does" dönüşümü',
        '25–40 dk: Cümle Kurma + Kutu Açma Oyunu (saat ve rutin soruları)',
        '40–45 dk: Kapanış — Öğrencinin kendi tipik Salı gününü 4 cümleyle özetlemesi'
      ]
    },
    {
      id: 'm-u2',
      number: 2,
      title: 'My Town & Giving Directions',
      trTitle: 'Şehrim & Yön Tarifi',
      emoji: '🗺️',
      objectives: [
        'Şehirdeki mekânları tanıma (bakery, pharmacy, post office, library, stationery)',
        'Yer bildiren edatları kullanma (opposite, between, next to, behind, in front of)',
        'Kibarca adres sorma ve yön tarif etme (Go straight ahead, Turn left/right, Take the second left)'
      ],
      warmup: '"Evinin hemen yanında ve karşısında neler var?" Türkçe düşündür, ardından "next to / opposite" ile İngilizceye çevirt.',
      grammarBoard: {
        title: 'Tahta Özeti: Adres Sorma & Tarif Etme',
        formulas: [
          { pattern: 'Excuse me, how can I get to the + yer?', example: 'Excuse me, how can I get to the pharmacy?' },
          { pattern: 'Go straight ahead + Turn left / right', example: 'Go straight ahead and turn right into Park Street.' },
          { pattern: 'It is + opposite / between A and B', example: 'The bakery is between the bank and the café.' }
        ],
        tip: '"Between" daima 2 şey arasındadır (between X and Y). "Opposite" ise caddenin karşısındadır.'
      },
      lessonFlow: [
        '0–5 dk: Isınma — Mahallendeki 3 dükkanı sayma',
        '5–15 dk: Canlı Kartlar — Şehir mekânları ve yön ifadeleri',
        '15–25 dk: Tahta — Hayali 4 sokaklık kroki üzerinde yön tarif pratiği',
        '25–40 dk: Rol Yapma ("Şehirde Kaybolan Turist") + Cümle Kurma',
        '40–45 dk: Kapanış — Okuldan eve giden yolu 3 İngilizce adımla tarif etme'
      ]
    },
    {
      id: 'm-u3',
      number: 3,
      title: 'Health & Giving Advice (Should)',
      trTitle: 'Sağlık & Tavsiye Verme',
      emoji: '🩺',
      objectives: [
        'Yaygın rahatsızlıkları ifade etme (headache, sore throat, fever, toothache, stomachache)',
        '"What\'s the matter with you?" sorusuna "I have a..." ile cevap verme',
        '"should / shouldn\'t" ile mantıklı sağlık tavsiyeleri sunma'
      ],
      warmup: 'Hızlı eşleştirme: Öğretmen "My tooth hurts!" der, öğrenci tek kelimeyle "toothache!" diye yapıştırır.',
      grammarBoard: {
        title: 'Tahta Özeti: Should / Shouldn\'t (Tavsiye)',
        formulas: [
          { pattern: 'Özne + should + V1 (yapmalısın)', example: 'You should drink warm mint and lemon tea.' },
          { pattern: 'Özne + shouldn\'t + V1 (yapmamalısın)', example: 'You shouldn\'t drink cold water with a sore throat.' },
          { pattern: 'What is the matter with + kişi?', example: 'What\'s the matter with Ali? — He has a fever.' }
        ],
        tip: '"Should" sonrası fiil "to" almaz ve yalın kalır ("should to rest" ❌ → "should rest" ✅).'
      },
      lessonFlow: [
        '0–5 dk: Isınma — Rahatsızlık tahmin oyunu',
        '5–15 dk: Canlı Kartlar — Sağlık kelimeleri & tedavi ifadeleri',
        '15–25 dk: Tahta — "should / shouldn\'t" ile 4 durum için tavsiye üretme',
        '25–40 dk: Rol Yapma ("Doktor & Hasta") + Kutu Açma Oyunu',
        '40–45 dk: Kapanış — "Sağlıklı kalmak için 3 kural" mini konuşması'
      ]
    },
    {
      id: 'm-u4',
      number: 4,
      title: 'Nature, Wild Animals & Holidays',
      trTitle: 'Doğa, Hayvanlar & Tatil Planları',
      emoji: '🌍',
      objectives: [
        'Şimdiki zaman (Present Continuous) ile doğadaki anlık eylemleri anlatma',
        'Vahşi hayvanlar, yaşam alanları (habitats) ve koruma bilinci',
        '"be going to" ile yakın gelecek tatil planlarını konuşma'
      ],
      warmup: 'Öğrenciye sor: "If you could visit a rainforest or a snowy mountain this summer, which one would you choose?"',
      grammarBoard: {
        title: 'Tahta Özeti: Şimdiki Zaman vs. Gelecek Planı (going to)',
        formulas: [
          { pattern: 'am / is / are + V-ing (şu an)', example: 'The vet is examining the injured puppy right now.' },
          { pattern: 'am / is / are + going to + V1 (plan)', example: 'We are going to camp near the lake next weekend.' },
          { pattern: 'Must / Should (doğayı koruma)', example: 'We should protect wild habitats and recycle plastic.' }
        ],
        tip: '"Right now / at the moment" → Present Continuous; "next summer / tomorrow" planı → be going to!'
      },
      lessonFlow: [
        '0–5 dk: Isınma — "Orman mı, Deniz mi?" tercihi',
        '5–15 dk: Canlı Kartlar — Doğa, barınak ve tatil etkinlikleri',
        '15–25 dk: Tahta — "is + V-ing" vs. "is going to + V1" farkı',
        '25–40 dk: Cümle Kurma + "Hayvan Barınağı Gönüllüsü" rol yapma',
        '40–45 dk: Kapanış — Önümüzdeki hafta sonu planını 3 cümleyle anlatma'
      ]
    }
  ],

  flashcards: [
    // Unit 1 (8)
    { id: 'mf-01', unitId: 'm-u1', emoji: '🌅', tr: 'uyanmak', en: 'wake up', example: 'I usually wake up at seven o\'clock.', note: '"Get up" yataktan kalkmak, "wake up" gözünü açıp uyanmaktır.' },
    { id: 'mf-02', unitId: 'm-u1', emoji: '🪥', tr: 'dişlerini fırçalamak', en: 'brush teeth', example: 'She brushes her teeth twice a day.', note: 'He/She öznelerinde "brushes" (-es) alır.' },
    { id: 'mf-03', unitId: 'm-u1', emoji: '🚌', tr: 'okula varmak', en: 'arrive at school', example: 'We arrive at school at quarter past eight.', note: 'Okul/istasyon gibi noktalar için "arrive AT".' },
    { id: 'mf-04', unitId: 'm-u1', emoji: '🕢', tr: 'yedi buçuk', en: 'half past seven', example: 'The school bus comes at half past seven.', note: 'Buçuk = half past + saat.' },
    { id: 'mf-05', unitId: 'm-u1', emoji: '🕒', tr: 'üçe çeyrek kala', en: 'quarter to three', example: 'Our science lesson starts at quarter to three.', note: 'Kala = to, geçe = past.' },
    { id: 'mf-06', unitId: 'm-u1', emoji: '♟️', tr: 'satranç kulübüne katılmak', en: 'attend the chess club', example: 'On Thursdays, I attend the chess club.', note: 'Günlerden önce daima "on" gelir (on Thursdays).' },
    { id: 'mf-07', unitId: 'm-u1', emoji: '🗓️', tr: 'ders programı', en: 'timetable', example: 'We have double English on Tuesday\'s timetable.', note: 'Amerikan İngilizcesinde "schedule" da kullanılır.' },
    { id: 'mf-08', unitId: 'm-u1', emoji: '📝', tr: 'ödev yapmak', en: 'do homework', example: 'He always does his homework before dinner.', note: '"Make homework" değil, daima "do homework"!' },
    // Unit 2 (8)
    { id: 'mf-09', unitId: 'm-u2', emoji: '💊', tr: 'eczane', en: 'pharmacy / chemist\'s', example: 'The pharmacy is next to the hospital.', note: 'MEB 5. sınıfta ikisi de geçer.' },
    { id: 'mf-10', unitId: 'm-u2', emoji: '🥐', tr: 'fırın / pastane', en: 'bakery', example: 'We buy fresh bread from the bakery every morning.', note: 'Bake (fırınlamak) fiilinden türer.' },
    { id: 'mf-11', unitId: 'm-u2', emoji: '📎', tr: 'kırtasiye', en: 'stationery', example: 'Go to the stationery to buy colored pencils.', note: 'Yazımına dikkat: station-E-ry.' },
    { id: 'mf-12', unitId: 'm-u2', emoji: '⬆️', tr: 'dümdüz git', en: 'go straight ahead', example: 'Go straight ahead and pass the park.', note: 'Yön tarifinin 1 numaralı kalıbı.' },
    { id: 'mf-13', unitId: 'm-u2', emoji: '⬅️', tr: 'sola dön', en: 'turn left', example: 'Turn left at the traffic lights.', note: 'Sağa dön: turn right.' },
    { id: 'mf-14', unitId: 'm-u2', emoji: '↔️', tr: 'karşısında', en: 'opposite', example: 'The cinema is opposite the library.', note: 'Caddenin/sokağın tam karşısında.' },
    { id: 'mf-15', unitId: 'm-u2', emoji: '🥪', tr: 'arasında (iki yerin)', en: 'between', example: 'The bank is between the café and the post office.', note: 'Daima "between A and B" şeklinde kullanılır.' },
    { id: 'mf-16', unitId: 'm-u2', emoji: '📮', tr: 'postane', en: 'post office', example: 'How can I get to the post office?', note: '"Excuse me, where is the post office?"' },
    // Unit 3 (8)
    { id: 'mf-17', unitId: 'm-u3', emoji: '🤒', tr: 'ateşi olmak', en: 'have a fever', example: 'She has a high fever, so she should stay in bed.', note: '"High fever" = yüksek ateş.' },
    { id: 'mf-18', unitId: 'm-u3', emoji: '😷', tr: 'boğaz ağrısı', en: 'sore throat', example: 'He has a sore throat and shouldn\'t drink cold water.', note: 'Ağrıyan boğaz için "ache" değil "sore throat"!' },
    { id: 'mf-19', unitId: 'm-u3', emoji: '🤕', tr: 'baş ağrısı', en: 'headache', example: 'I have a terrible headache; I need some rest.', note: 'Toothache (diş), stomachache (karın), earache (kulak).' },
    { id: 'mf-20', unitId: 'm-u3', emoji: '🦷', tr: 'diş hekimi', en: 'dentist', example: 'If you have a toothache, you should see a dentist.', note: '"See a doctor / dentist" = doktora görünmek.' },
    { id: 'mf-21', unitId: 'm-u3', emoji: '🤧', tr: 'hapşırmak / mendil', en: 'sneeze / tissue', example: 'Bless you! Here is a clean tissue.', note: 'Hapşırana "Bless you!" denir.' },
    { id: 'mf-22', unitId: 'm-u3', emoji: '🍯', tr: 'ılık çay', en: 'warm herbal tea', example: 'You should drink warm herbal tea with honey.', note: 'Should + yalın fiil pratiği.' },
    { id: 'mf-23', unitId: 'm-u3', emoji: '🛏️', tr: 'dinlenmek', en: 'take a rest', example: 'You look pale; you should take a rest.', note: '"Have a rest" veya "rest" de doğrudur.' },
    { id: 'mf-24', unitId: 'm-u3', emoji: '💊', tr: 'ilaç almak', en: 'take medicine', example: 'Take your medicine on time and get well soon!', note: 'İlaç içmek için "drink" değil "take medicine"!' },
    // Unit 4 (8)
    { id: 'mf-25', unitId: 'm-u4', emoji: '🐾', tr: 'hayvan barınağı', en: 'animal shelter', example: 'The kids are visiting the animal shelter today.', note: '5. sınıf MEB klasik ünite kelimesi.' },
    { id: 'mf-26', unitId: 'm-u4', emoji: '🩺', tr: 'muayene etmek', en: 'examine', example: 'The vet is examining the little kitten right now.', note: 'Veteriner = vet.' },
    { id: 'mf-27', unitId: 'm-u4', emoji: '🐶', tr: 'sahiplenmek', en: 'adopt a pet', example: 'We are going to adopt a puppy from the shelter.', note: 'Satın almak yerine sahiplenmek: adopt!' },
    { id: 'mf-28', unitId: 'm-u4', emoji: '🌲', tr: 'yaşam alanı', en: 'habitat', example: 'Forests are the natural habitat of owls and deer.', note: 'Doğa ve çevre ünitesi anahtar kelimesi.' },
    { id: 'mf-29', unitId: 'm-u4', emoji: '⛺', tr: 'çadır kurmak', en: 'pitch a tent', example: 'My dad is going to pitch a tent near the river.', note: '"Go camping" ile birlikte kullanılır.' },
    { id: 'mf-30', unitId: 'm-u4', emoji: '🥾', tr: 'doğa yürüyüşü yapmak', en: 'go hiking', example: 'We love going hiking in the mountains.', note: 'Spor/aktivitelerde go + V-ing (go hiking, go swimming).' },
    { id: 'mf-31', unitId: 'm-u4', emoji: '♻️', tr: 'geri dönüştürmek', en: 'recycle', example: 'Everyone should recycle paper, glass, and plastic.', note: 'Çevre bilinci cümlelerinde vazgeçilmez.' },
    { id: 'mf-32', unitId: 'm-u4', emoji: '🦒', tr: 'vahşi yaşam', en: 'wildlife', example: 'National parks help protect wildlife.', note: 'Tek kelime olarak yazılır: wildlife.' }
  ],

  builders: [
    { id: 'mb-01', unitId: 'm-u1', tr: 'O her sabah saat yedi buçukta uyanır.', en: 'She wakes up at half past seven every morning.', tip: 'She öznesinde fiil -s alır: wakes up. Saatlerde "at" kullanılır.' },
    { id: 'mb-02', unitId: 'm-u1', tr: 'Salı günleri okuldan sonra satranç kulübüne katılırım.', en: 'I attend the chess club after school on Tuesdays.', tip: 'Günlerin önüne daima "on" gelir.' },
    { id: 'mb-03', unitId: 'm-u1', tr: 'Kardeşin akşam yemeğinden önce ödevini yapar mı?', en: 'Does your brother do his homework before dinner?', tip: '"Does" başta olduğu için fiil yalın "do" olarak kalır!' },
    { id: 'mb-04', unitId: 'm-u2', tr: 'Affedersiniz, eczaneye nasıl gidebilirim?', en: 'Excuse me how can I get to the pharmacy?', tip: 'Standart yön sorma kalıbı: How can I get to...?' },
    { id: 'mb-05', unitId: 'm-u2', tr: 'Dümdüz git ve kütüphaneden sola dön.', en: 'Go straight ahead and turn left at the library.', tip: 'İki yön talimatını "and" ile bağla.' },
    { id: 'mb-06', unitId: 'm-u2', tr: 'Fırın, banka ile kırtasiyenin arasında.', en: 'The bakery is between the bank and the stationery.', tip: '"Between A and B" dizilimini koru.' },
    { id: 'mb-07', unitId: 'm-u3', tr: 'Boğazın ağrıyorsa soğuk su içmemelisin.', en: 'You should not drink cold water with a sore throat.', tip: 'Olumsuz tavsiye: should not + yalın fiil.' },
    { id: 'mb-08', unitId: 'm-u3', tr: 'Dişin ağrıyorsa bir diş hekimine görünmelisin.', en: 'You should see a dentist for your toothache.', tip: 'Doktora görünmek: see a dentist / doctor.' },
    { id: 'mb-09', unitId: 'm-u3', tr: 'Ilık çay içmeli ve yatakta dinlenmelisin.', en: 'You should drink warm tea and stay in bed.', tip: 'Tek "should" iki fiili de bağlar.' },
    { id: 'mb-10', unitId: 'm-u4', tr: 'Veteriner şu anda küçük kediyi muayene ediyor.', en: 'The vet is examining the little cat right now.', tip: 'Şu an olan eylem: is + V-ing.' },
    { id: 'mb-11', unitId: 'm-u4', tr: 'Gelecek hafta sonu göl kenarında kamp yapacağız.', en: 'We are going to go camping near the lake next weekend.', tip: 'Planlı gelecek: are going to + V1.' },
    { id: 'mb-12', unitId: 'm-u4', tr: 'Vahşi yaşamı korumak için plastiği geri dönüştürmeliyiz.', en: 'We should recycle plastic to protect wildlife.', tip: 'Amaç bildirmek için "to + fiil" (to protect) kullanılır.' }
  ],

  exercises: [
    { id: 'me-01', unitId: 'm-u1', prompt: 'Ali usually ___ his teeth and gets dressed at 7:15.', options: ['brush', 'brushes', 'brushing', 'brushed'], answer: 'brushes', rule: 'Geniş zamanda He/She/Ali öznesiyle fiil "-s/-es" alır: brushes.' },
    { id: 'me-02', unitId: 'm-u1', prompt: '___ your sister play volleyball on Fridays?', options: ['Do', 'Is', 'Does', 'Are'], answer: 'Does', rule: 'Tekil öznede geniş zaman sorusu "Does" ile kurulur.' },
    { id: 'me-03', unitId: 'm-u1', prompt: 'Our math class starts ___ quarter to ten.', options: ['in', 'on', 'at', 'under'], answer: 'at', rule: 'Saatlerin önünde her zaman "at" edatı kullanılır.' },
    { id: 'me-04', unitId: 'm-u2', prompt: 'Go straight ahead and ___ right into Oak Street.', options: ['turn', 'between', 'opposite', 'arrive'], answer: 'turn', rule: 'Sağa dönmek = turn right.' },
    { id: 'me-05', unitId: 'm-u2', prompt: 'The post office is ___ the bank and the café.', options: ['next', 'opposite', 'between', 'behind'], answer: 'between', rule: 'İki yerin ortasında olduğu için "between ... and ..." kullanılır.' },
    { id: 'me-06', unitId: 'm-u2', prompt: 'Excuse me, how can I ___ to the city library?', options: ['go', 'get', 'arrive', 'stay'], answer: 'get', rule: 'Klasik adres sorma kalıbı: "How can I get to...?"' },
    { id: 'me-07', unitId: 'm-u3', prompt: 'Zeynep has a bad cough. She ___ eat ice cream.', options: ['should', 'shouldn\'t', 'can', 'is'], answer: 'shouldn\'t', rule: 'Öksürük varken dondurma yememeli → "shouldn\'t".' },
    { id: 'me-08', unitId: 'm-u3', prompt: 'Doctor: "___ is the matter with you?" — Patient: "I have a fever."', options: ['Where', 'Who', 'What', 'When'], answer: 'What', rule: 'Neyin var? = What is the matter with you?' },
    { id: 'me-09', unitId: 'm-u3', prompt: 'You should ___ your medicine after breakfast.', options: ['drink', 'make', 'take', 'do'], answer: 'take', rule: 'İlaç almak İngilizcede "take medicine" kalıbıyla söylenir.' },
    { id: 'me-10', unitId: 'm-u4', prompt: 'Look! The volunteers ___ the puppies at the shelter right now.', options: ['feed', 'are feeding', 'fed', 'feeds'], answer: 'are feeding', rule: '"Look!" ve "right now" şu anı gösterdiği için Present Continuous (are feeding) seçilir.' },
    { id: 'me-11', unitId: 'm-u4', prompt: 'Next month, my family ___ visit Cappadocia.', options: ['is going to', 'going to', 'are', 'were'], answer: 'is going to', rule: 'Planlanmış gelecek: "my family (tekil) + is going to + V1".' },
    { id: 'me-12', unitId: 'm-u4', prompt: 'Let\'s ___ a puppy from the animal shelter instead of buying one.', options: ['pitch', 'adopt', 'examine', 'turn'], answer: 'adopt', rule: 'Barınaktan hayvan sahiplenmek = adopt.' }
  ],

  roleplays: [
    {
      id: 'mr-01',
      unitId: 'm-u1',
      title: 'Okul Muhabiri Röportajı',
      emoji: '🎤',
      teacherRole: 'Okul gazetesinin muhabirisin. Öğrencinin sabah rutinini ve en sevdiği kulübü sor.',
      studentRole: 'Röportaj yapılan öğrencisin! Saatleri ve "always / usually / never" kelimelerini kullanarak cevapla.',
      starters: ['I usually wake up at...', 'At half past..., I...', 'On Wednesdays, I attend...', 'I never... before school.'],
      questions: ['What time does your first lesson start?', 'What do you do right after school?', 'What is your favorite day of the week and why?']
    },
    {
      id: 'mr-02',
      unitId: 'm-u2',
      title: 'Şehirde Kaybolan Turist',
      emoji: '🧭',
      teacherRole: 'Şehre ilk kez gelen turistsin. Fırını, eczaneyi ve müzeyi arıyorsun.',
      studentRole: 'Yardımsever bir şehir sakini ol! Turiste 2–3 adımla yol tarif et.',
      starters: ['Sure! Go straight ahead.', 'Turn left/right at the...', 'It is opposite the...', 'You can\'t miss it!'],
      questions: ['Excuse me, is the museum far from here?', 'Where is the nearest bakery?', 'Is there a park near the library?']
    },
    {
      id: 'mr-03',
      unitId: 'm-u3',
      title: 'Doktor & Hasta Kliniği',
      emoji: '🏥',
      teacherRole: 'Hastasın! 2 farklı şikayet söyle (ör. "I have a fever and a sore throat").',
      studentRole: 'Doktorsun! "What\'s the matter?" diye sor, ardından 2 "should" ve 1 "shouldn\'t" tavsiyesi ver!',
      starters: ['Hello! What is the matter with you?', 'You should drink/take...', 'You shouldn\'t...', 'Get well soon!'],
      questions: ['Do you have a headache too?', 'Should I stay home from school?', 'How many days should I rest?']
    },
    {
      id: 'mr-04',
      unitId: 'm-u4',
      title: 'Hayvan Barınağında Bir Gün',
      emoji: '🐕',
      teacherRole: 'Barınağa gelen ziyaretçisin. "What is the vet doing? Can I feed the dogs?" diye sor.',
      studentRole: 'Barınak gönüllüsüsün! Şu an kimin ne yaptığını Present Continuous (is/are + V-ing) ile anlat.',
      starters: ['Welcome to our shelter!', 'Look, the vet is...', 'The puppies are playing...', 'You can donate/adopt...'],
      questions: ['What are the kittens doing right now?', 'How can kids help street animals?', 'Which animal needs help the most?']
    },
    {
      id: 'mr-05',
      unitId: 'm-u4',
      title: 'Hayalimdeki Yaz Tatili',
      emoji: '🏕️',
      teacherRole: 'Seyahat acentesi danışmanısın. Öğrencinin yaz planlarını "be going to" ile sor.',
      studentRole: 'Tatil planını anlat: Nereye gideceksin, kiminle ve hangi 3 aktiviteyi yapacaksın?',
      starters: ['This summer, we are going to...', 'I am going to try...', 'We are going to stay in a...', 'It is going to be awesome!'],
      questions: ['Are you going to go camping or stay at a hotel?', 'What are you going to pack?', 'Who are you going with?']
    },
    {
      id: 'mr-06',
      unitId: 'm-u1',
      title: 'Hafta Sonu Dedektifi',
      emoji: '🕵️',
      teacherRole: 'Öğrencinin en iyi arkadaşının veya aile üyesinin hafta sonu rutinini merak ediyorsun.',
      studentRole: '3. tekil şahıs (He / She + V-s) kullanarak annen/baban veya arkadaşının pazar gününü anlat!',
      starters: ['On Sundays, my ... gets up at...', 'He/She usually cooks/plays...', 'He/She doesn\'t work on...', 'In the evening, we...'],
      questions: ['Does he/she watch movies on Sunday?', 'What time does he/she have breakfast?', 'Does he/she like playing board games?']
    }
  ],

  spinnerPrompts: [
    '⏰ Dün gece saat kaçta uyudun ve bu sabah kaçta uyandın? (Tam İngilizce saatle!)',
    '🩺 "I have a terrible toothache!" — Bana 1 "should", 1 "shouldn\'t" tavsiyesi ver!',
    '🗺️ Okulundan en yakın parka veya markete nasıl gidilir? 2 yön komutu kullan!',
    '🐾 Bir hayvan barınağında şu an neler oluyor? "is / are + V-ing" ile 2 cümle kur!',
    '🎒 Haftanın en sevdiğin günü hangisi ve o gün hangi derslerin var?',
    '🏕️ Gelecek yaz için "I am going to..." ile 2 eğlenceli plan söyle!',
    '♻️ Doğayı korumak için okulumuzda neler yapmalıyız? ("We should...")',
    '🍔 "I always eat..." ve "I never eat..." ile 2 gerçek cümle söyle!',
    '🕵️ Baban/annen veya en yakın arkadaşın hakkında "-s" takısıyla 2 doğru cümle kur!',
    '⚡ Tercih Et: "Would you rather explore a jungle 🌴 or dive in the ocean 🌊? Why?"'
  ]
};
