import { buildAuthoredModule } from './shared/cieCourseBuilder';
import { ALEVEL_HISTORY_UNITS_1_TO_3 } from './history/alevelUnits1to3';
import { ALEVEL_HISTORY_UNITS_4_TO_6 } from './history/alevelUnits4to6';

const ALEVEL_HISTORY_BUILT = buildAuthoredModule(
  'al-hist',
  [...ALEVEL_HISTORY_UNITS_1_TO_3, ...ALEVEL_HISTORY_UNITS_4_TO_6],
  {
    qualification: 'a-level',
    subjectSlug: 'history',
    isMaths: false,
  }
);

export const ALEVEL_HISTORY_TOPICS = ALEVEL_HISTORY_BUILT.topics;
export const ALEVEL_HISTORY_NOTES = ALEVEL_HISTORY_BUILT.notes;
export const ALEVEL_HISTORY_QUIZZES = ALEVEL_HISTORY_BUILT.quizzes;
export const ALEVEL_HISTORY_FLASHCARDS = ALEVEL_HISTORY_BUILT.flashcards;
export const ALEVEL_HISTORY_EXAM_PRACTICE = ALEVEL_HISTORY_BUILT.examPractice;
export const ALEVEL_HISTORY_CHEAT_SHEETS = ALEVEL_HISTORY_BUILT.cheatSheets;
export const ALEVEL_HISTORY_PAST_PAPERS = ALEVEL_HISTORY_BUILT.pastPapers;
export const ALEVEL_HISTORY_KEY_TERMS = ALEVEL_HISTORY_BUILT.keyTerms;
