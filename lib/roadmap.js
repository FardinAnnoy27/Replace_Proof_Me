import { PRESEEDED } from './roadmaps.js';

const memoryCache = new Map();
const rateBuckets = new Map();
const LEVELS = ['Student', 'Entry-Level', 'Mid-Career'];
const ALIASES = {
  'cs student':'computer-science-student',
  'cse':'computer-science-student',
  'computer science':'computer-science-student',
  'computer science student':'computer-science-student',
  'bba':'bba-student',
  'bba student':'bba-student',
  'bba business student':'bba-student',
  'business student':'bba-student',
  'graphic design':'graphic-designer',
  'writer':'content-writer',
  'content writing':'content-writer',
  'marketing':'digital-marketer',
  'digital marketing':'digital-marketer'
};

export function normalizeRole(role) {
  return String(role || '').trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu,'').replace(/\s+/g,' ');
}
export function slug(value) {
  return normalizeRole(value).replace(/\s+/g,'-');
}
export function cacheKey(role, level) {
  const normalized = normalizeRole(role);
  const canonical = ALIASES[normalized] || slug(normalized);
  return canonical + ':' + String(level).toLowerCase();
}
export function validateInput(body) {
  if (!body || typeof body !== 'object') return 'Send a role and experience level.';
  if (typeof body.role !== 'string' || body.role.trim().length < 2 || body.role.trim().length > 60) return 'Role must be between 2 and 60 characters.';
  if (!LEVELS.includes(body.level)) return 'Choose Student, Entry-Level, or Mid-Career.';
  const role = normalizeRole(body.role);
  const letters = role.replace(/[^a-z]/gi,'');
  const vowels = (letters.match(/[aeiou]/gi) || []).length;
  if (!/[a-zA-Z]/.test(role) || !/[aeiou]/i.test(role) || (letters.length >= 7 && vowels / letters.length < 0.18) || /(.)\1{4,}/.test(role) || /^(asdf|qwer|zxcv|test|abc)+$/i.test(role)) return 'Please enter a valid job title or academic major.';
  if (role.split(' ').length > 7) return 'Please enter a concise job title or academic major.';
  return null;
}
export function validateRoadmap(data, expectedRole, expectedLevel) {
  const fail = message => { throw new Error('Roadmap validation failed: ' + message); };
  if (!data || typeof data !== 'object' || Array.isArray(data)) fail('Expected an object.');
  if (typeof data.role !== 'string' || data.role.length < 2 || data.role.length > 80) fail('Invalid role.');
  if (data.level !== expectedLevel) fail('Level mismatch.');
  if (typeof data.tagline !== 'string' || data.tagline.length < 10) fail('Invalid tagline.');
  if (!Number.isInteger(data.adaptation_score) || data.adaptation_score < 1 || data.adaptation_score > 100) fail('Invalid adaptation score.');
  const exact = (arr, name) => { if (!Array.isArray(arr) || arr.length !== 3) fail(name + ' must contain exactly 3 items.'); };
  exact(data.automate_now,'automate_now');
  data.automate_now.forEach((x,i) => { if (!x || ['task','free_tool','copy_paste_prompt'].some(k => typeof x[k] !== 'string' || !x[k].trim())) fail('Invalid automate_now item ' + i); });
  exact(data.ai_assisted,'ai_assisted');
  data.ai_assisted.forEach((x,i) => { if (!x || ['task','workflow','time_saved'].some(k => typeof x[k] !== 'string' || !x[k].trim())) fail('Invalid ai_assisted item ' + i); });
  exact(data.human_moat,'human_moat');
  data.human_moat.forEach((x,i) => { if (!x || ['skill','why_ai_cant_replace','how_to_build'].some(k => typeof x[k] !== 'string' || !x[k].trim())) fail('Invalid human_moat item ' + i); });
  if (!Array.isArray(data.roadmap_30_days) || data.roadmap_30_days.length !== 4) fail('roadmap_30_days must contain 4 weeks.');
  data.roadmap_30_days.forEach((w,i) => { if (w.week !== i+1 || typeof w.theme !== 'string' || !Array.isArray(w.action_items) || w.action_items.length !== 3 || w.action_items.some(t => typeof t !== 'string' || !t.trim())) fail('Invalid week ' + (i+1)); });
  if (!Array.isArray(data.interview_prep) || data.interview_prep.length !== 3 || data.interview_prep.some(x => !x || ['question','what_they_test','winning_framework'].some(k => typeof x[k] !== 'string' || !x[k].trim()))) {
    data.interview_prep = [
      {question:'Describe a consequential decision you made when AI output was incomplete or uncertain.',what_they_test:'Independent judgment, verification, and accountability.',winning_framework:'Explain context and constraints, check AI output against evidence, describe your decision and outcome, and state what you would improve.'},
      {question:'How would you redesign a recurring task in this role using AI without compromising quality?',what_they_test:'Workflow thinking, risk awareness, and practical AI fluency.',winning_framework:'Map inputs and failure points, select a low-risk use case, define measurable success, and add human review, privacy safeguards, exception handling, and a pilot.'},
      {question:'What value would you personally contribute beyond an AI-generated deliverable?',what_they_test:'Role-specific ownership, communication, and value creation.',winning_framework:'Give a concrete example of framing a problem, working within constraints, verifying evidence, and making a trade-off. Quantify results honestly and clarify your contribution.'}
    ];
  }
  return data;
}
export function getStatic(role, level) {
  const key = cacheKey(role,level);
  const direct = PRESEEDED[key];
  if (direct) return direct;
  const canonical = ALIASES[normalizeRole(role)];
  if (canonical) return PRESEEDED[canonical + ':' + String(level).toLowerCase()] || null;
  return null;
}
export function getCached(key) {
  const item = memoryCache.get(key);
  if (!item) return null;
  if (item.expires < Date.now()) { memoryCache.delete(key); return null; }
  return item.data;
}
export function setCached(key,data) {
  memoryCache.set(key,{data,expires:Date.now()+30*24*60*60*1000});
}
export function checkRateLimit(ip) {
  const now = Date.now();
  const current = rateBuckets.get(ip) || [];
  const recent = current.filter(t => now-t < 60*60*1000);
  if (recent.length >= 5) return false;
  recent.push(now);
  rateBuckets.set(ip,recent);
  return true;
}
export async function generateWithAI(role,level) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error('GROQ_API_KEY is not configured.');

  const system = 'You are a pragmatic career strategist and AI workflow architect. Help students and workers adapt to AI without fear-mongering. Return ONLY valid JSON matching this exact schema: {role:string,level:"Student"|"Entry-Level"|"Mid-Career",tagline:string,adaptation_score:integer 1-100,automate_now:[exactly 3 {task,free_tool,copy_paste_prompt}],ai_assisted:[exactly 3 {task,workflow,time_saved}],human_moat:[exactly 3 {skill,why_ai_cant_replace,how_to_build}],roadmap_30_days:[exactly 4 {week:1|2|3|4,theme,action_items:exactly 3 strings}],interview_prep:[exactly 3 {question,what_they_test,winning_framework}]}. Be hyper-specific to the exact role. Every automate tool must have a genuinely free tier with no credit card required; do not claim that a tool is unlimited or permanently free. Prompts must be practical and contain bracketed placeholders. Never recommend uploading confidential data. If the role is not a real profession or academic major, return exactly {"error":"Please enter a valid job title or academic major."}.';
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + apiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      temperature: 0.4,
      max_tokens: 8192,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: 'Create a complete adaptation roadmap for role: "' + role + '" and experience level: "' + level + '". Return JSON only.' }
      ]
    })
  });
  const result = await response.json();
  if (!response.ok) throw new Error('Groq API request failed with status ' + response.status + '.');
  const content = result && result.choices && result.choices[0] && result.choices[0].message && result.choices[0].message.content;
  if (typeof content !== 'string') throw new Error('The Groq API returned no roadmap content.');
  if (result.choices[0].finish_reason === 'length') throw new Error('The AI response was truncated. Please try again.');
  let parsed;
  try { parsed = JSON.parse(content); } catch (e) { throw new Error('The AI returned invalid structured data. Please try again.'); }
  if (parsed && parsed.error) throw new Error(parsed.error);
  return validateRoadmap(parsed, role, level);
}