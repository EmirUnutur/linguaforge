/**
 * Unified Teacher Area Curriculum Index (3rd–8th Grade · A1 → B1)
 * 3 Grade Bands · 12 MEB/CEFR Units · 96 Live Flashcards · 36 Sentence Builders
 * 36 Guided Exercises / Mystery Box Cards · 18 1-on-1 Role-Plays · 30 Speaking Prompts
 */
import { PRIMARY_A1_DATA } from './teacher_a1_primary.js';
import { MIDDLE_A2_DATA } from './teacher_a2_middle.js';
import { LGS_B1_DATA } from './teacher_b1_lgs.js';

export const TEACHER_BANDS = [PRIMARY_A1_DATA, MIDDLE_A2_DATA, LGS_B1_DATA];

export function getTeacherBand(bandId) {
  return TEACHER_BANDS.find((b) => b.id === bandId) || TEACHER_BANDS[0];
}

export function getTeacherTotals() {
  return TEACHER_BANDS.reduce(
    (acc, b) => {
      acc.units += b.units.length;
      acc.flashcards += b.flashcards.length;
      acc.builders += b.builders.length;
      acc.exercises += b.exercises.length;
      acc.roleplays += b.roleplays.length;
      acc.prompts += b.spinnerPrompts.length;
      return acc;
    },
    { units: 0, flashcards: 0, builders: 0, exercises: 0, roleplays: 0, prompts: 0 }
  );
}
