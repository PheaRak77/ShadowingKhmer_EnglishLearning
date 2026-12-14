// New Lessons:
// 1. Stage 7 — Text, Spelling & Pronunciation Sounds (5 interactive sound & IPA lessons)
// 2. Old-Stage Curriculum Gaps — Grammar Vocabulary & Confusing Pairs (5 lessons for Stages 2, 3 & 5)

export const STAGE_2_GAP_LESSONS = [
  {
    id: 'indefinite-pronouns',
    stageId: 2,
    level: 'Elementary',
    title: 'Someone, anyone, no one, everyone & something / anything / nothing',
    shortEn:
      'Use some- in positive sentences & offers, any- in questions & negatives, no- with positive verbs, and every- for all — always with a SINGULAR verb!',
    shortKm:
      'ប្រើ some- ក្នុងប្រយោគស្រប និងការស្នើ, any- ក្នុងសំណួរ និងបដិសេធ, no- ជាមួយកិរិយាសព្ទស្រប, និង every- សម្រាប់ទាំងអស់ — ហើយប្រើកិរិយាសព្ទឯកវចនៈជានិច្ច!',
    vocab: [
      { word: 'someone / somebody', ipa: '/ˈsʌmwʌn/', pos: 'pron.', km: 'នរណាម្នាក់ (ប្រយោគស្រប)', example: 'Someone is waiting outside.' },
      { word: 'anyone / anybody', ipa: '/ˈeniwʌn/', pos: 'pron.', km: 'នរណាម្នាក់ (សំណួរ/បដិសេធ)', example: 'Did anyone call me?' },
      { word: 'no one / nobody', ipa: '/ˈnəʊ wʌn/', pos: 'pron.', km: 'គ្មាននរណាម្នាក់', example: 'No one knows the password.' },
      { word: 'everything', ipa: '/ˈevriθɪŋ/', pos: 'pron.', km: 'អ្វីៗទាំងអស់', example: 'Everything looks ready.' },
      { word: 'nowhere', ipa: '/ˈnəʊweə(r)/', pos: 'adv.', km: 'គ្មានទីកន្លែងណាទេ', example: 'There is nowhere to park.' },
    ],
    steps: [
      {
        number: 1,
        title: 'The 4×3 Grid: People, Things & Places',
        explanationEn:
          'Combine some-, any-, no-, every- with -one/-body (people), -thing (things), and -where (places). All of these words take a SINGULAR verb (is / has / knows).',
        explanationKm:
          'ផ្សំ some-, any-, no-, every- ជាមួយ -one/-body (មនុស្ស), -thing (វត្ថុ) និង -where (ទីកន្លែង)។ ពាក្យទាំងនេះត្រូវប្រើកិរិយាសព្ទឯកវចនៈ (is / has / knows) ជានិច្ច។',
        table: {
          headers: ['PREFIX', 'PEOPLE', 'THINGS', 'PLACES', 'WHEN TO USE'],
          rows: [
            ['some-', 'someone / somebody', 'something', 'somewhere', 'Positive & polite offers'],
            ['any-', 'anyone / anybody', 'anything', 'anywhere', 'Questions & negatives (not + any-)'],
            ['no-', 'no one / nobody', 'nothing', 'nowhere', 'Negative meaning + POSITIVE verb'],
            ['every-', 'everyone / everybody', 'everything', 'everywhere', 'All people / things / places'],
          ],
        },
        noteEn:
          'Never use a double negative! Say "I didn\'t see anything" OR "I saw nothing" — NEVER "I didn\'t see nothing".',
        noteKm:
          'ហាមប្រើបដិសេធពីរដង! និយាយ "I didn\'t see anything" ឬ "I saw nothing" — ហាមនិយាយ "I didn\'t see nothing"។',
        examples: [
          { en: 'Everyone is ready to start the lesson.', km: 'មនុស្សគ្រប់គ្នាត្រៀមខ្លួនរួចរាល់ដើម្បីចាប់ផ្តើមមេរៀន។' },
          { en: "I looked everywhere, but I couldn't find anything.", km: 'ខ្ញុំបានរកគ្រប់ទីកន្លែង ប៉ុន្តែរកមិនឃើញអ្វីសោះ។' },
        ],
      },
      {
        number: 2,
        title: 'Adjectives Go AFTER Indefinite Pronouns',
        explanationEn:
          'Unlike normal nouns ("something new", NOT "new something"), adjectives always come right AFTER words like something, anything, nothing, and someone.',
        explanationKm:
          'ខុសពីនាមធម្មតា គុណនាមត្រូវដាក់នៅ "ខាងក្រោយ" ពាក្យ something, anything, nothing, someone ជានិច្ច (ឧ. something new មិនមែន new something ទេ)។',
        examples: [
          { en: 'Would you like something cold to drink?', km: 'តើអ្នកចង់ពិសាអ្វីត្រជាក់ៗទេ?' },
          { en: "There's nothing wrong with asking for help.", km: 'គ្មានអ្វីខុសទេក្នុងការសុំជំនួយ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Listen! ___ is knocking on the front door.',
        options: ['Anyone', 'Someone', 'No one', 'Everything'],
        correctIndex: 1,
        explanationEn: 'Positive statement about an unknown person -> use "Someone".',
        explanationKm: 'ប្រយោគស្របនិយាយពីមនុស្សមិនស្គាល់ម្នាក់ -> ប្រើ "Someone"។',
      },
      {
        question: 'Everything ___ very expensive in that airport shop.',
        options: ['are', 'were', 'is', 'have'],
        correctIndex: 2,
        explanationEn: '"Everything" is always grammatically singular -> "Everything is...".',
        explanationKm: '"Everything" ប្រើជាមួយកិរិយាសព្ទឯកវចនៈជានិច្ច -> "Everything is..."។',
      },
      {
        question: 'I did not tell ___ about our plan.',
        options: ['nobody', 'no one', 'anyone', 'someone'],
        correctIndex: 2,
        explanationEn: 'With a negative verb ("did not tell"), use "anyone" (avoid double negative).',
        explanationKm: 'ពេលមានកិរិយាសព្ទបដិសេធ ("did not tell") ត្រូវប្រើ "anyone"។',
      },
      {
        question: 'Let us try ___ for dinner tonight.',
        options: ['new something', 'something new', 'anything new', 'nothing new'],
        correctIndex: 1,
        explanationEn: 'Adjectives always follow indefinite pronouns -> "something new".',
        explanationKm: 'គុណនាមត្រូវនៅក្រោយ something -> "something new"។',
      },
    ],
  },
  {
    id: 'reflexive-pronouns-each-other',
    stageId: 2,
    level: 'Elementary',
    title: 'Reflexive pronouns: myself, yourself, themselves vs each other',
    shortEn:
      'Use myself/yourself/himself/themselves when the subject and object are the SAME person; use "each other" when two people act on one another.',
    shortKm:
      'ប្រើ myself/yourself/themselves ពេលប្រធាន និងកម្មបទជាមនុស្សតែមួយ និងប្រើ "each other" ពេលមនុស្សពីរនាក់ធ្វើអំពើដាក់គ្នាទៅវិញទៅមក។',
    vocab: [
      { word: 'myself', ipa: '/maɪˈself/', pos: 'pron.', km: 'ខ្លួនខ្ញុំផ្ទាល់', example: 'I taught myself English.' },
      { word: 'yourself / yourselves', ipa: '/jɔːˈself/', pos: 'pron.', km: 'ខ្លួនអ្នកផ្ទាល់ (ឯកវចនៈ/ពហុវចនៈ)', example: 'Please help yourselves!' },
      { word: 'themselves', ipa: '/ðəmˈselvz/', pos: 'pron.', km: 'ពួកគេខ្លួនឯង', example: 'They built the house themselves.' },
      { word: 'by myself', ipa: '/baɪ maɪˈself/', pos: 'phr.', km: 'តែម្នាក់ឯង / ដោយគ្មានអ្នកជួយ', example: 'She traveled by herself.' },
      { word: 'each other', ipa: '/iːtʃ ˈʌðə(r)/', pos: 'pron.', km: 'គ្នាទៅវិញទៅមក', example: 'We call each other every weekend.' },
    ],
    steps: [
      {
        number: 1,
        title: 'All 8 Reflexive Pronouns + "by myself"',
        explanationEn:
          'Singular forms end in -self, plural forms end in -selves. Notice "by + reflexive pronoun" means alone or without any help.',
        explanationKm:
          'ទម្រង់ឯកវចនៈបញ្ចប់ដោយ -self ឯពហុវចនៈបញ្ចប់ដោយ -selves។ ចំណាំថា "by + reflexive pronoun" មានន័យថា តែម្នាក់ឯង ឬដោយគ្មានអ្នកជួយ។',
        table: {
          headers: ['SUBJECT', 'REFLEXIVE', 'EXAMPLE'],
          rows: [
            ['I / you (1)', 'myself / yourself', 'I cut myself while cooking.'],
            ['he / she / it', 'himself / herself / itself', 'He introduced himself politely.'],
            ['we / you (2+) / they', 'ourselves / yourselves / themselves', 'We enjoyed ourselves at the party.'],
          ],
        },
        noteEn:
          'Never say "hisself" or "theirselves" — the correct English forms are "himself" and "themselves".',
        noteKm:
          'ហាមនិយាយ "hisself" ឬ "theirselves" — ទម្រង់ត្រឹមត្រូវគឺ "himself" និង "themselves"។',
        examples: [
          { en: 'She learned to speak English by herself.', km: 'នាងបានរៀននិយាយភាសាអង់គ្លេសដោយខ្លួនឯង។' },
          { en: 'Help yourself to some fresh fruit!', km: 'សូមយកផ្លែឈើស្រស់ញ៉ាំដោយសេរី (តាមសម្រួល)!' },
        ],
      },
      {
        number: 2,
        title: 'Themselves vs Each other (Crucial Difference)',
        explanationEn:
          '"They looked at themselves" = each person looked in a mirror at their own face. "They looked at each other" = Person A looked at Person B, and B looked at A.',
        explanationKm:
          '"They looked at themselves" = ម្នាក់ៗមើលខ្លួនឯងក្នុងកញ្ចក់។ "They looked at each other" = A មើល B ហើយ B មើល A (គ្នាទៅវិញទៅមក)។',
        examples: [
          { en: 'Good friends always help each other.', km: 'មិត្តល្អតែងតែជួយគ្នាទៅវិញទៅមកជានិច្ច។' },
          { en: 'They blamed themselves for the mistake.', km: 'ពួកគេបានបន្ទោសខ្លួនឯងចំពោះកំហុសនោះ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Dara and Sokha have known ___ since primary school.',
        options: ['themselves', 'each other', 'himself', 'by themselves'],
        correctIndex: 1,
        explanationEn: 'Two people knowing one another -> use "each other".',
        explanationKm: 'មនុស្សពីរនាក់ស្គាល់គ្នាទៅវិញទៅមក -> ប្រើ "each other"។',
      },
      {
        question: 'No one helped me — I fixed the laptop ___.',
        options: ['by myself', 'myself', 'each other', 'Both A and B work naturally'],
        correctIndex: 3,
        explanationEn: 'Both "myself" (emphasis) and "by myself" (alone/without help) are natural here.',
        explanationKm: 'ទាំង "myself" និង "by myself" សុទ្ធតែប្រើបានត្រឹមត្រូវក្នុងប្រយោគនេះ។',
      },
      {
        question: 'Be careful with that sharp knife or you will cut ___!',
        options: ['you', 'yours', 'yourself', 'myself'],
        correctIndex: 2,
        explanationEn: 'Subject is "you" acting on the same person -> "yourself".',
        explanationKm: 'ប្រធាន "you" ធ្វើអំពើលើខ្លួនឯង -> "yourself"។',
      },
    ],
  },
];

export const STAGE_3_GAP_LESSONS = [
  {
    id: 'confusing-grammar-vocab',
    stageId: 3,
    level: 'Elementary',
    title: 'Grammar Vocab: Make vs Do, Say vs Tell & Borrow vs Lend',
    shortEn:
      'Master the most commonly confused English grammar-vocabulary verb pairs with clear collocations and exact sentence structures.',
    shortKm:
      'សិក្សាពាក្យសព្ទវេយ្យាករណ៍ដែលងាយច្រឡំបំផុត៖ make vs do, say vs tell, borrow vs lend ជាមួយឧទាហរណ៍ប្រើប្រាស់ពិតៗ។',
    vocab: [
      { word: 'make a mistake / decision', ipa: '/meɪk ə mɪˈsteɪk/', pos: 'phr.', km: 'បង្កើតកំហុស / សម្រេចចិត្ត', example: "Don't worry if you make a mistake." },
      { word: 'do homework / exercise', ipa: '/duː ˈhəʊmwɜːk/', pos: 'phr.', km: 'ធ្វើកិច្ចការផ្ទះ / ហាត់ប្រាណ', example: 'I do my homework after dinner.' },
      { word: 'say something (to sb)', ipa: '/seɪ ˈsʌmθɪŋ/', pos: 'v.', km: 'និយាយអ្វីមួយ (ទៅកាន់នរណា)', example: 'She said hello to everyone.' },
      { word: 'tell someone (sth)', ipa: '/tel ˈsʌmwʌn/', pos: 'v.', km: 'ប្រាប់នរណាម្នាក់ (ត្រូវមានមនុស្ស)', example: 'Please tell me the truth.' },
      { word: 'borrow (from) / lend (to)', ipa: '/ˈbɒrəʊ/ · /lend/', pos: 'v.', km: 'ខ្ចីគេ (យកមក) / ឱ្យគេខ្ចី (ហុចទៅ)', example: 'Can I borrow your pen? / Lend it to me.' },
    ],
    steps: [
      {
        number: 1,
        title: 'Make vs Do (Creating vs Tasks & Work)',
        explanationEn:
          'Use MAKE when you create, build, or produce something (make coffee, make a plan, make a mistake, make money). Use DO for tasks, jobs, duties, and general activities (do homework, do housework, do your best).',
        explanationKm:
          'ប្រើ MAKE ពេលបង្កើត ឬផលិតអ្វីថ្មី (ធ្វើកាហ្វេ, រៀបផែនការ, បង្កើតកំហុស, រកលុយ)។ ប្រើ DO សម្រាប់ការងារ កិច្ចការប្រចាំថ្ងៃ និងសកម្មភាពទូទៅ (ធ្វើកិច្ចការផ្ទះ, ការងារផ្ទះ, ខំប្រឹងឱ្យអស់ពីសមត្ថភាព)។',
        table: {
          headers: ['USE MAKE', 'USE DO'],
          rows: [
            ['make coffee / dinner / breakfast', 'do homework / housework / the dishes'],
            ['make a mistake / a decision / a plan', 'do your best / a favor / business'],
            ['make money / friends / noise', 'do exercise / research / shopping'],
          ],
        },
        examples: [
          { en: "Let's make a clear study plan and do our best.", km: 'តោះរៀបផែនការសិក្សាឱ្យច្បាស់ ហើយខំប្រឹងឱ្យអស់ពីសមត្ថភាព។' },
          { en: 'Can you do me a favor? Wait just two minutes.', km: 'តើអ្នកអាចជួយខ្ញុំមួយបានទេ? រង់ចាំតែ ២ នាទីសិន។' },
        ],
      },
      {
        number: 2,
        title: 'Say vs Tell & Borrow vs Lend',
        explanationEn:
          'TELL is always followed by a person ("tell ME", "tell him"). SAY focuses on the words ("say hello", "say that..."). BORROW = take temporarily FROM someone; LEND = give temporarily TO someone.',
        explanationKm:
          'TELL ត្រូវតែមានមនុស្សនៅពីក្រោយ ("tell ME", "tell him")។ SAY ផ្តោតលើពាក្យសម្តី ("say hello", "say that...")។ BORROW = ខ្ចីគេយកមកប្រើ; LEND = ឱ្យគេខ្ចីទៅ។',
        examples: [
          { en: 'He told me that the meeting starts at nine.', km: 'គាត់បានប្រាប់ខ្ញុំថា ការប្រជុំចាប់ផ្តើមម៉ោង ៩។' },
          { en: 'Could you lend me your charger? Mine is broken.', km: 'តើអ្នកអាចឱ្យខ្ញុំខ្ចីឆ្នាំងសាកបន្តិចបានទេ? របស់ខ្ញុំខូចហើយ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Everyone can ___ mistakes when learning a new language.',
        options: ['do', 'make', 'take', 'have'],
        correctIndex: 1,
        explanationEn: 'Always say "make a mistake / make mistakes" (not do).',
        explanationKm: 'ត្រូវប្រើ "make a mistake / make mistakes" ជានិច្ច (មិនប្រើ do ទេ)។',
      },
      {
        question: 'Did she ___ you why she arrived late?',
        options: ['say', 'speak', 'tell', 'talk'],
        correctIndex: 2,
        explanationEn: 'Because the person ("you") follows immediately -> use "tell".',
        explanationKm: 'ដោយសារមានពាក្យមនុស្ស ("you") នៅជាប់ខាងក្រោយ -> ប្រើ "tell"។',
      },
      {
        question: 'Can I ___ your umbrella? I promise to bring it back tomorrow.',
        options: ['lend', 'borrow', 'loan', 'give'],
        correctIndex: 1,
        explanationEn: 'You are taking it temporarily for yourself -> "borrow".',
        explanationKm: 'អ្នកជាអ្នកយកមកប្រើបណ្តោះអាសន្ន -> ប្រើ "borrow"។',
      },
      {
        question: 'I need to ___ the laundry before it rains.',
        options: ['make', 'create', 'do', 'build'],
        correctIndex: 2,
        explanationEn: 'Household chores take DO: "do the laundry", "do the dishes".',
        explanationKm: 'កិច្ចការផ្ទះប្រើ DO៖ "do the laundry", "do the dishes"។',
      },
    ],
  },
  {
    id: 'collocations-adj-verb-prep',
    stageId: 3,
    level: 'Intermediate',
    title: 'Grammar Vocab: Adjective & Verb + Preposition Collocations',
    shortEn:
      'Many English adjectives and verbs pair with one specific preposition (afraid of, depend on, wait for, listen to) — learn them together as chunks.',
    shortKm:
      'គុណនាម និងកិរិយាសព្ទអង់គ្លេសជាច្រើនត្រូវផ្គូផ្គងជាមួយធ្នាក់ជាក់លាក់មួយ (afraid of, depend on, wait for, listen to) — រៀនវាជាមួយគ្នាជាឃ្លា។',
    vocab: [
      { word: 'afraid of', ipa: '/əˈfreɪd əv/', pos: 'adj.+prep.', km: 'ខ្លាច...', example: "Don't be afraid of making mistakes." },
      { word: 'proud of', ipa: '/praʊd əv/', pos: 'adj.+prep.', km: 'មានមោទនភាពចំពោះ...', example: 'We are proud of your progress.' },
      { word: 'depend on', ipa: '/dɪˈpend ɒn/', pos: 'v.+prep.', km: 'អាស្រ័យលើ...', example: 'It depends on the traffic.' },
      { word: 'listen to', ipa: '/ˈlɪsən tuː/', pos: 'v.+prep.', km: 'ស្តាប់...', example: 'Listen to the native speaker carefully.' },
      { word: 'apologize for', ipa: '/əˈpɒlədʒaɪz fɔː(r)/', pos: 'v.+prep.', km: 'សុំទោសចំពោះ...', example: 'He apologized for being late.' },
    ],
    steps: [
      {
        number: 1,
        title: 'Must-Know Adjective + Preposition Pairs',
        explanationEn:
          'If a verb follows these prepositions, it always takes -ing (interested in learning, good at speaking).',
        explanationKm:
          'ប្រសិនបើមានកិរិយាសព្ទតាមក្រោយធ្នាក់ទាំងនេះ វាត្រូវថែម -ing ជានិច្ច (ឧ. interested in learning)។',
        table: {
          headers: ['EXPRESSION', 'KHMER MEANING', 'NATURAL EXAMPLE'],
          rows: [
            ['good / bad AT', 'ពូកែ / ខ្សោយខាង', 'She is very good at pronouncing English.'],
            ['interested IN', 'ចាប់អារម្មណ៍លើ', 'I am interested in daily conversation.'],
            ['afraid / scared / proud OF', 'ខ្លាច / មានមោទនភាព', 'Be proud of every new word you learn.'],
            ['different FROM', 'ខុសគ្នាពី', 'Spoken English is different from textbook writing.'],
            ['responsible FOR', 'ទទួលខុសត្រូវលើ', 'You are responsible for your own practice.'],
          ],
        },
        examples: [
          { en: 'My phone is completely different from yours.', km: 'ទូរសព្ទរបស់ខ្ញុំខុសគ្នាទាំងស្រុងពីទូរសព្ទរបស់អ្នក។' },
        ],
      },
      {
        number: 2,
        title: 'High-Frequency Verb + Preposition Pairs',
        explanationEn:
          'Never skip the preposition after these verbs: wait FOR (not "wait you"), listen TO (not "listen music"), look AT (not "look me").',
        explanationKm:
          'កុំភ្លេចដាក់ធ្នាក់ក្រោយកិរិយាសព្ទទាំងនេះឱ្យសោះ៖ wait FOR, listen TO, look AT, agree WITH, depend ON។',
        examples: [
          { en: "I'm waiting for the bus at the corner.", km: 'ខ្ញុំកំពុងរង់ចាំឡានក្រុងនៅកែងផ្លូវ។' },
          { en: 'Everything depends on how often you practice.', km: 'អ្វីៗគ្រប់យ៉ាងអាស្រ័យលើថាតើអ្នកហាត់ញឹកញាប់ប៉ុនណា។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'My decision depends ___ the weather tomorrow.',
        options: ['of', 'to', 'on', 'at'],
        correctIndex: 2,
        explanationEn: 'Always pair "depend" with "on" -> "depends on".',
        explanationKm: '"depend" ត្រូវផ្គូផ្គងជាមួយ "on" ជានិច្ច -> "depends on"។',
      },
      {
        question: 'Could you please listen ___ me for one minute?',
        options: ['at', 'to', 'for', 'on'],
        correctIndex: 1,
        explanationEn: 'Always say "listen to someone / listen to music".',
        explanationKm: 'ត្រូវនិយាយ "listen to" ជានិច្ច។',
      },
      {
        question: 'Her explanation is very different ___ mine.',
        options: ['with', 'from', 'than', 'at'],
        correctIndex: 1,
        explanationEn: 'Standard pairing is "different from".',
        explanationKm: 'ទម្រង់ស្តង់ដារគឺ "different from"។',
      },
    ],
  },
];

export const STAGE_5_GAP_LESSONS = [
  {
    id: 'so-such-either-neither',
    stageId: 5,
    level: 'Intermediate',
    title: 'So vs Such & Both / Either / Neither',
    shortEn:
      'Use "so + adjective" vs "such + (a/an) + adjective + noun", and connect two things smoothly with both...and, either...or, neither...nor.',
    shortKm:
      'ប្រើ "so + គុណនាម" ទល់នឹង "such + (a/an) + គុណនាម + នាម" និងភ្ជាប់វត្ថុពីរដោយប្រើ both...and, either...or, neither...nor។',
    vocab: [
      { word: 'so (+ adj/adv)', ipa: '/səʊ/', pos: 'adv.', km: 'ខ្លាំងណាស់ (តាមដោយគុណនាម)', example: 'This video is so helpful!' },
      { word: 'such (+ noun phrase)', ipa: '/sʌtʃ/', pos: 'det.', km: 'ខ្លាំងណាស់ (តាមដោយនាម)', example: 'It is such a helpful video!' },
      { word: 'both ... and', ipa: '/bəʊθ ... ænd/', pos: 'conj.', km: 'ទាំង ... និង ...', example: 'She speaks both Khmer and English.' },
      { word: 'either ... or', ipa: '/ˈaɪðə(r) ... ɔː(r)/', pos: 'conj.', km: 'ឬមួយ ... ឬមួយ ...', example: 'We can study either today or tomorrow.' },
      { word: 'neither ... nor', ipa: '/ˈnaɪðə(r) ... nɔː(r)/', pos: 'conj.', km: 'មិនទាំង ... ហើយក៏មិន ... ដែរ', example: 'Neither Sam nor Lisa was late.' },
    ],
    steps: [
      {
        number: 1,
        title: 'So vs Such (Strong Emphasis)',
        explanationEn:
          'SO goes directly before an adjective or adverb alone. SUCH goes before a NOUN (with or without an adjective).',
        explanationKm:
          'SO ដាក់នៅពីមុខគុណនាម ឬគុណកិរិយាតែឯង។ SUCH ដាក់នៅពីមុខកន្សោមនាម (មាននាមនៅខាងក្រោយ)។',
        table: {
          headers: ['PATTERN', 'EXAMPLE'],
          rows: [
            ['so + adjective / adverb', 'The accent is SO clear! / He speaks SO smoothly!'],
            ['such + a/an + adj + singular noun', 'It is SUCH A clear accent!'],
            ['such + adj + plural / uncountable noun', 'They gave us SUCH helpful tips! / SUCH good advice!'],
          ],
        },
        examples: [
          { en: 'Shadowing is such an effective way to improve speaking.', km: 'ការហាត់និយាយតាមគឺជាវិធីដ៏មានប្រសិទ្ធភាពខ្លាំងណាស់ដើម្បីពង្រឹងការនិយាយ។' },
        ],
      },
      {
        number: 2,
        title: 'Both / Either / Neither',
        explanationEn:
          'BOTH = the two together (plural verb). EITHER = one OR the other. NEITHER = not one AND not the other (positive verb).',
        explanationKm:
          'BOTH = ទាំងពីរ។ EITHER = មួយណាក៏បាន (ក្នុងចំណោមពីរ)។ NEITHER = មិនមែនទាំងពីរ (ប្រើជាមួយកិរិយាសព្ទស្រប)។',
        examples: [
          { en: 'Neither option is difficult once you practice.', km: 'គ្មានជម្រើសណាមួយពិបាកទេ នៅពេលអ្នកបានហ្វឹកហាត់។' },
          { en: 'Both listening and shadowing build confidence.', km: 'ទាំងការស្តាប់ និងការហាត់និយាយតាម សុទ្ធតែជួយបង្កើនទំនុកចិត្ត។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'It was ___ a useful grammar lesson that I saved it.',
        options: ['so', 'such', 'very', 'too'],
        correctIndex: 1,
        explanationEn: 'There is a noun phrase ("a useful grammar lesson") -> use "such".',
        explanationKm: 'មានកន្សោមនាម ("a useful grammar lesson") -> ប្រើ "such"។',
      },
      {
        question: 'My teacher explains things ___ clearly!',
        options: ['such', 'such a', 'so', 'very much'],
        correctIndex: 2,
        explanationEn: '"clearly" is an adverb alone (no noun) -> use "so".',
        explanationKm: '"clearly" ជាគុណកិរិយាតែឯង (គ្មាននាម) -> ប្រើ "so"។',
      },
      {
        question: '___ tea nor coffee keeps me awake at night.',
        options: ['Both', 'Either', 'Neither', 'So'],
        correctIndex: 2,
        explanationEn: '"Neither ... nor" matches the pair pattern.',
        explanationKm: '"Neither ... nor" ជាគូភ្ជាប់ប្រយោគបដិសេធ។',
      },
    ],
  },
];

export const STAGE_7_PRONUNCIATION_LESSONS = [
  {
    id: 'pronunciation-vowels-pairs',
    stageId: 7,
    level: 'Beginner',
    title: 'Vowels & Spelling: Long vs Short Sounds (/iː/ vs /ɪ/, /uː/ vs /ʊ/)',
    shortEn:
      'In English, vowel length and mouth tension completely change the word meaning! Learn how written text maps to real long vs short vowel sounds.',
    shortKm:
      'ក្នុងភាសាអង់គ្លេស ប្រវែងសំឡេងស្រៈ និងរាងមាត់អាចផ្លាស់ប្តូរន័យពាក្យទាំងស្រុង! រៀនពីរបៀបអានអក្សរ និងបញ្ចេញសំឡេងស្រៈវែង និងស្រៈខ្លី។',
    vocab: [
      { word: 'sheep / ship', ipa: '/ʃiːp/ · /ʃɪp/', pos: 'pair', km: 'ចៀម / កប៉ាល់', example: 'I saw a sheep on the ship.' },
      { word: 'leave / live', ipa: '/liːv/ · /lɪv/', pos: 'pair', km: 'ចាកចេញ / រស់នៅ', example: 'We leave the city where we live.' },
      { word: 'pool / pull', ipa: '/puːl/ · /pʊl/', pos: 'pair', km: 'អាងហែលទឹក / ទាញ', example: 'Pull the rope near the pool.' },
      { word: 'bad / bed', ipa: '/bæd/ · /bed/', pos: 'pair', km: 'អាក្រក់ / គ្រែគេង', example: 'That old bed is not bad.' },
      { word: 'seat / sit', ipa: '/siːt/ · /sɪt/', pos: 'pair', km: 'កៅអីអង្គុយ / អង្គុយ', example: 'Please sit in this seat.' },
    ],
    steps: [
      {
        number: 1,
        title: 'Long /iː/ (Smile & Stretch) vs Short /ɪ/ (Quick & Relaxed)',
        explanationEn:
          'Text written with ee / ea usually sounds long (/iː/) like a big smile: sheep, seat, feel. A single i between consonants is usually short and relaxed (/ɪ/): ship, sit, fill.',
        explanationKm:
          'ពាក្យសរសេរដោយ ee / ea ភាគច្រើនមានសំឡេងវែង (/iː/) ដូចញញឹម៖ sheep, seat, feel។ អក្សរ i តែមួយនៅកណ្តាលព្យញ្ជនៈ មានសំឡេងខ្លី (/ɪ/)៖ ship, sit, fill។',
        soundPairs: [
          { left: 'sheep', leftIpa: '/ʃiːp/', leftKm: 'ចៀម', right: 'ship', rightIpa: '/ʃɪp/', rightKm: 'កប៉ាល់' },
          { left: 'seat', leftIpa: '/siːt/', leftKm: 'កៅអី', right: 'sit', rightIpa: '/sɪt/', rightKm: 'អង្គុយ' },
          { left: 'leave', leftIpa: '/liːv/', leftKm: 'ចាកចេញ', right: 'live', rightIpa: '/lɪv/', rightKm: 'រស់នៅ' },
          { left: 'feel', leftIpa: '/fiːl/', leftKm: 'មានអារម្មណ៍', right: 'fill', rightIpa: '/fɪl/', rightKm: 'បំពេញ' },
        ],
        noteEn:
          'Tap the speaker button on each word above and compare how /iː/ holds steady while /ɪ/ drops quickly!',
        noteKm:
          'សូមចុចរូបឧបករណ៍បំពងសំឡេងលើពាក្យនីមួយៗខាងលើ ហើយស្តាប់ភាពខុសគ្នារវាងសំឡេងវែង /iː/ និងខ្លី /ɪ/!',
        examples: [
          { en: 'Please take a seat and sit comfortably.', km: 'សូមអង្គុយកៅអីឱ្យបានស្រួល។' },
          { en: 'I feel happy when I fill my notebook with new words.', km: 'ខ្ញុំសប្បាយចិត្តពេលបំពេញសៀវភៅកត់ត្រាដោយពាក្យថ្មីៗ។' },
        ],
      },
      {
        number: 2,
        title: 'Wide /æ/ vs Mid /e/ & Round /uː/ vs Relaxed /ʊ/',
        explanationEn:
          'Open your jaw wide for /æ/ (bad, man, pan) vs medium relaxed for /e/ (bed, men, pen). Round your lips tightly for /uː/ (food, pool) vs relaxed for /ʊ/ (foot, pull).',
        explanationKm:
          'បើកមាត់ធំសម្រាប់ /æ/ (bad, man) និងបើកមាត់ធម្មតាសម្រាប់ /e/ (bed, men)។ បបូរមាត់មូលសម្រាប់ /uː/ (pool) និងធូរសម្រាប់ /ʊ/ (pull)។',
        soundPairs: [
          { left: 'man', leftIpa: '/mæn/', leftKm: 'បុរស', right: 'men', rightIpa: '/men/', rightKm: 'ពួកបុរស' },
          { left: 'bad', leftIpa: '/bæd/', leftKm: 'អាក្រក់', right: 'bed', rightIpa: '/bed/', rightKm: 'គ្រែ' },
          { left: 'pool', leftIpa: '/puːl/', leftKm: 'អាងទឹក', right: 'pull', rightIpa: '/pʊl/', rightKm: 'ទាញ' },
          { left: 'fool', leftIpa: '/fuːl/', leftKm: 'មនុស្សល្ងង់', right: 'full', rightIpa: '/fʊl/', rightKm: 'ពេញ' },
        ],
        examples: [
          { en: 'The room is full of men and women.', km: 'បន្ទប់នោះពោរពេញដោយបុរស និងស្ត្រី។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Which pair has the LONG /iː/ sound in the first word and SHORT /ɪ/ in the second?',
        options: ['sit — seat', 'leave — live', 'fill — feel', 'ship — sheep'],
        correctIndex: 1,
        explanationEn: '"leave" (/liːv/) is long /iː/ and "live" (/lɪv/) is short /ɪ/.',
        explanationKm: '"leave" (/liːv/) មានសំឡេងវែង /iː/ ហើយ "live" (/lɪv/) មានសំឡេងខ្លី /ɪ/។',
      },
      {
        question: 'Which spelling pattern almost always gives the long /iː/ sound?',
        options: ['ee / ea (sleep, read)', 'single i (bit, sit)', 'single e (bed, pen)', 'u (full, pull)'],
        correctIndex: 0,
        explanationEn: '"ee" and "ea" (sleep, read, meet, seat) normally produce the long /iː/ sound.',
        explanationKm: '"ee" និង "ea" ភាគច្រើនបញ្ចេញសំឡេងវែង /iː/។',
      },
      {
        question: 'How do "man" (/mæn/) and "men" (/men/) differ?',
        options: [
          '"man" opens the jaw wider (/æ/), "men" is mid-relaxed (/e/)',
          'They sound completely identical',
          '"men" has a longer silent letter',
          '"man" ends with /z/',
        ],
        correctIndex: 0,
        explanationEn: 'Opening your jaw wider distinguishes singular "man" (/æ/) from plural "men" (/e/).',
        explanationKm: 'ការបើកមាត់ធំជាងមុនបែងចែក "man" (/æ/) ពី "men" (/e/)។',
      },
    ],
  },
  {
    id: 'pronunciation-consonants-khmer',
    stageId: 7,
    level: 'Beginner',
    title: 'Clear Consonants: th, v/w, r/l, sh/ch & Final Consonants',
    shortEn:
      'Practice the exact English consonant pairs that Khmer learners often mix up — with tongue placement guides and tap-to-listen minimal pairs.',
    shortKm:
      'ហ្វឹកហាត់ព្យញ្ជនៈអង់គ្លេសសំខាន់ៗដែលអ្នករៀនខ្មែរងាយច្រឡំ (th, v/w, r/l, sh/ch និងសំឡេងចុងពាក្យ) ជាមួយការស្តាប់ផ្ទាល់។',
    vocab: [
      { word: 'think / thank', ipa: '/θɪŋk/ · /θæŋk/', pos: 'v.', km: 'គិត / អរគុណ (ដាក់អណ្តាតកណ្តាលធ្មេញ)', example: 'Thank you for thinking carefully.' },
      { word: 'this / that', ipa: '/ðɪs/ · /ðæt/', pos: 'det.', km: 'នេះ / នោះ (ញ័រសំឡេង)', example: 'This lesson is easier than that one.' },
      { word: 'very / well', ipa: '/ˈveri/ · /wel/', pos: 'adv.', km: 'ខ្លាំង / ល្អ (ខាំបបូរមាត់ vs មូលមាត់)', example: 'She speaks English very well.' },
      { word: 'right / light', ipa: '/raɪt/ · /laɪt/', pos: 'pair', km: 'ត្រឹមត្រូវ / ពន្លឺ', example: 'Turn on the light on the right.' },
      { word: 'watch / wash', ipa: '/wɒtʃ/ · /wɒʃ/', pos: 'pair', km: 'មើល / លាង', example: 'Wash your hands and watch the clock.' },
    ],
    steps: [
      {
        number: 1,
        title: 'TH (/θ/ & /ð/) and V (/v/) vs W (/w/)',
        explanationEn:
          'For TH, place the tip of your tongue gently between your front teeth and blow air (no "t" or "s" stop!). For /v/, touch your top teeth lightly to your bottom lip and vibrate; for /w/, round both lips without touching teeth.',
        explanationKm:
          'សម្រាប់ TH ដាក់ចុងអណ្តាតនៅចន្លោះធ្មេញមុខហើយផ្លុំខ្យល់តិចៗ។ សម្រាប់ /v/ ប៉ះធ្មេញលើទៅបបូរមាត់ក្រោមឱ្យញ័រ; ឯ /w/ ធ្វើបបូរមាត់មូលដោយមិនប៉ះធ្មេញទេ។',
        soundPairs: [
          { left: 'think', leftIpa: '/θɪŋk/', leftKm: 'គិត', right: 'sink', rightIpa: '/sɪŋk/', rightKm: 'លិច' },
          { left: 'three', leftIpa: '/θriː/', leftKm: 'លេខ ៣', right: 'tree', rightIpa: '/triː/', rightKm: 'ដើមឈើ' },
          { left: 'vest', leftIpa: '/vest/', leftKm: 'អាវកាក់', right: 'west', rightIpa: '/west/', rightKm: 'ទិសខាងលិច' },
          { left: 'vine', leftIpa: '/vaɪn/', leftKm: 'វល្លិ', right: 'wine', rightIpa: '/waɪn/', rightKm: 'ស្រាទំពាំងបាយជូរ' },
        ],
        examples: [
          { en: 'Think carefully before you speak.', km: 'គិតឱ្យបានច្បាស់មុននឹងនិយាយ។' },
          { en: 'We visited a very warm village.', km: 'ពួកយើងបានទៅលេងភូមិដ៏កក់ក្តៅមួយ។' },
        ],
      },
      {
        number: 2,
        title: 'R vs L, SH vs CH & Don\'t Drop Word Endings!',
        explanationEn:
          'For /l/, your tongue touches behind your upper teeth; for /r/, curl your tongue back slightly without touching the roof! Also always pronounce ending consonants (/t/, /d/, /k/, /s/, /v/) because "five" ≠ "fine" and "white" ≠ "why".',
        explanationKm:
          'សម្រាប់ /l/ ចុងអណ្តាតប៉ះក្រោយធ្មេញលើ; សម្រាប់ /r/ កោងអណ្តាតទៅក្រោយបន្តិចដោយមិនប៉ះក្រអូមមាត់ទេ! ហើយត្រូវបញ្ចេញសំឡេងចុងពាក្យឱ្យច្បាស់ជានិច្ច។',
        soundPairs: [
          { left: 'right', leftIpa: '/raɪt/', leftKm: 'ត្រឹមត្រូវ', right: 'light', rightIpa: '/laɪt/', rightKm: 'ពន្លឺ' },
          { left: 'rice', leftIpa: '/raɪs/', leftKm: 'បាយ', right: 'lice', rightIpa: '/laɪs/', rightKm: 'ចៃ' },
          { left: 'ship', leftIpa: '/ʃɪp/', leftKm: 'កប៉ាល់', right: 'chip', rightIpa: '/tʃɪp/', rightKm: 'ដុំតូច/ឈីប' },
          { left: 'white', leftIpa: '/waɪt/', leftKm: 'ពណ៌ស', right: 'why', rightIpa: '/waɪ/', rightKm: 'ហេតុអ្វី' },
        ],
        examples: [
          { en: 'Read the right line out loud.', km: 'អានបន្ទាត់ខាងស្តាំឱ្យឮៗ។' },
          { en: 'Please wash the dishes and watch the time.', km: 'សូមលាងចាន ហើយមើលម៉ោងផង។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'How do you pronounce the "v" in "very"?',
        options: [
          'Top teeth gently touch the bottom lip and vibrate',
          'Make a round mouth like "o" without touching teeth',
          'Touch the tongue between front teeth',
          'Say it silently',
        ],
        correctIndex: 0,
        explanationEn: '/v/ requires top teeth touching the bottom lip (unlike /w/, which rounds both lips).',
        explanationKm: '/v/ ត្រូវប៉ះធ្មេញលើទៅបបូរមាត់ក្រោមហើយញ័រ (ខុសពី /w/)។',
      },
      {
        question: 'Why must we pronounce the final /t/ in "white"?',
        options: [
          'Without /t/, "white" sounds like "why"',
          'To make it plural',
          'It is always silent',
          'To change the tense',
        ],
        correctIndex: 0,
        explanationEn: 'Dropping final consonants turns distinct words ("white", "like", "five") into completely different words.',
        explanationKm: 'ការមិនបញ្ចេញសំឡេងចុងពាក្យធ្វើឱ្យពាក្យ "white" ស្តាប់ទៅដូច "why"។',
      },
    ],
  },
  {
    id: 'pronunciation-endings-ed-s',
    stageId: 7,
    level: 'Elementary',
    title: 'Spoken Endings: -ed (/t/, /d/, /ɪd/) & -s/-es (/s/, /z/, /ɪz/)',
    shortEn:
      'Written "-ed" has 3 completely different spoken sounds (/t/, /d/, /ɪd/), and written "-s/-es" also has 3 spoken sounds (/s/, /z/, /ɪz/). Master the simple sound rule!',
    shortKm:
      'ពាក្យបន្ថែម "-ed" មានសំឡេងនិយាយ ៣ បែប (/t/, /d/, /ɪd/) ហើយ "-s/-es" ក៏មាន ៣ បែបដែរ (/s/, /z/, /ɪz/)។ រៀនច្បាប់សំឡេងងាយៗនេះ!',
    vocab: [
      { word: 'worked / watched', ipa: '/wɜːkt/ · /wɒtʃt/', pos: 'past -ed = /t/', km: 'បានធ្វើការ / បានមើល', example: 'She worked hard and watched a movie.' },
      { word: 'played / called', ipa: '/pleɪd/ · /kɔːld/', pos: 'past -ed = /d/', km: 'បានលេង / បានហៅ', example: 'He called his friend and played music.' },
      { word: 'wanted / needed', ipa: '/ˈwɒntɪd/ · /ˈniːdɪd/', pos: 'past -ed = /ɪd/', km: 'បានចង់ / បានត្រូវការ (បន្ថែម ១ ព្យាង្គ)', example: 'I wanted to help because you needed it.' },
      { word: 'books / stops', ipa: '/bʊks/ · /stɒps/', pos: '-s = /s/', km: 'សៀវភៅ / ឈប់', example: 'He buys new books near the bus stops.' },
      { word: 'watches / washes', ipa: '/ˈwɒtʃɪz/ · /ˈwɒʃɪz/', pos: '-es = /ɪz/', km: 'នាឡិកា / លាង', example: 'She washes her cup and watches TV.' },
    ],
    steps: [
      {
        number: 1,
        title: 'The 3 Spoken Sounds of -ed (ONLY add a syllable after T or D!)',
        explanationEn:
          'Do NOT add an extra "-ed" syllable to "worked" or "played"! You ONLY pronounce an extra /ɪd/ syllable when the base verb already ends in a /t/ or /d/ sound (wanted, needed, decided).',
        explanationKm:
          'កុំបន្ថែមព្យាង្គសម្រាប់ "worked" ឬ "played" ឱ្យសោះ! គេបញ្ចេញសំឡេងបន្ថែម /ɪd/ លុះត្រាតែពាក្យដើមបញ្ចប់ដោយសំឡេង /t/ ឬ /d/ ប៉ុណ្ណោះ (wanted, needed, decided)។',
        table: {
          headers: ['ENDING SOUND', 'BASE VERB', 'SPOKEN PAST', 'SYLLABLES'],
          rows: [
            ['/t/ (voiceless: p, k, f, s, sh, ch)', 'work, watch, stop, laugh', 'worked /t/, watched /t/', 'Still 1 syllable!'],
            ['/d/ (voiced vowels & l, m, n, r, v)', 'play, clean, call, love', 'played /d/, called /d/', 'Still 1 syllable!'],
            ['/ɪd/ (ONLY after t or d)', 'want, need, start, decide', 'wan-ted /ɪd/, nee-ded /ɪd/', '+1 extra syllable'],
          ],
        },
        examples: [
          { en: 'I walked home, opened the door, and rested.', km: 'ខ្ញុំបានដើរមកផ្ទះ (1 ព្យាង្គ) បើកទ្វារ (2 ព្យាង្គ) ហើយសម្រាក (2 ព្យាង្គ)។' },
        ],
      },
      {
        number: 2,
        title: 'The 3 Spoken Sounds of -s / -es',
        explanationEn:
          'After hissing sounds (s, sh, ch, x, ge), pronounce /ɪz/ (watches, washes, boxes). After voiceless p/t/k/f, pronounce /s/ (books, cats). Otherwise pronounce /z/ (dogs, plays, goes).',
        explanationKm:
          'ក្រោយសំឡេង s, sh, ch, x, ge បញ្ចេញ /ɪz/ (watches, boxes)។ ក្រោយ p/t/k/f បញ្ចេញ /s/ (books)។ ក្រៅពីនោះបញ្ចេញ /z/ (dogs, plays)។',
        soundPairs: [
          { left: 'books', leftIpa: '/bʊks/', leftKm: 'សៀវភៅ (/s/)', right: 'bags', rightIpa: '/bæɡz/', rightKm: 'កាបូប (/z/)' },
          { left: 'stops', leftIpa: '/stɒps/', leftKm: 'ឈប់ (/s/)', right: 'watches', rightIpa: '/ˈwɒtʃɪz/', rightKm: 'មើល (/ɪz/)' },
        ],
        examples: [
          { en: 'He teaches three classes and finishes at five.', km: 'គាត់បង្រៀន ៣ ថ្នាក់ ហើយចប់នៅម៉ោង ៥។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'How many syllables does "worked" have when spoken naturally?',
        options: ['2 syllables ("work-ed")', '1 syllable (/wɜːkt/)', '3 syllables', 'No -t sound'],
        correctIndex: 1,
        explanationEn: '"work" ends in /k/ -> add /t/ without adding an extra syllable: /wɜːkt/ (1 syllable).',
        explanationKm: '"work" បញ្ចប់ដោយ /k/ -> បន្ថែម /t/ ដោយមិនថែមព្យាង្គទេ៖ /wɜːkt/ (១ ព្យាង្គ)។',
      },
      {
        question: 'Which verb takes the extra /ɪd/ syllable in the past simple?',
        options: ['played', 'helped', 'decided', 'cooked'],
        correctIndex: 2,
        explanationEn: '"decide" ends with a /d/ sound -> "decided" (/dɪˈsaɪdɪd/).',
        explanationKm: '"decide" បញ្ចប់ដោយសំឡេង /d/ -> "decided" (/dɪˈsaɪdɪd/)។',
      },
      {
        question: 'How is the ending of "watches" pronounced?',
        options: ['/s/', '/z/', '/ɪz/', 'silent'],
        correctIndex: 2,
        explanationEn: 'After "-ch", "-es" is pronounced /ɪz/: /ˈwɒtʃɪz/.',
        explanationKm: 'ក្រោយ "-ch" ពាក្យ "-es" អានថា /ɪz/៖ /ˈwɒtʃɪz/។',
      },
    ],
  },
  {
    id: 'pronunciation-silent-letters',
    stageId: 7,
    level: 'Elementary',
    title: 'Silent Letters & Tricky English Text vs Sound',
    shortEn:
      'English spelling comes from history — many written letters are completely SILENT when spoken (know, listen, honest, island, Wednesday, receipt).',
    shortKm:
      'អក្សរអង់គ្លេសខ្លះមានសរសេរ ប៉ុន្តែ "មិនបញ្ចេញសំឡេងទេ" ពេលនិយាយ (know, listen, honest, island, Wednesday, receipt)។',
    vocab: [
      { word: 'know / knee / knife', ipa: '/nəʊ/ · /niː/ · /naɪf/', pos: 'silent K', km: 'ដឹង / ជង្គង់ / កាំបិត', example: 'I know how to use this knife.' },
      { word: 'listen / often', ipa: '/ˈlɪsən/ · /ˈɒfən/', pos: 'silent T', km: 'ស្តាប់ / ជាញឹកញាប់', example: 'Listen to English audio often.' },
      { word: 'honest / hour', ipa: '/ˈɒnɪst/ · /ˈaʊə(r)/', pos: 'silent H', km: 'ស្មោះត្រង់ / ម៉ោង (ប្រើ an!)', example: 'Wait an hour — be honest with me.' },
      { word: 'Wednesday / island', ipa: '/ˈwenzdeɪ/ · /ˈaɪlənd/', pos: 'silent D / S', km: 'ថ្ងៃពុធ / កោះ', example: 'We fly to the island on Wednesday.' },
      { word: 'receipt / debt', ipa: '/rɪˈsiːt/ · /det/', pos: 'silent P / B', km: 'វិក្កយបត្រ / បំណុល', example: 'Please keep your receipt.' },
    ],
    steps: [
      {
        number: 1,
        title: 'Most Common Silent-Letter Patterns in Everyday Words',
        explanationEn:
          'Never pronounce K before N (know), W before R (write), B after M (climb, thumb), or T in -sten (listen). Remember silent H in "hour" and "honest" is why we say "an hour"!',
        explanationKm:
          'កុំអាន K មុខ N (know), W មុខ R (write), B ក្រោយ M (climb) ឬ T ក្នុង -sten (listen)។ ហើយអក្សរ H ស្ងាត់ក្នុង "hour" និង "honest" ជាមូលហេតុដែលគេប្រើ "an hour"!',
        table: {
          headers: ['SILENT LETTER', 'RULE / TEXT PATTERN', 'SPOKEN EXAMPLES'],
          rows: [
            ['Silent K & W', 'kn- at start / wr- at start', 'know /nəʊ/, knife /naɪf/, write /raɪt/, wrong /rɒŋ/'],
            ['Silent H', 'h- in hour, honest, honor', 'an hour /ˈaʊə/, an honest person'],
            ['Silent T & L', '-sten / -stle / -alk / -ould', 'listen /ˈlɪsən/, castle /ˈkɑːsl/, walk /wɔːk/, could /kʊd/'],
            ['Silent B, P, S, D', 'Common daily nouns & days', 'climb /klaɪm/, receipt /rɪˈsiːt/, island /ˈaɪlənd/, Wednesday'],
          ],
        },
        examples: [
          { en: 'Can I have a receipt, please? (no /p/ sound!)', km: 'សូមឱ្យវិក្កយបត្រខ្ញុំមួយបានទេ? (កុំអានអក្សរ p!)' },
          { en: 'We walked around the small island on Wednesday.', km: 'ពួកយើងបានដើរលេងជុំវិញកោះតូចនោះនៅថ្ងៃពុធ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Which letter is SILENT in "listen", "castle", and "often"?',
        options: ['s', 't', 'l', 'n'],
        correctIndex: 1,
        explanationEn: 'The letter "t" is silent in "listen" (/ˈlɪsən/) and "castle" (/ˈkɑːsl/).',
        explanationKm: 'អក្សរ "t" មិនត្រូវបានបញ្ចេញសំឡេងក្នុង "listen" និង "castle" ទេ។',
      },
      {
        question: 'Why do we say "an honest man" instead of "a honest man"?',
        options: [
          'The letter H is silent, so it starts with a vowel sound /ɒ/',
          'Because "man" is singular',
          'Because "honest" is plural',
          'H is pronounced loudly',
        ],
        correctIndex: 0,
        explanationEn: 'A vs An always follows the FIRST SPOKEN SOUND, and the H in "honest" is silent.',
        explanationKm: 'a ឬ an អាស្រ័យលើសំឡេងដំបូង — H ក្នុង "honest" ស្ងាត់ ដូច្នេះចាប់ផ្តើមដោយសំឡេងស្រៈ /ɒ/។',
      },
      {
        question: 'How is "receipt" pronounced?',
        options: ['/rɪˈsiːpt/', '/rɪˈsiːt/ (silent p)', '/ˈresɪp/', '/rɪˈkaɪt/'],
        correctIndex: 1,
        explanationEn: 'The "p" in "receipt" is completely silent: /rɪˈsiːt/.',
        explanationKm: 'អក្សរ "p" ក្នុង "receipt" មិនអានទេ៖ /rɪˈsiːt/។',
      },
    ],
  },
  {
    id: 'pronunciation-stress-connected',
    stageId: 7,
    level: 'Intermediate',
    title: 'Word Stress, Weak Forms & Connected Speech (Shadowing Secret)',
    shortEn:
      'Understand why real spoken English sounds fast: stressed syllables stay clear, unstressed syllables shrink to /ə/, and words link smoothly together.',
    shortKm:
      'យល់ពីមូលហេតុដែលភាសាអង់គ្លេសនិយាយពិតស្តាប់ទៅលឿន៖ ព្យាង្គសង្កត់ច្បាស់ ព្យាង្គមិនសង្កត់រួមខ្លីទៅ /ə/ ហើយពាក្យភ្ជាប់គ្នាដោយរលូន។',
    vocab: [
      { word: 'PREsent / preSENT', ipa: '/ˈpreznt/ · /prɪˈzent/', pos: 'noun / verb', km: 'កាដូ (នាម) / បង្ហាញ (កិរិយាសព្ទ)', example: 'He will preSENT a PREsent today.' },
      { word: 'schwa /ə/', ipa: '/ə/', pos: 'weak vowel', km: 'សំឡេងស្រៈខ្សោយបំផុតក្នុងភាសាអង់គ្លេស', example: 'a-BOUT, ba-NA-na, TO-day' },
      { word: 'want to → wanna', ipa: '/ˈwɒnə/', pos: 'linking', km: 'ចង់... (ការនិយាយលឿន)', example: 'I want to practice every day.' },
      { word: 'going to → gonna', ipa: '/ˈɡɒnə/', pos: 'linking', km: 'នឹង... (ការនិយាយលឿន)', example: "It's going to rain soon." },
      { word: 'pick it up', ipa: '/pɪk‿ɪt‿ʌp/', pos: 'linking', km: 'រើសវាឡើង (ភ្ជាប់ព្យញ្ជនៈ+ស្រៈ)', example: 'Can you pick it up for me?' },
    ],
    steps: [
      {
        number: 1,
        title: 'Word Stress Changes Meaning (Noun = 1st, Verb = 2nd)',
        explanationEn:
          'Many 2-syllable words are BOTH a noun and a verb. Put strong stress on syllable 1 for the NOUN, and syllable 2 for the VERB!',
        explanationKm:
          'ពាក្យ ២ ព្យាង្គជាច្រើនជាទាំងនាម និងកិរិយាសព្ទ។ សង្កត់ព្យាង្គទី ១ សម្រាប់ "នាម" និងសង្កត់ព្យាង្គទី ២ សម្រាប់ "កិរិយាសព្ទ"!',
        soundPairs: [
          { left: 'PREsent (noun)', leftIpa: '/ˈprez.ənt/', leftKm: 'កាដូ', right: 'preSENT (verb)', rightIpa: '/prɪˈzent/', rightKm: 'បង្ហាញ' },
          { left: 'REcord (noun)', leftIpa: '/ˈrek.ɔːd/', leftKm: 'កំណត់ត្រា', right: 'reCORD (verb)', rightIpa: '/rɪˈkɔːd/', rightKm: 'ថតសំឡេង' },
          { left: 'PROgress (noun)', leftIpa: '/ˈprəʊ.ɡres/', leftKm: 'វឌ្ឍនភាព', right: 'proGRESS (verb)', rightIpa: '/prəˈɡres/', rightKm: 'រីកចម្រើន' },
        ],
        examples: [
          { en: 'Please record your voice to track your progress.', km: 'សូមថតសំឡេងរបស់អ្នកដើម្បីតាមដានវឌ្ឍនភាព។' },
        ],
      },
      {
        number: 2,
        title: 'Consonant-to-Vowel Linking & Natural Reductions',
        explanationEn:
          'When a word ends in a consonant and the next word starts with a vowel, link them smoothly like one word: "an apple" -> "a-napple", "turn it on" -> "tur-ni-ton".',
        explanationKm:
          'ពេលពាក្យមុខបញ្ចប់ដោយព្យញ្ជនៈ ហើយពាក្យក្រោយផ្តើមដោយស្រៈ ត្រូវភ្ជាប់សំឡេងជាប់គ្នាដូចពាក្យតែមួយ៖ "an apple" -> "a-napple", "turn it on" -> "tur-ni-ton"។',
        examples: [
          { en: 'Hold on a second — pick it up gently.', km: 'ចាំមួយភ្លែត — រើសវាឡើងថ្នមៗ។' },
          { en: "I'm going to practice shadowing for ten minutes.", km: 'ខ្ញុំនឹងហាត់ Shadowing រយៈពេល ១០ នាទី។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'In the sentence "Let me record my voice", which syllable of "record" is stressed?',
        options: [
          '1st syllable (RE-cord)',
          '2nd syllable (re-CORD)',
          'Both equally',
          'Neither',
        ],
        correctIndex: 1,
        explanationEn: 'Here "record" is a VERB -> stress falls on the 2nd syllable (re-CORD).',
        explanationKm: 'ក្នុងប្រយោគនេះ "record" ជាកិរិយាសព្ទ -> សង្កត់លើព្យាង្គទី ២ (re-CORD)។',
      },
      {
        question: 'How does "turn it off" sound in natural connected English?',
        options: [
          'Three heavy pauses: turn ... it ... off',
          'Smoothly linked together: tur-ni-toff',
          'With silent vowels',
          'As one stressed syllable',
        ],
        correctIndex: 1,
        explanationEn: 'Consonant endings link directly into the following vowel: "tur-ni-toff".',
        explanationKm: 'ព្យញ្ជនៈចុងពាក្យភ្ជាប់ទៅស្រៈពាក្យបន្ទាប់ដោយរលូន៖ "tur-ni-toff"។',
      },
    ],
  },
];
