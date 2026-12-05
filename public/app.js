document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const state = { level: 'Student', roadmap: null, checks: new Set(), bucket: 'automate', loading: false, comparing: false, compareView: false };
  let isGenerating = false;
  let loadingInterval = null;
  let loadingCopyIndex = 0;
  const loadingCopy = ['Building your role-specific AI strategy…', 'Mapping tasks AI can accelerate…', 'Finding the human skills that compound…'];
  const PRESEEDED_ROADMAPS = {"computer-science-student:student":{"role":"Computer Science Student","level":"Student","tagline":"Turn your CS fundamentals into the judgment, systems thinking, and shipping ability that make AI your multiplier.","adaptation_score":92,"automate_now":[{"task":"Generate first-pass explanations and test cases for programming assignments before you solve them.","free_tool":"Gemini Free","copy_paste_prompt":"I am studying [TOPIC] in [COURSE]. Explain the core idea using a small [LANGUAGE] example, then create 5 edge-case tests for this problem: [PROBLEM]. Do not give me the final solution immediately; ask me to predict the output first."},{"task":"Convert lecture slides and technical papers into searchable study notes and revision questions.","free_tool":"NotebookLM","copy_paste_prompt":"Using only the sources I provided about [SUBJECT], create concise notes with definitions, assumptions, examples, and 12 exam-style questions. Cite the source passage for each answer and flag anything the sources do not explain."},{"task":"Draft README files, docstrings, and issue templates for personal coding projects.","free_tool":"Gemini Free","copy_paste_prompt":"Act as a technical documentation assistant. Review this project description and code context: [PROJECT]. Draft a beginner-friendly README with setup, architecture, usage, limitations, and 3 realistic example commands. Never invent features that are not described."}],"ai_assisted":[{"task":"Build and debug projects while retaining ownership of architecture and correctness.","workflow":"1. You define requirements and constraints. 2. Ask AI for two architecture options and trade-offs. 3. Implement one small slice yourself. 4. Ask AI to review the diff and propose tests. 5. Run tests and make the final engineering decision.","time_saved":"Saves ~3–5 hrs/week"},{"task":"Learn unfamiliar algorithms and frameworks through guided practice.","workflow":"1. Attempt the concept from memory. 2. Ask AI for a visual explanation and one worked example. 3. Solve a similar problem without help. 4. Ask AI to critique complexity and edge cases. 5. Record the lesson in your own words.","time_saved":"Saves ~2–3 hrs/week"},{"task":"Improve code quality through test design and review.","workflow":"1. Write the initial implementation. 2. Ask AI to identify boundary cases and likely failure modes. 3. Add tests yourself. 4. Use static analysis and execution to verify. 5. Reject suggestions that conflict with requirements.","time_saved":"Saves ~2 hrs/week"}],"human_moat":[{"skill":"Problem framing and systems design","why_ai_cant_replace":"A useful engineer decides which problem matters, balances reliability, cost, privacy, and maintainability, and owns consequences in a real environment.","how_to_build":"Ship one end-to-end project each month. Write a one-page requirements and trade-off document before coding, then publish a postmortem."},{"skill":"Debugging under uncertainty","why_ai_cant_replace":"Production failures combine incomplete logs, hidden state, user behavior, and competing hypotheses; accountability requires evidence-led diagnosis.","how_to_build":"Practice reproducing bugs, forming falsifiable hypotheses, reading logs, and writing regression tests. Keep a debugging journal."},{"skill":"Technical communication and collaboration","why_ai_cant_replace":"Teams need people who can negotiate requirements, explain trade-offs, mentor peers, and coordinate work across different incentives.","how_to_build":"Present project demos, review classmates' code respectfully, and write short architecture decision records."}],"roadmap_30_days":[{"week":1,"theme":"Build a reliable AI-assisted study loop","action_items":["Choose one core subject and create a source-grounded NotebookLM notebook.","Use AI to generate edge cases for 3 problems, then solve them independently.","Create a weekly learning log that records mistakes and concepts you can explain without AI."]},{"week":2,"theme":"Ship one small software project","action_items":["Write requirements and acceptance criteria for a small tool you will actually use.","Implement the core feature and commit working increments to GitHub.","Add input validation, error handling, and at least 10 meaningful tests."]},{"week":3,"theme":"Practice engineering judgment","action_items":["Ask AI to critique your architecture and document which suggestions you reject and why.","Profile one slow or memory-heavy part of your project and improve it.","Ask a peer to use the project and record confusing moments."]},{"week":4,"theme":"Make your work legible","action_items":["Publish a README with screenshots, setup steps, tests, and known limitations.","Record a 3-minute demo explaining one difficult engineering decision.","Write a retrospective and select the next project based on a real user problem."]}],"interview_prep":[{"question":"An AI generated a working API in minutes. What would you inspect before shipping it?","what_they_test":"Security, reliability, and engineering judgment beyond code generation.","winning_framework":"Define acceptance criteria first; review authentication, validation, error paths, observability, and data handling. Run unit and integration tests plus adversarial inputs, inspect dependencies, and explain the trade-offs you personally own."},{"question":"How would you debug an intermittent production failure when AI suggestions disagree?","what_they_test":"Evidence-led troubleshooting and comfort with uncertainty.","winning_framework":"Reproduce and scope impact, inspect logs and traces, form ranked hypotheses, and change one variable at a time. Confirm the root cause with a regression test and communicate residual risk."},{"question":"Tell us about a design decision where you rejected an AI recommendation.","what_they_test":"Independent reasoning, communication, and accountability.","winning_framework":"Use a concise STAR story: context and constraints, AI proposal, evidence or benchmark that contradicted it, your decision, and measurable result. Include what you learned and what would change your mind."}]},"graphic-designer:entry-level":{"role":"Graphic Designer","level":"Entry-Level","tagline":"Use AI for production speed; build a recognizable visual point of view clients can trust.","adaptation_score":88,"automate_now":[{"task":"Generate moodboard directions and keyword clusters before opening a design tool.","free_tool":"Gemini Free","copy_paste_prompt":"I am designing [ASSET] for [BRAND/AUDIENCE]. Generate 3 distinct visual directions. For each give a color mood, typography personality, composition cues, image keywords, and what to avoid. Keep the directions strategically different, not just different colors."},{"task":"Create quick background removals and resize/export variations for social assets.","free_tool":"Adobe Express Free","copy_paste_prompt":"For this design brief [BRIEF], create a production checklist for 1:1, 4:5, 9:16, and 16:9 exports. Specify safe margins, hierarchy adjustments, text legibility checks, and file naming. Do not change the approved brand elements."},{"task":"Draft social captions, alt text, and presentation notes for design handoffs.","free_tool":"Gemini Free","copy_paste_prompt":"Write accessible alt text and a concise handoff note for this visual: [DESCRIBE DESIGN]. Audience: [AUDIENCE]. Include the purpose, key visual hierarchy, and any contrast or readability caveats. Avoid describing decorative details as essential content."}],"ai_assisted":[{"task":"Explore visual concepts without losing creative direction.","workflow":"1. You define the audience, objective, and constraints. 2. Ask AI for contrasting concepts and references to investigate. 3. Sketch and select the strongest direction yourself. 4. Build the final system in your design tool. 5. Test it at real sizes.","time_saved":"Saves ~3 hrs/project"},{"task":"Turn one approved campaign into a coherent multi-channel asset set.","workflow":"1. You lock the key visual and brand rules. 2. AI drafts a size-by-size adaptation checklist. 3. You recompose each layout for its context. 4. AI checks copy consistency. 5. You inspect contrast, alignment, and export quality.","time_saved":"Saves ~4 hrs/week"},{"task":"Improve client presentations and rationale.","workflow":"1. You explain the design decision in plain language. 2. AI structures it into audience, insight, concept, and execution. 3. You verify every claim. 4. Present the work and listen for stakeholder context. 5. Revise based on human feedback.","time_saved":"Saves ~1–2 hrs/project"}],"human_moat":[{"skill":"Art direction and taste","why_ai_cant_replace":"A designer must choose what is appropriate, distinctive, culturally aware, and coherent for a specific brand rather than accept plausible-looking output.","how_to_build":"Recreate strong layouts for practice, maintain a reference library, and write why each reference works before making your own variations."},{"skill":"Client discovery and interpretation","why_ai_cant_replace":"Clients often describe symptoms instead of the underlying business problem; trust and follow-up questions uncover the real brief.","how_to_build":"Practice discovery calls, summarize client goals back to them, and turn vague feedback into measurable design criteria."},{"skill":"Brand consistency and visual systems","why_ai_cant_replace":"Real organizations need a durable system that works across teams, languages, formats, and accessibility requirements.","how_to_build":"Create a mini brand guide with type scale, color tokens, spacing, components, and accessibility checks; test it across five formats."}],"roadmap_30_days":[{"week":1,"theme":"Build your visual judgment","action_items":["Collect 20 references for one industry and annotate the design decisions.","Create three contrasting moodboards for one brief using AI only for exploration.","Choose one direction and explain why it fits the audience and objective."]},{"week":2,"theme":"Create a reusable design system","action_items":["Define type, color, spacing, grid, and component rules for a fictional brand.","Design one hero asset and adapt it to three social formats.","Check contrast, hierarchy, and readability at mobile size."]},{"week":3,"theme":"Practice real client workflow","action_items":["Write a discovery questionnaire for a small business client.","Create a concept presentation with rationale and revision boundaries.","Ask two people to critique clarity and revise the presentation."]},{"week":4,"theme":"Publish a proof-of-work portfolio","action_items":["Publish a case study showing brief, iterations, final assets, and reasoning.","Include a mini brand guide and export-ready files.","Contact three relevant small businesses with a specific design observation, not a generic pitch."]}],"interview_prep":[{"question":"AI can create dozens of polished concepts. How do you decide which direction is right for a client?","what_they_test":"Brand strategy, audience empathy, and intentional creative judgment.","winning_framework":"Translate the brief into audience, business goal, brand constraints, and success criteria. Present distinct concepts with rationale, validate against audience and accessibility, then iterate using feedback rather than novelty alone."},{"question":"A client asks you to deliver AI-generated artwork that resembles a living artist. How do you respond?","what_they_test":"Ethical judgment, originality, and client communication.","winning_framework":"Clarify the desired qualities without copying identifiable signature elements. Offer original moodboards, licensed assets, and a documented creation process; explain rights and reputational risks calmly and propose a distinctive alternative."},{"question":"How would you prove your design improved a campaign rather than merely looking attractive?","what_they_test":"Design effectiveness and evidence-based iteration.","winning_framework":"State the intended behavior and baseline, define a primary metric and guardrails, and compare variants fairly. Combine quantitative outcomes with user feedback, then document the insight and limitations in a case study."}]},"accountant:entry-level":{"role":"Accountant","level":"Entry-Level","tagline":"Automate repetitive reconciliation; become the person who can explain what the numbers mean and whether they can be trusted.","adaptation_score":86,"automate_now":[{"task":"Draft spreadsheet formulas and explain unfamiliar functions on sample data.","free_tool":"Gemini Free","copy_paste_prompt":"I use [SPREADSHEET APP] and have columns [COLUMN NAMES]. I need to calculate [BUSINESS RULE]. Propose a formula, explain each part, identify blank/duplicate/negative-value edge cases, and give a small test table. Do not assume access to confidential data."},{"task":"Turn accounting policy notes into checklists for recurring close tasks.","free_tool":"NotebookLM","copy_paste_prompt":"Using only the policy and procedure documents provided, create a month-end close checklist for [PROCESS]. Include owner, evidence required, review control, common exception, and source citation. Flag conflicting or missing policy rather than inventing a rule."},{"task":"Draft plain-language variance commentary from anonymized figures.","free_tool":"Gemini Free","copy_paste_prompt":"Analyze these anonymized figures [PERIOD, ACTUAL, BUDGET, PRIOR PERIOD]. Draft concise variance commentary separating observed facts from possible explanations. Do not infer causes not supported by the data; list questions a finance manager should investigate."}],"ai_assisted":[{"task":"Speed up reconciliations while preserving review controls.","workflow":"1. You define matching rules and materiality thresholds. 2. Use spreadsheet formulas to flag likely matches. 3. Ask AI to explain unmatched patterns using anonymized rows. 4. Verify every material exception against source documents. 5. Record reviewer sign-off.","time_saved":"Saves ~3 hrs/month-end"},{"task":"Prepare management reporting and variance analysis.","workflow":"1. You validate source totals and period cutoffs. 2. AI drafts commentary from approved aggregates. 3. You investigate unusual movements. 4. Rewrite explanations in business context. 5. Manager reviews before distribution.","time_saved":"Saves ~2 hrs/report"},{"task":"Improve audit readiness and documentation quality.","workflow":"1. You identify the control objective. 2. AI turns the approved procedure into an evidence checklist. 3. You gather source evidence. 4. AI checks documentation completeness. 5. You confirm accuracy and retain the audit trail.","time_saved":"Saves ~1–2 hrs/week"}],"human_moat":[{"skill":"Professional skepticism and control judgment","why_ai_cant_replace":"Financial records require a responsible person to challenge unusual entries, assess evidence quality, and recognize when a control has failed.","how_to_build":"For each reconciliation, document the risk, evidence, exception, and resolution. Study common fraud and control failure scenarios."},{"skill":"Business interpretation","why_ai_cant_replace":"Numbers alone do not explain operational causes, commercial trade-offs, or the implications of a decision for a particular organization.","how_to_build":"Meet budget owners, learn how revenue and costs are generated, and practice explaining one variance without accounting jargon."},{"skill":"Ethics, confidentiality, and accountability","why_ai_cant_replace":"Accountants handle sensitive information and must apply professional standards, protect confidentiality, and own sign-off decisions.","how_to_build":"Learn your applicable accounting standards and data policies; use anonymized data with AI and maintain a review checklist."}],"roadmap_30_days":[{"week":1,"theme":"Map the repetitive work","action_items":["List recurring tasks and classify them by risk, frequency, and judgment required.","Build a sample reconciliation workbook with dummy data.","Document matching rules and exception thresholds."]},{"week":2,"theme":"Automate safely","action_items":["Add formula-based duplicate, missing, and mismatch flags.","Test formulas against deliberately messy sample rows.","Write a reviewer checklist that prevents unverified auto-acceptance."]},{"week":3,"theme":"Strengthen analysis","action_items":["Create a budget-versus-actual report from a sample dataset.","Draft variance commentary and label facts versus hypotheses.","Ask a finance professional to challenge your explanations."]},{"week":4,"theme":"Demonstrate trusted finance work","action_items":["Publish an anonymized portfolio workbook with formulas and controls.","Create a one-page close process map and evidence checklist.","Write a reflection on where automation is safe and where human review remains mandatory."]}],"interview_prep":[{"question":"An AI tool reconciles a ledger but flags no anomalies. What controls do you still perform?","what_they_test":"Accuracy, audit mindset, and professional responsibility.","winning_framework":"Trace samples to source documents, verify completeness and cutoff, review unusual entries and access controls, and reconcile totals independently. Preserve an audit trail and escalate unresolved discrepancies instead of accepting model confidence."},{"question":"How do you explain an AI-produced financial forecast whose assumptions are weak?","what_they_test":"Financial reasoning, transparency, and stakeholder communication.","winning_framework":"Separate sourced facts from assumptions, run sensitivity and scenario analysis, identify material drivers, and show uncertainty ranges. Recommend decisions proportionate to evidence and specify what data would improve confidence."},{"question":"Would you automate a month-end task if the output could not be independently reviewed?","what_they_test":"Risk-based control design and ethical judgment.","winning_framework":"Map the process and materiality, identify failure and fraud risks, and design reconciliations, approvals, exception handling, and logs. Pilot in parallel; keep accountable human sign-off until controls demonstrate reliability."}]},"content-writer:entry-level":{"role":"Content Writer","level":"Entry-Level","tagline":"Let AI accelerate research organization and drafts; make original insight, reporting, and editorial trust your advantage.","adaptation_score":87,"automate_now":[{"task":"Generate article outlines and reader-question maps from a verified brief.","free_tool":"Gemini Free","copy_paste_prompt":"Create an outline for [TOPIC] aimed at [READER]. The article goal is [GOAL]. Include search intent, reader questions, a logical H2/H3 structure, evidence needed for each section, and gaps that require original reporting. Do not invent statistics or sources."},{"task":"Convert interview transcripts or notes into a searchable source summary.","free_tool":"NotebookLM","copy_paste_prompt":"From the supplied interview notes, extract key claims, exact supporting quotations, named entities, and unresolved questions. Keep direct quotes verbatim, cite their location, and separate the interviewee's opinion from independently verified facts."},{"task":"Draft alternate headlines, meta descriptions, and social snippets.","free_tool":"Gemini Free","copy_paste_prompt":"For this finished article [PASTE ARTICLE], propose 10 accurate headlines, 3 meta descriptions under [CHARACTER LIMIT], and 3 social captions for [PLATFORM]. Preserve the article's actual claims; avoid clickbait and unsupported promises."}],"ai_assisted":[{"task":"Produce evidence-led long-form content.","workflow":"1. You define the reader problem and angle. 2. AI organizes questions and source gaps. 3. You research primary sources and interview experts. 4. AI helps structure a draft from verified notes. 5. You fact-check, rewrite, and own the final argument.","time_saved":"Saves ~3 hrs/article"},{"task":"Repurpose one researched article into channel-specific formats.","workflow":"1. You identify the core message and non-negotiable facts. 2. AI drafts channel variations. 3. You adapt tone, length, and context for each audience. 4. Check links and claims. 5. Review performance and refine.","time_saved":"Saves ~2 hrs/campaign"},{"task":"Improve editing and content quality assurance.","workflow":"1. You set style and audience rules. 2. AI flags repetition, ambiguity, and jargon. 3. You decide which edits preserve meaning. 4. Verify citations and names. 5. Read the final copy aloud before publishing.","time_saved":"Saves ~1–2 hrs/draft"}],"human_moat":[{"skill":"Original reporting and source relationships","why_ai_cant_replace":"Exclusive interviews, access, lived context, and source trust come from human relationships and responsible reporting.","how_to_build":"Interview one knowledgeable person each week, prepare informed follow-ups, and maintain a transparent source and fact-check log."},{"skill":"Editorial judgment and distinctive voice","why_ai_cant_replace":"A strong writer chooses the meaningful angle, knows what to omit, and creates a coherent perspective rather than generic fluent text.","how_to_build":"Publish regularly, study writers you admire, and revise drafts to make every paragraph earn its place."},{"skill":"Fact-checking and ethical communication","why_ai_cant_replace":"False claims, privacy breaches, and misleading framing can harm readers; a human editor must verify evidence and accept responsibility.","how_to_build":"Trace every factual claim to primary evidence, distinguish uncertainty from fact, and learn corrections and consent practices."}],"roadmap_30_days":[{"week":1,"theme":"Define your editorial niche","action_items":["Choose a specific audience and recurring problem you can cover.","Collect 10 authoritative primary sources in that niche.","Write one brief with reader questions, evidence gaps, and a clear angle."]},{"week":2,"theme":"Report before drafting","action_items":["Conduct one short expert interview with consent.","Build a source matrix linking claims to evidence.","Draft an article outline and identify unsupported claims before writing."]},{"week":3,"theme":"Use AI as an editor, not an author","action_items":["Write a first draft from your verified research notes.","Use AI to flag unclear sections and repetition, then make editorial decisions yourself.","Fact-check names, dates, quotations, and statistics."]},{"week":4,"theme":"Publish and learn","action_items":["Publish the article with transparent sourcing and a clear author perspective.","Repurpose it into two platform-specific formats.","Ask three target readers what was useful or confusing and plan the next article."]}],"interview_prep":[{"question":"If AI can draft an article quickly, what value do you personally bring to the editorial process?","what_they_test":"Original insight, audience understanding, and factual accountability.","winning_framework":"Describe how you uncover the audience's real question, source primary evidence, develop a distinctive angle, and edit for clarity and voice. Show a published example and explain the judgment behind its strongest choices."},{"question":"How would you fact-check a fluent AI draft on a sensitive topic?","what_they_test":"Research discipline and misinformation awareness.","winning_framework":"Break claims into verifiable statements, trace them to primary or authoritative sources, check dates and context, and seek expert review where needed. Remove unsupported claims, disclose uncertainty, and maintain source notes."},{"question":"A stakeholder wants keyword-stuffed copy that harms reader trust. What do you do?","what_they_test":"Persuasion, editorial ethics, and balancing business goals.","winning_framework":"Clarify the conversion goal and evidence for the tactic, explain the user and brand trade-off, and offer a search-intent-aligned alternative. Propose measuring qualified engagement and conversions rather than keyword density."}]},"bba-student:student":{"role":"BBA / Business Student","level":"Student","tagline":"Become the business thinker who can turn AI-generated analysis into decisions people can execute.","adaptation_score":90,"automate_now":[{"task":"Turn lecture materials into case questions, flashcards, and concept comparisons.","free_tool":"NotebookLM","copy_paste_prompt":"Using only my uploaded course sources for [COURSE], create a concept map, 15 flashcards, and 5 mini business cases. For each answer cite the source and explain why one tempting alternative is wrong."},{"task":"Build first-pass spreadsheet formulas and scenario tables for coursework.","free_tool":"Gemini Free","copy_paste_prompt":"I am modeling [BUSINESS SCENARIO] with inputs [INPUTS]. Explain the spreadsheet structure and formulas for [OUTPUT]. Include base, optimistic, and pessimistic cases plus a sensitivity table. State assumptions clearly and include test values."},{"task":"Draft meeting agendas, survey questions, and presentation structures.","free_tool":"Gemini Free","copy_paste_prompt":"For a project about [BUSINESS QUESTION] and audience [AUDIENCE], draft a 30-minute meeting agenda, 8 neutral survey questions, and a 6-slide presentation outline. Avoid leading questions and distinguish evidence from recommendations."}],"ai_assisted":[{"task":"Conduct market and competitor analysis.","workflow":"1. You define the market, customer, and decision. 2. AI proposes research questions and a competitor matrix. 3. You collect current primary and credible secondary evidence. 4. AI helps summarize patterns. 5. You validate conclusions and explain uncertainty.","time_saved":"Saves ~3 hrs/assignment"},{"task":"Build financial models and explain business scenarios.","workflow":"1. You choose assumptions and identify source data. 2. AI helps draft formulas and model structure. 3. You test formulas and reconcile totals. 4. Run sensitivity analysis. 5. Present implications and limitations in plain language.","time_saved":"Saves ~2–4 hrs/assignment"},{"task":"Prepare persuasive business presentations.","workflow":"1. You identify the audience and desired decision. 2. AI suggests narrative structure. 3. You choose evidence and recommendation. 4. AI checks slide clarity and likely objections. 5. You rehearse and adapt to audience questions.","time_saved":"Saves ~2 hrs/presentation"}],"human_moat":[{"skill":"Commercial judgment and prioritization","why_ai_cant_replace":"Business decisions involve scarce resources, timing, organizational constraints, and consequences that cannot be solved by a generic analysis.","how_to_build":"Analyze real local businesses, interview owners, and write short decision memos with costs, risks, and trade-offs."},{"skill":"Negotiation and relationship building","why_ai_cant_replace":"Trust, incentives, conflict resolution, and long-term partnerships depend on human credibility and reading context.","how_to_build":"Join case competitions, practice stakeholder conversations, and reflect on what creates mutual value."},{"skill":"Leadership and execution","why_ai_cant_replace":"Plans only create value when people align, responsibilities are clear, and obstacles are handled in real time.","how_to_build":"Lead a small student project with a timeline, owner per task, weekly check-ins, and a retrospective."}],"roadmap_30_days":[{"week":1,"theme":"Build a business research habit","action_items":["Choose one industry you want to understand deeply.","Create a competitor matrix using current public evidence.","Write five customer questions that test a real business assumption."]},{"week":2,"theme":"Get fluent with business numbers","action_items":["Build a simple revenue, cost, and break-even spreadsheet.","Test formulas using three scenarios and sensitivity analysis.","Explain the model assumptions and limitations in one page."]},{"week":3,"theme":"Practice decision-making","action_items":["Select a real business problem and define the decision owner.","Write a recommendation with evidence, cost, risk, and alternatives.","Present the recommendation to a peer and handle objections."]},{"week":4,"theme":"Show you can execute","action_items":["Lead a small project or campus initiative with measurable outcomes.","Create a short portfolio case study with your analysis and decisions.","Ask a business owner, lecturer, or mentor for targeted feedback."]}],"interview_prep":[{"question":"AI produced a market-entry recommendation. What would you need before presenting it to leadership?","what_they_test":"Commercial judgment, research quality, and decision framing.","winning_framework":"Validate market size and customer evidence, test assumptions and competitors, quantify costs and risks, and compare alternatives. Present a recommendation with confidence levels, a pilot, decision gates, and metrics."},{"question":"Two stakeholders disagree on priorities and both have convincing AI analyses. How do you resolve it?","what_they_test":"Negotiation, alignment, and structured decision-making.","winning_framework":"Agree on the shared objective and constraints, expose assumptions, and compare options against transparent criteria. Facilitate trade-offs, assign owners, and use a time-boxed experiment when evidence is inconclusive."},{"question":"How do you know an AI-generated spreadsheet is safe to use for a business decision?","what_they_test":"Numeracy, controls, and critical verification.","winning_framework":"Check formula logic and units, reconcile totals to source data, test boundary cases, and independently reproduce key outputs. Run sensitivities, document assumptions, and clearly label limitations before recommending action."}]},"digital-marketer:entry-level":{"role":"Digital Marketer","level":"Entry-Level","tagline":"Automate campaign busywork while you own customer insight, creative strategy, and measurable growth.","adaptation_score":91,"automate_now":[{"task":"Generate keyword clusters and search-intent hypotheses from a product brief.","free_tool":"Gemini Free","copy_paste_prompt":"For [PRODUCT] serving [AUDIENCE], generate keyword clusters by informational, comparison, and purchase intent. For each cluster suggest a content angle and what search-result evidence to inspect. Label these as hypotheses until validated in live keyword tools."},{"task":"Draft channel-specific caption variations and campaign naming conventions.","free_tool":"Gemini Free","copy_paste_prompt":"Create 8 ad/social copy variations for [OFFER] targeting [AUDIENCE] on [CHANNEL]. Use tone [BRAND VOICE], one clear CTA, and no unsupported performance claims. Label each variation by angle and suggest a simple A/B test hypothesis."},{"task":"Summarize campaign metrics and flag unusual movements from exported reports.","free_tool":"Google Sheets","copy_paste_prompt":"Using this anonymized campaign table [PASTE AGGREGATED METRICS], calculate CTR, CPC, conversion rate, and CPA where possible. Flag missing denominators and unusual changes. Separate measured facts from possible explanations and list the next checks before changing budget."}],"ai_assisted":[{"task":"Plan and optimize multi-channel campaigns.","workflow":"1. You define audience, offer, budget, and success metric. 2. AI drafts channel hypotheses and creative angles. 3. You validate audience and landing-page fit. 4. Launch controlled tests. 5. Interpret results before reallocating budget.","time_saved":"Saves ~3 hrs/week"},{"task":"Improve landing-page and funnel performance.","workflow":"1. You inspect analytics and user feedback. 2. AI groups friction hypotheses. 3. You prioritize by impact and effort. 4. Test one change at a time. 5. Evaluate conversion quality, not clicks alone.","time_saved":"Saves ~2 hrs/experiment"},{"task":"Build reporting that leads to decisions.","workflow":"1. You agree on metric definitions and attribution caveats. 2. AI drafts a report from aggregated exports. 3. You investigate anomalies and segment quality. 4. Add a recommendation with confidence level. 5. Review outcomes with stakeholders.","time_saved":"Saves ~2 hrs/report"}],"human_moat":[{"skill":"Customer empathy and positioning","why_ai_cant_replace":"Understanding why a specific customer chooses, hesitates, or churns requires listening to real people and interpreting their context.","how_to_build":"Conduct customer interviews, read support conversations with permission, and write positioning from actual language customers use."},{"skill":"Experiment design and causal reasoning","why_ai_cant_replace":"A dashboard correlation is not proof that a campaign caused growth; marketers must design fair tests and account for confounders.","how_to_build":"Learn A/B testing basics, define one primary metric before each test, and document sample limits and alternative explanations."},{"skill":"Creative strategy and brand trust","why_ai_cant_replace":"A brand needs a coherent promise, culturally appropriate storytelling, and ethical claims that earn long-term customer trust.","how_to_build":"Build a brand message guide, study audience feedback, and review every claim against product evidence and platform policies."}],"roadmap_30_days":[{"week":1,"theme":"Understand one real audience","action_items":["Choose a product category and define one priority customer segment.","Collect 10 real customer questions or reviews from public sources.","Write a positioning statement based on observed needs, not assumptions."]},{"week":2,"theme":"Build a measurable campaign","action_items":["Set one campaign objective and define its primary metric.","Create three creative angles and matching landing-page messages.","Build a tracking sheet with metric definitions and a test log."]},{"week":3,"theme":"Run and interpret a test","action_items":["Launch or simulate a small controlled campaign test within your available budget.","Review results by segment and check data quality before drawing conclusions.","Write a one-page report separating facts, hypotheses, and next actions."]},{"week":4,"theme":"Create a growth portfolio case","action_items":["Document the audience insight, campaign hypothesis, creative, and metrics.","Show what changed after evidence and what you would test next.","Ask a business owner or marketer to critique the strategy and measurement."]}],"interview_prep":[{"question":"AI suggests increasing ad spend because clicks rose. What do you check before approving?","what_they_test":"Measurement literacy, causal reasoning, and commercial focus.","winning_framework":"Check conversion quality, attribution windows, spend, CPA/ROAS, audience mix, and tracking integrity. Compare against a baseline or controlled test and avoid reallocating budget on clicks alone."},{"question":"How would you create a campaign that is differentiated when competitors use the same generative tools?","what_they_test":"Customer insight, positioning, and creative strategy.","winning_framework":"Start from real customer language and unmet needs, not prompt variations. Build a defensible positioning hypothesis, distinctive proof and voice, then test creative concepts against qualified outcomes and brand trust."},{"question":"A campaign performs well but uses a misleading AI-generated claim. What is your next step?","what_they_test":"Ethics, compliance awareness, and accountability.","winning_framework":"Pause or correct the claim, verify substantiation and applicable platform rules, and inform stakeholders. Replace it with evidence-backed messaging and establish a review checklist so performance incentives do not override trust."}]}};
  const STORAGE_ROADMAPS = 'rpm_saved_roadmaps';
  const STORAGE_PROGRESS = 'rpm_checklist_progress';
  const DEFAULT_ROADMAP = {"role":"Computer Science Student","level":"Student","tagline":"Turn your CS fundamentals into the judgment, systems thinking, and shipping ability that make AI your multiplier.","adaptation_score":92,"automate_now":[{"task":"Generate first-pass explanations and test cases for programming assignments before you solve them.","free_tool":"Gemini Free","copy_paste_prompt":"I am studying [TOPIC] in [COURSE]. Explain the core idea using a small [LANGUAGE] example, then create 5 edge-case tests for this problem: [PROBLEM]. Do not give me the final solution immediately; ask me to predict the output first."},{"task":"Convert lecture slides and technical papers into searchable study notes and revision questions.","free_tool":"NotebookLM","copy_paste_prompt":"Using only the sources I provided about [SUBJECT], create concise notes with definitions, assumptions, examples, and 12 exam-style questions. Cite the source passage for each answer and flag anything the sources do not explain."},{"task":"Draft README files, docstrings, and issue templates for personal coding projects.","free_tool":"Gemini Free","copy_paste_prompt":"Act as a technical documentation assistant. Review this project description and code context: [PROJECT]. Draft a beginner-friendly README with setup, architecture, usage, limitations, and 3 realistic example commands. Never invent features that are not described."}],"ai_assisted":[{"task":"Build and debug projects while retaining ownership of architecture and correctness.","workflow":"1. You define requirements and constraints. 2. Ask AI for two architecture options and trade-offs. 3. Implement one small slice yourself. 4. Ask AI to review the diff and propose tests. 5. Run tests and make the final engineering decision.","time_saved":"Saves ~3–5 hrs/week"},{"task":"Learn unfamiliar algorithms and frameworks through guided practice.","workflow":"1. Attempt the concept from memory. 2. Ask AI for a visual explanation and one worked example. 3. Solve a similar problem without help. 4. Ask AI to critique complexity and edge cases. 5. Record the lesson in your own words.","time_saved":"Saves ~2–3 hrs/week"},{"task":"Improve code quality through test design and review.","workflow":"1. Write the initial implementation. 2. Ask AI to identify boundary cases and likely failure modes. 3. Add tests yourself. 4. Use static analysis and execution to verify. 5. Reject suggestions that conflict with requirements.","time_saved":"Saves ~2 hrs/week"}],"human_moat":[{"skill":"Problem framing and systems design","why_ai_cant_replace":"A useful engineer decides which problem matters, balances reliability, cost, privacy, and maintainability, and owns consequences in a real environment.","how_to_build":"Ship one end-to-end project each month. Write a one-page requirements and trade-off document before coding, then publish a postmortem."},{"skill":"Debugging under uncertainty","why_ai_cant_replace":"Production failures combine incomplete logs, hidden state, user behavior, and competing hypotheses; accountability requires evidence-led diagnosis.","how_to_build":"Practice reproducing bugs, forming falsifiable hypotheses, reading logs, and writing regression tests. Keep a debugging journal."},{"skill":"Technical communication and collaboration","why_ai_cant_replace":"Teams need people who can negotiate requirements, explain trade-offs, mentor peers, and coordinate work across different incentives.","how_to_build":"Present project demos, review classmates' code respectfully, and write short architecture decision records."}],"roadmap_30_days":[{"week":1,"theme":"Build a reliable AI-assisted study loop","action_items":["Choose one core subject and create a source-grounded NotebookLM notebook.","Use AI to generate edge cases for 3 problems, then solve them independently.","Create a weekly learning log that records mistakes and concepts you can explain without AI."]},{"week":2,"theme":"Ship one small software project","action_items":["Write requirements and acceptance criteria for a small tool you will actually use.","Implement the core feature and commit working increments to GitHub.","Add input validation, error handling, and at least 10 meaningful tests."]},{"week":3,"theme":"Practice engineering judgment","action_items":["Ask AI to critique your architecture and document which suggestions you reject and why.","Profile one slow or memory-heavy part of your project and improve it.","Ask a peer to use the project and record confusing moments."]},{"week":4,"theme":"Make your work legible","action_items":["Publish a README with screenshots, setup steps, tests, and known limitations.","Record a 3-minute demo explaining one difficult engineering decision.","Write a retrospective and select the next project based on a real user problem."]}]};
  const escapeHTML = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function readStore(key, fallback) {
    try { const value = JSON.parse(localStorage.getItem(key) || 'null'); return value == null ? fallback : value; }
    catch (error) { return fallback; }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { showError('Your browser storage is full or unavailable. The current roadmap still works for this session.'); return false; }
  }
  function roadmapKey(role, level) { return String(role).trim().toLowerCase() + '|' + String(level).trim().toLowerCase(); }
  function progressFor(data) {
    const all = readStore(STORAGE_PROGRESS, {});
    if (!data || !Array.isArray(data.roadmap_30_days) || !all || typeof all !== 'object' || Array.isArray(all)) return [];
    const saved = all[roadmapKey(data.role, data.level)];
    if (!Array.isArray(saved)) return [];
    const validKeys = new Set();
    data.roadmap_30_days.forEach(week => week.action_items.forEach((item, index) => validKeys.add(week.week + '-' + index)));
    return Array.from(new Set(saved.filter(key => typeof key === 'string' && validKeys.has(key))));
  }
  function persistProgress() {
    if (!state.roadmap) return;
    const stored = readStore(STORAGE_PROGRESS, {});
    const all = stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
    all[roadmapKey(state.roadmap.role, state.roadmap.level)] = Array.from(state.checks);
    writeStore(STORAGE_PROGRESS, all);
    updateHub();
  }
  function savedRoadmaps() {
    const items = readStore(STORAGE_ROADMAPS, []);
    return Array.isArray(items) ? items.filter(item => item && item.data && item.role && item.level) : [];
  }
  function saveRoadmap(data) {
    if (!data || !data.role || !data.level) return;
    const items = savedRoadmaps();
    const key = roadmapKey(data.role, data.level);
    const index = items.findIndex(item => roadmapKey(item.role, item.level) === key);
    const record = { role: data.role, level: data.level, score: data.adaptation_score, data: data, savedAt: Date.now() };
    if (index >= 0) items[index] = record; else items.unshift(record);
    writeStore(STORAGE_ROADMAPS, items);
    updateHub();
  }
  function roadmapTaskCount(data) {
    return (data && Array.isArray(data.roadmap_30_days) ? data.roadmap_30_days.reduce((sum, week) => sum + (Array.isArray(week.action_items) ? week.action_items.length : 0), 0) : 12) || 12;
  }
  function updateHub() {
    const items = savedRoadmaps();
    const count = items.length;
    const countEl = $('#hub-count'); if (countEl) countEl.textContent = count;
    const listCount = $('#hub-list-count'); if (listCount) listCount.textContent = count + ' SAVED';
    const storedProgress = readStore(STORAGE_PROGRESS, {});
    const progress = storedProgress && typeof storedProgress === 'object' && !Array.isArray(storedProgress) ? storedProgress : {};
    let completed = 0, total = 0;
    items.forEach(item => {
      const n = roadmapTaskCount(item.data);
      total += n;
      const checked = Array.isArray(progress[roadmapKey(item.role, item.level)]) ? progress[roadmapKey(item.role, item.level)] : [];
      completed += Math.min(checked.length, n);
    });
    const percent = total ? Math.round(completed / total * 100) : 0;
    const rank = percent >= 90 ? 'REPLACE-PROOF PRO' : percent >= 60 ? 'AI COPILOT' : percent >= 25 ? 'AI ADAPTER' : 'AI CURIOUS';
    if ($('#hub-progress-count')) $('#hub-progress-count').textContent = completed + ' / ' + total + ' TASKS';
    if ($('#hub-progress-percent')) $('#hub-progress-percent').textContent = percent + '%';
    if ($('#hub-progress-fill')) $('#hub-progress-fill').style.width = percent + '%';
    if ($('#hub-rank')) $('#hub-rank').textContent = rank;
    const list = $('#hub-roadmaps-list');
    if (!list) return;
    if (!count) {
      list.innerHTML = '<div class="hub-empty"><strong>YOUR HUB IS READY.</strong><p>View a roadmap to save it here automatically. Your progress stays on this device.</p></div>';
      return;
    }
    list.innerHTML = items.map((item, index) => {
      const n = roadmapTaskCount(item.data);
      const checked = Array.isArray(progress[roadmapKey(item.role, item.level)]) ? progress[roadmapKey(item.role, item.level)].length : 0;
      const pct = Math.round(Math.min(checked, n) / n * 100);
      return '<article class="hub-roadmap-card"><div class="hub-card-top"><h4>' + escapeHTML(item.role) + '</h4><button class="hub-delete-btn" type="button" data-hub-delete="' + index + '" aria-label="Delete ' + escapeHTML(item.role) + '">🗑</button></div><div class="hub-card-meta"><span>' + escapeHTML(item.level) + '</span><strong>' + escapeHTML(item.score) + '/100</strong></div><div class="hub-mini-track"><i style="width:' + pct + '%"></i></div><div class="hub-mini-meta"><span>' + Math.min(checked, n) + '/' + n + ' TASKS</span><button type="button" class="hub-open-btn" data-hub-open="' + index + '">OPEN →</button></div></article>';
    }).join('');
  }
  function openHub() {
    updateHub();
    $('#hub-backdrop').hidden = false;
    $('#hub-drawer').hidden = false;
    $('#hub-drawer').setAttribute('aria-hidden', 'false');
    document.body.classList.add('hub-open');
  }
  function closeHub() {
    $('#hub-backdrop').hidden = true;
    $('#hub-drawer').hidden = true;
    $('#hub-drawer').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('hub-open');
  }
  function toggleCompare(show) {
    state.compareView = show;
    $('#compare-section').hidden = !show;
    $('#hero').hidden = show;
    $('#results').hidden = show || !state.roadmap;
    $('#resume-view').hidden = true;
    $('.how-it-works').hidden = show;
    $('#nav-roadmap').classList.toggle('active', !show);
    $('#nav-resume').classList.remove('active');
    $('#compare-toggle').classList.toggle('active', show);
    $('#loading-panel').hidden = true;
    $('#compare-toggle').classList.toggle('is-active', show);
    $('#nav-resume').classList.remove('active');
    if (show) {
      populateCareerPickers();
      $('#compare-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      $('#hero').hidden = false;
      if (state.roadmap) $('#results').hidden = false;
      $('#hero').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  function roleOptions() {
    const options = Object.keys(PRESEEDED_ROADMAPS).map(key => PRESEEDED_ROADMAPS[key]);
    const saved = savedRoadmaps().map(item => item.data).filter(Boolean);
    const all = options.concat(saved);
    const unique = [];
    all.forEach(item => { if (!unique.some(x => roadmapKey(x.role, x.level) === roadmapKey(item.role, item.level))) unique.push(item); });
    return unique;
  }
  function populateCareerPickers() {
    const options = roleOptions();
    ['a','b'].forEach((side, index) => {
      const select = $('#career-' + side + '-select');
      const current = select.value;
      select.innerHTML = options.map(item => '<option value="' + escapeHTML(roadmapKey(item.role, item.level)) + '">' + escapeHTML(item.role) + ' · ' + escapeHTML(item.level) + '</option>').join('');
      if (current && options.some(item => roadmapKey(item.role, item.level) === current)) select.value = current;
      else if (options[index]) select.value = roadmapKey(options[index].role, options[index].level);
      const selected = options.find(item => roadmapKey(item.role, item.level) === select.value);
      if (selected) $('#career-' + side + '-level').value = selected.level;
    });
  }
  function findLocalRoadmap(role, level) {
    const normalizedRole = String(role).trim().toLowerCase();
    const aliases = {
      'bba student': 'BBA / Business Student',
      'bba-student': 'BBA / Business Student',
      'cs student': 'Computer Science Student',
      'computer-science-student': 'Computer Science Student'
    };
    const canonicalRole = aliases[normalizedRole] || role;
    const key = roadmapKey(canonicalRole, level);
    const seed = Object.keys(PRESEEDED_ROADMAPS).map(k => PRESEEDED_ROADMAPS[k]).find(item => roadmapKey(item.role, item.level) === key);
    if (seed) return seed;
    const saved = savedRoadmaps().find(item => roadmapKey(item.role, item.level) === key);
    return saved && saved.data ? saved.data : null;
  }
  async function resolveCompareRoadmap(side, signal) {
    const custom = $('#career-' + side + '-custom').value.trim();
    const select = $('#career-' + side + '-select');
    const selectedKey = select.value.split('|');
    const selected = roleOptions().find(item => roadmapKey(item.role, item.level) === select.value);
    const role = custom || (selected ? selected.role : selectedKey[0]);
    const level = $('#career-' + side + '-level').value || (selected ? selected.level : 'Student');
    const local = findLocalRoadmap(role, level) || Object.keys(PRESEEDED_ROADMAPS).map(key => PRESEEDED_ROADMAPS[key]).find(item => item.role.toLowerCase() === role.toLowerCase());
    if (local) { saveRoadmap(local); return local; }
    const response = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify({ mode: 'roadmap', role: role, level: level, lang: window.rpmLanguage ? window.rpmLanguage() : 'en' }), signal: signal });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not load ' + role + '.');
    saveRoadmap(result.data);
    return result.data;
  }
  function compareCard(data, side) {
    const color = side === 'a' ? 'career-a' : 'career-b';
    return '<article class="compare-column ' + color + '"><div class="compare-column-head"><span>CAREER ' + side.toUpperCase() + '</span><h3>' + escapeHTML(data.role) + '</h3><b>' + escapeHTML(data.level) + '</b></div><h4>AUTOMATE NOW</h4>' + data.automate_now.map(item => '<div class="compare-item"><strong>' + escapeHTML(item.free_tool) + '</strong><p>' + escapeHTML(item.task) + '</p></div>').join('') + '<h4>HUMAN-ONLY MOAT</h4>' + data.human_moat.slice(0,3).map(item => '<div class="compare-moat"><strong>' + escapeHTML(item.skill) + '</strong><p>' + escapeHTML(item.why_ai_cant_replace) + '</p></div>').join('') + '</article>';
  }
  function renderComparison(a, b) {
    const scoreA = Number(a.adaptation_score) || 0, scoreB = Number(b.adaptation_score) || 0;
    const winner = scoreA === scoreB ? 'TIE GAME' : scoreA > scoreB ? a.role : b.role;
    const skillA = a.human_moat[0] && a.human_moat[0].skill || 'your strongest human skill';
    const skillB = b.human_moat[0] && b.human_moat[0].skill || 'your strongest human skill';
    const verdict = scoreA === scoreB
      ? 'Both paths show the same AI-leverage score, so compare the day-to-day work and the skills you most want to build. Choose ' + a.role + ' for ' + skillA.toLowerCase() + ', or ' + b.role + ' for ' + skillB.toLowerCase() + '.'
      : 'Choose ' + (scoreA > scoreB ? a.role : b.role) + ' if you want higher immediate AI automation leverage. Choose ' + (scoreA > scoreB ? b.role : a.role) + ' if you thrive on ' + (scoreA > scoreB ? skillB : skillA).toLowerCase() + '.';
    $('#compare-results').innerHTML = '<section class="score-battle"><div class="battle-title"><span>HEAD-TO-HEAD SCORE BATTLE</span><h3>' + escapeHTML(winner) + (scoreA === scoreB ? '' : ' · HIGHER AI LEVERAGE 🏆') + '</h3></div><div class="battle-scores"><div class="battle-score"><div><strong>' + scoreA + '</strong><span>' + escapeHTML(a.role) + '</span></div><div class="battle-track"><i class="battle-a-fill" style="width:' + scoreA + '%"></i></div></div><div class="battle-score"><div><strong>' + scoreB + '</strong><span>' + escapeHTML(b.role) + '</span></div><div class="battle-track"><i class="battle-b-fill" style="width:' + scoreB + '%"></i></div></div></div></section><div class="compare-columns">' + compareCard(a,'a') + compareCard(b,'b') + '</div><section class="compare-verdict"><span>THE QUICK CAREER VERDICT</span><p>' + escapeHTML(verdict) + '</p></section>';
    $('#compare-results').hidden = false;
  }
  async function runComparison(syncUrl) {
    if (state.comparing) return;
    const button = $('#compare-run');
    const error = $('#compare-error');
    error.hidden = true; error.textContent = '';
    state.comparing = true;
    button.disabled = true; button.textContent = 'MATCHING CAREERS…';
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);
    try {
      const results = await Promise.all([resolveCompareRoadmap('a', controller.signal), resolveCompareRoadmap('b', controller.signal)]);
      renderComparison(results[0], results[1]);
      if (syncUrl !== false) {
        const url = new URL(window.location.href);
        url.search = '';
        url.searchParams.set('compare', results[0].role + '_vs_' + results[1].role);
        window.history.replaceState({}, '', url);
      }
      updateHub();
    } catch (err) {
      error.textContent = err && err.name === 'AbortError' ? 'Comparison timed out after 20 seconds. Please try again.' : err && err.message || 'Unable to compare these careers right now.';
      error.hidden = false;
    } finally {
      clearTimeout(timeoutId);
      state.comparing = false;
      button.disabled = false; button.textContent = 'COMPARE NOW ⚔️';
    }
  }

  function showError(message) {
    const el = $('#form-error');
    if (el) { el.textContent = message || ''; el.hidden = !message; }
  }
  function selectLevel(level) {
    state.level = level;
    const select = $('#level-select');
    if (select) select.value = level;
  }
  function setLoading(loading) {
    state.loading = loading;
    const button = $('#generate-btn');
    if (!button) return;
    button.disabled = loading;
    button.textContent = loading ? 'BUILDING YOUR ROADMAP...' : 'BUILD MY ROADMAP →';
  }
  function taskCard(item, index, kind) {
    if (kind === 'automate') return '<article class="task-card"><div class="task-number">TASK 0' + (index + 1) + '</div><h4>' + escapeHTML(item.task) + '</h4><span class="tool-pill">✦ ' + escapeHTML(item.free_tool) + '</span><div class="prompt-label">COPY-PASTE PROMPT</div><pre class="prompt-box">' + escapeHTML(item.copy_paste_prompt) + '</pre><button class="copy-btn" type="button" data-copy="' + index + '">COPY PROMPT ↗</button></article>';
    if (kind === 'assist') return '<article class="task-card"><div class="task-number">WORKFLOW 0' + (index + 1) + '</div><h4>' + escapeHTML(item.task) + '</h4><p class="workflow-copy">' + escapeHTML(item.workflow) + '</p><span class="time-pill">◷ ' + escapeHTML(item.time_saved) + '</span></article>';
    return '<article class="task-card"><div class="task-number">YOUR EDGE 0' + (index + 1) + '</div><h4>' + escapeHTML(item.skill) + '</h4><p class="why-copy">' + escapeHTML(item.why_ai_cant_replace) + '</p><div class="build-label">HOW TO BUILD IT</div><p class="workflow-copy">' + escapeHTML(item.how_to_build) + '</p></article>';
  }
  function updateProgress() {
    const count = state.checks.size;
    const total = state.roadmap ? roadmapTaskCount(state.roadmap) : 12;
    $('#progress-count').textContent = count + ' / ' + total + ' TASKS COMPLETED';
    $('#progress-percent').textContent = Math.round(count / total * 100) + '%';
    $('#progress-fill').style.width = (count / total * 100) + '%';
    updateHub();
  }
  function renderWeeks(weeks) {
    $('#weeks-grid').innerHTML = weeks.map(week => '<article class="week-card"><div class="week-top"><span>WEEK 0' + week.week + '</span><i>0' + week.week + '</i></div><h3>' + escapeHTML(week.theme) + '</h3>' + week.action_items.map((task, index) => {
      const key = week.week + '-' + index;
      return '<label class="check-row"><input type="checkbox" data-task="' + key + '"' + (state.checks.has(key) ? ' checked' : '') + '><span class="custom-check"></span><span class="check-text">' + escapeHTML(task) + '</span></label>';
    }).join('') + '</article>').join('');
    updateProgress();
  }
  function setBucket(bucket) {
    state.bucket = bucket;
    const activeClass = { automate: 'active-mint', assist: 'active-blue', human: 'active-pink' };
    $$('[data-bucket]').forEach(button => {
      button.classList.remove('active-mint', 'active-blue', 'active-pink');
      if (button.dataset.bucket === bucket) button.classList.add(activeClass[bucket]);
      button.setAttribute('aria-pressed', button.dataset.bucket === bucket ? 'true' : 'false');
    });
    ['automate','assist','human'].forEach(name => {
      const panel = $('#bucket-' + name);
      panel.classList.toggle('show-mobile', name === bucket);
    });
  }
  function renderRoadmap(data, source) {
    if (!data || !Array.isArray(data.automate_now) || !Array.isArray(data.ai_assisted) || !Array.isArray(data.human_moat) || !Array.isArray(data.roadmap_30_days)) throw new Error('The roadmap data is incomplete.');
    state.roadmap = data;
    state.checks = new Set(progressFor(data));
    $('#result-role').textContent = data.role;
    $('#result-role').dataset.role = data.role;
    $('#result-level').textContent = data.level;
    $('#result-level').dataset.level = data.level;
    $('#result-tagline').textContent = data.tagline;
    $('#result-score').textContent = data.adaptation_score;
    $('#result-source').textContent = source === 'static' ? '⚡ INSTANT PRESEEDED ROADMAP' : source === 'cache' ? '⚡ CACHED' : '✨ FRESHLY GENERATED';
    $('#automate-list').innerHTML = data.automate_now.map((item, i) => taskCard(item, i, 'automate')).join('');
    $('#assist-list').innerHTML = data.ai_assisted.map((item, i) => taskCard(item, i, 'assist')).join('');
    $('#human-list').innerHTML = data.human_moat.map((item, i) => taskCard(item, i, 'human')).join('');
    renderWeeks(data.roadmap_30_days);
    $('#card-level').textContent = data.level;
    $('#card-role').textContent = data.role;
    $('#card-tagline').textContent = data.tagline;
    $('#card-score').textContent = data.adaptation_score;
    $('#card-automate').textContent = data.automate_now[0].task;
    $('#card-human').textContent = data.human_moat[0].skill;
    $('#top-moat-skill').textContent = data.human_moat[0].skill + ' — ' + data.human_moat[0].why_ai_cant_replace;
    $('#results').hidden = false;
    $('#loading-panel').hidden = true;
    setBucket('automate');
    $('#export-error').textContent = '';
    saveRoadmap(data);
    const interviewList = $('#interview-list');
    const seededRole = Object.values(PRESEEDED_ROADMAPS).find(item => item.role.toLowerCase() === String(data.role).toLowerCase());
    const interviewPrep = Array.isArray(data.interview_prep) ? data.interview_prep : seededRole && seededRole.interview_prep || [
      { question: 'How would you use AI in this role while staying accountable for the final result?', what_they_test: 'Judgment, verification, and clear ownership.', winning_framework: 'Describe the goal and constraints, explain where AI helps, verify the result against evidence, and share the decision and measurable outcome you owned.' },
      { question: 'Tell us about a time you handled a difficult or ambiguous problem.', what_they_test: 'Problem framing, communication, and adaptability.', winning_framework: 'Use a concise STAR example: context, your specific responsibility, the steps and trade-offs you considered, the outcome, and what you learned.' },
      { question: 'What can you contribute that an AI-generated deliverable cannot?', what_they_test: 'Role-specific value, collaboration, and accountability.', winning_framework: 'Give a concrete example of understanding people or business context, making a reasoned choice, verifying impact, and taking responsibility for the result.' }
    ];
    data.interview_prep = interviewPrep;
    if (interviewList) {
      interviewList.innerHTML = interviewPrep.map((item, index) => '<details class="interview-card"><summary><span>' + (window.rpmLanguage && window.rpmLanguage() === 'bn' ? 'প্রশ্ন ' : 'Q') + (index + 1) + '</span> · ' + escapeHTML(item.question) + '</summary><p class="interview-test"><b>WHAT RECRUITERS ARE TESTING:</b> ' + escapeHTML(item.what_they_test) + '</p><div class="interview-framework"><b>WINNING ANSWER FRAMEWORK</b><p>' + escapeHTML(item.winning_framework) + '</p><button data-fw="' + index + '">COPY FRAMEWORK</button></div></details>').join('');
      interviewList._items = interviewPrep;
    }
    document.dispatchEvent(new Event('roadmap:rendered'));
  }
  function syncRoadmapUrl(data) {
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set('role', data.role);
    url.searchParams.set('level', data.level);
    window.history.replaceState({}, '', url);
  }
  async function generate(roleOverride, levelOverride, syncUrl) {
    if (isGenerating) return;
    const roleInput = $('#role');
    const role = String(roleOverride == null ? roleInput.value : roleOverride).trim();
    const level = levelOverride || state.level;
    showError('');
    if (role.length < 2 || role.length > 60) { showError('Enter a valid job title or academic major (2–60 characters).'); return; }
    // Resolve local/pre-seeded roadmaps synchronously: no network and no loading UI.
    const local = findLocalRoadmap(role, level) || Object.keys(PRESEEDED_ROADMAPS).map(key => PRESEEDED_ROADMAPS[key]).find(item => item.role.toLowerCase() === role.toLowerCase());
    if (local) {
      roleInput.value = local.role;
      selectLevel(local.level);
      if (syncUrl !== false) syncRoadmapUrl(local);
      renderRoadmap(local, Object.values(PRESEEDED_ROADMAPS).includes(local) || PRESEEDED_ROADMAPS[Object.keys(PRESEEDED_ROADMAPS).find(key => PRESEEDED_ROADMAPS[key] === local)] ? 'static' : 'cache');
      return;
    }
    isGenerating = true;
    setLoading(true);
    $('#loading-panel').hidden = false;
    $('#loading-copy').textContent = loadingCopy[0];
    loadingCopyIndex = 0;
    if (loadingInterval) clearInterval(loadingInterval);
    loadingInterval = setInterval(() => {
      loadingCopyIndex = (loadingCopyIndex + 1) % loadingCopy.length;
      const copy = $('#loading-copy'); if (copy) copy.textContent = loadingCopy[loadingCopyIndex];
    }, 1400);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);
    try {
      selectLevel(level);
      roleInput.value = role;
        const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ mode: 'roadmap', role: role, level: level, lang: window.rpmLanguage ? window.rpmLanguage() : 'en' }),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not build this roadmap. Please try again.');
      if (syncUrl !== false) syncRoadmapUrl(result.data);
      renderRoadmap(result.data, result.source || 'ai');
    } catch (error) {
      showError(error && error.name === 'AbortError' ? 'Request timed out after 20 seconds. Please try again.' : (error && error.message ? error.message : 'Network error. Your currently displayed roadmap is still available.'));
      $('#loading-panel').hidden = true;
    } finally {
      clearTimeout(timeoutId);
      if (loadingInterval) { clearInterval(loadingInterval); loadingInterval = null; }
      isGenerating = false;
      setLoading(false);
    }
  }
  async function copyPrompt(button) {
    const item = state.roadmap && state.roadmap.automate_now[Number(button.dataset.copy)];
    if (!item) return;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(item.copy_paste_prompt);
      else {
        const field = document.createElement('textarea');
        field.value = item.copy_paste_prompt;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed'; field.style.opacity = '0';
        document.body.appendChild(field); field.select();
        const ok = document.execCommand('copy'); field.remove();
        if (!ok) throw new Error('Clipboard unavailable');
      }
      const original = button.textContent;
      button.textContent = 'COPIED! ✓';
      button.classList.add('copied');
      window.setTimeout(() => { button.textContent = original; button.classList.remove('copied'); }, 1800);
    } catch (error) {
      showError('Clipboard access was blocked. Select the prompt text and copy it manually.');
    }
  }
  async function downloadScorecard() {
    const button = $('#download-card');
    const error = $('#export-error');
    if (!state.roadmap) { error.textContent = 'Load a roadmap before exporting.'; return; }
    button.disabled = true; button.textContent = 'PREPARING YOUR PNG…'; error.textContent = '';
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 630;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas is unavailable.');
      const roundedRect = (x, y, width, height, radius, fill, stroke) => {
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x, y, width, height, radius);
        } else {
          ctx.moveTo(x + radius, y);
          ctx.lineTo(x + width - radius, y);
          ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
          ctx.lineTo(x + width, y + height - radius);
          ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
          ctx.lineTo(x + radius, y + height);
          ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
          ctx.lineTo(x, y + radius);
          ctx.quadraticCurveTo(x, y, x + radius, y);
        }
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
      };
      const fitText = (text, x, y, maxWidth, font) => {
        ctx.font = font;
        const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
        const characters = segmenter ? Array.from(segmenter.segment(String(text)), part => part.segment) : Array.from(String(text));
        let value = characters.join('');
        while (characters.length && ctx.measureText(value).width > maxWidth) {
          characters.pop();
          value = characters.join('') + '…';
        }
        ctx.fillText(value, x, y, maxWidth);
      };
      const personalized = !$('#personalized-badge').hidden;
      const scoreValue = $('#result-score').textContent.trim() || String(state.roadmap.adaptation_score);
      ctx.fillStyle = '#FAFAFA';
      ctx.fillRect(0, 0, 1200, 630);
      roundedRect(24, 24, 1152, 582, 18, '#FFFFFF', '#E4E4E7');
      ctx.fillStyle = '#09090B';
      ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Replace-Proof Me', 64, 72);
      roundedRect(250, 48, 54, 27, 6, '#F4F4F5', '#E4E4E7');
      ctx.fillStyle = '#71717A';
      ctx.font = '500 12px "JetBrains Mono", monospace';
      ctx.fillText('v2.0', 261, 66);
      ctx.textAlign = 'right';
      ctx.fillText('CAREER ADAPTATION  /  30-DAY PLAN', 1136, 65);
      ctx.textAlign = 'left';
      ctx.strokeStyle = '#E4E4E7';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(64, 96);
      ctx.lineTo(1136, 96);
      ctx.stroke();
      roundedRect(64, 124, 180, 30, 7, '#EEF2FF', '#C7D2FE');
      ctx.fillStyle = '#4F46E5';
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.fillText(String(state.roadmap.level).toUpperCase(), 77, 144);
      const titleFontSize = String(state.roadmap.role).length > 24 ? 48 : 62;
      fitText(state.roadmap.role, 64, 230, 770, titleFontSize + 'px "Instrument Serif", Georgia, serif');
      ctx.fillStyle = '#52525B';
      ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
      fitText(state.roadmap.tagline, 66, 270, 760, '400 20px "Plus Jakarta Sans", sans-serif');
      roundedRect(900, 118, 236, 250, 13, '#F4F4F5', '#E4E4E7');
      ctx.fillStyle = '#71717A';
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('AI-LEVERAGE SCORE', 1018, 153);
      ctx.fillStyle = '#09090B';
      ctx.font = '400 104px "Instrument Serif", Georgia, serif';
      ctx.fillText(scoreValue, 1018, 270);
      ctx.fillStyle = '#71717A';
      ctx.font = '500 15px "JetBrains Mono", monospace';
      ctx.fillText('/ 100', 1018, 299);
      if (personalized) {
        roundedRect(947, 319, 142, 29, 14, '#ECFDF5', '#A7F3D0');
        ctx.fillStyle = '#059669';
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillText('★ PERSONALIZED', 1018, 338);
      }
      ctx.textAlign = 'left';
      roundedRect(64, 334, 1072, 1, 0, '#E4E4E7');
      roundedRect(64, 388, 516, 124, 10, '#FFF1F2', '#FECDD3');
      ctx.fillStyle = '#E11D48';
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillText('AUTOMATE & DELEGATE', 84, 418);
      ctx.fillStyle = '#09090B';
      fitText(state.roadmap.automate_now[0].task, 84, 454, 472, '600 19px "Plus Jakarta Sans", sans-serif');
      roundedRect(620, 388, 516, 124, 10, '#ECFDF5', '#A7F3D0');
      ctx.fillStyle = '#059669';
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillText('TOP HUMAN MOAT', 640, 418);
      ctx.fillStyle = '#09090B';
      fitText(state.roadmap.human_moat[0].skill, 640, 454, 472, '600 19px "Plus Jakarta Sans", sans-serif');
      ctx.fillStyle = '#52525B';
      ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
      fitText(state.roadmap.human_moat[0].why_ai_cant_replace, 640, 480, 470, '400 12px "Plus Jakarta Sans", sans-serif');
      ctx.strokeStyle = '#E4E4E7';
      ctx.beginPath();
      ctx.moveTo(64, 548);
      ctx.lineTo(1136, 548);
      ctx.stroke();
      ctx.fillStyle = '#71717A';
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.fillText('BUILT FOR THE AI ERA.', 64, 575);
      ctx.textAlign = 'right';
      ctx.fillText('replace-proof-me.hatchable.site', 1136, 575);
      ctx.textAlign = 'left';
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'replace-proof-' + String(state.roadmap.role).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-scorecard.png';
      link.href = dataUrl; document.body.appendChild(link); link.click(); link.remove();
    } catch (err) {
      error.textContent = 'Could not export the PNG in this browser. Please try again.';
    } finally {
      button.disabled = false; button.textContent = '↓ DOWNLOAD PNG CARD';
    }
  }

  // All controls are wired here after the DOM is ready with standard event listeners.
  document.addEventListener('click', function (event) {
    const target = event.target && event.target.closest ? event.target : null;
    if (!target) return;
    const levelButton = target.closest('button.level-btn[data-level]');
    if (levelButton) { selectLevel(levelButton.dataset.level); return; }
    const roleChip = target.closest('button.chip[data-role]');
    if (roleChip) { generate(roleChip.dataset.role, roleChip.dataset.level || state.level); return; }
    const bucketButton = target.closest('button[data-bucket]');
    if (bucketButton) { setBucket(bucketButton.dataset.bucket); return; }
    const copyButton = target.closest('button[data-copy]');
    if (copyButton) { copyPrompt(copyButton); return; }
    if (target.closest('#new-roadmap')) {
      state.roadmap = DEFAULT_ROADMAP; state.checks.clear(); $('#role').value = '';
      renderRoadmap(DEFAULT_ROADMAP, 'static'); showError(''); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
    }
    if (target.closest('#download-card')) { downloadScorecard(); return; }
    if (target.closest('#hub-open')) { openHub(); return; }
    if (target.closest('#hub-close') || target.closest('#hub-backdrop')) { closeHub(); return; }
    if (target.closest('#hub-clear-all')) {
      if (window.confirm(window.rpmTranslate ? window.rpmTranslate('Clear all saved roadmaps and checklist progress from this device?') : 'Clear all saved roadmaps and checklist progress from this device?')) {
        try {
          localStorage.removeItem(STORAGE_ROADMAPS);
          localStorage.removeItem(STORAGE_PROGRESS);
          localStorage.removeItem('rpm_personal_scores');
          window.dispatchEvent(new Event('rpm:clear-personal-scores'));
          state.checks.clear();
          updateHub(); updateProgress();
        } catch (error) {
          showError('Could not clear browser data. Check your browser storage settings and try again.');
        }
      }
      return;
    }
    const openSaved = target.closest('[data-hub-open]');
    if (openSaved) {
      const item = savedRoadmaps()[Number(openSaved.dataset.hubOpen)];
      if (item && item.data) { closeHub(); syncRoadmapUrl(item.data); renderRoadmap(item.data, 'cache'); window.scrollTo({ top: $('#results').offsetTop - 20, behavior: 'smooth' }); }
      return;
    }
    const deleteSaved = target.closest('[data-hub-delete]');
    if (deleteSaved) {
      const items = savedRoadmaps(); const item = items[Number(deleteSaved.dataset.hubDelete)];
      if (item) {
        items.splice(Number(deleteSaved.dataset.hubDelete), 1);
        writeStore(STORAGE_ROADMAPS, items);
        const storedProgress = readStore(STORAGE_PROGRESS, {});
        const progress = storedProgress && typeof storedProgress === 'object' && !Array.isArray(storedProgress) ? storedProgress : {};
        delete progress[roadmapKey(item.role, item.level)]; writeStore(STORAGE_PROGRESS, progress);
        updateHub();
      }
      return;
    }
    if (target.closest('#compare-toggle')) { toggleCompare(!state.compareView); return; }
    if (target.closest('#compare-back')) { toggleCompare(false); return; }
    const preset = target.closest('[data-preset]');
    if (preset) {
      const presets = {
        'cs-bba': [['Computer Science Student','Student'],['BBA / Business Student','Student']],
        'designer-writer': [['Graphic Designer','Entry-Level'],['Content Writer','Entry-Level']],
        'accountant-marketer': [['Accountant','Entry-Level'],['Digital Marketer','Entry-Level']]
      };
      const pair = presets[preset.dataset.preset];
      if (pair) {
        ['a','b'].forEach((side,i) => {
          const item = findLocalRoadmap(pair[i][0],pair[i][1]);
          $('#career-' + side + '-custom').value = '';
          $('#career-' + side + '-level').value = pair[i][1];
          if (item) $('#career-' + side + '-select').value = roadmapKey(item.role,item.level);
        });
        runComparison();
      }
      return;
    }
    if (target.closest('#compare-run')) { runComparison(); return; }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.body.classList.contains('hub-open')) closeHub();
  });
  document.addEventListener('change', function (event) {
    const target = event.target;
    if (target && target.matches && target.matches('#level-select')) {
      state.level = target.value;
      return;
    }
    if (target && target.matches && target.matches('#career-a-select, #career-b-select')) {
      const side = target.id === 'career-a-select' ? 'a' : 'b';
      const chosen = roleOptions().find(item => roadmapKey(item.role, item.level) === target.value);
      if (chosen) $('#career-' + side + '-level').value = chosen.level;
      return;
    }
    if (target && target.matches && target.matches('input[data-task]')) {
      const key = target.dataset.task;
      if (target.checked) state.checks.add(key); else state.checks.delete(key);
      persistProgress();
      updateProgress();
    }
  });
  $('#roadmap-form').addEventListener('submit', function (event) {
    event.preventDefault();
    if (isGenerating) return;
    generate();
  });

  // Render a complete working demo synchronously before any network request.
  updateHub();
  populateCareerPickers();
  $('#role').value = DEFAULT_ROADMAP.role;
  selectLevel('Student');
  renderRoadmap(DEFAULT_ROADMAP, 'static');
  window.rpmLoadRoadmap = generate;
  window.rpmRunComparison = runComparison;
  window.rpmToggleCompare = toggleCompare;
});

