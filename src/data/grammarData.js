/**
 * Unified English Grammar Studio Curriculum Index (A1 → A2 → B1)
 * 18 Topics (6 A1 · 6 A2 · 6 B1) · 108 Exercises · 54 Active Transformations
 * 100% student-facing Turkish explanations.
 */
import { GRAMMAR_A1 } from './grammarDataA1.js';
import { GRAMMAR_A2 } from './grammarDataA2.js';
import { GRAMMAR_B1 } from './grammarDataB1.js';

export { GRAMMAR_A1, GRAMMAR_A2, GRAMMAR_B1 };

export const GRAMMAR_TOPICS = [...GRAMMAR_A1, ...GRAMMAR_A2, ...GRAMMAR_B1];

export function getGrammarTopic(id) {
  if (!id) return GRAMMAR_TOPICS[0];
  return GRAMMAR_TOPICS.find((topic) => topic.id === id) || GRAMMAR_TOPICS[0];
}

export function getGrammarTotals() {
  return GRAMMAR_TOPICS.reduce(
    (acc, topic) => {
      acc.topics += 1;
      acc.structures += topic.structures.length;
      acc.rules += topic.rules.length;
      acc.mistakes += topic.mistakes.length;
      acc.examples += topic.examples.length;
      acc.exercises += topic.exercises.length;
      acc.transforms += topic.transforms.length;
      acc.byLevel[topic.level] = (acc.byLevel[topic.level] || 0) + 1;
      return acc;
    },
    {
      topics: 0,
      structures: 0,
      rules: 0,
      mistakes: 0,
      examples: 0,
      exercises: 0,
      transforms: 0,
      byLevel: { A1: 0, A2: 0, B1: 0 },
    }
  );
}
