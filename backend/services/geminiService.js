import dns from 'dns';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dns.setDefaultResultOrder('ipv4first');
dotenv.config();

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

function uniqueModels(list) {
  return Array.from(new Set(list.map((m) => String(m || '').trim()).filter(Boolean)));
}

// Per-section Gemini model routing (all configurable via Render / .env variables)
const PRIMARY_GEMINI_MODEL = (process.env.GEMINI_MODEL || 'gemini-3-flash-preview').trim();

// Section 1: English -> Khmer natural sentence translation
const TRANSLATE_GEMINI_MODEL = (
  process.env.GEMINI_TRANSLATE_MODEL || PRIMARY_GEMINI_MODEL
).trim();

// Section 2: Vocabulary & Grammar study guide generation
const VOCAB_GRAMMAR_GEMINI_MODEL = (
  process.env.GEMINI_VOCAB_GRAMMAR_MODEL ||
  process.env.GEMINI_STUDY_GUIDE_MODEL ||
  PRIMARY_GEMINI_MODEL
).trim();

// Section 3: Fast Video / Audio caption extraction fallback
const VIDEO_GEMINI_MODEL = (
  process.env.GEMINI_VIDEO_MODEL ||
  process.env.GEMINI_ROADMAP_MODEL ||
  'gemini-3.5-flash-lite'
).trim();

const TRANSLATE_GEMINI_MODELS = uniqueModels([
  TRANSLATE_GEMINI_MODEL,
  PRIMARY_GEMINI_MODEL,
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
]);

const VOCAB_GRAMMAR_GEMINI_MODELS = uniqueModels([
  VOCAB_GRAMMAR_GEMINI_MODEL,
  PRIMARY_GEMINI_MODEL,
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
]);

const VIDEO_GEMINI_MODELS = uniqueModels([
  VIDEO_GEMINI_MODEL,
  PRIMARY_GEMINI_MODEL,
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
]);

export function getConfiguredGeminiModels() {
  return {
    default: PRIMARY_GEMINI_MODEL,
    translation: TRANSLATE_GEMINI_MODEL,
    vocabGrammar: VOCAB_GRAMMAR_GEMINI_MODEL,
    videoFallback: VIDEO_GEMINI_MODEL,
    chains: {
      translation: TRANSLATE_GEMINI_MODELS,
      vocabGrammar: VOCAB_GRAMMAR_GEMINI_MODELS,
      videoFallback: VIDEO_GEMINI_MODELS,
    },
  };
}

export function buildGeminiConfig(modelName, extra = {}) {
  const config = { responseMimeType: 'application/json', ...extra };
  const lower = String(modelName || '').toLowerCase();
  // IMPORTANT: Check `-lite` FIRST — lite models (including gemini-3.5-flash-lite) reject thinkingConfig with 400 INVALID_ARGUMENT
  if (!lower.includes('lite')) {
    if (lower.startsWith('gemini-3')) {
      // Gemini 3 models use thinkingLevel instead of thinkingBudget
      config.thinkingConfig = { thinkingLevel: 'MINIMAL' };
    } else {
      config.thinkingConfig = { thinkingBudget: 0 };
    }
  }
  return config;
}

function safeParseJson(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('Empty AI response.');
  }
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const startObj = cleaned.indexOf('{');
    const endObj = cleaned.lastIndexOf('}');
    if (startObj !== -1 && endObj > startObj) {
      return JSON.parse(cleaned.slice(startObj, endObj + 1));
    }
    const startArr = cleaned.indexOf('[');
    const endArr = cleaned.lastIndexOf(']');
    if (startArr !== -1 && endArr > startArr) {
      return JSON.parse(cleaned.slice(startArr, endArr + 1));
    }
    throw new Error('AI returned malformed JSON.');
  }
}

let gtxCooldownUntil = 0;

// Bounded in-memory translation cache (0ms repeat lookups for common phrases & vocabulary words)
const TRANSLATION_CACHE_MAX = 1500;
const translationCache = new Map();

