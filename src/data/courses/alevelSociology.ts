import { buildAuthoredModule } from './shared/cieCourseBuilder';
import { ALEVEL_SOCIOLOGY_UNITS_1_TO_3 } from './sociology/alevelUnits1to3';
import { ALEVEL_SOCIOLOGY_UNITS_4_TO_6 } from './sociology/alevelUnits4to6';

const ALEVEL_SOCIOLOGY_BUILT = buildAuthoredModule(
  'al-soc',
  [...ALEVEL_SOCIOLOGY_UNITS_1_TO_3, ...ALEVEL_SOCIOLOGY_UNITS_4_TO_6],
  {
    qualification: 'a-level',
    subjectSlug: 'sociology',
    isMaths: false,
  }
);

export const ALEVEL_SOCIOLOGY_TOPICS = ALEVEL_SOCIOLOGY_BUILT.topics;
export const ALEVEL_SOCIOLOGY_NOTES = ALEVEL_SOCIOLOGY_BUILT.notes;
export const ALEVEL_SOCIOLOGY_QUIZZES = ALEVEL_SOCIOLOGY_BUILT.quizzes;
export const ALEVEL_SOCIOLOGY_FLASHCARDS = ALEVEL_SOCIOLOGY_BUILT.flashcards;
export const ALEVEL_SOCIOLOGY_EXAM_PRACTICE = ALEVEL_SOCIOLOGY_BUILT.examPractice;
export const ALEVEL_SOCIOLOGY_CHEAT_SHEETS = ALEVEL_SOCIOLOGY_BUILT.cheatSheets;
export const ALEVEL_SOCIOLOGY_PAST_PAPERS = ALEVEL_SOCIOLOGY_BUILT.pastPapers;
export const ALEVEL_SOCIOLOGY_KEY_TERMS = ALEVEL_SOCIOLOGY_BUILT.keyTerms;
