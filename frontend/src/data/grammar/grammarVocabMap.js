// Key Grammar Vocabulary & Pronunciation Guide for every existing lesson (Lessons 1-48)
// Fills the vocabulary gap in older grammar lessons with IPA, part of speech, Khmer meaning & spoken example

export const GRAMMAR_LESSON_VOCAB_MAP = {
  // ================= STAGE 1 =================
  'be-present-past': [
    { word: 'available', ipa: '/əˈveɪləbl/', pos: 'adj.', km: 'ទំនេរ / អាចរកបាន', example: 'Are you available tomorrow morning?' },
    { word: 'exhausted', ipa: '/ɪɡˈzɔːstɪd/', pos: 'adj.', km: 'ហត់នឿយខ្លាំង', example: 'I was exhausted after work yesterday.' },
    { word: 'crowded', ipa: '/ˈkraʊdɪd/', pos: 'adj.', km: 'កកកុញ / មនុស្សច្រើន', example: 'The night market is crowded on weekends.' },
    { word: 'downtown', ipa: '/ˌdaʊnˈtaʊn/', pos: 'adv./n.', km: 'កណ្តាលទីក្រុង', example: 'My office is downtown near the river.' },
  ],
  'there-is-are': [
    { word: 'nearby', ipa: '/ˌnɪəˈbaɪ/', pos: 'adv./adj.', km: 'នៅក្បែរនេះ', example: 'There is a quiet coffee shop nearby.' },
    { word: 'corner', ipa: '/ˈkɔːnə(r)/', pos: 'n.', km: 'ជ្រុង / កែងផ្លូវ', example: 'There is a pharmacy on the corner.' },
    { word: 'empty', ipa: '/ˈempti/', pos: 'adj.', km: 'ទទេ / គ្មានមនុស្ស', example: 'There are two empty seats in the front.' },
    { word: 'plenty of', ipa: '/ˈplenti əv/', pos: 'quant.', km: 'ច្រើនគ្រប់គ្រាន់', example: 'There is plenty of time to practice.' },
  ],
  'have-got': [
    { word: 'headache', ipa: '/ˈhedeɪk/', pos: 'n.', km: 'ឈឺក្បាល', example: "I've got a terrible headache today." },
    { word: 'appointment', ipa: '/əˈpɔɪntmənt/', pos: 'n.', km: 'ការណាត់ជួប', example: 'She has got a dentist appointment at 3 PM.' },
    { word: 'passport', ipa: '/ˈpɑːspɔːt/', pos: 'n.', km: 'លិខិតឆ្លងដែន', example: 'Have you got your passport with you?' },
    { word: 'spare time', ipa: '/speə taɪm/', pos: 'n.', km: 'ពេលទំនេរ', example: "I haven't got much spare time this week." },
  ],
  'mixed-there-vs-have': [
    { word: 'neighborhood', ipa: '/ˈneɪbəhʊd/', pos: 'n.', km: 'សង្កាត់ / តំបន់រស់នៅ', example: 'There are three parks in my neighborhood.' },
    { word: 'balcony', ipa: '/ˈbælkəni/', pos: 'n.', km: 'វ៉េរ៉ង់ដា / យ៉រមុខផ្ទះ', example: 'Our apartment has a small balcony.' },
    { word: 'wifi password', ipa: '/ˈwaɪfaɪ ˈpɑːswɜːd/', pos: 'n.', km: 'លេខសម្ងាត់ Wi-Fi', example: 'Does this café have a free Wi-Fi password?' },
    { word: 'parking space', ipa: '/ˈpɑːkɪŋ speɪs/', pos: 'n.', km: 'កន្លែងចតឡាន', example: 'Is there a parking space behind the building?' },
  ],
  'present-simple': [
    { word: 'usually', ipa: '/ˈjuːʒuəli/', pos: 'adv.', km: 'ជាធម្មតា', example: 'I usually wake up at six o’clock.' },
    { word: 'hardly ever', ipa: '/ˈhɑːdli ˈevə(r)/', pos: 'adv.', km: 'ស្ទើរតែមិនដែល', example: 'He hardly ever drinks soda.' },
    { word: 'commute', ipa: '/kəˈmjuːt/', pos: 'v./n.', km: 'ធ្វើដំណើរទៅមកកន្លែងធ្វើការ', example: 'She commutes to work by motorbike.' },
    { word: 'routine', ipa: '/ruːˈtiːn/', pos: 'n.', km: 'ទម្លាប់ប្រចាំថ្ងៃ', example: 'Reading aloud is part of my morning routine.' },
  ],
  'present-continuous': [
    { word: 'right now', ipa: '/raɪt naʊ/', pos: 'adv.', km: 'ឥឡូវនេះភ្លាម', example: "I'm practicing pronunciation right now." },
    { word: 'currently', ipa: '/ˈkʌrəntli/', pos: 'adv.', km: 'នាពេលបច្ចុប្បន្ន', example: 'She is currently studying in Phnom Penh.' },
    { word: 'belong to', ipa: '/bɪˈlɒŋ tuː/', pos: 'v. (stative)', km: 'ជាកម្មសិទ្ធិរបស់ (មិនប្រើ -ing)', example: 'This dictionary belongs to my teacher.' },
    { word: 'meanwhile', ipa: '/ˈmiːnwaɪl/', pos: 'adv.', km: 'ទន្ទឹមនឹងនេះ', example: 'I am cooking while he is setting the table.' },
  ],
  'past-simple': [
    { word: 'yesterday', ipa: '/ˈjestədeɪ/', pos: 'adv.', km: 'ម្សិលមិញ', example: 'We watched an English movie yesterday.' },
    { word: 'ago', ipa: '/əˈɡəʊ/', pos: 'adv.', km: 'កន្លងទៅហើយ', example: 'I started learning two months ago.' },
    { word: 'decided', ipa: '/dɪˈsaɪdɪd/', pos: 'v. (past)', km: 'បានសម្រេចចិត្ត', example: 'She decided to speak English every day.' },
    { word: 'forgot', ipa: '/fəˈɡɒt/', pos: 'v. (irreg.)', km: 'បានភ្លេច (V2 របស់ forget)', example: 'Sorry, I forgot to bring my notebook.' },
  ],
  'word-order-svo': [
    { word: 'fluently', ipa: '/ˈfluːəntli/', pos: 'adv.', km: 'យ៉ាងរលូនស្ទាត់ជំនាញ', example: 'She speaks English fluently.' },
    { word: 'immediately', ipa: '/ɪˈmiːdiətli/', pos: 'adv.', km: 'ភ្លាមៗ', example: 'Please send me the link immediately.' },
    { word: 'quietly', ipa: '/ˈkwaɪətli/', pos: 'adv.', km: 'ដោយស្ងប់ស្ងាត់', example: 'They studied quietly in the library.' },
    { word: 'recently', ipa: '/ˈriːsntli/', pos: 'adv.', km: 'ថ្មីៗនេះ', example: 'I bought a new microphone recently.' },
  ],
  'questions-wh-yes-no': [
    { word: 'how often', ipa: '/haʊ ˈɒfn/', pos: 'q. phrase', km: 'ញឹកញាប់ប៉ុនណា', example: 'How often do you watch English videos?' },
    { word: 'how long', ipa: '/haʊ lɒŋ/', pos: 'q. phrase', km: 'រយៈពេលប៉ុនណា', example: 'How long does the lesson take?' },
    { word: 'whose', ipa: '/huːz/', pos: 'q. word', km: 'របស់នរណា', example: 'Whose notebook is on the desk?' },
    { word: 'which one', ipa: '/wɪtʃ wʌn/', pos: 'q. phrase', km: 'មួយណា (ក្នុងចំណោមជម្រើស)', example: 'Which one sounds more natural?' },
  ],
  'imperatives-and-lets': [
    { word: 'turn down', ipa: '/tɜːn daʊn/', pos: 'phrasal v.', km: 'បន្ថយសំឡេង', example: 'Turn down the music a little, please.' },
    { word: 'pay attention', ipa: '/peɪ əˈtenʃn/', pos: 'phr.', km: 'យកចិត្តទុកដាក់', example: 'Pay attention to the final consonants.' },
    { word: 'repeat after', ipa: '/rɪˈpiːt ˈɑːftə(r)/', pos: 'v.', km: 'និយាយតាមក្រោយ', example: 'Listen first, then repeat after the speaker.' },
    { word: 'calm down', ipa: '/kɑːm daʊn/', pos: 'phrasal v.', km: 'ស្ងប់អារម្មណ៍', example: "Don't panic — calm down and breathe." },
  ],

  // ================= STAGE 2 =================
  'pronouns-possessives': [
    { word: 'belonging', ipa: '/bɪˈlɒŋɪŋ/', pos: 'n.', km: 'កម្មសិទ្ធិ / របស់របរ', example: 'Keep your belongings safe when traveling.' },
    { word: 'mine / yours', ipa: '/maɪn/ · /jɔːz/', pos: 'pron.', km: 'របស់ខ្ញុំ / របស់អ្នក (គ្មាននាមតាមក្រោយ)', example: 'That seat is mine, and this one is yours.' },
    { word: 'theirs', ipa: '/ðeəz/', pos: 'pron.', km: 'របស់ពួកគេ', example: 'Our house is small, while theirs is huge.' },
    { word: 'own', ipa: '/əʊn/', pos: 'adj./pron.', km: 'ផ្ទាល់ខ្លួន', example: 'I prefer using my own headphones.' },
  ],
  'this-that-these-those-one': [
    { word: 'nearby / over there', ipa: '/ˌəʊvə ˈðeə(r)/', pos: 'adv.', km: 'នៅទីនោះ / ខាងនោះ', example: 'Look at those mountains over there.' },
    { word: 'comfortable', ipa: '/ˈkʌmftəbl/', pos: 'adj.', km: 'មានផាសុកភាព', example: 'This chair is nicer than that one.' },
    { word: 'brand-new', ipa: '/ˌbrænd ˈnjuː/', pos: 'adj.', km: 'ថ្មីស្រឡាង', example: 'I lost my old pen, so I bought a new one.' },
    { word: 'pair', ipa: '/peə(r)/', pos: 'n.', km: 'មួយគូ (ប្រើជាមួយ these/those)', example: 'These shoes look great; I want those ones too.' },
  ],
  'articles-a-an-the': [
    { word: 'honest', ipa: '/ˈɒnɪst/', pos: 'adj.', km: 'ស្មោះត្រង់ (ប្រើ an)', example: 'An honest friend always tells the truth.' },
    { word: 'university', ipa: '/ˌjuːnɪˈvɜːsəti/', pos: 'n.', km: 'សាកលវិទ្យាល័យ (ប្រើ a ព្រោះសំឡេង /j/)', example: 'He studies engineering at a university.' },
    { word: 'umbrella', ipa: '/ʌmˈbrelə/', pos: 'n.', km: 'ឆ័ត្រ (ប្រើ an)', example: 'Take an umbrella — it looks cloudy.' },
    { word: 'specific', ipa: '/spəˈsɪfɪk/', pos: 'adj.', km: 'ជាក់លាក់', example: 'Use "the" when talking about a specific thing.' },
  ],
  'countable-uncountable-quantifiers': [
    { word: 'advice', ipa: '/ədˈvaɪs/', pos: 'n. (uncount.)', km: 'ដំបូន្មាន (គ្មាន -s)', example: 'She gave me some really useful advice.' },
    { word: 'information', ipa: '/ˌɪnfəˈmeɪʃn/', pos: 'n. (uncount.)', km: 'ព័ត៌មាន (គ្មាន -s)', example: 'Do you need any more information?' },
    { word: 'luggage', ipa: '/ˈlʌɡɪdʒ/', pos: 'n. (uncount.)', km: 'វ៉ាលី / អីវ៉ាន់ដំណើរ', example: 'How much luggage are you bringing?' },
    { word: 'furniture', ipa: '/ˈfɜːnɪtʃə(r)/', pos: 'n. (uncount.)', km: 'គ្រឿងសង្ហារិម', example: "We don't have much furniture in our new room." },
  ],
  'few-a-few-little-a-little': [
    { word: 'patience', ipa: '/ˈpeɪʃns/', pos: 'n. (uncount.)', km: 'ការអត់ធ្មត់', example: 'With a little patience, your accent improves.' },
    { word: 'opportunities', ipa: '/ˌɒpəˈtjuːnətiz/', pos: 'n. (count.)', km: 'ឱកាសនានា', example: 'I have a few opportunities to speak English at work.' },
    { word: 'barely', ipa: '/ˈbeəli/', pos: 'adv.', km: 'ស្ទើរតែមិន', example: 'Few students (= barely any) missed the class.' },
    { word: 'progress', ipa: '/ˈprəʊɡres/', pos: 'n. (uncount.)', km: 'វឌ្ឍនភាព / ការរីកចម្រើន', example: 'A little daily progress adds up quickly.' },
  ],
  'possessive-s-vs-of': [
    { word: 'colleague', ipa: '/ˈkɒliːɡ/', pos: 'n.', km: 'មិត្តរួមការងារ', example: "That is my colleague's desk." },
    { word: 'deadline', ipa: '/ˈdedlaɪn/', pos: 'n.', km: 'កាលបរិច្ឆេទផុតកំណត់', example: "Next week's deadline is very important." },
    { word: 'roof', ipa: '/ruːf/', pos: 'n.', km: 'ដំបូល', example: 'The roof of the pagoda shines in the sun.' },
    { word: 'entrance', ipa: '/ˈentrəns/', pos: 'n.', km: 'ច្រកចូល', example: 'Meet me at the entrance of the mall.' },
  ],
  'prepositions-in-on-at': [
    { word: 'midnight / noon', ipa: '/ˈmɪdnaɪt/ · /nuːn/', pos: 'n.', km: 'អធ្រាត្រ / ថ្ងៃត្រង់ (ប្រើ at)', example: 'I never stay awake at midnight.' },
    { word: 'schedule', ipa: '/ˈʃedjuːl/', pos: 'n.', km: 'កាលវិភាគ', example: 'The train always arrives on time.' },
    { word: 'platform', ipa: '/ˈplætfɔːm/', pos: 'n.', km: 'ចំណត / ផែ', example: 'Wait on platform three.' },
    { word: 'season', ipa: '/ˈsiːzn/', pos: 'n.', km: 'រដូវ', example: 'In Cambodia, the rainy season starts in May.' },
  ],
  'adjectives-vs-adverbs': [
    { word: 'carefully', ipa: '/ˈkeəfəli/', pos: 'adv.', km: 'ដោយប្រុងប្រយ័ត្ន', example: 'Listen carefully to each syllable.' },
    { word: 'fast / hard', ipa: '/fɑːst/ · /hɑːd/', pos: 'adj./adv.', km: 'លឿន / ខ្លាំង (គ្មាន -ly ទេ!)', example: 'She works hard and learns fast.' },
    { word: 'well', ipa: '/wel/', pos: 'adv.', km: 'បានល្អ (ទម្រង់ adverb របស់ good)', example: 'You pronounced that word really well!' },
    { word: 'politely', ipa: '/pəˈlaɪtli/', pos: 'adv.', km: 'ដោយគួរសម', example: 'He asked the waiter politely.' },
  ],
  'prepositions-of-movement': [
    { word: 'across', ipa: '/əˈkrɒs/', pos: 'prep.', km: 'ឆ្លងកាត់ពីម្ខាងទៅម្ខាង', example: 'Walk carefully across the busy street.' },
    { word: 'through', ipa: '/θruː/', pos: 'prep.', km: 'ឆ្លងកាត់តាមក្នុង', example: 'The road goes through a quiet village.' },
    { word: 'past', ipa: '/pɑːst/', pos: 'prep.', km: 'ហួស / កាត់មុខ', example: 'Go past the bank, then turn left.' },
    { word: 'out of', ipa: '/aʊt əv/', pos: 'prep.', km: 'ចេញពីខាងក្នុង', example: 'He stepped out of the taxi.' },
  ],

  // ================= STAGE 3 =================
  'future-going-to-will': [
    { word: 'intention', ipa: '/ɪnˈtenʃn/', pos: 'n.', km: 'បំណង / គម្រោងទុកជាមុន', example: "I'm going to finish Stage 3 this week." },
    { word: 'promise', ipa: '/ˈprɒmɪs/', pos: 'v./n.', km: 'សន្យា', example: "I promise I'll send you the notes tonight." },
    { word: 'forecast', ipa: '/ˈfɔːkɑːst/', pos: 'n.', km: 'ការព្យាករណ៍អាកាសធាតុ', example: 'Look at the dark clouds — it is going to rain!' },
    { word: 'instant', ipa: '/ˈɪnstənt/', pos: 'adj.', km: 'ភ្លាមៗ (សម្រាប់ will)', example: "No problem, I'll open the window for you." },
  ],
  'present-continuous-future': [
    { word: 'arrangement', ipa: '/əˈreɪndʒmənt/', pos: 'n.', km: 'ការរៀបចំណាត់ជួបច្បាស់លាស់', example: "We're meeting the team at 10 AM tomorrow." },
    { word: 'flight', ipa: '/flaɪt/', pos: 'n.', km: 'ជើងហោះហើរ', example: 'Her flight is leaving at midnight tonight.' },
    { word: 'reserved', ipa: '/rɪˈzɜːvd/', pos: 'adj.', km: 'បានកក់ទុករួច', example: "I'm having dinner with my cousin — I booked a table." },
    { word: 'calendar', ipa: '/ˈkælɪndə(r)/', pos: 'n.', km: 'ប្រតិទិន', example: "I'm visiting Siem Reap this Friday." },
  ],
  'comparatives-superlatives': [
    { word: 'convenient', ipa: '/kənˈviːniənt/', pos: 'adj.', km: 'ងាយស្រួល / ស្រួលប្រើ', example: 'Online lessons are more convenient than commuting.' },
    { word: 'farther / further', ipa: '/ˈfɑːðə(r)/', pos: 'adj.', km: 'ឆ្ងាយជាង (មិនប្រើ more far)', example: 'The airport is farther than the train station.' },
    { word: 'worse / worst', ipa: '/wɜːs/ · /wɜːst/', pos: 'adj.', km: 'អាក្រក់ជាង / អាក្រក់បំផុត', example: 'Skipping practice is the worst habit.' },
    { word: 'affordable', ipa: '/əˈfɔːdəbl/', pos: 'adj.', km: 'តម្លៃសមរម្យ', example: 'This café is much more affordable.' },
  ],
  'too-and-enough': [
    { word: 'sufficient', ipa: '/səˈfɪʃnt/', pos: 'adj.', km: 'គ្រប់គ្រាន់ (= enough)', example: 'Do you have enough time to review?' },
    { word: 'excessive', ipa: '/ɪkˈsesɪv/', pos: 'adj.', km: 'ហួសហេតុ (= too much)', example: 'The coffee was too hot to drink.' },
    { word: 'mature', ipa: '/məˈtʃʊə(r)/', pos: 'adj.', km: 'ចាស់ទុំ / គ្រប់អាយុ', example: 'He is mature enough to decide on his own.' },
    { word: 'heavy', ipa: '/ˈhevi/', pos: 'adj.', km: 'ធ្ងន់', example: 'This suitcase is too heavy for me to carry.' },
  ],
  'polite-requests-can-could-would': [
    { word: 'mind', ipa: '/maɪnd/', pos: 'v.', km: 'ប្រកាន់ / ទាស់ចិត្ត', example: 'Would you mind speaking a little slower?' },
    { word: 'favor', ipa: '/ˈfeɪvə(r)/', pos: 'n.', km: 'ការជួយ / គុណបំណាច់', example: 'Could you do me a quick favor?' },
    { word: 'permission', ipa: '/pəˈmɪʃn/', pos: 'n.', km: 'ការអនុញ្ញាត', example: 'May I ask a quick question?' },
    { word: 'possibly', ipa: '/ˈpɒsəbli/', pos: 'adv.', km: 'អាច...បានទេ (បង្កើនភាពគួរសម)', example: 'Could you possibly repeat that sentence?' },
  ],
  'subject-vs-object-questions': [
    { word: 'invented', ipa: '/ɪnˈventɪd/', pos: 'v.', km: 'បានបង្កើតថ្មី', example: 'Who invented the telephone?' },
    { word: 'happened', ipa: '/ˈhæpənd/', pos: 'v.', km: 'បានកើតឡើង', example: 'What happened at the meeting?' },
    { word: 'caused', ipa: '/kɔːzd/', pos: 'v.', km: 'បានបង្កឱ្យមាន', example: 'What caused the traffic jam?' },
    { word: 'invited', ipa: '/ɪnˈvaɪtɪd/', pos: 'v.', km: 'បានអញ្ជើញ', example: 'Who did you invite to dinner?' },
  ],
  'verb-patterns-ing-vs-to': [
    { word: 'avoid', ipa: '/əˈvɔɪd/', pos: 'v. (+ -ing)', km: 'ជៀសវាង', example: 'Avoid translating every single word.' },
    { word: 'suggest', ipa: '/səˈdʒest/', pos: 'v. (+ -ing)', km: 'ណែនាំ / ស្នើ', example: 'I suggest practicing 15 minutes daily.' },
    { word: 'afford', ipa: '/əˈfɔːd/', pos: 'v. (+ to V)', km: 'មានលទ្ធភាពចំណាយ', example: "We can't afford to waste time." },
    { word: 'promise', ipa: '/ˈprɒmɪs/', pos: 'v. (+ to V)', km: 'សន្យា', example: 'He promised to call back before noon.' },
  ],
  'prepositions-plus-ing': [
    { word: 'look forward to', ipa: '/lʊk ˈfɔːwəd tuː/', pos: 'phr. (+ -ing)', km: 'ទន្ទឹងរង់ចាំ (តាមដោយ V-ing!)', example: "I'm looking forward to seeing you soon." },
    { word: 'instead of', ipa: '/ɪnˈsted əv/', pos: 'prep. (+ -ing)', km: 'ជំនួសឱ្យ', example: 'Try speaking aloud instead of reading silently.' },
    { word: 'give up', ipa: '/ɡɪv ʌp/', pos: 'phrasal v.', km: 'បោះបង់', example: 'Never give up practicing English!' },
    { word: 'without', ipa: '/wɪˈðaʊt/', pos: 'prep. (+ -ing)', km: 'ដោយគ្មាន', example: 'He left without saying goodbye.' },
  ],

  // ================= STAGE 4 =================
  'present-perfect': [
    { word: 'already', ipa: '/ɔːlˈredi/', pos: 'adv.', km: 'រួចហើយ', example: "I've already completed Stage 3." },
    { word: 'yet', ipa: '/jet/', pos: 'adv.', km: 'នៅឡើយទេ / រួចហើយឬនៅ', example: "Haven't you watched this video yet?" },
    { word: 'ever / never', ipa: '/ˈevə(r)/ · /ˈnevə(r)/', pos: 'adv.', km: 'ធ្លាប់ / មិនដែល', example: 'Have you ever visited Angkor Wat?' },
    { word: 'just', ipa: '/dʒʌst/', pos: 'adv.', km: 'ទើបតែ', example: 'She has just finished her presentation.' },
  ],
  'present-perfect-vs-past-simple': [
    { word: 'since', ipa: '/sɪns/', pos: 'prep./conj.', km: 'ចាប់តាំងពី (ចំណុចពេលវេលា)', example: "I've lived here since 2021." },
    { word: 'for', ipa: '/fɔː(r)/', pos: 'prep.', km: 'អស់រយៈពេល (ប្រវែងពេល)', example: "We've studied together for three months." },
    { word: 'so far', ipa: '/səʊ fɑː(r)/', pos: 'adv.', km: 'រហូតមកដល់ពេលនេះ', example: "I've learned 50 new words so far this week." },
    { word: 'last night', ipa: '/lɑːst naɪt/', pos: 'adv.', km: 'យប់មិញ (ពេលចប់ → Past Simple)', example: 'I slept early last night.' },
  ],
  'present-perfect-continuous': [
    { word: 'all morning', ipa: '/ɔːl ˈmɔːnɪŋ/', pos: 'phr.', km: 'ពេញមួយព្រឹក', example: "It's been raining all morning." },
    { word: 'lately', ipa: '/ˈleɪtli/', pos: 'adv.', km: 'មួយរយៈចុងក្រោយនេះ', example: 'Have you been sleeping well lately?' },
    { word: 'non-stop', ipa: '/ˌnɒnˈstɒp/', pos: 'adv.', km: 'មិនឈប់ឈរ', example: "They've been talking non-stop for an hour." },
    { word: 'recently', ipa: '/ˈriːsntli/', pos: 'adv.', km: 'ថ្មីៗនេះ', example: "I've been practicing shadowing every evening." },
  ],
  'past-continuous-vs-simple': [
    { word: 'suddenly', ipa: '/ˈsʌdənli/', pos: 'adv.', km: 'រំពេចនោះ / ភ្លាមៗ', example: 'I was walking home when it suddenly rained.' },
    { word: 'while', ipa: '/waɪl/', pos: 'conj.', km: 'ខណៈពេលដែល (តាមដោយ V-ing)', example: 'Someone knocked while I was showering.' },
    { word: 'interrupted', ipa: '/ˌɪntəˈrʌptɪd/', pos: 'v.', km: 'បានកាត់ផ្តាច់ / រំខាន', example: 'A phone call interrupted our lesson.' },
    { word: 'meanwhile', ipa: '/ˈmiːnwaɪl/', pos: 'adv.', km: 'ក្នុងពេលជាមួយគ្នានោះ', example: 'He was driving while I was reading the map.' },
  ],
  'used-to-and-be-used-to': [
    { word: 'accustomed to', ipa: '/əˈkʌstəmd tuː/', pos: 'adj.', km: 'ស៊ាំនឹង (= used to + V-ing)', example: "I'm used to waking up early now." },
    { word: 'childhood', ipa: '/ˈtʃaɪldhʊd/', pos: 'n.', km: 'កុមារភាព', example: 'We used to play outside during childhood.' },
    { word: 'get used to', ipa: '/ɡet ˈjuːst tuː/', pos: 'phr.', km: 'កំពុងស៊ាំទៅនឹង', example: "You'll soon get used to speaking fast." },
    { word: 'habit', ipa: '/ˈhæbɪt/', pos: 'n.', km: 'ទម្លាប់', example: 'I used to skip breakfast, which was a bad habit.' },
  ],
  'past-perfect-had-v3': [
    { word: 'by the time', ipa: '/baɪ ðə taɪm/', pos: 'conj.', km: 'នៅពេលដែល... (រួចស្រេចហើយ)', example: 'By the time I arrived, the bus had left.' },
    { word: 'earlier', ipa: '/ˈɜːliə(r)/', pos: 'adv.', km: 'មុននេះ / កាលពីមុន', example: 'She realized she had sent the message earlier.' },
    { word: 'beforehand', ipa: '/bɪˈfɔːhænd/', pos: 'adv.', km: 'ទុកជាមុន', example: 'He had prepared his notes beforehand.' },
    { word: 'realized', ipa: '/ˈriːəlaɪzd/', pos: 'v.', km: 'បានដឹងខ្លួន / យល់ច្បាស់', example: 'I realized I had left my keys inside.' },
  ],
  'modals-must-have-to-should': [
    { word: 'obligation', ipa: '/ˌɒblɪˈɡeɪʃn/', pos: 'n.', km: 'កាតព្វកិច្ច / ច្បាប់តម្រូវ', example: 'Drivers must wear a seatbelt by law.' },
    { word: 'forbidden', ipa: '/fəˈbɪdn/', pos: 'adj.', km: 'ត្រូវបានហាមឃាត់ (= must not)', example: 'Smoking is forbidden inside; you mustn’t smoke.' },
    { word: 'optional', ipa: '/ˈɒpʃənl/', pos: 'adj.', km: 'ជាជម្រើស (don’t have to)', example: "Attendance is optional — you don't have to come." },
    { word: 'ought to', ipa: '/ˈɔːt tuː/', pos: 'modal', km: 'គួរតែ (= should)', example: 'You ought to review new words weekly.' },
  ],
  'modals-possibility-deduction': [
    { word: 'certainly', ipa: '/ˈsɜːtnli/', pos: 'adv.', km: 'ពិតប្រាកដណាស់ (= must be)', example: 'The lights are off — they must be asleep.' },
    { word: 'impossible', ipa: '/ɪmˈpɒsəbl/', pos: 'adj.', km: 'មិនអាចទៅរួចទេ (= can’t be)', example: "That can't be true — I just saw him!" },
    { word: 'perhaps', ipa: '/pəˈhæps/', pos: 'adv.', km: 'ប្រហែលជា (= might / may)', example: 'She might be stuck in heavy traffic.' },
    { word: 'deduce', ipa: '/dɪˈdjuːs/', pos: 'v.', km: 'ទាញសេចក្តីសន្និដ្ឋាន', example: 'You can deduce the meaning from context.' },
  ],

  // ================= STAGE 5 =================
  'passive-voice': [
    { word: 'manufactured', ipa: '/ˌmænjuˈfæktʃəd/', pos: 'v. (V3)', km: 'ត្រូវបានផលិត', example: 'These electronics are manufactured in Asia.' },
    { word: 'delivered', ipa: '/dɪˈlɪvəd/', pos: 'v. (V3)', km: 'ត្រូវបានដឹកជញ្ជូន', example: 'Your package will be delivered tomorrow.' },
    { word: 'discovered', ipa: '/dɪˈskʌvəd/', pos: 'v. (V3)', km: 'ត្រូវបានរកឃើញ', example: 'The ancient temple was discovered centuries ago.' },
    { word: 'repaired', ipa: '/rɪˈpeəd/', pos: 'v. (V3)', km: 'ត្រូវបានជួសជុល', example: 'The road is being repaired right now.' },
  ],
  'conditionals-0-1-2': [
    { word: 'unless', ipa: '/ənˈles/', pos: 'conj.', km: 'លុះត្រាតែមិន / បើមិន (= if not)', example: "You won't improve unless you practice." },
    { word: 'otherwise', ipa: '/ˈʌðəwaɪz/', pos: 'adv.', km: 'បើមិនដូច្នោះទេ', example: 'Save your notes; otherwise you will forget.' },
    { word: 'imagine', ipa: '/ɪˈmædʒɪn/', pos: 'v.', km: 'ស្រមៃមើល', example: 'If I spoke five languages, I would travel everywhere.' },
    { word: 'boils', ipa: '/bɔɪlz/', pos: 'v.', km: 'ពុះ (Zero conditional fact)', example: 'If you heat water to 100°C, it boils.' },
  ],
  'third-and-mixed-conditionals': [
    { word: 'regret', ipa: '/rɪˈɡret/', pos: 'n./v.', km: 'ការសោកស្តាយ', example: 'If I had studied earlier, I wouldn’t regret it now.' },
    { word: 'missed', ipa: '/mɪst/', pos: 'v.', km: 'បានខកខាន / រំលង', example: 'If we had left on time, we wouldn’t have missed the flight.' },
    { word: 'prevented', ipa: '/prɪˈventɪd/', pos: 'v.', km: 'បានការពារ / ទប់ស្កាត់', example: 'Careful planning could have prevented the delay.' },
    { word: 'nowadays', ipa: '/ˈnaʊədeɪz/', pos: 'adv.', km: 'នាពេលបច្ចុប្បន្ននេះ', example: 'If I had saved money then, I would be rich nowadays.' },
  ],
  'wish-and-if-only': [
    { word: 'if only', ipa: '/ɪf ˈəʊnli/', pos: 'phr.', km: 'ប្រសិនបើ... (សោកស្តាយខ្លាំង)', example: 'If only I had listened to your advice!' },
    { word: 'fluent', ipa: '/ˈfluːənt/', pos: 'adj.', km: 'ស្ទាត់ជំនាញ / រលូន', example: 'I wish I were completely fluent in English.' },
    { word: 'annoying', ipa: '/əˈnɔɪɪŋ/', pos: 'adj.', km: 'គួរឱ្យរំខាន', example: 'I wish my neighbor wouldn’t play loud music.' },
    { word: 'desire', ipa: '/dɪˈzaɪə(r)/', pos: 'n./v.', km: 'បំណងប្រាថ្នា', example: 'Use "wish + past simple" for a present desire.' },
  ],
  'relative-clauses': [
    { word: 'whose', ipa: '/huːz/', pos: 'rel. pron.', km: 'ដែលមាន...ជារបស់គាត់', example: "She's the friend whose brother teaches English." },
    { word: 'essential', ipa: '/ɪˈsenʃl/', pos: 'adj.', km: 'សំខាន់បំផុត (Defining clause)', example: 'This is the app that helps me most.' },
    { word: 'located', ipa: '/ləʊˈkeɪtɪd/', pos: 'v.', km: 'ស្ថិតនៅ', example: 'Phnom Penh, where I live, is changing fast.' },
    { word: 'colleague', ipa: '/ˈkɒliːɡ/', pos: 'n.', km: 'សហការី / មិត្តរួមការងារ', example: 'The colleague who helped me is very kind.' },
  ],
  'reported-speech': [
    { word: 'mentioned', ipa: '/ˈmenʃnd/', pos: 'v.', km: 'បានលើកឡើង / រំលឹក', example: 'She mentioned that the test was easy.' },
    { word: 'explained', ipa: '/ɪkˈspleɪnd/', pos: 'v.', km: 'បានពន្យល់', example: 'He explained that he had been busy.' },
    { word: 'asked whether', ipa: '/ɑːskt ˈweðə(r)/', pos: 'phr.', km: 'បានសួរថាតើ...', example: 'They asked whether I could join tomorrow.' },
    { word: 'promised', ipa: '/ˈprɒmɪst/', pos: 'v.', km: 'បានសន្យា', example: 'She promised she would call the next day.' },
  ],
  'linking-ideas': [
    { word: 'although / even though', ipa: '/ɔːlˈðəʊ/', pos: 'conj.', km: 'ទោះបីជា...ក៏ដោយ (តាមដោយ S+V)', example: 'Although it was late, we kept studying.' },
    { word: 'despite / in spite of', ipa: '/dɪˈspaɪt/', pos: 'prep.', km: 'ទោះបីជា (តាមដោយ Noun/V-ing)', example: 'Despite the rain, we went to class.' },
    { word: 'however', ipa: '/haʊˈevə(r)/', pos: 'adv.', km: 'ទោះជាយ៉ាងណាក៏ដោយ', example: 'Grammar is useful; however, speaking matters most.' },
    { word: 'therefore', ipa: '/ˈðeəfɔː(r)/', pos: 'adv.', km: 'ដូច្នេះហើយ', example: 'She practiced daily; therefore, she improved quickly.' },
  ],

  // ================= STAGE 6 =================
  'everyday-phrasal-verbs': [
    { word: 'figure out', ipa: '/ˈfɪɡər aʊt/', pos: 'phrasal v.', km: 'ស្វែងយល់ / រកចម្លើយឃើញ', example: "Don't worry — we'll figure it out together." },
    { word: 'put off', ipa: '/pʊt ɒf/', pos: 'phrasal v.', km: 'ពន្យារពេល', example: 'Never put off today’s study until tomorrow.' },
    { word: 'look up', ipa: '/lʊk ʌp/', pos: 'phrasal v.', km: 'ស្វែងរកពាក្យក្នុងវចនានុក្រម', example: 'Look up any unfamiliar word.' },
    { word: 'run out of', ipa: '/rʌn aʊt əv/', pos: 'phrasal v.', km: 'អស់ (ស្តុក/ពេល)', example: 'We ran out of coffee this morning.' },
  ],
  'question-tags-and-short-replies': [
    { word: 'isn’t it?', ipa: '/ˈɪznt ɪt/', pos: 'tag', km: 'មែនទេ? (ផ្ទុយពីប្រយោគដើម)', example: 'This weather is lovely, isn’t it?' },
    { word: 'so do I', ipa: '/səʊ duː aɪ/', pos: 'reply', km: 'ខ្ញុំក៏អញ្ចឹងដែរ (ស្រប)', example: '— I love shadowing! — So do I!' },
    { word: 'neither do I', ipa: '/ˈnaɪðə duː aɪ/', pos: 'reply', km: 'ខ្ញុំក៏មិន...ដែរ (បដិសេធ)', example: '— I don’t like traffic. — Neither do I.' },
    { word: 'aren’t I?', ipa: '/ɑːnt aɪ/', pos: 'tag (irreg.)', km: 'មែនទេ? (សម្រាប់ I am)', example: "I'm on the right page, aren't I?" },
  ],
  'causative-have-get-done': [
    { word: 'haircut', ipa: '/ˈheəkʌt/', pos: 'n.', km: 'ការកាត់សក់', example: 'I need to get my hair cut this weekend.' },
    { word: 'serviced', ipa: '/ˈsɜːvɪst/', pos: 'v. (V3)', km: 'ត្រូវបានថែទាំ/ឆែកម៉ាស៊ីន', example: 'He had his motorbike serviced yesterday.' },
    { word: 'translated', ipa: '/trænzˈleɪtɪd/', pos: 'v. (V3)', km: 'ត្រូវបានបកប្រែ', example: 'We had the document translated into Khmer.' },
    { word: 'installed', ipa: '/ɪnˈstɔːld/', pos: 'v. (V3)', km: 'ត្រូវបានដំឡើង', example: 'They are getting fiber internet installed.' },
  ],
  'indirect-polite-questions': [
    { word: 'could you tell me', ipa: '/kʊd juː tel miː/', pos: 'opener', km: 'តើអ្នកអាចប្រាប់ខ្ញុំបានទេ...', example: 'Could you tell me where the station is?' },
    { word: 'do you know', ipa: '/duː juː nəʊ/', pos: 'opener', km: 'តើអ្នកដឹងទេ...', example: 'Do you know what time the café closes?' },
    { word: 'whether', ipa: '/ˈweðə(r)/', pos: 'conj.', km: 'ថាតើ...ឬអត់ (ផ្លូវការ)', example: 'I wonder whether he is coming today.' },
    { word: 'statement order', ipa: '/ˈsteɪtmənt ˈɔːdə(r)/', pos: 'grammar', km: 'លំដាប់ប្រយោគធម្មតា (S + V)', example: 'Keep S + V order after indirect openers!' },
  ],
  'future-continuous-and-perfect': [
    { word: 'by next year', ipa: '/baɪ nekst jɪə(r)/', pos: 'time phr.', km: 'ត្រឹមឆ្នាំក្រោយ (នឹងរួចរាល់)', example: 'By next year, I will have finished all stages.' },
    { word: 'at this time tomorrow', ipa: '/ət ðɪs taɪm təˈmɒrəʊ/', pos: 'time phr.', km: 'នៅម៉ោងនេះថ្ងៃស្អែក (កំពុងធ្វើ)', example: "I'll be flying to Bangkok at this time tomorrow." },
    { word: 'deadline', ipa: '/ˈdedlaɪn/', pos: 'n.', km: 'ថ្ងៃផុតកំណត់', example: 'We will have submitted the project before Friday.' },
    { word: 'milestone', ipa: '/ˈmaɪlstəʊn/', pos: 'n.', km: 'ចំណុចសំខាន់នៃជោគជ័យ', example: 'Finishing 50 lessons is a huge milestone!' },
  ],
  'natural-spoken-english-fluency': [
    { word: 'kind of / sort of', ipa: '/ˈkaɪnd əv/', pos: 'hedging', km: 'រាងដូចជា / បន្តិចបន្តួច', example: "I'm kind of tired, so let's keep it short." },
    { word: 'to be honest', ipa: '/tuː bi ˈɒnɪst/', pos: 'discourse', km: 'និយាយតាមត្រង់ទៅ', example: 'To be honest, shadowing helped me the most.' },
    { word: 'actually', ipa: '/ˈæktʃuəli/', pos: 'adv.', km: 'តាមពិតទៅ', example: 'Actually, that pronunciation rule is pretty simple.' },
    { word: 'makes sense', ipa: '/meɪks sens/', pos: 'phr.', km: 'សមហេតុផល / យល់ច្បាស់', example: 'Oh, that really makes sense now!' },
  ],
};
