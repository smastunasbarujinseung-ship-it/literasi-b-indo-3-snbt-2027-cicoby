import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flag,
  Grid2x2,
  Home,
  Lock,
  Maximize2,
  Minimize2,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { ALL_QUESTIONS, STIMULUS_GROUPS, TOTAL_QUESTIONS } from '../data/questions';
import type {
  AppMode,
  OptionLetter,
  QuestionItem,
  StimulusGroup,
} from '../types/quiz';
import { formatTimer } from '../utils/storage';
import { ExplanationPanel } from './ExplanationPanel';
import { NarratorBar, type NarratorController } from './NarratorBar';
import { QuestionWaveBox } from './QuestionWaveBox';
import { ScientificGraph } from './ScientificGraph';

interface QuizWorkspaceProps {
  currentGroup: StimulusGroup;
  currentGroupIndex: number;
  groupQuestions: QuestionItem[];
  activeQuestionNumber: number;
  answers: Record<number, OptionLetter>;
  flagged: Record<number, boolean>;
  mode: AppMode;
  tryoutSubmitted: boolean;
  tryoutRemainingSeconds: number;
  isFullscreen: boolean;
  openExplanations: Record<number, boolean>;
  narrator: NarratorController;
  onSelectAnswer: (questionNumber: number, option: OptionLetter) => void;
  onToggleFlag: (questionNumber: number) => void;
  onToggleExplanation: (questionNumber: number) => void;
  onNavigateGroup: (groupIndex: number, targetQuestion?: number) => void;
  onSetActiveQuestion: (questionNumber: number) => void;
  onSwitchMode: (mode: AppMode) => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
  onFinishOrViewResults: () => void;
  onGoHome: () => void;
  onPlayStimulus: () => void;
  onPlayQuestion: (question: QuestionItem) => void;
  onPlayFormal: (question: QuestionItem) => void;
  onPlayFast: (question: QuestionItem) => void;
}

