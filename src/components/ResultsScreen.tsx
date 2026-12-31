import { ArrowLeft, Award, BookOpen, RotateCcw, Target } from 'lucide-react';
import type { IrtScoreReport } from '../types/quiz';

interface ResultsScreenProps {
  report: IrtScoreReport;
  modeLabel: string;
  onReviewPractice: () => void;
  onBackToCover: () => void;
  onRequestReset: () => void;
}

export function ResultsScreen({
  report,
  modeLabel,
  onReviewPractice,
  onBackToCover,
  onRequestReset,
}: ResultsScreenProps) {
  const normalized = (report.scaledScore - 200) / 600;
  const radius = 84;
  const circumference = Math.PI * radius; // semicircle
  const strokeDashoffset = circumference * (1 - Math.max(0, Math.min(1, normalized)));

  return (
    <div className="min-h-screen bg-[#060b19] text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#060b19]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onBackToCover}
            className="inline-flex min-h-[38px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            Beranda
          </button>
          <span className="truncate font-display text-sm font-semibold text-slate-100">
            Laporan Skor · {modeLabel}
          </span>
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-rose-500/35 px-3 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/15 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Progres
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1160px] space-y-8 px-5 py-8 sm:px-8 lg:py-10">
        {/* Main IRT Score Hero Card */}
        <section className="rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0b1530] via-[#091227] to-[#0d1430] p-6 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Semicircle Gauge */}
            <div className="flex flex-col items-center text-center">
              <svg
                viewBox="0 0 220 128"
                className="h-auto w-full max-w-[270px]"
                aria-label={`Skor estimasi IRT ${report.scaledScore} dari rentang 200 sampai 800`}
              >
                <defs>
                  <linearGradient id="irtArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#f5b942" />
                  </linearGradient>
                </defs>
                <path
                  d="M 26 110 A 84 84 0 0 1 194 110"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M 26 110 A 84 84 0 0 1 194 110"
                  fill="none"
                  stroke="url(#irtArcGrad)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-700"
                />
                <text
                  x="110"
                  y="94"
                  textAnchor="middle"
                  fill="#ffffff"
                  className="font-display text-[42px] font-extrabold tabular-nums"
                >
                  {report.scaledScore}
                </text>
                <text
                  x="26"
                  y="125"
                  textAnchor="middle"
                  fill="#64748b"
                  className="font-mono text-[10px] tabular-nums"
                >
                  200
                </text>
                <text
                  x="194"
                  y="125"
                  textAnchor="middle"
                  fill="#64748b"
                  className="font-mono text-[10px] tabular-nums"
                >
                  800
                </text>
              </svg>
              <p className="mt-1 text-xs font-medium text-cyan-300">
                Estimasi Skor IRT 2PL (θ = {report.theta.toFixed(2)} · SE ={' '}
                {report.standardError.toFixed(2)})
              </p>
            </div>

            {/* Interpretation & Disclaimer */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
                <Award className="h-4 w-4" />
                {report.bandLabel}
              </div>
              <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Hasil Evaluasi Literasi dalam Bahasa Indonesia
              </h1>
              <p className="text-sm leading-relaxed text-slate-300">
                {report.interpretation}
              </p>
              <p className="rounded-xl border border-slate-800 bg-[#060c1b] px-4 py-3 text-xs leading-relaxed text-slate-400">
                Catatan transparan: Skor ini dihitung sebagai simulasi latihan menggunakan
                model <strong>IRT 2-Parameter Logistic (MAP)</strong> dengan parameter daya
                pembeda (<em>a</em>) dan tingkat kesulitan (<em>b</em>) yang dikalibrasi
                pada 30 butir soal ini. Skor ini <strong>bukan skor resmi</strong>{' '}
                UTBK-SNBT yang diterbitkan oleh panitia seleksi nasional.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={onReviewPractice}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-all hover:brightness-110 whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-4 w-4" />
                  Tinjau Pembahasan di Mode Latihan
                </button>
              </div>
            </div>
          </div>

          {/* 4-Column Summary Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-bold text-emerald-300 tabular-nums">
                {report.correctCount}
              </p>
              <p className="text-xs text-slate-400">Jawaban Benar</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-rose-300 tabular-nums">
                {report.wrongCount}
              </p>
              <p className="text-xs text-slate-400">Jawaban Salah</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-amber-300 tabular-nums">
                {report.unansweredCount}
              </p>
              <p className="text-xs text-slate-400">Belum Dijawab</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-cyan-300 tabular-nums">
                {report.accuracyPercent}%
              </p>
              <p className="text-xs text-slate-400">Akurasi Keseluruhan</p>
            </div>
          </div>
        </section>

        {/* Per-Stimulus Group Performance Table */}
        <section className="rounded-2xl border border-slate-800 bg-[#0b1326] p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-white">
            Analisis Performa per Kelompok Teks
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Rincian capaian untuk 7 stimulus (total 30 soal) guna memetakan prioritas
            pendalaman.
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-medium text-slate-400">
                  <th className="py-2.5 pr-4">Kelompok</th>
                  <th className="py-2.5 pr-4">Bidang Literasi</th>
                  <th className="py-2.5 pr-4 text-right">Benar</th>
                  <th className="py-2.5 pr-4 text-right">Salah</th>
                  <th className="py-2.5 pr-4 text-right">Kosong</th>
                  <th className="py-2.5 text-right">Akurasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {report.groupBreakdown.map((g) => (
                  <tr key={g.groupId} className="hover:bg-slate-800/25">
                    <td className="py-3 pr-4 font-semibold text-cyan-200 whitespace-nowrap">
                      {g.label}
                    </td>
                    <td className="py-3 pr-4 text-slate-300">{g.domain}</td>
                    <td className="py-3 pr-4 text-right font-mono text-emerald-300 tabular-nums">
                      {g.correct}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-rose-300 tabular-nums">
                      {g.wrong}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-amber-300 tabular-nums">
                      {g.unanswered}
                    </td>
                    <td className="py-3 text-right font-mono font-semibold text-slate-100 tabular-nums">
                      {g.accuracyPercent}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recommendations */}
        <section className="rounded-2xl border border-cyan-500/20 bg-[#0a1328] p-5 sm:p-6">
          <div className="flex items-center gap-2 text-cyan-300">
            <Target className="h-5 w-5" />
            <h2 className="font-display text-lg font-semibold text-white">
              Rekomendasi Peningkatan Skor
            </h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
            {report.recommendations.map((rec, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-slate-800 bg-[#070f21] px-4 py-3"
              >
                {rec}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
