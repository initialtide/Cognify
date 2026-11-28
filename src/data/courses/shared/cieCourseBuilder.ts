import {
  CheatSheetItem,
  DiagramKind,
  ExamQuestionItem,
  FlashcardItem,
  GlossaryPill,
  KeyTermEntry,
  MarkPoint,
  NoteCardContent,
  NoteLesson,
  PastPaperDoc,
  QuizQuestion,
  TopicDefinition,
} from '../../../types/curriculum';
import { getOfficialCambridgePapersForCourse } from '../../officialCambridgePapers';

export interface AuthoredCardSpec {
  title: string;
  summary: string;
  bullets: string[];
  subHeading: string;
  subBullets: string[];
  exampleHeading: string;
  examples: string[];
  glossaryPills: GlossaryPill[];
  memoryAid?: string;
  commonMistake?: string;
  diagram?: DiagramKind;
}

export interface AuthoredMcqSpec {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface AuthoredMultiSelectSpec {
  prompt: string;
  options: [string, string, string, string];
  correctIndices: [number, number];
  explanation: string;
}

export interface AuthoredFillBlankSpec {
  prompt: string;
  segments: [string, string, string];
  wordBank: string[];
  answers: [string, string];
  explanation: string;
}

export type AuthoredMarkPointSpec =
  | Omit<MarkPoint, 'id'>
  | {
      description: string;
      keywords: string[];
    };

export interface AuthoredExamPartSpec {
  label: string;
  prompt: string;
  marks: number;
  modelAnswer: string;
  markPoints: AuthoredMarkPointSpec[];
}

export interface AuthoredFlashcardSpec {
  front: string;
  backBullets: string[];
  hint?: string;
}

export interface AuthoredSubtopicSpec {
  id: string;
  code: string;
  slug: string;
  title: string;
  readingMinutes: number;
  videoTitle: string;
  youtubeId: string;
  videoChannel: string;
  videoDuration: string;
  courseMatchSummary: string;
  cards: AuthoredCardSpec[];
  checklistPoints: string[];
  mcqs: [AuthoredMcqSpec, AuthoredMcqSpec, AuthoredMcqSpec];
  multiSelect: AuthoredMultiSelectSpec;
  fillBlank: AuthoredFillBlankSpec;
  flashcards?: [
    AuthoredFlashcardSpec,
    AuthoredFlashcardSpec,
    AuthoredFlashcardSpec,
    AuthoredFlashcardSpec,
    AuthoredFlashcardSpec
  ];
  examStimulus: string;
  examParts: AuthoredExamPartSpec[];
}

export interface AuthoredTopicSpec {
  number: number;
  title: string;
  accentColor: string;
  cheatSummary: string;
  cheatFormula?: string;
  cheatHeading: string;
  cheatPoints: string[];
  cheatPitfalls: string[];
  subtopics: AuthoredSubtopicSpec[];
}

export interface BuiltCourseModule {
  topics: TopicDefinition[];
  notes: Record<string, NoteLesson>;
  quizzes: QuizQuestion[];
  flashcards: FlashcardItem[];
  examPractice: ExamQuestionItem[];
  cheatSheets: CheatSheetItem[];
  keyTerms: KeyTermEntry[];
  pastPapers: PastPaperDoc[];
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function buildAuthoredModule(
  prefix: string,
  topicSpecs: AuthoredTopicSpec[],
  options: {
    qualification?: 'igcse' | 'a-level';
    subjectSlug?: string;
    isMaths?: boolean;
    startingExamNumber?: number;
  } = {}
): BuiltCourseModule {
  const topics: TopicDefinition[] = [];
  const notes: Record<string, NoteLesson> = {};
  const quizzes: QuizQuestion[] = [];
  const flashcards: FlashcardItem[] = [];
  const examPractice: ExamQuestionItem[] = [];
  const cheatSheets: CheatSheetItem[] = [];
  const keyTermMap = new Map<string, KeyTermEntry>();

  let examCounter = options.startingExamNumber ?? 1;

  for (const tSpec of topicSpecs) {
    topics.push({
      number: tSpec.number,
      title: tSpec.title,
      subtopics: tSpec.subtopics.map((s) => ({
        id: s.id,
        code: s.code,
        slug: s.slug,
        title: s.title,
        readingMinutes: s.readingMinutes,
        hasDeepContent: true,
      })),
    });

    cheatSheets.push({
      id: `${prefix}-cs-${tSpec.number}`,
      slug: `unit-${tSpec.number}-${tSpec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
      title: `Unit ${tSpec.number}: ${tSpec.title}`,
      topicNumber: tSpec.number,
      topicName: tSpec.title,
      summary: tSpec.cheatSummary,
      accentColor: tSpec.accentColor,
      sections: [
        {
          heading: tSpec.cheatHeading,
          formula: tSpec.cheatFormula,
          points: tSpec.cheatPoints,
        },
        {
          heading: 'Cambridge Exam Technique & Common Pitfalls',
          points: tSpec.cheatPitfalls,
        },
      ],
    });

    for (const s of tSpec.subtopics) {
      const cards: NoteCardContent[] = s.cards.map((c, idx) => ({
        id: `${s.id}-c${idx + 1}`,
        title: c.title,
        summary: c.summary,
        bullets: c.bullets,
        subsections: [
          {
            heading: c.subHeading,
            bullets: c.subBullets,
            exampleHeading: c.exampleHeading,
            examples: c.examples,
          },
        ],
        glossaryPills: c.glossaryPills,
        memoryAid: c.memoryAid,
        commonMistake: c.commonMistake,
        diagram: c.diagram,
      }));

      const lessonKeyTerms: { term: string; definition: string }[] = [];
      const seenLocal = new Set<string>();
      for (const c of cards) {
        for (const p of c.glossaryPills ?? []) {
          const norm = p.term.trim().toLowerCase();
          if (!seenLocal.has(norm)) {
            seenLocal.add(norm);
            lessonKeyTerms.push({ term: p.term, definition: p.definition });
          }
          if (!keyTermMap.has(norm)) {
            keyTermMap.set(norm, {
              id: `${prefix}-kt-${keyTermMap.size + 1}`,
              term: p.term,
              definition: p.definition,
              subtopicId: s.id,
              subtopicCode: s.code,
              topicNumber: tSpec.number,
            });
          }
        }
      }

      const stepSeconds = cards.length >= 3 ? 165 : 190;
      const timestamps = cards.map((c, idx) => ({
        time: formatSeconds(idx * stepSeconds),
        seconds: idx * stepSeconds,
        label: c.title,
        cardId: c.id,
      }));
      // Ensure at least 3 strictly ascending timestamps even on 2-card IGCSE lessons
      if (timestamps.length === 2) {
        timestamps.push({
          time: formatSeconds(2 * stepSeconds),
          seconds: 2 * stepSeconds,
          label: `Exam Synthesis & Common Pitfalls — ${s.title}`,
          cardId: cards[1].id,
        });
      }

      notes[s.id] = {
        subtopicId: s.id,
        subtopicCode: s.code,
        subtopicTitle: s.title,
        readingMinutes: s.readingMinutes,
        videoTitle: s.videoTitle,
        youtubeId: s.youtubeId,
        videoChannel: s.videoChannel,
        videoDuration: s.videoDuration,
        courseMatchSummary: s.courseMatchSummary,
        timestamps,
        cards,
        keyTerms: lessonKeyTerms,
        checklistPoints: s.checklistPoints,
      };

      // 5 explicit multi-format quizzes per subtopic (3 MCQ + 1 multi-select + 1 fill-blank)
      s.mcqs.forEach((m, idx) => {
        quizzes.push({
          id: `${s.id}-q${idx + 1}`,
          subtopicId: s.id,
          type: 'mcq',
          marks: 1,
          prompt: m.prompt,
          options: [...m.options],
          correctIndex: m.correctIndex,
          explanation: m.explanation,
        });
      });

      quizzes.push({
        id: `${s.id}-q4`,
        subtopicId: s.id,
        type: 'multi-select',
        marks: 2,
        selectCount: 2,
        prompt: s.multiSelect.prompt,
        options: [...s.multiSelect.options],
        correctIndices: [...s.multiSelect.correctIndices],
        explanation: s.multiSelect.explanation,
      });

      quizzes.push({
        id: `${s.id}-q5`,
        subtopicId: s.id,
        type: 'fill-blank',
        marks: 2,
        prompt: s.fillBlank.prompt,
        segments: [...s.fillBlank.segments],
        wordBank: [...s.fillBlank.wordBank],
        answers: [...s.fillBlank.answers],
        explanation: s.fillBlank.explanation,
      });

      // 5 explicit active-recall flashcards per subtopic (when authored)
      if (s.flashcards && s.flashcards.length > 0) {
        s.flashcards.forEach((fc, idx) => {
          flashcards.push({
            id: `${s.id}-fc${idx + 1}`,
            subtopicId: s.id,
            front: fc.front,
            backBullets: fc.backBullets,
            hint: fc.hint,
          });
        });
      }

      // 1 explicit multi-part exam practice question per subtopic
      examPractice.push({
        id: `${s.id}-ex`,
        subtopicId: s.id,
        number: examCounter++,
        stimulus: s.examStimulus,
        parts: s.examParts.map((ep, pIdx) => ({
          id: `${s.id}-ex-p${pIdx + 1}`,
          label: ep.label,
          prompt: ep.prompt,
          kind: 'short-answer',
          marks: ep.marks,
          rubric: {
            maxMarks: ep.marks,
            modelAnswer: ep.modelAnswer,
            markPoints: ep.markPoints.map((mp, mIdx): MarkPoint => {
              if ('markDescription' in mp) {
                return {
                  id: `mp${mIdx + 1}`,
                  ...mp,
                };
              }
              return {
                id: `mp${mIdx + 1}`,
                markDescription: mp.description,
                requiredKeywordGroups: [mp.keywords],
              };
            }),
          },
        })),
      });
    }
  }

  const official =
    options.qualification && options.subjectSlug
      ? getOfficialCambridgePapersForCourse(options.qualification, options.subjectSlug, 'cie')
      : undefined;

  return {
    topics,
    notes,
    quizzes,
    flashcards,
    examPractice,
    cheatSheets,
    keyTerms: Array.from(keyTermMap.values()),
    pastPapers: official?.papers ?? [],
  };
}
