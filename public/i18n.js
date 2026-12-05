(function () {
  'use strict';

  const dictionary = {
    'Roadmap': 'রোডম্যাপ',
    'Compare': 'তুলনা',
    'Resume Upgrader': 'রেজুমে উন্নত করুন',
    'My Hub (': 'আমার হাব (',
    'Design a career': 'এমন ক্যারিয়ার গড়ুন',
    'AI cannot replace.': 'যা এআই প্রতিস্থাপন করতে পারবে না।',
    'A clear, practical plan to work with AI, strengthen your human advantage, and make your next career move with confidence.': 'এআইয়ের সঙ্গে কাজ, মানবিক দক্ষতা বাড়ানো এবং আত্মবিশ্বাসের সঙ্গে পরবর্তী পদক্ষেপ নেওয়ার একটি বাস্তব পরিকল্পনা।',
    'EXPERIENCE LEVEL': 'অভিজ্ঞতার স্তর',
    'Analyze Role': 'পেশা বিশ্লেষণ করুন',
    'START WITH A ROLE': 'একটি পেশা বেছে নিন',
    'INSTANT PREVIEW': 'তাৎক্ষণিক পূর্বরূপ',
    'CS Student': 'কম্পিউটার সায়েন্স শিক্ষার্থী',
    'Graphic Designer': 'গ্রাফিক ডিজাইনার',
    'Accountant': 'হিসাবরক্ষক',
    'Content Writer': 'কনটেন্ট লেখক',
    'BBA Student': 'বিবিএ শিক্ষার্থী',
    'Digital Marketer': 'ডিজিটাল মার্কেটার',
    'Student': 'শিক্ষার্থী',
    'Entry-Level': 'শুরুর পর্যায়',
    'Mid-Career': 'মধ্য-ক্যারিয়ার',
    'AI-LEVERAGE SCORE': 'এআই-সুবিধার স্কোর',
    'YOUR ADVANTAGE': 'আপনার অগ্রাধিকার',
    'TASK-LEVEL RISK': 'কাজভিত্তিক ঝুঁকি',
    'Personalize Score (60s)': 'স্কোর ব্যক্তিগত করুন (৬০ সেকেন্ড)',
    'Retake': 'আবার দিন',
    '★ PERSONALIZED': '★ ব্যক্তিগত',
    'Top human moat': 'আপনার প্রধান মানবিক শক্তি',
    'AUTOMATE & DELEGATE': 'স্বয়ংক্রিয় করুন ও দায়িত্ব দিন',
    'AI-AUGMENTED WORKFLOW': 'এআই-সহায়তায় কর্মপ্রবাহ',
    'HUMAN-MOAT SKILLS': 'মানবিক বিশেষ দক্ষতা',
    'Building your resume upgrades…': 'রেজুমে উন্নত করা হচ্ছে…',
    'Upgrade ready': 'উন্নয়ন প্রস্তুত',
    'UPGRADING…': 'উন্নয়ন হচ্ছে…',
    'CAREER TOOL / BULLET LAB': 'ক্যারিয়ার টুল / বুলেট ল্যাব',
    'Turn task descriptions into evidence of judgment, impact, and responsible AI leverage.': 'কাজের বিবরণকে বিচারবোধ, প্রভাব এবং দায়িত্বশীল AI ব্যবহারের প্রমাণে রূপ দিন।',
    'INSTANT EXAMPLES · 0ms · OFFLINE': 'তাৎক্ষণিক উদাহরণ · ০ মিলিসেকেন্ড · অফলাইন',
    'ROLE / TARGET JOB (OPTIONAL)': 'পেশা / লক্ষ্য চাকরি (ঐচ্ছিক)',
    'CURRENT RESUME BULLET (10–300 CHARACTERS)': 'বর্তমান রেজুমে বাক্য (১০–৩০০ অক্ষর)',
    'BEFORE · AT RISK': 'আগে · ঝুঁকিপূর্ণ',
    'AFTER · REPLACE-PROOF': 'পরে · এআই-প্রস্তুত',
    '🗺️ ROADMAP': '🗺️ রোডম্যাপ',
    '⚔️ COMPARE': '⚔️ তুলনা',
    '📄 RESUME UPGRADER': '📄 রেজুমে উন্নত করুন',
    'MY HUB (': 'আমার হাব (',
    '100% FREE': '১০০% বিনামূল্যে',
    'NO LOGIN': 'লগইন লাগবে না',
    'YOUR CAREER, UPGRADED FOR THE AI ERA': 'এআই যুগের জন্য আপনার ক্যারিয়ারকে এগিয়ে নিন',
    "AI Won't Replace You.": 'এআই আপনাকে প্রতিস্থাপন করবে না।',
    'Someone Using AI Will.': 'এআই ব্যবহারকারী কেউ তা করতে পারে।',
    'Get a practical roadmap to automate the boring stuff, work smarter with AI, and build the human skills that set you apart.': 'একঘেয়ে কাজ স্বয়ংক্রিয় করুন, এআই দিয়ে আরও স্মার্টভাবে কাজ করুন এবং আপনাকে আলাদা করে এমন মানবিক দক্ষতা গড়ুন।',
    'WHAT DO YOU DO — OR WANT TO BECOME?': 'আপনি কী করেন — অথবা কী হতে চান?',
    'e.g. Software Engineer, BBA Student...': 'যেমন: সফটওয়্যার ইঞ্জিনিয়ার, বিবিএ শিক্ষার্থী...',
    'PICK YOUR EXPERIENCE LEVEL': 'আপনার অভিজ্ঞতার স্তর বেছে নিন',
    'STUDENT': 'শিক্ষার্থী',
    'ENTRY-LEVEL': 'শুরুর পর্যায়',
    'MID-CAREER': 'মধ্য-ক্যারিয়ার',
    'BUILD MY ROADMAP →': 'আমার রোডম্যাপ তৈরি করুন →',
    'BUILDING YOUR ROADMAP...': 'আপনার রোডম্যাপ তৈরি হচ্ছে...',
    'MATCHING CAREERS…': 'ক্যারিয়ার মেলানো হচ্ছে…',
    'NO ACCOUNT. NO PAYMENT. JUST A PLAN.': 'অ্যাকাউন্ট নয়। পেমেন্ট নয়। শুধু একটি পরিকল্পনা।',
    'INSTANT DEMO ROLES': 'তাৎক্ষণিক নমুনা পেশা',
    '⚡ INSTANT PRESEEDED ROADMAP': '⚡ তাৎক্ষণিক নমুনা রোডম্যাপ',
    '⚡ CACHED': '⚡ ক্যাশ থেকে',
    '✨ FRESHLY GENERATED': '✨ নতুন তৈরি',
    '💻 CS STUDENT': '💻 কম্পিউটার সায়েন্স শিক্ষার্থী',
    '✳ GRAPHIC DESIGNER': '✳ গ্রাফিক ডিজাইনার',
    '▤ ACCOUNTANT': '▤ হিসাবরক্ষক',
    '✎ CONTENT WRITER': '✎ কনটেন্ট লেখক',
    '◈ BBA STUDENT': '◈ বিবিএ শিক্ষার্থী',
    '↗ DIGITAL MARKETER': '↗ ডিজিটাল মার্কেটার',
    'CAREER MATCHUP / SIDE-BY-SIDE': 'ক্যারিয়ার তুলনা / পাশাপাশি',
    'COMPARE 2 CAREERS': '২টি ক্যারিয়ার তুলনা করুন',
    'Explore where AI creates leverage—and which human strengths each path rewards.': 'এআই কোথায় সুবিধা দেয় এবং প্রতিটি পথে কোন মানবিক দক্ষতার মূল্য রয়েছে তা দেখুন।',
    '🔗 COPY SHARE LINK': '🔗 শেয়ার লিংক কপি করুন',
    '← BACK TO ROADMAP': '← রোডম্যাপে ফিরুন',
    'CS STUDENT VS BBA STUDENT': 'কম্পিউটার সায়েন্স বনাম বিবিএ শিক্ষার্থী',
    'GRAPHIC DESIGNER VS CONTENT WRITER': 'গ্রাফিক ডিজাইনার বনাম কনটেন্ট লেখক',
    'ACCOUNTANT VS DIGITAL MARKETER': 'হিসাবরক্ষক বনাম ডিজিটাল মার্কেটার',
    'CAREER A': 'ক্যারিয়ার A',
    'CAREER B': 'ক্যারিয়ার B',
    'Pick your first path': 'প্রথম পথটি বেছে নিন',
    'Pick your second path': 'দ্বিতীয় পথটি বেছে নিন',
    'SAVED / PRESEEDED ROLE': 'সংরক্ষিত / নমুনা পেশা',
    'OR ENTER A CUSTOM ROLE': 'অথবা নিজের পেশা লিখুন',
    'EXPERIENCE LEVEL': 'অভিজ্ঞতার স্তর',
    'e.g. UX Researcher': 'যেমন: ইউএক্স গবেষক',
    'e.g. Product Manager': 'যেমন: প্রোডাক্ট ম্যানেজার',
    'COMPARE NOW ⚔️': 'এখনই তুলনা করুন ⚔️',
    'YOUR PERSONAL AI-ADAPTATION BLUEPRINT': 'আপনার ব্যক্তিগত এআই অভিযোজন পরিকল্পনা',
    '← NEW ROADMAP': '← নতুন রোডম্যাপ',
    'YOUR THREE-BUCKET GAME PLAN': 'আপনার তিন-ধাপের কর্মপরিকল্পনা',
    '01 AUTOMATE': '০১ স্বয়ংক্রিয় করুন',
    '02 AI-ASSISTED': '০২ এআই সহায়তা',
    '03 HUMAN MOAT': '০৩ মানবিক শক্তি',
    'AUTOMATE NOW': 'এখনই স্বয়ংক্রিয় করুন',
    'AI-ASSISTED': 'এআই-সহায়তায়',
    'HUMAN-ONLY MOAT': 'মানবিক দক্ষতার বিশেষ শক্তি',
    'WHY SHOULD WE HIRE YOU OVER AI?': 'এআইয়ের বদলে আপনাকে কেন নিয়োগ করব?',
    'WHY HIRE YOU OVER AI?': 'এআইয়ের বদলে আপনাকে কেন নিয়োগ করব?',
    '🎤 "WHY HIRE YOU OVER AI?" INTERVIEW PREP': '🎤 "এআইয়ের বদলে আপনাকে কেন নিয়োগ করব?" ইন্টারভিউ প্রস্তুতি',
    'WHAT RECRUITERS ARE TESTING:': 'নিয়োগকর্তা যা যাচাই করছেন:',
    'WINNING ANSWER FRAMEWORK': 'জয়ী উত্তরের কাঠামো',
    'COPY FRAMEWORK': 'উত্তরের কাঠামো কপি করুন',
    'PERSONAL READINESS / 60 SEC': 'ব্যক্তিগত প্রস্তুতি / ৬০ সেকেন্ড',
    'Personalize your score': 'আপনার স্কোর ব্যক্তিগত করুন',
    '🎯 PERSONALIZE MY SCORE (60s)': '🎯 আমার স্কোর ব্যক্তিগত করুন (৬০ সেকেন্ড)',
    'RETAKE': 'আবার দিন',
    'RETAKE QUIZ': 'কুইজ আবার দিন',
    'NEXT →': 'পরবর্তী →',
    '← BACK': '← পেছনে',
    'SAVE SCORE': 'স্কোর সংরক্ষণ',
    'Yes': 'হ্যাঁ',
    'Somewhat': 'কিছুটা',
    'No': 'না',
    'Do you use AI in your weekly workflow?': 'আপনি কি প্রতি সপ্তাহে কাজে এআই ব্যবহার করেন?',
    'Can you negotiate with clients and handle ambiguity?': 'আপনি কি ক্লায়েন্টের সঙ্গে দর-কষাকষি ও অনিশ্চয়তা সামলাতে পারেন?',
    'Do you verify outputs and take ownership of quality?': 'আপনি কি ফলাফল যাচাই করে মানের দায়িত্ব নেন?',
    'Do you share a public portfolio or real-world case studies?': 'আপনার কি উন্মুক্ত পোর্টফোলিও বা বাস্তব কাজের কেস স্টাডি আছে?',
    'Can you explain complex work as clear business outcomes?': 'জটিল কাজকে কি স্পষ্ট ব্যবসায়িক ফলাফলে ব্যাখ্যা করতে পারেন?',
    'PERSONALIZED SCORE:': 'ব্যক্তিগত স্কোর:',
    'PERSONALIZED': 'ব্যক্তিগত',
    '01 / 02 / 03': '০১ / ০২ / ০৩',
    '04 / HUMAN JUDGMENT IN ACTION': '০৪ / বাস্তবে মানবিক বিচারবোধ',
    'Practice role-specific questions that test judgment, ownership, and the human edge.': 'বিচারবোধ, দায়িত্ব এবং মানবিক দক্ষতা যাচাইয়ের পেশাভিত্তিক প্রশ্ন অনুশীলন করুন।',
    '05 / THE NEXT 30 DAYS': '০৫ / আগামী ৩০ দিন',
    'LESS SCROLLING. MORE DOING.': 'কম স্ক্রল। বেশি কাজ।',
    'Small moves. Real momentum. Check them off as you go.': 'ছোট পদক্ষেপ, বাস্তব অগ্রগতি। কাজ শেষ হলে চিহ্ন দিন।',
    '06 / SHOW YOUR EDGE': '০৬ / আপনার দক্ষতা তুলে ধরুন',
    'YOUR PROGRESS. YOUR PROOF.': 'আপনার অগ্রগতি। আপনার প্রমাণ।',
    'Make your roadmap shareable. Your next chapter looks good on you.': 'আপনার রোডম্যাপ শেয়ার করুন। পরের অধ্যায় শুরু হোক আত্মবিশ্বাসে।',
    '↓ DOWNLOAD PNG CARD': '↓ PNG কার্ড ডাউনলোড করুন',
    'PREPARING YOUR PNG…': 'আপনার PNG তৈরি হচ্ছে…',
    'MY 2026 AI-PROOF ROADMAP': 'আমার ২০২৬ এআই-প্রস্তুত রোডম্যাপ',
    'AI-LEVERAGE': 'এআই-সুবিধা',
    'YOUR ADVANTAGE': 'আপনার অগ্রাধিকার',
    'BUILT FOR THE AI ERA.': 'এআই যুগের জন্য তৈরি।',
    'AUTOMATE FIRST': 'প্রথমে স্বয়ংক্রিয় করুন',
    'MY HUMAN MOAT': 'আমার মানবিক শক্তি',
    'COPY PROMPT ↗': 'প্রম্পট কপি করুন ↗',
    'COPY PROMPT': 'প্রম্পট কপি করুন',
    'COPY-PASTE PROMPT': 'কপি-পেস্ট প্রম্পট',
    'COPIED! ✓': 'কপি হয়েছে! ✓',
    'LINK COPIED! ✓': 'লিংক কপি হয়েছে! ✓',
    'COPY MANUALLY': 'নিজে কপি করুন',
    'COPY ADDRESS BAR': 'অ্যাড্রেস বার থেকে কপি করুন',
    'Clear all saved roadmaps and checklist progress from this device?': 'এই ডিভাইসের সব সংরক্ষিত রোডম্যাপ ও অগ্রগতি মুছে দেবেন?',
    'UPGRADE YOUR RESUME FOR THE AI ERA': 'এআই যুগের জন্য আপনার রেজুমে উন্নত করুন',
    '⚡ UPGRADE BULLET →': '⚡ রেজুমে বাক্য উন্নত করুন →',
    'BULLET MUST BE 10–300 CHARACTERS.': 'রেজুমে বাক্য ১০–৩০০ অক্ষরের হতে হবে।',
    'Impact-Focused': 'প্রভাবকেন্দ্রিক',
    'AI-Workflow': 'এআই কর্মপ্রবাহ',
    'Leadership': 'নেতৃত্ব',
    'COPY': 'কপি করুন',
    'DELETE': 'মুছুন',
    'CLEAR ALL DATA': 'সব তথ্য মুছুন',
    'YOUR PERSONAL COMMAND CENTER': 'আপনার ব্যক্তিগত নিয়ন্ত্রণকেন্দ্র',
    'MY AI-PROOF HUB': 'আমার এআই-প্রস্তুতি হাব',
    'OVERALL AI-READINESS': 'সামগ্রিক এআই-প্রস্তুতি',
    'SAVED ROADMAPS': 'সংরক্ষিত রোডম্যাপ',
    'OPEN →': 'খুলুন →',
    'REPLACE-PROOF PRO': 'এআই-প্রস্তুত প্রো',
    'AI COPILOT': 'এআই সহকারী',
    'AI ADAPTER': 'এআই অভিযোজক',
    'AI CURIOUS': 'এআই সম্পর্কে কৌতূহলী',
    'Progress across every roadmap saved on this device.': 'এই ডিভাইসে সংরক্ষিত সব রোডম্যাপের অগ্রগতি।',
    'YOUR HUB IS READY.': 'আপনার হাব প্রস্তুত।',
    'View a roadmap to save it here automatically. Your progress stays on this device.': 'রোডম্যাপ দেখলে এটি এখানে সংরক্ষিত হবে। আপনার অগ্রগতি এই ডিভাইসেই থাকবে।',
    'Enter a valid job title or academic major (2–60 characters).': 'সঠিক পেশা বা বিষয় লিখুন (২–৬০ অক্ষর)।',
    'Request timed out after 20 seconds. Please try again.': '২০ সেকেন্ডে অনুরোধের সময় শেষ হয়েছে। আবার চেষ্টা করুন।',
    'Your score is ready, but browser storage is unavailable so it could not be saved.': 'আপনার স্কোর তৈরি হয়েছে, তবে ব্রাউজার স্টোরেজ বন্ধ থাকায় সংরক্ষণ করা যায়নি।',
    'Could not export the PNG in this browser. Please try again.': 'এই ব্রাউজারে PNG তৈরি করা যায়নি। আবার চেষ্টা করুন।',
    'Please enter a valid job title or academic major.': 'সঠিক পেশা বা শিক্ষার বিষয় লিখুন।',
    'Could not generate this roadmap. Please try again.': 'রোডম্যাপ তৈরি করা যায়নি। আবার চেষ্টা করুন।',
    'Could not load this roadmap. Please try again.': 'রোডম্যাপ লোড করা যায়নি। আবার চেষ্টা করুন।',
    'Could not compare these careers right now.': 'এই মুহূর্তে ক্যারিয়ার দুটির তুলনা করা যায়নি।',
    'Network error. Your currently displayed roadmap is still available.': 'নেটওয়ার্ক সমস্যা হয়েছে। বর্তমানে খোলা রোডম্যাপটি এখনও ব্যবহার করতে পারবেন।',
    'Load a roadmap before exporting.': 'এক্সপোর্ট করার আগে একটি রোডম্যাপ খুলুন।',
    'Bullet must be 10–300 characters.': 'রেজুমে বাক্য ১০–৩০০ অক্ষরের হতে হবে।',
    'Your browser storage is full or unavailable. The current roadmap still works for this session.': 'ব্রাউজার স্টোরেজ পূর্ণ বা অনুপলব্ধ। এই সেশনে রোডম্যাপ ব্যবহার করা যাবে।',
    'A safe fallback roadmap could not be loaded.': 'নিরাপদ বিকল্প রোডম্যাপ লোড করা যায়নি।',
    'Upgrade Your Resume for the AI Era': 'এআই যুগের জন্য আপনার রেজুমে উন্নত করুন'
  };

  const originals = new WeakMap();
  let language = 'en';

  function translateTextNode(node) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const original = originals.get(node);
    const trimmed = original.trim();
    if (!trimmed) return;
    let translation = language === 'bn' ? dictionary[trimmed] : trimmed;
    if (language === 'bn') {
      let match = trimmed.match(/^PERSONALIZED SCORE: (\d+)\/100$/);
      if (match) translation = 'ব্যক্তিগত স্কোর: ' + match[1] + '/100';
      match = trimmed.match(/^Q(\d+)$/);
      if (match) translation = 'প্রশ্ন ' + match[1];
      match = trimmed.match(/^(\d+) SAVED$/);
      if (match) translation = match[1] + ' সংরক্ষিত';
      match = trimmed.match(/^(\d+) \/ (\d+) TASKS$/);
      if (match) translation = match[1] + ' / ' + match[2] + 'টি কাজ';
      match = trimmed.match(/^(\d+) \/ (\d+) TASKS COMPLETED$/);
      if (match) translation = match[1] + ' / ' + match[2] + 'টি কাজ সম্পন্ন';
      match = trimmed.match(/^(WEEK|TASK|WORKFLOW|YOUR EDGE) 0(\d+)$/);
      if (match) {
        const prefixes = { WEEK: 'সপ্তাহ', TASK: 'কাজ', WORKFLOW: 'কর্মপ্রবাহ', 'YOUR EDGE': 'আপনার শক্তি' };
        translation = prefixes[match[1]] + ' ' + match[2];
      }
    } else {
      let match = trimmed.match(/^ব্যক্তিগত স্কোর: (\d+)\/100$/);
      if (match) translation = 'PERSONALIZED SCORE: ' + match[1] + '/100';
      match = trimmed.match(/^প্রশ্ন (\d+)$/);
      if (match) translation = 'Q' + match[1];
    }
    if (translation) {
      const start = original.indexOf(trimmed);
      node.nodeValue = original.slice(0, start) + translation + original.slice(start + trimmed.length);
    }
  }

  function translateTree(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
  }

  function setLanguage(nextLanguage, persist) {
    language = nextLanguage === 'bn' ? 'bn' : 'en';
    document.documentElement.lang = language;
    const button = document.getElementById('lang-toggle');
    if (button) button.setAttribute('aria-pressed', language === 'bn' ? 'true' : 'false');
    translateTree(document.body);
    if (persist) {
      try { localStorage.setItem('lang', language); }
      catch (error) { console.error('Could not save language preference:', error); }
    }
  }

  window.rpmLanguage = function () { return language; };
  window.rpmTranslate = function (text) { return language === 'bn' ? (dictionary[text] || text) : text; };
  const languageButton = document.getElementById('lang-toggle');
  if (languageButton) languageButton.addEventListener('click', function () {
    setLanguage(language === 'en' ? 'bn' : 'en', true);
  });
  document.addEventListener('DOMContentLoaded', function () {
    let savedLanguage = 'en';
    try { savedLanguage = localStorage.getItem('lang') === 'bn' ? 'bn' : 'en'; }
    catch (error) { console.error('Could not read language preference:', error); }
    setLanguage(savedLanguage, false);
    const observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
          else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node);
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();
