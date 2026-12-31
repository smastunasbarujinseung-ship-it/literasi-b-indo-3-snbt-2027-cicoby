import type { QuizState } from '../types/quiz';
import { TOTAL_TRYOUT_SECONDS } from './irt';

export const STORAGE_KEY = 'ldbi_gacor_mj3_state_v1';

export function createInitialQuizState(mode: QuizState['mode'] = 'practice'): QuizState {
  return {
    answers: {},
    flagged: {},
    currentGroupIndex: 0,
    activeQuestionNumber: 1,
    mode,
    tryoutSubmitted: false,
    tryoutRemainingSeconds: TOTAL_TRYOUT_SECONDS,
  };
}

export function loadQuizState(): QuizState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialQuizState();
    const parsed = JSON.parse(raw) as Partial<QuizState>;
    const initial = createInitialQuizState(
      parsed.mode === 'tryout' ? 'tryout' : 'practice'
    );
    return {
      answers:
        parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged:
        parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      currentGroupIndex:
        typeof parsed.currentGroupIndex === 'number' &&
        parsed.currentGroupIndex >= 0 &&
        parsed.currentGroupIndex <= 6
          ? parsed.currentGroupIndex
          : 0,
      activeQuestionNumber:
        typeof parsed.activeQuestionNumber === 'number' &&
        parsed.activeQuestionNumber >= 1 &&
        parsed.activeQuestionNumber <= 30
          ? parsed.activeQuestionNumber
          : 1,
      mode: parsed.mode === 'tryout' ? 'tryout' : 'practice',
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      tryoutRemainingSeconds:
        typeof parsed.tryoutRemainingSeconds === 'number' &&
        parsed.tryoutRemainingSeconds >= 0 &&
        parsed.tryoutRemainingSeconds <= TOTAL_TRYOUT_SECONDS
          ? parsed.tryoutRemainingSeconds
          : TOTAL_TRYOUT_SECONDS,
    };
  } catch {
    return createInitialQuizState();
  }
}

export function saveQuizState(state: QuizState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode restrictions silently
  }
}

export function clearQuizState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage restrictions
  }
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
