/**
 * SM-2 Spaced Repetition System (Anki-inspired)
 * Quality scores:
 *   1 = Tekrar (Again — reset interval, review soon)
 *   2 = Zor    (Hard  — short bump, lower ease slightly)
 *   3 = İyi    (Good  — standard SM-2 progression)
 *   4 = Kolay  (Easy  — accelerated interval & higher ease)
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_MS = 60 * 1000;

export function createInitialCardState() {
  return {
    ease: 2.5,
    interval: 0, // in days
    reps: 0,
    lapses: 0,
    dueAt: 0,
    lastReviewedAt: 0,
  };
}

export function reviewCard(prevState, quality, now = Date.now()) {
  const s = { ...createInitialCardState(), ...(prevState || {}) };

  if (quality <= 1) {
    // Again
    s.reps = 0;
    s.lapses += 1;
    s.interval = 0;
    s.ease = Math.max(1.3, +(s.ease - 0.2).toFixed(2));
    s.dueAt = now + 10 * MIN_MS;
  } else {
    if (s.reps === 0) {
      s.interval = quality === 2 ? 0.5 : quality === 3 ? 1 : 4;
    } else if (s.reps === 1) {
      s.interval = quality === 2 ? 2 : quality === 3 ? 4 : 7;
    } else {
      const mult = quality === 2 ? 1.2 : quality === 3 ? s.ease : s.ease * 1.3;
      s.interval = Math.max(1, Math.round(s.interval * mult));
    }

    s.reps += 1;
    if (quality === 2) s.ease = Math.max(1.3, +(s.ease - 0.14).toFixed(2));
    if (quality === 4) s.ease = Math.min(3.0, +(s.ease + 0.15).toFixed(2));
    s.dueAt = now + Math.round(s.interval * DAY_MS);
  }

  s.lastReviewedAt = now;
  return s;
}

export function previewIntervals(prevState) {
  const now = Date.now();
  return [1, 2, 3, 4].map((q) => {
    const next = reviewCard(prevState, q, now);
    const diffMs = Math.max(0, next.dueAt - now);
    return {
      quality: q,
      label: q === 1 ? 'Tekrar' : q === 2 ? 'Zor' : q === 3 ? 'İyi' : 'Kolay',
      intervalText: formatDuration(diffMs),
    };
  });
}

export function formatDuration(ms) {
  const mins = Math.round(ms / MIN_MS);
  if (mins < 60) return `${Math.max(1, mins)} dk`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} saat`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} gün`;
  const months = +(days / 30).toFixed(1);
  return `${months} ay`;
}

export function isCardDue(state, now = Date.now()) {
  if (!state || state.lastReviewedAt === 0) return false; // unseen is "new", not overdue
  return state.dueAt <= now;
}

export function getMasteryStatus(state) {
  if (!state || state.lastReviewedAt === 0) return 'new';
  if (state.reps >= 3 && state.interval >= 6) return 'mastered';
  return 'learning';
}

/**
 * Sorts a list of cards for smart study:
 * 1) Overdue SRS cards first (oldest due first)
 * 2) Unseen (new) cards
 * 3) Future scheduled cards (soonest first)
 */
export function sortDeckBySRS(cards, srsMap, now = Date.now()) {
  return [...cards].sort((a, b) => {
    const sa = srsMap[a.id];
    const sb = srsMap[b.id];
    const rank = (s) => {
      if (s && s.lastReviewedAt > 0 && s.dueAt <= now) return 0; // Due!
      if (!s || s.lastReviewedAt === 0) return 1; // New
      return 2; // Scheduled future
    };
    const ra = rank(sa);
    const rb = rank(sb);
    if (ra !== rb) return ra - rb;
    if (ra === 0 || ra === 2) return (sa.dueAt || 0) - (sb.dueAt || 0);
    return 0;
  });
}