function getCachedKhmer(en) {
  const key = String(en || '').trim().toLowerCase();
  if (!key) return null;
  const hit = translationCache.get(key);
  if (!hit) return null;
  // Refresh LRU order
  translationCache.delete(key);
  translationCache.set(key, hit);
  return hit;
}

function setCachedKhmer(en, km) {
  const key = String(en || '').trim().toLowerCase();
  const val = String(km || '').trim();
  if (!key || !val || val.toLowerCase() === key) return;
  if (translationCache.size >= TRANSLATION_CACHE_MAX) {
    const oldestKey = translationCache.keys().next().value;
    if (oldestKey !== undefined) translationCache.delete(oldestKey);
  }
  translationCache.set(key, val);
}

// Layer 1: Google Translate gtx endpoint (fast ~200ms when allowed; fast 1.5s bail-out if blocked on cloud)
async function tryGoogleGtxChunk(chunk) {
  const joined = chunk.join('\n');
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=km&dt=t&q=${encodeURIComponent(
    joined
  )}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    },
    signal: AbortSignal.timeout(1500),
  });
  if (!res.ok) throw new Error('GTX status ' + res.status);
  const data = await res.json();
  const fullTranslated = (data[0] || []).map((seg) => seg[0] || '').join('');
  const splitLines = fullTranslated.split('\n').map((s) => s.trim());
  if (splitLines.length < chunk.length) {
    throw new Error('GTX split mismatch');
  }
  return chunk.map((_, idx) => splitLines[idx] || '');
}

// Translate a compact chunk (~18 sentences) with Gemini for 3x faster latency and zero timeout stalls
async function tryGeminiSingleChunkTranslate(chunkTexts) {
  if (!ai || !chunkTexts.length) return null;

  const numbered = chunkTexts.map((t, i) => `${i + 1}. ${t}`).join('\n');
  const prompt = `Translate these ${chunkTexts.length} English sentences into natural spoken Cambodian Khmer (ដូចជនជាតិខ្មែរនិយាយប្រចាំថ្ងៃ ងាយយល់).
Return strict JSON: {"translations":[...]} with EXACTLY ${chunkTexts.length} strings in the exact order.

${numbered}`;

  const deadline = Date.now() + 9500;
  for (const modelName of TRANSLATE_GEMINI_MODELS) {
    const remainingMs = deadline - Date.now();
    if (remainingMs <= 800) break;
    try {
      const response = await Promise.race([
        ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: buildGeminiConfig(modelName),
        }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Gemini translate timeout')), Math.min(5500, remainingMs))
        ),
      ]);
      const rawText = typeof response.text === 'function' ? response.text() : response.text;
      const parsed = safeParseJson(rawText);
      const arr = Array.isArray(parsed) ? parsed : parsed.translations;
      if (Array.isArray(arr) && arr.length >= chunkTexts.length) {
        return chunkTexts.map((_, idx) => String(arr[idx] || '').trim());
      }
    } catch {
      continue;
    }
  }
  return null;
}

// Layer 2: Parallel Chunked Gemini AI batch translation (3x faster on 30-65 sentence videos!)
async function tryGeminiBatchTranslate(englishTexts) {
  if (!ai || !englishTexts.length) return null;

  const CHUNK_SIZE = 18;
  if (englishTexts.length <= CHUNK_SIZE) {
    return await tryGeminiSingleChunkTranslate(englishTexts);
  }

  const chunks = [];
  for (let i = 0; i < englishTexts.length; i += CHUNK_SIZE) {
    chunks.push(englishTexts.slice(i, i + CHUNK_SIZE));
  }

  const results = await Promise.all(chunks.map((chunk) => tryGeminiSingleChunkTranslate(chunk)));
  const flat = [];
  for (let cIdx = 0; cIdx < chunks.length; cIdx++) {
    const chunkRes = results[cIdx];
    if (Array.isArray(chunkRes) && chunkRes.length === chunks[cIdx].length) {
      flat.push(...chunkRes);
    } else {
      flat.push(...chunks[cIdx].map(() => ''));
    }
  }
  return flat.some(Boolean) ? flat : null;
}

