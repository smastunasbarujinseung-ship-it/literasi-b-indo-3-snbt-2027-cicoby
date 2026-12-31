import type { QuestionItem } from '../types/quiz';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { STIMULUS_GROUPS } from './stimuli';

export const ALL_QUESTIONS: QuestionItem[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
].sort((a, b) => a.number - b.number);

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;
export const TOTAL_GROUPS = STIMULUS_GROUPS.length;

export function getQuestionsByGroup(groupId: number): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.groupId === groupId);
}

export function getGroupIndexForQuestion(questionNumber: number): number {
  const question = ALL_QUESTIONS.find((q) => q.number === questionNumber);
  if (!question) return 0;
  const idx = STIMULUS_GROUPS.findIndex((g) => g.id === question.groupId);
  return idx >= 0 ? idx : 0;
}

export { STIMULUS_GROUPS };
