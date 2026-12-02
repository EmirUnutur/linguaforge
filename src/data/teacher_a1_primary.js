/**
 * Öğretmen Alanı — 3–4. Sınıf (İlkokul · Pre-A1 → A1)
 * MEB Türkiye Yüzyılı Maarif Modeli + Cambridge Starters uyumlu birebir ders içeriği.
 */

export const PRIMARY_A1_DATA = {
  id: 'grade-3-4',
  shortLabel: '3–4. Sınıf',
  title: '3–4. Sınıf · İlkokul (A1)',
  cefr: 'A1',
  subtitle: 'MEB Maarif Modeli & Cambridge Starters · Görsel, oyunlu ve yüksek enerjili birebir dersler',
  colorClass: 'level-B1',
  units: [
    {
      id: 'p-u1',
      number: 1,
      title: 'School & Classroom Life',
      trTitle: 'Okul & Sınıf Hayatı',
      emoji: '🎒',
      objectives: [
        'Kendini tanıtma, yaş ve hal-hatır sorma (How old are you? / Nice to meet you)',
        'Sınıf eşyalarını tanıma ve "This is a... / There is..." ile cümle kurma',
        'Temel sınıf yönergelerini (Open your book, Sit down, Raise your hand) anlama ve kullanma'
      ],
      warmup: 'Öğrenciye odasından/masasından 2 okul eşyası göstermesini iste: "Show me something blue! What is this?"',
      grammarBoard: {
        title: 'Tahta Özeti: This is / These are & Sınıf Emirleri',
        formulas: [
          { pattern: 'This is + a/an + tekil isim', example: 'This is a pencil case. / This is an eraser.' },
          { pattern: 'How many + çoğul isim + are there?', example: 'How many notebooks are there? — There are three.' },
          { pattern: 'Fiil (yalın) + nesne + please', example: 'Open the window, please! / Close your book.' }
        ],
        tip: 'Sesli harf sesiyle başlayan kelimelerde "an" (an eraser, an apple) kullanıldığını ritimle tekrar ettir.'
      },
      lessonFlow: [
        '0–5 dk: Isınma — "How are you today?" + masadaki 2 eşyayı İngilizce gösterme',
        '5–15 dk: Canlı Kartlar — 8 sınıf eşyası & yönerge kartı (TPR el hareketleriyle)',
        '15–25 dk: Tahta — "a / an" ve "This is / There are" kuralı (3 örnek çocuktan alınır)',
        '25–40 dk: Cümle Kurma + Kutu Açma Oyunu (öğrenci numaraları kendisi seçer)',
        '40–45 dk: Kapanış — Yıldızları say, "Teacher Says" mini oyunu ve 3 kelimelik mini ödev'
      ]
    },
    {
      id: 'p-u2',
      number: 2,
      title: 'Personal Life, Feelings & Weather',
      trTitle: 'Duygular, Hava Durumu & Kıyafetler',
      emoji: '🌤️',
      objectives: [
        'Duyguları ifade etme (happy, excited, tired, surprised, thirsty)',
        'Hava durumunu söyleme (sunny, rainy, snowy, windy) ve uygun kıyafet seçme',
        '"am / is / are" ve "have got / has got" ile dış görünüş/durum anlatma'
      ],
      warmup: 'Mimik oyunu: Öğretmen bir duyguyu yüzüyle canlandırır, öğrenci tahmin eder ("Are you surprised?"), sonra roller değişir!',
      grammarBoard: {
        title: 'Tahta Özeti: am / is / are & Wearing',
        formulas: [
          { pattern: 'I am / You are / He-She-It is + duygu', example: 'I am excited today! / She is tired.' },
          { pattern: 'It is + hava durumu', example: 'It is rainy and cold today.' },
          { pattern: 'Put on / Wear + kıyafet', example: 'Wear your raincoat! / I have got a yellow umbrella.' }
        ],
        tip: 'Türkçede "Ben mutluyum" tek kelimedir; İngilizcede "I am happy" şeklinde "am/is/are" unutulmamalı.'
      },
      lessonFlow: [
        '0–5 dk: Mimikle duygu tahmini + "What is the weather like today?"',
        '5–15 dk: Canlı Kartlar — Duygular, hava durumu ve kıyafet kartları',
        '15–25 dk: Tahta — "I am / He is / It is" eşleştirmesi',
        '25–40 dk: Cümle Kurma + Kıyafet/Hava rol yapma ("Packing a suitcase")',
        '40–45 dk: Kapanış — Öğrencinin kendi ruh halini ve kıyafetini 2 cümleyle anlatması'
      ]
    },
    {
      id: 'p-u3',
      number: 3,
      title: 'Family Life & Abilities (Can / Can\'t)',
      trTitle: 'Aile & Yeteneklerimiz',
      emoji: '👨‍👩‍👧‍👦',
      objectives: [
        'Aile bireylerini tanıtma (mother, father, sister, brother, uncle, aunt, cousin)',
        '"can / can\'t" ile yapabildiklerini ve yapamadıklarını söyleme',
        'Hobiler ve boş zaman etkinlikleri hakkında "Can you...?" soruları sorma'
      ],
      warmup: 'Öğrenciye sor: "Can you ride a bike? Can you fly like a bird?" (Komik imkânsız sorular çocukları hemen güldürür!)',
      grammarBoard: {
        title: 'Tahta Özeti: Can / Can\'t (Yetenekler)',
        formulas: [
          { pattern: 'Özne + can + fiil (yalın)', example: 'My sister can play the piano.' },
          { pattern: 'Özne + can\'t + fiil (yalın)', example: 'I can\'t swim fast, but I can run!' },
          { pattern: 'Can + özne + fiil? → Yes, I can / No, I can\'t', example: 'Can your father cook? — Yes, he can!' }
        ],
        tip: '"Can" her öznede aynıdır (He cans DENMEZ!) ve ardından fiil hiç ek almaz.'
      },
      lessonFlow: [
        '0–5 dk: "Can you fly?" komik ısınma soruları',
        '5–15 dk: Canlı Kartlar — Aile üyeleri ve eylem fiilleri (draw, climb, cook, ride)',
        '15–25 dk: Tahta — "Can / Can\'t" + kendi ailesinden 3 doğru cümle kurma',
        '25–40 dk: Kutu Açma Oyunu + "Süper Kahramanım" konuşma kartı',
        '40–45 dk: Kapanış — Yıldız töreni + aile üyelerinden 2\'sinin yeteneğini deftere yazma ödevi'
      ]
    },
    {
      id: 'p-u4',
      number: 4,
      title: 'Homes, Farm Animals & Food',
      trTitle: 'Evimiz, Hayvanlar & Yiyecek Siparişi',
      emoji: '🏡',
      objectives: [
        'Evin odalarını ve eşyaların yerini "in / on / under / next to" ile tarif etme',
        'Çiftlik hayvanlarını ve özelliklerini söyleme',
        'Kafede veya yemekte nazikçe isteme ("Can I have...?", "I would like...", "Here you are")'
      ],
      warmup: 'Kalemi elinin üstüne/altına/içine koyarak hızlı "Where is the pen? On! Under! In!" oyunu oyna.',
      grammarBoard: {
        title: 'Tahta Özeti: Yer Edatları & Nazik İsteme',
        formulas: [
          { pattern: 'The + nesne + is + in / on / under + yer', example: 'The cat is under the sofa.' },
          { pattern: 'Can I have + yiyecek, please?', example: 'Can I have some orange juice, please?' },
          { pattern: 'Yes, here you are! / Thank you!', example: 'Would you like an apple? — Yes, please!' }
        ],
        tip: 'Çocuklara "Give me water" yerine "Can I have some water, please?" nezaket farkını oyunla öğret.'
      },
      lessonFlow: [
        '0–5 dk: Kalemle canlı "in / on / under" refleks oyunu',
        '5–15 dk: Canlı Kartlar — Odalar, hayvanlar ve yiyecekler',
        '15–25 dk: Tahta — Yer edatları + "Can I have...?" kalıbı',
        '25–40 dk: Rol Yapma ("Mini Kafe Siparişi") + Cümle Kurma Tahtası',
        '40–45 dk: Kapanış — Odasındaki 3 eşyanın yerini söyleyerek dersi bitirme'
      ]
    }
  ],

  flashcards: [
    // Unit 1 (8)
    { id: 'pf-01', unitId: 'p-u1', emoji: '✏️', tr: 'kalem kutusu', en: 'pencil case', example: 'My blue pencil case is on the desk.', note: 'İki kelime olarak yazılır: pencil case.' },
    { id: 'pf-02', unitId: 'p-u1', emoji: '🧽', tr: 'silgi', en: 'eraser / rubber', example: 'This is an eraser.', note: 'Sesli harfle başladığı için "an eraser" denir.' },
    { id: 'pf-03', unitId: 'p-u1', emoji: '📏', tr: 'cetvel', en: 'ruler', example: 'Can I borrow your ruler, please?', note: 'Sınıf içinde çok sık kullanılan eşya.' },
    { id: 'pf-04', unitId: 'p-u1', emoji: '✂️', tr: 'makas', en: 'scissors', example: 'Be careful with the scissors!', note: 'İngilizcede her zaman çoğul (sonunda -s) kullanılır.' },
    { id: 'pf-05', unitId: 'p-u1', emoji: '📓', tr: 'defter', en: 'notebook', example: 'Write three words in your notebook.', note: '"Book" (kitap) ile "notebook" (defter) farkını vurgula.' },
    { id: 'pf-06', unitId: 'p-u1', emoji: '🙋', tr: 'elini kaldır', en: 'raise your hand', example: 'Please raise your hand before speaking.', note: 'TPR: Söylerken eli havaya kaldır!' },
    { id: 'pf-07', unitId: 'p-u1', emoji: '📖', tr: 'kitabını aç', en: 'open your book', example: 'Open your book to page ten.', note: 'Zıttı: close your book.' },
    { id: 'pf-08', unitId: 'p-u1', emoji: '🏫', tr: 'kütüphane', en: 'library', example: 'There are many books in our school library.', note: 'Okuldaki yerler kazanımından.' },
    // Unit 2 (8)
    { id: 'pf-09', unitId: 'p-u2', emoji: '🤩', tr: 'heyecanlı', en: 'excited', example: 'I am very excited about my birthday!', note: 'Duygu sıfatı — "I am excited".' },
    { id: 'pf-10', unitId: 'p-u2', emoji: '😴', tr: 'yorgun', en: 'tired', example: 'He is tired after playing football.', note: 'Mimikle esneyerek canlandırılabilir.' },
    { id: 'pf-11', unitId: 'p-u2', emoji: '😲', tr: 'şaşkın', en: 'surprised', example: 'She is surprised to see the big cake.', note: '"I am surprised!"' },
    { id: 'pf-12', unitId: 'p-u2', emoji: '🥤', tr: 'susamış', en: 'thirsty', example: 'I am thirsty. Can I have some water?', note: '"Hungry" (aç) ile birlikte sor.' },
    { id: 'pf-13', unitId: 'p-u2', emoji: '🌧️', tr: 'yağmurlu', en: 'rainy', example: 'It is rainy today, so take your umbrella.', note: 'Hava durumlarında özne hep "It is..."' },
    { id: 'pf-14', unitId: 'p-u2', emoji: '🌬️', tr: 'rüzgârlı', en: 'windy', example: 'It is windy in autumn.', note: 'Wind (rüzgâr) + -y → windy (rüzgârlı).' },
    { id: 'pf-15', unitId: 'p-u2', emoji: '🧥', tr: 'yağmurluk', en: 'raincoat', example: 'Put on your yellow raincoat!', note: 'Rain + coat = raincoat.' },
    { id: 'pf-16', unitId: 'p-u2', emoji: '🕶️', tr: 'güneş gözlüğü', en: 'sunglasses', example: 'It is sunny! Wear your sunglasses.', note: 'Gözlük de her zaman çoğuldur (-es).' },
    // Unit 3 (8)
    { id: 'pf-17', unitId: 'p-u3', emoji: '👵', tr: 'büyükanne', en: 'grandmother', example: 'My grandmother makes delicious soup.', note: 'Kısaca "grandma" da denir.' },
    { id: 'pf-18', unitId: 'p-u3', emoji: '🧔', tr: 'amca / dayı', en: 'uncle', example: 'My uncle can play the guitar.', note: 'İngilizcede amca ve dayı için tek kelime: uncle.' },
    { id: 'pf-19', unitId: 'p-u3', emoji: '👩', tr: 'teyze / hala', en: 'aunt', example: 'My aunt lives in Izmir.', note: 'Teyze ve hala için tek kelime: aunt.' },
    { id: 'pf-20', unitId: 'p-u3', emoji: '🚲', tr: 'bisiklet sürmek', en: 'ride a bike', example: 'I can ride a bike in the park.', note: 'Araba için "drive", bisiklet/at için "ride"!' },
    { id: 'pf-21', unitId: 'p-u3', emoji: '🏊', tr: 'yüzmek', en: 'swim', example: 'Can you swim well? — Yes, I can!', note: 'Yetenek sorusuyla hemen bağla.' },
    { id: 'pf-22', unitId: 'p-u3', emoji: '🎨', tr: 'resim çizmek', en: 'draw a picture', example: 'My little brother can draw funny animals.', note: '"Paint" (boyamak) ile farkını sorabilirsin.' },
    { id: 'pf-23', unitId: 'p-u3', emoji: '🍳', tr: 'yemek pişirmek', en: 'cook', example: 'My father can cook pasta very well.', note: '"A cook" aynı zamanda aşçı demektir.' },
    { id: 'pf-24', unitId: 'p-u3', emoji: '🧗', tr: 'tırmanmak', en: 'climb a tree', example: 'Cats can climb trees easily.', note: 'Sondaki "b" harfi sessizdir (okunmaz).' },
    // Unit 4 (8)
    { id: 'pf-25', unitId: 'p-u4', emoji: '🛋️', tr: 'oturma odası', en: 'living room', example: 'The sofa is in the living room.', note: 'Ev odaları: kitchen, bedroom, bathroom.' },
    { id: 'pf-26', unitId: 'p-u4', emoji: '🛏️', tr: 'yatak odası', en: 'bedroom', example: 'My toys are in my bedroom.', note: 'Bed + room = bedroom.' },
    { id: 'pf-27', unitId: 'p-u4', emoji: '📦', tr: 'altında', en: 'under', example: 'The red ball is under the chair.', note: 'Üstünde: on · İçinde: in · Altında: under.' },
    { id: 'pf-28', unitId: 'p-u4', emoji: '🐑', tr: 'koyun', en: 'sheep', example: 'There are five white sheep on the farm.', note: 'Çoğulu da "sheep"tir ("sheeps" denmez!).' },
    { id: 'pf-29', unitId: 'p-u4', emoji: '🐴', tr: 'at', en: 'horse', example: 'A horse can run very fast.', note: 'Çiftlik hayvanı + can kalıbıyla birleştir.' },
    { id: 'pf-30', unitId: 'p-u4', emoji: '🥞', tr: 'kahvaltı', en: 'breakfast', example: 'I eat cheese and eggs for breakfast.', note: 'Öğünler: breakfast, lunch, dinner.' },
    { id: 'pf-31', unitId: 'p-u4', emoji: '🍊', tr: 'portakal suyu', en: 'orange juice', example: 'Can I have some orange juice, please?', note: 'Kafe siparişinde en sevilen kalıp.' },
    { id: 'pf-32', unitId: 'p-u4', emoji: '🤝', tr: 'buyurun / işte burada', en: 'Here you are', example: 'Can I have an apple? — Sure, here you are!', note: 'Bir şeyi uzatırken kullanılır.' }
  ],

  builders: [
    { id: 'pb-01', unitId: 'p-u1', tr: 'Bu benim mavi kalem kutum.', en: 'This is my blue pencil case.', tip: 'Önce "This is", sonra sıfat + isim: blue pencil case.' },
    { id: 'pb-02', unitId: 'p-u1', tr: 'Lütfen pencereyi açar mısın?', en: 'Can you open the window please?', tip: 'Nazik rica: Can you + fiil + nesne + please?' },
    { id: 'pb-03', unitId: 'p-u1', tr: 'Sırada üç tane defter var.', en: 'There are three notebooks on the desk.', tip: 'Birden fazla nesne için "There are" kullanılır.' },
    { id: 'pb-04', unitId: 'p-u2', tr: 'Bugün hava güneşli ve sıcak.', en: 'It is sunny and warm today.', tip: 'Hava durumlarında cümle "It is..." ile başlar.' },
    { id: 'pb-05', unitId: 'p-u2', tr: 'Bugün çok heyecanlı ve mutluyum.', en: 'I am very excited and happy today.', tip: '"I" öznesinden sonra "am" yardımcı fiilini unutma!' },
    { id: 'pb-06', unitId: 'p-u2', tr: 'Sarı bir yağmurluğum var.', en: 'I have got a yellow raincoat.', tip: 'Sahiplik: I have got + a + renk + eşya.' },
    { id: 'pb-07', unitId: 'p-u3', tr: 'Kız kardeşim çok hızlı yüzebilir.', en: 'My sister can swim very fast.', tip: 'Özne + can + yalın fiil (swim).' },
    { id: 'pb-08', unitId: 'p-u3', tr: 'Bisiklet sürebilir misin?', en: 'Can you ride a bike?', tip: 'Soru yaparken "Can" cümlenin en başına gelir.' },
    { id: 'pb-09', unitId: 'p-u3', tr: 'Ben uçamam ama yükseğe zıplayabilirim.', en: 'I cannot fly but I can jump high.', tip: 'Zıtlık için "but" bağlacı iki cümleyi birleştirir.' },
    { id: 'pb-10', unitId: 'p-u4', tr: 'Küçük kedi masanın altında.', en: 'The little cat is under the table.', tip: 'Yer tarifi: Özne + is + under + the table.' },
    { id: 'pb-11', unitId: 'p-u4', tr: 'Biraz portakal suyu alabilir miyim lütfen?', en: 'Can I have some orange juice please?', tip: 'Nazik sipariş kalıbı: Can I have some ... please?' },
    { id: 'pb-12', unitId: 'p-u4', tr: 'Çiftlikte dört tane beyaz koyun var.', en: 'There are four white sheep on the farm.', tip: '"Sheep" kelimesi çoğulda -s almaz!' }
  ],

  exercises: [
    { id: 'pe-01', unitId: 'p-u1', prompt: 'Look! This is ___ orange eraser.', options: ['a', 'an', 'are', 'two'], answer: 'an', rule: 'Sesli harf sesiyle başlayan kelimelerden önce "an" kullanılır (an orange eraser).' },
    { id: 'pe-02', unitId: 'p-u1', prompt: '___ five books in my school bag.', options: ['There is', 'This is', 'There are', 'It is'], answer: 'There are', rule: 'Birden fazla (çoğul) nesne olduğu için "There are" seçilir.' },
    { id: 'pe-03', unitId: 'p-u1', prompt: 'Teacher: "___ your hand before you speak, please!"', options: ['Open', 'Raise', 'Sit', 'Sleep'], answer: 'Raise', rule: 'Elini kaldırmak = Raise your hand.' },
    { id: 'pe-04', unitId: 'p-u2', prompt: 'It is raining outside! Put on your ___.', options: ['sunglasses', 't-shirt', 'raincoat', 'shorts'], answer: 'raincoat', rule: 'Yağmurlu havada "raincoat" (yağmurluk) giyilir.' },
    { id: 'pe-05', unitId: 'p-u2', prompt: 'My brother ___ very hungry right now.', options: ['am', 'are', 'is', 'can'], answer: 'is', rule: 'Tekil 3. şahıs (He / She / My brother) ile "is" kullanılır.' },
    { id: 'pe-06', unitId: 'p-u2', prompt: 'A: "What is the weather like?" — B: "___ windy and cool."', options: ['I am', 'It is', 'They are', 'There is'], answer: 'It is', rule: 'Hava durumunu söylerken daima "It is..." kullanılır.' },
    { id: 'pe-07', unitId: 'p-u3', prompt: 'My uncle ___ play the guitar very well.', options: ['is', 'can', 'has', 'are'], answer: 'can', rule: 'Yetenek anlatırken "can + yalın fiil" kullanılır.' },
    { id: 'pe-08', unitId: 'p-u3', prompt: 'A: "Can a penguin fly?" — B: "No, it ___."', options: ['can', 'is not', 'can\'t', 'don\'t'], answer: 'can\'t', rule: '"Can" ile sorulan soruya olumsuz kısa cevap "No, it can\'t"tır.' },
    { id: 'pe-09', unitId: 'p-u3', prompt: 'I like sports. I can ___ a bike fast.', options: ['drive', 'ride', 'cook', 'read'], answer: 'ride', rule: 'Bisiklet sürmek için "drive" değil "ride a bike" kullanılır.' },
    { id: 'pe-10', unitId: 'p-u4', prompt: 'Where is the dog? It is sleeping ___ the sofa.', options: ['under', 'apple', 'tall', 'happy'], answer: 'under', rule: 'Kanepenin altında = under the sofa.' },
    { id: 'pe-11', unitId: 'p-u4', prompt: 'Waiter: "What would you like?" — Kid: "___ I have some milk, please?"', options: ['Am', 'Can', 'Are', 'Is'], answer: 'Can', rule: 'Nazikçe istemek için "Can I have..., please?" kalıbı kullanılır.' },
    { id: 'pe-12', unitId: 'p-u4', prompt: 'We cook delicious meals in the ___.', options: ['bedroom', 'garden', 'kitchen', 'bathroom'], answer: 'kitchen', rule: 'Yemek pişirilen oda "kitchen" (mutfak)tır.' }
  ],

  roleplays: [
    {
      id: 'pr-01',
      unitId: 'p-u1',
      title: 'Yeni Arkadaşla Tanışma',
      emoji: '👋',
      teacherRole: 'Okula yeni gelen yabancı bir öğrencisin. Adını, yaşını ve sevdiğin rengi sor.',
      studentRole: 'Kendini tanıt, yaşını söyle ve okul çantandaki 2 eşyayı göster.',
      starters: ['Hello! My name is...', 'I am ... years old.', 'Nice to meet you!', 'Look! This is my...'],
      questions: ['What is your favorite school subject?', 'How many pencils are in your pencil case?', 'Do you like our classroom?']
    },
    {
      id: 'pr-02',
      unitId: 'p-u2',
      title: 'Tatil Bavulu Hazırlıyoruz',
      emoji: '🧳',
      teacherRole: 'Hava durumu spikerisin! Farklı şehirler için hava durumu söyle (snowy, sunny, rainy).',
      studentRole: 'Söylenen havaya göre bavuluna hangi 2 kıyafeti koyacağını söyle.',
      starters: ['It is snowy! I need my...', 'I put on my...', 'I have got a...', 'Today I feel excited!'],
      questions: ['What is the weather like in winter?', 'What color is your favorite coat?', 'Do you like rainy days?']
    },
    {
      id: 'pr-03',
      unitId: 'p-u3',
      title: 'Süper Kahraman Mülakatı',
      emoji: '🦸',
      teacherRole: 'Süper kahraman okulunun müdürüsün. Adaya neler yapabildiğini "Can you...?" ile sor.',
      studentRole: 'Kendi hayali süper kahramanını canlandır; 3 yeteneğini ve 1 yapamadığı şeyi söyle!',
      starters: ['I can fly very high!', 'I can run fast, but I can\'t...', 'Yes, I can!', 'My superpower is...'],
      questions: ['Can you climb tall buildings?', 'Can you speak with animals?', 'Can you cook pizza?']
    },
    {
      id: 'pr-04',
      unitId: 'p-u4',
      title: 'Mini Kafe Siparişi',
      emoji: '🧁',
      teacherRole: 'Güler yüzlü bir kafe garsonusun. "Welcome! What would you like?" diye sor.',
      studentRole: 'Müşterisin! 1 yiyecek ve 1 içecek sipariş et, sonunda "Thank you!" de.',
      starters: ['Hello! Can I have..., please?', 'I would like some..., please.', 'Yes, please! / No, thank you.', 'How much is it?'],
      questions: ['Would you like apple juice or milk?', 'Do you want a sandwich or a cupcake?', 'Is it yummy?']
    },
    {
      id: 'pr-05',
      unitId: 'p-u4',
      title: 'Kayıp Kediyi Bulalım!',
      emoji: '🐱',
      teacherRole: 'Evin farklı odalarında (kitchen, bedroom, living room) kediyi arayan ev sahibisin.',
      studentRole: 'Dedektifsin! Kedinin nerede olduğunu in / on / under kullanarak tarif et.',
      starters: ['Is the cat in the kitchen?', 'Look! It is under the...', 'No, it isn\'t on the bed!', 'Found it!'],
      questions: ['Where is your favorite toy right now?', 'What is on your desk?', 'How many rooms are in your house?']
    },
    {
      id: 'pr-06',
      unitId: 'p-u3',
      title: 'Aile Fotoğrafı Turu',
      emoji: '🖼️',
      teacherRole: 'Öğrencinin aile albümüne bakan meraklı bir arkadaşsın.',
      studentRole: 'Ailenden 3 kişiyi tanıt ve her birinin ne yapabildiğini söyle.',
      starters: ['This is my mother/father.', 'She/He is ... years old.', 'She/He can ... very well!', 'We like playing...'],
      questions: ['Who is the funniest person in your family?', 'Can your mother/father drive a car?', 'What do you do on Sundays?']
    }
  ],

  spinnerPrompts: [
    '🎨 En sevdiğin 3 rengi söyle ve odandan 1 tanesini göster!',
    '🐾 Bir hayvan seç: "It is big/small. It can..." ile 2 cümle kur!',
    '🍎 En sevdiğin 3 yiyeceği ve 1 sevmediğin yiyeceği söyle!',
    '🦸 "I can..." ile 2 gerçek yeteneğini, "I can\'t..." ile 1 komik şey söyle!',
    '🌤️ Bugün hava nasıl? "It is..." ile başla ve ne giydiğini ekle!',
    '🔢 10\'dan 20\'ye kadar hızlıca İngilizce say!',
    '🎒 Çantanda/masanda ne var? "There is a..." ile 3 eşya say!',
    '😄 Şu an nasıl hissediyorsun? "I am..." ile söyle ve yüz ifadesini yap!',
    '🏡 Evindeki 4 odanın adını İngilizce say!',
    '⚡ Tercih Et: "Would you rather have a pet dragon 🐉 or a talking dog 🐶?"'
  ]
};
