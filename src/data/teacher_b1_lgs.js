/**
 * Öğretmen Alanı — 7–8. Sınıf (Ortaokul İleri & LGS · A2 → B1)
 * MEB 8. Sınıf LGS Müfredatı + Cambridge Flyers / A2 Key / B1 Preliminary uyumlu birebir ders içeriği.
 */

export const LGS_B1_DATA = {
  id: 'grade-7-8',
  shortLabel: '7–8. Sınıf (LGS)',
  title: '7–8. Sınıf · Ortaokul & LGS (A2–B1)',
  cefr: 'B1',
  subtitle: 'MEB 8. Sınıf LGS Müfredatı & A2–B1 Geçiş · Diyalog, tercih, süreç anlatımı, Present Perfect ve çıkarım',
  colorClass: 'level-C1',
  units: [
    {
      id: 'l-u1',
      number: 1,
      title: 'Friendship & Making Invitations (LGS U1)',
      trTitle: 'Arkadaşlık, Davet & Mazeretler',
      emoji: '🤝',
      objectives: [
        'Davet ve öneri kalıplarını doğru yapıyla kurma (Would you like to..., Shall we..., How about + V-ing?)',
        'Kabul etme (Sounds awesome!, Count me in!) ve kibar reddetme + mazeret sunma',
        'Gerçek arkadaş özelliklerini tanımlama (supportive, honest, reliable, get on well with, count on)'
      ],
      warmup: 'Öğrenciye 30 saniye ver: "What are the 3 most important qualities of a true friend? Why?"',
      grammarBoard: {
        title: 'Tahta Özeti: Davet & Öneri Kalıpları (LGS Favorisi)',
        formulas: [
          { pattern: 'Would you like + to V1?', example: 'Would you like to come over for a movie night?' },
          { pattern: 'How about / What about + V-ing?', example: 'How about cycling by the seaside on Saturday?' },
          { pattern: 'Shall we / Why don\'t we + V1?', example: 'Shall we grab a coffee after the exam?' }
        ],
        tip: 'LGS tuzağı! "How about / What about" SONRASI daima "-ing" gelir; "Would you like" sonrası "to V1"; "Shall we / Let\'s" sonrası yalın V1!'
      },
      lessonFlow: [
        '0–5 dk: Isınma — "Gerçek bir arkadaşta aradığın 3 özellik"',
        '5–15 dk: Canlı Kartlar — LGS Friendship anahtar kalıpları (count on, back up, get on well, make an excuse)',
        '15–25 dk: Tahta — 3 öneri kalıbının fiil eki farkı (to V1 vs. V-ing vs. V1)',
        '25–40 dk: Rol Yapma ("Parti Daveti & Kibar Mazeret") + Kutu Açma Oyunu',
        '40–45 dk: Kapanış — 2 LGS tarzı diyalog tamamlama sorusu ve kısa davet mesajı yazma ödevi'
      ]
    },
    {
      id: 'l-u2',
      number: 2,
      title: 'Teen Life & In the Kitchen (LGS U2–U3)',
      trTitle: 'Genç Yaşamı, Tercihler & Mutfak Süreci',
      emoji: '🍳',
      objectives: [
        '"prefer A to B" ve "be fond of / be keen on / can\'t stand" ile net tercih bildirme',
        'Mutfak fiillerini (peel, chop, dice, stir, bake, knead, preheat) bağlamda kullanma',
        'Süreç bağlaçlarıyla (First, Second, Next, Then, After that, Finally) adım adım tarif anlatma'
      ],
      warmup: '"En iyi yapabildiğin yiyecek veya atıştırmalık ne? 3 adımda (First, Then, Finally) anlatmaya çalış!"',
      grammarBoard: {
        title: 'Tahta Özeti: Prefer & Sıralama Bağlaçları',
        formulas: [
          { pattern: 'prefer + isim/V-ing + TO + isim/V-ing', example: 'I prefer listening to rock music to watching TV.' },
          { pattern: 'be keen on / fond of + V-ing', example: 'She is really keen on baking homemade cookies.' },
          { pattern: 'First, ... Next, ... Then, ... Finally, ...', example: 'First, peel the onions. Then, chop them finely.' }
        ],
        tip: 'LGS klasiği! "Prefer ... THAN ..." YANLIŞTIR; "prefer" daima "TO" ile eşleşir ("prefer tea to coffee").'
      },
      lessonFlow: [
        '0–5 dk: Isınma — "Müzik, Kitap, Spor" hızlı tercih soruları',
        '5–15 dk: Canlı Kartlar — Mutfak fiilleri & gençlik alışkanlıkları',
        '15–25 dk: Tahta — "prefer ... to ..." vs. "would rather ... than ..." farkı',
        '25–40 dk: Cümle Kurma + "Şefin 4 Adımlı Tarifi" konuşma pratiği',
        '40–45 dk: Kapanış — Öğrencinin sevdiği bir atıştırmalığın 4 satırlık İngilizce tarifini çıkarması'
      ]
    },
    {
      id: 'l-u3',
      number: 3,
      title: 'The Internet & Adventures (LGS U5–U6)',
      trTitle: 'İnternet Alışkanlıkları & Ekstrem Sporlar',
      emoji: '🪂',
      objectives: [
        'İnternet alışkanlıklarını, dijital güvenliği ve çevrimiçi sorunları anlatma (upload, attach, confirm, password safety)',
        'Ekstrem sporları karşılaştırma (challenging, fascinating, thrilling, risky — Comparatives)',
        '"would rather V1 than V1" ile neden belirterek tercih yapma'
      ],
      warmup: '"İnternetsiz 1 hafta geçirebilir miydin? İlk gün ne yapardın?"',
      grammarBoard: {
        title: 'Tahta Özeti: Would rather ... than & Karşılaştırmalar',
        formulas: [
          { pattern: 'would rather + V1 + than + V1', example: 'I would rather go rafting than try bungee jumping.' },
          { pattern: 'more + uzun sıfat + than', example: 'Paragliding is more fascinating than caving.' },
          { pattern: 'What do you mean? / Can you explain?', example: 'I mean I rarely share personal details online.' }
        ],
        tip: '"Prefer + V-ing + TO + V-ing" ile "Would rather + V1 + THAN + V1" farkını yan yana tahtada göster!'
      },
      lessonFlow: [
        '0–5 dk: Isınma — "İnternetsiz 1 hafta" mini sohbeti',
        '5–15 dk: Canlı Kartlar — Dijital güvenlik & ekstrem spor kelimeleri',
        '15–25 dk: Tahta — Comparatives & "would rather ... than" pratiği',
        '25–40 dk: Kutu Açma Oyunu + "Macera Kampı Seçimi" rol yapma',
        '40–45 dk: Kapanış — 2 güvenli internet kuralı ve 1 ekstrem spor karşılaştırması'
      ]
    },
    {
      id: 'l-u4',
      number: 4,
      title: 'Tourism, Chores & Science (LGS U7–U10)',
      trTitle: 'Turizm, Sorumluluklar, Bilim & Doğa Olayları',
      emoji: '🔬',
      objectives: [
        'Present Perfect Tense (Have you ever...?) ile seyahat ve yaşam deneyimlerini sorma',
        'Ev sorumlulukları ve kurallar için "have to / must / be in charge of / be responsible for"',
        'Bilimsel keşifler (Past Simple) ve doğa afetleri için önlemler (First Conditional: If we..., we will...)'
      ],
      warmup: '"Have you ever visited an ancient historical site? Which city in the world would you love to explore?"',
      grammarBoard: {
        title: 'Tahta Özeti: Present Perfect, Zorunluluk & Type 1 Koşul',
        formulas: [
          { pattern: 'Have / Has + özne + ever + V3?', example: 'Have you ever tried traditional food in Gaziantep?' },
          { pattern: 'must / have to + V1 & responsible for + V-ing', example: 'I am responsible for loading the dishwasher.' },
          { pattern: 'If + Present Simple, ... will + V1', example: 'If we waste water, we will face severe droughts.' }
        ],
        tip: 'Süre belirtmeden "hayatında hiç yaptın mı?" → Present Perfect; "geçen yaz / 1928\'de" → Past Simple!'
      },
      lessonFlow: [
        '0–5 dk: Isınma — "Have you ever...?" 3 hızlı deneyim sorusu',
        '5–15 dk: Canlı Kartlar — Turizm, sorumluluk, bilim ve doğal afet kelimeleri',
        '15–25 dk: Tahta — Present Perfect vs. Past Simple & If Clause Type 1',
        '25–40 dk: Cümle Kurma + "İklim & Bilim Konferansı" konuşma kartı',
        '40–45 dk: Kapanış — LGS hızlı karma 4 soru ve ders raporu özeti'
      ]
    }
  ],

  flashcards: [
    // Unit 1 (8)
    { id: 'lf-01', unitId: 'l-u1', emoji: '🤜🤛', tr: 'güvenmek, sırtını dayamak', en: 'count on / rely on', example: 'I always count on Ela because she never tells my secrets.', note: 'LGS Ünite 1\'in en sık çıkan eş anlamlı çifti!' },
    { id: 'lf-02', unitId: 'l-u1', emoji: '🛡️', tr: 'desteklemek, arkasında durmak', en: 'back someone up', example: 'True friends always back each other up in hard times.', note: 'Eş anlamlısı: support.' },
    { id: 'lf-03', unitId: 'l-u1', emoji: '😊', tr: 'iyi geçinmek', en: 'get on well with', example: 'Do you get on well with your classmates?', note: '"Have a good relationship with" ile eş anlamlıdır.' },
    { id: 'lf-04', unitId: 'l-u1', emoji: '🎉', tr: 'beni de say / ben de varım!', en: 'Count me in!', example: 'A bowling tournament on Sunday? Count me in!', note: 'Daveti kabul etme (accepting) ifadesidir.' },
    { id: 'lf-05', unitId: 'l-u1', emoji: '🙅', tr: 'mazeret bildirmek', en: 'make an excuse', example: 'I would love to join, but I have to study for my math exam.', note: 'Kibar reddetme: "I\'d love to, but..." + mazeret.' },
    { id: 'lf-06', unitId: 'l-u1', emoji: '🗣️', tr: 'ortak ilgi alanları olmak', en: 'have a lot in common', example: 'We are best buddies because we have a lot in common.', note: 'Zıttı: have nothing in common.' },
    { id: 'lf-07', unitId: 'l-u1', emoji: '🍿', tr: 'uğramak, eve gelmek', en: 'come over', example: 'Why don\'t you come over this afternoon?', note: 'Davet cümlelerinde çok sık geçer.' },
    { id: 'lf-08', unitId: 'l-u1', emoji: '🔒', tr: 'sır tutmak', en: 'keep a secret', example: 'An honest friend always keeps your secrets.', note: 'Güvenilir (reliable / trustworthy) ile eşleştir.' },
    // Unit 2 (8)
    { id: 'lf-09', unitId: 'l-u2', emoji: '🎸', tr: 'dayanamamak, hiç sevmemek', en: 'can\'t stand', example: 'I can\'t stand loud music while studying.', note: 'Ardından fiil gelirse -ing alır: can\'t stand waiting.' },
    { id: 'lf-10', unitId: 'l-u2', emoji: '⭐', tr: 'meraklı / düşkün olmak', en: 'be fond of / keen on', example: 'My brother is really fond of reading sci-fi novels.', note: 'Edat sonrası fiil daima -ing alır!' },
    { id: 'lf-11', unitId: 'l-u2', emoji: '🥔', tr: 'kabuğunu soymak', en: 'peel', example: 'First, peel the potatoes and wash them well.', note: 'Mutfak sürecinde ilk adımlardan.' },
    { id: 'lf-12', unitId: 'l-u2', emoji: '🔪', tr: 'doğramak / küp küp kesmek', en: 'chop / dice', example: 'Next, dice the tomatoes into small pieces.', note: 'Slice = dilimlemek, grate = rendelemek.' },
    { id: 'lf-13', unitId: 'l-u2', emoji: '🥣', tr: 'karıştırmak (kaşıkla)', en: 'stir', example: 'Stir the soup continuously for five minutes.', note: 'Whisk = çırpmak, knead = hamur yoğurmak.' },
    { id: 'lf-14', unitId: 'l-u2', emoji: '🔥', tr: 'fırını önceden ısıtmak', en: 'preheat the oven', example: 'Don\'t forget to preheat the oven to 180 degrees.', note: 'Pre- (önce) + heat (ısıtmak).' },
    { id: 'lf-15', unitId: 'l-u2', emoji: '🥗', tr: 'malzemeler / içindekiler', en: 'ingredients', example: 'Check all the ingredients before starting the recipe.', note: 'Recipe = yemek tarifi.' },
    { id: 'lf-16', unitId: 'l-u2', emoji: '🧂', tr: 'serpmek (tuz/baharat)', en: 'sprinkle', example: 'Finally, sprinkle some black pepper and serve hot.', note: 'LGS Ünite 3 tarif sorularının favorisi.' },
    // Unit 3 (8)
    { id: 'lf-17', unitId: 'l-u3', emoji: '📎', tr: 'dosya eklemek', en: 'attach a file', example: 'Don\'t forget to attach your project file to the email.', note: 'Attachment = e-posta eki.' },
    { id: 'lf-18', unitId: 'l-u3', emoji: '⬆️', tr: 'internete yüklemek', en: 'upload', example: 'She uploaded her science presentation to the class portal.', note: 'Zıttı: download (indirmek).' },
    { id: 'lf-19', unitId: 'l-u3', emoji: '🛡️', tr: 'çevrimiçi güvenlik', en: 'online safety', example: 'Never share your password or address to ensure online safety.', note: 'İnternet ünitesi temel kavramı.' },
    { id: 'lf-20', unitId: 'l-u3', emoji: '✅', tr: 'onaylamak / doğrulamak', en: 'confirm', example: 'Click the link to confirm your registration.', note: 'Hesap/rezervasyon onayında kullanılır.' },
    { id: 'lf-21', unitId: 'l-u3', emoji: '🪂', tr: 'yamaç paraşütü', en: 'paragliding', example: 'I think paragliding is more thrilling than kayaking.', note: 'Fethiye/Ölüdeniz örneğiyle somutlaştır!' },
    { id: 'lf-22', unitId: 'l-u3', emoji: '🏔️', tr: 'zorlayıcı, çetin', en: 'challenging', example: 'Ice climbing looks exciting, yet very challenging.', note: 'LGS Adventures sıfatlarının başında gelir.' },
    { id: 'lf-23', unitId: 'l-u3', emoji: '✨', tr: 'büyüleyici, hayranlık uyandırıcı', en: 'fascinating', example: 'Exploring underwater caves is truly fascinating.', note: 'Amusing (eğlenceli), thrilling (heyecan verici).' },
    { id: 'lf-24', unitId: 'l-u3', emoji: '⛑️', tr: 'güvenlik ekipmanı', en: 'safety equipment', example: 'Always wear a helmet and proper safety equipment.', note: '"Equipment" sayılamaz (sonuna -s almaz!).' },
    // Unit 4 (8)
    { id: 'lf-25', unitId: 'l-u4', emoji: '🏛️', tr: 'antik / tarihî yer', en: 'ancient site', example: 'Have you ever visited the ancient site of Ephesus?', note: 'Historic architecture = tarihî mimari.' },
    { id: 'lf-26', unitId: 'l-u4', emoji: '🏨', tr: 'konaklama', en: 'accommodation', example: 'All-inclusive hotels offer comfortable accommodation.', note: 'LGS Tourism ünitesinin kilit kelimesi.' },
    { id: 'lf-27', unitId: 'l-u4', emoji: '🍽️', tr: 'bulaşık makinesini boşaltmak', en: 'empty the dishwasher', example: 'In our house, I am in charge of emptying the dishwasher.', note: 'Doldurmak: load the dishwasher.' },
    { id: 'lf-28', unitId: 'l-u4', emoji: '📋', tr: 'sorumlu olmak (görev)', en: 'be in charge of', example: 'Who is in charge of taking out the garbage?', note: '"Be responsible for + V-ing" ile eş anlamlıdır.' },
    { id: 'lf-29', unitId: 'l-u4', emoji: '💉', tr: 'aşı / buluş', en: 'vaccine / invention', example: 'Scientists developed effective vaccines to save millions of lives.', note: 'Invent (icat etmek) vs. Discover (keşfetmek) farkını sor!' },
    { id: 'lf-30', unitId: 'l-u4', emoji: '🧪', tr: 'deney yapmak', en: 'conduct an experiment', example: 'The researchers are conducting an experiment in the lab.', note: '"Do an experiment" de kabul edilir; "conduct" B1\'e taşır.' },
    { id: 'lf-31', unitId: 'l-u4', emoji: '🌵', tr: 'kuraklık', en: 'drought', example: 'If we waste water, severe droughts will happen more often.', note: 'Natural Forces: flood (sel), landslide (heyelan), earthquake (deprem).' },
    { id: 'lf-32', unitId: 'l-u4', emoji: '🌱', tr: 'önlem almak', en: 'take precautions', example: 'We must take precautions to slow down global warming.', note: 'LGS Ünite 10 çözüm cümlelerinin yıldızı.' }
  ],

  builders: [
    { id: 'lb-01', unitId: 'l-u1', tr: 'Cumartesi günü film geceme katılmak ister misin?', en: 'Would you like to join my movie night on Saturday?', tip: 'Would you like + to + V1.' },
    { id: 'lb-02', unitId: 'l-u1', tr: 'Sınavdan sonra sahilde bisiklet sürmeye ne dersin?', en: 'How about cycling by the seaside after the exam?', tip: '"How about" sonrası fiil mutlaka "-ing" alır (cycling).' },
    { id: 'lb-03', unitId: 'l-u1', tr: 'Gerçek arkadaşlar zor zamanlarda birbirini her zaman destekler.', en: 'True friends always back each other up in hard times.', tip: 'Sıklık zarfı "always" ana fiilden önce gelir.' },
    { id: 'lb-04', unitId: 'l-u2', tr: 'Açık hava etkinliklerini bilgisayar oyunlarına tercih ederim.', en: 'I prefer outdoor activities to computer games.', tip: '"Prefer A to B" — asla "than" kullanma!' },
    { id: 'lb-05', unitId: 'l-u2', tr: 'Önce patatesleri soy ve küçük küpler hâlinde doğra.', en: 'First peel the potatoes and dice them into small cubes.', tip: 'Emir kipinde sıralama bağlacı "First" başa gelir.' },
    { id: 'lb-06', unitId: 'l-u2', tr: 'Kardeşim ev yapımı kurabiye pişirmeye gerçekten meraklı.', en: 'My sister is really keen on baking homemade cookies.', tip: '"Keen on" sonrası fiil "-ing" alır.' },
    { id: 'lb-07', unitId: 'l-u3', tr: 'Ekstrem sporlar denemektense doğa yürüyüşü yapmayı tercih ederim.', en: 'I would rather go hiking than try extreme sports.', tip: '"Would rather + V1 + than + V1" — "to" kullanılmaz!' },
    { id: 'lb-08', unitId: 'l-u3', tr: 'Bence yamaç paraşütü mağaracılıktan daha heyecan verici.', en: 'I think paragliding is more thrilling than caving.', tip: 'Uzun sıfatlarda karşılaştırma: more + sıfat + than.' },
    { id: 'lb-09', unitId: 'l-u3', tr: 'Kişisel bilgilerini internette yabancılarla asla paylaşmamalısın.', en: 'You should never share your personal details with strangers online.', tip: 'Çevrimiçi güvenlik kuralı: should never + V1.' },
    { id: 'lb-10', unitId: 'l-u4', tr: 'Hayatında hiç Kapadokya\'da sıcak hava balonuna bindin mi?', en: 'Have you ever ridden a hot air balloon in Cappadocia?', tip: 'Deneyim sorusu: Have you ever + V3 (ridden)?' },
    { id: 'lb-11', unitId: 'l-u4', tr: 'Evde bulaşık makinesini boşaltmaktan ben sorumluyum.', en: 'I am responsible for emptying the dishwasher at home.', tip: '"Responsible for" sonrası fiil "-ing" alır.' },
    { id: 'lb-12', unitId: 'l-u4', tr: 'Ormanları korursak gelecekte heyelanları önleyebiliriz.', en: 'If we protect forests we can prevent landslides in the future.', tip: 'First Conditional: If + Present Simple, ... will/can + V1.' }
  ],

  exercises: [
    { id: 'le-01', unitId: 'l-u1', prompt: 'A: "How about ___ to the jazz concert tonight?" — B: "Sounds awesome!"', options: ['go', 'to go', 'going', 'went'], answer: 'going', rule: '"How about / What about" yapısından sonra fiil daima "-ing" alır.' },
    { id: 'le-02', unitId: 'l-u1', prompt: 'I always trust Kerem because he never lies and always ___ me up.', options: ['counts', 'backs', 'gets', 'makes'], answer: 'backs', rule: '"Back someone up" = birini desteklemek, arkasında durmak.' },
    { id: 'le-03', unitId: 'l-u1', prompt: 'A: "Would you like to join our picnic?" — B: "I\'d love to, ___ I have to help my dad."', options: ['because', 'so', 'but', 'and'], answer: 'but', rule: 'Kibar reddetme + mazeret kalıbı: "I\'d love to, BUT..."' },
    { id: 'le-04', unitId: 'l-u2', prompt: 'Most teenagers prefer listening to podcasts ___ reading newspapers.', options: ['than', 'to', 'for', 'from'], answer: 'to', rule: '"Prefer A to B" kalıbında asla "than" değil "to" kullanılır!' },
    { id: 'le-05', unitId: 'l-u2', prompt: '___, preheat the oven. Second, mix the flour and eggs in a large bowl.', options: ['Finally', 'First', 'After', 'Before'], answer: 'First', rule: 'İkinci adım "Second" olduğu için ilk adım "First" olmalıdır.' },
    { id: 'le-06', unitId: 'l-u2', prompt: 'Before making mashed potatoes, you should ___ the potatoes carefully.', options: ['peel', 'knead', 'sprinkle', 'attach'], answer: 'peel', rule: 'Patates püresi yapmadan önce patatesin kabuğu soyulur (peel).' },
    { id: 'le-07', unitId: 'l-u3', prompt: 'I would rather ___ rafting than try bungee jumping.', options: ['going', 'to go', 'go', 'went'], answer: 'go', rule: '"Would rather + yalın fiil (V1) + than + V1" kullanılır.' },
    { id: 'le-08', unitId: 'l-u3', prompt: 'To protect your account, you should never ___ files from unknown senders.', options: ['confirm', 'download', 'bake', 'peel'], answer: 'download', rule: 'Tanımadığın göndericilerden dosya indirmemelisin (download).' },
    { id: 'le-09', unitId: 'l-u3', prompt: 'In my opinion, rock climbing is ___ than trekking.', options: ['challenging', 'more challenging', 'most challenging', 'challenginger'], answer: 'more challenging', rule: 'Çok heceli sıfatlarda karşılaştırma "more + sıfat + than" ile yapılır.' },
    { id: 'le-10', unitId: 'l-u4', prompt: 'Have you ever ___ an ancient castle in Turkey?', options: ['visit', 'visiting', 'visited', 'visits'], answer: 'visited', rule: 'Present Perfect deneyim sorusu: Have + özne + ever + V3 (visited).' },
    { id: 'le-11', unitId: 'l-u4', prompt: 'In our family, everyone is responsible for ___ their own room tidy.', options: ['keep', 'to keep', 'keeping', 'kept'], answer: 'keeping', rule: '"Responsible for" edat içerdiği için ardından gelen fiil "-ing" alır.' },
    { id: 'le-12', unitId: 'l-u4', prompt: 'If people ___ wasting clean water, serious droughts will occur.', options: ['don\'t stop', 'won\'t stop', 'didn\'t stop', 'aren\'t stop'], answer: 'don\'t stop', rule: 'First Conditional\'da "If" yan cümlesinde "will" değil Present Simple kullanılır!' }
  ],

  roleplays: [
    {
      id: 'lr-01',
      unitId: 'l-u1',
      title: 'Hafta Sonu Daveti & Kibar Reddetme (LGS)',
      emoji: '🎟️',
      teacherRole: 'Öğrenciyi hafta sonu 2 farklı etkinliğe davet et (sinema + bisiklet turu).',
      studentRole: 'İlk daveti kibar bir mazeretle reddet ("I\'d love to, but..."), ikinci daveti heyecanla kabul et!',
      starters: ['That sounds awesome, but...', 'I\'m sorry, I can\'t make it because...', 'Count me in! What time shall we meet?', 'Shall I bring anything?'],
      questions: ['What kind of movies are you fond of?', 'Who else is coming with us?', 'Where should we meet?']
    },
    {
      id: 'lr-02',
      unitId: 'l-u2',
      title: 'Genç Şefin 60 Saniyelik Tarifi',
      emoji: '👨‍🍳',
      teacherRole: 'Bir yemek programı sunucususun. Malzemeleri ve pişirme adımlarını merakla sor.',
      studentRole: 'Şefsin! En sevdiğin pratik tarifi First / Next / Then / Finally kullanarak 4 adımda anlat.',
      starters: ['Today I\'m going to make...', 'The main ingredients are...', 'First, peel/chop...', 'Finally, sprinkle... and serve!'],
      questions: ['How long does it take to cook?', 'Do you prefer sweet or salty snacks?', 'Is it easy for beginners?']
    },
    {
      id: 'lr-03',
      unitId: 'l-u3',
      title: 'Dijital Güvenlik Danışmanı',
      emoji: '💻',
      teacherRole: 'İnternette garip bir mesaj alan arkadaşsın ("Someone asked for my password to win a free game!").',
      studentRole: 'Dijital güvenlik uzmanısın! Arkadaşına neden tehlikeli olduğunu anlat ve 3 net kural ver.',
      starters: ['You should never...', 'What do you mean by...?', 'First, block the sender and...', 'Make sure your password is...'],
      questions: ['How many hours a day do you spend online?', 'What do you mostly use the internet for?', 'How can teens avoid internet addiction?']
    },
    {
      id: 'lr-04',
      unitId: 'l-u3',
      title: 'Macera Kampı Seçimi (Tartışma)',
      emoji: '🧗',
      teacherRole: 'Sen "Bungee jumping" veya "caving" seçmek istiyorsun; öğrencinin tercihini zorla!',
      studentRole: '"I would rather ... than ..." ve "more ... than" kullanarak kendi seçtiğin sporu savun!',
      starters: ['I would rather try... than...', 'I think it is more... than...', 'To me, ... looks too risky because...', 'We also need safety equipment like...'],
      questions: ['Have you ever tried an extreme sport?', 'Which sport sounds the most fascinating to you?', 'Would you try skydiving if it were free?']
    },
    {
      id: 'lr-05',
      unitId: 'l-u4',
      title: 'Ev Görev Paylaşımı Toplantısı',
      emoji: '🏡',
      teacherRole: 'Aile toplantısında ev işlerini paylaştıran ebeveynsin.',
      studentRole: 'Hangi 2 ev işini üstlenebileceğini ve hangisinden hoşlanmadığını nazikçe pazarlık et!',
      starters: ['I am responsible for...', 'I don\'t mind ...ing, but I can\'t stand...', 'I promise I will...', 'That sounds fair!'],
      questions: ['Which household chore do you find the easiest?', 'Why is sharing chores important in a family?', 'What rules do you have to follow at school?']
    },
    {
      id: 'lr-06',
      unitId: 'l-u4',
      title: 'Geleceğin Bilim İnsanı & Doğa',
      emoji: '🚀',
      teacherRole: 'Bilim fuarı jürisisin. Öğrencinin çevreyi koruyacak icadını sorgula.',
      studentRole: 'Genç mucitsin! Doğal afetleri veya kirliliği önleyen bir icat tanıt (If Clause Type 1 kullan!).',
      starters: ['My invention helps prevent...', 'If people use this device, it will...', 'In the past, scientists invented...', 'We must take precautions before...'],
      questions: ['Which scientific invention changed the world the most?', 'What natural disaster worries you the most?', 'What can students do to stop water waste?']
    }
  ],

  spinnerPrompts: [
    '🤝 "A true friend should..." cümlesini 2 farklı özellik ekleyerek tamamla!',
    '📩 Arkadaşın seni konsere davet etti ama sınavın var: Kibar reddet + mazeret ver!',
    '🎬 "I prefer ... to ..." kalıbıyla film, müzik veya spor hakkında 2 tercih söyle!',
    '🍳 En sevdiğin sandviçi veya omleti "First, Then, Finally" ile 3 adımda anlat!',
    '📱 İnterneti en çok hangi 2 amaçla kullanıyorsun? ("I mostly use it to...")',
    '🪂 "I would rather ... than ..." ile iki aktiviteyi neden belirterek karşılaştır!',
    '🏛️ "Have you ever...?" ile öğretmenine 2 ilginç seyahat/deneyim sorusu sor!',
    '🧹 Evde en çok hangi görevi yapıyorsun? ("I am in charge of...")',
    '🔬 Sence insanlık tarihinin en önemli icadı hangisi ve neden?',
    '🌍 "If we don\'t protect nature, ..." cümlesini kendi tahmininle tamamla!'
  ]
};
