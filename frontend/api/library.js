// Vercel Edge-cached proxy for public "All Lessons" library.
// Serves brand-new users globally in ~30-80ms via Vercel CDN (stale-while-revalidate)
// even when Render Free backend is cold-starting.

const BACKEND_ORIGIN = (
  process.env.BACKEND_URL ||
  process.env.VITE_API_URL ||
  'https://shadowingkhmer-englishlearning.onrender.com'
).replace(/\/$/, '');

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const bypassCache = req.query?.fresh === '1';

  try {
    const upstream = await fetch(`${BACKEND_ORIGIN}/api/lessons/library`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(12000),
    });

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: 'Upstream library unavailable' });
    }

    const data = await upstream.json();
    res.setHeader(
      'Cache-Control',
      bypassCache
        ? 'no-store'
        : 'public, max-age=15, s-maxage=60, stale-while-revalidate=3600'
    );
    return res.status(200).json(data);
  } catch (err) {
    return res.status(504).json({ error: 'Backend waking up', detail: err.message });
  }
}
