/**
 * B1/B2 -> C1 Paraphrasing & Key Word Transformation Challenges (24 Items)
 * Grounded in Cambridge C1 Advanced (CAE) Use of English Part 4 & Swain's Output Hypothesis.
 * Learners restructure a plain B1/B2 sentence into sophisticated B2/C1 English using a target cue.
 */

export const PARAPHRASE_DATA = [
  {
    id: 'para-01',
    level: 'B1',
    cue: 'WORTH',
    baseEn: 'You should definitely visit the historic museum even though it is far.',
    baseTr: 'Uzak olsa da tarihi müzeyi kesinlikle ziyaret etmelisin.',
    targetEn: 'The historic museum is definitely worth visiting even though it is far.',
    alternatives: [
      'Even though it is far, the historic museum is definitely worth visiting.',
      'Although the historic museum is far, it is definitely worth visiting.'
    ],
    explanation: '"Should visit" yerine "be worth + V-ing" (worth visiting) yapısı cümleyi çok daha doğal hâle getirir.'
  },
  {
    id: 'para-02',
    level: 'B1',
    cue: 'UNLESS',
    baseEn: 'We cannot launch the app if the client does not approve the design.',
    baseTr: 'Müşteri tasarımı onaylamazsa uygulamayı yayınlayamayız.',
    targetEn: 'We cannot launch the app unless the client approves the design.',
    alternatives: [
      'Unless the client approves the design, we cannot launch the app.',
      "We can't launch the app unless the client approves the design."
    ],
    explanation: '"If ... does not" yapısını "unless + olumlu fiil (approves)" ile tek kelimede sıkıştırdık.'
  },
  {
    id: 'para-03',
    level: 'B1',
    cue: 'USED TO',
    baseEn: 'In the past, I worked late every night, but I do not anymore.',
    baseTr: 'Eskiden her gece geç saatlere kadar çalışırdım ama artık çalışmıyorum.',
    targetEn: 'I used to work late every night, but I do not anymore.',
    alternatives: [
      'I used to work late every night.',
      "I used to work late every night, but I don't anymore."
    ],
    explanation: 'Geçmiş alışkanlıklar için "In the past I worked" yerine "I used to work" kullanılır.'
  },
  {
    id: 'para-04',
    level: 'B1',
    cue: 'DESPITE',
    baseEn: 'Although the budget was very tight, the team finished the project on time.',
    baseTr: 'Bütçe çok sıkışık olmasına rağmen ekip projeyi zamanında bitirdi.',
    targetEn: 'Despite the very tight budget, the team finished the project on time.',
    alternatives: [
      'Despite having a very tight budget, the team finished the project on time.',
      'Despite the tight budget, the team finished the project on time.'
    ],
    explanation: '"Although + cümle" → "Despite + isim öbeği (the tight budget)" dönüşümü yazıyı sıkılaştırır.'
  },
  {
    id: 'para-05',
    level: 'B1',
    cue: 'PREVENTED',
    baseEn: 'Heavy fog stopped the plane from taking off on schedule.',
    baseTr: 'Yoğun sis uçağın zamanında kalkmasını engelledi.',
    targetEn: 'Heavy fog prevented the plane from taking off on schedule.',
    alternatives: [
      'The heavy fog prevented the plane from taking off on schedule.'
    ],
    explanation: '"Prevent + nesne + from + V-ing" kalıbı "stop" fiilinden daha resmi ve güçlüdür.'
  },
  {
    id: 'para-06',
    level: 'B1',
    cue: 'LOOKING FORWARD',
    baseEn: 'I am very excited to meet our new partners next Monday.',
    baseTr: 'Gelecek Pazartesi yeni ortaklarımızla tanışmak için çok heyecanlıyım.',
    targetEn: 'I am looking forward to meeting our new partners next Monday.',
    alternatives: [
      "I'm looking forward to meeting our new partners next Monday.",
      'I am really looking forward to meeting our new partners next Monday.'
    ],
    explanation: '"Look forward to" içindeki "to" edat olduğu için fiil mutlaka "-ing" (meeting) alır.'
  },
  {
    id: 'para-07',
    level: 'B2',
    cue: 'WISH',
    baseEn: 'I regret not checking all the clauses before signing the contract.',
    baseTr: 'Sözleşmeyi imzalamadan önce tüm maddeleri kontrol etmediğime pişmanım.',
    targetEn: 'I wish I had checked all the clauses before signing the contract.',
    alternatives: [
      'I wish I had checked all the clauses before I signed the contract.'
    ],
    explanation: 'Geçmiş pişmanlıklar "regret not V-ing" yerine "I wish + had + V3" ile akıcı biçimde ifade edilir.'
  },
  {
    id: 'para-08',
    level: 'B2',
    cue: 'HIGH TIME',
    baseEn: 'We really should upgrade our outdated server infrastructure now.',
    baseTr: 'Modası geçmiş sunucu altyapımızı artık gerçekten yenilemeliyiz.',
    targetEn: 'It is high time we upgraded our outdated server infrastructure.',
    alternatives: [
      "It's high time we upgraded our outdated server infrastructure."
    ],
    explanation: '"It is high time + özne + Past Simple (upgraded)" geç kalınmış bir eylemi güçlü biçimde vurgular.'
  },
  {
    id: 'para-09',
    level: 'B2',
    cue: 'MUST HAVE',
    baseEn: 'I am sure they left early because all the office lights are off.',
    baseTr: 'Ofis ışıkları kapalı olduğuna göre erken çıkmış olmalılar.',
    targetEn: 'They must have left early because all the office lights are off.',
    alternatives: [
      'Since all the office lights are off, they must have left early.'
    ],
    explanation: 'Geçmişe dair güçlü çıkarım: "I am sure they left" → "They must have left".'
  },
  {
    id: 'para-10',
    level: 'B2',
    cue: 'WIDELY KNOWN',
    baseEn: 'Many people know that regular sleep improves memory retention.',
    baseTr: 'Düzenli uykunun hafıza kalıcılığını artırdığı yaygın olarak bilinir.',
    targetEn: 'It is widely known that regular sleep improves memory retention.',
    alternatives: [
      'Regular sleep is widely known to improve memory retention.'
    ],
    explanation: 'Kişisel özne ("Many people") yerine Impersonal Passive ("It is widely known that...") akademik ton kazandırır.'
  },
  {
    id: 'para-11',
    level: 'B2',
    cue: 'HAD ... CHECKED',
    baseEn: 'A mechanic checked the car brakes for us before the trip.',
    baseTr: 'Yolculuktan önce arabanın frenlerini tamirciye kontrol ettirdik.',
    targetEn: 'We had the car brakes checked before the trip.',
    alternatives: [
      'Before the trip, we had the car brakes checked.'
    ],
    explanation: 'Causative ("have + nesne + V3"): bir işi uzmanına yaptırdığımızı özlü biçimde anlatır.'
  },
  {
    id: 'para-12',
    level: 'B2',
    cue: 'RESULTED IN',
    baseEn: 'Poor communication caused several unnecessary delays in the launch.',
    baseTr: 'Zayıf iletişim lansmanda birkaç gereksiz gecikmeye yol açtı.',
    targetEn: 'Poor communication resulted in several unnecessary delays in the launch.',
    alternatives: [
      'The poor communication resulted in several unnecessary delays in the launch.'
    ],
    explanation: '"Cause" yerine "result in" (sonucunu doğurmak) B2/C1 iş ve rapor yazımında çok daha doğaldır.'
  },
  {
    id: 'para-13',
    level: 'B2',
    cue: 'INTO ACCOUNT',
    baseEn: 'You should also consider long-term maintenance costs when deciding.',
    baseTr: 'Karar verirken uzun vadeli bakım maliyetlerini de hesaba katmalısın.',
    targetEn: 'You should also take long-term maintenance costs into account when deciding.',
    alternatives: [
      'When deciding, you should also take into account long-term maintenance costs.'
    ],
    explanation: '"Consider" fiilini "take ... into account" kalıbıyla yükseltmek B2 yazım puanını anında artırır.'
  },
  {
    id: 'para-14',
    level: 'B2',
    cue: 'RELUCTANT',
    baseEn: 'Many legacy companies do not want to adopt open software standards.',
    baseTr: 'Birçok köklü şirket açık yazılım standartlarını benimsemekte isteksiz.',
    targetEn: 'Many legacy companies are reluctant to adopt open software standards.',
    alternatives: [
      'Many legacy firms are reluctant to adopt open software standards.'
    ],
    explanation: '"Do not want to" yerine "be reluctant to + V1" çok daha nüanslı ve profesyoneldir.'
  },
  {
    id: 'para-15',
    level: 'C1',
    cue: 'NOT ONLY',
    baseEn: 'The new method saved time and also cut the error rate in half.',
    baseTr: 'Yeni yöntem yalnızca zamandan tasarruf etmekle kalmadı, hata oranını da yarıya indirdi.',
    targetEn: 'Not only did the new method save time, but it also cut the error rate in half.',
    alternatives: [
      'Not only did the new method save time, it also cut the error rate in half.'
    ],
    explanation: '"Not only" cümle başında devrik yapı (inversion) ister: "Not only did + özne + V1".'
  },
  {
    id: 'para-16',
    level: 'C1',
    cue: 'RARELY',
    baseEn: 'Short-term fixes almost never solve the root cause of structural issues.',
    baseTr: 'Kısa vadeli çözümler nadiren yapısal sorunların kök nedenini çözer.',
    targetEn: 'Rarely do short-term fixes solve the root cause of structural issues.',
    alternatives: [
      'Rarely do short-term fixes address the root cause of structural issues.'
    ],
    explanation: 'Kısıtlayıcı zarf "Rarely" cümle başına gelince "do + özne + fiil" devrik dizilimi kurulur.'
  },
  {
    id: 'para-17',
    level: 'C1',
    cue: 'HAD WE',
    baseEn: 'If we had anticipated the risks earlier, we could have avoided the loss.',
    baseTr: 'Riskleri daha erken öngörmüş olsaydık kaybı önleyebilirdik.',
    targetEn: 'Had we anticipated the risks earlier, we could have avoided the loss.',
    alternatives: [
      'Had we anticipated the risks earlier, we could have prevented the loss.'
    ],
    explanation: 'Third Conditional\'da "If" atılarak "Had + özne + V3" ile C1 devrik koşul kurulur.'
  },
  {
    id: 'para-18',
    level: 'C1',
    cue: 'HAVING REVIEWED',
    baseEn: 'After the committee reviewed the literature, it approved the grant.',
    baseTr: 'Komite literatürü inceledikten sonra hibeyi onayladı.',
    targetEn: 'Having reviewed the literature, the committee approved the grant.',
    alternatives: [
      'Having reviewed all the literature, the committee approved the grant.'
    ],
    explanation: 'Perfect Participle ("Having + V3"), zaman yan cümlesini tek hamlede akademik C1 formuna çevirir.'
  },
  {
    id: 'para-19',
    level: 'C1',
    cue: 'UNDER NO CIRCUMSTANCES',
    baseEn: 'You must never share confidential client records with third parties.',
    baseTr: 'Hiçbir koşul altında gizli müşteri kayıtları üçüncü taraflarla paylaşılmamalıdır.',
    targetEn: 'Under no circumstances should confidential client records be shared with third parties.',
    alternatives: [
      'Under no circumstances must you share confidential client records with third parties.',
      'Under no circumstances must confidential client records be shared with third parties.'
    ],
    explanation: '"Under no circumstances" cümle başında devrik yapı ("should/must + özne") gerektirir.'
  },
  {
    id: 'para-20',
    level: 'C1',
    cue: 'MITIGATE',
    baseEn: 'Working with multiple local suppliers helps reduce supply chain risks.',
    baseTr: 'Birden fazla yerel tedarikçiyle çalışmak tedarik zinciri risklerini hafifletmeye yardımcı olur.',
    targetEn: 'Working with multiple local suppliers helps mitigate supply chain risks.',
    alternatives: [
      'Working with multiple local suppliers helps to mitigate supply chain risks.'
    ],
    explanation: 'C1 söz varlığı yükseltmesi: "reduce risks" → "mitigate risks".'
  },
  {
    id: 'para-21',
    level: 'C1',
    cue: 'IT WAS',
    baseEn: 'The lack of empirical evidence undermined the initial hypothesis.',
    baseTr: 'Başlangıçtaki hipotezi zayıflatan şey ampirik kanıt eksikliğiydi.',
    targetEn: 'It was the lack of empirical evidence that undermined the initial hypothesis.',
    alternatives: [
      'It was a lack of empirical evidence that undermined the initial hypothesis.'
    ],
    explanation: 'It-cleft ("It was X that...") odaklanılmak istenen nedeni dramatik biçimde öne çıkarır.'
  },
  {
    id: 'para-22',
    level: 'C1',
    cue: 'LITTLE DID',
    baseEn: 'We had no idea that such a small change would double user engagement.',
    baseTr: 'Bu kadar küçük bir değişikliğin kullanıcı etkileşimini iki katına çıkaracağını hiç bilmiyorduk.',
    targetEn: 'Little did we know that such a small change would double user engagement.',
    alternatives: [
      'Little did we realize that such a small change would double user engagement.'
    ],
    explanation: '"We had no idea" → "Little did we know / realize..." C1 anlatımının en çarpıcı devrik kalıplarındandır.'
  },
  {
    id: 'para-23',
    level: 'C1',
    cue: 'FAR FROM',
    baseEn: 'Instead of reducing bureaucracy, the new rule created extra paperwork.',
    baseTr: 'Yeni kural bürokrasiyi azaltmak şöyle dursun ek evrak yükü yarattı.',
    targetEn: 'Far from reducing bureaucracy, the new rule created extra paperwork.',
    alternatives: [
      'Far from cutting bureaucracy, the new rule created extra paperwork.'
    ],
    explanation: '"Instead of" yerine "Far from + V-ing" tam tersi bir etkiyi güçlü bir retorikle vurgular.'
  },
  {
    id: 'para-24',
    level: 'C1',
    cue: 'HAD IT NOT BEEN FOR',
    baseEn: 'If the engineering team had not acted quickly, the outage would have lasted hours.',
    baseTr: 'Mühendislik ekibi hızlı davranmasaydı kesinti saatlerce sürerdi.',
    targetEn: 'Had it not been for the engineering team acting quickly, the outage would have lasted hours.',
    alternatives: [
      'Had it not been for the engineering team\'s quick action, the outage would have lasted for hours.',
      'Had it not been for the engineering team\'s quick action, the outage would have lasted hours.'
    ],
    explanation: '"Had it not been for + isim/gerund" (... olmasaydı) ifadesinin en rafine C1 formudur.'
  }
];
