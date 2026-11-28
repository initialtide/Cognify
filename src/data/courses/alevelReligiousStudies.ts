import { buildAuthoredModule } from './shared/cieCourseBuilder';
import { ALEVEL_RS_UNITS_1_TO_3 } from './religiousStudies/alevelUnits1to3';
import { ALEVEL_RS_UNITS_4_TO_6 } from './religiousStudies/alevelUnits4to6';

const ALEVEL_RS_BUILT = buildAuthoredModule(
  'al-rs',
  [...ALEVEL_RS_UNITS_1_TO_3, ...ALEVEL_RS_UNITS_4_TO_6],
  {
    qualification: 'a-level',
    subjectSlug: 'religious-studies',
    isMaths: false,
  }
);

export const ALEVEL_RS_TOPICS = ALEVEL_RS_BUILT.topics;
export const ALEVEL_RS_NOTES = ALEVEL_RS_BUILT.notes;
export const ALEVEL_RS_QUIZZES = ALEVEL_RS_BUILT.quizzes;
export const ALEVEL_RS_FLASHCARDS = ALEVEL_RS_BUILT.flashcards;
export const ALEVEL_RS_EXAM_PRACTICE = ALEVEL_RS_BUILT.examPractice;
export const ALEVEL_RS_CHEAT_SHEETS = ALEVEL_RS_BUILT.cheatSheets;
export const ALEVEL_RS_PAST_PAPERS = ALEVEL_RS_BUILT.pastPapers;
export const ALEVEL_RS_KEY_TERMS = ALEVEL_RS_BUILT.keyTerms;
