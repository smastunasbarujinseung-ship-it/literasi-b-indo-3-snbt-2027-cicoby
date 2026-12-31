import { BookOpen, CheckCircle2, Lock, Volume2, XCircle, Zap } from 'lucide-react';
import { useState } from 'react';
import type { OptionLetter, QuestionItem } from '../types/quiz';

interface ExplanationPanelProps {
  question: QuestionItem;
  selectedOption?: OptionLetter;
  isLocked: boolean;
  onSpeakFormal: (question: QuestionItem) => void;
  onSpeakFast: (question: QuestionItem) => void;
}

export function ExplanationPanel({
  question,
  selectedOption,
  isLocked,
  onSpeakFormal,
  onSpeakFast,
}: ExplanationPanelProps) {
  const [activeTab, setActiveTab] = useState<'formal' | 'fast'>('formal');

  if (isLocked) {
    return (
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-amber-500/25 bg-amber-500/10 p-4 text-sm text-amber-200">
        <Lock className="h-4 w-4 shrink-0" />
        <p>
          Pembahasan dikunci selama <strong>Mode Try Out</strong> berlangsung. Selesaikan
          ujian terlebih dahulu untuk membuka analisis dan kunci jawaban.
        </p>
      </div>
    );
  }

  const isCorrect = selectedOption === question.correctAnswer;
  const formal = question.explanationFormal;
  const fast = question.explanationFast;

  return (
    <div className="animate-panel-reveal mt-5 rounded-xl border border-cyan-500/25 bg-[#070f21] p-4 sm:p-5">
      {/* Header status & key */}
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-display text-sm font-semibold text-cyan-300">
            Kunci Jawaban: {question.correctAnswer}
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          {selectedOption ? (
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                isCorrect ? 'text-emerald-300' : 'text-rose-300'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <XCircle className="h-3.5 w-3.5 shrink-0" />
              )}
              {isCorrect
                ? `Jawabanmu (${selectedOption}) tepat`
                : `Jawabanmu (${selectedOption}) belum tepat`}
            </span>
          ) : (
            <span className="text-xs text-slate-400">Belum dijawab</span>
          )}
        </div>

        {/* Narrator trigger for current tab */}
        <button
          type="button"
          onClick={() =>
            activeTab === 'formal' ? onSpeakFormal(question) : onSpeakFast(question)
          }
          className="inline-flex min-h-[34px] items-center gap-1.5 self-start rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-cyan-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0 sm:self-auto"
        >
          <Volume2 className="h-3.5 w-3.5" />
          {activeTab === 'formal'
            ? 'Bacakan Pembahasan Formal'
            : 'Bacakan Strategi Cepat'}
        </button>
      </div>

      {/* Interactive Dual Approach Tabs */}
      <div
        className="mt-4 inline-flex w-full rounded-xl border border-slate-800 bg-[#050a16] p-1 sm:w-auto"
        role="tablist"
        aria-label={`Pendekatan pembahasan soal ${question.number}`}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'formal'}
          onClick={() => setActiveTab('formal')}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:flex-initial ${
            activeTab === 'formal'
              ? 'bg-cyan-500/20 text-cyan-200'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          Pembahasan Formal
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'fast'}
          onClick={() => setActiveTab('fast')}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:flex-initial ${
            activeTab === 'fast'
              ? 'bg-amber-500/20 text-amber-200'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Zap className="h-3.5 w-3.5 shrink-0" />
          Strategi Gacor (Cara Cepat)
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'formal' ? (
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300">
          <div>
            <h5 className="text-xs font-semibold tracking-wide text-cyan-300">
              Identifikasi Inti Persoalan
            </h5>
            <p className="mt-1">{formal.coreProblem}</p>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wide text-cyan-300">
              Analisis Stimulus
            </h5>
            <p className="mt-1">{formal.stimulusAnalysis}</p>
          </div>

          <div className="rounded-lg border border-slate-800/90 bg-[#0b1326] p-3.5">
            <h5 className="text-xs font-semibold tracking-wide text-violet-300">
              Penelusuran Bukti Kunci
            </h5>
            <p className="mt-1 text-[13.5px] italic text-slate-200">
              {formal.keyEvidence}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wide text-cyan-300">
              Evaluasi Setiap Pilihan Jawaban
            </h5>
            <ul className="mt-2 space-y-2">
              {(['A', 'B', 'C', 'D', 'E'] as OptionLetter[]).map((letter) => {
                const isKey = letter === question.correctAnswer;
                return (
                  <li
                    key={letter}
                    className={`rounded-lg border px-3.5 py-2.5 text-[13px] ${
                      isKey
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
                        : 'border-slate-800/80 bg-[#0a1224] text-slate-300'
                    }`}
                  >
                    <span className="mr-2 font-mono font-semibold">
                      {letter}. {isKey ? '[Benar]' : '[Kurang tepat]'}
                    </span>
                    {formal.optionBreakdown[letter]}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-[#0b1326] p-3.5">
              <h5 className="text-xs font-semibold text-emerald-300">
                Alasan Jawaban Benar
              </h5>
              <p className="mt-1 text-[13px]">{formal.correctReason}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0b1326] p-3.5">
              <h5 className="text-xs font-semibold text-cyan-300">Kesimpulan Akhir</h5>
              <p className="mt-1 text-[13px] font-medium text-slate-100">
                {formal.conclusion}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300">
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
            <h5 className="text-xs font-semibold tracking-wide text-amber-300">
              Trik Utama Mister Jonas
            </h5>
            <p className="mt-1 font-medium text-amber-50">{fast.trick}</p>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wide text-amber-300">
              Kata Kunci Wajib Dikunci
            </h5>
            <p className="mt-1 text-[13.5px] font-medium text-cyan-200">
              {fast.keywords.join(' · ')}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-[#0b1326] p-3.5">
              <h5 className="text-xs font-semibold text-cyan-300">
                Informasi yang Jangan Terlewat
              </h5>
              <p className="mt-1 text-[13px]">{fast.criticalInfo}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0b1326] p-3.5">
              <h5 className="text-xs font-semibold text-emerald-300">
                Strategi Eliminasi Cepat
              </h5>
              <p className="mt-1 text-[13px]">{fast.eliminationGuide}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0b1326] p-3.5">
              <h5 className="text-xs font-semibold text-violet-300">
                Cara Membaca Stimulus Efisien
              </h5>
              <p className="mt-1 text-[13px]">{fast.readingStrategy}</p>
            </div>
            <div className="rounded-lg border border-rose-500/25 bg-rose-500/10 p-3.5">
              <h5 className="text-xs font-semibold text-rose-300">
                Jebakan Umum yang Harus Dihindari
              </h5>
              <p className="mt-1 text-[13px] text-rose-100">{fast.commonPitfall}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
