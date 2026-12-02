/**
 * Öğretmen Alanı — 4. Sınıf (İlkokul · A1 Temel)
 * MEB Resmi 4. Sınıf İngilizce Müfredatı — 10 Ünitenin Tamamı
 * 10 Ünite · 80 Hedef Kelime · 30 Cümle Tahtası · 30 Alıştırma · 10 Rol Yapma · 12 Konuşma Çarkı
 */

export const GRADE_4_DATA = {
  id: 'grade-4',
  gradeNum: 4,
  shortLabel: '4. Sınıf',
  title: '4. Sınıf · İlkokul (A1 Temel)',
  cefr: 'A1',
  mebProgram: 'MEB Resmi 4. Sınıf Müfredatı (10 Ünite)',
  subtitle: 'Sınıf kuralları, milliyetler, yetenekler, boş zaman, saatler, bilim deneyleri, meslekler, kıyafetler, dış görünüş ve yiyecekler',
  colorClass: 'level-B1',
  units: [
    {
      id: 'g4-u1',
      number: 1,
      mebTag: 'MEB 4. Sınıf · Ünite 1',
      title: 'Classroom Rules',
      trTitle: 'Sınıf Kuralları & İzin İsteme',
      emoji: '📏',
      objectives: [
        'Sınıf içinde kibarca izin isteme ("May I come in?", "May I open the window?")',
        'Eşya isteme ve karşılık verme ("Give me the ruler, please." / "Here you are.")',
        '1\'den 50\'ye kadar sayıları okuma ve sınıf kurallarını ifade etme'
      ],
      warmup: 'Öğrenciye kapı çalma hareketi yap ve sor: "Sınıfa geç kaldın, içeri girmek için ne dersin?" ("May I come in?")',
      teachingGuide: {
        summary: '4. sınıfın ilk ünitesi sınıf içi kibar iletişim dilini kurar. "May I...?" ile izin isteme ve olumlu/olumsuz yanıtlar ("Sure / Of course" vs "Sorry, not right now") günlük sınıf rutinine oturtulur.',
        keyPoints: [
          'İzin isterken "May I + yalın fiil...?" kalıbı kullanılır: "May I go to the board?", "May I sharpen my pencil?".',
          'Olumlu cevaplar: "Sure!", "Of course!", "Yes, you may." — Olumsuz kibar cevap: "Sorry, not right now."',
          'Bir eşyayı uzatırken "Here you are!" (Buyurun) denir, karşılığında "Thank you! — You are welcome!" kullanılır.',
          'Onluk sayılar (-ty): twenty (20), thirty (30), forty (40 — "u" yok!), fifty (50).'
        ],
        commonMistakes: [
          { wrong: 'May I to come in?', right: 'May I come in?', why: '"May" sonrasında "to" kullanılmaz, fiil yalın gelir.' },
          { wrong: 'fourty', right: 'forty', why: '4 "four" yazılır ama 40 "forty" şeklinde "u" olmadan yazılır!' }
        ],
        ccq: [
          { q: 'Bir arkadaşın sana kalemini uzattı ve "Here you are" dedi. Ne cevap verirsin?', a: 'Thank you!' },
          { q: 'Işığı açmak için nasıl kibarca izin istersin?', a: 'May I turn on the light?' }
        ],
        differentiation: {
          support: '4 izin kartı hazırla (kapı, pencere, tahta, su) ve her birini "May I...?" ile okut.',
          challenge: '20–50 arası 5 sayıyı İngilizce yazdır ve 3 sınıf kuralını olumsuz kurdur ("Don\'t run!").'
        },
        homework: 'Sınıf için 3 tane "May I...?" izin sorusu ve 2 tane "Turn on / Turn off" kuralı yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: May I...? & Sınıf İfadeleri',
        formulas: [
          { pattern: 'May I + fiil (yalın)?', example: 'May I open the window? — Sure!', tr: 'Pencereyi açabilir miyim? — Tabii!' },
          { pattern: 'Give me + eşya + please', example: 'Give me the pencil sharpener, please. — Here you are!', tr: 'Kalemtıraşı verir misin lütfen? — Buyur!' },
          { pattern: 'Turn on / Turn off / Clean', example: 'Clean the board and turn off the lights.', tr: 'Tahtayı sil ve ışıkları kapat.' }
        ],
        tip: '"40 = forty" yazımına özellikle dikkat çek; yazılı sınavlarda en çok puan kıran tuzaktır.'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Kapı Çalma Isınması', teacherAction: 'Sınıfa giriş ve izin isteme canlandırması yap.', studentAction: '"May I come in?" diye yanıtlar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 sınıf kuralı & eşya kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Türkçeleri gizleyip kelimeleri okur.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta & Sayılar 20–50', teacherAction: 'May I...? kalıbını ve 20-30-40-50 sayılarını tahtaya yaz.', studentAction: '3 izin sorusu üretir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Sınıf kurallarını sıraya dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Kapanış', teacherAction: 'Öğrenciyle kısa eşya isteme rol yapması yap.', studentAction: '"Here you are / Thank you" diyaloğunu tamamlar.', launchTab: 'report' }
      ]
    },
    {
      id: 'g4-u2',
      number: 2,
      mebTag: 'MEB 4. Sınıf · Ünite 2',
      title: 'Nationality',
      trTitle: 'Ülkeler, Milliyetler & Yönler',
      emoji: '🌍',
      objectives: [
        'Ülke ve milliyet farkını ayırt etme (Türkiye → Turkish, Japan → Japanese, Germany → German)',
        '"Where are you from?" ve "What nationality are you?" sorularını sorup cevaplama',
        'Ana yönleri söyleme (north, south, east, west)'
      ],
      warmup: 'Harita veya bayrak sorusu: "En çok hangi ülkeyi görmek istersin? Türkiye\'nin kuzeyinde hangi deniz var?"',
      teachingGuide: {
        summary: 'Bu ünitede öğrenciler ülkeleri (Country) ve milliyetleri (Nationality) karıştırmadan kullanmayı öğrenir. "from" edatının yalnızca ülke adıyla kullanılması bu ünitenin altın kuralıdır.',
        keyPoints: [
          'Ülke söylerken "from" KULLANILIR: "I am from Türkiye." / "She is from Japan."',
          'Milliyet söylerken "from" KULLANILMAZ: "I am Turkish." / "She is Japanese."',
          'Ülke ve milliyet isimleri İngilizcede her zaman BÜYÜK HARFLE başlar.',
          'Dört ana yön: North (Kuzey), South (Güney), East (Doğu), West (Batı) — "It is in the west of Türkiye."'
        ],
        commonMistakes: [
          { wrong: 'I am from Turkish.', right: 'I am Turkish. / I am from Türkiye.', why: '"from" sadece ülke adıyla kullanılır; milliyetle kullanılmaz.' },
          { wrong: 'Where is she from? — She is Germany.', right: 'She is from Germany. / She is German.', why: 'Germany ülkedir (from ister), German milliyettir.' }
        ],
        ccq: [
          { q: '"I am from Spanish" doğru mu, yanlış mı? Nasıl düzeltiriz?', a: 'Yanlış! "I am Spanish" veya "I am from Spain".' },
          { q: 'İzmir Türkiye\'nin hangi yönündedir (north / south / east / west)?', a: 'In the west!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada "2 Sütun" şablonunu aç: Sol sütun ÜLKE (from + ...), Sağ sütun MİLLİYET.',
          challenge: 'Ünlü bir çizgi film karakterinin veya futbolcunun ülkesini ve milliyetini 2 cümleyle söylet.'
        },
        homework: '5 ülke seç; her biri için "He/She is from [Ülke]. He/She is [Milliyet]." cümlelerini yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Ülke (from) vs. Milliyet & Yönler',
        formulas: [
          { pattern: 'Where are you from? → I am from + ÜLKE', example: 'I am from Türkiye. / He is from Italy.', tr: 'Türkiyeliyim. / O İtalya\'dan.' },
          { pattern: 'What nationality...? → Özne + am/is/are + MİLLİYET', example: 'I am Turkish. / She is Japanese.', tr: 'Ben Türküm. / O Japon.' },
          { pattern: 'in the north / south / east / west', example: 'Trabzon is in the north of Türkiye.', tr: 'Trabzon Türkiye\'nin kuzeyindedir.' }
        ],
        tip: 'Altın Kural: FROM varsa ÜLKE, FROM yoksa MİLLİYET!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Dünya Haritası Isınması', teacherAction: '3 ülke ismi söyle, çocuğun aklına gelen ilk şeyi sor.', studentAction: 'Ülkeleri ve yönleri tahmin eder.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 ülke/milliyet/yön kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: '2 Sütun Tahtası', teacherAction: 'Beyaz Tahtada "Ülke vs Milliyet" 2 sütun karşılaştırması yap.', studentAction: 'Verilen 4 ülkenin milliyetini eşleştirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Doğru from/milliyet cümleleri kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Uluslararası Kamp Rol Yapma', teacherAction: 'Farklı ülkeden gelen kamp arkadaşını canlandır.', studentAction: 'Ülke ve milliyet sorup yanıtlar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g4-u3',
      number: 3,
      mebTag: 'MEB 4. Sınıf · Ünite 3',
      title: 'Cartoon Characters',
      trTitle: 'Çizgi Film Karakterleri & Yetenekler',
      emoji: '🦸',
      objectives: [
        'Çizgi film kahramanlarının yeteneklerini "can / can\'t" ile anlatma',
        '"Whose...?" sorusuyla bir eşyanın kime ait olduğunu sorma',
        'İyelik sıfatlarını (my, your, his, her, its) doğru kullanma'
      ],
      warmup: '"En sevdiğin çizgi film veya süper kahraman kim? Neler yapabiliyor?" sorusuyla dersi başlat.',
      teachingGuide: {
        summary: 'Bu ünite 3. sınıftaki "can / can\'t" becerisini bir adım ileri taşır ve sahiplik bildiren "Whose...? / my, his, her" yapılarını ekler. Çocuklar kendi süper kahramanlarını tasarlayarak hem konuşma hem yazma pratiği yapar.',
        keyPoints: [
          '"Whose + eşya + is this?" = "Bu kimin ...sı?" (Örn: "Whose bike is this?" → "It is his bike.")',
          'Erkekler için "his", kadınlar/kızlar için "her", hayvanlar/nesneler için "its" kullanılır.',
          'Yetenek fiilleri: carry heavy things, dive, catch, take pictures, play the guitar, do puzzles.',
          'İki yeteneği zıtlık bildirerek bağlamak için "but" kullanılır: "He can jump high, but he can\'t fly."'
        ],
        commonMistakes: [
          { wrong: 'Who bag is this?', right: 'Whose bag is this?', why: '"Kim" = Who; "Kimin" = Whose! İkisi sık karıştırılır.' },
          { wrong: 'This is she guitar.', right: 'This is her guitar.', why: '"O (kız)" = she; "Onun (kız)" = her!' }
        ],
        ccq: [
          { q: '"Bu kimin şapkası?" diye sorarken "Who" mu deriz, "Whose" mu?', a: 'Whose hat is this?' },
          { q: 'Erkek kahramanın arabası için "his car" mı, "her car" mı kullanılır?', a: 'his car!' }
        ],
        differentiation: {
          support: 'he → his, she → her eşleşmesini tahtada oklarla gösterip 4 hızlı sözlü soru sor.',
          challenge: 'Öğrenci kendi çizgi film kahramanını 4 cümleyle (2 can, 1 can\'t, 1 eşyası) anlatsın.'
        },
        homework: 'Sevdiğin bir çizgi film karakterini çiz, yapabildiği 2 şeyi ve yapamadığı 1 şeyi yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Whose...? · his / her · Can / Can\'t',
        formulas: [
          { pattern: 'Whose + eşya + is this?', example: 'Whose camera is this? — It is her camera.', tr: 'Bu kimin kamerası? — Onun kamerası.' },
          { pattern: 'He → his / She → her / I → my', example: 'This is Ali. His superpower is speed.', tr: 'Bu Ali. Onun süper gücü hız.' },
          { pattern: 'Özne + can + V1, but + can\'t + V1', example: 'He can dive deep, but he can\'t fly.', tr: 'Derine dalabilir ama uçamaz.' }
        ],
        tip: 'Who (Kim?) vs. Whose (Kimin?) farkını mutlaka tahtada yan yana yaz!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Süper Kahraman Sohbeti', teacherAction: 'En sevdiği çizgi film karakterini ve güçlerini sor.', studentAction: 'Karakterin 2 yeteneğini söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 aksiyon & kahraman kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Bağlamda Kelime çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Whose & his/her', teacherAction: 'Whose ile his/her kullanımını örneklerle anlat, CCQ sor.', studentAction: 'Gösterilen 3 eşyayı "his/her" ile eşleştirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu aç.', studentAction: 'Kahraman cümleleri dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Kahraman Tanıtımı', teacherAction: 'Rol yapmada öğrenci kendi kahramanını tanıtsın.', studentAction: '3 cümleyle sunum yapar.', launchTab: 'report' }
      ]
    },
    {
      id: 'g4-u4',
      number: 4,
      mebTag: 'MEB 4. Sınıf · Ünite 4',
      title: 'Free Time',
      trTitle: 'Boş Zaman & Hobiler',
      emoji: '🎨',
      objectives: [
        'Boş zaman aktivitelerini "-ing" ile ifade etme (reading comics, riding a scooter, planting trees)',
        '"I like / I dislike / I don\'t like + V-ing" ile beğeni bildirme',
        '"Do you like...?" sorusuna kısa cevap verme ve "Say that again, please" ile tekrar isteme'
      ],
      warmup: '"Hafta sonu ödevin bitince ilk ne yapmayı seversin?" sorusuyla öğrencinin gerçek hobilerini öğren.',
      teachingGuide: {
        summary: 'Bu ünite çocukların kendi ilgi alanlarını İngilizce anlatabildiği çok motive edici bir konudur. "like / dislike" fiillerinden sonra gelen eyleme "-ing" getirme alışkanlığı burada kazandırılır.',
        keyPoints: [
          '"like / love / dislike / don\'t like" fiillerinden sonra başka bir fiil gelirse sonuna "-ing" eklenir: "I like drawing pictures."',
          'Soru sorarken "Do you like + V-ing?" kullanılır → "Yes, I do. / No, I don\'t."',
          'Anlamadığında kibarca tekrar isteme kalıpları: "Pardon me?", "Say that again, please.", "Slowly, please."',
          'Yazım ipucu: Sonu "e" ile biten fiillerde "-ing" gelince "e" düşer: ride → riding, dance → dancing!'
        ],
        commonMistakes: [
          { wrong: 'I like read comics.', right: 'I like reading comics.', why: '"like" sonrasında gelen fiil "-ing" alır.' },
          { wrong: 'Do you like swimming? — Yes, I am.', right: 'Yes, I do.', why: '"Do you...?" sorusunun kısa cevabı "do / don\'t" ile verilir, "am" ile değil!' }
        ],
        ccq: [
          { q: '"Bisiklet sürmeyi severim" nasıl söylenir: "I like ride" mı, "I like riding" mi?', a: 'I like riding a bike!' },
          { q: '"Do you like colouring?" sorusuna "Evet" diye nasıl kısa cevap verirsin?', a: 'Yes, I do!' }
        ],
        differentiation: {
          support: 'Tahtada gülen yüz (😊 I like...) ve üzgün yüz (😕 I dislike...) altına hobileri sürükleyip yazdır.',
          challenge: 'Öğrenci öğretmene 3 "Do you like + V-ing?" sorusu sorup cevapları not etsin.'
        },
        homework: 'Sevdiğin 3 boş zaman etkinliğini ("I like ...-ing") ve sevmediğin 2 etkinliği ("I don\'t like ...-ing") yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Like / Dislike + V-ing',
        formulas: [
          { pattern: 'I like / love + V-ing', example: 'I like reading comics and flying a kite.', tr: 'Çizgi roman okumayı ve uçurtma uçurmayı severim.' },
          { pattern: 'I dislike / don\'t like + V-ing', example: 'I don\'t like watching cartoons at night.', tr: 'Gece çizgi film izlemeyi sevmem.' },
          { pattern: 'Do you like + V-ing?', example: 'Do you like planting trees? — Yes, I do!', tr: 'Ağaç dikmeyi sever misin? — Evet!' }
        ],
        tip: 'Soru "Do you...?" ile başlıyorsa cevapta da mutlaka "do / don\'t" bulunur!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Hafta Sonu Sohbeti', teacherAction: 'Boş zaman hobilerini sor.', studentAction: 'Sevdiği 2 aktiviteyi paylaşır.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 boş zaman aktivitesini Kelime Stüdyosunda çalış.', studentAction: 'Hızlı Test ve Eşleştirme yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: like + V-ing', teacherAction: '"-ing" kuralını ve "Yes, I do" cevabını tahtada göster.', studentAction: '3 "I like" ve 1 "I don\'t like" cümlesi kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu aç.', studentAction: 'Hobi cümlelerini dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Hobi Röportajı', teacherAction: 'Öğrenci seni röportaj yapsın ("Do you like...?").', studentAction: '3 soru sorar ve not alır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g4-u5',
      number: 5,
      mebTag: 'MEB 4. Sınıf · Ünite 5',
      title: 'My Day',
      trTitle: 'Günüm, Rutinler & Saatler',
      emoji: '⏰',
      objectives: [
        'Günlük rutinleri sırasıyla anlatma (wake up, wash my face, brush my teeth, get dressed, do homework)',
        'Tam ve buçuk saatleri söyleme ("It is seven o\'clock", "at half past eight")',
        'Haftanın günlerini ve günün bölümlerini doğru edatla kullanma (in the morning, on Monday, at 7 o\'clock)'
      ],
      warmup: 'Tahtaya yuvarlak bir saat çiz! "Saat kaçta uyanırsın? Saat kaçta uyursun?" diye sorarak günün akışını başlat.',
      teachingGuide: {
        summary: 'Bu ünite çocukların kendi günlük programlarını İngilizce anlatabildiği çok pratik bir zaman ve rutin ünitesidir. Zaman edatları olan "at (saat), on (gün), in (günün bölümü)" üçlüsü görsel piramit ile öğretilir.',
        keyPoints: [
          'Saatlerden önce daima "at" gelir: "I wake up at seven o\'clock."',
          'Haftanın günlerinden önce daima "on" gelir: "on Monday", "on Sunday".',
          'Günün bölümlerinde "in" kullanılır (in the morning, in the afternoon, in the evening) — tek istisna: "at night"!',
          'Tam saat: "seven o\'clock" (07:00), Buçuk saat: "half past seven" (07:30).'
        ],
        commonMistakes: [
          { wrong: 'I go to bed in nine o\'clock.', right: 'I go to bed at nine o\'clock.', why: 'Saatlerin önünde her zaman "at" kullanılır.' },
          { wrong: 'I play football in Sunday.', right: 'I play football on Sunday.', why: 'Haftanın günlerinin önünde her zaman "on" kullanılır.' }
        ],
        ccq: [
          { q: '"Saat 8\'de" derken "in / on / at" hangisi gelir? Peki "Pazartesi günü" derken?', a: 'at eight o\'clock / on Monday.' },
          { q: '08:30 İngilizce nasıl söylenir?', a: 'Half past eight!' }
        ],
        differentiation: {
          support: 'Beyaz Tahta → "⏳ Zaman Çizelgesi" şablonunda Sabah · Öğlen · Akşam diye 3 kutu yapıp rutinleri yerleştir.',
          challenge: 'Öğrenci hafta içi bir gününü sabah uyanmaktan gece uyumaya kadar 5 cümleyle anlatsın.'
        },
        homework: 'Kendi "My Day" çizelgeni hazırla: 5 rutin + saatlerini ("I ... at ...") yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: at / on / in & Günlük Rutinler',
        formulas: [
          { pattern: 'I + rutin fiili + at + saat', example: 'I wake up at seven o\'clock.', tr: 'Saat yedide uyanırım.' },
          { pattern: 'in the morning / afternoon / evening', example: 'I do my homework in the afternoon.', tr: 'Öğleden sonra ödevimi yaparım.' },
          { pattern: 'on + gün / at night', example: 'I meet my friends on Saturday.', tr: 'Cumartesi günü arkadaşlarımla buluşurum.' }
        ],
        tip: 'Kısa kod: SAAT → AT · GÜN → ON · SABAH/ÖĞLE/AKŞAM → IN (gece → at night!).'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Saat Çizme Isınması', teacherAction: 'Tahtaya 2 saat çizip saatleri sor.', studentAction: 'Tam ve buçuk saatleri söyler.', launchTab: 'board' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 günlük rutin kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Bağlamda Kelime ve Harf Atölyesi yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Zaman Çizelgesi Tahtası', teacherAction: 'at / on / in üçlüsünü tahtada şemayla anlat.', studentAction: 'Sabah-öğlen-akşam 1\'er rutin söyler.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Rutin cümlelerini sıraya dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Benim Günüm Sunumu', teacherAction: 'Rol yapmada öğrenci bir gününü 4 cümleyle anlatsın.', studentAction: 'Kendi programını sunar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g4-u6',
      number: 6,
      mebTag: 'MEB 4. Sınıf · Ünite 6',
      title: 'Fun with Science',
      trTitle: 'Bilimle Eğlence & Yer Edatları',
      emoji: '🔬',
      objectives: [
        'Basit deney talimatlarını anlama ve verme (mix, fold, cut, pour, water the plant, freeze)',
        'Renk karışımlarını İngilizce ifade etme ("Mix blue and yellow, you get green!")',
        'Yer edatlarını genişletme (in, on, under, near, behind, in front of)'
      ],
      warmup: 'Renk büyüsü sorusu: "Mavi ile sarıyı karıştırırsak hangi renk çıkar? Kırmızı ile beyaz karışırsa?" ("Mix blue and yellow → green!")',
      teachingGuide: {
        summary: '4. sınıfın en yaratıcı ünitelerinden biridir! Basit deney fiilleriyle emir cümleleri kurulur ve yer edatları "near (yanında), behind (arkasında), in front of (önünde)" ile zenginleştirilir.',
        keyPoints: [
          'Deney adımları emir kipiyle (yalın fiil) yazılır: "Cut the paper", "Fold the box", "Mix red and yellow", "Water the seeds".',
          'Yeni yer edatları: "behind" (arkasında), "in front of" (önünde), "near / next to" (yanında/yakınında).',
          'Bir deney malzemesinin yerini sorma: "Where are the goggles?" → "They are on the table / near the jar."',
          'Tekil nesne için "Where is... → It is...", çoğul nesne için "Where are... → They are..." kullanılır!'
        ],
        commonMistakes: [
          { wrong: 'Where is the goggles?', right: 'Where are the goggles?', why: '"goggles" (koruyucu gözlük) ve "scissors" çoğuldur; "are / They are" ister.' },
          { wrong: 'The jar is front of the box.', right: 'The jar is in front of the box.', why: '"önünde" kalıbı 3 kelimedir: "in front of" ("in" unutulmamalı).' }
        ],
        ccq: [
          { q: 'Kavanoz kutunun ARKASINDAYSA hangisi: "behind" mı, "in front of" mu?', a: 'behind!' },
          { q: '"Kâğıdı katla" demek için hangi fiili kullanırız: "cut" mı, "fold" mu?', a: 'Fold the paper!' }
        ],
        differentiation: {
          support: 'Beyaz Tahta → "📦 Yer Edatları Kutusu" şablonuna "behind" ve "in front of" ekleyerek görselleştir.',
          challenge: 'Öğrenciden 3 adımlı bir bitki yetiştirme deneyi anlatmasını iste (Put soil → Plant seed → Water it).'
        },
        homework: '2 renk karışımı cümlesi ("Mix ... and ..., you get ...") ve 3 yer edatı cümlesi yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Deney Fiilleri & Geniş Yer Edatları',
        formulas: [
          { pattern: 'Mix / Pour / Cut / Fold + nesne', example: 'Mix yellow and blue to get green!', tr: 'Yeşil elde etmek için sarı ve maviyi karıştır!' },
          { pattern: 'behind / in front of / near', example: 'The magnifying glass is in front of the jar.', tr: 'Büyüteç kavanozun önünde.' },
          { pattern: 'Where is it? vs. Where are they?', example: 'Where are the test tubes? — They are near the box.', tr: 'Deney tüpleri nerede? — Kutunun yanında.' }
        ],
        tip: 'Elindeki bir bardak ve kalemle kamerada "behind / in front of / near" gösterisi yapmak 10 saniyede kalıcı öğrenme sağlar!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Renk Karışımı Isınması', teacherAction: '3 renk karışımı bilmecesi sor.', studentAction: 'Sonuç renkleri İngilizce tahmin eder.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 bilim & deney kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Görsel tablo ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Beyaz Tahta Deney Masası', teacherAction: 'Yer Edatları şablonunda "behind / in front of / near" çiz.', studentAction: 'Malzemelerin yerini tam cümleyle tarif eder.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu aç.', studentAction: 'Deney yönergelerini dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Küçük Bilim İnsanı', teacherAction: 'Rol yapmada 3 adımlı mini deney yönergesi verdir.', studentAction: 'Öğretmeni yönlendirerek deneyi anlatır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g4-u7',
      number: 7,
      mebTag: 'MEB 4. Sınıf · Ünite 7',
      title: 'Jobs',
      trTitle: 'Meslekler & İş Yerleri',
      emoji: '👩‍⚕️',
      objectives: [
        'Temel meslekleri ve çalışma yerlerini eşleştirme (doctor-hospital, chef-restaurant, vet-clinic, pilot-airport, firefighter-fire station)',
        '"What is his/her job?" ve "Where does he/she work?" sorularını kurma',
        '3. tekil şahıs "-s" takısına giriş ("She works at a school", "He helps animals")'
      ],
      warmup: '"Büyüyünce ne olmak istersin? Ailende kim hangi mesleği yapıyor?" sorusuyla başla.',
      teachingGuide: {
        summary: 'Bu ünitede çocuklar hem meslekleri hem iş yerlerini öğrenir, hem de ilk kez "he / she" özneleriyle geniş zamanda fiile "-s" gelmesiyle ("works / helps / teaches / cooks") sistemli şekilde tanışır.',
        keyPoints: [
          'Meslek sorusu: "What is your/his/her job?" veya "What does she do?" → "She is a vet." (Mesleklerden önce "a / an" unutulmaz!).',
          'İş yeri sorusu: "Where does he/she work?" → "He works at a fire station."',
          '3. tekil şahıs (He / She) olumlu cümlede fiile "-s / -es" gelir: work → works, help → helps, cook → cooks, teach → teaches.',
          'Meslek + Ne yapar eşleştirmesi: A chef cooks food. A vet helps animals. A pilot flies planes.'
        ],
        commonMistakes: [
          { wrong: 'My mother is doctor.', right: 'My mother is a doctor.', why: 'Tekil meslek isimlerinin önüne mutlaka "a / an" gelir.' },
          { wrong: 'She work at a hospital.', right: 'She works at a hospital.', why: '"He / She" öznesiyle geniş zamanda fiil "-s" alır.' }
        ],
        ccq: [
          { q: '"O bir aşçı" derken "He is chef" mi, "He is a chef" mi?', a: 'He is a chef!' },
          { q: 'Veteriner nerede çalışır ve kimlere yardım eder?', a: 'A vet works at a clinic and helps animals.' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada "Meslek → İş Yeri → Ne Yapar?" 3 aşamalı eşleştirme tablosu kur.',
          challenge: 'Öğrenci bir meslek seçsin ama adını söylemesin; sadece 2 ipucu versin ("I work at a school, I teach kids"), öğretmen tahmin etsin!'
        },
        homework: '4 meslek seçip her biri için meslek + iş yeri + görevini yaz ("A firefighter works at a fire station and puts out fires.").'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Meslekler (a/an) & works / helps',
        formulas: [
          { pattern: 'He / She is + a / an + meslek', example: 'She is a vet. / He is an engineer.', tr: 'O bir veteriner. / O bir mühendis.' },
          { pattern: 'Where does he/she work?', example: 'A chef works at a restaurant.', tr: 'Bir aşçı restoranda çalışır.' },
          { pattern: 'He / She + fiil(-s) + nesne', example: 'A teacher teaches students at school.', tr: 'Öğretmen okulda öğrencilere ders anlatır.' }
        ],
        tip: 'Mesleklerden önce "a / an" (a doctor, an artist) ve He/She fiilinde "-s" (works) bu ünitenin iki kilit taşıdır!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Hayalimdeki Meslek', teacherAction: 'Büyüyünce olmak istediği mesleği sor.', studentAction: 'Hayalindeki mesleği söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 meslek & iş yerini Kelime Stüdyosunda tanıt.', studentAction: 'Eşleştirme ve Bağlamda Kelime çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: a/an & works', teacherAction: '"is a doctor" ve "works" -s takısını tahtada vurgula.', studentAction: '3 mesleği iş yeriyle eşleştirip cümle kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Meslek Tahmini & Kutu', teacherAction: 'Kutu Oyunu + "Ben Hangi Mesleğim?" rol yapması oyna.', studentAction: 'İpuçlarından mesleği bulur.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Kapanış & Ödev', teacherAction: 'Yıldızları say ve 4 meslek ödevini ver.', studentAction: 'Günün 3 yeni mesleğini tekrarlar.', launchTab: 'report' }
      ]
    },
    {
      id: 'g4-u8',
      number: 8,
      mebTag: 'MEB 4. Sınıf · Ünite 8',
      title: 'My Clothes',
      trTitle: 'Kıyafetlerim & Mevsimler',
      emoji: '🧣',
      objectives: [
        'Dört mevsimi (spring, summer, autumn, winter) ve hava durumlarını eşleştirme',
        'Mevsime uygun kıyafetleri söyleme (gloves, scarf, boots, sunglasses, t-shirt, trousers)',
        '"May I borrow your...?" ile kibarca eşya ödünç isteme'
      ],
      warmup: '"Şu an hangi mevsimdeyiz? Kışın karda oynarken hangi 3 şeyi giyersin?" sorusuyla derse gir.',
      teachingGuide: {
        summary: 'Bu ünite mevsimler, hava durumu ve kıyafetler arasında mantıksal bağ kurar. Ayrıca "May I borrow your umbrella?" kalıbıyla 1. ünitedeki kibar izin yapısını yeni bağlamda pekiştirir.',
        keyPoints: [
          'Dört mevsimle "in" kullanılır: "in summer", "in winter", "in spring", "in autumn (fall)".',
          'Çift giyilen eşyalar (gloves, boots, socks, sunglasses, trousers) çoğuldur; "a" almaz ve "are" ile kullanılır: "My boots are brown."',
          'Ödünç isteme: "May I borrow your sunglasses?" → "Sure, here you are! / Sorry, it is broken."',
          'Öneri cümlesi: "It is snowy in winter. Wear your gloves and scarf!"'
        ],
        commonMistakes: [
          { wrong: 'I wear a gloves.', right: 'I wear gloves. / a pair of gloves.', why: 'Eldiven, bot, gözlük gibi çift eşyaların önüne tekil "a" konmaz.' },
          { wrong: 'My sunglasses is black.', right: 'My sunglasses are black.', why: '"sunglasses" çoğul kabul edilir, "are" ister.' }
        ],
        ccq: [
          { q: 'Yazın güneşli havada hangisini giyersin: "scarf" mı, "sunglasses" mı?', a: 'sunglasses!' },
          { q: 'Arkadaşının şemsiyesini ödünç almak için nasıl sorarsın?', a: 'May I borrow your umbrella?' }
        ],
        differentiation: {
          support: 'Tahtayı 4 mevsime böl; her mevsim kutusuna 2 kıyafet çizip adını yazdır.',
          challenge: 'Öğrenci 2 farklı mevsim için "In winter it is..., so I wear..." cümleleri kursun.'
        },
        homework: 'En sevdiğin mevsimi çiz, hava durumunu ve o mevsimde giydiğin 4 kıyafeti İngilizce yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Mevsimler, Kıyafetler & Borrow',
        formulas: [
          { pattern: 'In + mevsim, it is + hava', example: 'In winter, it is cold and snowy.', tr: 'Kışın hava soğuk ve karlıdır.' },
          { pattern: 'Wear / Put on + kıyafet', example: 'Wear your warm scarf and gloves!', tr: 'Sıcak atkını ve eldivenlerini giy!' },
          { pattern: 'May I borrow your ...?', example: 'May I borrow your umbrella? — Of course!', tr: 'Şemsiyeni ödünç alabilir miyim? — Elbette!' }
        ],
        tip: 'Çift eşyalar (boots, gloves, sunglasses, trousers) daima çoğuldur ve "a" almaz!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Mevsim Isınması', teacherAction: '4 mevsimi sor ve bugün ne giydiğini söylet.', studentAction: 'Üzerindeki 2 kıyafeti İngilizce sayar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 kıyafet & mevsim kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Harf Atölyesi ve Eşleştirme yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: 4 Mevsim Gardırobu', teacherAction: 'Mevsim-kıyafet eşleşmesini ve "May I borrow..." kalıbını anlat.', studentAction: 'Her mevsime 2 kıyafet önerir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Kıyafet ve mevsim cümleleri kurar.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Ödünç Alma Rol Yapma', teacherAction: 'Aniden yağmur/güneş başladı senaryosunu canlandır.', studentAction: '"May I borrow...?" diyerek uygun eşyayı ister.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g4-u9',
      number: 9,
      mebTag: 'MEB 4. Sınıf · Ünite 9',
      title: 'My Friends',
      trTitle: 'Arkadaşlarım & Dış Görünüş',
      emoji: '🧑‍🤝‍🧑',
      objectives: [
        'Fiziksel özellikleri tarif etme (tall, short, slim, curly hair, straight hair, moustache, beard)',
        '"is" (boy/yapı/yaş) ile "has got" (saç/göz/sakal) ayrımını doğru yapma',
        '"What does he/she look like?" sorusunu anlama ve cevaplama'
      ],
      warmup: '"Tahmin Et Kim?" (Guess Who) oyunu: Bir aile üyesini veya çizgi film karakterini saç ve göz rengiyle tarif et, öğrenci tahmin etsin!',
      teachingGuide: {
        summary: '4. sınıftan 7. sınıfa kadar sık sık karşımıza çıkan dış görünüş tarifinde en kritik kural **"is + boy/yapı"** ile **"has got + saç/göz/bıyık"** ayrımıdır. Bu ayrımı renkli iki kutuyla öğretmek öğrencinin tüm ortaokul boyunca doğru cümle kurmasını sağlar.',
        keyPoints: [
          'Boy, kilo, yaş ve genel görünüş için "am / is / are" kullanılır: "She is tall and slim." / "He is young."',
          'Saç, göz, sakal, bıyık, başörtüsü, gözlük için "have got / has got" kullanılır: "She has got long curly hair." / "He has got green eyes."',
          'Soru kalıbı: "What does he/she look like?" (Dış görünüşü nasıl?).',
          'Saç tarifinde sıfat sırası: uzunluk + şekil + renk + hair → "long straight black hair".'
        ],
        commonMistakes: [
          { wrong: 'She is long curly hair.', right: 'She has got long curly hair.', why: 'Saç ve göz özelliklerinde "is" değil "has got" kullanılır.' },
          { wrong: 'He has got tall.', right: 'He is tall.', why: 'Boy ve kilo sıfatlarında "has got" değil "is" kullanılır.' }
        ],
        ccq: [
          { q: '"Kıvırcık saçları var" derken "She is" mi, "She has got" mı kullanırız?', a: 'She has got curly hair!' },
          { q: '"Uzun boylu" derken "He has got tall" mı, "He is tall" mı?', a: 'He is tall!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 2 sütun aç: [IS → tall, short, slim, young, old] vs. [HAS GOT → hair, eyes, beard, moustache].',
          challenge: 'Öğrenci kendi en yakın arkadaşını 4 cümleyle tarif etsin (hem "is" hem "has got" kullanarak).'
        },
        homework: 'En yakın arkadaşının veya bir aile üyesinin portresini çiz; altına 2 "is" ve 2 "has got" cümlesi yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: IS (Boy/Yapı) vs. HAS GOT (Saç/Göz)',
        formulas: [
          { pattern: 'He / She IS + boy / yapı / yaş', example: 'My friend is tall, slim and young.', tr: 'Arkadaşım uzun, ince ve genç.' },
          { pattern: 'He / She HAS GOT + saç / göz / sakal', example: 'She has got long wavy brown hair.', tr: 'Onun uzun dalgalı kahverengi saçları var.' },
          { pattern: 'What does he/she look like?', example: 'He has got a beard and green eyes.', tr: 'Sakalı ve yeşil gözleri var.' }
        ],
        tip: 'İki kuralı asla karıştırma: BOY/YAPI = IS · SAÇ/GÖZ/BIYIK = HAS GOT!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Guess Who Isınması', teacherAction: 'Ünlü bir karakteri tarif et, öğrenci tahmin etsin.', studentAction: 'İpuçlarıyla karakteri bulur.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 dış görünüş kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Bağlamda Kelime ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: '2 Sütun Tahtası', teacherAction: '"IS" vs "HAS GOT" ayrımını Beyaz Tahtada 2 sütunla anlat.', studentAction: '6 özelliği doğru sütuna yerleştirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Tarif cümlelerini doğru kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Arkadaşımı Tarif Et', teacherAction: 'Rol yapmada öğrenci bir arkadaşını anlatsın, sen tahtaya çiz!', studentAction: 'İngilizce tarif eder ve çizimi kontrol eder.', launchTab: 'board' }
      ]
    },
    {
      id: 'g4-u10',
      number: 10,
      mebTag: 'MEB 4. Sınıf · Ünite 10',
      title: 'Food and Drinks',
      trTitle: 'Yiyecekler, İçecekler & İkram',
      emoji: '🧁',
      objectives: [
        'Yiyecek ve içecekleri tanıma (cupcake, honey, butter, yoghurt, bread, tea, coffee, olives)',
        'Açlık/susuzluk ifade etme ("I am hungry / thirsty" — "I feel full")',
        'İkram etme ve yanıt verme ("Would you like some...?", "Want a/some...?", "Yes, please / No, thanks, I am full")'
      ],
      warmup: '"Çok acıktın ve önünde kocaman bir kahvaltı masası var! İlk seçeceğin 3 yiyecek ne olurdu?"',
      teachingGuide: {
        summary: '4. sınıfın kapanış ünitesi günlük hayatta en sık kullanılan ikram ve yemek diyaloğunu pekiştirir. "some" (biraz) ile tekil "a/an" kullanımına sezdirme yoluyla giriş yapılır.',
        keyPoints: [
          'İkram kalıpları: "Would you like some honey?", "Do you want a cupcake?", "What about some tea?"',
          'Kabul etme: "Yes, please! Yummy!" — Reddetme + neden: "No, thanks. Maybe later." / "No, thank you. I am full."',
          'Sayılamayan gıdalarda (water, milk, honey, bread, butter, soup) "a" konmaz; "some" kullanılır: "some honey", "some bread".',
          'Durum ifadeleri: "I am hungry" (açım), "I am thirsty" (susamışım), "I am full" (tokum).'
        ],
        commonMistakes: [
          { wrong: 'Would you like a honey?', right: 'Would you like some honey?', why: 'Bal, süt, su, tereyağı gibi sayılamayan gıdalarda "a" değil "some" kullanılır.' },
          { wrong: 'I am full. Yes, please!', right: 'I am full. No, thank you!', why: '"full" = tok! Tok olan kişi ikramı kibarca "No, thank you" diye reddeder.' }
        ],
        ccq: [
          { q: '"I am full" diyen bir öğrenci aç mıdır, tok mudur?', a: 'Toktur!' },
          { q: 'Tereyağı ikram ederken "a butter" mı deriz, "some butter" mı?', a: 'some butter!' }
        ],
        differentiation: {
          support: 'Kahvaltı masası çiz, her yiyeceğin yanına "a" mı "some" mı geleceğini etiketlet.',
          challenge: 'Öğrenci ev sahibi olsun ve öğretmene 3 farklı ikramda bulunup tepkilere göre sohbeti sürdürsün.'
        },
        homework: 'Ailenle kurduğun hayali bir kahvaltı diyaloğunu 4 satırda İngilizce yaz (ikram + kabul + reddetme içersin).'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Would you like...? & a / some',
        formulas: [
          { pattern: 'Would you like + some + sayılamayan?', example: 'Would you like some honey and butter?', tr: 'Biraz bal ve tereyağı ister misin?' },
          { pattern: 'Do you want + a + sayılabilen?', example: 'Do you want a cupcake? — Yes, please!', tr: 'Bir kapkek ister misin? — Evet, lütfen!' },
          { pattern: 'I am hungry / thirsty / full', example: 'No, thank you. I am full!', tr: 'Hayır, teşekkürler. Tokum!' }
        ],
        tip: 'Sıvılar ve sürülebilir/dilimlenen gıdalar (milk, honey, bread, butter) → SOME!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Kahvaltı Masası Isınması', teacherAction: 'En sevdiği 3 kahvaltılık yiyeceği sor.', studentAction: 'Yiyecekleri sayar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 yiyecek & içecek kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: a vs. some', teacherAction: 'Sayılabilen ("a cupcake") vs. sayılamayan ("some honey") ayrımını göster.', studentAction: '6 yiyeceği doğru kutuya yerleştirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Piknik İkramı & Kutu', teacherAction: 'Cümle Tahtası + "Piknik Sepeti" rol yapması oyna.', studentAction: 'İkramda bulunur, kabul/reddeder.', launchTab: 'speaking' },
        { time: '40–45 dk', stage: 'Kutu Oyunu & Kapanış', teacherAction: 'Son 3 Kutu Oyunu sorusuyla 4. sınıf ünitesini kutla.', studentAction: 'Yıldızlarını toplar.', launchTab: 'quiz' }
      ]
    }
  ],
  flashcards: [
    // Unit 1: Classroom Rules
    { id: 'g4-u1-w1', unitId: 'g4-u1', emoji: '🚪', en: 'come in', pos: 'fiil kalıbı', syllables: 'come · in', tr: 'içeri girmek', chunk: 'May I come in?', example: 'Excuse me, teacher! May I come in?', note: 'Sınıfa girerken en sık kullanılan izin cümlesi.' },
    { id: 'g4-u1-w2', unitId: 'g4-u1', emoji: '✏️', en: 'pencil sharpener', pos: 'isim', syllables: 'pen-cil · sharp-en-er', tr: 'kalemtıraş', chunk: 'give me the pencil sharpener', example: 'Give me the pencil sharpener, please.', note: 'sharp (keskin) kelimesinden gelir.' },
    { id: 'g4-u1-w3', unitId: 'g4-u1', emoji: '💡', en: 'turn on', pos: 'fiil kalıbı', syllables: 'turn · on', tr: 'açmak (ışık / cihaz)', chunk: 'turn on the light', example: 'It is dark. May I turn on the light?', note: 'Zıttı: "turn off" (kapatmak).' },
    { id: 'g4-u1-w4', unitId: 'g4-u1', emoji: '🔌', en: 'turn off', pos: 'fiil kalıbı', syllables: 'turn · off', tr: 'kapatmak (ışık / cihaz)', chunk: 'turn off the light', example: 'Please turn off the lights when you leave.', note: 'Kapı/pencere için "close", elektrikli cihaz için "turn off".' },
    { id: 'g4-u1-w5', unitId: 'g4-u1', emoji: '🧽', en: 'clean the board', pos: 'fiil kalıbı', syllables: 'clean · the · board', tr: 'tahtayı silmek', chunk: 'May I clean the board?', example: 'May I clean the board, teacher?', note: 'Sınıf nöbetçisinin favori cümlesi.' },
    { id: 'g4-u1-w6', unitId: 'g4-u1', emoji: '🤝', en: 'here you are', pos: 'kalıp', syllables: 'here · you · are', tr: 'buyurun / al bakalım', chunk: 'Here you are! — Thank you!', example: 'Give me the ruler, please. — Here you are!', note: 'Birine bir şey uzatırken söylenir.' },
    { id: 'g4-u1-w7', unitId: 'g4-u1', emoji: '🤫', en: 'be quiet', pos: 'kalıp', syllables: 'be · qui-et', tr: 'sessiz olmak', chunk: 'be quiet, please', example: 'Please be quiet in the library.', note: 'quite (oldukça) ile yazım farkına dikkat!' },
    { id: 'g4-u1-w8', unitId: 'g4-u1', emoji: '🔢', en: 'forty', pos: 'sayı', syllables: 'for-ty', tr: 'kırk (40)', chunk: 'forty students', example: 'There are forty books on the shelf.', note: '"u" harfi YOKTUR (fourty yazılmaz!).' },

    // Unit 2: Nationality
    { id: 'g4-u2-w1', unitId: 'g4-u2', emoji: '🇹🇷', en: 'Turkish', pos: 'sıfat (milliyet)', syllables: 'Tur-kish', tr: 'Türk', chunk: 'from Türkiye / Turkish', example: 'I am from Türkiye. I am Turkish.', note: 'Daima büyük harfle başlar.' },
    { id: 'g4-u2-w2', unitId: 'g4-u2', emoji: '🇯🇵', en: 'Japanese', pos: 'sıfat (milliyet)', syllables: 'Jap-a-nese', tr: 'Japon', chunk: 'from Japan / Japanese', example: 'Kenji is from Japan. He is Japanese.', note: 'Japan (ülke) → Japanese (milliyet).' },
    { id: 'g4-u2-w3', unitId: 'g4-u2', emoji: '🇩🇪', en: 'German', pos: 'sıfat (milliyet)', syllables: 'Ger-man', tr: 'Alman', chunk: 'from Germany / German', example: 'Lukas is from Germany. He is German.', note: 'Germany (ülke) → German (milliyet).' },
    { id: 'g4-u2-w4', unitId: 'g4-u2', emoji: '🇪🇸', en: 'Spanish', pos: 'sıfat (milliyet)', syllables: 'Span-ish', tr: 'İspanyol', chunk: 'from Spain / Spanish', example: 'Maria is from Spain. She is Spanish.', note: 'Spain (ülke) → Spanish (milliyet).' },
    { id: 'g4-u2-w5', unitId: 'g4-u2', emoji: '🇮🇹', en: 'Italian', pos: 'sıfat (milliyet)', syllables: 'I-tal-ian', tr: 'İtalyan', chunk: 'from Italy / Italian', example: 'Marco is Italian. He loves pasta.', note: 'Italy → Italian.' },
    { id: 'g4-u2-w6', unitId: 'g4-u2', emoji: '🧭', en: 'north', pos: 'isim (yön)', syllables: 'north', tr: 'kuzey', chunk: 'in the north of', example: 'Samsun is in the north of Türkiye.', note: 'Zıttı: south (güney).' },
    { id: 'g4-u2-w7', unitId: 'g4-u2', emoji: '☀️', en: 'south', pos: 'isim (yön)', syllables: 'south', tr: 'güney', chunk: 'in the south of', example: 'Antalya is in the south of Türkiye.', note: 'Sıcak Akdeniz kıyısı ile çağrışım yaptır.' },
    { id: 'g4-u2-w8', unitId: 'g4-u2', emoji: '🌅', en: 'east', pos: 'isim (yön)', syllables: 'east', tr: 'doğu', chunk: 'in the east / west', example: 'The sun rises in the east.', note: 'Zıttı: west (batı).' },

    // Unit 3: Cartoon Characters
    { id: 'g4-u3-w1', unitId: 'g4-u3', emoji: '🏋️', en: 'carry', pos: 'fiil', syllables: 'car-ry', tr: 'taşımak', chunk: 'carry heavy things', example: 'This superhero can carry heavy rocks.', note: 'Ağır bir kutu taşıma hareketiyle göster.' },
    { id: 'g4-u3-w2', unitId: 'g4-u3', emoji: '🤿', en: 'dive', pos: 'fiil', syllables: 'dive', tr: 'dalmak (suya)', chunk: 'dive deep', example: 'Dolphins can dive very deep.', note: 'swim (yüzmek) vs. dive (suyun altına dalmak).' },
    { id: 'g4-u3-w3', unitId: 'g4-u3', emoji: '⚾', en: 'catch', pos: 'fiil', syllables: 'catch', tr: 'yakalamak', chunk: 'catch the ball', example: 'My dog can catch the tennis ball!', note: 'Top yakalama hareketiyle öğret.' },
    { id: 'g4-u3-w4', unitId: 'g4-u3', emoji: '📷', en: 'take pictures', pos: 'fiil kalıbı', syllables: 'take · pic-tures', tr: 'fotoğraf çekmek', chunk: 'can take pictures', example: 'She can take amazing nature pictures.', note: 'Fotoğraf çekmek için "pull" değil "take" kullanılır!' },
    { id: 'g4-u3-w5', unitId: 'g4-u3', emoji: '🎸', en: 'play the guitar', pos: 'fiil kalıbı', syllables: 'play · the · gui-tar', tr: 'gitar çalmak', chunk: 'play the guitar/piano', example: 'Can your brother play the guitar?', note: 'Müzik aletlerinden önce "the" gelir.' },
    { id: 'g4-u3-w6', unitId: 'g4-u3', emoji: '❓', en: 'whose', pos: 'soru kelimesi', syllables: 'whose', tr: 'kimin', chunk: 'Whose bike is this?', example: 'Whose superhero cape is this?', note: 'Who (kim) ile karıştırma!' },
    { id: 'g4-u3-w7', unitId: 'g4-u3', emoji: '💪', en: 'strong', pos: 'sıfat', syllables: 'strong', tr: 'güçlü', chunk: 'very strong', example: 'He is very strong and brave.', note: 'Zıttı: weak (zayıf).' },
    { id: 'g4-u3-w8', unitId: 'g4-u3', emoji: '🚗', en: 'drive a car', pos: 'fiil kalıbı', syllables: 'drive · a · car', tr: 'araba sürmek', chunk: 'drive a car', example: 'Children cannot drive a car.', note: 'Araba için "drive", bisiklet/at için "ride"!' },

    // Unit 4: Free Time
    { id: 'g4-u4-w1', unitId: 'g4-u4', emoji: '💬', en: 'reading comics', pos: 'etkinlik', syllables: 'read-ing · com-ics', tr: 'çizgi roman okumak', chunk: 'like reading comics', example: 'I love reading comics after school.', note: 'comics = çizgi romanlar.' },
    { id: 'g4-u4-w2', unitId: 'g4-u4', emoji: '🛴', en: 'riding a scooter', pos: 'etkinlik', syllables: 'rid-ing · a · scoo-ter', tr: 'scooter sürmek', chunk: 'like riding a scooter', example: 'She likes riding a scooter in the park.', note: 'ride → riding (sondaki "e" düşer!).' },
    { id: 'g4-u4-w3', unitId: 'g4-u4', emoji: '🌱', en: 'planting trees', pos: 'etkinlik', syllables: 'plant-ing · trees', tr: 'ağaç dikmek', chunk: 'enjoy planting trees', example: 'We like planting trees in spring.', note: 'plant hem "bitki" hem "dikmek" demektir.' },
    { id: 'g4-u4-w4', unitId: 'g4-u4', emoji: '🎨', en: 'colouring', pos: 'etkinlik', syllables: 'col-our-ing', tr: 'boyama yapmak', chunk: 'like colouring pictures', example: 'My sister enjoys colouring pictures.', note: 'İngiliz İngilizcesinde "colour", Amerikan "color".' },
    { id: 'g4-u4-w5', unitId: 'g4-u4', emoji: '📺', en: 'watching cartoons', pos: 'etkinlik', syllables: 'watch-ing · car-toons', tr: 'çizgi film izlemek', chunk: 'watch cartoons', example: 'Do you like watching cartoons?', note: 'TV/film için "look" değil "watch" kullanılır.' },
    { id: 'g4-u4-w6', unitId: 'g4-u4', emoji: '🎵', en: 'listening to music', pos: 'etkinlik', syllables: 'lis-ten-ing · to', tr: 'müzik dinlemek', chunk: 'listen to music', example: 'He likes listening to music in his room.', note: '"listen" daima "to" ile kullanılır!' },
    { id: 'g4-u4-w7', unitId: 'g4-u4', emoji: '👎', en: 'dislike', pos: 'fiil', syllables: 'dis-like', tr: 'sevmemek / hoşlanmamak', chunk: 'dislike + V-ing', example: 'I dislike waking up early on Sunday.', note: '"don\'t like" ile eş anlamlıdır.' },
    { id: 'g4-u4-w8', unitId: 'g4-u4', emoji: '🔁', en: 'say that again', pos: 'kalıp', syllables: 'say · that · a-gain', tr: 'bunu tekrar söyler misin', chunk: 'Say that again, please.', example: 'Pardon me? Say that again, please.', note: 'Sınıfta anlamadığında kullanılan kibar ifade.' },

    // Unit 5: My Day
    { id: 'g4-u5-w1', unitId: 'g4-u5', emoji: '⏰', en: 'wake up', pos: 'fiil kalıbı', syllables: 'wake · up', tr: 'uyanmak', chunk: 'wake up at seven', example: 'I wake up at seven o\'clock on weekdays.', note: 'get up (yataktan kalkmak) ile yakın anlamlı.' },
    { id: 'g4-u5-w2', unitId: 'g4-u5', emoji: '🪥', en: 'brush teeth', pos: 'fiil kalıbı', syllables: 'brush · teeth', tr: 'diş fırçalamak', chunk: 'brush my teeth', example: 'I brush my teeth after breakfast.', note: 'tooth (1 diş) → teeth (dişler).' },
    { id: 'g4-u5-w3', unitId: 'g4-u5', emoji: '👕', en: 'get dressed', pos: 'fiil kalıbı', syllables: 'get · dressed', tr: 'giyinmek', chunk: 'get dressed for school', example: 'I wash my face and get dressed.', note: 'Sabah rutini sırasıyla öğret.' },
    { id: 'g4-u5-w4', unitId: 'g4-u5', emoji: '📝', en: 'do homework', pos: 'fiil kalıbı', syllables: 'do · home-work', tr: 'ödev yapmak', chunk: 'do my homework', example: 'I do my homework in the afternoon.', note: '"make homework" DENMEZ, "do homework"!' },
    { id: 'g4-u5-w5', unitId: 'g4-u5', emoji: '🚿', en: 'have a shower', pos: 'fiil kalıbı', syllables: 'have · a · show-er', tr: 'duş almak', chunk: 'have a warm shower', example: 'I have a shower before dinner.', note: '"take a shower" da doğru kullanımdır.' },
    { id: 'g4-u5-w6', unitId: 'g4-u5', emoji: '🕢', en: 'half past', pos: 'zaman', syllables: 'half · past', tr: 'buçuk', chunk: 'at half past eight', example: 'School starts at half past eight.', note: '08:30 = half past eight.' },
    { id: 'g4-u5-w7', unitId: 'g4-u5', emoji: '🌙', en: 'go to bed', pos: 'fiil kalıbı', syllables: 'go · to · bed', tr: 'yatmak / uyumaya gitmek', chunk: 'go to bed at nine', example: 'I read a book and go to bed at nine.', note: 'Arada "the" olmaz: "go to bed".' },
    { id: 'g4-u5-w8', unitId: 'g4-u5', emoji: '📅', en: 'Wednesday', pos: 'gün', syllables: 'Wednes-day', tr: 'Çarşamba', chunk: 'on Wednesday', example: 'We have art class on Wednesday.', note: 'Günler büyük harfle başlar ve "on" ile kullanılır.' },

    // Unit 6: Fun with Science
    { id: 'g4-u6-w1', unitId: 'g4-u6', emoji: '🎨', en: 'mix', pos: 'fiil', syllables: 'mix', tr: 'karıştırmak', chunk: 'mix blue and yellow', example: 'Mix blue and yellow, and you get green!', note: 'Türkçedeki "mikser" kelimesiyle ilişkilendir.' },
    { id: 'g4-u6-w2', unitId: 'g4-u6', emoji: '📄', en: 'fold', pos: 'fiil', syllables: 'fold', tr: 'katlamak', chunk: 'fold the paper', example: 'Fold the paper to make a paper plane.', note: 'Origami / kâğıt uçak katlama hareketi yap.' },
    { id: 'g4-u6-w3', unitId: 'g4-u6', emoji: '💧', en: 'pour', pos: 'fiil', syllables: 'pour', tr: 'dökmek (sıvı)', chunk: 'pour the water', example: 'Pour some water into the glass jar.', note: 'Sürahiden su dökme hareketi yap.' },
    { id: 'g4-u6-w4', unitId: 'g4-u6', emoji: '🪴', en: 'plant', pos: 'fiil / isim', syllables: 'plant', tr: 'bitki / ekmek (tohum)', chunk: 'water the plant', example: 'Water the plant every morning.', note: 'Hem isim (bitki) hem fiil (dikmek).' },
    { id: 'g4-u6-w5', unitId: 'g4-u6', emoji: '🔍', en: 'magnifying glass', pos: 'isim', syllables: 'mag-ni-fy-ing · glass', tr: 'büyüteç', chunk: 'look with a magnifying glass', example: 'Look at the leaf with a magnifying glass!', note: 'Küçük şeyleri büyüten bilim aracı.' },
    { id: 'g4-u6-w6', unitId: 'g4-u6', emoji: '🥽', en: 'goggles', pos: 'isim (çoğul)', syllables: 'gog-gles', tr: 'koruyucu gözlük', chunk: 'wear your goggles', example: 'Wear your goggles during the experiment.', note: 'Çoğuldur: "Where are the goggles?"' },
    { id: 'g4-u6-w7', unitId: 'g4-u6', emoji: '🙈', en: 'behind', pos: 'edat', syllables: 'be-hind', tr: 'arkasında', chunk: 'behind the jar', example: 'The scissors are behind the box.', note: 'Zıttı: "in front of" (önünde).' },
    { id: 'g4-u6-w8', unitId: 'g4-u6', emoji: '👀', en: 'in front of', pos: 'edat', syllables: 'in · front · of', tr: 'önünde', chunk: 'in front of the glass', example: 'The paintbrush is in front of the jar.', note: 'Üç kelime bir arada: in + front + of.' },

    // Unit 7: Jobs
    { id: 'g4-u7-w1', unitId: 'g4-u7', emoji: '🐾', en: 'vet', pos: 'isim', syllables: 'vet', tr: 'veteriner', chunk: 'a vet at a clinic', example: 'A vet examines and helps sick animals.', note: 'Hayvan doktoru!' },
    { id: 'g4-u7-w2', unitId: 'g4-u7', emoji: '👨‍🍳', en: 'chef', pos: 'isim', syllables: 'chef', tr: 'aşçı / şef', chunk: 'work at a restaurant', example: 'My uncle is a chef at a big restaurant.', note: '"cook" da aşçı anlamına gelir.' },
    { id: 'g4-u7-w3', unitId: 'g4-u7', emoji: '🧑‍🚒', en: 'firefighter', pos: 'isim', syllables: 'fire-fight-er', tr: 'itfaiyeci', chunk: 'at a fire station', example: 'A firefighter puts out fires bravely.', note: 'fire (ateş) + fighter (savaşçı).' },
    { id: 'g4-u7-w4', unitId: 'g4-u7', emoji: '✈️', en: 'pilot', pos: 'isim', syllables: 'pi-lot', tr: 'pilot', chunk: 'fly a plane', example: 'A pilot works at an airport and flies planes.', note: 'Türkçe ile aynı yazılır.' },
    { id: 'g4-u7-w5', unitId: 'g4-u7', emoji: '🚜', en: 'farmer', pos: 'isim', syllables: 'farm-er', tr: 'çiftçi', chunk: 'work on a farm', example: 'A farmer grows fresh vegetables on a farm.', note: 'farm (çiftlik) + er = farmer.' },
    { id: 'g4-u7-w6', unitId: 'g4-u7', emoji: '👮', en: 'police officer', pos: 'isim', syllables: 'po-lice · of-fi-cer', tr: 'polis memuru', chunk: 'at a police station', example: 'A police officer keeps our city safe.', note: 'Kadın ve erkek polisler için ortak ifade.' },
    { id: 'g4-u7-w7', unitId: 'g4-u7', emoji: '🔬', en: 'scientist', pos: 'isim', syllables: 'sci-en-tist', tr: 'bilim insanı', chunk: 'work in a lab', example: 'A scientist does experiments in a laboratory.', note: 'Ünite 6 (Science) ile bağlantı kur!' },
    { id: 'g4-u7-w8', unitId: 'g4-u7', emoji: '🏥', en: 'clinic', pos: 'isim', syllables: 'clin-ic', tr: 'klinik / muayenehane', chunk: 'at a vet clinic', example: 'The vet works at a small clinic.', note: 'hospital (hastane) ve clinic (klinik).' },

    // Unit 8: My Clothes
    { id: 'g4-u8-w1', unitId: 'g4-u8', emoji: '🧤', en: 'gloves', pos: 'isim (çoğul)', syllables: 'gloves', tr: 'eldiven', chunk: 'warm wool gloves', example: 'Wear your gloves! It is freezing today.', note: 'Çift olduğu için çoğuldur.' },
    { id: 'g4-u8-w2', unitId: 'g4-u8', emoji: '🧣', en: 'scarf', pos: 'isim', syllables: 'scarf', tr: 'atkı', chunk: 'a red scarf', example: 'Put on your scarf in winter.', note: 'Kışın boynumuza taktığımız giysi.' },
    { id: 'g4-u8-w3', unitId: 'g4-u8', emoji: '🥾', en: 'boots', pos: 'isim (çoğul)', syllables: 'boots', tr: 'bot / çizme', chunk: 'brown winter boots', example: 'My boots keep my feet warm in the snow.', note: 'Çift eşya: "a boots" denmez.' },
    { id: 'g4-u8-w4', unitId: 'g4-u8', emoji: '🕶️', en: 'sunglasses', pos: 'isim (çoğul)', syllables: 'sun-glass-es', tr: 'güneş gözlüğü', chunk: 'wear sunglasses', example: 'In summer, I wear sunglasses at the beach.', note: 'sun (güneş) + glasses (gözlük).' },
    { id: 'g4-u8-w5', unitId: 'g4-u8', emoji: '👖', en: 'trousers', pos: 'isim (çoğul)', syllables: 'trou-sers', tr: 'pantolon', chunk: 'blue trousers', example: 'He wears dark blue trousers at school.', note: 'İki paçası olduğu için çoğul kullanılır.' },
    { id: 'g4-u8-w6', unitId: 'g4-u8', emoji: '🌸', en: 'spring', pos: 'isim (mevsim)', syllables: 'spring', tr: 'ilkbahar', chunk: 'in spring', example: 'Flowers bloom in spring.', note: 'spring · summer · autumn · winter.' },
    { id: 'g4-u8-w7', unitId: 'g4-u8', emoji: '🍂', en: 'autumn', pos: 'isim (mevsim)', syllables: 'au-tumn', tr: 'sonbahar', chunk: 'in autumn', example: 'Leaves fall down in autumn.', note: 'Sondaki "n" yazılır ama okunmaz; eş anlamlısı "fall".' },
    { id: 'g4-u8-w8', unitId: 'g4-u8', emoji: '🤲', en: 'borrow', pos: 'fiil', syllables: 'bor-row', tr: 'ödünç almak', chunk: 'May I borrow your...?', example: 'May I borrow your umbrella? It is raining.', note: 'Birinden kısa süreliğine istemek.' },

    // Unit 9: My Friends
    { id: 'g4-u9-w1', unitId: 'g4-u9', emoji: '📏', en: 'tall', pos: 'sıfat', syllables: 'tall', tr: 'uzun boylu', chunk: 'tall and slim', example: 'My basketball coach is very tall.', note: 'Boy için "long" değil "tall" kullanılır!' },
    { id: 'g4-u9-w2', unitId: 'g4-u9', emoji: '🏃', en: 'slim', pos: 'sıfat', syllables: 'slim', tr: 'ince / zayıf', chunk: 'short and slim', example: 'She is slim and very sporty.', note: 'Kibar bir fiziksel tanımlama sıfatıdır.' },
    { id: 'g4-u9-w3', unitId: 'g4-u9', emoji: '🌀', en: 'curly hair', pos: 'isim öbeği', syllables: 'cur-ly · hair', tr: 'kıvırcık saç', chunk: 'has got curly hair', example: 'My best friend has got short curly hair.', note: 'curly (kıvırcık) · wavy (dalgalı) · straight (düz).' },
    { id: 'g4-u9-w4', unitId: 'g4-u9', emoji: '💇', en: 'straight hair', pos: 'isim öbeği', syllables: 'straight · hair', tr: 'düz saç', chunk: 'long straight hair', example: 'She has got long straight black hair.', note: 'Yazılışındaki "gh" harflerine dikkat.' },
    { id: 'g4-u9-w5', unitId: 'g4-u9', emoji: '🌊', en: 'wavy hair', pos: 'isim öbeği', syllables: 'wa-vy · hair', tr: 'dalgalı saç', chunk: 'wavy brown hair', example: 'My aunt has got wavy blonde hair.', note: 'wave (dalga) kelimesinden gelir.' },
    { id: 'g4-u9-w6', unitId: 'g4-u9', emoji: '🧔', en: 'beard', pos: 'isim', syllables: 'beard', tr: 'sakal', chunk: 'has got a beard', example: 'My grandfather has got a white beard.', note: 'bird (kuş) ve bread (ekmek) ile karıştırma!' },
    { id: 'g4-u9-w7', unitId: 'g4-u9', emoji: '👨', en: 'moustache', pos: 'isim', syllables: 'mous-tache', tr: 'bıyık', chunk: 'has got a moustache', example: 'My uncle has got a brown moustache.', note: 'has got a moustache.' },
    { id: 'g4-u9-w8', unitId: 'g4-u9', emoji: '👱', en: 'blonde', pos: 'sıfat', syllables: 'blonde', tr: 'sarışın', chunk: 'blonde hair', example: 'The little girl has got blonde hair.', note: 'Saç rengi: blonde (sarı), brown (kahverengi), dark (koyu).' },

    // Unit 10: Food and Drinks
    { id: 'g4-u10-w1', unitId: 'g4-u10', emoji: '🍯', en: 'honey', pos: 'isim', syllables: 'hon-ey', tr: 'bal', chunk: 'some honey', example: 'Would you like some honey with bread?', note: 'Sayılamaz: "some honey".' },
    { id: 'g4-u10-w2', unitId: 'g4-u10', emoji: '🧈', en: 'butter', pos: 'isim', syllables: 'but-ter', tr: 'tereyağı', chunk: 'bread and butter', example: 'I like eating bread with butter and honey.', note: 'Sayılamaz: "some butter".' },
    { id: 'g4-u10-w3', unitId: 'g4-u10', emoji: '🫒', en: 'olives', pos: 'isim', syllables: 'ol-ives', tr: 'zeytin', chunk: 'black and green olives', example: 'Do you want some olives for breakfast?', note: 'Kahvaltı masasının klasiği.' },
    { id: 'g4-u10-w4', unitId: 'g4-u10', emoji: '🧁', en: 'cupcake', pos: 'isim', syllables: 'cup-cake', tr: 'kapkek / küçük kek', chunk: 'a chocolate cupcake', example: 'Would you like a chocolate cupcake?', note: 'Sayılabilir: "a cupcake".' },
    { id: 'g4-u10-w5', unitId: 'g4-u10', emoji: '🍞', en: 'bread', pos: 'isim', syllables: 'bread', tr: 'ekmek', chunk: 'some fresh bread', example: 'Can I have some fresh bread, please?', note: 'İngilizcede sayılamaz: "some bread".' },
    { id: 'g4-u10-w6', unitId: 'g4-u10', emoji: '🥛', en: 'yoghurt', pos: 'isim', syllables: 'yo-ghurt', tr: 'yoğurt', chunk: 'a bowl of yoghurt', example: 'Yoghurt is very healthy and tasty.', note: 'Türkçeden dünyaya geçen kelime!' },
    { id: 'g4-u10-w7', unitId: 'g4-u10', emoji: '😋', en: 'hungry', pos: 'sıfat', syllables: 'hun-gry', tr: 'aç', chunk: 'feel hungry', example: 'I am very hungry. What is for lunch?', note: 'Zıttı: "full" (tok).' },
    { id: 'g4-u10-w8', unitId: 'g4-u10', emoji: '😌', en: 'full', pos: 'sıfat', syllables: 'full', tr: 'tok / doymuş', chunk: 'No thanks, I am full', example: 'No, thank you. I am full!', note: 'İkramı kibarca reddetmek için harika neden.' }
  ],
  builders: [
    { id: 'g4-u1-b1', unitId: 'g4-u1', tr: 'Öğretmenim, içeri girebilir miyim?', en: 'Teacher, may I come in?', tip: 'İzin cümlesi "May I + V1?" ile başlar.' },
    { id: 'g4-u1-b2', unitId: 'g4-u1', tr: 'Lütfen ışıkları kapat.', en: 'Please turn off the lights.', tip: 'Elektrikli şeyleri kapatmak = "turn off".' },
    { id: 'g4-u1-b3', unitId: 'g4-u1', tr: 'Bana kalemtıraşı verir misin lütfen?', en: 'Give me the pencil sharpener please.', tip: 'Rica sonuna "please" gelir.' },

    { id: 'g4-u2-b1', unitId: 'g4-u2', tr: 'Ben Türkiyeliyim ve Türküm.', en: 'I am from Türkiye and I am Turkish.', tip: 'Ülkede "from", milliyette "from" yok.' },
    { id: 'g4-u2-b2', unitId: 'g4-u2', tr: 'O Japonya\'dan, o Japon.', en: 'She is from Japan and she is Japanese.', tip: 'Japan (ülke) → Japanese (milliyet).' },
    { id: 'g4-u2-b3', unitId: 'g4-u2', tr: 'Antalya Türkiye\'nin güneyindedir.', en: 'Antalya is in the south of Türkiye.', tip: '"in the south of..." = ...nın güneyinde.' },

    { id: 'g4-u3-b1', unitId: 'g4-u3', tr: 'Bu kimin mavi bisikleti?', en: 'Whose blue bike is this?', tip: '"Kimin" = Whose.' },
    { id: 'g4-u3-b2', unitId: 'g4-u3', tr: 'O ağır kayaları taşıyabilir ama uçamaz.', en: 'He can carry heavy rocks but he cannot fly.', tip: '"can" sonrasında fiil yalın kalır.' },
    { id: 'g4-u3-b3', unitId: 'g4-u3', tr: 'Bu onun gitarı, gitar çalabilir.', en: 'This is her guitar and she can play it.', tip: 'Kızlar için "her".' },

    { id: 'g4-u4-b1', unitId: 'g4-u4', tr: 'Çizgi roman okumayı ve müzik dinlemeyi severim.', en: 'I like reading comics and listening to music.', tip: '"like" sonrası fiiller "-ing" alır.' },
    { id: 'g4-u4-b2', unitId: 'g4-u4', tr: 'Parkta scooter sürmeyi sever misin?', en: 'Do you like riding a scooter in the park?', tip: 'Soru "Do you like + V-ing?" şeklinde kurulur.' },
    { id: 'g4-u4-b3', unitId: 'g4-u4', tr: 'Lütfen bunu tekrar söyler misin?', en: 'Please say that again.', tip: 'Tekrar isteme kalıbı.' },

    { id: 'g4-u5-b1', unitId: 'g4-u5', tr: 'Sabah saat yedide uyanırım.', en: 'I wake up at seven in the morning.', tip: 'Saat → "at", sabah → "in the morning".' },
    { id: 'g4-u5-b2', unitId: 'g4-u5', tr: 'Öğleden sonra ödevimi yaparım.', en: 'I do my homework in the afternoon.', tip: '"do my homework" kalıbı.' },
    { id: 'g4-u5-b3', unitId: 'g4-u5', tr: 'Çarşamba günleri saat sekiz buçukta okul başlar.', en: 'School starts at half past eight on Wednesday.', tip: 'Günler "on", saatler "at" alır.' },

    { id: 'g4-u6-b1', unitId: 'g4-u6', tr: 'Mavi ve sarıyı karıştır, yeşil elde edersin.', en: 'Mix blue and yellow and you get green.', tip: 'Deney adımı yalın fiille başlar.' },
    { id: 'g4-u6-b2', unitId: 'g4-u6', tr: 'Büyüteç kavanozun önünde.', en: 'The magnifying glass is in front of the jar.', tip: '"in front of" = önünde.' },
    { id: 'g4-u6-b3', unitId: 'g4-u6', tr: 'Kâğıdı katla ve bitkiyi sula.', en: 'Fold the paper and water the plant.', tip: 'İki deney fiili "and" ile bağlanır.' },

    { id: 'g4-u7-b1', unitId: 'g4-u7', tr: 'Amcam bir aşçı ve restoranda çalışır.', en: 'My uncle is a chef and he works at a restaurant.', tip: 'Mesleklerde "a", He/She fiilinde "-s".' },
    { id: 'g4-u7-b2', unitId: 'g4-u7', tr: 'Veteriner klinikte hasta hayvanlara yardım eder.', en: 'A vet helps sick animals at a clinic.', tip: 'helps (3. tekil -s!).' },
    { id: 'g4-u7-b3', unitId: 'g4-u7', tr: 'Pilot nerede çalışır?', en: 'Where does a pilot work?', tip: 'Soru yaparken "does" gelince "work" yalın kalır.' },

    { id: 'g4-u8-b1', unitId: 'g4-u8', tr: 'Kışın hava soğuktur, atkını ve eldivenlerini giy.', en: 'In winter it is cold, wear your scarf and gloves.', tip: 'Mevsimde "in winter".' },
    { id: 'g4-u8-b2', unitId: 'g4-u8', tr: 'Yazın güneş gözlüğü takarım.', en: 'I wear sunglasses in summer.', tip: 'Çift eşyalarda "a" kullanılmaz.' },
    { id: 'g4-u8-b3', unitId: 'g4-u8', tr: 'Şemsiyeni ödünç alabilir miyim?', en: 'May I borrow your umbrella?', tip: 'Ödünç isteme = "May I borrow...?"' },

    { id: 'g4-u9-b1', unitId: 'g4-u9', tr: 'Arkadaşım uzun boylu ve ince.', en: 'My friend is tall and slim.', tip: 'Boy ve yapıda "is" kullanılır.' },
    { id: 'g4-u9-b2', unitId: 'g4-u9', tr: 'Onun uzun kıvırcık kahverengi saçları var.', en: 'She has got long curly brown hair.', tip: 'Saç ve gözde "has got" kullanılır.' },
    { id: 'g4-u9-b3', unitId: 'g4-u9', tr: 'Büyükbabamın beyaz bir sakalı var.', en: 'My grandfather has got a white beard.', tip: 'Sakal/bıyık için "has got a...".' },

    { id: 'g4-u10-b1', unitId: 'g4-u10', tr: 'Biraz bal ve tereyağı ister misin?', en: 'Would you like some honey and butter?', tip: 'Sayılamayan gıdalarda "some".' },
    { id: 'g4-u10-b2', unitId: 'g4-u10', tr: 'Hayır teşekkürler, tokum.', en: 'No thank you, I am full.', tip: '"full" = tok.' },
    { id: 'g4-u10-b3', unitId: 'g4-u10', tr: 'Çok açım, bir kapkek alabilir miyim?', en: 'I am very hungry, can I have a cupcake?', tip: '"cupcake" sayılabilir: "a cupcake".' }
  ],
  exercises: [
    { id: 'g4-u1-e1', unitId: 'g4-u1', prompt: '____ I open the window, teacher? — Yes, of course!', options: ['May', 'Am', 'Is', 'Are'], answer: 'May', rule: 'Kibarca izin isterken "May I + fiil?" kullanılır.' },
    { id: 'g4-u1-e2', unitId: 'g4-u1', prompt: '40 sayısının doğru İngilizce yazılışı hangisidir?', options: ['forty', 'fourty', 'fourteen', 'fifty'], answer: 'forty', rule: '40 = forty ("u" harfi yoktur!).' },
    { id: 'g4-u1-e3', unitId: 'g4-u1', prompt: 'Give me the pencil sharpener, please. — ____!', options: ['Here you are', 'Good night', 'I am ten', 'Turn off'], answer: 'Here you are', rule: 'Eşyayı uzatırken "Here you are" (Buyurun) denir.' },

    { id: 'g4-u2-e1', unitId: 'g4-u2', prompt: 'Lukas is from Germany. He is ____.', options: ['German', 'Germany', 'Spanish', 'Japanese'], answer: 'German', rule: 'Germany ülke, German milliyettir.' },
    { id: 'g4-u2-e2', unitId: 'g4-u2', prompt: 'Where are you from? — I am ____ Spain.', options: ['from', 'in', 'on', 'at'], answer: 'from', rule: 'Ülke söylerken "from + ülke" kullanılır.' },
    { id: 'g4-u2-e3', unitId: 'g4-u2', prompt: 'The sun rises in the ____.', options: ['east', 'west', 'north', 'south'], answer: 'east', rule: 'Güneş doğudan (east) doğar.' },

    { id: 'g4-u3-e1', unitId: 'g4-u3', prompt: '____ guitar is this? — It is her guitar.', options: ['Whose', 'Who', 'Where', 'How'], answer: 'Whose', rule: '"Kimin" sorusu "Whose" ile sorulur.' },
    { id: 'g4-u3-e2', unitId: 'g4-u3', prompt: 'This is my sister. ____ favourite cartoon is Tom and Jerry.', options: ['Her', 'His', 'She', 'He'], answer: 'Her', rule: 'Kızlar için "onun" = "her".' },
    { id: 'g4-u3-e3', unitId: 'g4-u3', prompt: 'My grandfather is strong; he can ____ heavy boxes.', options: ['carry', 'dive', 'fly', 'sing'], answer: 'carry', rule: '"carry" = taşımak.' },

    { id: 'g4-u4-e1', unitId: 'g4-u4', prompt: 'I like ____ comics in my free time.', options: ['reading', 'read', 'reads', 'to reading'], answer: 'reading', rule: '"like" sonrasında fiil "-ing" alır.' },
    { id: 'g4-u4-e2', unitId: 'g4-u4', prompt: 'Do you like planting trees? — Yes, ____!', options: ['I do', 'I am', 'I can', 'I have'], answer: 'I do', rule: '"Do you...?" sorusuna "Yes, I do" ile cevap verilir.' },
    { id: 'g4-u4-e3', unitId: 'g4-u4', prompt: 'She loves listening ____ pop music.', options: ['to', 'at', 'in', 'on'], answer: 'to', rule: '"listen" fiili daima "to" edatı alır.' },

    { id: 'g4-u5-e1', unitId: 'g4-u5', prompt: 'I wake up ____ seven o\'clock ____ the morning.', options: ['at / in', 'in / at', 'on / in', 'at / on'], answer: 'at / in', rule: 'Saatlerle "at", sabah/öğlen/akşamla "in" kullanılır.' },
    { id: 'g4-u5-e2', unitId: 'g4-u5', prompt: 'I ____ my homework after school every day.', options: ['do', 'make', 'brush', 'wash'], answer: 'do', rule: 'Ödev yapmak = "do homework".' },
    { id: 'g4-u5-e3', unitId: 'g4-u5', prompt: 'We have science class ____ Wednesday.', options: ['on', 'at', 'in', 'under'], answer: 'on', rule: 'Haftanın günlerinden önce "on" kullanılır.' },

    { id: 'g4-u6-e1', unitId: 'g4-u6', prompt: '____ red and yellow, and you get orange!', options: ['Mix', 'Fold', 'Cut', 'Freeze'], answer: 'Mix', rule: 'Renkleri karıştırmak = "mix".' },
    { id: 'g4-u6-e2', unitId: 'g4-u6', prompt: 'Where ____ the science goggles?', options: ['are', 'is', 'am', 'has'], answer: 'are', rule: '"goggles" çoğuldur, "are" ister.' },
    { id: 'g4-u6-e3', unitId: 'g4-u6', prompt: 'The jar is ____ the box. You can see it right there!', options: ['in front of', 'front of', 'in front', 'behind of'], answer: 'in front of', rule: '"önünde" = "in front of".' },

    { id: 'g4-u7-e1', unitId: 'g4-u7', prompt: 'A vet ____ sick animals at a clinic.', options: ['helps', 'help', 'helping', 'is help'], answer: 'helps', rule: '3. tekil şahısta (A vet) fiil "-s" alır.' },
    { id: 'g4-u7-e2', unitId: 'g4-u7', prompt: 'My father is ____ firefighter. He works at a fire station.', options: ['a', 'an', 'some', 'the'], answer: 'a', rule: 'Tekil meslek adlarından önce "a/an" gelir.' },
    { id: 'g4-u7-e3', unitId: 'g4-u7', prompt: 'Where does a chef work? — At a ____.', options: ['restaurant', 'airport', 'farm', 'clinic'], answer: 'restaurant', rule: 'Aşçılar restoranda (restaurant) çalışır.' },

    { id: 'g4-u8-e1', unitId: 'g4-u8', prompt: 'It is sunny and hot in summer. Put on your ____!', options: ['sunglasses', 'gloves', 'scarf', 'winter boots'], answer: 'sunglasses', rule: 'Yazın güneşli havada güneş gözlüğü (sunglasses) takılır.' },
    { id: 'g4-u8-e2', unitId: 'g4-u8', prompt: 'May I ____ your raincoat? It is raining outside.', options: ['borrow', 'work', 'mix', 'carry'], answer: 'borrow', rule: '"borrow" = ödünç almak.' },
    { id: 'g4-u8-e3', unitId: 'g4-u8', prompt: 'Leaves turn yellow and fall in ____.', options: ['autumn', 'summer', 'spring', 'winter'], answer: 'autumn', rule: 'Yapraklar sonbaharda (autumn) dökülür.' },

    { id: 'g4-u9-e1', unitId: 'g4-u9', prompt: 'My best friend ____ long curly brown hair.', options: ['has got', 'is', 'have got', 'are'], answer: 'has got', rule: 'Saç ve göz tarifinde "has got" kullanılır.' },
    { id: 'g4-u9-e2', unitId: 'g4-u9', prompt: 'My brother ____ tall and slim.', options: ['is', 'has got', 'have got', 'can'], answer: 'is', rule: 'Boy ve vücut yapısında "is" kullanılır.' },
    { id: 'g4-u9-e3', unitId: 'g4-u9', prompt: 'My grandfather has got a white ____ on his chin.', options: ['beard', 'hair', 'tall', 'slim'], answer: 'beard', rule: 'Çenedeki sakal = "beard".' },

    { id: 'g4-u10-e1', unitId: 'g4-u10', prompt: 'Would you like ____ honey with your bread?', options: ['some', 'a', 'an', 'two'], answer: 'some', rule: '"honey" sayılamaz, "some" ile kullanılır.' },
    { id: 'g4-u10-e2', unitId: 'g4-u10', prompt: 'Do you want another cupcake? — No, thank you. I am ____.', options: ['full', 'hungry', 'thirsty', 'tall'], answer: 'full', rule: 'Tok olan kişi "I am full" der.' },
    { id: 'g4-u10-e3', unitId: 'g4-u10', prompt: 'I feel very ____. Let us eat a sandwich!', options: ['hungry', 'full', 'windy', 'cloudy'], answer: 'hungry', rule: 'Yemek yemek isteyen kişi "hungry" (aç) olur.' }
  ],
  roleplays: [
    { id: 'g4-u1-r1', unitId: 'g4-u1', emoji: '🏫', title: 'Sınıfta İzin & Eşya İsteme', teacherRole: 'Öğretmensin. Öğrencinin kibar izin ve eşya isteklerine "Sure!" veya "Sorry, not right now" ile yanıt ver.', studentRole: 'Sınıfa gir, tahtayı silmek için izin iste ve kalemtıraş ödünç al.', starters: ['May I come in?', 'May I clean the board?', 'Give me the sharpener, please.'], questions: ['Can you count by tens to fifty?', 'What do you say when someone gives you a book?'] },
    { id: 'g4-u2-r1', unitId: 'g4-u2', emoji: '✈️', title: 'Uluslararası Çocuk Festivali', teacherRole: '23 Nisan festivalinde başka bir ülkeden gelen misafirsin (örn. Japonya veya İspanya).', studentRole: 'Misafirin nereli olduğunu sor ve Türkiye\'yi yönleriyle kısaca tanıt.', starters: ['Where are you from?', 'I am from Türkiye. I am Turkish.', 'Izmir is in the west of Türkiye.'], questions: ['What nationality is your friend?', 'Which country would you like to visit?'] },
    { id: 'g4-u3-r1', unitId: 'g4-u3', emoji: '🦸', title: 'Kayıp Kahraman Eşyaları', teacherRole: 'Süper kahraman eşyaları buldun (bir gitar, bir kamera). "Whose... is this?" diye sor.', studentRole: 'Eşyanın hangi kahramana ait olduğunu "his / her" ile söyle ve 2 yeteneğini anlat.', starters: ['It is her camera!', 'She can take amazing pictures.', 'He can carry heavy rocks, but he can\'t fly.'], questions: ['Who is your favourite cartoon character?', 'What superpower do you want?'] },
    { id: 'g4-u4-r1', unitId: 'g4-u4', emoji: '🎨', title: 'Hafta Sonu Kulüp Seçimi', teacherRole: 'Okul kulüp rehberisin. Öğrenciye hangi aktiviteleri sevdiğini sor.', studentRole: 'Sevdiğin 2 ve sevmediğin 1 etkinliği "-ing" ile söyle, uygun kulübü seç.', starters: ['I like reading comics.', 'I dislike waking up early.', 'Yes, I do! / No, I don\'t.'], questions: ['Do you like planting trees?', 'Can you say that again, please?'] },
    { id: 'g4-u5-r1', unitId: 'g4-u5', emoji: '⏰', title: 'Sabah Rutini Röportajı', teacherRole: 'Çocuk dergisi muhabirisin. Öğrencinin saat kaçta uyandığını ve okul sonrası ne yaptığını sor.', studentRole: 'Sabah, öğleden sonra ve akşam rutinlerinden 4 cümle kur.', starters: ['I wake up at half past seven.', 'I brush my teeth and get dressed.', 'I do my homework in the afternoon.'], questions: ['What time do you go to bed?', 'What do you do on Sunday?'] },
    { id: 'g4-u6-r1', unitId: 'g4-u6', emoji: '🔬', title: 'Bilim Laboratuvarı Asistanı', teacherRole: 'Unutkan bilim insanısın! Büyüteç ve gözlüğün yerini sor, sonra renk karıştırma deneyi yap.', studentRole: 'Eşyaların yerini "behind / in front of / near" ile tarif et ve 2 deney komutu ver.', starters: ['The goggles are in front of the jar.', 'Mix blue and yellow!', 'Pour some water into the cup.'], questions: ['What colour do we get when we mix red and yellow?', 'Where is the magnifying glass?'] },
    { id: 'g4-u7-r1', unitId: 'g4-u7', emoji: '👩‍⚕️', title: 'Ben Hangi Mesleğim?', teacherRole: 'Bir meslek seç (vet, pilot, chef, firefighter) ama söyleme; öğrencinin sorularını yanıtla.', studentRole: '"Where do you work? Do you help animals?" diye sorarak mesleği bul, sonra roller değişsin!', starters: ['Where do you work?', 'Are you a firefighter?', 'A chef works at a restaurant.'], questions: ['What does your mother or father do?', 'What job do you want in the future?'] },
    { id: 'g4-u8-r1', unitId: 'g4-u8', emoji: '🧣', title: 'Dört Mevsim Bavulu', teacherRole: 'Seyahat acentesisin: "You are going to Uludağ in winter!" veya "Bodrum in summer!" de.', studentRole: 'Hava durumunu söyle, bavula koyacağın 3 kıyafeti seç ve 1 eşya ödünç iste.', starters: ['In winter, it is snowy and cold.', 'I need my boots, scarf and gloves.', 'May I borrow your sunglasses?'], questions: ['Which season is your favourite?', 'What do you wear in autumn?'] },
    { id: 'g4-u9-r1', unitId: 'g4-u9', emoji: '🕵️', title: 'Dedektif Portre Çizimi', teacherRole: 'Ressam dedektifsin! Öğrencinin tarif ettiği gizemli arkadaşını Beyaz Tahtaya çiz.', studentRole: 'Bir karakteri "is" (boy/yapı) ve "has got" (saç/göz/sakal) ile 4 cümlede tarif et.', starters: ['He is tall and slim.', 'He has got curly brown hair.', 'He has got a beard and green eyes.'], questions: ['What does your best friend look like?', 'Has your teacher got straight or wavy hair?'] },
    { id: 'g4-u10-r1', unitId: 'g4-u10', emoji: '🧁', title: 'Pazar Kahvaltısı Misafiri', teacherRole: 'Ev sahibisin! Misafire çay, bal, zeytin ve kapkek ikram et.', studentRole: 'Aç olduğunu söyle, 2 ikramı kabul et, 3.\'sünü tok olduğun için kibarca reddet.', starters: ['I am very hungry!', 'Yes, please! I love honey and bread.', 'No, thank you. I am full!'], questions: ['Would you like some yoghurt?', 'What is your favourite drink?'] }
  ],
  spinnerPrompts: [
    '📏 Sınıfta öğretmenden 2 farklı konuda kibarca izin iste ("May I...?")!',
    '🌍 3 ülke ve onların milliyetlerini söyle (ör. Spain → Spanish)!',
    '🦸 Kendi süper kahramanını 2 "can" ve 1 "can\'t" cümlesiyle anlat!',
    '🎨 Sevdiğin 2 ve sevmediğin 1 boş zaman etkinliğini "-ing" ile söyle!',
    '⏰ Sabah uyanmaktan okula gidene kadar 3 rutinini saatleriyle anlat!',
    '🔬 İki rengi karıştırınca ne olur? İngilizce 1 deney komutu ver!',
    '👩‍⚕️ 2 meslek seç, nerede çalıştıklarını ve ne yaptıklarını söyle ("works / helps")!',
    '🧣 Kışın ve yazın giyilen 3\'er kıyafeti İngilizce say!',
    '🧑‍🤝‍🧑 En yakın arkadaşını 1 "is" ve 1 "has got" cümlesiyle tarif et!',
    '🍯 Misafirine 2 yiyecek ikram et ("Would you like...?")!',
    '🧭 Türkiye\'nin kuzeyinden ve güneyinden birer şehir söyle ("in the north/south of")!',
    '🔍 "in front of", "behind" ve "near" kullanarak masandaki 2 eşyanın yerini söyle!'
  ]
};