// Layer 3: MyMemory Free Translation API (never blocked on cloud servers)
async function tryMyMemorySingle(text) {
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=en|km`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (!res.ok) return null;
    const data = await res.json();
    const translated = data?.responseData?.translatedText;
    if (translated && !translated.toUpperCase().includes('MYMEMORY WARNING')) {
      return translated.trim();
    }
  } catch {}
  return null;
}

// Ultra-Fast 4-Layer English -> Khmer translation (RAM Cache -> GTX -> Parallel Gemini -> MyMemory)
export async function translateTextsToKhmerFast(englishTexts) {
  if (!englishTexts || englishTexts.length === 0) return [];

  // Layer 0: Instant 0ms RAM Cache hits
  const merged = englishTexts.map((t) => getCachedKhmer(t) || '');
  const uncachedIndices = [];
  const uncachedTexts = [];
  merged.forEach((val, idx) => {
    if (!val) {
      uncachedIndices.push(idx);
      uncachedTexts.push(englishTexts[idx]);
    }
  });
  if (uncachedTexts.length === 0) return merged;

  // Layer 1: Try Google GTX in chunks of 14 (skip for 5 minutes if blocked on cloud IP)
  if (Date.now() > gtxCooldownUntil) {
    const chunkSize = 14;
    const chunks = [];
    for (let i = 0; i < uncachedTexts.length; i += chunkSize) {
      chunks.push(uncachedTexts.slice(i, i + chunkSize));
    }

    let gtxSuccess = true;
    const gtxResults = await Promise.all(
      chunks.map(async (chunk) => {
        try {
          return await tryGoogleGtxChunk(chunk);
        } catch {
          gtxSuccess = false;
          return chunk.map(() => '');
        }
      })
    );
    if (!gtxSuccess) {
      gtxCooldownUntil = Date.now() + 300000;
    }
    const flatGtx = gtxResults.flat();
    uncachedIndices.forEach((origIdx, uIdx) => {
      if (flatGtx[uIdx]) {
        merged[origIdx] = flatGtx[uIdx];
        setCachedKhmer(englishTexts[origIdx], flatGtx[uIdx]);
      }
    });
    if (gtxSuccess && merged.every((t) => t && t.length > 0)) {
      return merged;
    }
  }

  // Layer 2: Parallel Chunked Gemini AI for any missing translations
  const missingIndices = [];
  const missingTexts = [];
  merged.forEach((val, idx) => {
    if (!val) {
      missingIndices.push(idx);
      missingTexts.push(englishTexts[idx]);
    }
  });

  if (missingTexts.length > 0) {
    const geminiTranslations = await tryGeminiBatchTranslate(missingTexts);
    if (geminiTranslations) {
      missingIndices.forEach((origIdx, mIdx) => {
        if (geminiTranslations[mIdx]) {
          merged[origIdx] = geminiTranslations[mIdx];
          setCachedKhmer(englishTexts[origIdx], geminiTranslations[mIdx]);
        }
      });
    }
  }

  // Layer 3: MyMemory fallback for any still-missing sentences
  const stillMissing = [];
  merged.forEach((val, idx) => {
    if (!val) stillMissing.push(idx);
  });

  if (stillMissing.length > 0) {
    for (let i = 0; i < stillMissing.length; i += 8) {
      const batch = stillMissing.slice(i, i + 8);
      await Promise.all(
        batch.map(async (idx) => {
          const km = await tryMyMemorySingle(englishTexts[idx]);
          if (km) setCachedKhmer(englishTexts[idx], km);
          merged[idx] = km || englishTexts[idx];
        })
      );
    }
  }

  return merged;
}

// Fast fallback vocabulary & grammar generator from the video's actual transcript sentences
export const TARGET_GEMINI_VOCAB_COUNT = 20; // Expanded from 6-10 words up to 20 words per video lesson
export const TARGET_FALLBACK_VOCAB_COUNT = 24; // Fallback target up to 24 words per video lesson

const VOCAB_STOP_WORDS = new Set([
  'the', 'and', 'that', 'this', 'with', 'from', 'your', 'have', 'more', 'will',
  'what', 'when', 'where', 'which', 'their', 'there', 'been', 'were', 'they',
  'them', 'then', 'than', 'into', 'some', 'such', 'only', 'other', 'about',
  'would', 'could', 'should', 'because', 'very', 'just', 'like', 'make', 'made',
  'know', 'time', 'people', 'year', 'years', 'good', 'well', 'also', 'back',
  'after', 'use', 'two', 'how', 'our', 'work', 'first', 'even', 'new', 'want',
  'these', 'give', 'most', 'does', 'did', 'dont', 'cant', 'youre', 'its',
  'thats', 'theyre', 'were', 'wasnt', 'isnt', 'arent', 'didnt', 'wont', 'here',
  'been', 'being', 'going', 'really', 'thing', 'things', 'something', 'anything',
  'everything', 'nothing', 'someone', 'everyone', 'anyone', 'where', 'while',
  'still', 'right', 'going', 'gonna', 'wanna', 'never', 'always', 'maybe',
]);

const SHORT_VOCAB_STOP_WORDS = new Set([
  'this', 'that', 'with', 'from', 'they', 'them', 'then', 'than', 'have', 'been',
  'were', 'will', 'what', 'when', 'into', 'some', 'only', 'very', 'just', 'like',
  'make', 'made', 'know', 'time', 'good', 'well', 'also', 'back', 'work', 'even',
  'want', 'give', 'most', 'does', 'here', 'much', 'many', 'such', 'over', 'down',
  'more', 'same', 'each', 'both', 'take', 'took', 'come', 'came', 'look', 'said',
  'says', 'tell', 'told', 'keep', 'kept', 'find', 'must', 'need', 'cant', 'dont',
  'wont', 'isnt', 'fine', 'okay', 'yeah', 'sure', 'well', 'away', 'around',
]);

function inferPartOfSpeech(word) {
  if (word.endsWith('ly')) return 'adverb';
  if (word.endsWith('tion') || word.endsWith('ment') || word.endsWith('ness') || word.endsWith('ity')) {
    return 'noun';
  }
  if (word.endsWith('ing') || word.endsWith('ed') || word.endsWith('ize') || word.endsWith('ise')) {
    return 'verb';
  }
  if (word.endsWith('ful') || word.endsWith('ous') || word.endsWith('ive') || word.endsWith('able') || word.endsWith('ible')) {
    return 'adjective';
  }
  return 'word';
}

function deduplicateVocabularyList(items, existingLowerSet = new Set()) {
  const seen = new Set(existingLowerSet);
  const cleaned = [];
  for (const item of Array.isArray(items) ? items : []) {
    const word = String(item?.word || '').trim();
    const key = word.toLowerCase();
    if (!word || word.length < 2 || seen.has(key)) continue;
    seen.add(key);
    cleaned.push({
      word,
      ipa: String(item?.ipa || `/${word.toLowerCase()}/`).trim(),
      pos: String(item?.pos || item?.part_of_speech || inferPartOfSpeech(key)).trim(),
      khmer: String(item?.khmer || item?.khmer_meaning || '').trim(),
      example: String(item?.example || item?.example_sentence || '').trim(),
    });
  }
  return cleaned;
}

async function extractAdditionalVocabularyFromSentences(
  sentences,
  maxCount = TARGET_FALLBACK_VOCAB_COUNT,
  excludeLowerSet = new Set()
) {
  if (!Array.isArray(sentences) || sentences.length === 0 || maxCount <= 0) return [];

  const candidates = [];
  const seenWords = new Set(excludeLowerSet);

  // Pass 1: rich content words (length >= 5)
  for (const s of sentences) {
    const text = String(s?.english_text || '');
    const words = text.split(/\s+/);
    for (const raw of words) {
      const clean = raw.replace(/[^a-zA-Z]/g, '').toLowerCase();
      if (clean.length >= 5 && !VOCAB_STOP_WORDS.has(clean) && !seenWords.has(clean)) {
        seenWords.add(clean);
        candidates.push({ word: clean, example: text });
        if (candidates.length >= maxCount) break;
      }
    }
    if (candidates.length >= maxCount) break;
  }

  // Pass 2 (for shorter clips): useful 4-letter content words so short videos still reach 20-word target
  if (candidates.length < maxCount) {
    for (const s of sentences) {
      const text = String(s?.english_text || '');
      const words = text.split(/\s+/);
      for (const raw of words) {
        const clean = raw.replace(/[^a-zA-Z]/g, '').toLowerCase();
        if (
          clean.length >= 4 &&
          !VOCAB_STOP_WORDS.has(clean) &&
          !SHORT_VOCAB_STOP_WORDS.has(clean) &&
          !seenWords.has(clean)
        ) {
          seenWords.add(clean);
          candidates.push({ word: clean, example: text });
          if (candidates.length >= maxCount) break;
        }
      }
      if (candidates.length >= maxCount) break;
    }
  }

  // Pass 3 (for very short stories): meaningful 3-letter content words (skip tiny function words)
  if (candidates.length < maxCount) {
    const tinyFunctionWords = new Set([
      'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'any', 'can', 'had',
      'her', 'was', 'one', 'our', 'out', 'has', 'his', 'how', 'its', 'let', 'may',
      'now', 'too', 'use', 'who', 'did', 'get', 'got', 'him', 'own', 'say', 'she',
      'two', 'way', 'yes', 'yet', 'why', 'off', 'put', 'see', 'saw', 'few', 'per',
    ]);
    for (const s of sentences) {
      const text = String(s?.english_text || '');
      const words = text.split(/\s+/);
      for (const raw of words) {
        const clean = raw.replace(/[^a-zA-Z]/g, '').toLowerCase();
        if (
          clean.length >= 3 &&
          !VOCAB_STOP_WORDS.has(clean) &&
          !SHORT_VOCAB_STOP_WORDS.has(clean) &&
          !tinyFunctionWords.has(clean) &&
          !seenWords.has(clean)
        ) {
          seenWords.add(clean);
          candidates.push({ word: clean, example: text });
          if (candidates.length >= maxCount) break;
        }
      }
      if (candidates.length >= maxCount) break;
    }
  }

  if (candidates.length === 0) return [];

  const wordTranslations = await translateTextsToKhmerFast(candidates.map((c) => c.word));

  return candidates.map((c, idx) => ({
    word: c.word,
    ipa: `/${c.word}/`,
    pos: inferPartOfSpeech(c.word),
    khmer: wordTranslations[idx] || 'ពាក្យគន្លឹះ',
    example: c.example,
  }));
}

async function buildInstantVocabAndGrammar(sentences, videoTitle, videoId, existingKhmer = []) {
  const vocabulary = await extractAdditionalVocabularyFromSentences(
    sentences,
    TARGET_FALLBACK_VOCAB_COUNT
  );

  const idx1 = 0;
  const idx2 = Math.min(1, sentences.length - 1);
  const idx3 = Math.min(2, sentences.length - 1);
  const sample1 = sentences[idx1]?.english_text || 'This is an English shadowing lesson.';
  const sample2 = sentences[idx2]?.english_text || sample1;
  const sample3 = sentences[idx3]?.english_text || sample1;
  const sampleKhmer = [
    existingKhmer[idx1] || '',
    existingKhmer[idx2] || '',
    existingKhmer[idx3] || '',
  ];

  const grammar = [
    {
      stage: 'Stage 1: Sentence Structure & Tenses',
      title: 'Present & Narrative Verb Forms in Spoken English',
      explanation_en:
        'Speakers use present simple for general truths and past simple to narrate events in stories and talks.',
      explanation_km:
        'អ្នកនិយាយប្រើប្រាស់បច្ចុប្បន្នកាលធម្មតាសម្រាប់ការពិតទូទៅ និងអតីតកាលធម្មតាដើម្បីនិទានរឿង ឬព្រឹត្តិការណ៍នានា។',
      example_en: sample1,
      example_km: sampleKhmer[0] || '',
    },
    {
      stage: 'Stage 2: Connecting Ideas',
      title: 'Linking Clauses & Descriptive Phrases',
      explanation_en:
        'Conjunctions (and, but, because, when) and prepositional phrases connect actions smoothly in natural speech.',
      explanation_km:
        'ឈ្នាប់ (and, but, because, when) និងឃ្លាធ្នាក់ជួយភ្ជាប់សកម្មភាព និងគំនិតឱ្យរលូននៅក្នុងការនិយាយធម្មជាតិ។',
      example_en: sample2,
      example_km: sampleKhmer[1] || '',
    },
    {
      stage: 'Stage 3: Natural Intonation & Shadowing',
      title: 'Stressing Content Words in Spoken Sentences',
      explanation_en:
        'In English shadowing, stress main nouns, verbs, and adjectives while keeping function words short and linked.',
      explanation_km:
        'ក្នុងការហាត់និយាយតាម (Shadowing) ត្រូវសង្កត់សំឡេងលើពាក្យសំខាន់ៗ (នាម កិរិយាសព្ទ គុណនាម) ហើយភ្ជាប់ពាក្យជំនួយឱ្យរលូន។',
      example_en: sample3,
      example_km: sampleKhmer[2] || '',
    },
  ];

  return {
    title: videoTitle || `English Video Lesson (${videoId})`,
    vocabulary,
    grammar,
  };
}

// Try Gemini for vocabulary & grammar metadata (18 vocabulary words = 3x original 6)
async function tryFastGeminiMetadata(sentences, videoTitle, videoId) {
  if (!ai) return null;

  const sampleText = sentences
    .slice(0, 60)
    .map((s) => s.english_text)
    .join(' ')
    .slice(0, 5000);

  const prompt = `You are a native Cambodian English-Khmer teacher in Phnom Penh.
Based on this English video transcript (Title: "${
    videoTitle || videoId
  }"): "${sampleText}"
Return strict JSON with ${TARGET_GEMINI_VOCAB_COUNT} distinct, useful vocabulary words (spread across the whole video — nouns, verbs, adjectives, adverbs, and practical spoken expressions, NO duplicates) and 3 grammar rules. Use natural, everyday Cambodian Khmer (ងាយយល់ ដូចគ្រូខ្មែរពន្យល់សិស្សនៅកម្ពុជា):
{
  "title": "${(videoTitle || '').replace(/"/g, "'") || 'English Video Lesson'}",
  "vocabulary": [
    {"word": "word", "ipa": "/ipa/", "pos": "noun/verb/adj/adv/phrase", "khmer": "Natural everyday Cambodian Khmer definition", "example": "Example sentence from the video"}
  ],
  "grammar": [
    {"stage": "Stage 1: The basics", "title": "Rule title", "explanation_en": "English rule", "explanation_km": "Natural Cambodian Khmer explanation like a real teacher in Cambodia", "example_en": "English example", "example_km": "Natural Cambodian Khmer translation"}
  ]
}`;

  const deadline = Date.now() + 14000;
  for (const modelName of VOCAB_GRAMMAR_GEMINI_MODELS) {
    const remainingMs = deadline - Date.now();
    if (remainingMs <= 800) break;
    try {
      const response = await Promise.race([
        ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: buildGeminiConfig(modelName),
        }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Gemini metadata timeout')), Math.min(12000, remainingMs))
        ),
      ]);
      const rawText = typeof response.text === 'function' ? response.text() : response.text;
      return safeParseJson(rawText);
    } catch {
      continue;
    }
  }
  return null;
}

// Expand vocabulary for an existing lesson in PostgreSQL up to 3x (18 words) without duplicating existing words
export async function expandVocabularyForLesson(
  sentences,
  existingVocabulary = [],
  videoTitle = '',
  videoId = '',
  targetCount = TARGET_GEMINI_VOCAB_COUNT
) {
  if (!Array.isArray(sentences) || sentences.length === 0) return [];

  const existingLowerSet = new Set(
    (existingVocabulary || [])
      .map((v) => String(v?.word || '').trim().toLowerCase())
      .filter(Boolean)
  );
  const needed = Math.max(0, targetCount - existingLowerSet.size);
  if (needed === 0) return [];

  let collected = [];

  // Attempt 1: Gemini AI rich vocabulary expansion (IPA + POS + natural Cambodian Khmer + example)
  if (ai) {
    const sampleText = sentences
      .slice(0, 60)
      .map((s) => s.english_text)
      .join(' ')
      .slice(0, 5000);
    const excludeList = Array.from(existingLowerSet).slice(0, 30).join(', ');

    const prompt = `You are a native Cambodian English-Khmer teacher in Phnom Penh.
