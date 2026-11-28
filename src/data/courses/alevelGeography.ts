import { buildAuthoredModule } from './shared/cieCourseBuilder';
import { ALEVEL_GEO_UNITS_1_TO_3 } from './geography/alevelUnits1to3';
import { ALEVEL_GEO_UNITS_4_TO_6 } from './geography/alevelUnits4to6';

const ALEVEL_GEO_BUILT = buildAuthoredModule(
  'al-geo',
  [...ALEVEL_GEO_UNITS_1_TO_3, ...ALEVEL_GEO_UNITS_4_TO_6],
  {
    qualification: 'a-level',
    subjectSlug: 'geography',
    isMaths: false,
  }
);

export const ALEVEL_GEOGRAPHY_TOPICS = ALEVEL_GEO_BUILT.topics;
export const ALEVEL_GEOGRAPHY_NOTES = ALEVEL_GEO_BUILT.notes;
export const ALEVEL_GEOGRAPHY_QUIZZES = ALEVEL_GEO_BUILT.quizzes;
export const ALEVEL_GEOGRAPHY_FLASHCARDS = ALEVEL_GEO_BUILT.flashcards;
export const ALEVEL_GEOGRAPHY_EXAM_PRACTICE = ALEVEL_GEO_BUILT.examPractice;
export const ALEVEL_GEOGRAPHY_CHEAT_SHEETS = ALEVEL_GEO_BUILT.cheatSheets;
export const ALEVEL_GEOGRAPHY_PAST_PAPERS = ALEVEL_GEO_BUILT.pastPapers;
export const ALEVEL_GEOGRAPHY_KEY_TERMS = ALEVEL_GEO_BUILT.keyTerms;
