import { validateInput, cacheKey, getStatic, getCached, setCached, checkRateLimit, validateRoadmap, generateWithAI } from '../lib/roadmap.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });

  const invalid = validateInput(req.body);
  if (invalid) return res.status(400).json({ error: invalid });
  const role = req.body.role.trim();
  const level = req.body.level;
  const key = cacheKey(role, level);

  const seeded = getStatic(role, level);
  if (seeded) return res.json({ data: seeded, source: 'static' });

  const cached = getCached(key);
  if (cached) return res.json({ data: cached, source: 'cache' });

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'GROQ_API_KEY is not configured.' });
  }

  const forwarded = req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || 'unknown';
  const ip = String(forwarded).split(',')[0].trim().slice(0, 80);
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: 'You have reached the free limit of 5 new AI roadmaps per hour. Try one of the instant demo roles for an immediate roadmap.' });
  }

  try {
    const data = await generateWithAI(role, level);
    validateRoadmap(data, data.role, level);
    setCached(key, data);
    return res.json({ data, source: 'ai' });
  } catch (error) {
    const message = String(error && error.message || 'Generation failed.');
    console.error('Roadmap generation error:', message);
    if (message.includes('Please enter a valid job title')) return res.status(400).json({ error: message });
    return res.status(500).json({ error: 'Could not generate this roadmap. Please try again.' });
  }
}