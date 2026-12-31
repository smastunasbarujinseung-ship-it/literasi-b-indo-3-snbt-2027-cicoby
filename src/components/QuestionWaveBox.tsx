import type { ReactNode } from 'react';

interface QuestionWaveBoxProps {
  isActive: boolean;
  children: ReactNode;
  id?: string;
}

export function QuestionWaveBox({ isActive, children, id }: QuestionWaveBoxProps) {
  const waveGradTopId = `waveTop-${id ?? 'q'}`;
  const waveGradBotId = `waveBot-${id ?? 'q'}`;

  return (
    <article
      id={id}
      className={`question-wave-frame scroll-mt-28 ${
        isActive ? 'question-wave-frame--active' : ''
      }`}
    >
      {/* Rotating gradient perimeter layer (compositor-only transform) */}
      <div aria-hidden="true" className="question-wave-ring" />

      <div className="question-wave-inner overflow-hidden p-5 sm:p-6">
        {/* Traveling mechanical sine wave along top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[5px] w-full overflow-hidden opacity-60"
        >
          <svg
            viewBox="0 0 1200 10"
            preserveAspectRatio="none"
            className="question-wave-track h-full"
          >
            <defs>
              <linearGradient id={waveGradTopId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="25%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="75%" stopColor="#f5b942" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <path
              d="M0,5 Q25,0 50,5 T100,5 T150,5 T200,5 T250,5 T300,5 T350,5 T400,5 T450,5 T500,5 T550,5 T600,5 T650,5 T700,5 T750,5 T800,5 T850,5 T900,5 T950,5 T1000,5 T1050,5 T1100,5 T1150,5 T1200,5"
              fill="none"
              stroke={`url(#${waveGradTopId})`}
              strokeWidth="1.8"
            />
          </svg>
        </div>

        {children}

        {/* Traveling mechanical sine wave along bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[4px] w-full overflow-hidden opacity-45"
        >
          <svg
            viewBox="0 0 1200 10"
            preserveAspectRatio="none"
            className="question-wave-track h-full"
          >
            <defs>
              <linearGradient id={waveGradBotId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f5b942" />
                <stop offset="25%" stopColor="#8b5cf6" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="75%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#f5b942" />
              </linearGradient>
            </defs>
            <path
              d="M0,5 Q25,10 50,5 T100,5 T150,5 T200,5 T250,5 T300,5 T350,5 T400,5 T450,5 T500,5 T550,5 T600,5 T650,5 T700,5 T750,5 T800,5 T850,5 T900,5 T950,5 T1000,5 T1050,5 T1100,5 T1150,5 T1200,5"
              fill="none"
              stroke={`url(#${waveGradBotId})`}
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </article>
  );
}