export function QuizWorkspace({
  currentGroup,
  currentGroupIndex,
  groupQuestions,
  activeQuestionNumber,
  answers,
  flagged,
  mode,
  tryoutSubmitted,
  tryoutRemainingSeconds,
  isFullscreen,
  openExplanations,
  narrator,
  onSelectAnswer,
  onToggleFlag,
  onToggleExplanation,
  onNavigateGroup,
  onSetActiveQuestion,
  onSwitchMode,
  onToggleFullscreen,
  onRequestReset,
  onFinishOrViewResults,
  onGoHome,
  onPlayStimulus,
  onPlayQuestion,
  onPlayFormal,
  onPlayFast,
}: QuizWorkspaceProps) {
  const [showMap, setShowMap] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);
  const explanationsLocked = mode === 'tryout' && !tryoutSubmitted;
  const activeQuestionObj =
    groupQuestions.find((q) => q.number === activeQuestionNumber) ?? groupQuestions[0];

  const isTimerLow = mode === 'tryout' && !tryoutSubmitted && tryoutRemainingSeconds <= 300;

  return (
    <div className="min-h-screen bg-[#060b19] text-slate-100">
      {/* Compact Sticky App Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/85 bg-[#060b19]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Left: Home & Title */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Kembali ke halaman cover"
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-800 bg-[#0b1326] text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-200 shrink-0"
            >
              <Home className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white sm:text-[15px]">
                Literasi Gacor Mister Jonas 3
              </p>
              <p className="hidden text-[11px] text-slate-400 sm:block tabular-nums">
                {answeredCount}/{TOTAL_QUESTIONS} dijawab ({progressPercent}%)
              </p>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {mode === 'tryout' && !tryoutSubmitted && (
              <div
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs font-semibold tabular-nums whitespace-nowrap ${
                  isTimerLow
                    ? 'border-rose-500/50 bg-rose-500/15 text-rose-200'
                    : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
                }`}
                aria-label={`Sisa waktu ujian ${formatTimer(tryoutRemainingSeconds)}`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0" />
                {formatTimer(tryoutRemainingSeconds)}
              </div>
            )}

            {/* Mode switcher (desktop) */}
            <div
              className="hidden items-center rounded-lg border border-slate-800 bg-[#0a1122] p-0.5 md:inline-flex"
              role="group"
              aria-label="Pilih mode pengerjaan"
            >
              <button
                type="button"
                onClick={() => onSwitchMode('practice')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'practice'
                    ? 'bg-cyan-500/20 text-cyan-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Latihan
              </button>
              <button
                type="button"
                onClick={() => onSwitchMode('tryout')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'tryout'
                    ? 'bg-amber-500/20 text-amber-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Try Out
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
              title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-800 bg-[#0b1326] text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-200 shrink-0"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              aria-label="Reset progres jawaban"
              title="Reset Progres"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20 whitespace-nowrap shrink-0 sm:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progres
            </button>

            <button
              type="button"
              onClick={onFinishOrViewResults}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                mode === 'tryout' && !tryoutSubmitted
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:brightness-110'
                  : 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:brightness-110'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              {mode === 'tryout' && !tryoutSubmitted ? 'Selesai Ujian' : 'Lihat Skor'}
            </button>
          </div>
        </div>

        {/* Thin gradient progress track */}
        <div className="h-[2.5px] w-full bg-slate-900">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-amber-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        {/* Unique Header Motivation Banner (non-sticky, quiet & witty) */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-800/80 bg-[#091224] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-amber-200/90 sm:text-[13px]">
            <span className="font-semibold text-amber-300">Pesan Mister Jonas:</span>{' '}
            “{currentGroup.headerMotivation}”
          </p>

          {/* Mobile mode switch + Reset */}
          <div className="flex flex-wrap items-center gap-2 sm:hidden">
            <div className="inline-flex rounded-lg border border-slate-800 bg-[#060b19] p-0.5">
              <button
                type="button"
                onClick={() => onSwitchMode('practice')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                  mode === 'practice'
                    ? 'bg-cyan-500/20 text-cyan-200'
                    : 'text-slate-400'
                }`}
              >
                Latihan
              </button>
              <button
                type="button"
                onClick={() => onSwitchMode('tryout')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                  mode === 'tryout'
                    ? 'bg-amber-500/20 text-amber-200'
                    : 'text-slate-400'
                }`}
              >
                Try Out
              </button>
            </div>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-200"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>

        {/* Stimulus Group Navigation Strip + Collapsible Full Map */}
        <section aria-label="Navigasi Kelompok Teks dan Nomor Soal" className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {STIMULUS_GROUPS.map((group, idx) => {
                const isCurrent = idx === currentGroupIndex;
                const gQuestions = ALL_QUESTIONS.filter((q) => q.groupId === group.id);
                const gAnswered = gQuestions.filter((q) => answers[q.number] !== undefined).length;
                const allDone = gAnswered === gQuestions.length;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => onNavigateGroup(idx)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isCurrent
                        ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-100'
                        : allDone
                          ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
                          : 'border-slate-800 bg-[#0b1326] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <span>{group.label}</span>
                    <span className="font-mono text-[11px] opacity-80 tabular-nums">
                      ({group.questionRange[0]}–{group.questionRange[1]})
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowMap((v) => !v)}
              aria-expanded={showMap}
              className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-lg border border-slate-700 bg-[#0b1326] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 whitespace-nowrap shrink-0 sm:self-auto"
            >
              <Grid2x2 className="h-3.5 w-3.5 text-cyan-300" />
              Peta Soal ({answeredCount}/{TOTAL_QUESTIONS})
              {showMap ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {showMap && (
            <div className="animate-panel-reveal rounded-xl border border-slate-800 bg-[#0a1224] p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span className="font-semibold text-slate-200">
                  Navigasi Cepat 30 Nomor Soal
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  <span>■ Cyan: Sudah dijawab</span>
                  <span className="text-amber-300">■ Kuning: Ragu-ragu</span>
                  <span className="text-slate-500">□ Gelap: Belum dijawab</span>
                </div>
              </div>
              <div className="grid grid-cols-6 gap-2 sm:grid-cols-10 lg:grid-cols-[repeat(15,minmax(0,1fr))]">
                {ALL_QUESTIONS.map((q) => {
                  const isAnswered = answers[q.number] !== undefined;
                  const isFlagged = Boolean(flagged[q.number]);
                  const isActive = q.number === activeQuestionNumber;
                  const gIdx = STIMULUS_GROUPS.findIndex((g) => g.id === q.groupId);
                  return (
                    <button
                      key={q.number}
                      type="button"
                      onClick={() => {
                        onNavigateGroup(gIdx, q.number);
                        setShowMap(false);
                      }}
                      aria-label={`Lompat ke soal ${q.number}${
                        isFlagged
                          ? ' (ragu-ragu)'
                          : isAnswered
                            ? ' (sudah dijawab)'
                            : ' (belum dijawab)'
                      }`}
                      className={`min-h-[38px] rounded-lg border font-mono text-xs font-semibold tabular-nums transition-all ${
                        isActive
                          ? 'border-white bg-cyan-400 text-slate-950'
                          : isFlagged
                            ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                            : isAnswered
                              ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-200'
                              : 'border-slate-800 bg-[#070d1c] text-slate-400 hover:border-slate-600 hover:text-slate-200'
                      }`}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Narrator Control Bar */}
        <NarratorBar
          narrator={narrator}
          onPlayStimulus={onPlayStimulus}
          onPlayCurrentQuestion={() => onPlayQuestion(activeQuestionObj)}
        />

        {/* Two-Zone Split Layout: Stimulus Left (sticky desktop) | Questions Right */}
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1.08fr)]">
          {/* LEFT: Stimulus Panel */}
          <section
            aria-label={`${currentGroup.label}: ${currentGroup.title}`}
            className="rounded-2xl border border-slate-800/90 bg-[#0b1326] p-5 sm:p-7 lg:sticky lg:top-[76px] lg:max-h-[calc(100vh-96px)] lg:overflow-y-auto"
          >
            <div className="mb-4 border-b border-slate-800/80 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-cyan-300">
                <span className="font-semibold">{currentGroup.label}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-slate-300">
                  Untuk soal nomor {currentGroup.questionRange[0]}–
                  {currentGroup.questionRange[1]}
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-slate-400">{currentGroup.domain}</span>
              </div>
              <h2 className="mt-2 font-display text-xl leading-snug font-bold text-white sm:text-2xl">
                {currentGroup.title}
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.82] text-slate-200/95 sm:text-[15.5px]">
              {currentGroup.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-pretty indent-5 sm:indent-6">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Scientific Graph (Teks 2) */}
            {currentGroup.graph && <ScientificGraph graph={currentGroup.graph} />}

            <p className="mt-5 border-t border-slate-800/70 pt-3 text-xs italic text-slate-400">
              {currentGroup.sourceNote}
            </p>

            {/* Quick intra-group question jump links */}
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/70 pt-4">
              <span className="text-xs text-slate-400">Loncat soal di teks ini:</span>
              {groupQuestions.map((q) => {
                const isDone = answers[q.number] !== undefined;
                const isFlag = Boolean(flagged[q.number]);
                const isAct = q.number === activeQuestionNumber;
                return (
                  <button
                    key={q.number}
                    type="button"
                    onClick={() => {
                      onSetActiveQuestion(q.number);
                      const el = document.getElementById(`question-card-${q.number}`);
                      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className={`min-h-[34px] min-w-[36px] rounded-lg border px-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      isAct
                        ? 'border-cyan-300 bg-cyan-500/25 text-white'
                        : isFlag
                          ? 'border-amber-400/60 bg-amber-500/15 text-amber-200'
                          : isDone
                            ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                            : 'border-slate-700 bg-[#070d1c] text-slate-300 hover:border-cyan-500/40'
                    }`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>
          </section>

          {/* RIGHT: Grouped Questions Stack inside Animated Mechanical Wave Boxes */}
          <section className="space-y-6" aria-label="Daftar Soal Kelompok Ini">
            {groupQuestions.map((question) => {
              const selectedOption = answers[question.number];
              const isFlagged = Boolean(flagged[question.number]);
              const isExpOpen = Boolean(openExplanations[question.number]);
              const isActive = question.number === activeQuestionNumber;
              const showFeedback = !explanationsLocked && isExpOpen && selectedOption;

              return (
                <QuestionWaveBox
                  key={question.number}
                  id={`question-card-${question.number}`}
                  isActive={isActive}
                >
                  {/* Question Top Metadata Row */}
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                      <span className="font-display text-sm font-bold text-cyan-300 tabular-nums">
                        Soal {question.number}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-400">{question.competency}</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span
                        className={
                          question.difficultyLabel === 'Sangat Tinggi'
                            ? 'font-medium text-amber-300'
                            : question.difficultyLabel === 'Tinggi'
                              ? 'font-medium text-violet-300'
                              : 'font-medium text-cyan-300'
                        }
                      >
                        HOTS {question.difficultyLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onSetActiveQuestion(question.number);
                          onPlayQuestion(question);
                        }}
                        aria-label={`Bacakan soal nomor ${question.number}`}
                        title="Bacakan soal & pilihan"
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-700/80 px-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 whitespace-nowrap"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Suara</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFlag(question.number)}
                        aria-pressed={isFlagged}
                        className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          isFlagged
                            ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                            : 'border-slate-700/80 text-slate-400 hover:border-amber-400/40 hover:text-amber-200'
                        }`}
                      >
                        <Flag className="h-3.5 w-3.5" />
                        Ragu
                      </button>
                    </div>
                  </div>

                  {/* Prompt */}
                  <p className="text-[15.5px] leading-relaxed font-medium text-slate-50">
                    {question.prompt}
                  </p>

                  {/* Options A-E */}
                  <div
                    className="mt-4 space-y-2.5"
                    role="radiogroup"
                    aria-label={`Pilihan jawaban soal nomor ${question.number}`}
                  >
                    {question.options.map((opt) => {
                      const isSelected = selectedOption === opt.letter;
                      const isCorrectKey = opt.letter === question.correctAnswer;

                      let styleClass =
                        'border-slate-800 bg-[#080f20] text-slate-200 hover:border-cyan-500/45 hover:bg-[#0d1833]';

                      if (showFeedback) {
                        if (isCorrectKey) {
                          styleClass =
                            'border-emerald-400/75 bg-emerald-500/15 text-emerald-50';
                        } else if (isSelected && !isCorrectKey) {
                          styleClass = 'border-rose-400/75 bg-rose-500/15 text-rose-50';
                        }
                      } else if (isSelected) {
                        styleClass =
                          'border-cyan-400/85 bg-cyan-500/18 text-white shadow-[0_0_16px_-4px_rgba(34,211,238,0.4)]';
                      }

                      return (
                        <button
                          key={opt.letter}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => onSelectAnswer(question.number, opt.letter)}
                          className={`flex min-h-[46px] w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm leading-relaxed transition-all duration-150 ${styleClass}`}
                        >
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                              showFeedback && isCorrectKey
                                ? 'bg-emerald-400 text-slate-950'
                                : showFeedback && isSelected && !isCorrectKey
                                  ? 'bg-rose-400 text-slate-950'
                                  : isSelected
                                    ? 'bg-cyan-400 text-slate-950'
                                    : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {opt.letter}
                          </span>
                          <span className="flex-1">{opt.text}</span>
                          {showFeedback && isCorrectKey && (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                          )}
                          {showFeedback && isSelected && !isCorrectKey && (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Trigger Button */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                    {explanationsLocked ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300/90">
                        <Lock className="h-3.5 w-3.5" />
                        Pembahasan terkunci selama Mode Try Out
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onToggleExplanation(question.number)}
                        aria-expanded={isExpOpen}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/12 px-4 py-2 text-xs font-bold tracking-wide text-cyan-200 transition-colors hover:bg-cyan-500/22 whitespace-nowrap shrink-0"
                      >
                        <BookOpen className="h-4 w-4" />
                        {isExpOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}
                      </button>
                    )}

                    {selectedOption && (
                      <span className="text-xs text-slate-400">
                        Pilihanmu:{' '}
                        <strong className="font-mono text-cyan-300">
                          {selectedOption}
                        </strong>
                      </span>
                    )}
                  </div>

                  {/* Inline Dual Explanation Panel */}
                  {isExpOpen && (
                    <ExplanationPanel
                      question={question}
                      selectedOption={selectedOption}
                      isLocked={explanationsLocked}
                      onSpeakFormal={onPlayFormal}
                      onSpeakFast={onPlayFast}
                    />
                  )}
                </QuestionWaveBox>
              );
            })}

            {/* Bottom Slide Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0b1326] p-4">
              <button
                type="button"
                disabled={currentGroupIndex === 0}
                onClick={() => onNavigateGroup(currentGroupIndex - 1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 px-5 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4" />
                Teks Sebelumnya
              </button>

              <span className="font-mono text-xs text-slate-400 tabular-nums">
                Kelompok {currentGroupIndex + 1} / {STIMULUS_GROUPS.length}
              </span>

              {currentGroupIndex < STIMULUS_GROUPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => onNavigateGroup(currentGroupIndex + 1)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2 text-sm font-bold text-slate-950 transition-all hover:brightness-110 whitespace-nowrap shrink-0"
                >
                  Teks Berikutnya
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onFinishOrViewResults}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2 text-sm font-bold text-slate-950 transition-all hover:brightness-110 whitespace-nowrap shrink-0"
                >
                  <BarChart3 className="h-4 w-4" />
                  {mode === 'tryout' && !tryoutSubmitted
                    ? 'Selesai Ujian & Hitung Skor'
                    : 'Lihat Laporan Skor IRT'}
                </button>
              )}
            </div>
          </section>
        </div>

        {/* Unique Footer Motivation Banner */}
        <footer className="mt-4 rounded-xl border border-slate-800/80 bg-[#080f1f] px-5 py-4 text-center">
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            “{currentGroup.footerMotivation}”
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Literasi Dalam Bahasa Indonesia Gacor Mister Jonas 3 · Persiapan UTBK-SNBT 2027
          </p>
        </footer>
      </main>
    </div>
  );
}
