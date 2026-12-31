export type AppMode = 'practice' | 'tryout';

export type AppScreen = 'cover' | 'quiz' | 'results';

export type SpeechSpeed = 'slow' | 'normal' | 'fast';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type StimulusLanguage = 'id-ID' | 'en-US';

export interface QuestionOption {
  letter: OptionLetter;
  text: string;
}

export interface FormalExplanation {
  coreProblem: string;
  stimulusAnalysis: string;
  keyEvidence: string;
  optionBreakdown: Record<OptionLetter, string>;
  correctReason: string;
  conclusion: string;
}

export interface FastStrategyExplanation {
  trick: string;
  keywords: string[];
  criticalInfo: string;
  eliminationGuide: string;
  readingStrategy: string;
  commonPitfall: string;
}

export interface IrtParameters {
  /** Discrimination parameter (a) in IRT 2PL, typical range 0.7 - 1.9 */
  a: number;
  /** Difficulty parameter (b) in IRT 2PL, typical range -1.5 - +2.3 */
  b: number;
}

export interface QuestionItem {
  number: number; // 1..30 matching PDF exactly
  groupId: number; // 1..7 matching PDF stimulus grouping
  competency: string;
  difficultyLabel: 'Menengah' | 'Tinggi' | 'Sangat Tinggi';
  type: 'single_choice';
  prompt: string;
  options: QuestionOption[];
  correctAnswer: OptionLetter;
  irt: IrtParameters;
  explanationFormal: FormalExplanation;
  explanationFast: FastStrategyExplanation;
}

export interface GraphCurveSeries {
  id: string;
  label: string;
  color: string;
  dashed?: boolean;
  yieldStress?: number; // y-intercept > 0 for yield-stress material (e.g. Herschel-Bulkley / Bingham)
  slope: number;
  exponent?: number; // 1 = linear Bingham/Newtonian
  annotationX: number;
  annotationY: number;
}

export interface ScientificGraphStimulus {
  title: string;
  subtitle: string;
  xLabel: string;
  yLabel: string;
  xMax: number;
  yMax: number;
  yieldMarkerLabel: string;
  yieldMarkerValue: number;
  equationNote: string;
  caption: string;
  series: GraphCurveSeries[];
}

export interface StimulusGroup {
  id: number;
  label: string; // e.g. "Teks 1"
  title: string;
  domain: string;
  questionRange: [number, number]; // inclusive
  stimulusType: 'passage' | 'passage-and-graph' | 'literary-prose';
  language: StimulusLanguage;
  paragraphs: string[];
  sourceNote: string;
  graph?: ScientificGraphStimulus;
  headerMotivation: string;
  footerMotivation: string;
}

export interface QuizState {
  answers: Record<number, OptionLetter>;
  flagged: Record<number, boolean>;
  currentGroupIndex: number;
  activeQuestionNumber: number;
  mode: AppMode;
  tryoutSubmitted: boolean;
  tryoutRemainingSeconds: number;
}

export interface GroupPerformance {
  groupId: number;
  label: string;
  title: string;
  domain: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracyPercent: number;
}

export interface IrtScoreReport {
  scaledScore: number; // 200..800
  theta: number; // -3..+3
  standardError: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  accuracyPercent: number;
  weightedDifficultyAvg: number;
  bandLabel: string;
  interpretation: string;
  recommendations: string[];
  groupBreakdown: GroupPerformance[];
  competencyBreakdown: {
    competency: string;
    total: number;
    correct: number;
    accuracyPercent: number;
  }[];
}
