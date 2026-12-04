export const PRESEEDED = {
  "computer-science-student:student": {
    "role": "Computer Science Student",
    "level": "Student",
    "tagline": "Turn your CS fundamentals into the judgment, systems thinking, and shipping ability that make AI your multiplier.",
    "adaptation_score": 92,
    "automate_now": [
      {
        "task": "Generate first-pass explanations and test cases for programming assignments before you solve them.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "I am studying [TOPIC] in [COURSE]. Explain the core idea using a small [LANGUAGE] example, then create 5 edge-case tests for this problem: [PROBLEM]. Do not give me the final solution immediately; ask me to predict the output first."
      },
      {
        "task": "Convert lecture slides and technical papers into searchable study notes and revision questions.",
        "free_tool": "NotebookLM",
        "copy_paste_prompt": "Using only the sources I provided about [SUBJECT], create concise notes with definitions, assumptions, examples, and 12 exam-style questions. Cite the source passage for each answer and flag anything the sources do not explain."
      },
      {
        "task": "Draft README files, docstrings, and issue templates for personal coding projects.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "Act as a technical documentation assistant. Review this project description and code context: [PROJECT]. Draft a beginner-friendly README with setup, architecture, usage, limitations, and 3 realistic example commands. Never invent features that are not described."
      }
    ],
    "ai_assisted": [
      {
        "task": "Build and debug projects while retaining ownership of architecture and correctness.",
        "workflow": "1. You define requirements and constraints. 2. Ask AI for two architecture options and trade-offs. 3. Implement one small slice yourself. 4. Ask AI to review the diff and propose tests. 5. Run tests and make the final engineering decision.",
        "time_saved": "Saves ~3–5 hrs/week"
      },
      {
        "task": "Learn unfamiliar algorithms and frameworks through guided practice.",
        "workflow": "1. Attempt the concept from memory. 2. Ask AI for a visual explanation and one worked example. 3. Solve a similar problem without help. 4. Ask AI to critique complexity and edge cases. 5. Record the lesson in your own words.",
        "time_saved": "Saves ~2–3 hrs/week"
      },
      {
        "task": "Improve code quality through test design and review.",
        "workflow": "1. Write the initial implementation. 2. Ask AI to identify boundary cases and likely failure modes. 3. Add tests yourself. 4. Use static analysis and execution to verify. 5. Reject suggestions that conflict with requirements.",
        "time_saved": "Saves ~2 hrs/week"
      }
    ],
    "human_moat": [
      {
        "skill": "Problem framing and systems design",
        "why_ai_cant_replace": "A useful engineer decides which problem matters, balances reliability, cost, privacy, and maintainability, and owns consequences in a real environment.",
        "how_to_build": "Ship one end-to-end project each month. Write a one-page requirements and trade-off document before coding, then publish a postmortem."
      },
      {
        "skill": "Debugging under uncertainty",
        "why_ai_cant_replace": "Production failures combine incomplete logs, hidden state, user behavior, and competing hypotheses; accountability requires evidence-led diagnosis.",
        "how_to_build": "Practice reproducing bugs, forming falsifiable hypotheses, reading logs, and writing regression tests. Keep a debugging journal."
      },
      {
        "skill": "Technical communication and collaboration",
        "why_ai_cant_replace": "Teams need people who can negotiate requirements, explain trade-offs, mentor peers, and coordinate work across different incentives.",
        "how_to_build": "Present project demos, review classmates' code respectfully, and write short architecture decision records."
      }
    ],
    "roadmap_30_days": [
      {
        "week": 1,
        "theme": "Build a reliable AI-assisted study loop",
        "action_items": [
          "Choose one core subject and create a source-grounded NotebookLM notebook.",
          "Use AI to generate edge cases for 3 problems, then solve them independently.",
          "Create a weekly learning log that records mistakes and concepts you can explain without AI."
        ]
      },
      {
        "week": 2,
        "theme": "Ship one small software project",
        "action_items": [
          "Write requirements and acceptance criteria for a small tool you will actually use.",
          "Implement the core feature and commit working increments to GitHub.",
          "Add input validation, error handling, and at least 10 meaningful tests."
        ]
      },
      {
        "week": 3,
        "theme": "Practice engineering judgment",
        "action_items": [
          "Ask AI to critique your architecture and document which suggestions you reject and why.",
          "Profile one slow or memory-heavy part of your project and improve it.",
          "Ask a peer to use the project and record confusing moments."
        ]
      },
      {
        "week": 4,
        "theme": "Make your work legible",
        "action_items": [
          "Publish a README with screenshots, setup steps, tests, and known limitations.",
          "Record a 3-minute demo explaining one difficult engineering decision.",
          "Write a retrospective and select the next project based on a real user problem."
        ]
      }
    ],
    "interview_prep": [
      {
        "question": "An AI generated a working API in minutes. What would you inspect before shipping it?",
        "what_they_test": "Security, reliability, and engineering judgment beyond code generation.",
        "winning_framework": "Define acceptance criteria first; review authentication, validation, error paths, observability, and data handling. Run unit and integration tests plus adversarial inputs, inspect dependencies, and explain the trade-offs you personally own."
      },
      {
        "question": "How would you debug an intermittent production failure when AI suggestions disagree?",
        "what_they_test": "Evidence-led troubleshooting and comfort with uncertainty.",
        "winning_framework": "Reproduce and scope impact, inspect logs and traces, form ranked hypotheses, and change one variable at a time. Confirm the root cause with a regression test and communicate residual risk."
      },
      {
        "question": "Tell us about a design decision where you rejected an AI recommendation.",
        "what_they_test": "Independent reasoning, communication, and accountability.",
        "winning_framework": "Use a concise STAR story: context and constraints, AI proposal, evidence or benchmark that contradicted it, your decision, and measurable result. Include what you learned and what would change your mind."
      }
    ]
  },
  "graphic-designer:entry-level": {
    "role": "Graphic Designer",
    "level": "Entry-Level",
    "tagline": "Use AI for production speed; build a recognizable visual point of view clients can trust.",
    "adaptation_score": 88,
    "automate_now": [
      {
        "task": "Generate moodboard directions and keyword clusters before opening a design tool.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "I am designing [ASSET] for [BRAND/AUDIENCE]. Generate 3 distinct visual directions. For each give a color mood, typography personality, composition cues, image keywords, and what to avoid. Keep the directions strategically different, not just different colors."
      },
      {
        "task": "Create quick background removals and resize/export variations for social assets.",
        "free_tool": "Adobe Express Free",
        "copy_paste_prompt": "For this design brief [BRIEF], create a production checklist for 1:1, 4:5, 9:16, and 16:9 exports. Specify safe margins, hierarchy adjustments, text legibility checks, and file naming. Do not change the approved brand elements."
      },
      {
        "task": "Draft social captions, alt text, and presentation notes for design handoffs.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "Write accessible alt text and a concise handoff note for this visual: [DESCRIBE DESIGN]. Audience: [AUDIENCE]. Include the purpose, key visual hierarchy, and any contrast or readability caveats. Avoid describing decorative details as essential content."
      }
    ],
    "ai_assisted": [
      {
        "task": "Explore visual concepts without losing creative direction.",
        "workflow": "1. You define the audience, objective, and constraints. 2. Ask AI for contrasting concepts and references to investigate. 3. Sketch and select the strongest direction yourself. 4. Build the final system in your design tool. 5. Test it at real sizes.",
        "time_saved": "Saves ~3 hrs/project"
      },
      {
        "task": "Turn one approved campaign into a coherent multi-channel asset set.",
        "workflow": "1. You lock the key visual and brand rules. 2. AI drafts a size-by-size adaptation checklist. 3. You recompose each layout for its context. 4. AI checks copy consistency. 5. You inspect contrast, alignment, and export quality.",
        "time_saved": "Saves ~4 hrs/week"
      },
      {
        "task": "Improve client presentations and rationale.",
        "workflow": "1. You explain the design decision in plain language. 2. AI structures it into audience, insight, concept, and execution. 3. You verify every claim. 4. Present the work and listen for stakeholder context. 5. Revise based on human feedback.",
        "time_saved": "Saves ~1–2 hrs/project"
      }
    ],
    "human_moat": [
      {
        "skill": "Art direction and taste",
        "why_ai_cant_replace": "A designer must choose what is appropriate, distinctive, culturally aware, and coherent for a specific brand rather than accept plausible-looking output.",
        "how_to_build": "Recreate strong layouts for practice, maintain a reference library, and write why each reference works before making your own variations."
      },
      {
        "skill": "Client discovery and interpretation",
        "why_ai_cant_replace": "Clients often describe symptoms instead of the underlying business problem; trust and follow-up questions uncover the real brief.",
        "how_to_build": "Practice discovery calls, summarize client goals back to them, and turn vague feedback into measurable design criteria."
      },
      {
        "skill": "Brand consistency and visual systems",
        "why_ai_cant_replace": "Real organizations need a durable system that works across teams, languages, formats, and accessibility requirements.",
        "how_to_build": "Create a mini brand guide with type scale, color tokens, spacing, components, and accessibility checks; test it across five formats."
      }
    ],
    "roadmap_30_days": [
      {
        "week": 1,
        "theme": "Build your visual judgment",
        "action_items": [
          "Collect 20 references for one industry and annotate the design decisions.",
          "Create three contrasting moodboards for one brief using AI only for exploration.",
          "Choose one direction and explain why it fits the audience and objective."
        ]
      },
      {
        "week": 2,
        "theme": "Create a reusable design system",
        "action_items": [
          "Define type, color, spacing, grid, and component rules for a fictional brand.",
          "Design one hero asset and adapt it to three social formats.",
          "Check contrast, hierarchy, and readability at mobile size."
        ]
      },
      {
        "week": 3,
        "theme": "Practice real client workflow",
        "action_items": [
          "Write a discovery questionnaire for a small business client.",
          "Create a concept presentation with rationale and revision boundaries.",
          "Ask two people to critique clarity and revise the presentation."
        ]
      },
      {
        "week": 4,
        "theme": "Publish a proof-of-work portfolio",
        "action_items": [
          "Publish a case study showing brief, iterations, final assets, and reasoning.",
          "Include a mini brand guide and export-ready files.",
          "Contact three relevant small businesses with a specific design observation, not a generic pitch."
        ]
      }
    ],
    "interview_prep": [
      {
        "question": "AI can create dozens of polished concepts. How do you decide which direction is right for a client?",
        "what_they_test": "Brand strategy, audience empathy, and intentional creative judgment.",
        "winning_framework": "Translate the brief into audience, business goal, brand constraints, and success criteria. Present distinct concepts with rationale, validate against audience and accessibility, then iterate using feedback rather than novelty alone."
      },
      {
        "question": "A client asks you to deliver AI-generated artwork that resembles a living artist. How do you respond?",
        "what_they_test": "Ethical judgment, originality, and client communication.",
        "winning_framework": "Clarify the desired qualities without copying identifiable signature elements. Offer original moodboards, licensed assets, and a documented creation process; explain rights and reputational risks calmly and propose a distinctive alternative."
      },
      {
        "question": "How would you prove your design improved a campaign rather than merely looking attractive?",
        "what_they_test": "Design effectiveness and evidence-based iteration.",
        "winning_framework": "State the intended behavior and baseline, define a primary metric and guardrails, and compare variants fairly. Combine quantitative outcomes with user feedback, then document the insight and limitations in a case study."
      }
    ]
  },
  "accountant:entry-level": {
    "role": "Accountant",
    "level": "Entry-Level",
    "tagline": "Automate repetitive reconciliation; become the person who can explain what the numbers mean and whether they can be trusted.",
    "adaptation_score": 86,
    "automate_now": [
      {
        "task": "Draft spreadsheet formulas and explain unfamiliar functions on sample data.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "I use [SPREADSHEET APP] and have columns [COLUMN NAMES]. I need to calculate [BUSINESS RULE]. Propose a formula, explain each part, identify blank/duplicate/negative-value edge cases, and give a small test table. Do not assume access to confidential data."
      },
      {
        "task": "Turn accounting policy notes into checklists for recurring close tasks.",
        "free_tool": "NotebookLM",
        "copy_paste_prompt": "Using only the policy and procedure documents provided, create a month-end close checklist for [PROCESS]. Include owner, evidence required, review control, common exception, and source citation. Flag conflicting or missing policy rather than inventing a rule."
      },
      {
        "task": "Draft plain-language variance commentary from anonymized figures.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "Analyze these anonymized figures [PERIOD, ACTUAL, BUDGET, PRIOR PERIOD]. Draft concise variance commentary separating observed facts from possible explanations. Do not infer causes not supported by the data; list questions a finance manager should investigate."
      }
    ],
    "ai_assisted": [
      {
        "task": "Speed up reconciliations while preserving review controls.",
        "workflow": "1. You define matching rules and materiality thresholds. 2. Use spreadsheet formulas to flag likely matches. 3. Ask AI to explain unmatched patterns using anonymized rows. 4. Verify every material exception against source documents. 5. Record reviewer sign-off.",
        "time_saved": "Saves ~3 hrs/month-end"
      },
      {
        "task": "Prepare management reporting and variance analysis.",
        "workflow": "1. You validate source totals and period cutoffs. 2. AI drafts commentary from approved aggregates. 3. You investigate unusual movements. 4. Rewrite explanations in business context. 5. Manager reviews before distribution.",
        "time_saved": "Saves ~2 hrs/report"
      },
      {
        "task": "Improve audit readiness and documentation quality.",
        "workflow": "1. You identify the control objective. 2. AI turns the approved procedure into an evidence checklist. 3. You gather source evidence. 4. AI checks documentation completeness. 5. You confirm accuracy and retain the audit trail.",
        "time_saved": "Saves ~1–2 hrs/week"
      }
    ],
    "human_moat": [
      {
        "skill": "Professional skepticism and control judgment",
        "why_ai_cant_replace": "Financial records require a responsible person to challenge unusual entries, assess evidence quality, and recognize when a control has failed.",
        "how_to_build": "For each reconciliation, document the risk, evidence, exception, and resolution. Study common fraud and control failure scenarios."
      },
      {
        "skill": "Business interpretation",
        "why_ai_cant_replace": "Numbers alone do not explain operational causes, commercial trade-offs, or the implications of a decision for a particular organization.",
        "how_to_build": "Meet budget owners, learn how revenue and costs are generated, and practice explaining one variance without accounting jargon."
      },
      {
        "skill": "Ethics, confidentiality, and accountability",
        "why_ai_cant_replace": "Accountants handle sensitive information and must apply professional standards, protect confidentiality, and own sign-off decisions.",
        "how_to_build": "Learn your applicable accounting standards and data policies; use anonymized data with AI and maintain a review checklist."
      }
    ],
    "roadmap_30_days": [
      {
        "week": 1,
        "theme": "Map the repetitive work",
        "action_items": [
          "List recurring tasks and classify them by risk, frequency, and judgment required.",
          "Build a sample reconciliation workbook with dummy data.",
          "Document matching rules and exception thresholds."
        ]
      },
      {
        "week": 2,
        "theme": "Automate safely",
        "action_items": [
          "Add formula-based duplicate, missing, and mismatch flags.",
          "Test formulas against deliberately messy sample rows.",
          "Write a reviewer checklist that prevents unverified auto-acceptance."
        ]
      },
      {
        "week": 3,
        "theme": "Strengthen analysis",
        "action_items": [
          "Create a budget-versus-actual report from a sample dataset.",
          "Draft variance commentary and label facts versus hypotheses.",
          "Ask a finance professional to challenge your explanations."
        ]
      },
      {
        "week": 4,
        "theme": "Demonstrate trusted finance work",
        "action_items": [
          "Publish an anonymized portfolio workbook with formulas and controls.",
          "Create a one-page close process map and evidence checklist.",
          "Write a reflection on where automation is safe and where human review remains mandatory."
        ]
      }
    ],
    "interview_prep": [
      {
        "question": "An AI tool reconciles a ledger but flags no anomalies. What controls do you still perform?",
        "what_they_test": "Accuracy, audit mindset, and professional responsibility.",
        "winning_framework": "Trace samples to source documents, verify completeness and cutoff, review unusual entries and access controls, and reconcile totals independently. Preserve an audit trail and escalate unresolved discrepancies instead of accepting model confidence."
      },
      {
        "question": "How do you explain an AI-produced financial forecast whose assumptions are weak?",
        "what_they_test": "Financial reasoning, transparency, and stakeholder communication.",
        "winning_framework": "Separate sourced facts from assumptions, run sensitivity and scenario analysis, identify material drivers, and show uncertainty ranges. Recommend decisions proportionate to evidence and specify what data would improve confidence."
      },
      {
        "question": "Would you automate a month-end task if the output could not be independently reviewed?",
        "what_they_test": "Risk-based control design and ethical judgment.",
        "winning_framework": "Map the process and materiality, identify failure and fraud risks, and design reconciliations, approvals, exception handling, and logs. Pilot in parallel; keep accountable human sign-off until controls demonstrate reliability."
      }
    ]
  },
  "content-writer:entry-level": {
    "role": "Content Writer",
    "level": "Entry-Level",
    "tagline": "Let AI accelerate research organization and drafts; make original insight, reporting, and editorial trust your advantage.",
    "adaptation_score": 87,
    "automate_now": [
      {
        "task": "Generate article outlines and reader-question maps from a verified brief.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "Create an outline for [TOPIC] aimed at [READER]. The article goal is [GOAL]. Include search intent, reader questions, a logical H2/H3 structure, evidence needed for each section, and gaps that require original reporting. Do not invent statistics or sources."
      },
      {
        "task": "Convert interview transcripts or notes into a searchable source summary.",
        "free_tool": "NotebookLM",
        "copy_paste_prompt": "From the supplied interview notes, extract key claims, exact supporting quotations, named entities, and unresolved questions. Keep direct quotes verbatim, cite their location, and separate the interviewee's opinion from independently verified facts."
      },
      {
        "task": "Draft alternate headlines, meta descriptions, and social snippets.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "For this finished article [PASTE ARTICLE], propose 10 accurate headlines, 3 meta descriptions under [CHARACTER LIMIT], and 3 social captions for [PLATFORM]. Preserve the article's actual claims; avoid clickbait and unsupported promises."
      }
    ],
    "ai_assisted": [
      {
        "task": "Produce evidence-led long-form content.",
        "workflow": "1. You define the reader problem and angle. 2. AI organizes questions and source gaps. 3. You research primary sources and interview experts. 4. AI helps structure a draft from verified notes. 5. You fact-check, rewrite, and own the final argument.",
        "time_saved": "Saves ~3 hrs/article"
      },
      {
        "task": "Repurpose one researched article into channel-specific formats.",
        "workflow": "1. You identify the core message and non-negotiable facts. 2. AI drafts channel variations. 3. You adapt tone, length, and context for each audience. 4. Check links and claims. 5. Review performance and refine.",
        "time_saved": "Saves ~2 hrs/campaign"
      },
      {
        "task": "Improve editing and content quality assurance.",
        "workflow": "1. You set style and audience rules. 2. AI flags repetition, ambiguity, and jargon. 3. You decide which edits preserve meaning. 4. Verify citations and names. 5. Read the final copy aloud before publishing.",
        "time_saved": "Saves ~1–2 hrs/draft"
      }
    ],
    "human_moat": [
      {
        "skill": "Original reporting and source relationships",
        "why_ai_cant_replace": "Exclusive interviews, access, lived context, and source trust come from human relationships and responsible reporting.",
        "how_to_build": "Interview one knowledgeable person each week, prepare informed follow-ups, and maintain a transparent source and fact-check log."
      },
      {
        "skill": "Editorial judgment and distinctive voice",
        "why_ai_cant_replace": "A strong writer chooses the meaningful angle, knows what to omit, and creates a coherent perspective rather than generic fluent text.",
        "how_to_build": "Publish regularly, study writers you admire, and revise drafts to make every paragraph earn its place."
      },
      {
        "skill": "Fact-checking and ethical communication",
        "why_ai_cant_replace": "False claims, privacy breaches, and misleading framing can harm readers; a human editor must verify evidence and accept responsibility.",
        "how_to_build": "Trace every factual claim to primary evidence, distinguish uncertainty from fact, and learn corrections and consent practices."
      }
    ],
    "roadmap_30_days": [
      {
        "week": 1,
        "theme": "Define your editorial niche",
        "action_items": [
          "Choose a specific audience and recurring problem you can cover.",
          "Collect 10 authoritative primary sources in that niche.",
          "Write one brief with reader questions, evidence gaps, and a clear angle."
        ]
      },
      {
        "week": 2,
        "theme": "Report before drafting",
        "action_items": [
          "Conduct one short expert interview with consent.",
          "Build a source matrix linking claims to evidence.",
          "Draft an article outline and identify unsupported claims before writing."
        ]
      },
      {
        "week": 3,
        "theme": "Use AI as an editor, not an author",
        "action_items": [
          "Write a first draft from your verified research notes.",
          "Use AI to flag unclear sections and repetition, then make editorial decisions yourself.",
          "Fact-check names, dates, quotations, and statistics."
        ]
      },
      {
        "week": 4,
        "theme": "Publish and learn",
        "action_items": [
          "Publish the article with transparent sourcing and a clear author perspective.",
          "Repurpose it into two platform-specific formats.",
          "Ask three target readers what was useful or confusing and plan the next article."
        ]
      }
    ],
    "interview_prep": [
      {
        "question": "If AI can draft an article quickly, what value do you personally bring to the editorial process?",
        "what_they_test": "Original insight, audience understanding, and factual accountability.",
        "winning_framework": "Describe how you uncover the audience's real question, source primary evidence, develop a distinctive angle, and edit for clarity and voice. Show a published example and explain the judgment behind its strongest choices."
      },
      {
        "question": "How would you fact-check a fluent AI draft on a sensitive topic?",
        "what_they_test": "Research discipline and misinformation awareness.",
        "winning_framework": "Break claims into verifiable statements, trace them to primary or authoritative sources, check dates and context, and seek expert review where needed. Remove unsupported claims, disclose uncertainty, and maintain source notes."
      },
      {
        "question": "A stakeholder wants keyword-stuffed copy that harms reader trust. What do you do?",
        "what_they_test": "Persuasion, editorial ethics, and balancing business goals.",
        "winning_framework": "Clarify the conversion goal and evidence for the tactic, explain the user and brand trade-off, and offer a search-intent-aligned alternative. Propose measuring qualified engagement and conversions rather than keyword density."
      }
    ]
  },
  "bba-student:student": {
    "role": "BBA / Business Student",
    "level": "Student",
    "tagline": "Become the business thinker who can turn AI-generated analysis into decisions people can execute.",
    "adaptation_score": 90,
    "automate_now": [
      {
        "task": "Turn lecture materials into case questions, flashcards, and concept comparisons.",
        "free_tool": "NotebookLM",
        "copy_paste_prompt": "Using only my uploaded course sources for [COURSE], create a concept map, 15 flashcards, and 5 mini business cases. For each answer cite the source and explain why one tempting alternative is wrong."
      },
      {
        "task": "Build first-pass spreadsheet formulas and scenario tables for coursework.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "I am modeling [BUSINESS SCENARIO] with inputs [INPUTS]. Explain the spreadsheet structure and formulas for [OUTPUT]. Include base, optimistic, and pessimistic cases plus a sensitivity table. State assumptions clearly and include test values."
      },
      {
        "task": "Draft meeting agendas, survey questions, and presentation structures.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "For a project about [BUSINESS QUESTION] and audience [AUDIENCE], draft a 30-minute meeting agenda, 8 neutral survey questions, and a 6-slide presentation outline. Avoid leading questions and distinguish evidence from recommendations."
      }
    ],
    "ai_assisted": [
      {
        "task": "Conduct market and competitor analysis.",
        "workflow": "1. You define the market, customer, and decision. 2. AI proposes research questions and a competitor matrix. 3. You collect current primary and credible secondary evidence. 4. AI helps summarize patterns. 5. You validate conclusions and explain uncertainty.",
        "time_saved": "Saves ~3 hrs/assignment"
      },
      {
        "task": "Build financial models and explain business scenarios.",
        "workflow": "1. You choose assumptions and identify source data. 2. AI helps draft formulas and model structure. 3. You test formulas and reconcile totals. 4. Run sensitivity analysis. 5. Present implications and limitations in plain language.",
        "time_saved": "Saves ~2–4 hrs/assignment"
      },
      {
        "task": "Prepare persuasive business presentations.",
        "workflow": "1. You identify the audience and desired decision. 2. AI suggests narrative structure. 3. You choose evidence and recommendation. 4. AI checks slide clarity and likely objections. 5. You rehearse and adapt to audience questions.",
        "time_saved": "Saves ~2 hrs/presentation"
      }
    ],
    "human_moat": [
      {
        "skill": "Commercial judgment and prioritization",
        "why_ai_cant_replace": "Business decisions involve scarce resources, timing, organizational constraints, and consequences that cannot be solved by a generic analysis.",
        "how_to_build": "Analyze real local businesses, interview owners, and write short decision memos with costs, risks, and trade-offs."
      },
      {
        "skill": "Negotiation and relationship building",
        "why_ai_cant_replace": "Trust, incentives, conflict resolution, and long-term partnerships depend on human credibility and reading context.",
        "how_to_build": "Join case competitions, practice stakeholder conversations, and reflect on what creates mutual value."
      },
      {
        "skill": "Leadership and execution",
        "why_ai_cant_replace": "Plans only create value when people align, responsibilities are clear, and obstacles are handled in real time.",
        "how_to_build": "Lead a small student project with a timeline, owner per task, weekly check-ins, and a retrospective."
      }
    ],
    "roadmap_30_days": [
      {
        "week": 1,
        "theme": "Build a business research habit",
        "action_items": [
          "Choose one industry you want to understand deeply.",
          "Create a competitor matrix using current public evidence.",
          "Write five customer questions that test a real business assumption."
        ]
      },
      {
        "week": 2,
        "theme": "Get fluent with business numbers",
        "action_items": [
          "Build a simple revenue, cost, and break-even spreadsheet.",
          "Test formulas using three scenarios and sensitivity analysis.",
          "Explain the model assumptions and limitations in one page."
        ]
      },
      {
        "week": 3,
        "theme": "Practice decision-making",
        "action_items": [
          "Select a real business problem and define the decision owner.",
          "Write a recommendation with evidence, cost, risk, and alternatives.",
          "Present the recommendation to a peer and handle objections."
        ]
      },
      {
        "week": 4,
        "theme": "Show you can execute",
        "action_items": [
          "Lead a small project or campus initiative with measurable outcomes.",
          "Create a short portfolio case study with your analysis and decisions.",
          "Ask a business owner, lecturer, or mentor for targeted feedback."
        ]
      }
    ],
    "interview_prep": [
      {
        "question": "AI produced a market-entry recommendation. What would you need before presenting it to leadership?",
        "what_they_test": "Commercial judgment, research quality, and decision framing.",
        "winning_framework": "Validate market size and customer evidence, test assumptions and competitors, quantify costs and risks, and compare alternatives. Present a recommendation with confidence levels, a pilot, decision gates, and metrics."
      },
      {
        "question": "Two stakeholders disagree on priorities and both have convincing AI analyses. How do you resolve it?",
        "what_they_test": "Negotiation, alignment, and structured decision-making.",
        "winning_framework": "Agree on the shared objective and constraints, expose assumptions, and compare options against transparent criteria. Facilitate trade-offs, assign owners, and use a time-boxed experiment when evidence is inconclusive."
      },
      {
        "question": "How do you know an AI-generated spreadsheet is safe to use for a business decision?",
        "what_they_test": "Numeracy, controls, and critical verification.",
        "winning_framework": "Check formula logic and units, reconcile totals to source data, test boundary cases, and independently reproduce key outputs. Run sensitivities, document assumptions, and clearly label limitations before recommending action."
      }
    ]
  },
  "digital-marketer:entry-level": {
    "role": "Digital Marketer",
    "level": "Entry-Level",
    "tagline": "Automate campaign busywork while you own customer insight, creative strategy, and measurable growth.",
    "adaptation_score": 91,
    "automate_now": [
      {
        "task": "Generate keyword clusters and search-intent hypotheses from a product brief.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "For [PRODUCT] serving [AUDIENCE], generate keyword clusters by informational, comparison, and purchase intent. For each cluster suggest a content angle and what search-result evidence to inspect. Label these as hypotheses until validated in live keyword tools."
      },
      {
        "task": "Draft channel-specific caption variations and campaign naming conventions.",
        "free_tool": "Gemini Free",
        "copy_paste_prompt": "Create 8 ad/social copy variations for [OFFER] targeting [AUDIENCE] on [CHANNEL]. Use tone [BRAND VOICE], one clear CTA, and no unsupported performance claims. Label each variation by angle and suggest a simple A/B test hypothesis."
      },
      {
        "task": "Summarize campaign metrics and flag unusual movements from exported reports.",
        "free_tool": "Google Sheets",
        "copy_paste_prompt": "Using this anonymized campaign table [PASTE AGGREGATED METRICS], calculate CTR, CPC, conversion rate, and CPA where possible. Flag missing denominators and unusual changes. Separate measured facts from possible explanations and list the next checks before changing budget."
      }
    ],
    "ai_assisted": [
      {
        "task": "Plan and optimize multi-channel campaigns.",
        "workflow": "1. You define audience, offer, budget, and success metric. 2. AI drafts channel hypotheses and creative angles. 3. You validate audience and landing-page fit. 4. Launch controlled tests. 5. Interpret results before reallocating budget.",
        "time_saved": "Saves ~3 hrs/week"
      },
      {
        "task": "Improve landing-page and funnel performance.",
        "workflow": "1. You inspect analytics and user feedback. 2. AI groups friction hypotheses. 3. You prioritize by impact and effort. 4. Test one change at a time. 5. Evaluate conversion quality, not clicks alone.",
        "time_saved": "Saves ~2 hrs/experiment"
      },
      {
        "task": "Build reporting that leads to decisions.",
        "workflow": "1. You agree on metric definitions and attribution caveats. 2. AI drafts a report from aggregated exports. 3. You investigate anomalies and segment quality. 4. Add a recommendation with confidence level. 5. Review outcomes with stakeholders.",
        "time_saved": "Saves ~2 hrs/report"
      }
    ],
    "human_moat": [
      {
        "skill": "Customer empathy and positioning",
        "why_ai_cant_replace": "Understanding why a specific customer chooses, hesitates, or churns requires listening to real people and interpreting their context.",
        "how_to_build": "Conduct customer interviews, read support conversations with permission, and write positioning from actual language customers use."
      },
      {
        "skill": "Experiment design and causal reasoning",
        "why_ai_cant_replace": "A dashboard correlation is not proof that a campaign caused growth; marketers must design fair tests and account for confounders.",
        "how_to_build": "Learn A/B testing basics, define one primary metric before each test, and document sample limits and alternative explanations."
      },
      {
        "skill": "Creative strategy and brand trust",
        "why_ai_cant_replace": "A brand needs a coherent promise, culturally appropriate storytelling, and ethical claims that earn long-term customer trust.",
        "how_to_build": "Build a brand message guide, study audience feedback, and review every claim against product evidence and platform policies."
      }
    ],
    "roadmap_30_days": [
      {
        "week": 1,
        "theme": "Understand one real audience",
        "action_items": [
          "Choose a product category and define one priority customer segment.",
          "Collect 10 real customer questions or reviews from public sources.",
          "Write a positioning statement based on observed needs, not assumptions."
        ]
      },
      {
        "week": 2,
        "theme": "Build a measurable campaign",
        "action_items": [
          "Set one campaign objective and define its primary metric.",
          "Create three creative angles and matching landing-page messages.",
          "Build a tracking sheet with metric definitions and a test log."
        ]
      },
      {
        "week": 3,
        "theme": "Run and interpret a test",
        "action_items": [
          "Launch or simulate a small controlled campaign test within your available budget.",
          "Review results by segment and check data quality before drawing conclusions.",
          "Write a one-page report separating facts, hypotheses, and next actions."
        ]
      },
      {
        "week": 4,
        "theme": "Create a growth portfolio case",
        "action_items": [
          "Document the audience insight, campaign hypothesis, creative, and metrics.",
          "Show what changed after evidence and what you would test next.",
          "Ask a business owner or marketer to critique the strategy and measurement."
        ]
      }
    ],
    "interview_prep": [
      {
        "question": "AI suggests increasing ad spend because clicks rose. What do you check before approving?",
        "what_they_test": "Measurement literacy, causal reasoning, and commercial focus.",
        "winning_framework": "Check conversion quality, attribution windows, spend, CPA/ROAS, audience mix, and tracking integrity. Compare against a baseline or controlled test and avoid reallocating budget on clicks alone."
      },
      {
        "question": "How would you create a campaign that is differentiated when competitors use the same generative tools?",
        "what_they_test": "Customer insight, positioning, and creative strategy.",
        "winning_framework": "Start from real customer language and unmet needs, not prompt variations. Build a defensible positioning hypothesis, distinctive proof and voice, then test creative concepts against qualified outcomes and brand trust."
      },
      {
        "question": "A campaign performs well but uses a misleading AI-generated claim. What is your next step?",
        "what_they_test": "Ethics, compliance awareness, and accountability.",
        "winning_framework": "Pause or correct the claim, verify substantiation and applicable platform rules, and inform stakeholders. Replace it with evidence-backed messaging and establish a review checklist so performance incentives do not override trust."
      }
    ]
  }
};