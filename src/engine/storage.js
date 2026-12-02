/**
 * Persistent State, Gamification, Daily Quests, Badges & Custom Decks (localStorage)
 */
import { reviewCard } from './srs.js';

const STORAGE_KEY = 'linguaforge_state_v1';

export const RANKS = [
  { name: 'B1 Kaşif', minXp: 0, badge: '🌱' },
  { name: 'B1+ Uygulayıcı', minXp: 250, badge: '🧭' },
  { name: 'B2 Stratejist', minXp: 650, badge: '⚡' },
  { name: 'B2+ Akıcı', minXp: 1300, badge: '🎯' },
  { name: 'C1 Söz Ustası', minXp: 2300, badge: '🏛️' },
  { name: 'C1+ Dil Mimarı', minXp: 3800, badge: '👑' },
];

export const BADGES = [
  { id: 'first-step', icon: '🚀', title: 'İlk Kıvılcım', desc: 'İlk 50 XP\'ni kazan', check: (s) => s.xp >= 50 },
  { id: 'translator-5', icon: '✍️', title: 'Çeviri Çırağı', desc: '5 cümleyi başarıyla çevir', check: (s) => s.stats.sentencesTranslated >= 5 },
  { id: 'translator-25', icon: '🪶', title: 'Söz Dizimi Ustası', desc: '25 cümleyi başarıyla çevir', check: (s) => s.stats.sentencesTranslated >= 25 },
  { id: 'vocab-15', icon: '📚', title: 'Oxford Koleksiyoneri', desc: '15 kelime kartı çalış', check: (s) => s.stats.vocabReviewed >= 15 },
  { id: 'combo-5', icon: '🔥', title: 'Akış Hâli (5x Kombo)', desc: 'Üst üste 5 doğru cevap ver', check: (s) => s.stats.bestCombo >= 5 },
  { id: 'cloze-10', icon: '🧩', title: 'Bağlam Avcısı', desc: '10 Cloze veya Tuzak Avı sorusu çöz', check: (s) => s.stats.clozeSolved >= 10 },
  { id: 'reader-1', icon: '📖', title: 'Readlang Okuru', desc: 'En az 1 okuma testini tamamla', check: (s) => s.stats.readingsCompleted >= 1 },
  { id: 'custom-creator', icon: '🛠️', title: 'Kendi Müfredatın', desc: 'Kendi özel kartını ekle veya okuma sözlüğünden kaydet', check: (s) => (s.customSentences.length + s.customVocab.length) >= 1 },
  { id: 'streak-3', icon: '☀️', title: 'İstikrarlı 3 Gün', desc: '3 günlük kesintisiz seri yakala', check: (s) => s.streak >= 3 },
];

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function createDefaultQuests(dayStr) {
  return {
    date: dayStr,
    sentences: 0,
    vocab: 0,
    clozeOrTrap: 0,
    claimed: { sentences: false, vocab: false, clozeOrTrap: false },
  };
}

export function createDefaultState() {
  const today = todayKey();
  return {
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    dailyGoal: 120,
    dailyXp: { [today]: 0 },
    dailyQuests: createDefaultQuests(today),
    srs: {}, // cardId -> SM-2 state
    badgesUnlocked: [],
    errorNotebook: [], // { id, itemId, kind, prompt, userAttempt, correct, rule, reflection, createdAt }
    stats: {
      sentencesTranslated: 0,
      vocabReviewed: 0,
      clozeSolved: 0,
      expressionsPracticed: 0,
      readingsCompleted: 0,
      paraphrasesSolved: 0,
      sprintsCompleted: 0,
      bestCombo: 0,
      bestMatchTimeMs: null,
    },
    customSentences: [],
    customVocab: [],
    settings: {
      sound: true,
      theme: 'light',
      levelFilter: 'ALL',
    },
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    const merged = {
      ...def,
      ...parsed,
      stats: { ...def.stats, ...(parsed.stats || {}) },
      settings: { ...def.settings, ...(parsed.settings || {}) },
      dailyXp: { ...(parsed.dailyXp || {}) },
      srs: { ...(parsed.srs || {}) },
      customSentences: Array.isArray(parsed.customSentences) ? parsed.customSentences : [],
      customVocab: Array.isArray(parsed.customVocab) ? parsed.customVocab : [],
      badgesUnlocked: Array.isArray(parsed.badgesUnlocked) ? parsed.badgesUnlocked : [],
      errorNotebook: Array.isArray(parsed.errorNotebook) ? parsed.errorNotebook : [],
    };
    const today = todayKey();
    if (!merged.dailyQuests || merged.dailyQuests.date !== today) {
      merged.dailyQuests = createDefaultQuests(today);
    }
    // Verify streak continuity
    if (merged.lastActiveDate) {
      const yesterday = todayKey(new Date(Date.now() - 86400000));
      if (merged.lastActiveDate !== today && merged.lastActiveDate !== yesterday) {
        merged.streak = 0;
      }
    }
    return merged;
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getRankInfo(xp) {
  let current = RANKS[0];
  let next = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, progressPct };
}

export function getTodayXp(state) {
  return state.dailyXp[todayKey()] || 0;
}

export function getLast7DaysActivity(state) {
  const days = [];
  const trDays = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const key = todayKey(d);
    days.push({
      key,
      label: trDays[d.getDay()],
      xp: state.dailyXp[key] || 0,
      isToday: i === 0,
    });
  }
  return days;
}