Based on this English video transcript (Title: "${
      videoTitle || videoId
    }"): "${sampleText}"
Return strict JSON with ${needed} NEW, distinct, useful English vocabulary words from this video that are NOT in this already-saved list: [${excludeList}].
Use natural, everyday Cambodian Khmer (ងាយយល់ ដូចគ្រូខ្មែរពន្យល់សិស្សនៅកម្ពុជា):
{
  "vocabulary": [
    {"word": "word", "ipa": "/ipa/", "pos": "noun/verb/adj/adv/phrase", "khmer": "Natural everyday Cambodian Khmer definition", "example": "Example sentence from the video"}
  ]
}`;

    const deadline = Date.now() + 12000;
    for (const modelName of VOCAB_GRAMMAR_GEMINI_MODELS) {
      const remainingMs = deadline - Date.now();
      if (remainingMs <= 800) break;
      try {
        const response = await Promise.race([
          ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: buildGeminiConfig(modelName),
          }),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Gemini vocab expand timeout')), Math.min(10000, remainingMs))
          ),
        ]);
        const rawText = typeof response.text === 'function' ? response.text() : response.text;
        const parsed = safeParseJson(rawText);
        const arr = Array.isArray(parsed) ? parsed : parsed?.vocabulary;
        const fresh = deduplicateVocabularyList(arr, existingLowerSet);
        if (fresh.length > 0) {
          collected = fresh.slice(0, needed);
          break;
        }
      } catch {
        continue;
      }
    }
  }

  // Attempt 2: Top up any remaining slots from the transcript so we reliably hit targetCount (3x)
  const combinedLowerSet = new Set([
    ...existingLowerSet,
    ...collected.map((v) => v.word.toLowerCase()),
  ]);
  const remaining = Math.max(0, needed - collected.length);
  if (remaining > 0) {
    const extra = await extractAdditionalVocabularyFromSentences(
      sentences,
      remaining,
      combinedLowerSet
    );
    collected = [...collected, ...extra];
  }

  return collected;
}

export async function generateLessonWithGemini(sentences, videoId) {
  const videoTitle = sentences.videoTitle || '';

  const [khmerTranslations, geminiMeta] = await Promise.all([
    translateTextsToKhmerFast(sentences.map((s) => s.english_text)),
    tryFastGeminiMetadata(sentences, videoTitle, videoId),
  ]);

  if (geminiMeta && Array.isArray(geminiMeta.vocabulary) && geminiMeta.vocabulary.length > 0) {
    let vocabulary = deduplicateVocabularyList(geminiMeta.vocabulary);
    if (vocabulary.length < TARGET_GEMINI_VOCAB_COUNT) {
      const existingLower = new Set(vocabulary.map((v) => v.word.toLowerCase()));
      const extra = await extractAdditionalVocabularyFromSentences(
        sentences,
        TARGET_GEMINI_VOCAB_COUNT - vocabulary.length,
        existingLower
      );
      vocabulary = [...vocabulary, ...extra];
    }
    return {
      title: videoTitle || geminiMeta.title || `English Lesson (${videoId})`,
      translations: khmerTranslations,
      vocabulary,
      grammar: geminiMeta.grammar || [],
    };
  }

  const fallbackMeta = await buildInstantVocabAndGrammar(
    sentences,
    videoTitle,
    videoId,
    khmerTranslations
  );
  return {
    title: fallbackMeta.title,
    translations: khmerTranslations,
    vocabulary: fallbackMeta.vocabulary,
    grammar: fallbackMeta.grammar,
  };
}

export async function enrichWordWithGemini(cleanedWord, contextSentence) {
  try {
    const khmerArr = await translateTextsToKhmerFast([cleanedWord]);
    return {
      ipa: `/${cleanedWord}/`,
      part_of_speech: 'word',
      khmer_meaning: khmerArr[0] || 'ពាក្យវាក្យសព្ទ',
      example_sentence: contextSentence || '',
    };
  } catch {
    return null;
  }
}