document.addEventListener('DOMContentLoaded',function(){
const $=s=>document.querySelector(s),role=()=>$('#result-role').dataset.role||$('#result-role').textContent.trim(),level=()=>$('#result-level').dataset.level||$('#result-level').textContent.trim(),key=()=>role().toLowerCase()+'|'+level().toLowerCase();
const q=[['Do you use AI in your weekly workflow?',[['Yes',6],['Somewhat',2],['No',-4]]],['Can you negotiate with clients and handle ambiguity?',[['Yes',5],['Somewhat',2],['No',-3]]],['Do you verify outputs and take ownership of quality?',[['Yes',5],['Somewhat',1],['No',-4]]],['Do you share a public portfolio or real-world case studies?',[['Yes',5],['Somewhat',2],['No',-3]]],['Can you explain complex work as clear business outcomes?',[['Yes',4],['Somewhat',1],['No',-2]]]];
let n=0,answers=[],base=0;
const volatileScores={};
const deepLinkParams=new URLSearchParams(location.search),sharedCompare=deepLinkParams.get('compare'),sharedRole=deepLinkParams.get('role');
if(sharedCompare){
  const pair=sharedCompare.split('_vs_');
  if(pair.length===2){
    $('#compare-toggle').click();
    ['a','b'].forEach((side,index)=>{
      const name=pair[index].trim(),select=$('#career-'+side+'-select');
      const match=Array.from(select.options).find(option=>option.textContent.split(' · ')[0].trim().toLowerCase()===name.toLowerCase());
      if(match){select.value=match.value;$('#career-'+side+'-level').value=match.value.split('|').pop()}
      else{$('#career-'+side+'-custom').value=name;$('#career-'+side+'-level').value='Student'}
    });
    window.rpmRunComparison(false);
  }
}else if(sharedRole){
  const validLevels=['Student','Entry-Level','Mid-Career'];
  const requestedLevel=deepLinkParams.get('level');
  window.rpmLoadRoadmap(sharedRole,validLevels.indexOf(requestedLevel)>=0?requestedLevel:'Student',false);
}
function store(){try{const data=JSON.parse(localStorage.getItem('rpm_personal_scores')||'{}');return data&&typeof data==='object'&&!Array.isArray(data)?data:{}}catch(e){return {}}}
function score(){let v=store()[key()]||volatileScores[key()];if(!v||!Number.isInteger(v.score)||v.score<35||v.score>99)v=null;let s=v?v.score:Number($('#result-score').textContent);$('#result-score').textContent=s;$('#card-score').textContent=s;$('#personal-score-label').textContent=v?'PERSONALIZED SCORE: '+s+'/100':'';$('#personalized-badge').hidden=!v;$('#quiz-retake').hidden=!v;$('#personal-stamp').hidden=!v;const meter=$('#score-meter-fill'),bar=meter&&meter.parentElement;if(meter)meter.style.width=Math.max(0,Math.min(100,s))+'%';if(bar)bar.setAttribute('aria-valuenow',String(Math.max(0,Math.min(100,s))))}
function quiz(){let d=q[n];$('#quiz-step').textContent=(n+1)+' / 5';$('#quiz-progress-fill').style.width=(n+1)*20+'%';$('#quiz-question').textContent=d[0];$('#quiz-options').innerHTML=d[1].map((x,i)=>'<button type="button" data-answer="'+i+'"><span>'+x[0]+'</span><small> ('+(x[1]>0?'+':'')+x[1]+')</small></button>').join('');$('#quiz-back').disabled=!n;$('#quiz-next').disabled=answers[n]===undefined;$('#quiz-next').textContent=n===4?'SAVE SCORE':'NEXT →'}
function openQuiz(){quizOpener=document.activeElement;const saved=store()[key()];base=saved&&Number.isInteger(saved.base_score)?saved.base_score:Number($('#result-score').textContent)||70;n=0;answers=[];$('#quiz-modal').hidden=false;quiz();$('#quiz-options button').focus()}
$('#quiz-open').addEventListener('click',openQuiz);
$('#quiz-retake').addEventListener('click',openQuiz);
let quizOpener=null;
function closeQuiz(){ $('#quiz-modal').hidden=true;if(quizOpener&&quizOpener.isConnected)quizOpener.focus() }
$('#quiz-modal').addEventListener('click',e=>{if(e.target.closest('[data-qclose]')){closeQuiz();return}let b=e.target.closest('[data-answer]');if(b){answers[n]=+b.dataset.answer;quiz();$('#quiz-next').focus()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#quiz-modal').hidden)closeQuiz()});
$('#quiz-back').addEventListener('click',()=>{if(n){n--;quiz()}});
$('#quiz-next').addEventListener('click',()=>{if(answers[n]===undefined)return;if(n<4){n++;quiz();$('#quiz-options button').focus()}else{let d=answers.reduce((s,a,i)=>s+q[i][1][a][1],0),v=Math.max(35,Math.min(99,base+d)),st=store(),record={role:role(),level:level(),score:v,base_score:base,delta:d,answers:answers.slice()};st[key()]=record;volatileScores[key()]=record;try{localStorage.setItem('rpm_personal_scores',JSON.stringify(st))}catch(e){$('#form-error').textContent='Your score is ready, but browser storage is unavailable so it could not be saved.';$('#form-error').hidden=false}closeQuiz();score()}});
document.addEventListener('roadmap:rendered',score);
window.addEventListener('rpm:clear-personal-scores',()=>{Object.keys(volatileScores).forEach(savedKey=>delete volatileScores[savedKey]);score()});
score();
async function copyText(text){if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return}const field=document.createElement('textarea');field.value=text;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();const copied=document.execCommand('copy');field.remove();if(!copied)throw new Error('Clipboard unavailable')}
$('#interview-list').addEventListener('click',async e=>{let b=e.target.closest('[data-fw]');if(!b)return;const original=b.textContent;try{await copyText($('#interview-list')._items[+b.dataset.fw].winning_framework);b.textContent='COPIED! ✓';setTimeout(()=>b.textContent=original,1800)}catch{b.textContent='COPY MANUALLY'}});
$('#roadmap-copy-link').addEventListener('click',async e=>{try{await copyText(location.href);e.target.textContent='LINK COPIED! ✓';setTimeout(()=>e.target.textContent='🔗 COPY SHARE LINK',2000)}catch{e.target.textContent='COPY ADDRESS BAR'}});
$('#nav-roadmap').addEventListener('click',()=>{if(window.rpmToggleCompare)window.rpmToggleCompare(false);$('#resume-view').hidden=true;$('#compare-section').hidden=true;$('#hero').hidden=false;$('#results').hidden=!$('#result-role').textContent.trim();$('.how-it-works').hidden=false;$('#nav-roadmap').classList.add('active');$('#nav-resume').classList.remove('active')});
$('#nav-resume').addEventListener('click',()=>{if(window.rpmToggleCompare)window.rpmToggleCompare(false);$('#resume-role').value=role();$('#resume-view').hidden=false;$('#compare-section').hidden=true;$('#hero').hidden=true;$('#results').hidden=true;$('.how-it-works').hidden=true;$('#nav-roadmap').classList.remove('active');$('#nav-resume').classList.add('active')});
$('#resume-view').addEventListener('click',e=>{let b=e.target.closest('[data-resume-demo]');if(!b)return;let d={designer:['Graphic Designer','Designed social media posters in Canva for client pages.','Routine production can be automated; no audience insight or measurable impact is shown.','Used AI-assisted ideation and Canva to develop on-brand social variants, refining hierarchy and composition through client feedback.','Translated audience needs and brand strategy into cohesive creative concepts, presenting rationale and iterating based on stakeholder feedback.'],cs:['CS Student','Wrote CRUD backend APIs using Node.js and Express.','CRUD scaffolding is automatable; validation, testing, and ownership are absent.','Implemented Node.js/Express CRUD endpoints with AI-assisted scaffolding and independently tested schemas, edge cases, and integrations.','Designed maintainable REST endpoints with validation and error handling, documented trade-offs, and verified behavior through automated tests.'],marketer:['BBA / Marketer','Prepared weekly Excel sales reports and competitor spreadsheets.','Routine reporting is automatable; decision insight is not demonstrated.','Streamlined sales and competitor reporting with AI-assisted analysis, validating data and surfacing trends for review.','Synthesized competitor and sales evidence into decision-ready recommendations, explaining assumptions and business implications.']}[b.dataset.resumeDemo];$('#resume-role').value=d[0];$('#resume-bullet').value=d[1];$('#resume-result').hidden=false;$('#resume-result').innerHTML='<div class="resume-before"><h3>BEFORE · AT RISK</h3><p>'+d[1]+'</p><small>'+d[2]+'</small></div><div class="resume-after"><h3>AFTER · REPLACE-PROOF</h3><article><b>AI-Leverage Version</b><p>'+d[3]+'</p><button data-r-copy="3">COPY</button></article><article><b>Human-Moat Version</b><p>'+d[4]+'</p><button data-r-copy="4">COPY</button></article><span class="resume-keywords">Impact · Judgment · AI workflow · Ownership</span></div>';$('#resume-result')._bullets=d});
$('#resume-result').addEventListener('click',async e=>{let b=e.target.closest('[data-r-copy]');if(!b)return;try{await copyText($('#resume-result')._bullets[+b.dataset.rCopy]);b.textContent='COPIED! ✓';setTimeout(()=>b.textContent='COPY',2000)}catch{b.textContent='COPY MANUALLY'}});
let isResumeGenerating=false;
const escapeResumeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function renderResumeResult(data){
  $('#resume-result').hidden=false;
  $('#resume-result').innerHTML='<div class="resume-before"><h3>BEFORE · AT RISK</h3><p>'+escapeResumeHTML(data.original)+'</p><small>'+escapeResumeHTML(data.risk_reason)+'</small></div><div class="resume-after"><h3>AFTER · REPLACE-PROOF</h3>'+data.upgrades.map((item,index)=>'<article><b>'+escapeResumeHTML(item.label)+'</b><p>'+escapeResumeHTML(item.bullet)+'</p><button data-r-copy="'+index+'">COPY</button></article>').join('')+data.keywords.map(word=>'<span>'+escapeResumeHTML(word)+'</span>').join('')+'</div>';
  $('#resume-result')._bullets=data.upgrades.map(item=>item.bullet);
}
$('#resume-form').addEventListener('submit',async e=>{
  e.preventDefault();
  if(isResumeGenerating)return;
  const bullet=$('#resume-bullet').value.trim();
  const alert=$('#resume-alert');
  if(bullet.length<10||bullet.length>300){alert.textContent='Bullet must be 10–300 characters.';return}
  isResumeGenerating=true;
  const button=$('.resume-submit');
  button.disabled=true;
  button.textContent='UPGRADING…';
  alert.textContent='Building your resume upgrades…';
  const controller=new AbortController();
  const timeoutId=setTimeout(()=>controller.abort(),20000);
  try{
    const response=await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({mode:'resume_upgrade',role:$('#resume-role').value||role(),bullet:bullet,tone:$('input[name="resume-tone"]:checked').value,lang:window.rpmLanguage?window.rpmLanguage():'en'}),signal:controller.signal});
    const result=await response.json();
    if(!response.ok)throw new Error(result.error||'Could not upgrade this bullet.');
    renderResumeResult(result);
    alert.textContent='Upgrade ready';
  }catch(error){
    alert.textContent=error.name==='AbortError'?'Request timed out after 20 seconds. Please try again.':(error.message||'Could not upgrade this bullet.')+' · Offline demos remain available';
  }finally{
    clearTimeout(timeoutId);
    isResumeGenerating=false;
    button.disabled=false;
    button.textContent='⚡ UPGRADE BULLET →';
  }
});
$('#compare-copy-link')?.addEventListener('click',async e=>{try{await copyText(location.href);e.target.textContent='LINK COPIED! ✓';setTimeout(()=>e.target.textContent='🔗 COPY SHARE LINK',2000)}catch{e.target.textContent='COPY ADDRESS BAR'}});
});