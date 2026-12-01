// Studio-grade syllable-cadence speech timing & O(log N) binary-search sync helpers for 60fps subtitles & transcript

const UNSTRESSED_FUNCTION_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'for', 'from', 'by', 'with',
  'and', 'or', 'but', 'as', 'if', 'so', 'is', 'am', 'are', 'was', 'were', 'be',
  'been', 'it', 'its', 'he', 'him', 'his', 'she', 'her', 'we', 'us', 'our',
  'they', 'them', 'their', 'my', 'your', 'that', 'this', 'do', 'did', 'does',
  'has', 'have', 'had', 'can', 'will', 'would', 'could', 'should', 'of', 'into',
]);

// Estimate spoken English syllable count (much more accurate to voice speed than raw letter length!)
export function countEnglishSyllables(rawWord) {
  const clean = String(rawWord || '')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
  if (!clean) return 1;
  if (clean.length <= 3) return 1;

  // Strip silent trailing 'e' unless preceded by consonant + 'le' (e.g. "table", "little")
  let stem = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  stem = stem.replace(/^y/, '');
  const vowelGroups = stem.match(/[aeiouy]{1,2}/g);
  return Math.max(1, vowelGroups ? vowelGroups.length : 1);
}

// O(log N) overlap-safe matcher: finds the latest sentence whose start_time <= timeSec
export function findActiveSentenceForTime(sentencesList, timeSec) {
  if (!sentencesList || sentencesList.length === 0) return null;
  let lo = 0;
  let hi = sentencesList.length - 1;
  let best = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (Number(sentencesList[mid].start_time || 0) <= timeSec) {
      best = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return sentencesList[best];
}

// Compute natural speech weight per word (syllables + stress/function-word compression + punctuation pauses)
function computeWordWeights(rawWords) {
  if (!rawWords || rawWords.length === 0) return { weights: [], totalBeats: 0 };
  let totalBeats = 0;
  const weights = rawWords.map((item) => {
    const raw = typeof item === 'string' ? item : String(item?.rawWord || '');
    const lowerClean = raw.toLowerCase().replace(/[^a-z']/g, '');
    const syllables = countEnglishSyllables(lowerClean);
    const isFunctionWord = UNSTRESSED_FUNCTION_WORDS.has(lowerClean);
    const alphaLen = lowerClean.replace(/'/g, '').length;

    // Native English speakers compress function words ("the", "to", "and") and linger slightly on stressed syllables
    const stressFactor = isFunctionWord ? 0.62 : 1.08;
    const articulationBase = syllables * 0.92 + Math.sqrt(Math.max(1, alphaLen)) * 0.22;
    const pauseBonus = /[,;:—–]$/.test(raw) ? 1.3 : /[.?!]["']?$/.test(raw) ? 0.65 : 0;

    const beat = Math.max(0.55, articulationBase * stressFactor + pauseBonus);
    totalBeats += beat;
    return beat;
  });
  return { weights, totalBeats };
}

// Speech-weighted [startFrac, endFrac] per word so karaoke highlight follows real human voice cadence
export function computeWordTimingWindows(rawWords) {
  const { weights, totalBeats } = computeWordWeights(rawWords);
  if (weights.length === 0) return [];
  const safeTotal = totalBeats || 1;
  let running = 0;
  return weights.map((w) => {
    const start = running / safeTotal;
    running += w;
    const end = running / safeTotal;
    return { start, end };
  });
}

// Compute effective sentence window + silence-gap-aware karaoke duration
// Prevents trailing silence / laughter / music pauses at the end of a clip from slowing down the word highlight!
export function getEffectiveSentenceWindow(activeSentence, nextSentence, rawWords = null) {
  const segStart = Number(activeSentence?.start_time || 0);
  const rawSegEnd = Number(activeSentence?.end_time || segStart + 3);
  const nextStart = nextSentence ? Number(nextSentence.start_time || 0) : null;
  const effectiveSegEnd =
    nextStart !== null && nextStart > segStart + 0.3
      ? Math.min(rawSegEnd, nextStart)
      : rawSegEnd;
  const segDuration = Math.max(0.4, effectiveSegEnd - segStart);

  // Estimate natural spoken duration (~3.55 speech beats/sec in conversational English narration)
  let karaokeDuration = Math.max(0.38, segDuration * 0.95);
  if (rawWords && rawWords.length > 0) {
    const { totalBeats } = computeWordWeights(rawWords);
    const estimatedSpokenSec = Math.max(0.45, totalBeats / 3.55);
    // If clip has noticeable trailing silence/laughter/music (> 32% longer than natural speech),
    // finish word sweep cleanly when speech ends instead of dragging through the silent gap!
    if (segDuration > estimatedSpokenSec * 1.32) {
      karaokeDuration = Math.min(segDuration, Math.max(0.48, estimatedSpokenSec * 1.22));
    }
  }

  return { segStart, effectiveSegEnd, segDuration, karaokeDuration };
}

// Locate active word index + normalized fill progress [0..1] inside that active word
export function findActiveWordState(wordWindows, progress) {
  if (!wordWindows || wordWindows.length === 0) {
    return { activeIdx: -1, wordProgress: 0 };
  }
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < wordWindows.length; i++) {
    const win = wordWindows[i];
    if (clamped < win.end || i === wordWindows.length - 1) {
      const span = Math.max(0.001, win.end - win.start);
      const wordProgress = Math.max(0, Math.min(1, (clamped - win.start) / span));
      return { activeIdx: i, wordProgress };
    }
  }
  return { activeIdx: wordWindows.length - 1, wordProgress: 1 };
}

// Per-video saved sync offset helpers (localStorage)
export function loadSavedSyncOffset(videoId) {
  if (!videoId) return 0;
  try {
    const raw = localStorage.getItem(`sk_sync_offset_${videoId}`);
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) {
      return Math.max(-2, Math.min(2, Math.round(parsed * 10) / 10));
    }
  } catch {}
  return 0;
}

export function saveSyncOffset(videoId, offsetSec) {
  if (!videoId) return;
  try {
    const clamped = Math.max(-2, Math.min(2, Math.round(Number(offsetSec || 0) * 10) / 10));
    if (clamped === 0) {
      localStorage.removeItem(`sk_sync_offset_${videoId}`);
    } else {
      localStorage.setItem(`sk_sync_offset_${videoId}`, String(clamped));
    }
  } catch {}
}
