import { buildAuthoredModule } from './shared/cieCourseBuilder';
import { ALEVEL_LIT_UNITS_1_TO_3 } from './englishLit/alevelUnits1to3';
import { ALEVEL_LIT_UNITS_4_TO_6 } from './englishLit/alevelUnits4to6';

const ALEVEL_LIT_BUILT = buildAuthoredModule(
  'al-lit',
  [...ALEVEL_LIT_UNITS_1_TO_3, ...ALEVEL_LIT_UNITS_4_TO_6],
  {
    qualification: 'a-level',
    subjectSlug: 'english-literature',
    isMaths: false,
  }
);

export const ALEVEL_ENGLISH_LIT_TOPICS = ALEVEL_LIT_BUILT.topics;
export const ALEVEL_ENGLISH_LIT_NOTES = ALEVEL_LIT_BUILT.notes;
export const ALEVEL_ENGLISH_LIT_QUIZZES = ALEVEL_LIT_BUILT.quizzes;
export const ALEVEL_ENGLISH_LIT_FLASHCARDS = ALEVEL_LIT_BUILT.flashcards;
export const ALEVEL_ENGLISH_LIT_EXAM_PRACTICE = ALEVEL_LIT_BUILT.examPractice;
export const ALEVEL_ENGLISH_LIT_CHEAT_SHEETS = ALEVEL_LIT_BUILT.cheatSheets;
export const ALEVEL_ENGLISH_LIT_PAST_PAPERS = ALEVEL_LIT_BUILT.pastPapers;
export const ALEVEL_ENGLISH_LIT_KEY_TERMS = ALEVEL_LIT_BUILT.keyTerms;
