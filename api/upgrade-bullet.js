import { checkRateLimit } from '../lib/roadmap.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });

  const body = req.body || {};
  const role = String(body.role || '').trim();
  const bullet = String(body.bullet || '').trim();
  const tone = String(body.tone || 'Impact-Focused');
  const lang = body.lang === 'bn' ? 'bn' : 'en';
  if (role.length < 2 || role.length > 80) return res.status(400).json({ error: 'Enter a target role between 2 and 80 characters.' });
  if (bullet.length < 10 || bullet.length > 300) return res.status(400).json({ error: 'Resume bullet must contain 10–300 characters.' });
  if (!['Impact-Focused', 'AI-Workflow', 'Leadership'].includes(tone)) {
    return res.status(400).json({ error: 'Choose one of the supported tones.' });
  }
  if (!process.env.GROQ_API_KEY) return res.status(500).json({ error: 'GROQ_API_KEY is not configured.' });

  const headers = req.headers || {};
  const ip = String(headers['x-forwarded-for'] || headers['x-real-ip'] || 'unknown').split(',')[0].trim().slice(0, 80);
  if (!checkRateLimit('resume:' + ip)) {
    return res.status(429).json({ error: 'Free AI upgrade limit reached for this hour. Use the instant examples meanwhile.' });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 18000);
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + process.env.GROQ_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.4,
        max_tokens: 1800,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: 'Return ONLY strict JSON matching this schema: {original:string,risk_reason:string,upgrades:exactly 2 objects {label:string,bullet:string},keywords:3-6 strings}. Do not invent metrics, credentials, employers, or achievements. Preserve truthful scope; make bullets specific and role-relevant. One upgrade is AI-Leverage Version, the other Human-Moat Version. Explain risk as task-level automability without declaring a person replaceable.' + (lang === 'bn' ? ' Write the risk explanation, both upgrade labels and bullets, and keywords in clear, natural Bengali (বাংলা), while keeping standard industry terms such as Portfolio, ATS, Prompt Engineering, API, KPI, and Case Study in English.' : '')
          },
          {
            role: 'user',
            content: 'Role: ' + role + '\nTone: ' + tone + '\nOriginal resume bullet: ' + bullet + '\nProduce credible, concise rewrites; if outcomes are not supplied, do not fabricate numeric results.'
          }
        ]
      }),
      signal: controller.signal
    });
    if (!response.ok) throw new Error('Groq API request failed with status ' + response.status + '.');
    let result;
    try { result = await response.json(); }
    catch (error) { throw new Error('The Groq API returned invalid JSON.'); }
    const content = result && result.choices && result.choices[0] && result.choices[0].message && result.choices[0].message.content;
    if (typeof content !== 'string') throw new Error('The Groq API returned no structured upgrade.');
    if (result.choices[0].finish_reason === 'length') throw new Error('The Groq API response was truncated.');
    const data = JSON.parse(content);
    if (data.original !== bullet || typeof data.risk_reason !== 'string' || !Array.isArray(data.upgrades) || data.upgrades.length !== 2 || data.upgrades.some(item => !item || typeof item.label !== 'string' || typeof item.bullet !== 'string') || !Array.isArray(data.keywords) || data.keywords.length < 3 || data.keywords.length > 6 || data.keywords.some(item => typeof item !== 'string')) {
      throw new Error('Structured response validation failed.');
    }
    return res.json(data);
  } catch (error) {
    console.error('Resume bullet upgrade error:', String(error && error.message || error));
    if (error && error.name === 'AbortError') return res.status(504).json({ error: 'Resume upgrade timed out. Please try again.' });
    return res.status(500).json({ error: 'The Groq API could not return a valid structured upgrade. Try again or use an instant demo.' });
  } finally {
    clearTimeout(timeoutId);
  }
}