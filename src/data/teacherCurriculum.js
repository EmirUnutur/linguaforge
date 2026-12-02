/**
 * Unified Teacher Area Curriculum Index (3rd–8th Grade · A1 → B1)
 * Official MEB English Curriculum across 6 individual grade levels:
 *   3. Sınıf (8 Ünite) · 4. Sınıf (10 Ünite) · 5. Sınıf Maarif (8 Tema)
 *   6. Sınıf (8 Ünite) · 7. Sınıf (10 Ünite) · 8. Sınıf LGS (10 Ünite)
 * Total: 54 MEB Units · 432 Target Words · 162 Sentence Builders · 162 Exercises · 54 Role-Plays · 72 Spinner Prompts
 */
import { GRADE_3_DATA } from './teacher/grade3.js';
import { GRADE_4_DATA } from './teacher/grade4.js';
import { GRADE_5_DATA } from './teacher/grade5.js';
import { GRADE_6_DATA } from './teacher/grade6.js';
import { GRADE_7_DATA } from './teacher/grade7.js';
import { GRADE_8_DATA } from './teacher/grade8.js';

export const TEACHER_BANDS = [
  GRADE_3_DATA,
  GRADE_4_DATA,
  GRADE_5_DATA,
  GRADE_6_DATA,
  GRADE_7_DATA,
  GRADE_8_DATA,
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
