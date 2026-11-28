import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const TARGET_IGCSE_COURSES = [
  { id: 'igcse-biology-cie', slug: 'biology', label: 'Cambridge IGCSE Biology (0610)', minTopics: 10, minSubtopics: 20, minDiagrams: 5, minKeyTerms: 60, minOfficialPdfs: 6, isMaths: false },
  { id: 'igcse-chemistry-cie', slug: 'chemistry', label: 'Cambridge IGCSE Chemistry (0620)', minTopics: 10, minSubtopics: 16, minDiagrams: 5, minKeyTerms: 50, minOfficialPdfs: 6, isMaths: false },
  { id: 'igcse-physics-cie', slug: 'physics', label: 'Cambridge IGCSE Physics (0625)', minTopics: 6, minSubtopics: 16, minDiagrams: 4, minKeyTerms: 50, minOfficialPdfs: 6, isMaths: false },
  { id: 'igcse-maths-cie', slug: 'maths', label: 'Cambridge IGCSE Mathematics (0580)', minTopics: 8, minSubtopics: 15, minDiagrams: 4, minKeyTerms: 45, minOfficialPdfs: 6, isMaths: true },
  { id: 'igcse-business-cie', slug: 'business', label: 'Cambridge IGCSE Business Studies (0450/0264)', minTopics: 6, minSubtopics: 26, minDiagrams: 3, minKeyTerms: 60, minOfficialPdfs: 4, isMaths: false },
  { id: 'igcse-computer-science-cie', slug: 'computer-science', label: 'Cambridge IGCSE Computer Science (0478)', minTopics: 10, minSubtopics: 24, minDiagrams: 5, minKeyTerms: 70, minOfficialPdfs: 4, isMaths: false },
  { id: 'igcse-economics-cie', slug: 'economics', label: 'Cambridge IGCSE Economics (0455)', minTopics: 6, minSubtopics: 26, minDiagrams: 4, minKeyTerms: 60, minOfficialPdfs: 4, isMaths: false },
  { id: 'igcse-english-language-cie', slug: 'english-language', label: 'Cambridge IGCSE First Language English (0500)', minTopics: 6, minSubtopics: 14, minDiagrams: 1, minKeyTerms: 45, minOfficialPdfs: 4, isMaths: false },
  { id: 'igcse-english-literature-cie', slug: 'english-literature', label: 'Cambridge IGCSE Literature in English (0475)', minTopics: 6, minSubtopics: 14, minDiagrams: 1, minKeyTerms: 45, minOfficialPdfs: 6, isMaths: false },
  { id: 'igcse-geography-cie', slug: 'geography', label: 'Cambridge IGCSE Geography (0460)', minTopics: 6, minSubtopics: 14, minDiagrams: 3, minKeyTerms: 50, minOfficialPdfs: 6, isMaths: false },
  { id: 'igcse-history-cie', slug: 'history', label: 'Cambridge IGCSE History (0470)', minTopics: 6, minSubtopics: 14, minDiagrams: 1, minKeyTerms: 50, minOfficialPdfs: 4, isMaths: false },
  { id: 'igcse-french-cie', slug: 'french', label: 'Cambridge IGCSE French (0520)', minTopics: 6, minSubtopics: 14, minDiagrams: 1, minKeyTerms: 50, minOfficialPdfs: 6, isMaths: false },
  { id: 'igcse-spanish-cie', slug: 'spanish', label: 'Cambridge IGCSE Spanish (0530)', minTopics: 6, minSubtopics: 14, minDiagrams: 1, minKeyTerms: 50, minOfficialPdfs: 6, isMaths: false },
];

