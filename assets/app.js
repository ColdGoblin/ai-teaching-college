(function () {
  const S = window.SITE;
  const J = S.journeys;
  const app = document.getElementById("app");

  // ---------- storage (per visitor, this browser only) ----------
  const store = {
    get(key, fallback) {
      try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } // the caller tells the learner
    },
  };

  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  // Hebrew has no Roman numerals in daily use: digits there, Roman numerals only in the English UI
  const NUM = (i) => (lang === "en" ? ROMAN[i] : String(i + 1));

  // ---------- language ----------
  // Complete source translations are applied to content in memory; learner data stays untouched.
  const T = {
    he: {
      dir: "rtl", skip: "דילוג לתוכן", search: "חיפוש סדנה, סרטון או מצגת", searchLabel: "חיפוש באתר", noResults: "לא נמצאו תוצאות",
      menu: "תפריט", langBtn: "EN", langTitle: "Switch to English",
      nav: { home: "ראשי", start: "המסלול שלי", portfolio: "התוצרים שלי", all: "כל החומרים", about: "אודות" },
      pr: {
        badge: "תרגול", labBadge: "התנסות", agentic: "להרחבה: כלים סוכניים", predict: "מה כתבתי בהתחלה", predictFirst: "לפני שמתחילים:", predictPh: "כתבו כאן לפני שאתם צופים או מעיינים. נחזור לזה בסוף.", predictEmpty: "עוד לא כתבתם. אפשר לכתוב בתיבה שבראש העמוד.", advanced: "אתגר למתקדמים", goal: "המטרה", steps: "מה עושים", template: "תבנית להעתקה", copy: "העתקה", copied: "הועתק ✓",
        why: "למה זה חשוב", watch: "לפני שמתחילים, צפו בקטע:", tplN: (n) => `תבנית ${n}`, reflect: "שאלות לחשיבה (כתבו תשובה קצרה למטה)", pitfall: "מלכודת נפוצה",
        quiz: "שאלת הבנה", right: "נכון!", wrong: "לא בדיוק.", check: "בדיקה עצמית", output: (o) => `מה יצא לי? (${o})`,
        notePh: "הדביקו כאן קישור לתוצר, וכתבו תשובות קצרות לשאלות החשיבה", saved: "נשמר בדפדפן שלכם", allMine: "לכל התוצרים שלי",
        nudge: "רגע לפני שממשיכים: יש כאן תרגול קצר. כמה דקות של תרגול שוות יותר משעה של צפייה.", nudgeMins: (m) => `רגע לפני שממשיכים: יש כאן תרגול של כ-${m} דקות. תרגול קצר שווה יותר משעה של צפייה.`, toPractice: "לתרגול", skip: "להמשיך בכל זאת",
        inPath: "✎ תרגול",
        pfTitle: "התוצרים שלי", pfIntro: "ההערות, הסימונים והקישורים בתיק נשמרים בדפדפן הזה בלבד, ללא סנכרון בין מכשירים. כדאי להעתיק או להוריד גיבוי. בנפרד, סיכום הסיום נשלח למרצה באמצעות טופס חיצוני רק לאחר הסכמה ושליחה; השם שבדיפלומה אינו נשלח.",
        pfEmpty: "עוד לא שמרתם תוצרים. התרגולים מופיעים בצעדים המרכזיים של המסלול.", pfCopy: "העתקת הכל", pfDownload: "הורדה כקובץ",
        pfChecks: (a, b) => `${a}/${b} בדיקות`, pfOpen: "לתרגול",
        safetyTitle: "לפני שמעלים או מחברים",
        earlySafety: "לפני עבודה בכלי חיצוני",
        earlySafetyText: "השתמשו בדוגמה בדויה או בחומר ציבורי ללא מידע אישי. אל תעלו מידע המזהה תלמידים או עמיתים. ספק הכלי עשוי לשמור ולעבד את החומר; בדקו את מדיניותו ואת הנחיות המוסד לפני העלאה או חיבור חשבון.",
        privacyDetails: "פרטיות ושמירת מידע באתר ובכלים חיצוניים",
        safety: "השתמשו בחומר ציבורי או בדוי. אל תעלו שמות, ציונים, תמונות או מסמכים של תלמידים או עמיתים. ספק הכלי עשוי לשמור ולעבד מידע לפי תנאיו. ההערות והסימונים באתר נשמרים בדפדפן בלבד; סיכום הסיום נשלח למרצה באמצעות טופס חיצוני רק לאחר הסכמה ושליחה. השם שבדיפלומה אינו נשלח. אין לכם חשבון או כפתור מתאים? אפשר להשתמש בתבנית להעתקה ולעבוד בלי לחבר שום דבר.",
        status: (a, b, c) => [a && "עברתי על החומר", b && "שמרתי תוצר", c && "בדקתי לפי הקריטריונים, בדיווח עצמי"].filter(Boolean).join(" · "),
        statusNone: "עוד לא התחלתם", statusHint: "אפשר להמשיך בלי תוצר. סימון הקריטריונים הוא בדיקה עצמית, ואינו ציון או אישור איכות חיצוני.",
        saveFail: "השמירה בדפדפן נכשלה (אולי גלישה פרטית או שהזיכרון מלא). מה שכתבתם עדיין על המסך: העתיקו או הורידו אותו עכשיו. השמירה באתר היא רק בדפדפן הזה, לא בין מכשירים.",
      },
      heroEyebrow: "פקולטה למורים סקרנים", heroH1a: "ללמוד ללמד עם", heroH1b: "בינה מלאכותית",
      heroLead: "מסורת של הוראה, עם מכונה שלא מתעייפת. שלוש שאלות קצרות, ואתם בדרך לתואר של כבוד – בקצב שלכם, על הקורס שלכם.",
      heroCta: "מתחילים את הסמסטר · 2 דקות", heroBrowse: "או לעיין בקטלוג המלא",
      portraitCaption: "פרופ׳ (כמעט) עידן שביט, ראש הקתדרה",
      heroNote: "ההרשמה היא רק בקריצה: בלי חשבון, בלי סיסמה ובלי תשלום. שלוש שאלות קצרות, ומסלול אישי שנשמר בדפדפן שלכם בלבד.",
      examIntro: "שלוש שאלות קצרות, בלי ציון ובלי חשבון. התשובות רק קובעות איזה מסלול תקבלו, ואפשר לשנות אותן בכל רגע.",
      howTitle: "תקנון הלימודים",
      how: [["עונים על שלוש שאלות", "רמה, נושא, וכמה זמן יש לכם בשבוע."], ["לומדים ביחידות קצרות", "בכל פעם יחידה אחת, בגודל שמתאים לזמן שלכם."], ["מתרגלים על הקורס שלכם", "בכל יחידה מוצג זמן לקריאה, לתרגול ולבדיקה עצמית. במסלול תכנון למתחילים בקצב חצי שעה מתחילים במעבדה של 15 דקות."]],
      qCount: (i, n) => `שאלה ${i} מתוך ${n}`, back: "חזרה", exam: "בחינת קבלה",
      q: ["מה רמת הניסיון שלך עם בינה מלאכותית?", "מה הכי חשוב לך ללמוד?", "כמה זמן יש לך ללמידה בשבוע?"],
      multiHint: "אפשר לבחור נושא אחד או כמה. המסלול יחבר ביניהם בלי לחזור על אותו חומר פעמיים.",
      goalsNext: (n) => n ? (n === 1 ? "המשך עם נושא אחד ←" : `המשך עם ${n} נושאים ←`) : "בחרו לפחות נושא אחד",
      pubRead: "לקריאת המאמר", pubSite: "להרצאה באתר",
      ready: "המסלול שלך מוכן", start: "נתחיל", continueBtn: "להמשיך", fullPath: "למסלול המלא", changePath: "לבנות מסלול אחר",
      pathSummary: (units, per, weeks) => `${units} יחידות · עד כ-${per} דק' כל אחת · בקצב שבחרתם כ-${weeks} שבועות`,
      unit: (n) => `יחידה ${n}`, unitDone: "הושלמה", optional: "לא חובה",
      nextTitle: "הצעד הבא שלך", hello: "ברוכים השבים",
      unitsProgress: (a, b) => `${a} מתוך ${b} יחידות הושלמו`,
      allDoneTitle: "סיימתם את המסלול!", allDoneText: "כל הכבוד. אפשר להוסיף נושא למסלול, וההתקדמות שלכם נשמרת.", otherGoal: "להוסיף נושא:",
      unitDoneToast: (n) => `כל הכבוד! סיימתם את יחידה ${n}.`, pathDoneToast: "כל הכבוד! סיימתם את כל המסלול.",
      exploreTitle: "לחקור עוד", exploreIntro: "כל החומרים באתר, למי שרוצה לדפדף בעצמו.",
      cards: {
        kaye: ["הכשרת קיי", "תשע סדנאות למרצי המכללה"],
        bonus: ["סדנאות בונוס", "סדנאות מלאות מחוץ לתוכנית"],
        mini: ["מיני-סרטונים", "איך עושים… בכמה דקות"],
        library: ["ספריית מצגות", "כל המצגות לפי נושא"],
      },
      progressOf: (a, b) => `${a} מתוך ${b} הושלמו`,
      kayeEyebrow: "המסלול המרכזי", kayeTitle: "סדנאות הכשרת קיי",
      kayeIntro: (n) => `${n} סדנאות למרצי המכללה, לפי סדר התוכנית.`,
      dataEyebrow: "השתלמות למורים", bonusEyebrow: "חומרי בונוס", bonusTitle: "סדנאות נוספות",
      miniEyebrow: "איך עושים…", miniTitle: "מיני-סרטונים לפי כלי", miniIntro: "סרטונים קצרים על פעולה אחת בכל פעם.",
      libEyebrow: "ספרייה", libTitle: "כל המצגות לפי נושא", libFilter: "סינון לפי שם מצגת", libNone: "אין מצגות שמתאימות לסינון.",
      aboutEyebrow: "אודות", aboutPubs: "פרסומים", aboutContact: "יצירת קשר",
      home: "ראשי", workshop: "סדנה", session: "מפגש", of: "מתוך",
      noVideo: "ללא הקלטה", noDeck: "ללא מצגת", done: "הושלם", recHidden: "ההקלטה אינה זמינה כרגע", recHiddenChip: "הקלטה לא זמינה כרגע",
      learnTitle: "בסוף תדעו", tabRec: "הקלטה", tabDeck: "מצגת", tabFiles: "חומרים",
      openYT: "צפייה ביוטיוב", openDrive: "פתיחה בדרייב", fullscreen: "פתיחה במסך מלא",
      noVideoText: (u) => `ל${u} הזה אין הקלטה.`, noDeckText: (u) => `ל${u} הזה עדיין לא צורפה מצגת.`,
      loadingDeck: "טוען מצגת…", play: "הפעלת הסרטון",
      hasHighlights: "יש קטעים מומלצים",
      chaptersTitle: "מה לראות", chaptersIntro: "אין צורך לראות הכל. אפשר לקפוץ ישר לקטעים האלה:",
      taskTitle: "נסו בעצמכם",
      taskFallback: { video: "רשמו דבר אחד מהסרטון שתנסו השבוע.", deck: "רשמו רעיון אחד מהמצגת שתיישמו בקורס שלכם.", lesson: "רשמו דבר אחד מהסדנה שתנסו בשיעור הקרוב." },
      deeper: "להעמקה", shortVideos: "סרטונים קצרים", moreDecks: "מצגות נוספות", moreHere: "רוצים עוד?",
      prev: "הקודם", next: "הבא", markWatched: "סימנתי שסיימתי", watched: "✓ סיימתי",
      stepHead: (u, i, n, m) => `${u} · צעד ${i} מתוך ${n} · אומדן כ-${m} דק'`,
      timeSplit: (w, d) => `צפייה או קריאה ${w} · תרגול ובדיקה ${d}`, estimate: "אומדן תכנון, עוד לא נמדד עם לומדים",
      part: (n) => (n === 1 ? "ישיבה 1: צפייה וניבוי" : "ישיבה 2: תרגול ובדיקה"),
      segTitle: "הצעת קטע לפי כותרות הפרקים, תוכנו טרם אומת", segPlay: (a, b) => `לצפייה ב-${a}–${b}`, segFull: (m) => `ההקלטה המלאה (${m} דק') היא להרחבה, לא חובה.`,
      finishNext: "סיימתי · לצעד הבא ←", finishLast: "סיימתי את המסלול", notYet: "עוד לא, אחזור לזה אחר כך", backToPath: "→ המסלול שלי",
      moreFrom: (t) => `עוד מ-${t}`, partOf: "מופיע בסדנה", moreInTopic: "עוד בנושא",
      kind: { rec: "הקלטת סדנה", recSession: "הקלטת מפגש", materials: "מצגת וחומרים", video: "סרטון קצר", deck: "מצגת לעיון" },
      mins: (m) => `${m} דק'`,
      enNotice: "", footerYT: "ערוץ היוטיוב",
    },
    en: {
      dir: "ltr", skip: "Skip to content", search: "Search workshops, videos, slides", searchLabel: "Search the site", noResults: "No results",
      menu: "Menu", langBtn: "HE", langTitle: "Switch to Hebrew",
      nav: { home: "Home", start: "My path", portfolio: "My work", all: "All materials", about: "About" },
      pr: {
        badge: "Practice", labBadge: "Hands-on", agentic: "Going further: agentic tools", predict: "What I wrote first", predictFirst: "Before you start:", predictPh: "Write here before watching or reading. We will come back to it.", predictEmpty: "Nothing yet. You can write it in the box at the top of the page.", advanced: "Advanced challenge", goal: "Goal", steps: "What to do", template: "Template to copy", copy: "Copy", copied: "Copied ✓",
        why: "Why it matters", watch: "Before you start, watch:", tplN: (n) => `Template ${n}`, reflect: "Questions to think about (answer briefly below)", pitfall: "Common pitfall",
        quiz: "Check your understanding", right: "Correct!", wrong: "Not quite.", check: "Self-check", output: (o) => `What did you make? (${o})`,
        notePh: "Paste a link to your work, and answer the thinking questions briefly", saved: "Saved in your browser", allMine: "All my work",
        nudge: "Before you move on: there is a short practice here. A few minutes of practice is worth more than an hour of watching.", nudgeMins: (m) => `Before you move on: there is a practice of about ${m} minutes here. A short practice is worth more than an hour of watching.`, toPractice: "Go to practice", skip: "Continue anyway",
        inPath: "✎ Practice",
        pfTitle: "My work", pfIntro: "The notes, check marks and links in this portfolio are stored only in this browser, without syncing across devices. Copy or download a backup. Separately, your final reflection is sent to the lecturer through an external form only after consent and submission; the name on your diploma is not sent.",
        pfEmpty: "Nothing saved yet. Practices appear in the main steps of your path.", pfCopy: "Copy all", pfDownload: "Download as file",
        safetyTitle: "Before you upload or connect",
        earlySafety: "Before working in an external tool",
        earlySafetyText: "Use an invented example or public material without personal information. Do not upload information that identifies students or colleagues. The tool provider may store and process the material; check its policy and your institution’s guidance before uploading or connecting an account.",
        privacyDetails: "Privacy and data storage on this site and in external tools",
        safety: "Use public or invented material. Do not upload names, grades, photos or documents of students or colleagues. External tool providers may store and process information under their terms. Site notes and check marks are stored only in this browser; your final reflection is sent to the lecturer through an external form only after consent and submission. The name on your diploma is not sent. No account or matching button? Use the copyable template and work without connecting anything.",
        status: (a, b, c) => [a && "went through the material", b && "saved an output", c && "self-checked against the criteria"].filter(Boolean).join(" · "),
        statusNone: "not started yet", statusHint: "You may continue without an output. Criteria checks are self-reported, not an external quality assessment.",
        saveFail: "Saving in this browser failed (private browsing or full storage?). Your text is still on screen: copy or download it now. The site saves only in this browser, not across devices.",
        pfChecks: (a, b) => `${a}/${b} checks`, pfOpen: "Open practice",
      },
      heroEyebrow: "Faculty of Curious Teachers", heroH1a: "Learning to teach with", heroH1b: "artificial intelligence",
      heroLead: "A tradition of teaching, with a machine that never tires. Three short questions start your personal learning path, at your pace, using your own course.",
      heroCta: "Start the semester · 2 min", heroBrowse: "or browse the full catalogue",
      portraitCaption: "Prof. (almost) Idan Shavit, Head of Chair",
      heroNote: "The \"enrolment\" is tongue-in-cheek: no account, no password, no payment. Answer three short questions and get a personal learning path, saved only in your browser.",
      examIntro: "Three short questions, no grade and no account. Your answers only decide which path you get, and you can change them any time.",
      howTitle: "Course regulations",
      how: [["Answer three questions", "Your level, topic and weekly time."], ["Learn in short units", "One unit at a time, sized to your time."], ["Practise on your own course", "A 5-minute task at every step."]],
      qCount: (i, n) => `Question ${ROMAN[i - 1]} of ${ROMAN[n - 1]}`, back: "Back", exam: "Entrance exam",
      q: ["How much experience do you have with AI?", "What do you most want to learn?", "How much time do you have each week?"],
      multiHint: "Pick one topic or several. The path combines them without repeating material.",
      goalsNext: (n) => n ? (n === 1 ? "Continue with one topic →" : `Continue with ${n} topics →`) : "Pick at least one topic",
      pubRead: "Read the article", pubSite: "Talk on this site",
      ready: "Your path is ready", start: "Start", continueBtn: "Continue", fullPath: "Full path", changePath: "Build a different path",
      pathSummary: (units, per, weeks) => `${units} units · up to ~${per} min each · about ${weeks} weeks at your pace`,
      unit: (n) => `Unit ${n}`, unitDone: "Done", optional: "Optional",
      nextTitle: "Your next step", hello: "Welcome back",
      unitsProgress: (a, b) => `${a} of ${b} units done`,
      allDoneTitle: "You finished the path!", allDoneText: "Well done. Pick another topic; your progress is kept.", otherGoal: "Another topic:",
      unitDoneToast: (n) => `Well done! Unit ${n} complete.`, pathDoneToast: "Well done! You finished the whole path.",
      exploreTitle: "Explore more", exploreIntro: "Everything on the site, for browsing on your own.",
      cards: {
        kaye: ["Kaye training", "Nine workshops for lecturers"],
        bonus: ["Bonus workshops", "Full workshops outside the programme"],
        mini: ["Short videos", "How-to in a few minutes"],
        library: ["Slide library", "All decks by topic"],
      },
      progressOf: (a, b) => `${a} of ${b} done`,
      kayeEyebrow: "Core track", kayeTitle: "Kaye College training workshops",
      kayeIntro: (n) => `${n} workshops for lecturers, in programme order.`,
      dataEyebrow: "Teacher course", bonusEyebrow: "Bonus", bonusTitle: "More workshops",
      miniEyebrow: "How to…", miniTitle: "Short videos by tool", miniIntro: "Short videos, one task at a time.",
      libEyebrow: "Library", libTitle: "All slide decks by topic", libFilter: "Filter by title", libNone: "No decks match the filter.",
      aboutEyebrow: "About", aboutPubs: "Publications", aboutContact: "Contact",
      home: "Home", workshop: "workshop", session: "session", of: "of",
      noVideo: "No recording", noDeck: "No slides", done: "Done", recHidden: "The recording is not available at the moment.", recHiddenChip: "Recording unavailable",
      learnTitle: "You will learn", tabRec: "Recording", tabDeck: "Slides", tabFiles: "Materials",
      openYT: "Watch on YouTube", openDrive: "Open in Drive", fullscreen: "Open full screen",
      noVideoText: () => "There is no recording for this item.", noDeckText: () => "No slides have been added yet.",
      loadingDeck: "Loading slides…", play: "Play video",
      hasHighlights: "highlights available",
      chaptersTitle: "What to watch", chaptersIntro: "No need to watch it all. Jump straight to these parts:",
      taskTitle: "Try it yourself · 5 min",
      taskFallback: { video: "Note one thing from the video to try this week.", deck: "Note one idea from the slides to use in your course.", lesson: "Note one thing from the workshop to try in your next class." },
      deeper: "Going deeper", shortVideos: "Short videos", moreDecks: "More slides", moreHere: "Want more?",
      prev: "Previous", next: "Next", markWatched: "Mark as done", watched: "✓ Done",
      stepHead: (u, i, n, m) => `${u} · step ${i} of ${n} · est. ~${m} min`,
      timeSplit: (w, d) => `watch or read ${w} · practise and check ${d}`, estimate: "planning estimate, not yet measured with learners",
      part: (n) => (n === 1 ? "Sitting 1: watch and predict" : "Sitting 2: practise and check"),
      segTitle: "Recommended segment for your path", segPlay: (a, b) => `Watch ${a}–${b}`, segFull: (m) => `The full recording (${m} min) is optional extra.`,
      finishNext: "Done · next step →", finishLast: "I finished the path", notYet: "Not yet, I'll come back later", backToPath: "← My path",
      moreFrom: (t) => `More from ${t}`, partOf: "Part of", moreInTopic: "More on this topic",
      kind: { rec: "Workshop recording", recSession: "Session recording", materials: "Slides and materials", video: "Short video", deck: "Slides" },
      mins: (m) => `${m} min`,
      enNotice: "Site text is available in English. Original recordings and slides retain their source language.", footerYT: "YouTube channel",
    },
  };
  let lang = store.get("lang", "he") === "en" ? "en" : "he";
  const t = () => T[lang];
  const L = (obj, key) => obj?.[key];
  const tr = (text) => window.SiteI18n.text(text);
  const bi = (he, en) => lang === "en" ? en : he;

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = (iso) =>
    iso ? new Date(iso + "T12:00:00").toLocaleDateString(lang === "en" ? "en-GB" : "he-IL", { day: "numeric", month: "long", year: "numeric" }) : "";
  const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const ytWatch = (id) => `https://www.youtube.com/watch?v=${id}`;
  const ytEmbed = (id, start) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start ? `&start=${start}` : ""}`;
  const gammaDoc = (id) => `https://gamma.app/docs/${id}`;
  const gammaEmbed = (id) => `https://gamma.app/embed/${id}`;
  const drivePreview = (id) => `https://drive.google.com/file/d/${id}/preview`;
  const driveView = (id) => `https://drive.google.com/file/d/${id}/view`;
  const driveThumb = (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w1280`;
  const fileUrl = (f) => (f.doc ? `https://docs.google.com/document/d/${f.doc}/edit` : driveView(f.drive));
  const toSec = (ts) => ts.split(":").map(Number).reduce((a, b) => a * 60 + b, 0);
  const toMinutes = (dur) => {
    if (!dur) return 10; // a deck ≈ 10 minutes of reading
    const p = dur.split(":").map(Number);
    return p.length === 3 ? p[0] * 60 + p[1] : Math.max(1, p[0] + Math.round(p[1] / 60));
  };
  const mmss = (sec) => { const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s2 = String(sec % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${s2}` : `${m}:${s2}`; };
  // ---------- time model (planning estimates, not measured times) ----------
  // a step = material (the recommended segment, not the whole recording) + doing (the practice's own time, which includes checking)
  const SEG_MIN = 180, SEG_MAX = 900; // a recommended segment is 3-15 minutes
  function segmentFor(w, p) {
    if (w?.primaryVideo || !w?.video?.id) return null;
    const ch = w.chapters || [];
    const start = p?.watch?.[0] || ch[0]?.[0];
    if (!start) return null;
    const from = toSec(start);
    const next = ch.map((c) => toSec(c[0])).filter((x) => x > from).sort((a, b) => a - b)[0];
    const full = w.video.dur ? toSec(w.video.dur) : null;
    let to = next ?? full ?? from + SEG_MAX;
    to = Math.min(to, from + SEG_MAX, full ?? Infinity);
    to = Math.max(to, Math.min(from + SEG_MIN, full ?? from + SEG_MIN));
    const title = p?.watch?.[1] || ch.find((c) => toSec(c[0]) === from)?.[1] || "";
    return { from, to, title, vid: w.video.id };
  }
  const practiceMins = (ref) => { const m = String(PR[ref] ? L(PR[ref], "time") || "" : "").match(/\d+/); return m ? Number(m[0]) : 0; };

  // ---------- indexes ----------
  const lessons = [...S.workshops, ...S.bonus];
  const listOf = (w) => (S.workshops.includes(w) ? S.workshops : S.bonus);
  const sectionOf = (w) => (S.workshops.includes(w) ? "kaye" : "bonus");

  const allVideos = new Map();
  S.mini.forEach((g) => g.items.forEach((v) => allVideos.set(v.id, { ...v, tool: g.tool })));
  lessons.forEach((w) => w.video?.id && !allVideos.has(w.video.id) && allVideos.set(w.video.id, { id: w.video.id, title: w.title, dur: w.video.dur, lesson: w.id }));

  const allGammas = new Map();
  S.library.forEach((tp) => tp.items.forEach(([id, title]) => !id.startsWith("drive:") && allGammas.set(id, { id, title, topic: tp.topic })));
  lessons.forEach((w) => w.gamma && !allGammas.has(w.gamma.id) && allGammas.set(w.gamma.id, { id: w.gamma.id, title: w.gamma.title }));
  Object.entries(S.extraGammas || {}).forEach(([id, title]) => !allGammas.has(id) && allGammas.set(id, { id, title }));
  const gammaTitle = (id) => allGammas.get(id)?.title || t().kind.deck;

  const lessonsUsingVideo = (id) => lessons.filter((w) => w.related?.videos?.includes(id));
  const lessonsUsingDeck = (id) => lessons.filter((w) => w.gamma?.id === id || w.related?.gammas?.includes(id));

  // ---------- learner state ----------
  // refs: lesson id ("w3"), "v:<youtube id>", "g:<gamma id>"
  // keep a damaged record instead of silently replacing it; new fields are added, old ones never reset
  (() => {
    try {
      const raw = localStorage.getItem("journey-v1");
      if (raw) { const v = JSON.parse(raw); if (!v || typeof v !== "object" || Array.isArray(v)) throw 0; }
    } catch { try { localStorage.setItem("journey-v1-damaged-" + Date.now(), localStorage.getItem("journey-v1")); } catch {} }
  })();
  let journey = { level: null, goal: null, goals: [], pace: null, done: [], ...store.get("journey-v1", {}) };
  if (!Array.isArray(journey.done)) journey.done = [];
  if (!journey.practice || typeof journey.practice !== "object") journey.practice = {};
  if (!Array.isArray(journey.goals)) journey.goals = [];
  if (journey.goal && !journey.goals.length) journey.goals = [journey.goal]; // older single-topic paths
  let saveFailed = false;
  const saveFailBanner = () =>
    `<div class="notice notice--alert" role="alert" data-save-fail><p>${esc(t().pr.saveFail)}</p><p class="pf__tools"><button type="button" class="btn" data-pf-copy>${t().pr.pfCopy}</button><button type="button" class="btn btn--ghost" data-pf-download>${t().pr.pfDownload}</button></p></div>`;
  const saveJourney = () => {
    journey.goal = journey.goals[0] || null;
    saveFailed = !store.set("journey-v1", journey);
    const shown = app.querySelector("[data-save-fail]");
    if (saveFailed && !shown) app.insertAdjacentHTML("afterbegin", saveFailBanner());
    if (!saveFailed && shown) shown.remove();
    return !saveFailed;
  };
  const hasPath = () => !!(journey.level && journey.goals.length && journey.pace);
  const myGoals = () => journey.goals.map((id) => J.goals.find((x) => x.id === id)).filter(Boolean);
  const goalLabels = () => myGoals().map((g) => L(g, "label")).join(" · ");
  let goalPick = null; // topics being picked in the onboarding (several allowed)
  const isDone = (ref) => journey.done.includes(ref);
  const setDone = (ref, on) => {
    journey.done = on ? [...new Set([...journey.done, ref])] : journey.done.filter((r) => r !== ref);
    saveJourney();
  };
  let flash = null; // one-time message shown on the next page
  let jumpToPractice = false; // scroll to the practice card after the next page renders

  function resolveRef(ref) {
    if (ref.startsWith("v:")) {
      const v = allVideos.get(ref.slice(2));
      if (!v) return null;
      const watch = toMinutes(v.dur), doing = practiceMins(ref) || 5;
      return { ref, title: v.title, href: `#v-${v.id}`, kind: t().kind.video, watch, doing, mins: watch + doing, type: "video" };
    }
    if (ref.startsWith("g:")) {
      const id = ref.slice(2);
      const doing = practiceMins(ref) || 5;
      return { ref, title: gammaTitle(id), href: `#g-${id}`, kind: t().kind.deck, watch: 10, doing, mins: 10 + doing, type: "deck" };
    }
    const w = lessons.find((x) => x.id === ref);
    if (!w) return null;
    const seg = segmentFor(w, PR[ref]);
    const watch = seg ? Math.round((seg.to - seg.from) / 60) : w.video ? 15 : 10;
    const doing = practiceMins(ref) || 5;
    const fullMins = w.video?.dur ? toMinutes(w.video.dur) : null;
    return { ref, title: L(w, "title"), href: `#${w.id}`, kind: !w.video ? t().kind.materials : t().kind.rec, watch, doing, mins: watch + doing, seg, fullMins, type: "lesson", highlights: !!w.chapters?.length };
  }

  // the path: stages → steps → units sized to the learner's weekly time
  function pathStages() {
    const gs = myGoals();
    if (!gs.length) return [];
    // several topics: their steps are merged stage by stage, without repeats
    const seen = new Set();
    const pick = (refs) => refs.filter((r) => !seen.has(r) && seen.add(r));
    const all = (k) => gs.flatMap((g) => g[k] || []);
    const st = (key, refs, optional = false) => ({ key, refs: pick(refs), optional });
    const stages =
      journey.level === "beginner"
        ? [st("foundations", J.foundations), st("extra", J.foundationsExtra || [], true), st("core", all("core")), st("responsibility", J.responsibility)]
        : journey.level === "intermediate"
        ? [st("core", all("core")), st("deeper", all("deeper")), st("responsibility", J.responsibility)]
        : [st("core", all("core")), st("deeper", all("deeper")), st("advanced", all("advanced"))];
    stages.push(st("bonus", all("bonus"), true));
    return stages.map((s) => ({ ...s, items: s.refs.map(resolveRef).filter(Boolean) }));
  }
  // Hebrew route only. A block is a complete, timed exercise, independent of the full workshop.
  const biasRef = "g:2fp45rdb7w4o4a9";
  const mini = ["פתיחת שיעור • מעבדה קצרה", [
    "בכיתה ו׳ בדויה לומדים להבחין בין עובדה לדעה. הכנו מראש שתי הצעות בסגנון של כלי בינה מלאכותית. אין צורך בחשבון.",
    "א. ״מה ההבדל בין עובדה לדעה?״",
    "ב. ״הספר כולל 80 עמודים והוא נפלא. איזה חלק אפשר לבדוק ואיך?״",
    "בחרו הצעה אחת, נסחו אותה מחדש כשאלה לתלמידים ונמקו את השינוי בשורה אחת.",
    "לבחירה בלבד: בקשו שתי הצעות נוספות בכלי מאושר, בלי להזין פרטים אישיים."
  ], "פתיחה בניסוח שלי ושאלה לתלמידים", "השאלה מבקשת מהתלמידים להבחין ולנמק"];
  const activities = {
    w1: [
      ["תכנון והתאמה", "המשיכו מהפתיחה. נסחו מטרה נצפית, תכננו מיון של ארבע אמירות בזוגות וכתבו כרטיס יציאה. ציינו מה בתשובה יעיד על השגת המטרה.", "מטרה, פעילות, כרטיס יציאה ומדד הצלחה", "הבדיקה מודדת את המטרה שניסחתי"],
      ["בדיקת המערך והעברה", "בכיתה חדשה נותרו שמונה דקות ולמחצית מהכיתה קשה לקרוא. נסו את המערך בעל פה, אתרו שלב שאינו מתאים ושנו את ההוראה ואת הבדיקה.", "הוראה מתוקנת ובדיקת הבנה בעל פה", "בדקתי שהפעילות אפשרית בזמן הנתון"]
    ],
    [biasRef]: [
      ["זיהוי ובדיקת הטיה", "כלי המליץ על קורס העשרה רק לדוברי עברית בבית. החליפו את שפת הבית בשני פרופילים בדויים בעלי אותן יכולות. איזו החלטה הייתה משתנה ללא הצדקה?", "שני פרופילים, ההבדל והראיה להטיה", "שיניתי רק מאפיין אחד"],
      ["החלטה ותיקון", "כלי ממליץ לדחות מועמדת כי אין לה מחשב בבית. החליטו מה לדחות בהמלצה, כתבו תשובה חלופית ונסו אותה גם למועמד עם מחשב.", "החלטה מתוקנת ומבחן הוגנות", "הקריטריון רלוונטי ללמידה בשני המצבים"]
    ],
    w8: [
      ["השוואת זמנים", "השתמשו בחבילת המקורות שלמעלה. בצעו את שתי המדידות ובדקו כל פרט מול המקור.", "שני זמנים, תיקונים והודעה מתוקנת", "כללתי בדיקה ותיקון בזמן"],
      ["חוזה עבודה והקראה", "חזרו לתוצאות. חלקו את העבודה בין אדם לכלי, דחו חלופה ונמקו מה לא תאצילו. קראו בקול, סמנו הפסקות ותקנו את התסריט.", "חוזה עבודה ותסריט מתוקן לקהל שבחרתי", "ציינתי מי אחראי לאישור ומה אסור למסור"]
    ]
  };
  const briefs = {
    w2:"כרזה נגישה למפגש מדעי", w3:"פעילות זוגית להשוואת שני הסברים", w4:"מחוון למשוב על טיעון", w5:"הוראות לעוזר משוב",
    w6:"תקציר בדוק של שתי טענות", w7:"אפיון כלי כיתתי ותרשים מסך", w9:"תסריט חזותי להסבר מושג",
    b4:"גרסה ראשונה של כלי כיתתי"
  };
  function blockOf(source, index, spec, mins) {
    const ref = "lab-" + source.ref.replace(":", "-") + "-" + index;
    return {ref, source, spec, title:spec[0], href:"#"+ref, kind:"תרגול ממוקד", mins, watch:mins===15?3:5, doing:mins-(mins===15?3:5)};
  }
  function splitStep(s) {
    if (s.optional || s.mins <= 30) return [s];
    const target = briefs[s.ref] || s.title;
    const pair = activities[s.ref] || [
      [s.title+" • טיוטה", "בחרו כיתה בדויה ומטרה אחת. הגדירו שני מדדי הצלחה עבור "+target+". צרו גרסה קצרה על נייר או בכלי מאושר, וסמנו היכן היא עונה על כל מדד.", target+" — טיוטה ושני מדדים", "קישרתי כל מדד לחלק בטיוטה"],
      [s.title+" • בדיקה ותיקון", "בדקו את הטיוטה על לומד בדוי שזקוק להוראות פשוטות וללא תמונות. נסו לבצע את המשימה, תעדו נקודת כשל ושכתבו את החלק שנכשל. השוו לשני המדדים.", target+" — לפני ואחרי ותוצאת הבדיקה", "בדקתי את התיקון מול שני המדדים"]
    ];
    return pair.map((spec,i)=>blockOf(s,i+1,spec,i ? Math.floor(s.mins/2) : Math.ceil(s.mins/2)));
  }
  function checkpoints() {
    const req = requiredSteps();
    const core = req.filter(s=>s.stage==="core");
    const chosen = [...new Set([...core,...req])];
    if (!chosen.length) return [];
    const first = chosen[0], second = chosen[1] || first;
    const third = chosen.find(s=>s.source?.ref==="w1" && s.ref.endsWith("-2")) || chosen[2] || second;
    return [first,second,third].map((s,i)=>({...s, slot:i+1, transfer:i===2}));
  }
  const scopeKey = () => [journey.level,...[...journey.goals].sort()].join("/");
  const workKey = s => scopeKey()+"/"+s.ref+"/"+(s.slot||0);
  const work = s => journey.academyWork?.[workKey(s)] || {};
  function progressLabel(ref) {
    const saved = [...checkpoints().filter(s=>s.ref===ref),{ref}].some(s=>work(s).artifact?.trim());
    return (isDone(ref)?"נסקר / דולג":"טרם נסקר") + (saved?" · תוצר נשמר":"");
  }
  function declarationBox() {
    if(lang!=="he" || !hasPath() || !window.Diploma) return "";
    const declared = diplomaReadiness().eligible;
    return `<aside class="notice" data-declaration><strong>תעודת למידה עצמית</strong>
      <p>אפשר להתחיל בכל שיעור ולדלג לפי הצורך. התרגול ותיק העבודות לבחירתכם. התעודה מבוססת על הצהרה אישית בלבד, ללא בדיקה או אישור של מיומנות.</p>
      <label><input type="checkbox" data-declare ${declared?"checked":""}> אני מצהיר/ה שלמדתי באופן עצמאי את הנושאים שבחרתי במסלול זה.</label>
      <p><button type="button" class="btn" data-diploma ${declared?"":"disabled"}>הצגת התעודה שלי</button></p></aside>`;
  }
  app.addEventListener("change",e=>{
    if(!e.target.matches("[data-declare]")) return;
    (journey.selfDeclarations ||= {})[scopeKey()] = e.target.checked;
    saveJourney();
    e.target.closest("[data-declaration]").querySelector("[data-diploma]").disabled=!e.target.checked;
  });
  function fields(s) {
    const w = work(s);
    const task = s.spec?.[2] || (s.ref==="w8"?"חוזה עבודה, זמנים, תיקוני מקור ותסריט":briefs[s.ref] || PR[s.ref]?.output || "דוגמה יישומית מתוך "+s.title);
    const criterion = s.spec?.[3] || "בדקתי את התוצר מול מטרת המשימה ותיעדתי תיקון";
    return `<fieldset class="academy-work" data-work="${esc(workKey(s))}">
      <legend>${s.slot?"תרגול לבחירה "+s.slot+" · הערכה עצמית":"יומן תרגול לבחירה"}</legend>
      ${s.transfer?`<p><b>מקרה חדש ללא פתרון לדוגמה</b> · בכיתה דו־לשונית יש מכשיר אחד בלבד. התאימו את התוצר לנושא המסלול (${esc(goalLabels())}), נסו אותו בתנאים אלו ותעדו מה השתנה.</p>`:""}
      <label>${esc(task)}<textarea rows="3" data-field="artifact">${esc(w.artifact||"")}</textarea></label>
      <label>בשורה אחת, מדוע בחרתי בדרך הזו?<textarea rows="2" data-field="reason">${esc(w.reason||"")}</textarea></label>
      <label><input type="checkbox" data-field="checked" ${w.checked?"checked":""}> ${esc(criterion)}${s.transfer?" וניסיתי את ההתאמה במקרה החדש":""}</label>
      <p role="status">${progressLabel(s.ref)}</p></fieldset>`;
  }
  app.addEventListener("input",e=>{
    const box=e.target.closest("[data-work]");
    if (!box || !e.target.dataset.field) return;
    const saved = journey.academyWork ||= {};
    const record = saved[box.dataset.work] ||= {};
    record[e.target.dataset.field]=e.target.type==="checkbox"?e.target.checked:e.target.value;
    const ref=box.dataset.work.split("/").at(-2);
    box.querySelector("[role=status]").textContent=saveJourney()?progressLabel(ref):"השמירה נכשלה";
  });
  function footerWork(ref) {
    if(lang!=="he") return "";
    const slots=checkpoints().filter(s=>s.ref===ref);
    return slots.length?slots.map(fields).join(""):`<p>${progressLabel(ref)}</p>`;
  }
  function blockPage(s) {
    const info=stepInfo(s.ref);
    const safety=s.source.ref==="w8"?privacyLab():"";
    const prompt = Array.isArray(s.spec[1])
      ? `<div class="academy-lab-prompt">${s.spec[1].map(line => `<p>${esc(line)}</p>`).join("")}</div>`
      : `<p>${esc(s.spec[1])}</p>`;
    return `${crumbs([["#start",t().nav.start]])}<article class="lesson guided">
      <h1>${esc(s.title)}</h1>${safety}
      <p>שבוע ${info.unit.n} · כ־${s.mins} דקות בסך הכול. לקריאה כ־${s.watch} דקות, ולתרגול לבחירה כ־${s.doing-3} דקות עבודה ועוד 3 לבדיקה עצמית.</p>
      ${prompt}
      ${checkpoints().some(c=>c.ref===s.ref)?footerWork(s.ref):fields(s)}
      <div class="finish"><button class="btn" data-complete="${s.ref}">עיינתי / דילגתי · המשך</button> <a href="#start">למסלול</a></div>
      <p><a href="${s.source.href}">להעמקה בלבד · ${esc(s.source.title)} (${s.source.mins} דקות בנפרד)</a></p></article>`;
  }
  const w8Links = {
    Gemini:"https://gemini.google.com/", NotebookLM:"https://notebooklm.google.com/",
    "Google AI Studio":"https://aistudio.google.com/", Docs:"https://workspace.google.com/products/docs/",
    Slides:"https://workspace.google.com/products/slides/", "עזרה בנושא Skills":"https://support.google.com/gemini/answer/17094296?hl=en"
  };
  const toolLink = name => `<a href="${w8Links[name]}" target="_blank" rel="noopener">${name}</a>`;
  function privacyLab() {
    return `<section class="notice" data-fiction><h2>פרטיות תחילה · תרגיל ללא חשבון</h2>
      <p>עובדים רק עם החומר הבדוי כאן. אין להזין מידע אישי, להעלות קובץ או לחבר שירות. החליטו מראש איזה מידע יישאר מחוץ לכלי.</p>
      <p><b>מקורות בדויים</b> · לוח המפגש: יום שני ב־10:00. מודעת חדרים: חדר 4. רשימת ציוד: מחברת בלבד.</p>
      <p>מדדו זמן לכתיבת הודעה ידנית משלושת המקורות. הפעילו שעון מחדש ובדקו את הפלט הבא, כולל זמן התיקון והאישור.</p>
      <details><summary>חשיפת טיוטות מדומות אחרי המדידה הידנית</summary><p>א. ניפגש בשלישי בעשר בחדר 4 עם מחברת. ב. ביום שני בעשר בחדר 7, הביאו מחשבון. השוו כל פרט למקור ותקנו.</p></details>
      <p>שמרו את שני הזמנים, ההודעה המתוקנת, מה לא תאצילו ומדוע. בהדמיה מדדתם עריכת טיוטה מוכנה, ללא זמן הפקה.</p>
      <p>רשות בלבד: אפשר להדביק את שלושת המשפטים הבדויים ב־${toolLink("Gemini")} ולמדוד גם את ההפקה. Skills פועלים גם כש־Keep Activity כבוי. Connected Apps דורשים הפעלה ואישור מוסדי. ${toolLink("עזרה בנושא Skills")}</p></section>`;
  }
  function safePractice(p) {
    return {...p,watch:null, goal:"השוו כתיבה עצמאית לעריכת טיוטה בדויה, ללא חשבון.",
      why:"מדדו גם בדיקה ותיקון. מהירות לבדה אינה מדד לאיכות.",
      steps:["בצעו את שתי המדידות בראש הדף וסמנו ליד כל פרט את המקור והתיקון הנדרש.",
        "כתבו חוזה עבודה: מה הכלי מציע, מה תבדקו, מה לא תמסרו ומה לא תאצילו ולמה. נמקו גם חלופה שדחיתם.",p.steps.at(-1)],
      templates:["על סמך שלושת המקורות הבדויים בלבד, נסחו הודעה קצרה. סמנו פרט חסר במקום לנחש."],
      checks:["מדדתי שני זמנים כולל תיקון","אימתתי שלושה פרטים מול המקורות הבדויים",...p.checks.slice(2)],
      output:"שני זמנים וסוג ההשוואה, הודעה מתוקנת ומקורותיה, חוזה מנומק ותסריט קריאה מסומן או הקלטה בדויה"};
  }
  function advancedLinks() {
    return `<p>מחקר ו־Canvas ב־${toolLink("Gemini")} · מקורות ב־${toolLink("NotebookLM")} · ייצוא ל־${toolLink("Docs")} או ${toolLink("Slides")}</p>
      <p>העמקה בלבד ובאישור מוסדי בלבד: אפשר לבדוק חיבור לשירות עם סביבת הדגמה בדויה. אין צורך בחיבור כדי להשלים את התרגיל.</p>`;
  }


  function pathSteps() {
    const base = pathStages().flatMap((s) => s.items.map((it) => ({ ...it, stage: s.key, optional: s.optional })));
    if (lang !== "he" || journey.pace !== 30) return base;
    const blocks = base.flatMap(splitStep);
    if (journey.level === "beginner" && journey.goals.includes("plan"))
      blocks.unshift(blockOf(resolveRef("w1"),0,mini,15));
    return blocks;
  }
  function pathUnits() {
    const cap = Math.max(30, journey.pace || 60);
    const units = [];
    let cur = null;
    const add = (step, mins) => {
      if (!cur || (cur.mins > 0 && cur.mins + mins > cap)) { cur = { steps: [], mins: 0 }; units.push(cur); }
      cur.steps.push(step);
      cur.mins += mins;
    };
    pathSteps().forEach((step) => {
      if (step.optional) { (cur || (cur = { steps: [], mins: 0 })).steps.push(step); return; }
      add(step, step.mins);
    });
    if (cur && !units.includes(cur)) units.push(cur);
    return units.map((u, i) => ({ ...u, n: i + 1, done: u.steps.filter((s) => !s.optional).every((s) => isDone(s.ref)) }));
  }
  const requiredSteps = () => pathSteps().filter((s) => !s.optional);
  const nextStep = () => requiredSteps().find((s) => !isDone(s.ref));
  function stepInfo(ref) {
    if (!hasPath()) return null;
    const req = requiredSteps();
    const all = pathSteps();
    const step = all.find((s) => s.ref === ref);
    if (!step) return null;
    const units = pathUnits();
    const unit = units.find((u) => u.steps.some((s) => s.ref === ref));
    return { step, unit, index: req.findIndex((s) => s.ref === ref) + 1, total: req.length };
  }
  const whyFor = (stageKey) => {
    if (stageKey === "core") return `${J.stageWhy.core}: ${goalLabels()}.`;
    return J.stageWhy[stageKey] || "";
  };
  function taskFor(ref) {
    const w = lessons.find((x) => x.id === ref);
    if (w) return L(w, "task") || t().taskFallback.lesson;
    return J.tasks?.[ref] || (ref.startsWith("v:") ? t().taskFallback.video : t().taskFallback.deck);
  }

  // ---------- shared pieces ----------
  const head = (eyebrow, title, intro) =>
    `<div class="section__head">${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}<h2>${esc(title)}</h2>${intro ? `<p>${esc(intro)}</p>` : ""}</div>`;
  const crumbs = (items) =>
    `<nav class="crumbs" aria-label="breadcrumbs"><a href="#">${t().home}</a>${items.map(([href, label]) => `<span aria-hidden="true">›</span><a href="${href}">${esc(label)}</a>`).join("")}</nav>`;
  const missingChips = (w) => {
    const c = [];
    if (!w.video) c.push(`<span class="chip chip--off">${w.recording === "hidden" ? t().recHiddenChip : t().noVideo}</span>`);
    if (!w.gamma && !w.pdf) c.push(`<span class="chip chip--off">${t().noDeck}</span>`);
    return c.length ? `<span class="chips">${c.join("")}</span>` : "";
  };
  const dur = (w) => (w.video?.dur ? `<span class="time">${esc(w.video.dur)}</span>` : "");

  const HUES = ["teal", "amber", "plum", "blue", "green"];
  const hueFor = (key) => HUES[[...String(key)].reduce((a, c) => a + c.charCodeAt(0), 0) % HUES.length];
  const poster = (label, title, key) =>
    `<span class="poster poster--${hueFor(key)}"><span class="poster__label">${esc(label)}</span><span class="poster__title">${esc(title)}</span></span>`;

  function trackList(list) {
    return `<ol class="track">${list
      .map(
        (w, i) => `<li><a class="row${isDone(w.id) ? " is-done" : ""}" href="#${w.id}">
          <span class="row__n"><span>${isDone(w.id) ? "✓" : i + 1}</span></span>
          <span class="row__body"><span class="row__title">${esc(L(w, "title"))}</span><span class="row__sum">${esc(L(w, "summary"))}</span></span>
          <span class="row__meta">${dur(w)}${missingChips(w)}${isDone(w.id) ? `<span class="chip">${t().done}</span>` : ""}</span>
        </a></li>`
      )
      .join("")}</ol>`;
  }

  function player(v, label, title) {
    const attr = v.drive ? `data-drive="${esc(v.drive)}"` : `data-yt="${esc(v.id)}"`;
    const img = v.drive ? driveThumb(v.drive) : ytThumb(v.id);
    return `<div class="player" ${attr}>
      ${poster(label, title, v.drive || v.id)}
      <img src="${img}" alt="" loading="lazy" onerror="this.remove()">
      <button type="button" aria-label="${t().play}"><span class="play"></span></button>
    </div>`;
  }
  const deck = (src) =>
    `<div class="deck" data-loading="${t().loadingDeck}"><iframe src="${src}" title="${t().kind.deck}" loading="lazy" allow="fullscreen" allowfullscreen></iframe></div>`;
  function linkList(items) {
    return `<ul class="links">${items
      .map((it) => `<li><a href="${it.href}"${it.ext ? ' target="_blank" rel="noopener"' : ""}><span>${esc(it.title)}</span><span class="time">${esc(it.meta || "")}</span></a></li>`)
      .join("")}</ul>`;
  }
  const videoItems = (ids) => ids.map((id) => allVideos.get(id)).filter(Boolean).map((v) => ({ href: `#v-${v.id}`, title: v.title, meta: v.dur }));
  const deckItems = (ids) => ids.map((id) => ({ href: `#g-${id}`, title: gammaTitle(id), meta: t().kind.deck }));
  const doneButton = (ref) =>
    `<button type="button" class="done-btn" data-toggle-done="${esc(ref)}" aria-pressed="${isDone(ref)}">${isDone(ref) ? t().watched : t().markWatched}</button>${missingOutputNote(ref)}`;

  const chaptersBox = (w) =>
    w.chapters?.length && w.video?.id
      ? `<section class="chapters"><h2>${t().chaptersTitle}</h2><p>${t().chaptersIntro}</p><ol>${w.chapters
          .map(([ts, label]) => `<li><button type="button" data-seek="${toSec(ts)}" data-vid="${esc(w.video.id)}"><span class="time">${esc(ts)}</span><span>${esc(label)}</span></button></li>`)
          .join("")}</ol></section>`
      : "";
  // structured practice where one exists, otherwise the short task
  const PR = { ...(S.practices || {}), ...(S.labs || {}) };
  // Privacy precedes media and practice at every entry point, including direct links.
  const beforeTools = () => `<aside class="safety" role="note" data-before-tools><strong>${t().pr.earlySafety}:</strong><p>${t().pr.earlySafetyText}</p><details><summary>${t().pr.privacyDetails}</summary><p>${esc(S.privacyNotice || t().pr.safety)}</p></details><p><a href="#g-na3diuql2vilgna">${bi("ליחידה על שימוש אחראי, אפשר לפתוח כבר עכשיו", "Open the responsible-use unit now")}</a></p></aside>`;

  const exampleParagraph = text => text.endsWith("give-practicum-feedback")
    ? `<p>${esc(text.replace("give-practicum-feedback", "").trim())}</p><p dir="ltr" lang="en"><code>give-practicum-feedback</code></p>`
    : `<p>${esc(text)}</p>`;
  const qualityExample = p => p.qualityExample ? `<details class="practice__block quality-example" data-quality-example><summary>${bi("דוגמה לתוצר טוב (דוגמה מומצאת)", "A strong output example (invented)")}</summary><p class="meta">${bi("כל הדוגמאות והמספרים כאן מומצאים להמחשה. אלה אינם תוצרים או מחקרים אמיתיים.", "All examples and numbers here are invented for illustration. They are not real submissions or research findings.")}</p><h4>${bi("תוצר טוב", "A strong output")}</h4>${p.qualityExample.good.map(exampleParagraph).join("")}${p.qualityExample.almost.map((ex,i)=>`<section><h4>${bi("כמעט שם", "Almost there")} ${i+1}</h4><p>${esc(ex.text)}</p><p><strong>${bi("למה לא מספיק:", "Why it is not enough:")}</strong> ${esc(ex.why)}</p><p><strong>${bi("מה לתקן:", "What to change:")}</strong> ${esc(ex.fix)}</p></section>`).join("")}<p><strong>${bi("השוו לתוצר שלכם: מה חסר לכם ממה שבדוגמה? שנו שורה אחת בתוצר שלכם.", "Compare this with your output: what is missing from yours? Change one line in your output.")}</strong></p></details>` : "";
  // Read existing saved notes only; this heuristic is a readiness threshold, not a grade.
  const isMeaningful = (text, minimum=8) => {
    const words = String(text || "").toLocaleLowerCase().match(/[\p{L}\p{N}]+(?:['’״׳-][\p{L}\p{N}]+)*/gu) || [];
    const counts = new Map(); words.forEach(word => counts.set(word,(counts.get(word)||0)+1));
    return words.length >= minimum && counts.size >= 4 && Math.max(0,...counts.values()) <= words.length/2;
  };
  const diplomaReadiness = () => {
    if (lang==="he") return {eligible:hasPath() && journey.selfDeclarations?.[scopeKey()]===true,count:0,skillCount:0};
    const units = Object.values(PR).filter(p => isMeaningful(journey.practice?.[p.id]?.note));
    return {eligible:units.length >= 3,count:units.length,skillCount:new Set(units.map(p=>p.skill || p.id)).size};
  };
  window.LearnerEvidence = {readiness:diplomaReadiness,isMeaningful};
  const diplomaLockedText = count => bi(`הדיפלומה נפתחת אחרי ששמרתם תוצרים בשלוש יחידות לפחות. נשמרו עד עכשיו: ${count}.`, `Your diploma unlocks after you save outputs in at least three units. Saved so far: ${count}.`);
  const transferFor = (ref, p) => p.transfer || ({
    w4: bi("קחו מטלה אחרת שלכם ובדקו אם היא עומדת במבחן העקיפה: מה בדרך שהכלי הציע חשף חולשה? שתי שורות.", "Take another assignment and test whether it withstands a shortcut: what weakness did the tool’s proposed approach expose? Write two lines."),
    w6: bi("בחרו שאלה אמיתית אחרת שעליה אתם צריכים להחליט, הפעילו את בדיקת הציטוטים ושאלה על מה שאין במקורות, וכתבו שתי שורות: מה בדקתם ומה היה שונה הפעם.", "Choose another real question you need to decide on. Check citations and ask about something absent from the sources. Write two lines: what you checked and what differed this time."),
    w8: bi("קחו משימה חוזרת אחרת, מדדו בלי הכלי ועם הכלי כולל בדיקה, וכתבו אם החיסכון נשמר.", "Take another recurring task, measure the time without and with the tool including verification, and record whether the time saving holds.")
  })[ref];
  const transferBlock = (ref,p) => transferFor(ref,p) ? `<details class="practice__block" data-transfer><summary>${bi("העברה למקרה חדש (לא חובה)", "Transfer to a new case (optional)")}</summary><p>${esc(transferFor(ref,p))}</p><p>${bi("תעדו את הבדיקה והתוצאה בהערת התוצר למטה.", "Record what you checked and the outcome in your output note below.")}</p></details>` : "";
  const missingOutputNote = (ref) => {
    const p = PR[ref];
    return p && !journey.practice?.[p.id]?.note?.trim()
      ? `<p class="meta" data-missing-output>${bi("לא נשמר תוצר ליחידה הזו. אפשר לסמן סיום, אבל כדאי לשמור לפחות שורה אחת בתיק.", "No output is saved for this unit. You can mark it complete, but consider saving at least one line in your portfolio.")}</p>` : "";
  };
  const prStatus = (ref) => {
    const p = PR[ref], st = journey.practice?.[p.id] || {};
    const checks = L(p, "checks") || [];
    return { done: isDone(ref), saved: !!st.note?.trim() && !saveFailed, checked: !!st.note?.trim() && !saveFailed && checks.length > 0 && checks.every((_, i) => st.checks?.[i]) };
  };
  const prState = (pid) => (journey.practice ||= {})[pid] ||= { checks: [], note: "", quiz: {} };
  // reasoned-decision checks: a separate versioned state, decisionChecks[version][unitId]; old quiz answers stay stored in practice[pid].quiz and are not graded
  const UC = window.SITE_UNDERSTANDING || { version: "", he: {}, en: {} };
  const dcCase = (ref) => UC[lang]?.[ref] || null;
  const dcRead = (pid) => journey.decisionChecks?.[UC.version]?.[pid] || {};
  const dcState = (pid) => {
    if (!journey.decisionChecks || typeof journey.decisionChecks !== "object") journey.decisionChecks = {};
    const byVersion = (journey.decisionChecks[UC.version] ||= {});
    return (byVersion[pid] ||= { first: "", adapt: "", revise: "", changed: false, explained: false });
  };
  const dcHasWork = (pid) => { const d = dcRead(pid); return !!(d.first?.trim() || d.adapt?.trim() || d.revise?.trim()); };
  const prTouched = (pid) => {
    const st = journey.practice?.[pid];
    return (!!st && (st.note?.trim() || st.predict?.trim() || st.checks?.some(Boolean) || Object.keys(st.quiz || {}).length)) || dcHasWork(pid);
  };
  function decisionCheck(ref, p) {
    const c = dcCase(ref);
    if (!c) return "";
    const d = dcRead(p.id), id = `dc-${p.id}`;
    const toggle = (key, open, label) => `<button type="button" class="btn btn--ghost dcheck__btn" data-dc-reveal="${key}" aria-expanded="${open}" aria-controls="${id}-${key}">${label}</button>`;
    const field = (key, label, val, rows) => `<label class="note-label" for="${id}-${key}-f">${label}</label><textarea id="${id}-${key}-f" class="note" data-dc-field="${key}" rows="${rows}">${esc(val || "")}</textarea>`;
    const old = Object.keys(journey.practice?.[p.id]?.quiz || {}).length;
    return `<div class="practice__block dcheck" data-dcheck dir="${t().dir}" lang="${lang}">
      <h3>${bi("שאלת הבנה: החלטה, שינוי והסבר", "Check your understanding: decide, adapt, explain")}</h3>
      <p class="meta">${bi("המקרה הבא מומצא ומדגים מצב אפשרי בכיתה; הוא אינו ציטוט מהשיעור ואינו אירוע אמיתי. זו הערכה עצמית מוסברת, לא ציון אוטומטי ולא אישור שהבנתם. סימון השלמה מתעד עבודה שנעשתה, לא שליטה מוכחת.", "This case is invented to show a possible classroom situation; it is not quoted from the lesson and not a real incident. This is explained self-assessment, not an automatic grade or certification of understanding. Marking complete records work done, not verified mastery.")}</p>
      <p class="dcheck__case"><strong>${bi("המקרה:", "The case:")}</strong> ${esc(c.case)}</p>
      ${field("first", esc(c.task), d.first, 3)}
      <p>${toggle("change", !!d.changed, bi("חשיפת שינוי בתנאים", "Reveal the changed condition"))}</p>
      <div id="${id}-change" data-dc-panel="change" ${d.changed ? "" : "hidden"}>
        <p class="dcheck__change"><strong>${bi("מה השתנה:", "What changed:")}</strong> ${esc(c.change)}</p>
        ${field("adapt", bi("התאימו את התשובה שלכם. אפשר להשאיר את הראשונה ולהוסיף עליה.", "Adapt your answer. You can keep your first one and build on it."), d.adapt, 3)}
        <p>${toggle("explained", !!d.explained, bi("חשיפת הסבר וקריטריונים לבדיקה עצמית", "Reveal the explanation and self-check criteria"))}</p>
      </div>
      <div id="${id}-explained" data-dc-panel="explained" ${d.changed && d.explained ? "" : "hidden"}>
        <p class="dcheck__explain"><strong>${bi("הסבר:", "Explanation:")}</strong> ${esc(c.explain)}</p>
        <p class="dcheck__criteria"><strong>${bi("מה לבדוק בעצמכם:", "What to check yourself:")}</strong> ${esc(c.check)}</p>
        ${field("revise", bi("מה השתנה בתשובה שלכם ולמה, או למה ההחלטה המקורית נשארת? 2 עד 4 שורות. אפשר גם לקבל תוצאה מתאימה של כלי בינה מלאכותית ולהסביר למה.", "What changed in your answer and why, or why does your original decision stand? 2 to 4 lines. Accepting a suitable AI result is fine; explain why."), d.revise, 3)}
      </div>
      <p class="meta">${bi("אפשר להמשיך גם בלי לכתוב. החשיפה היא כפתור בלבד ואינה מעריכה אתכם. התשובות נשמרות במכשיר הזה בלבד ונכללות בתיק התוצרים.", "You can continue without writing. Revealing is a button only and does not assess you. Answers are saved on this device only and are included in your portfolio.")}</p>
      ${old ? `<p class="meta">${bi("תשובות קודמות לשאלות רב-ברירה נשמרו ואינן נספרות.", "Your earlier multiple-choice answers are kept and no longer count.")}</p>` : ""}
    </div>`;
  }
  const dcPortfolioText = (pid) => {
    const d = dcRead(pid);
    if (!dcHasWork(pid)) return "";
    return [[bi("תשובה ראשונה", "First answer"), d.first], [bi("התאמה לאחר שינוי התנאים", "Adapted answer"), d.adapt], [bi("תיקון והסבר", "Revision and explanation"), d.revise]]
      .filter(([, v]) => v?.trim()).map(([k, v]) => `${k}:\n${v}`).join("\n\n");
  };
  function practiceCard(ref) {
    const p = ref==="w8" && lang==="he" ? safePractice(PR[ref]) : PR[ref];
    const x = t().pr;
    const st = journey.practice?.[p.id] || { checks: [], note: "", quiz: {} };
    return `<section class="practice" id="practice" data-pid="${p.id}">
      <div class="practice__head"><span class="practice__badge">✎ ${p.kind === "lab" ? x.labBadge : x.badge} · ${esc(L(p, "time"))}</span><h2>${esc(L(p, "title"))}</h2></div>
      <p class="practice__legend" aria-label="${tr("סוגי התרגול")}">${tr("רגיל · מתקדם · העמקה, לא חובה")}</p>
      ${p.skill ? `<p class="meta" data-unit-skill><strong>${bi("הכישור שמתרגלים:", "Skill to practise:")}</strong> ${esc(p.skill)}</p>` : ""}
      <p class="practice__goal"><strong>${x.goal}:</strong> ${esc(L(p, "goal"))}</p>
      ${academyGuide(p)}
      ${p.why ? `<p class="practice__why"><strong>${x.why}:</strong> ${esc(L(p, "why"))}</p>` : ""}
      ${p.predict ? `<p class="practice__predict"><strong>${x.predict}:</strong> ${st.predict?.trim() ? esc(st.predict) : x.predictEmpty}</p>` : ""}
      ${(() => {
        const w = lessons.find((l) => l.id === ref);
        return p.watch && w?.video?.id
          ? `<p class="practice__watch">${x.watch} <button type="button" class="linkbtn" data-seek="${toSec(p.watch[0])}" data-vid="${esc(w.video.id)}"><span class="time">${esc(p.watch[0])}</span> · ${esc(p.watch[1])}</button></p>`
          : "";
      })()}
      ${p.briefRecommendation ? `<aside class="notice"><p>${esc(p.briefRecommendation)}</p><a class="linkbtn" href="#b3">${tr("לסדנת האפיון")}</a></aside>` : ""}
      ${p.skillAccess ? `<section class="skill-access" dir="${t().dir}" lang="${lang}"><h3>${tr("סקילים: איפה זה ומה עושים אם אין?")}</h3><p>${tr("אפשר להשלים את התרגול גם בלי תכונת סקילים בחשבון.")}</p><details><summary>${tr("איתור התכונה, זמינות בחשבון וחלופה ידנית")}</summary>${p.skillAccess.map(([title,text])=>`<h4>${esc(title)}</h4><p>${esc(text)}</p>`).join("")}<p><a href="https://support.google.com/gemini/answer/17094296?hl=iw" target="_blank" rel="noopener">${tr("הנחיות Google ליצירת סקילים")}</a></p><p><a href="https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills?hl=en" target="_blank" rel="noopener">${tr("לוח המעבר הרשמי לחשבונות חינוך")}</a></p></details></section>` : ""}
      ${ref==="w8" && lang==="he" ? `<p>הקראה ללא חשבון או יצירת קול ב־${toolLink("Google AI Studio")} לפי בחירה.</p>` : ""}
      <div class="practice__block" data-practice-steps><h3>${x.steps}</h3><ol>${L(p, "steps").map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>
      ${p.creative && (!p.creative.language || p.creative.language === lang) ? `<details class="practice__creative"><summary>${tr("העמקה יצירתית, לא חובה: ")}${esc(p.creative.title)}</summary><p>${esc(p.creative.task)}</p>${p.creative.steps?.length ? `<ol>${p.creative.steps.map(step => `<li>${esc(step)}</li>`).join("")}</ol>` : ""}<p><strong>${tr("מה לשמור:")}</strong> ${esc(p.creative.output)}</p></details>` : ""}
      ${p.explainer ? `<section class="practice__block" dir="${t().dir}" lang="${lang}"><h3>${tr("איך בנוי סקיל")}</h3>${p.explainer.map(([title,text]) => `<h4>${esc(title)}</h4><p>${esc(text)}</p>`).join("")}<p><a href="https://developers.openai.com/plugins/concepts/skills" target="_blank" rel="noopener">${tr("מקור: התיעוד הרשמי על סקילים")}</a></p></section>` : ""}
      ${p.skillExamples ? `<section class="practice__block skill-examples" dir="${t().dir}" lang="${lang}"><h3>${tr("שלוש דוגמאות לסקילים")}</h3>${p.skillExamples.map((ex,exampleIndex) => `<details class="skill-example"${exampleIndex === 0 ? " open" : ""}><summary>${esc(ex.title)}</summary><p class="skill-example__name" dir="ltr" lang="en"><code>${esc(ex.name)}</code></p><h5>${tr("תיאור: מה עושה ומתי להפעיל")}</h5><div class="tpl"><p class="tpl__text" dir="ltr" lang="en">${esc(ex.description)}</p><button type="button" class="tpl__copy" data-copy aria-label="${tr("העתקת התיאור: ")}${esc(ex.title)}">${tr("העתקת התיאור")}</button></div><h5>${tr("הוראות העבודה")}</h5><div class="tpl"><p class="tpl__text">${esc(ex.instructions)}</p><button type="button" class="tpl__copy" data-copy aria-label="${tr("העתקת ההוראות: ")}${esc(ex.title)}">${tr("העתקת ההוראות")}</button></div><p><strong>${tr("למה זו דוגמה טובה:")}</strong> ${esc(ex.why)}</p><h5>${tr("בקשות שאמורות להפעיל את הסקיל")}</h5><ul>${ex.yes.map(text=>`<li>${esc(text)}</li>`).join('')}</ul><h5>${tr("בקשות שלא אמורות להפעיל אותו")}</h5><ul>${ex.no.map(text=>`<li>${esc(text)}</li>`).join('')}</ul></details>`).join('')}<h4>${tr("שילוב באותה שיחה")}</h4><p>${esc(p.skillsFlow)}</p></section>` : ""}
      ${p.manualCheckNote ? `<p class="notice">${esc(p.manualCheckNote)}</p>` : ""}

      ${(() => {
        const tpls = L(p, "templates") || (p.template ? [L(p, "template")] : []);
        return tpls.length
          ? `<div class="practice__block"><h3>${x.template}</h3>${tpls
              .map((tp, ti) => `<div class="tpl">${tpls.length > 1 ? `<span class="tpl__n">${x.tplN(ti + 1)}</span>` : ""}<p class="tpl__text">${esc(tp)}</p><button type="button" class="tpl__copy" data-copy>${x.copy}</button></div>`)
              .join("")}</div>`
          : "";
      })()}
      ${decisionCheck(ref, p)}
      ${(dcCase(ref) ? [] : L(p, "quiz") || [])
        .map((q, qi) => {
          const ans = st.quiz?.[qi];
          return `<div class="practice__block quiz"><h3>${x.quiz}</h3><p class="quiz__q">${esc(q.q)}</p><div class="quiz__opts">${q.options
            .map((o, oi) => {
              const cls = ans == null ? "" : oi === q.answer ? " is-right" : oi === ans ? " is-wrong" : "";
              return `<button type="button" class="quiz__opt${cls}" data-quiz="${qi}" data-opt="${oi}" ${ans != null ? "disabled" : ""}>${esc(o)}</button>`;
            })
            .join("")}</div>${ans != null ? `<p class="quiz__fb ${ans === q.answer ? "ok" : "no"}"><strong>${ans === q.answer ? x.right : x.wrong}</strong> ${esc(q.explain)}</p>` : ""}</div>`;
        })
        .join("")}
      ${!p.selfCheck && L(p, "reflect")?.length ? `<div class="practice__block"><h3>${x.reflect}</h3><ul class="reflect">${L(p, "reflect").map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>` : ""}
      ${p.pitfall ? `<p class="pitfall"><strong>${x.pitfall}:</strong> ${esc(L(p, "pitfall"))}</p>` : ""}
      <div class="practice__block"><h3>${x.check}</h3><ul class="checks">${L(p, "checks")
        .map((c, ci) => `<li><label><input type="checkbox" data-pcheck="${ci}" ${st.checks?.[ci] ? "checked" : ""}> <span>${esc(c)}</span></label></li>`)
        .join("")}</ul></div>
      ${p.advanced ? `<details class="practice__adv"${journey.level === "advanced" ? " open" : ""}><summary>${x.advanced}</summary><p>${esc(L(p, "advanced"))}</p>${ref==="w8" && lang==="he"?advancedLinks():""}${p.agentic ? `<details class="practice__agentic"><summary>${lang === "en" ? "Optional deepening" : "העמקה, לא חובה"}</summary><p><strong>${x.agentic}:</strong> ${esc(L(p, "agentic"))}</p></details>` : ""}</details>` : ""}
      ${p.selfCheck ? `<details class="practice__block" data-self-check><summary>${bi("בדיקה עצמית (שלוש שאלות)", "Self-check (three questions)")}</summary><ol>${p.selfCheck.map(question=>`<li>${esc(question)}</li>`).join("")}</ol><p>${bi("השיבו בהערת התוצר למטה, לפי מה שעשיתם ובדקתם בפועל.", "Answer in your output note below, using what you actually did and checked.")}</p></details>` : ""}
      ${transferBlock(ref,p)}
      ${p.predict ? `<p data-return-prediction>${bi("חזרה לניבוי: מה חשבתם בהתחלה, ומה קרה בפועל? שורה אחת.", "Return to your prediction: what did you expect, and what actually happened? Write one line.")}</p>` : ""}
      <div class="practice__block"><label class="note-label" for="note-${p.id}">${x.output(esc(L(p, "output")))}</label>
        <textarea id="note-${p.id}" class="note" data-pnote rows="3" placeholder="${x.notePh}">${esc(st.note || "")}</textarea>
        ${qualityExample(p)}
        ${(() => { const ps = prStatus(ref); const txt = x.status(ps.done, ps.saved, ps.checked); return `<p class="practice__status"><strong>${txt || x.statusNone}</strong>${ps.checked ? "" : ` <span class="meta">${x.statusHint}</span>`}</p>`; })()}
        <p class="practice__foot"><span class="meta" data-saved hidden>${x.saved}</span><a href="#portfolio">${x.allMine}</a></p></div>
    </section>`;
  }
  function academyGuide(practice) {
    const guide = practice.academyGuide;
    if (lang !== "he" || !guide) return "";
    return `<details class="practice__block" data-academy-guide dir="rtl" lang="he"><summary>מדריך מדורג: ${esc(guide.title)}</summary><p>${esc(guide.intro)}</p>${guide.sections.map(section => `<h3>${esc(section.title)}</h3>${section.officialName ? `<p dir="ltr" lang="en">${esc(section.officialName)}</p>` : ""}<p>${esc(section.text)}</p>`).join("")}<h3>${esc(guide.example.title)}</h3><p class="meta">${esc(guide.example.context)}</p><ol>${guide.example.items.map(item => `<li>${esc(item)}</li>`).join("")}</ol><h3>בקשה שאפשר להעתיק ולשנות</h3><div class="tpl"><p class="tpl__text">${esc(guide.prompt)}</p><button type="button" class="tpl__copy" data-copy>העתקה</button></div><h3>איך בודקים את העבודה</h3><ul>${guide.review.map(item => `<li>${esc(item)}</li>`).join("")}</ul><p>${esc(guide.output)}</p><details><summary>לבדיקת היכולות העדכניות בכלי</summary><ul>${guide.sources.map(source => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.title)}</a></li>`).join("")}</ul></details></details>`;
  }

  function academyUnitOverview(ref) {
    const guide = PR[ref]?.academyGuide;
    if (lang !== "he" || !guide) return "";
    return `<section class="practice__block" data-academy-overview dir="rtl" lang="he"><h2>כך עובדים ביחידה</h2><p>${esc(guide.destination)}</p>${guide.currentToolName ? `<p>שם הכלי כיום:</p><p dir="ltr" lang="en">${esc(guide.currentToolName)}</p><p class="meta">${guide.formerToolName ? `בהקלטת המקור הכלי נקרא ${esc(guide.formerToolName)}.` : "בהקלטת המקור עשוי להופיע השם הקודם."}</p>` : ""}<ol><li>כתבו את המחשבה הראשונית שלכם בתיבה שלפני החומרים.</li><li>עיינו בהקלטה ובמצגת המתאימה, ואז פתחו את המדריך המדורג שבתרגול.</li><li>בצעו את התרגול המודרך. להעמקה, בחרו גם בתרגול היצירתי או באתגר למתקדמים.</li><li>ענו על שאלות ההבנה, בדקו את התוצר מול הקריטריונים ושמרו את ההחלטה והבדיקה שלכם בתיבת התוצר.</li></ol><p><a href="${esc(guide.recording.url)}" target="_blank" rel="noopener">${esc(guide.recording.title)}</a></p><p><a href="${esc(guide.slides.url)}" target="_blank" rel="noopener">${esc(guide.slides.title)}</a></p><p class="meta">ההקלטה והמצגת הן מהסדנה וייתכן שהממשק, השמות והמגבלות בהן כבר השתנו. בדקו יכולות עדכניות במקורות הרשמיים שבמדריך.</p><p class="meta">זמן התרגול מוצג בנפרד ממשך הקלטת המקור. שמירת התוצרים והסימונים נעשית בדפדפן שלכם.</p></section>`;
  }

  // the prediction is asked before the media, so learners commit to it before watching
  const predictBox = (ref) => {
    const p = PR[ref];
    if (!p?.predict) return beforeTools();
    const st = journey.practice?.[p.id] || {};
    return `${beforeTools()}<aside class="predict-first" data-pid="${p.id}"><label for="pred-${p.id}"><strong>${t().pr.predictFirst}</strong> ${esc(L(p, "predict"))}</label>
      <textarea id="pred-${p.id}" class="note" data-ppredict rows="2" placeholder="${t().pr.predictPh}">${esc(st.predict || "")}</textarea></aside>`;
  };
  const taskBox = (ref) =>
    PR[ref] ? practiceCard(ref) : `<section class="task"><h2>${t().taskTitle}</h2><p>${esc(taskFor(ref))}</p></section>`;

  function portfolioPage() {
    const x = t().pr;
    const items = Object.entries(PR).filter(([, p]) => prTouched(p.id));
    const body = items.length
      ? `<div class="pf__tools"><button type="button" class="btn" data-pf-copy>${x.pfCopy}</button><button type="button" class="btn btn--ghost" data-pf-download>${x.pfDownload}</button></div>
         <ol class="pf">${items
           .map(([ref, p]) => {
             const st = journey.practice[p.id] || {};
             const href = resolveRef(ref)?.href || "#";
             const n = (st.checks || []).filter(Boolean).length;
             return `<li class="pf__item"><div class="pf__head"><span class="practice__badge">✎ ${p.id}</span><h3>${esc(L(p, "title"))}</h3><span class="meta">${x.pfChecks(n, L(p, "checks").length)}</span></div>
               ${st.predict?.trim() ? `<p class="pf__label">${x.predict}</p><p class="pf__note">${linkify(st.predict)}</p>` : ""}
               <p class="pf__label">${esc(L(p, "output"))}</p>
               <p class="pf__note">${st.note?.trim() ? linkify(st.note) : "—"}</p>
               ${dcHasWork(p.id) ? `<p class="pf__label">${bi("שאלת הבנה: החלטה, שינוי והסבר", "Understanding check: decide, adapt, explain")}</p><p class="pf__note">${linkify(dcPortfolioText(p.id))}</p>` : ""}
               <a href="${href}" data-jump>${x.pfOpen}</a></li>`;
           })
           .join("")}</ol>`
      : `<p class="empty">${x.pfEmpty}</p>`;
    return `${crumbs([])}<section class="section">${head("", x.pfTitle, x.pfIntro)}${declarationBox()}
      ${lang==="he"?Object.entries(journey.academyWork||{}).map(([key,w])=>`<details class="notice"><summary>${esc(key)} · ${w.artifact?.trim()?"תוצר נשמר":"טיוטה"}</summary><p>${esc(w.artifact||"")}</p><p>${esc(w.reason||"")}</p>${w.checked?"בדיקה עצמית סומנה":""}</details>`).join(""):""}${body}</section>`;
  }
  const linkify = (s) => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g, "<br>");
  function portfolioText() {
    return Object.entries(PR)
      .filter(([, p]) => prTouched(p.id))
      .map(([, p]) => {
        const st = journey.practice[p.id] || {};
        const checks = L(p, "checks").map((c, i) => `${st.checks?.[i] ? "[x]" : "[ ]"} ${c}`).join("\n");
        const qs = (p.selfCheck || L(p, "reflect") || []).map((r) => `- ${r}`).join("\n");
        return `## ${p.id} · ${L(p, "title")}\n${st.predict?.trim() ? `${t().pr.predict}:\n${st.predict}\n\n` : ""}${L(p, "output")}:\n${st.note || "—"}${dcPortfolioText(p.id) ? `\n\n${dcPortfolioText(p.id)}` : ""}\n\n${checks}${qs ? `\n\n${qs}` : ""}${p.transfer ? `\n\n${bi("העברה (לא חובה)", "Transfer (optional)")}: ${p.transfer}` : ""}`;
      })
      .join("\n\n---\n\n");
  }

  // the focused frame around any page that is a step of the learner's path
  const segBox = (step) =>
    step?.seg
      ? `<p class="seg"><strong>${t().segTitle}:</strong> <button type="button" class="linkbtn" data-seek="${step.seg.from}" data-vid="${esc(step.seg.vid)}">${t().segPlay(mmss(step.seg.from), mmss(step.seg.to))}${step.seg.title ? ` · ${esc(step.seg.title)}` : ""}</button>${step.fullMins && step.fullMins > step.watch ? ` <span class="meta">${t().segFull(step.fullMins)}</span>` : ""}</p>`
      : "";
  function guidedFrame(ref, title, media, more) {
    const info = stepInfo(ref);
    const nxt = (() => {
      const req = requiredSteps();
      const i = req.findIndex((s) => s.ref === ref);
      return req.slice(i + 1).find((s) => !isDone(s.ref)) || null;
    })();
    const isLast = !nxt && info.step && !info.step.optional;
    return `
      ${crumbs([["#start", t().nav.start]])}
      <article class="lesson guided">
        <header class="lesson__head">
          <span class="eyebrow">${info.step.optional ? `${t().unit(info.unit.n)} · ${t().optional}` : t().stepHead(t().unit(info.unit.n), info.index, info.total, info.step.mins)}</span>
          <h1>${esc(title)}</h1>
          ${ref==="w8" && lang==="he"?privacyLab():lessonGoals(lessons.find(w => w.id === ref))}
          <p class="why">${esc(whyFor(info.step.stage))}</p>
        </header>
        ${predictBox(ref)}
        ${academyUnitOverview(ref)}
        ${segBox(info.step)}
        ${ref==="w8" && lang==="he"?`<details><summary>העמקה באישור מוסדי בלבד · הדגמות וחיבורים</summary>${media}${toolsBlock(ref)}</details>`:media+toolsBlock(ref)}
        ${taskBox(ref)}
        ${missingOutputNote(ref)}
        ${footerWork(ref)}
        <div class="finish">
          <button type="button" class="btn btn--big" data-complete="${esc(ref)}">${lang==="he"?"עיינתי / דילגתי · המשך":isLast ? t().finishLast : t().finishNext}</button>
          <a href="#start" class="linkbtn">${t().notYet}</a>
        </div>
        ${nextLessonBlock(ref)}
        ${more ? `<details class="more"><summary>${t().moreHere}</summary><div class="more__body">${more}</div></details>` : ""}
      </article>`;
  }

  // ---------- onboarding and path ----------
  function onboarding() {
    const steps = [
      ["level", J.levels.map((o) => ({ id: o.id, label: L(o, "label"), hint: L(o, "hint") }))],
      ["goal", J.goals.map((o) => ({ id: o.id, label: L(o, "label"), hint: L(o, "hint") }))],
      ["pace", J.paces.map((o) => ({ id: o.id, label: L(o, "label"), hint: L(o, "hint") }))],
    ];
    const i = !journey.level ? 0 : !journey.goals.length ? 1 : 2;
    const [key, opts] = steps[i];
    const multi = key === "goal";
    if (multi && !goalPick) goalPick = [];
    return `
      <section class="onboard" aria-live="polite">
        <div class="onboard__top">
          <span class="eyebrow">${t().qCount(i + 1, 3)}</span>
          <span class="dots" aria-hidden="true">${[0, 1, 2].map((j) => `<i class="${j <= i ? "on" : ""}"></i>`).join("")}</span>
        </div>
        <h1><span class="exam">${t().exam}:</span> ${t().q[i]}</h1>
        ${i === 0 ? `<p class="onboard__intro">${t().examIntro}</p>` : ""}
        ${multi ? `<p class="onboard__intro">${t().multiHint}</p>` : ""}
        <div class="choices ${multi ? "choices--goals" : "choices--arch"}">${opts
          .map(
            (o, oi) => multi
              ? `<button type="button" class="choice" data-pick-goal="${o.id}" aria-pressed="${goalPick.includes(o.id)}">
              <span class="choice__num">${goalPick.includes(o.id) ? "✓" : NUM(oi)}</span>
              <span class="choice__label">${esc(o.label)}</span>
            </button>`
              : `<button type="button" class="choice" data-set="${key}" data-val="${o.id}">
              <span class="choice__num">${NUM(oi)}</span>
              <span class="choice__label">${esc(o.label)}</span>${o.hint ? `<span class="choice__hint">${esc(o.hint)}</span>` : ""}
            </button>`
          )
          .join("")}</div>
        ${multi ? `<button type="button" class="btn btn--big" data-goals-next ${goalPick.length ? "" : "disabled"}>${t().goalsNext(goalPick.length)}</button>` : ""}
        ${i > 0 ? `<button type="button" class="linkbtn" data-back="${steps[i - 1][0]}">→ ${t().back}</button>` : ""}
      </section>`;
  }

  function pathPage() {
    const units = pathUnits();
    const req = requiredSteps();
    const total = req.reduce((s, x) => s + x.mins, 0);
    const doneN = req.filter((s) => isDone(s.ref)).length;
    const nxt = nextStep();
    const curUnit = units.find((u) => !u.done);
    const per = Math.max(30, journey.pace);
    const weeks = lang==="he" ? units.length : Math.max(1, Math.ceil(total / journey.pace));
    const lv = J.levels.find((x) => x.id === journey.level);
    return `
      ${crumbs([])}
      <section class="pathpage">
        <div class="section__head">
          <span class="eyebrow">${esc(L(lv, "label"))} · ${esc(goalLabels())}</span>
          <h1>${doneN ? t().nav.start : t().ready}</h1>
          <p>${t().pathSummary(units.length, per, weeks)} <span class="meta">(${t().estimate})</span></p>
        </div>
        ${beforeTools()}
        ${declarationBox()}
        ${lang==="he" ? `<p>עיון ודילוג · ${doneN} מתוך ${req.length} · הזמן המשוער כולל תרגול ובדיקה עצמית לבחירה. זמן ההעמקה מופיע בנפרד.</p>` : ""}
        <div class="bar bar--big" role="progressbar" aria-valuemin="0" aria-valuemax="${req.length}" aria-valuenow="${doneN}"><span style="width:${(doneN / req.length) * 100}%"></span></div>
        ${nxt ? `<a class="btn btn--big" href="${nxt.href}">${doneN ? t().continueBtn : t().start}: ${esc(nxt.title)} ←</a>` : finishedBox()}
        <ol class="units">${units
          .map((u) => {
            const open = u === curUnit;
            const extraMins = u.steps.filter(s => s.optional).reduce((total, step) => total + step.mins, 0);
            return `<li class="unit${u.done ? " is-done" : ""}${open ? " is-current" : ""}">
              <details ${open ? "open" : ""}>
                <summary><span class="unit__n">${u.done ? "✓" : u.n}</span><span class="unit__title">${t().unit(u.n)}</span><span class="unit__meta">${lang==="he" ? `כ־${u.mins} דק׳ במסלול${extraMins ? ` · העמקה כ־${extraMins} דק׳` : ""}` : u.done ? t().unitDone : t().mins(u.mins)}</span></summary>
                <ol class="unit__steps">${u.steps
                  .map(
                    (s) => `<li class="${isDone(s.ref) ? "is-done" : ""}">
                      <label class="check"><input type="checkbox" data-done="${esc(s.ref)}" ${isDone(s.ref) ? "checked" : ""}><span class="sr">${t().markWatched}</span></label>
                      <a href="${s.href}"><span class="path__title">${esc(s.title)}</span>${lang==="he"?`<span class="path__kind">${progressLabel(s.ref)}</span>`:""}<span class="path__kind">${s.part ? `${esc(t().part(s.part))} · ` : ""}${esc(s.kind)} · ${t().mins(s.mins)}${!s.part && s.watch && s.doing ? ` (${esc(t().timeSplit(t().mins(s.watch), t().mins(s.doing)))})` : ""}${s.highlights ? ` · ${t().hasHighlights}` : ""}${s.optional ? ` · ${t().optional}` : ""}${PR[s.ref] ? ` · <strong class="pr-mark">${t().pr.inPath}</strong>` : ""}</span></a>
                    </li>`
                  )
                  .join("")}</ol>
              </details>
            </li>`;
          })
          .join("")}</ol>
        <button type="button" class="linkbtn" data-reset>${t().changePath}</button>
      </section>`;
  }

  function finishedBox() {
    const readiness = diplomaReadiness();
    return `<div class="finished"><h2>${bi("כל הצעדים נסקרו או דולגו",t().allDoneTitle)}</h2><p>${bi("אפשר לחזור לכל שיעור בכל עת.",t().allDoneText)}</p>
      ${lang!=="he" && window.Diploma ? `<p><button type="button" class="btn btn--big" data-diploma ${readiness.eligible ? "" : "disabled"} aria-describedby="diploma-readiness">${tr("קבלת הדיפלומה")}</button></p><p id="diploma-readiness" data-diploma-readiness>${readiness.eligible ? bi("נשמרו תוצרים בשלוש יחידות לפחות. הבסיס הוא דיווח עצמי, ללא בדיקת מרצה.", "Outputs are saved in at least three units. This is self-reported, without lecturer assessment.") : diplomaLockedText(readiness.count)}</p>` : ""}
      <div class="finished__goals"><span>${t().otherGoal}</span>${J.goals
        .filter((g) => !journey.goals.includes(g.id))
        .map((g) => `<button type="button" class="choice choice--small" data-switch-goal="${g.id}">${esc(L(g, "label"))}</button>`)
        .join("")}</div></div>`;
  }

  // diploma: a visible sample on the home page (made-up name), the real one from finishedBox()
  let sampleLevel = "beginner";
  function diplomaSample() {
    if (!window.Diploma) return "";
    return `<section class="section diploma-sample" id="diploma-sample">
      <h2 class="small-h">${bi("תעודת למידה עצמית על סמך הצהרה אישית",tr("למסיימים תוענק דיפלומה חגיגית"))}</h2>
      <div class="dp-picker" role="group" aria-label="${tr("רמת הדיפלומה")}">${J.levels.map((l) => `<button type="button" class="btn btn--ghost" data-dp-level="${l.id}" aria-pressed="${l.id === sampleLevel}">${esc(l.label)}</button>`).join("")}</div>
      <div data-dp-sample>${Diploma.html(sampleLevel, tr("דנה לוי, דוגמה"), [J.goals[0].short])}</div>
      <p class="dp-note">${tr("דוגמה להמחשה. זו דיפלומה פנימית של האתר, לא תואר ולא הסמכה אקדמית. היא נוצרת במכשיר שלכם, ללא חשבון וללא שליחת נתונים.")}</p>
    </section>`;
  }
  const diplomaTopics = () => myGoals().map((g) => g.short || g.label);

  // ---------- pages ----------
  function aboutSection(skipPhoto) {
    const A = S.about;
    return `
      <section class="section about" id="about">
        ${head(t().aboutEyebrow, A.name)}
        <div class="about__body${skipPhoto ? " about__body--nophoto" : ""}">
          ${skipPhoto ? "" : `<img class="about__photo" src="${A.photo}" alt="${esc(A.name)}" width="160" height="160">`}
          <div class="about__text">
            <p class="about__role">${esc(L(A, "role"))}</p>
            ${(L(A, "paragraphs") || []).map((p) => `<p>${esc(p)}</p>`).join("")}
            <h3>${t().aboutPubs}</h3>
            <ul class="pubs">${A.publications
              .map((p) => typeof p === "string" ? `<li>${esc(p)}</li>` : `<li>${esc(p.text)}${p.venue ? ` <span class="pubs__venue">${esc(p.venue)}</span>` : ""}${p.url ? ` <a href="${p.url}" target="_blank" rel="noopener">${t().pubRead}</a>` : ""}${p.site ? ` <a href="${p.site}">${t().pubSite}</a>` : ""}</li>`)
              .join("")}</ul>
            <h3>${t().aboutContact}</h3>
            <p class="about__links"><span class="email">${esc(A.email)}</span>${A.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</p>
          </div>
        </div>
      </section>`;
  }

  function materialCards() {
    const count = (list) => list.filter((w) => isDone(w.id)).length;
    const card = (key, n, list) => {
      const [title, sub] = t().cards[key];
      const prog = list ? `<span class="card2__prog"><span class="bar"><span style="width:${(count(list) / list.length) * 100}%"></span></span><span class="meta">${t().progressOf(count(list), list.length)}</span></span>` : "";
      return `<a class="card2 card2--${key}" href="#${key}"><span class="card2__n">${n}</span><span class="card2__title">${title}</span><span class="card2__sub">${sub}</span>${prog}</a>`;
    };
    return `<div class="cards2">
      ${card("kaye", S.workshops.length, S.workshops)}
      ${card("bonus", S.bonus.length)}
      ${card("mini", S.mini.reduce((n, g) => n + g.items.length, 0))}
      ${card("library", S.library.reduce((n, tp) => n + tp.items.length, 0))}
    </div>`;
  }

  function home() {
    if (!hasPath()) {
      return `
        <section class="hero hero--college">
          <div class="hero__text">
            <span class="eyebrow">${t().heroEyebrow}</span>
            <h1>${t().heroH1a}<br><em class="wine">${t().heroH1b}</em></h1>
            <p>${t().heroLead}</p>
            <div class="hero__cta"><a class="btn btn--big" href="#start">${t().heroCta}</a><a class="linkbtn" href="#all">${t().heroBrowse}</a></div>
            <p class="hero__note">${t().heroNote}</p>
          </div>
          <figure class="arch">
            <span class="arch__frame"><img src="${S.about.photo}" alt="${esc(S.about.name)}"></span>
            <figcaption>${t().portraitCaption}</figcaption>
          </figure>
        </section>
        <section class="section">
          <h2 class="small-h">${t().howTitle}</h2>
          <ol class="how">${t().how.map(([a, b], i) => `<li><span class="how__n">${NUM(i)}</span><strong>${a}</strong><span>${b}</span></li>`).join("")}</ol>
        </section>
        ${diplomaSample()}
        ${aboutSection(true)}`;
    }
    const nxt = nextStep();
    const units = pathUnits();
    const doneUnits = units.filter((u) => u.done).length;
    const info = nxt && stepInfo(nxt.ref);
    return `
      <section class="continue">
        <span class="eyebrow">${t().hello}</span>
        ${
          nxt
            ? `<div class="continue__card">
                <span class="continue__label">${t().nextTitle} · ${t().unit(info.unit.n)}</span>
                <h1>${esc(nxt.title)}</h1>
                <p class="continue__meta">${esc(nxt.kind)} · ${t().mins(nxt.mins)}</p>
                <p class="why">${esc(whyFor(nxt.stage))}</p>
                <div class="hero__cta"><a class="btn btn--big" href="${nxt.href}">${t().continueBtn} ←</a><a class="linkbtn" href="#start">${t().fullPath}</a></div>
              </div>`
            : finishedBox()
        }
        <div class="unitbar">
          <span class="meta">${t().unitsProgress(doneUnits, units.length)}</span>
          <span class="unitbar__cells" aria-hidden="true">${units.map((u) => `<i class="${u.done ? "on" : u === units.find((x) => !x.done) ? "here" : ""}"></i>`).join("")}</span>
        </div>
      </section>
      <section class="section">
        ${head("", t().exploreTitle, t().exploreIntro)}
        ${materialCards()}
      </section>
      ${aboutSection()}`;
  }

  const allPage = () => `${crumbs([])}<section class="section">${head("", t().nav.all, t().exploreIntro)}${materialCards()}</section>`;
  const kayePage = () => `${crumbs([["#all", t().nav.all]])}<section class="section">${head(t().kayeEyebrow, t().kayeTitle, t().kayeIntro(S.workshops.length))}${trackList(S.workshops)}</section>`;
  const bonusPage = () => `${crumbs([["#all", t().nav.all]])}<section class="section">${head(t().bonusEyebrow, t().bonusTitle)}
    <div class="cards">${S.bonus
      .map(
        (w) => `<a class="card${isDone(w.id) ? " is-done" : ""}" href="#${w.id}">
          <span class="thumb">${poster(t().bonusEyebrow, L(w, "title"), w.id)}${w.video?.dur ? `<span class="time">${esc(w.video.dur)}</span>` : ""}</span>
          <span class="card__body"><span class="card__title">${isDone(w.id) ? "✓ " : ""}${esc(L(w, "title"))}</span><span class="card__sum">${esc(L(w, "summary"))}</span></span>
        </a>`
      )
      .join("")}</div></section>`;
  const miniPage = () => `${crumbs([["#all", t().nav.all]])}<section class="section">${head(t().miniEyebrow, t().miniTitle, t().miniIntro)}
    <div class="shelves">${S.mini
      .map((g) => `<div class="shelf"><h3>${esc(g.tool)}</h3>${linkList(g.items.map((v) => ({ href: `#v-${v.id}`, title: (isDone("v:" + v.id) ? "✓ " : "") + v.title, meta: v.dur })))}</div>`)
      .join("")}</div></section>`;
  const libraryPage = () => `${crumbs([["#all", t().nav.all]])}<section class="section">${head(t().libEyebrow, t().libTitle)}
    <label class="sr" for="lib-filter">${t().libFilter}</label>
    <input class="filter" id="lib-filter" type="search" placeholder="${t().libFilter}">
    <div class="lib" id="lib">${S.library
      .map(
        (tp) => `<details data-topic>
          <summary>${esc(tp.topic)}<span class="count">${tp.items.length}</span></summary>
          ${tp.note ? `<p class="lib__note">${esc(tp.note)}</p>` : ""}
          <ul>${tp.items.map(([id, title]) => id.startsWith("drive:") ? `<li data-title="${esc(title.toLowerCase())}"><a href="${driveView(id.slice(6))}" target="_blank" rel="noopener">${esc(title)} ↗</a></li>` : `<li data-title="${esc(title.toLowerCase())}"><a href="#g-${esc(id)}">${isDone("g:" + id) ? "✓ " : ""}${esc(title)}</a></li>`).join("")}</ul>
        </details>`
      )
      .join("")}<p class="empty" id="lib-none" hidden>${t().libNone}</p></div></section>`;

  function lessonMedia(w) {
    const list = listOf(w);
    const i = list.indexOf(w);
    const unit = t().workshop;
    const mediaVideo = w.primaryVideo || w.video;
    const tabs = [];
    tabs.push([
      "rec",
      t().tabRec,
      mediaVideo
        ? `<div class="panel__head"><span></span><a href="${mediaVideo.drive ? driveView(mediaVideo.drive) : ytWatch(mediaVideo.id)}" target="_blank" rel="noopener">${mediaVideo.drive ? t().openDrive : t().openYT}</a></div>${player(mediaVideo, unit + " " + (i + 1), L(w, "title"))}`
        : `<p class="empty">${w.recording === "hidden" ? t().recHidden : t().noVideoText(unit)}</p>`,
    ]);
    tabs.push([
      "deck",
      t().tabDeck,
      w.gamma
        ? `<div class="panel__head"><span></span><a href="${gammaDoc(w.gamma.id)}" target="_blank" rel="noopener">${t().fullscreen}</a></div>${deck(gammaEmbed(w.gamma.id))}`
        : w.pdf
        ? `<div class="panel__head"><span></span><a href="${driveView(w.pdf.drive)}" target="_blank" rel="noopener">${t().fullscreen}</a></div>${deck(drivePreview(w.pdf.drive))}`
        : `<p class="empty">${t().noDeckText(unit)}</p>`,
    ]);
    if (w.files?.length) tabs.push(["files", t().tabFiles, linkList(w.files.map((f) => ({ href: fileUrl(f), title: f.title, meta: "↗", ext: true })))]);
    const first = mediaVideo ? "rec" : "deck";
    return `<section class="tabs" data-tabs>
        <div class="tabs__list" role="tablist">${tabs
          .map(([id, name]) => `<button type="button" role="tab" id="tab-${id}" aria-controls="pane-${id}" aria-selected="${id === first}" data-tab="${id}">${name}</button>`)
          .join("")}</div>
        ${tabs.map(([id, , body]) => `<div class="tabs__pane" role="tabpanel" id="pane-${id}" aria-labelledby="tab-${id}" ${id === first ? "" : "hidden"}>${body}</div>`).join("")}
      </section>
      ${lessonKeyPoints(w)}
      ${w.primaryVideo ? `<details class="panel"><summary>${tr("ההקלטה הקודמת ופרקיה, להעמקה")}</summary><p>${tr("פרקי ההקלטה וחותמות הזמן להלן מתייחסים למקור הישן בלבד.")}</p>${player(w.video, t().workshop, L(w, "title"))}${chaptersBox(w)}</details>` : chaptersBox(w)}`;
  }

  function lessonGoals(w) {
    if (!w) return "";
    const goals = L(w, "learn") || S.lessonSummaries?.[w.id]?.learn;
    return goals?.length ? `<section class="learn" data-lesson-goals dir="${t().dir}" lang="${lang}"><h2>${t().learnTitle}</h2><ul>${goals.map(text => `<li>${esc(text)}</li>`).join("")}</ul></section>` : "";
  }
  function lessonKeyPoints(w) {
    const summary = w && S.lessonSummaries?.[w.id];
    const points = summary?.keyPoints;
    return points?.length ? `<section class="learn lesson-key-points" data-lesson-key-points dir="${t().dir}" lang="${lang}"><h2>${tr("עיקרי הדברים")}</h2>${summary.sourceNote ? `<p class="meta">${esc(summary.sourceNote)}</p>` : ""}<ul>${points.map(text => `<li>${esc(text)}</li>`).join("")}</ul></section>` : "";
  }

  // ---------- next lesson and tools shown in the lesson ----------
  const TL = window.SITE_TOOLS || { registry: {}, lessonTools: {} };
  let focusHeading = false; // after "next lesson", focus lands on the new lesson's heading
  // where "next" leads from a page: the chosen path first, then the fixed course / bonus / foundations order.
  // Browsing never changes completion; unchosen items follow S.workshops, S.bonus and J.foundations as they are.
  function nextTarget(ref) {
    const dest = (r) => { const x = resolveRef(r); return x ? { href: x.href, title: x.title } : null; };
    if (hasPath()) {
      const all = pathSteps(), i = all.findIndex((s) => s.ref === ref);
      if (i >= 0) {
        const nxt = all.slice(i + 1).find((s) => !s.optional);
        const side = all[i + 1]?.optional ? all[i + 1] : null;
        return { next: nxt ? { href: nxt.href, title: nxt.title } : null, optional: side ? { href: side.href, title: side.title } : null, end: { href: "#start", label: bi("חזרה למסלול שלי", "Back to my path"), final: true } };
      }
    }
    const seqs = [
      [S.workshops.map((w) => w.id), "#kaye", bi("חזרה לסדנאות המכללה", "Back to the college workshops")],
      [S.bonus.map((w) => w.id), "#bonus", bi("חזרה לשיעורי הבונוס", "Back to the bonus sessions")],
      [J.foundations, "#all", bi("חזרה לכל החומרים", "Back to all materials")],
    ];
    const seq = seqs.find(([ids]) => ids.includes(ref));
    if (seq) {
      const nid = seq[0][seq[0].indexOf(ref) + 1];
      return { next: nid ? dest(nid) : null, end: { href: seq[1], label: seq[2], final: true } };
    }
    // a short video or deck that belongs to one lesson points back to it; several lessons are listed explicitly
    const parents = ref.startsWith("v:") ? lessonsUsingVideo(ref.slice(2)) : ref.startsWith("g:") ? lessonsUsingDeck(ref.slice(2)) : [];
    if (parents.length === 1) return { back: { href: `#${parents[0].id}`, title: L(parents[0], "title") } };
    if (parents.length > 1) return { parents: parents.map((w) => ({ href: `#${w.id}`, title: L(w, "title") })) };
    return ref.startsWith("v:")
      ? { end: { href: "#mini", label: bi("חזרה לסרטונים הקצרים", "Back to the short videos"), final: false } }
      : { end: { href: "#library", label: bi("חזרה לספריית המצגות", "Back to the deck library"), final: false } };
  }
  function nextLessonBlock(ref) {
    const n = nextTarget(ref);
    const link = (href, small, title) => `<a class="nextlesson__link" href="${href}" data-nextlesson><small>${small}</small><strong>${esc(title)}</strong></a>`;
    let body = "";
    if (n.next) body += link(n.next.href, bi("השיעור הבא", "Next lesson"), n.next.title) + `<p class="meta">${bi("המעבר לשיעור הבא אינו מסמן את השיעור הנוכחי כהושלם ואינו משנה תשובות או התקדמות.", "Moving to the next lesson does not mark this one complete and does not change your answers or progress.")}</p>`;
    else if (n.back) body += link(n.back.href, bi("חזרה לשיעור", "Back to the lesson"), n.back.title);
    else if (n.parents) body += `<p class="nextlesson__label"><strong>${bi("חלק מהשיעורים האלה", "Part of these lessons")}</strong></p>` + n.parents.map((p) => link(p.href, bi("לשיעור", "To the lesson"), p.title)).join("");
    if (n.optional) body += link(n.optional.href, bi("להרחבה, לא חובה", "Optional extra"), n.optional.title);
    if (n.end && !n.next) body += (n.end.final ? `<p class="nextlesson__end"><strong>${bi("סוף הרצף", "End of sequence")}</strong></p>` : "") + `<a class="nextlesson__link nextlesson__link--return" href="${n.end.href}" data-nextlesson><strong>${n.end.label}</strong></a>`;
    return body ? `<nav class="nextlesson" aria-label="${bi("מעבר בין שיעורים", "Lesson navigation")}">${body}</nav>` : "";
  }
  // tools named in this lesson: explicit data per lesson, official product pages only; no mapping means nothing is shown
  function toolsBlock(ref) {
    const m = TL.lessonTools?.[ref];
    const keys = m ? [...m.tools, ...(lang === "en" ? m.en || [] : [])] : [];
    const items = [...new Set(keys)].map((k) => TL.registry[k]).filter(Boolean);
    if (!items.length) return "";
    return `<section class="tools-used" data-tools-used dir="${t().dir}" lang="${lang}">
      <h2>${bi("כלים שמוצגים בשיעור", "Tools used in this lesson")}</h2>
      <ul class="tools-used__list">${items.map((it) => `<li><a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.label)}<span class="sr"> ${bi("(נפתח בלשונית חדשה, אתר רשמי של הכלי)", "(opens in a new tab, official tool site)")}</span></a></li>`).join("")}</ul>
      <p class="meta">${bi("קישורים לאתרים הרשמיים של הכלים. השיעור נשאר פתוח, ולא מתבצעות הרשמה או התקנה. זמינות התכונות והתוכניות משתנה לפי החשבון והמוסד. בתרגול אל תזינו מידע רגיש על לומדים.", "Links to the tools' official sites. This lesson stays open, and nothing is registered or installed. Feature and plan availability varies by account and institution. Do not enter sensitive learner data when practising.")}</p>
    </section>`;
  }

  function lessonExtras(w) {
    const list = listOf(w);
    const i = list.indexOf(w);
    const rel = w.related || { videos: [], gammas: [] };
    return `${window.GammaUpdate?.html(w.id) || ""}
      ${
        rel.videos.length || rel.gammas.length
          ? `<section class="panel"><div class="panel__head"><h2>${t().deeper}</h2></div><div class="related">
              ${rel.videos.length ? `<div class="shelf"><h3>${t().shortVideos}</h3>${linkList(videoItems(rel.videos))}</div>` : ""}
              ${rel.gammas.length ? `<div class="shelf"><h3>${t().moreDecks}</h3>${linkList(deckItems(rel.gammas))}</div>` : ""}
            </div></section>`
          : ""
      }
      <nav class="pager">
        ${list[i - 1] ? `<a href="#${list[i - 1].id}"><small>${t().prev}</small><strong>${esc(L(list[i - 1], "title"))}</strong></a>` : "<span></span>"}
        <span></span>
      </nav>`;
  }

  // a dated note when a tool shown in the recording has changed since
  const updateNote = (w) => (L(w, "update") ? `<aside class="update-note" role="note">${esc(L(w, "update"))}</aside>` : "");

  function lessonPage(w) {
    if (stepInfo(w.id)) return guidedFrame(w.id, L(w, "title"), lessonMedia(w), `<p class="summary">${esc(L(w, "summary"))}</p>${updateNote(w)}${lessonExtras(w)}`);
    if (w.id==="w8" && lang==="he") return `${crumbs([["#all",t().nav.all]])}
      <article class="lesson"><h1>${esc(w.title)}</h1>${privacyLab()}
      ${predictBox(w.id)}${taskBox(w.id)}${doneButton(w.id)}
      <details><summary>העמקה באישור מוסדי בלבד · הקלטה, חיבורים וחומרים</summary>
      ${lessonGoals(w)}${updateNote(w)}${academyUnitOverview(w.id)}${lessonMedia(w)}${toolsBlock(w.id)}${lessonExtras(w)}</details>
      ${nextLessonBlock(w.id)}</article>`;
    const list = listOf(w);
    const sec = sectionOf(w);
    const i = list.indexOf(w);
    const unit = t().workshop;
    const label = sec === "kaye" ? t().kayeTitle : t().bonusTitle;
    return `
      ${crumbs([["#all", t().nav.all], [`#${sec}`, label]])}
      <article class="lesson">
        <header class="lesson__head">
          <span class="eyebrow">${sec === "bonus" ? esc(t().bonusEyebrow) : `${unit} ${i + 1} ${t().of} ${list.length}`}</span>
          <h1>${esc(L(w, "title"))}</h1>
          ${lessonGoals(w)}
          <p>${esc(L(w, "summary"))}</p>
          <div class="lesson__meta">${w.date && !w.primaryVideo ? `<span class="meta">${fmtDate(w.date)}</span>` : ""}${w.primaryVideo ? "" : dur(w)}${missingChips(w)}${doneButton(w.id)}</div>
        </header>
        ${updateNote(w)}
        ${predictBox(w.id)}
        ${academyUnitOverview(w.id)}
        ${lessonMedia(w)}
        ${toolsBlock(w.id)}
        ${taskBox(w.id)}
        ${nextLessonBlock(w.id)}
        ${lessonExtras(w)}
      </article>`;
  }

  function videoMore(v) {
    const group = S.mini.find((g) => g.items.some((x) => x.id === v.id));
    const others = group ? group.items.filter((x) => x.id !== v.id).map((x) => x.id) : [];
    const users = lessonsUsingVideo(v.id);
    return others.length || users.length
      ? `<section class="panel"><div class="related">
          ${others.length ? `<div class="shelf"><h3>${t().moreFrom(v.tool)}</h3>${linkList(videoItems(others))}</div>` : ""}
          ${users.length ? `<div class="shelf"><h3>${t().partOf}</h3>${linkList(users.map((w) => ({ href: `#${w.id}`, title: L(w, "title"), meta: w.video?.dur || "" })))}</div>` : ""}
        </div></section>`
      : "";
  }
  function videoPage(v) {
    const media = `<section class="panel"><div class="panel__head"><span></span><a href="${ytWatch(v.id)}" target="_blank" rel="noopener">${t().openYT}</a></div>${player(v, v.tool || t().kind.video, v.title)}</section>`;
    if (stepInfo("v:" + v.id)) return guidedFrame("v:" + v.id, v.title, media, videoMore(v));
    return `
      ${crumbs([["#all", t().nav.all], ["#mini", t().cards.mini[0]]])}
      <article class="lesson">
        <header class="lesson__head">
          ${v.tool ? `<span class="eyebrow">${esc(v.tool)}</span>` : ""}
          <h1>${esc(v.title)}</h1>
          <div class="lesson__meta">${v.dur ? `<span class="time">${esc(v.dur)}</span>` : ""}${doneButton("v:" + v.id)}</div>
        </header>
        ${predictBox("v:" + v.id)}
        ${media}
        ${toolsBlock("v:" + v.id)}
        ${taskBox("v:" + v.id)}
        ${nextLessonBlock("v:" + v.id)}
        ${videoMore(v)}
      </article>`;
  }

  function gammaMore(g) {
    const topic = S.library.find((tp) => tp.items.some(([id]) => id === g.id));
    const more = topic ? topic.items.filter(([id]) => id !== g.id).slice(0, 6).map(([id]) => id) : [];
    const users = lessonsUsingDeck(g.id);
    return more.length || users.length
      ? `<section class="panel"><div class="related">
          ${users.length ? `<div class="shelf"><h3>${t().partOf}</h3>${linkList(users.map((w) => ({ href: `#${w.id}`, title: L(w, "title"), meta: w.video?.dur || "" })))}</div>` : ""}
          ${more.length ? `<div class="shelf"><h3>${t().moreInTopic}</h3>${linkList(deckItems(more))}</div>` : ""}
        </div></section>`
      : "";
  }
  function gammaPage(g) {
    const media = `<section class="panel"><div class="panel__head"><span></span><a href="${gammaDoc(g.id)}" target="_blank" rel="noopener">${t().fullscreen}</a></div>${deck(gammaEmbed(g.id))}</section>`;
    if (stepInfo("g:" + g.id)) return guidedFrame("g:" + g.id, g.title, media, gammaMore(g));
    return `
      ${crumbs([["#all", t().nav.all], ["#library", t().cards.library[0]]])}
      <article class="lesson">
        <header class="lesson__head">
          ${g.topic ? `<span class="eyebrow">${esc(g.topic)}</span>` : ""}
          <h1>${esc(g.title)}</h1>
          <div class="lesson__meta">${doneButton("g:" + g.id)}</div>
        </header>
        ${predictBox("g:" + g.id)}
        ${media}
        ${toolsBlock("g:" + g.id)}
        ${taskBox("g:" + g.id)}
        ${nextLessonBlock("g:" + g.id)}
        ${gammaMore(g)}
      </article>`;
  }

  // ---------- search ----------
  const searchIndex = () => [
    ...lessons.map((w) => ({ title: L(w, "title"), text: [L(w, "summary"), ...(L(w, "learn") || []), ...(w.chapters || []).map((c) => c[1])].join(" "), href: `#${w.id}`, kind: resolveRef(w.id).kind })),
    ...[...allVideos.values()].filter((v) => v.tool).map((v) => ({ title: v.title, text: v.tool, href: `#v-${v.id}`, kind: t().kind.video })),
    ...[...allGammas.values()].map((g) => ({ title: g.title, text: g.topic || "", href: `#g-${g.id}`, kind: t().kind.deck })),
  ];
  // apostrophes are dropped so ג'ימיני and גימיני match each other
  const norm = (s) => String(s || "").toLowerCase().replace(/["'׳״`]/g, "").replace(/[\-–—]/g, " ");
  // Hebrew spellings of tool names → the names used in titles
  const ALIASES = { "נוטבוק": "notebooklm", "גימיני": "gemini", "גמיני": "gemini", "קנבה": "canva", "גאמא": "gamma", "גמא": "gamma",
    "נאפקין": "napkin", "וייב": "vibe", "צאט": "chatgpt", "פרפלקסיטי": "perplexity", "סטודיו": "studio", "בוט": "bot" };
  const variants = (w) => [w, ...Object.entries(ALIASES).filter(([he]) => he.startsWith(w) || w.startsWith(he)).map(([, en]) => en)];
  function runSearch(q) {
    const box = document.getElementById("q-results");
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) { box.hidden = true; box.innerHTML = ""; return; }
    const hits = searchIndex()
      .map((it) => {
        const ti = norm(it.title), tx = norm(it.text);
        const hit = (w) => variants(w).some((v) => ti.includes(v) || tx.includes(v));
        if (!words.every(hit)) return null;
        return { ...it, score: words.filter((w) => variants(w).some((v) => ti.includes(v))).length };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);
    box.innerHTML = hits.length
      ? hits.map((h) => `<a href="${h.href}"><span class="r__title">${esc(h.title)}</span><span class="r__kind">${esc(h.kind)}</span></a>`).join("")
      : `<p class="empty">${t().noResults}</p>`;
    box.hidden = false;
  }

  // ---------- router ----------
  const MATERIAL_ROUTES = new Set(["all", "kaye", "bonus", "mini", "library"]);
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const lesson = lessons.find((x) => x.id === h);
    let html, view = h || "home";
    const block = h.startsWith("lab-") && pathSteps().find(s=>s.source && s.href==="#"+h);
    if (block) html=blockPage(block);
    else if (lesson) html = lessonPage(lesson);
    else if (h === "start") html = hasPath() ? pathPage() : onboarding();
    else if (h === "all") html = allPage();
    else if (h === "portfolio") html = portfolioPage();
    else if (h === "kaye") html = kayePage();
    else if (h === "bonus") html = bonusPage();
    else if (h === "mini") html = miniPage();
    else if (h === "library") html = libraryPage();
    else if (h.startsWith("v-") && allVideos.has(h.slice(2))) html = videoPage(allVideos.get(h.slice(2)));
    else if (h.startsWith("g-")) html = gammaPage(allGammas.get(h.slice(2)) || { id: h.slice(2), title: t().kind.deck });
    else { html = home(); view = "home"; }

    const toast = flash ? `<p class="toast" role="status">${esc(flash)}</p>` : "";
    flash = null;
    app.innerHTML = (saveFailed ? saveFailBanner() : "") + (t().enNotice ? `<p class="notice">${t().enNotice}</p>` : "") + toast + html;
    app.dataset.view = view;
    if (jumpToPractice) { jumpToPractice = false; setTimeout(() => document.getElementById("practice")?.scrollIntoView(), 0); }
    else if (view === "home" && h) document.getElementById(h)?.scrollIntoView();
    else window.scrollTo(0, 0);
    if (focusHeading) {
      focusHeading = false;
      const head = app.querySelector("h1");
      if (head) { head.tabIndex = -1; head.focus({ preventScroll: true }); }
    }

    const navKey = lesson || h.startsWith("v-") || h.startsWith("g-") ? (stepInfo(lesson ? lesson.id : h.replace(/^v-/, "v:").replace(/^g-/, "g:")) ? "start" : "all") : MATERIAL_ROUTES.has(h) ? "all" : h;
    document.querySelectorAll("#nav a").forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + navKey ? "page" : "false"));
    // a first-time visitor has no portfolio yet: hide that link until a learning path exists
    const pfLink = document.querySelector('#nav a[href="#portfolio"]');
    if (pfLink) pfLink.hidden = !hasPath() && h !== "portfolio";
    closeMenu();
    closeSearch();
    const h1 = (app.querySelector("h1") || app.querySelector("h2"))?.textContent;
    document.title = view === "home" ? `${L(S, "name")} | ${S.author}` : `${h1} | ${L(S, "name")}`;
  }

  // ---------- chrome ----------
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menu-btn");
  const q = document.getElementById("q");
  function chrome() {
    const x = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = x.dir;
    document.querySelector('meta[name="description"]').content = lang === "en" ? "A guided path for learning to teach with AI: faculty workshops at Kaye Academic College of Education, professional development and practice using your own course." : "מסלול מלווה ללמידת בינה מלאכותית בהוראה: סדנאות הכשרת הסגל במכללת קיי, השתלמויות למורים ותרגול על הקורס שלכם.";
    document.getElementById("brand-name").textContent = L(S, "name");
    document.querySelector(".founded").textContent = lang === "en" ? "Founded MMXXIII · the year of chat" : "נוסד ב־MMXXIII · שנת הצ׳אט";
    document.querySelector(".skip").textContent = x.skip;
    document.getElementById("q-label").textContent = x.searchLabel;
    q.placeholder = x.search;
    document.getElementById("menu-label").textContent = x.menu;
    const lb = document.getElementById("lang");
    lb.textContent = x.langBtn;
    lb.title = x.langTitle;
    nav.innerHTML = Object.entries(x.nav).map(([k, v]) => `<a href="#${k === "home" ? "" : k}">${v}</a>`).join("");
    document.getElementById("footer").innerHTML = `<details data-storage-notice><summary>${lang === "en" ? "Where your information is stored" : "איפה נשמר המידע שלכם"}</summary><p>${lang === "en" ? "Your learning path, practice notes, checks and quiz answers are stored only in this browser. External tools have their own storage policies. Your final reflection is sent through an external form and stored in a private spreadsheet only after consent and submission. Your diploma name stays on your device." : "המסלול, הערות התרגול, הסימונים ותשובות הבוחן נשמרים בדפדפן הזה בלבד. לכלים חיצוניים מדיניות שמירה משלהם. סיכום הסיום מועבר בטופס חיצוני ונשמר בגיליון פרטי רק לאחר הסכמה ושליחה. השם שבדיפלומה נשאר במכשיר שלכם."}</p></details><span>© ${esc(S.author)}</span><span class="email">${esc(S.about.email)}</span><a href="https://www.youtube.com/@idanshavit3679" target="_blank" rel="noopener">${x.footerYT}</a><div class="goblin-tech-credit" dir="${lang === "en" ? "ltr" : "rtl"}"><span>${lang === "en" ? "Created and maintained by" : "נוצר ומתוחזק על ידי"}</span><img src="assets/goblin-logo-640.jpg" alt="" width="32" height="32" loading="lazy"><bdi dir="ltr">Goblin Tech</bdi></div>`;
  }
  const closeMenu = () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
  const closeSearch = () => { document.getElementById("q-results").hidden = true; };

  menuBtn.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  function confirmPathReset() {
    return new Promise(resolve => {
      const opener = document.activeElement, dlg = document.createElement("dialog");
      dlg.className = "dp-dialog path-reset-dialog"; dlg.dir = t().dir; dlg.lang = lang;
      dlg.setAttribute("aria-labelledby", "reset-title");
      dlg.innerHTML = `<div class="dp-scroll"><h2 id="reset-title">${bi("לשנות את המסלול?", "Change your path?")}</h2><p>${bi("הבחירות שלכם (רמה, מטרה וקצב) יתאפסו ותבחרו מחדש. ההערות, הסימונים והתוצרים ששמרתם בתרגולים נשארים בדפדפן ולא נמחקים.", "Your level, topics and pace will be reset so you can choose again. Saved practice notes, check marks, quiz answers, outputs and completion marks remain in this browser.")}</p></div><div class="dp-actions"><button type="button" class="btn" data-reset-confirm>${bi("כן, לשנות מסלול", "Yes, change my path")}</button><button type="button" class="btn btn--ghost" data-reset-cancel autofocus>${bi("ביטול", "Cancel")}</button></div>`;
      let confirmed = false;
      dlg.querySelector('[data-reset-confirm]').onclick = () => { confirmed = true; dlg.close(); };
      dlg.querySelector('[data-reset-cancel]').onclick = () => dlg.close();
      dlg.addEventListener('close', () => { dlg.remove(); opener?.focus(); resolve(confirmed); }, {once:true});
      document.body.append(dlg); dlg.showModal();
    });
  }
  document.getElementById("lang").addEventListener("click", () => {
    lang = lang === "he" ? "en" : "he";
    window.SiteI18n.setLanguage(lang);
    store.set("lang", lang);
    chrome();
    route();
  });
  q.addEventListener("input", () => runSearch(q.value));
  q.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { q.value = ""; closeSearch(); }
    if (e.key === "Enter") document.querySelector("#q-results a")?.click();
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search")) closeSearch();
    if (e.target.closest("#q-results a")) { q.value = ""; closeSearch(); }
  });

  // ---------- interactions inside pages ----------
  const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };
  app.addEventListener("click", (e) => {
    const set = e.target.closest("[data-set]");
    if (set) {
      const k = set.dataset.set;
      journey[k] = k === "pace" ? Number(set.dataset.val) : set.dataset.val;
      saveJourney();
      route();
      return;
    }
    const pg = e.target.closest("[data-pick-goal]");
    if (pg) {
      const id = pg.dataset.pickGoal;
      goalPick = goalPick.includes(id) ? goalPick.filter((x) => x !== id) : [...goalPick, id];
      route();
      return;
    }
    if (e.target.closest("[data-goals-next]") && goalPick?.length) {
      journey.goals = [...goalPick];
      goalPick = null;
      saveJourney();
      route();
      return;
    }
    const back = e.target.closest("[data-back]");
    if (back) {
      if (back.dataset.back === "goal") { goalPick = [...journey.goals]; journey.goals = []; }
      else journey[back.dataset.back] = null;
      saveJourney(); route(); return;
    }
    if (e.target.closest("[data-reset]")) {
      confirmPathReset().then(confirmed => {
        if (!confirmed) return;
        journey.level = journey.goal = journey.pace = null;
        journey.goals = [];
        goalPick = null;
        saveJourney();
        go("#start");
      });
      return;
    }
    const dl = e.target.closest("[data-dp-level]");
    if (dl) {
      sampleLevel = dl.dataset.dpLevel;
      const box = app.querySelector("[data-dp-sample]");
      if (box) box.innerHTML = Diploma.html(sampleLevel, tr("דנה לוי, דוגמה"), [J.goals[0].short]);
      app.querySelectorAll("[data-dp-level]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.dpLevel === sampleLevel)));
      return;
    }
    if (e.target.closest("[data-diploma]")) { Diploma.open(journey.level, diplomaTopics()); return; }
    const sw = e.target.closest("[data-switch-goal]");
    if (sw) { journey.goals = [...journey.goals, sw.dataset.switchGoal]; saveJourney(); go("#start"); return; }

    // "done, next step"
    const fin = e.target.closest("[data-complete]");
    if (fin) {
      const ref = fin.dataset.complete;
      // gentle reminder, once, when a practice was skipped
      if (lang!=="he" && PR[ref] && !prTouched(PR[ref].id) && !fin.dataset.nudged) {
        fin.dataset.nudged = "1";
        const box = document.createElement("div");
        box.className = "nudge";
        box.setAttribute("role", "status");
        box.innerHTML = `<p>${practiceMins(ref) ? t().pr.nudgeMins(practiceMins(ref)) : t().pr.nudge}</p><div class="nudge__btns"><a class="btn" href="#practice" data-to-practice>${t().pr.toPractice}</a><button type="button" class="linkbtn" data-skip-practice="${esc(ref)}">${t().pr.skip}</button></div>`;
        fin.closest(".finish").after(box);
        return;
      }
      const before = pathUnits();
      setDone(ref, true);
      const after = pathUnits();
      const finishedUnit = after.find((u, i) => u.done && !before[i].done);
      const nxt = nextStep();
      if (!nxt) { flash = bi("כל צעדי המסלול סומנו לעיון או לדילוג.",t().pathDoneToast); go("#start"); return; }
      if (finishedUnit) flash = bi("סימוני העיון נשמרו.",t().unitDoneToast(finishedUnit.n));
      go(nxt.href);
      return;
    }
    if (e.target.closest("[data-jump]")) jumpToPractice = true;
    if (e.target.closest("[data-to-practice]")) {
      e.preventDefault();
      document.getElementById("practice")?.scrollIntoView({ block: "start" });
      return;
    }
    const skip = e.target.closest("[data-skip-practice]");
    if (skip) { app.querySelector(`[data-complete="${skip.dataset.skipPractice}"]`)?.click(); return; }

    // practice: copy template, answer quiz, portfolio export
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      const text = cp.parentElement.querySelector(".tpl__text").textContent;
      const originalLabel = cp.textContent;
      const done = () => { cp.textContent = t().pr.copied; setTimeout(() => (cp.textContent = originalLabel), 1800); };
      navigator.clipboard?.writeText(text).then(done, () => {
        const r = document.createRange(); r.selectNodeContents(cp.parentElement.querySelector(".tpl__text"));
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      });
      return;
    }
    if (e.target.closest("[data-nextlesson]")) focusHeading = true; // plain link: the page change itself is left to the browser
    const dr = e.target.closest("[data-dc-reveal]");
    if (dr) {
      const key = dr.dataset.dcReveal, box = dr.closest("[data-pid]");
      const st = dcState(box.dataset.pid);
      st[key === "change" ? "changed" : "explained"] = true;
      saveJourney();
      dr.setAttribute("aria-expanded", "true");
      const panel = box.querySelector(`[data-dc-panel="${key}"]`);
      if (panel) panel.hidden = false;
      return;
    }
    const qo = e.target.closest("[data-quiz]");
    if (qo) {
      const pid = qo.closest("[data-pid]").dataset.pid;
      prState(pid).quiz[qo.dataset.quiz] = Number(qo.dataset.opt);
      saveJourney();
      const y = window.scrollY;
      route();
      window.scrollTo(0, y);
      return;
    }
    if (e.target.closest("[data-pf-copy]")) {
      const b = e.target.closest("[data-pf-copy]");
      navigator.clipboard?.writeText(portfolioText()).then(() => { b.textContent = t().pr.copied; }, () => {});
      return;
    }
    if (e.target.closest("[data-pf-download]")) {
      const blob = new Blob(["﻿" + portfolioText()], { type: "text/markdown;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "my-ai-teaching-work.md";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      return;
    }

    const db = e.target.closest("[data-toggle-done]");
    if (db) {
      setDone(db.dataset.toggleDone, !isDone(db.dataset.toggleDone));
      const y = window.scrollY;
      route();
      window.scrollTo(0, y);
      return;
    }
    const tab = e.target.closest("[data-tab]");
    if (tab) {
      const box = tab.closest("[data-tabs]");
      box.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b === tab)));
      box.querySelectorAll(".tabs__pane").forEach((p) => (p.hidden = p.id !== "pane-" + tab.dataset.tab));
      return;
    }
    // jump to a highlight in the recording
    const seek = e.target.closest("[data-seek]");
    if (seek) {
      app.querySelector('[data-tab="rec"]')?.click();
      const box = app.querySelector(`.player[data-yt="${seek.dataset.vid}"]`) || app.querySelector(".player iframe")?.parentElement;
      if (box) {
        box.innerHTML = `<iframe src="${ytEmbed(seek.dataset.vid, seek.dataset.seek)}" title="${t().kind.video}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
        box.scrollIntoView({ block: "center" });
      }
      return;
    }
    const btn = e.target.closest(".player button");
    if (btn) {
      const box = btn.parentElement;
      const src = box.dataset.drive ? drivePreview(box.dataset.drive) : ytEmbed(box.dataset.yt);
      box.innerHTML = `<iframe src="${src}" title="${t().kind.video}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    }
  });
  app.addEventListener("change", (e) => {
    const pc = e.target.dataset?.pcheck;
    if (pc != null) {
      const pid = e.target.closest("[data-pid]").dataset.pid;
      prState(pid).checks[Number(pc)] = e.target.checked;
      saveJourney();
      return;
    }
    const ref = e.target.dataset?.done;
    if (!ref) return;
    setDone(ref, e.target.checked);
    const y = window.scrollY;
    route();
    window.scrollTo(0, y);
  });
  let noteTimer;
  app.addEventListener("input", (e) => {
    if (e.target.matches("[data-dc-field]")) {
      const box = e.target.closest("[data-pid]");
      dcState(box.dataset.pid)[e.target.dataset.dcField] = e.target.value;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        const ok = saveJourney();
        const s = box.querySelector("[data-saved]");
        if (s) s.hidden = !ok;
      }, 400);
      return;
    }
    if (e.target.matches("[data-pnote], [data-ppredict]")) {
      const pid = e.target.closest("[data-pid]").dataset.pid;
      prState(pid)[e.target.matches("[data-ppredict]") ? "predict" : "note"] = e.target.value;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        const ok = saveJourney();
        const s = e.target.closest("[data-pid]").querySelector("[data-saved]");
        if (s) s.hidden = !ok;
      }, 400);
      return;
    }
    if (e.target.id !== "lib-filter") return;
    const f = norm(e.target.value).trim();
    let any = false;
    document.querySelectorAll("#lib [data-topic]").forEach((d) => {
      let shown = 0;
      d.querySelectorAll("li").forEach((li) => {
        const ok = !f || norm(li.dataset.title).includes(f);
        li.hidden = !ok;
        if (ok) shown++;
      });
      d.hidden = !shown;
      d.open = !!f && shown > 0;
      if (shown) any = true;
    });
    document.getElementById("lib-none").hidden = any;
  });

  // Register derived resource indexes before translating, so switching back is exact.
  window.SiteI18n.register(S);
  window.SiteI18n.register([...allVideos.values(), ...allGammas.values()]);
  window.SiteI18n.setLanguage(lang);
  chrome();
  window.addEventListener("hashchange", route);
  route();
})();
