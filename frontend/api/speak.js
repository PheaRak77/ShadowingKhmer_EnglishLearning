// Vercel serverless human-voice audio endpoint (US & UK English)
// Streams natural human/neural MP3 audio with edge caching and zero API keys.

const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function fetchAudioBuffer(url, timeoutMs = 3200) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': BROWSER_UA,
      Accept: 'audio/mpeg,audio/*;q=0.9,*/*;q=0.8',
    },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`Audio upstream HTTP ${res.status}`);
  const contentType = String(res.headers.get('content-type') || '').toLowerCase();
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 400 || (!contentType.includes('audio') && !contentType.includes('octet-stream'))) {
    throw new Error('Invalid audio payload');
  }
  return { buf, contentType: contentType.includes('audio') ? contentType : 'audio/mpeg' };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawText = String(req.query?.text || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 220);

  if (!rawText) {
    return res.status(400).json({ error: 'Missing text parameter' });
  }

  const accent = String(req.query?.accent || 'US').toUpperCase() === 'UK' ? 'UK' : 'US';
  const youdaoType = accent === 'UK' ? 1 : 2;
  const googleLang = accent === 'UK' ? 'en-GB' : 'en-US';

  const providers = [
    `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(rawText)}&type=${youdaoType}`,
    `https://translate.google.com/translate_tts?ie=UTF-8&tl=${googleLang}&client=tw-ob&q=${encodeURIComponent(
      rawText
    )}`,
  ];

  for (const upstreamUrl of providers) {
    try {
      const { buf, contentType } = await fetchAudioBuffer(upstreamUrl);
      res.setHeader('Content-Type', contentType);
      res.setHeader(
        'Cache-Control',
        'public, max-age=604800, s-maxage=604800, stale-while-revalidate=2592000'
      );
      return res.status(200).send(buf);
    } catch {
      // Try next voice provider
    }
  }

  return res.status(502).json({ error: 'Human voice stream temporarily unavailable' });
}
