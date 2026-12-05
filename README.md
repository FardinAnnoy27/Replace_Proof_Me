# Replace-Proof Me

A stateless, mobile-first AI adaptation roadmap generator. It turns a job title or university major into three practical buckets: Automate Now, AI-Assisted, and Human-Only Moat, plus interview preparation, a 30-day plan, a per-role readiness quiz, and a downloadable PNG scorecard. Roadmaps and comparisons can be shared by URL; the interface supports English and Bengali.

## Runtime

The project serves its static frontend from `public/` and runs the API handlers in `api/` as Vercel serverless functions. It uses native JavaScript and the built-in `fetch` API; no provider SDK or application database is required.

## Setup

1. Set `GROQ_API_KEY` in your local `.env` file or Vercel project environment variables.
2. Run `npx vercel dev` locally, or deploy the project to Vercel.
3. Open `/` and select one of the six instant demo roles, or enter a role and experience level.

## Free-tier notes

The app itself has no subscription, login, or database. AI provider usage may consume the connected provider's free quota or account credits; availability and limits are controlled by that provider. The in-memory cache and IP limiter are best-effort per isolate and are not globally consistent across instances. Static roles always work without an AI call.

## Architecture

- public/index.html: responsive Swiss Editorial Clean application shell and Google Fonts
- public/theme.css: design tokens and component styles
- public/app.js: interactive UI, demo role selection, action plan state, quizzes, share links, and PNG export
- public/i18n.js: client-side English/Bengali interface translations
- lib/roadmaps.js: six complete preseeded role roadmaps
- lib/roadmap.js: normalization, validation, cache, rate limiting, AI generation
- api/generate.js: public POST endpoint
- api/upgrade-bullet.js: public resume-bullet upgrade endpoint

## API

POST /api/generate accepts `{ role, level, lang? }` (`lang` is `en` or `bn`) and returns `{ data: roadmap, source: static|cache|ai }`. It also accepts `{ mode: "resume_upgrade", role, bullet, tone, lang? }` for resume-bullet upgrades; POST /api/upgrade-bullet remains available for compatibility. Invalid requests return HTTP 400; the limit of five new AI roadmaps per hour returns HTTP 429. AI generation requires `GROQ_API_KEY`; missing configuration or provider failures return HTTP 500. Set the key as a Vercel project environment variable for deployments.