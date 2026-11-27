// Vercel Edge-cached proxy for public lesson details (/api/lessons/public/:id).
// Lets brand-new guests open any curated video lesson near-instantly (~40ms from Vercel CDN).

const BACKEND_ORIGIN = (
  process.env.BACKEND_URL ||
  process.env.VITE_API_URL ||
  'https://shadowingkhmer-englishlearning.onrender.com'
).replace(/\/$/, '');

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const id = parseInt(String(req.query?.id || ''), 10);
  if (Number.isNaN(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid lesson ID' });
  }

  try {
    const upstream = await fetch(`${BACKEND_ORIGIN}/api/lessons/public/${id}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(12000),
    });

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: 'Public lesson unavailable' });
    }

    const data = await upstream.json();
    res.setHeader(
      'Cache-Control',
      'public, max-age=60, s-maxage=300, stale-while-revalidate=86400'
    );
    return res.status(200).json(data);
  } catch (err) {
    return res.status(504).json({ error: 'Backend waking up', detail: err.message });
  }
}
