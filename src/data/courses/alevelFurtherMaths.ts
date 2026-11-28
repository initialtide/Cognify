import { buildAuthoredModule } from './shared/cieCourseBuilder';
import { ALEVEL_FM_UNITS_1_TO_3 } from './furtherMaths/units1to3';
import { ALEVEL_FM_UNITS_4_TO_6 } from './furtherMaths/units4to6';
import { ALEVEL_FM_FLASHCARDS_BY_SUBTOPIC } from './furtherMaths/flashcards';

const ALEVEL_FM_TOPICS_WITH_FLASHCARDS = [
  ...ALEVEL_FM_UNITS_1_TO_3,
  ...ALEVEL_FM_UNITS_4_TO_6,
].map((topic) => ({
  ...topic,
  subtopics: topic.subtopics.map((sub) => ({
    ...sub,
    flashcards: ALEVEL_FM_FLASHCARDS_BY_SUBTOPIC[sub.id] ?? sub.flashcards,
  })),
}));

const ALEVEL_FM_BUILT = buildAuthoredModule(
  'al-fm',
  ALEVEL_FM_TOPICS_WITH_FLASHCARDS,
  {
    qualification: 'a-level',
    subjectSlug: 'further-maths',
    isMaths: true,
  }
);

export const ALEVEL_FURTHER_MATHS_TOPICS = ALEVEL_FM_BUILT.topics;
export const ALEVEL_FURTHER_MATHS_NOTES = ALEVEL_FM_BUILT.notes;
export const ALEVEL_FURTHER_MATHS_QUIZZES = ALEVEL_FM_BUILT.quizzes;
export const ALEVEL_FURTHER_MATHS_FLASHCARDS = ALEVEL_FM_BUILT.flashcards;
export const ALEVEL_FURTHER_MATHS_EXAM_PRACTICE = ALEVEL_FM_BUILT.examPractice;
export const ALEVEL_FURTHER_MATHS_CHEAT_SHEETS = ALEVEL_FM_BUILT.cheatSheets;
export const ALEVEL_FURTHER_MATHS_PAST_PAPERS = ALEVEL_FM_BUILT.pastPapers;
export const ALEVEL_FURTHER_MATHS_KEY_TERMS = ALEVEL_FM_BUILT.keyTerms;
