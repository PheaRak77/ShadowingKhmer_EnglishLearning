// Detailed Bilingual English-Khmer Grammar Lessons — Stages 1, 2 & 3 Expansion
// Designed for Cambodian learners progressing from Beginner (A1) to Elementary (A2)

export const STAGE_1_EXTRA_LESSONS = [
  {
    id: 'word-order-svo',
    number: 8,
    stageId: 1,
    level: 'Beginner',
    title: 'Word order: Subject + Verb + Object + Place + Time',
    shortEn: 'Keep Subject + Verb + Object together — then put Place BEFORE Time at the end of the sentence.',
    shortKm: 'រក្សាលំដាប់ ប្រធាន + កិរិយាសព្ទ + កម្មបទ ជាប់គ្នា ហើយដាក់ ទីកន្លែង មុន ពេលវេលា នៅចុងប្រយោគ។',
    steps: [
      {
        number: 1,
        title: 'Never split the Verb and its Object',
        explanationEn:
          'In English, the verb and its object stay right next to each other. Never put time or frequency words in between the verb and the object.',
        explanationKm:
          'ក្នុងភាសាអង់គ្លេស កិរិយាសព្ទ និងកម្មបទត្រូវនៅជាប់គ្នាជានិច្ច។ ហាមយកពាក្យពេលវេលា ឬពាក្យប្រេកង់មកដាក់កាត់កណ្តាលឡើយ។',
        table: {
          headers: ['SUBJECT', 'VERB', 'OBJECT', 'PLACE', 'TIME'],
          rows: [
            ['I', 'drink', 'iced coffee', 'at the café', 'every morning.'],
            ['She', 'speaks', 'English', 'at work', 'every day.'],
            ['We', 'watched', 'a great video', 'at home', 'last night.'],
          ],
        },
        noteEn: '✗ I like very much English.  →  ✓ I like English very much.',
        noteKm: '✗ I like very much English.  →  ✓ I like English very much. (ដាក់កម្មបទ English ជាប់នឹងកិរិយាសព្ទ like!)',
        examples: [
          { en: 'I practice English at home every evening.', km: 'ខ្ញុំហ្វឹកហាត់ភាសាអង់គ្លេសនៅផ្ទះរៀងរាល់ល្ងាច។' },
          { en: 'They met their teacher at the airport yesterday.', km: 'ពួកគេបានជួបគ្រូរបស់ពួកគេនៅអាកាសយានដ្ឋានកាលពីម្សិលមិញ។' },
        ],
      },
      {
        number: 2,
        title: 'Place BEFORE Time (or Time at the very start)',
        explanationEn:
          'When a sentence has both a place and a time, put PLACE first and TIME second. You can also move the time to the very beginning of the sentence for emphasis.',
        explanationKm:
          'ពេលប្រយោគមានទាំងទីកន្លែង និងពេលវេលា ត្រូវដាក់ ទីកន្លែង មុន ពេលវេលា។ អ្នកក៏អាចលើកពេលវេលាទៅដាក់ដើមប្រយោគបានដែរ។',
        examples: [
          { en: 'He goes to school at 7:00 AM. (Place → Time)', km: 'គាត់ទៅសាលារៀននៅម៉ោង ៧ ព្រឹក។' },
          { en: 'Every Sunday, we visit our grandparents in Takeo.', km: 'រៀងរាល់ថ្ងៃអាទិត្យ ពួកយើងទៅលេងជីដូនជីតានៅតាកែវ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Choose the sentence with the correct English word order:',
        options: [
          'I speak every day English.',
          'I speak English every day.',
          'Every day speak I English.',
          'I English speak every day.',
        ],
        correctIndex: 1,
        explanationEn: 'Keep Verb ("speak") + Object ("English") together, with Time ("every day") at the end.',
        explanationKm: 'រក្សាកិរិយាសព្ទ ("speak") ជាប់នឹងកម្មបទ ("English") ហើយដាក់ពេលវេលា ("every day") នៅចុង។',
      },
      {
        question: 'Choose the correct Place + Time order:',
        options: [
          'We arrived yesterday in Siem Reap.',
          'We arrived in Siem Reap yesterday.',
          'We in Siem Reap arrived yesterday.',
          'We yesterday arrived in Siem Reap.',
        ],
        correctIndex: 1,
        explanationEn: 'Put Place ("in Siem Reap") BEFORE Time ("yesterday").',
        explanationKm: 'ដាក់ទីកន្លែង ("in Siem Reap") មុន ពេលវេលា ("yesterday")។',
      },
      {
        question: 'Choose the natural English sentence:',
        options: [
          'She likes very much Khmer food.',
          'She very much likes food Khmer.',
          'She likes Khmer food very much.',
          'Likes she Khmer food very much.',
        ],
        correctIndex: 2,
        explanationEn: 'Never split "likes" and "Khmer food" — put "very much" after the object.',
        explanationKm: 'ហាមបំបែក "likes" និង "Khmer food" — ដាក់ "very much" នៅក្រោយកម្មបទ។',
      },
    ],
  },
  {
    id: 'questions-wh-yes-no',
    number: 9,
    stageId: 1,
    level: 'Beginner',
    title: 'Questions: Yes/No & Wh- questions',
    shortEn: 'QUASM formula: Question word + Auxiliary (do/does/did/is/can) + Subject + Main verb.',
    shortKm: 'រូបមន្តសំណួរ QUASM៖ ពាក្យសំណួរ (What/Where/Why...) + កិរិយាសព្ទជំនួយ (do/does/did/is) + ប្រធាន + កិរិយាសព្ទដើម។',
    steps: [
      {
        number: 1,
        title: 'The Golden Question Formula (QUASM)',
        explanationEn:
          'Most English questions follow one simple order: Question word + Auxiliary + Subject + Main Verb. In Present/Past Simple with action verbs, you MUST add do / does / did.',
        explanationKm:
          'សំណួរភាសាអង់គ្លេសភាគច្រើនប្រើលំដាប់តែមួយ៖ ពាក្យសំណួរ + កិរិយាសព្ទជំនួយ + ប្រធាន + កិរិយាសព្ទដើម។ ជាមួយកិរិយាសព្ទសកម្មភាព ត្រូវបន្ថែម do / does / did ជានិច្ច។',
        table: {
          headers: ['QUESTION WORD', 'AUXILIARY', 'SUBJECT', 'MAIN VERB (BASE)'],
          rows: [
            ['—', 'Do', 'you', 'live in Phnom Penh?'],
            ['Where', 'does', 'she', 'work?'],
            ['What', 'did', 'you', 'eat for lunch?'],
            ['Why', 'are', 'they', 'laughing?'],
          ],
        },
        noteEn: 'After does / did, the main verb ALWAYS returns to base form (V1): ✗ Where did you went? → ✓ Where did you go?',
        noteKm: 'ក្រោយ does / did កិរិយាសព្ទដើមត្រូវត្រឡប់ជាទម្រង់ដើម (V1) ជានិច្ច៖ ✗ Where did you went? → ✓ Where did you go?',
        examples: [
          { en: 'What time do you wake up?', km: 'តើអ្នកភ្ញាក់ពីគេងនៅម៉ោងប៉ុន្មាន?' },
          { en: 'How long does it take to get there?', km: 'តើត្រូវចំណាយពេលប៉ុន្មានដើម្បីទៅដល់ទីនោះ?' },
        ],
      },
      {
        number: 2,
        title: 'Everyday Wh- Question Words & How Combinations',
        explanationEn:
          'Combine "How" with adjectives/adverbs to ask practical everyday questions about price, age, frequency, and distance.',
        explanationKm:
          'ផ្សំ "How" ជាមួយគុណនាម ដើម្បីសួរសំណួរប្រចាំថ្ងៃអំពី តម្លៃ អាយុ ញឹកញាប់ប៉ុណ្ណា និងចម្ងាយ។',
        table: {
          headers: ['PHRASE', 'ASKING ABOUT', 'EXAMPLE'],
          rows: [
            ['How much', 'Price / uncountable amount', 'How much is this iced tea?'],
            ['How many', 'Countable number', 'How many lessons did you finish?'],
            ['How often', 'Frequency', 'How often do you practice speaking?'],
            ['How long', 'Duration of time', 'How long have you lived here?'],
          ],
        },
        examples: [
          { en: 'How much does this notebook cost?', km: 'តើសៀវភៅកត់ត្រានេះតម្លៃប៉ុន្មាន?' },
          { en: 'How often do you watch English videos?', km: 'តើអ្នកមើលវីដេអូភាសាអង់គ្លេសញឹកញាប់ប៉ុណ្ណា?' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Where ___ your friend live?',
        options: ['do', 'does', 'is', 'are'],
        correctIndex: 1,
        explanationEn: '"your friend" is singular (he/she) + action verb "live" -> use "does".',
        explanationKm: '"your friend" ជាឯកវចនៈ (he/she) + កិរិយាសព្ទសកម្មភាព "live" -> ប្រើ "does"។',
      },
      {
        question: 'What ___ you do last weekend?',
        options: ['do', 'does', 'did', 'were'],
        correctIndex: 2,
        explanationEn: '"last weekend" is past + action verb "do" -> use auxiliary "did".',
        explanationKm: '"last weekend" ជាអតីតកាល + កិរិយាសព្ទ "do" -> ប្រើជំនួយ "did"។',
      },
      {
        question: '___ bottles of water do we need?',
        options: ['How much', 'How many', 'How long', 'How often'],
        correctIndex: 1,
        explanationEn: '"bottles" is plural countable -> use "How many".',
        explanationKm: '"bottles" ជានាមរាប់បានពហុវចនៈ -> ប្រើ "How many"។',
      },
    ],
  },
  {
    id: 'imperatives-and-lets',
    number: 10,
    stageId: 1,
    level: 'Beginner',
    title: "Imperatives & Let's: instructions & suggestions",
    shortEn: 'Start directly with the base verb (Listen! / Don\'t worry!) or use "Let\'s + V1" to suggest doing something together.',
    shortKm: 'ប្រើកិរិយាសព្ទដើមផ្ទាល់សម្រាប់ការណែនាំ ឬបញ្ជា (Listen! / Don\'t worry!) និង "Let\'s + V1" សម្រាប់ការបបួលធ្វើអ្វីមួយរួមគ្នា។',
    steps: [
      {
        number: 1,
        title: 'Giving clear instructions & polite requests',
        explanationEn:
          'To tell someone what to do, drop the subject "you" and start with the base verb (V1). Add "Don\'t" for negatives and "please" to sound warm and polite.',
        explanationKm:
          'ដើម្បីណែនាំ ឬប្រាប់ឱ្យនរណាម្នាក់ធ្វើអ្វីមួយ មិនបាច់ដាក់ប្រធាន "you" ទេ — ចាប់ផ្តើមដោយកិរិយាសព្ទដើម (V1) តែម្តង។ បន្ថែម "Don\'t" សម្រាប់ការហាម និង "please" ដើម្បីឱ្យគួរសម។',
        table: {
          headers: ['USE', 'POSITIVE', 'NEGATIVE'],
          rows: [
            ['Instruction / Tip', 'Click the play button.', "Don't forget your password."],
            ['Polite request', 'Please sit down.', "Please don't speak so fast."],
            ['Suggestion (we)', "Let's practice together!", "Let's not waste time."],
          ],
        },
        examples: [
          { en: 'Listen carefully and repeat each sentence out loud.', km: 'ស្តាប់ដោយយកចិត្តទុកដាក់ ហើយថាឡើងវិញឱ្យឮៗតាមប្រយោគនីមួយៗ។' },
          { en: "Let's grab a coffee after class!", km: 'តោះទៅញ៉ាំកាហ្វេក្រោយចេញពីរៀន!' },
        ],
      },
    ],
    exercises: [
      {
        question: '___ worry — your English is getting better every week!',
        options: ['No', 'Not', "Don't", "Doesn't"],
        correctIndex: 2,
        explanationEn: 'Negative imperatives always start with "Don\'t + base verb".',
        explanationKm: 'ប្រយោគបញ្ជាបដិសេធតែងតែចាប់ផ្តើមដោយ "Don\'t + V1"។',
      },
      {
        question: "It's sunny today. ___ go for a walk by the river!",
        options: ["Let's", 'Let', 'We let', "Let's to"],
        correctIndex: 0,
        explanationEn: 'Use "Let\'s + base verb" (never "Let\'s to") to suggest doing something together.',
        explanationKm: 'ប្រើ "Let\'s + V1" (ហាមដាក់ "to") ដើម្បីបបួលធ្វើអ្វីមួយជាមួយគ្នា។',
      },
      {
        question: '___ your phone on silent during the meeting, please.',
        options: ['Puts', 'Putting', 'Put', 'To put'],
        correctIndex: 2,
        explanationEn: 'Imperatives always use the base verb ("Put") with no -s or -ing.',
        explanationKm: 'ប្រយោគណែនាំប្រើកិរិយាសព្ទដើម ("Put") គ្មាន -s ឬ -ing ទេ។',
      },
    ],
  },
];

export const STAGE_2_EXTRA_LESSONS = [
  {
    id: 'this-that-these-those-one',
    number: 14,
    stageId: 2,
    level: 'Beginner',
    title: 'This / that / these / those & one / ones',
    shortEn: 'Point to things near or far (this/these vs that/those) and avoid repeating nouns with one/ones.',
    shortKm: 'ចង្អុលវត្ថុនៅជិត ឬឆ្ងាយ (this/these និង that/those) ហើយប្រើ one/ones ដើម្បីជំនួសនាមមិនឱ្យនិយាយដដែលៗ។',
    steps: [
      {
        number: 1,
        title: 'Near vs Far, Singular vs Plural',
        explanationEn:
          'Use "this / these" for things close to you (or happening right now). Use "that / those" for things further away (or in the past).',
        explanationKm:
          'ប្រើ "this / these" សម្រាប់វត្ថុនៅជិតអ្នក (ឬពេលនេះ)។ ប្រើ "that / those" សម្រាប់វត្ថុនៅឆ្ងាយ (ឬរឿងកន្លងផុត)។',
        table: {
          headers: ['DISTANCE', 'SINGULAR (1)', 'PLURAL (2+)'],
          rows: [
            ['Here (Near)', 'this phone / this morning', 'these shoes / these days'],
            ['There (Far)', 'that building / that day', 'those mountains / those people'],
          ],
        },
        examples: [
          { en: 'This coffee is delicious, and those cakes look fresh!', km: 'កាហ្វេនេះឆ្ងាញ់ណាស់ ហើយនំទាំងនោះមើលទៅស្រស់ៗណាស់!' },
          { en: 'Remember that trip we took last year?', km: 'ចាំដំណើរកម្សាន្តនោះដែលយើងបានទៅកាលពីឆ្នាំមុនទេ?' },
        ],
      },
      {
        number: 2,
        title: 'Using "one" and "ones" to sound natural',
        explanationEn:
          'Instead of repeating the same countable noun twice, replace singular nouns with "one" and plural nouns with "ones".',
        explanationKm:
          'ជំនួសឱ្យការនិយាយនាមដដែលពីរដង ជនជាតិដើមប្រើ "one" (ឯកវចនៈ) និង "ones" (ពហុវចនៈ)។',
        examples: [
          { en: 'I like the blue shirt more than the red one.', km: 'ខ្ញុំចូលចិត្តអាវពណ៌ខៀវជាងអាវពណ៌ក្រហម។' },
          { en: 'Which mangoes are sweeter? The yellow ones.', km: 'តើស្វាយមួយណាផ្អែមជាង? អាពណ៌លឿងទាំងនោះ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Look at ___ birds flying high in the sky!',
        options: ['this', 'that', 'these', 'those'],
        correctIndex: 3,
        explanationEn: '"birds" is plural and "high in the sky" is far away -> "those".',
        explanationKm: '"birds" ជាពហុវចនៈ ហើយនៅលើមេឃឆ្ងាយ -> ប្រើ "those"។',
      },
      {
        question: 'My old headphones broke, so I bought new ___.',
        options: ['one', 'ones', 'this', 'it'],
        correctIndex: 1,
        explanationEn: '"headphones" is plural -> replace with "ones".',
        explanationKm: '"headphones" ជាពហុវចនៈ -> ជំនួសដោយ "ones"។',
      },
      {
        question: 'Excuse me, is ___ seat next to you taken?',
        options: ['this', 'these', 'those', 'ones'],
        correctIndex: 0,
        explanationEn: '"seat" is singular and right next to you -> "this".',
        explanationKm: '"seat" ជាឯកវចនៈ ហើយនៅជិត -> ប្រើ "this"។',
      },
    ],
  },
  {
    id: 'countable-uncountable-quantifiers',
    number: 15,
    stageId: 2,
    level: 'Elementary',
    title: 'Countable & uncountable: some, any, much, many, a lot of',
    shortEn: 'Know which nouns cannot be plural (information, advice, water) and pair them with the right quantifiers.',
    shortKm: 'ស្គាល់នាមរាប់បាន និងរាប់មិនបាន (information, advice, water...) និងការប្រើ some, any, much, many, a lot of ឱ្យត្រូវ។',
    steps: [
      {
        number: 1,
        title: 'Common Uncountable Nouns (NO -s, NO a/an!)',
        explanationEn:
          'Some nouns in English are ALWAYS singular/uncountable — never add "-s" or "a/an" directly before them: information, advice, news, furniture, luggage, traffic, homework, money, water.',
        explanationKm:
          'នាមខ្លះក្នុងភាសាអង់គ្លេសជានាមរាប់មិនបានជានិច្ច — ហាមដាក់ "-s" ឬ "a/an" នៅមុខវាដូចជា៖ information, advice, news, furniture, traffic, homework, money, water។',
        table: {
          headers: ['QUANTIFIER', 'COUNTABLE (PLURAL)', 'UNCOUNTABLE', 'CONTEXT'],
          rows: [
            ['some', 'some apples', 'some water', 'Positives + polite offers/requests'],
            ['any', 'any questions?', 'any time', 'Negatives & normal questions'],
            ['many / much', 'many students', 'much traffic', 'Mostly negatives & questions'],
            ['a lot of / lots of', 'a lot of videos', 'a lot of money', 'Works in ALL sentences!'],
          ],
        },
        noteEn: '✗ He gave me a good advice / many informations.  →  ✓ He gave me some good advice / a lot of information.',
        noteKm: '✗ a good advice / informations  →  ✓ some good advice / a lot of information (គ្មាន a និងគ្មាន s ទេ!)',
        examples: [
          { en: 'Would you like some more tea? (polite offer → some)', km: 'តើអ្នកចង់ពិសាតែបន្ថែមទេ?' },
          { en: "There isn't much traffic on Sunday mornings.", km: 'នៅព្រឹកថ្ងៃអាទិត្យ មិនសូវមានការកកស្ទះចរាចរណ៍ទេ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Can you give me ___ advice about learning English?',
        options: ['an', 'some', 'many', 'a few'],
        correctIndex: 1,
        explanationEn: '"advice" is uncountable -> never use "an", "many", or "a few". Use "some".',
        explanationKm: '"advice" ជានាមរាប់មិនបាន -> ហាមប្រើ an/many/a few ត្រូវប្រើ "some"។',
      },
      {
        question: "We don't have ___ milk left in the fridge.",
        options: ['many', 'some', 'any', 'a'],
        correctIndex: 2,
        explanationEn: 'Negative sentence with uncountable "milk" -> use "any".',
        explanationKm: 'ប្រយោគបដិសេធជាមួយនាមរាប់មិនបាន "milk" -> ប្រើ "any"។',
      },
      {
        question: 'How ___ homework do you have tonight?',
        options: ['many', 'much', 'any', 'a few'],
        correctIndex: 1,
        explanationEn: '"homework" is uncountable -> ask "How much homework".',
        explanationKm: '"homework" ជានាមរាប់មិនបាន -> សួរ "How much"។',
      },
    ],
  },
  {
    id: 'few-a-few-little-a-little',
    number: 16,
    stageId: 2,
    level: 'Elementary',
    title: 'A few / few & a little / little',
    shortEn: '"A few / a little" sounds positive (enough to be useful), while "few / little" without "a" sounds negative (almost none!).',
    shortKm: '"A few / a little" មានន័យវិជ្ជមាន (មានខ្លះៗល្មមប្រើ) ចំណែក "few / little" (គ្មាន a) មានន័យអវិជ្ជមាន (តិចណាស់ ស្ទើរតែគ្មាន)។',
    steps: [
      {
        number: 1,
        title: 'Positive ("a") vs Negative (no "a")',
        explanationEn:
          'Use few / a few with plural countable nouns (friends, minutes). Use little / a little with uncountable nouns (time, sugar, patience). Adding "a" flips the feeling from negative to positive!',
        explanationKm:
          'ប្រើ few / a few ជាមួយនាមរាប់បានពហុវចនៈ (friends, minutes)។ ប្រើ little / a little ជាមួយនាមរាប់មិនបាន (time, sugar)។ ការដាក់ "a" ប្តូរអត្ថន័យពីអវិជ្ជមានទៅជាវិជ្ជមាន!',
        table: {
          headers: ['EXPRESSION', 'NOUN TYPE', 'FEELING', 'EXAMPLE'],
          rows: [
            ['a few', 'Countable plural', 'Positive (some)', 'I have a few good friends here.'],
            ['few', 'Countable plural', 'Negative (almost none)', 'He has few friends, so he feels lonely.'],
            ['a little', 'Uncountable', 'Positive (some)', 'We still have a little time — no rush!'],
            ['little', 'Uncountable', 'Negative (not enough)', 'Hurry up! We have very little time left.'],
          ],
        },
        examples: [
          { en: 'Wait a few minutes — I will be right back.', km: 'ចាំបន្តិច (ពីរបីនាទី) ខ្ញុំនឹងត្រឡប់មកវិញភ្លាម។' },
          { en: 'She speaks a little Khmer, so she can order food easily.', km: 'នាងចេះនិយាយខ្មែរខ្លះៗ ដូច្នេះនាងអាចកម្ម៉ង់ម្ហូបបានស្រួល។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'I only need ___ minutes to finish this exercise.',
        options: ['a little', 'little', 'a few', 'much'],
        correctIndex: 2,
        explanationEn: '"minutes" is plural countable and positive -> "a few".',
        explanationKm: '"minutes" ជានាមរាប់បានពហុវចនៈ -> ប្រើ "a few"។',
      },
      {
        question: 'Could you add ___ sugar to my iced coffee?',
        options: ['a few', 'few', 'a little', 'many'],
        correctIndex: 2,
        explanationEn: '"sugar" is uncountable and polite/positive -> "a little".',
        explanationKm: '"sugar" ជានាមរាប់មិនបាន -> ប្រើ "a little"។',
      },
      {
        question: 'We have very ___ time left before the bus leaves — run!',
        options: ['a few', 'little', 'a little', 'few'],
        correctIndex: 1,
        explanationEn: 'Urgent/negative meaning ("almost no time") + uncountable "time" -> "little".',
        explanationKm: 'អត្ថន័យអវិជ្ជមាន (ស្ទើរតែអស់ពេលហើយ) + នាមរាប់មិនបាន "time" -> ប្រើ "little"។',
      },
    ],
  },
  {
    id: 'possessive-s-vs-of',
    number: 17,
    stageId: 2,
    level: 'Elementary',
    title: "Possessive 's vs of",
    shortEn: "Use 's for people, animals & time (my sister's laptop, today's lesson) and 'of' for things/parts (the end of the movie).",
    shortKm: "ប្រើ 's សម្រាប់មនុស្ស សត្វ និងពេលវេលា (my sister's laptop, today's lesson) ហើយប្រើ 'of' សម្រាប់វត្ថុ ឬផ្នែកនៃវត្ថុ។",
    steps: [
      {
        number: 1,
        title: "Singular 's vs Plural s'",
        explanationEn:
          "Add 's to singular nouns (Sokha's car) and irregular plurals (children's books). For regular plural nouns ending in -s, add ONLY an apostrophe (my parents' house).",
        explanationKm:
          "បន្ថែម 's ក្រោយនាមឯកវចនៈ (Sokha's car) និងពហុវចនៈមិនទៀងទាត់ (children's books)។ ចំពោះនាមពហុវចនៈមាន -s ស្រាប់ ដាក់តែសញ្ញា (') ប៉ុណ្ណោះ (my parents' house)។",
        table: {
          headers: ['OWNER TYPE', 'RULE', 'EXAMPLE'],
          rows: [
            ['1 person', "+ 's", "my brother's motorbike"],
            ['2+ people ending in -s', "+ ' (only apostrophe)", "my parents' house / students' videos"],
            ['Irregular plural', "+ 's", "children's stories / people's opinions"],
            ['Things / Objects', 'the ... of ...', 'the name of this song / the top of the page'],
          ],
        },
        examples: [
          { en: "Did you watch today's English story?", km: 'តើអ្នកបានមើលរឿងនិទានអង់គ្លេសថ្ងៃនេះហើយឬនៅ?' },
          { en: 'The battery of my phone is almost dead.', km: 'ថ្មទូរស័ព្ទរបស់ខ្ញុំជិតអស់ហើយ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'That blue helmet is ___.',
        options: ["Dara's", 'of Dara', "Daras'", 'Dara'],
        correctIndex: 0,
        explanationEn: "For a person's possession, use 's -> Dara's.",
        explanationKm: "បង្ហាញកម្មសិទ្ធិរបស់មនុស្ស ប្រើ 's -> Dara's។",
      },
      {
        question: 'Both of my parents live there. It is my ___ house.',
        options: ["parent's", "parents'", 'parents', 'of parents'],
        correctIndex: 1,
        explanationEn: '"parents" is plural ending in -s -> add only an apostrophe: parents\'.',
        explanationKm: '"parents" ជាពហុវចនៈមាន -s ស្រាប់ -> ដាក់តែសញ្ញា ( \')៖ parents\'។',
      },
      {
        question: 'What is ___?',
        options: [
          "the movie's end",
          'the end of the movie',
          "movie's the end",
          'end of movie',
        ],
        correctIndex: 1,
        explanationEn: 'For parts of things ("the end", "the top", "the front"), use "the ... of ...".',
        explanationKm: 'សម្រាប់ផ្នែកនៃវត្ថុ (the end, the top, the front) ត្រូវប្រើ "the ... of ..."។',
      },
    ],
  },
  {
    id: 'adjectives-vs-adverbs',
    number: 18,
    stageId: 2,
    level: 'Elementary',
    title: 'Adjectives vs Adverbs (good vs well, -ly)',
    shortEn: 'Adjectives describe NOUNS (a slow speaker); adverbs describe VERBS (she speaks slowly).',
    shortKm: 'គុណនាមពណ៌នា នាម (a slow speaker) ចំណែកគុណកិរិយាពណ៌នា កិរិយាសព្ទ (she speaks slowly)។',
    steps: [
      {
        number: 1,
        title: 'How to form Adverbs + Watch the Irregulars!',
        explanationEn:
          'Most adverbs add -ly to an adjective (clear → clearly, easy → easily). Watch the famous irregulars: good → well, while fast, hard, late, and early stay the SAME!',
        explanationKm:
          'គុណកិរិយាភាគច្រើនបន្ថែម -ly លើគុណនាម (clear → clearly)។ ចំណាំពាក្យពិសេស៖ good ប្តូរជា well ឯ fast, hard, late, early រក្សារូបដដែល!',
        table: {
          headers: ['ADJECTIVE (NOUN)', 'ADVERB (VERB)', 'EXAMPLE'],
          rows: [
            ['clear / quick', 'clearly / quickly', 'She explains grammar very clearly.'],
            ['good', 'well', 'He is a good speaker. / He speaks English well.'],
            ['fast / hard', 'fast / hard (NO -ly!)', 'They work hard. (NOT "hardly" = almost not!)'],
            ['careful / easy', 'carefully / easily', 'Listen carefully to the ending sounds.'],
          ],
        },
        noteEn: 'After sense/linking verbs (be, look, sound, feel, taste, smell), use an ADJECTIVE: "That soup smells delicious!" (NOT deliciously)',
        noteKm: 'ក្រោយកិរិយាសព្ទអារម្មណ៍ (be, look, sound, feel, taste, smell) ត្រូវប្រើគុណនាម៖ "That soup smells delicious!"',
        examples: [
          { en: 'You pronounced that sentence really well!', km: 'អ្នកបញ្ចេញសំឡេងប្រយោគនោះបានល្អណាស់!' },
          { en: 'Please drive carefully — the road is wet.', km: 'សូមបើកបរដោយប្រុងប្រយ័ត្ន — ផ្លូវសើម។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'My sister speaks English very ___.',
        options: ['good', 'well', 'goodly', 'nice'],
        correctIndex: 1,
        explanationEn: 'Describing the verb "speaks" -> use the adverb "well" (not "good").',
        explanationKm: 'ពណ៌នាកិរិយាសព្ទ "speaks" -> ត្រូវប្រើគុណកិរិយា "well" (មិនមែន good ទេ)។',
      },
      {
        question: 'He studies very ___ for his IELTS exam.',
        options: ['hardly', 'hard', 'harder than', 'hardest'],
        correctIndex: 1,
        explanationEn: 'The adverb of "hard" is "hard" ("hardly" means "almost never"!).',
        explanationKm: 'គុណកិរិយារបស់ "hard" គឺ "hard" ដដែល ("hardly" មានន័យថា ស្ទើរតែមិន)។',
      },
      {
        question: 'Your idea sounds ___!',
        options: ['greatly', 'great', 'wellly', 'nicely'],
        correctIndex: 1,
        explanationEn: 'After the linking verb "sounds", use an adjective ("great").',
        explanationKm: 'ក្រោយកិរិយាសព្ទ "sounds" ត្រូវប្រើគុណនាម ("great")។',
      },
    ],
  },
  {
    id: 'prepositions-of-movement',
    number: 19,
    stageId: 2,
    level: 'Elementary',
    title: 'Prepositions of movement: to, into, out of, across, through',
    shortEn: 'Describe direction and movement clearly in stories, directions, and everyday conversation.',
    shortKm: 'ប្រើធ្នាក់ចលនា (to, into, out of, across, through, along) ដើម្បីប្រាប់ទិសដៅ និងដំណើរក្នុងរឿងនិទាន និងការសន្ទនា។',
    steps: [
      {
        number: 1,
        title: 'Key Movement Prepositions in Real English',
        explanationEn:
          'Unlike "in/on/at" (position), movement prepositions show where something is going. Notice "home" takes NO "to" (go home — NOT go to home!).',
        explanationKm:
          'ខុសពី in/on/at (ទីតាំងនៅនឹង) ធ្នាក់ចលនាបង្ហាញពីទិសដៅកំពុងទៅ។ ចំណាំ៖ ពាក្យ "home" មិនប្រើ "to" ទេ (go home មិនមែន go to home ទេ!)។',
        table: {
          headers: ['PREPOSITION', 'VISUAL MEANING', 'EXAMPLE'],
          rows: [
            ['into / out of', 'entering / leaving a space', 'She walked into the room and took her keys out of her bag.'],
            ['across', 'from one side to the other (surface)', 'Be careful when walking across the street.'],
            ['through', 'inside and out the other side (3D)', 'The train went through the tunnel.'],
            ['along / past', 'following a line / going beyond', 'Walk along the river and go past the temple.'],
          ],
        },
        examples: [
          { en: 'The crocodile swam across the wide river.', km: 'ក្រពើបានហែលឆ្លងកាត់ទន្លេដ៏ធំ។' },
          { en: 'We walked through the forest to reach the waterfall.', km: 'ពួកយើងបានដើរកាត់ព្រៃដើម្បីទៅដល់ទឹកជ្រោះ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'He jumped ___ the swimming pool to cool down.',
        options: ['into', 'at', 'between', 'under'],
        correctIndex: 0,
        explanationEn: 'Moving from outside to inside -> "into".',
        explanationKm: 'ចលនាពីខាងក្រៅចូលខាងក្នុង -> ប្រើ "into"។',
      },
      {
        question: 'The road goes ___ a dark forest.',
        options: ['on', 'through', 'at', 'onto'],
        correctIndex: 1,
        explanationEn: 'Moving inside and out the other side of a 3D space (forest, tunnel) -> "through".',
        explanationKm: 'ដើរ ឬបើកបរកាត់ចូលក្នុងទីធ្លាដូចជាព្រៃ ឬផ្លូវរូង -> ប្រើ "through"។',
      },
      {
        question: "It's late — let's go ___ now.",
        options: ['to home', 'at home', 'home', 'into home'],
        correctIndex: 2,
        explanationEn: 'Never put "to" before "home" -> "go home".',
        explanationKm: 'ហាមដាក់ "to" មុន "home" -> ត្រូវនិយាយ "go home"។',
      },
    ],
  },
];

export const STAGE_3_EXTRA_LESSONS = [
  {
    id: 'present-continuous-future',
    number: 21,
    stageId: 3,
    level: 'Elementary',
    title: 'Present continuous for fixed future arrangements',
    shortEn: "I'm meeting Sokha at 6 PM / We're flying to Bangkok tomorrow — plans already arranged with a time or person.",
    shortKm: "ប្រើ Present Continuous (am/is/are + V-ing) សម្រាប់ការណាត់ជួប ឬផែនការអនាគតដែលបានកំណត់ពេល ឬកក់សំបុត្ររួចរាល់។",
    steps: [
      {
        number: 1,
        title: 'Fixed Arrangements vs General Intentions',
        explanationEn:
          'When you have ALREADY arranged a meeting, booked a ticket, or put an event on your calendar, native speakers prefer Present Continuous + a future time word (tonight, tomorrow, next Friday).',
        explanationKm:
          'ពេលអ្នកបានណាត់ជួប កក់សំបុត្រ ឬកំណត់ថ្ងៃម៉ោងរួចរាល់ហើយ ជនជាតិដើមចូលចិត្តប្រើ Present Continuous + ពាក្យពេលអនាគត (tonight, tomorrow, next week)។',
        table: {
          headers: ['FUTURE FORM', 'WHEN TO USE', 'EXAMPLE'],
          rows: [
            ['Present Continuous', 'Already arranged (calendar/ticket)', "I'm seeing the dentist at 3 PM tomorrow."],
            ['be going to', 'Personal intention / decision', "I'm going to study harder this month."],
            ['will', 'Instant decision right now / promise', "Oh, you're busy? I'll call you later."],
          ],
        },
        examples: [
          { en: "What are you doing this Saturday? — I'm having dinner with my family.", km: 'តើថ្ងៃសៅរ៍នេះអ្នកមានគម្រោងធ្វើអ្វី? — ខ្ញុំណាត់ញ៉ាំបាយល្ងាចជាមួយគ្រួសារ។' },
          { en: "We're flying to Singapore next Monday morning.", km: 'ពួកយើងនឹងហោះទៅសិង្ហបុរីនៅព្រឹកថ្ងៃចន្ទក្រោយ។' },
        ],
      },
    ],
    exercises: [
      {
        question: "I can't join you tonight — I ___ dinner with my boss at 7 PM.",
        options: ['have', 'am having', 'will having', 'had'],
        correctIndex: 1,
        explanationEn: 'Already arranged meeting with a set time (7 PM) -> Present Continuous "am having".',
        explanationKm: 'ការណាត់ជួបដែលមានម៉ោងច្បាស់លាស់ (7 PM) -> ប្រើ "am having"។',
      },
      {
        question: 'They ___ to Siem Reap tomorrow — they already bought the bus tickets.',
        options: ['travel', 'traveled', 'are traveling', 'will traveling'],
        correctIndex: 2,
        explanationEn: 'Tickets are already booked (fixed arrangement) -> "are traveling".',
        explanationKm: 'បានទិញសំបុត្ររួចហើយ (ផែនការច្បាស់លាស់) -> ប្រើ "are traveling"។',
      },
      {
        question: 'Which sentence describes a fixed calendar arrangement?',
        options: [
          "I'm meeting Dr. Lin at 10 AM on Tuesday.",
          'Maybe it will rain next week.',
          'I think she will win.',
          'I always meet him on Tuesdays.',
        ],
        correctIndex: 0,
        explanationEn: '"am meeting ... at 10 AM on Tuesday" is a confirmed appointment.',
        explanationKm: '"am meeting ... at 10 AM on Tuesday" ជាការណាត់ជួបដែលបានកំណត់ច្បាស់។',
      },
    ],
  },
  {
    id: 'too-and-enough',
    number: 23,
    stageId: 3,
    level: 'Elementary',
    title: 'Too ... to & enough to (limits & sufficiency)',
    shortEn: '"too + adjective" means MORE than wanted (negative); "adjective + enough" or "enough + noun" means sufficient.',
    shortKm: '"too + គុណនាម" មានន័យថា ជ្រុលពេក (អវិជ្ជមាន) ចំណែក "គុណនាម + enough" ឬ "enough + នាម" មានន័យថា គ្រប់គ្រាន់។',
    steps: [
      {
        number: 1,
        title: 'Word Position: Watch Where "enough" Goes!',
        explanationEn:
          '"Too" ALWAYS goes BEFORE an adjective/adverb (too hot, too fast). "Enough" goes AFTER an adjective/adverb (warm enough, old enough) — but BEFORE a noun (enough money, enough time)!',
        explanationKm:
          '"Too" តែងនៅ មុខ គុណនាម (too hot, too fast)។ រីឯ "enough" ត្រូវនៅ ក្រោយ គុណនាម (warm enough, old enough) ប៉ុន្តែនៅ មុខ នាម (enough money, enough time)!',
        table: {
          headers: ['PATTERN', 'STRUCTURE', 'EXAMPLE'],
          rows: [
            ['too + adj (+ to V1)', 'More than good / impossible', 'This box is too heavy to carry alone.'],
            ['adj + enough (+ to V1)', 'Sufficient quality', 'She is confident enough to give a speech.'],
            ['enough + noun (+ to V1)', 'Sufficient quantity', 'Do you have enough time to practice?'],
            ['not + adj + enough', 'Less than needed', "The audio isn't loud enough to hear."],
          ],
        },
        noteEn: 'Never say "too" when you mean "very" in a positive way! ✗ She is too kind! → ✓ She is so / very kind!',
        noteKm: 'ហាមប្រើ "too" សម្រាប់ន័យល្អ (ព្រោះ too មានន័យថាជ្រុលពេកមិនល្អ)! ✗ She is too kind → ✓ She is very / so kind!',
        examples: [
          { en: 'The speaker talks too fast for me to catch every word.', km: 'អ្នកនិយាយនិយាយលឿនពេកធ្វើឱ្យខ្ញុំស្តាប់មិនទាន់គ្រប់ពាក្យ។' },
          { en: 'You are definitely smart enough to master English.', km: 'អ្នកពិតជាឆ្លាតគ្រប់គ្រាន់ដើម្បីរៀនអង់គ្លេសឱ្យស្ទាត់។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'This coffee is ___ hot to drink right now.',
        options: ['enough', 'too', 'many', 'such'],
        correctIndex: 1,
        explanationEn: 'Too hot = hotter than you can drink (negative limit) -> "too".',
        explanationKm: 'ក្តៅជ្រុលពេកញ៉ាំមិនកើត -> ប្រើ "too"។',
      },
      {
        question: 'Choose the correct word order:',
        options: [
          'He is enough tall to play basketball.',
          'He is tall enough to play basketball.',
          'He is too tall enough to play basketball.',
          'He enough is tall to play basketball.',
        ],
        correctIndex: 1,
        explanationEn: '"enough" goes AFTER adjectives ("tall enough").',
        explanationKm: '"enough" ត្រូវដាក់ ក្រោយ គុណនាម ("tall enough")។',
      },
      {
        question: "We don't have ___ to finish the whole movie tonight.",
        options: ['time enough', 'enough time', 'too time', 'many time'],
        correctIndex: 1,
        explanationEn: '"enough" goes BEFORE nouns ("enough time").',
        explanationKm: '"enough" ត្រូវដាក់ មុខ នាម ("enough time")។',
      },
    ],
  },
  {
    id: 'subject-vs-object-questions',
    number: 25,
    stageId: 3,
    level: 'Elementary',
    title: 'Subject vs Object questions',
    shortEn: 'Who called you? (no did — asking WHO did it) vs Who did you call? (with did — asking WHO received it).',
    shortKm: 'សំណួរសួររកប្រធាន (Who called you? មិនប្រើ did) ធៀបនឹងសំណួរសួររកកម្មបទ (Who did you call? ត្រូវប្រើ did)។',
    steps: [
      {
        number: 1,
        title: 'Why Some Questions Do NOT Use do / does / did',
        explanationEn:
          'When Who / What / Which IS the subject (the doer of the action), do NOT use do/does/did — just put the verb right after the question word! When Who / What is the object, use normal do/does/did.',
        explanationKm:
          'ពេល Who / What / Which ជាប្រធាន (អ្នកធ្វើសកម្មភាព) មិនបាច់ប្រើ do/does/did ទេ — ដាក់កិរិយាសព្ទជាប់ភ្លាម! ពេលវាជាកម្មបទ ទើបប្រើ do/does/did ធម្មតា។',
        table: {
          headers: ['TYPE', 'QUESTION', 'ANSWER'],
          rows: [
            ['Subject question (NO do/did)', 'Who broke the window?', 'Tom broke it. (Subject = Tom)'],
            ['Object question (WITH do/did)', 'What did Tom break?', 'He broke the window. (Object = window)'],
            ['Subject question (NO do/did)', 'What makes you happy?', 'Music makes me happy.'],
            ['Object question (WITH do/did)', 'Who did you meet yesterday?', 'I met my cousin.'],
          ],
        },
        examples: [
          { en: 'Who sent you that message?', km: 'តើអ្នកណាជាអ្នកផ្ញើសារនោះមកអ្នក? (សួររកអ្នកធ្វើ)' },
          { en: 'Who did you send that message to?', km: 'តើអ្នកបានផ្ញើសារនោះទៅអ្នកណា? (សួររកអ្នកទទួល)' },
        ],
      },
    ],
    exercises: [
      {
        question: '___ made this delicious Khmer curry? (Asking who cooked it)',
        options: ['Who did', 'Who', 'Who does', 'Whom did'],
        correctIndex: 1,
        explanationEn: 'Asking for the subject (the cook) -> no auxiliary "did": "Who made...?"',
        explanationKm: 'សួររកអ្នកធ្វើ (ប្រធាន) -> មិនប្រើ "did" ទេ៖ "Who made...?"',
      },
      {
        question: 'What ___ you buy at the night market?',
        options: ['did', 'was', 'is', '— (no word)'],
        correctIndex: 0,
        explanationEn: '"you" is the subject and "What" is the object -> use "did": "What did you buy?"',
        explanationKm: '"you" ជាប្រធាន ហើយ "What" ជាកម្មបទ -> ប្រើ "did"។',
      },
      {
        question: '___ happened to your laptop yesterday?',
        options: ['What did', 'What', 'What does', 'What was'],
        correctIndex: 1,
        explanationEn: '"What" is the subject of "happened" -> "What happened?" (Never "What did happened?").',
        explanationKm: '"What" ជាប្រធាននៃ "happened" -> "What happened?" (ហាមនិយាយ What did happened?)។',
      },
    ],
  },
  {
    id: 'verb-patterns-ing-vs-to',
    number: 26,
    stageId: 3,
    level: 'Elementary',
    title: 'Verb patterns: verb + -ing vs verb + to-infinitive',
    shortEn: 'enjoy reading / finish working (V-ing) vs want to learn / decide to go (to + V1) — the most common verb combinations.',
    shortKm: 'កិរិយាសព្ទខ្លះតាមដោយ V-ing (enjoy, finish, mind, keep) និងកិរិយាសព្ទខ្លះតាមដោយ to + V1 (want, decide, hope, plan)។',
    steps: [
      {
        number: 1,
        title: 'Two Essential Verb Groups to Memorize',
        explanationEn:
          'When two verbs come together, the FIRST verb decides whether the second verb takes -ing or to + V1.',
        explanationKm:
          'ពេលមានកិរិយាសព្ទពីរជាប់គ្នា កិរិយាសព្ទទី១ ជាអ្នកកំណត់ថាកិរិយាសព្ទទី២ ត្រូវប្រើ V-ing ឬ to + V1។',
        table: {
          headers: ['GROUP', 'COMMON VERBS', 'EXAMPLE'],
          rows: [
            ['Verb + V-ing', 'enjoy, finish, mind, keep, avoid, suggest, practice', 'I enjoy watching English stories.'],
            ['Verb + to + V1', 'want, need, hope, plan, decide, promise, forget, learn', 'She decided to practice every morning.'],
            ['Both (same meaning)', 'like, love, hate, start, begin, continue', 'He started learning / to learn English.'],
          ],
        },
        noteEn: 'Watch out for "stop": "stop smoking" = quit the habit; "stop to smoke" = pause another action in order to smoke.',
        noteKm: 'ប្រយ័ត្នពាក្យ "stop"៖ "stop smoking" = ឈប់ជក់បារី; "stop to smoke" = ឈប់ដំណើរដើម្បីជក់បារី។',
        examples: [
          { en: 'Would you mind repeating that sentence?', km: 'តើអ្នកអាចជួយថាប្រយោគនោះម្តងទៀតបានទេ?' },
          { en: 'Keep practicing — you are doing awesome!', km: 'បន្តហ្វឹកហាត់ទៀត — អ្នកធ្វើបានល្អណាស់!' },
        ],
      },
    ],
    exercises: [
      {
        question: 'I really enjoy ___ English podcasts on my way to work.',
        options: ['to listen', 'listening to', 'listen to', 'listened'],
        correctIndex: 1,
        explanationEn: '"enjoy" is ALWAYS followed by V-ing -> "enjoy listening to".',
        explanationKm: 'ក្រោយ "enjoy" ត្រូវប្រើ V-ing ជានិច្ច -> "enjoy listening to"។',
      },
      {
        question: 'She promised ___ me with my presentation tomorrow.',
        options: ['helping', 'help', 'to help', 'helped'],
        correctIndex: 2,
        explanationEn: '"promise" takes to + V1 -> "promised to help".',
        explanationKm: 'ក្រោយ "promise" ត្រូវប្រើ to + V1 -> "promised to help"។',
      },
      {
        question: 'He suggested ___ a short break before the next lesson.',
        options: ['to take', 'taking', 'take', 'took'],
        correctIndex: 1,
        explanationEn: '"suggest" is followed by V-ing -> "suggested taking" (never "suggest to take").',
        explanationKm: 'ក្រោយ "suggest" ត្រូវប្រើ V-ing -> "suggested taking" (ហាមប្រើ suggest to take)។',
      },
    ],
  },
  {
    id: 'prepositions-plus-ing',
    number: 27,
    stageId: 3,
    level: 'Elementary',
    title: 'Prepositions + -ing (good at, interested in, before/after)',
    shortEn: 'Golden rule: whenever a verb comes right after ANY preposition (in, at, on, of, for, before, after, without), it MUST be V-ing!',
    shortKm: 'ច្បាប់មាស៖ រាល់កិរិយាសព្ទដែលនៅក្រោយធ្នាក់ (in, at, on, of, for, before, after, without) ត្រូវតែបន្ថែម -ing (V-ing) ជានិច្ច!',
    steps: [
      {
        number: 1,
        title: '100% Reliable Rule: Preposition + V-ing',
        explanationEn:
          'This is one of the easiest rules in English with almost zero exceptions: if a verb follows a preposition, ALWAYS add -ing. Notice even "look forward to" uses "to" as a preposition, so it takes V-ing!',
        explanationKm:
          'នេះជាច្បាប់ងាយស្រួលបំផុតក្នុងភាសាអង់គ្លេស៖ បើមានកិរិយាសព្ទក្រោយធ្នាក់ ត្រូវដាក់ -ing ជានិច្ច។ សូម្បី "look forward to" ក៏ "to" ជាធ្នាក់ដែរ ដូច្នេះត្រូវតាមដោយ V-ing!',
        table: {
          headers: ['EXPRESSION', 'EXAMPLE'],
          rows: [
            ['good at / bad at + V-ing', "She's really good at explaining difficult ideas."],
            ['interested in + V-ing', "I'm interested in improving my pronunciation."],
            ['thank you for + V-ing', 'Thank you for helping me today!'],
            ['before / after / without + V-ing', 'Wash your hands before eating. / He left without saying goodbye.'],
            ['look forward to + V-ing', "I'm looking forward to seeing you next week!"],
          ],
        },
        examples: [
          { en: 'Instead of translating word by word, try shadowing the whole phrase.', km: 'ជំនួសឱ្យការបកប្រែមួយពាក្យម្តងៗ សាកល្បងហាត់និយាយតាមឃ្លាទាំងមូល។' },
          { en: "I'm thinking about starting a daily study routine.", km: 'ខ្ញុំកំពុងគិតពីការចាប់ផ្តើមទម្លាប់រៀនប្រចាំថ្ងៃ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Thank you for ___ me to your birthday party!',
        options: ['invite', 'to invite', 'inviting', 'invited'],
        correctIndex: 2,
        explanationEn: '"for" is a preposition -> verb must be V-ing ("inviting").',
        explanationKm: '"for" ជាធ្នាក់ -> កិរិយាសព្ទត្រូវតែជា V-ing ("inviting")។',
      },
      {
        question: "I'm looking forward to ___ you again soon.",
        options: ['meet', 'meeting', 'met', 'meets'],
        correctIndex: 1,
        explanationEn: 'In "look forward to", "to" is a preposition -> always V-ing ("meeting").',
        explanationKm: 'ក្នុងឃ្លា "look forward to" ពាក្យ "to" ជាធ្នាក់ -> ត្រូវប្រើ V-ing ("meeting")។',
      },
      {
        question: 'He left the house without ___ his umbrella.',
        options: ['take', 'to take', 'taking', 'took'],
        correctIndex: 2,
        explanationEn: '"without" is a preposition -> use V-ing ("taking").',
        explanationKm: '"without" ជាធ្នាក់ -> ត្រូវប្រើ V-ing ("taking")។',
      },
    ],
  },
];
