// Natural Human-Voice English Speech Engine
// Plays real human/neural MP3 audio via /api/speak with instant in-memory LRU caching,
// natural pitch-preserving speed control, and automatic Web Speech fallback offline/in dev.

const MAX_CACHE_ITEMS = 90;
const audioBlobCache = new Map();
const cachedVoicesByAccent = { US: null, UK: null };

let activeAudioEl = null;
let activePlayNonce = 0;

function getBestBrowserVoice(accent = 'US') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const preferredOrder =
    accent === 'UK'
      ? [
          'Microsoft Libby Online (Natural)',
          'Microsoft Sonia Online (Natural)',
          'Microsoft Ryan Online (Natural)',
          'Google UK English Female',
          'Google UK English Male',
          'Daniel',
          'Serena',
          'Martha',
        ]
      : [
          'Microsoft Aria Online (Natural)',
          'Microsoft Jenny Online (Natural)',
          'Microsoft Guy Online (Natural)',
          'Google US English',
          'Samantha',
          'Ava',
          'Allison',
          'Alex',
        ];

  for (const name of preferredOrder) {
    const match = voices.find((v) => v.name.includes(name));
    if (match) return match;
  }

  const targetLang = accent === 'UK' ? 'en-GB' : 'en-US';
  const naturalVoice = voices.find(
    (v) =>
      v.lang === targetLang &&
      (v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Google'))
  );
  if (naturalVoice) return naturalVoice;

  return (
    voices.find((v) => v.lang === targetLang) ||
    voices.find((v) => v.lang.startsWith('en')) ||
    null
  );
}

try {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoicesByAccent.US = getBestBrowserVoice('US');
      cachedVoicesByAccent.UK = getBestBrowserVoice('UK');
    };
  }
} catch {}

function speakWithBrowserFallback(text, rate = 0.95, accent = 'US') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = cachedVoicesByAccent[accent] || getBestBrowserVoice(accent);
    if (voice) {
      cachedVoicesByAccent[accent] = voice;
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = accent === 'UK' ? 'en-GB' : 'en-US';
    }
    utterance.rate = Math.max(0.65, Math.min(1.4, Number(rate) || 0.95));
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch {}
}

function splitSpeechChunks(text, maxLen = 175) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const parts = clean.split(/(?<=[.!?,;:])\s+/);
  const chunks = [];
  let buf = '';

  for (const part of parts) {
    if (!part) continue;
    if ((buf ? `${buf} ${part}` : part).length <= maxLen) {
      buf = buf ? `${buf} ${part}` : part;
      continue;
    }
    if (buf) {
      chunks.push(buf);
      buf = '';
    }
    if (part.length <= maxLen) {
      buf = part;
    } else {
      const words = part.split(' ');
      for (const w of words) {
        if ((buf ? `${buf} ${w}` : w).length <= maxLen) {
          buf = buf ? `${buf} ${w}` : w;
        } else {
          if (buf) chunks.push(buf);
          buf = w;
        }
      }
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

function cachePut(key, blobUrl) {
  if (audioBlobCache.has(key)) {
    audioBlobCache.delete(key);
  } else if (audioBlobCache.size >= MAX_CACHE_ITEMS) {
    const oldestKey = audioBlobCache.keys().next().value;
    const oldUrl = audioBlobCache.get(oldestKey);
    audioBlobCache.delete(oldestKey);
    if (oldUrl) {
      try {
        URL.revokeObjectURL(oldUrl);
      } catch {}
    }
  }
  audioBlobCache.set(key, blobUrl);
}

async function getAudioUrlForChunk(chunk, accent) {
  const key = `${accent}::${chunk}`;
  const existing = audioBlobCache.get(key);
  if (existing) {
    // Refresh LRU recency
    audioBlobCache.delete(key);
    audioBlobCache.set(key, existing);
    return existing;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3600);
  try {
    const res = await fetch(
      `/api/speak?text=${encodeURIComponent(chunk)}&accent=${encodeURIComponent(accent)}`,
      { signal: controller.signal }
    );
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const contentType = String(res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('audio')) throw new Error('Not audio');
    const blob = await res.blob();
    if (!blob || blob.size < 300) throw new Error('Empty audio');
    const blobUrl = URL.createObjectURL(blob);
    cachePut(key, blobUrl);
    return blobUrl;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

function playBlobUrl(blobUrl, rate, nonce) {
  return new Promise((resolve, reject) => {
    if (nonce !== activePlayNonce) {
      resolve(false);
      return;
    }
    const audio = new Audio(blobUrl);
    audio.playbackRate = Math.max(0.65, Math.min(1.4, Number(rate) || 0.96));
    audio.preservesPitch = true;
    activeAudioEl = audio;

    audio.onended = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      resolve(true);
    };
    audio.onerror = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      reject(new Error('Audio element playback failed'));
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        if (activeAudioEl === audio) activeAudioEl = null;
        reject(err);
      });
    }
  });
}

export function stopHumanSpeech() {
  activePlayNonce += 1;
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {}
    activeAudioEl = null;
  }
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {}
}

export async function speakHumanEnglish(rawText, rate = 0.96, accent = 'US') {
  const clean = String(rawText || '').replace(/\s+/g, ' ').trim();
  if (!clean || typeof window === 'undefined') return;

  const normalizedAccent = String(accent || 'US').toUpperCase() === 'UK' ? 'UK' : 'US';
  stopHumanSpeech();
  const nonce = activePlayNonce;
  const chunks = splitSpeechChunks(clean);

  try {
    for (let i = 0; i < chunks.length; i += 1) {
      if (nonce !== activePlayNonce) return;
      const blobUrl = await getAudioUrlForChunk(chunks[i], normalizedAccent);
      if (nonce !== activePlayNonce) return;
      // Prefetch next chunk smoothly while current chunk speaks
      if (i + 1 < chunks.length) {
        getAudioUrlForChunk(chunks[i + 1], normalizedAccent).catch(() => {});
      }
      await playBlobUrl(blobUrl, rate, nonce);
    }
  } catch {
    if (nonce === activePlayNonce) {
      speakWithBrowserFallback(clean, rate, normalizedAccent);
    }
  }
}
