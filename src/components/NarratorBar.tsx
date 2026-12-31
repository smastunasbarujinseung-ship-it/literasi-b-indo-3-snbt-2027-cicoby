import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { SpeechSpeed } from '../types/quiz';

export interface NarratorController {
  isSupported: boolean;
  status: 'idle' | 'playing' | 'paused';
  activeLabel: string;
  activeLang: 'id-ID' | 'en-US';
  speed: SpeechSpeed;
  voiceNotice: string | null;
  setSpeed: (speed: SpeechSpeed) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  replay: () => void;
}

interface NarratorBarProps {
  narrator: NarratorController;
  onPlayStimulus: () => void;
  onPlayCurrentQuestion: () => void;
}

const SPEED_OPTIONS: { value: SpeechSpeed; label: string }[] = [
  { value: 'slow', label: 'Lambat' },
  { value: 'normal', label: 'Normal' },
  { value: 'fast', label: 'Cepat' },
];

export function NarratorBar({
  narrator,
  onPlayStimulus,
  onPlayCurrentQuestion,
}: NarratorBarProps) {
  if (!narrator.isSupported) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0b1326] px-4 py-2.5 text-xs text-slate-400">
        Narator suara (Web Speech API) tidak tersedia pada peramban ini. Gunakan Chrome,
        Edge, atau Safari terbaru untuk mengaktifkan pembaca teks.
      </div>
    );
  }

  return (
    <div
      className="flex flex-col gap-2.5 rounded-xl border border-cyan-500/20 bg-[#0a1328]/95 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
      role="region"
      aria-label="Kontrol Narator Suara"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 whitespace-nowrap">
          <Volume2 className="h-4 w-4 shrink-0" />
          Narator ({narrator.activeLang === 'en-US' ? 'English' : 'Indonesia'})
        </span>

        {narrator.status === 'idle' ? (
          <>
            <button
              type="button"
              onClick={onPlayStimulus}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25 whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5" />
              Baca Teks
            </button>
            <button
              type="button"
              onClick={onPlayCurrentQuestion}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-700/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5" />
              Baca Soal Aktif
            </button>
          </>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            {narrator.status === 'playing' ? (
              <button
                type="button"
                onClick={narrator.pause}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/30 whitespace-nowrap shrink-0"
              >
                <Pause className="h-3.5 w-3.5" />
                Pause
              </button>
            ) : (
              <button
                type="button"
                onClick={narrator.resume}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-cyan-500/20 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/30 whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5" />
                Lanjutkan
              </button>
            )}
            <button
              type="button"
              onClick={narrator.replay}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              aria-label="Ulangi narasi"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulangi
            </button>
            <button
              type="button"
              onClick={narrator.stop}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-rose-500/40 px-2.5 py-1.5 text-xs font-medium text-rose-200 transition-colors hover:bg-rose-500/15 whitespace-nowrap shrink-0"
              aria-label="Hentikan narasi"
            >
              <Square className="h-3.5 w-3.5" />
              Hentikan
            </button>
          </div>
        )}

        {narrator.status !== 'idle' && (
          <span className="max-w-[220px] truncate text-xs text-slate-400">
            {narrator.activeLabel}
          </span>
        )}
      </div>

      {/* Speed segmented selector */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 whitespace-nowrap">Kecepatan:</span>
        <div
          className="inline-flex rounded-lg border border-slate-800 bg-[#060b19] p-0.5"
          role="group"
          aria-label="Kecepatan membaca narator"
        >
          {SPEED_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => narrator.setSpeed(opt.value)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                narrator.speed === opt.value
                  ? 'bg-cyan-500/20 text-cyan-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {narrator.voiceNotice && (
        <p className="w-full text-[11px] text-amber-300/90">{narrator.voiceNotice}</p>
      )}
    </div>
  );
}