export function awardXp(state, amount, { statKey = null, questKey = null, combo = 0 } = {}) {
  const today = todayKey();
  const yesterday = todayKey(new Date(Date.now() - 86400000));

  if (state.dailyQuests.date !== today) {
    state.dailyQuests = createDefaultQuests(today);
  }

  // Update streak on first XP of the day
  if (state.lastActiveDate !== today) {
    state.streak = state.lastActiveDate === yesterday ? state.streak + 1 : 1;
    state.lastActiveDate = today;
  }

  state.xp += amount;
  state.dailyXp[today] = (state.dailyXp[today] || 0) + amount;

  if (statKey && typeof state.stats[statKey] === 'number') {
    state.stats[statKey] += 1;
  }
  if (combo > state.stats.bestCombo) {
    state.stats.bestCombo = combo;
  }

  // Daily Quests bonus check
  const newlyCompletedQuests = [];
  if (questKey && typeof state.dailyQuests[questKey] === 'number') {
    state.dailyQuests[questKey] += 1;
    const targets = { sentences: 5, vocab: 8, clozeOrTrap: 5 };
    if (
      state.dailyQuests[questKey] >= targets[questKey] &&
      !state.dailyQuests.claimed[questKey]
    ) {
      state.dailyQuests.claimed[questKey] = true;
      state.xp += 40;
      state.dailyXp[today] += 40;
      newlyCompletedQuests.push(questKey);
    }
  }

  // Unlock badges
  const newlyUnlockedBadges = [];
  for (const b of BADGES) {
    if (!state.badgesUnlocked.includes(b.id) && b.check(state)) {
      state.badgesUnlocked.push(b.id);
      newlyUnlockedBadges.push(b);
    }
  }

  saveState(state);
  return { newlyUnlockedBadges, newlyCompletedQuests };
}

export function recordSrsReview(state, cardId, quality) {
  state.srs[cardId] = reviewCard(state.srs[cardId], quality);
  saveState(state);
  return state.srs[cardId];
}

export function logErrorEntry(state, { itemId, kind, level, prompt, userAttempt, correct, rule }) {
  if (!state.errorNotebook) state.errorNotebook = [];
  const existingIdx = state.errorNotebook.findIndex((e) => e.itemId === itemId && e.kind === kind);
  const entry = {
    id: existingIdx >= 0 ? state.errorNotebook[existingIdx].id : `errlog-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    itemId,
    kind,
    level: level || 'B2',
    prompt,
    userAttempt: userAttempt || '(Boş / Cevabı gördü)',
    correct,
    rule: rule || '',
    reflection: existingIdx >= 0 ? state.errorNotebook[existingIdx].reflection : '',
    createdAt: new Date().toLocaleDateString('tr-TR'),
  };
  if (existingIdx >= 0) {
    state.errorNotebook.splice(existingIdx, 1);
  }
  state.errorNotebook.unshift(entry);
  if (state.errorNotebook.length > 60) state.errorNotebook.length = 60;
  saveState(state);
  return entry;
}

export function resolveErrorEntry(state, entryId) {
  state.errorNotebook = (state.errorNotebook || []).filter((e) => e.id !== entryId);
  saveState(state);
}

export function updateErrorReflection(state, entryId, text) {
  const item = (state.errorNotebook || []).find((e) => e.id === entryId);
  if (item) {
    item.reflection = text;
    saveState(state);
  }
}
