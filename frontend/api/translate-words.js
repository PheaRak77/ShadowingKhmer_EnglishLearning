// Vercel serverless helper to batch-translate English lesson vocabulary words into Cambodian Khmer.
// Uses fast Google Translate GTX with automatic MyMemory fallback (no API keys required, zero CORS).

async function translateViaGtx(words) {
  const joined = words.join('\n');
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=km&dt=t&q=${encodeURIComponent(
    joined
  )}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    },
    signal: AbortSignal.timeout(4500),
  });
  if (!res.ok) throw new Error(`GTX HTTP ${res.status}`);
  const data = await res.json();
  const combined = (data?.[0] || []).map((seg) => seg?.[0] || '').join('');
  const lines = combined.split('\n').map((s) => s.trim());
  if (lines.length < words.length) {
    throw new Error('GTX split mismatch');
  }
  return words.map((_, i) => lines[i] || '');
}

async function translateSingleViaMyMemory(word) {
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      word
    )}&langpair=en|km`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return '';
    const data = await res.json();
    const text = String(data?.responseData?.translatedText || '').trim();
    if (text && !text.toUpperCase().includes('MYMEMORY WARNING')) {
      return text;
    }
  } catch {}
  return '';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const rawWords = Array.isArray(body?.words) ? body.words : [];
  const words = rawWords
    .map((w) => String(w || '').trim())
    .filter(Boolean)
    .slice(0, 30);

  if (words.length === 0) {
    return res.status(200).json({ translations: [] });
  }

  let translations = words.map(() => '');

  try {
    translations = await translateViaGtx(words);
  } catch {
    // Fallback to parallel MyMemory lookups
    translations = await Promise.all(words.map((w) => translateSingleViaMyMemory(w)));
  }

  // Fill any individual empty slot via MyMemory
  const missingIdx = [];
  translations.forEach((t, idx) => {
    if (!t || t.toLowerCase() === words[idx].toLowerCase()) {
      missingIdx.push(idx);
    }
  });
  if (missingIdx.length > 0 && missingIdx.length <= 12) {
    await Promise.all(
      missingIdx.map(async (idx) => {
        const km = await translateSingleViaMyMemory(words[idx]);
        if (km) translations[idx] = km;
      })
    );
  }

  res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
  return res.status(200).json({ translations });
}
