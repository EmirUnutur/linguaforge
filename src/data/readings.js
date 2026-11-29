/**
 * Readlang-Inspired Interactive B1-C1 Reading Passages (5 Articles)
 * Target words wrapped in [[word]] become clickable in the UI with instant TR translation,
 * IPA, pronunciation, and 1-click "+ Kelime Kartlarıma Ekle" SRS export!
 */

export const READINGS_DATA = [
  {
    id: 'read-b1-01',
    level: 'B1',
    title: 'How Flexible Work Is Reshaping Everyday Cities',
    subtitle: 'Uzaktan çalışmanın şehir yaşamı ve günlük alışkanlıklar üzerindeki etkisi',
    readTime: '3 dk',
    source: 'BBC / CEFR B1 Editorial Style',
    paragraphs: [
      'Over the past few years, there has been a [[noticeable]] [[shift]] in how professionals organize their working week. Rather than commuting five days in a row, millions of employees now split their time between home and the office.',
      'This [[flexible]] model has had a [[significant]] effect on local neighborhoods. Cafés and small libraries outside downtown business districts are busier than ever, while city centers are trying to [[adapt]] by turning empty office floors into housing and cultural spaces.',
      'Still, working remotely requires [[consistent]] habits. Without clear boundaries, many people [[struggle]] to switch off in the evening. Experts suggest that setting a daily [[priority]] list and taking short walks remain [[essential]] for staying healthy and [[productive]].'
    ],
    glossary: {
      noticeable: { tr: 'fark edilir, belirgin', ipa: '/ˈnəʊtɪsəbl/', pos: 'adj.', level: 'B1', def: 'Easy to see or notice.' },
      shift: { tr: 'değişim, yönelim', ipa: '/ʃɪft/', pos: 'n.', level: 'B1', def: 'A change in direction, opinion, or pattern.' },
      flexible: { tr: 'esnek', ipa: '/ˈfleksəbl/', pos: 'adj.', level: 'B1', def: 'Able to change easily according to circumstances.' },
      significant: { tr: 'önemli, kayda değer', ipa: '/sɪɡˈnɪfɪkənt/', pos: 'adj.', level: 'B1', def: 'Large or important enough to have an effect.' },
      adapt: { tr: 'uyum sağlamak', ipa: '/əˈdæpt/', pos: 'v.', level: 'B1', def: 'To change your behavior or design for new conditions.' },
      consistent: { tr: 'tutarlı, istikrarlı', ipa: '/kənˈsɪstənt/', pos: 'adj.', level: 'B2', def: 'Always behaving or happening in a similar, steady way.' },
      struggle: { tr: 'zorlanmak, mücadele etmek', ipa: '/ˈstrʌɡl/', pos: 'v.', level: 'B1', def: 'To experience difficulty while trying to do something.' },
      priority: { tr: 'öncelik', ipa: '/praɪˈɒrəti/', pos: 'n.', level: 'B1', def: 'Something more important than other tasks.' },
      essential: { tr: 'temel, vazgeçilmez', ipa: '/ɪˈsenʃl/', pos: 'adj.', level: 'B1', def: 'Completely necessary.' },
      productive: { tr: 'verimli, üretken', ipa: '/prəˈdʌktɪv/', pos: 'adj.', level: 'B1', def: 'Achieving significant useful results.' }
    },
    questions: [
      {
        q: 'How are city centers responding to fewer daily commuters?',
        options: [
          'By closing local cafés in residential areas',
          'By converting vacant office spaces into homes and cultural hubs',
          'By requiring companies to work five days in the office',
          'By reducing public transport prices'
        ],
        answerIndex: 1
      },
      {
        q: 'What common problem do remote workers face according to the article?',
        options: [
          'Finding affordable neighborhood cafés',
          'Difficulty disconnecting from work in the evening',
          'Lack of reliable internet access',
          'Spending too much time commuting'
        ],
        answerIndex: 1
      },
      {
        q: 'Which habit do experts recommend for remote workers?',
        options: [
          'Working longer hours without breaks',
          'Checking emails late at night',
          'Setting clear priorities and taking brief walks',
          'Avoiding local libraries'
        ],
        answerIndex: 2
      }
    ]
  },
  {
    id: 'read-b2-01',
    level: 'B2',
    title: 'The Hidden Cost of Decision Fatigue',
    subtitle: 'Gün içindeki yüzlerce küçük seçimin zihinsel enerjimizi tüketme biçimi',
    readTime: '4 dk',
    source: 'Oxford 5000 / Psychology B2',
    paragraphs: [
      'Every day, the average adult makes thousands of micro-choices—from what to reply to first in an inbox to which route to take home. Psychologists warn that this constant mental sorting gradually [[diminishes]] our capacity for sound judgment, a phenomenon known as decision fatigue.',
      'Once mental energy runs low, people become [[reluctant]] to evaluate complex trade-offs. Instead, they either make impulsive choices or postpone action altogether. This explains why important negotiations late in the afternoon often produce less [[coherent]] outcomes than morning sessions.',
      'Fortunately, simple structural habits can [[enhance]] mental clarity. By automating minor routines—such as planning meals or setting a fixed study slot—you [[allocate]] your sharpest focus to [[crucial]] decisions rather than wasting it on trivial details.'
    ],
    glossary: {
      diminishes: { tr: 'azaltır, zayıflatır', ipa: '/dɪˈmɪnɪʃɪz/', pos: 'v.', level: 'B2', def: 'Makes smaller, weaker, or less effective.' },
      reluctant: { tr: 'isteksiz, çekimser', ipa: '/rɪˈlʌktənt/', pos: 'adj.', level: 'B2', def: 'Unwilling and hesitant to do something.' },
      coherent: { tr: 'tutarlı, bütünlüklü', ipa: '/kəʊˈhɪərənt/', pos: 'adj.', level: 'B2', def: 'Logical and well-structured.' },
      enhance: { tr: 'geliştirmek, artırmak', ipa: '/ɪnˈhɑːns/', pos: 'v.', level: 'B2', def: 'To improve quality, strength, or clarity.' },
      allocate: { tr: 'tahsis etmek, ayırmak', ipa: '/ˈæləkeɪt/', pos: 'v.', level: 'B2', def: 'To assign resources or attention for a specific goal.' },
      crucial: { tr: 'kritik, belirleyici', ipa: '/ˈkruːʃl/', pos: 'adj.', level: 'B2', def: 'Of decisive importance.' }
    },
    questions: [
      {
        q: 'What typically happens when someone experiences decision fatigue?',
        options: [
          'They carefully analyze every minor trade-off',
          'They act impulsively or avoid deciding altogether',
          'They perform better in late-afternoon negotiations',
          'They stop noticing trivial details completely'
        ],
        answerIndex: 1
      },
      {
        q: 'Why does the article recommend automating minor daily routines?',
        options: [
          'To save money on meals and commuting',
          'To eliminate the need for morning meetings',
          'To preserve peak cognitive focus for high-stakes choices',
          'To increase the number of micro-choices made each day'
        ],
        answerIndex: 2
      },
      {
        q: 'What does "diminishes" mean in the first paragraph?',
        options: ['Gradually weakens', 'Suddenly triggers', 'Completely doubles', 'Publicly announces'],
        answerIndex: 0
      }
    ]
  },
  {
    id: 'read-b2-02',
    level: 'B2',
    title: 'Why Active Recall Beats Passive Highlighting',
    subtitle: 'Dil öğreniminde neden test etmek ve cümle kurmak okumaktan çok daha kalıcıdır?',
    readTime: '4 dk',
    source: 'Cognitive Science B2',
    paragraphs: [
      'When learners prepare for an advanced language exam, many rely on re-reading notes and highlighting pages in bright neon ink. While this creates a comfortable sense of familiarity, cognitive researchers emphasize that passive review rarely builds [[substantial]] long-term retention.',
      'By contrast, [[deliberate]] retrieval—forcing your brain to translate a Turkish sentence into English from scratch before checking the answer—strengthens neural pathways far more effectively. Even when you make an error, correcting it immediately helps you [[absorb]] the underlying pattern.',
      'Combining retrieval with spaced repetition is especially powerful. Rather than cramming fifty words in one sitting, reviewing tricky items right before they fade makes fluency not just [[feasible]], but virtually [[inevitable]] over time.'
    ],
    glossary: {
      substantial: { tr: 'önemli ölçüde, hatırı sayılır', ipa: '/səbˈstænʃl/', pos: 'adj.', level: 'B2', def: 'Large in amount, value, or importance.' },
      deliberate: { tr: 'bilinçli, amaçlı, odaklı', ipa: '/dɪˈlɪbərət/', pos: 'adj.', level: 'B2', def: 'Done intentionally with careful thought.' },
      absorb: { tr: 'özümsemek, kavramak', ipa: '/əbˈzɔːb/', pos: 'v.', level: 'B2', def: 'To take in and fully understand information.' },
      feasible: { tr: 'uygulanabilir, mümkün', ipa: '/ˈfiːzəbl/', pos: 'adj.', level: 'B2', def: 'Practical and achievable.' },
      inevitable: { tr: 'kaçınılmaz', ipa: '/ɪnˈevɪtəbl/', pos: 'adj.', level: 'B2', def: 'Certain to happen; unavoidable.' }
    },
    questions: [
      {
        q: 'Why can highlighting textbooks be misleading for learners?',
        options: [
          'It takes too little time to complete',
          'It produces a feeling of familiarity without deep retention',
          'It prevents learners from using spaced repetition',
          'It only works for beginner vocabulary'
        ],
        answerIndex: 1
      },
      {
        q: 'What makes making a mistake during active translation useful?',
        options: [
          'Prompt correction reinforces the real grammatical pattern',
          'It proves that the learner should study easier levels',
          'It replaces the need for spaced repetition',
          'It eliminates the need to read native articles'
        ],
        answerIndex: 0
      },
      {
        q: 'According to the text, when should tricky flashcards ideally be reviewed?',
        options: [
          'Fifty times in a single evening',
          'Only after completely forgetting them for a year',
          'Right before the memory starts to fade',
          'Exclusively through multiple-choice quizzes'
        ],
        answerIndex: 2
      }
    ]
  },
  {
    id: 'read-c1-01',
    level: 'C1',
    title: 'Algorithmic Feeds and the Erosion of Nuance',
    subtitle: 'Öneri algoritmaları kamusal tartışmadaki ince ayrımları nasıl aşındırıyor?',
    readTime: '5 dk',
    source: 'C1 Academic / Economist Style',
    paragraphs: [
      'Recommendation engines have become [[ubiquitous]] gatekeepers of modern discourse. Designed primarily to maximize watch time, these systems rarely reward measured reflection; instead, they amplify outrage because emotional intensity reliably keeps users scrolling.',
      'Not only does this dynamic [[exacerbate]] polarization, but it also strips complex policy debates of vital [[nuance]]. Careful experts who acknowledge uncertainty are routinely drowned out by commentators offering confident, albeit [[tenuous]], generalizations.',
      'What is required is a [[pragmatic]] rethink of platform incentives. Researchers increasingly [[advocate]] for transparency audits that [[scrutinize]] ranking metrics, arguing that without independent oversight, opaque algorithms will continue to [[undermine]] informed democratic debate.'
    ],
    glossary: {
      ubiquitous: { tr: 'her yerde mevcut, alabildiğine yaygın', ipa: '/juːˈbɪkwɪtəs/', pos: 'adj.', level: 'C1', def: 'Present or found everywhere.' },
      exacerbate: { tr: 'daha da kötüleştirmek, körüklemek', ipa: '/ɪɡˈzæsəbeɪt/', pos: 'v.', level: 'C1', def: 'To make a bad situation worse.' },
      nuance: { tr: 'ince ayrım, nüans', ipa: '/ˈnjuːɑːns/', pos: 'n.', level: 'C1', def: 'A subtle difference in meaning or tone.' },
      tenuous: { tr: 'zayıf, dayanaksız', ipa: '/ˈtenjuəs/', pos: 'adj.', level: 'C1', def: 'Very weak or slight; lacking solid backing.' },
      pragmatic: { tr: 'pragmatik, gerçekçi ve çözüm odaklı', ipa: '/præɡˈmætɪk/', pos: 'adj.', level: 'C1', def: 'Focused on practical, realistic solutions.' },
      advocate: { tr: 'savunmak, desteklemek', ipa: '/ˈædvəkeɪt/', pos: 'v.', level: 'C1', def: 'To publicly recommend or support a policy.' },
      scrutinize: { tr: 'titizlikle incelemek', ipa: '/ˈskruːtənaɪz/', pos: 'v.', level: 'C1', def: 'To examine closely and critically.' },
      undermine: { tr: 'baltalamak, temelden zayıflatmak', ipa: '/ˌʌndəˈmaɪn/', pos: 'v.', level: 'C1', def: 'To gradually weaken trust or effectiveness.' }
    },
    questions: [
      {
        q: 'Why do recommendation algorithms tend to favor outraged commentary?',
        options: [
          'Experts refuse to publish on social media',
          'High emotional intensity keeps users engaged longer',
          'Users explicitly request more polarized feeds',
          'Transparency audits require emotional content'
        ],
        answerIndex: 1
      },
      {
        q: 'In paragraph 2, what contrast does the author draw?',
        options: [
          'Between cautious experts acknowledging uncertainty and loud, weakly supported claims',
          'Between print newspapers and academic journals',
          'Between European and American tech companies',
          'Between older and younger internet users'
        ],
        answerIndex: 0
      },
      {
        q: 'What solution do researchers propose in the final paragraph?',
        options: [
          'Banning online debates altogether',
          'Replacing human journalists with AI systems',
          'Independent transparency audits of ranking metrics',
          'Increasing daily watch-time targets'
        ],
        answerIndex: 2
      }
    ]
  },
  {
    id: 'read-c1-02',
    level: 'C1',
    title: 'Designing Resilient Cities for a Warming Climate',
    subtitle: 'İklim baskısına karşı dayanıklı kent altyapıları ve ekonomik dengeler',
    readTime: '5 dk',
    source: 'C1 Policy & AWL Style',
    paragraphs: [
      'As heatwaves reach [[unprecedented]] intensities, urban planners can no longer rely on infrastructure built for twentieth-century weather patterns. Expanding shaded transit corridors and permeable pavements is now seen as a [[prudent]] investment rather than a luxury.',
      'Critics occasionally argue that green retrofits are too expensive; however, [[empirical]] studies from coastal municipalities tell a [[compelling]] story. Every euro spent upfront to [[mitigate]] flood and heat damage saves several times as much in emergency repairs.',
      'Be that as it may, technical fixes alone cannot succeed without public buy-in. Municipalities that [[facilitate]] neighborhood participation build communities that are not only physically safer, but socially far more [[resilient]] when disruptions strike.'
    ],
    glossary: {
      unprecedented: { tr: 'eşi benzeri görülmemiş', ipa: '/ʌnˈpresɪdentɪd/', pos: 'adj.', level: 'C1', def: 'Never done or experienced before.' },
      prudent: { tr: 'sağgörülü, tedbirli', ipa: '/ˈpruːdnt/', pos: 'adj.', level: 'C1', def: 'Showing sensible foresight and caution.' },
      empirical: { tr: 'ampirik, veriye/gözleme dayalı', ipa: '/ɪmˈpɪrɪkl/', pos: 'adj.', level: 'C1', def: 'Verified through real-world observation or data.' },
      compelling: { tr: 'ikna edici, çarpıcı', ipa: '/kəmˈpelɪŋ/', pos: 'adj.', level: 'C1', def: 'Convincing and hard to ignore.' },
      mitigate: { tr: 'hafifletmek, zararını azaltmak', ipa: '/ˈmɪtɪɡeɪt/', pos: 'v.', level: 'C1', def: 'To lessen the severity of harm or risk.' },
      facilitate: { tr: 'kolaylaştırmak, önünü açmak', ipa: '/fəˈsɪlɪteɪt/', pos: 'v.', level: 'C1', def: 'To make an action or process easier.' },
      resilient: { tr: 'dayanıklı, çabuk toparlanan', ipa: '/rɪˈzɪliənt/', pos: 'adj.', level: 'C1', def: 'Able to recover swiftly from shocks.' }
    },
    questions: [
      {
        q: 'How do empirical studies counter the argument that green retrofits are too costly?',
        options: [
          'They prove retrofits require no upfront spending',
          'They show preventive upgrades save far more in avoided emergency repairs',
          'They recommend abandoning coastal cities',
          'They rely solely on theoretical economic models'
        ],
        answerIndex: 1
      },
      {
        q: 'According to the final paragraph, what is essential alongside physical infrastructure?',
        options: [
          'Strictly top-down engineering decisions',
          'Eliminating public transit corridors',
          'Active neighborhood participation and public buy-in',
          'Delaying reforms until next decade'
        ],
        answerIndex: 2
      },
      {
        q: 'What does "prudent" imply about shaded transit corridors?',
        options: [
          'They are a wise, forward-looking precaution',
          'They are an outdated twentieth-century design',
          'They are overly risky for municipalities',
          'They are aesthetically unattractive'
        ],
        answerIndex: 0
      }
    ]
  }
];
