/**
 * Öğretmen Alanı — 5. Sınıf (Ortaokul · A1+ / A2.1)
 * MEB Türkiye Yüzyılı Maarif Modeli — 5. Sınıf Resmi 8 Tema (Tam Kapsamlı)
 * 8 Tema · 64 Hedef Kelime · 24 Cümle Tahtası · 24 Alıştırma · 8 Rol Yapma · 12 Konuşma Çarkı
 */

export const GRADE_5_DATA = {
  id: 'grade-5',
  gradeNum: 5,
  shortLabel: '5. Sınıf',
  title: '5. Sınıf · Ortaokul (Maarif Modeli · A1+)',
  cefr: 'A1+',
  mebProgram: 'MEB Türkiye Yüzyılı Maarif Modeli (5. Sınıf · 8 Tema)',
  subtitle: 'Okul yaşamı, ders programı, kişisel rutinler, aile hayatı, mahalle & yön tarifi, yemek & sağlık, doğada yaşam ve gelecek planları',
  colorClass: 'level-B2',
  units: [
    {
      id: 'g5-u1',
      number: 1,
      mebTag: 'MEB 5. Sınıf Maarif · Tema 1',
      title: 'School Life',
      trTitle: 'Okul Yaşamı, Kulüpler & Millî Günler',
      emoji: '🏫',
      objectives: [
        'Okuldaki kişileri, kulüpleri ve okul mekânlarını tanıtma (headmaster, science lab, chess club, robotics club)',
        'Hangi dersleri/kulüpleri sevdiğini nedenleriyle anlatma (be good at / be interested in)',
        'Ülkeler, diller ve millî bayramları (Republic Day, Children\'s Day) temel düzeyde ifade etme'
      ],
      warmup: '"Ortaokula geçince en çok hangi ders veya okul kulübü ilgini çekti? Hangi dilleri konuşuyorsun?"',
      teachingGuide: {
        summary: 'MEB Türkiye Yüzyılı Maarif Modeli 5. Sınıf Tema 1, öğrencinin ortaokul ortamını, okul kulüplerini, dilleri ve millî bayramları İngilizce anlatmasını hedefler. "be good at + V-ing / isim" yapısı öğrencinin kendini ifade gücünü hızla artırır.',
        keyPoints: [
          'Bir alanda iyi olmak: "I am good at maths / playing chess." (at edatından sonra fiil gelirse "-ing" alır!).',
          'Konuşulan dilleri söyleme: "I speak Turkish and English." ("speak" fiiliyle dil adları kullanılır).',
          'Okul kulüpleri: robotics club, drama club, folk dance club, art club — "I am in the robotics club."',
          'Millî bayramlar: 23 April National Sovereignty and Children\'s Day, 29 October Republic Day — "We celebrate Republic Day on 29 October."'
        ],
        commonMistakes: [
          { wrong: 'I am good in science.', right: 'I am good at science.', why: 'Bir derste veya beceride iyi olmak daima "good at" ile kullanılır ("in" değil!).' },
          { wrong: 'I speak Türkiye.', right: 'I speak Turkish.', why: '"speak" sonrasında ülke değil dil adı (Turkish, English, German) gelir.' }
        ],
        ccq: [
          { q: '"Satrançta iyiyim" derken "good in chess" mi, "good at chess" mi?', a: 'I am good at chess!' },
          { q: '29 Ekim Cumhuriyet Bayramı İngilizce nasıl söylenir?', a: 'Republic Day!' }
        ],
        differentiation: {
          support: 'Öğrencinin okul kulübünü ve en sevdiği 2 dersi kart şablonuna doldur: "I am good at ___. I speak ___."',
          challenge: 'Öğrenci kendi hayali okul kulübünü kursun: adı, günü ve orada ne yapıldığı (3 cümle).'
        },
        homework: 'Kendi "School Profile" kartını yaz: okulun, konuşabildiğin diller, iyi olduğun 2 ders ve katılmak istediğin kulüp.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: good at · speak · Okul Kulüpleri',
        formulas: [
          { pattern: 'I am good at + ders / V-ing', example: 'I am good at science and solving puzzles.', tr: 'Fen bilimlerinde ve bulmaca çözmekte iyiyim.' },
          { pattern: 'I speak + dil adı', example: 'She speaks Turkish, English and German.', tr: 'O Türkçe, İngilizce ve Almanca konuşur.' },
          { pattern: 'We celebrate + bayram + on + tarih', example: 'We celebrate Republic Day on 29 October.', tr: '29 Ekim\'de Cumhuriyet Bayramı\'nı kutlarız.' }
        ],
        tip: '"good AT" + "speak + DİL" bu temanın yazılı sınavlardaki iki favori kalıbıdır!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Okul & Kulüp Isınması', teacherAction: 'En sevdiği dersi ve katılmak istediği kulübü sor.', studentAction: 'Kendi tercihlerini söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 okul yaşamı & kulüp kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: good at & speak', teacherAction: '"good at" vs "good in" tuzağını ve bayram tarihlerini tahtada göster.', studentAction: 'Kendi hakkında 3 doğru cümle kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu aç.', studentAction: 'Okul profili cümleleri dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Kulüp Kaydı Rol Yapma', teacherAction: 'Okul kulüp başkanı rolüyle öğrenciyi kulübe kaydet.', studentAction: 'Yeteneklerini anlatıp kayıt olur.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g5-u2',
      number: 2,
      mebTag: 'MEB 5. Sınıf Maarif · Tema 2',
      title: 'Classroom Life',
      trTitle: 'Sınıf Yaşamı, Ders Programı & Zaman',
      emoji: '📅',
      objectives: [
        'Ders programını okuma ve ders gün/saatlerini söyleme ("We have double maths on Tuesday")',
        'Çeyrek geçe / çeyrek kala saatlerini okuma (quarter past, quarter to)',
        'Sınıf kurallarını ve çalışma sorumluluklarını ifade etme (must / mustn\'t girişi)'
      ],
      warmup: '"Bugün okulda hangi derslerin vardı? En sevdiğin ders hangi gün ve saat kaçta başlıyor?"',
      teachingGuide: {
        summary: 'Tema 2, 4. sınıftaki tam/buçuk saatleri çeyrek geçe (quarter past) ve çeyrek kala (quarter to) ile bir üst seviyeye taşır; ayrıca ders programını (timetable) anlatma ve temel sınıf sorumluluklarını (must / mustn\'t) kazandırır.',
        keyPoints: [
          'Saat kalıpları: 09:00 → nine o\'clock, 09:15 → quarter past nine, 09:30 → half past nine, 09:45 → quarter to ten (10\'a çeyrek var!).',
          'Ders programı: "We have English on Monday and Thursday at quarter past ten."',
          'Çift saatlik ders: "double science", "double art".',
          'Sınıf kuralları (must / mustn\'t): "We must listen to our teacher." / "We mustn\'t eat in the science lab."'
        ],
        commonMistakes: [
          { wrong: '09:45 = quarter to nine', right: 'quarter to ten', why: '09:45 dokuza değil ONA çeyrek vardır; "to" kalıbında bir sonraki saat söylenir!' },
          { wrong: 'We must to be quiet.', right: 'We must be quiet.', why: '"must / mustn\'t" sonrasında "to" kullanılmaz, fiil yalın gelir.' }
        ],
        ccq: [
          { q: 'Saat 10:45 — "quarter to ten" mi, "quarter to eleven" mı?', a: 'quarter to eleven!' },
          { q: 'Sınıfta koşmamalıyız demek için "must" mı, "mustn\'t" mı kullanırız?', a: 'We mustn\'t run in the classroom.' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada büyük bir saat çemberi çiz: sağ yarı PAST, sol yarı TO diye iki renge ayır!',
          challenge: 'Öğrenciden kendi Pazartesi ders programını 3 saat cümlesiyle anlatmasını iste.'
        },
        homework: 'Kendi haftalık favori gününün ders programını saatleriyle (quarter past / half past kullanarak) 4 cümlede yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Çeyrek Saatler & Ders Programı',
        formulas: [
          { pattern: 'quarter past + saat (:15)', example: 'Maths starts at quarter past nine (09:15).', tr: 'Matematik 09:15\'te başlar.' },
          { pattern: 'quarter to + sonraki saat (:45)', example: 'The break ends at quarter to eleven (10:45).', tr: 'Teneffüs 10:45\'te biter.' },
          { pattern: 'We must / mustn\'t + V1', example: 'We must keep our classroom tidy.', tr: 'Sınıfımızı düzenli tutmalıyız.' }
        ],
        tip: 'Saat çemberinde 01–30 arası PAST, 31–59 arası TO (bir sonraki saat) kuralını tahtada renklendir!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Ders Programı Isınması', teacherAction: 'Bugünkü derslerini ve teneffüs saatlerini sor.', studentAction: 'Ders isimlerini İngilizce sayar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 ders & sınıf yaşamı kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Saat Çemberi Tahtası', teacherAction: 'Beyaz Tahtada PAST/TO saat çemberini ve must/mustn\'t kuralını çiz.', studentAction: 'Verilen 4 dijital saati İngilizce okur.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Ders programı ve kural cümleleri kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Sınıf Başkanı Rol Yapma', teacherAction: 'Yeni gelen öğrenciye sınıf kurallarını ve ders saatlerini anlattır.', studentAction: '3 kural + 1 ders saati söyler.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g5-u3',
      number: 3,
      mebTag: 'MEB 5. Sınıf Maarif · Tema 3',
      title: 'Personal Life',
      trTitle: 'Kişisel Yaşam, Günlük Rutinler & Sıklık',
      emoji: '🏃',
      objectives: [
        'Sıklık zarflarıyla günlük alışkanlıkları anlatma (always, usually, often, sometimes, rarely, never)',
        'Geniş zamanda (Simple Present) soru sorma ve olumsuz cümle kurma (Do/Does · don\'t/doesn\'t)',
        'Kişisel bakım, giyim ve hobileri rutinlerle birleştirme'
      ],
      warmup: '"Her gün kesin yaptığın 1 şey (always) ve hiç yapmadığın 1 şey (never) ne?" sorusuyla sıklık merdivenini aç.',
      teachingGuide: {
        summary: '5. sınıfta Simple Present Tense artık tam olarak yerleşir. Sıklık zarflarının (always → never) cümle içindeki doğru yeri ve "don\'t / doesn\'t" kullanımı ortaokulun temel taşıdır.',
        keyPoints: [
          'Sıklık merdiveni: always (%100) > usually (%80) > often (%65) > sometimes (%50) > rarely (%15) > never (%0).',
          'Yer kuralı: Sıklık zarfları normal fiilden ÖNCE gelir ("I always brush my teeth"), ama "am/is/are"dan SONRA gelir ("She is always polite").',
          'He/She/It olumsuzda "doesn\'t + yalın fiil" olur: "He doesn\'t watch TV" ("doesn\'t watches" DENMEZ!).',
          'Sıklık sorusu: "How often do you read a book?" → "I usually read every evening."'
        ],
        commonMistakes: [
          { wrong: 'He doesn\'t plays football.', right: 'He doesn\'t play football.', why: '"doesn\'t" içindeki -s takısı görevi devralır; ana fiil yalın kalır!' },
          { wrong: 'I brush always my teeth.', right: 'I always brush my teeth.', why: 'Sıklık zarfı özneden hemen sonra, ana fiilden ÖNCE gelir.' }
        ],
        ccq: [
          { q: '"O asla geç kalmaz" derken "never" nereye gelir: "He is never late" mi, "He never is late" mi?', a: 'He is never late! (am/is/are sonrası)' },
          { q: '"She doesn\'t wakes up early" cümlesindeki hata nedir?', a: '"wakes" değil "wake" olmalı!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada %0–%100 sıklık termometresi çiz ve her basamağa 1 örnek yerleştir.',
          challenge: 'Öğrenci hafta içi ve hafta sonu rutinlerini 4 farklı sıklık zarfıyla karşılaştırsın.'
        },
        homework: '6 sıklık zarfının (always, usually, often, sometimes, rarely, never) her biriyle kendin hakkında 1\'er cümle yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Sıklık Zarfları & Simple Present',
        formulas: [
          { pattern: 'Özne + ALWAYS/OFTEN/NEVER + fiil', example: 'I always wear comfortable sneakers.', tr: 'Her zaman rahat spor ayakkabı giyerim.' },
          { pattern: 'He/She + doesn\'t + yalın fiil (V1)', example: 'She doesn\'t drink fizzy drinks.', tr: 'O asitli içecek içmez.' },
          { pattern: 'How often do you + fiil?', example: 'How often do you exercise? — Three times a week.', tr: 'Ne sıklıkla egzersiz yaparsın? — Haftada üç kez.' }
        ],
        tip: 'Kural: DOES / DOESN\'T kapıdan girince fiildeki "-s" takısı pencereden uçar!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Always vs. Never Isınması', teacherAction: '1 always ve 1 never örneği iste.', studentAction: 'Kendi alışkanlıklarını paylaşır.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 rutin ve sıklık kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Harf Atölyesi ve Bağlamda Kelime çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Sıklık Merdiveni Tahtası', teacherAction: '%0–%100 termometreyi ve doesn\'t+V1 kuralını tahtada anlat.', studentAction: 'Hatalı 2 cümleyi düzeltir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Sıklık zarflı cümleleri doğru sıraya koyar.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Rutin Anketi', teacherAction: '"How often do you...?" anketini uygula.', studentAction: 'Tam cümleyle sıklık yanıtı verir.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g5-u4',
      number: 4,
      mebTag: 'MEB 5. Sınıf Maarif · Tema 4',
      title: 'Family Life',
      trTitle: 'Aile Yaşamı & Hafta Sonu Etkinlikleri',
      emoji: '🏡',
      objectives: [
        'Aile üyelerinin günlük rutinlerini 3. tekil şahıs (-s/-es/-ies) ile anlatma',
        'Ailece yapılan hafta sonu etkinliklerini ve hobileri ifade etme (go hiking, have a picnic, visit grandparents)',
        'Olumlu/olumsuz/soru geniş zaman cümlelerini "he / she / they" ile akıcı kullanma'
      ],
      warmup: '"Pazar günleri ailenle birlikte en çok ne yapmayı seversiniz? Sabah evde ilk kim uyanır?"',
      teachingGuide: {
        summary: 'Tema 4, öğrencinin sadece "ben" (I) değil, anne-babası ve kardeşleri (he / she / they) hakkında da doğru fiil çekimiyle konuşmasını sağlar. "-s / -es / -ies" yazım kuralları bu derste netleştirilir.',
        keyPoints: [
          'He / She / It olumlu cümlede fiil ekleri: çoğu fiil +s (reads, cooks); -ch/-sh/-o/-x/-ss +es (watches, washes, goes); ünsüz+y → -ies (studies, flies).',
          'Özel düzensiz fiil: have → has ("My father has breakfast at 7").',
          'Soru kurma: "Does your sister play volleyball?" → "Yes, she does. / No, she doesn\'t."',
          'Hafta sonu kalıpları: "at the weekend / on weekends", "go cycling", "visit relatives", "bake a cake".'
        ],
        commonMistakes: [
          { wrong: 'My dad haves coffee in the morning.', right: 'My dad has coffee in the morning.', why: '"have" fiilinin he/she hali "haves" değil "has" olur!' },
          { wrong: 'She studyes English every day.', right: 'She studies English every day.', why: 'Sessiz harf + y bitişinde "y" düşer, "-ies" gelir (study → studies).' }
        ],
        ccq: [
          { q: '"watch" ve "study" fiillerine "He" ile hangi ekler gelir?', a: 'He watches / He studies.' },
          { q: '"Does your brother like hiking?" sorusuna olumsuz kısa cevap nedir?', a: 'No, he doesn\'t.' }
        ],
        differentiation: {
          support: 'Tahtada 3 kutu aç: (+s: cooks) · (+es: watches, goes) · (+ies: studies) ve 6 fiili yerleştir.',
          challenge: 'Öğrenci ailesinin tipik bir Pazar gününü 5 cümlelik mini paragraf olarak anlatsın.'
        },
        homework: 'Ailenden 3 kişinin hafta sonu rutinini "-s/-es/-ies" kurallarına uyarak 6 cümlede yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: He / She (-s / -es / -ies) & Does...?',
        formulas: [
          { pattern: 'He/She + fiil (-s / -es / -ies)', example: 'My mom bakes a cake and my dad washes the car.', tr: 'Annem kek pişirir ve babam arabayı yıkar.' },
          { pattern: 'have → has / go → goes / study → studies', example: 'My sister studies hard and goes to bed early.', tr: 'Kız kardeşim çok çalışır ve erken yatar.' },
          { pattern: 'Does + he/she + yalın fiil?', example: 'Does your family go hiking? — Yes, we do!', tr: 'Ailen doğa yürüyüşüne gider mi? — Evet!' }
        ],
        tip: '3 özel kuralı yıldızla: have → HAS, go → GOES, study → STUDIES!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Pazar Günü Sohbeti', teacherAction: 'Ailenin Pazar günü rutinini sor.', studentAction: '2 aile etkinliği söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 aile & hafta sonu kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: -s/-es/-ies', teacherAction: '3 çekim kuralını Beyaz Tahtada örneklerle anlat.', studentAction: '6 fiili He/She için doğru çeker.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu aç.', studentAction: 'Aile cümlelerini doğru kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Aile Raporu Rol Yapma', teacherAction: 'Aile röportajı kartını canlandır.', studentAction: 'Does...? sorularına doğru kısa cevaplar verir.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g5-u5',
      number: 5,
      mebTag: 'MEB 5. Sınıf Maarif · Tema 5',
      title: 'Life in the Neighbourhood & City',
      trTitle: 'Mahalle, Şehir & Yer Tarifi',
      emoji: '🗺️',
      objectives: [
        'Mahalle ve şehirdeki mekânları tanıma (bakery, pharmacy, stationery, cinema, post office, library)',
        'Adım adım yol tarif etme (Go straight ahead, Turn left, Turn right, Cross the street)',
        'Konum bildiren edatları kullanma (opposite, next to, between, on the corner)'
      ],
      warmup: 'Kısa yön oyunu: "Sağ elini kaldır → Turn right! Sol elini kaldır → Turn left! İleri göster → Go straight ahead!"',
      teachingGuide: {
        summary: 'Bu tema hem günlük seyahatte hem de MEB yazılı sınavlarında en çok harita sorusu çıkan konudur. Beyaz Tahtada 2 kesişen cadde çizip üzerine 4 bina yerleştirmek konuyu 5 dakikada kristal netliğine kavuşturur.',
        keyPoints: [
          'Yol sorma: "Excuse me, how can I get to the pharmacy?" veya "Where is the bakery?"',
          'Yön komutları: "Go straight ahead" (Düz git), "Turn right/left" (Sağa/sola dön), "Take the first left" (İlk soldan gir), "It is on your right" (Sağında).',
          'Konum edatları: "opposite" (karşısında), "next to" (bitişiğinde), "between A and B" (A ile B arasında).',
          'Önemli detay: "between" daima İKİ yer arasında kullanılır ve "and" bağlacı ister ("between the bank and the bakery").'
        ],
        commonMistakes: [
          { wrong: 'The bank is between the park.', right: 'The bank is between the park and the school.', why: '"between" iki şey arasında olmak demektir; iki yer + "and" gerekir.' },
          { wrong: 'Go straight ahead and turn the left.', right: 'Go straight ahead and turn left.', why: '"turn left / turn right" kalıbında araya "the" konmaz.' }
        ],
        ccq: [
          { q: 'Fırın eczanenin tam KARŞISINDAYSA hangisi: "next to" mu, "opposite" mi?', a: 'opposite!' },
          { q: '"Düz devam et ve sağa dön" İngilizce nasıl söylenir?', a: 'Go straight ahead and turn right!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtaya basit 4 binalık bir mahalle krokisi çiz; parmakla yolu takip ederek tarif ettir.',
          challenge: 'Öğrenci evinden okuluna veya en yakın parka giden gerçek yolu 3 adımla İngilizce tarif etsin.'
        },
        homework: 'Kendi mahallenden 4 yerlik küçük bir kroki çiz ve 3 yön/konum cümlesi ("opposite", "between", "turn right") yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Yol Tarifi & Konum Edatları',
        formulas: [
          { pattern: 'Go straight ahead · Turn left / right', example: 'Go straight ahead and turn right into Park Street.', tr: 'Düz git ve Park Caddesi\'ne sağa dön.' },
          { pattern: 'opposite / next to / on the corner', example: 'The bakery is opposite the pharmacy.', tr: 'Fırın eczanenin karşısında.' },
          { pattern: 'between + yer 1 + AND + yer 2', example: 'The cinema is between the bank and the cafe.', tr: 'Sinema banka ile kafenin arasında.' }
        ],
        tip: 'Kısa kroki testi: Beyaz Tahtaya 4 kutu çizip "Where is the...?" sormak bu konuyu anında oturtur.'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'El Hareketli Yön Isınması', teacherAction: 'Right / Left / Straight komutlarını hızlıca söyle.', studentAction: 'Ellerini doğru yöne çevirir.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 mahalle yeri & yön kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Bağlamda Kelime ve Harf Atölyesi yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Beyaz Tahta Kroki Çizimi', teacherAction: 'Tahtaya 4 binalık mahalle haritası çiz, opposite/between anlat.', studentAction: 'Fırın ve eczaneye yol tarif eder.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Yol tarifi cümlelerini sıraya dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Kayıp Turist Rol Yapma', teacherAction: 'Eczane arayan turisti canlandır.', studentAction: '3 adımda yol tarif eder.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g5-u6',
      number: 6,
      mebTag: 'MEB 5. Sınıf Maarif · Tema 6',
      title: 'Life in the World',
      trTitle: 'Dünyada Yaşam, Yemek & Sağlık',
      emoji: '🩺',
      objectives: [
        'Restoranda menü inceleme, sipariş verme ve dünya yemeklerini tanıma (starter, main course, dessert, bill)',
        'Temel sağlık şikâyetlerini anlatma (toothache, headache, sore throat, fever, stomachache)',
        '"should / shouldn\'t" ile sağlıklı yaşam ve iyileşme tavsiyeleri verme'
      ],
      warmup: '"Dişin ağrıdığında veya üşüttüğünde doktor sana hangi 2 tavsiyeyi verir?" sorusuyla "should / shouldn\'t"a giriş yap.',
      teachingGuide: {
        summary: 'Tema 6, günlük hayatta en işe yarayan iki iletişim alanını birleştirir: sağlıklı beslenme / restoranda sipariş ve basit sağlık tavsiyeleri ("should / shouldn\'t"). "-ache" (ağrı) sonekiyle kelimeleri tek seferde üretmek kolaylaşır.',
        keyPoints: [
          'Ağrı kelimeleri "-ache" ile biter: head + ache = headache (baş ağrısı), tooth + ache = toothache (diş ağrısı), stomach + ache = stomachache (karın ağrısı).',
          'Durum sorma: "What is the matter with you?" → "I have a sore throat / fever."',
          'Tavsiye verme: "You should drink mint and lemon tea." / "You shouldn\'t eat too many candies." ("should" tüm öznelerde aynıdır ve fiil yalın kalır!).',
          'Restoran aşamaları: starter (başlangıç), main course (ana yemek), dessert (tatlı), beverage (içecek).'
        ],
        commonMistakes: [
          { wrong: 'You should to see a dentist.', right: 'You should see a dentist.', why: '"should / shouldn\'t" sonrasında araya "to" konmaz.' },
          { wrong: 'I have a tooth ache bad.', right: 'I have a bad toothache.', why: 'Sıfat ("bad" / "terrible") isimden önce gelir.' }
        ],
        ccq: [
          { q: 'Boğazı ağrıyan birine "You should drink cold water" mı deriz, "You shouldn\'t" mı?', a: 'You shouldn\'t drink cold water!' },
          { q: '"What is the matter with you?" sorusu ne sorar?', a: 'Neyin var / sorunun ne?' }
        ],
        differentiation: {
          support: '4 sağlık kartı (headache, toothache, fever, cough) → her birine 1 "should" ve 1 "shouldn\'t" eşleştir.',
          challenge: 'Öğrenci doktor olsun; öğretmenin 2 farklı şikayetine kapsamlı reçete tavsiyesi versin.'
        },
        homework: '3 farklı rahatsızlık (toothache, sore throat, stomachache) için 1 "should" ve 1 "shouldn\'t" tavsiyesi yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Should / Shouldn\'t & Sağlık / Menü',
        formulas: [
          { pattern: 'What is the matter? → I have a + şikâyet', example: 'I have a sore throat and a fever.', tr: 'Boğazım ağrıyor ve ateşim var.' },
          { pattern: 'You should / shouldn\'t + yalın fiil', example: 'You should rest in bed. You shouldn\'t drink cold water.', tr: 'Yatakta dinlenmelisin. Soğuk su içmemelisin.' },
          { pattern: 'I would like + yemek + for main course', example: 'I would like grilled chicken for the main course.', tr: 'Ana yemek olarak ızgara tavuk istiyorum.' }
        ],
        tip: '"should / shouldn\'t" da tıpkı "can" gibidir: he/she ek almaz, "to" istemez!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Sağlık İpucu Isınması', teacherAction: 'Hasta olunca ne iyi gelir diye sor.', studentAction: '1 sağlıklı alışkanlık söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 sağlık & restoran kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: should / shouldn\'t', teacherAction: '"-ache" kelimelerini ve should tavsiyelerini tahtada anlat.', studentAction: '2 şikâyete 2 tavsiye üretir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Doktor-Hasta Rol Yapma & Kutu', teacherAction: 'Rol yapma + Kutu Oyunu oyna.', studentAction: 'Doktor olup reçete verir.', launchTab: 'speaking' },
        { time: '40–45 dk', stage: 'Kapanış', teacherAction: 'Cümle Tahtasından 2 cümle yaptırıp ödevi ver.', studentAction: 'Tavsiye cümlelerini sıraya dizer.', launchTab: 'builder' }
      ]
    },
    {
      id: 'g5-u7',
      number: 7,
      mebTag: 'MEB 5. Sınıf Maarif · Tema 7',
      title: 'Life in Nature',
      trTitle: 'Doğada Yaşam, Hayvanlar & Şimdiki Zaman',
      emoji: '🐾',
      objectives: [
        'Hayvan barınağı, doğa ve vahşi yaşam habitatlarını tanıma (animal shelter, forest, desert, ocean, adopt, feed)',
        'Present Continuous Tense (am / is / are + V-ing) ile şu an olan eylemleri anlatma',
        'Doğadaki hayvanları korumak için izin ve öneri cümleleri kurma ("Can we adopt a puppy?")'
      ],
      warmup: '"Bir hayvan barınağını ziyaret ettiğimizi hayal et! Sence şu an köpekler, kediler ve veteriner ne yapıyor olabilir?"',
      teachingGuide: {
        summary: 'Tema 7 doğa sevgisi ve hayvan yaşam alanlarını **Present Continuous Tense (Şimdiki Zaman)** ile birleştirir. Öğrencinin "I playing" yerine mutlaka "am / is / are + V-ing" kurması bu dersin ana odak noktasıdır.',
        keyPoints: [
          'Şimdiki Zaman formülü: Özne + am / is / are + Fiil-ing ("The vet is examining the kitten right now").',
          'Zaman belirteçleri: now (şimdi), right now (tam şu an), at the moment (şu anda), Look! / Listen!',
          'Yazım kuralları: run → running (çift n), swim → swimming (çift m), feed → feeding, take → taking (e düşer!).',
          'Yaşam alanları (Habitats): forest (orman), jungle (yağmur ormanı), desert (çöl), ocean (okyanus), arctic (kutup).'
        ],
        commonMistakes: [
          { wrong: 'The puppy sleeping now.', right: 'The puppy is sleeping now.', why: 'Şimdiki zamanda "am / is / are" asla unutulmaz!' },
          { wrong: 'Look! The birds is flying.', right: 'Look! The birds are flying.', why: '"The birds" çoğul olduğu için "is" değil "are" gelir.' }
        ],
        ccq: [
          { q: '"Köpek şu an koşuyor" nasıl söylenir: "The dog running" mı, "The dog is running" mı?', a: 'The dog is running!' },
          { q: 'Develer (camels) hangi habitatta yaşar: "ocean" mı, "desert" mı?', a: 'In the desert!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtaya 3 parçalı tren çiz: [ÖZNE] + [am/is/are] + [FİİL-ing]. Her vagon dolu olmalı!',
          challenge: 'Öğrenci "now" ile 2, "every day" ile 2 cümle kurarak Şimdiki Zaman vs. Geniş Zaman farkını göstersin.'
        },
        homework: 'Bir doğa veya hayvan barınağı sahnesi hayal et; şu an kimin ne yaptığını anlatan 5 Present Continuous cümlesi yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Present Continuous (am/is/are + V-ing)',
        formulas: [
          { pattern: 'Özne + am / is / are + V-ing', example: 'The vet is examining the little puppy now.', tr: 'Veteriner şu an küçük yavru köpeği muayene ediyor.' },
          { pattern: 'Olumsuz: am not / isn\'t / aren\'t + V-ing', example: 'The lions aren\'t hunting at the moment.', tr: 'Aslanlar şu anda avlanmıyor.' },
          { pattern: 'Soru: Is / Are + özne + V-ing?', example: 'Are you feeding the stray cats? — Yes, I am!', tr: 'Sokak kedilerini besliyor musun? — Evet!' }
        ],
        tip: '3 Vagon Kuralı: [Özne] + [am/is/are] + [Fiil-ing] — Ortadaki vagon düşerse tren yürüyemez!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Hayvan Barınağı Hayali', teacherAction: 'Barınakta şu an neler oluyor diye sor.', studentAction: 'Hayvan eylemleri tahmin eder.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 hayvan, barınak & habitat kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Harf Atölyesi yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: '3 Vagon Tahtası', teacherAction: 'am/is/are + V-ing formülünü ve yazım kurallarını tahtada anlat.', studentAction: '3 hayvan için şimdiki zaman cümlesi kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Şimdiki zaman cümlelerini sıraya dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Barınak Ziyareti Rol Yapma', teacherAction: 'Barınak görevlisi olarak soruları yanıtla.', studentAction: 'Sahiplenmek için "Can we adopt...?" sorar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g5-u8',
      number: 8,
      mebTag: 'MEB 5. Sınıf Maarif · Tema 8',
      title: 'Life in the Universe & Future',
      trTitle: 'Evren, Tatiller & Gelecek Planları',
      emoji: '🚀',
      objectives: [
        'Tatil türlerini, kutlamaları ve gezegen/uzay temel kavramlarını tanıma (camping, sightseeing, festival, planet, telescope)',
        '"be going to + V1" ile planlı tatil ve gelecek hedeflerini anlatma',
        '100\'den 1000\'e kadar büyük sayıları ve kutlama hazırlıklarını ifade etme'
      ],
      warmup: '"Bu yaz tatilinde nereye gitmeyi planlıyorsun? Uzayda bir gezegene tatil yapabilsen hangisini seçerdin?"',
      teachingGuide: {
        summary: '5. sınıf Maarif Modelinin kapanış teması, öğrencinin hayal gücünü harekete geçiren tatiller, festivaller ve evren konularını **"be going to" (planlı gelecek zaman)** yapısıyla birleştirir.',
        keyPoints: [
          'Planlı gelecek formülü: Özne + am / is / are + going to + yalın fiil (V1): "We are going to go camping this summer."',
          'Olumsuz: "I am not going to stay at a hotel." — Soru: "Are you going to visit a museum?"',
          'Zaman ifadeleri: tomorrow (yarın), next week (gelecek hafta), this summer (bu yaz), in the future (gelecekte).',
          'Evren & Tatil sözlüğü: planet (gezegen), Earth (Dünya), telescope (teleskop), sightseeing (gezi), lantern (fener), parade (geçit töreni).'
        ],
        commonMistakes: [
          { wrong: 'I going to visit my grandparents.', right: 'I am going to visit my grandparents.', why: '"be going to" yapısındaki "am / is / are" unutulmamalıdır.' },
          { wrong: 'She is going to visiting Rome.', right: 'She is going to visit Rome.', why: '"going to" sonrasında gelen fiil daima yalın (V1) haldedir!' }
        ],
        ccq: [
          { q: '"Yarın teleskopla yıldızları izleyeceğim" derken "going to watch" mı, "going to watching" mi?', a: 'I am going to watch the stars!' },
          { q: 'Planlı bir yaz tatilini anlatırken "next summer" mı kullanırız, "yesterday" mi?', a: 'next summer!' }
        ],
        differentiation: {
          support: 'Beyaz Tahta → "⏳ Zaman Çizelgesi" şablonunda FUTURE tarafına öğrencinin 3 tatil planını yaz.',
          challenge: 'Öğrenci 2050 yılındaki bir uzay tatilini 4 "be going to" cümlesiyle planlasın!'
        },
        homework: 'Gelecek yaz tatilin için 4 cümlelik bir "Holiday Plan" yaz ("I am going to... / We aren\'t going to...").'
      },
      grammarBoard: {
        title: 'Tahta Özeti: be going to (Gelecek Planları)',
        formulas: [
          { pattern: 'Özne + am/is/are + going to + V1', example: 'We are going to go camping in the forest.', tr: 'Ormanda kampa gideceğiz.' },
          { pattern: 'Özne + isn\'t/aren\'t + going to + V1', example: 'He isn\'t going to stay at home next week.', tr: 'Gelecek hafta evde kalmayacak.' },
          { pattern: 'Are you going to + V1?', example: 'Are you going to watch the festival parade?', tr: 'Festival geçit törenini izleyecek misin?' }
        ],
        tip: '"going to" sonrası fiil HEP YALIN (V1)! Ve önünde mutlaka "am / is / are" vardır.'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Hayali Tatil Isınması', teacherAction: 'Yaz tatili ve uzay hayallerini sor.', studentAction: 'Gitmek istediği yeri söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 tatil, festival & evren kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Zaman Çizelgesi Tahtası', teacherAction: 'Beyaz Tahta → Zaman Çizelgesinde "be going to" kuralını göster.', studentAction: 'Gelecek hafta sonu için 3 plan söyler.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Gelecek plan cümlelerini dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Uzay & Tatil Acentesi', teacherAction: 'Rol yapmada öğrenci tatil planını sunsun.', studentAction: '4 plan cümlesiyle dersi bitirir.', launchTab: 'speaking' }
      ]
    }
  ],
  flashcards: [
    // Theme 1: School Life
    { id: 'g5-u1-w1', unitId: 'g5-u1', emoji: '🤖', en: 'robotics club', pos: 'isim', syllables: 'ro-bot-ics · club', tr: 'robotik kulübü', chunk: 'join the robotics club', example: 'I want to join the robotics club this year.', note: 'Okul kulüplerinden en popüler olanı.' },
    { id: 'g5-u1-w2', unitId: 'g5-u1', emoji: '🧪', en: 'science lab', pos: 'isim', syllables: 'sci-ence · lab', tr: 'fen laboratuvarı', chunk: 'in the science lab', example: 'We do fun experiments in the science lab.', note: 'lab = laboratory kısaltmasıdır.' },
    { id: 'g5-u1-w3', unitId: 'g5-u1', emoji: '🧑‍💼', en: 'headmaster', pos: 'isim', syllables: 'head-mas-ter', tr: 'okul müdürü', chunk: 'the school headmaster', example: 'Our headmaster gives a speech on Monday.', note: '"principal" da aynı anlamdadır.' },
    { id: 'g5-u1-w4', unitId: 'g5-u1', emoji: '⭐', en: 'good at', pos: 'sıfat kalıbı', syllables: 'good · at', tr: '...da iyi olmak / yetenekli', chunk: 'be good at maths', example: 'She is very good at solving maths problems.', note: '"in" değil "at" edatı alır!' },
    { id: 'g5-u1-w5', unitId: 'g5-u1', emoji: '🗣️', en: 'speak', pos: 'fiil', syllables: 'speak', tr: 'konuşmak (bir dili)', chunk: 'speak two languages', example: 'How many languages can you speak?', note: 'Dil adlarından önce gelir.' },
    { id: 'g5-u1-w6', unitId: 'g5-u1', emoji: '🇹🇷', en: 'Republic Day', pos: 'özel isim', syllables: 'Re-pub-lic · Day', tr: 'Cumhuriyet Bayramı', chunk: 'celebrate Republic Day', example: 'We celebrate Republic Day on 29 October.', note: 'Millî bayram adları büyük harfle yazılır.' },
    { id: 'g5-u1-w7', unitId: 'g5-u1', emoji: '🎉', en: 'celebrate', pos: 'fiil', syllables: 'cel-e-brate', tr: 'kutlamak', chunk: 'celebrate a national day', example: 'Students decorate classrooms to celebrate.', note: 'celebration (kutlama) kelimesinin fiil hali.' },
    { id: 'g5-u1-w8', unitId: 'g5-u1', emoji: '🎭', en: 'drama club', pos: 'isim', syllables: 'dra-ma · club', tr: 'tiyatro kulübü', chunk: 'in the drama club', example: 'He acts in short plays in the drama club.', note: 'Sanat ve sahne kulübü.' },

    // Theme 2: Classroom Life
    { id: 'g5-u2-w1', unitId: 'g5-u2', emoji: '🗓️', en: 'timetable', pos: 'isim', syllables: 'time-ta-ble', tr: 'ders programı', chunk: 'weekly timetable', example: 'Check your timetable before packing your bag.', note: 'time (zaman) + table (tablo).' },
    { id: 'g5-u2-w2', unitId: 'g5-u2', emoji: '🕒', en: 'quarter past', pos: 'zaman', syllables: 'quar-ter · past', tr: 'çeyrek geçe (:15)', chunk: 'at quarter past nine', example: 'English class starts at quarter past nine.', note: '09:15 = quarter past nine.' },
    { id: 'g5-u2-w3', unitId: 'g5-u2', emoji: '🕘', en: 'quarter to', pos: 'zaman', syllables: 'quar-ter · to', tr: 'çeyrek kala (:45)', chunk: 'at quarter to ten', example: 'The lesson finishes at quarter to ten.', note: '09:45 = quarter to TEN (sonraki saat!).' },
    { id: 'g5-u2-w4', unitId: 'g5-u2', emoji: '🔔', en: 'break time', pos: 'isim', syllables: 'break · time', tr: 'teneffüs', chunk: 'during break time', example: 'We chat with friends during break time.', note: 'Öğrencilerin en sevdiği zaman!' },
    { id: 'g5-u2-w5', unitId: 'g5-u2', emoji: '🌍', en: 'social studies', pos: 'isim (ders)', syllables: 'so-cial · stud-ies', tr: 'sosyal bilgiler', chunk: 'have social studies', example: 'We learn history and maps in social studies.', note: 'MEB 5. sınıf ana derslerinden biridir.' },
    { id: 'g5-u2-w6', unitId: 'g5-u2', emoji: '💻', en: 'information technology', pos: 'isim (ders)', syllables: 'in-for-ma-tion', tr: 'bilişim teknolojileri (IT)', chunk: 'IT class', example: 'We learn coding in information technology.', note: 'Kısaca "IT" olarak da geçer.' },
    { id: 'g5-u2-w7', unitId: 'g5-u2', emoji: '🧹', en: 'tidy', pos: 'sıfat', syllables: 'ti-dy', tr: 'düzenli / toplu', chunk: 'keep the desk tidy', example: 'We must keep our classroom tidy.', note: 'Zıttı: "messy" (dağınık).' },
    { id: 'g5-u2-w8', unitId: 'g5-u2', emoji: '⚖️', en: 'classroom rule', pos: 'isim', syllables: 'class-room · rule', tr: 'sınıf kuralı', chunk: 'follow classroom rules', example: 'Everyone must follow the classroom rules.', note: 'follow rules = kurallara uymak.' },

    // Theme 3: Personal Life
    { id: 'g5-u3-w1', unitId: 'g5-u3', emoji: '💯', en: 'always', pos: 'sıklık zarfı', syllables: 'al-ways', tr: 'her zaman (%100)', chunk: 'always brush teeth', example: 'I always pack my school bag at night.', note: 'Sıklık merdiveninin en tepesi.' },
    { id: 'g5-u3-w2', unitId: 'g5-u3', emoji: '📊', en: 'usually', pos: 'sıklık zarfı', syllables: 'u-su-al-ly', tr: 'genellikle (%80)', chunk: 'usually walk to school', example: 'I usually walk to school with my friend.', note: 'Çoğu gün yapılan rutinler.' },
    { id: 'g5-u3-w3', unitId: 'g5-u3', emoji: '🔄', en: 'sometimes', pos: 'sıklık zarfı', syllables: 'some-times', tr: 'bazen (%50)', chunk: 'sometimes play chess', example: 'I sometimes read adventure stories before bed.', note: 'Sondaki "s" harfini unutma!' },
    { id: 'g5-u3-w4', unitId: 'g5-u3', emoji: '📉', en: 'rarely', pos: 'sıklık zarfı', syllables: 'rare-ly', tr: 'nadiren (%15)', chunk: 'rarely eat fast food', example: 'She rarely drinks fizzy drinks.', note: 'Olumsuz anlam taşır; "don\'t" ile birleşmez.' },
    { id: 'g5-u3-w5', unitId: 'g5-u3', emoji: '🚫', en: 'never', pos: 'sıklık zarfı', syllables: 'nev-er', tr: 'asla / hiç (%0)', chunk: 'never tell lies', example: 'He never goes to school late.', note: 'Cümleyi tek başına olumsuz yapar ("don\'t never" DENMEZ!).' },
    { id: 'g5-u3-w6', unitId: 'g5-u3', emoji: '👟', en: 'sneakers', pos: 'isim (çoğul)', syllables: 'sneak-ers', tr: 'spor ayakkabı', chunk: 'comfortable sneakers', example: 'I always wear sneakers for P.E. class.', note: '"trainers" (İngiliz İng.) eş anlamlısıdır.' },
    { id: 'g5-u3-w7', unitId: 'g5-u3', emoji: '🏋️', en: 'exercise', pos: 'fiil / isim', syllables: 'ex-er-cise', tr: 'egzersiz yapmak', chunk: 'do exercise regularly', example: 'How often do you exercise?', note: 'Sağlıklı yaşam rutini.' },
    { id: 'g5-u3-w8', unitId: 'g5-u3', emoji: '🗓️', en: 'weekdays', pos: 'isim', syllables: 'week-days', tr: 'hafta içi günler', chunk: 'on weekdays', example: 'I wake up early on weekdays.', note: 'Zıttı: "at the weekend" (hafta sonu).' },

    // Theme 4: Family Life
    { id: 'g5-u4-w1', unitId: 'g5-u4', emoji: '🥾', en: 'go hiking', pos: 'fiil kalıbı', syllables: 'go · hik-ing', tr: 'doğa yürüyüşüne gitmek', chunk: 'go hiking in the mountains', example: 'My family goes hiking on sunny Sundays.', note: '"go + V-ing" aktivite kalıbı.' },
    { id: 'g5-u4-w2', unitId: 'g5-u4', emoji: '🧺', en: 'have a picnic', pos: 'fiil kalıbı', syllables: 'have · a · pic-nic', tr: 'piknik yapmak', chunk: 'have a picnic by the lake', example: 'We often have a picnic by the lake.', note: '"make a picnic" değil "have a picnic"!' },
    { id: 'g5-u4-w3', unitId: 'g5-u4', emoji: '👵', en: 'visit relatives', pos: 'fiil kalıbı', syllables: 'vis-it · rel-a-tives', tr: 'akrabaları ziyaret etmek', chunk: 'visit relatives on weekends', example: 'She visits her relatives every weekend.', note: 'relatives = akrabalar.' },
    { id: 'g5-u4-w4', unitId: 'g5-u4', emoji: '🎂', en: 'bake a cake', pos: 'fiil kalıbı', syllables: 'bake · a · cake', tr: 'kek pişirmek (fırında)', chunk: 'bake a chocolate cake', example: 'My mother bakes a delicious cake on Fridays.', note: 'Fırında pişirmek = "bake".' },
    { id: 'g5-u4-w5', unitId: 'g5-u4', emoji: '🚴', en: 'go cycling', pos: 'fiil kalıbı', syllables: 'go · cy-cling', tr: 'bisiklet turuna çıkmak', chunk: 'go cycling together', example: 'My brother goes cycling with his friends.', note: 'ride a bike ile eş anlamlı.' },
    { id: 'g5-u4-w6', unitId: 'g5-u4', emoji: '📖', en: 'study', pos: 'fiil', syllables: 'stud-y', tr: 'ders çalışmak', chunk: 'study for an exam', example: 'He studies English for an hour every day.', note: 'He/She çekimi: "studies" (-ies!).' },
    { id: 'g5-u4-w7', unitId: 'g5-u4', emoji: '🛒', en: 'do the shopping', pos: 'fiil kalıbı', syllables: 'do · the · shop-ping', tr: 'alışveriş yapmak', chunk: 'do the grocery shopping', example: 'My father does the shopping on Saturdays.', note: 'He/She çekimi: "does the shopping".' },
    { id: 'g5-u4-w8', unitId: 'g5-u4', emoji: '🏠', en: 'take a nap', pos: 'fiil kalıbı', syllables: 'take · a · nap', tr: 'kısa şekerleme yapmak', chunk: 'take a short nap', example: 'My grandfather takes a nap after lunch.', note: 'MEB 5. ve 6. sınıf sınavlarında çok sık çıkar!' },

    // Theme 5: Life in the Neighbourhood & City
    { id: 'g5-u5-w1', unitId: 'g5-u5', emoji: '🥐', en: 'bakery', pos: 'isim', syllables: 'ba-ker-y', tr: 'fırın / pastane', chunk: 'buy bread at the bakery', example: 'There is a fresh bakery next to our house.', note: 'bake (fırınlamak) kelimesinden gelir.' },
    { id: 'g5-u5-w2', unitId: 'g5-u5', emoji: '💊', en: 'pharmacy', pos: 'isim', syllables: 'phar-ma-cy', tr: 'eczane', chunk: 'opposite the pharmacy', example: 'You can buy medicine at the pharmacy.', note: '"chemist\'s" eş anlamlısıdır.' },
    { id: 'g5-u5-w3', unitId: 'g5-u5', emoji: '📓', en: 'stationery', pos: 'isim', syllables: 'sta-tion-er-y', tr: 'kırtasiye', chunk: 'at the stationery', example: 'I buy notebooks and pens at the stationery.', note: 'Okul alışverişi yapılan yer.' },
    { id: 'g5-u5-w4', unitId: 'g5-u5', emoji: '📮', en: 'post office', pos: 'isim', syllables: 'post · of-fice', tr: 'postane', chunk: 'go to the post office', example: 'Send this letter at the post office.', note: 'Mektup ve kargo gönderilen yer.' },
    { id: 'g5-u5-w5', unitId: 'g5-u5', emoji: '⬆️', en: 'go straight ahead', pos: 'kalıp', syllables: 'go · straight · a-head', tr: 'dümdüz git', chunk: 'go straight ahead and turn left', example: 'Go straight ahead for two minutes.', note: 'Yol tarifinin başlangıç komutu.' },
    { id: 'g5-u5-w6', unitId: 'g5-u5', emoji: '↔️', en: 'opposite', pos: 'edat', syllables: 'op-po-site', tr: 'karşısında', chunk: 'opposite the bank', example: 'The park is opposite the primary school.', note: 'Yolun tam karşısındaki bina.' },
    { id: 'g5-u5-w7', unitId: 'g5-u5', emoji: '🥪', en: 'between', pos: 'edat', syllables: 'be-tween', tr: 'arasında (iki yerin)', chunk: 'between A and B', example: 'The cafe is between the cinema and the bank.', note: 'Daima 2 yer + "and" ile kullanılır.' },
    { id: 'g5-u5-w8', unitId: 'g5-u5', emoji: '🧭', en: 'turn right', pos: 'kalıp', syllables: 'turn · right', tr: 'sağa dön', chunk: 'turn right at the corner', example: 'Turn right at the traffic lights.', note: 'Zıttı: "turn left" (sola dön).' },

    // Theme 6: Life in the World (Food & Health)
    { id: 'g5-u6-w1', unitId: 'g5-u6', emoji: '🦷', en: 'toothache', pos: 'isim', syllables: 'tooth-ache', tr: 'diş ağrısı', chunk: 'have a toothache', example: 'He has a toothache, so he should see a dentist.', note: 'tooth (diş) + ache (ağrı).' },
    { id: 'g5-u6-w2', unitId: 'g5-u6', emoji: '🤕', en: 'headache', pos: 'isim', syllables: 'head-ache', tr: 'baş ağrısı', chunk: 'have a terrible headache', example: 'I have a headache. I should rest quietly.', note: 'head (baş) + ache (ağrı).' },
    { id: 'g5-u6-w3', unitId: 'g5-u6', emoji: '🧣', en: 'sore throat', pos: 'isim', syllables: 'sore · throat', tr: 'boğaz ağrısı', chunk: 'have a sore throat', example: 'Drink warm herbal tea for a sore throat.', note: 'sore = ağrıyan / acıyan.' },
    { id: 'g5-u6-w4', unitId: 'g5-u6', emoji: '🤒', en: 'fever', pos: 'isim', syllables: 'fe-ver', tr: 'ateş (yüksek ısı)', chunk: 'have a high fever', example: 'She has a fever and needs to stay in bed.', note: '"temperature" da ateş anlamında kullanılır.' },
    { id: 'g5-u6-w5', unitId: 'g5-u6', emoji: '💊', en: 'medicine', pos: 'isim', syllables: 'med-i-cine', tr: 'ilaç', chunk: 'take your medicine', example: 'You should take your medicine on time.', note: 'İlaç içmek = "take medicine" ("drink" değil!).' },
    { id: 'g5-u6-w6', unitId: 'g5-u6', emoji: '🍲', en: 'main course', pos: 'isim', syllables: 'main · course', tr: 'ana yemek', chunk: 'order a main course', example: 'What would you like for the main course?', note: 'starter → main course → dessert.' },
    { id: 'g5-u6-w7', unitId: 'g5-u6', emoji: '🍰', en: 'dessert', pos: 'isim', syllables: 'des-sert', tr: 'tatlı (yemek sonu)', chunk: 'have dessert', example: 'We ordered baklava for dessert.', note: 'Çift "s" = tatlı; tek "s" (desert) = çöl!' },
    { id: 'g5-u6-w8', unitId: 'g5-u6', emoji: '🌿', en: 'mint and lemon tea', pos: 'isim', syllables: 'mint · and · lem-on', tr: 'nane limon çayı', chunk: 'drink mint and lemon tea', example: 'You should drink mint and lemon tea.', note: 'MEB 5. sınıf Health ünitesinin meşhur kalıbı!' },

    // Theme 7: Life in Nature
    { id: 'g5-u7-w1', unitId: 'g5-u7', emoji: '🏠', en: 'animal shelter', pos: 'isim', syllables: 'an-i-mal · shel-ter', tr: 'hayvan barınağı', chunk: 'visit an animal shelter', example: 'We are volunteering at the animal shelter.', note: 'shelter = barınak / sığınak.' },
    { id: 'g5-u7-w2', unitId: 'g5-u7', emoji: '❤️', en: 'adopt', pos: 'fiil', syllables: 'a-dopt', tr: 'sahiplenmek', chunk: 'adopt a puppy', example: 'Can we adopt a stray kitten from the shelter?', note: 'Hayvan sahiplenmek = "adopt".' },
    { id: 'g5-u7-w3', unitId: 'g5-u7', emoji: '🥣', en: 'feed', pos: 'fiil', syllables: 'feed', tr: 'beslemek', chunk: 'feed the birds', example: 'The children are feeding the ducks now.', note: 'eat (yemek) vs. feed (başkasını beslemek).' },
    { id: 'g5-u7-w4', unitId: 'g5-u7', emoji: '🩺', en: 'examine', pos: 'fiil', syllables: 'ex-am-ine', tr: 'muayene etmek / incelemek', chunk: 'examine the puppy', example: 'The vet is examining the injured dog.', note: 'Doktor ve veterinerin yaptığı kontrol.' },
    { id: 'g5-u7-w5', unitId: 'g5-u7', emoji: '🌵', en: 'desert', pos: 'isim', syllables: 'des-ert', tr: 'çöl', chunk: 'in the dry desert', example: 'Camels can live in the hot desert.', note: 'Tek "s" = çöl! (Çift "s" = dessert / tatlı).' },
    { id: 'g5-u7-w6', unitId: 'g5-u7', emoji: '🌲', en: 'forest', pos: 'isim', syllables: 'for-est', tr: 'orman', chunk: 'in the green forest', example: 'Bears and squirrels live in the forest.', note: 'Ağaçlarla kaplı yaşam alanı.' },
    { id: 'g5-u7-w7', unitId: 'g5-u7', emoji: '🌊', en: 'ocean', pos: 'isim', syllables: 'o-cean', tr: 'okyanus', chunk: 'deep in the ocean', example: 'Whales and dolphins swim in the ocean.', note: 'Denizden daha büyük su kütlesi.' },
    { id: 'g5-u7-w8', unitId: 'g5-u7', emoji: '🐶', en: 'puppy', pos: 'isim', syllables: 'pup-py', tr: 'yavru köpek', chunk: 'a cute puppy', example: 'Look! The little puppy is wagging its tail.', note: 'puppy (yavru köpek), kitten (yavru kedi).' },

    // Theme 8: Life in the Universe & Future
    { id: 'g5-u8-w1', unitId: 'g5-u8', emoji: '⛺', en: 'go camping', pos: 'fiil kalıbı', syllables: 'go · camp-ing', tr: 'kampa gitmek', chunk: 'going to go camping', example: 'We are going to go camping next weekend.', note: 'Çadır kurma tatili.' },
    { id: 'g5-u8-w2', unitId: 'g5-u8', emoji: '📸', en: 'sightseeing', pos: 'isim', syllables: 'sight-see-ing', tr: 'şehir / turistik gezi', chunk: 'go sightseeing', example: 'Tourists love going sightseeing in Istanbul.', note: 'sight (manzara) + seeing (görme).' },
    { id: 'g5-u8-w3', unitId: 'g5-u8', emoji: '🪐', en: 'planet', pos: 'isim', syllables: 'plan-et', tr: 'gezegen', chunk: 'planet Earth', example: 'We must protect our planet Earth.', note: 'plane (uçak) vs. planet (gezegen)!' },
    { id: 'g5-u8-w4', unitId: 'g5-u8', emoji: '🔭', en: 'telescope', pos: 'isim', syllables: 'tel-e-scope', tr: 'teleskop', chunk: 'look through a telescope', example: 'I am going to watch the moon with a telescope.', note: 'Uzayı izleme aracı.' },
    { id: 'g5-u8-w5', unitId: 'g5-u8', emoji: '🏮', en: 'parade', pos: 'isim', syllables: 'pa-rade', tr: 'geçit töreni', chunk: 'festival parade', example: 'Children walk in the festival parade.', note: 'Bayram ve festival yürüyüşü.' },
    { id: 'g5-u8-w6', unitId: 'g5-u8', emoji: '🎇', en: 'fireworks', pos: 'isim (çoğul)', syllables: 'fire-works', tr: 'havai fişek', chunk: 'watch the fireworks', example: 'We are going to watch the fireworks at night.', note: 'fire (ateş) + works.' },
    { id: 'g5-u8-w7', unitId: 'g5-u8', emoji: '🧳', en: 'pack a suitcase', pos: 'fiil kalıbı', syllables: 'pack · a · suit-case', tr: 'valiz hazırlamak', chunk: 'pack my suitcase', example: 'I am going to pack my suitcase tonight.', note: 'Tatil öncesi hazırlık kalıbı.' },
    { id: 'g5-u8-w8', unitId: 'g5-u8', emoji: '🔮', en: 'in the future', pos: 'zaman kalıbı', syllables: 'in · the · fu-ture', tr: 'gelecekte', chunk: 'plans in the future', example: 'People are going to travel to space in the future.', note: 'Gelecek zaman belirteci.' }
  ],
  builders: [
    { id: 'g5-u1-b1', unitId: 'g5-u1', tr: 'Fen bilimlerinde ve satranç oynamakta iyiyim.', en: 'I am good at science and playing chess.', tip: '"good at" + isim veya V-ing.' },
    { id: 'g5-u1-b2', unitId: 'g5-u1', tr: '29 Ekim\'de Cumhuriyet Bayramı\'nı kutlarız.', en: 'We celebrate Republic Day on 29 October.', tip: 'Tam tarihlerden önce "on" kullanılır.' },
    { id: 'g5-u1-b3', unitId: 'g5-u1', tr: 'Kaç dil konuşabiliyorsun?', en: 'How many languages can you speak?', tip: '"How many + çoğul isim" kalıbı.' },

    { id: 'g5-u2-b1', unitId: 'g5-u2', tr: 'İngilizce dersi dokuzu çeyrek geçe başlar.', en: 'English class starts at quarter past nine.', tip: '09:15 = quarter past nine.' },
    { id: 'g5-u2-b2', unitId: 'g5-u2', tr: 'Sınıfımızı her zaman düzenli tutmalıyız.', en: 'We must always keep our classroom tidy.', tip: '"must" sonrası fiil yalın gelir.' },
    { id: 'g5-u2-b3', unitId: 'g5-u2', tr: 'Teneffüs ona çeyrek kala biter.', en: 'Break time finishes at quarter to ten.', tip: '09:45 = quarter to ten.' },

    { id: 'g5-u3-b1', unitId: 'g5-u3', tr: 'Hafta içi her zaman erken uyanırım.', en: 'I always wake up early on weekdays.', tip: 'Sıklık zarfı (always) fiilden önce gelir.' },
    { id: 'g5-u3-b2', unitId: 'g5-u3', tr: 'O asitli içecek içmez.', en: 'She does not drink fizzy drinks.', tip: '"doesn\'t" gelince "drink" yalın kalır.' },
    { id: 'g5-u3-b3', unitId: 'g5-u3', tr: 'Ne sıklıkla egzersiz yaparsın?', en: 'How often do you exercise?', tip: 'Sıklık sorusu "How often...?" ile başlar.' },

    { id: 'g5-u4-b1', unitId: 'g5-u4', tr: 'Ailem Pazar günleri doğa yürüyüşüne gider.', en: 'My family goes hiking on Sundays.', tip: '"go" → "goes" (3. tekil şahıs).' },
    { id: 'g5-u4-b2', unitId: 'g5-u4', tr: 'Babam Cumartesi günleri alışveriş yapar.', en: 'My father does the shopping on Saturdays.', tip: '"do" → "does".' },
    { id: 'g5-u4-b3', unitId: 'g5-u4', tr: 'Büyükbabam öğle yemeğinden sonra şekerleme yapar.', en: 'My grandfather takes a nap after lunch.', tip: 'take → takes.' },

    { id: 'g5-u5-b1', unitId: 'g5-u5', tr: 'Dümdüz git ve köşeden sağa dön.', en: 'Go straight ahead and turn right at the corner.', tip: 'Yön komutları yalın fiille başlar.' },
    { id: 'g5-u5-b2', unitId: 'g5-u5', tr: 'Fırın eczanenin tam karşısında.', en: 'The bakery is opposite the pharmacy.', tip: '"opposite" = karşısında.' },
    { id: 'g5-u5-b3', unitId: 'g5-u5', tr: 'Sinema banka ile kafenin arasında.', en: 'The cinema is between the bank and the cafe.', tip: '"between A and B".' },

    { id: 'g5-u6-b1', unitId: 'g5-u6', tr: 'Boğazım ağrıyor, nane limon çayı içmeliyim.', en: 'I have a sore throat, I should drink mint and lemon tea.', tip: '"should" sonrası fiil yalın.' },
    { id: 'g5-u6-b2', unitId: 'g5-u6', tr: 'Diş ağrın varsa çok şeker yememelisin.', en: 'You should not eat too many candies.', tip: 'Olumsuz tavsiye: "should not / shouldn\'t".' },
    { id: 'g5-u6-b3', unitId: 'g5-u6', tr: 'İlacını zamanında almalısın.', en: 'You should take your medicine on time.', tip: '"take medicine" kalıbı.' },

    { id: 'g5-u7-b1', unitId: 'g5-u7', tr: 'Veteriner şu an küçük yavru köpeği muayene ediyor.', en: 'The vet is examining the little puppy now.', tip: 'is + examining (Şimdiki Zaman).' },
    { id: 'g5-u7-b2', unitId: 'g5-u7', tr: 'Çocuklar parkta kuşları besliyor.', en: 'The children are feeding the birds in the park.', tip: '"children" çoğuldur → "are feeding".' },
    { id: 'g5-u7-b3', unitId: 'g5-u7', tr: 'Barınaktan bir yavru kedi sahiplenebilir miyiz?', en: 'Can we adopt a kitten from the shelter?', tip: '"adopt" = sahiplenmek.' },

    { id: 'g5-u8-b1', unitId: 'g5-u8', tr: 'Gelecek hafta sonu ormanda kampa gideceğiz.', en: 'We are going to go camping in the forest next weekend.', tip: 'are going to + V1.' },
    { id: 'g5-u8-b2', unitId: 'g5-u8', tr: 'Bu gece teleskopla ayı izleyeceğim.', en: 'I am going to watch the moon with a telescope tonight.', tip: 'am going to + watch.' },
    { id: 'g5-u8-b3', unitId: 'g5-u8', tr: 'Festival geçit törenini izleyecek misin?', en: 'Are you going to watch the festival parade?', tip: 'Soru: Are you going to + V1?' }
  ],
  exercises: [
    { id: 'g5-u1-e1', unitId: 'g5-u1', prompt: 'My cousin is very good ____ playing chess and robotics.', options: ['at', 'in', 'on', 'with'], answer: 'at', rule: 'Bir alanda iyi olmak = "be good at".' },
    { id: 'g5-u1-e2', unitId: 'g5-u1', prompt: 'We do cool experiments in the ____.', options: ['science lab', 'drama club', 'canteen', 'bakery'], answer: 'science lab', rule: 'Deney yapılan yer "science lab" (fen laboratuvarı).' },
    { id: 'g5-u1-e3', unitId: 'g5-u1', prompt: 'I am from Türkiye and I ____ Turkish and English.', options: ['speak', 'celebrate', 'adopt', 'bake'], answer: 'speak', rule: 'Dil konuşmak = "speak".' },

    { id: 'g5-u2-e1', unitId: 'g5-u2', prompt: '09:45 saatinin doğru İngilizce okunuşu hangisidir?', options: ['quarter to ten', 'quarter to nine', 'quarter past nine', 'half past nine'], answer: 'quarter to ten', rule: '09:45 = 10\'a çeyrek var → "quarter to ten".' },
    { id: 'g5-u2-e2', unitId: 'g5-u2', prompt: 'Check your weekly ____ to see what classes we have tomorrow.', options: ['timetable', 'headmaster', 'shelter', 'telescope'], answer: 'timetable', rule: 'Ders programı = "timetable".' },
    { id: 'g5-u2-e3', unitId: 'g5-u2', prompt: 'We must ____ our classroom clean and tidy.', options: ['keep', 'to keep', 'keeping', 'keeps'], answer: 'keep', rule: '"must" sonrası fiil daima yalın gelir.' },

    { id: 'g5-u3-e1', unitId: 'g5-u3', prompt: 'My brother ____ wake up early on Sundays.', options: ['doesn\'t', 'don\'t', 'isn\'t', 'aren\'t'], answer: 'doesn\'t', rule: '"My brother" (he) geniş zaman olumsuzda "doesn\'t" alır.' },
    { id: 'g5-u3-e2', unitId: 'g5-u3', prompt: 'Hangi cümlede sıklık zarfı DOĞRU yere konmuştur?', options: ['I always brush my teeth.', 'I brush always my teeth.', 'Always I am brush my teeth.', 'I don\'t never brush.'], answer: 'I always brush my teeth.', rule: 'Sıklık zarfı normal fiilden önce gelir.' },
    { id: 'g5-u3-e3', unitId: 'g5-u3', prompt: '____ do you exercise? — Twice a week.', options: ['How often', 'How many', 'Where', 'Whose'], answer: 'How often', rule: 'Sıklık sorusu "How often?" ile sorulur.' },

    { id: 'g5-u4-e1', unitId: 'g5-u4', prompt: 'My sister ____ English every evening after dinner.', options: ['studies', 'studys', 'study', 'studying'], answer: 'studies', rule: 'Ünsüz + y ile biten fiillerde "-ies" gelir: study → studies.' },
    { id: 'g5-u4-e2', unitId: 'g5-u4', prompt: 'My father ____ the shopping on Saturdays.', options: ['does', 'do', 'makes', 'is'], answer: 'does', rule: '"do the shopping" 3. tekil şahısta "does the shopping" olur.' },
    { id: 'g5-u4-e3', unitId: 'g5-u4', prompt: 'Does your uncle go hiking? — Yes, ____.', options: ['he does', 'he is', 'he do', 'he goes'], answer: 'he does', rule: '"Does he...?" kısa cevabı "Yes, he does" olur.' },

    { id: 'g5-u5-e1', unitId: 'g5-u5', prompt: 'The library is ____ the bank and the post office.', options: ['between', 'opposite', 'next', 'in front'], answer: 'between', rule: 'İki yerin arası + "and" = "between".' },
    { id: 'g5-u5-e2', unitId: 'g5-u5', prompt: 'Where can I buy notebooks, pencils and erasers?', options: ['At the stationery', 'At the bakery', 'At the pharmacy', 'At the hospital'], answer: 'At the stationery', rule: 'Kırtasiye = "stationery".' },
    { id: 'g5-u5-e3', unitId: 'g5-u5', prompt: 'Go straight ahead and ____ left into Rose Street.', options: ['turn', 'take', 'between', 'opposite'], answer: 'turn', rule: 'Sola dön = "turn left".' },

    { id: 'g5-u6-e1', unitId: 'g5-u6', prompt: 'You have a bad toothache. You ____ see a dentist.', options: ['should', 'shouldn\'t', 'should to', 'mustn\'t'], answer: 'should', rule: 'Olumlu tavsiye: "should + yalın fiil".' },
    { id: 'g5-u6-e2', unitId: 'g5-u6', prompt: 'You should ____ your medicine after meals.', options: ['take', 'drink', 'eat', 'bake'], answer: 'take', rule: 'İlaç almak = "take medicine".' },
    { id: 'g5-u6-e3', unitId: 'g5-u6', prompt: 'Hangisi yemekten sonra yenilen "tatlı" demektir?', options: ['dessert', 'desert', 'fever', 'starter'], answer: 'dessert', rule: 'Çift "s" (dessert) = tatlı; tek "s" (desert) = çöl!' },

    { id: 'g5-u7-e1', unitId: 'g5-u7', prompt: 'Look! The vet ____ the cute kitten right now.', options: ['is examining', 'examines', 'examining', 'are examining'], answer: 'is examining', rule: '"Look! / right now" → Present Continuous (is + V-ing).' },
    { id: 'g5-u7-e2', unitId: 'g5-u7', prompt: 'Camels live in the hot, dry ____.', options: ['desert', 'dessert', 'ocean', 'arctic'], answer: 'desert', rule: 'Çöl = "desert" (tek s!).' },
    { id: 'g5-u7-e3', unitId: 'g5-u7', prompt: 'We want to ____ a puppy from the animal shelter.', options: ['adopt', 'turn', 'celebrate', 'pack'], answer: 'adopt', rule: 'Sahiplenmek = "adopt".' },

    { id: 'g5-u8-e1', unitId: 'g5-u8', prompt: 'We ____ going to go camping in the mountains next week.', options: ['are', 'is', 'am', 'do'], answer: 'are', rule: '"We" öznesiyle "are going to" kullanılır.' },
    { id: 'g5-u8-e2', unitId: 'g5-u8', prompt: 'She is going to ____ the moon with her new telescope.', options: ['watch', 'watching', 'watches', 'watched'], answer: 'watch', rule: '"be going to" sonrası fiil daima yalın (V1) olur.' },
    { id: 'g5-u8-e3', unitId: 'g5-u8', prompt: 'Which tool do scientists use to look at distant planets?', options: ['A telescope', 'A timetable', 'A suitcase', 'A stationery'], answer: 'A telescope', rule: 'Uzayı izleme aracı = "telescope".' }
  ],
  roleplays: [
    { id: 'g5-u1-r1', unitId: 'g5-u1', emoji: '🤖', title: 'Okul Kulübü Kayıt Masası', teacherRole: 'Okul kulüp koordinatörüsün. Öğrenciye hangi derslerde iyi olduğunu ve hangi dilleri konuştuğunu sor.', studentRole: 'İyi olduğun 2 alanı söyle ve robotik/tiyatro kulübüne kaydol.', starters: ['I am good at science and maths.', 'I speak Turkish and English.', 'I want to join the robotics club!'], questions: ['Which national day do you like most?', 'What do you do in the science lab?'] },
    { id: 'g5-u2-r1', unitId: 'g5-u2', emoji: '📅', title: 'Yeni Öğrenciye Ders Programı', teacherRole: 'Okula yeni nakil gelen öğrencisin. Ders saatlerini ve sınıf kurallarını sor.', studentRole: 'Sınıf başkanısın. 2 ders saatini (quarter past / to) ve 2 kuralı (must / mustn\'t) anlat.', starters: ['Maths starts at quarter past nine.', 'Break time ends at quarter to eleven.', 'We must keep our classroom tidy.'], questions: ['When do we have social studies?', 'What mustn\'t we do in the lab?'] },
    { id: 'g5-u3-r1', unitId: 'g5-u3', emoji: '🏃', title: 'Sağlıklı Rutin Koçu', teacherRole: 'Spor koçusun. "How often do you...?" soruları sorarak öğrencinin alışkanlıklarını analiz et.', studentRole: 'always, usually, sometimes, rarely, never kullanarak 4 rutinini anlat.', starters: ['I always brush my teeth.', 'I usually exercise three times a week.', 'I never drink fizzy drinks.'], questions: ['How often do you read books?', 'What do you wear for P.E.?'] },
    { id: 'g5-u4-r1', unitId: 'g5-u4', emoji: '🏡', title: 'Hafta Sonu Aile Röportajı', teacherRole: 'Okul gazetesinden muhabirsin. Öğrencinin anne, baba ve kardeşinin hafta sonu ne yaptığını sor.', studentRole: '3. tekil şahıs (-s/-es/-ies) kullanarak ailenden 3 kişinin rutinini anlat.', starters: ['My mother bakes a cake on Sunday.', 'My father does the shopping.', 'My sister studies and goes cycling.'], questions: ['Does your family go hiking?', 'Who wakes up earliest at home?'] },
    { id: 'g5-u5-r1', unitId: 'g5-u5', emoji: '🗺️', title: 'Mahallede Yol Tarifi', teacherRole: 'Mahallede fırın ve eczane arayan misafirsin.', studentRole: 'Beyaz Tahtadaki krokiden 3 adımla ("Go straight ahead, turn right, opposite...") yol tarif et.', starters: ['Go straight ahead and turn left.', 'The pharmacy is opposite the bakery.', 'The stationery is between the bank and the park.'], questions: ['How can I get to the post office?', 'Is the cinema far from here?'] },
    { id: 'g5-u6-r1', unitId: 'g5-u6', emoji: '🩺', title: 'Doktor Muayenesi', teacherRole: 'Hastasın! "I have a terrible sore throat and a fever!" diye şikâyetini anlat.', studentRole: 'Doktorsun! "What is the matter?" diye sor, 2 "should" ve 1 "shouldn\'t" tavsiyesi ver.', starters: ['What is the matter with you?', 'You should drink mint and lemon tea.', 'You shouldn\'t drink cold water.'], questions: ['Should I take medicine?', 'Should I go to school today?'] },
    { id: 'g5-u7-r1', unitId: 'g5-u7', emoji: '🐾', title: 'Hayvan Barınağı Canlı Yayını', teacherRole: 'TV sunucususun: "Tell us what is happening at the animal shelter right now!"', studentRole: 'Barınak muhabirisin. Şimdiki zamanla (am/is/are + V-ing) 3 canlı sahne aktar.', starters: ['The vet is examining a cute puppy now.', 'Children are feeding the birds.', 'Can we adopt a kitten today?'], questions: ['Where do camels and whales live?', 'Are the dogs sleeping?'] },
    { id: 'g5-u8-r1', unitId: 'g5-u8', emoji: '🚀', title: 'Yaz Tatili & Uzay Planı', teacherRole: 'Seyahat planlayıcısısın. Öğrencinin bu yaz ve gelecek için planlarını sor.', studentRole: '"be going to" ile 3 tatil planı ve 1 hayali uzay planı paylaş.', starters: ['We are going to go camping in the forest.', 'I am going to pack my suitcase tonight.', 'Are you going to watch the fireworks?'], questions: ['Where are you going to go sightseeing?', 'What planet do you want to explore?'] }
  ],
  spinnerPrompts: [
    '🏫 İyi olduğun 2 dersi ("I am good at...") ve katılmak istediğin okul kulübünü söyle!',
    '⏰ 08:15, 09:30 ve 10:45 saatlerini İngilizce oku!',
    '📊 "always", "sometimes" ve "never" ile kendin hakkında 3 cümle kur!',
    '🏡 Anne veya babanın hafta sonu yaptığı 2 şeyi "-s / -es" takısıyla anlat!',
    '🗺️ Okulundan eve veya parka giderken kullandığın 2 yön komutunu söyle!',
    '🩺 Baş ağrısı ve boğaz ağrısı olan arkadaşına 2 "should / shouldn\'t" tavsiyesi ver!',
    '🐾 Şu an etrafında veya bir hayvan barınağında olan 2 olayı Şimdiki Zamanla anlat!',
    '🏜️ "desert" ile "dessert" arasındaki farkı 2 örnek cümleyle açıkla!',
    '🚀 Bu hafta sonu veya yaz tatili için 2 "be going to" planı söyle!',
    '⚖️ Sınıfınız için 1 "must" ve 1 "mustn\'t" kuralı öner!',
    '🍽️ Bir restoranda başlangıç, ana yemek ve tatlı sipariş et!',
    '🇹🇷 23 Nisan veya 29 Ekim\'de okulda neler yaptığınızı 2 cümleyle anlat!'
  ]
};
