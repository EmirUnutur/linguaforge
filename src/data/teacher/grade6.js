/**
 * Öğretmen Alanı — 6. Sınıf (Ortaokul · A2)
 * MEB 6. Sınıf İngilizce Müfredatı & Maarif Modeli Temaları Birleşik
 * 8 Ünite · 64 Hedef Kelime · 24 Cümle Tahtası · 24 Alıştırma · 8 Rol Yapma · 12 Konuşma Çarkı
 */

export const GRADE_6_DATA = {
  id: 'grade-6',
  gradeNum: 6,
  shortLabel: '6. Sınıf',
  title: '6. Sınıf · Ortaokul (A2)',
  cefr: 'A2',
  mebProgram: 'MEB 6. Sınıf Müfredatı & Maarif Temaları',
  subtitle: 'Günlük yaşam ve tarihler, kahvaltı & miktarlar, şehir karşılaştırmaları, lunapark, meslekler (was/were), tatiller (Past Simple), çevre ve demokrasi',
  colorClass: 'level-B2',
  units: [
    {
      id: 'g6-u1',
      number: 1,
      mebTag: 'MEB 6. Sınıf · Ünite 1',
      title: 'Life & School Routines',
      trTitle: 'Günlük Yaşam, Tarihler & Okul Sorumlulukları',
      emoji: '🗓️',
      objectives: [
        'Sıra sayılarıyla tam tarih okuma ve yazma (the 1st of May, the 23rd of April, the 2nd of June)',
        'Okul sonrası etkinlikleri ve ev içi rutinleri saatlerle anlatma (attend a course, run errands, take care of the pet)',
        'Geniş zamanda saat/tarih soruları sorma ("What is the date today?", "What time does the course start?")'
      ],
      warmup: '"Doğum günün hangi ayın kaçıncı günü? Okuldan eve gelince ilk yaptığın 2 şey ne?"',
      teachingGuide: {
        summary: '6. sınıfın ilk ünitesi 5. sınıftaki rutin yapısını **sıra sayılarıyla tarih okuma (ordinal numbers: 1st, 2nd, 3rd, 4th...)** ve ortaokul günlük işleriyle ("run errands", "attend a folk dance course") derinleştirir.',
        keyPoints: [
          'Sıra sayıları (Ordinal Numbers): 1st (first), 2nd (second), 3rd (third), 4th (fourth), 5th (fifth), 21st (twenty-first), 22nd (twenty-second), 23rd (twenty-third).',
          'Tarih okuma: Yazılış "14 March" → Okunuş "the fourteenth of March" veya "March the fourteenth".',
          'Edat kuralı: Sadece ay veya yıl varsa "in" ("in May", "in 2026"), tam gün/tarih varsa "on" ("on 19 May")!',
          'Sık çıkan 6. sınıf rutin kalıpları: attend a course (kursa katılmak), run errands (ayak işleri/günlük işleri halletmek), take a nap (kestirmek), visit relatives.'
        ],
        commonMistakes: [
          { wrong: 'My birthday is in 12th April.', right: 'My birthday is on 12th April.', why: 'İçinde GÜN sayısı bulunan tarihler daima "on" alır; tek başına ay olsaydı "in April" olurdu.' },
          { wrong: 'I go to a folk dance course on half past three.', right: 'I go to a folk dance course at half past three.', why: 'Saatlerin önünde her zaman "at" kullanılır.' }
        ],
        ccq: [
          { q: '"Mayıs ayında" → in May; peki "19 Mayıs\'ta" derken "in" mi, "on" mu?', a: 'on 19th May!' },
          { q: '1, 2 ve 3\'ün sıra sayısı ekleri nelerdir?', a: '1st (first), 2nd (second), 3rd (third).' }
        ],
        differentiation: {
          support: 'Tahtada 1st / 2nd / 3rd istisnalarını kırmızıyla çerçevele; diğerlerinin çoğunun "-th" aldığını göster.',
          challenge: 'Öğrenci kendi doğum günü dahil 3 önemli tarihi (örn. 23 Nisan, 29 Ekim) İngilizce tam okunuşuyla söylesin.'
        },
        homework: 'Kendi haftalık okul sonrası programını 5 cümleyle yaz (en az 1 tam tarih ve 2 saat içersin).'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Tarih Okuma & in / on / at',
        formulas: [
          { pattern: '1st (first) · 2nd (second) · 3rd (third) · 4th (fourth)', example: 'Today is the 23rd of April.', tr: 'Bugün 23 Nisan.' },
          { pattern: 'in + ay/yıl · on + tam tarih/gün · at + saat', example: 'The guitar course starts on Monday at 4:15.', tr: 'Gitar kursu Pazartesi saat 4:15\'te başlar.' },
          { pattern: 'run errands / attend a course / take care of', example: 'I help my mom run errands after school.', tr: 'Okuldan sonra annemin günlük işlerine yardım ederim.' }
        ],
        tip: 'Sadece AY = IN · GÜN/TARİH = ON · SAAT = AT!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Doğum Günü Isınması', teacherAction: 'Doğum tarihini ve bugünün tarihini sor.', studentAction: 'Ayları ve gün sayısını söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 rutin ve tarih kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Tarihler & in/on/at', teacherAction: '1st/2nd/3rd kuralını ve edat üçgenini tahtada anlat.', studentAction: '4 tarihi doğru edatla okur.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Rutin cümlelerini sıraya dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Ajanda Rol Yapma', teacherAction: 'Haftalık kurs ajandasını karşılıklı doldurun.', studentAction: 'Saat ve gün sorup cevaplar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g6-u2',
      number: 2,
      mebTag: 'MEB 6. Sınıf · Ünite 2',
      title: 'Yummy Breakfast & World Food',
      trTitle: 'Kahvaltı, Dünya Mutfağı & Miktarlar',
      emoji: '🥐',
      objectives: [
        'Kahvaltı ve dünya mutfağı yiyeceklerini tanıma (croissant, bagel, muffin, pancake, jam, nutritious, junk food)',
        'Sayılabilen (countable) ve sayılamayan (uncountable) isimleri "some / any / a lot of" ile doğru kullanma',
        '"It\'s all gone!" ve "Enjoy your meal!" gibi gerçek sofra kalıplarını diyalogda kullanma'
      ],
      warmup: '"Türk kahvaltısı mı yoksa Fransız/İngiliz kahvaltısı mı? Sence sağlıklı (nutritious) bir kahvaltıda hangi 3 şey olmalı?"',
      teachingGuide: {
        summary: 'Bu ünite 6. sınıf sınavlarının en klasik dilbilgisi konusunu işler: **Sayılabilen vs. Sayılamayan İsimler** ile **some / any** ayrımı. Ayrıca sağlıklı beslenme bilinci kazandırır.',
        keyPoints: [
          'Sayılabilenler (Countable): tekil/çoğul olabilir → an egg / two eggs, a bagel / three bagels, a pancake / pancakes.',
          'Sayılamayanlar (Uncountable): tekil kabul edilir, "-s" almaz ve "is" ile kullanılır → cheese, jam, honey, milk, tea, bread, butter.',
          '"some" olumlu cümlelerde ve kibar ikram/istek sorularında kullanılır: "There is some jam." / "Would you like some tea?"',
          '"any" olumsuz cümlelerde ve normal bilgi sorularında kullanılır: "There isn\'t any milk." / "Are there any olives?"'
        ],
        commonMistakes: [
          { wrong: 'There are some cheeses on the plate.', right: 'There is some cheese on the plate.', why: '"cheese" sayılamaz; "-s" almaz ve "There is" ile kullanılır.' },
          { wrong: 'There isn\'t some butter left.', right: 'There isn\'t any butter left.', why: 'Olumsuz cümlelerde "some" değil "any" kullanılır.' }
        ],
        ccq: [
          { q: 'Buzdolabında hiç süt yok derken "some milk" mü, "any milk" mü?', a: 'There isn\'t any milk!' },
          { q: 'Biri sana "Would you like ___ orange juice?" diye ikram ediyorsa boşluğa "some" mı, "any" mi gelir?', a: 'some! (İkram sorularında "some" kullanılır!)' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada "2 Sütun" aç: [Sayılabilir: egg, bagel, olive, muffin] vs. [Sayılamaz: jam, honey, cheese, milk].',
          challenge: 'Öğrenci sağlıklı ve sağlıksız (junk food) kahvaltı farkını 4 cümleyle anlatsın.'
        },
        homework: 'Buzdolabında olan 3 şeyi ("There is/are some...") ve olmayan 2 şeyi ("There isn\'t/aren\'t any...") yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Some / Any & Countable / Uncountable',
        formulas: [
          { pattern: 'Olumlu: There is some (sayılamaz) / There are some (çoğul)', example: 'There is some honey and there are some bagels.', tr: 'Biraz bal ve birkaç simit var.' },
          { pattern: 'Olumsuz & Soru: isn\'t / aren\'t + ANY', example: 'Is there any jam? — Sorry, it is all gone!', tr: 'Hiç reçel var mı? — Üzgünüm, hepsi bitti!' },
          { pattern: 'İkram Sorusu: Would you like + SOME ...?', example: 'Would you like some pancakes? — Yummy, yes please!', tr: 'Biraz pankek ister misin? — Nefis, evet lütfen!' }
        ],
        tip: 'İkram sorusu ("Would you like...?" / "Can I have...?") özeldir → "any" değil "SOME" alır!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Kahvaltı Tercihleri', teacherAction: 'Sağlıklı ve favori kahvaltılıklarını sor.', studentAction: 'Yiyecekleri sınıflandırır.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 kahvaltı & beslenme kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Eşleştirme yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: '2 Sütun Tahtası', teacherAction: 'Countable/Uncountable ve some/any kurallarını tahtada anlat.', studentAction: '6 yiyeceğe doğru cümle kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu aç.', studentAction: 'Miktar cümlelerini doğru kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Kahvaltı Salonu Rol Yapma', teacherAction: 'Garson olarak bazı ürünlerin bittiğini ("It\'s all gone!") söyle.', studentAction: 'Alternatif sipariş verir.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g6-u3',
      number: 3,
      mebTag: 'MEB 6. Sınıf · Ünite 3',
      title: 'Downtown & Comparisons',
      trTitle: 'Şehir Merkezi, Karşılaştırmalar & Yaşam',
      emoji: '🏙️',
      objectives: [
        'Büyük şehir ile köy/kasaba hayatını karşılaştırma (skyscraper, traffic jam, crowded, peaceful, downtown, kiosk)',
        'Karşılaştırma sıfatlarını (Comparatives) doğru kurma (-er than · more ... than · better/worse than)',
        'Şehirde şu an gerçekleşen olayları Present Continuous ile anlatma'
      ],
      warmup: '"Büyük bir şehirde mi yoksa sakin bir sahil kasabasında mı yaşamak isterdin? Neden?"',
      teachingGuide: {
        summary: 'Bu ünite **Comparatives (Karşılaştırma Sıfatları)** yapısını tüm kurallarıyla (kısa sıfat +er, uzun sıfat more+, düzensizler good→better, bad→worse) kalıcı hale getirir.',
        keyPoints: [
          'Kısa sıfatlar (1 heceli): sonuna "-er + than" gelir → tall → taller than, cheap → cheaper than, big → bigger than (çift harf!).',
          'Sonu "-y" ile biten 2 heceliler: "y" düşer "-ier + than" gelir → busy → busier than, noisy → noisier than, happy → happier than.',
          'Uzun sıfatlar (2+ heceli): önüne "more" gelir → more crowded than, more expensive than, more peaceful than.',
          'Düzensizler (EZBERLE!): good → better than · bad → worse than · far → farther/further than!'
        ],
        commonMistakes: [
          { wrong: 'Istanbul is more big than Izmir.', right: 'Istanbul is bigger than Izmir.', why: 'Tek heceli kısa sıfatlarda "more" kullanılmaz, "-er" eklenir.' },
          { wrong: 'Village life is gooder than city life.', right: 'Village life is better than city life.', why: '"good" düzensizdir; karşılaştırma hali "better" olur!' }
        ],
        ccq: [
          { q: '"crowded" (kalabalık) uzun mu kısa mı? Nasıl karşılaştırırız?', a: 'Uzun → more crowded than!' },
          { q: '"bad" sıfatının karşılaştırma hali nedir?', a: 'worse than!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada "2 Sütun Karşılaştırma" şablonunu aç: Sol = Büyük Şehir (crowded, noisy, tall), Sağ = Köy (quiet, cheap, green).',
          challenge: 'Öğrenci kendi yaşadığı şehri başka bir şehirle 4 karşılaştırma cümlesi kurarak kıyaslasın (1 düzensiz dahil!).'
        },
        homework: 'Şehir hayatı ile köy hayatını karşılaştıran 5 Comparative cümlesi yaz (bigger, busier, more peaceful, better, worse kullanarak).'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Comparatives (-er / more / better-worse)',
        formulas: [
          { pattern: 'Kısa sıfat + -er + than', example: 'Skyscrapers are higher than village houses.', tr: 'Gökdelenler köy evlerinden daha yüksektir.' },
          { pattern: 'more + uzun sıfat + than', example: 'Downtown is more crowded than the countryside.', tr: 'Şehir merkezi kırsaldan daha kalabalıktır.' },
          { pattern: 'Düzensiz: good → better · bad → worse', example: 'Fresh air is better than traffic jams.', tr: 'Temiz hava trafik sıkışıklığından daha iyidir.' }
        ],
        tip: 'Kısa → -ER · Sonu -y → -IER · Uzun → MORE · good/bad → BETTER/WORSE!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Şehir mi Köy mü?', teacherAction: 'İkisinin 1 iyi, 1 zor yanını sor.', studentAction: 'Tercihini nedenleriyle söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 şehir & sıfat kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Hızlı Test ve Harf Atölyesi yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: '2 Sütun Karşılaştırma Tahtası', teacherAction: 'Beyaz Tahtada 4 Comparative kuralını renkli kutularla anlat.', studentAction: '6 sıfatı Comparative forma çevirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Karşılaştırma cümleleri dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Münazara Rol Yapma', teacherAction: 'Şehir savunucusu ol, öğrenci köyü savunsun (veya tersi)!', studentAction: '3 karşılaştırma cümlesiyle tartışır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g6-u4',
      number: 4,
      mebTag: 'MEB 6. Sınıf · Ünite 4–5',
      title: 'Weather, Emotions & At the Fair',
      trTitle: 'Hava Durumu, Duygular & Lunapark',
      emoji: '🎢',
      objectives: [
        'Hava koşullarını sıcaklık dereceleriyle ve hissettirdiği duygularla anlatma (freezing, stormy, anxious, moody, energetic)',
        'Lunapark oyuncaklarını ve fikir bildirmeyi öğrenme (roller coaster, Ferris wheel, bumper cars, thrilling, frightening)',
        'Başkasının fikrine katılma / katılmama ("I agree with you" vs. "I disagree / I don\'t think so")'
      ],
      warmup: '"Lunaparka gidince ilk hangi oyuncağa binersin: Roller coaster (hız treni) mı, Ferris wheel (dönme dolap) mı? Neden?"',
      teachingGuide: {
        summary: 'Bu ünite öğrencinin sadece olguları değil **kendi kişisel görüşlerini ve duygularını ("I think...", "I agree / I disagree")** ifade etmesini sağlar. "-ing" (nesne/olay özelliği) ile "-ed" (insan duygusu) sıfat farkına harika bir giriş sunar.',
        keyPoints: [
          'Fikir bildirme: "I think roller coasters are thrilling!" / "To me, ghost trains are dull (sıkıcı)."',
          'Katılma & Katılmama: "I agree with you!" (Sana katılıyorum) · "I disagree! / I don\'t agree with you." (Katılmıyorum).',
          'Hava + Duygu bağlantısı: "I feel anxious on stormy days." / "I feel energetic on sunny days."',
          'Altın fark: "The ride is frightening" (Oyuncak korkutucu) vs. "I feel frightened / scared" (Ben korkmuş hissediyorum).'
        ],
        commonMistakes: [
          { wrong: 'I am agree with you.', right: 'I agree with you.', why: '"agree" bir fiildir; önüne "am" gelmez! ("I agree / I don\'t agree").' },
          { wrong: 'I am thrilling on the roller coaster.', right: 'The roller coaster is thrilling. / I feel thrilled.', why: 'Oyuncak "-ing" (heyecan verici), insan duygusu "-ed" (heyecanlanmış) alır.' }
        ],
        ccq: [
          { q: '"Sana katılıyorum" hangisi doğru: "I am agree" mi, "I agree" mi?', a: 'I agree with you!' },
          { q: 'Korku trenini çok korkutucu bulan biri "boring" mi der, "frightening" mi?', a: 'frightening!' }
        ],
        differentiation: {
          support: '4 lunapark oyuncağına gülen/şaşkın/korkmuş yüz eşleştirip "I think ... is ..." cümlesi kurdur.',
          challenge: 'Öğretmen bilinçli olarak zıt fikir söylesin ("I think bumper cars are boring!"), öğrenci "I disagree because..." ile savunsun!'
        },
        homework: 'Lunaparktaki 4 oyuncak hakkındaki görüşünü ("I think ... is thrilling/dull/amazing") ve 2 hava-duygu cümlesini yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: I think · Agree / Disagree · Duygular',
        formulas: [
          { pattern: 'I think + oyuncak + is + sıfat', example: 'I think the Ferris wheel is relaxing and fun.', tr: 'Bence dönme dolap rahatlatıcı ve eğlenceli.' },
          { pattern: 'I agree with you / I disagree', example: 'I disagree! Bumper cars are more exciting.', tr: 'Katılmıyorum! Çarpışan arabalar daha heyecanlı.' },
          { pattern: 'I feel + duygu + on + hava + days', example: 'I feel moody on foggy and stormy days.', tr: 'Sisli ve fırtınalı günlerde karamsar hissederim.' }
        ],
        tip: 'BÜYÜK TUZAK: "I am agree" YANLIŞTIR → "I agree!" / "I don\'t agree!"'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Lunapark Tercihi', teacherAction: 'En sevdiği ve en korktuğu lunapark oyuncağını sor.', studentAction: 'Nedenleriyle açıklar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 lunapark, hava & duygu kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Eşleştirme yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: I agree (am yok!)', teacherAction: '"I agree / disagree" ve -ing/-ed sıfat farkını tahtada anlat.', studentAction: '3 fikre katılıp/katılmadığını söyler.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Görüş ve duygu cümlelerini dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Lunapark Bilet Seçimi', teacherAction: 'Arkadaş rolünde 2 oyuncak öner, öğrenci katılsın/itiraz etsin.', studentAction: 'Doğal diyalogla ortak karar verir.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g6-u5',
      number: 5,
      mebTag: 'MEB 6. Sınıf · Ünite 6',
      title: 'Occupations & Was / Were',
      trTitle: 'Meslekler, Görevler & Geçmişte Olmak (Was/Were)',
      emoji: '🏗️',
      objectives: [
        'İleri meslekleri ve görev fiillerini kullanma (architect, tailor, mechanic, lawyer, hairdresser, waiter, design, repair, sew)',
        '"was / were" ile geçmiş durumları ve doğum yılını/yerini anlatma ("I was born in 2014", "He was a famous architect")',
        'Yılları İngilizce ikiye bölerek okuma (1998 → nineteen ninety-eight, 2014 → twenty fourteen)'
      ],
      warmup: '"Hangi yılda ve hangi şehirde doğdun? Bir mimar (architect) ile terzi (tailor) sence tam olarak ne yapar?"',
      teachingGuide: {
        summary: 'Bu ünite **Past Simple (Geçmiş Zaman)** kapısını **"was / were"** (idi / idim) ile açar! Hem meslek sözlüğünü ortaokul düzeyine çıkarır hem de yılların İngilizce okunuşunu öğretir.',
        keyPoints: [
          '"am / is" geçmişte "was" olur (I, He, She, It → was / wasn\'t); "are" geçmişte "were" olur (You, We, They → were / weren\'t).',
          'Doğum yeri/yılı: "I was born in Izmir in 2014." (was born = doğdu).',
          'Meslek + görev fiilleri: An architect designs buildings. A mechanic repairs cars. A tailor sews fabric/dresses. A lawyer defends people.',
          'Yılları okuma: 1985 → nineteen eighty-five · 2005 → two thousand and five · 2014 → twenty fourteen.'
        ],
        commonMistakes: [
          { wrong: 'I am born in 2014.', right: 'I was born in 2014.', why: 'Doğum geçmişte kaldığı için her zaman "was born" kullanılır.' },
          { wrong: 'They was at the fair yesterday.', right: 'They were at the fair yesterday.', why: '"You / We / They" özneleri geçmişte "were" alır.' }
        ],
        ccq: [
          { q: '"Dün evdeydim" derken "I am" mi, "I was" mı, "I were" mü?', a: 'I was at home yesterday!' },
          { q: 'Arabaları tamir eden meslek hangisidir: "architect" mi, "mechanic" mi?', a: 'A mechanic!' }
        ],
        differentiation: {
          support: 'Beyaz Tahta → "⏳ Zaman Çizelgesi" şablonunda NOW (am/is/are) → PAST (was/were) geçişini oklarla göster.',
          challenge: 'Öğrenci ailesinden 2 kişinin doğum yılını, yerini ve mesleğini 4 cümlede anlatsın.'
        },
        homework: '5 farklı mesleğin ne yaptığını 1\'er cümleyle yaz + kendin ve ailenden 1 kişi için "was born" cümlesi kur.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Was / Were & Meslek Görevleri',
        formulas: [
          { pattern: 'I / He / She / It + was / wasn\'t', example: 'Mimar Sinan was a great architect.', tr: 'Mimar Sinan büyük bir mimardı.' },
          { pattern: 'You / We / They + were / weren\'t', example: 'We were in Ankara last weekend.', tr: 'Geçen hafta sonu Ankara\'daydık.' },
          { pattern: 'was born in + şehir / yıl', example: 'She was born in Bursa in 2013.', tr: 'O 2013\'te Bursa\'da doğdu.' }
        ],
        tip: 'am/is → WAS · are → WERE! Ve doğum her zaman geçmişte olduğu için daima "WAS BORN"!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Doğum Yılı & Meslek Isınması', teacherAction: 'Doğum yılını ve 2 mesleğin görevini sor.', studentAction: 'Yılları ikiye bölerek okur.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 meslek & fiil kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Zaman Çizelgesi: was/were', teacherAction: 'NOW → PAST dönüşümünü Beyaz Tahtada çiz.', studentAction: '4 "is/are" cümlesini geçmişe çevirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Meslek ve was/were cümleleri kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Kariyer Günü Rol Yapma', teacherAction: 'Okul kariyer gününde meslek temsilcisiyle röportaj yap.', studentAction: 'Mesleğin görevini ve geçmiş deneyimini anlatır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g6-u6',
      number: 6,
      mebTag: 'MEB 6. Sınıf · Ünite 7',
      title: 'Holidays (Simple Past Tense)',
      trTitle: 'Tatiller & Geçmiş Zaman (V2 / Didn\'t)',
      emoji: '🏖️',
      objectives: [
        'Tatil aktivitelerini geçmiş zamanda anlatma (stayed in a tent, picked fruit, went sailing, learned skiing, visited ancient cities)',
        'Düzenli (-ed) ve temel düzensiz fiillerle (go→went, see→saw, swim→swam, eat→ate, make→made) Simple Past kurma',
        '"Did you...?" ve "didn\'t + V1" kuralını hatasız uygulama'
      ],
      warmup: '"Geçen yaz tatilinde unutamadığın 1 gün ne yaptın? Denizde miydin yoksa dağda mı?"',
      teachingGuide: {
        summary: 'Ortaokul İngilizcesinin en kritik dönüm noktası: **Simple Past Tense (Geçmiş Zaman)**! Öğrencilerin en çok karıştırdığı "didn\'t + V1" (fiilin 1. haline dönmesi) kuralı bu derste netleştirilir.',
        keyPoints: [
          'Olumlu cümlede geçmiş hali (V2) kullanılır: düzenli fiiller "-ed" alır (visited, stayed, climbed, played); düzensizler değişir (go→went, swim→swam, see→saw, eat→ate, take→took).',
          'ALTIN KURAL: Olumsuz ("didn\'t") ve soru ("Did...?") cümlelerinde "did" geçmiş zamanı sırtlandığı için ana fiil 1. HALİNE (V1) DÖNER! ("I didn\'t go", "Did you swim?").',
          'Geçmiş zaman belirteçleri: yesterday (dün), last summer / last week (geçen yaz/hafta), two days ago (iki gün önce).',
          'Sık tatil kalıpları: pick fruit (meyve toplamak), stay in a tent (çadırda kalmak), try sailing (yelken denemek), make a snowman.'
        ],
        commonMistakes: [
          { wrong: 'I didn\'t went to the beach.', right: 'I didn\'t go to the beach.', why: '"didn\'t" geldikten sonra fiil V2 olmaz, yalın (go) kalır!' },
          { wrong: 'Did you swam in the sea?', right: 'Did you swim in the sea?', why: '"Did" ile başlayan soruda ana fiil 1. haldedir (swim).' }
        ],
        ccq: [
          { q: '"Dün müzeye gitmedim" hangisi doğru: "I didn\'t went" mi, "I didn\'t go" mu?', a: 'I didn\'t go!' },
          { q: '"go", "swim" ve "see" fiillerinin geçmiş (V2) halleri nelerdir?', a: 'went, swam, saw!' }
        ],
        differentiation: {
          support: 'Tahtada "DID KURALI" kutusu çiz: (+) V2 · (-) didn\'t + V1 · (?) Did + V1.',
          challenge: 'Öğrenci geçen tatilini 5 cümleyle anlatsın (en az 2 düzensiz fiil ve 1 olumsuz "didn\'t" cümlesi içersin).'
        },
        homework: 'Son tatilin hakkında 6 cümlelik bir "Holiday Diary" yaz (4 olumlu V2 + 2 olumsuz didn\'t + V1).'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Simple Past Tense (V2 · didn\'t V1 · Did V1?)',
        formulas: [
          { pattern: 'Olumlu (+): Özne + V2 (-ed veya düzensiz)', example: 'We stayed in a tent and picked fresh fruit.', tr: 'Çadırda kaldık ve taze meyve topladık.' },
          { pattern: 'Olumsuz (-): Özne + didn\'t + V1 (yalın!)', example: 'I didn\'t go skiing last winter.', tr: 'Geçen kış kayağa gitmedim.' },
          { pattern: 'Soru (?): Did + özne + V1?', example: 'Did you see any ancient ruins? — Yes, I did!', tr: 'Hiç antik kalıntı gördün mü? — Evet, gördüm!' }
        ],
        tip: 'Sihirli kural: DID / DIDN\'T varsa fiil HEP YALIN (V1)!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Geçen Tatil Anısı', teacherAction: 'Geçen yaz/kış nereye gittiğini sor.', studentAction: 'Tatil yerini ve 1 anısını söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 tatil & geçmiş fiil kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Harf Atölyesi ve Bağlamda Kelime çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Zaman Çizelgesi: Simple Past', teacherAction: 'V2 vs. didn\'t+V1 kuralını Beyaz Tahtada renkli anlat.', studentAction: '3 olumlu cümleyi olumsuz ve soruya çevirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Geçmiş zaman cümlelerini sıraya dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Tatil Röportajı', teacherAction: '"Did you...?" sorularıyla öğrencinin tatilini dinle.', studentAction: 'V2 ve kısa cevaplarla yanıtlar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g6-u7',
      number: 7,
      mebTag: 'MEB 6. Sınıf · Ünite 8–9',
      title: 'Bookworms & Saving the Planet',
      trTitle: 'Kitap Kurtları & Gezegeni Kurtarmak',
      emoji: '♻️',
      objectives: [
        'Kitap türleri ve kütüphane terimlerini kullanma (novel, e-book, dictionary, bookshelf, borrow, lend, look up)',
        'Çevre sorunlarını ve çözümlerini anlatma (recycle, unplug, waste energy, air pollution, global warming, eco-friendly)',
        '"should / shouldn\'t" ile gezegeni koruma kampanyası cümleleri kurma'
      ],
      warmup: '"En son okuduğun kitap neydi? Evde enerji tasarrufu yapmak için hangi 2 küçük alışkanlığı uygulayabiliriz?"',
      teachingGuide: {
        summary: 'MEB 6. sınıfın en anlamlı iki konusunu (Bookworms & Saving the Planet / Maarif Tema 7) birleştirir. Öğrenci hem geçmişte okuduğu kitapları anlatır hem de çevre kirliliğine karşı somut öneriler ("We should unplug devices", "We shouldn\'t waste water") üretir.',
        keyPoints: [
          'borrow (ödünç almak) vs. lend (ödünç vermek): "I borrowed a novel from the library." / "Can you lend me your dictionary?"',
          'Sözlükten kelime bakmak: "look up a word in a dictionary".',
          '3R Çevre Kuralı: Reduce (Azalt), Reuse (Yeniden Kullan), Recycle (Geri Dönüştür)!',
          'Çevre koruma fiilleri: unplug electrical devices (fişleri çekmek), turn off the tap (musluğu kapatmak), plant trees, use public transportation.'
        ],
        commonMistakes: [
          { wrong: 'I lent a book from the library.', right: 'I borrowed a book from the library.', why: 'Kütüphaneden ödünç ALMAK = "borrow"; birine ödünç VERMEK = "lend".' },
          { wrong: 'We shouldn\'t to throw rubbish.', right: 'We shouldn\'t throw rubbish.', why: '"shouldn\'t" sonrası "to" gelmez.' }
        ],
        ccq: [
          { q: 'Kullanılmayan televizyonun fişini çekmek İngilizce nedir: "unplug" mı, "waste" mi?', a: 'unplug!' },
          { q: 'Kütüphaneden kitap ödünç ALIRKEN "borrow" mu, "lend" mi kullanırız?', a: 'borrow!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada yeşil (✅ SHOULD) ve kırmızı (❌ SHOULDN\'T) sütunlarına 6 çevre eylemini yazdır.',
          challenge: 'Öğrenci "Save Our Planet!" temalı 4 maddelik bir okul afişi sloganı tasarlasın.'
        },
        homework: 'Gezegeni korumak için 3 "We should..." ve 3 "We shouldn\'t..." kuralından oluşan mini çevre manifestosu yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: borrow / lend & Çevre Önerileri (should)',
        formulas: [
          { pattern: 'borrow ... FROM / lend ... TO', example: 'I borrowed an e-book from the library yesterday.', tr: 'Dün kütüphaneden bir e-kitap ödünç aldım.' },
          { pattern: 'We should + olumlu çevre eylemi', example: 'We should recycle paper, plastic and glass.', tr: 'Kâğıt, plastik ve camı geri dönüştürmeliyiz.' },
          { pattern: 'We shouldn\'t + zararlı eylem', example: 'We shouldn\'t waste water or harm animals.', tr: 'Suyu israf etmemeli ve hayvanlara zarar vermemeliyiz.' }
        ],
        tip: '3R Kuralı: Reduce (Azalt) · Reuse (Tekrar Kullan) · Recycle (Geri Dönüştür)!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Kitap & Çevre Isınması', teacherAction: 'Son okuduğu kitabı ve 1 geri dönüşüm örneğini sor.', studentAction: 'Fikirlerini paylaşır.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 kitap & çevre kelimesini Kelime Stüdyosunda öğret.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Yeşil-Kırmızı Çevre Tahtası', teacherAction: 'borrow/lend farkını ve should/shouldn\'t sütunlarını tahtada anlat.', studentAction: '6 çevre eylemini sınıflandırır.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Çevre ve kütüphane cümlelerini dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Eko-Kulüp Afişi', teacherAction: 'Rol yapmada öğrenci okulun çevre afişini sunsun.', studentAction: '3 güçlü çevre önerisi verir.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g6-u8',
      number: 8,
      mebTag: 'MEB 6. Sınıf · Ünite 10',
      title: 'Democracy & Class Election',
      trTitle: 'Demokrasi, Sınıf Seçimi & Eşit Haklar',
      emoji: '🗳️',
      objectives: [
        'Demokrasi ve sınıf başkanlığı seçimi kavramlarını kullanma (candidate, vote, ballot box, election, campaign, speech, fair, equal)',
        'Seçim sürecini geçmiş zamanla (Simple Past) ve ideal aday özelliklerini "should" ile anlatma',
        'Kısa bir sınıf başkanlığı aday konuşması hazırlama'
      ],
      warmup: '"Sınıf başkanı seçilecek olsan sınıf arkadaşlarına vereceğin ilk 2 söz ne olurdu? İyi bir aday hangi özelliklere sahip olmalı?"',
      teachingGuide: {
        summary: '6. sınıfın kapanış ünitesi olan **Democracy**, öğrencilere hem demokrasi kültürünü (seçim, gizli oy, eşit haklar, saygı) öğretir hem de yıl boyunca öğrenilen **should** ve **Simple Past** yapılarını tek bir gerçek hayat projesinde birleştirir!',
        keyPoints: [
          'Seçim adımları (sırayla!): Choose candidates (aday seç) → Make a campaign / give a speech (kampanya & konuşma yap) → Write the name on a paper → Fold it and put it into the ballot box (oy sandığına at) → Count the votes (oyları say) → Announce the winner (kazananı duyur).',
          'İdeal aday özellikleri: fair (adil), respectful (saygılı), honest (dürüst), hardworking (çalışkan), kind (nazik).',
          '"should" ile aday profili: "A class president should respect everyone\'s rights."',
          'Geçmiş zamanla seçim raporu: "We held a class election yesterday. Everybody voted fairly."'
        ],
        commonMistakes: [
          { wrong: 'I voted to Ayşe.', right: 'I voted for Ayşe.', why: 'Bir adaya oy vermek daima "vote FOR + kişi" ile kullanılır!' },
          { wrong: 'A president should fair.', right: 'A president should be fair.', why: '"fair" (adil) sıfattır; "should" ile sıfat arasına mutlaka "be" fiili gelir!' }
        ],
        ccq: [
          { q: '"Mert\'e oy verdim" derken "voted to Mert" mi, "voted for Mert" mi?', a: 'I voted for Mert!' },
          { q: 'Oyların atıldığı sandığa İngilizce ne denir?', a: 'Ballot box!' }
        ],
        differentiation: {
          support: 'Seçim adımlarını 1→2→3→4 diye sıralı kartlar halinde tahtaya yaz.',
          challenge: 'Öğrenci 45 saniyelik gerçek bir sınıf başkanlığı aday konuşması ("Vote for me because...") yapsın!'
        },
        homework: 'Sınıf başkanlığı aday konuşmanı 5 cümlede yaz (2 özellik "I am..." + 3 söz "I will / We should...").'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Demokrasi · vote FOR · should BE + sıfat',
        formulas: [
          { pattern: 'A candidate should BE + sıfat', example: 'A good president should be fair and respectful.', tr: 'İyi bir başkan adil ve saygılı olmalıdır.' },
          { pattern: 'vote FOR + aday', example: 'I voted for Zeynep because she is honest.', tr: 'Zeynep\'e oy verdim çünkü o dürüst.' },
          { pattern: 'put the paper into the ballot box', example: 'Everyone folded their paper and put it into the ballot box.', tr: 'Herkes kâğıdını katlayıp oy sandığına attı.' }
        ],
        tip: 'İki kritik kalıp: "vote FOR" ve sıfatlardan önce "should BE"!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Başkan Adayı Isınması', teacherAction: 'İyi bir sınıf başkanının 3 özelliğini sor.', studentAction: 'Sıfatlarla aday profili çizer.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 demokrasi & seçim kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Bağlamda Kelime çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Seçim Adımları', teacherAction: '5 seçim adımını ve "vote for / should be" kuralını anlat.', studentAction: 'Adımları doğru sıraya koyar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Demokrasi cümlelerini kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Aday Konuşması Rol Yapma', teacherAction: 'Seçmen rolünde dinle ve 2 soru sor.', studentAction: 'Mini seçim konuşmasını yapar.', launchTab: 'speaking' }
      ]
    }
  ],
  flashcards: [
    // Unit 1
    { id: 'g6-u1-w1', unitId: 'g6-u1', emoji: '🛍️', en: 'run errands', pos: 'fiil kalıbı', syllables: 'run · er-rands', tr: 'günlük ayak işlerini halletmek', chunk: 'help parents run errands', example: 'I help my father run errands on Saturdays.', note: 'MEB 6. sınıf 1. ünitenin en meşhur kalıbı!' },
    { id: 'g6-u1-w2', unitId: 'g6-u1', emoji: '💃', en: 'attend a course', pos: 'fiil kalıbı', syllables: 'at-tend · a · course', tr: 'bir kursa katılmak', chunk: 'attend a folk dance course', example: 'She attends a robotics course after school.', note: 'attend = katılmak / devam etmek.' },
    { id: 'g6-u1-w3', unitId: 'g6-u1', emoji: '🐶', en: 'take care of', pos: 'fiil kalıbı', syllables: 'take · care · of', tr: 'ilgilenmek / bakımını yapmak', chunk: 'take care of the dog', example: 'I take care of our pet cat every morning.', note: 'look after ile eş anlamlıdır.' },
    { id: 'g6-u1-w4', unitId: 'g6-u1', emoji: '🥇', en: 'first', pos: 'sıra sayısı', syllables: 'first (1st)', tr: 'birinci (1.)', chunk: 'the first of May', example: 'Today is the first of June.', note: '1st · 2nd (second) · 3rd (third).' },
    { id: 'g6-u1-w5', unitId: 'g6-u1', emoji: '📓', en: 'keep a diary', pos: 'fiil kalıbı', syllables: 'keep · a · di-a-ry', tr: 'günlük tutmak', chunk: 'write in a diary', example: 'She keeps a diary before going to bed.', note: 'diary (günlük) vs. dairy (süt ürünleri)!' },
    { id: 'g6-u1-w6', unitId: 'g6-u1', emoji: '🛌', en: 'rest', pos: 'fiil', syllables: 'rest', tr: 'dinlenmek', chunk: 'rest after school', example: 'I arrive home at four and rest for an hour.', note: 'take a rest şeklinde de kullanılır.' },
    { id: 'g6-u1-w7', unitId: 'g6-u1', emoji: '📅', en: 'date', pos: 'isim', syllables: 'date', tr: 'tarih', chunk: 'What is the date today?', example: 'What is the date today? — It is 19th May.', note: 'day (gün) vs. date (tarih).' },
    { id: 'g6-u1-w8', unitId: 'g6-u1', emoji: '🏫', en: 'arrive', pos: 'fiil', syllables: 'ar-rive', tr: 'varmak / ulaşmak', chunk: 'arrive at school', example: 'I arrive at school at quarter past eight.', note: 'arrive home ("at" almaz), arrive at school.' },

    // Unit 2
    { id: 'g6-u2-w1', unitId: 'g6-u2', emoji: '🥗', en: 'nutritious', pos: 'sıfat', syllables: 'nu-tri-tious', tr: 'besleyici / besin değeri yüksek', chunk: 'nutritious breakfast', example: 'Eggs, cheese and olives are very nutritious.', note: 'Zıttı: junk food (abur cubur).' },
    { id: 'g6-u2-w2', unitId: 'g6-u2', emoji: '🍩', en: 'junk food', pos: 'isim', syllables: 'junk · food', tr: 'abur cubur / sağlıksız yiyecek', chunk: 'avoid junk food', example: 'Children shouldn\'t eat too much junk food.', note: 'Sağlıksız hazır gıdalar.' },
    { id: 'g6-u2-w3', unitId: 'g6-u2', emoji: '🥯', en: 'bagel', pos: 'isim', syllables: 'ba-gel', tr: 'simit / açma', chunk: 'a fresh bagel', example: 'I love eating a warm bagel with tea.', note: 'Sayılabilir: a bagel / two bagels.' },
    { id: 'g6-u2-w4', unitId: 'g6-u2', emoji: '🥐', en: 'croissant', pos: 'isim', syllables: 'crois-sant', tr: 'kruvasan', chunk: 'French croissant', example: 'People often eat croissants in France.', note: 'Dünya kahvaltılarının favorisi.' },
    { id: 'g6-u2-w5', unitId: 'g6-u2', emoji: '🍓', en: 'jam', pos: 'isim', syllables: 'jam', tr: 'reçel', chunk: 'strawberry jam', example: 'Is there any strawberry jam on the table?', note: 'Sayılamaz: some jam / any jam.' },
    { id: 'g6-u2-w6', unitId: 'g6-u2', emoji: '🥞', en: 'pancake', pos: 'isim', syllables: 'pan-cake', tr: 'pankek / krep', chunk: 'pancakes with honey', example: 'My mom makes fluffy pancakes on Sundays.', note: 'Sayılabilir: a pancake / pancakes.' },
    { id: 'g6-u2-w7', unitId: 'g6-u2', emoji: '🍽️', en: 'enjoy your meal', pos: 'kalıp', syllables: 'en-joy · your · meal', tr: 'afiyet olsun', chunk: 'Enjoy your meal!', example: 'Breakfast is ready! Enjoy your meal!', note: 'Bon appétit ile aynı anlamda.' },
    { id: 'g6-u2-w8', unitId: 'g6-u2', emoji: '😮', en: 'all gone', pos: 'kalıp', syllables: 'all · gone', tr: 'hepsi bitti / kalmadı', chunk: 'Sorry, it is all gone!', example: 'Can I have some muffins? — Sorry, they are all gone!', note: 'MEB 6. sınıf sınavlarının meşhur diyalog ifadesi!' },

    // Unit 3
    { id: 'g6-u3-w1', unitId: 'g6-u3', emoji: '🏙️', en: 'skyscraper', pos: 'isim', syllables: 'sky-scra-per', tr: 'gökdelen', chunk: 'tall skyscrapers', example: 'There are huge skyscrapers in downtown.', note: 'sky (gökyüzü) + scraper (kazıyan).' },
    { id: 'g6-u3-w2', unitId: 'g6-u3', emoji: '🚗', en: 'traffic jam', pos: 'isim', syllables: 'traf-fic · jam', tr: 'trafik sıkışıklığı', chunk: 'stuck in a traffic jam', example: 'The streets are full because of the traffic jam.', note: 'jam burada "sıkışma" anlamındadır (reçel değil!).' },
    { id: 'g6-u3-w3', unitId: 'g6-u3', emoji: '👥', en: 'crowded', pos: 'sıfat', syllables: 'crowd-ed', tr: 'kalabalık', chunk: 'more crowded than', example: 'Big cities are more crowded than villages.', note: 'Uzun sıfat → more crowded than.' },
    { id: 'g6-u3-w4', unitId: 'g6-u3', emoji: '🌿', en: 'peaceful', pos: 'sıfat', syllables: 'peace-ful', tr: 'huzurlu / sakin', chunk: 'quiet and peaceful', example: 'Living in the countryside is more peaceful.', note: 'peace (huzur/barış) + ful.' },
    { id: 'g6-u3-w5', unitId: 'g6-u3', emoji: '🏙️', en: 'downtown', pos: 'isim', syllables: 'down-town', tr: 'şehir merkezi', chunk: 'live in downtown', example: 'Downtown is busier and noisier than my town.', note: 'Zıttı: countryside / village.' },
    { id: 'g6-u3-w6', unitId: 'g6-u3', emoji: '🔊', en: 'noisy', pos: 'sıfat', syllables: 'noi-sy', tr: 'gürültülü', chunk: 'noisier than', example: 'Main streets are noisier than quiet parks.', note: 'Comparative: noisier than (-ier!).' },
    { id: 'g6-u3-w7', unitId: 'g6-u3', emoji: '🏪', en: 'kiosk', pos: 'isim', syllables: 'ki-osk', tr: 'büfe', chunk: 'buy a newspaper at the kiosk', example: 'He is buying a bottle of water at the kiosk.', note: '6. sınıf Downtown ünitesinin anahtar kelimesi.' },
    { id: 'g6-u3-w8', unitId: 'g6-u3', emoji: '👍', en: 'better', pos: 'sıfat (karşılaştırma)', syllables: 'bet-ter', tr: 'daha iyi', chunk: 'better than', example: 'Clean air is better than polluted air.', note: '"good" sıfatının düzensiz karşılaştırma hali!' },

    // Unit 4
    { id: 'g6-u4-w1', unitId: 'g6-u4', emoji: '🎢', en: 'roller coaster', pos: 'isim', syllables: 'rol-ler · coas-ter', tr: 'hız treni', chunk: 'ride the roller coaster', example: 'I think the roller coaster is thrilling!', note: 'Lunaparkın en hızlı oyuncağı.' },
    { id: 'g6-u4-w2', unitId: 'g6-u4', emoji: '🎡', en: 'Ferris wheel', pos: 'isim', syllables: 'Fer-ris · wheel', tr: 'dönme dolap', chunk: 'on the Ferris wheel', example: 'You can see the whole city from the Ferris wheel.', note: 'Büyük harfle başlar (mucidinin soyadından gelir).' },
    { id: 'g6-u4-w3', unitId: 'g6-u4', emoji: '⚡', en: 'thrilling', pos: 'sıfat', syllables: 'thril-ling', tr: 'heyecan verici / nefes kesici', chunk: 'exciting and thrilling', example: 'Bumper cars are fun, but roller coasters are thrilling.', note: 'exciting ile yakın anlamlıdır.' },
    { id: 'g6-u4-w4', unitId: 'g6-u4', emoji: '👻', en: 'frightening', pos: 'sıfat', syllables: 'fright-en-ing', tr: 'korkutucu', chunk: 'scary and frightening', example: 'The ghost train is too frightening for little kids.', note: 'terrifying / scary ile eş anlamlı.' },
    { id: 'g6-u4-w5', unitId: 'g6-u4', emoji: '😐', en: 'dull', pos: 'sıfat', syllables: 'dull', tr: 'sıkıcı / donuk', chunk: 'dull and boring', example: 'He thinks the carousel is dull for teenagers.', note: 'MEB 6. sınıf sınavlarında "boring" yerine çok sorulur!' },
    { id: 'g6-u4-w6', unitId: 'g6-u4', emoji: '😟', en: 'anxious', pos: 'sıfat', syllables: 'anx-ious', tr: 'endişeli / kaygılı', chunk: 'feel anxious', example: 'I feel anxious when there is lightning outside.', note: 'worried / nervous ile eş anlamlı.' },
    { id: 'g6-u4-w7', unitId: 'g6-u4', emoji: '☁️', en: 'moody', pos: 'sıfat', syllables: 'moo-dy', tr: 'huysuz / karamsar', chunk: 'feel moody', example: 'Some people feel moody on dark rainy days.', note: 'mood (ruh hali) kelimesinden gelir.' },
    { id: 'g6-u4-w8', unitId: 'g6-u4', emoji: '🤝', en: 'agree', pos: 'fiil', syllables: 'a-gree', tr: 'katılmak / aynı fikirde olmak', chunk: 'I agree with you', example: 'I agree with you; the fair is amazing!', note: '"I am agree" DENMEZ; "I agree"!' },

    // Unit 5
    { id: 'g6-u5-w1', unitId: 'g6-u5', emoji: '🏛️', en: 'architect', pos: 'isim', syllables: 'ar-chi-tect', tr: 'mimar', chunk: 'design buildings', example: 'An architect designs modern bridges and buildings.', note: 'Mimar Sinan örneğiyle pekiştir.' },
    { id: 'g6-u5-w2', unitId: 'g6-u5', emoji: '🧵', en: 'tailor', pos: 'isim', syllables: 'tai-lor', tr: 'terzi', chunk: 'sew fabrics and clothes', example: 'A tailor cuts fabric and sews suits.', note: 'fiili: sew (dikmek).' },
    { id: 'g6-u5-w3', unitId: 'g6-u5', emoji: '🔧', en: 'mechanic', pos: 'isim', syllables: 'me-chan-ic', tr: 'tamirci / oto tamircisi', chunk: 'repair cars', example: 'The mechanic repaired our car yesterday.', note: 'fiili: repair / fix (tamir etmek).' },
    { id: 'g6-u5-w4', unitId: 'g6-u5', emoji: '⚖️', en: 'lawyer', pos: 'isim', syllables: 'law-yer', tr: 'avukat', chunk: 'defend people at court', example: 'A lawyer defends people\'s rights at court.', note: 'law (hukuk/yasa) kelimesinden gelir.' },
    { id: 'g6-u5-w5', unitId: 'g6-u5', emoji: '✂️', en: 'hairdresser', pos: 'isim', syllables: 'hair-dress-er', tr: 'kuaför', chunk: 'cut and dye hair', example: 'A hairdresser cuts, designs and styles hair.', note: 'hair (saç) + dresser.' },
    { id: 'g6-u5-w6', unitId: 'g6-u5', emoji: '📐', en: 'design', pos: 'fiil', syllables: 'de-sign', tr: 'tasarlamak', chunk: 'design houses', example: 'My cousin wants to design eco-friendly homes.', note: 'Sondaki "g" yazılır ama okunmaz.' },
    { id: 'g6-u5-w7', unitId: 'g6-u5', emoji: '🛠️', en: 'repair', pos: 'fiil', syllables: 're-pair', tr: 'tamir etmek / onarmak', chunk: 'repair broken engines', example: 'He can repair bicycles and computers.', note: '"fix" ile eş anlamlı.' },
    { id: 'g6-u5-w8', unitId: 'g6-u5', emoji: '👶', en: 'was born', pos: 'kalıp', syllables: 'was · born', tr: 'doğdu', chunk: 'was born in 2014', example: 'I was born in Izmir on 5th May.', note: 'Daima geçmiş zaman "was/were born" ile!' },

    // Unit 6
    { id: 'g6-u6-w1', unitId: 'g6-u6', emoji: '⛵', en: 'sailing', pos: 'isim', syllables: 'sail-ing', tr: 'yelken sporu', chunk: 'try sailing', example: 'We tried sailing in Fethiye last summer.', note: 'Rüzgarla denizde yapılan spor.' },
    { id: 'g6-u6-w2', unitId: 'g6-u6', emoji: '⛷️', en: 'skiing', pos: 'isim', syllables: 'ski-ing', tr: 'kayak yapma', chunk: 'learn skiing', example: 'She learned skiing in Uludağ last winter.', note: 'Çift "i" yazımına dikkat: ski-ing!' },
    { id: 'g6-u6-w3', unitId: 'g6-u6', emoji: '🍒', en: 'pick fruit', pos: 'fiil kalıbı', syllables: 'pick · fruit', tr: 'meyve toplamak', chunk: 'picked fresh fruit', example: 'We picked cherries from my grandpa\'s garden.', note: 'MEB 6. sınıf Holidays ünitesinin kilit kalıbı!' },
    { id: 'g6-u6-w4', unitId: 'g6-u6', emoji: '⛺', en: 'stay in a tent', pos: 'fiil kalıbı', syllables: 'stay · in · a · tent', tr: 'çadırda kalmak', chunk: 'stayed in a tent', example: 'Last July, we stayed in a tent near the river.', note: 'stay → stayed (düzenli fiil).' },
    { id: 'g6-u6-w5', unitId: 'g6-u6', emoji: '🏛️', en: 'ancient city', pos: 'isim', syllables: 'an-cient · cit-y', tr: 'antik kent', chunk: 'visit an ancient city', example: 'Tourists visited the ancient city of Ephesus.', note: 'ancient = çok eski / antik.' },
    { id: 'g6-u6-w6', unitId: 'g6-u6', emoji: '🚶', en: 'went', pos: 'fiil (V2)', syllables: 'went', tr: 'gitti (go\'nun geçmiş hali)', chunk: 'went on holiday', example: 'We went to Cappadocia two months ago.', note: 'go → went (düzensiz fiil).' },
    { id: 'g6-u6-w7', unitId: 'g6-u6', emoji: '👀', en: 'saw', pos: 'fiil (V2)', syllables: 'saw', tr: 'gördü (see\'nin geçmiş hali)', chunk: 'saw wonderful views', example: 'I saw colourful hot-air balloons in the sky.', note: 'see → saw (düzensiz fiil).' },
    { id: 'g6-u6-w8', unitId: 'g6-u6', emoji: '🏊', en: 'swam', pos: 'fiil (V2)', syllables: 'swam', tr: 'yüzdü (swim\'in geçmiş hali)', chunk: 'swam in the sea', example: 'My brother swam in the clear blue sea.', note: 'swim → swam (düzensiz fiil).' },

    // Unit 7
    { id: 'g6-u7-w1', unitId: 'g6-u7', emoji: '📖', en: 'novel', pos: 'isim', syllables: 'nov-el', tr: 'roman', chunk: 'read an adventure novel', example: 'I borrowed a detective novel from the library.', note: 'Uzun hikâye kitabı.' },
    { id: 'g6-u7-w2', unitId: 'g6-u7', emoji: '📕', en: 'dictionary', pos: 'isim', syllables: 'dic-tion-ar-y', tr: 'sözlük', chunk: 'look up in a dictionary', example: 'Look up new words in an English dictionary.', note: 'look up = sözlükte aramak.' },
    { id: 'g6-u7-w3', unitId: 'g6-u7', emoji: '♻️', en: 'recycle', pos: 'fiil', syllables: 're-cy-cle', tr: 'geri dönüştürmek', chunk: 'recycle plastic and glass', example: 'We should recycle paper, plastic and batteries.', note: 're (tekrar) + cycle (döngü).' },
    { id: 'g6-u7-w4', unitId: 'g6-u7', emoji: '🔌', en: 'unplug', pos: 'fiil', syllables: 'un-plug', tr: 'fişini çekmek', chunk: 'unplug electrical devices', example: 'Always unplug the TV when you don\'t watch it.', note: 'plug (fişe takmak) ↔ unplug (fişini çekmek).' },
    { id: 'g6-u7-w5', unitId: 'g6-u7', emoji: '💧', en: 'waste', pos: 'fiil', syllables: 'waste', tr: 'israf etmek / boşa harcamak', chunk: 'don\'t waste water', example: 'We shouldn\'t waste electricity or clean water.', note: 'save (tasarruf etmek) zıt anlamlısıdır.' },
    { id: 'g6-u7-w6', unitId: 'g6-u7', emoji: '🌍', en: 'global warming', pos: 'isim', syllables: 'glo-bal · warm-ing', tr: 'küresel ısınma', chunk: 'stop global warming', example: 'Planting trees helps reduce global warming.', note: 'Çevre ünitesinin temel terimi.' },
    { id: 'g6-u7-w7', unitId: 'g6-u7', emoji: '🏭', en: 'air pollution', pos: 'isim', syllables: 'air · pol-lu-tion', tr: 'hava kirliliği', chunk: 'reduce air pollution', example: 'Using public transport reduces air pollution.', note: 'water pollution / noise pollution ile genişlet.' },
    { id: 'g6-u7-w8', unitId: 'g6-u7', emoji: '🌱', en: 'eco-friendly', pos: 'sıfat', syllables: 'e-co · friend-ly', tr: 'çevre dostu', chunk: 'eco-friendly products', example: 'Use eco-friendly bags instead of plastic ones.', note: 'Doğaya zarar vermeyen.' },

    // Unit 8
    { id: 'g6-u8-w1', unitId: 'g6-u8', emoji: '🙋', en: 'candidate', pos: 'isim', syllables: 'can-di-date', tr: 'aday', chunk: 'election candidate', example: 'Three students became candidates for class president.', note: 'Seçime katılan kişi.' },
    { id: 'g6-u8-w2', unitId: 'g6-u8', emoji: '🗳️', en: 'ballot box', pos: 'isim', syllables: 'bal-lot · box', tr: 'oy sandığı', chunk: 'put into the ballot box', example: 'Put your folded paper into the ballot box.', note: 'Seçimde oyların toplandığı kutu.' },
    { id: 'g6-u8-w3', unitId: 'g6-u8', emoji: '✍️', en: 'vote', pos: 'fiil / isim', syllables: 'vote', tr: 'oy vermek / oy', chunk: 'vote for a candidate', example: 'All students voted for their favourite candidate.', note: 'Adaydan önce "for" gelir: vote FOR.' },
    { id: 'g6-u8-w4', unitId: 'g6-u8', emoji: '⚖️', en: 'fair', pos: 'sıfat', syllables: 'fair', tr: 'adil / hakkaniyetli', chunk: 'a fair election', example: 'A class president should be fair to everyone.', note: 'Hem "lunapark" hem "adil" anlamı vardır; bağlama dikkat!' },
    { id: 'g6-u8-w5', unitId: 'g6-u8', emoji: '🤝', en: 'equal', pos: 'sıfat', syllables: 'e-qual', tr: 'eşit', chunk: 'equal rights', example: 'In a democracy, everybody has equal rights.', note: 'equal rights = eşit haklar.' },
    { id: 'g6-u8-w6', unitId: 'g6-u8', emoji: '🎤', en: 'speech', pos: 'isim', syllables: 'speech', tr: 'konuşma (topluluk önünde)', chunk: 'give a speech', example: 'Every candidate gave a short speech.', note: 'give a speech / make a speech.' },
    { id: 'g6-u8-w7', unitId: 'g6-u8', emoji: '📢', en: 'campaign', pos: 'isim', syllables: 'cam-paign', tr: 'seçim kampanyası', chunk: 'prepare a campaign poster', example: 'She prepared colourful posters for her campaign.', note: 'Sondaki "g" yazılır ama okunmaz.' },
    { id: 'g6-u8-w8', unitId: 'g6-u8', emoji: '🙏', en: 'respect', pos: 'fiil / isim', syllables: 're-spect', tr: 'saygı duymak / saygı', chunk: 'respect others\' rights', example: 'We should always respect election results.', note: 'respectful = saygılı.' }
  ],
  builders: [
    { id: 'g6-u1-b1', unitId: 'g6-u1', tr: 'Okuldan sonra annemin günlük işlerine yardım ederim.', en: 'I help my mom run errands after school.', tip: '"run errands" kalıbı.' },
    { id: 'g6-u1-b2', unitId: 'g6-u1', tr: 'Benim doğum günüm 23 Nisan\'da.', en: 'My birthday is on the twenty third of April.', tip: 'Tam tarihlerden önce "on" kullanılır.' },
    { id: 'g6-u1-b3', unitId: 'g6-u1', tr: 'Gitar kursu Pazartesi dört buçukta başlar.', en: 'The guitar course starts at half past four on Monday.', tip: 'Saat = at, gün = on.' },

    { id: 'g6-u2-b1', unitId: 'g6-u2', tr: 'Masada biraz çilek reçeli ve birkaç simit var.', en: 'There is some strawberry jam and some bagels on the table.', tip: 'jam sayılamaz → is some.' },
    { id: 'g6-u2-b2', unitId: 'g6-u2', tr: 'Buzdolabında hiç süt kalmadı.', en: 'There is not any milk in the fridge.', tip: 'Olumsuz cümlede "any" kullanılır.' },
    { id: 'g6-u2-b3', unitId: 'g6-u2', tr: 'Biraz pankek ister misin?', en: 'Would you like some pancakes?', tip: 'İkram sorusu "some" alır.' },

    { id: 'g6-u3-b1', unitId: 'g6-u3', tr: 'Büyük şehirler köylerden daha kalabalıktır.', en: 'Big cities are more crowded than villages.', tip: 'Uzun sıfat → more + sıfat + than.' },
    { id: 'g6-u3-b2', unitId: 'g6-u3', tr: 'Temiz hava trafik sıkışıklığından daha iyidir.', en: 'Clean air is better than traffic jams.', tip: 'good → better than.' },
    { id: 'g6-u3-b3', unitId: 'g6-u3', tr: 'Şehir merkezi kasabadan daha gürültülüdür.', en: 'Downtown is noisier than the town.', tip: 'noisy → noisier than.' },

    { id: 'g6-u4-b1', unitId: 'g6-u4', tr: 'Bence hız treni çok heyecan verici.', en: 'I think the roller coaster is very thrilling.', tip: 'Görüş cümlesi "I think..." ile başlar.' },
    { id: 'g6-u4-b2', unitId: 'g6-u4', tr: 'Sana katılmıyorum, dönme dolap daha eğlenceli.', en: 'I disagree with you, the Ferris wheel is more fun.', tip: '"I am disagree" denmez → "I disagree".' },
    { id: 'g6-u4-b3', unitId: 'g6-u4', tr: 'Fırtınalı günlerde endişeli hissederim.', en: 'I feel anxious on stormy days.', tip: 'feel + duygu sıfatı.' },

    { id: 'g6-u5-b1', unitId: 'g6-u5', tr: 'Mimar Sinan çok ünlü bir mimardı.', en: 'Mimar Sinan was a very famous architect.', tip: 'Tekil geçmiş: "was".' },
    { id: 'g6-u5-b2', unitId: 'g6-u5', tr: 'Tamirci dün arabamızı tamir etti.', en: 'The mechanic repaired our car yesterday.', tip: 'repair → repaired.' },
    { id: 'g6-u5-b3', unitId: 'g6-u5', tr: 'Ben 2014 yılında İzmir\'de doğdum.', en: 'I was born in Izmir in 2014.', tip: 'Doğum: "was born in".' },

    { id: 'g6-u6-b1', unitId: 'g6-u6', tr: 'Geçen yaz çadırda kaldık ve meyve topladık.', en: 'Last summer we stayed in a tent and picked fruit.', tip: 'stay → stayed, pick → picked.' },
    { id: 'g6-u6-b2', unitId: 'g6-u6', tr: 'Geçen kış kayağa gitmedim.', en: 'I did not go skiing last winter.', tip: 'didn\'t + yalın fiil (go)!' },
    { id: 'g6-u6-b3', unitId: 'g6-u6', tr: 'Tatilde antik bir kent gördün mü?', en: 'Did you see an ancient city on holiday?', tip: 'Did + özne + V1 (see).' },

    { id: 'g6-u7-b1', unitId: 'g6-u7', tr: 'Kâğıt, cam ve plastiği geri dönüştürmeliyiz.', en: 'We should recycle paper, glass and plastic.', tip: 'should + V1.' },
    { id: 'g6-u7-b2', unitId: 'g6-u7', tr: 'Kullanmadığımızda elektrikli cihazların fişini çekmeliyiz.', en: 'We should unplug electrical devices when we do not use them.', tip: 'unplug = fişini çekmek.' },
    { id: 'g6-u7-b3', unitId: 'g6-u7', tr: 'Dün kütüphaneden bir macera romanı ödünç aldım.', en: 'I borrowed an adventure novel from the library yesterday.', tip: 'borrow ... from.' },

    { id: 'g6-u8-b1', unitId: 'g6-u8', tr: 'İyi bir sınıf başkanı adil ve saygılı olmalıdır.', en: 'A good class president should be fair and respectful.', tip: 'sıfat öncesi "should be"!' },
    { id: 'g6-u8-b2', unitId: 'g6-u8', tr: 'Dürüst olduğu için Zeynep\'e oy verdim.', en: 'I voted for Zeynep because she is honest.', tip: 'vote FOR + kişi.' },
    { id: 'g6-u8-b3', unitId: 'g6-u8', tr: 'Demokraside herkesin eşit hakları vardır.', en: 'In a democracy everybody has equal rights.', tip: 'equal rights = eşit haklar.' }
  ],
  exercises: [
    { id: 'g6-u1-e1', unitId: 'g6-u1', prompt: 'My birthday is ____ the 14th of March.', options: ['on', 'in', 'at', 'by'], answer: 'on', rule: 'İçinde gün sayısı olan tam tarihler "on" alır.' },
    { id: 'g6-u1-e2', unitId: 'g6-u1', prompt: 'After school, I help my mother ____ errands.', options: ['run', 'make', 'stay', 'vote'], answer: 'run', rule: 'Günlük işleri halletmek = "run errands".' },
    { id: 'g6-u1-e3', unitId: 'g6-u1', prompt: 'She ____ a folk dance course every Friday afternoon.', options: ['attends', 'attend', 'is attend', 'attending'], answer: 'attends', rule: '"She" geniş zamanda "-s" alır: attends.' },

    { id: 'g6-u2-e1', unitId: 'g6-u2', prompt: 'There isn\'t ____ honey left in the jar.', options: ['any', 'some', 'a', 'many'], answer: 'any', rule: 'Olumsuz cümlelerde "any" kullanılır.' },
    { id: 'g6-u2-e2', unitId: 'g6-u2', prompt: 'Would you like ____ hot tea with your bagel?', options: ['some', 'any', 'a', 'an'], answer: 'some', rule: 'İkram sorularında "some" kullanılır.' },
    { id: 'g6-u2-e3', unitId: 'g6-u2', prompt: 'Can I have some croissants? — Sorry, they are ____!', options: ['all gone', 'nutritious', 'equal', 'noisy'], answer: 'all gone', rule: 'Hepsi bitti = "all gone".' },

    { id: 'g6-u3-e1', unitId: 'g6-u3', prompt: 'Istanbul is ____ than a small village.', options: ['more crowded', 'crowdeder', 'most crowded', 'crowded'], answer: 'more crowded', rule: 'Uzun sıfatlarda "more + sıfat + than" kullanılır.' },
    { id: 'g6-u3-e2', unitId: 'g6-u3', prompt: 'I think countryside air is ____ than city air.', options: ['better', 'gooder', 'more good', 'best'], answer: 'better', rule: '"good" düzensizdir → "better than".' },
    { id: 'g6-u3-e3', unitId: 'g6-u3', prompt: 'Downtown streets are ____ than quiet forest roads.', options: ['noisier', 'more noisy', 'noisyer', 'noisy'], answer: 'noisier', rule: 'noisy → noisier (-ier!).' },

    { id: 'g6-u4-e1', unitId: 'g6-u4', prompt: 'I think the roller coaster is amazing! — ____, I love fast rides too!', options: ['I agree with you', 'I am agree with you', 'I disagree', 'It is dull'], answer: 'I agree with you', rule: '"agree" fiil olduğu için "am" almaz.' },
    { id: 'g6-u4-e2', unitId: 'g6-u4', prompt: 'Which adjective means "boring"?', options: ['dull', 'thrilling', 'energetic', 'amazing'], answer: 'dull', rule: '"dull" = sıkıcı / donuk.' },
    { id: 'g6-u4-e3', unitId: 'g6-u4', prompt: 'I feel ____ when there is thunder and lightning.', options: ['anxious', 'dull', 'crowded', 'nutritious'], answer: 'anxious', rule: 'Fırtınada endişeli hissetmek = "anxious".' },

    { id: 'g6-u5-e1', unitId: 'g6-u5', prompt: 'An architect ____ modern buildings and bridges.', options: ['designs', 'sews', 'repairs', 'defends'], answer: 'designs', rule: 'Mimar bina tasarlar (design).' },
    { id: 'g6-u5-e2', unitId: 'g6-u5', prompt: 'My grandmother ____ born in Trabzon in 1962.', options: ['was', 'is', 'were', 'are'], answer: 'was', rule: 'Doğum geçmiştedir ve tekil özne "was born" alır.' },
    { id: 'g6-u5-e3', unitId: 'g6-u5', prompt: 'A ____ cuts fabric and sews suits and dresses.', options: ['tailor', 'mechanic', 'lawyer', 'pilot'], answer: 'tailor', rule: 'Terzi = "tailor".' },

    { id: 'g6-u6-e1', unitId: 'g6-u6', prompt: 'We ____ to Antalya last summer and swam in the sea.', options: ['went', 'go', 'gone', 'going'], answer: 'went', rule: '"last summer" → Simple Past (go → went).' },
    { id: 'g6-u6-e2', unitId: 'g6-u6', prompt: 'She didn\'t ____ skiing because there was no snow.', options: ['go', 'went', 'goes', 'going'], answer: 'go', rule: '"didn\'t" sonrası ana fiil yalın (V1) kalır!' },
    { id: 'g6-u6-e3', unitId: 'g6-u6', prompt: 'Did you ____ fresh cherries in your grandpa\'s garden?', options: ['pick', 'picked', 'picking', 'picks'], answer: 'pick', rule: '"Did" ile başlayan soruda fiil 1. haldedir.' },

    { id: 'g6-u7-e1', unitId: 'g6-u7', prompt: 'We should ____ electrical devices to save energy.', options: ['unplug', 'waste', 'pollute', 'harm'], answer: 'unplug', rule: 'Enerji tasarrufu için fişi çekmek = "unplug".' },
    { id: 'g6-u7-e2', unitId: 'g6-u7', prompt: 'I ____ an exciting detective novel from the library.', options: ['borrowed', 'lent', 'unplugged', 'voted'], answer: 'borrowed', rule: 'Kütüphaneden ödünç almak = "borrow ... from".' },
    { id: 'g6-u7-e3', unitId: 'g6-u7', prompt: 'We shouldn\'t ____ water while brushing our teeth.', options: ['waste', 'recycle', 'save', 'protect'], answer: 'waste', rule: 'Suyu israf etmemeliyiz = "shouldn\'t waste".' },

    { id: 'g6-u8-e1', unitId: 'g6-u8', prompt: 'I voted ____ Mert because he is honest and hardworking.', options: ['for', 'to', 'at', 'in'], answer: 'for', rule: 'Birine oy vermek = "vote for".' },
    { id: 'g6-u8-e2', unitId: 'g6-u8', prompt: 'A good class president should ____ fair and respectful.', options: ['be', 'is', 'was', 'has'], answer: 'be', rule: 'Sıfattan önce "should be" gelir.' },
    { id: 'g6-u8-e3', unitId: 'g6-u8', prompt: 'Fold your paper and put it into the ____.', options: ['ballot box', 'skyscraper', 'kiosk', 'dictionary'], answer: 'ballot box', rule: 'Oy sandığı = "ballot box".' }
  ],
  roleplays: [
    { id: 'g6-u1-r1', unitId: 'g6-u1', emoji: '🗓️', title: 'Okul Sonrası Ajanda Planlama', teacherRole: 'Öğrencinin yoğun bir arkadaşısın. Hafta içi buluşmak için uygun gün ve saat arıyorsun.', studentRole: 'Kurslarını, ev işlerini (run errands) ve uygun olduğun tarihi/saati söyle.', starters: ['I attend a course on Tuesday.', 'I help my mom run errands.', 'Let us meet on Friday at half past four.'], questions: ['What is the date of our school trip?', 'When do you take a nap or rest?'] },
    { id: 'g6-u2-r1', unitId: 'g6-u2', emoji: '🥐', title: 'Dünya Kahvaltıları Kafesi', teacherRole: 'Kafe sahibisin! Bazı ürünlerin bittiğini ("Sorry, it is all gone!") söyleyip başka besleyici ürünler öner.', studentRole: 'some / any kullanarak masada ne olduğunu sor ve sağlıklı kahvaltı seç.', starters: ['Is there any strawberry jam?', 'Would you like some pancakes?', 'I prefer nutritious food to junk food.'], questions: ['What is in a traditional Turkish breakfast?', 'Are there any bagels left?'] },
    { id: 'g6-u3-r1', unitId: 'g6-u3', emoji: '🏙️', title: 'Şehir mi Köy mü? Münazara', teacherRole: 'Büyük şehri savunuyorsun: "Downtown has malls and cinemas!"', studentRole: 'Köy/kasaba hayatını savun (veya tam tersi!). En az 3 Comparative cümlesi kullan.', starters: ['Countryside is more peaceful than downtown.', 'Fresh air is better than traffic jams.', 'The city is busier and noisier.'], questions: ['Which one is cheaper to live in?', 'Are skyscrapers better than garden houses?'] },
    { id: 'g6-u4-r1', unitId: 'g6-u4', emoji: '🎢', title: 'Lunaparkta Bilet Tartışması', teacherRole: 'Hız treninden biraz korkan arkadaşsın: "I think roller coasters are frightening!"', studentRole: 'Katıl veya katılma ("I agree / I disagree") ve 2 oyuncak için kendi fikrini savun.', starters: ['I disagree with you! Roller coasters are thrilling!', 'I think the Ferris wheel is relaxing.', 'I feel energetic on sunny days.'], questions: ['Which ride do you think is dull?', 'How do you feel on stormy days?'] },
    { id: 'g6-u5-r1', unitId: 'g6-u5', emoji: '🏗️', title: 'Ünlü Meslekler Röportajı', teacherRole: 'Bir mimar, terzi veya tamirci seç; öğrencinin sorularını yanıtla.', studentRole: '"Where were you born? What do you do?" sorularıyla röportaj yap, sonra roller değişsin.', starters: ['An architect designs buildings.', 'He was born in 1995 in Ankara.', 'A mechanic repairs cars.'], questions: ['Were you good at drawing at school?', 'What does a lawyer do?'] },
    { id: 'g6-u6-r1', unitId: 'g6-u6', emoji: '🏖️', title: 'Tatil Dönüşü Sohbeti', teacherRole: 'Tatilden dönen arkadaşını merakla sorgula: "Where did you go? Did you swim?"', studentRole: 'Past Simple (V2 ve didn\'t+V1) kullanarak geçen tatilinden 4 anı anlat.', starters: ['We went to the seaside last summer.', 'We stayed in a tent and picked fruit.', 'I didn\'t try skiing because it was hot.'], questions: ['Did you visit any ancient cities?', 'What was the best part of your holiday?'] },
    { id: 'g6-u7-r1', unitId: 'g6-u7', emoji: '♻️', title: 'Okul Eko-Kulübü Toplantısı', teacherRole: 'Okul müdürüsün. Okulda enerji ve su tasarrufu için öğrencilerden somut öneriler bekliyorsun.', studentRole: 'Eko-kulüp sözcüsüsün. should / shouldn\'t ile 4 çevre önerisi sun.', starters: ['We should recycle paper and plastic.', 'We should unplug smart boards after class.', 'We shouldn\'t waste water in the washrooms.'], questions: ['How can we reduce air pollution?', 'Did you borrow a science book about nature?'] },
    { id: 'g6-u8-r1', unitId: 'g6-u8', emoji: '🗳️', title: 'Sınıf Başkanlığı Aday Konuşması', teacherRole: 'Sınıf seçmenisin! Adayın konuşmasını dinle ve "Why should we vote for you?" diye sor.', studentRole: 'Adaysın! Kendi özelliklerini ve seçim vaatlerini 4 cümlede sun.', starters: ['Vote for me because I am fair and honest!', 'A good president should respect equal rights.', 'Put your paper into the ballot box!'], questions: ['What will you improve in our classroom?', 'Will you listen to everyone\'s ideas?'] }
  ],
  spinnerPrompts: [
    '🗓️ Doğum gününü ve bugünün tarihini İngilizce tam olarak oku!',
    '🥐 Sağlıklı (nutritious) bir kahvaltıda olması gereken 3 yiyeceği "some" ile söyle!',
    '🏙️ Yaşadığın şehirle sakin bir köyü 2 Comparative cümlesiyle karşılaştır!',
    '🎢 Lunaparktaki 2 oyuncak hakkındaki fikrini "I think..." ile söyle!',
    '🔧 3 meslek seç ve ne yaptıklarını 1\'er cümlede açıkla (architect, tailor, mechanic)!',
    '🏖️ Geçen tatilinde yaptığın 2 şeyi (V2) ve yapmadığın 1 şeyi (didn\'t + V1) anlat!',
    '♻️ Gezegenimizi korumak için 2 "should" ve 1 "shouldn\'t" kuralı söyle!',
    '🗳️ İyi bir sınıf başkanının sahip olması gereken 3 özelliği söyle ("should be...")!',
    '📖 "borrow" ile "lend" arasındaki farkı 2 örnek cümleyle açıkla!',
    '🌩️ Fırtınalı veya güneşli bir günde nasıl hissedersin ("I feel...")?',
    '👶 Kendinin ve ailenden 1 kişinin doğum yerini/yılını "was born" ile söyle!',
    '🔄 5 düzensiz fiilin geçmiş halini hızlıca say: go, see, swim, eat, take!'
  ]
};