const TARGET_ALEVEL_COURSES = [
  { id: 'a-level-biology-cie', slug: 'biology', label: 'Cambridge A-Level Biology (9700)', minTopics: 8, minSubtopics: 16, minDiagrams: 5, minKeyTerms: 55, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-chemistry-cie', slug: 'chemistry', label: 'Cambridge A-Level Chemistry (9701)', minTopics: 8, minSubtopics: 16, minDiagrams: 5, minKeyTerms: 55, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-physics-cie', slug: 'physics', label: 'Cambridge A-Level Physics (9702)', minTopics: 8, minSubtopics: 16, minDiagrams: 4, minKeyTerms: 55, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-maths-cie', slug: 'maths', label: 'Cambridge A-Level Mathematics (9709)', minTopics: 6, minSubtopics: 15, minDiagrams: 4, minKeyTerms: 45, minOfficialPdfs: 8, isMaths: true },
  { id: 'a-level-further-maths-cie', slug: 'further-maths', label: 'Cambridge A-Level Further Mathematics (9231)', minTopics: 6, minSubtopics: 14, minDiagrams: 3, minKeyTerms: 45, minOfficialPdfs: 6, isMaths: true },
  { id: 'a-level-business-cie', slug: 'business', label: 'Cambridge A-Level Business (9609)', minTopics: 6, minSubtopics: 16, minDiagrams: 3, minKeyTerms: 45, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-computer-science-cie', slug: 'computer-science', label: 'Cambridge A-Level Computer Science (9618)', minTopics: 8, minSubtopics: 20, minDiagrams: 5, minKeyTerms: 75, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-economics-cie', slug: 'economics', label: 'Cambridge A-Level Economics (9708)', minTopics: 6, minSubtopics: 16, minDiagrams: 5, minKeyTerms: 45, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-psychology-cie-core', slug: 'psychology', label: 'Cambridge A-Level Psychology (9990)', minTopics: 6, minSubtopics: 18, minDiagrams: 3, minKeyTerms: 55, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-geography-cie', slug: 'geography', label: 'Cambridge A-Level Geography (9696)', minTopics: 6, minSubtopics: 14, minDiagrams: 3, minKeyTerms: 50, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-history-cie', slug: 'history', label: 'Cambridge A-Level History (9489)', minTopics: 6, minSubtopics: 14, minDiagrams: 1, minKeyTerms: 50, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-sociology-cie', slug: 'sociology', label: 'Cambridge A-Level Sociology (9699)', minTopics: 6, minSubtopics: 14, minDiagrams: 1, minKeyTerms: 50, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-english-literature-cie', slug: 'english-literature', label: 'Cambridge A-Level Literature in English (9695)', minTopics: 6, minSubtopics: 14, minDiagrams: 1, minKeyTerms: 50, minOfficialPdfs: 6, isMaths: false },
  { id: 'a-level-religious-studies-cie', slug: 'religious-studies', label: 'Cambridge A-Level Biblical Studies / Divinity (9484 / 9011)', minTopics: 6, minSubtopics: 14, minDiagrams: 1, minKeyTerms: 50, minOfficialPdfs: 5, isMaths: false },
];

const ALL_TARGETS = [
  ...TARGET_IGCSE_COURSES.map((t) => ({ ...t, level: 'igcse' })),
  ...TARGET_ALEVEL_COURSES.map((t) => ({ ...t, level: 'a-level' })),
];

const EDEXCEL_MATHS_IDS = [
  'igcse-maths-edexcel-intl',
  'a-level-maths-edexcel',
  'a-level-further-maths-edexcel',
];

async function loadCatalogAndGrader() {
  const catalogEntry = path.join(ROOT_DIR, 'src', 'data', 'catalog.ts');
  const graderEntry = path.join(ROOT_DIR, 'src', 'utils', 'grader.ts');
  const tmpCatalog = path.join(os.tmpdir(), `cognify-cie-audit-cat-${process.pid}-${Date.now()}.mjs`);
  const tmpGrader = path.join(os.tmpdir(), `cognify-cie-audit-grd-${process.pid}-${Date.now()}.mjs`);
  try {
    await Promise.all([
      build({ entryPoints: [catalogEntry], outfile: tmpCatalog, bundle: true, format: 'esm', platform: 'node', target: 'node22', logLevel: 'silent' }),
      build({ entryPoints: [graderEntry], outfile: tmpGrader, bundle: true, format: 'esm', platform: 'node', target: 'node22', logLevel: 'silent' }),
    ]);
    const [catalog, grader] = await Promise.all([
      import(pathToFileURL(tmpCatalog).href),
      import(pathToFileURL(tmpGrader).href),
    ]);
    return { catalog, gradeShortAnswerLocal: grader.gradeShortAnswerLocal };
  } finally {
    if (fs.existsSync(tmpCatalog)) fs.unlinkSync(tmpCatalog);
    if (fs.existsSync(tmpGrader)) fs.unlinkSync(tmpGrader);
  }
}

function parseTimeToSeconds(timeStr) {
  const parts = String(timeStr ?? '').trim().split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return -1;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return -1;
}

function doesModelAnswerHitPoint(modelAnswer, mp, gradeShortAnswerLocal) {
  const res = gradeShortAnswerLocal(modelAnswer, { maxMarks: 1, modelAnswer, markPoints: [mp] });
  return res.earnedMarks === 1 && res.missedPoints.length === 0;
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function loadRegisteredDiagramKinds() {
  const src = fs.readFileSync(path.join(ROOT_DIR, 'src', 'components', 'artwork', 'Diagrams.tsx'), 'utf8');
  const kinds = new Set();
  for (const m of src.matchAll(/case\s+['"]([a-z0-9-]+)['"]\s*:/g)) {
    kinds.add(m[1]);
  }
  return kinds;
}

async function runAudit() {
  const { catalog, gradeShortAnswerLocal } = await loadCatalogAndGrader();
  const registeredDiagrams = loadRegisteredDiagramKinds();
  const allCourses = catalog.ALL_COURSES ?? [];
  const igcseSubjects = catalog.IGCSE_SUBJECTS ?? [];
  const alevelSubjects = catalog.ALEVEL_SUBJECTS ?? [];
  const getBoardsForQualification = catalog.getBoardsForQualification;
  const getCourseById = catalog.getCourseById;

  const findings = [];
  const courseSummaries = [];

  // --- D1: Qualification Coverage & CIE-Only (+ Edexcel Maths) Board Gating ---
  let d1Passed = 0;
  let d1Total = 0;

  for (const t of TARGET_IGCSE_COURSES) {
    d1Total += 2;
    const subj = igcseSubjects.find((s) => s.slug === t.slug);
    if (subj && !subj.pastPapersOnly) d1Passed++;
    else findings.push(`[D1 Coverage] IGCSE ${t.slug} missing or locked pastPapersOnly`);

    const boards = getBoardsForQualification('igcse', t.slug).map((b) => b.id);
    const expectedBoards = t.slug === 'maths' ? ['cie', 'edexcel-intl'] : ['cie'];
    if (boards.length === expectedBoards.length && expectedBoards.every((eb) => boards.includes(eb))) {
      d1Passed++;
    } else {
      findings.push(`[D1 Boards] IGCSE ${t.slug} boards=${JSON.stringify(boards)} (expected ${JSON.stringify(expectedBoards)})`);
    }
  }

  for (const t of TARGET_ALEVEL_COURSES) {
    d1Total += 2;
    const subj = alevelSubjects.find((s) => s.slug === t.slug);
    if (subj && !subj.pastPapersOnly) d1Passed++;
    else findings.push(`[D1 Coverage] A-Level ${t.slug} missing or locked pastPapersOnly`);

    const boards = getBoardsForQualification('a-level', t.slug).map((b) => b.id);
    const expectedBoards = (t.slug === 'maths' || t.slug === 'further-maths') ? ['cie', 'edexcel'] : ['cie'];
    if (boards.length === expectedBoards.length && expectedBoards.every((eb) => boards.includes(eb))) {
      d1Passed++;
    } else {
      findings.push(`[D1 Boards] A-Level ${t.slug} boards=${JSON.stringify(boards)} (expected ${JSON.stringify(expectedBoards)})`);
    }
  }

  // Also check Edexcel Maths variants exist/resolve cleanly
  for (const edId of EDEXCEL_MATHS_IDS) {
    d1Total++;
    const c = getCourseById(edId);
    if (c && (c.topics?.length ?? 0) >= 6) d1Passed++;
    else findings.push(`[D1 Edexcel Maths] Course ${edId} missing or empty`);
  }

  // Per-course metrics accumulators across all 27 CIE target courses
  let totalSubtopics = 0;
  let deepNotesPassed = 0;
  let videoSyncPassed = 0;
  let quizPassed = 0;
  let flashcardPassed = 0;
  let flashcardTotal = 0;
  let examPartsPassed = 0;
  let examPartsTotal = 0;
  let rubricMpPassed = 0;
  let rubricMpTotal = 0;
  let cheatSheetsPassed = 0;
  let cheatSheetsTotal = 0;
  let diagramCoursesPassed = 0;
  let pdfCoursesPassed = 0;
  let rawLatexIssues = 0;
  let unregisteredDiagramIssues = 0;

  for (const target of ALL_TARGETS) {
    d1Total += 2;
    const course = allCourses.find((c) => c.id === target.id);
    if (!course) {
      findings.push(`[D1 Missing Course] ${target.id} (${target.label}) not found in ALL_COURSES`);
      courseSummaries.push({
        id: target.id,
        label: target.label,
        present: false,
        topics: 0,
        subtopics: 0,
        uniqVideos: 0,
        diagrams: 0,
        graderRate: '0/0',
        officialPdfs: 0,
        synCount: 0,
      });
      continue;
    }

    const topics = course.topics ?? [];
    const subtopics = topics.flatMap((t) => t.subtopics ?? []);
    if (topics.length >= target.minTopics) d1Passed++;
    else findings.push(`[D1 Syllabus] ${target.id}: ${topics.length} topics < ${target.minTopics}`);
    if (subtopics.length >= target.minSubtopics) d1Passed++;
    else findings.push(`[D1 Syllabus] ${target.id}: ${subtopics.length} subtopics < ${target.minSubtopics}`);

    const seenYtIds = new Map();
    const courseDiagrams = new Set();
    let courseMpHit = 0;
    let courseMpTotal = 0;
    let courseSyn = 0;

    // Check synthetic counts
    const quizzes = course.quizzes ?? [];
    const flashcards = course.flashcards ?? [];
    const examPractice = course.examPractice ?? [];
    const cheatSheets = course.cheatSheets ?? [];

    for (const q of quizzes) if (String(q.id).includes('-syn-') || String(q.id).includes('-extra-')) courseSyn++;
    for (const fc of flashcards) if (String(fc.id).includes('-syn-') || String(fc.id).includes('-extra-')) courseSyn++;
    for (const eq of examPractice) if (String(eq.id).includes('-syn-') || String(eq.id).includes('-extra-')) courseSyn++;
    for (const cs of cheatSheets) if (String(cs.id).includes('-syn-')) courseSyn++;
    if (courseSyn > 0) findings.push(`[D4/D5/D7 Synthetic] ${target.id} has ${courseSyn} synthetic/extra fallback items`);

    // Topic cheat sheets
    for (const topic of topics) {
      cheatSheetsTotal++;
      const cs = cheatSheets.find((c) => c.topicNumber === topic.number && !String(c.id).includes('-syn-'));
      const totalPts = (cs?.sections ?? []).reduce((acc, s) => acc + (s.points?.length ?? 0), 0);
      if (cs && (cs.sections?.length ?? 0) >= 1 && totalPts >= 3) {
        cheatSheetsPassed++;
      } else {
        findings.push(`[D7 CheatSheet] ${target.id} topic ${topic.number} ("${topic.title}") missing explicit cheat sheet`);
      }
    }

    const minCards = target.level === 'a-level' ? 3 : 2;
    for (const sub of subtopics) {
      totalSubtopics++;
      const lesson = course.notes?.[sub.id];
      if (!lesson) {
        findings.push(`[D2 Missing Note] ${target.id} / ${sub.id}`);
        continue;
      }

      // Raw LaTeX check
      const noteBlob = JSON.stringify(lesson);
      if (/\\(frac|sqrt|times|cdot|alpha|beta|theta|sum|int|pm|leq|geq|neq)\b|\$\$/.test(noteBlob)) {
        rawLatexIssues++;
        findings.push(`[D2 Raw LaTeX] ${target.id} / ${sub.id} contains raw LaTeX syntax`);
      }

      // D2 Deep Note Card Architecture
      const cards = lesson.cards ?? [];
      const cardsWithSubs = cards.filter((c) => Array.isArray(c.subsections) && c.subsections.length > 0).length;
      const exampleCount = cards.reduce((acc, c) => acc + (c.subsections ?? []).reduce((s, ss) => s + (ss.examples?.length ?? 0), 0), 0);
      const pillCount = cards.reduce((acc, c) => acc + (c.glossaryPills?.length ?? 0), 0);
      const hasCommonMistake = cards.some((c) => typeof c.commonMistake === 'string' && c.commonMistake.trim().length > 0);
      const hasMemoryAid = cards.some((c) => typeof c.memoryAid === 'string' && c.memoryAid.trim().length > 0);
      const hasChecklist = (lesson.checklistPoints ?? []).length >= 3;

      if (cards.length >= minCards && cardsWithSubs >= 1 && exampleCount >= 1 && pillCount >= 3 && hasCommonMistake && hasMemoryAid && hasChecklist) {
        deepNotesPassed++;
      } else {
        findings.push(
          `[D2 Depth] ${target.id}/${sub.id}: cards=${cards.length}/${minCards}, subs=${cardsWithSubs}, ex=${exampleCount}, pills=${pillCount}, mistake=${hasCommonMistake}, mem=${hasMemoryAid}, chk=${hasChecklist}`
        );
      }

      // Collect & validate diagrams
      for (const card of cards) {
        if (card.diagram) {
          courseDiagrams.add(card.diagram);
          if (!registeredDiagrams.has(card.diagram)) {
            unregisteredDiagramIssues++;
            findings.push(`[D8 Unregistered Diagram] ${target.id}/${sub.id}: "${card.diagram}" not found in Diagrams.tsx`);
          }
        }
        for (const ss of card.subsections ?? []) {
          if (ss.diagram) {
            courseDiagrams.add(ss.diagram);
            if (!registeredDiagrams.has(ss.diagram)) {
              unregisteredDiagramIssues++;
              findings.push(`[D8 Unregistered Diagram] ${target.id}/${sub.id}: "${ss.diagram}" not found in Diagrams.tsx`);
            }
          }
        }
      }

      // D3 Video & Timestamp Sync
      const ytId = String(lesson.youtubeId ?? '').trim();
      const validYt = /^[A-Za-z0-9_-]{11}$/.test(ytId);
      const duplicateYt = seenYtIds.has(ytId);
      if (validYt && !duplicateYt) seenYtIds.set(ytId, sub.id);

      const cardIds = new Set(cards.map((c) => c.id));
      const ts = lesson.timestamps ?? [];
      let tsAsc = ts.length >= 3;
      let linkedTsCount = 0;
      let prevSec = -1;
      for (const t of ts) {
        const sec = typeof t.seconds === 'number' ? t.seconds : parseTimeToSeconds(t.time);
        if (sec < 0 || sec <= prevSec) tsAsc = false;
        if (t.cardId) {
          if (!cardIds.has(t.cardId)) tsAsc = false;
          else linkedTsCount++;
        } else if (!t.outsideCourse) {
          tsAsc = false;
        }
        prevSec = sec;
      }
      if (linkedTsCount < 2) tsAsc = false;
      if (validYt && !duplicateYt && tsAsc) {
        videoSyncPassed++;
      } else {
        findings.push(
          `[D3 Video/TS] ${target.id}/${sub.id}: validYt=${validYt}, dupYt=${duplicateYt ? `same as ${seenYtIds.get(ytId)}` : 'no'}, tsCount=${ts.length}, tsValid=${tsAsc}`
        );
      }

      // D4 Explicit Quizzes (>= 5 per subtopic, multi-format)
      const subQuizzes = quizzes.filter((q) => q.subtopicId === sub.id && !String(q.id).includes('-syn-') && !String(q.id).includes('-extra-'));
      const qTypes = new Set(subQuizzes.map((q) => q.type));
      if (subQuizzes.length >= 5 && qTypes.size >= 2) {
        quizPassed++;
      } else {
        findings.push(`[D4 Quizzes] ${target.id}/${sub.id}: count=${subQuizzes.length}/5, types=${Array.from(qTypes).join(',')}`);
      }

      // D5 Explicit Flashcards (>= 5 per subtopic for non-Maths)
      if (!target.isMaths) {
        flashcardTotal++;
        const subFc = flashcards.filter((f) => f.subtopicId === sub.id && !String(f.id).includes('-syn-') && !String(f.id).includes('-extra-'));
        if (subFc.length >= 5) {
          flashcardPassed++;
        } else {
          findings.push(`[D5 Flashcards] ${target.id}/${sub.id}: count=${subFc.length}/5`);
        }
      }

      // D6 Exam Practice & Live Grader Verification
      const subExams = examPractice.filter((e) => e.subtopicId === sub.id && !String(e.id).includes('-syn-') && !String(e.id).includes('-extra-'));
      examPartsTotal++;
      if (subExams.length >= 1) {
        examPartsPassed++;
        for (const eq of subExams) {
          for (const part of eq.parts ?? []) {
            for (const mp of part.rubric?.markPoints ?? []) {
              rubricMpTotal++;
              courseMpTotal++;
              if (doesModelAnswerHitPoint(part.rubric?.modelAnswer ?? '', mp, gradeShortAnswerLocal)) {
                rubricMpPassed++;
                courseMpHit++;
              } else {
                findings.push(`[D6 Live Grader] ${target.id}/${eq.id}/${part.id}/${mp.id}: modelAnswer did not satisfy rubric`);
              }
            }
          }
        }
      } else {
        findings.push(`[D6 Exam] ${target.id}/${sub.id}: missing explicit exam practice question`);
      }
    }

    // D7 Key Terms count
    const ktCount = (course.keyTerms ?? []).length;
    if (ktCount < target.minKeyTerms) {
      findings.push(`[D7 KeyTerms] ${target.id}: ${ktCount} < ${target.minKeyTerms}`);
    }

    // D8 Diagrams count
    if (courseDiagrams.size >= target.minDiagrams) {
      diagramCoursesPassed++;
    } else {
      findings.push(`[D8 Diagrams] ${target.id}: ${courseDiagrams.size} distinct diagrams < ${target.minDiagrams}`);
    }

    // D9 Official Cambridge PDFs
    const offPdfs = (course.pastPapers ?? []).filter((p) => p.questionPaperUrl && p.questionPaperUrl.includes('cambridgeinternational.org')).length;
    if (offPdfs >= target.minOfficialPdfs) {
      pdfCoursesPassed++;
    } else {
      findings.push(`[D9 Official PDFs] ${target.id}: ${offPdfs} official Cambridge PDFs < ${target.minOfficialPdfs}`);
    }

    courseSummaries.push({
      id: target.id,
      label: target.label,
      present: true,
      topics: topics.length,
      subtopics: subtopics.length,
      uniqVideos: seenYtIds.size,
      diagrams: courseDiagrams.size,
      graderRate: `${courseMpHit}/${courseMpTotal}`,
      officialPdfs: offPdfs,
      synCount: courseSyn,
    });
  }

  // D10 Legacy route resolution integrity
  const legacyIds = [
    'a-level-biology-aqa',
    'a-level-chemistry-aqa',
    'a-level-physics-aqa',
    'a-level-business-aqa',
    'a-level-economics-aqa',
    'a-level-maths-edexcel',
    'igcse-maths-edexcel-intl',
    'igcse-biology-edexcel-intl',
  ];
  let legacyPassed = 0;
  for (const lid of legacyIds) {
    const c = getCourseById(lid);
    if (c && (c.topics?.length ?? 0) > 0) legacyPassed++;
    else findings.push(`[D10 Legacy] Legacy route ${lid} failed to resolve`);
  }

  const ratio = (num, den) => (den > 0 ? num / den : 0);
  const d1 = round1(ratio(d1Passed, d1Total) * 10);
  const d2 = round1(Math.max(0, ratio(deepNotesPassed, Math.max(1, totalSubtopics)) * 10 - rawLatexIssues * 0.5));
  const d3 = round1(ratio(videoSyncPassed, Math.max(1, totalSubtopics)) * 10);
  const d4 = round1(ratio(quizPassed, Math.max(1, totalSubtopics)) * 10);
  const d5 = round1(ratio(flashcardPassed, Math.max(1, flashcardTotal)) * 10);
  const d6 = round1((ratio(examPartsPassed, Math.max(1, examPartsTotal)) * 0.4 + ratio(rubricMpPassed, Math.max(1, rubricMpTotal)) * 0.6) * 10);
  const d7 = round1(ratio(cheatSheetsPassed, Math.max(1, cheatSheetsTotal)) * 10);
  const d8 = round1(Math.max(0, ratio(diagramCoursesPassed, ALL_TARGETS.length) * 10 - unregisteredDiagramIssues * 1));
  const d9 = round1(ratio(pdfCoursesPassed, ALL_TARGETS.length) * 10);
  const d10 = round1(ratio(legacyPassed, legacyIds.length) * 10);

  const rawTotal = Math.round(d1 + d2 + d3 + d4 + d5 + d6 + d7 + d8 + d9 + d10);
  const totalScore = findings.length > 0 ? Math.min(99, rawTotal) : Math.min(100, rawTotal);

  return {
    totalScore,
    findingsCount: findings.length,
    findings,
    dimensions: { d1, d2, d3, d4, d5, d6, d7, d8, d9, d10 },
    totals: {
      courses: ALL_TARGETS.length,
      subtopics: totalSubtopics,
      rubricMpPassed,
      rubricMpTotal,
    },
    courseSummaries,
  };
}

function buildMarkdownReport(result) {
  const rows = result.courseSummaries
    .map(
      (c) =>
        `| \`${c.id}\` | ${c.present ? 'Yes' : 'MISSING'} | ${c.topics} | ${c.subtopics} | ${c.uniqVideos} | ${c.diagrams} | ${c.graderRate} | ${c.officialPdfs} | ${c.synCount} |`
    )
    .join('\n');

  const d = result.dimensions;
  return [
    '# Cognify — Complete CIE IGCSE & A-Level (+ Edexcel Maths) Study Content Audit Report',
    '',
    `- **Overall Score**: **${result.totalScore} / 100**`,
    `- **Open Findings**: **${result.findingsCount}**`,
    `- **Target CIE Courses Audited**: **${result.totals.courses}** (13 IGCSE + 14 A-Level) + 3 Edexcel Maths variants`,
    `- **Total CIE Subtopics Audited**: **${result.totals.subtopics}**`,
    `- **Live Production Grader Rubric Pass Rate**: **${result.totals.rubricMpPassed} / ${result.totals.rubricMpTotal}**`,
    '',
    '## Dimension Breakdown',
    '',
    '| Dimension | Score |',
    '| :--- | :---: |',
    `| D1. Qualification, Syllabus & CIE-Only (+ Edexcel Maths) Board Gating | ${d.d1} / 10 |`,
    `| D2. Deep Cognito Note Card Architecture (Zero Raw LaTeX) | ${d.d2} / 10 |`,
    `| D3. Unique Verified YouTube Videos & Timestamp-Card Sync | ${d.d3} / 10 |`,
    `| D4. Explicit Multi-Format Quizzes (Zero Synthetic) | ${d.d4} / 10 |`,
    `| D5. Explicit Active-Recall Flashcards (Zero Synthetic) | ${d.d5} / 10 |`,
    `| D6. Exam Practice & Live Grader 100% Rubric Verification | ${d.d6} / 10 |`,
    `| D7. Explicit Cheat Sheets & Merged Key Terms | ${d.d7} / 10 |`,
    `| D8. Domain SVG Diagrams Registry & Coverage | ${d.d8} / 10 |`,
    `| D9. Official Cambridge International Past/Specimen PDFs | ${d.d9} / 10 |`,
    `| D10. Legacy Route & Backwards Compatibility | ${d.d10} / 10 |`,
    '',
    '## Course Matrix (All 27 CIE IGCSE & A-Level Subjects)',
    '',
    '| Course ID | Present | Topics | Subtopics | Unique YT | Diagrams | Grader Pass | Official PDFs | Synthetic |',
    '| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |',
    rows,
    '',
    '## Open Findings',
    '',
    result.findings.length === 0
      ? '- None — 100/100 across all 10 pedagogical & syllabus dimensions!'
      : result.findings.slice(0, 80).map((f) => `- ${f}`).join('\n'),
    '',
  ].join('\n');
}

const args = new Set(process.argv.slice(2));
const writeReport = args.has('--write-report');
const strict = args.has('--strict');

const result = await runAudit();
console.log(`\n=== Cognify All-CIE IGCSE & A-Level Study Content Audit ===`);
console.log(`Score: ${result.totalScore} / 100  |  Findings: ${result.findingsCount}  |  Subtopics: ${result.totals.subtopics}  |  Grader: ${result.totals.rubricMpPassed}/${result.totals.rubricMpTotal}`);
const d = result.dimensions;
console.log(`Dimensions: D1=${d.d1} D2=${d.d2} D3=${d.d3} D4=${d.d4} D5=${d.d5} D6=${d.d6} D7=${d.d7} D8=${d.d8} D9=${d.d9} D10=${d.d10}`);
if (result.findings.length > 0) {
  console.log(`\nTop Findings (showing up to 30 of ${result.findings.length}):`);
  for (const f of result.findings.slice(0, 30)) {
    console.log(`  - ${f}`);
  }
}

if (writeReport) {
  const reportPath = path.join(ROOT_DIR, 'docs', 'CIE_ALL_SUBJECTS_REPORT.md');
  fs.writeFileSync(reportPath, buildMarkdownReport(result), 'utf8');
  console.log(`\nWrote report to ${reportPath}`);
}

if (strict && (result.totalScore < 100 || result.findingsCount > 0)) {
  process.exit(1);
}
