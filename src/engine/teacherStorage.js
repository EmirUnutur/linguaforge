/**
 * Multi-Student Teacher Studio Storage (`linguaforge_teacher_v1`)
 * Supports multiple student profiles (each with their own grade band, stars,
 * retry queue, custom flashcards, homework, notes, and lesson history).
 * Seamlessly migrates single-student v1 state.
 */

import { normalizeTeacherBandId } from '../data/teacherCurriculum.js';

const TEACHER_KEY = 'linguaforge_teacher_v1';

export function createStudentProfile({ id = null, name = 'Örnek Öğrenci', bandId = 'grade-3' } = {}) {
  return {
    id: id || `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    bandId: normalizeTeacherBandId(bandId),
    unitId: 'ALL',
    stars: 0,
    knownCardIds: [],
    retryCardIds: [],
    solvedExerciseIds: [],
    solvedBuilderIds: [],
    homeworkText: '',
    teacherNotes: '',
    customCards: [], // { id, unitId, emoji, pos, syllables, chunk, tr, en, example, note }
    lessonHistory: [],
  };
}

export function createDefaultTeacherStore() {
  const first = createStudentProfile({ id: 'stu-default', name: 'Genel Öğrenci', bandId: 'grade-3' });
  return {
    version: 2,
    activeStudentId: first.id,
    studentMode: false,
    students: [first],
  };
}

function normalizeStudent(raw) {
  const cleanBand = normalizeTeacherBandId(raw?.bandId || 'grade-3');
  const base = createStudentProfile({ id: raw?.id, name: raw?.name || raw?.studentName || 'Öğrenci', bandId: cleanBand });
  return {
    ...base,
    ...raw,
    bandId: cleanBand,
    name: raw?.name ?? raw?.studentName ?? base.name,
    knownCardIds: Array.isArray(raw?.knownCardIds) ? raw.knownCardIds : [],
    retryCardIds: Array.isArray(raw?.retryCardIds) ? raw.retryCardIds : [],
    solvedExerciseIds: Array.isArray(raw?.solvedExerciseIds) ? raw.solvedExerciseIds : [],
    solvedBuilderIds: Array.isArray(raw?.solvedBuilderIds) ? raw.solvedBuilderIds : [],
    customCards: Array.isArray(raw?.customCards) ? raw.customCards : [],
    lessonHistory: Array.isArray(raw?.lessonHistory) ? raw.lessonHistory : [],
  };
}

export function loadTeacherStore() {
  try {
    const raw = localStorage.getItem(TEACHER_KEY);
    if (!raw) return createDefaultTeacherStore();
    const parsed = JSON.parse(raw);

    // Migrate legacy v1 single-student object seamlessly
    if (!Array.isArray(parsed.students)) {
      const migrated = normalizeStudent({
        id: 'stu-default',
        name: parsed.studentName || 'Genel Öğrenci',
        bandId: parsed.bandId || 'grade-3-4',
        unitId: parsed.unitId || 'ALL',
        stars: parsed.stars || 0,
        knownCardIds: parsed.knownCardIds || [],
        retryCardIds: parsed.retryCardIds || [],
        solvedExerciseIds: parsed.solvedExerciseIds || [],
        solvedBuilderIds: parsed.solvedBuilderIds || [],
        homeworkText: parsed.homeworkText || '',
        teacherNotes: parsed.teacherNotes || '',
        lessonHistory: parsed.lessonHistory || [],
      });
      return {
        version: 2,
        activeStudentId: migrated.id,
        studentMode: !!parsed.studentMode,
        students: [migrated],
      };
    }

    const students = parsed.students.length ? parsed.students.map(normalizeStudent) : [createStudentProfile({ id: 'stu-default', name: 'Genel Öğrenci' })];
    const activeExists = students.some((s) => s.id === parsed.activeStudentId);
    return {
      version: 2,
      activeStudentId: activeExists ? parsed.activeStudentId : students[0].id,
      studentMode: !!parsed.studentMode,
      students,
    };
  } catch {
    return createDefaultTeacherStore();
  }
}

export function saveTeacherStore(store) {
  try {
    localStorage.setItem(TEACHER_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota errors
  }
}

export function getActiveStudent(store) {
  return store.students.find((s) => s.id === store.activeStudentId) || store.students[0];
}

export function addStudentProfile(store, { name, bandId }) {
  const stu = createStudentProfile({ name: name.trim() || 'Yeni Öğrenci', bandId: bandId || 'grade-3' });
  store.students.push(stu);
  store.activeStudentId = stu.id;
  saveTeacherStore(store);
  return stu;
}

export function deleteStudentProfile(store, studentId) {
  if (store.students.length <= 1) return false;
  store.students = store.students.filter((s) => s.id !== studentId);
  if (store.activeStudentId === studentId) {
    store.activeStudentId = store.students[0].id;
  }
  saveTeacherStore(store);
  return true;
}

export function resetStudentLesson(store) {
  const stu = getActiveStudent(store);
  stu.stars = 0;
  stu.knownCardIds = [];
  stu.retryCardIds = [];
  stu.solvedExerciseIds = [];
  stu.solvedBuilderIds = [];
  stu.homeworkText = '';
  stu.teacherNotes = '';
  saveTeacherStore(store);
}

export function exportTeacherBackup() {
  return loadTeacherStore();
}

export function importTeacherBackup(data) {
  if (!data || typeof data !== 'object') return;
  localStorage.setItem(TEACHER_KEY, JSON.stringify(data));
}
