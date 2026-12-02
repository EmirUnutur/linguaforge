/**
 * Öğretmen Alanı — 3. Sınıf (İlkokul · Pre-A1 → A1)
 * MEB Türkiye Yüzyılı Maarif Modeli (3. Sınıf Temaları) & İlkokul İngilizce Müfredatı
 * 8 Ünite · 64 Hedef Kelime · 24 Cümle Tahtası · 24 Alıştırma · 8 Rol Yapma · 12 Konuşma Çarkı
 */

export const GRADE_3_DATA = {
  id: 'grade-3',
  gradeNum: 3,
  shortLabel: '3. Sınıf',
  title: '3. Sınıf · İlkokul (Pre-A1 → A1)',
  cefr: 'A1',
  mebProgram: 'MEB 3. Sınıf Maarif Modeli & İlkokul Programı',
  subtitle: 'Okul hayatı, sınıf yönergeleri, duygular, aile, oyuncaklar, ev, şehir ve yiyecekler · Görsel ve oyunlu birebir dersler',
  colorClass: 'level-B1',
  units: [
    {
      id: 'g3-u1',
      number: 1,
      mebTag: 'MEB 3. Sınıf · Tema 1',
      title: 'School Life & Greeting',
      trTitle: 'Okul Hayatı & Selamlaşma',
      emoji: '🏫',
      objectives: [
        'Günün saatlerine göre selamlaşma ve vedalaşma (Good morning, Good afternoon, See you)',
        'Kendini tanıtma, adını heceleme ve yaşını söyleme (My name is..., I am nine years old)',
        'Okuldaki temel mekânları ve kişileri tanıma (classroom, library, playground, canteen, teacher)'
      ],
      warmup: 'Ekrana el salla ve sor: "Hello! I am [Adın]. What is your name? How old are you?" Ardından öğrenciye 1’den 20’ye kadar parmaklarıyla ritmik saydır.',
      teachingGuide: {
        summary: 'Bu temada öğrenci ilk kez İngilizce kendini tanıtmayı, selamlaşma kalıplarını günün saatlerine göre ayırmayı ve okulundaki temel alanları isimlendirmeyi öğrenir. Kısa, ritmik soru-cevap kalıplarıyla özgüven oluşturmak temel hedeftir.',
        keyPoints: [
          'Selamlaşmada zaman ayrımı: Sabah "Good morning", öğleden sonra "Good afternoon", akşam "Good evening", yatarken "Good night" kullanılır.',
          'Yaş söylerken Türkçedeki gibi "var/sahibim" denmez; mutlaka "I am + sayı (+ years old)" yapısı kurulur.',
          'Adını hecelerken (Spell your name) her harfi yavaş ve net tek tek ayırarak tahtaya yazdır.',
          'Okul bölümlerini "This is the library / playground" kalıbıyla görselleştir.'
        ],
        commonMistakes: [
          { wrong: 'I have 9 years old.', right: 'I am 9 years old.', why: 'İngilizcede yaş "have" ile değil "am / is / are" fiiliyle söylenir.' },
          { wrong: 'My name Ali.', right: 'My name is Ali.', why: 'Özne ile isim arasına mutlaka "is" yardımcı fiili gelir.' }
        ],
        ccq: [
          { q: 'Saat 21.30 ve uyumaya gidiyoruz: "Good evening" mi deriz, "Good night" mı?', a: 'Good night! (Vedalaşma / iyi geceler)' },
          { q: 'Arkadaşına yaşını sorarken "How old are you?" mu yoksa "How are you?" mu dersin?', a: 'How old are you?' }
        ],
        differentiation: {
          support: 'Yaş ve tanışma cümlelerini önce tahtada renkli boşlukla ver: "My name is ____. I am ____."',
          challenge: 'Öğrenciden hem kendini hem de en yakın arkadaşını tanıtmasını iste: "He is Mert. He is nine."'
        },
        homework: 'Defterine kendi küçük tanışma kartını çiz: adını, yaşını, en sevdiğin okul yerini (library/playground vb.) İngilizce 3 cümleyle yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Tanışma, Yaş & Okul Yerleri',
        formulas: [
          { pattern: 'What is your name? → My name is ...', example: 'My name is Ela. Nice to meet you!', tr: 'Adım Ela. Tanıştığıma memnun oldum!' },
          { pattern: 'How old are you? → I am + yaş', example: 'I am nine years old.', tr: 'Dokuz yaşındayım.' },
          { pattern: 'This is the + okul yeri', example: 'This is the school library.', tr: 'Burası okul kütüphanesi.' }
        ],
        tip: '"Nice to meet you" kalıbının cevabı "Nice to meet you, too!" şeklinde "too" (ben de) eklenerek verilir.'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Isınma & Selamlaşma', teacherAction: 'Günün saatine uygun selamla başla, 1–20 sayıları ritimle saydır.', studentAction: 'Selamlaşmaya cevap verir ve yaşını parmaklarıyla gösterir.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: 'Kelime Stüdyosunda 8 okul & selamlaşma kelimesini emojiyle tanıt.', studentAction: 'Türkçeleri gizliyken kelimeleri tahmin eder, Harf Atölyesinde 3 kelime dizer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Konu & Tahta Anlatımı', teacherAction: '"I am 9" vs "I have 9" farkını Beyaz Tahtada çizerek göster, CCQ sor.', studentAction: 'Kendi adını ve yaşını tahtadaki boşluğa göre cümle kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtasında 3 cümle kurdur, sonra Kutu Oyunu aç.', studentAction: 'Kelime kartlarına tıklayarak cümleleri dizer ve kutu seçer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Kapanış & Ödev', teacherAction: 'Yıldızları say, tanışma rol yapmasını 1 dk uygula ve ödevi not et.', studentAction: 'Yeni bir öğrenciyle tanışma diyaloğunu canlandırır.', launchTab: 'report' }
      ]
    },
    {
      id: 'g3-u2',
      number: 2,
      mebTag: 'MEB 3. Sınıf · Tema 2',
      title: 'Classroom Life',
      trTitle: 'Sınıf Hayatı & Yönergeler',
      emoji: '🎒',
      objectives: [
        'Sınıf eşyalarını tanıma ve "a / an" ayrımıyla söyleme (a pencil, an eraser, a ruler)',
        'Temel sınıf yönergelerini anlama ve uygulama (Open your book, Sit down, Raise your hand)',
        'Okul derslerini ve dört mevsimi temel düzeyde tanıma'
      ],
      warmup: '"Show me!" oyunu: Öğrenciden masasından 3 eşya göstermesini iste: "Show me a pencil! Show me a notebook! Show me something blue!"',
      teachingGuide: {
        summary: 'Sınıf içi temel emir cümleleri (Imperatives) ve tekil/çoğul eşya gösterimi (This is / These are) bu ünitenin omurgasıdır. Hareket (TPR — Total Physical Response) ile öğretildiğinde 3. sınıf öğrencileri kuralları tek derste kalıcı öğrenir.',
        keyPoints: [
          'Emir/yönerge cümlelerinde özne (You) yazılmaz, doğrudan yalın fiille başlanır: "Open the door!", "Stand up!".',
          'Kibarlık eklemek için cümlenin sonuna "please" eklenir: "Close the window, please."',
          'Tekil isimlerden önce "a" kullanılır; ancak kelime sesli harf sesiyle (a, e, i, o, u) başlıyorsa "an" gelir: "an eraser", "an apple".',
          'Sayı sorarken "How many + çoğul isim (-s)?" kalıbı kullanılır: "How many books?"'
        ],
        commonMistakes: [
          { wrong: 'This is a eraser.', right: 'This is an eraser.', why: '"Eraser" sesli harf sesiyle başladığı için "a" yerine "an" alır.' },
          { wrong: 'How many pencil?', right: 'How many pencils?', why: '"How many" (kaç tane) yapısından sonra isim daima çoğul (-s) olur.' }
        ],
        ccq: [
          { q: '"a notebook" mu doğru, "an notebook" mu? Peki "eraser" için hangisi?', a: 'a notebook / an eraser.' },
          { q: 'Bir arkadaşından kapıyı açmasını kibarca nasıl istersin?', a: 'Open the door, please!' }
        ],
        differentiation: {
          support: 'Her yönergeye el hareketi eşleştir (kitap açma, el kaldırma, oturma) ve sırayla yaptır.',
          challenge: 'Öğrenci öğretmen olsun! "Teacher Says" oyununda yönergeleri öğrenci İngilizce versin.'
        },
        homework: 'Çantandaki 5 eşyayı çizip altına "This is a/an ..." şeklinde İngilizce cümlelerini yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: a / an, This is & Sınıf Yönergeleri',
        formulas: [
          { pattern: 'This is + a / an + tekil eşya', example: 'This is a ruler. / This is an eraser.', tr: 'Bu bir cetvel. / Bu bir silgi.' },
          { pattern: 'Fiil (yalın) + nesne + please', example: 'Raise your hand, please!', tr: 'Lütfen elini kaldır!' },
          { pattern: 'How many + çoğul isim (-s)?', example: 'How many crayons are there? — Five!', tr: 'Kaç tane boya kalemi var? — Beş!' }
        ],
        tip: '"a / an" kuralını 3 hızlı örnekle test et: pencil (a), eraser (an), umbrella (an), ruler (a).'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Isınma (Show Me)', teacherAction: 'Masadaki 3 eşyayı İngilizce gösterme oyunu oyna.', studentAction: 'Eşyaları kameraya/masaya koyup isimlendirir.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 sınıf eşyası & yönerge kelimesini Kelime Stüdyosunda tanıt.', studentAction: 'Hızlı Kelime Testi ve Eşleştirme ile pekiştirir.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta & a/an Kuralı', teacherAction: 'Beyaz Tahtada "a" ve "an" için 2 sütun aç, örnekleri yerleştir.', studentAction: 'Yeni verilen 5 eşyayı doğru sütuna yerleştirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası ve Gizemli Kutu sorularını aç.', studentAction: 'Sınıf kurallarını sıralar ve kutulardan yıldız toplar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Rol Değişimi & Ödev', teacherAction: '"Teacher Says" oyununda öğretmenliği öğrenciye devret.', studentAction: '3 sınıf yönergesini İngilizce söyler.', launchTab: 'report' }
      ]
    },
    {
      id: 'g3-u3',
      number: 3,
      mebTag: 'MEB 3. Sınıf · Tema 3',
      title: 'Personal Life, Feelings & Weather',
      trTitle: 'Duygular, Hava Durumu & Kıyafetler',
      emoji: '🌤️',
      objectives: [
        'Temel duyguları "am / is / are" ile ifade etme (happy, sad, tired, excited, surprised, thirsty)',
        'Hava durumunu sorma ve söyleme (What is the weather like? — It is sunny / rainy / snowy)',
        'Hava durumuna uygun temel kıyafet önerme (Put on your coat / raincoat)'
      ],
      warmup: 'Mimik oyunu: Öğretmen bir duyguyu yüzüyle canlandırır, öğrenci "Are you surprised / tired?" diyerek tahmin eder, sonra roller değişir!',
      teachingGuide: {
        summary: 'Bu temada öğrenci "to be" (am / is / are) fiilini hem kendi duygularını hem de günün hava durumunu anlatmak için kullanmayı öğrenir. Hava durumu ile kıyafetleri eşleştirmek günlük iletişim becerisi kazandırır.',
        keyPoints: [
          'Duygular tek başına sıfattır; Türkçedeki "Mutluyum" ifadesinin İngilizcesinde mutlaka "am / is / are" bulunur: "I am happy", "She is tired".',
          'Hava durumu sorusu kalıp halindedir: "How is the weather?" veya "What is the weather like?". Cevap daima "It is..." ile başlar.',
          'Olumsuz yaparken "not" eklenir: "I am not sad", "It is not sunny today".',
          'Hava durumuna göre giyinme tavsiyesi: "It is rainy. Take your umbrella!"'
        ],
        commonMistakes: [
          { wrong: 'I happy today.', right: 'I am happy today.', why: 'Sıfat cümlelerinde "am / is / are" asla atlanmaz.' },
          { wrong: 'Weather is rain.', right: 'It is rainy.', why: 'Hava durumunu söylerken "It is + sıfat (rainy / sunny / windy)" kullanılır.' }
        ],
        ccq: [
          { q: 'Bugün hava güneşli demek için "It is sun" mı deriz, "It is sunny" mi?', a: 'It is sunny!' },
          { q: '"She" öznesiyle "am" mi, "is" mi, "are" mı kullanılır?', a: 'is (She is excited.)' }
        ],
        differentiation: {
          support: 'Duygu yüzlerini Beyaz Tahtaya çizip altına "I am ___" yazarak eşleştir.',
          challenge: 'Öğrenciden pencereden dışarı bakıp 2 cümle kurmasını iste: hava durumu + ne giymesi gerektiği.'
        },
        homework: 'Bugünün hava durumunu ve kendi ruh halini çizen küçük bir resim yap; altına 2 İngilizce cümle yaz ("It is ... today. I am ...").'
      },
      grammarBoard: {
        title: 'Tahta Özeti: am / is / are & Hava Durumu',
        formulas: [
          { pattern: 'I am / He-She is / You-We are + duygu', example: 'I am excited! / He is very tired.', tr: 'Heyecanlıyım! / O çok yorgun.' },
          { pattern: 'It is + hava sıfatı (-y)', example: 'It is windy and cold today.', tr: 'Bugün hava rüzgarlı ve soğuk.' },
          { pattern: 'Put on / Take + kıyafet', example: 'It is rainy. Put on your raincoat!', tr: 'Hava yağmurlu. Yağmurluğunu giy!' }
        ],
        tip: 'Sun → sunn-y, Rain → rain-y, Wind → wind-y, Snow → snow-y! Sonuna "-y" gelince hava durumu sıfatı olur.'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Mimik Isınması', teacherAction: '3 duygu mimiği yap ve bugünkü havayı sor.', studentAction: 'Duyguları İngilizce tahmin eder.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: 'Duygu, hava ve kıyafet kelimelerini Kelime Stüdyosunda tanıt.', studentAction: 'Bağlamda Kelime (Boşluk Doldurma) modunda 5 soru çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta Anlatımı', teacherAction: 'am / is / are tablosunu ve "-y" hava sıfatlarını tahtada göster.', studentAction: 'Kendi seçtiği 2 hava durumuna uygun kıyafet söyler.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Rol Yapma', teacherAction: 'Cümle Tahtası + "Valiz Hazırlama" rol yapmasını uygula.', studentAction: 'Hava durumuna göre valizine koyacağı kıyafetleri söyler.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Kutu Oyunu & Kapanış', teacherAction: '3 hızlı Kutu Oyunu sorusuyla bitir, yıldızları topla.', studentAction: 'Günün ruh halini İngilizce söyleyerek dersi kapatır.', launchTab: 'quiz' }
      ]
    },
    {
      id: 'g3-u4',
      number: 4,
      mebTag: 'MEB 3. Sınıf · Tema 4',
      title: 'Family Life & People I Love',
      trTitle: 'Aile Hayatı & Yeteneklerimiz',
      emoji: '👨‍👩‍👧‍👦',
      objectives: [
        'Aile bireylerini tanıtma (mother, father, sister, brother, grandmother, grandfather, uncle, aunt)',
        '"can / can\'t" ile aile üyelerinin ve kendisinin yeteneklerini anlatma',
        '"Can you...?" sorusuna kısa cevap verme (Yes, I can / No, I can\'t)'
      ],
      warmup: 'Komik yetenek soruları sor: "Can you jump? Can you ride a bike? Can you fly like a bird?" (İmkânsız sorular çocukları hemen güldürür ve "No, I can\'t!" kalıbını sevdirir.)',
      teachingGuide: {
        summary: 'Bu ünitede çekirdek ve geniş aile bireylerini tanıtırken aynı zamanda "can / can\'t" ile beceriler anlatılır. "Can" tüm öznelerde değişmediği için çocukların ilk kez akıcı uzun cümleler kurabildiği en keyifli ünitelerden biridir.',
        keyPoints: [
          'Aile üyelerini gösterirken "This is my mother / father / cousin" kalıbı kullanılır.',
          '"Can" yardımcı fiili bütün öznelerde (I, you, he, she, it, we, they) AYNI kalır; "He cans" gibi bir ek kesinlikle gelmez.',
          '"Can" ve "can\'t" sonrasında gelen fiil daima yalın (V1) haldedir: "She can swim", "I can\'t cook".',
          'Soru yaparken "Can" cümlenin başına taşınır: "Can your sister draw?" → "Yes, she can. / No, she can\'t."'
        ],
        commonMistakes: [
          { wrong: 'My brother can to swim.', right: 'My brother can swim.', why: '"Can" fiilinden sonra araya "to" konmaz, fiil doğrudan gelir.' },
          { wrong: 'She cans play the piano.', right: 'She can play the piano.', why: '"Can" hiçbir öznede "-s" takısı almaz.' }
        ],
        ccq: [
          { q: '"Babam yemek pişirebilir" derken "My father cans cook" mu, "My father can cook" mu?', a: 'My father can cook!' },
          { q: '"Can you climb a tree?" sorusuna olumsuz kısa cevap nasıl verilir?', a: 'No, I can\'t.' }
        ],
        differentiation: {
          support: 'Aile ağacı şemasını Beyaz Tahtada çizip her üyenin altına tek bir fiil yaz (Mom → cook, Dad → drive).',
          challenge: '"but" bağlacıyla birleştir: "I can ride a bike, but I can\'t play the guitar."'
        },
        homework: 'Ailenden 3 kişiyi seç ve her biri için 1 "can", 1 "can\'t" cümlesi yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Aile Tanıtımı & Can / Can\'t',
        formulas: [
          { pattern: 'This is my + aile üyesi', example: 'This is my uncle. His name is Kemal.', tr: 'Bu benim amcam/dayım. Adı Kemal.' },
          { pattern: 'Özne + can / can\'t + fiil (yalın)', example: 'My sister can draw, but she can\'t swim.', tr: 'Kız kardeşim resim çizebilir ama yüzemez.' },
          { pattern: 'Can + özne + fiil?', example: 'Can you ride a bike? — Yes, I can!', tr: 'Bisiklet sürebilir misin? — Evet, sürebilirim!' }
        ],
        tip: '"Can" süper kahraman kelimesidir: hiçbir öznede değişmez ve yanına "to" istemez!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Komik Can You? Isınması', teacherAction: '5 hızlı "Can you...?" sorusu sor (2\'si komik olsun).', studentAction: '"Yes, I can!" / "No, I can\'t!" diye hareketle yanıtlar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: 'Aile üyeleri ve eylem fiillerini Kelime Stüdyosunda çalış.', studentAction: 'Türkçe gizli okuma ve Harf Atölyesi yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta & Aile Ağacı', teacherAction: 'Beyaz Tahtaya mini aile ağacı çiz, can/can\'t kuralını anlat.', studentAction: 'Kendi ailesinden 3 kişinin yeteneğini İngilizce söyler.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Açma Oyunu oyna.', studentAction: 'Cümleleri kurar ve Altın Kutuyu arar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Süper Kahramanım', teacherAction: 'Rol yapma kartını aç, öğrenci süper kahramanını anlatsın.', studentAction: '3 yetenek cümlesiyle kahramanını tanıtır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g3-u5',
      number: 5,
      mebTag: 'MEB 3. Sınıf · Ünite 5',
      title: 'Toys, Games & Hobbies',
      trTitle: 'Oyuncaklar, Oyunlar & Renkler',
      emoji: '🧸',
      objectives: [
        'Oyuncak isimlerini ve renkleri birlikte kullanma (a red kite, two green marbles, a teddy bear)',
        '"I have got / I haven\'t got" ile sahip olduklarını söyleme',
        '"Have you got...?" sorusuyla oyuncak ve oyun sorma'
      ],
      warmup: 'Öğrenciye sor: "What is your favourite toy or game? What colour is it?" Kendi çocukluğundan bir oyuncak söyleyerek sohbeti aç.',
      teachingGuide: {
        summary: 'Bu ünitede çocuklar en sevdikleri oyuncak ve oyunlar üzerinden sahiplik bildiren "have got / has got" yapısını ve İngilizcede renk sıfatının isimden ÖNCE geldiğini kavrar.',
        keyPoints: [
          'İngilizcede renk daima oyuncaktan ÖNCE söylenir: "a blue ball" ("a ball blue" denmez!).',
          '"I / You / We / They" için "have got", "He / She / It" için "has got" kullanılır.',
          'Soru sorarken "Have / Has" başa gelir: "Have you got a chess set?" → "Yes, I have. / No, I haven\'t."',
          'Birden fazla oyuncakta sayı + renk + çoğul isim (-s) gelir: "three yellow blocks".'
        ],
        commonMistakes: [
          { wrong: 'I have got a car red.', right: 'I have got a red car.', why: 'Renk ve sıfatlar isimden her zaman önce gelir.' },
          { wrong: 'She have got a doll.', right: 'She has got a doll.', why: '"He / She / It" öznelerinde "have" değil "has got" kullanılır.' }
        ],
        ccq: [
          { q: '"Mavi bir uçurtma" hangisi: "a kite blue" mu, "a blue kite" mı?', a: 'a blue kite!' },
          { q: 'Kız kardeşinin oyuncak ayısı var derken "She have got" mı, "She has got" mı?', a: 'She has got a teddy bear.' }
        ],
        differentiation: {
          support: 'Renk + Oyuncak formülünü tahtada iki farklı renkte kutuyla göster: [RENK] + [OYUNCAK].',
          challenge: 'Sayı + boyut + renk birleştir: "I have got two big green robots!"'
        },
        homework: 'Odandaki 4 oyuncağı "I have got a [renk] [oyuncak]" kalıbıyla defterine yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Have got / Has got & Renk Sırası',
        formulas: [
          { pattern: 'I have got + a + renk + oyuncak', example: 'I have got a red kite.', tr: 'Kırmızı bir uçurtmam var.' },
          { pattern: 'He / She has got + oyuncak', example: 'He has got five glass marbles.', tr: 'Onun beş cam misketi var.' },
          { pattern: 'Have you got + a + oyuncak?', example: 'Have you got a puzzle? — Yes, I have!', tr: 'Yapbozun var mı? — Evet, var!' }
        ],
        tip: 'Renk her zaman önde yürür! "a yellow duck", "two blue trains".'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Favori Oyuncak Sohbeti', teacherAction: 'En sevdiği oyuncağı ve rengini sor.', studentAction: 'Kendi oyuncağını tanıtır.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 oyuncak ve oyun kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme ve Hızlı Test ile pekiştirir.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta & Renk Sırası', teacherAction: 'Have got / Has got ve [Renk + İsim] kuralını tahtada göster.', studentAction: '3 oyuncak için renkli tamlama üretir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Oyuncak Mağazası & Cümle', teacherAction: 'Cümle Tahtası + "Oyuncak Dükkanı" rol yapmasını uygula.', studentAction: 'Müşteri olup "Have you got a...?" diye sorar.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Kutu Oyunu & Kapanış', teacherAction: 'Kutu Oyunu ile puanları topla, ödevi ver.', studentAction: '3 soruyu çözüp yıldız kazanır.', launchTab: 'quiz' }
      ]
    },
    {
      id: 'g3-u6',
      number: 6,
      mebTag: 'MEB 3. Sınıf · Tema 5',
      title: 'Homes, Houses & Farm Animals',
      trTitle: 'Evler, Odalar & Çiftlik Hayvanları',
      emoji: '🏡',
      objectives: [
        'Evin odalarını ve temel eşyaları tanıma (living room, kitchen, bedroom, bathroom, garden)',
        'Çiftlik hayvanlarını tanıma ve yaşam alanlarını söyleme (cow, sheep, horse, chicken, barn)',
        'Yer edatlarını (in, on, under) kullanarak nesnelerin ve hayvanların yerini tarif etme'
      ],
      warmup: 'Hızlı kalem oyunu: Elindeki kalemi kitabın üstüne, altına ve içine koy; öğrenci her seferinde "on / under / in!" diye tahmin etsin.',
      teachingGuide: {
        summary: 'MEB 3. Sınıf Tema 5 (Homes, Houses & Neighbourhood) kapsamında öğrenci hem evin bölümlerini hem de çiftlik hayvanlarını öğrenir. Yer edatları (in, on, under) görsel olarak Beyaz Tahtadaki "Yer Edatları Kutusu" şablonuyla somutlaştırılır.',
        keyPoints: [
          'Bir odada ne olduğunu anlatırken tekilde "There is a...", çoğulda "There are..." kullanılır.',
          'Yer edatları: "in" (içinde), "on" (üstünde/temaslı), "under" (altında).',
          '"Where is the cat?" sorusuna "It is under the table / in the kitchen" şeklinde tam cümleyle cevap verilir.',
          'Çiftlik hayvanlarından "sheep" (koyun) çoğulda da "sheep" kalır ("sheeps" denmez!).'
        ],
        commonMistakes: [
          { wrong: 'The dog is in the sofa.', right: 'The dog is on the sofa.', why: 'Koltuk/masa gibi yüzeylerin üstünde dururken "on" kullanılır.' },
          { wrong: 'There is two cows.', right: 'There are two cows.', why: 'Birden fazla nesne/hayvan için "There is" değil "There are" kullanılır.' }
        ],
        ccq: [
          { q: 'Kedi kutunun İÇİNDEYSE hangisi: "in the box" mı, "on the box" mı?', a: 'in the box!' },
          { q: 'Mutfakta 3 sandalye var derken "There is" mi, "There are" mı kullanırız?', a: 'There are three chairs in the kitchen.' }
        ],
        differentiation: {
          support: 'Beyaz Tahta sekmesindeki "📦 Yer Edatları Kutusu" şablonunu açıp kedi/top çizerek doğrudan göster.',
          challenge: 'Öğrenci hayalindeki evi 4 cümleyle tarif etsin (kaç oda, bahçede hangi hayvan var?).'
        },
        homework: 'Evinin bir odasını çiz ve 3 eşyanın yerini "in / on / under" kullanarak İngilizce yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Where is...? & in / on / under',
        formulas: [
          { pattern: 'Where is the + nesne/hayvan?', example: 'Where is the sheep? — It is in the garden.', tr: 'Koyun nerede? — Bahçede.' },
          { pattern: 'It is + in / on / under + yer', example: 'The ball is under the bed.', tr: 'Top yatağın altında.' },
          { pattern: 'There is a ... / There are ...', example: 'There is a big sofa in the living room.', tr: 'Oturma odasında büyük bir kanepe var.' }
        ],
        tip: 'Beyaz Tahtada "Yer Edatları Kutusu" şablonunu açmak 3. sınıflar için en hızlı anlama yoludur!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Kalemle Yer Oyunu', teacherAction: 'Kalemi kitabın içine/üstüne/altına koyarak ısındır.', studentAction: '"in / on / under" diye yanıtlar.', launchTab: 'board' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: 'Ev odaları ve çiftlik hayvanlarını Kelime Stüdyosunda çalış.', studentAction: 'Görsel kartlar ve Bağlamda Kelime etkinliği yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Beyaz Tahta Şablonu', teacherAction: 'Beyaz Tahta → "Yer Edatları Kutusu" şablonunu aç ve çiz.', studentAction: 'Tahtadaki kedinin yerini tam cümleyle söyler.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Açma Oyunu oyna.', studentAction: 'Ev ve çiftlik cümlelerini kurar.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Saklambaç Rol Yapma', teacherAction: '"Kayıp Kedi Nerede?" mini diyaloğunu canlandır.', studentAction: 'Oda oda sorarak kediyi bulur.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g3-u7',
      number: 7,
      mebTag: 'MEB 3. Sınıf · Ünite 7–8',
      title: 'In My City & Transportation',
      trTitle: 'Şehrimde Yerler & Ulaşım',
      emoji: '🚌',
      objectives: [
        'Şehirdeki temel yerleri tanıma (hospital, park, zoo, museum, school, market)',
        'Ulaşım araçlarını söyleme (bus, train, plane, ship, bike, car, helicopter)',
        '"How can I go to...?" sorusuna "by bus / by train / on foot" ile cevap verme'
      ],
      warmup: '"Okula nasıl gidiyorsun? Tatilde uçağa veya trene bindin mi?" sorusuyla ulaşım araçlarını aç.',
      teachingGuide: {
        summary: 'Bu ünitede çocuklar yaşadıkları şehirdeki önemli mekânları ve bu yerlere nasıl gidildiğini öğrenir. "by + araç" ve "on foot" (yürüyerek) ayrımı ilkokuldan ortaokula kadar en sık çıkan temel kalıptır.',
        keyPoints: [
          'Tüm motorlu ve tekerlekli araçlarla "by" kullanılır ve araya "a / the" konmaz: "by bus", "by car", "by train", "by plane".',
          'Yürüyerek demek için "by" KULLANILMAZ; mutlaka "on foot" denir!',
          'Yer sorma: "Where is the zoo?" → "It is in the city / over there / right here."',
          'Gidiş şekli sorma: "How can I go to Istanbul?" → "You can go by plane or by train."'
        ],
        commonMistakes: [
          { wrong: 'I go to school by foot.', right: 'I go to school on foot.', why: 'Yürüyerek anlamında her zaman "on foot" kullanılır.' },
          { wrong: 'We go by a bus.', right: 'We go by bus.', why: '"by" edatından hemen sonra araç gelir, araya "a / the" girmez.' }
        ],
        ccq: [
          { q: 'Okula yürüyerek giderken "by foot" mu deriz, "on foot" mu?', a: 'on foot!' },
          { q: 'Denizde giden araç hangisidir: "train" mi, "ship" mi?', a: 'ship!' }
        ],
        differentiation: {
          support: 'Kara / Hava / Deniz olarak 3 sütun açıp ulaşım araçlarını sınıflandır.',
          challenge: 'Öğrenci kendi şehrindeki 2 yere nasıl gidileceğini tam cümleyle anlatsın.'
        },
        homework: '3 farklı şehir mekânı seç (zoo, museum, park) ve oraya hangi araçla gideceğini "I can go to the ... by ..." diye yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Ulaşım (by + araç / on foot)',
        formulas: [
          { pattern: 'I go to + yer + by + araç', example: 'I go to school by bus.', tr: 'Okula otobüsle giderim.' },
          { pattern: 'on foot (istisna!)', example: 'My house is near. I go on foot.', tr: 'Evim yakın. Yürüyerek giderim.' },
          { pattern: 'Where is the + şehir yeri?', example: 'Where is the museum? — It is in the city centre.', tr: 'Müze nerede? — Şehir merkezinde.' }
        ],
        tip: 'Kuralı tekerleme gibi öğret: "by car, by bus, by train... ama yürürken ON FOOT!"'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Ulaşım Isınması', teacherAction: 'Okula nasıl geldiğini ve en sevdiği aracı sor.', studentAction: 'Araç isimlerini söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 şehir yeri ve araç kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Kara-Hava-Deniz Tahtası', teacherAction: 'Beyaz Tahtada "by + araç" ve "on foot" farkını çiz.', studentAction: 'Araçları doğru kategoriye yerleştirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası ve Gizemli Kutu sorularını aç.', studentAction: 'Ulaşım cümleleri kurar ve yıldız kazanır.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Turist Rehberi Rol Yapma', teacherAction: 'Şehirde yol soran turist rolünü canlandır.', studentAction: '"You can go by..." diyerek rehberlik eder.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g3-u8',
      number: 8,
      mebTag: 'MEB 3. Sınıf · Tema 6',
      title: 'Life in the City & Food',
      trTitle: 'Yiyecekler, Öğünler & Sipariş',
      emoji: '🥗',
      objectives: [
        'Temel yiyecek, içecek ve öğünleri tanıma (breakfast, lunch, dinner, soup, salad, pasta, lemonade)',
        '"I like / I don\'t like" ile yemek tercihlerini söyleme',
        'Kafede veya restoranda kibarca sipariş verme ("Can I have..., please?")'
      ],
      warmup: '"Sabah kahvaltıda ne yedin? En sevdiğin yemek ne?" diyerek yiyecek kelimelerine sıcak giriş yap.',
      teachingGuide: {
        summary: 'MEB 3. Sınıf Tema 6 (Life in the City & the World) kapsamında çocuklar yiyecekleri, üç ana öğünü ve dışarıda kibar biçimde yiyecek/içecek istemeyi öğrenir. Ders sonunda minik bir kafe canlandırması yapmak öğrenmeyi kalıcı kılar.',
        keyPoints: [
          'Sevilen yiyecekler: "I like pasta and salad." Sevilmeyenler: "I don\'t like olives."',
          'Kibar sipariş kalıbı: "Can I have some soup, please?" veya "I would like a sandwich, please."',
          'İkram etme: "Would you like some lemonade?" → "Yes, please! / No, thank you."',
          'Üç öğün: breakfast (kahvaltı), lunch (öğle yemeği), dinner (akşam yemeği) — "for breakfast" şeklinde kullanılır.'
        ],
        commonMistakes: [
          { wrong: 'I am like pizza.', right: 'I like pizza.', why: '"Like" zaten bir fiildir; önüne "am" konmaz.' },
          { wrong: 'Give me water!', right: 'Can I have some water, please?', why: 'Restoranda emir yerine kibar "Can I have..., please?" kalıbı kullanılır.' }
        ],
        ccq: [
          { q: '"Elma severim" hangisi doğru: "I am like apples" mı, "I like apples" mı?', a: 'I like apples!' },
          { q: 'Biri sana "Would you like some orange juice?" dediğinde istemiyorsan kibarca ne dersin?', a: 'No, thank you!' }
        ],
        differentiation: {
          support: 'Menüye 4 yiyecek + 2 içecek çiz, çocuk sadece parmağıyla seçip "Can I have..., please?" desin.',
          challenge: 'Öğrenci garson olsun ve öğretmene "Would you like...?" diye ikramda bulunsun.'
        },
        homework: 'Kendi hayali restoranın için 4 yiyecek ve 2 içecekten oluşan mini İngilizce menü tasarla.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Like / Don\'t like & Sipariş Verme',
        formulas: [
          { pattern: 'I like ... / I don\'t like ...', example: 'I like chicken soup, but I don\'t like fish.', tr: 'Tavuk çorbasını severim ama balığı sevmem.' },
          { pattern: 'Can I have + yiyecek + please?', example: 'Can I have a cheese sandwich, please?', tr: 'Bir peynirli sandviç alabilir miyim, lütfen?' },
          { pattern: 'Would you like some ...?', example: 'Would you like some lemonade? — Yes, please!', tr: 'Biraz limonata ister misin? — Evet, lütfen!' }
        ],
        tip: '"I am like" hatasına dikkat! "Like" güçlü bir fiildir, "am" yardımcısına ihtiyaç duymaz.'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Kahvaltı Sohbeti', teacherAction: 'Sabah ne yediğini ve en sevdiği yemeği sor.', studentAction: 'Bildiği yiyecekleri sayar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 yiyecek & öğün kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme oyunu ve Bağlamda Kelime çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta & Kibar Sipariş', teacherAction: '"I like" vs "I am like" tuzağını ve "Can I have..." kalıbını anlat.', studentAction: 'Sevdiği ve sevmediği 2 yiyeceği söyler.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Kafe Rol Yapma & Kutu', teacherAction: 'Garson-Müşteri rol yapmasını ve Kutu Oyununu uygula.', studentAction: 'Kibarca sipariş verir ve yıldız toplar.', launchTab: 'speaking' },
        { time: '40–45 dk', stage: 'Menü Kapanışı', teacherAction: 'Ders raporunu hazırla ve mini menü ödevini ver.', studentAction: 'Günün favori 3 kelimesini tekrar eder.', launchTab: 'report' }
      ]
    }
  ],
  flashcards: [
    // Unit 1: School Life & Greeting
    { id: 'g3-u1-w1', unitId: 'g3-u1', emoji: '🌅', en: 'good morning', pos: 'kalıp', syllables: 'good · mor-ning', tr: 'günaydın', chunk: 'Good morning, teacher!', example: 'Good morning! How are you today?', note: 'Öğlene kadar selamlaşmada kullanılır.' },
    { id: 'g3-u1-w2', unitId: 'g3-u1', emoji: '🤝', en: 'nice to meet you', pos: 'kalıp', syllables: 'nice · to · meet · you', tr: 'tanıştığıma memnun oldum', chunk: 'Nice to meet you, too!', example: 'Hello, I am Selin. Nice to meet you!', note: 'Cevabı sonuna "too" ekleyerek verilir.' },
    { id: 'g3-u1-w3', unitId: 'g3-u1', emoji: '🏫', en: 'classroom', pos: 'isim', syllables: 'class-room', tr: 'sınıf', chunk: 'in the classroom', example: 'My classroom is big and bright.', note: 'class (ders/sınıf) + room (oda) bileşik kelimesidir.' },
    { id: 'g3-u1-w4', unitId: 'g3-u1', emoji: '📚', en: 'library', pos: 'isim', syllables: 'li-bra-ry', tr: 'kütüphane', chunk: 'school library', example: 'We read storybooks in the library.', note: 'Sessiz olunan kitap odası olarak çağrışım yaptır.' },
    { id: 'g3-u1-w5', unitId: 'g3-u1', emoji: '🛝', en: 'playground', pos: 'isim', syllables: 'play-ground', tr: 'oyun alanı / okul bahçesi', chunk: 'in the playground', example: 'Children play games in the playground.', note: 'play (oyun) + ground (alan).' },
    { id: 'g3-u1-w6', unitId: 'g3-u1', emoji: '🥪', en: 'canteen', pos: 'isim', syllables: 'can-teen', tr: 'kantin', chunk: 'at the canteen', example: 'I buy water at the school canteen.', note: 'Türkçedeki "kantin" kelimesiyle neredeyse aynıdır.' },
    { id: 'g3-u1-w7', unitId: 'g3-u1', emoji: '🎂', en: 'birthday', pos: 'isim', syllables: 'birth-day', tr: 'doğum günü', chunk: 'Happy birthday!', example: 'Today is my ninth birthday!', note: 'birth (doğum) + day (gün).' },
    { id: 'g3-u1-w8', unitId: 'g3-u1', emoji: '🔤', en: 'spell', pos: 'fiil', syllables: 'spell', tr: 'harf harf kodlamak / hecelemek', chunk: 'spell your name', example: 'Can you spell your name, please?', note: 'Öğrenciden kendi adını tek tek harflerle yazmasını iste.' },

    // Unit 2: Classroom Life
    { id: 'g3-u2-w1', unitId: 'g3-u2', emoji: '🧽', en: 'eraser', pos: 'isim', syllables: 'e-ra-ser', tr: 'silgi', chunk: 'an eraser', example: 'This is an eraser. Can I borrow it?', note: 'Sesli harfle başladığı için "an eraser" olarak öğret.' },
    { id: 'g3-u2-w2', unitId: 'g3-u2', emoji: '📏', en: 'ruler', pos: 'isim', syllables: 'ru-ler', tr: 'cetvel', chunk: 'a long ruler', example: 'I draw straight lines with my ruler.', note: 'Masada gerçek cetvel varsa hemen göster.' },
    { id: 'g3-u2-w3', unitId: 'g3-u2', emoji: '📓', en: 'notebook', pos: 'isim', syllables: 'note-book', tr: 'defter', chunk: 'open your notebook', example: 'Open your notebook and write the date.', note: 'book (kitap) ile notebook (not defteri) farkını vurgula.' },
    { id: 'g3-u2-w4', unitId: 'g3-u2', emoji: '🖍️', en: 'crayon', pos: 'isim', syllables: 'cray-on', tr: 'pastel boya', chunk: 'colourful crayons', example: 'There are six crayons on my desk.', note: 'Resim dersi eşyası olarak eşleştir.' },
    { id: 'g3-u2-w5', unitId: 'g3-u2', emoji: '✂️', en: 'scissors', pos: 'isim (çoğul)', syllables: 'scis-sors', tr: 'makas', chunk: 'a pair of scissors', example: 'Be careful with the scissors, please.', note: 'İki bıçağı olduğu için hep "-s" ile çoğul yazılır.' },
    { id: 'g3-u2-w6', unitId: 'g3-u2', emoji: '🙋', en: 'raise your hand', pos: 'kalıp', syllables: 'raise · your · hand', tr: 'elini kaldır', chunk: 'raise your hand to speak', example: 'Please raise your hand before you speak.', note: 'TPR hareketi: Öğrenciyle birlikte el kaldır.' },
    { id: 'g3-u2-w7', unitId: 'g3-u2', emoji: '📖', en: 'open your book', pos: 'kalıp', syllables: 'o-pen · your · book', tr: 'kitabını aç', chunk: 'open your book to page 5', example: 'Open your book and look at the picture.', note: 'Zıttı: "Close your book".' },
    { id: 'g3-u2-w8', unitId: 'g3-u2', emoji: '🎒', en: 'pencil case', pos: 'isim', syllables: 'pen-cil · case', tr: 'kalemlik', chunk: 'in my pencil case', example: 'I keep my pencils in my pencil case.', note: 'pencil (kalem) + case (kutu/kap).' },

    // Unit 3: Personal Life, Feelings & Weather
    { id: 'g3-u3-w1', unitId: 'g3-u3', emoji: '🤩', en: 'excited', pos: 'sıfat', syllables: 'ex-ci-ted', tr: 'heyecanlı', chunk: 'feel excited', example: 'I am very excited about the school trip!', note: 'Sadece "happy" değil, daha canlı duygular öğret.' },
    { id: 'g3-u3-w2', unitId: 'g3-u3', emoji: '😮', en: 'surprised', pos: 'sıfat', syllables: 'sur-prised', tr: 'şaşkın', chunk: 'look surprised', example: 'She is surprised by the birthday cake.', note: '"Sürpriz" kelimesinden kolayca akılda kalır.' },
    { id: 'g3-u3-w3', unitId: 'g3-u3', emoji: '😴', en: 'tired', pos: 'sıfat', syllables: 'ti-red', tr: 'yorgun', chunk: 'feel tired', example: 'He is tired after playing football.', note: 'Esneme mimiğiyle canlandır.' },
    { id: 'g3-u3-w4', unitId: 'g3-u3', emoji: '🥤', en: 'thirsty', pos: 'sıfat', syllables: 'thirs-ty', tr: 'susamış', chunk: 'hungry and thirsty', example: 'I am thirsty. Can I have some water?', note: '"hungry" (aç) ile ikili olarak öğret.' },
    { id: 'g3-u3-w5', unitId: 'g3-u3', emoji: '☀️', en: 'sunny', pos: 'sıfat', syllables: 'sun-ny', tr: 'güneşli', chunk: 'sunny and warm', example: 'It is sunny today. Let us go to the park!', note: 'sun → sunny (çift n!).' },
    { id: 'g3-u3-w6', unitId: 'g3-u3', emoji: '🌧️', en: 'rainy', pos: 'sıfat', syllables: 'rain-y', tr: 'yağmurlu', chunk: 'rainy weather', example: 'It is rainy outside, so take your umbrella.', note: 'rain + y = rainy.' },
    { id: 'g3-u3-w7', unitId: 'g3-u3', emoji: '💨', en: 'windy', pos: 'sıfat', syllables: 'win-dy', tr: 'rüzgarlı', chunk: 'cold and windy', example: 'It is windy today. We can fly a kite!', note: 'Uçurtma görseliyle birleştir.' },
    { id: 'g3-u3-w8', unitId: 'g3-u3', emoji: '🧥', en: 'raincoat', pos: 'isim', syllables: 'rain-coat', tr: 'yağmurluk', chunk: 'put on your raincoat', example: 'Put on your yellow raincoat!', note: 'rain (yağmur) + coat (mont).' },

    // Unit 4: Family Life & Abilities
    { id: 'g3-u4-w1', unitId: 'g3-u4', emoji: '👵', en: 'grandmother', pos: 'isim', syllables: 'grand-moth-er', tr: 'büyükanne', chunk: 'my grandmother', example: 'My grandmother makes delicious cookies.', note: 'Kısaltması "grandma".' },
    { id: 'g3-u4-w2', unitId: 'g3-u4', emoji: '👨', en: 'uncle', pos: 'isim', syllables: 'un-cle', tr: 'amca / dayı', chunk: 'my uncle', example: 'My uncle can play the guitar very well.', note: 'İngilizcede amca ve dayı için aynı kelime kullanılır.' },
    { id: 'g3-u4-w3', unitId: 'g3-u4', emoji: '👩', en: 'aunt', pos: 'isim', syllables: 'aunt', tr: 'hala / teyze', chunk: 'my aunt', example: 'My aunt lives near our school.', note: 'Hala ve teyze için ortak kelimedir.' },
    { id: 'g3-u4-w4', unitId: 'g3-u4', emoji: '🧒', en: 'cousin', pos: 'isim', syllables: 'cou-sin', tr: 'kuzen', chunk: 'my little cousin', example: 'I play board games with my cousin.', note: 'Kız ve erkek kuzen için aynı kelime kullanılır.' },
    { id: 'g3-u4-w5', unitId: 'g3-u4', emoji: '🚲', en: 'ride a bike', pos: 'fiil kalıbı', syllables: 'ride · a · bike', tr: 'bisiklet sürmek', chunk: 'can ride a bike', example: 'I can ride a bike in the park.', note: 'Bisiklet ve at için "drive" değil "ride" kullanılır.' },
    { id: 'g3-u4-w6', unitId: 'g3-u4', emoji: '🏊', en: 'swim', pos: 'fiil', syllables: 'swim', tr: 'yüzmek', chunk: 'swim fast', example: 'My brother can swim very fast.', note: 'Kollarla kulaç hareketi yaparak canlandır.' },
    { id: 'g3-u4-w7', unitId: 'g3-u4', emoji: '🎨', en: 'draw', pos: 'fiil', syllables: 'draw', tr: 'resim çizmek', chunk: 'draw a picture', example: 'She can draw cute animals.', note: '"draw" (çizmek) ve "paint" (boyamak) ayrımını söyle.' },
    { id: 'g3-u4-w8', unitId: 'g3-u4', emoji: '🧗', en: 'climb', pos: 'fiil', syllables: 'climb', tr: 'tırmanmak', chunk: 'climb a tree', example: 'Cats can climb tall trees easily.', note: 'Sondaki "b" harfi yazılır ama okunmaz!' },

    // Unit 5: Toys, Games & Hobbies
    { id: 'g3-u5-w1', unitId: 'g3-u5', emoji: '🪁', en: 'kite', pos: 'isim', syllables: 'kite', tr: 'uçurtma', chunk: 'fly a kite', example: 'I have got a colourful kite.', note: '"fly a kite" kalıbıyla birlikte öğret.' },
    { id: 'g3-u5-w2', unitId: 'g3-u5', emoji: '🧸', en: 'teddy bear', pos: 'isim', syllables: 'ted-dy · bear', tr: 'oyuncak ayı', chunk: 'a brown teddy bear', example: 'My little sister has got a soft teddy bear.', note: 'Çocukların en hızlı hatırladığı oyuncak kelimesidir.' },
    { id: 'g3-u5-w3', unitId: 'g3-u5', emoji: '🧩', en: 'puzzle', pos: 'isim', syllables: 'puz-zle', tr: 'yapboz', chunk: 'do a puzzle', example: 'Let us do this animal puzzle together!', note: 'Çift "z" harfine yazım sırasında dikkat çek.' },
    { id: 'g3-u5-w4', unitId: 'g3-u5', emoji: '♟️', en: 'chess', pos: 'isim', syllables: 'chess', tr: 'satranç', chunk: 'play chess', example: 'I play chess with my grandfather.', note: 'Oyunlarda "play + oyun adı" kullanılır.' },
    { id: 'g3-u5-w5', unitId: 'g3-u5', emoji: '🔮', en: 'marble', pos: 'isim', syllables: 'mar-ble', tr: 'misket / bilye', chunk: 'glass marbles', example: 'He has got ten green marbles.', note: 'Çoğulda "marbles" olur.' },
    { id: 'g3-u5-w6', unitId: 'g3-u5', emoji: '🧱', en: 'blocks', pos: 'isim', syllables: 'blocks', tr: 'oyuncak bloklar', chunk: 'wooden blocks', example: 'We build a tall tower with blocks.', note: 'Lego ve ahşap bloklar için kullanılır.' },
    { id: 'g3-u5-w7', unitId: 'g3-u5', emoji: '🤖', en: 'robot', pos: 'isim', syllables: 'ro-bot', tr: 'robot', chunk: 'a toy robot', example: 'Have you got a blue toy robot?', note: 'Türkçe ile aynı yazılış, özgüven artırır.' },
    { id: 'g3-u5-w8', unitId: 'g3-u5', emoji: '🎲', en: 'board game', pos: 'isim', syllables: 'board · game', tr: 'kutu oyunu', chunk: 'play a board game', example: 'My family loves playing board games.', note: 'board (tahta/oyun tablası) + game (oyun).' },

    // Unit 6: Homes, Houses & Farm Animals
    { id: 'g3-u6-w1', unitId: 'g3-u6', emoji: '🛋️', en: 'living room', pos: 'isim', syllables: 'liv-ing · room', tr: 'oturma odası', chunk: 'in the living room', example: 'There is a big sofa in the living room.', note: 'Ailenin birlikte vakit geçirdiği oda.' },
    { id: 'g3-u6-w2', unitId: 'g3-u6', emoji: '🍳', en: 'kitchen', pos: 'isim', syllables: 'kitch-en', tr: 'mutfak', chunk: 'in the kitchen', example: 'My father is cooking soup in the kitchen.', note: '"chicken" (tavuk) ile karıştırmamasına dikkat et!' },
    { id: 'g3-u6-w3', unitId: 'g3-u6', emoji: '🛏️', en: 'bedroom', pos: 'isim', syllables: 'bed-room', tr: 'yatak odası', chunk: 'in my bedroom', example: 'My toys are in my bedroom.', note: 'bed (yatak) + room (oda).' },
    { id: 'g3-u6-w4', unitId: 'g3-u6', emoji: '🌻', en: 'garden', pos: 'isim', syllables: 'gar-den', tr: 'bahçe', chunk: 'in the garden', example: 'There are red flowers in the garden.', note: 'Çiftlik ve ev bahçesi için kullanılır.' },
    { id: 'g3-u6-w5', unitId: 'g3-u6', emoji: '🐄', en: 'cow', pos: 'isim', syllables: 'cow', tr: 'inek', chunk: 'a white and black cow', example: 'The cow is eating grass on the farm.', note: 'Süt veren çiftlik hayvanı.' },
    { id: 'g3-u6-w6', unitId: 'g3-u6', emoji: '🐑', en: 'sheep', pos: 'isim', syllables: 'sheep', tr: 'koyun', chunk: 'three white sheep', example: 'There are five sheep in the garden.', note: 'Çoğulu da "sheep" olur (-s almaz!).' },
    { id: 'g3-u6-w7', unitId: 'g3-u6', emoji: '🐴', en: 'horse', pos: 'isim', syllables: 'horse', tr: 'at', chunk: 'ride a horse', example: 'A brown horse can run very fast.', note: '"house" (ev) ile yazım farkını göster!' },
    { id: 'g3-u6-w8', unitId: 'g3-u6', emoji: '📦', en: 'under', pos: 'edat', syllables: 'un-der', tr: 'altında', chunk: 'under the table', example: 'The kitten is sleeping under the chair.', note: 'in (içinde) · on (üstünde) · under (altında).' },

    // Unit 7: In My City & Transportation
    { id: 'g3-u7-w1', unitId: 'g3-u7', emoji: '🏥', en: 'hospital', pos: 'isim', syllables: 'hos-pi-tal', tr: 'hastane', chunk: 'at the hospital', example: 'Doctors work at the hospital.', note: 'Şehirdeki sağlık merkezi.' },
    { id: 'g3-u7-w2', unitId: 'g3-u7', emoji: '🦁', en: 'zoo', pos: 'isim', syllables: 'zoo', tr: 'hayvanat bahçesi', chunk: 'go to the zoo', example: 'We can see giraffes at the zoo.', note: 'Kısa ve akılda kalıcı.' },
    { id: 'g3-u7-w3', unitId: 'g3-u7', emoji: '🏛️', en: 'museum', pos: 'isim', syllables: 'mu-se-um', tr: 'müze', chunk: 'visit the museum', example: 'The museum is in the city centre.', note: 'Türkçedeki "müze" ile bağlantılı.' },
    { id: 'g3-u7-w4', unitId: 'g3-u7', emoji: '🚌', en: 'bus', pos: 'isim', syllables: 'bus', tr: 'otobüs', chunk: 'by bus', example: 'I go to school by bus every day.', note: '"by bus" şeklinde arada "a" olmadan kullanılır.' },
    { id: 'g3-u7-w5', unitId: 'g3-u7', emoji: '🚆', en: 'train', pos: 'isim', syllables: 'train', tr: 'tren', chunk: 'by train', example: 'We travel to Ankara by train.', note: 'Demiryolu aracı.' },
    { id: 'g3-u7-w6', unitId: 'g3-u7', emoji: '✈️', en: 'plane', pos: 'isim', syllables: 'plane', tr: 'uçak', chunk: 'by plane', example: 'The plane flies high in the sky.', note: 'Hava ulaşımı aracı.' },
    { id: 'g3-u7-w7', unitId: 'g3-u7', emoji: '🚢', en: 'ship', pos: 'isim', syllables: 'ship', tr: 'gemi', chunk: 'by ship', example: 'The big ship is on the blue sea.', note: '"sheep" (koyun) ile yazılım farkına dikkat!' },
    { id: 'g3-u7-w8', unitId: 'g3-u7', emoji: '🚶', en: 'on foot', pos: 'kalıp', syllables: 'on · foot', tr: 'yürüyerek / yaya', chunk: 'go to school on foot', example: 'My school is near, so I go on foot.', note: 'Özel kalıp! "by foot" denmez, "on foot" denir.' },

    // Unit 8: Life in the City & Food
    { id: 'g3-u8-w1', unitId: 'g3-u8', emoji: '🍳', en: 'breakfast', pos: 'isim', syllables: 'break-fast', tr: 'kahvaltı', chunk: 'for breakfast', example: 'I eat eggs and cheese for breakfast.', note: 'Günün ilk öğünü.' },
    { id: 'g3-u8-w2', unitId: 'g3-u8', emoji: '🥣', en: 'soup', pos: 'isim', syllables: 'soup', tr: 'çorba', chunk: 'hot tomato soup', example: 'Can I have some tomato soup, please?', note: '"soap" (sabun) ile karıştırmamasına dikkat!' },
    { id: 'g3-u8-w3', unitId: 'g3-u8', emoji: '🥗', en: 'salad', pos: 'isim', syllables: 'sal-ad', tr: 'salata', chunk: 'fresh salad', example: 'I like fresh salad with dinner.', note: 'Sağlıklı yiyecek kelimesi.' },
    { id: 'g3-u8-w4', unitId: 'g3-u8', emoji: '🍝', en: 'pasta', pos: 'isim', syllables: 'pas-ta', tr: 'makarna', chunk: 'a plate of pasta', example: 'Pasta is my favourite lunch.', note: 'Önemli uyarı! Türkçedeki "pasta" (cake) değil, MAKARNA demektir!' },
    { id: 'g3-u8-w5', unitId: 'g3-u8', emoji: '🥪', en: 'sandwich', pos: 'isim', syllables: 'sand-wich', tr: 'sandviç', chunk: 'a cheese sandwich', example: 'I have a cheese sandwich in my lunchbox.', note: 'Yazılışta ortadaki "d" harfini unutma.' },
    { id: 'g3-u8-w6', unitId: 'g3-u8', emoji: '🍋', en: 'lemonade', pos: 'isim', syllables: 'lem-on-ade', tr: 'limonata', chunk: 'cold lemonade', example: 'Would you like some cold lemonade?', note: 'lemon (limon) kelimesinden türetilir.' },
    { id: 'g3-u8-w7', unitId: 'g3-u8', emoji: '🍽️', en: 'dinner', pos: 'isim', syllables: 'din-ner', tr: 'akşam yemeği', chunk: 'eat dinner', example: 'We eat dinner together at seven.', note: 'breakfast → lunch → dinner sırasıyla öğret.' },
    { id: 'g3-u8-w8', unitId: 'g3-u8', emoji: '🙏', en: 'please', pos: 'zarf', syllables: 'please', tr: 'lütfen', chunk: 'Yes, please!', example: 'Can I have some water, please?', note: 'Sihirli kibarlık kelimesi!' }
  ],
  builders: [
    { id: 'g3-u1-b1', unitId: 'g3-u1', tr: 'Benim adım Mert ve dokuz yaşındayım.', en: 'My name is Mert and I am nine.', tip: 'Yaş söylerken "I am + sayı" kullanılır.' },
    { id: 'g3-u1-b2', unitId: 'g3-u1', tr: 'Burası bizim okul kütüphanemiz.', en: 'This is our school library.', tip: '"This is..." ile yer tanıtılır.' },
    { id: 'g3-u1-b3', unitId: 'g3-u1', tr: 'Günaydın, bugün nasılsın?', en: 'Good morning, how are you today?', tip: 'Önce selamlaşma, sonra "how are you?" sorusu.' },

    { id: 'g3-u2-b1', unitId: 'g3-u2', tr: 'Bu bir silgi ve şu bir cetvel.', en: 'This is an eraser and that is a ruler.', tip: '"eraser" sesli harfle başladığı için "an" alır.' },
    { id: 'g3-u2-b2', unitId: 'g3-u2', tr: 'Lütfen defterini aç.', en: 'Open your notebook please.', tip: 'Yönerge doğrudan yalın fiille başlar.' },
    { id: 'g3-u2-b3', unitId: 'g3-u2', tr: 'Masada dört boya kalemi var.', en: 'There are four crayons on the desk.', tip: 'Çoğul eşyalarda "There are" kullanılır.' },

    { id: 'g3-u3-b1', unitId: 'g3-u3', tr: 'Bugün çok heyecanlı ve mutluyum.', en: 'I am very excited and happy today.', tip: 'Duygulardan önce "I am" unutulmaz.' },
    { id: 'g3-u3-b2', unitId: 'g3-u3', tr: 'Bugün hava yağmurlu ve rüzgarlı.', en: 'It is rainy and windy today.', tip: 'Hava durumu "It is..." ile başlar.' },
    { id: 'g3-u3-b3', unitId: 'g3-u3', tr: 'Sarı yağmurluğunu giy.', en: 'Put on your yellow raincoat.', tip: 'Renk (yellow) kıyafetten (raincoat) önce gelir.' },

    { id: 'g3-u4-b1', unitId: 'g3-u4', tr: 'Kız kardeşim çok hızlı yüzebilir.', en: 'My sister can swim very fast.', tip: '"can" sonrasında fiil yalın (swim) kalır.' },
    { id: 'g3-u4-b2', unitId: 'g3-u4', tr: 'Bisiklet sürebilirim ama ağaçlara tırmanamam.', en: 'I can ride a bike but I cannot climb trees.', tip: 'Olumlu ve olumsuz yetenek "but" ile bağlanır.' },
    { id: 'g3-u4-b3', unitId: 'g3-u4', tr: 'Amcan güzel resim çizebilir mi?', en: 'Can your uncle draw nice pictures?', tip: 'Soru yaparken "Can" cümlenin başına gelir.' },

    { id: 'g3-u5-b1', unitId: 'g3-u5', tr: 'Kırmızı bir uçurtmam var.', en: 'I have got a red kite.', tip: 'Renk (red) oyuncaktan (kite) önce gelir.' },
    { id: 'g3-u5-b2', unitId: 'g3-u5', tr: 'Onun üç mavi robotu var.', en: 'He has got three blue robots.', tip: '"He / She" ile "has got" kullanılır.' },
    { id: 'g3-u5-b3', unitId: 'g3-u5', tr: 'Bir satranç takımın var mı?', en: 'Have you got a chess set?', tip: 'Soru kurarken "Have" başa gelir.' },

    { id: 'g3-u6-b1', unitId: 'g3-u6', tr: 'Küçük kedi yatağın altında.', en: 'The little cat is under the bed.', tip: '"under" = altında.' },
    { id: 'g3-u6-b2', unitId: 'g3-u6', tr: 'Bahçede beş beyaz koyun var.', en: 'There are five white sheep in the garden.', tip: '"sheep" çoğulda "-s" almaz.' },
    { id: 'g3-u6-b3', unitId: 'g3-u6', tr: 'Oturma odasında büyük bir kanepe var.', en: 'There is a big sofa in the living room.', tip: 'Tekil nesne için "There is a...".' },

    { id: 'g3-u7-b1', unitId: 'g3-u7', tr: 'Her gün okula otobüsle giderim.', en: 'I go to school by bus every day.', tip: '"by bus" araya "a" almadan yazılır.' },
    { id: 'g3-u7-b2', unitId: 'g3-u7', tr: 'Parka yürüyerek gidebiliriz.', en: 'We can go to the park on foot.', tip: 'Yürüyerek = "on foot".' },
    { id: 'g3-u7-b3', unitId: 'g3-u7', tr: 'Şehirdeki müze nerede?', en: 'Where is the museum in the city?', tip: 'Yer sorusu "Where is...?" ile başlar.' },

    { id: 'g3-u8-b1', unitId: 'g3-u8', tr: 'Makarna severim ama çorba sevmem.', en: 'I like pasta but I do not like soup.', tip: '"pasta" = makarna; "am" kullanılmaz.' },
    { id: 'g3-u8-b2', unitId: 'g3-u8', tr: 'Lütfen biraz soğuk limonata alabilir miyim?', en: 'Can I have some cold lemonade please?', tip: 'Kibar sipariş kalıbı: "Can I have..., please?"' },
    { id: 'g3-u8-b3', unitId: 'g3-u8', tr: 'Kahvaltıda peynirli sandviç yerim.', en: 'I eat a cheese sandwich for breakfast.', tip: 'Öğünlerde "for breakfast / lunch / dinner" kullanılır.' }
  ],
  exercises: [
    { id: 'g3-u1-e1', unitId: 'g3-u1', prompt: 'How old are you? — I ____ nine years old.', options: ['am', 'have', 'is', 'are'], answer: 'am', rule: 'Yaş söylerken "have" değil "I am" kullanılır.' },
    { id: 'g3-u1-e2', unitId: 'g3-u1', prompt: 'We read quiet storybooks in the school ____.', options: ['library', 'canteen', 'playground', 'bus'], answer: 'library', rule: 'Kitap okunan yer "library" (kütüphane) olur.' },
    { id: 'g3-u1-e3', unitId: 'g3-u1', prompt: '"Nice to meet you!" cümlesine en doğal cevap hangisidir?', options: ['Nice to meet you, too!', 'Good night!', 'I am ten.', 'Open the door.'], answer: 'Nice to meet you, too!', rule: '"Ben de memnun oldum" demek için sonuna "too" eklenir.' },

    { id: 'g3-u2-e1', unitId: 'g3-u2', prompt: 'This is ____ eraser and that is ____ ruler.', options: ['an / a', 'a / an', 'a / a', 'an / an'], answer: 'an / a', rule: '"eraser" sesli harfle başladığı için "an", "ruler" sessiz harfle başladığı için "a" alır.' },
    { id: 'g3-u2-e2', unitId: 'g3-u2', prompt: 'Söz almak istediğinde öğretmen sana ne der? — "____ your hand, please!"', options: ['Raise', 'Sit', 'Close', 'Sleep'], answer: 'Raise', rule: '"Raise your hand" = Elini kaldır.' },
    { id: 'g3-u2-e3', unitId: 'g3-u2', prompt: 'How many ____ are there in your pencil case?', options: ['crayons', 'crayon', 'a crayon', 'an crayon'], answer: 'crayons', rule: '"How many" sonrası isim çoğul (-s) olur.' },

    { id: 'g3-u3-e1', unitId: 'g3-u3', prompt: 'It is very ____ today. Take your umbrella!', options: ['rainy', 'sunny', 'thirsty', 'excited'], answer: 'rainy', rule: 'Şemsiye yağmurlu (rainy) havada alınır.' },
    { id: 'g3-u3-e2', unitId: 'g3-u3', prompt: 'I want some cold water because I am ____.', options: ['thirsty', 'windy', 'ruler', 'sleepy'], answer: 'thirsty', rule: 'Su içmek isteyen kişi "thirsty" (susamış) olur.' },
    { id: 'g3-u3-e3', unitId: 'g3-u3', prompt: 'She ____ very excited about the school trip.', options: ['is', 'am', 'are', 'have'], answer: 'is', rule: '"She" öznesiyle "is" kullanılır.' },

    { id: 'g3-u4-e1', unitId: 'g3-u4', prompt: 'My brother ____ ride a bike very well.', options: ['can', 'cans', 'is can', 'can to'], answer: 'can', rule: '"Can" hiçbir öznede ek almaz ve yanına "to" gelmez.' },
    { id: 'g3-u4-e2', unitId: 'g3-u4', prompt: 'Can your grandmother cook? — Yes, ____.', options: ['she can', 'he can', 'she is', 'I cannot'], answer: 'she can', rule: '"Grandmother" (she) için olumlu kısa cevap "Yes, she can" olur.' },
    { id: 'g3-u4-e3', unitId: 'g3-u4', prompt: 'My mother\'s brother is my ____.', options: ['uncle', 'aunt', 'sister', 'cousin'], answer: 'uncle', rule: 'Annenin erkek kardeşi (dayı) İngilizcede "uncle" olur.' },

    { id: 'g3-u5-e1', unitId: 'g3-u5', prompt: 'I have got ____.', options: ['a red kite', 'a kite red', 'red a kite', 'kite a red'], answer: 'a red kite', rule: 'Renk sıfatı daima isimden önce gelir.' },
    { id: 'g3-u5-e2', unitId: 'g3-u5', prompt: 'My sister ____ got a soft brown teddy bear.', options: ['has', 'have', 'is', 'are'], answer: 'has', rule: '"My sister" (she) ile "has got" kullanılır.' },
    { id: 'g3-u5-e3', unitId: 'g3-u5', prompt: 'It is windy! Let us fly a ____ in the park.', options: ['kite', 'chess', 'marble', 'puzzle'], answer: 'kite', rule: 'Rüzgarlı havada "fly a kite" (uçurtma uçurmak) yapılır.' },

    { id: 'g3-u6-e1', unitId: 'g3-u6', prompt: 'We cook delicious meals in the ____.', options: ['kitchen', 'bedroom', 'bathroom', 'sofa'], answer: 'kitchen', rule: 'Yemek pişirilen oda "kitchen" (mutfak) olur.' },
    { id: 'g3-u6-e2', unitId: 'g3-u6', prompt: 'There are four white ____ on the farm.', options: ['sheep', 'sheeps', 'a sheep', 'cow'], answer: 'sheep', rule: '"sheep" düzensiz çoğuldur; 1 sheep, 4 sheep.' },
    { id: 'g3-u6-e3', unitId: 'g3-u6', prompt: 'The shoes are ____ the bed. Look down!', options: ['under', 'in', 'on', 'between'], answer: 'under', rule: 'Aşağıya bak diyorsa ayakkabılar yatağın "altında" (under) olur.' },

    { id: 'g3-u7-e1', unitId: 'g3-u7', prompt: 'My house is very near, so I go to school ____.', options: ['on foot', 'by foot', 'in foot', 'at foot'], answer: 'on foot', rule: 'Yürüyerek = "on foot".' },
    { id: 'g3-u7-e2', unitId: 'g3-u7', prompt: 'Doctors help sick people at the ____.', options: ['hospital', 'zoo', 'museum', 'park'], answer: 'hospital', rule: 'Doktorlar hastanede (hospital) çalışır.' },
    { id: 'g3-u7-e3', unitId: 'g3-u7', prompt: 'A big ____ travels on the blue sea.', options: ['ship', 'plane', 'train', 'bus'], answer: 'ship', rule: 'Denizde giden büyük araç "ship" (gemi) olur.' },

    { id: 'g3-u8-e1', unitId: 'g3-u8', prompt: 'I ____ tomato soup and fresh salad.', options: ['like', 'am like', 'likes', 'liking'], answer: 'like', rule: '"I like..." yapısında "am" kullanılmaz.' },
    { id: 'g3-u8-e2', unitId: 'g3-u8', prompt: 'Can I ____ a cheese sandwich, please?', options: ['have', 'am', 'go', 'do'], answer: 'have', rule: 'Kibar sipariş kalıbı: "Can I have..., please?"' },
    { id: 'g3-u8-e3', unitId: 'g3-u8', prompt: 'İngilizcedeki "pasta" kelimesi hangi yiyecektir?', options: ['Makarna', 'Doğum günü pastası', 'Çorba', 'Salata'], answer: 'Makarna', rule: 'Dikkat tuzağı: "pasta" = makarna, "cake" = pasta/kek!' }
  ],
  roleplays: [
    { id: 'g3-u1-r1', unitId: 'g3-u1', emoji: '🏫', title: 'Okulda İlk Gün (Tanışma)', teacherRole: 'Okula yeni gelen neşeli arkadaşsın. Öğrenciye adını, yaşını ve okul kütüphanesini sor.', studentRole: 'Kendini tanıt, adını hecele ve kütüphane/bahçe hakkında 1 cümle kur.', starters: ['Hello! My name is...', 'I am ... years old.', 'Nice to meet you, too!'], questions: ['How do you spell your name?', 'Do you like the playground?'] },
    { id: 'g3-u2-r1', unitId: 'g3-u2', emoji: '🎒', title: 'Sınıf Öğretmeni Sensin!', teacherRole: 'Öğrenci rolündesin! Çocuğun verdiği İngilizce yönergeleri (Open your book, Stand up vb.) yap.', studentRole: 'Öğretmen sensin! 4 sınıf yönergesi ver ve masadaki 2 eşyayı sor.', starters: ['Open your notebook, please!', 'Raise your hand!', 'This is an eraser.'], questions: ['How many pencils have you got?', 'What colour is your ruler?'] },
    { id: 'g3-u3-r1', unitId: 'g3-u3', emoji: '🧳', title: 'Hava Durumuna Göre Valiz', teacherRole: 'Hava durumu spikerisin: "Today it is rainy and cold!" veya "It is hot and sunny!" de.', studentRole: 'Duygunu söyle ve o havaya uygun 2 kıyafet/eşya seç.', starters: ['I am excited!', 'It is rainy today.', 'I need my raincoat and umbrella!'], questions: ['How do you feel on snowy days?', 'What do you wear on sunny days?'] },
    { id: 'g3-u4-r1', unitId: 'g3-u4', emoji: '🦸', title: 'Süper Ailem & Yetenekler', teacherRole: 'Muhabirsin. Öğrencinin ailesinin neler yapabildiğini merak ediyorsun.', studentRole: 'Ailenden 2 kişiyi tanıt ve "can / can\'t" ile yeteneklerini anlat.', starters: ['This is my father.', 'He can cook very well.', 'I can ride a bike, but I can\'t fly.'], questions: ['Can your mother swim?', 'What can you do best?'] },
    { id: 'g3-u5-r1', unitId: 'g3-u5', emoji: '🧸', title: 'Oyuncak Mağazası', teacherRole: 'Oyuncakçı dükkanı sahibisin. Müşteriyi karşıla ve hangi renk istediğini sor.', studentRole: 'İstediğin 2 oyuncağı rengiyle birlikte sor: "Have you got a...?"', starters: ['Hello! Have you got a red kite?', 'I have got a puzzle at home.', 'Thank you very much!'], questions: ['What colour robot do you want?', 'Do you like playing chess?'] },
    { id: 'g3-u6-r1', unitId: 'g3-u6', emoji: '🐈', title: 'Kayıp Kedi Nerede?', teacherRole: 'Evde kedisini arayan kişisin: "Where is my cat? Is it in the kitchen?"', studentRole: 'Kedinin yerini gizlice seç ve "in / on / under" ile ipucu ver.', starters: ['No, it is not in the kitchen.', 'Look under the bed!', 'There are two sheep in the garden.'], questions: ['Which room is your favourite?', 'What animals live on a farm?'] },
    { id: 'g3-u7-r1', unitId: 'g3-u7', emoji: '🗺️', title: 'Şehir Turisti', teacherRole: 'Şehre ilk kez gelen turistsin. Hayvanat bahçesine ve müzeye nasıl gideceğini sor.', studentRole: 'Şehir rehberisin. "by bus / by train / on foot" ile yol öner.', starters: ['The zoo is in the city.', 'You can go there by bus.', 'The park is near, go on foot!'], questions: ['How do you go to school?', 'Which vehicle is the fastest?'] },
    { id: 'g3-u8-r1', unitId: 'g3-u8', emoji: '🍽️', title: 'Güneş Kafe Siparişi', teacherRole: 'Garsonsun: "Welcome! Would you like some soup or pasta?" diye sor.', studentRole: 'Müşterisin. Sevdiğin 1 yiyecek ve 1 içeceği kibarca sipariş et.', starters: ['Can I have some pasta, please?', 'Yes, please! I like lemonade.', 'No, thank you. I don\'t like fish.'], questions: ['What do you eat for breakfast?', 'Are you thirsty now?'] }
  ],
  spinnerPrompts: [
    '👋 Kendini 3 İngilizce cümleyle tanıt (ad, yaş, bugünkü duygun)!',
    '🎒 Masandaki 3 eşyayı göster ve "This is a/an..." diye söyle!',
    '🌤️ Bugün hava nasıl? Ne giymek gerekir?',
    '🦸 Yapabildiğin 2 şey (can) ve yapamadığın 1 komik şey (can\'t) söyle!',
    '🧸 En sevdiğin oyuncağını rengiyle birlikte anlat ("I have got a...")!',
    '🏡 Odanda bulunan 2 eşyanın yerini "in / on / under" ile tarif et!',
    '🐄 Bildiğin 4 çiftlik hayvanını İngilizce say!',
    '🚌 Okula nasıl gidiyorsun? Tatilde en çok hangi araca binmek istersin?',
    '🍝 Sevdiğin 2 yiyeceği ve sevmediğin 1 yiyeceği söyle!',
    '🙋 Öğretmene 2 sınıf yönergesi ver ("Open your book" gibi)!',
    '🎂 Doğum gününde arkadaşlarına ne ikram ederdin ("Would you like...")?',
    '😊 Yüzünle bir duygu yap, öğretmen İngilizce tahmin etsin!'
  ]
};
