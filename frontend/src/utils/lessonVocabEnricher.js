import { getWordIPA } from './phonetics.js';

export const TARGET_LESSON_VOCAB_COUNT = 20;

const CACHE_PREFIX = 'sk_lesson_vocab_v2_';

const STOP_WORDS = new Set([
  'the', 'and', 'that', 'this', 'with', 'from', 'your', 'have', 'more', 'will',
  'what', 'when', 'where', 'which', 'their', 'there', 'been', 'were', 'they',
  'them', 'then', 'than', 'into', 'some', 'such', 'only', 'other', 'about',
  'would', 'could', 'should', 'because', 'very', 'just', 'like', 'make', 'made',
  'know', 'time', 'people', 'year', 'years', 'good', 'well', 'also', 'back',
  'after', 'use', 'two', 'how', 'our', 'work', 'first', 'even', 'new', 'want',
  'these', 'give', 'most', 'does', 'did', 'dont', 'cant', 'youre', 'its',
  'thats', 'theyre', 'wasnt', 'isnt', 'arent', 'didnt', 'wont', 'here', 'being',
  'going', 'really', 'thing', 'things', 'something', 'anything', 'everything',
  'nothing', 'someone', 'everyone', 'anyone', 'while', 'still', 'right', 'gonna',
  'wanna', 'never', 'always', 'maybe', 'much', 'many', 'over', 'down', 'same',
  'each', 'both', 'take', 'took', 'come', 'came', 'look', 'said', 'says', 'tell',
  'told', 'keep', 'kept', 'find', 'must', 'need', 'fine', 'okay', 'yeah', 'sure',
  'away', 'around', 'those', 'through', 'before', 'again', 'every', 'under',
]);

const TINY_FUNCTION_WORDS = new Set([
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'any', 'can', 'had',
  'her', 'was', 'one', 'our', 'out', 'has', 'his', 'how', 'its', 'let', 'may',
  'now', 'too', 'use', 'who', 'did', 'get', 'got', 'him', 'own', 'say', 'she',
  'two', 'way', 'yes', 'yet', 'why', 'off', 'put', 'see', 'saw', 'few', 'per',
  'hey', 'oh', 'uh', 'um', 'ah', 'ok',
]);

function capitalizeWord(w) {
  if (!w) return '';
  return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
}

function inferPos(word) {
  const w = word.toLowerCase();
  if (w.endsWith('ly')) return 'adverb';
  if (w.endsWith('tion') || w.endsWith('ment') || w.endsWith('ness') || w.endsWith('ity') || w.endsWith('ship')) {
    return 'noun';
  }
  if (w.endsWith('ing') || w.endsWith('ed') || w.endsWith('ize') || w.endsWith('ise')) {
    return 'verb';
  }
  if (w.endsWith('ful') || w.endsWith('ous') || w.endsWith('ive') || w.endsWith('able') || w.endsWith('ible') || w.endsWith('less')) {
    return 'adjective';
  }
  return 'word';
}

async function parseJsonSafe(response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

function extractCandidateWords(sentences, existingLowerSet, needed) {
  const seen = new Set(existingLowerSet);
  const picked = [];

  const scan = (minLen, extraBlockSet = null) => {
    for (const s of sentences) {
      const sentenceText = String(s?.english_text || '').trim();
      if (!sentenceText) continue;
      const tokens = sentenceText.split(/\s+/);
      for (const raw of tokens) {
        if (raw.includes("'")) continue; // skip contractions like don't / it's
        const clean = raw.replace(/[^a-zA-Z]/g, '').toLowerCase();
        if (clean.length < minLen) continue;
        if (STOP_WORDS.has(clean)) continue;
        if (extraBlockSet && extraBlockSet.has(clean)) continue;
        if (seen.has(clean)) continue;
        seen.add(clean);
        picked.push({
          word: capitalizeWord(clean),
          lower: clean,
          example: sentenceText,
        });
        if (picked.length >= needed) return;
      }
    }
  };

  // Pass 1: longer rich content words (>= 5 letters)
  scan(5);
  // Pass 2: 4-letter content words
  if (picked.length < needed) scan(4);
  // Pass 3: meaningful 3-letter words for very short stories
  if (picked.length < needed) scan(3, TINY_FUNCTION_WORDS);

  return picked;
}

async function translateWordsToKhmer(words) {
  if (!words.length) return [];

  // Primary: same-origin Vercel serverless endpoint (fast, reliable, zero CORS)
  try {
    const res = await fetch('/api/translate-words', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ words }),
    });
    if (res.ok) {
      const data = await parseJsonSafe(res);
      if (Array.isArray(data.translations) && data.translations.length === words.length) {
        return data.translations;
      }
    }
  } catch {}

  // Fallback for local dev without Vercel serverless: direct public MyMemory lookup
  const fallbackResults = await Promise.all(
    words.map(async (w) => {
      try {
        const res = await fetch(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(w)}&langpair=en|km`
        );
        if (!res.ok) return '';
        const data = await parseJsonSafe(res);
        const km = String(data?.responseData?.translatedText || '').trim();
        if (km && !km.toUpperCase().includes('MYMEMORY WARNING')) {
          return km;
        }
      } catch {}
      return '';
    })
  );
  return fallbackResults;
}

export async function buildExpandedLessonVocabulary(
  lessonId,
  sentences,
  existingVocabulary = [],
  accent = 'US',
  targetCount = TARGET_LESSON_VOCAB_COUNT
) {
  const baseList = Array.isArray(existingVocabulary) ? existingVocabulary : [];
  if (!lessonId || !Array.isArray(sentences) || sentences.length === 0) {
    return baseList;
  }
  if (baseList.length >= targetCount) {
    return baseList;
  }

  const existingLowerSet = new Set(
    baseList.map((v) => String(v?.word || '').trim().toLowerCase()).filter(Boolean)
  );
  const needed = Math.max(0, targetCount - baseList.length);
  if (needed === 0) return baseList;

  // Instant 0ms localStorage cache hit for this lesson's expanded words
  const cacheKey = `${CACHE_PREFIX}${lessonId}`;
  try {
    const cachedRaw = localStorage.getItem(cacheKey);
    if (cachedRaw) {
      const cachedExtras = JSON.parse(cachedRaw);
      if (Array.isArray(cachedExtras) && cachedExtras.length > 0) {
        const freshExtras = cachedExtras.filter((item) => {
          const k = String(item?.word || '').trim().toLowerCase();
          return k && !existingLowerSet.has(k);
        });
        if (baseList.length + freshExtras.length >= Math.min(targetCount, baseList.length + 4)) {
          return [...baseList, ...freshExtras.slice(0, needed)];
        }
      }
    }
  } catch {}

  const candidates = extractCandidateWords(sentences, existingLowerSet, needed);
  if (candidates.length === 0) return baseList;

  const khmerTranslations = await translateWordsToKhmer(candidates.map((c) => c.lower));

  const generated = candidates.map((c, idx) => {
    const ipa = getWordIPA(c.lower, accent) || `/${c.lower}/`;
    const km = String(khmerTranslations[idx] || '').trim();
    return {
      id: `auto-${lessonId}-${c.lower}`,
      lesson_id: lessonId,
      word: c.word,
      ipa,
      part_of_speech: inferPos(c.lower),
      khmer_meaning: km && km.toLowerCase() !== c.lower ? km : 'ពាក្យគន្លឹះក្នុងមេរៀន',
      example_sentence: c.example,
    };
  });

  try {
    localStorage.setItem(cacheKey, JSON.stringify(generated));
  } catch {}

  return [...baseList, ...generated];
}
