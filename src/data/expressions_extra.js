/**
 * Extended Expressions (+18: 6 Phrasal Verbs, 6 Idioms, 6 Strong Collocations)
 * + Extended Turkish-Learner Error Spotting (+9 items)
 */

export const EXPRESSIONS_EXTRA = [
  // ---------- PHRASAL VERBS (+6) ----------
  {
    id: 'exp-pv-13',
    type: 'phrasal',
    level: 'B1',
    en: 'brush up on',
    tr: 'paslanmış bir bilgiyi/dili tazelemek',
    nuance: 'Eskiden bildiğin ama unuttuğun bir beceriyi (ör. İngilizce gramer) yeniden canlandırmak.',
    exampleEn: 'Before moving to London, I need to brush up on my formal business English.',
    exampleTr: 'Londra\'ya taşınmadan önce resmi iş İngilizcemi tazelemem gerekiyor.',
    distractors: ['catch up on', 'cut back on', 'keep up with']
  },
  {
    id: 'exp-pv-14',
    type: 'phrasal',
    level: 'B1',
    en: 'cut back on',
    tr: 'harcamayı/tüketimi kısmak, azaltmak',
    nuance: 'Şeker, ekran süresi veya bütçe giderleri gibi şeyleri bilinçli biçimde azaltmak.',
    exampleEn: 'Many households are cutting back on non-essential subscriptions this year.',
    exampleTr: 'Birçok hanehalkı bu yıl zorunlu olmayan aboneliklerini kısıyor.',
    distractors: ['fall back on', 'look back on', 'go back on']
  },
  {
    id: 'exp-pv-15',
    type: 'phrasal',
    level: 'B2',
    en: 'rule out',
    tr: 'ihtimal dışı bırakmak, elemek',
    nuance: 'Bir senaryonun veya nedenin artık mümkün olmadığını kesin olarak söylemek.',
    exampleEn: 'Engineers have not yet ruled out a hardware failure as the cause of the crash.',
    exampleTr: 'Mühendisler çökmenin nedeni olarak donanım arızasını henüz ihtimal dışı bırakmadı.',
    distractors: ['phase out', 'point out', 'burn out']
  },
  {
    id: 'exp-pv-16',
    type: 'phrasal',
    level: 'B2',
    en: 'account for',
    tr: 'açıklamasını oluşturmak; (yüzde/oran) teşkil etmek',
    nuance: 'Hem veri sunumlarında ("accounts for 40% of revenue") hem sebep açıklarken kullanılır.',
    exampleEn: 'Mobile traffic now accounts for nearly seventy percent of our daily visits.',
    exampleTr: 'Mobil trafik artık günlük ziyaretlerimizin neredeyse yüzde yetmişini oluşturuyor.',
    distractors: ['call for', 'stand for', 'opt for']
  },
  {
    id: 'exp-pv-17',
    type: 'phrasal',
    level: 'C1',
    en: 'boil down to',
    tr: 'özünde şuna indirgenmek, asıl meselesi ... olmak',
    nuance: 'Karmaşık bir tartışmayı en sade özüne indirgemek için harika bir C1 ifadesidir.',
    exampleEn: 'Ultimately, mastering a language boils down to consistent daily output.',
    exampleTr: 'Nihayetinde bir dilde ustalaşmak özünde tutarlı günlük üretime indirgenir.',
    distractors: ['come down with', 'crack down on', 'step down from']
  },
  {
    id: 'exp-pv-18',
    type: 'phrasal',
    level: 'C1',
    en: 'hinge on',
    tr: 'tamamen bir şarta bağlı olmak, ekseninde dönmek',
    nuance: '"Depend on" ifadesinin çok daha dramatik ve kesin C1 karşılığıdır.',
    exampleEn: 'The success of the merger hinges on winning approval from antitrust regulators.',
    exampleTr: 'Birleşmenin başarısı tamamen rekabet kurulu onayını almaya bağlı.',
    distractors: ['dwell on', 'touch on', 'border on']
  },

  // ---------- IDIOMS (+6) ----------
  {
    id: 'exp-id-13',
    type: 'idiom',
    level: 'B1',
    en: 'in the long run',
    tr: 'uzun vadede, eninde sonunda',
    nuance: 'Kısa vadeli zorluklara rağmen uzun vadede ortaya çıkacak fayda veya maliyeti anlatır.',
    exampleEn: 'Investing in durable tools may cost more upfront, but it saves money in the long run.',
    exampleTr: 'Dayanıklı araçlara yatırım yapmak başta daha pahalı olabilir ama uzun vadede tasarruf sağlar.',
    distractors: ['on the spur of the moment', 'around the clock', 'at short notice']
  },
  {
    id: 'exp-id-14',
    type: 'idiom',
    level: 'B1',
    en: 'get the hang of',
    tr: 'işin püf noktasını kapmak, elinin alışması',
    nuance: 'Başta zor gelen bir beceriyi pratikle rahatça yapabilir hâle gelmek.',
    exampleEn: 'English inversion feels strange at first, but you quickly get the hang of it.',
    exampleTr: 'İngilizce devrik yapılar başta tuhaf gelir ama kısa sürede püf noktasını kaparsın.',
    distractors: ['lose track of', 'make sense of', 'steer clear of']
  },
  {
    id: 'exp-id-15',
    type: 'idiom',
    level: 'B2',
    en: 'read between the lines',
    tr: 'satır aralarını okumak (gizli/ima edilen anlamı sezmek)',
    nuance: 'Açıkça söylenmeyen ama üsluptan veya bağlamdan anlaşılan mesajı yakalamak.',
    exampleEn: 'If you read between the lines of the press release, layoffs seem likely next quarter.',
    exampleTr: 'Basın açıklamasının satır aralarını okursan gelecek çeyrek işten çıkarmalar olası görünüyor.',
    distractors: ['draw the line', 'cross the line', 'toe the line']
  },
  {
    id: 'exp-id-16',
    type: 'idiom',
    level: 'B2',
    en: 'bite the bullet',
    tr: 'dişini sıkıp zor ama kaçınılmaz kararı vermek',
    nuance: 'Ertelenen, sevimsiz ama gerekli bir işi sonunda kararlılıkla yapmaya başlamak.',
    exampleEn: 'We finally bit the bullet and rewrote the entire legacy database from scratch.',
    exampleTr: 'Sonunda dişimizi sıkıp tüm eski veri tabanını sıfırdan yeniden yazdık.',
    distractors: ['dodge a bullet', 'jump the gun', 'spill the beans']
  },
  {
    id: 'exp-id-17',
    type: 'idiom',
    level: 'C1',
    en: 'the tip of the iceberg',
    tr: 'buzdağının sadece görünen kısmı',
    nuance: 'Görünen sorunun altında çok daha büyük ve gizli bir boyut yattığını anlatır.',
    exampleEn: 'The reported privacy bugs turned out to be merely the tip of the iceberg.',
    exampleTr: 'Bildirilen gizlilik hatalarının buzdağının yalnızca görünen kısmı olduğu ortaya çıktı.',
    distractors: ['a drop in the ocean', 'a storm in a teacup', 'the elephant in the room']
  },
  {
    id: 'exp-id-18',
    type: 'idiom',
    level: 'C1',
    en: 'the elephant in the room',
    tr: 'herkesin bildiği ama kimsenin konuşmaya cesaret edemediği büyük mesele',
    nuance: 'Toplantılarda veya tartışmalarda görmezden gelinen bariz ve hassas problemi işaret eder.',
    exampleEn: 'Let us address the elephant in the room: our current pricing model is no longer sustainable.',
    exampleTr: 'Herkesin bildiği ama konuşmadığı o büyük meseleyi açalım: mevcut fiyat modelimiz artık sürdürülebilir değil.',
    distractors: ['a blessing in disguise', 'a grey area', 'a foregone conclusion']
  },

  // ---------- STRONG COLLOCATIONS (+6) ----------
  {
    id: 'exp-col-13',
    type: 'collocation',
    level: 'B1',
    en: 'draw a conclusion',
    tr: 'sonuç çıkarmak (❌ take a conclusion)',
    nuance: 'Veri veya gözlemlerden mantıksal sonuca ulaşmak için "draw" (veya "reach") kullanılır.',
    exampleEn: 'It is still too early to draw a definitive conclusion from the initial survey.',
    exampleTr: 'İlk anketten kesin bir sonuç çıkarmak için hâlâ çok erken.',
    distractors: ['do a conclusion', 'take a conclusion', 'put a conclusion']
  },
  {
    id: 'exp-col-14',
    type: 'collocation',
    level: 'B1',
    en: 'keep a promise',
    tr: 'sözünü tutmak (❌ hold a promise)',
    nuance: 'Söz tutmak "keep a promise", sözünden dönmek "break a promise" kalıbıyla kurulur.',
    exampleEn: 'Trust is built slowly whenever teams consistently keep their promises.',
    exampleTr: 'Güven, ekipler sözlerini istikrarlı biçimde tuttukça yavaş yavaş inşa edilir.',
    distractors: ['hold a promise', 'take a promise', 'save a promise']
  },
  {
    id: 'exp-col-15',
    type: 'collocation',
    level: 'B2',
    en: 'bridge the gap',
    tr: 'uçurumu kapatmak, iki taraf arasında köprü kurmak',
    nuance: 'Teori ile pratik veya iki farklı grup arasındaki mesafeyi azaltmak için çok şık bir B2 kalıbıdır.',
    exampleEn: 'Active translation exercises help bridge the gap between passive reading and fluent speech.',
    exampleTr: 'Aktif çeviri egzersizleri pasif okuma ile akıcı konuşma arasındaki uçurumu kapatmaya yardımcı olur.',
    distractors: ['close the bridge', 'fill the bridge', 'make the gap']
  },
  {
    id: 'exp-col-16',
    type: 'collocation',
    level: 'B2',
    en: 'strike a balance',
    tr: 'hassas bir denge tutturmak',
    nuance: 'İki zıt gereksinim arasında ("between speed and accuracy") orta yolu yakalamak.',
    exampleEn: 'Good design strikes a balance between visual simplicity and deep functionality.',
    exampleTr: 'İyi tasarım görsel sadelik ile derin işlevsellik arasında dengeli bir orta yol tutturur.',
    distractors: ['hit a balance', 'do a balance', 'push a balance']
  },
  {
    id: 'exp-col-17',
    type: 'collocation',
    level: 'C1',
    en: 'staunch supporter',
    tr: 'sadık / kararlı destekçi',
    nuance: 'Politika, reform veya bir ilkede güçlü ve sarsılmaz destekçileri anlatan C1 collocation\'ı.',
    exampleEn: 'She has long been a staunch supporter of open-access scientific publishing.',
    exampleTr: 'Uzun süredir açık erişimli bilimsel yayıncılığın kararlı bir destekçisidir.',
    distractors: ['heavy supporter', 'tall supporter', 'bitter supporter']
  },
  {
    id: 'exp-col-18',
    type: 'collocation',
    level: 'C1',
    en: 'foregone conclusion',
    tr: 'sonucu baştan belli / kaçınılmaz sonuç',
    nuance: 'Bir kararın veya sonucun daha süreç bitmeden kesinleşmiş olduğunu vurgular.',
    exampleEn: 'With four rivals withdrawing early, the board\'s approval became a foregone conclusion.',
    exampleTr: 'Dört rakibin erken çekilmesiyle yönetim kurulunun onayı sonucu baştan belli bir durum hâline geldi.',
    distractors: ['foreseen ending', 'past conclusion', 'finished result']
  }
];

