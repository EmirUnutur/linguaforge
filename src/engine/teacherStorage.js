/**
 * Independent localStorage state for Öğretmen Alanı (1-on-1 Tutoring Studio)
 * Completely separate from the user's personal B1-C1 progress (`linguaforge_state_v1`).
 */

const TEACHER_KEY = 'linguaforge_teacher_v1';

export function createDefaultTeacherState() {
  return {
    bandId: 'grade-3-4',
    unitId: 'ALL',
    studentName: '',
    stars: 0,
    studentMode: false, // true = hides teacher tips & answer spoilers for screen-share
    knownCardIds: [],
    retryCardIds: [],
    solvedExerciseIds: [],
    solvedBuilderIds: [],
    homeworkText: '',
    teacherNotes: '',
    lessonHistory: [], // { id, date, studentName, bandLabel, stars, masteredCount, retryWords, homework, notes }
  };
}

export function loadTeacherState() {
  try {
    const raw = localStorage.getItem(TEACHER_KEY);
    if (!raw) return createDefaultTeacherState();
    const parsed = JSON.parse(raw);
    const def = createDefaultTeacherState();
    return {
      ...def,
      ...parsed,
      knownCardIds: Array.isArray(parsed.knownCardIds) ? parsed.knownCardIds : [],
      retryCardIds: Array.isArray(parsed.retryCardIds) ? parsed.retryCardIds : [],
      solvedExerciseIds: Array.isArray(parsed.solvedExerciseIds) ? parsed.solvedExerciseIds : [],
      solvedBuilderIds: Array.isArray(parsed.solvedBuilderIds) ? parsed.solvedBuilderIds : [],
      lessonHistory: Array.isArray(parsed.lessonHistory) ? parsed.lessonHistory : [],
    };
  } catch {
    return createDefaultTeacherState();
  }
}

export function saveTeacherState(tState) {
  try {
    localStorage.setItem(TEACHER_KEY, JSON.stringify(tState));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetCurrentLesson(tState) {
  tState.stars = 0;
  tState.knownCardIds = [];
  tState.retryCardIds = [];
  tState.solvedExerciseIds = [];
  tState.solvedBuilderIds = [];
  tState.homeworkText = '';
  tState.teacherNotes = '';
  saveTeacherState(tState);
}
