/**
 * Unified 3rd–8th Grade MEB Curriculum Index (A1 → B1)
 * Automatically merges base grade packs (grade3..grade8) with rich enrichment packs (grade3Extra..grade8Extra):
 *   - 54 MEB Units · 864 Target Words (16 words per unit!)
 *   - Deep student-facing lessonDetails per unit (conceptIntro, 4 rules, conjugation/comparison table,
 *     formulaNotes, 4-line bilingual dialogue, extra common mistake)
 *   - 162 Sentence Builders · 162 Exercises · 54 Role-Plays · 72 Spinner Prompts
 */
import { GRADE_3_DATA } from './teacher/grade3.js';
import { GRADE_4_DATA } from './teacher/grade4.js';
import { GRADE_5_DATA } from './teacher/grade5.js';
import { GRADE_6_DATA } from './teacher/grade6.js';
import { GRADE_7_DATA } from './teacher/grade7.js';
import { GRADE_8_DATA } from './teacher/grade8.js';
import { GRADE_3_EXTRA } from './teacher/grade3Extra.js';
import { GRADE_4_EXTRA } from './teacher/grade4Extra.js';
import { GRADE_5_EXTRA } from './teacher/grade5Extra.js';
import { GRADE_6_EXTRA } from './teacher/grade6Extra.js';
import { GRADE_7_EXTRA } from './teacher/grade7Extra.js';
import { GRADE_8_EXTRA } from './teacher/grade8Extra.js';

function enrichGradeBand(base, extra) {
  const detailsMap = extra?.lessonDetails || {};
  const extraWords = Array.isArray(extra?.extraWords) ? extra.extraWords : [];
  return {
    ...base,
    units: base.units.map((u) => ({
      ...u,
      lessonDetail: detailsMap[u.id] || u.lessonDetail || null,
    })),
    flashcards: [...base.flashcards, ...extraWords],
  };
}

export const TEACHER_BANDS = [
  enrichGradeBand(GRADE_3_DATA, GRADE_3_EXTRA),
  enrichGradeBand(GRADE_4_DATA, GRADE_4_EXTRA),
  enrichGradeBand(GRADE_5_DATA, GRADE_5_EXTRA),
  enrichGradeBand(GRADE_6_DATA, GRADE_6_EXTRA),
  enrichGradeBand(GRADE_7_DATA, GRADE_7_EXTRA),
  enrichGradeBand(GRADE_8_DATA, GRADE_8_EXTRA),
];

const LEGACY_BAND_MAP = {
  'grade-3-4': 'grade-3',
  'grade-5-6': 'grade-5',
  'grade-7-8': 'grade-8',
};

export function normalizeTeacherBandId(bandId) {
  if (!bandId) return 'grade-3';
  const mapped = LEGACY_BAND_MAP[bandId] || bandId;
  return TEACHER_BANDS.some((b) => b.id === mapped) ? mapped : 'grade-3';
}

export function getTeacherBand(bandId) {
  const cleanId = normalizeTeacherBandId(bandId);
  return TEACHER_BANDS.find((b) => b.id === cleanId) || TEACHER_BANDS[0];
}

export function getTeacherTotals() {
  return TEACHER_BANDS.reduce(
    (acc, b) => {
      acc.grades += 1;
      acc.units += b.units.length;
      acc.flashcards += b.flashcards.length;
      acc.builders += b.builders.length;
      acc.exercises += b.exercises.length;
      acc.roleplays += b.roleplays.length;
      acc.prompts += b.spinnerPrompts.length;
      return acc;
    },
    { grades: 0, units: 0, flashcards: 0, builders: 0, exercises: 0, roleplays: 0, prompts: 0 }
  );
}
