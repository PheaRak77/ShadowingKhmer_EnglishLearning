// Shared speech-weighted word timing & binary-search sync helpers for 60fps live subtitles & transcript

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

// Compute effective [start, end, duration] clamped cleanly before the next sentence's start_time
export function getEffectiveSentenceWindow(activeSentence, nextSentence) {
  const segStart = Number(activeSentence?.start_time || 0);
  const rawSegEnd = Number(activeSentence?.end_time || segStart + 3);
  const nextStart = nextSentence ? Number(nextSentence.start_time || 0) : null;
  const effectiveSegEnd =
    nextStart !== null && nextStart > segStart + 0.3
      ? Math.min(rawSegEnd, nextStart)
      : rawSegEnd;
  const segDuration = Math.max(0.4, effectiveSegEnd - segStart);
  return { segStart, effectiveSegEnd, segDuration };
}

// Speech-weighted [startFrac, endFrac] per word so karaoke highlight tracks real spoken cadence
export function computeWordTimingWindows(rawWords) {
  if (!rawWords || rawWords.length === 0) return [];
  const weights = rawWords.map((item) => {
    const raw = typeof item === 'string' ? item : String(item?.rawWord || '');
    const alphaLen = raw.replace(/[^a-zA-Z0-9]/g, '').length;
    const baseWeight = Math.max(2.1, alphaLen * 0.92);
    const pauseBonus = /[,;:—–]$/.test(raw) ? 2.2 : /[.?!]$/.test(raw) ? 1.6 : 0;
    return baseWeight + pauseBonus;
  });
  const totalWeight = weights.reduce((acc, w) => acc + w, 0) || 1;
  let running = 0;
  return weights.map((w) => {
    const start = running / totalWeight;
    running += w;
    const end = running / totalWeight;
    return { start, end };
  });
}

// Locate active word index for normalized progress [0..1]
export function findActiveWordIndex(wordWindows, progress) {
  if (!wordWindows || wordWindows.length === 0) return -1;
  for (let i = 0; i < wordWindows.length; i++) {
    if (progress < wordWindows[i].end) {
      return i;
    }
  }
  return wordWindows.length - 1;
}
