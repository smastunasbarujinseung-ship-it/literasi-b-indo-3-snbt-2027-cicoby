import { ArrowRight, BookOpen, ShieldCheck, Timer } from 'lucide-react';
import { useState } from 'react';
import { TOTAL_GROUPS, TOTAL_QUESTIONS } from '../data/questions';
import type { AppMode } from '../types/quiz';
import { ParticleWaveCanvas } from './ParticleWaveCanvas';

interface CoverScreenProps {
  answeredCount: number;
  savedMode: AppMode;
  onStartMode: (mode: AppMode) => void;
  onContinue: () => void;
}

const COVER_HERO_SRC = '/src/assets/images/cover_literasi_hero_1798694345374.jpg';

export function CoverScreen({
  answeredCount,
  savedMode,
  onStartMode,
  onContinue,
}: CoverScreenProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#060b19]">
      {/* Atmospheric layered aurora + canvas wave particles */}
      <div
        aria-hidden="true"
        className="cover-aurora pointer-events-none absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-blue-600/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="cover-aurora pointer-events-none absolute right-[-120px] bottom-[-120px] h-[520px] w-[520px] rounded-full bg-cyan-500/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[22%] left-[42%] h-[300px] w-[300px] rounded-full bg-amber-400/10 blur-[110px]"
      />
      <ParticleWaveCanvas />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1220px] flex-col justify-between px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        {/* Clean Top Identity Line */}
        <header className="flex items-center justify-between gap-6 border-b border-slate-800/70 pb-5">
          <div className="font-display text-base font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0">
            By Mister Jonas
          </div>
          <div className="hidden items-center gap-3 text-xs text-slate-400 sm:flex whitespace-nowrap">
            <span>Persiapan UTBK-SNBT 2027</span>
            <span aria-hidden="true">·</span>
            <span>Standar HOTS</span>
          </div>
        </header>

        {/* Hero Split Grid */}
        <main className="my-10 grid items-center gap-10 lg:my-12 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
          <div className="space-y-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-amber-300/95 uppercase">
              Latihan Intensif & Try Out UTBK-SNBT 2027
            </p>

            <h1 className="font-display text-balance text-[clamp(2.25rem,4.6vw,3.85rem)] leading-[1.06] font-extrabold tracking-tight text-white">
              Literasi Dalam Bahasa Indonesia{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-amber-300 bg-clip-text text-transparent">
                Gacor Mister Jonas 3
              </span>
            </h1>

            <blockquote className="text-base leading-relaxed font-medium text-cyan-100/90 sm:text-lg">
              “Literasi Bukan Sekadar Membaca, tetapi Seni Menaklukkan Makna!”
            </blockquote>

            <p className="max-w-[58ch] text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Disusun ulang secara mendalam dengan mempertahankan struktur kelompok teks
              dan grafik asli, pembahasan formal serta strategi cepat, narator suara
              interaktif, dan estimasi skor berbasis Item Response Theory (IRT 2PL).
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onStartMode('practice')}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3 font-display text-sm font-bold tracking-wide text-slate-950 shadow-lg shadow-cyan-500/25 transition-all hover:brightness-110 whitespace-nowrap shrink-0 sm:text-base"
              >
                MULAI LATIHAN
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onStartMode('tryout')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-amber-400/45 bg-amber-400/10 px-6 py-3 font-display text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-400/20 whitespace-nowrap shrink-0"
              >
                <Timer className="h-4 w-4" />
                Mode Try Out
              </button>

              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={onContinue}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 whitespace-nowrap shrink-0"
                >
                  Lanjutkan ({answeredCount}/{TOTAL_QUESTIONS}{' '}
                  {savedMode === 'tryout' ? 'Try Out' : 'Latihan'})
                </button>
              )}
            </div>
          </div>

          {/* Hero Artwork Frame */}
          <div className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-[#071026] shadow-2xl shadow-blue-950/60">
            {!imageError ? (
              <div className="relative aspect-[16/10] w-full">
                <img
                  src={COVER_HERO_SRC}
                  alt="Ilustrasi digital buku terbuka bercahaya dengan garis penalaran biru elektrik, cyan, dan emas"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b19]/85 via-transparent to-[#060b19]/20"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0b1936] via-[#071024] to-[#111c3d] p-8 text-center">
                <BookOpen className="mb-3 h-12 w-12 text-cyan-300" />
                <p className="font-display text-lg font-semibold text-slate-100">
                  Literasi Dalam Bahasa Indonesia
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Edisi Intensif UTBK-SNBT 2027
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-[#071024]/95 px-5 py-3.5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-medium text-cyan-200">
                <ShieldCheck className="h-4 w-4 text-cyan-400" />
                Struktur 100% sesuai PDF sumber
              </span>
              <span className="font-mono text-slate-400 tabular-nums">
                Pilihan Ganda A–E
              </span>
            </div>
          </div>
        </main>

        {/* Bottom Stats Strip (Derived directly from PDF inspection) */}
        <footer className="grid grid-cols-2 gap-4 border-t border-slate-800/70 pt-6 sm:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-semibold text-white tabular-nums sm:text-3xl">
              {TOTAL_QUESTIONS}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Total Soal HOTS</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-cyan-300 tabular-nums sm:text-3xl">
              {TOTAL_GROUPS}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Kelompok Teks Stimulus</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-amber-300 tabular-nums sm:text-3xl">
              42,5
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Menit Standar Try Out</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-violet-300 tabular-nums sm:text-3xl">
              200–800
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Estimasi Skor IRT 2PL</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