export const ERROR_SPOTTING_EXTRA = [
  {
    id: 'err-16',
    level: 'B1',
    category: 'Gerund / Edat Tuzağı',
    segments: ['I am really', 'looking forward', 'to meet', 'the product team', 'next Monday.'],
    errorIndex: 2,
    fix: 'to meeting',
    explanation: '"Look forward to" içindeki "to" bir edattır; ardından gelen fiil mutlaka "-ing" (gerund) alır.'
  },
  {
    id: 'err-17',
    level: 'B1',
    category: 'Fiil Yapısı (Suggest)',
    segments: ['My colleague', 'suggested me', 'to revise', 'the opening paragraph', 'before submitting.'],
    errorIndex: 1,
    fix: 'suggested revising / suggested that I revise',
    explanation: '"Suggest" fiilinden sonra "suggest someone to do" yapısı kullanılmaz; "suggest + V-ing" veya "suggest that + özne + V1" kurulur.'
  },
  {
    id: 'err-18',
    level: 'B1',
    category: 'Çift Bağlaç (L1 Etkisi)',
    segments: ['Although the lecture', 'was nearly two hours long,', 'but every student', 'remained completely', 'engaged throughout.'],
    errorIndex: 2,
    fix: 'every student (remove "but")',
    explanation: 'İngilizcede "Although / Even though" ile "but" aynı cümlede birlikte kullanılmaz; ikisinden yalnızca biri seçilir.'
  },
  {
    id: 'err-19',
    level: 'B2',
    category: 'Dolaylı Soru Dizilimi',
    segments: ['Could you please', 'let me know', 'what time does', 'the shuttle bus', 'depart tomorrow?'],
    errorIndex: 2,
    fix: 'what time (the shuttle bus departs)',
    explanation: 'Dolaylı sorularda ("Could you let me know...") yardımcı fiil öne alınmaz; düz özne + fiil sırası ("what time the shuttle bus departs") kullanılır.'
  },
  {
    id: 'err-20',
    level: 'B2',
    category: 'Gereksiz Edat (Emphasize)',
    segments: ['During the keynote,', 'the CEO', 'emphasized on', 'the need for', 'faster customer support.'],
    errorIndex: 2,
    fix: 'emphasized',
    explanation: '"Emphasize" geçişli fiildir ve doğrudan nesne alır; "emphasize on" yanlıştır (ancak isim hâlinde "place emphasis on" doğrudur).'
  },
  {
    id: 'err-21',
    level: 'B2',
    category: 'Geçmiş Çıkarım Kipi',
    segments: ['She was in Ankara', 'all weekend, so', 'she mustn\'t have', 'attended the concert', 'in Istanbul.'],
    errorIndex: 2,
    fix: 'she can\'t have / couldn\'t have',
    explanation: 'Geçmişe dair "yapmış olamaz" (imkânsızlık) çıkarımı için "mustn\'t have" değil daima "can\'t have + V3" kullanılır.'
  },
  {
    id: 'err-22',
    level: 'C1',
    category: 'Devrik Yapı Konumu (Not until)',
    segments: ['Not until', 'did the audit finish', 'we realized', 'how deeply flawed', 'the billing system was.'],
    errorIndex: 1,
    fix: 'the audit finished did we realize',
    explanation: '"Not until" başa geldiğinde devrik yapı ilk yan cümlede değil, ANA cümlede ("... did we realize") yapılır!'
  },
  {
    id: 'err-23',
    level: 'C1',
    category: 'Albeit Kullanımı',
    segments: ['The expansion', 'eventually proved profitable,', 'albeit it took', 'twice as long', 'as originally forecast.'],
    errorIndex: 2,
    fix: 'although it took / albeit taking',
    explanation: '"Albeit" ardından tam özne+fiil cümlesi ("albeit it took") almaz; sıfat/zarf/edat öbeğiyle ("albeit slowly", "albeit at twice the cost") kullanılır.'
  },
  {
    id: 'err-24',
    level: 'C1',
    category: 'Gereksiz Edat (Contradict)',
    segments: ['The newly released', 'clinical data', 'directly contradicts with', 'the company\'s earlier', 'safety claims.'],
    errorIndex: 2,
    fix: 'directly contradicts',
    explanation: '"Contradict" doğrudan nesne alır ("contradicts the claims"); "with" eklemek Türkçe ("ile çelişmek") kaynaklı bir hatadır.'
  }
];
