/**
 * Öğretmen Alanı — 8. Sınıf LGS (Ortaokul İleri · B1)
 * MEB Resmi 8. Sınıf LGS Müfredatı — 10 Ünitenin Tamamı (Sınav Odaklı & Birebir İletişimsel)
 * 10 Ünite · 80 Hedef Kelime · 30 Cümle Tahtası · 30 Alıştırma · 10 Rol Yapma · 12 Konuşma Çarkı
 */

export const GRADE_8_DATA = {
  id: 'grade-8',
  gradeNum: 8,
  shortLabel: '8. Sınıf (LGS)',
  title: '8. Sınıf · LGS Hazırlık (B1)',
  cefr: 'B1',
  mebProgram: 'MEB Resmi 8. Sınıf LGS Müfredatı (10 Ünite Tam Kapsam)',
  subtitle: 'LGS 10 Ünitesinin tamamı: Friendship, Teen Life, In the Kitchen, On the Phone, The Internet, Adventures, Tourism, Chores, Science ve Natural Forces',
  colorClass: 'level-C1',
  units: [
    {
      id: 'g8-u1',
      number: 1,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 1',
      title: 'Friendship',
      trTitle: 'Arkadaşlık, Davetler & Mazeretler',
      emoji: '🤝',
      objectives: [
        'Davet ve öneri kalıplarını fiil ekleriyle hatasız kurma (Would you like to V1 · How about V-ing · Shall we V1)',
        'Kabul etme (Count me in!, Sounds awesome!), kibar reddetme ve mazeret sunma (make an excuse)',
        'LGS Friendship çekirdek phrasal verb ve sıfatlarını bağlamda tanıma (count on, back up, get on well, laid-back, sneaky)'
      ],
      warmup: '"Sence gerçek bir arkadaşta (true friend) mutlaka bulunması gereken 3 özellik nedir? Arkadaşını desteklemek İngilizce nasıl söylenir?"',
      teachingGuide: {
        summary: 'LGS\'de her yıl en az 1–2 sorusu kesin çıkan 1. Ünite! Öğrencinin hem **davet/kabul/red diyaloglarını** hem de LGS\'nin meşhur **eş anlamlı arkadaşlık ifadelerini** (count on = trust = rely on; back up = support; buddy = mate = pal) eksiksiz bilmesi gerekir.',
        keyPoints: [
          '3 Öneri Kalıbı & Fiil Farkı: "Would you like + TO V1?" · "How about / What about + V-ING?" · "Shall we / Why don\'t we / Let\'s + V1 (yalın)!"',
          'LGS Eş Anlamlı Zincirleri: count on = rely on = trust (güvenmek) · back up = support (desteklemek) · get on well with = have a good relationship (iyi anlaşmak) · have lots of things in common (ortak yönleri olmak).',
          'Kabul kalıpları: "Sure, that sounds awesome!", "I\'d love to!", "Count me in!", "Why not?" (Dikkat: "Why not?" OLUMLU kabuldür!).',
          'Red + Mazeret: "I\'d love to, but I have to visit my relatives." / "Sorry, I\'m stuffed (tokum) / busy."'
        ],
        commonMistakes: [
          { wrong: 'How about to go to a concert?', right: 'How about going to a concert?', why: '"How about / What about" sonrası fiil daima "-ing" alır!' },
          { wrong: '"Why not?" sorusunu reddetme sanmak', right: '"Why not?" = "Neden olmasın? (Tabii ki!)"', why: 'LGS diyalog sorularının en meşhur çeldiricisidir; "Why not?" kesin KABUL ifadesidir!' }
        ],
        ccq: [
          { q: 'Biri davetine "Why not? Count me in!" dediyse kabul mü etti, red mi?', a: 'Kabul etti!' },
          { q: '"trust" ve "support" kelimelerinin LGS phrasal verb karşılıkları nelerdir?', a: 'count on (trust) · back up (support)!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 3 kutu aç: [KABUL: Sure, Why not, Count me in] · [RED: I\'m sorry, I can\'t] · [MAZERET: because I have to...].',
          challenge: 'Öğrenci 1 davet mektubu okusun; "sender, receiver, event, date, deadline" 5\'lisini 20 saniyede çıkarsın (LGS davetiye sorusu tekniği!).'
        },
        homework: 'Arkadaşına hafta sonu için bir davet mesajı yaz + arkadaşının kabul ve kibar red+mazeret cevaplarını ekle.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: LGS Davet Kalıpları & Eş Anlamlılar',
        formulas: [
          { pattern: 'Would you like + TO V1? / How about + V-ing?', example: 'Would you like to join us? / How about cycling?', tr: 'Bize katılmak ister misin? / Bisiklet sürmeye ne dersin?' },
          { pattern: 'count on = trust · back up = support', example: 'True friends always back each other up.', tr: 'Gerçek arkadaşlar her zaman birbirini destekler.' },
          { pattern: 'Kabul: Why not? · Count me in! · Sounds great!', example: 'I\'d love to, but I must finish my project.', tr: 'Çok isterim ama projemi bitirmeliyim.' }
        ],
        tip: 'LGS Püf Noktası: "Why not?" ve "I can\'t refuse that!" ifadeleri içinde olumsuzluk eki taşısa da OLUMLU KABUL anlamındadır!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Gerçek Arkadaş Isınması', teacherAction: 'İyi ve kötü arkadaş özelliklerini sor.', studentAction: '3 olumlu, 2 olumsuz sıfat sayar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 LGS Friendship kalıbını Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: LGS Eş Anlamlılar & Davet', teacherAction: '3 öneri kalıbını ve "Why not?" tuzağını tahtada anlat.', studentAction: 'Her kalıpla 1 davet + 1 mazeret kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'LGS tarzı diyalog sorularını çözer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Davet & Mazeret Rol Yapma', teacherAction: '2 davet yap; birini kabul etsin, diğerini mazeretle reddetsin.', studentAction: 'Doğal LGS kalıplarıyla yanıtlar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g8-u2',
      number: 2,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 2',
      title: 'Teen Life',
      trTitle: 'Gençlik Yaşamı, Rutinler & Tercihler',
      emoji: '🎧',
      objectives: [
        'Gençlerin günlük rutinleri, müzik/kitap/kamp tercihlerini anlatma (be fond of, be keen on, be crazy about, can\'t stand)',
        'Görüş bildiren güçlü LGS sıfatlarını ayırt etme (terrific, impressive, trendy vs. ridiculous, unbearable, snob)',
        '"prefer A to B" ile sıklık zarflarını gençlik anketlerinde ve grafik sorularında yorumlama'
      ],
      warmup: '"Ne tür müzik ve kitapları seversin? Hiç katlanamadığın (can\'t stand) bir şey var mı?"',
      teachingGuide: {
        summary: 'LGS 2. Ünite, öğrencilerin **beğeni/nefret yoğunluklarını** ölçen anket ve grafik sorularıyla meşhurdur! "terrific" (harika) ile "terrible" (berbat) kelimelerini karıştırmamak LGS\'de altın değerindedir.',
        keyPoints: [
          'Güçlü beğeni kalıpları (+ V-ing / isim): be crazy about (bayılmak), be fond of (düşkün olmak), be keen on (meraklı olmak), be into (ilgili olmak).',
          'Güçlü nefret: can\'t stand (katlanamamak), find ... unbearable (dayanılmaz bulmak), find ... ridiculous (saçma bulmak).',
          'EN BÜYÜK LGS TUZAĞI: "terrific" = HARİKA/MÜTHİŞ (olumlu!) · "terrible" = BERBAT/KORKUNÇ (olumsuz!).',
          'Grafik/Anket okuma: "half of the teens" (%50), "most of them", "nearly a quarter" (%25), "more popular than".'
        ],
        commonMistakes: [
          { wrong: '"terrific" kelimesini "korkunç/berbat" sanmak', right: 'terrific = harika / muhteşem (great / awesome)!', why: 'Türk öğrenciler "terrible" ile karıştırıp LGS\'de tam tersi şıkkı işaretleyebiliyor!' },
          { wrong: 'I am keen on listen to jazz.', right: 'I am keen on listening to jazz.', why: '"on / of / about" edatlarından sonra gelen fiil daima "-ing" alır!' }
        ],
        ccq: [
          { q: '"I think jazz music is terrific!" diyen bir genç caz müziği seviyor mu, nefret mi ediyor?', a: 'Çok seviyor! (terrific = harika!)' },
          { q: '"be fond of", "be keen on" ve "be into" ifadeleri ne anlama gelir?', a: 'Bir şeye çok meraklı / düşkün / ilgili olmak!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada Olumlu (👍 terrific, impressive, harmonic, trendy) vs. Olumsuz (👎 unbearable, ridiculous, snob) sıfat tablosu aç.',
          challenge: 'Öğrenci kendi müzik/kitap/aktivite tercihlerini "be keen on", "prefer ... to" ve "can\'t stand" ile 4 cümlede anlatsın.'
        },
        homework: 'Kendi "Teen Life" profilini yaz: 2 "keen on / fond of", 1 "prefer ... to", 1 "can\'t stand" ve 2 güçlü sıfat kullan.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Keen on · Can\'t stand · Terrific vs. Terrible',
        formulas: [
          { pattern: 'be keen on / fond of / crazy about + V-ing', example: 'I am really keen on camping and roasting marshmallows.', tr: 'Kamp yapmaya ve marşmelov kızartmaya çok meraklıyım.' },
          { pattern: 'can\'t stand + V-ing / isim', example: 'He can\'t stand listening to heavy metal; he finds it unbearable.', tr: 'Heavy metal dinlemeye katlanamaz; dayanılmaz bulur.' },
          { pattern: 'terrific (👍 harika) ≠ terrible (👎 berbat)', example: 'The concert was terrific and impressive!', tr: 'Konser harika ve etkileyiciydi!' }
        ],
        tip: 'Edat (of, on, about, into) gördüğün yerde fiile "-ing" ekle!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Müzik & Kitap Isınması', teacherAction: 'Sevdiği ve katlanamadığı müzik/kitap türlerini sor.', studentAction: 'Tercihlerini söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 LGS Teen Life sıfat ve kalıbını Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Bağlamda Kelime çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Terrific Tuzağı & Kalıplar', teacherAction: 'Olumlu/olumsuz LGS sıfatlarını ve edat+V-ing kuralını anlat.', studentAction: '4 kalıpla kendi cümlesini üretir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Teen Life LGS sorularını çözer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Gençlik Anketi Rol Yapma', teacherAction: 'Anketör ol, öğrencinin alışkanlıklarını kaydet.', studentAction: 'Nedenleriyle yanıtlar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g8-u3',
      number: 3,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 3',
      title: 'In the Kitchen',
      trTitle: 'Mutfakta, Pişirme Yöntemleri & Süreç',
      emoji: '🍳',
      objectives: [
        'Mutfak hazırlık fiillerini ve pişirme yöntemlerini eksiksiz ayırt etme (peel, chop, dice, grate, knead, mash, preheat, sprinkle, steam, bake, grill, fry)',
        'Sıralama bağlaçlarıyla (First, Second, Next, Then, After that, Finally) adım adım yemek tarifi anlatma',
        'Malzemeler (ingredients), tat sıfatları (spicy, sour, greasy, salty, sweet) ve mutfak gereçlerini bağlamda kullanma'
      ],
      warmup: '"En iyi yapabildiğin yiyecek veya atıştırmalık ne? 4 adımda (First, Second, Then, Finally) nasıl hazırlarsın?"',
      teachingGuide: {
        summary: 'LGS 3. Ünite tamamen **görsel fiil bilgisi ve adım sıralaması** üzerine kuruludur! Öğrenci "dice" (küp küp doğramak), "knead" (yoğurmak), "drain" (süzmek), "sprinkle" (serpmek) gibi kilit fiilleri net ayırt ettiğinde tüm soruları 15 saniyede çözer.',
        keyPoints: [
          'Kesme/Hazırlama fiilleri: peel (soymak), slice (dilimlemek), chop (doğramak), dice (küp küp kesmek), grate (rendelemek), mash (ezmek), whisk (çırpmak), knead (hamur yoğurmak), drain (makarnayı süzmek), sprinkle (tuz/baharat serpmek).',
          'Pişirme yöntemleri: boil (haşlamak), fry (yağda kızartmak), bake (fırında kek/ekmek), roast (fırında et/tavuk), grill (ızgara), steam (buharda pişirmek).',
          'Sıralama bağlaçları: First (İlk olarak) → Second → Next → Then → After that → Finally (Son olarak).',
          'Tatlar: spicy (baharatlı/acılı), sour (ekşi), sweet (tatlı), salty (tuzlu), bitter (acı — kahve/bitter), greasy (yağlı).'
        ],
        commonMistakes: [
          { wrong: '"bake" ile "boil" fiillerini karıştırmak', right: 'bake = fırında (oven) pişirmek · boil = kaynar suda haşlamak!', why: 'LGS görsel sorularında fırın → bake, tencere/su → boil!' },
          { wrong: '"bitter" yerine acı biber için "bitter" demek', right: 'Biber acısı = spicy / hot · Kahve/çikolata acısı = bitter!', why: 'Türkçede ikisi de "acı"dır ama İngilizcede net ayrılır.' }
        ],
        ccq: [
          { q: 'Makarnanın suyunu süzmek hangi fiildir: "drain" mi, "knead" mi?', a: 'drain! (knead = hamur yoğurmak)' },
          { q: 'Peyniri rendelemek hangi fiildir?', a: 'grate!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 3 grup aç: [Hazırlık: peel/dice/knead] · [Pişirme: boil/bake/steam] · [Sıra: First → Finally].',
          challenge: 'Öğrenci menemen veya omlet tarifini 5 İngilizce adımla (en az 5 mutfak fiili kullanarak) anlatsın!'
        },
        homework: 'Sevdiğin bir yemeğin "Ingredients" (malzemeler) listesini ve 5 adımlı ("First ... Finally") İngilizce tarifini yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Sıralama Bağlaçları & LGS Mutfak Fiilleri',
        formulas: [
          { pattern: 'First, ... Second, ... Next, ... Then, ... Finally, ...', example: 'First, preheat the oven. Then, knead the dough.', tr: 'Önce fırını önceden ısıt. Sonra hamuru yoğur.' },
          { pattern: 'peel · dice · grate · whisk · drain · sprinkle', example: 'Drain the pasta and sprinkle some grated cheese on top.', tr: 'Makarnayı süz ve üstüne biraz rendelenmiş peynir serp.' },
          { pattern: 'boil (su) · bake (fırın) · steam (buhar) · grill (ızgara)', example: 'Steaming vegetables is healthier than frying them.', tr: 'Sebzeleri buharda pişirmek kızartmaktan daha sağlıklıdır.' }
        ],
        tip: 'LGS\'de en sık karıştırılan 4 fiili özellikle test et: dice, grate, knead, drain!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Şef Isınması', teacherAction: 'En sevdiği yemeğin pişirme yöntemini ve tadını sor.', studentAction: 'Tat ve yöntem sıfatlarını söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 kritik LGS mutfak fiilini Kelime Stüdyosunda çalış.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: 5 Adımlı Tarif', teacherAction: 'Sıralama bağlaçlarını ve spicy/bitter farkını tahtada anlat.', studentAction: 'Karışık 4 tarifi doğru sıraya dizer.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Tarif adımlarını kurar.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Yemek Programı Rol Yapma', teacherAction: 'Sunucu ol, şef öğrenci canlı yayında 4 adımlı tarif anlatsın.', studentAction: 'First → Finally ile sunar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g8-u4',
      number: 4,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 4',
      title: 'On the Phone',
      trTitle: 'Telefonda İletişim, Mesaj & Anlık Kararlar',
      emoji: '📞',
      objectives: [
        'Resmi ve günlük telefon görüşmesi kalıplarını eksiksiz kullanma (Hold on a minute, I\'ll put you through, He isn\'t available, Leave a message)',
        'Anlık kararlar ve sözler için "will (\'ll)" kullanma ("I\'ll call him back later", "I\'ll get it!")',
        'İletişim yollarını ve telefon sorunlarını ifade etme (bad line, engaged, dial, keep in touch, text message)'
      ],
      warmup: '"Birini aradın ama telefona kardeşi açtı ve arkadaşın şu an müsait değil. İngilizce nasıl mesaj bırakırsın?"',
      teachingGuide: {
        summary: 'LGS 4. Ünite tamamen **telefon diyalog tamamlama** soruları üzerine kuruludur! "put someone through" (bağlamak), "engaged" (meşgul — nişanlı değil!), "available" (müsait) ve "bad line" (hat bozuk) kalıpları ezbere bilinmelidir.',
        keyPoints: [
          'Telefonda kendini tanıtma: "Hello, this is Emre calling." ("I am Emre" yerine telefonda "This is..." kullanılır!).',
          'Bağlama & Bekletme: "Hold on a moment, please." / "Hang on a second, I\'ll put you through."',
          'Müsait değilse: "I\'m afraid he is not available / He has gone out / The line is engaged."',
          'Mesaj alma & bırakma: "Would you like to leave a message?" → "Yes, could you tell him to call me back?"'
        ],
        commonMistakes: [
          { wrong: 'Hello, I am Selin speaking.', right: 'Hello, this is Selin speaking.', why: 'Telefonda karşı taraf sizi görmediği için "This is [Ad]" kalıbı kullanılır.' },
          { wrong: '"The line is engaged" = Hat boş sanmak', right: 'engaged = busy (hat MEŞGUL)!', why: 'Telefon bağlamında "engaged" = "busy" (meşgul) demektir!' }
        ],
        ccq: [
          { q: 'Sekreter "Hold on, I\'ll put you through" dediyse ne yapacak?', a: 'Sizi istediğiniz kişiye bağlayacak!' },
          { q: 'Ses kesik kesik geliyorsa hangi ifadeyi kullanırsın: "bad line" mı, "keep in touch" mı?', a: 'It is a bad line! I can\'t hear you well.' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 4 adımlı Telefon Akışı çiz: [Açılış → İsteme → Bekletme/Müsait Değil → Mesaj Bırakma].',
          challenge: 'Öğrenci müşteri hizmetlerini (call center) arayıp bozuk bir ürün hakkında şikâyet bildirsin (LGS call center diyaloğu!).'
        },
        homework: '6 satırlık gerçekçi bir telefon diyaloğu yaz: arayan kişi, müsait olmama durumu, mesaj bırakma ve geri arama sözü ("I\'ll tell him...") içersin.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Telefon Kalıpları & Anlık Karar (will)',
        formulas: [
          { pattern: 'Hold on / Hang on · I\'ll put you through', example: 'Hold on a minute, please. I\'ll get him.', tr: 'Bir dakika bekleyin lütfen. Onu çağıracağım.' },
          { pattern: 'not available · engaged (busy) · bad line', example: 'I\'m sorry, she isn\'t available right now.', tr: 'Üzgünüm, şu an müsait değil.' },
          { pattern: 'leave a message / call back / keep in touch', example: 'Could you ask him to call me back as soon as possible?', tr: 'Ona beni en kısa sürede geri aramasını söyler misiniz?' }
        ],
        tip: 'LGS Eş Anlamlıları: hold on = hang on = wait · available = free · engaged = busy · get back = call back!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Telefon Çalıyor Isınması', teacherAction: '"Ring ring!" diyerek hayali telefonu açtır.', studentAction: 'Telefonda kendini İngilizce tanıtır.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 LGS telefon & iletişim kalıbını Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Telefon Diyalog Şeması', teacherAction: 'put through / engaged / available kalıplarını şemayla anlat.', studentAction: 'Boşluklu telefon diyaloğunu tamamlar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Telefon cümlelerini sıraya dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Çağrı Merkezi Rol Yapma', teacherAction: 'Müsait olmayan arkadaşın abisi/sekreteri ol.', studentAction: 'Kibarca mesaj bırakır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g8-u5',
      number: 5,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 5',
      title: 'The Internet',
      trTitle: 'İnternet Alışkanlıkları & Dijital Güvenlik',
      emoji: '🌐',
      objectives: [
        'İnternet işlem fiillerini ve dijital kavramları kullanma (upload, download, attach, confirm, log in, sign up, account, attachment, browser)',
        'İnternet güvenliği kurallarını ve açıklama isteme kalıplarını ("What do you mean?", "In other words...") kullanma',
        'Bağlaçları (and, but, because, so) dijital alışkanlık cümlelerinde doğru seçme'
      ],
      warmup: '"Günde kaç saat internette vakit geçiriyorsun? Güvenli bir şifre (strong password) oluşturmak için hangi 2 kurala uymalıyız?"',
      teachingGuide: {
        summary: 'LGS 5. Ünite hem günlük teknoloji terimlerini (**upload/download, attach, confirm, connection sign**) hem de **dijital güvenlik** ("never share personal info", "refuse unknown friend requests") ve **açıklama isteme ("What do you mean?")** kalıplarını test eder.',
        keyPoints: [
          'Zıt çiftler: upload (internete yüklemek) ↔ download (bilgisayara indirmek) · log in / sign in (giriş yapmak) ↔ log out (çıkış yapmak) · online ↔ offline.',
          'E-posta & Hesap fiilleri: attach a file (dosya eklemek — attachment = ek dosya), confirm a password/account (onaylamak), register / sign up (kayıt olmak).',
          'Açıklama isteme (LGS favorisi!): "What do you mean?" (Ne demek istiyorsun?) · "Can you explain what it means?" → "I mean..." (Demek istediğim...).',
          'İnternet güvenliği: Never share your address/password with strangers, avoid clicking suspicious links, use antivirus software.'
        ],
        commonMistakes: [
          { wrong: '"upload" ile "download" yönünü karıştırmak', right: 'upload (UP = yukarı/buluta yükle) · download (DOWN = aşağı/cihazına indir)!', why: 'UP (yukarı) ve DOWN (aşağı) ipucuyla bir daha asla karışmaz!' },
          { wrong: 'I can\'t access the web because my internet is properly.', right: 'My internet isn\'t working properly / The connection is broken.', why: '"properly" = düzgün bir şekilde; sorun varsa "not working properly" denir.' }
        ],
        ccq: [
          { q: 'Telefonundan buluta fotoğraf yüklerken "upload" mı yaparsın, "download" mu?', a: 'upload! (UP = yukarı yükle)' },
          { q: 'E-postaya bir PDF dosyası eklemek hangi fiildir?', a: 'attach (a file)!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada simge-kelime eşleştirmesi yap: ⬆️ upload · ⬇️ download · 📎 attach · 🔒 confirm password.',
          challenge: 'Öğrenci internet bağımlısı bir arkadaşına "What do you mean?" diyaloglu 3 güvenlik ve denge tavsiyesi versin.'
        },
        homework: 'Kendi internet kullanım alışkanlıklarını ve 3 dijital güvenlik kuralını 6 cümlede yaz (upload, attach, confirm, because, so kullan).'
      },
      grammarBoard: {
        title: 'Tahta Özeti: İnternet Fiilleri & What do you mean?',
        formulas: [
          { pattern: 'upload (⬆️ yükle) ↔ download (⬇️ indir)', example: 'I uploaded my homework and attached a PDF file.', tr: 'Ödevimi yükledim ve bir PDF dosyası ekledim.' },
          { pattern: 'What do you mean? → I mean ...', example: 'The connection isn\'t working properly. — What do you mean?', tr: 'Bağlantı düzgün çalışmıyor. — Ne demek istiyorsun?' },
          { pattern: 'confirm · register · personal info · stranger', example: 'Never share your password with strangers online.', tr: 'Çevrimiçi yabancılarla asla şifreni paylaşma.' }
        ],
        tip: 'Simgelerle kodla: ⬆️ UP-load · ⬇️ DOWN-load · 📎 ATTACH!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Dijital Güvenlik Isınması', teacherAction: 'İnterneti en çok hangi amaçla kullandığını sor.', studentAction: '2 kullanım amacı ve 1 güvenlik kuralı söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 LGS İnternet terimini Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Eşleştirme yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Simgeler & What do you mean?', teacherAction: 'upload/download/attach ve açıklama isteme diyaloglarını anlat.', studentAction: '2 teknik soruna "I mean..." ile açıklama getirir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Dijital alışkanlık cümleleri dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Teknoloji Desteği Rol Yapma', teacherAction: 'Dosya ekleyemeyen büyükanne/büyükbaba ol.', studentAction: 'Adım adım "log in, attach, confirm" öğretir.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g8-u6',
      number: 6,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 6',
      title: 'Adventures',
      trTitle: 'Maceralar, Ekstrem Sporlar & Tercihler',
      emoji: '🪂',
      objectives: [
        'Ekstrem sporları, ekipmanları ve sıfatları tanıma (paragliding, caving, kayaking, rafting, bungee jumping, challenging, fascinating, risky, adrenaline seeker)',
        '"would rather V1 than V1" ile "prefer V-ing to V-ing" farkını eksiksiz uygulama',
        'Ekstrem sporları Comparatives ile neden belirterek karşılaştırma'
      ],
      warmup: '"Yamaç paraşütü (paragliding) mü yoksa mağara keşfi (caving) mi? Kendini bir adrenalin tutkunu (adrenaline seeker) olarak görür müsün?"',
      teachingGuide: {
        summary: 'LGS 6. Ünitenin 1 numaralı sınav kalıbı **"would rather V1 THAN V1"** ile 2. ünitedeki **"prefer V-ing TO V-ing"** karşılaştırmasıdır! Bu iki yapıyı yan yana tahtada göstermek LGS\'de 1 neti garanti eder.',
        keyPoints: [
          'WOULD RATHER kalıbı: Fiiller YALIN (V1) gelir ve arada THAN bulunur → "I would rather GO rafting THAN TRY bungee jumping."',
          'PREFER kalıbı: Fiiller -ING alır ve arada TO bulunur → "I prefer GOING rafting TO TRYING bungee jumping."',
          'Olumsuz "would rather": "I would rather NOT try caving" ("don\'t would rather" DENMEZ!).',
          'LGS sıfatları: challenging (zorlayıcı), fascinating (büyüleyici), amusing, risky (riskli), safer (daha güvenli), more entertaining.'
        ],
        commonMistakes: [
          { wrong: 'I would rather going rafting to caving.', right: 'I would rather go rafting than go caving.', why: '"would rather" → yalın fiil (V1) + THAN! ("-ing" ve "to" sadece "prefer" içindir!)' },
          { wrong: 'I don\'t would rather jump from a plane.', right: 'I would rather not jump from a plane.', why: '"would rather" olumsuz yapılırken "not" doğrudan "rather"dan sonra gelir.' }
        ],
        ccq: [
          { q: 'Boşlukları doldur: "I prefer kayaking ___ rafting" vs. "I would rather go kayaking ___ go rafting".', a: 'Birincisi TO · İkincisi THAN!' },
          { q: '"challenging" sıfatı kolay mı demek, zorlayıcı mı?', a: 'Zorlayıcı (ama heyecan verici)!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada "2 Sütun" aç: Sol = [PREFER + V-ing + TO + V-ing] · Sağ = [WOULD RATHER + V1 + THAN + V1].',
          challenge: 'Öğrenci aynı tercihi hem "prefer" hem "would rather" ile iki farklı cümlede söylesin ve Comparative ile neden versin!'
        },
        homework: '3 ekstrem spor seç; her biri için 1 "would rather ... than", 1 "prefer ... to" ve 1 Comparative cümlesi yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Would Rather (V1 + THAN) vs. Prefer (V-ing + TO)',
        formulas: [
          { pattern: 'would rather + V1 + THAN + V1', example: 'I would rather try paragliding than go caving.', tr: 'Yamaç paraşütü denemeyi mağara keşfine tercih ederim.' },
          { pattern: 'prefer + V-ing + TO + V-ing', example: 'I prefer trying paragliding to going caving.', tr: 'Yamaç paraşütü denemeyi mağara keşfine tercih ederim.' },
          { pattern: 'because + Comparative (more challenging / safer)', example: 'Rafting is more exciting and challenging than cycling.', tr: 'Rafting bisiklet sürmekten daha heyecanlı ve zorlayıcıdır.' }
        ],
        tip: 'LGS Altın Eşleşmesi: prefer → -ing + TO · would rather → V1 + THAN!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Adrenalin Ölçer Isınması', teacherAction: '3 ekstrem sporu 1–10 arası cesaret puanıyla oylat.', studentAction: 'Nedenlerini İngilizce söyler.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 ekstrem spor & sıfat kelimesini Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: '2 Sütun Tahtası: prefer vs. would rather', teacherAction: 'İki tercih kalıbını yan yana tahtada karşılaştır.', studentAction: 'Aynı cümleyi iki forma da dönüştürür.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Macera cümlelerini dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Macera Kampı Seçimi', teacherAction: 'Kamp rehberi olarak 2 paket sun, öğrenci tercihini savunsun.', studentAction: 'would rather ve Comparative kullanır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g8-u7',
      number: 7,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 7',
      title: 'Tourism',
      trTitle: 'Turizm, Tatil Türleri & Deneyimler (Present Perfect)',
      emoji: '✈️',
      objectives: [
        'Tatil ve turizm kavramlarını tanıma (accommodation, all-inclusive, historic, ancient, rural, urban, climate, cuisine, souvenir)',
        '**Present Perfect Tense (Have you ever + V3?)** ile hayat deneyimlerini sorma ve anlatma',
        'Present Perfect ("Have you ever been...?") ile Simple Past ("When did you go...?") zaman farkını kavrama'
      ],
      warmup: '"Türkiye\'de veya dünyada gördüğün en büyüleyici tarihî yer neresi? Hiç sıcak hava balonuna bindin mi? (Have you ever...?)"',
      teachingGuide: {
        summary: 'LGS 7. Ünite, öğrencilerin 8. sınıfta ilk kez karşılaştığı **Present Perfect Tense (have/has + V3)** yapısını seyahat deneyimleri üzerinden öğretir. Özellikle **"been to" (gidip döndü)** ile **zaman belirtildiğinde Past Simple\'a geçilmesi** kilit noktadır.',
        keyPoints: [
          'Deneyim sorusu: "Have you EVER + V3?" (Hayatında hiç ... yaptın mı?) → "Yes, I have been to Cappadocia twice." / "No, I have NEVER tried scuba diving."',
          'Zaman kuralı: Belirli bir geçmiş zaman (last year, in 2023, yesterday) YOKSA → Present Perfect ("I have visited Ephesus"). Zaman VARSA → Simple Past ("I visited Ephesus in 2024")!',
          'Turizm 5\'lisi (LGS broşür soruları!): Location (konum), Climate (iklim), Accommodation (konaklama — all-inclusive hotel / bed and breakfast), Cuisine (yerel mutfak), Attractions (gezilecek yerler).',
          'Sıfatlar: historic / ancient (tarihî), breathtaking / magnificent (nefes kesici), urban (kentsel) ↔ rural (kırsal).'
        ],
        commonMistakes: [
          { wrong: 'I have visited Antalya last summer.', right: 'I visited Antalya last summer.', why: '"last summer" gibi kesin geçmiş zaman varsa Present Perfect değil Simple Past (visited) kullanılır!' },
          { wrong: 'Have you ever went to Rome?', right: 'Have you ever been to Rome?', why: 'Present Perfect\'te 3. hal (V3) kullanılır; bir yere gidip gelmiş olmak "been to" ile söylenir!' }
        ],
        ccq: [
          { q: '"Hiç Kapadokya\'da bulundun mu?" → "Have you ever went" mi, "Have you ever been" mi?', a: 'Have you ever been to Cappadocia?' },
          { q: 'Bir otel broşüründe "all-inclusive" yazıyorsa bu hangi kategoriye girer: climate mı, accommodation mı?', a: 'Accommodation (konaklama)!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada Turizm Broşürü 5 kutusu çiz (Location · Climate · Accommodation · Cuisine · Attractions) ve 1 şehir doldur.',
          challenge: 'Öğrenci "Have you ever...?" ile başlayan 2 deneyimini, hemen ardından "When did you...?" detayıyla Past Simple\'a geçerek anlatsın!'
        },
        homework: 'Türkiye\'den bir turistik yer seç; Location, Climate, Accommodation, Cuisine ve Attractions başlıklarıyla mini İngilizce gezi rehberi yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Have you ever + V3? & Turizm Başlıkları',
        formulas: [
          { pattern: 'Have you ever + V3? (Hayatında hiç...?)', example: 'Have you ever been to Mardin? — Yes, I have!', tr: 'Hiç Mardin\'de bulundun mu? — Evet, bulundum!' },
          { pattern: 'I have never + V3 (Hiç yapmadım)', example: 'I have never tasted traditional Japanese cuisine.', tr: 'Geleneksel Japon mutfağını hiç tatmadım.' },
          { pattern: 'Kesin zaman varsa → Simple Past!', example: 'I have seen Troy. I went there two years ago.', tr: 'Truva\'yı gördüm. Oraya iki yıl önce gittim.' }
        ],
        tip: 'LGS Broşür Şifresi: Accommodation = Otel/Konaklama · Cuisine = Yemekler · Climate = İklim!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Have You Ever? Isınması', teacherAction: '3 hızlı "Have you ever...?" seyahat sorusu sor.', studentAction: '"Yes, I have / No, I haven\'t" diye yanıtlar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 LGS turizm terimini Kelime Stüdyosunda çalış.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Present Perfect vs. Past', teacherAction: 'Have you ever + V3 ve turizm broşürü 5\'lisini anlat.', studentAction: 'Seçtiği şehir için 5 kutuyu doldurur.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Deneyim cümlelerini kurar.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Seyahat Acentesi Rol Yapma', teacherAction: 'Tatil arayan müşteri ol; iklim, konaklama ve yemekleri sor.', studentAction: '1 destinasyonu LGS kavramlarıyla önerir.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g8-u8',
      number: 8,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 8',
      title: 'Chores',
      trTitle: 'Ev İşleri, Sorumluluklar & Zorunluluk',
      emoji: '🧹',
      objectives: [
        'Ev ve okul sorumluluklarını tanıma (load/empty the dishwasher, do the laundry, iron, vacuum, mop, dust the shelves, mow the lawn, take out the garbage)',
        'Sorumluluk ve zorunluluk kalıplarını kullanma (must / have to / has to · be responsible for + V-ing · be in charge of + V-ing)',
        'Okul/kütüphane kurallarını ve ev içi görev paylaşımını anlatma'
      ],
      warmup: '"Evde sana düşen sorumluluklar (chores) hangileri? En çok hangi ev işini yapmayı seviyorsun, hangisinden hoşlanmıyorsun?"',
      teachingGuide: {
        summary: 'LGS 8. Ünite görev paylaşımı tabloları ve okul kurallarıyla çok net soru üretir! **"be responsible for + V-ing"** ve **"be in charge of + V-ing"** (bir işten sorumlu olmak) kalıpları bu ünitenin yıldızıdır.',
        keyPoints: [
          'Sorumlu olmak (Eş anlamlı 2 LGS kalıbı!): "I am responsible FOR taking out the garbage." = "I am in charge OF taking out the garbage." (Her ikisinden sonra fiil "-ing" alır!).',
          'Zorunluluk: "I have to tidy my room" / "She has to do the laundry" (He/She → HAS to!). Olumsuzu "don\'t / doesn\'t have to" (zorunda değil, yasak değil!).',
          'İçten gelen zorunluluk / kural: "We must return books on time." · Yasak: "We mustn\'t disturb others."',
          'Mutfak/Ev çiftleri: load ↔ empty the dishwasher (bulaşık makinesini doldur/boşalt) · do the laundry (çamaşır) · mow the lawn (çimleri biçmek).'
        ],
        commonMistakes: [
          { wrong: 'My brother is in charge of dust the shelves.', right: 'My brother is in charge of dusting the shelves.', why: '"for" ve "of" edatlarından sonra gelen fiil daima "-ing" alır!' },
          { wrong: 'She have to set the table.', right: 'She has to set the table.', why: '"He / She / It" öznelerinde "have to" → "HAS to" olur!' }
        ],
        ccq: [
          { q: '"Çöpleri çıkarmaktan sorumluyum" cümlesinde "in charge ___" boşluğuna hangi edat gelir ve fiile ne eklenir?', a: 'of + taking out! ("in charge of taking out...")' },
          { q: '"mow the lawn" evin içinde mi yapılır, bahçede mi?', a: 'Bahçede! (Çimleri biçmek)' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada aile görev tablosu çiz (Mom · Dad · Me · Sibling) ve her birine 2 ev işi dağıt.',
          challenge: 'Öğrenci kendi evi için 4 kişilik adil bir görev paylaşımı ("is responsible for / is in charge of / has to") anlatsın.'
        },
        homework: 'Ailenin haftalık "Chores Chart" (ev işleri tablosu) listesini 6 cümlede yaz (have to, has to, responsible for, in charge of kullan).'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Responsible for · In charge of · Have/Has to',
        formulas: [
          { pattern: 'be responsible FOR + V-ing = be in charge OF + V-ing', example: 'I am in charge of emptying the dishwasher.', tr: 'Bulaşık makinesini boşaltmaktan ben sorumluyum.' },
          { pattern: 'I/We have to · He/She HAS to + V1', example: 'My dad has to mow the lawn on weekends.', tr: 'Babam hafta sonları çimleri biçmek zorunda.' },
          { pattern: 'must (kural) · mustn\'t (yasak)', example: 'Students must keep quiet and mustn\'t disturb others.', tr: 'Öğrenciler sessiz olmalı ve başkalarını rahatsız etmemelidir.' }
        ],
        tip: 'Edat eşleşmesini ezberle: responsible FOR · in charge OF → ikisi de + V-ing!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Ev İşleri Isınması', teacherAction: 'Evde en kolay ve en zor bulduğu görevi sor.', studentAction: 'Ev işlerini sıralar.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 LGS Chores fiil ve kalıbını Kelime Stüdyosunda çalış.', studentAction: 'Harf Atölyesi ve Bağlamda Kelime çözer.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Görev Tablosu & Kalıplar', teacherAction: 'responsible for / in charge of / has to kurallarını tahtada anlat.', studentAction: 'Aile görev tablosundan 4 cümle kurar.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Sorumluluk cümlelerini dizer.', launchTab: 'builder' },
        { time: '40–45 dk', stage: 'Aile Toplantısı Rol Yapma', teacherAction: 'Evde iş bölümü yapan ebeveyn ol, öğrenci görevleri adil dağıtsın.', studentAction: 'Her üyenin görevini açıklar.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g8-u9',
      number: 9,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 9',
      title: 'Science',
      trTitle: 'Bilim, Buluşlar & Laboratuvar Çalışmaları',
      emoji: '🔬',
      objectives: [
        'Bilimsel süreç ve buluş sözlüğünü kullanma (conduct an experiment, vaccinate, vaccine, cure, examine cells, microscope, high-tech, genius, explore)',
        'Geçmiş bilimsel başarıları (Simple Past) ile güncel laboratuvar çalışmalarını (Present Continuous — currently / these days) ayırma',
        'Bilim insanlarının hayatlarını ve buluşlarının insanlığa katkısını yorumlama'
      ],
      warmup: '"İnsanlık tarihini en çok değiştiren icat sence hangisi: elektrik, aşı (vaccine), pusula (compass) yoksa internet mi? Neden?"',
      teachingGuide: {
        summary: 'LGS 9. Ünite hem bilimsel icatları/keşifleri (Past Simple) hem de **şu sıralar devam eden bilimsel çalışmaları (Present Continuous: "currently / nowadays / at the moment")** birleştirir. "vaccine" (aşı), "cure" (tedavi) ve "conduct an experiment" (deney yapmak) banko LGS ifadeleridir.',
        keyPoints: [
          'Şu an / bu günlerde süren çalışmalar: "Scientists are currently working on a new vaccine." (currently / these days / nowadays → am/is/are + V-ing!).',
          'Geçmiş icat & keşif: "Louis Pasteur developed the rabies vaccine." / "Wilhelm Röntgen discovered X-rays."',
          'Kilit LGS bilim kalıpları: conduct / do an experiment (deney yapmak), examine cells under a microscope (hücre incelemek), operate a machine, find a cure for diseases (hastalıklara çare bulmak).',
          'Tekrar hatırlatma: invent (icat: compass, printing press, tyre) vs. discover (keşif: DNA structure, gravity, X-rays).'
        ],
        commonMistakes: [
          { wrong: 'Scientists are work on a new cure these days.', right: 'Scientists are working on a new cure these days.', why: '"these days / currently" ile Present Continuous (are + V-ing) kullanılır.' },
          { wrong: 'She made an experiment in the lab.', right: 'She conducted / did an experiment in the lab.', why: 'Deney yapmak = "conduct an experiment" veya "do an experiment" ("make" değil!).' }
        ],
        ccq: [
          { q: '"currently" veya "nowadays" kelimesini görünce hangi zamanı seçeriz: Past Simple mı, Present Continuous mu?', a: 'Present Continuous (am/is/are + V-ing)!' },
          { q: 'Hastalıktan korunmak için yapılan aşı İngilizce nedir?', a: 'Vaccine! (Fiili: vaccinate)' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada "Geçmiş Buluş (V2)" vs. "Günümüz Çalışması (is/are + V-ing)" 2 sütun aç.',
          challenge: 'Öğrenci kendi hayalindeki bir buluşu (ne işe yarar, hangi sorunu çözer?) 4 cümlede sunsun.'
        },
        homework: 'Tarihi değiştiren 2 buluşu (Past Simple) ve bugün bilim insanlarının üzerinde çalıştığı 2 alanı (Present Continuous: currently) yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Past Simple (Buluş) vs. Present Continuous (Currently)',
        formulas: [
          { pattern: 'Currently / These days + am/is/are + V-ing', example: 'Researchers are currently developing a bionic hand.', tr: 'Araştırmacılar şu sıralar biyonik bir el geliştiriyor.' },
          { pattern: 'conduct an experiment · examine under a microscope', example: 'The students are conducting an experiment in the lab.', tr: 'Öğrenciler laboratuvarda deney yapıyor.' },
          { pattern: 'invent (icat) · discover (keşif) · cure (tedavi)', example: 'Vaccines help prevent dangerous diseases.', tr: 'Aşılar tehlikeli hastalıkları önlemeye yardımcı olur.' }
        ],
        tip: 'LGS İpucu: "currently / right now / nowadays" = ŞİMDİKİ ZAMAN · "in 1928 / ago / first" = GEÇMİŞ ZAMAN!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'En Büyük İcat Tartışması', teacherAction: '4 icattan en önemlisini seçtirip nedenini sor.', studentAction: 'Kendi favori icadını savunur.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 LGS Bilim terimini Kelime Stüdyosunda çalış.', studentAction: 'Eşleştirme ve Hızlı Test yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Past vs. Currently', teacherAction: 'İki zamanın farkını ve conduct/vaccine kalıplarını anlat.', studentAction: '4 bilim cümlesinde doğru zamanı seçer.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'Bilim cümlelerini sıraya dizer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Bilim Fuarı Sunumu', teacherAction: 'Jüri üyesi ol, mucit öğrenci yeni projesini tanıtsın.', studentAction: 'currently + will ile projesini anlatır.', launchTab: 'speaking' }
      ]
    },
    {
      id: 'g8-u10',
      number: 10,
      mebTag: 'MEB 8. Sınıf · LGS Ünite 10',
      title: 'Natural Forces',
      trTitle: 'Doğal Güçler, Afetler & Önlemler',
      emoji: '🌋',
      objectives: [
        'Doğal afetleri ve çevre felaketlerini tam tanımlarıyla ayırt etme (earthquake, drought, flood, landslide, avalanche, tsunami, volcanic eruption, hurricane)',
        'Afet önlemleri ve gelecek tahminleri kurma (take precautions, rescue, suffer, water shortage, will / should)',
        'LGS Natural Forces haber metinlerini ve neden-sonuç sorularını çözme'
      ],
      warmup: '"Kuraklık (drought) ile sel (flood) arasındaki fark nedir? Depreme karşı önceden alabileceğimiz 2 önlem (precaution) ne olabilir?"',
      teachingGuide: {
        summary: 'LGS\'nin 10. ve son ünitesi olan **Natural Forces**, doğa olaylarını tanımlarıyla eşleştirme (örn. "no rain for a long time = drought", "snow falling down a mountain = avalanche") ve gelecek tahminleri ("There will be water shortages") üzerine kuruludur.',
        keyPoints: [
          '8 Temel Doğal Afet Tanımı: earthquake (deprem — ground shakes), flood (sel — too much water), drought (kuraklık — no rain for a long time), landslide (heyelan — soil/rocks slide down), avalanche (çığ — snow slides down a mountain), tsunami (dev dalga), hurricane/tornado (kasırga/hortum), volcanic eruption (yanardağ patlaması).',
          'Kilit LGS fiilleri: take precautions (önlem almak), rescue survivors (kurtarmak), cause damage (hasara yol açmak), suffer from (zarar görmek/çekmek), educate people.',
          'Gelecek tahmini (will / won\'t): "If we waste water, there will be serious droughts in the future."',
          'Önlem (should / must): "We should build earthquake-resistant houses and plant trees to prevent landslides."'
        ],
        commonMistakes: [
          { wrong: '"drought" (kuraklık) ile "flood" (sel) karıştırmak', right: 'drought = susuzluk/kuraklık (dry) · flood = su baskını/sel!', why: 'DRY → DRought harf benzerliğiyle kuraklığı hemen hatırla!' },
          { wrong: '"avalanche" ile "landslide" karıştırmak', right: 'avalanche = KAR çığı · landslide = TOPRAK/KAYA kayması (land = toprak)!', why: '"land" = toprak → landslide = toprak kayması!' }
        ],
        ccq: [
          { q: 'Dağdan büyük bir KAR kütlesi kayarsa hangisi olur: "landslide" mı, "avalanche" mı?', a: 'Avalanche (çığ)!' },
          { q: 'Uzun süre hiç yağmur yağmazsa hangi afet yaşanır?', a: 'Drought (kuraklık)!' }
        ],
        differentiation: {
          support: 'Beyaz Tahtada 8 afeti 2 kelimelik anahtar ipuçlarıyla listele (shake → earthquake · dry → drought · snow → avalanche · land → landslide).',
          challenge: 'Öğrenci bir haber spikeri gibi 30 saniyelik afet + önlem bülteni sunsun (will + should + take precautions).'
        },
        homework: '4 farklı doğal afeti (earthquake, drought, flood, landslide) 1\'er cümlelik İngilizce tanımı ve 1\'er "precaution" (önlem) cümlesiyle yaz.'
      },
      grammarBoard: {
        title: 'Tahta Özeti: Doğal Afetler, Tahminler & Önlemler',
        formulas: [
          { pattern: 'drought (kuraklık) · flood (sel) · landslide (heyelan) · avalanche (çığ)', example: 'Planting trees helps prevent landslides and erosion.', tr: 'Ağaç dikmek heyelan ve erozyonu önlemeye yardımcı olur.' },
          { pattern: 'take precautions · rescue · cause damage', example: 'We must take precautions before an earthquake strikes.', tr: 'Deprem olmadan önce önlem almalıyız.' },
          { pattern: 'I think there will be + afet/sorun', example: 'I believe there will be water shortages if we waste water.', tr: 'Suyu israf edersek su kıtlığı yaşanacağına inanıyorum.' }
        ],
        tip: 'LGS Kodlama: DRy → DRought (kuraklık) · LAND → LANDslide (toprak kayması) · SNOW → Avalanche (çığ)!'
      },
      lessonFlow: [
        { time: '0–5 dk', stage: 'Afet Tanım Isınması', teacherAction: '3 doğal afeti İngilizce tanımla, öğrenci adını tahmin etsin.', studentAction: 'drought / avalanche / flood isimlerini bulur.', launchTab: 'speaking' },
        { time: '5–15 dk', stage: 'Kelime Öğretimi', teacherAction: '8 LGS Natural Forces terimini Kelime Stüdyosunda çalış.', studentAction: 'Bağlamda Kelime ve Harf Atölyesi yapar.', launchTab: 'vocab' },
        { time: '15–25 dk', stage: 'Tahta: Afetler & Önlemler', teacherAction: '8 afet anahtar kodunu ve take precautions kalıbını anlat.', studentAction: '4 afete 1\'er önlem üretir.', launchTab: 'board' },
        { time: '25–40 dk', stage: 'Cümle & Kutu Oyunu', teacherAction: 'Cümle Tahtası + Kutu Oyunu oyna.', studentAction: 'LGS Natural Forces sorularını çözer.', launchTab: 'quiz' },
        { time: '40–45 dk', stage: 'Haber Bülteni Rol Yapma', teacherAction: 'Stüdyo sunucusu ol, çevre uzmanı öğrenci önlemleri anlatsın.', studentAction: 'will + should ile canlı brifing verir.', launchTab: 'speaking' }
      ]
    }
  ],
  flashcards: [
    // Unit 1: Friendship
    { id: 'g8-u1-w1', unitId: 'g8-u1', emoji: '🤝', en: 'count on', pos: 'phrasal verb', syllables: 'count · on', tr: 'güvenmek / bel bağlamak', chunk: 'count on = rely on = trust', example: 'I always count on my best friend; she keeps my secrets.', note: 'LGS 1. ünitenin 1 numaralı eş anlamlısıdır (= trust).' },
    { id: 'g8-u1-w2', unitId: 'g8-u1', emoji: '🛡️', en: 'back up', pos: 'phrasal verb', syllables: 'back · up', tr: 'desteklemek / arka çıkmak', chunk: 'back up = support', example: 'True buddies always back each other up in hard times.', note: 'support (desteklemek) ile birebir eş anlamlıdır.' },
    { id: 'g8-u1-w3', unitId: 'g8-u1', emoji: '😊', en: 'get on well with', pos: 'phrasal verb', syllables: 'get · on · well', tr: 'iyi anlaşmak', chunk: 'have a good relationship', example: 'I get on well with Ali because we share similar interests.', note: 'Zıttı: argue with (tartışmak).' },
    { id: 'g8-u1-w4', unitId: 'g8-u1', emoji: '😌', en: 'laid-back', pos: 'sıfat', syllables: 'laid-back', tr: 'rahat / sakin / dert etmeyen', chunk: 'relaxed and laid-back', example: 'He is a laid-back person who rarely gets stressed.', note: 'relaxed / calm ile yakın anlamlı.' },
    { id: 'g8-u1-w5', unitId: 'g8-u1', emoji: '🐍', en: 'sneaky', pos: 'sıfat', syllables: 'snea-ky', tr: 'sinsi / içten pazarlıklı', chunk: 'dishonest and sneaky', example: 'Nobody trusts him because he is sneaky and tells lies.', note: 'Olumsuz arkadaşlık sıfatı.' },
    { id: 'g8-u1-w6', unitId: 'g8-u1', emoji: '🙌', en: 'count me in', pos: 'kalıp', syllables: 'count · me · in', tr: 'beni de say / ben de varım', chunk: 'accepting an invitation', example: 'A bowling tournament on Sunday? Count me in!', note: 'Daveti coşkuyla KABUL etme ifadesidir.' },
    { id: 'g8-u1-w7', unitId: 'g8-u1', emoji: '🍽️', en: 'stuffed', pos: 'sıfat', syllables: 'stuffed', tr: 'tıka basa tok', chunk: 'No thanks, I am stuffed', example: 'Would you like another slice? — No thanks, I\'m stuffed!', note: 'full (tok) kelimesinin LGS karşılığı!' },
    { id: 'g8-u1-w8', unitId: 'g8-u1', emoji: '📝', en: 'make an excuse', pos: 'fiil kalıbı', syllables: 'make · an · ex-cuse', tr: 'mazeret / bahane sunmak', chunk: 'refuse politely with an excuse', example: 'If you can\'t join the party, make a polite excuse.', note: 'Daveti reddederken sebep belirtmek.' },

    // Unit 2: Teen Life
    { id: 'g8-u2-w1', unitId: 'g8-u2', emoji: '🤩', en: 'terrific', pos: 'sıfat', syllables: 'ter-rif-ic', tr: 'harika / müthiş', chunk: 'terrific = awesome', example: 'The live jazz concert was absolutely terrific!', note: 'DİKKAT: "terrible" (berbat) ile karıştırma; terrific OLUMLUDUR!' },
    { id: 'g8-u2-w2', unitId: 'g8-u2', emoji: '😣', en: 'unbearable', pos: 'sıfat', syllables: 'un-bear-a-ble', tr: 'dayanılmaz / katlanılmaz', chunk: 'can\'t stand / unbearable', example: 'I find loud heavy metal music unbearable.', note: 'Olumsuz değerlendirme sıfatı.' },
    { id: 'g8-u2-w3', unitId: 'g8-u2', emoji: '🤡', en: 'ridiculous', pos: 'sıfat', syllables: 'ri-dic-u-lous', tr: 'saçma / gülünç', chunk: 'find it ridiculous', example: 'She never wears those shoes; she thinks they look ridiculous.', note: 'absurd / silly ile eş anlamlı.' },
    { id: 'g8-u2-w4', unitId: 'g8-u2', emoji: '🔥', en: 'be keen on', pos: 'kalıp', syllables: 'be · keen · on', tr: '...ya çok meraklı olmak', chunk: 'be keen on + V-ing', example: 'Teenagers are keen on listening to trendy songs.', note: 'be fond of / be into ile eş anlamlı; + V-ing!' },
    { id: 'g8-u2-w5', unitId: 'g8-u2', emoji: '🚫', en: 'can\'t stand', pos: 'kalıp', syllables: 'can\'t · stand', tr: 'katlanamamak / hiç sevmemek', chunk: 'can\'t stand + V-ing', example: 'I can\'t stand waiting in long queues.', note: 'Güçlü hoşlanmama kalıbı (+ V-ing!).' },
    { id: 'g8-u2-w6', unitId: 'g8-u2', emoji: '✨', en: 'impressive', pos: 'sıfat', syllables: 'im-pres-sive', tr: 'etkileyici', chunk: 'an impressive performance', example: 'Her violin solo was really impressive.', note: 'Olumlu sıfat.' },
    { id: 'g8-u2-w7', unitId: 'g8-u2', emoji: '😎', en: 'trendy', pos: 'sıfat', syllables: 'tren-dy', tr: 'modaya uygun / popüler', chunk: 'trendy outfits', example: 'He prefers casual clothes to trendy ones.', note: 'Zıttı: out-of-date / casual.' },
    { id: 'g8-u2-w8', unitId: 'g8-u2', emoji: '🏕️', en: 'pitch a tent', pos: 'fiil kalıbı', syllables: 'pitch · a · tent', tr: 'çadır kurmak', chunk: 'camping equipment', example: 'First, we pitched our tent near the lake.', note: 'LGS Teen Life kamp diyaloğunun banko kalıbı!' },

    // Unit 3: In the Kitchen
    { id: 'g8-u3-w1', unitId: 'g8-u3', emoji: '🔪', en: 'dice', pos: 'fiil', syllables: 'dice', tr: 'küp küp doğramak', chunk: 'dice the tomatoes', example: 'Peel the potatoes and dice them into small cubes.', note: 'dice (zar) şeklinden hatırla: küp küp kesmek!' },
    { id: 'g8-u3-w2', unitId: 'g8-u3', emoji: '🧀', en: 'grate', pos: 'fiil', syllables: 'grate', tr: 'rendelemek', chunk: 'grate the cheese', example: 'Grate some cheddar cheese over the hot pasta.', note: 'grater = rende.' },
    { id: 'g8-u3-w3', unitId: 'g8-u3', emoji: '🥖', en: 'knead', pos: 'fiil', syllables: 'knead', tr: 'hamur yoğurmak', chunk: 'knead the dough', example: 'Knead the dough for ten minutes until it is smooth.', note: 'Baştaki "k" harfi yazılır ama okunmaz!' },
    { id: 'g8-u3-w4', unitId: 'g8-u3', emoji: '🍝', en: 'drain', pos: 'fiil', syllables: 'drain', tr: 'süzmek (suyunu)', chunk: 'drain the pasta', example: 'Boil the pasta for 8 minutes, then drain it with a strainer.', note: 'strainer = süzgeç.' },
    { id: 'g8-u3-w5', unitId: 'g8-u3', emoji: '🧂', en: 'sprinkle', pos: 'fiil', syllables: 'sprin-kle', tr: 'serpmek (tuz/baharat)', chunk: 'sprinkle salt and pepper', example: 'Finally, sprinkle some black pepper and serve hot.', note: 'Yemeğin son dokunuşu.' },
    { id: 'g8-u3-w6', unitId: 'g8-u3', emoji: '🔥', en: 'preheat', pos: 'fiil', syllables: 'pre-heat', tr: 'önceden ısıtmak (fırını)', chunk: 'preheat the oven', example: 'First, preheat the oven to 180 degrees.', note: 'pre (önce) + heat (ısıtmak).' },
    { id: 'g8-u3-w7', unitId: 'g8-u3', emoji: '🌶️', en: 'spicy', pos: 'sıfat', syllables: 'spi-cy', tr: 'baharatlı / acılı', chunk: 'spicy traditional dishes', example: 'Adana kebab is famous for being delicious and spicy.', note: 'Biber acısı = spicy; kahve acısı = bitter!' },
    { id: 'g8-u3-w8', unitId: 'g8-u3', emoji: '🧺', en: 'ingredients', pos: 'isim', syllables: 'in-gre-di-ents', tr: 'malzemeler (yemek)', chunk: 'list of ingredients', example: 'Check all the ingredients before you start cooking.', note: 'Tarif metinlerinin ilk bölümüdür.' },

    // Unit 4: On the Phone
    { id: 'g8-u4-w1', unitId: 'g8-u4', emoji: '📞', en: 'put through', pos: 'phrasal verb', syllables: 'put · through', tr: 'telefonda bağlamak', chunk: 'I\'ll put you through', example: 'Hold on a second, I\'ll put you through to the manager.', note: 'LGS 4. ünitenin 1 numaralı kalıbı!' },
    { id: 'g8-u4-w2', unitId: 'g8-u4', emoji: '⏳', en: 'hold on', pos: 'phrasal verb', syllables: 'hold · on', tr: 'hatta beklemek', chunk: 'Hold on = Hang on', example: 'Hold on a minute, please; I will get a pen.', note: 'hang on / wait ile eş anlamlı.' },
    { id: 'g8-u4-w3', unitId: 'g8-u4', emoji: '✅', en: 'available', pos: 'sıfat', syllables: 'a-vail-a-ble', tr: 'müsait / ulaşılabilir', chunk: 'not available right now', example: 'I\'m afraid Mr. Kaya is not available at the moment.', note: 'Zıttı: busy / engaged.' },
    { id: 'g8-u4-w4', unitId: 'g8-u4', emoji: '🔴', en: 'engaged', pos: 'sıfat', syllables: 'en-gaged', tr: 'meşgul (telefon hattı)', chunk: 'the line is engaged', example: 'I tried calling twice, but the line was engaged.', note: 'Telefon bağlamında "busy" demektir!' },
    { id: 'g8-u4-w5', unitId: 'g8-u4', emoji: '📶', en: 'bad line', pos: 'isim', syllables: 'bad · line', tr: 'bozuk hat / çekmeyen hat', chunk: 'It is a bad line', example: 'Sorry, it\'s a bad line. Could you repeat that?', note: 'Sesin kesik kesik gelmesi durumu.' },
    { id: 'g8-u4-w6', unitId: 'g8-u4', emoji: '💌', en: 'keep in touch', pos: 'kalıp', syllables: 'keep · in · touch', tr: 'iletişimde kalmak', chunk: 'keep in touch with friends', example: 'We usually text each other to keep in touch.', note: 'stay in touch ile eş anlamlı.' },
    { id: 'g8-u4-w7', unitId: 'g8-u4', emoji: '📝', en: 'leave a message', pos: 'fiil kalıbı', syllables: 'leave · a · mes-sage', tr: 'mesaj bırakmak', chunk: 'Would you like to leave a message?', example: 'He isn\'t here; would you like to leave a message?', note: 'take a message = mesaj almak.' },
    { id: 'g8-u4-w8', unitId: 'g8-u4', emoji: '📱', en: 'dial', pos: 'fiil', syllables: 'di-al', tr: 'numara tuşlamak / çevirmek', chunk: 'dial the emergency number', example: 'Dial 112 immediately in case of an emergency.', note: 'Telefon numarasını tuşlamak.' },

    // Unit 5: The Internet
    { id: 'g8-u5-w1', unitId: 'g8-u5', emoji: '⬆️', en: 'upload', pos: 'fiil', syllables: 'up-load', tr: 'internete yüklemek', chunk: 'upload photos / files', example: 'She uploaded her science presentation to the class portal.', note: 'UP = yukarı (buluta) yükle! Zıttı: download.' },
    { id: 'g8-u5-w2', unitId: 'g8-u5', emoji: '📎', en: 'attach', pos: 'fiil', syllables: 'at-tach', tr: 'dosya eklemek (e-postaya)', chunk: 'attach a document', example: 'Don\'t forget to attach your homework file to the email.', note: 'attachment = ek dosya.' },
    { id: 'g8-u5-w3', unitId: 'g8-u5', emoji: '✔️', en: 'confirm', pos: 'fiil', syllables: 'con-firm', tr: 'onaylamak / doğrulamak', chunk: 'confirm your account', example: 'Click the link to confirm your email address.', note: 'Hesap/şifre doğrulama adımı.' },
    { id: 'g8-u5-w4', unitId: 'g8-u5', emoji: '👤', en: 'account', pos: 'isim', syllables: 'ac-count', tr: 'hesap (dijital / banka)', chunk: 'create an account', example: 'Use a strong password to protect your social media account.', note: 'register / sign up = hesap açmak.' },
    { id: 'g8-u5-w5', unitId: 'g8-u5', emoji: '📶', en: 'connection', pos: 'isim', syllables: 'con-nec-tion', tr: 'bağlantı', chunk: 'internet connection', example: 'My internet connection isn\'t working properly today.', note: 'connect (bağlanmak) kökünden.' },
    { id: 'g8-u5-w6', unitId: 'g8-u5', emoji: '🚫', en: 'stranger', pos: 'isim', syllables: 'stran-ger', tr: 'yabancı (tanımadığımız kişi)', chunk: 'refuse requests from strangers', example: 'Never accept friend requests from strangers online.', note: 'Dijital güvenlik soruları için kritik!' },
    { id: 'g8-u5-w7', unitId: 'g8-u5', emoji: '💬', en: 'what do you mean', pos: 'kalıp', syllables: 'what · do · you · mean', tr: 'ne demek istiyorsun', chunk: 'ask for clarification', example: 'I\'m offline right now. — What do you mean?', note: 'LGS 5. ünitenin en sık çıkan diyalog sorusudur!' },
    { id: 'g8-u5-w8', unitId: 'g8-u5', emoji: '⚙️', en: 'properly', pos: 'zarf', syllables: 'prop-er-ly', tr: 'düzgün / doğru biçimde', chunk: 'not working properly', example: 'The browser isn\'t working properly; let\'s restart it.', note: 'Teknik arıza cümlelerinde sık geçer.' },

    // Unit 6: Adventures
    { id: 'g8-u6-w1', unitId: 'g8-u6', emoji: '🪂', en: 'paragliding', pos: 'isim', syllables: 'par-a-glid-ing', tr: 'yamaç paraşütü', chunk: 'go paragliding in Fethiye', example: 'I would rather try paragliding than go caving.', note: 'Hava ekstrem sporu.' },
    { id: 'g8-u6-w2', unitId: 'g8-u6', emoji: '🕳️', en: 'caving', pos: 'isim', syllables: 'ca-ving', tr: 'mağara keşfi / mağaracılık', chunk: 'go caving with a torch', example: 'Caving is mysterious and challenging for adventurers.', note: 'cave (mağara) kökünden.' },
    { id: 'g8-u6-w3', unitId: 'g8-u6', emoji: '🛶', en: 'kayaking', pos: 'isim', syllables: 'kay-ak-ing', tr: 'kano / kayak sporu (suda)', chunk: 'go kayaking on the river', example: 'You need a paddle and a life jacket for kayaking.', note: 'Su ekstrem sporu (paddle = kürek).' },
    { id: 'g8-u6-w4', unitId: 'g8-u6', emoji: '⛰️', en: 'challenging', pos: 'sıfat', syllables: 'chal-len-ging', tr: 'zorlayıcı (ama heyecanlı)', chunk: 'risky and challenging', example: 'Ice climbing is much more challenging than trekking.', note: 'difficult + exciting nüansı taşır.' },
    { id: 'g8-u6-w5', unitId: 'g8-u6', emoji: '✨', en: 'fascinating', pos: 'sıfat', syllables: 'fas-ci-na-ting', tr: 'büyüleyici / hayranlık verici', chunk: 'a fascinating view', example: 'Watching the coast from the sky is fascinating.', note: 'amazing / breathtaking ile eş anlamlı.' },
    { id: 'g8-u6-w6', unitId: 'g8-u6', emoji: '⚡', en: 'adrenaline seeker', pos: 'isim', syllables: 'a-dren-a-line', tr: 'adrenalin / macera tutkunu', chunk: 'a true adrenaline seeker', example: 'He loves skydiving because he is an adrenaline seeker.', note: 'Macera sporu seven kişi.' },
    { id: 'g8-u6-w7', unitId: 'g8-u6', emoji: '⚖️', en: 'would rather', pos: 'kalıp', syllables: 'would · rath-er', tr: 'tercih etmek (+ V1 + than)', chunk: 'would rather V1 than V1', example: 'She would rather go rafting than jump from a bridge.', note: 'Daima yalın fiil (V1) + THAN!' },
    { id: 'g8-u6-w8', unitId: 'g8-u6', emoji: '🦺', en: 'life jacket', pos: 'isim', syllables: 'life · jack-et', tr: 'can yeleği', chunk: 'wear a helmet and life jacket', example: 'Always wear a life jacket before rafting.', note: 'Su sporları güvenlik ekipmanı.' },

    // Unit 7: Tourism
    { id: 'g8-u7-w1', unitId: 'g8-u7', emoji: '🏨', en: 'accommodation', pos: 'isim', syllables: 'ac-com-mo-da-tion', tr: 'konaklama (otel/pansiyon)', chunk: 'all-inclusive accommodation', example: 'What type of accommodation do you prefer on holiday?', note: 'LGS broşür sorularının banko başlığı!' },
    { id: 'g8-u7-w2', unitId: 'g8-u7', emoji: '🍽️', en: 'cuisine', pos: 'isim', syllables: 'cui-sine', tr: 'mutfak kültürü / yöresel yemekler', chunk: 'traditional Turkish cuisine', example: 'Gaziantep is famous for its rich local cuisine.', note: 'kitchen (oda) vs. cuisine (yemek kültürü)!' },
    { id: 'g8-u7-w3', unitId: 'g8-u7', emoji: '🏛️', en: 'historic', pos: 'sıfat', syllables: 'his-tor-ic', tr: 'tarihî', chunk: 'historic sites and monuments', example: 'Have you ever visited historic sites in Anatolia?', note: 'ancient (antik) ile yakın anlamlı.' },
    { id: 'g8-u7-w4', unitId: 'g8-u7', emoji: '🌤️', en: 'climate', pos: 'isim', syllables: 'cli-mate', tr: 'iklim', chunk: 'warm Mediterranean climate', example: 'Antalya has a mild climate almost all year round.', note: 'weather (günlük hava) vs. climate (genel iklim).' },
    { id: 'g8-u7-w5', unitId: 'g8-u7', emoji: '🎁', en: 'souvenir', pos: 'isim', syllables: 'sou-ve-nir', tr: 'hediyelik eşya / hatıra', chunk: 'buy local souvenirs', example: 'We bought handmade souvenirs for our friends.', note: 'Seyahatten alınan anı eşyası.' },
    { id: 'g8-u7-w6', unitId: 'g8-u7', emoji: '🌾', en: 'rural', pos: 'sıfat', syllables: 'ru-ral', tr: 'kırsal (köy/doğa)', chunk: 'rural vs. urban', example: 'Some travellers prefer peaceful rural areas to urban centres.', note: 'Zıttı: urban (kentsel/şehir).' },
    { id: 'g8-u7-w7', unitId: 'g8-u7', emoji: '🌟', en: 'all-inclusive', pos: 'sıfat', syllables: 'all · in-clu-sive', tr: 'her şey dahil (otel)', chunk: 'stay at an all-inclusive hotel', example: 'Families often choose all-inclusive resorts by the sea.', note: 'Konaklama türü.' },
    { id: 'g8-u7-w8', unitId: 'g8-u7', emoji: '✈️', en: 'have you ever', pos: 'kalıp', syllables: 'have · you · ev-er', tr: 'hayatında hiç ... yaptın mı', chunk: 'Have you ever been to...?', example: 'Have you ever been to Cappadocia?', note: 'Present Perfect deneyim sorusu (+ V3!).' },

    // Unit 8: Chores
    { id: 'g8-u8-w1', unitId: 'g8-u8', emoji: '📋', en: 'in charge of', pos: 'kalıp', syllables: 'in · charge · of', tr: '...dan sorumlu olmak', chunk: 'be in charge of + V-ing', example: 'I am in charge of setting the table every evening.', note: 'responsible for + V-ing ile birebir eş anlamlı!' },
    { id: 'g8-u8-w2', unitId: 'g8-u8', emoji: '🍽️', en: 'empty the dishwasher', pos: 'fiil kalıbı', syllables: 'emp-ty · dish-wash-er', tr: 'bulaşık makinesini boşaltmak', chunk: 'load / empty the dishwasher', example: 'It is my turn to empty the dishwasher today.', note: 'Zıttı: load the dishwasher (doldurmak).' },
    { id: 'g8-u8-w3', unitId: 'g8-u8', emoji: '👕', en: 'do the laundry', pos: 'fiil kalıbı', syllables: 'do · the · laun-dry', tr: 'çamaşır yıkamak', chunk: 'do the laundry / ironing', example: 'My father does the laundry every Saturday morning.', note: 'iron the clothes = ütü yapmak.' },
    { id: 'g8-u8-w4', unitId: 'g8-u8', emoji: '🌿', en: 'mow the lawn', pos: 'fiil kalıbı', syllables: 'mow · the · lawn', tr: 'çimleri biçmek', chunk: 'outdoor chore', example: 'Who is responsible for mowing the lawn in your family?', note: 'Bahçe (outdoor) ev işidir!' },
    { id: 'g8-u8-w5', unitId: 'g8-u8', emoji: '🗑️', en: 'take out the garbage', pos: 'fiil kalıbı', syllables: 'take · out · gar-bage', tr: 'çöpü dışarı çıkarmak', chunk: 'take out the rubbish', example: 'My brother has to take out the garbage after dinner.', note: 'garbage = rubbish = trash.' },
    { id: 'g8-u8-w6', unitId: 'g8-u8', emoji: '🧹', en: 'dust the shelves', pos: 'fiil kalıbı', syllables: 'dust · the · shelves', tr: 'rafların tozunu almak', chunk: 'vacuum and dust', example: 'She is in charge of dusting the shelves on Sundays.', note: 'vacuum = süpürmek, mop = paspaslamak.' },
    { id: 'g8-u8-w7', unitId: 'g8-u8', emoji: '🤫', en: 'disturb', pos: 'fiil', syllables: 'dis-turb', tr: 'rahatsız etmek', chunk: 'mustn\'t disturb others', example: 'We mustn\'t disturb anyone in the school library.', note: 'Okul/kütüphane kuralları sorusunda sık çıkar.' },
    { id: 'g8-u8-w8', unitId: 'g8-u8', emoji: '✅', en: 'responsibility', pos: 'isim', syllables: 're-spon-si-bil-i-ty', tr: 'sorumluluk / görev', chunk: 'share responsibilities', example: 'Sharing responsibilities makes family life easier.', note: 'responsible (sorumlu) kökünden.' },

    // Unit 9: Science
    { id: 'g8-u9-w1', unitId: 'g8-u9', emoji: '🧪', en: 'conduct an experiment', pos: 'fiil kalıbı', syllables: 'con-duct · ex-per-i-ment', tr: 'deney yapmak / yürütmek', chunk: 'conduct experiments in the lab', example: 'Scientists are conducting a new experiment in the lab.', note: '"do an experiment" eş anlamlısı; "make" DENMEZ!' },
    { id: 'g8-u9-w2', unitId: 'g8-u9', emoji: '💉', en: 'vaccine', pos: 'isim', syllables: 'vac-cine', tr: 'aşı', chunk: 'develop a vaccine', example: 'Vaccines protect millions of people against serious illnesses.', note: 'vaccinate = aşılamak · vaccination = aşılama.' },
    { id: 'g8-u9-w3', unitId: 'g8-u9', emoji: '🩺', en: 'cure', pos: 'isim / fiil', syllables: 'cure', tr: 'tedavi / iyileştirmek', chunk: 'find a cure for diseases', example: 'Researchers are trying to find a cure for cancer.', note: 'Hastalığı tamamen iyileştiren tedavi.' },
    { id: 'g8-u9-w4', unitId: 'g8-u9', emoji: '🔬', en: 'microscope', pos: 'isim', syllables: 'mi-cro-scope', tr: 'mikroskop', chunk: 'examine cells under a microscope', example: 'Students examined plant cells under a microscope.', note: 'Çok küçük yapıları büyüten cihaz.' },
    { id: 'g8-u9-w5', unitId: 'g8-u9', emoji: '⏳', en: 'currently', pos: 'zarf', syllables: 'cur-rent-ly', tr: 'şu sıralar / hâlen', chunk: 'currently working on', example: 'Turkish engineers are currently developing clean satellites.', note: 'Present Continuous (am/is/are + V-ing) ipucudur!' },
    { id: 'g8-u9-w6', unitId: 'g8-u9', emoji: '🧭', en: 'compass', pos: 'isim', syllables: 'com-pass', tr: 'pusula', chunk: 'invention of the compass', example: 'The compass helped sailors explore new oceans.', note: 'Tarihi değiştiren icatlardan biri.' },
    { id: 'g8-u9-w7', unitId: 'g8-u9', emoji: '🧠', en: 'genius', pos: 'isim', syllables: 'ge-nius', tr: 'dahi', chunk: 'a scientific genius', example: 'Nikola Tesla was a genius in electrical engineering.', note: 'Olağanüstü zekâya sahip bilim insanı.' },
    { id: 'g8-u9-w8', unitId: 'g8-u9', emoji: '🧬', en: 'examine', pos: 'fiil', syllables: 'ex-am-ine', tr: 'incelemek / muayene etmek', chunk: 'examine a DNA sample', example: 'The biologist is examining a biological sample right now.', note: 'Laboratuvar çalışmalarının kilit fiili.' },

    // Unit 10: Natural Forces
    { id: 'g8-u10-w1', unitId: 'g8-u10', emoji: '🏜️', en: 'drought', pos: 'isim', syllables: 'drought', tr: 'kuraklık', chunk: 'severe drought / water shortage', example: 'A long drought destroys crops and causes water shortages.', note: 'DRy → DRought (yağmursuz kuraklık)!' },
    { id: 'g8-u10-w2', unitId: 'g8-u10', emoji: '🌊', en: 'flood', pos: 'isim', syllables: 'flood', tr: 'sel / su baskını', chunk: 'heavy rain causes floods', example: 'Heavy rain caused a destructive flood in the valley.', note: 'Aşırı su baskını (drought zıttı).' },
    { id: 'g8-u10-w3', unitId: 'g8-u10', emoji: '🏔️', en: 'avalanche', pos: 'isim', syllables: 'av-a-lanche', tr: 'çığ', chunk: 'snow slides down a mountain', example: 'Loud noises in snowy mountains can trigger an avalanche.', note: 'KAR kütlesinin kayması = avalanche!' },
    { id: 'g8-u10-w4', unitId: 'g8-u10', emoji: '🪨', en: 'landslide', pos: 'isim', syllables: 'land-slide', tr: 'heyelan / toprak kayması', chunk: 'plant trees to prevent landslides', example: 'Cutting down trees increases the risk of landslides.', note: 'LAND (toprak) + SLIDE (kayma)!' },
    { id: 'g8-u10-w5', unitId: 'g8-u10', emoji: '🛡️', en: 'take precautions', pos: 'fiil kalıbı', syllables: 'take · pre-cau-tions', tr: 'önlem / tedbir almak', chunk: 'take precautions against disasters', example: 'We must take precautions before natural disasters happen.', note: 'LGS 10. ünitenin en sık çıkan çözüm kalıbı!' },
    { id: 'g8-u10-w6', unitId: 'g8-u10', emoji: '🚑', en: 'rescue', pos: 'fiil', syllables: 'res-cue', tr: 'kurtarmak', chunk: 'rescue teams / survivors', example: 'Search and rescue teams saved many people after the quake.', note: 'save (kurtarmak) ile yakın anlamlı.' },
    { id: 'g8-u10-w7', unitId: 'g8-u10', emoji: '💧', en: 'water shortage', pos: 'isim', syllables: 'wa-ter · shor-tage', tr: 'su kıtlığı', chunk: 'suffer from water shortages', example: 'If we keep wasting water, there will be water shortages.', note: 'shortage = kıtlık / yetersizlik.' },
    { id: 'g8-u10-w8', unitId: 'g8-u10', emoji: '🌋', en: 'volcanic eruption', pos: 'isim', syllables: 'vol-ca-nic · e-rup-tion', tr: 'yanardağ patlaması', chunk: 'lava and ash', example: 'A volcanic eruption throws hot lava and ash into the air.', note: 'erupt = patlamak (yanardağ).' }
  ],
  builders: [
    { id: 'g8-u1-b1', unitId: 'g8-u1', tr: 'Gerçek arkadaşlar her zaman birbirini destekler ve güvenir.', en: 'True friends always back each other up and count on each other.', tip: 'back up · count on.' },
    { id: 'g8-u1-b2', unitId: 'g8-u1', tr: 'Cumartesi günü sinemaya gitmeye ne dersin?', en: 'How about going to the cinema on Saturday?', tip: 'How about + V-ing!' },
    { id: 'g8-u1-b3', unitId: 'g8-u1', tr: 'Çok isterim ama projemi bitirmeliyim.', en: 'I would love to but I must finish my project.', tip: 'Kibar red + mazeret.' },

    { id: 'g8-u2-b1', unitId: 'g8-u2', tr: 'Kamp yapmaya ve doğada yürümeye çok meraklıyım.', en: 'I am very keen on camping and walking in nature.', tip: 'be keen on + V-ing.' },
    { id: 'g8-u2-b2', unitId: 'g8-u2', tr: 'Yüksek sesli müziğe katlanamam, dayanılmaz buluyorum.', en: 'I cannot stand loud music, I find it unbearable.', tip: 'can\'t stand · unbearable.' },
    { id: 'g8-u2-b3', unitId: 'g8-u2', tr: 'Dün geceki konser gerçekten harika ve etkileyiciydi.', en: 'Last night the concert was really terrific and impressive.', tip: 'terrific = harika.' },

    { id: 'g8-u3-b1', unitId: 'g8-u3', tr: 'Önce fırını önceden ısıt ve hamuru yoğur.', en: 'First preheat the oven and knead the dough.', tip: 'preheat · knead.' },
    { id: 'g8-u3-b2', unitId: 'g8-u3', tr: 'Makarnayı süz ve üstüne rendelenmiş peynir serp.', en: 'Drain the pasta and sprinkle grated cheese on top.', tip: 'drain · sprinkle.' },
    { id: 'g8-u3-b3', unitId: 'g8-u3', tr: 'Sebzeleri buharda pişirmek kızartmaktan daha sağlıklıdır.', en: 'Steaming vegetables is healthier than frying them.', tip: 'steam vs. fry.' },

    { id: 'g8-u4-b1', unitId: 'g8-u4', tr: 'Bir dakika hatta bekleyin, sizi müdüre bağlayacağım.', en: 'Hold on a minute, I will put you through to the manager.', tip: 'hold on · put through.' },
    { id: 'g8-u4-b2', unitId: 'g8-u4', tr: 'Üzgünüm şu an müsait değil, mesaj bırakmak ister misiniz?', en: 'Sorry he is not available now, would you like to leave a message?', tip: 'available · leave a message.' },
    { id: 'g8-u4-b3', unitId: 'g8-u4', tr: 'Ona beni en kısa sürede geri aramasını söyler misin?', en: 'Could you tell him to call me back as soon as possible?', tip: 'call back.' },

    { id: 'g8-u5-b1', unitId: 'g8-u5', tr: 'Ödevimi yükledim ve e-postaya bir dosya ekledim.', en: 'I uploaded my homework and attached a file to the email.', tip: 'upload · attach.' },
    { id: 'g8-u5-b2', unitId: 'g8-u5', tr: 'Çevrimiçi yabancılarla asla şifreni paylaşma.', en: 'Never share your password with strangers online.', tip: 'strangers = yabancılar.' },
    { id: 'g8-u5-b3', unitId: 'g8-u5', tr: 'İnternet bağlantım bugün düzgün çalışmıyor.', en: 'My internet connection is not working properly today.', tip: 'working properly.' },

    { id: 'g8-u6-b1', unitId: 'g8-u6', tr: 'Yamaç paraşütü denemeyi mağara keşfine tercih ederim.', en: 'I would rather try paragliding than go caving.', tip: 'would rather + V1 + THAN + V1.' },
    { id: 'g8-u6-b2', unitId: 'g8-u6', tr: 'Rafting bisiklet sürmekten daha heyecanlı ve zorlayıcıdır.', en: 'Rafting is more exciting and challenging than cycling.', tip: 'more challenging than.' },
    { id: 'g8-u6-b3', unitId: 'g8-u6', tr: 'Kano yapmadan önce mutlaka can yeleği giy.', en: 'Always wear a life jacket before going kayaking.', tip: 'life jacket.' },

    { id: 'g8-u7-b1', unitId: 'g8-u7', tr: 'Hayatında hiç Kapadokya\'daki tarihî yerlerde bulundun mu?', en: 'Have you ever been to historic places in Cappadocia?', tip: 'Have you ever been to...?' },
    { id: 'g8-u7-b2', unitId: 'g8-u7', tr: 'Gaziantep zengin yerel mutfağıyla ünlüdür.', en: 'Gaziantep is famous for its rich local cuisine.', tip: 'cuisine = mutfak kültürü.' },
    { id: 'g8-u7-b3', unitId: 'g8-u7', tr: 'Geçen yaz her şey dahil bir otelde kaldık.', en: 'We stayed at an all-inclusive hotel last summer.', tip: 'Kesin zaman (last summer) → stayed (V2)!' },

    { id: 'g8-u8-b1', unitId: 'g8-u8', tr: 'Her akşam bulaşık makinesini boşaltmaktan ben sorumluyum.', en: 'I am in charge of emptying the dishwasher every evening.', tip: 'in charge of + V-ing!' },
    { id: 'g8-u8-b2', unitId: 'g8-u8', tr: 'Babam hafta sonları bahçedeki çimleri biçmek zorunda.', en: 'My father has to mow the lawn on weekends.', tip: 'He/She → has to.' },
    { id: 'g8-u8-b3', unitId: 'g8-u8', tr: 'Kütüphanede başkalarını rahatsız etmemeliyiz.', en: 'We must not disturb others in the library.', tip: 'mustn\'t + V1.' },

    { id: 'g8-u9-b1', unitId: 'g8-u9', tr: 'Bilim insanları şu sıralar yeni bir aşı geliştiriyor.', en: 'Scientists are currently developing a new vaccine.', tip: 'currently → are + V-ing!' },
    { id: 'g8-u9-b2', unitId: 'g8-u9', tr: 'Öğrenciler mikroskop altında bitki hücrelerini inceledi.', en: 'Students examined plant cells under a microscope.', tip: 'examine under a microscope.' },
    { id: 'g8-u9-b3', unitId: 'g8-u9', tr: 'Laboratuvarda yeni bir deney yürütüyoruz.', en: 'We are conducting a new experiment in the lab.', tip: 'conduct an experiment.' },

    { id: 'g8-u10-b1', unitId: 'g8-u10', tr: 'Ağaç dikmek heyelanı ve erozyonu önlemeye yardımcı olur.', en: 'Planting trees helps prevent landslides and erosion.', tip: 'landslide = heyelan.' },
    { id: 'g8-u10-b2', unitId: 'g8-u10', tr: 'Doğal afetler olmadan önce mutlaka önlem almalıyız.', en: 'We must definitely take precautions before natural disasters happen.', tip: 'take precautions.' },
    { id: 'g8-u10-b3', unitId: 'g8-u10', tr: 'Suyu israf edersek gelecekte su kıtlığı olacak.', en: 'If we waste water there will be water shortages in the future.', tip: 'water shortages.' }
  ],
  exercises: [
    { id: 'g8-u1-e1', unitId: 'g8-u1', prompt: 'How about ____ a slumber party on Friday night?', options: ['having', 'have', 'to have', 'had'], answer: 'having', rule: '"How about / What about" sonrası fiil daima "-ing" alır!' },
    { id: 'g8-u1-e2', unitId: 'g8-u1', prompt: 'Would you like to come over for dinner? — ____! I\'ll bring dessert.', options: ['Why not? Count me in', 'I\'m sorry, I\'m stuffed', 'I have to study', 'Maybe another time'], answer: 'Why not? Count me in', rule: '"Why not?" ve "Count me in!" kabul ifadeleridir.' },
    { id: 'g8-u1-e3', unitId: 'g8-u1', prompt: 'I always ____ Deniz because he never tells my secrets to anyone.', options: ['count on', 'argue with', 'make an excuse', 'put through'], answer: 'count on', rule: 'count on = trust = rely on (güvenmek).' },

    { id: 'g8-u2-e1', unitId: 'g8-u2', prompt: 'She thinks the concert was ____! She loved every single song.', options: ['terrific', 'unbearable', 'ridiculous', 'terrible'], answer: 'terrific', rule: 'LGS tuzağı: "terrific" = harika / muhteşem (olumlu!).' },
    { id: 'g8-u2-e2', unitId: 'g8-u2', prompt: 'My brother is really keen ____ camping in the mountains.', options: ['on', 'at', 'to', 'in'], answer: 'on', rule: 'be keen ON + V-ing.' },
    { id: 'g8-u2-e3', unitId: 'g8-u2', prompt: 'I ____ listening to noisy rap music; I find it unbearable.', options: ['can\'t stand', 'am fond of', 'prefer', 'am crazy about'], answer: 'can\'t stand', rule: 'Dayanılmaz (unbearable) buluyorsa → "can\'t stand".' },

    { id: 'g8-u3-e1', unitId: 'g8-u3', prompt: 'Boil the pasta for 10 minutes, then ____ it with a strainer.', options: ['drain', 'knead', 'preheat', 'grate'], answer: 'drain', rule: 'Süzgeçle (strainer) suyunu süzmek = "drain".' },
    { id: 'g8-u3-e2', unitId: 'g8-u3', prompt: 'Cut the carrots into small cubes → Which verb describes this?', options: ['dice', 'whisk', 'mash', 'sprinkle'], answer: 'dice', rule: 'Küp küp kesmek = "dice".' },
    { id: 'g8-u3-e3', unitId: 'g8-u3', prompt: 'To make bread, mix flour and water and ____ the dough well.', options: ['knead', 'boil', 'drain', 'peel'], answer: 'knead', rule: 'Hamur yoğurmak = "knead".' },

    { id: 'g8-u4-e1', unitId: 'g8-u4', prompt: 'Hold on a minute, please. I\'ll ____ you through to Dr. Arslan.', options: ['put', 'get', 'dial', 'keep'], answer: 'put', rule: 'Telefonda bağlamak = "put someone through".' },
    { id: 'g8-u4-e2', unitId: 'g8-u4', prompt: 'I tried calling the clinic twice, but the line was ____ (busy).', options: ['engaged', 'available', 'terrific', 'spicy'], answer: 'engaged', rule: 'Telefon hattı meşgul = "engaged".' },
    { id: 'g8-u4-e3', unitId: 'g8-u4', prompt: 'I\'m sorry, I can\'t hear you well. It\'s a ____.', options: ['bad line', 'guest list', 'life jacket', 'souvenir'], answer: 'bad line', rule: 'Hat bozuk/çekmiyor = "bad line".' },

    { id: 'g8-u5-e1', unitId: 'g8-u5', prompt: 'Don\'t forget to ____ your project PDF before sending the email.', options: ['attach', 'confirm', 'dial', 'drain'], answer: 'attach', rule: 'E-postaya dosya eklemek = "attach".' },
    { id: 'g8-u5-e2', unitId: 'g8-u5', prompt: 'The connection is broken. — ____? — I mean I can\'t access the web.', options: ['What do you mean', 'Count me in', 'Hold on', 'Would you rather'], answer: 'What do you mean', rule: 'Açıklama istemek için "What do you mean?" sorulur.' },
    { id: 'g8-u5-e3', unitId: 'g8-u5', prompt: 'To stay safe online, never share personal info with ____.', options: ['strangers', 'vaccines', 'ingredients', 'souvenirs'], answer: 'strangers', rule: 'Yabancılar = "strangers".' },

    { id: 'g8-u6-e1', unitId: 'g8-u6', prompt: 'I would rather ____ kayaking ____ try bungee jumping.', options: ['go / than', 'going / to', 'go / to', 'going / than'], answer: 'go / than', rule: 'would rather + V1 + THAN + V1!' },
    { id: 'g8-u6-e2', unitId: 'g8-u6', prompt: 'Which sport requires a torch and helmet to explore underground?', options: ['Caving', 'Paragliding', 'Kayaking', 'Rafting'], answer: 'Caving', rule: 'Yer altı mağara keşfi = "caving".' },
    { id: 'g8-u6-e3', unitId: 'g8-u6', prompt: 'Sam loves extreme and risky sports; he is a real ____.', options: ['adrenaline seeker', 'couch potato', 'stranger', 'host'], answer: 'adrenaline seeker', rule: 'Adrenalin tutkunu = "adrenaline seeker".' },

    { id: 'g8-u7-e1', unitId: 'g8-u7', prompt: 'Have you ever ____ to the ancient city of Ephesus?', options: ['been', 'went', 'go', 'visiting'], answer: 'been', rule: 'Present Perfect: "Have you ever been to...?"' },
    { id: 'g8-u7-e2', unitId: 'g8-u7', prompt: 'We ____ Cappadocia two years ago and rode a hot-air balloon.', options: ['visited', 'have visited', 'visit', 'are visiting'], answer: 'visited', rule: '"two years ago" kesin geçmiş zamandır → Simple Past (visited)!' },
    { id: 'g8-u7-e3', unitId: 'g8-u7', prompt: '"All-inclusive hotel" and "bed and breakfast" are types of ____.', options: ['accommodation', 'cuisine', 'climate', 'souvenir'], answer: 'accommodation', rule: 'Konaklama türü = "accommodation".' },

    { id: 'g8-u8-e1', unitId: 'g8-u8', prompt: 'My sister is in charge of ____ the dishwasher after dinner.', options: ['emptying', 'empty', 'to empty', 'emptied'], answer: 'emptying', rule: '"in charge of" sonrası fiil "-ing" alır!' },
    { id: 'g8-u8-e2', unitId: 'g8-u8', prompt: 'Which of the following is an OUTDOOR chore?', options: ['Mowing the lawn', 'Dusting the shelves', 'Ironing clothes', 'Loading the dishwasher'], answer: 'Mowing the lawn', rule: 'Çimleri biçmek (mowing the lawn) bahçede yapılır.' },
    { id: 'g8-u8-e3', unitId: 'g8-u8', prompt: 'My brother ____ tidy his room every weekend.', options: ['has to', 'have to', 'in charge of', 'must to'], answer: 'has to', rule: '"My brother" (he) ile "has to" kullanılır.' },

    { id: 'g8-u9-e1', unitId: 'g8-u9', prompt: 'Turkish researchers are ____ developing a new eco-friendly battery.', options: ['currently', 'yesterday', 'in 1928', 'ago'], answer: 'currently', rule: '"are developing" (Şimdiki Zaman) → "currently" (şu sıralar).' },
    { id: 'g8-u9-e2', unitId: 'g8-u9', prompt: 'Students ____ an interesting chemistry experiment in the lab.', options: ['conducted', 'made', 'dialled', 'drained'], answer: 'conducted', rule: 'Deney yapmak = "conduct / do an experiment".' },
    { id: 'g8-u9-e3', unitId: 'g8-u9', prompt: 'Louis Pasteur developed the rabies ____ to save human lives.', options: ['vaccine', 'compass', 'avalanche', 'strainer'], answer: 'vaccine', rule: 'Aşı = "vaccine".' },

    { id: 'g8-u10-e1', unitId: 'g8-u10', prompt: 'There has been no rain for months, so farmers suffer from a severe ____.', options: ['drought', 'flood', 'avalanche', 'tsunami'], answer: 'drought', rule: 'Uzun süre yağmur yağmaması = "drought" (kuraklık).' },
    { id: 'g8-u10-e2', unitId: 'g8-u10', prompt: 'A huge mass of snow sliding rapidly down a mountain is an ____.', options: ['avalanche', 'landslide', 'earthquake', 'drought'], answer: 'avalanche', rule: 'Kar çığı = "avalanche" (toprak kayması = landslide).' },
    { id: 'g8-u10-e3', unitId: 'g8-u10', prompt: 'We must ____ precautions before earthquakes happen.', options: ['take', 'make', 'do', 'put'], answer: 'take', rule: 'Önlem almak = "take precautions".' }
  ],
  roleplays: [
    { id: 'g8-u1-r1', unitId: 'g8-u1', emoji: '🤝', title: 'LGS Hafta Sonu Daveti & Mazeret', teacherRole: 'Sınıf arkadaşısın. İki farklı etkinlik öner (konser ve bowling).', studentRole: 'İlkini "Why not? Count me in!" ile kabul et, ikincisini kibar mazeretle reddet ve iyi arkadaş özelliklerinden bahset.', starters: ['Why not? That sounds terrific!', 'I\'d love to, but I have to finish my project.', 'I always count on you because you back me up.'], questions: ['How about going to a book fair?', 'What makes someone a true friend?'] },
    { id: 'g8-u2-r1', unitId: 'g8-u2', emoji: '🎧', title: 'Gençlik Dergisi Anketi', teacherRole: 'Gençlik dergisi editörüsün. Müzik, kitap ve hafta sonu alışkanlıklarını sor.', studentRole: 'keen on, fond of, prefer...to, can\'t stand ve terrific/unbearable kullanarak 4 cümleyle yanıtla.', starters: ['I am really keen on camping and reading sci-fi.', 'I prefer indie music to heavy metal.', 'I can\'t stand snob people; I find them unbearable.'], questions: ['How often do you pitch a tent?', 'What kind of music do you find terrific?'] },
    { id: 'g8-u3-r1', unitId: 'g8-u3', emoji: '🍳', title: 'Canlı Yemek Yarışması Şefi', teacherRole: 'MasterChef jürisisin! Öğrenciden imza yemeğini malzemeleri ve 5 adımıyla anlatmasını iste.', studentRole: 'First, Second, Next, Then, Finally ve en az 4 mutfak fiili (preheat, dice, grate, drain, sprinkle) kullan.', starters: ['First, preheat the oven and dice the vegetables.', 'Then, drain the pasta carefully.', 'Finally, sprinkle some grated cheese on top.'], questions: ['Is your dish spicy, sour or sweet?', 'Why is steaming healthier than frying?'] },
    { id: 'g8-u4-r1', unitId: 'g8-u4', emoji: '📞', title: 'Telefon Görüşmesi & Mesaj Bırakma', teacherRole: 'Arkadaşının ofisindeki sekretersin: "I\'m afraid he isn\'t available / The line is engaged."', studentRole: 'Kendini "This is..." ile tanıt, bağlanmayı bekle ve kibarca geri arama mesajı bırak.', starters: ['Hello, this is ... calling. May I speak to...?', 'Hold on a minute, please.', 'Could you tell him to call me back?'], questions: ['Would you like to leave a message?', 'How do you keep in touch with friends?'] },
    { id: 'g8-u5-r1', unitId: 'g8-u5', emoji: '🌐', title: 'Dijital Güvenlik Danışmanı', teacherRole: 'E-postaya dosya ekleyemeyen ve her gelen linke tıklayan kullanıcı rolündesin!', studentRole: 'upload, attach, confirm ve "What do you mean? → I mean..." kullanarak güvenli internet rehberliği yap.', starters: ['First, log in to your account and attach the PDF.', 'What do you mean by "broken connection"?', 'Never share your password with strangers!'], questions: ['Why should I confirm my account?', 'How many hours a day are you online?'] },
    { id: 'g8-u6-r1', unitId: 'g8-u6', emoji: '🪂', title: 'Ekstrem Spor Kampı Danışması', teacherRole: 'Adrenalin kampı danışmanısın. İki paket öner (yamaç paraşütü vs. mağaracılık).', studentRole: '"would rather V1 than V1" ve Comparatives ile seçimini ve ekipman ihtiyacını açıkla.', starters: ['I would rather try paragliding than go caving.', 'Paragliding is more fascinating than cycling.', 'Don\'t forget a helmet and life jacket!'], questions: ['Are you an adrenaline seeker?', 'Which extreme sport do you find too risky?'] },
    { id: 'g8-u7-r1', unitId: 'g8-u7', emoji: '✈️', title: 'Turizm Fuarı Rehberi', teacherRole: 'Türkiye\'ye ilk kez gelen turistsin. Konaklama, iklim, mutfak ve tarihî yerleri sor.', studentRole: 'Have you ever...? ile deneyim sor, ardından 1 Türk şehrini 5 turizm başlığıyla tanıt.', starters: ['Have you ever been to historic Ephesus?', 'Antalya has a warm climate and all-inclusive resorts.', 'You must taste the rich traditional cuisine!'], questions: ['Do you prefer rural or urban holidays?', 'What souvenirs should I buy?'] },
    { id: 'g8-u8-r1', unitId: 'g8-u8', emoji: '🧹', title: 'Aile Görev Paylaşımı Toplantısı', teacherRole: 'Ev işlerinden bunalmış ebeveynsin; görev dağılımını adil yapmak istiyorsun.', studentRole: 'be in charge of + V-ing, be responsible for + V-ing ve has to ile tüm ev işlerini paylaş.', starters: ['I am in charge of emptying the dishwasher.', 'My brother is responsible for taking out the garbage.', 'Dad has to mow the lawn on weekends.'], questions: ['Which chore do you dislike most?', 'Why is sharing responsibilities important?'] },
    { id: 'g8-u9-r1', unitId: 'g8-u9', emoji: '🔬', title: 'Uluslararası Bilim Fuarı Jürisi', teacherRole: 'Bilim fuarı jürisisin. Öğrencinin şu sıralar (currently) geliştirdiği projeyi ve ilham aldığı bilim insanını sor.', studentRole: 'currently + V-ing ile projeni, Simple Past ile tarihi bir buluşu anlat.', starters: ['We are currently conducting an experiment on clean energy.', 'Vaccines and microscopes changed human history.', 'We hope to find a faster cure for illnesses.'], questions: ['What is the difference between invent and discover?', 'Which genius inspires you most?'] },
    { id: 'g8-u10-r1', unitId: 'g8-u10', emoji: '🌋', title: 'Afet Önleme TV Paneli', teacherRole: 'Haber moderatörüsün: "What natural forces threaten our planet and what precautions must we take?"', studentRole: 'drought, flood, landslide, avalanche tanımlarıyla gelecek tahmini (will) ve önlemler (take precautions) sun.', starters: ['If we waste water, there will be severe droughts.', 'Planting trees helps prevent landslides.', 'We must take precautions and educate people.'], questions: ['How is an avalanche different from a landslide?', 'How do rescue teams help after a quake?'] }
  ],
  spinnerPrompts: [
    '🤝 LGS Ünite 1: "count on", "back up" ve "Why not?" ifadelerini 2 cümlede kullan!',
    '🎧 LGS Ünite 2: "terrific" ile "terrible" farkını söyle + 1 "can\'t stand" cümlesi kur!',
    '🍳 LGS Ünite 3: Sevdiğin bir atıştırmalığı "First, Next, Then, Finally" ile 4 adımda anlat!',
    '📞 LGS Ünite 4: Birini aradın ama müsait değil; 3 satırlık mesaj bırakma cümlesi söyle!',
    '🌐 LGS Ünite 5: "upload", "attach" ve "stranger" kelimeleriyle 2 dijital güvenlik kuralı söyle!',
    '🪂 LGS Ünite 6: Aynı tercihi hem "prefer ... to ..." hem "would rather ... than ..." ile söyle!',
    '✈️ LGS Ünite 7: "Have you ever...?" ile 1 soru sor ve bir şehri mutfağı/iklimiyle 2 cümlede tanıt!',
    '🧹 LGS Ünite 8: Evde sorumlu olduğun 2 işi "in charge of + V-ing" ile anlat!',
    '🔬 LGS Ünite 9: Bilim insanlarının şu sıralar (currently) üzerinde çalıştığı 1 projeyi hayal edip anlat!',
    '🌋 LGS Ünite 10: "drought", "flood", "landslide" ve "avalanche" farklarını 1\'er ipucuyla açıkla!',
    '🎯 LGS Bonus: Bir daveti kibar bir mazeretle reddet ("I\'d love to, but...")!',
    '🛡️ LGS Bonus: Doğal afetlere karşı 2 "take precautions" önerisi sun!'
  ]
};
