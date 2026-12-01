// Detailed Bilingual English-Khmer Grammar Lessons — Stages 4, 5 & 6 Expansion
// Progresses from Pre-Intermediate / Intermediate (B1) to Practical Functional Fluency (B2-C1)

export const STAGE_4_EXTRA_LESSONS = [
  {
    id: 'present-perfect-vs-past-simple',
    number: 29,
    stageId: 4,
    level: 'Intermediate',
    title: 'Present perfect vs Past simple (for / since / ago)',
    shortEn: 'Finished past time (yesterday, in 2022, 2 days ago) → Past Simple. Unfinished time or life experience → Present Perfect.',
    shortKm: 'ពេលអតីតកាលចប់ដាច់ (yesterday, 2 days ago) ប្រើ Past Simple។ ពេលមិនទាន់ចប់ ឬជាប់ដល់ឥឡូវ (for/since) ប្រើ Present Perfect។',
    steps: [
      {
        number: 1,
        title: 'The #1 Decision Test: Is the Time Finished?',
        explanationEn:
          'Ask one question: is the time period finished? "Yesterday", "last week", "in 2020", and "three hours ago" are 100% finished → Past Simple. "Today", "this week", "for 3 years (still now)", and "since Monday" connect to NOW → Present Perfect.',
        explanationKm:
          'សួរសំណួរតែមួយ៖ តើពេលវេលានោះចប់ដាច់ឬនៅ? "Yesterday", "last week", "in 2020", "ago" ចប់ដាច់ហើយ → Past Simple។ "This week", "for 3 years (រហូតឥឡូវ)", "since Monday" ជាប់ដល់បច្ចុប្បន្ន → Present Perfect។',
        table: {
          headers: ['TIME PHRASE', 'TENSE TO USE', 'EXAMPLE'],
          rows: [
            ['ago (2 years ago)', 'Past Simple (V2)', 'I moved to Phnom Penh two years ago.'],
            ['for (for 2 years — still now)', 'Present Perfect', "I've lived in Phnom Penh for two years."],
            ['since (since 2024)', 'Present Perfect', "She's worked here since January."],
            ['yesterday / last night', 'Past Simple (V2)', 'Did you watch that lesson last night?'],
          ],
        },
        noteEn: 'Conversation trick: Start a topic with Present Perfect ("Have you ever been to Kampot?"), then switch to Past Simple for details ("Yes! I went there last year and ate crab.").',
        noteKm: 'តិចនិកនិយាយដូចជនជាតិដើម៖ ចាប់ផ្តើមសួរដោយ Present Perfect ("Have you ever been to Kampot?") រួចប្តូរទៅ Past Simple ពេលរៀបរាប់លម្អិត ("I went there last year...")។',
        examples: [
          { en: 'I bought this laptop three months ago.', km: 'ខ្ញុំបានទិញកុំព្យូទ័រនេះកាលពី ៣ ខែមុន។' },
          { en: "I've had this laptop for three months and I love it.", km: 'ខ្ញុំមានកុំព្យូទ័រនេះបាន ៣ ខែហើយ ហើយខ្ញុំចូលចិត្តវាណាស់។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'I ___ my best friend five years ago.',
        options: ['have met', 'met', 'meet', 'has met'],
        correctIndex: 1,
        explanationEn: '"five years ago" is a finished past time -> Past Simple ("met").',
        explanationKm: '"five years ago" ជាពេលអតីតកាលចប់ដាច់ -> ប្រើ Past Simple ("met")។',
      },
      {
        question: 'We ___ each other since high school.',
        options: ['knew', 'know', 'have known', 'were knowing'],
        correctIndex: 2,
        explanationEn: '"since high school" continues up to now -> Present Perfect ("have known").',
        explanationKm: '"since high school" បន្តរហូតដល់បច្ចុប្បន្ន -> ប្រើ Present Perfect ("have known")។',
      },
      {
        question: '___ you ___ the new episode yesterday?',
        options: ['Have / watched', 'Did / watch', 'Did / watched', 'Have / watch'],
        correctIndex: 1,
        explanationEn: '"yesterday" always requires Past Simple -> "Did you watch".',
        explanationKm: '"yesterday" ត្រូវការ Past Simple ជានិច្ច -> "Did you watch"។',
      },
    ],
  },
  {
    id: 'present-perfect-continuous',
    number: 30,
    stageId: 4,
    level: 'Intermediate',
    title: 'Present perfect continuous: have / has been + V-ing',
    shortEn: "I've been studying for two hours — emphasizing how long an activity has been happening or why you see a result right now.",
    shortKm: "ប្រើ have/has been + V-ing ដើម្បីបញ្ជាក់ពីសកម្មភាពដែលបានធ្វើជាប់រហូតដល់ឥឡូវ ឬបង្ហាញមូលហេតុនៃលទ្ធផលដែលឃើញនៅពេលនេះ។",
    steps: [
      {
        number: 1,
        title: 'Activity in Progress vs Completed Result',
        explanationEn:
          'Use Present Perfect Continuous (have/has been + V-ing) to focus on the ongoing ACTIVITY and duration (How long?). Use Present Perfect Simple (have/has + V3) to focus on the COMPLETED number or result (How many?).',
        explanationKm:
          'ប្រើ Present Perfect Continuous (have/has been + V-ing) ពេលផ្តោតលើសកម្មភាពដែលធ្វើជាប់រហូត (How long?)។ ប្រើ Present Perfect Simple (have/has + V3) ពេលផ្តោតលើចំនួនដែលធ្វើបានសម្រេច (How many?)។',
        table: {
          headers: ['FOCUS', 'TENSE', 'EXAMPLE'],
          rows: [
            ['How long? (activity)', 'have/has been + V-ing', "I've been practicing shadowing for 30 minutes."],
            ['How many? (result)', 'have/has + V3', "I've practiced 12 sentences so far."],
            ['Visible sign right now', 'have/has been + V-ing', 'Your eyes are red — have you been crying?'],
          ],
        },
        noteEn: 'State verbs (know, like, believe, own, be) do NOT use -ing: ✗ I have been knowing him → ✓ I have known him.',
        noteKm: 'កិរិយាសព្ទសភាព (know, like, believe, own) មិនប្រើ -ing ទេ៖ ✗ I have been knowing him → ✓ I have known him។',
        examples: [
          { en: "It's been raining all afternoon, so the streets are wet.", km: 'ភ្លៀងធ្លាក់ពេញមួយរសៀលហើយ ទើបផ្លូវសើមអស់។' },
          { en: "How long have you been learning English?", km: 'តើអ្នកបានរៀនភាសាអង់គ្លេសយូរប៉ុណ្ណាហើយ?' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Sorry I am late! Have you ___ long?',
        options: ['waited', 'been waiting', 'waiting', 'wait'],
        correctIndex: 1,
        explanationEn: 'Focus on the continuous activity up to right now -> "Have you been waiting".',
        explanationKm: 'សកម្មភាពរង់ចាំជាប់រហូតមកដល់ឥឡូវ -> "Have you been waiting"។',
      },
      {
        question: 'She ___ three cups of coffee already this morning.',
        options: ['has been drinking', 'has drunk', 'is drinking', 'drank'],
        correctIndex: 1,
        explanationEn: '"three cups" focuses on the completed number -> Present Perfect Simple ("has drunk").',
        explanationKm: '"three cups" បញ្ជាក់ចំនួនដែលសម្រេច -> ប្រើ Present Perfect Simple ("has drunk")។',
      },
      {
        question: 'My hands are dirty because I ___ my motorbike.',
        options: ['have been fixing', 'am fixed', 'fixed already', 'have fixing'],
        correctIndex: 0,
        explanationEn: 'Explaining a visible present result (dirty hands) -> "have been fixing".',
        explanationKm: 'ពន្យល់មូលហេតុនៃលទ្ធផលដែលឃើញឥឡូវ (ដៃប្រឡាក់) -> "have been fixing"។',
      },
    ],
  },
  {
    id: 'used-to-and-be-used-to',
    number: 32,
    stageId: 4,
    level: 'Intermediate',
    title: 'Used to (past habits) vs be / get used to',
    shortEn: '"used to + V1" = past habit that stopped; "be / get used to + V-ing/noun" = accustomed to something now.',
    shortKm: '"used to + V1" = ធ្លាប់ធ្វើក្នុងអតីតកាលតែឥឡូវឈប់ហើយ; "be/get used to + V-ing/នាម" = ស៊ាំនឹងអ្វីមួយ។',
    steps: [
      {
        number: 1,
        title: 'Never Mix Up These Two Structures!',
        explanationEn:
          'Even though both contain "used to", they have completely different grammar and meanings. Watch what comes after "to"!',
        explanationKm:
          'ទោះបីទាំងពីរមានពាក្យ "used to" ក៏ដោយ វាមានវេយ្យាករណ៍ និងអត្ថន័យខុសគ្នាស្រឡះ។ មើលពាក្យដែលនៅក្រោយ "to" ឱ្យច្បាស់!',
        table: {
          headers: ['STRUCTURE', 'MEANING', 'FOLLOWED BY', 'EXAMPLE'],
          rows: [
            ['used to', 'Past habit (no longer true)', 'Base Verb (V1)', 'I used to be shy about speaking English.'],
            ["didn't use to", 'Negative past habit (no -d!)', 'Base Verb (V1)', "I didn't use to drink coffee."],
            ['be used to', 'Already familiar / normal now', 'Noun or V-ing', "I'm used to waking up at 6 AM now."],
            ['get used to', 'Becoming familiar (process)', 'Noun or V-ing', "You'll quickly get used to native speed."],
          ],
        },
        examples: [
          { en: 'There used to be a small bookshop on this corner.', km: 'ពីមុនធ្លាប់មានហាងសៀវភៅតូចមួយនៅកែងផ្លូវនេះ។' },
          { en: "At first it was hard, but now I'm used to speaking out loud.", km: 'ដំបូងពិបាកបន្តិច ប៉ុន្តែឥឡូវខ្ញុំស៊ាំនឹងការនិយាយឱ្យឮៗហើយ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'When I was a child, I ___ play outside every afternoon.',
        options: ['am used to', 'used to', 'use to', 'was used to'],
        correctIndex: 1,
        explanationEn: 'Past habit + base verb "play" -> "used to".',
        explanationKm: 'ទម្លាប់អតីតកាល + កិរិយាសព្ទដើម "play" -> ប្រើ "used to"។',
      },
      {
        question: "Don't worry about the city traffic — you'll soon get used to ___ here.",
        options: ['drive', 'driving', 'drove', 'driven'],
        correctIndex: 1,
        explanationEn: '"get used to" is followed by V-ing ("driving").',
        explanationKm: 'ក្រោយ "get used to" ត្រូវប្រើ V-ing ("driving")។',
      },
      {
        question: 'Did you ___ live in Battambang?',
        options: ['used to', 'use to', 'using to', 'were used to'],
        correctIndex: 1,
        explanationEn: 'After "Did", drop the -d -> "Did you use to...?"',
        explanationKm: 'ក្រោយ "Did" ត្រូវលុប -d ចោល -> "Did you use to...?"',
      },
    ],
  },
  {
    id: 'past-perfect-had-v3',
    number: 33,
    stageId: 4,
    level: 'Intermediate',
    title: 'Past perfect: had + V3 (the earlier past)',
    shortEn: 'When we arrived, the movie had already started — showing which of TWO past events happened FIRST.',
    shortKm: 'ប្រើ had + V3 ដើម្បីបញ្ជាក់ថាក្នុងព្រឹត្តិការណ៍អតីតកាល ២ តើមួយណាកើតឡើងមុនគេ។',
    steps: [
      {
        number: 1,
        title: 'Action #1 (Past Perfect) → Action #2 (Past Simple)',
        explanationEn:
          'Past Perfect (had + V3) is the "past before the past". Use it when telling a story and jumping back to explain what happened BEFORE the main past moment.',
        explanationKm:
          'Past Perfect (had + V3) ជា «អតីតកាលមុនអតីតកាល»។ ប្រើវាពេលនិទានរឿង ដើម្បីបញ្ជាក់ថាអ្វីមួយបានកើតឡើងរួចហើយ មុនព្រឹត្តិការណ៍អតីតកាលមួយទៀត។',
        table: {
          headers: ['ORDER OF EVENTS', 'TENSE', 'EXAMPLE'],
          rows: [
            ['1st (Earlier)', 'Past Perfect (had + V3)', 'The bus had already left...'],
            ['2nd (Later)', 'Past Simple (V2)', '...when I got to the station.'],
            ['Negative / Question', "hadn't + V3 / Had + S + V3?", "I hadn't seen snow before I visited Korea."],
          ],
        },
        examples: [
          { en: 'By the time we reached the café, it had already closed.', km: 'ពេលពួកយើងទៅដល់ហាងកាហ្វេ វាបានបិទទ្វារបាត់ទៅហើយ។' },
          { en: 'She passed the interview easily because she had prepared well.', km: 'នាងជាប់សម្ភាសន៍យ៉ាងងាយ ព្រោះនាងបានត្រៀមខ្លួនយ៉ាងល្អទុកជាមុន។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'When I arrived at the cinema, the film ___ already ___.',
        options: ['has / started', 'had / started', 'was / started', 'did / start'],
        correctIndex: 1,
        explanationEn: 'The film started BEFORE I arrived in the past -> Past Perfect ("had started").',
        explanationKm: 'ភាពយន្តចាប់ផ្តើមមុនពេលខ្ញុំទៅដល់ -> ប្រើ Past Perfect ("had started")។',
      },
      {
        question: 'He was tired because he ___ all night.',
        options: ['works', 'had worked', 'has worked', 'is working'],
        correctIndex: 1,
        explanationEn: 'Working happened BEFORE feeling tired in the past -> "had worked".',
        explanationKm: 'ធ្វើការកើតឡើងមុនពេលអស់កម្លាំងក្នុងអតីតកាល -> ប្រើ "had worked"។',
      },
      {
        question: 'I realized I ___ my phone at home.',
        options: ['leave', 'have left', 'had left', 'was leaving'],
        correctIndex: 2,
        explanationEn: 'Leaving the phone happened earlier than realizing -> "had left".',
        explanationKm: 'ភ្លេចទូរស័ព្ទកើតឡើងមុនពេលដឹងខ្លួន -> ប្រើ "had left"។',
      },
    ],
  },
  {
    id: 'modals-possibility-deduction',
    number: 35,
    stageId: 4,
    level: 'Intermediate',
    title: 'Modals of possibility & deduction: must, might, may, could, can\'t',
    shortEn: 'Guess logically with certainty levels: must be (99% sure yes), might/could be (50% maybe), can\'t be (99% sure no).',
    shortKm: 'ការស្មានដោយមានហេតុផលតាមកម្រិតប្រាកដ៖ must be (ប្រាកដជា), might/may/could be (ប្រហែលជា), can\'t be (មិនអាចជា)។',
    steps: [
      {
        number: 1,
        title: 'Certainty Scale in Present & Past',
        explanationEn:
          'We use modals to express how sure we are based on clues. Notice the opposite of deduction "must be" is "can\'t be" (NOT "mustn\'t be"!). For past guesses, use modal + have + V3.',
        explanationKm:
          'យើងប្រើកិរិយាសព្ទជំនួយដើម្បីបង្ហាញកម្រិតជឿជាក់ផ្អែកលើភស្តុតាង។ ចំណាំ៖ ពាក្យផ្ទុយនៃ "must be" គឺ "can\'t be" (មិនមែន mustn\'t be ទេ!)។ សម្រាប់ការស្មានរឿងអតីតកាល ប្រើ modal + have + V3។',
        table: {
          headers: ['CERTAINTY', 'PRESENT GUESS', 'PAST GUESS (modal + have + V3)'],
          rows: [
            ['99% Sure YES', 'He must be tired after a 12-hour shift.', 'She must have forgotten her keys.'],
            ['50% Maybe', 'It might / may / could rain later.', 'They might have missed the bus.'],
            ['99% Sure NO', "That can't be true! (NOT mustn't)", "He can't have finished already — it's been 2 minutes!"],
          ],
        },
        examples: [
          { en: 'The lights are off — everyone must be asleep.', km: 'ភ្លើងបិទអស់ហើយ — គ្រប់គ្នាប្រាកដជាគេងលក់អស់ហើយ។' },
          { en: "Don't throw that away — we might need it later.", km: 'កុំបោះវាចោល — យើងប្រហែលជាត្រូវការវានៅពេលក្រោយ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'He just ran 10 kilometers in the heat — he ___ be exhausted!',
        options: ["can't", 'must', 'mustn\'t', 'shouldn\'t'],
        correctIndex: 1,
        explanationEn: 'Strong logical certainty (99% sure) -> "must be".',
        explanationKm: 'ប្រាកដជាអស់កម្លាំងខ្លាំងតាមហេតុផល -> ប្រើ "must"។',
      },
      {
        question: "That ___ be Sophea's car — she sold it last month!",
        options: ["mustn't", "can't", 'might', 'must'],
        correctIndex: 1,
        explanationEn: '99% sure something is NOT true -> "can\'t be" (never "mustn\'t be").',
        explanationKm: 'ប្រាកដជាមិនមែន -> ប្រើ "can\'t" (ហាមប្រើ mustn\'t)។',
      },
      {
        question: "She isn't answering her phone. She ___ have left it on silent.",
        options: ['might', 'mustn\'t', 'can', 'should to'],
        correctIndex: 0,
        explanationEn: '50% possible explanation in the past -> "might have left".',
        explanationKm: 'ការស្មានប្រហែលក្នុងអតីតកាល -> ប្រើ "might have left"។',
      },
    ],
  },
];

export const STAGE_5_EXTRA_LESSONS = [
  {
    id: 'third-and-mixed-conditionals',
    number: 38,
    stageId: 5,
    level: 'Upper-Intermediate',
    title: 'Third conditional & Mixed conditionals (past regrets)',
    shortEn: 'If I had studied earlier, I would have passed — talking about imaginary past changes and their results.',
    shortKm: 'ប្រើ If + had + V3, would have + V3 ដើម្បីនិយាយពីការស្តាយក្រោយ ឬសន្មត់ផ្លាស់ប្តូរអតីតកាល។',
    steps: [
      {
        number: 1,
        title: 'Third Conditional vs Mixed Conditional',
        explanationEn:
          'Third Conditional imagines a DIFFERENT past with a DIFFERENT past result: If + had + V3, would have + V3. Mixed Conditional connects a DIFFERENT past to a DIFFERENT result RIGHT NOW: If + had + V3, would + V1 (now).',
        explanationKm:
          'Third Conditional សន្មត់អតីតកាលផ្សេងជាមួយលទ្ធផលអតីតកាលផ្សេង៖ If + had + V3, would have + V3។ Mixed Conditional ភ្ជាប់អតីតកាលផ្សេងទៅលទ្ធផលនៅពេលបច្ចុប្បន្ន៖ If + had + V3, would + V1 (now)។',
        table: {
          headers: ['TYPE', 'IF-CLAUSE', 'RESULT CLAUSE', 'EXAMPLE'],
          rows: [
            ['Third (Past → Past)', 'If + had + V3', 'would have + V3', 'If I had left earlier, I would have caught the train.'],
            ['Mixed (Past → Now)', 'If + had + V3', 'would + V1 (now)', 'If I had slept earlier last night, I wouldn\'t be tired now.'],
          ],
        },
        noteEn: 'In fast spoken English, "would have" sounds like "would\'ve" (/ˈwʊdəv/) — never write "would of"!',
        noteKm: 'ក្នុងការនិយាយលឿន "would have" អានខ្លីថា "would\'ve" — ប៉ុន្តែហាមសរសេរ "would of"!',
        examples: [
          { en: "If you had told me, I would have helped you!", km: 'ប្រសិនបើអ្នកបានប្រាប់ខ្ញុំ ខ្ញុំនឹងបានជួយអ្នកបាត់ហើយ!' },
          { en: 'If I had practiced English in high school, I would speak fluently now.', km: 'បើខ្ញុំបានហាត់អង់គ្លេសតាំងពីវិទ្យាល័យ ឥឡូវខ្ញុំនិយាយស្ទាត់បាត់ហើយ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'If she ___ the map, she would not have gotten lost.',
        options: ['checked', 'had checked', 'would check', 'has checked'],
        correctIndex: 1,
        explanationEn: 'Third conditional: If + Past Perfect ("had checked"), would have + V3.',
        explanationKm: 'Third Conditional៖ ក្រោយ If ប្រើ had + V3 ("had checked")។',
      },
      {
        question: 'If we had booked earlier, we ___ cheaper tickets.',
        options: ['would get', 'would have gotten', 'will get', 'got'],
        correctIndex: 1,
        explanationEn: 'Past imaginary result -> "would have gotten".',
        explanationKm: 'លទ្ធផលសន្មត់ក្នុងអតីតកាល -> ប្រើ "would have gotten"។',
      },
      {
        question: "If he had saved his money last year, he ___ broke right now.",
        options: ["wouldn't be", "wouldn't have been", "won't be", "isn't"],
        correctIndex: 0,
        explanationEn: 'Mixed conditional: past cause → result RIGHT NOW ("wouldn\'t be").',
        explanationKm: 'Mixed Conditional៖ មូលហេតុអតីត → លទ្ធផលឥឡូវ ("wouldn\'t be")។',
      },
    ],
  },
  {
    id: 'wish-and-if-only',
    number: 39,
    stageId: 5,
    level: 'Upper-Intermediate',
    title: 'Wish & If only (present desires & past regrets)',
    shortEn: 'I wish I spoke English fluently (now → Past Simple) vs I wish I had started sooner (past → Past Perfect).',
    shortKm: 'ប្រើ wish / if only + Past Simple សម្រាប់បំណងប្រាថ្នាឥឡូវ និង + had + V3 សម្រាប់ការស្តាយក្រោយរឿងអតីតកាល។',
    steps: [
      {
        number: 1,
        title: 'One Tense Back After "wish / if only"',
        explanationEn:
          'When you wish for something impossible or different, step the verb ONE tense back: Present wish → Past Simple (or "were"). Past regret → Past Perfect (had + V3). Annoying habit → would + V1.',
        explanationKm:
          'ក្រោយ wish / if only ត្រូវថយកាល ១ កម្រិត៖ បំណងបច្ចុប្បន្ន → Past Simple (ឬ were)។ ការស្តាយក្រោយអតីតកាល → had + V3។ រឿងរំខានចង់ឱ្យអ្នកដទៃប្តូរ → would + V1។',
        table: {
          headers: ['SITUATION', 'PATTERN', 'EXAMPLE'],
          rows: [
            ['Wish about NOW', 'wish + Past Simple / were', 'I wish I had more free time. / I wish I were taller.'],
            ['Regret about PAST', 'wish + had + V3', 'I wish I had listened to my teacher.'],
            ['Annoyance / Change', 'wish + would + V1', 'I wish it would stop raining!'],
          ],
        },
        examples: [
          { en: 'If only I could travel around the world this year!', km: 'បើសិនជាខ្ញុំអាចដើរលេងជុំវិញពិភពលោកឆ្នាំនេះ ល្អប៉ុណ្ណាទៅ!' },
          { en: 'I wish I hadn\'t stayed up so late last night.', km: 'ខ្ញុំស្តាយណាស់ដែលគេងយប់ជ្រៅពេកកាលពីយប់មិញ។' },
        ],
      },
    ],
    exercises: [
      {
        question: "I don't know his number. I wish I ___ it.",
        options: ['know', 'knew', 'have known', 'will know'],
        correctIndex: 1,
        explanationEn: 'Wish about a present reality -> step back to Past Simple ("knew").',
        explanationKm: 'បំណងប្រាថ្នាអំពីបច្ចុប្បន្ន -> ថយទៅ Past Simple ("knew")។',
      },
      {
        question: 'I failed the quiz because I didn\'t review. I wish I ___!',
        options: ['reviewed', 'had reviewed', 'would review', 'review'],
        correctIndex: 1,
        explanationEn: 'Regret about the past -> "wish + had + V3" ("had reviewed").',
        explanationKm: 'ការស្តាយក្រោយក្នុងអតីតកាល -> ប្រើ "had reviewed"។',
      },
      {
        question: 'The neighbors are so loud! I wish they ___ turn down the music.',
        options: ['will', 'would', 'had', 'are'],
        correctIndex: 1,
        explanationEn: 'Wishing someone else would stop an annoying behavior -> "wish + would".',
        explanationKm: 'ចង់ឱ្យអ្នកដទៃឈប់ធ្វើអ្វីដែលរំខាន -> ប្រើ "wish + would"។',
      },
    ],
  },
  {
    id: 'relative-clauses',
    number: 40,
    stageId: 5,
    level: 'Intermediate',
    title: 'Relative clauses: who, which, that, whose, where',
    shortEn: 'Combine two short sentences into one fluent sentence using who (people), which/that (things), whose (possession), and where (places).',
    shortKm: 'ភ្ជាប់ប្រយោគខ្លីពីរឱ្យក្លាយជាប្រយោគរលូនមួយ ដោយប្រើ who (មនុស្ស), which/that (វត្ថុ), whose (កម្មសិទ្ធិ) និង where (ទីកន្លែង)។',
    steps: [
      {
        number: 1,
        title: 'Choosing the Right Relative Pronoun',
        explanationEn:
          'Defining relative clauses give essential information (NO commas; you can use "that"). Non-defining clauses add extra info between commas (NEVER use "that" after a comma!).',
        explanationKm:
          'ឃ្លាកំណត់ច្បាស់ (Defining) មិនប្រើក្បៀសទេ ហើយអាចប្រើ "that" បាន។ ឃ្លាបន្ថែមព័ត៌មាន (Non-defining) មានក្បៀស ហើយហាមប្រើ "that" ក្រោយក្បៀស!',
        table: {
          headers: ['PRONOUN', 'REFERS TO', 'EXAMPLE'],
          rows: [
            ['who / that', 'People', 'The teacher who helped me lives in Phnom Penh.'],
            ['which / that', 'Things / Animals', 'This is the video that improved my accent.'],
            ['whose', 'Possession (of whom)', 'That is the student whose English improved so fast.'],
            ['where', 'Places (in which)', 'This is the café where we practice speaking.'],
          ],
        },
        noteEn: 'Spoken shortcut: You can DROP "who/which/that" when it is the object! ("The movie [that] we watched was amazing.")',
        noteKm: 'តិចនិកនិយាយលឿន៖ អាចលុប who/which/that ចោលបាន ពេលវាជាកម្មបទ ("The movie we watched was amazing.")។',
        examples: [
          { en: 'Angkor Wat, which was built in the 12th century, attracts millions of visitors.', km: 'ប្រាសាទអង្គរវត្ត ដែលត្រូវបានសាងសង់នៅសតវត្សទី១២ ទាក់ទាញភ្ញៀវទេសចររាប់លាននាក់។' },
          { en: 'Do you know a quiet place where we can study?', km: 'តើអ្នកស្គាល់កន្លែងស្ងាត់ណាដែលយើងអាចរៀនបានទេ?' },
        ],
      },
    ],
    exercises: [
      {
        question: 'The woman ___ sits next to me at work speaks three languages.',
        options: ['which', 'who', 'where', 'whose'],
        correctIndex: 1,
        explanationEn: 'Referring to a person ("The woman") -> "who".',
        explanationKm: 'សំដៅលើមនុស្ស ("The woman") -> ប្រើ "who"។',
      },
      {
        question: 'That is the restaurant ___ we celebrated my birthday.',
        options: ['who', 'which', 'where', 'whose'],
        correctIndex: 2,
        explanationEn: 'Referring to a place where an action happened -> "where".',
        explanationKm: 'សំដៅលើទីកន្លែងដែលសកម្មភាពកើតឡើង -> ប្រើ "where"។',
      },
      {
        question: 'I met a designer ___ brother works at Google.',
        options: ['who', 'whose', 'which', 'that'],
        correctIndex: 1,
        explanationEn: 'Showing possession ("his/her brother") -> "whose".',
        explanationKm: 'បង្ហាញកម្មសិទ្ធិ ("បងប្រុសរបស់គាត់") -> ប្រើ "whose"។',
      },
    ],
  },
  {
    id: 'reported-speech',
    number: 41,
    stageId: 5,
    level: 'Upper-Intermediate',
    title: 'Reported speech: say vs tell & tense backshift',
    shortEn: 'Report what someone said ("I am busy" → She said she was busy), use "tell + person", and keep statement order in reported questions.',
    shortKm: 'រាយការណ៍ពាក្យសម្តីអ្នកដទៃដោយថយកាល ១ កម្រិត (am → was, will → would) និងប្រើ tell + មនុស្ស ឱ្យត្រឹមត្រូវ។',
    steps: [
      {
        number: 1,
        title: 'Say vs Tell + Tense Backshift Table',
        explanationEn:
          'ALWAYS put a person directly after "tell" (She told ME...). Never put a person directly after "say" without "to" (She said that... / She said to me...). When reporting past speech, shift tenses one step back.',
        explanationKm:
          'ក្រោយ "tell" ត្រូវមានមនុស្សជាប់ជានិច្ច (She told me...)។ ក្រោយ "say" មិនដាក់មនុស្សជាប់ផ្ទាល់ទេ (She said that...)។ ពេលរាយការណ៍សម្តីអតីត ត្រូវថយកាល ១ កម្រិត។',
        table: {
          headers: ['DIRECT SPEECH', 'REPORTED SPEECH (BACKSHIFT)'],
          rows: [
            ['"I live in Kampot." (Present Simple)', 'He said he lived in Kampot. (Past Simple)'],
            ['"I am studying." (Present Cont.)', 'She told me she was studying. (Past Cont.)'],
            ['"I will call you." (will)', 'He promised he would call me. (would)'],
            ['"I have finished." (Present Perf.)', 'She said she had finished. (Past Perf.)'],
          ],
        },
        noteEn: 'Reported questions use STATEMENT word order (no do/did, no question mark): "Where do you live?" → He asked where I lived.',
        noteKm: 'សំណួររាយការណ៍ប្រើលំដាប់ប្រយោគធម្មតា (គ្មាន do/did)៖ "Where do you live?" → He asked where I lived។',
        examples: [
          { en: 'My teacher told me that my pronunciation had improved.', km: 'គ្រូរបស់ខ្ញុំប្រាប់ខ្ញុំថា ការបញ្ចេញសំឡេងរបស់ខ្ញុំប្រសើរឡើងហើយ។' },
          { en: 'She asked me if I could help her with the slides.', km: 'នាងសួរខ្ញុំថាតើខ្ញុំអាចជួយនាងធ្វើស្លាយបានឬទេ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'She ___ me that she was moving to Australia.',
        options: ['said', 'told', 'spoke', 'asked to'],
        correctIndex: 1,
        explanationEn: '"tell" takes a direct object person ("told me"); "say" would need "said to me".',
        explanationKm: 'មានមនុស្ស "me" នៅជាប់ផ្ទាល់ -> ប្រើ "told" (មិនមែន said ទេ)។',
      },
      {
        question: 'Direct: "I will send the file tonight." → He said he ___ send the file.',
        options: ['will', 'would', 'can', 'is'],
        correctIndex: 1,
        explanationEn: 'In reported speech, "will" shifts back to "would".',
        explanationKm: 'ក្នុង Reported Speech ពាក្យ "will" ថយទៅជា "would"។',
      },
      {
        question: 'Direct: "Where is the station?" → The tourist asked me ___.',
        options: [
          'where was the station',
          'where the station was',
          'where is the station',
          'where did the station be',
        ],
        correctIndex: 1,
        explanationEn: 'Reported questions keep Subject + Verb statement order -> "where the station was".',
        explanationKm: 'សំណួររាយការណ៍ត្រូវដាក់ ប្រធាន + កិរិយាសព្ទ ធម្មតា -> "where the station was"។',
      },
    ],
  },
];

export const STAGE_6_PRACTICAL_LESSONS = [
  {
    id: 'everyday-phrasal-verbs',
    number: 43,
    stageId: 6,
    level: 'Practical',
    title: 'Everyday Phrasal Verbs (separable vs inseparable)',
    shortEn: 'Native speakers use phrasal verbs constantly: give up, figure out, pick up, run out of, look forward to, put off.',
    shortKm: 'ជនជាតិដើមប្រើកិរិយាសព្ទឃ្លា (Phrasal Verbs) គ្រប់ពេលក្នុងជីវិតប្រចាំថ្ងៃ៖ give up, figure out, pick up, run out of, put off។',
    steps: [
      {
        number: 1,
        title: '12 High-Frequency Spoken Phrasal Verbs',
        explanationEn:
          'A phrasal verb = Verb + particle (up, out, off, on, over) creating a brand-new meaning. Knowing these 12 will help you understand huge parts of YouTube videos and daily conversations.',
        explanationKm:
          'Phrasal Verb = កិរិយាសព្ទ + ពាក្យភ្ជាប់ (up, out, off, on) បង្កើតន័យថ្មី។ ចេះឃ្លាទាំងនេះជួយឱ្យអ្នកស្តាប់វីដេអូ YouTube និងការសន្ទនាពិតយល់បានច្រើនណាស់!',
        table: {
          headers: ['PHRASAL VERB', 'NATURAL MEANING', 'KHMER MEANING'],
          rows: [
            ['figure out', 'understand / solve a problem', 'រកឃើញដំណោះស្រាយ / យល់'],
            ['give up', 'stop trying / quit', 'បោះបង់ចោល'],
            ['put off', 'delay / postpone', 'ពន្យារពេល'],
            ['run out of', 'have none left', 'អស់ (គ្មានសល់)'],
            ['pick up', 'collect / learn naturally', 'ទៅយក / រៀនចេះដោយធម្មជាតិ'],
            ['get along with', 'have a good relationship', 'ចុះសម្រុងគ្នា'],
          ],
        },
        noteEn: 'Pronoun rule for separable phrasal verbs: put "it/them" IN THE MIDDLE! ✓ turn it off / pick them up (✗ turn off it).',
        noteKm: 'ច្បាប់សព្វនាម៖ ត្រូវដាក់ "it/them" នៅកណ្តាល! ✓ turn it off / pick them up (ហាមនិយាយ turn off it)។',
        examples: [
          { en: "Don't give up — you'll figure it out soon!", km: 'កុំបោះបង់ — អ្នកនឹងយល់វាឆាប់ៗនេះ!' },
          { en: "We ran out of coffee, so I'll pick some up on my way home.", km: 'ពួកយើងអស់កាហ្វេហើយ ដូច្នេះខ្ញុំនឹងឆៀងទិញតាមផ្លូវត្រឡប់ទៅផ្ទះ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'The TV is too loud. Can you please ___?',
        options: ['turn down it', 'turn it down', 'it turn down', 'turning down it'],
        correctIndex: 1,
        explanationEn: 'With a pronoun ("it"), separable phrasal verbs MUST put "it" in the middle -> "turn it down".',
        explanationKm: 'ជាមួយសព្វនាម "it" ត្រូវដាក់នៅកណ្តាលជានិច្ច -> "turn it down"។',
      },
      {
        question: "We can't make tea because we ___ sugar.",
        options: ['gave up', 'ran out of', 'put off', 'picked up'],
        correctIndex: 1,
        explanationEn: '"ran out of" = finished / have no sugar left.',
        explanationKm: '"ran out of" = អស់ហើយ គ្មានសល់ទេ។',
      },
      {
        question: "Let's not ___ the meeting — let's finish it today.",
        options: ['put off', 'figure out', 'get along', 'look after'],
        correctIndex: 0,
        explanationEn: '"put off" = postpone / delay to a later time.',
        explanationKm: '"put off" = ពន្យារពេល។',
      },
    ],
  },
  {
    id: 'question-tags-and-short-replies',
    number: 44,
    stageId: 6,
    level: 'Practical',
    title: "Question tags & short replies (isn't it?, So do I)",
    shortEn: "Keep conversations flowing naturally with tag questions (It's hot today, isn't it?) and quick agreements (So do I / Neither do I).",
    shortKm: "ធ្វើឱ្យការសន្ទនារលូនដូចជនជាតិដើមដោយប្រើ Question Tags (isn't it?, don't you?) និងការយល់ស្របខ្លីៗ (So do I / Neither do I)។",
    steps: [
      {
        number: 1,
        title: 'Positive Statement → Negative Tag (and Vice Versa)',
        explanationEn:
          'Match the auxiliary verb from the main sentence, flip positive ↔ negative, and end with a pronoun. Use rising intonation (↗) for a real question, or falling intonation (↘) when you just want agreement!',
        explanationKm:
          'យកកិរិយាសព្ទជំនួយដដែល ប្តូរសញ្ញា (+ ទៅ - ឬ - ទៅ +) រួចដាក់សព្វនាម។ ប្រើសំឡេងឡើង (↗) ពេលសួរពិត និងសំឡេងចុះ (↘) ពេលគ្រាន់តែបញ្ជាក់ការយល់ស្រប!',
        table: {
          headers: ['STATEMENT', 'QUESTION TAG', 'AGREEING REPLY'],
          rows: [
            ["It's a great video,", "isn't it?", 'Yes, it really is!'],
            ['You live in Phnom Penh,', "don't you?", 'So do I! (Positive agreement)'],
            ["She hasn't arrived yet,", 'has she?', "No, she hasn't."],
            ["I don't like spicy food.", '—', 'Neither do I! (Negative agreement)'],
            ["I'm late,", "aren't I? (irregular!)", "Let's hurry!"],
          ],
        },
        examples: [
          { en: "You speak Khmer, don't you?", km: 'អ្នកចេះនិយាយភាសាខ្មែរ មែនទេ?' },
          { en: "A: I love practicing with short stories.  B: So do I!", km: 'A: ខ្ញុំចូលចិត្តហាត់ជាមួយរឿងនិទានខ្លីៗ។  B: ខ្ញុំក៏អញ្ចឹងដែរ!' },
        ],
      },
    ],
    exercises: [
      {
        question: "She works at a bank, ___?",
        options: ["isn't she", "doesn't she", "don't she", "wasn't she"],
        correctIndex: 1,
        explanationEn: 'Positive Present Simple ("works") -> negative tag with "doesn\'t she".',
        explanationKm: 'Present Simple វិជ្ជមាន ("works") -> ប្រើ tag បដិសេធ "doesn\'t she"។',
      },
      {
        question: "They haven't left yet, ___?",
        options: ['have they', "haven't they", 'did they', 'are they'],
        correctIndex: 0,
        explanationEn: 'Negative statement ("haven\'t") -> positive tag ("have they").',
        explanationKm: 'ប្រយោគបដិសេធ ("haven\'t") -> ប្រើ tag វិជ្ជមាន ("have they")។',
      },
      {
        question: 'A: "I can\'t swim very well."  B: "___!" (Agreeing)',
        options: ['So can I', 'Neither can I', 'So do I', 'Neither do I'],
        correctIndex: 1,
        explanationEn: 'Agreeing with a negative "can\'t" sentence -> "Neither can I".',
        explanationKm: 'យល់ស្របនឹងប្រយោគបដិសេធ "can\'t" -> ប្រើ "Neither can I"។',
      },
    ],
  },
  {
    id: 'causative-have-get-done',
    number: 45,
    stageId: 6,
    level: 'Practical',
    title: 'Causative: have / get something done',
    shortEn: "I got my hair cut / I'm having my phone repaired — when you pay or arrange for someone else to do a service for you.",
    shortKm: "ប្រើ have / get + វត្ថុ + V3 ពេលអ្នកឱ្យជាង ឬអ្នកដទៃធ្វើសេវាកម្មអ្វីមួយជូនអ្នក (កាត់សក់ ជួសជុលទូរស័ព្ទ លាងឡាន)។",
    steps: [
      {
        number: 1,
        title: 'Do It Yourself vs Have a Professional Do It',
        explanationEn:
          'Compare "I cut my hair" (you held the scissors yourself!) vs "I got my hair cut" (a barber cut it for you!). Formula: have / get + OBJECT + Past Participle (V3). "Get" sounds more natural in everyday speech.',
        explanationKm:
          'ប្រៀបធៀប "I cut my hair" (អ្នកកាត់សក់ខ្លួនឯង!) នឹង "I got my hair cut" (ជាងកាត់សក់ឱ្យអ្នក!)។ រូបមន្ត៖ have / get + វត្ថុ + V3។ ក្នុងការនិយាយប្រចាំថ្ងៃ ជនជាតិដើមនិយមប្រើ "get"។',
        table: {
          headers: ['SITUATION', 'HAVE / GET + OBJECT + V3'],
          rows: [
            ['Barber / Salon', 'I need to get my hair cut this weekend.'],
            ['Phone / Laptop repair', "I'm having my laptop screen replaced tomorrow."],
            ['Car / Motorbike', 'He gets his motorbike serviced every two months.'],
            ['Passport photo', 'Where did you get your passport photos taken?'],
          ],
        },
        examples: [
          { en: 'My phone cracked, so I got the screen fixed at the shop.', km: 'ទូរស័ព្ទខ្ញុំប្រេះ ដូច្នេះខ្ញុំបានយកវាទៅឱ្យជាងជួសជុលអេក្រង់។' },
          { en: 'We are having our house painted before Khmer New Year.', km: 'ពួកយើងកំពុងជួលជាងលាបពណ៌ផ្ទះមុនចូលឆ្នាំខ្មែរ។' },
        ],
      },
    ],
    exercises: [
      {
        question: 'I went to the salon to get my hair ___.',
        options: ['cutting', 'cut', 'to cut', 'cuts'],
        correctIndex: 1,
        explanationEn: 'Causative pattern: get + object ("my hair") + V3 ("cut").',
        explanationKm: 'រូបមន្ត Causative៖ get + វត្ថុ ("my hair") + V3 ("cut")។',
      },
      {
        question: 'She is having her teeth ___ by the dentist.',
        options: ['check', 'checking', 'checked', 'to check'],
        correctIndex: 2,
        explanationEn: 'have + object ("her teeth") + V3 ("checked").',
        explanationKm: 'have + វត្ថុ ("her teeth") + V3 ("checked")។',
      },
      {
        question: 'Which sentence means a mechanic repaired your bike?',
        options: [
          'I repaired my bike.',
          'I got my bike repaired.',
          'I got repaired my bike.',
          'My bike repaired.',
        ],
        correctIndex: 1,
        explanationEn: 'Always put the object BEFORE V3: "got my bike repaired".',
        explanationKm: 'ត្រូវដាក់វត្ថុ ("my bike") នៅមុខ V3 ("repaired")៖ "got my bike repaired"។',
      },
    ],
  },
  {
    id: 'indirect-polite-questions',
    number: 46,
    stageId: 6,
    level: 'Practical',
    title: 'Indirect & polite questions (Could you tell me where...?)',
    shortEn: 'Sound polite and professional with strangers, customers, and coworkers by using embedded statement word order.',
    shortKm: 'សួរសំណួរឱ្យសុភាពរាបសារ និងមានវិជ្ជាជីវៈចំពោះភ្ញៀវ ឬអ្នកមិនស្គាល់ ដោយប្រើឃ្លាចាប់ផ្តើម Could you tell me... / Do you know...។',
    steps: [
      {
        number: 1,
        title: 'Keep Statement Order After Polite Openers!',
        explanationEn:
          'When you add a polite opener ("Could you tell me...", "Do you know...", "I was wondering..."), the second part switches back to NORMAL STATEMENT ORDER (Subject + Verb) and drops do/does/did!',
        explanationKm:
          'ពេលអ្នកបន្ថែមឃ្លាគួរសមខាងមុខ ("Could you tell me...", "Do you know...") ផ្នែកខាងក្រោយត្រូវប្តូរទៅជាលំដាប់ប្រយោគធម្មតា (ប្រធាន + កិរិយាសព្ទ) ហើយលុប do/does/did ចោល!',
        table: {
          headers: ['DIRECT (CASUAL)', 'INDIRECT (POLITE & NATURAL)'],
          rows: [
            ['Where is the nearest ATM?', 'Could you tell me where the nearest ATM is?'],
            ['What time does the bus leave?', 'Do you know what time the bus leaves?'],
            ['Is Wi-Fi free here?', 'Could you tell me if Wi-Fi is free here?'],
            ['How much did this cost?', "Do you remember how much this cost?"],
          ],
        },
        noteEn: '✗ Could you tell me where is the bank?  →  ✓ Could you tell me where the bank is?',
        noteKm: '✗ Could you tell me where is the bank?  →  ✓ Could you tell me where the bank is? (ដាក់ "is" នៅចុង!)',
        examples: [
          { en: 'Excuse me, do you know when the museum closes?', km: 'សុំទោស តើអ្នកដឹងថាសារមន្ទីរបិទទ្វារម៉ោងប៉ុន្មានទេ?' },
          { en: 'I was wondering if you could send me the notes.', km: 'ខ្ញុំចង់សួរថាតើអ្នកអាចផ្ញើកំណត់ត្រាមកខ្ញុំបានឬទេ?' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Excuse me, could you tell me ___?',
        options: [
          'where is the restroom',
          'where the restroom is',
          'where does the restroom is',
          'is where the restroom',
        ],
        correctIndex: 1,
        explanationEn: 'After "could you tell me", use statement order: Subject ("the restroom") + Verb ("is").',
        explanationKm: 'ក្រោយ "could you tell me" ប្រើលំដាប់ប្រយោគធម្មតា -> "where the restroom is"។',
      },
      {
        question: 'Do you know what time ___?',
        options: [
          'does the shop open',
          'the shop opens',
          'opens the shop',
          'is the shop open',
        ],
        correctIndex: 1,
        explanationEn: 'Drop "does" and keep Subject + Verb -> "the shop opens".',
        explanationKm: 'លុប "does" ចោល រួចដាក់ប្រធាន+កិរិយាសព្ទ -> "the shop opens"។',
      },
      {
        question: 'Could you tell me ___ this seat is free?',
        options: ['what', 'if', 'does', 'that is'],
        correctIndex: 1,
        explanationEn: 'For Yes/No indirect questions, connect with "if" or "whether".',
        explanationKm: 'សម្រាប់សំណួរ Yes/No ប្រយោល ត្រូវភ្ជាប់ដោយ "if" ឬ "whether"។',
      },
    ],
  },
  {
    id: 'future-continuous-and-perfect',
    number: 47,
    stageId: 6,
    level: 'Upper-Intermediate',
    title: 'Future continuous & Future perfect',
    shortEn: 'will be doing (in progress at a future moment) vs will have finished (already completed by a future deadline).',
    shortKm: 'will be + V-ing (កំពុងធ្វើនៅម៉ោងជាក់លាក់ក្នុងអនាគត) ធៀបនឹង will have + V3 (នឹងធ្វើរួចរាល់មុនកាលកំណត់ក្នុងអនាគត)។',
    steps: [
      {
        number: 1,
        title: 'In Progress at a Future Time vs Finished By a Deadline',
        explanationEn:
          'Use Future Continuous (will be + V-ing) for an action in progress at a specific future time ("At 8 PM tonight, I\'ll be studying"). Use Future Perfect (will have + V3) with "by + time" for something completed BEFORE that deadline ("By Friday, I\'ll have finished all 6 stages").',
        explanationKm:
          'ប្រើ Future Continuous (will be + V-ing) សម្រាប់សកម្មភាពកំពុងធ្វើនៅម៉ោងជាក់លាក់នាអនាគត។ ប្រើ Future Perfect (will have + V3) ជាមួយ "by + ពេលវេលា" សម្រាប់ការងារដែលនឹងបញ្ចប់មុនកាលកំណត់នោះ។',
        table: {
          headers: ['TENSE', 'FORMULA', 'SIGNAL WORDS', 'EXAMPLE'],
          rows: [
            ['Future Continuous', 'will be + V-ing', 'this time tomorrow, at 8 PM', "This time next week, I'll be relaxing on Koh Rong."],
            ['Future Perfect', 'will have + V3', 'by Friday, by 2027, by the time', "By 6 PM, we will have completed the project."],
          ],
        },
        examples: [
          { en: "Don't call at 9 PM — I'll be putting the kids to sleep.", km: 'កុំតេម៉ោង ៩ យប់ — ពេលនោះខ្ញុំកំពុងបំពេក្មេងឱ្យគេង។' },
          { en: 'By the end of this month, you will have learned hundreds of new phrases!', km: 'ដល់ចុងខែនេះ អ្នកនឹងបានរៀនឃ្លាថ្មីៗរាប់រយរួចទៅហើយ!' },
        ],
      },
    ],
    exercises: [
      {
        question: 'This time tomorrow, we ___ on the plane to Tokyo.',
        options: ['will sit', 'will be sitting', 'will have sat', 'sit'],
        correctIndex: 1,
        explanationEn: 'Action in progress at a specific future time ("This time tomorrow") -> "will be sitting".',
        explanationKm: 'សកម្មភាពកំពុងធ្វើនៅម៉ោងជាក់លាក់នាអនាគត -> ប្រើ "will be sitting"។',
      },
      {
        question: 'By next Friday, she ___ the entire report.',
        options: ['will finish', 'will be finishing', 'will have finished', 'finishes'],
        correctIndex: 2,
        explanationEn: '"By next Friday" = completed before a future deadline -> Future Perfect ("will have finished").',
        explanationKm: '"By next Friday" (ចប់មុនកាលកំណត់) -> ប្រើ Future Perfect ("will have finished")។',
      },
      {
        question: 'At 7 AM tomorrow, I ___ to the office.',
        options: ['will be driving', 'will have driven', 'drove', 'am driven'],
        correctIndex: 0,
        explanationEn: 'In progress right at 7 AM tomorrow -> "will be driving".',
        explanationKm: 'កំពុងបើកបរនៅម៉ោង ៧ ព្រឹកស្អែក -> ប្រើ "will be driving"។',
      },
    ],
  },
  {
    id: 'natural-spoken-english-fluency',
    number: 48,
    stageId: 6,
    level: 'Practical',
    title: 'Natural Spoken English: softening, hedging & real-life flow',
    shortEn: 'Sound warm, confident, and natural using softeners (kind of, actually, a bit, would you mind...) instead of blunt textbook English.',
    shortKm: 'និយាយភាសាអង់គ្លេសឱ្យស្តាប់ទៅសុភាព ធម្មជាតិ និងទន់ភ្លន់ដូចជនជាតិដើម ដោយប្រើពាក្យបន្ទន់ (kind of, actually, a bit, would you mind...)។',
    steps: [
      {
        number: 1,
        title: 'From Textbook English → Real Everyday Spoken English',
        explanationEn:
          'Direct translations from Khmer or textbooks can sometimes sound too strong in English ("You are wrong!", "Give me water!"). Native speakers use softeners and discourse markers to sound friendly and natural.',
        explanationKm:
          'ការបកប្រែត្រង់ៗជួនកាលស្តាប់ទៅរឹង ឬឈ្លើយបន្តិចក្នុងភាសាអង់គ្លេស។ ជនជាតិដើមតែងប្រើពាក្យបន្ទន់ដើម្បីឱ្យស្តាប់ទៅរួសរាយ និងគួរសម។',
        table: {
          headers: ['TOO DIRECT / TEXTBOOK', 'NATURAL SPOKEN ENGLISH', 'WHY IT WORKS'],
          rows: [
            ['You are wrong.', "Actually, I think it might be slightly different.", 'Softens disagreement politely'],
            ['Say it again!', 'Sorry, would you mind repeating that?', 'Warm, respectful request'],
            ['I am busy.', "I'm a bit tied up right now — can we chat later?", 'Sounds friendly & professional'],
            ['It is difficult.', "It's kind of tricky at first, to be honest.", 'Natural conversational rhythm'],
          ],
        },
        examples: [
          { en: 'To be honest, shadowing every day helped my speaking more than anything.', km: 'និយាយតាមត្រង់ ការហាត់និយាយតាមវីដេអូរាល់ថ្ងៃបានជួយការនិយាយខ្ញុំច្រើនជាងអ្វីទាំងអស់។' },
          { en: "Would you mind speaking a little bit more slowly? I'm still learning!", km: 'តើអ្នកអាចជួយនិយាយយឺតជាងនេះបន្តិចបានទេ? ខ្ញុំកំពុងរៀននៅឡើយ!' },
        ],
      },
    ],
    exercises: [
      {
        question: 'Which way is the MOST polite and natural way to disagree at work?',
        options: [
          'You are completely wrong.',
          "Actually, I see it a little differently — what if we try this?",
          'No, your idea is bad.',
          'Wrong! Listen to me.',
        ],
        correctIndex: 1,
        explanationEn: '"Actually, I see it a little differently..." softens disagreement while sounding confident.',
        explanationKm: '"Actually, I see it a little differently..." បង្ហាញការមិនយល់ស្របយ៉ាងសុភាព និងមានវិជ្ជាជីវៈ។',
      },
      {
        question: 'Would you mind ___ the window? It is a bit hot in here.',
        options: ['open', 'to open', 'opening', 'opened'],
        correctIndex: 2,
        explanationEn: '"Would you mind" is ALWAYS followed by V-ing ("opening").',
        explanationKm: 'ក្រោយ "Would you mind" ត្រូវប្រើ V-ing ("opening") ជានិច្ច។',
      },
      {
        question: 'Which phrase naturally softens "This exercise is hard"?',
        options: [
          'This exercise is kind of tricky at first.',
          'This exercise is too much hard.',
          'This exercise very hard.',
          'Hard is this exercise.',
        ],
        correctIndex: 0,
        explanationEn: '"kind of tricky at first" sounds completely natural and fluent.',
        explanationKm: '"kind of tricky at first" ស្តាប់ទៅធម្មជាតិដូចជនជាតិដើមនិយាយ។',
      },
    ],
  },
];
